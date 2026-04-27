'use client'

import { useState, useEffect } from 'react'
import { Plus, Search, Edit, Trash2 } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useToast } from '@/components/ui/Toast'

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({ name: '', assamese_name: '', slug: '', description: '', image_url: '' })
  const { addToast } = useToast()

  const fetchCategories = async () => {
    setIsLoading(true)
    let query = supabase.from('categories').select('*').order('sort_order', { ascending: true })
    if (search) query = query.ilike('name', `%${search}%`)
    const { data } = await query
    setCategories(data || [])
    setIsLoading(false)
  }

  useEffect(() => { fetchCategories() }, [search])

  const handleEdit = (category: any) => {
    setEditingId(category.id)
    setFormData({
      name: category.name || '',
      assamese_name: category.assamese_name || '',
      slug: category.slug || '',
      description: category.description || '',
      image_url: category.image_url || ''
    })
    setIsModalOpen(true)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const payload = {
      name: formData.name,
      assamese_name: formData.assamese_name,
      slug: formData.slug || formData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
      description: formData.description,
      image_url: formData.image_url
    }

    let error
    if (editingId) {
      const { error: editError } = await supabase.from('categories').update(payload).eq('id', editingId)
      error = editError
    } else {
      const { error: addError } = await supabase.from('categories').insert(payload)
      error = addError
    }

    if (error) {
      addToast({ title: 'Error', message: error.message, type: 'error' })
    } else {
      addToast({ title: 'Success', message: editingId ? 'Category updated.' : 'Category added.', type: 'success' })
      setIsModalOpen(false)
      setEditingId(null)
      setFormData({ name: '', assamese_name: '', slug: '', description: '', image_url: '' })
      fetchCategories()
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure?')) return
    await supabase.from('categories').delete().eq('id', id)
    fetchCategories()
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="font-serif text-3xl text-text-primary">Categories</h1>
        <Button variant="primary" onClick={() => { setEditingId(null); setFormData({ name: '', assamese_name: '', slug: '', description: '', image_url: '' }); setIsModalOpen(true); }} className="flex items-center gap-2">
          <Plus size={16} /> Add Category
        </Button>
      </div>

      <div className="bg-card-bg border border-neutral-divider rounded-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left font-sans text-[14px]">
            <thead className="bg-page-secondary text-[12px] uppercase tracking-widest text-text-secondary">
              <tr>
                <th className="px-6 py-4 font-medium">Name</th>
                <th className="px-6 py-4 font-medium">Slug</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-divider">
              {categories.map(c => (
                <tr key={c.id}>
                  <td className="px-6 py-4">
                    <div className="font-medium">{c.name}</div>
                    <div className="text-[12px] text-text-secondary">{c.assamese_name}</div>
                  </td>
                  <td className="px-6 py-4 text-text-secondary">{c.slug}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => handleEdit(c)} className="p-2 text-text-secondary hover:text-gamusa-red">
                        <Edit size={16} />
                      </button>
                      <button onClick={() => handleDelete(c.id)} className="p-2 text-text-secondary hover:text-gamusa-red">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card-bg p-8 rounded-sm max-w-md w-full border border-neutral-divider">
            <h2 className="font-serif text-2xl mb-6">{editingId ? 'Edit Category' : 'New Category'}</h2>
            <form onSubmit={handleSave} className="space-y-4">
              <Input label="Name *" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              <Input label="Assamese Name" value={formData.assamese_name} onChange={e => setFormData({...formData, assamese_name: e.target.value})} />
              <Input label="Slug" value={formData.slug} onChange={e => setFormData({...formData, slug: e.target.value})} />
              <Input label="Description" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
              
              <div className="pt-4 border-t border-neutral-divider mt-4">
                <label className="block font-sans text-[12px] uppercase tracking-widest text-text-secondary mb-3">Category Hero Image</label>
                <div className="flex items-center gap-4">
                  {formData.image_url && (
                    <div className="relative w-20 h-20 rounded-sm overflow-hidden border border-neutral-divider">
                      <img src={formData.image_url} alt="Category" className="w-full h-full object-cover" />
                    </div>
                  )}
                  <button 
                    type="button"
                    onClick={() => {
                      const input = document.createElement('input')
                      input.type = 'file'
                      input.accept = 'image/*'
                      input.onchange = async (e: any) => {
                        const file = e.target.files[0]
                        if (!file) return
                        
                        const fileExt = file.name.split('.').pop()
                        const fileName = `category-${Math.random().toString(36).substring(2)}.${fileExt}`
                        
                        const { data, error } = await supabase.storage
                          .from('products')
                          .upload(fileName, file)
                          
                        if (error) {
                          alert(error.message)
                        } else {
                          const { data: { publicUrl } } = supabase.storage
                            .from('products')
                            .getPublicUrl(fileName)
                          setFormData({ ...formData, image_url: publicUrl })
                        }
                      }
                      input.click()
                    }}
                    className="flex-1 px-4 py-3 border-2 border-dashed border-neutral-divider rounded-sm text-[12px] uppercase tracking-widest text-text-secondary hover:border-muga-gold hover:text-muga-gold transition-all"
                  >
                    {formData.image_url ? 'Change Image' : 'Upload Image'}
                  </button>
                </div>
                <p className="text-[10px] text-text-secondary mt-2">Recommended: High quality landscape image (1920x800)</p>
              </div>

              <div className="flex justify-end gap-2 mt-8">
                <Button variant="outline" type="button" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                <Button variant="primary" type="submit">Save</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

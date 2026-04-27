'use client'

import { useState, useEffect } from 'react'
import { Plus, Trash2, Save, GripVertical, Instagram, ExternalLink } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useToast } from '@/components/ui/Toast'
import { ImageUpload } from '@/components/admin/ImageUpload'
import { motion, Reorder } from 'framer-motion'

interface SocialPost {
  id: string
  image_url: string
  post_url: string
  caption: string
  sort_order: number
  is_active: boolean
}

export default function SocialFeedAdmin() {
  const { addToast } = useToast()
  const [posts, setPosts] = useState<SocialPost[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    fetchPosts()
  }, [])

  const fetchPosts = async () => {
    const { data, error } = await supabase
      .from('social_posts')
      .select('*')
      .order('sort_order')
    
    if (error) {
      addToast({ title: 'Error', message: error.message, type: 'error' })
    } else {
      setPosts(data || [])
    }
    setIsLoading(false)
  }

  const addPost = () => {
    const newPost: SocialPost = {
      id: Math.random().toString(36).substr(2, 9),
      image_url: '',
      post_url: '',
      caption: '',
      sort_order: posts.length,
      is_active: true
    }
    setPosts([...posts, newPost])
  }

  const removePost = (id: string) => {
    setPosts(posts.filter(p => p.id !== id))
  }

  const updatePost = (id: string, updates: Partial<SocialPost>) => {
    setPosts(posts.map(p => p.id === id ? { ...p, ...updates } : p))
  }

  const handleSave = async () => {
    setIsSaving(true)
    
    // Delete existing
    await supabase.from('social_posts').delete().neq('id', '00000000-0000-0000-0000-000000000000')

    const postsToSave = posts.map((p, index) => ({
      image_url: p.image_url,
      post_url: p.post_url,
      caption: p.caption,
      sort_order: index,
      is_active: p.is_active
    }))

    const { error } = await supabase.from('social_posts').insert(postsToSave)
    
    if (error) {
      addToast({ title: 'Error', message: error.message, type: 'error' })
    } else {
      addToast({ title: 'Success', message: 'Social feed updated', type: 'success' })
      fetchPosts()
    }
    setIsSaving(false)
  }

  if (isLoading) return <div className="flex justify-center py-20"><div className="w-10 h-10 border-4 border-muga-gold border-t-transparent rounded-full animate-spin" /></div>

  return (
    <div className="space-y-10 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl text-text-primary">Social Feed</h1>
          <p className="text-text-secondary mt-1">Manage the Instagram-style feed on your homepage.</p>
        </div>
        <div className="flex gap-4">
          <Button variant="outline" onClick={addPost} className="flex items-center gap-2">
            <Plus size={18} /> Add Post
          </Button>
          <Button variant="primary" onClick={handleSave} isLoading={isSaving} className="flex items-center gap-2">
            <Save size={18} /> Save Feed
          </Button>
        </div>
      </div>

      <Reorder.Group axis="y" values={posts} onReorder={setPosts} className="space-y-6">
        {posts.map((post) => (
          <Reorder.Item 
            key={post.id} 
            value={post}
            className="bg-white border border-neutral-border-default rounded-[24px] p-8 shadow-sm hover:shadow-md transition-all relative group"
          >
            <div className="flex gap-8 items-start">
              <div className="cursor-grab active:cursor-grabbing text-neutral-divider mt-2">
                <GripVertical size={24} />
              </div>
              
              <div className="w-40 aspect-[4/5] shrink-0">
                <ImageUpload 
                  label="" 
                  value={post.image_url} 
                  onChange={(url) => updatePost(post.id, { image_url: url })} 
                />
              </div>

              <div className="flex-1 space-y-6">
                <Input 
                  label="Instagram Post URL" 
                  placeholder="https://instagram.com/p/..."
                  value={post.post_url} 
                  onChange={(e) => updatePost(post.id, { post_url: e.target.value })} 
                />
                <Input 
                  label="Caption (Optional)" 
                  value={post.caption} 
                  onChange={(e) => updatePost(post.id, { caption: e.target.value })} 
                />
                
                <div className="flex items-center justify-between pt-2">
                   <label className="flex items-center gap-3 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={post.is_active} 
                        onChange={(e) => updatePost(post.id, { is_active: e.target.checked })}
                        className="w-5 h-5 text-muga-gold rounded border-neutral-border-default focus:ring-muga-gold"
                      />
                      <span className="text-sm font-medium text-text-secondary uppercase tracking-widest">Active</span>
                   </label>
                   <button 
                      onClick={() => removePost(post.id)}
                      className="text-gamusa-red hover:bg-gamusa-red/5 px-4 py-2 rounded-lg transition-all text-xs font-bold uppercase tracking-widest flex items-center gap-2"
                    >
                      <Trash2 size={16} /> Remove
                    </button>
                </div>
              </div>
            </div>
          </Reorder.Item>
        ))}
      </Reorder.Group>

      {posts.length === 0 && (
        <div className="bg-white border-2 border-dashed border-neutral-divider rounded-3xl py-20 text-center">
           <Instagram size={48} className="mx-auto text-neutral-divider mb-4" />
           <p className="text-text-secondary font-serif text-xl">No posts added yet.</p>
           <p className="text-text-secondary/60 text-sm mt-2">Click "Add Post" to start building your gallery.</p>
        </div>
      )}
    </div>
  )
}

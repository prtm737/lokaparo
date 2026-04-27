'use client'

import { useState, useEffect } from 'react'
import { Mail, Calendar, Download, Search } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useToast } from '@/components/ui/Toast'

interface Subscriber {
  id: string
  email: string
  status: string
  created_at: string
}

export default function SubscribersAdmin() {
  const { addToast } = useToast()
  const [subscribers, setSubscribers] = useState<Subscriber[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetchSubscribers()
  }, [])

  const fetchSubscribers = async () => {
    const { data, error } = await supabase
      .from('subscribers')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) {
      addToast({ title: 'Error', message: error.message, type: 'error' })
    } else {
      setSubscribers(data || [])
    }
    setIsLoading(false)
  }

  const filteredSubscribers = subscribers.filter(s => 
    s.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const downloadCSV = () => {
    const headers = ['Email', 'Status', 'Subscribed At']
    const rows = filteredSubscribers.map(s => [
      s.email,
      s.status,
      new Date(s.created_at).toLocaleDateString()
    ])
    
    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n")
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement("a")
    const url = URL.createObjectURL(blob)
    link.setAttribute("href", url)
    link.setAttribute("download", `lokaparo_subscribers_${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  if (isLoading) return <div className="flex justify-center py-20"><div className="w-10 h-10 border-4 border-muga-gold border-t-transparent rounded-full animate-spin" /></div>

  return (
    <div className="space-y-10 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl text-text-primary">Join Lokaparo Circle</h1>
          <p className="text-text-secondary mt-1">Manage your newsletter subscribers and heritage audience.</p>
        </div>
        <Button variant="outline" onClick={downloadCSV} className="flex items-center gap-2">
          <Download size={18} /> Export CSV
        </Button>
      </div>

      <div className="bg-white border border-neutral-border-default rounded-[32px] overflow-hidden shadow-sm">
        <div className="p-8 border-b border-neutral-divider flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
            <input 
              type="text"
              placeholder="Search by email..."
              className="w-full pl-12 pr-4 py-3 bg-page-bg rounded-xl border border-neutral-border-default focus:outline-none focus:border-muga-gold font-sans text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="px-6 py-3 bg-muga-gold/10 rounded-xl">
            <span className="text-muga-gold font-bold text-sm">{filteredSubscribers.length} Subscribers</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-page-bg border-b border-neutral-divider">
                <th className="px-8 py-5 font-sans text-[12px] uppercase tracking-widest text-text-secondary font-bold">Email Address</th>
                <th className="px-8 py-5 font-sans text-[12px] uppercase tracking-widest text-text-secondary font-bold">Status</th>
                <th className="px-8 py-5 font-sans text-[12px] uppercase tracking-widest text-text-secondary font-bold">Subscribed Date</th>
              </tr>
            </thead>
            <tbody>
              {filteredSubscribers.map((s) => (
                <tr key={s.id} className="border-b border-neutral-divider hover:bg-page-bg/50 transition-colors">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-muga-gold/5 flex items-center justify-center text-muga-gold">
                        <Mail size={18} />
                      </div>
                      <span className="font-sans font-medium text-text-primary">{s.email}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-[11px] font-bold uppercase tracking-widest">
                      {s.status}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2 text-text-secondary text-sm">
                      <Calendar size={14} />
                      {new Date(s.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                    </div>
                  </td>
                </tr>
              ))}
              {filteredSubscribers.length === 0 && (
                <tr>
                  <td colSpan={3} className="px-8 py-20 text-center">
                    <Mail size={40} className="mx-auto text-neutral-divider mb-4" />
                    <p className="text-text-secondary">No subscribers found.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

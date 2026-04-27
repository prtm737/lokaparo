'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/components/providers/AuthProvider'
import { supabase } from '@/lib/supabase'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { useToast } from '@/components/ui/Toast'

export default function AccountProfilePage() {
  const { user } = useAuth()
  const { addToast } = useToast()
  
  const [profile, setProfile] = useState({ full_name: '', phone: '' })
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (user) {
      supabase.from('profiles').select('full_name, phone').eq('id', user.id).single()
        .then(({ data }) => {
          if (data) setProfile({ full_name: data.full_name || '', phone: data.phone || '' })
        })
    }
  }, [user])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return
    setIsLoading(true)
    
    const { error } = await supabase
      .from('profiles')
      .update({ full_name: profile.full_name, phone: profile.phone })
      .eq('id', user.id)

    setIsLoading(false)
    if (error) {
      addToast({ title: 'Error', message: error.message, type: 'error' })
    } else {
      addToast({ title: 'Profile Updated', message: 'Your details have been saved.', type: 'success' })
    }
  }

  return (
    <div className="bg-card-bg p-8 rounded-sm border border-neutral-divider">
      <h2 className="font-serif text-2xl text-text-primary mb-8 border-b border-neutral-divider pb-4">Profile Details</h2>
      
      <form onSubmit={handleSave} className="max-w-md space-y-6">
        <div>
          <label className="block font-sans text-[13px] text-text-secondary uppercase tracking-widest mb-2">Email Address</label>
          <div className="p-3 bg-page-bg border border-neutral-border-default rounded-sm text-text-secondary font-sans text-[15px]">
            {user?.email}
          </div>
          <p className="font-sans text-[12px] text-text-secondary mt-2">Email address cannot be changed.</p>
        </div>
        
        <Input 
          label="Full Name" 
          value={profile.full_name} 
          onChange={(e) => setProfile({ ...profile, full_name: e.target.value })} 
        />
        
        <Input 
          label="Phone Number" 
          value={profile.phone} 
          onChange={(e) => setProfile({ ...profile, phone: e.target.value })} 
        />
        
        <Button type="submit" variant="primary" isLoading={isLoading}>Save Changes</Button>
      </form>
    </div>
  )
}

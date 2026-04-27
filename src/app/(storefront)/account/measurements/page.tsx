'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/components/providers/AuthProvider'
import { supabase } from '@/lib/supabase'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { useToast } from '@/components/ui/Toast'

export default function AccountMeasurementsPage() {
  const { user } = useAuth()
  const { addToast } = useToast()
  
  const [measurements, setMeasurements] = useState<Record<string, string>>({
    chest: '', waist: '', hips: '', shoulder: '', sleeve: '', length: ''
  })
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (user) {
      supabase.from('measurements').select('measurements_data').eq('user_id', user.id).single()
        .then(({ data }) => {
          if (data && data.measurements_data) {
            setMeasurements({ ...measurements, ...data.measurements_data })
          }
        })
    }
  }, [user])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return
    setIsLoading(true)
    
    // Check if exists
    const { data } = await supabase.from('measurements').select('id').eq('user_id', user.id).single()
    
    let error;
    if (data) {
      const res = await supabase.from('measurements').update({ measurements_data: measurements }).eq('user_id', user.id)
      error = res.error
    } else {
      const res = await supabase.from('measurements').insert({ user_id: user.id, measurements_data: measurements })
      error = res.error
    }

    setIsLoading(false)
    if (error) {
      addToast({ title: 'Error', message: error.message, type: 'error' })
    } else {
      addToast({ title: 'Saved', message: 'Your measurement profile has been saved.', type: 'success' })
    }
  }

  return (
    <div className="bg-card-bg p-8 rounded-sm border border-neutral-divider">
      <div className="mb-8 border-b border-neutral-divider pb-4">
        <h2 className="font-serif text-2xl text-text-primary mb-2">My Measurements</h2>
        <p className="font-sans text-[14px] text-text-secondary">Save your custom measurements for tailored handloom garments.</p>
      </div>
      
      <form onSubmit={handleSave} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input label="Chest / Bust (inches)" value={measurements.chest} onChange={(e) => setMeasurements({...measurements, chest: e.target.value})} />
          <Input label="Waist (inches)" value={measurements.waist} onChange={(e) => setMeasurements({...measurements, waist: e.target.value})} />
          <Input label="Hips (inches)" value={measurements.hips} onChange={(e) => setMeasurements({...measurements, hips: e.target.value})} />
          <Input label="Shoulder Width (inches)" value={measurements.shoulder} onChange={(e) => setMeasurements({...measurements, shoulder: e.target.value})} />
          <Input label="Sleeve Length (inches)" value={measurements.sleeve} onChange={(e) => setMeasurements({...measurements, sleeve: e.target.value})} />
          <Input label="Desired Kurta/Top Length (inches)" value={measurements.length} onChange={(e) => setMeasurements({...measurements, length: e.target.value})} />
        </div>
        
        <Button type="submit" variant="primary" isLoading={isLoading}>Save Measurements</Button>
      </form>
    </div>
  )
}

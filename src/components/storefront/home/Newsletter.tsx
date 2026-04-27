'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { supabase } from '@/lib/supabase'
import { useToast } from '@/components/ui/Toast'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { addToast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setIsLoading(true)
    try {
      const { error } = await supabase
        .from('subscribers')
        .insert([{ email }])

      if (error && error.code !== '23505') throw error

      addToast({
        title: 'Welcome to the Circle',
        message: 'Thank you for subscribing to our newsletter.',
        type: 'success'
      })
      setEmail('')
    } catch (error: any) {
      addToast({
        title: 'Error',
        message: error.message || 'Something went wrong. Please try again.',
        type: 'error'
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="w-full bg-page-secondary py-24">
      <div className="max-w-[1440px] mx-auto px-6 md:px-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-xl mx-auto flex flex-col items-center"
        >
          <div className="w-12 h-12 mb-6 opacity-80"
               style={{
                 backgroundImage: `url("data:image/svg+xml,%3Csvg width='48' height='48' viewBox='0 0 48 48' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M24 0L48 24L24 48L0 24L24 0ZM24 4.8L4.8 24L24 43.2L43.2 24L24 4.8Z' fill='%23C0392B'/%3E%3C/svg%3E")`,
                 backgroundSize: 'contain'
               }}
          />
          <h2 className="heading-section text-text-primary mb-4">Join Lokaparo</h2>
          <p className="font-sans text-[15px] text-text-secondary mb-10 leading-relaxed">
            Be part of our heritage journey. Subscribe to receive stories from our artisans, early access to new collections, and exclusive offers.
          </p>
          
          <form onSubmit={handleSubmit} className="w-full flex flex-col sm:flex-row gap-4">
            <div className="flex-1 text-left">
              <Input
                label="Email Address"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-card-bg"
              />
            </div>
            <Button type="submit" variant="primary" className="h-14 sm:w-auto w-full" isLoading={isLoading}>
              Subscribe
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  )
}

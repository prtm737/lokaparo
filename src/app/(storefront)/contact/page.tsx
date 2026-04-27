'use client'

import { useState } from 'react'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useToast } from '@/components/ui/Toast'

export default function ContactPage() {
  const { addToast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    addToast({ title: 'Message Sent', message: "We'll get back to you shortly.", type: 'success' })
    setIsSubmitting(false)
    ;(e.target as HTMLFormElement).reset()
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Info */}
          <div className="space-y-12">
            <div>
              <h1 className="font-serif text-5xl text-text-primary mb-6">Contact Us</h1>
              <p className="font-sans text-[16px] text-text-secondary leading-relaxed">
                Have a question about our heritage collections or your order? 
                We're here to help you preserve the craft.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-muga-gold/10 flex items-center justify-center text-muga-gold shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <h3 className="font-sans font-medium text-text-primary mb-1">Email Support</h3>
                  <p className="font-sans text-text-secondary">lokaparostore@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-muga-gold/10 flex items-center justify-center text-muga-gold shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h3 className="font-sans font-medium text-text-primary mb-1">Call/WhatsApp</h3>
                  <p className="font-sans text-text-secondary">+91 69009 21879</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-muga-gold/10 flex items-center justify-center text-muga-gold shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h3 className="font-sans font-medium text-text-primary mb-1">Our Heritage Hub</h3>
                  <p className="font-sans text-text-secondary leading-relaxed">
                    Azara, Guwahati - 17,<br />
                    Assam, India
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-card-bg p-8 md:p-12 border border-neutral-divider shadow-sm">
            <h2 className="font-serif text-2xl text-text-primary mb-8">Send a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Full Name" required />
                <Input label="Email Address" type="email" required />
              </div>
              <Input label="Subject" required />
              <div className="space-y-2">
                <label className="font-sans text-[13px] font-medium uppercase tracking-widest text-text-secondary">Message</label>
                <textarea 
                  required
                  rows={5}
                  className="w-full p-4 border border-neutral-border-default rounded-sm font-sans text-[15px] focus:outline-none focus:border-muga-gold bg-transparent leading-relaxed"
                  placeholder="How can we help you?"
                />
              </div>
              <Button variant="primary" type="submit" isLoading={isSubmitting} className="w-full h-14 text-[16px] flex items-center justify-center gap-3">
                <Send size={18} /> Send Message
              </Button>
            </form>
          </div>

        </div>
      </div>
    </div>
  )
}

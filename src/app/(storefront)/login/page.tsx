'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { useToast } from '@/components/ui/Toast'

export default function LoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirect = searchParams.get('redirect') || '/account'
  const { addToast } = useToast()

  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    if (isLogin) {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) {
        addToast({ title: 'Login Failed', message: error.message, type: 'error' })
      } else {
        router.push(redirect)
        router.refresh()
      }
    } else {
      const { error } = await supabase.auth.signUp({ email, password })
      if (error) {
        addToast({ title: 'Sign Up Failed', message: error.message, type: 'error' })
      } else {
        addToast({ title: 'Success', message: 'Account created! You can now log in.', type: 'success' })
        setIsLogin(true)
      }
    }
    setIsLoading(false)
  }

  return (
    <div className="min-h-[80vh] py-24 px-6 bg-page-bg flex items-center justify-center">
      <div className="max-w-md w-full bg-card-bg p-8 rounded-sm border border-neutral-divider">
        <h1 className="font-serif text-3xl text-text-primary text-center mb-8">
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </h1>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input label="Email address" type="email" required value={email} onChange={e => setEmail(e.target.value)} />
          <Input label="Password" type="password" required value={password} onChange={e => setPassword(e.target.value)} />
          
          <Button type="submit" variant="primary" size="lg" className="w-full" isLoading={isLoading}>
            {isLogin ? 'Log In' : 'Sign Up'}
          </Button>
        </form>

        <div className="mt-8 text-center font-sans text-[14px] text-text-secondary">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button onClick={() => setIsLogin(!isLogin)} className="text-gamusa-red hover:underline">
            {isLogin ? 'Sign up' : 'Log in'}
          </button>
        </div>
      </div>
    </div>
  )
}

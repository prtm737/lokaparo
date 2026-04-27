'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { Search, User as UserIcon, Mail, Phone, Calendar } from 'lucide-react'
import { Input } from '@/components/ui/Input'

export default function CustomersPage() {
  const [customers, setCustomers] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    async function fetchCustomers() {
      setIsLoading(true)
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false })
      
      if (data) setCustomers(data)
      setIsLoading(false)
    }
    fetchCustomers()
  }, [])

  const filteredCustomers = customers.filter(c => 
    (c.full_name?.toLowerCase() || '').includes(searchQuery.toLowerCase()) ||
    (c.email?.toLowerCase() || '').includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-3xl text-text-primary">Customers</h1>
      </div>

      <div className="bg-card-bg border border-neutral-divider rounded-sm overflow-hidden">
        <div className="p-4 border-b border-neutral-divider bg-page-bg/50">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
            <input 
              type="text"
              placeholder="Search customers by name or email..."
              className="w-full pl-10 pr-4 py-2 border border-neutral-border-default rounded-sm font-sans text-[14px] focus:outline-none focus:border-muga-gold bg-transparent"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-page-bg/50 border-b border-neutral-divider">
                <th className="px-6 py-4 font-sans text-[12px] uppercase tracking-widest text-text-secondary font-medium">Customer</th>
                <th className="px-6 py-4 font-sans text-[12px] uppercase tracking-widest text-text-secondary font-medium">Contact</th>
                <th className="px-6 py-4 font-sans text-[12px] uppercase tracking-widest text-text-secondary font-medium">Role</th>
                <th className="px-6 py-4 font-sans text-[12px] uppercase tracking-widest text-text-secondary font-medium">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-divider">
              {isLoading ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-text-secondary font-sans">Loading customers...</td>
                </tr>
              ) : filteredCustomers.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-text-secondary font-sans">No customers found.</td>
                </tr>
              ) : (
                filteredCustomers.map((customer) => (
                  <tr key={customer.id} className="hover:bg-page-bg/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-muga-gold/10 flex items-center justify-center text-muga-gold">
                          {customer.avatar_url ? (
                            <img src={customer.avatar_url} alt="" className="w-full h-full rounded-full object-cover" />
                          ) : (
                            <UserIcon size={20} />
                          )}
                        </div>
                        <div>
                          <span className="block font-sans text-[15px] font-medium text-text-primary">
                            {customer.full_name || 'Anonymous User'}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 space-y-1">
                      <div className="flex items-center gap-2 text-[14px] text-text-secondary font-sans">
                        <Mail size={14} />
                        {customer.email}
                      </div>
                      {customer.phone && (
                        <div className="flex items-center gap-2 text-[14px] text-text-secondary font-sans">
                          <Phone size={14} />
                          {customer.phone}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[12px] font-medium uppercase tracking-wider ${
                        customer.role === 'admin' ? 'bg-gamusa-red/10 text-gamusa-red' : 'bg-green-100 text-green-700'
                      }`}>
                        {customer.role || 'customer'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-[14px] text-text-secondary font-sans">
                        <Calendar size={14} />
                        {new Date(customer.created_at).toLocaleDateString()}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

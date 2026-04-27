'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowUpRight, ArrowDownRight, IndianRupee, ShoppingBag, Users, Eye, TrendingUp } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { formatINR, cn } from '@/lib/utils'
import { Badge } from '@/components/ui/Badge'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts'

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({ revenue: 0, orders: 0, customers: 0, visitors: 0 })
  const [recentOrders, setRecentOrders] = useState<any[]>([])
  const [chartData, setChartData] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function fetchDashboardData() {
      // Fetch Orders for KPI and List
      const { data: orders } = await supabase.from('orders')
        .select('*, profiles(full_name)')
        .order('created_at', { ascending: false })
      
      const orderList = orders || []
      
      // Calculate KPIs
      const revenue = orderList.reduce((acc, o) => acc + o.total_amount, 0)
      const totalOrders = orderList.length
      
      const { count: customers } = await supabase.from('profiles').select('id', { count: 'exact', head: true }).eq('role', 'customer')

      setStats({
        revenue,
        orders: totalOrders,
        customers: customers || 0,
        visitors: 1245 // Mock for now
      })

      setRecentOrders(orderList.slice(0, 5))

      // Generate Chart Data (mocked for past 7 days based on real or mock data)
      const data = []
      const today = new Date()
      for (let i = 6; i >= 0; i--) {
        const d = new Date(today)
        d.setDate(d.getDate() - i)
        data.push({
          name: d.toLocaleDateString('en-IN', { weekday: 'short' }),
          revenue: Math.floor(Math.random() * 50000) + 10000 
        })
      }
      setChartData(data)
      setIsLoading(false)
    }

    fetchDashboardData()
  }, [])

  if (isLoading) return <div className="flex items-center justify-center h-[60vh]"><div className="w-12 h-12 border-4 border-muga-gold border-t-transparent rounded-full animate-spin" /></div>

  return (
    <div className="space-y-10">
      <div className="flex items-center justify-between">
         <div>
            <h1 className="font-serif text-3xl font-bold text-text-primary">Overview</h1>
            <p className="text-text-secondary text-sm uppercase tracking-widest mt-1">Real-time performance metrics</p>
         </div>
         <button className="bg-white border border-neutral-border-default px-6 py-3 rounded-xl font-sans text-sm font-bold flex items-center gap-2 hover:bg-page-bg transition-colors shadow-sm">
            Last 30 Days <ArrowDownRight size={16} />
         </button>
      </div>
      
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <KPICard 
          title="Revenue" 
          value={formatINR(stats.revenue)} 
          trend="+12.5%" 
          isPositive={true} 
          icon={IndianRupee} 
          color="bg-[#F5E6C8] text-[#9A6F28]"
        />
        <KPICard 
          title="Orders" 
          value={stats.orders.toString()} 
          trend="+5.2%" 
          isPositive={true} 
          icon={ShoppingBag} 
          color="bg-[#FDECEA] text-[#C0392B]"
        />
        <KPICard 
          title="Customers" 
          value={stats.customers.toString()} 
          trend="+18.1%" 
          isPositive={true} 
          icon={Users} 
          color="bg-[#EAE4D9] text-[#6B705C]"
        />
        <KPICard 
          title="Visitors" 
          value={stats.visitors.toString()} 
          trend="-2.4%" 
          isPositive={false} 
          icon={Eye} 
          color="bg-[#F3EDE3] text-text-primary"
        />
      </div>

      {/* Chart & Recent Orders Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Revenue Chart */}
        <div className="lg:col-span-8 bg-white p-8 rounded-[32px] border border-neutral-border-default shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="font-serif text-2xl font-bold text-text-primary">Revenue Growth</h3>
              <p className="text-[12px] text-text-secondary uppercase tracking-widest mt-1">Weekly analysis</p>
            </div>
            <div className="flex items-center gap-2 text-semantic-success bg-semantic-success/10 px-4 py-2 rounded-full font-bold text-sm">
               <TrendingUp size={16} />
               +24%
            </div>
          </div>
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#C9973A" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#C9973A" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F1F1" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#A3A3A3' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#A3A3A3' }} tickFormatter={(val) => `₹${val/1000}k`} dx={-10} />
                <Tooltip 
                  cursor={{ stroke: '#C9973A', strokeWidth: 2 }}
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-white border border-neutral-border-default p-4 rounded-xl shadow-2xl">
                          <p className="text-[12px] text-text-secondary uppercase tracking-widest mb-1">{payload[0].payload.name}</p>
                          <p className="text-lg font-bold text-text-primary">{formatINR(payload[0].value as number)}</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#C9973A" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="lg:col-span-4 bg-white p-8 rounded-[32px] border border-neutral-border-default shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-serif text-2xl font-bold text-text-primary">Recent Orders</h3>
            <Link href="/admin/orders" className="text-muga-gold font-bold text-sm hover:underline">View All</Link>
          </div>
          
          <div className="flex-1 space-y-4">
            {recentOrders.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full py-10 opacity-40">
                 <ShoppingBag size={48} />
                 <p className="mt-4 font-medium italic">No recent activity</p>
              </div>
            ) : (
              recentOrders.map(order => (
                <div key={order.id} className="flex justify-between items-center p-5 rounded-2xl border border-neutral-border-default hover:border-muga-gold transition-all duration-300 group cursor-pointer bg-[#FDFCFB]">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-page-bg flex items-center justify-center text-text-primary font-bold text-sm">
                       {order.profiles?.full_name?.charAt(0) || 'U'}
                    </div>
                    <div>
                      <div className="font-bold text-[14px] text-text-primary group-hover:text-muga-gold transition-colors">
                        #{order.order_number || order.id.slice(0, 8)}
                      </div>
                      <div className="text-[12px] text-text-secondary">
                        {order.profiles?.full_name || order.contact_email}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-[14px] text-text-primary mb-1">
                      {formatINR(order.total_amount)}
                    </div>
                    <Badge variant={order.status === 'delivered' ? 'muga' : 'default'} className="text-[10px] px-3 py-1 rounded-full uppercase tracking-widest font-bold">
                      {order.status}
                    </Badge>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  )
}

function KPICard({ title, value, trend, isPositive, icon: Icon, color }: any) {
  return (
    <div className="bg-white p-8 rounded-[32px] border border-neutral-border-default shadow-sm relative overflow-hidden group hover:border-muga-gold transition-all duration-500 hover:-translate-y-1">
      <div className="flex justify-between items-start mb-6">
        <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center shadow-inner", color)}>
          <Icon size={24} />
        </div>
        <div className={cn("flex items-center gap-1 font-bold text-sm px-3 py-1 rounded-full", isPositive ? 'bg-semantic-success/10 text-semantic-success' : 'bg-gamusa-red/10 text-gamusa-red')}>
          {isPositive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
          <span>{trend}</span>
        </div>
      </div>
      <div>
        <p className="text-[12px] uppercase tracking-[0.2em] text-text-secondary font-bold mb-2">{title}</p>
        <h4 className="font-serif text-4xl font-bold text-text-primary">{value}</h4>
      </div>
    </div>
  )
}

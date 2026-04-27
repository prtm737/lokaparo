'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { Check, ChevronRight, MessageCircle, X } from 'lucide-react'
import { useCart } from '@/hooks/useCart'
import { useAuth } from '@/components/providers/AuthProvider'
import { formatINR, cn } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import Link from 'next/link'
import { useToast } from '@/components/ui/Toast'
import { useSiteSettings } from '@/hooks/useSiteSettings'
import { supabase } from '@/lib/supabase'

// Add Razorpay SDK
const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.onload = () => resolve(true)
    script.onerror = () => resolve(false)
    document.body.appendChild(script)
  })
}

export default function CheckoutPage() {
  const { items, subtotal, clearCart, removeItem } = useCart()
  const { user } = useAuth()
  const { addToast } = useToast()
  const { settings } = useSiteSettings()
  const router = useRouter()

  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [email, setEmail] = useState('')
  const [address, setAddress] = useState({
    firstName: '', lastName: '', addressLine1: '', addressLine2: '', city: '', state: '', pincode: '', phone: '', country: 'India'
  })
  const [billingAddressSame, setBillingAddressSame] = useState(true)
  const [billingAddress, setBillingAddress] = useState({
    firstName: '', lastName: '', addressLine1: '', addressLine2: '', city: '', state: '', pincode: '', phone: '', country: 'India'
  })
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState<'razorpay' | 'cod'>('razorpay')
  const [couponCode, setCouponCode] = useState('')
  const [discount, setDiscount] = useState(0)
  const [isApplyingCoupon, setIsApplyingCoupon] = useState(false)
  const [saveInfo, setSaveInfo] = useState(false)
  const [marketingOptIn, setMarketingOptIn] = useState(false)

  const gstRate = 0.05 // 5% GST
  const gstAmount = subtotal * gstRate
  const total = subtotal + gstAmount - discount

  useEffect(() => {
    if (user && user.email && !email) setEmail(user.email)
  }, [user])

  useEffect(() => {
    if (items.length === 0) {
      router.push('/cart')
    }
  }, [items, router])

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault()
    if (step === 1 && email) setStep(2)
    else if (step === 2 && address.firstName && address.addressLine1 && address.pincode) setStep(3)
  }

  const handlePayment = async () => {
    setIsProcessing(true)
    
    // 1. Load Razorpay script
    const res = await loadRazorpayScript()
    if (!res) {
      addToast({ title: 'Error', message: 'Failed to load payment gateway. Check your connection.', type: 'error' })
      setIsProcessing(false)
      return
    }

    // 2. Create order via API
    try {
      const orderRes = await fetch('/api/checkout/razorpay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: total })
      })
      const orderData = await orderRes.json()

      if (!orderRes.ok) throw new Error(orderData.error)

      // 3. Open Razorpay modal
      const options = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: "INR",
        name: "Lokaparo",
        description: "Assamese Heritage Purchase",
        order_id: orderData.orderId,
        handler: async function (response: any) {
          // 4. Verify payment and create DB records
          try {
            const verifyRes = await fetch('/api/checkout/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                amount: total,
                cartItems: items,
                shippingAddress: address,
                billingAddress: billingAddressSame ? address : billingAddress,
                email: email,
                userId: user?.id
              })
            })
            const verifyData = await verifyRes.json()
            if (!verifyRes.ok) throw new Error(verifyData.error)

            // 5. Success
            clearCart()
            router.push(`/order-confirmation?orderId=${verifyData.orderId}`)
            addToast({ title: 'Order Confirmed!', message: 'Thank you for your purchase.', type: 'order-confirmed' })
          } catch (err: any) {
            addToast({ title: 'Verification Failed', message: err.message, type: 'error' })
          }
        },
        prefill: {
          name: `${address.firstName} ${address.lastName}`,
          email: email,
          contact: address.phone
        },
        theme: {
          color: "#C0392B"
        }
      }

      const rzp = new (window as any).Razorpay(options)
      rzp.on('payment.failed', function (response: any) {
        addToast({ title: 'Payment Failed', message: response.error.description, type: 'error' })
      })
      rzp.open()

    } catch (err: any) {
      addToast({ title: 'Payment Error', message: err.message, type: 'error' })
    } finally {
      setIsProcessing(false)
    }
  }

  const handleCOD = async () => {
    setIsProcessing(true)
    try {
      const res = await fetch('/api/checkout/cod', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: total,
          cartItems: items,
          shippingAddress: address,
          billingAddress: billingAddressSame ? address : billingAddress,
          email: email,
          userId: user?.id
        })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)

      clearCart()
      router.push(`/order-confirmation?orderId=${data.orderId}`)
      addToast({ title: 'Order Confirmed!', message: 'Thank you for your COD order.', type: 'order-confirmed' })
    } catch (err: any) {
      addToast({ title: 'Error', message: err.message, type: 'error' })
    } finally {
      setIsProcessing(false)
    }
  }

  const handleWhatsAppOrder = () => {
    if (!settings.whatsapp_number) {
      addToast({ title: 'Error', message: 'WhatsApp support is currently unavailable.', type: 'error' })
      return
    }

    const itemsList = items.map(item => `- ${item.title} x ${item.quantity} (${formatINR(item.price * item.quantity)})`).join('\n')
    const message = `Hi Lokaparo! I'd like to place an order:

*Order Details:*
${itemsList}

*Subtotal:* ${formatINR(subtotal)}
*Discount:* ${formatINR(discount)}
*Shipping:* Free
*Total:* ${formatINR(total)}

*Shipping Address:*
${address.firstName} ${address.lastName}
${address.addressLine1}${address.addressLine2 ? ', ' + address.addressLine2 : ''}
${address.city}, ${address.state} - ${address.pincode}
Country: ${address.country}
Phone: ${address.phone}
Email: ${email}

Please confirm my order!`

    const cleanNumber = settings.whatsapp_number.replace(/[^0-9]/g, '')
    const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  const handlePlaceOrder = () => {
    if (paymentMethod === 'razorpay') handlePayment()
    else handleCOD()
  }

  const applyCoupon = async () => {
    if (!couponCode) return
    setIsApplyingCoupon(true)
    try {
      const { data, error } = await supabase
        .from('coupons')
        .select('*')
        .eq('code', couponCode.toUpperCase())
        .eq('is_active', true)
        .single()

      if (error || !data) throw new Error('Invalid coupon code')
      
      const now = new Date()
      if (data.expires_at && new Date(data.expires_at) < now) throw new Error('Coupon expired')
      if (data.usage_limit && data.usage_count >= data.usage_limit) throw new Error('Coupon limit reached')
      if (data.min_purchase_amount && subtotal < data.min_purchase_amount) throw new Error(`Minimum purchase of ${formatINR(data.min_purchase_amount)} required`)

      let discountVal = 0
      if (data.discount_type === 'percentage') {
        discountVal = (subtotal * data.discount_value) / 100
      } else {
        discountVal = data.discount_value
      }

      setDiscount(discountVal)
      addToast({ title: 'Success', message: 'Coupon applied successfully!', type: 'success' })
    } catch (err: any) {
      addToast({ title: 'Error', message: err.message, type: 'error' })
      setDiscount(0)
    } finally {
      setIsApplyingCoupon(false)
    }
  }

  if (items.length === 0) return null

  return (
    <div className="min-h-screen bg-page-bg flex flex-col md:flex-row">
      {/* Left Column: Form */}
      <div className="w-full md:w-1/2 lg:w-[55%] xl:w-[60%] px-6 md:px-12 lg:px-24 py-12 md:py-16 border-r border-neutral-divider order-2 md:order-1 flex justify-end">
        <div className="w-full max-w-xl">
          {/* Redundant logo removed since header is visible */}
          
          <div className="flex items-center gap-2 font-sans text-[12px] uppercase tracking-widest text-text-secondary mb-12">
            <span className={step >= 1 ? 'text-gamusa-red font-medium' : ''}>Contact</span>
            <ChevronRight size={14} />
            <span className={step >= 2 ? 'text-gamusa-red font-medium' : ''}>Shipping</span>
            <ChevronRight size={14} />
            <span className={step >= 3 ? 'text-gamusa-red font-medium' : ''}>Payment</span>
          </div>

          <form onSubmit={handleNextStep}>
            {step === 1 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="font-serif text-2xl text-text-primary">Contact Information</h2>
                {!user && (
                  <p className="font-sans text-[14px] text-text-secondary">
                    Already have an account? <Link href="/login" className="text-gamusa-red hover:underline">Log in</Link>
                  </p>
                )}
                <Input 
                  label="Email" 
                  type="email" 
                  required 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <label className="flex items-center gap-2 cursor-pointer group">
                  <div className="relative flex items-center">
                    <input 
                      type="checkbox" 
                      className="peer h-4 w-4 rounded border-neutral-divider text-gamusa-red focus:ring-gamusa-red"
                      checked={marketingOptIn}
                      onChange={(e) => setMarketingOptIn(e.target.checked)}
                    />
                  </div>
                  <span className="font-sans text-[13px] text-text-secondary group-hover:text-text-primary transition-colors">
                    Email me with news and offers
                  </span>
                </label>
                <Button type="submit" variant="primary" size="lg" className="w-full mt-4">
                  Continue to Shipping
                </Button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex justify-between items-end border-b border-neutral-divider pb-4">
                  <h2 className="font-serif text-2xl text-text-primary">Shipping Address</h2>
                  <button type="button" onClick={() => setStep(1)} className="font-sans text-[13px] text-text-secondary hover:text-gamusa-red underline">Edit Contact</button>
                </div>
                
                <div className="space-y-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-sans text-[12px] uppercase tracking-wider text-text-secondary ml-1">Country/Region</label>
                    <select 
                      className="w-full h-12 px-4 rounded-sm border border-neutral-divider bg-white font-sans text-[14px] focus:outline-none focus:border-gamusa-red"
                      value={address.country}
                      onChange={e => setAddress({...address, country: e.target.value})}
                    >
                      <option value="India">India</option>
                    </select>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="First name" required value={address.firstName} onChange={e => setAddress({...address, firstName: e.target.value})} />
                    <Input label="Last name" required value={address.lastName} onChange={e => setAddress({...address, lastName: e.target.value})} />
                  </div>
                  
                  <Input label="Address" required value={address.addressLine1} onChange={e => setAddress({...address, addressLine1: e.target.value})} />
                  <Input label="Apartment, suite, etc. (optional)" value={address.addressLine2} onChange={e => setAddress({...address, addressLine2: e.target.value})} />
                  
                  <div className="grid grid-cols-3 gap-4">
                    <Input label="City" required value={address.city} onChange={e => setAddress({...address, city: e.target.value})} />
                    <div className="flex flex-col gap-1.5">
                      <label className="font-sans text-[12px] uppercase tracking-wider text-text-secondary ml-1">State</label>
                      <select 
                        className="w-full h-12 px-4 rounded-sm border border-neutral-divider bg-white font-sans text-[14px] focus:outline-none focus:border-gamusa-red"
                        value={address.state}
                        onChange={e => setAddress({...address, state: e.target.value})}
                        required
                      >
                        <option value="">Select State</option>
                        {['Assam', 'Arunachal Pradesh', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Sikkim', 'Tripura', 'West Bengal', 'Delhi', 'Maharashtra', 'Karnataka'].map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <Input label="PIN code" required value={address.pincode} onChange={e => setAddress({...address, pincode: e.target.value})} />
                  </div>
                  
                  <Input label="Phone" required type="tel" value={address.phone} onChange={e => setAddress({...address, phone: e.target.value})} />

                  <div className="space-y-3 pt-2">
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        className="h-4 w-4 rounded border-neutral-divider text-gamusa-red focus:ring-gamusa-red"
                        checked={saveInfo}
                        onChange={(e) => setSaveInfo(e.target.checked)}
                      />
                      <span className="font-sans text-[13px] text-text-secondary group-hover:text-text-primary">
                        Save this information for next time
                      </span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        className="h-4 w-4 rounded border-neutral-divider text-gamusa-red focus:ring-gamusa-red"
                        checked={marketingOptIn}
                        onChange={(e) => setMarketingOptIn(e.target.checked)}
                      />
                      <span className="font-sans text-[13px] text-text-secondary group-hover:text-text-primary">
                        Text me with news and offers
                      </span>
                    </label>
                  </div>
                </div>
                
                <Button type="submit" variant="primary" size="lg" className="w-full mt-4">
                  Continue to Payment
                </Button>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="border border-neutral-divider rounded-sm divide-y divide-neutral-divider bg-page-bg font-sans text-[14px]">
                  <div className="p-4 flex justify-between">
                    <span className="text-text-secondary w-24">Contact</span>
                    <span className="text-text-primary flex-1">{email}</span>
                    <button type="button" onClick={() => setStep(1)} className="text-gamusa-red hover:underline">Change</button>
                  </div>
                  <div className="p-4 flex justify-between">
                    <span className="text-text-secondary w-24">Ship to</span>
                    <span className="text-text-primary flex-1">
                      {address.addressLine1}{address.addressLine2 ? `, ${address.addressLine2}` : ''}, {address.city}, {address.state} {address.pincode}, {address.country}
                    </span>
                    <button type="button" onClick={() => setStep(2)} className="text-gamusa-red hover:underline">Change</button>
                  </div>
                </div>

                <div>
                  <h2 className="font-serif text-2xl text-text-primary mb-6">Payment Method</h2>
                  
                  <div className="space-y-4">
                    <label className={cn(
                      "flex items-center gap-4 p-4 border rounded-sm cursor-pointer transition-all",
                      paymentMethod === 'razorpay' ? "border-gamusa-red bg-gamusa-red/5" : "border-neutral-divider"
                    )}>
                      <input 
                        type="radio" 
                        name="payment" 
                        checked={paymentMethod === 'razorpay'} 
                        onChange={() => setPaymentMethod('razorpay')}
                        className="text-gamusa-red focus:ring-gamusa-red"
                      />
                      <div className="flex-1">
                        <p className="font-sans font-medium text-text-primary">Online Payment (Razorpay)</p>
                        <p className="font-sans text-[13px] text-text-secondary">UPI, Cards, NetBanking</p>
                      </div>
                    </label>

                    {settings.payment_method_cod_active && (
                      <label className={cn(
                        "flex items-center gap-4 p-4 border rounded-sm cursor-pointer transition-all",
                        paymentMethod === 'cod' ? "border-gamusa-red bg-gamusa-red/5" : "border-neutral-divider"
                      )}>
                        <input 
                          type="radio" 
                          name="payment" 
                          checked={paymentMethod === 'cod'} 
                          onChange={() => setPaymentMethod('cod')}
                          className="text-gamusa-red focus:ring-gamusa-red"
                        />
                        <div className="flex-1">
                          <p className="font-sans font-medium text-text-primary">Cash on Delivery (COD)</p>
                          <p className="font-sans text-[13px] text-text-secondary">Pay when you receive the order</p>
                        </div>
                      </label>
                    )}
                  </div>
                </div>

                <div>
                  <h2 className="font-serif text-2xl text-text-primary mb-6">Billing address</h2>
                  <div className="border border-neutral-divider rounded-sm divide-y divide-neutral-divider">
                    <label className={cn(
                      "flex items-center gap-3 p-4 cursor-pointer transition-colors",
                      billingAddressSame ? "bg-gamusa-red/5" : "bg-white"
                    )}>
                      <input 
                        type="radio" 
                        name="billing" 
                        checked={billingAddressSame} 
                        onChange={() => setBillingAddressSame(true)}
                        className="text-gamusa-red focus:ring-gamusa-red"
                      />
                      <span className="font-sans text-[14px] text-text-primary">Same as shipping address</span>
                    </label>
                    <label className={cn(
                      "flex items-center gap-3 p-4 cursor-pointer transition-colors",
                      !billingAddressSame ? "bg-gamusa-red/5" : "bg-white"
                    )}>
                      <input 
                        type="radio" 
                        name="billing" 
                        checked={!billingAddressSame} 
                        onChange={() => setBillingAddressSame(false)}
                        className="text-gamusa-red focus:ring-gamusa-red"
                      />
                      <span className="font-sans text-[14px] text-text-primary">Use a different billing address</span>
                    </label>
                  </div>

                  {!billingAddressSame && (
                    <div className="mt-4 p-6 border border-neutral-divider rounded-sm space-y-4 animate-in fade-in slide-in-from-top-2 duration-300 bg-white shadow-sm">
                      <div className="grid grid-cols-2 gap-4">
                        <Input label="First name" required value={billingAddress.firstName} onChange={e => setBillingAddress({...billingAddress, firstName: e.target.value})} />
                        <Input label="Last name" required value={billingAddress.lastName} onChange={e => setBillingAddress({...billingAddress, lastName: e.target.value})} />
                      </div>
                      <Input label="Address" required value={billingAddress.addressLine1} onChange={e => setBillingAddress({...billingAddress, addressLine1: e.target.value})} />
                      <Input label="Apartment, suite, etc. (optional)" value={billingAddress.addressLine2} onChange={e => setBillingAddress({...billingAddress, addressLine2: e.target.value})} />
                      <div className="grid grid-cols-3 gap-4">
                        <Input label="City" required value={billingAddress.city} onChange={e => setBillingAddress({...billingAddress, city: e.target.value})} />
                        <Input label="State" required value={billingAddress.state} onChange={e => setBillingAddress({...billingAddress, state: e.target.value})} />
                        <Input label="PIN code" required value={billingAddress.pincode} onChange={e => setBillingAddress({...billingAddress, pincode: e.target.value})} />
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <Button 
                    type="button" 
                    variant="primary" 
                    size="lg" 
                    className="w-full h-14 text-[15px] shadow-lg" 
                    onClick={handlePlaceOrder}
                    isLoading={isProcessing}
                  >
                    {paymentMethod === 'cod' ? 'Confirm COD Order' : `Pay ${formatINR(total)}`}
                  </Button>

                  <div className="relative py-4">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t border-neutral-divider"></span>
                    </div>
                    <div className="relative flex justify-center text-[12px] uppercase tracking-widest text-text-secondary bg-page-bg px-4">
                      Or
                    </div>
                  </div>

                  <Button 
                    type="button" 
                    variant="outline" 
                    size="lg" 
                    className="w-full h-14 text-[15px] border-[#25D366] text-[#25D366] hover:bg-[#25D366]/5 flex items-center justify-center gap-3" 
                    onClick={handleWhatsAppOrder}
                  >
                    <MessageCircle size={20} fill="#25D366" className="text-[#25D366]" />
                    Order via WhatsApp
                  </Button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>

      {/* Right Column: Order Summary */}
      <div className="w-full md:w-1/2 lg:w-[45%] xl:w-[40%] bg-page-secondary px-6 md:px-12 py-12 md:py-16 order-1 md:order-2">
        <div className="w-full max-w-md mx-auto md:ml-0">
          <div className="space-y-4 mb-8 border-b border-neutral-divider pb-8">
            {items.map(item => (
              <div key={item.id} className="flex gap-4 items-center group">
                <div className="relative w-16 aspect-[3/4] bg-neutral-skeleton rounded-sm overflow-hidden shrink-0">
                  <Image src={item.image_url} alt={item.title} fill className="object-cover" />
                  <div className="absolute -top-2 -right-2 w-5 h-5 bg-text-secondary text-white rounded-full flex items-center justify-center font-sans text-[11px] z-10 shadow-sm">
                    {item.quantity}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-sans font-medium text-[14px] text-text-primary">{item.title}</h4>
                      {item.variant_info && Object.keys(item.variant_info).length > 0 && (
                        <p className="font-sans text-[12px] text-text-secondary">
                          {Object.values(item.variant_info).join(' / ')}
                        </p>
                      )}
                    </div>
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="text-text-secondary hover:text-gamusa-red transition-colors p-1"
                      aria-label="Remove item"
                    >
                      <X size={14} />
                    </button>
                  </div>
                </div>
                <div className="font-sans font-medium text-[14px] text-text-primary">
                  {formatINR(item.price * item.quantity)}
                </div>
              </div>
            ))}
          </div>

          <div className="mb-8">
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="Discount code" 
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="flex-1 px-4 py-2 border border-neutral-border-default rounded-sm font-sans text-[14px] focus:outline-none focus:border-gamusa-red bg-white"
              />
              <Button 
                variant="outline" 
                onClick={applyCoupon} 
                disabled={!couponCode || isApplyingCoupon}
                className="whitespace-nowrap"
              >
                Apply
              </Button>
            </div>
            {discount > 0 && (
              <p className="mt-2 text-[12px] text-semantic-success font-medium flex items-center gap-1">
                <Check size={12} /> Discount of {formatINR(discount)} applied
              </p>
            )}
          </div>

          <div className="space-y-3 font-sans text-[14px] border-b border-neutral-divider pb-6 mb-6">
            <div className="flex justify-between text-text-secondary">
              <span>Subtotal</span>
              <span>{formatINR(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-semantic-success font-medium">
                <span>Discount</span>
                <span>-{formatINR(discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-text-secondary">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between text-text-secondary">
              <span>Estimated Tax (GST 5%)</span>
              <span>{formatINR(gstAmount)}</span>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <span className="font-sans font-medium text-[16px] text-text-primary">Total</span>
            <div className="text-right">
              <span className="font-serif text-3xl text-text-primary block">{formatINR(total)}</span>
              <span className="text-[12px] text-text-secondary block mt-1">Including {formatINR(gstAmount)} in taxes</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

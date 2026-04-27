import { NextResponse } from 'next/server'
import crypto from 'crypto'
import { supabase } from '@/lib/supabase'

export async function POST(req: Request) {
  try {
    const { 
      razorpay_order_id, 
      razorpay_payment_id, 
      razorpay_signature,
      amount,
      cartItems,
      shippingAddress,
      email,
      userId
    } = await req.json()

    const key_secret = process.env.RAZORPAY_KEY_SECRET || 'secret_1234567890'
    const generated_signature = crypto
      .createHmac('sha256', key_secret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex')

    if (generated_signature !== razorpay_signature) {
      if (process.env.NODE_ENV !== 'development' || process.env.RAZORPAY_KEY_SECRET) {
        return NextResponse.json({ error: 'Invalid payment signature' }, { status: 400 })
      }
    }

    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        user_id: userId || null,
        email: email,
        total: amount,
        subtotal: amount,
        fulfillment_status: 'processing',
        payment_status: 'paid',
        razorpay_payment_id: razorpay_payment_id,
        razorpay_order_id: razorpay_order_id,
        shipping_address: shippingAddress,
        billing_address: shippingAddress
      })
      .select('id')
      .single()

    if (orderError) throw orderError

    const orderItemsToInsert = cartItems.map((item: any) => ({
      order_id: order.id,
      product_id: item.product_id,
      variant_id: item.variant_id || null,
      title: item.title,
      quantity: item.quantity,
      unit_price: item.price,
      line_total: item.price * item.quantity,
      variant_info: item.variant_info || {}
    }))

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(orderItemsToInsert)

    if (itemsError) throw itemsError

    return NextResponse.json({ success: true, orderId: order.id })

  } catch (error: any) {
    console.error("Verification error:", error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

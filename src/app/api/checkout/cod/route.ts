import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function POST(req: Request) {
  try {
    const { amount, cartItems, shippingAddress, email, userId } = await req.json()

    // 1. Create order in DB
    const { data: order, error: orderError } = await supabaseAdmin
      .from('orders')
      .insert({
        user_id: userId || null,
        email: email,
        subtotal: amount, // For simplicity in COD if breakdown not provided
        total: amount,
        fulfillment_status: 'processing',
        payment_status: 'pending',
        shipping_address: shippingAddress,
        billing_address: shippingAddress
      })
      .select()
      .single()

    if (orderError) throw orderError

    // 2. Create order items
      const orderItems = cartItems.map((item: any) => ({
        order_id: order.id,
        product_id: item.product_id,
        variant_id: item.variant_id || null,
        title: item.title,
        quantity: item.quantity,
        unit_price: item.price,
        line_total: item.price * item.quantity,
        variant_info: item.variant_info || {}
      }))

    const { error: itemsError } = await supabaseAdmin
      .from('order_items')
      .insert(orderItems)

    if (itemsError) throw itemsError

    return NextResponse.json({ orderId: order.id })
  } catch (error: any) {
    console.error("COD error:", error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

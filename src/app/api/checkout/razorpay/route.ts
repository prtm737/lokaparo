import { NextResponse } from 'next/server'
import Razorpay from 'razorpay'

export async function POST(req: Request) {
  try {
    const { amount } = await req.json()
    
    // Fallback keys for local development if not set
    const key_id = process.env.RAZORPAY_KEY_ID || 'rzp_test_1234567890'
    const key_secret = process.env.RAZORPAY_KEY_SECRET || 'secret_1234567890'

    const razorpay = new Razorpay({
      key_id,
      key_secret,
    })

    const options = {
      amount: Math.round(amount * 100), // convert to paise
      currency: "INR",
      receipt: `rcpt_${Math.random().toString(36).substring(2, 10)}`,
    }

    const order = await razorpay.orders.create(options)

    return NextResponse.json({ orderId: order.id, amount: options.amount, keyId: key_id })
  } catch (error: any) {
    console.error("Razorpay error:", error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

export default function ShippingPage() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto prose prose-neutral">
        <h1 className="font-serif text-4xl text-text-primary mb-12">Shipping & Returns</h1>
        
        <div className="font-sans text-text-secondary space-y-8 leading-relaxed">
          <section>
            <h2 className="text-xl font-medium text-text-primary mb-4">1. Shipping Information</h2>
            <p>We ship our heritage collections worldwide. Standard shipping within India usually takes 5-7 business days. International shipping takes 10-15 business days depending on the destination.</p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-text-primary mb-4">2. Shipping Costs</h2>
            <p>Shipping costs are calculated at checkout based on the weight and destination. We offer free shipping on orders above ₹5,000 within India.</p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-text-primary mb-4">3. Returns & Exchanges</h2>
            <p>Due to the handcrafted nature of our products, we only accept returns if the item is damaged or incorrect. Please contact us within 48 hours of delivery with photos of the damage.</p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-text-primary mb-4">4. Refunds</h2>
            <p>Once your return is received and inspected, we will notify you of the approval or rejection of your refund. Approved refunds will be processed within 7-10 business days.</p>
          </section>

          <section>
            <p className="text-[14px] italic pt-10 border-t border-neutral-divider">
              Last Updated: April 22, 2024
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}

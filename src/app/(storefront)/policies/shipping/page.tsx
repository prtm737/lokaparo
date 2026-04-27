export const metadata = {
  title: 'Shipping Policy | Lokaparo'
}

export default function ShippingPolicyPage() {
  return (
    <div className="pt-[58px] md:pt-[80px] max-w-3xl mx-auto px-6 py-24">
      <h1 className="font-serif text-4xl text-text-primary mb-12 text-center">Shipping & Delivery</h1>
      
      <div className="prose prose-lg mx-auto font-sans text-text-secondary leading-relaxed">
        <h3 className="text-text-primary font-medium text-xl mt-8 mb-4">1. Processing Time</h3>
        <p>
          All ready-to-ship orders are processed within 1-3 business days. Custom-tailored garments and pre-orders of intricate handwoven pieces may take 14-21 business days to complete before shipping. You will be notified via email of the estimated dispatch date.
        </p>

        <h3 className="text-text-primary font-medium text-xl mt-8 mb-4">2. Domestic Shipping (India)</h3>
        <p>
          We offer complimentary standard shipping on all domestic orders above ₹5,000. For orders below this amount, a flat rate of ₹150 applies. Standard delivery takes 3-7 business days depending on your location.
        </p>

        <h3 className="text-text-primary font-medium text-xl mt-8 mb-4">3. International Shipping</h3>
        <p>
          We proudly ship Lokaparo globally via DHL Express. International shipping rates are calculated at checkout based on destination and weight. Please allow 5-10 business days for international delivery. Note that international customers are responsible for any customs duties or taxes levied by their respective countries.
        </p>

        <h3 className="text-text-primary font-medium text-xl mt-8 mb-4">4. Order Tracking</h3>
        <p>
          Once your order has been dispatched, you will receive a shipping confirmation email containing your tracking number and a link to track your package's journey.
        </p>
      </div>
    </div>
  )
}

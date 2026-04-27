export const metadata = {
  title: 'Size Guide | Lokaparo',
  description: 'Indian sizing guide for Lokaparo garments.'
}

export default function SizeGuidePage() {
  return (
    <div className="pt-[58px] md:pt-[80px] max-w-4xl mx-auto px-6 py-24">
      <h1 className="font-serif text-4xl text-text-primary mb-8 text-center">Size Guide</h1>
      <p className="font-sans text-[15px] text-text-secondary text-center mb-16">
        Our garments are tailored using standard Indian sizing conventions. For a perfect fit, please refer to the measurements below or save your custom measurements in your <a href="/account/measurements" className="text-gamusa-red hover:underline">account dashboard</a>.
      </p>

      <div className="overflow-x-auto mb-16">
        <table className="w-full text-left font-sans text-[14px]">
          <thead className="bg-page-secondary text-[12px] uppercase tracking-widest text-text-primary">
            <tr>
              <th className="px-6 py-4 font-medium">Size</th>
              <th className="px-6 py-4 font-medium">Chest (inches)</th>
              <th className="px-6 py-4 font-medium">Waist (inches)</th>
              <th className="px-6 py-4 font-medium">Hips (inches)</th>
              <th className="px-6 py-4 font-medium">Shoulder (inches)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-divider text-text-secondary">
            <tr className="hover:bg-page-bg/50">
              <td className="px-6 py-4 font-medium text-text-primary">XS</td>
              <td className="px-6 py-4">32</td>
              <td className="px-6 py-4">26</td>
              <td className="px-6 py-4">34</td>
              <td className="px-6 py-4">13.5</td>
            </tr>
            <tr className="hover:bg-page-bg/50">
              <td className="px-6 py-4 font-medium text-text-primary">S</td>
              <td className="px-6 py-4">34</td>
              <td className="px-6 py-4">28</td>
              <td className="px-6 py-4">36</td>
              <td className="px-6 py-4">14</td>
            </tr>
            <tr className="hover:bg-page-bg/50">
              <td className="px-6 py-4 font-medium text-text-primary">M</td>
              <td className="px-6 py-4">36</td>
              <td className="px-6 py-4">30</td>
              <td className="px-6 py-4">38</td>
              <td className="px-6 py-4">14.5</td>
            </tr>
            <tr className="hover:bg-page-bg/50">
              <td className="px-6 py-4 font-medium text-text-primary">L</td>
              <td className="px-6 py-4">38</td>
              <td className="px-6 py-4">32</td>
              <td className="px-6 py-4">40</td>
              <td className="px-6 py-4">15</td>
            </tr>
            <tr className="hover:bg-page-bg/50">
              <td className="px-6 py-4 font-medium text-text-primary">XL</td>
              <td className="px-6 py-4">40</td>
              <td className="px-6 py-4">34</td>
              <td className="px-6 py-4">42</td>
              <td className="px-6 py-4">15.5</td>
            </tr>
            <tr className="hover:bg-page-bg/50">
              <td className="px-6 py-4 font-medium text-text-primary">XXL</td>
              <td className="px-6 py-4">42</td>
              <td className="px-6 py-4">36</td>
              <td className="px-6 py-4">44</td>
              <td className="px-6 py-4">16</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="bg-page-secondary p-8 text-center">
        <h3 className="font-serif text-2xl text-text-primary mb-4">Custom Tailoring</h3>
        <p className="font-sans text-[15px] text-text-secondary mb-6">
          Every body is unique. We offer complimentary custom tailoring for all our premium handloom garments to ensure they drape perfectly.
        </p>
        <a href="/account/measurements" className="inline-block border border-gamusa-red text-gamusa-red px-8 py-3 font-sans text-[13px] uppercase tracking-widest hover:bg-gamusa-red hover:text-white transition-colors">
          Add Your Measurements
        </a>
      </div>
    </div>
  )
}

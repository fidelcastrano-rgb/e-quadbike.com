import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Warranty & Service | e-quadbike.co.uk',
  description: 'Details about the warranty coverage for our electric quad bikes and dirt bikes.',
};

export default function WarrantyPage() {
  return (
    <div className="bg-[#050505] text-white min-h-screen py-20 relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-[400px] bg-gradient-to-b from-emerald-950/20 via-transparent to-transparent pointer-events-none z-0" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl relative z-10">
        <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-white mb-8 tracking-tight">Warranty & Service</h1>
        
        <div className="prose prose-invert prose-blue max-w-none text-gray-300 leading-relaxed text-sm sm:text-base space-y-6">
          <p>
            We stand behind the quality and durability of our electric quad bikes and dirt bikes. All our products come with a manufacturer&apos;s warranty to give you peace of mind.
          </p>

          <h2 className="text-xl font-bold text-white mt-8 mb-4">Standard Warranty Coverage</h2>
          <p>
            Our standard manufacturer&apos;s warranty typically covers:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Motor and Frame:</strong> Typically covered for 6 to 12 months against manufacturing defects.</li>
            <li><strong>Battery:</strong> Covered against defects in materials and workmanship. (Note: Battery capacity naturally degrades over time; standard degradation is not covered.)</li>
            <li><strong>Electronic Components:</strong> Covered for manufacturing faults.</li>
          </ul>

          <h2 className="text-xl font-bold text-white mt-8 mb-4">What is Not Covered</h2>
          <p>
            The warranty does not cover:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Normal wear and tear (e.g., tires, brake pads, chains).</li>
            <li>Damage resulting from misuse, accidents, or neglect.</li>
            <li>Damage caused by improper assembly or maintenance.</li>
            <li>Water damage if the vehicle was submerged or ridden in extreme conditions contrary to guidelines.</li>
            <li>Modifications or use of non-approved aftermarket parts.</li>
          </ul>

          <h2 className="text-xl font-bold text-white mt-8 mb-4">Making a Claim</h2>
          <p>
            If you believe your product has a manufacturing defect, please contact our support team immediately. You will need to provide your order number, a description of the issue, and clear photographs or videos illustrating the problem. Our team will guide you through the next steps, which may involve sending replacement parts or arranging a repair.
          </p>
        </div>
      </div>
    </div>
  );
}

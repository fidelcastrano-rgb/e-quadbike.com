import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Delivery Information | e-quadbike.co.uk',
  description: 'Information regarding the delivery of your new electric quad bike or dirt bike.',
};

export default function DeliveryPage() {
  return (
    <div className="bg-[#050505] text-white min-h-screen py-20 relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-[400px] bg-gradient-to-b from-blue-950/20 via-transparent to-transparent pointer-events-none z-0" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl relative z-10">
        <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-white mb-8 tracking-tight">Delivery Information</h1>
        
        <div className="prose prose-invert prose-blue max-w-none text-gray-300 leading-relaxed text-sm sm:text-base space-y-6">
          <p>
            At e-quadbike.co.uk, we are committed to providing a fast, secure, and reliable delivery service for all our high-performance electric quad bikes and dirt bikes.
          </p>

          <h2 className="text-xl font-bold text-white mt-8 mb-4">UK Mainland Delivery</h2>
          <p>
            We offer standard delivery across the UK Mainland. Due to the size and weight of our electric vehicles, they are shipped using specialized freight couriers to ensure they arrive in perfect condition.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Standard Delivery:</strong> Typically takes 3 to 5 working days from the date of dispatch.</li>
            <li><strong>Express Delivery:</strong> Available for select models. Please check product pages for immediate dispatch status.</li>
            <li><strong>Tracking:</strong> Once your order is dispatched, you will receive a tracking number and a link to monitor your delivery status.</li>
          </ul>

          <h2 className="text-xl font-bold text-white mt-8 mb-4">Delivery Costs</h2>
          <p>
            Delivery costs are calculated at checkout based on your specific location and the model you have selected. Occasionally, we offer free UK delivery promotions on specific items.
          </p>

          <h2 className="text-xl font-bold text-white mt-8 mb-4">Receiving Your Delivery</h2>
          <p>
            An adult must be present to sign for the delivery. Please inspect the packaging and the product for any signs of damage before signing the delivery note. If you notice any damage, you must note it on the courier&apos;s documentation and contact our support team immediately.
          </p>
        </div>
      </div>
    </div>
  );
}

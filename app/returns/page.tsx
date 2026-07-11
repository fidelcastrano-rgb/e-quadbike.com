import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Returns Policy | e-quadbike.co.uk',
  description: 'Our returns and refund policy for all electric quad bikes and accessories.',
};

export default function ReturnsPage() {
  return (
    <div className="bg-[#050505] text-white min-h-screen py-20 relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-[400px] bg-gradient-to-b from-red-950/20 via-transparent to-transparent pointer-events-none z-0" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl relative z-10">
        <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-white mb-8 tracking-tight">Returns Policy</h1>
        
        <div className="prose prose-invert prose-blue max-w-none text-gray-300 leading-relaxed text-sm sm:text-base space-y-6">
          <p>
            We want you to be completely satisfied with your purchase. If you change your mind, we have a straightforward returns process in place.
          </p>

          <h2 className="text-xl font-bold text-white mt-8 mb-4">14-Day Right to Cancel</h2>
          <p>
            Under UK Consumer Contracts Regulations, you have the right to cancel your order within 14 days of receiving your goods. To be eligible for a return:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>The item must be unused and in the exact same condition that you received it.</li>
            <li>It must be in the original packaging.</li>
            <li>The vehicle must not have been assembled, ridden, or registered (if road-legal).</li>
          </ul>

          <h2 className="text-xl font-bold text-white mt-8 mb-4">How to Return an Item</h2>
          <p>
            To initiate a return, please contact our customer service team. We will provide you with a return authorization and instructions on how and where to send your package. Please note:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>You will be responsible for paying your own shipping costs for returning your item.</li>
            <li>Because these are large, heavy items, return shipping costs can be substantial. We recommend using a trackable shipping service.</li>
            <li>Original shipping costs are non-refundable.</li>
          </ul>

          <h2 className="text-xl font-bold text-white mt-8 mb-4">Refunds</h2>
          <p>
            Once your return is received and inspected, we will notify you of the approval or rejection of your refund. If approved, your refund will be processed, and a credit will automatically be applied to your original method of payment within a certain amount of days. We may deduct a restocking fee or charges for any damage or missing parts.
          </p>
        </div>
      </div>
    </div>
  );
}

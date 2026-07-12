import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms & Conditions | e-quadbike.co.uk',
  description: 'Terms and conditions for using our website and purchasing our products.',
};

export default function TermsPage() {
  return (
    <div className="bg-[#050505] text-white min-h-screen py-20 relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-[400px] bg-gradient-to-b from-blue-950/20 via-transparent to-transparent pointer-events-none z-0" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl relative z-10">
        <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-white mb-8 tracking-tight">Terms & Conditions</h1>
        
        <div className="prose prose-invert prose-blue max-w-none text-gray-300 leading-relaxed text-sm sm:text-base space-y-6">
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          <p>
            Please read these terms and conditions carefully before using our service. By placing an order with e-quadbike.co.uk, you agree to be bound by these terms.
          </p>

          <h2 className="text-xl font-bold text-white mt-8 mb-4">1. General Overview</h2>
          <p>
            This website is operated by e-quadbike.co.uk. The terms &quot;we&quot;, &quot;us&quot; and &quot;our&quot; refer to e-quadbike.co.uk. We offer this website, including all information, tools, and services available from this site to you, the user, conditioned upon your acceptance of all terms, conditions, policies and notices stated here.
          </p>

          <h2 className="text-xl font-bold text-white mt-8 mb-4">2. Product Information and Safety</h2>
          <p>
            The products sold on this website are powerful vehicles and must be used responsibly. You acknowledge that riding electric quad bikes and dirt bikes carries inherent risks. You agree to read and follow all safety instructions provided by the manufacturer. Road legal models must only be used on public roads if fully registered, taxed, and insured in accordance with UK law. Off-road models must only be used on private land with the landowner&apos;s permission.
          </p>

          <h2 className="text-xl font-bold text-white mt-8 mb-4">3. Pricing and Availability</h2>
          <p>
            All prices are subject to change without notice. We reserve the right at any time to modify or discontinue a product without notice at any time. We shall not be liable to you or to any third-party for any modification, price change, suspension or discontinuance of a product.
          </p>

          <h2 className="text-xl font-bold text-white mt-8 mb-4">4. Governing Law</h2>
          <p>
            These Terms of Service and any separate agreements whereby we provide you services shall be governed by and construed in accordance with the laws of the United Kingdom.
          </p>
        </div>
      </div>
    </div>
  );
}

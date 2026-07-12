import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | e-quadbike.co.uk',
  description: 'How we collect, use, and protect your personal information.',
};

export default function PrivacyPage() {
  return (
    <div className="bg-[#050505] text-white min-h-screen py-20 relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-[400px] bg-gradient-to-b from-blue-950/20 via-transparent to-transparent pointer-events-none z-0" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl relative z-10">
        <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-white mb-8 tracking-tight">Privacy Policy</h1>
        
        <div className="prose prose-invert prose-blue max-w-none text-gray-300 leading-relaxed text-sm sm:text-base space-y-6">
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          <p>
            This Privacy Policy describes how e-quadbike.co.uk collects, uses, and discloses your Personal Information when you visit or make a purchase from our site.
          </p>

          <h2 className="text-xl font-bold text-white mt-8 mb-4">Collecting Personal Information</h2>
          <p>
            When you visit the Site, we collect certain information about your device, your interaction with the Site, and information necessary to process your purchases. We may also collect additional information if you contact us for customer support. In this Privacy Policy, we refer to any information that can uniquely identify an individual as &quot;Personal Information&quot;.
          </p>

          <h2 className="text-xl font-bold text-white mt-8 mb-4">Using Personal Information</h2>
          <p>
            We use your personal Information to provide our services to you, which includes: offering products for sale, processing payments, shipping and fulfillment of your order, and keeping you up to date on new products, services, and offers.
          </p>

          <h2 className="text-xl font-bold text-white mt-8 mb-4">Data Retention</h2>
          <p>
            When you place an order through the Site, we will retain your Personal Information for our records unless and until you ask us to erase this information.
          </p>

          <h2 className="text-xl font-bold text-white mt-8 mb-4">Your Rights</h2>
          <p>
            If you are a resident of the EEA or UK, you have the right to access the Personal Information we hold about you, to port it to a new service, and to ask that your Personal Information be corrected, updated, or erased. If you would like to exercise these rights, please contact us.
          </p>
        </div>
      </div>
    </div>
  );
}

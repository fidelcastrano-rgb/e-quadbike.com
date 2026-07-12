import { Metadata } from 'next';
import { Mail, MapPin, Phone } from 'lucide-react';
import { ContactForm } from '../../components/contact/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us | e-quadbike.co.uk',
  description: 'Get in touch with the e-quadbike.co.uk team. We are here to help you find the perfect electric quad bike.',
  openGraph: {
    title: 'Contact Us | e-quadbike.co.uk',
    description: 'Get in touch with the e-quadbike.co.uk team. We are here to help you find the perfect electric quad bike.',
    url: 'https://www.e-quadbike.co.uk/contact',
  },
  alternates: {
    canonical: 'https://www.e-quadbike.co.uk/contact',
  }
};

export default function ContactPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "mainEntity": {
      "@type": "LocalBusiness",
      "name": "e-quadbike.co.uk",
      "image": "https://e-quadbike.co.uk/logo.png",
      "telephone": "0800 123 4567",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "123 Eco Way",
        "addressLocality": "London",
        "postalCode": "EC1A 1BB",
        "addressCountry": "UK"
      }
    }
  };

  return (
    <div className="bg-[#050505] text-white min-h-screen py-24 relative overflow-hidden">
      {/* Schema Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      {/* Background Ambience */}
      <div className="absolute inset-x-0 top-0 h-[500px] bg-gradient-to-b from-blue-950/15 via-transparent to-transparent pointer-events-none z-0" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="mb-4 inline-flex px-3 py-1 border border-blue-500/20 bg-blue-500/5 rounded-full text-[10px] uppercase tracking-wider text-blue-400 font-semibold">
            Support & Inquiry Centre
          </div>
          <h1 className="text-4xl md:text-6xl font-heading font-extrabold text-white mb-4 tracking-tighter">
            Get in Touch
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Have a question about our electric quad bikes? Need help choosing the right model? Our expert team is here to assist you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-start">
          {/* Contact Form with Elegant Dark Aesthetics */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          {/* Contact Details with Elegant Dark Elements */}
          <div className="lg:col-span-5 flex flex-col justify-center gap-8 lg:pl-6">
            
            <div className="flex gap-6 p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/30 transition-colors">
              <div className="flex-shrink-0 w-14 h-14 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-center text-blue-400">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Call Us</h3>
                <p className="text-xs text-gray-400 mb-2">Mon-Fri from 9am to 6pm.</p>
                <a href="tel:08001234567" className="text-xl font-extrabold text-blue-400 hover:text-blue-300 transition-colors">
                  0800 123 4567
                </a>
              </div>
            </div>

            <div className="flex gap-6 p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-500/30 transition-colors">
              <div className="flex-shrink-0 w-14 h-14 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-400">
                <Mail className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Email Us</h3>
                <p className="text-xs text-gray-400 mb-2">Our team usually replies in 2 hours.</p>
                <a href="mailto:sales@e-quadbike.co.uk" className="text-xl font-extrabold text-blue-400 hover:text-blue-300 transition-colors">
                  sales@e-quadbike.co.uk
                </a>
              </div>
            </div>

            <div className="flex gap-6 p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/30 transition-colors">
              <div className="flex-shrink-0 w-14 h-14 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-center text-blue-400">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Visit Us</h3>
                <p className="text-xs text-gray-400 mb-2 font-medium">Viewings by appointment only.</p>
                <address className="not-italic text-sm text-gray-300 space-y-1">
                  <p className="font-bold text-white">Base Camp Showroom</p>
                  <p>123 Eco Way</p>
                  <p>London, EC1A 1BB</p>
                </address>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions | e-quadbike.co.uk',
  description: 'Find answers to common questions about electric quad bikes, battery life, maintenance, and UK road laws.',
  openGraph: {
    title: 'Frequently Asked Questions | e-quadbike.co.uk',
    description: 'Find answers to common questions about electric quad bikes, battery life, maintenance, and UK road laws.',
    url: 'https://www.e-quadbike.co.uk/faq',
  },
  alternates: {
    canonical: 'https://www.e-quadbike.co.uk/faq',
  }
};

const FAQS = [
  {
    question: "Are electric quad bikes road legal in the UK?",
    answer: "Some electric quad bikes are road legal, provided they are homologated for road use, registered with the DVLA, taxed, insured, and display a number plate. You will also need a valid full UK driving licence to ride one on public roads. Always check the specific model's specifications."
  },
  {
    question: "How long does the battery last on a single charge?",
    answer: "Battery life varies significantly by model, battery capacity, and riding conditions. Our adult off-road and utility models typically offer a range of 30 to 50 miles per charge. Kids' models generally offer 1 to 2 hours of continuous riding."
  },
  {
    question: "How long does it take to charge an electric quad bike?",
    answer: "Charging times depend on the battery size and the charger used. Standard charging from a 3-pin UK plug socket usually takes between 6 to 8 hours from empty. Some models support fast charging, which can reduce this time significantly."
  },
  {
    question: "What maintenance does an electric quad bike require?",
    answer: "Electric quad bikes require much less maintenance than petrol models. There are no oil changes, spark plugs, or air filters to worry about. Routine maintenance mainly involves checking tyre pressures, brake wear, keeping the chain/belt clean (if applicable), and ensuring the battery is charged correctly."
  }
];

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQS.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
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

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl relative z-10">
        <div className="text-center mb-20">
          <div className="mb-4 inline-flex px-3 py-1 border border-blue-500/20 bg-blue-500/5 rounded-full text-[10px] uppercase tracking-wider text-blue-400 font-semibold">
            Help Desk & Knowledge Base
          </div>
          <h1 className="text-4xl md:text-6xl font-heading font-extrabold text-white mb-4 tracking-tighter">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Everything you need to know about our electric ATVs, technology, charging and UK road compliance.
          </p>
        </div>

        <div className="space-y-6">
          {FAQS.map((faq, index) => (
            <div 
              key={index} 
              className="bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-md hover:border-blue-500/40 transition-all duration-300 group"
            >
              <h3 className="text-xl font-extrabold text-white mb-3 tracking-tight group-hover:text-blue-400 transition-colors flex items-start gap-3">
                <span className="text-blue-500 font-mono">Q.</span>
                {faq.question}
              </h3>
              <div className="text-gray-300 leading-relaxed text-sm sm:text-base pl-6 border-l border-white/5 space-y-2">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

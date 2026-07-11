import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cookie Policy | e-quadbike.co.uk',
  description: 'How we use cookies to improve your browsing experience.',
};

export default function CookiesPage() {
  return (
    <div className="bg-[#050505] text-white min-h-screen py-20 relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-[400px] bg-gradient-to-b from-blue-950/20 via-transparent to-transparent pointer-events-none z-0" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl relative z-10">
        <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-white mb-8 tracking-tight">Cookie Policy</h1>
        
        <div className="prose prose-invert prose-blue max-w-none text-gray-300 leading-relaxed text-sm sm:text-base space-y-6">
          <p>
            This Cookie Policy explains what cookies are and how we use them on e-quadbike.co.uk. You should read this policy so you can understand what type of cookies we use, or the information we collect using cookies and how that information is used.
          </p>

          <h2 className="text-xl font-bold text-white mt-8 mb-4">What are cookies?</h2>
          <p>
            Cookies are small text files that are used to store small pieces of information. The cookies are stored on your device when the website is loaded on your browser. These cookies help us make the website function properly, make the website more secure, provide better user experience, and understand how the website performs and to analyze what works and where it needs improvement.
          </p>

          <h2 className="text-xl font-bold text-white mt-8 mb-4">How do we use cookies?</h2>
          <p>
            As most of the online services, our website uses first-party and third-party cookies for a number of purposes. The first-party cookies are mostly necessary for the website to function the right way, and they do not collect any of your personally identifiable data.
          </p>
          <p>
            The third-party cookies used on our websites are used mainly for understanding how the website performs, how you interact with our website, keeping our services secure, providing advertisements that are relevant to you, and all in all providing you with a better and improved user experience and help speed up your future interactions with our website.
          </p>

          <h2 className="text-xl font-bold text-white mt-8 mb-4">What types of cookies do we use?</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Essential:</strong> Some cookies are essential for you to be able to experience the full functionality of our site. They allow us to maintain user sessions and prevent any security threats.</li>
            <li><strong>Statistics:</strong> These cookies store information like the number of visitors to the website, the number of unique visitors, which pages of the website have been visited, the source of the visit etc.</li>
            <li><strong>Marketing:</strong> Our website may display advertisements. These cookies are used to personalize the advertisements that we show to you so that they are meaningful to you.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

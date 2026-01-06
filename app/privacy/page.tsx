import Nav from "../components/Nav";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-blue-50">
      <Nav />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent">
            Privacy Policy
          </h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 mb-8 text-sm">
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
            
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">Introduction</h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                At Oddly Made, we take your privacy seriously. This Privacy Policy explains how we collect, 
                use, disclose, and safeguard your information when you use our services, including our 
                apps, games, and sticker products.
              </p>
            </section>
            
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">Information We Collect</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                We may collect information that you provide directly to us, including:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
                <li>Personal information such as name and email address when you contact us</li>
                <li>Usage data and analytics information when you use our apps and games</li>
                <li>Device information including device type, operating system, and unique identifiers</li>
                <li>Location data if you grant us permission to access your location</li>
              </ul>
            </section>
            
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">How We Use Your Information</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                We use the information we collect to:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
                <li>Provide, maintain, and improve our services</li>
                <li>Respond to your inquiries and provide customer support</li>
                <li>Send you updates and promotional communications (with your consent)</li>
                <li>Monitor and analyze usage patterns to enhance user experience</li>
                <li>Detect, prevent, and address technical issues and security threats</li>
              </ul>
            </section>
            
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">Data Sharing and Disclosure</h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                We do not sell your personal information. We may share your information only in the 
                following circumstances:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
                <li>With service providers who assist us in operating our services</li>
                <li>When required by law or to protect our rights and safety</li>
                <li>In connection with a business transfer or merger</li>
                <li>With your explicit consent</li>
              </ul>
            </section>
            
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">Data Security</h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                We implement appropriate technical and organizational measures to protect your personal 
                information against unauthorized access, alteration, disclosure, or destruction. However, 
                no method of transmission over the internet is 100% secure.
              </p>
            </section>
            
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">Your Rights</h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Depending on your location, you may have certain rights regarding your personal information, 
                including the right to access, correct, delete, or restrict the processing of your data. 
                To exercise these rights, please contact us using the information provided in our Contact Us page.
              </p>
            </section>
            
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">Changes to This Policy</h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                We may update this Privacy Policy from time to time. We will notify you of any changes by 
                posting the new Privacy Policy on this page and updating the "Last updated" date.
              </p>
            </section>
            
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">Contact Us</h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                If you have any questions about this Privacy Policy, please contact us at:
              </p>
              <p className="text-gray-700">
                Email: privacy@oddlymade.com<br />
                Address: [Your Address Here]
              </p>
            </section>
          </div>
        </div>
      </main>
      
      <footer className="border-t border-gray-200 mt-20 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-600">
          <p>&copy; {new Date().getFullYear()} Oddly Made. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}


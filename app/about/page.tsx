import Nav from "../components/Nav";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-blue-50">
      <Nav />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent">
            About Us
          </h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 mb-6 text-lg leading-relaxed">
              Welcome to Oddly Made, a creative hub dedicated to crafting exceptional digital experiences. 
              We are passionate about bringing together the best of apps, games, and stickers in one 
              unified platform.
            </p>
            
            <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">Our Mission</h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Our mission is to create innovative and engaging digital products that enhance the way 
              people interact with technology. We believe in the power of creativity and the importance 
              of user experience in everything we build.
            </p>
            
            <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">What We Do</h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              At Oddly Made, we specialize in developing mobile applications, creating entertaining games, 
              and designing expressive sticker packs. Our team combines technical expertise with 
              creative vision to deliver products that users love.
            </p>
            
            <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">Our Values</h2>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
              <li>Innovation and creativity in every project</li>
              <li>User-centered design and development</li>
              <li>Quality and attention to detail</li>
              <li>Continuous learning and improvement</li>
            </ul>
            
            <p className="text-gray-700 mt-8 leading-relaxed">
              Thank you for being part of our journey. We're excited to continue creating amazing 
              experiences for you.
            </p>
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


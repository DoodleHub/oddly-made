import Link from "next/link";

export default function Nav() {
  return (
    <nav className="w-full border-b border-pink-200/20 bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent">
            Oddly Made
          </Link>
          <div className="flex gap-6">
            <Link 
              href="/about" 
              className="text-gray-700 hover:text-pink-500 transition-colors font-medium"
            >
              About
            </Link>
            <Link 
              href="/contact" 
              className="text-gray-700 hover:text-blue-500 transition-colors font-medium"
            >
              Contact Us
            </Link>
            <Link 
              href="/privacy" 
              className="text-gray-700 hover:text-pink-500 transition-colors font-medium"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}


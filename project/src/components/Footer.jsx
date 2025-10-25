import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-300 py-10 px-6 md:px-16 border-t border-yellow-600">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Logo & Description */}
        <div>
          <h2 className="text-2xl font-bold text-yellow-500 mb-3">GoldenCart</h2>
          <p className="text-sm leading-relaxed">
            Discover premium products and enjoy luxury shopping with our exclusive black and gold aesthetic.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-yellow-500 mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-yellow-400 transition-colors">Home</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition-colors">Shop</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition-colors">Contact</a></li>
          </ul>
        </div>

        {/* Customer Service */}
        <div>
          <h3 className="text-lg font-semibold text-yellow-500 mb-4">Customer Service</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-yellow-400 transition-colors">FAQs</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition-colors">Shipping & Returns</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition-colors">Terms & Conditions</a></li>
          </ul>
        </div>

        {/* Newsletter & Socials */}
        <div>
          <h3 className="text-lg font-semibold text-yellow-500 mb-4">Stay Connected</h3>
          <p className="text-sm mb-3">Subscribe for exclusive offers & updates:</p>
          <form className="flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 px-3 py-2 rounded-md bg-gray-900 border border-yellow-600 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-yellow-400"
            />
            <button
              type="submit"
              className="bg-yellow-600 hover:bg-yellow-500 text-black font-semibold px-4 py-2 rounded-md transition"
            >
              Subscribe
            </button>
          </form>

          <div className="flex gap-4 mt-5">
            <a href="#" className="p-2 bg-gray-900 rounded-full hover:bg-yellow-600 transition-colors">
              <FaFacebookF className="text-yellow-500 hover:text-black" />
            </a>
            <a href="#" className="p-2 bg-gray-900 rounded-full hover:bg-yellow-600 transition-colors">
              <FaInstagram className="text-yellow-500 hover:text-black" />
            </a>
            <a href="#" className="p-2 bg-gray-900 rounded-full hover:bg-yellow-600 transition-colors">
              <FaTwitter className="text-yellow-500 hover:text-black" />
            </a>
            <a href="#" className="p-2 bg-gray-900 rounded-full hover:bg-yellow-600 transition-colors">
              <FaLinkedinIn className="text-yellow-500 hover:text-black" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-yellow-700 mt-10 pt-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} <span className="text-yellow-500 font-semibold">GoldenCart</span>. All rights reserved.
      </div>
    </footer>
  );
}

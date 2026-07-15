import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* Brand */}
        <div>
          <h1 className="text-3xl font-bold text-yellow-400">
            Subash Store
          </h1>
          <p className="mt-4 text-gray-400">
            Discover premium fashion for every occasion. Quality,
            elegance, and comfort in one place.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Quick Links</h2>
          <ul className="space-y-2 text-gray-400">
            <li className="hover:text-yellow-400 cursor-pointer">Home</li>
            <li className="hover:text-yellow-400 cursor-pointer">Products</li>
            <li className="hover:text-yellow-400 cursor-pointer">Cart</li>
            <li className="hover:text-yellow-400 cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Customer Support */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Customer Support</h2>
          <ul className="space-y-2 text-gray-400">
            <li>Email: support@subashstore.com</li>
            <li>Phone: +91 98++5 +++10</li>
            <li>Mon - Sat : 9 AM - 7 PM</li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Follow Us</h2>

          <div className="flex gap-4 text-2xl">
            <a href="" className="hover:text-blue-500">
              Facebook
            </a>

            <a href="#" className="hover:text-pink-500">
              Instagram
            </a>

            <a href="#" className="hover:text-sky-400">
              Twitter
            </a>
          </div>
        </div>

      </div>

      <div className="border-t border-gray-700 py-4 text-center text-gray-400">
        © 2026 Subash Store. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;
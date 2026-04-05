import React from "react";
import { Facebook, Twitter, Instagram, Copyright } from "lucide-react";

function Footer() {
  return (
    <footer className="w-full font-[Montserrat] bg-[#FAFAFA]">
      {/* ÜST KISIM */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between py-10 gap-6">
          <h3 className="text-xl font-bold text-[#252B42]">Bandage</h3>

          <div className="flex items-center gap-4 text-gray-700">
            <span className="w-6 h-6 flex items-end justify-center rounded-full bg-[#23A6F0] cursor-pointer">
              <Facebook size={20} className="text-white" fill="white" />
            </span>
            <span className="cursor-pointer">
              <Instagram size={24} color="#23A6F0" />
            </span>
            <span className="cursor-pointer">
              <Twitter size={24} fill="#23A6F0" color="#FFFFFF" />
            </span>
          </div>
        </div>
      </div>

      {/* ORTA KISIM */}
      <div className="w-full bg-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 py-[50px]">
          {/* Company Info */}
          <div>
            <h4 className="font-bold text-[14px] text-[#252B42] mb-4">
              Company Info
            </h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="hover:text-gray-900 cursor-pointer">About Us</li>
              <li className="hover:text-gray-900 cursor-pointer">Carrier</li>
              <li className="hover:text-gray-900 cursor-pointer">We are hiring</li>
              <li className="hover:text-gray-900 cursor-pointer">Blog</li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold text-[14px] text-[#252B42] mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="hover:text-gray-900 cursor-pointer">About Us</li>
              <li className="hover:text-gray-900 cursor-pointer">Carrier</li>
              <li className="hover:text-gray-900 cursor-pointer">We are hiring</li>
              <li className="hover:text-gray-900 cursor-pointer">Blog</li>
            </ul>
          </div>

          {/* Features */}
          <div>
            <h4 className="font-bold text-[14px] text-[#252B42] mb-4">
              Features
            </h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="hover:text-gray-900 cursor-pointer">
                Business Marketing
              </li>
              <li className="hover:text-gray-900 cursor-pointer">User Analytic</li>
              <li className="hover:text-gray-900 cursor-pointer">Live Chat</li>
              <li className="hover:text-gray-900 cursor-pointer">
                Unlimited Support
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-bold text-[14px] text-[#252B42] mb-4">
              Resources
            </h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="hover:text-gray-900 cursor-pointer">iOS & Android</li>
              <li className="hover:text-gray-900 cursor-pointer">Watch a demo</li>
              <li className="hover:text-gray-900 cursor-pointer">Customers</li>
              <li className="hover:text-gray-900 cursor-pointer">API</li>
            </ul>
          </div>

          {/* Get In Touch */}
          <div className="w-full">
            <h4 className="font-bold text-[14px] text-[#252B42] mb-4">
              Get In Touch
            </h4>

            <div className="flex w-full">
              <input
                type="email"
                placeholder="Your Email"
                className="w-full min-w-0 text-sm flex-1 px-4 py-2 border border-gray-300 rounded-l-md focus:outline-none"
              />
              <button className="px-4 py-2 text-sm bg-[#23A6F0] text-white rounded-r-md whitespace-nowrap">
                Subscribe
              </button>
            </div>

            <span className="text-[8px] block mt-2 text-gray-400">
              Lore imp sum dolor Amit
            </span>
          </div>
        </div>
      </div>

      {/* ALT KISIM */}
      <p className="text-xs text-gray-600 text-center">
        {/* Desktop: tek satır */}
        <span className="hidden md:inline">
          Made With Love By Finland All Right Reserved
        </span>

        {/* Mobil: iki satır */}
        <span className="md:hidden">
          Made With Love By <br />
          Finland All Right Reserved
        </span>
      </p>
    </footer>
  );
}

export default Footer;
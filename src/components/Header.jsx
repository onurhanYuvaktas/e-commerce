import React, { useState } from "react";
import {
  Phone,
  Mail,
  Instagram,
  Twitter,
  Youtube,
  Facebook,
  Heart,
  ShoppingCart,
  Search,
  UserRound,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

function Header() {
  const [openShopMenu, setOpenShopMenu] = useState(false);   // desktop hover dropdown
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false); // mobile hamburger
  const [mobileShopOpen, setMobileShopOpen] = useState(false); // mobile shop accordion

  const container = "max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8";

  return (
    <header className="w-full font-[Montserrat]">
      {/* -------- TOP BAR -------- */}
      <div className="hidden md:block bg-[#252B42] text-white">
        <div className={`${container} h-[58px] flex items-center justify-between text-[12px] sm:text-[14px] font-bold tracking-[0.2px]`}>
          {/* Left (desktop/tablet) */}
          <div className="hidden sm:flex items-center gap-6">
            <span className="flex items-center gap-[5px]">
              <Phone size={16} color="white" /> (225) 555-0118
            </span>
            <span className="flex items-center gap-[5px]">
              <Mail size={16} color="white" /> michelle.rivera@example.com
            </span>
          </div>

          {/* Mobile left: compact */}
          <div className="sm:hidden flex items-center gap-3">
            <Phone size={16} color="white" />
            <Mail size={16} color="white" />
          </div>

          {/* Center */}
          <div className="hidden md:block">
            Follow Us and get a chance to win 80% off
          </div>

          {/* Right */}
          <div className="flex items-center gap-2.5">
            <span className="hidden lg:inline">Follow Us :</span>
            <div className="flex items-center gap-3 cursor-pointer">
              <span className="cursor-pointer"><Instagram size={16} color="white" /></span>
              <span className="cursor-pointer"><Youtube size={16} color="white" /></span>
              <span className="w-5 h-5 flex items-end justify-center rounded-full bg-white cursor-pointer">
                <Facebook size={16} className="text-[#252B42]" fill="#252B42" />
              </span>
              <span className="cursor-pointer"><Twitter size={16} fill="white" color="white" /></span>
            </div>
          </div>
        </div>
      </div>

      {/* -------- MAIN NAV BAR -------- */}
      <div className="bg-white">
        <div className={`${container} h-16 flex items-center justify-between`}>
          {/* Logo */}
          <div className="text-2xl font-bold text-[#252B42]">
            Bandage
          </div>

          {/* Desktop NAV LINKS */}
          <nav className="hidden md:flex items-center gap-8 text-sm text-[#737373] font-bold">
            <a href="/">Home</a>

            {/* SHOP DROPDOWN (desktop hover) */}
            <div
              className="relative cursor-pointer"
              onMouseEnter={() => setOpenShopMenu(true)}
              onMouseLeave={() => setOpenShopMenu(false)}
            >
              <span className="flex items-center gap-1">
                Shop <ChevronDown size={16} className="ml-1" />
              </span>

              {openShopMenu && (
                <div className="absolute top-6 left-0 bg-white shadow-lg border rounded-lg p-6 flex gap-12 z-50">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-[#252B42]">Kadın</h4>
                    <p className="text-sm cursor-pointer hover:underline">Bags</p>
                    <p className="text-sm cursor-pointer hover:underline">Belts</p>
                    <p className="text-sm cursor-pointer hover:underline">Cosmetics</p>
                    <p className="text-sm cursor-pointer hover:underline">Hats</p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold text-[#252B42]">Erkek</h4>
                    <p className="text-sm cursor-pointer hover:underline">Bags</p>
                    <p className="text-sm cursor-pointer hover:underline">Belts</p>
                    <p className="text-sm cursor-pointer hover:underline">Cosmetics</p>
                    <p className="text-sm cursor-pointer hover:underline">Hats</p>
                  </div>
                </div>
              )}
            </div>

            <a href="/">About</a>
            <a href="/">Blog</a>
            <a href="/">Contact</a>
            <a href="/">Pages</a>
          </nav>

          {/* Desktop RIGHT ICONS */}
          <div className="hidden md:flex items-center gap-6 text-sm">
            <div className="flex items-center gap-[5px] text-[#23A6F0] text-[12px] font-bold">
              <UserRound size={16} color="#23A6F0" />
              Login / Register
            </div>

            <button className="flex items-center gap-[5px] text-[#23A6F0]">
              <Search size={16} color="#23A6F0" />
            </button>

            <button className="flex items-center gap-[5px] text-[#23A6F0] text-[12px]">
              <ShoppingCart size={16} color="#23A6F0" />
              1
            </button>

            <button className="flex items-center gap-[5px] text-[#23A6F0] text-[12px]">
              <Heart size={16} color="#23A6F0" />
              1
            </button>
          </div>

          {/* Mobile controls */}
          <div className="md:hidden flex items-center gap-4">
            <button className="text-[#252B42]">
              <Search size={20} />
            </button>
            <button className="text-[#252B42]">
              <ShoppingCart size={20} />
            </button>

            <button
              onClick={() => setMobileMenuOpen((p) => !p)}
              className="text-[#252B42]"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {mobileMenuOpen && (
          <div className={`${container} md:hidden pb-4`}>
            <div className="flex flex-col items-center gap-3 text-[30px] my-20 text-[#737373] font-bold">
              <a href="/" onClick={() => setMobileMenuOpen(false)}>Home</a>
              <a href="/" onClick={() => setMobileMenuOpen(false)}>Product</a>
              <a href="/" onClick={() => setMobileMenuOpen(false)}>Pricing</a>
              <a href="/" onClick={() => setMobileMenuOpen(false)}>Contact</a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
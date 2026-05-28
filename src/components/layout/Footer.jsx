import { Link } from 'react-router-dom';
import { Globe, Camera, MessageCircle, Video, MapPin, Phone, Mail } from 'lucide-react';

const footerLinks = {
  Shop: [
    { label: 'Living Room', path: '/shop/living-room' },
    { label: 'Bedroom', path: '/shop/bedroom' },
    { label: 'Dining', path: '/shop/dining' },
    { label: 'Office', path: '/shop/office' },
    { label: 'Outdoor', path: '/shop/outdoor' },
    { label: 'Storage', path: '/shop/storage' },
  ],
  Company: [
    { label: 'About Us', path: '/about' },
    { label: 'Careers', path: '/careers' },
    { label: 'Press', path: '/press' },
    { label: 'Blog', path: '/blog' },
  ],
  Support: [
    { label: 'Contact Us', path: '/contact' },
    { label: 'Track Order', path: '/account/orders' },
    { label: 'Returns', path: '/returns' },
    { label: 'FAQ', path: '/faq' },
    { label: 'Warranty', path: '/warranty' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#1C1008] text-[#EDE0CE]">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-full bg-[#C9883A]/20 flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-[#C9883A]" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3 17V10a2 2 0 012-2h14a2 2 0 012 2v7" strokeLinecap="round"/>
                  <path d="M1 17h22" strokeLinecap="round"/>
                  <path d="M4 8V6a2 2 0 012-2h12a2 2 0 012 2v2" strokeLinecap="round"/>
                  <path d="M3 17v2m18-2v2" strokeLinecap="round"/>
                </svg>
              </div>
              <div>
                <span className="font-['Playfair_Display'] text-xl font-bold text-[#EDE0CE]">LivingWith</span>
                <span className="font-['Playfair_Display'] text-xl font-bold text-[#C9883A]">Luxe</span>
              </div>
            </div>
            <p className="font-['DM_Sans'] text-sm text-[#7A6652] leading-relaxed mb-6 max-w-sm">
              Crafting heirloom-quality furniture that tells a story. Each piece is designed to be lived with, loved, and passed down.
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-sm text-[#7A6652]">
                <MapPin size={16} className="text-[#C9883A] mt-0.5 flex-shrink-0" />
                <span className="font-['DM_Sans']">42 Furniture Lane, Jodhpur, Rajasthan 342001, India</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[#7A6652]">
                <Phone size={16} className="text-[#C9883A] flex-shrink-0" />
                <a href="tel:+918001234567" className="font-['DM_Sans'] hover:text-[#C9883A] transition-colors">+91 800 123 4567</a>
              </div>
              <div className="flex items-center gap-3 text-sm text-[#7A6652]">
                <Mail size={16} className="text-[#C9883A] flex-shrink-0" />
                <a href="mailto:hello@livingwithluxe.in" className="font-['DM_Sans'] hover:text-[#C9883A] transition-colors">hello@livingwithluxe.in</a>
              </div>
            </div>
            {/* Social */}
            <div className="flex gap-3 mt-6">
              {[Camera, Globe, MessageCircle, Video].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full bg-[#3B1F0A] flex items-center justify-center text-[#7A6652] hover:bg-[#C9883A] hover:text-white transition-all duration-200">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="font-['Josefin_Sans'] text-xs font-semibold tracking-widest uppercase text-[#C9883A] mb-4">{section}</h4>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link.label}>
                    <Link to={link.path}
                      className="font-['DM_Sans'] text-sm text-[#7A6652] hover:text-[#EDE0CE] transition-colors duration-200">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#3B1F0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-['DM_Sans'] text-xs text-[#7A6652] text-center">
            © {new Date().getFullYear()} LivingWithLuxe. All rights reserved. | Crafted with ♥ in India.
          </p>
          <div className="flex items-center gap-2 flex-wrap justify-center">
            {['Visa', 'Mastercard', 'UPI', 'Razorpay', 'EMI', 'COD'].map(payment => (
              <span key={payment} className="px-2.5 py-1 bg-[#3B1F0A] rounded text-[10px] font-['Josefin_Sans'] font-semibold text-[#7A6652] tracking-wider uppercase">
                {payment}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

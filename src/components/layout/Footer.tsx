import Link from 'next/link';
import { BookOpen, MapPin, Phone, Mail, Facebook, Twitter, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="footer" className="bg-emerald-950 text-emerald-50 relative">
      <div className="container mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-lg bg-card/10 flex items-center justify-center">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold font-display text-xl leading-none">Jidda Standard</h3>
                <p className="text-xs opacity-80">Academy</p>
              </div>
            </div>
            <p className="text-sm opacity-80 leading-relaxed mb-6">
              Nurturing future leaders through a blend of excellent Western and Arabic education,
              instilling moral values and academic prowess.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: 'About Us', path: '/about' },
                { name: 'Academics', path: '/academics' },
                { name: 'Admissions', path: '/admissions' },
                { name: 'News & Events', path: '/news' },
                { name: 'Gallery', path: '/gallery' },
                { name: 'Contact', path: '/contact' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    className="text-sm opacity-80 hover:opacity-100 transition-opacity flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Departments */}
          <div>
            <h4 className="font-semibold mb-6 text-lg">Departments</h4>
            <ul className="space-y-3">
              {[
                'Nursery/Primary',
                'Junior Secondary',
                'Senior Secondary',
                'Tahfeez (Memorization)',
                'Islamiyyah',
                'Adult Education',
              ].map((item) => (
                <li key={item} className="text-sm opacity-80 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-6 text-lg">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm opacity-90">
                <MapPin className="w-5 h-5 shrink-0 text-accent" />
                <span>Jidda Standard Academy

                  Zaria, Kaduna State

                  Nigeria</span>
              </li>
              <li className="flex items-center gap-3 text-sm opacity-90">
                <Phone className="w-5 h-5 shrink-0 text-accent" />
                <a href="tel:+2348012345678" className="hover:text-accent transition-colors">+234 801 234 5678</a>
              </li>
              <li className="flex items-center gap-3 text-sm opacity-90">
                <Mail className="w-5 h-5 shrink-0 text-accent" />
                <a href="mailto:info@jiddastandard.edu.ng" className="hover:text-accent transition-colors">info@jiddastandard.edu.ng</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-black/5">
        <div className="container mx-auto px-4 md:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs opacity-60">
            <p>&copy; {new Date().getFullYear()} Jidda Standard Academy. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:opacity-100">Privacy Policy</a>
              <a href="#" className="hover:opacity-100">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

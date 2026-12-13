import Link from "next/link";
import { FOOTER_LINKS, SITE_NAME } from "@/lib/constants";
import { Building2, Mail, Phone, MapPin } from "lucide-react";

const SOCIAL_LINKS = [
  {
    label: "Facebook",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.5v3h2.8v8h3.2z" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/919000400701",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.31 20.62C8.76 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM17.85 16.01C17.61 16.69 16.45 17.31 15.89 17.39C15.39 17.46 14.76 17.49 14.07 17.27C13.65 17.14 13.11 16.96 12.42 16.66C9.52 15.41 7.63 12.49 7.48 12.3C7.34 12.1 6.3 10.72 6.3 9.29C6.3 7.86 7.05 7.16 7.31 6.87C7.58 6.58 7.89 6.51 8.08 6.51C8.27 6.51 8.47 6.51 8.64 6.52C8.82 6.53 9.06 6.45 9.3 7.03C9.54 7.61 10.12 9.04 10.19 9.19C10.26 9.34 10.31 9.51 10.21 9.7C10.12 9.9 10.07 10.02 9.92 10.19C9.78 10.36 9.61 10.57 9.48 10.7C9.34 10.85 9.19 11.01 9.36 11.3C9.53 11.59 10.11 12.54 10.97 13.31C12.08 14.3 13.02 14.61 13.31 14.75C13.6 14.9 13.77 14.87 13.94 14.68C14.11 14.48 14.67 13.83 14.86 13.54C15.05 13.25 15.25 13.3 15.51 13.39C15.78 13.49 17.2 14.19 17.49 14.33C17.78 14.48 17.98 14.55 18.05 14.67C18.12 14.8 18.12 15.34 17.85 16.01Z" />
      </svg>
    ),
  },
];

export function Footer() {
  return (
    <footer className="bg-[#0f172a] text-gray-300">
      {/* Main Footer */}
      <div className="container-wide py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
                <Building2 className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                Trade<span className="text-blue-400">Verse</span>
              </span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-6 max-w-sm">
              Global B2B import-export marketplace. Connect with verified
              suppliers, source quality products, and Scale your B2B business
              globally
            </p>

            {/* Contact Info */}
            <div className="space-y-3 text-sm">
              <a href="mailto:support@tradeverse.com" className="flex items-center gap-2.5 text-gray-400 hover:text-white transition-colors">
                <Mail className="h-4 w-4 shrink-0" />
                support@tradeverse.com
              </a>
              <a href="tel:+919000400701" className="flex items-center gap-2.5 text-gray-400 hover:text-white transition-colors">
                <Phone className="h-4 w-4 shrink-0" />
                +91 90004 00701
              </a>
              <span className="flex items-center gap-2.5 text-gray-400">
                <MapPin className="h-4 w-4 shrink-0" />
                India
              </span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-6">
              {SOCIAL_LINKS.map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  title={label}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="w-11 h-11 rounded-xl bg-white/5 hover:bg-white/15 hover:text-white flex items-center justify-center transition-colors"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              Platform
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.platform.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              Services
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              Company
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              Legal
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-wide py-5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
            <p>
              © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
              Built with trust for global trade.
            </p>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                🔒 SSL Secured
              </span>
              <span className="flex items-center gap-1.5">
                ✅ Verified Platform
              </span>
              <span className="flex items-center gap-1.5">
                🛡️ Trade Assurance
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

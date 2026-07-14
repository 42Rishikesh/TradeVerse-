import Link from "next/link";
import { FOOTER_LINKS, SITE_NAME, PLATFORM_STATS } from "@/lib/constants";
import {
  Building2, Mail, Phone, MapPin,
  Globe, MessageCircle, Link2, Camera, Play,
} from "lucide-react";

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
              The world&apos;s leading B2B import-export marketplace. Connect with
              verified suppliers, source quality products, and grow your global
              trade business.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 text-sm">
              <a href="mailto:support@tradeverse.com" className="flex items-center gap-2.5 text-gray-400 hover:text-white transition-colors">
                <Mail className="h-4 w-4 shrink-0" />
                support@tradeverse.com
              </a>
              <a href="tel:+18001234567" className="flex items-center gap-2.5 text-gray-400 hover:text-white transition-colors">
                <Phone className="h-4 w-4 shrink-0" />
                +1 (800) 123-4567
              </a>
              <span className="flex items-center gap-2.5 text-gray-400">
                <MapPin className="h-4 w-4 shrink-0" />
                San Francisco, CA · Dubai · Shanghai
              </span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-6">
              {[
                { icon: Globe, href: "#", label: "Facebook" },
                { icon: MessageCircle, href: "#", label: "Twitter" },
                { icon: Link2, href: "#", label: "LinkedIn" },
                { icon: Camera, href: "#", label: "Instagram" },
                { icon: Play, href: "#", label: "YouTube" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  <Icon className="h-4 w-4" />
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

      {/* Trust Bar */}
      <div className="border-t border-white/10">
        <div className="container-wide py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {PLATFORM_STATS.map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-bold text-white">
                  {stat.value >= 1000000
                    ? `${(stat.value / 1000000).toFixed(1)}M${stat.suffix}`
                    : stat.value >= 1000
                    ? `${(stat.value / 1000).toFixed(0)}K${stat.suffix}`
                    : `${stat.value}${stat.suffix}`}
                </div>
                <div className="text-xs text-gray-400 mt-1">{stat.label}</div>
              </div>
            ))}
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

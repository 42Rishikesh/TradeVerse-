import { Building2 } from "lucide-react";
import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex">
      {/* Left Side — Brand Panel */}
      <div className="hidden lg:flex lg:w-[480px] bg-gradient-to-br from-[#0f172a] via-[#1e3a5f] to-[#0f172a] text-white p-12 flex-col justify-between relative overflow-hidden">
        <div className="absolute top-20 -left-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 -right-20 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl" />

        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-2 mb-16">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
              <Building2 className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold">Trade<span className="text-blue-400">Verse</span></span>
          </Link>

          <h2 className="text-3xl font-bold leading-tight">
            Join the World&apos;s Largest B2B Marketplace
          </h2>
          <p className="text-gray-400 mt-4 leading-relaxed">
            Connect with 150,000+ verified suppliers from 190+ countries.
            Source quality products and grow your global trade business.
          </p>

          <div className="mt-10 space-y-4">
            {[
              { stat: "2.5M+", label: "Products Listed" },
              { stat: "150K+", label: "Verified Suppliers" },
              { stat: "190+", label: "Countries" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-sm font-bold text-blue-300">
                  {item.stat}
                </div>
                <span className="text-gray-400 text-sm">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs text-gray-500 relative z-10">
          © {new Date().getFullYear()} TradeVerse. All rights reserved.
        </p>
      </div>

      {/* Right Side — Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 bg-muted/30">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}

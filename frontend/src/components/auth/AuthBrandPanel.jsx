
import { useState } from "react";
import {
  ArrowRight,
  ShoppingBag,
  ShieldCheck,
  Truck,
  Headset,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  UserRound,
  UserPlus,
  Apple,
  Zap,
} from "lucide-react";



// Branding panel
export default function AuthBrandPanel() {
  const features = [
    { icon: ShieldCheck, title: "Secure Shopping" },
    { icon: Truck, title: "Fast Delivery" },
    { icon: Headset, title: "24/7 Support" },
  ];

  return (
    <div className="relative flex min-h-[650px] flex-col overflow-hidden rounded-l-3xl bg-[#080e0b] p-8 text-white md:p-10 lg:p-12">

      {/* Background decoration */}
      <div className="absolute -right-28 -top-28 h-80 w-80 rounded-full bg-green-700/20 blur-3xl" />
      <div className="absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-lime-500/20 blur-3xl" />

      {/* Logo */}
      <div className="relative z-10 flex items-center gap-3">
        <div className="flex h-12 w-12 -skew-x-12 items-center justify-center rounded-xl bg-gradient-to-br from-lime-400 to-green-600">
          <span className="skew-x-12 text-3xl font-black text-black">N</span>
        </div>

        <h1 className="text-3xl font-bold tracking-tight">Nexora</h1>
      </div>

      {/* Hero content */}
      <div className="relative z-10 mt-14">
        <div className="inline-flex items-center gap-2 rounded-full border border-green-500/40 bg-green-500/10 px-4 py-2 text-sm text-lime-400">
          <Zap size={16} />
          Shop Smarter <span className="text-white">•</span>
          <span className="text-white">Live Better</span>
        </div>

        <h2 className="mt-5 text-5xl font-extrabold leading-tight lg:text-6xl">
          Welcome to
          <span className="block bg-gradient-to-r from-lime-300 to-green-500 bg-clip-text text-transparent">
            Nexora
          </span>
        </h2>

        <p className="mt-4 max-w-sm text-lg leading-relaxed text-gray-300">
          Your one-stop destination for premium products and more.
        </p>
      </div>

      {/* Features */}
      <div className="relative z-10 mt-10 grid grid-cols-3 gap-3">
        {features.map(({ icon: Icon, title }) => (
          <div key={title} className="flex flex-col items-center gap-3 text-center">
            <div className="rounded-2xl bg-green-500/10 p-2 text-lime-400">
              <Icon size={27} />
            </div>
            <span className="text-sm text-gray-300">{title}</span>
          </div>
        ))}
      </div>

      {/* Shopping illustration */}
      <div className="relative z-10 mt-auto flex items-center justify-center pt-12">
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-green-500/20 blur-3xl" />
          {/* <div className="relative flex h-40 w-40 items-center justify-center rounded-3xl border border-green-400/20 bg-gradient-to-br from-gray-800 to-black shadow-2xl shadow-green-900/30">
            <ShoppingBag size={95} strokeWidth={1.2} className="text-lime-400" />
            <span className="absolute bottom-5 text-3xl font-black text-lime-400">N</span>
          </div>
          <div className="absolute -right-12 top-5 rounded-xl bg-green-600 p-3 text-white shadow-lg">
            <ShoppingBag size={23} />
          </div> */}
        </div>
      </div>
    </div>
  );
}

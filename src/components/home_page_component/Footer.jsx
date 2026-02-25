 import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
export default function Footer() {
  return (
    <footer className="w-full border-t border-slate-800 bg-slate-950 text-slate-300 text-xs">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-6 md:flex-row md:items-start md:justify-between">

        {/* Brand + short text */}
        <div className="space-y-2 max-w-xs">
          <h2 className="text-sm font-semibold text-slate-100">
            OTCBET
          </h2>
          <p className="text-[11px] leading-relaxed">
            OTCBET is a sports prediction and betting platform. Place bets on your favorite teams, track live scores and manage your tickets in one place.
          </p>
        </div>

        {/* Quick links */}
        <div className="flex gap-8">
          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase text-slate-400">
              Platform
            </p>
            <ul className="space-y-1 text-[11px]">
              <li><a href="/about" className="hover:text-emerald-400">About us</a></li>
              <li><a href="/how-it-works" className="hover:text-emerald-400">How it works</a></li>
              <li><a href="/support" className="hover:text-emerald-400">Support</a></li>
            </ul>
          </div>

          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase text-slate-400">
              Legal
            </p>
            <ul className="space-y-1 text-[11px]">
              <li><a href="/terms" className="hover:text-emerald-400">Terms &amp; Conditions</a></li>
              <li><a href="/privacy" className="hover:text-emerald-400">Privacy policy</a></li>
              <li><a href="/responsible-gaming" className="hover:text-emerald-400">Responsible gaming</a></li>
            </ul>
          </div>
        </div>

        {/* Responsible gaming + contact */}
        <div className="space-y-2 max-w-xs">
          <p className="text-[11px] font-semibold uppercase text-slate-400">
            Play responsibly
          </p>
          <p className="text-[11px] leading-relaxed">
            Betting involves risk. Only bet what you can afford to lose. If you feel your gambling is becoming a problem, please seek help from a professional support service in your country.
          </p>
          <p className="text-[11px]">
            Need help? Email{" "}
            <a href="mailto:burna@betsmart.app" className="text-emerald-400 hover:underline">
              burna@betsmart.app
            </a>
          </p>
        </div>
      </div>

      <div className="border-t border-slate-800 px-4 py-3 text-[11px] text-slate-500">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <span>© {new Date().getFullYear()} OTCBET. All rights reserved.</span>
          <span>18+ Only • Please bet responsibly.</span>
        </div>
      </div>
    </footer>
  );
}

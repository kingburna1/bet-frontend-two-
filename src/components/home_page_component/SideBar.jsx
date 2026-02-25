"use client";

import Image from "next/image";
import Link from "next/link";
import { Wallet, ArrowDownToLine, ArrowUpFromLine, Ticket, Tv, Settings } from "lucide-react";

export default function SideBar({ isOpen, setIsOpen }) {
  const handleMouseEnter = () => {
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
   
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <aside
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`
        fixed left-0 top-0 z-40 h-full
        bg-slate-950 border-r border-slate-800
        text-slate-200 text-[11px]
        flex flex-col justify-between
        transition-all duration-200 ease-out
        ${isOpen ? "w-44" : "w-12"}
      `}
    >
      {/* Top section: logo + menu */}
      <div className="flex flex-col gap-4 px-2 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <div className="h-6 w-6 rounded" >
                <Image
                    src="/logo.png"
                    alt="logo"
                    width={24}
                    height={24}
                    className="object-cover"
                />
            </div>
            {isOpen && (
              <span className="text-[11px] font-semibold tracking-tight">
                OTCBET
              </span>
            )}
          </div>
          {isOpen && (
            <button
              onClick={handleClose}
              className="text-slate-400 hover:text-slate-200 text-[11px]"
            >
              X
            </button>
          )}
        </div>

       <nav className="mt-2 space-y-1">
        <SidebarItem label="All bets"   href="/allbets"      isOpen={isOpen} icon={Ticket} />
        <SidebarItem label="Deposit"       isOpen={isOpen} icon={ArrowDownToLine} />
        <SidebarItem label="Withdrawals"   isOpen={isOpen} icon={ArrowUpFromLine} />
        <SidebarItem label="My tickets"    isOpen={isOpen} icon={Wallet} />
        <SidebarItem label="Live matches"  isOpen={isOpen} icon={Tv} />
        <SidebarItem label="Settings"      isOpen={isOpen} icon={Settings} />
      </nav>
      </div>

      {/* Bottom user info */}
      <div className="border-t border-slate-800 px-2 py-3">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 overflow-hidden rounded-full bg-slate-700">
            <Image
              src="/logo.png"
              alt="User"
              width={28}
              height={28}
              className="h-full w-full object-cover"
            />
          </div>
          {isOpen && (
            <div className="flex flex-col">
              <span className="text-[11px] font-semibold">Nation King</span>
              <button className="text-[10px] text-red-400 hover:text-red-300 text-left">
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

function SidebarItem({ label, href, isOpen, icon: Icon }) {
  const classes = "flex items-center gap-2 w-full rounded-md px-1.5 py-1 hover:bg-slate-800 text-left";
  const content = (
    <>
      {Icon && <Icon className="h-3.5 w-3.5 text-emerald-400" />}
      {isOpen && <span className="truncate text-[11px]">{label}</span>}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={classes}>
      {content}
    </button>
  );
}


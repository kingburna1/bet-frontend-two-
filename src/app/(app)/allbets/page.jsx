"use client";

import { useState, useEffect, useMemo } from "react";
import {
  Tickets,
  CalendarDays,
  Clock,
  Trophy,
  XCircle,
} from "lucide-react";
import BetCard from "@/components/home_page_component/BetCard";

export default function MyBetsPage() {
  const [bets, setBets] = useState([]);
  const [activeFilter, setActiveFilter] = useState("all");

  useEffect(() => {
    const now = Date.now();
    const baseDate = new Date(now).toISOString();

    const seededBets = [
      {
        _id: "bet001",
        status: "pending",
        scoreA: 2,
        scoreB: 1,
        createdAt: baseDate,
        match: {
          teamA: "Manchester City",
          teamB: "Liverpool",
          oddA: 1.8,
          oddB: 2.3,
          time: new Date(now + 3600 * 1000).toISOString(),
          status: "upcoming",
          scoreA: 0,
          scoreB: 0,
          category: { name: "Premier League" },
        },
      },
      {
        _id: "bet002",
        status: "won",
        scoreA: 1,
        scoreB: 0,
        createdAt: baseDate,
        match: {
          teamA: "Real Madrid",
          teamB: "Barcelona",
          oddA: 2.1,
          oddB: 2.0,
          time: new Date(now - 86400 * 1000).toISOString(),
          status: "finished",
          scoreA: 1,
          scoreB: 0,
          category: { name: "La Liga" },
        },
      },
      {
        _id: "bet003",
        status: "lost",
        scoreA: 0,
        scoreB: 0,
        createdAt: baseDate,
        match: {
          teamA: "Chelsea",
          teamB: "Arsenal",
          oddA: 2.4,
          oddB: 1.9,
          time: new Date(now).toISOString(),
          status: "live",
          scoreA: 0,
          scoreB: 2,
          category: { name: "FA Cup" },
        },
      },
    ];

    setBets(seededBets);
  }, []);

  const counts = useMemo(
    () => ({
      all: bets.length,
      pending: bets.filter((b) => b.status === "pending").length,
      won: bets.filter((b) => b.status === "won").length,
      lost: bets.filter((b) => b.status === "lost").length,
      upcoming: bets.filter((b) => b.match?.status === "upcoming").length,
    }),
    [bets]
  );

  const filteredBets = useMemo(() => {
    if (activeFilter === "all") {
      return bets;
    }

    if (activeFilter === "upcoming") {
      return bets.filter((bet) => bet.match?.status === "upcoming");
    }

    return bets.filter((bet) => bet.status === activeFilter);
  }, [bets, activeFilter]);

  const handleFilterChange = (filter) => {
    if (filter === activeFilter) return;
    setActiveFilter(filter);
  };

  const filters = [
    { id: "all", label: "All Bets", icon: Tickets, color: "#8892a4" },
    { id: "upcoming", label: "Upcoming", icon: CalendarDays, color: "#34d399" },
    { id: "pending", label: "Pending", icon: Clock, color: "#fbbf24" },
    { id: "won", label: "Won", icon: Trophy, color: "#34d399" },
    { id: "lost", label: "Lost", icon: XCircle, color: "#f87171" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">
          My Bets
        </h1>
        <p style={{ color: "#8892a4" }}>
          Track your betting history and results
        </p>
      </div>

      {/* Filter Buttons */}
      <div className="flex gap-3 mb-20 overflow-x-auto pb-2">
        {filters.map((filter) => {
          const isActive = activeFilter === filter.id;
          const count = counts[filter.id] ?? 0;
          const Icon = filter.icon;

          return (
            <button
              key={filter.id}
              onClick={() => handleFilterChange(filter.id)}
              className="flex  mb-3 items-center gap-2 px-3 py-3 rounded-xl font-semibold text-sm whitespace-nowrap transition-all duration-200"
              style={{
                background: isActive
                  ? `${filter.color}20`
                  : "rgba(255,255,255,0.03)",
                border: `1px solid ${
                  isActive
                    ? filter.color + "50"
                    : "rgba(255,255,255,0.07)"
                }`,
                color: isActive ? filter.color : "#8892a4",
              }}
            >
              <Icon className="h-4 w-4" />
              <span>{filter.label}</span>
              <span
                className="px-2 py-0.5 rounded-full text-xs font-bold"
                style={{
                  background: isActive
                    ? `${filter.color}30`
                    : "rgba(255,255,255,0.05)",
                  color: isActive ? filter.color : "#8892a4",
                }}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Bets List */}
      {filteredBets.length === 0 ? (
        <div
          className="text-center py-20 rounded-2xl"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          <div className="flex items-center justify-center mb-4">
            {(() => {
              const active = filters.find(
                (f) => f.id === activeFilter
              );
              const Icon = active?.icon || Tickets;
              return <Icon className="h-12 w-12 text-slate-400" />;
            })()}
          </div>
          <div className="text-white text-xl font-semibold mb-2">
            No {activeFilter !== "all" ? activeFilter : ""} bets found
          </div>
          <div style={{ color: "#8892a4" }}>
            {activeFilter === "all"
              ? "You haven't placed any bets yet"
              : `You have no ${activeFilter} bets at the moment`}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredBets.map((bet) => (
            <BetCard key={bet._id} bet={bet} />
          ))}
        </div>
      )}
    </div>
  );
}

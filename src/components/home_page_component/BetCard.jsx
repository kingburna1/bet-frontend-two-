"use client";

import { format, isValid, parseISO } from "date-fns";
import {
  Clock,
  Folder,
  Trophy,
  XCircle,
  HelpCircle,
  Activity,
} from "lucide-react";

export default function BetCard({ bet }) {
  const formatDate = (dateString) => {
    if (!dateString) return "Date not available";
    try {
      const date =
        typeof dateString === "string"
          ? parseISO(dateString)
          : new Date(dateString);
      if (!isValid(date)) return "Invalid date";
      return format(date, "PPP p");
    } catch {
      return "Invalid date";
    }
  };

  const statusColors = {
    pending: {
      bg: "rgba(251,191,36,0.1)",
      color: "#fbbf24",
      border: "rgba(251,191,36,0.3)",
      icon: Clock,
      label: "PENDING",
    },
    won: {
      bg: "rgba(52,211,153,0.1)",
      color: "#34d399",
      border: "rgba(52,211,153,0.3)",
      icon: Trophy,
      label: "WON",
    },
    lost: {
      bg: "rgba(248,113,113,0.1)",
      color: "#f87171",
      border: "rgba(248,113,113,0.3)",
      icon: XCircle,
      label: "LOST",
    },
  };

  const matchStatusColors = {
    upcoming: {
      bg: "rgba(52,211,153,0.1)",
      color: "#34d399",
      text: "Upcoming",
    },
    live: {
      bg: "rgba(248,113,113,0.1)",
      color: "#f87171",
      text: "Live",
    },
    finished: {
      bg: "rgba(136,146,164,0.1)",
      color: "#8892a4",
      text: "Finished",
    },
  };

  const status = statusColors[bet.status] || statusColors.pending;
  const matchStatus =
    matchStatusColors[bet.match?.status] || matchStatusColors.upcoming;
  const StatusIcon = status.icon || HelpCircle;

  const idSnippet = bet._id ? bet._id.slice(-6) : "000000";

  return (
    <div
      className="rounded-2xl p-6 transition-all duration-200 hover:scale-[1.02]"
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.07)",
      }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2 text-[11px]">
            <Activity className="h-3 w-3 text-emerald-400" />
            <span style={{ color: "#8892a4" }}>
              Bet ID: <span className="text-emerald-400">#{idSnippet}</span>
            </span>
          </div>

          <div className="flex items-center gap-4 mb-3">
            <div className="flex-1 text-center">
              <div className="text-white font-bold text-lg mb-1">
                {bet.match?.teamA}
              </div>
              <div className="text-xs" style={{ color: "#8892a4" }}>
                Odd: {bet.match?.oddA}
              </div>
            </div>

            <div
              className="px-3 py-1 rounded-lg"
              style={{
                background: "rgba(52,211,153,0.1)",
                border: "1px solid rgba(52,211,153,0.2)",
              }}
            >
              <span className="text-emerald-400 font-bold text-sm">VS</span>
            </div>

            <div className="flex-1 text-center">
              <div className="text-white font-bold text-lg mb-1">
                {bet.match?.teamB}
              </div>
              <div className="text-xs" style={{ color: "#8892a4" }}>
                Odd: {bet.match?.oddB}
              </div>
            </div>
          </div>

          <div
            className="flex items-center gap-3 flex-wrap text-xs"
            style={{ color: "#8892a4" }}
          >
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3 text-emerald-400" />
              {formatDate(bet.match?.time)}
            </span>
            {bet.match?.category?.name && (
              <span className="flex items-center gap-1">
                <Folder className="h-3 w-3 text-emerald-400" />
                {bet.match.category.name}
              </span>
            )}
            <span
              className="px-2 py-1 rounded-full text-xs font-semibold"
              style={{
                background: matchStatus.bg,
                color: matchStatus.color,
                border: `1px solid ${matchStatus.color}30`,
              }}
            >
              {matchStatus.text}
            </span>
          </div>
        </div>

        <div className="ml-4">
          <div
            className="px-4 py-2 rounded-xl flex items-center gap-2"
            style={{
              background: status.bg,
              border: `1px solid ${status.border}`,
            }}
          >
            <StatusIcon
              className="h-4 w-4"
              style={{ color: status.color }}
            />
            <span
              className="font-bold text-sm"
              style={{ color: status.color }}
            >
              {status.label}
            </span>
          </div>
        </div>
      </div>

      <div
        className="h-px mb-4"
        style={{ background: "rgba(255,255,255,0.05)" }}
      />

      <div className="grid grid-cols-2 gap-4">
        <div
          className="rounded-xl p-3"
          style={{
            background: "rgba(52,211,153,0.05)",
            border: "1px solid rgba(52,211,153,0.1)",
          }}
        >
          <div className="text-xs mb-1" style={{ color: "#8892a4" }}>
            Your Prediction
          </div>
          <div className="text-emerald-400 font-bold text-xl">
            {bet.scoreA} - {bet.scoreB}
          </div>
        </div>

        {bet.match?.status === "finished" && (
          <div
            className="rounded-xl p-3"
            style={{
              background: "rgba(96,165,250,0.05)",
              border: "1px solid rgba(96,165,250,0.1)",
            }}
          >
            <div className="text-xs mb-1" style={{ color: "#8892a4" }}>
              Final Score
            </div>
            <div
              style={{ color: "#60a5fa" }}
              className="font-bold text-xl"
            >
              {bet.match.scoreA} - {bet.match.scoreB}
            </div>
          </div>
        )}

        {bet.match?.status === "live" && (
          <div
            className="rounded-xl p-3"
            style={{
              background: "rgba(248,113,113,0.05)",
              border: "1px solid rgba(248,113,113,0.1)",
            }}
          >
            <div
              className="text-xs mb-1 flex items-center gap-1"
              style={{ color: "#8892a4" }}
            >
              <Activity className="h-3 w-3 text-red-400" />
              Live Score
            </div>
            <div
              style={{ color: "#f87171" }}
              className="font-bold text-xl"
            >
              {bet.match.scoreA} - {bet.match.scoreB}
            </div>
          </div>
        )}
      </div>

      <div
        className="mt-3 text-xs text-right"
        style={{ color: "#8892a4" }}
      >
        Placed: {formatDate(bet.createdAt)}
      </div>
    </div>
  );
}

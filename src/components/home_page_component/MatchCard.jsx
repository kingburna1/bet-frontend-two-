"use client";

import Image from "next/image";
import { useState } from "react";

export default function MatchCard({ match }) {
  // match is one document from your DB (converted to JSON)
  const {
    _id,
    time,
    teamA,
    teamB,
    oddA,
    oddB,
    status,
    scoreA,
    scoreB,
    teamALogo,
    teamBLogo,
  } = match;

  const [isOpen, setIsOpen] = useState(false);
  const [predictedScoreA, setPredictedScoreA] = useState("");
  const [predictedScoreB, setPredictedScoreB] = useState("");
  const [stake, setStake] = useState("");

  const dateObj = new Date(time);
  const dateStr = dateObj.toLocaleDateString(undefined, {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  const timeStr = dateObj.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  });

  const isDisabled = status !== "upcoming";

  const handlePlaceBet = () => {
    const betPayload = {
      matchId: _id,
      teamA,
      teamB,
      predictedScoreA,
      predictedScoreB,
      stake: Number(stake),
      time,
      odds: { oddA, oddB },
    };

    console.log("PLACE BET:", betPayload);
  
    setIsOpen(false);
  };

  const statusColor =
    status === "live"
      ? "text-red-400"
      : status === "finished"
      ? "text-slate-400"
      : "text-emerald-400";

  return (
    <>
     
      <div className="w-72 mx-auto rounded-2xl border border-slate-200 bg-slate-900 text-slate-100 p-3 shadow-md">
     
        <div className="flex items-center justify-between text-xs mb-3">
          <span className={`font-semibold uppercase tracking-wide ${statusColor}`}>
            {status}
          </span>
          <span className="text-slate-300">
            {dateStr} • {timeStr}
          </span>
        </div>

       
        <div className="space-y-3 mb-3">
          {/* Team A */}
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              {teamALogo && (
                <Image
                  src={teamALogo}
                  alt={teamA}
                  width={32}
                  height={32}
                  className="rounded-full object-cover border border-slate-700"
                />
              )}
              <div className="flex flex-col">
                <span className="text-[11px] text-slate-400 uppercase">
                  Team A
                </span>
                <span className="font-semibold">{teamA}</span>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[11px] text-slate-400">Odd</span>
              <span className="font-semibold text-emerald-400">{oddA}</span>
            </div>
          </div>

          {/* Team B */}
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              {teamBLogo && (
                <Image
                  src={teamBLogo}
                  alt={teamB}
                  width={32}
                  height={32}
                  className="rounded-full object-cover border border-slate-700"
                />
              )}
              <div className="flex flex-col">
                <span className="text-[11px] text-slate-400 uppercase">
                  Team B
                </span>
                <span className="font-semibold">{teamB}</span>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[11px] text-slate-400">Odd</span>
              <span className="font-semibold text-emerald-400">{oddB}</span>
            </div>
          </div>
        </div>

        {/* Current score (if live or finished) */}
        {status !== "upcoming" && (
          <div className="mb-4 text-xs text-slate-300">
            Current score:{" "}
            <span className="font-semibold">
              {scoreA} - {scoreB}
            </span>
          </div>
        )}

        {/* Action button */}
        <button
          onClick={() => !isDisabled && setIsOpen(true)}
          disabled={isDisabled}
          className="mt-1 w-full rounded-xl bg-emerald-500 py-2 text-sm font-semibold text-slate-900 hover:bg-emerald-400 disabled:bg-slate-700 disabled:text-slate-300 transition-colors"
        >
          {isDisabled ? "Betting closed" : "Place a bet"}
        </button>
      </div>

      {/* Modal / Popup */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
          <div className="w-full max-w-md rounded-2xl bg-slate-900 text-slate-100 p-5 shadow-xl">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                {/* logos in modal too */}
                {teamALogo && (
                  <Image
                  
                    src={teamALogo}
                    alt={teamA}
                    width={32}
                    height={32}
                    className="rounded-full object-cover border border-slate-700"
                  />
                )}
                {teamBLogo && (
                  <Image    
                    src={teamBLogo}
                    alt={teamB}
                    width={32}
                    height={32}
                    className="rounded-full object-cover border border-slate-700"
                  />
                )}
                <div>
                  <p className="text-xs uppercase text-slate-400">
                    Confirm your bet
                  </p>
                  <p className="text-sm font-semibold">
                    {teamA} vs {teamB}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">
                    {dateStr} • {timeStr}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Odds: {teamA} ({oddA}) • {teamB} ({oddB})
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-slate-200 text-sm"
              >
                ✕
              </button>
            </div>

            {/* Inputs */}
            <div className="space-y-3 mb-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">
                    {teamA} score
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={predictedScoreA}
                    onChange={(e) => setPredictedScoreA(e.target.value)}
                    className="w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-1.5 text-sm outline-none focus:border-emerald-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">
                    {teamB} score
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={predictedScoreB}
                    onChange={(e) => setPredictedScoreB(e.target.value)}
                    className="w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-1.5 text-sm outline-none focus:border-emerald-500"
                    placeholder="0"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1">
                  Amount to bet
                </label>
                <input
                  type="number"
                  min={1}
                  value={stake}
                  onChange={(e) => setStake(e.target.value)}
                  className="w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-1.5 text-sm outline-none focus:border-emerald-500"
                  placeholder="Enter amount"
                />
                <p className="mt-1 text-[11px] text-slate-500">
                  You are betting on the exact full-time score.
                </p>
              </div>
            </div>

            {/* Footer buttons */}
            <div className="flex justify-end gap-2 text-sm">
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-lg border border-slate-600 px-3 py-1.5 text-slate-200 hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                onClick={handlePlaceBet}
                disabled={
                  !predictedScoreA || !predictedScoreB || !stake || isDisabled
                }
                className="rounded-lg bg-emerald-500 px-4 py-1.5 font-semibold text-slate-900 hover:bg-emerald-400 disabled:bg-slate-600 disabled:text-slate-300"
              >
                Confirm bet
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

"use client";

import { useState, useEffect } from "react";

function pad(n: number) {
  return String(Math.floor(n)).padStart(2, "0");
}

interface TimeElapsed {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const START_TIME = new Date();

function getTimeElapsed(): TimeElapsed {
  const diff = Date.now() - START_TIME.getTime();
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
  };
}

export default function HackathonTimer() {
  const [elapsed, setElapsed] = useState<TimeElapsed>(getTimeElapsed());

  useEffect(() => {
    const tick = setInterval(() => setElapsed(getTimeElapsed()), 1000);
    return () => clearInterval(tick);
  }, []);

  const startStr = START_TIME.toLocaleString([], {
    month: "short", day: "numeric", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });

  return (
    <>
      <style>{`
        @keyframes glow-pulse {
          0%, 100% { box-shadow: 0 0 20px rgba(250,204,21,0.3), 0 0 40px rgba(250,204,21,0.1); }
          50% { box-shadow: 0 0 35px rgba(250,204,21,0.5), 0 0 70px rgba(250,204,21,0.2); }
        }
        .timer-card {
          animation: glow-pulse 3s ease-in-out infinite;
          cursor: default;
          position: relative;
        }
        .tooltip {
          position: absolute;
          top: calc(100% + 10px);
          left: 50%;
          transform: translateX(-50%) translateY(-6px);
          background: rgba(15,8,0,0.96);
          border: 1px solid rgba(250,204,21,0.4);
          border-radius: 8px;
          padding: 7px 14px;
          font-size: 12px;
          font-weight: 500;
          color: #fbbf24;
          white-space: nowrap;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.2s ease, transform 0.2s ease;
          z-index: 10;
        }
        .tooltip::after {
          content: '';
          position: absolute;
          bottom: 100%;
          left: 50%;
          transform: translateX(-50%);
          border: 6px solid transparent;
          border-bottom-color: rgba(250,204,21,0.4);
        }
        .timer-card:hover .tooltip {
          opacity: 1;
          transform: translateX(-50%) translateY(0);
        }
      `}</style>

      <div className="text-left">
        <div
          className="timer-card rounded-2xl p-5"
          style={{ background: "rgba(0,0,0,0.6)", border: "1px solid rgba(250,204,21,0.25)" }}
        >
          <div className="tooltip">Started {startStr}</div>

          <div className="flex items-center gap-2 flex-wrap">
            {[
              { val: elapsed.days, lbl: "Days" },
              { val: elapsed.hours, lbl: "Hrs" },
              { val: elapsed.minutes, lbl: "Min" },
              { val: elapsed.seconds, lbl: "Sec" },
            ].map(({ val, lbl }, i) => (
              <div key={lbl} className="flex items-center gap-2">
                <div className="rounded-xl px-3 py-3 min-w-[64px] text-center"
                  style={{ background: "rgba(250,204,21,0.08)", border: "1px solid rgba(250,204,21,0.3)" }}>
                  <div className="text-4xl font-bold tabular-nums leading-none"
                    style={{ color: "#fde047", textShadow: "0 0 20px rgba(253,224,71,0.5)" }}>
                    {pad(val)}
                  </div>
                  <div className="text-xs mt-1.5 uppercase tracking-widest font-medium" style={{ color: "#92400e" }}>
                    {lbl}
                  </div>
                </div>
                {i < 3 && (
                  <span className="text-2xl font-bold pb-5" style={{ color: "rgba(250,204,21,0.4)" }}>:</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

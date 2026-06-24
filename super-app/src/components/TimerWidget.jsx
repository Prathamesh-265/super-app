import React, { useState, useEffect, useRef } from "react";

const PAD = (n) => String(n).padStart(2, "0");
const RADIUS = 80;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function TimerWidget() {
  const [hours, setHours] = useState(5);
  const [minutes, setMinutes] = useState(9);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [totalSecs, setTotalSecs] = useState(0);
  const [remaining, setRemaining] = useState(0);
  const intervalRef = useRef(null);

  const inputTotal = hours * 3600 + minutes * 60 + seconds;

  const clearTimer = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  const start = () => {
    if (running) return;
    const total = inputTotal;
    if (total <= 0) return;
    setTotalSecs(total);
    setRemaining(total);
    setRunning(true);
  };

  const pause = () => {
    clearTimer();
    setRunning(false);
  };

  const reset = () => {
    clearTimer();
    setRunning(false);
    setRemaining(0);
    setTotalSecs(0);
  };

  useEffect(() => {
    if (running && remaining > 0) {
      intervalRef.current = setInterval(() => {
        setRemaining((r) => {
          if (r <= 1) {
            clearTimer();
            setRunning(false);
            alert("⏰ Timer complete!");
            return 0;
          }
          return r - 1;
        });
      }, 1000);
    }
    return clearTimer;
  }, [running]);

  const displayH =
    running || remaining > 0 ? Math.floor(remaining / 3600) : hours;
  const displayM =
    running || remaining > 0 ? Math.floor((remaining % 3600) / 60) : minutes;
  const displayS = running || remaining > 0 ? remaining % 60 : seconds;

  const progress = totalSecs > 0 ? remaining / totalSecs : 1;
  const dashOffset = CIRCUMFERENCE * (1 - progress);

  return (
    <div
      className="timer-widget"
      style={{
        backgroundColor: "#1a1a2e",
        borderRadius: "20px",
        padding: "28px 32px",
        display: "flex",
        alignItems: "center",
        gap: "40px",
        width: "100%",
      }}
    >
      {/* Circular ring */}
      <div
        className="timer-ring-container"
        style={{
          position: "relative",
          width: "180px",
          height: "180px",
          flexShrink: 0,
        }}
      >
        <svg width="180" height="180" viewBox="0 0 180 180">
          <circle
            cx="90"
            cy="90"
            r={RADIUS}
            fill="none"
            stroke="#2d2d4a"
            strokeWidth="10"
          />
          <circle
            cx="90"
            cy="90"
            r={RADIUS}
            fill="none"
            stroke="#FF6B6B"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={dashOffset}
            style={{
              transform: "rotate(-90deg)",
              transformOrigin: "center",
              transition: "stroke-dashoffset 1s linear",
            }}
          />
        </svg>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span
            style={{
              color: "white",
              fontWeight: 700,
              fontSize: "20px",
              letterSpacing: "1px",
            }}
          >
            {PAD(displayH)}:{PAD(displayM)}:{PAD(displayS)}
          </span>
        </div>
      </div>

      {/* Right side: spinners + button */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        }}
      >
        {/* Labels */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            color: "#9ca3af",
            fontSize: "13px",
          }}
        >
          <span>Hours</span>
          <span>Minutes</span>
          <span>Seconds</span>
        </div>

        {/* Spinners */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
          }}
        >
          {[
            { val: displayH, set: setHours, max: 23 },
            { val: displayM, set: setMinutes, max: 59 },
            { val: displayS, set: setSeconds, max: 59 },
          ].map(({ val, set, max }, i) => (
            <React.Fragment key={i}>
              {i > 0 && (
                <span
                  style={{
                    color: "rgba(255,255,255,0.4)",
                    fontSize: "24px",
                    fontWeight: 700,
                  }}
                >
                  :
                </span>
              )}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <button
                  disabled={running}
                  onClick={() => !running && set((p) => (p + 1) % (max + 1))}
                  style={{
                    color: "#9ca3af",
                    background: "none",
                    border: "none",
                    cursor: running ? "not-allowed" : "pointer",
                    fontSize: "18px",
                    opacity: running ? 0.3 : 1,
                    lineHeight: 1,
                  }}
                >
                  ▲
                </button>
                <span
                  style={{
                    color: "white",
                    fontSize: "28px",
                    fontWeight: 600,
                    width: "44px",
                    textAlign: "center",
                  }}
                >
                  {PAD(val)}
                </span>
                <button
                  disabled={running}
                  onClick={() =>
                    !running && set((p) => (p - 1 + max + 1) % (max + 1))
                  }
                  style={{
                    color: "#9ca3af",
                    background: "none",
                    border: "none",
                    cursor: running ? "not-allowed" : "pointer",
                    fontSize: "18px",
                    opacity: running ? 0.3 : 1,
                    lineHeight: 1,
                  }}
                >
                  ▼
                </button>
              </div>
            </React.Fragment>
          ))}
        </div>

        {/* Start/Pause + Reset */}
        <div style={{ display: "flex", gap: "10px", marginTop: "4px" }}>
          {!running ? (
            <button
              onClick={remaining > 0 ? () => setRunning(true) : start}
              style={{
                flex: 1,
                backgroundColor: "#FF6B6B",
                color: "white",
                fontWeight: 600,
                padding: "12px",
                borderRadius: "999px",
                fontSize: "15px",
                border: "none",
                cursor: "pointer",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#ff5252")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "#FF6B6B")
              }
            >
              {remaining > 0 ? "Resume" : "Start"}
            </button>
          ) : (
            <button
              onClick={pause}
              style={{
                flex: 1,
                backgroundColor: "#EAB308",
                color: "black",
                fontWeight: 600,
                padding: "12px",
                borderRadius: "999px",
                fontSize: "15px",
                border: "none",
                cursor: "pointer",
              }}
            >
              Pause
            </button>
          )}
          <button
            onClick={reset}
            style={{
              padding: "12px 24px",
              backgroundColor: "rgba(255,255,255,0.1)",
              color: "white",
              fontWeight: 600,
              borderRadius: "999px",
              fontSize: "15px",
              border: "none",
              cursor: "pointer",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.2)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.1)")
            }
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

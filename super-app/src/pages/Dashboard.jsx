import React from "react";
import { useNavigate } from "react-router-dom";
import ProfileWidget from "../components/ProfileWidget";
import WeatherWidget from "../components/WeatherWidget";
import NotesWidget from "../components/NotesWidget";
import TimerWidget from "../components/TimerWidget";
import NewsWidget from "../components/NewsWidget";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#0d0d0d",
        padding: "28px",
      }}
    >
      <div
        className="dashboard-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gridTemplateRows: "auto auto",
          gap: "20px",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {/* Col 1 Row 1 — Profile + Weather stacked */}
        <div
          style={{
            gridColumn: "1",
            gridRow: "1",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <ProfileWidget />
          <WeatherWidget />
        </div>

        {/* Col 2 Row 1 — Notes stretches to match col 1 height */}
        <div
          style={{
            gridColumn: "2",
            gridRow: "1",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <NotesWidget />
        </div>

        {/* Col 3 Row 1+2 — News spans both rows */}
        <div
          className="news-section"
          style={{
            gridColumn: "3",
            gridRow: "1 / 3",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
            <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
              <NewsWidget />
            </div>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              flexShrink: 0,
            }}
          >
            <button
              onClick={() => navigate("/movies")}
              style={{
                backgroundColor: "#22C55E",
                color: "black",
                fontWeight: 700,
                padding: "10px 36px",
                borderRadius: "999px",
                fontSize: "15px",
                border: "none",
                cursor: "pointer",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#4ADE80")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "#22C55E")
              }
            >
              Browse
            </button>
          </div>
        </div>

        {/* Col 1+2 Row 2 — Timer spans both columns */}
        <div
          className="timer-section"
          style={{ gridColumn: "1 / 3", gridRow: "2" }}
        >
          <TimerWidget />
        </div>
      </div>
    </div>
  );
}

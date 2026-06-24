import React, { useEffect, useState } from "react";
import {
  fetchWeatherByCoords,
  fetchWeatherByCity,
} from "../services/apiServices";

function formatDate(d) {
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${mm}-${dd}-${yyyy}`;
}
function formatTime(d) {
  let h = d.getHours();
  const m = String(d.getMinutes()).padStart(2, "0");
  const ampm = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${String(h).padStart(2, "0")}:${m} ${ampm}`;
}

// SVG weather icons matching Figma style
function WeatherIcon({ condition }) {
  const c = condition?.toLowerCase() || "";
  if (c.includes("thunder"))
    return (
      <svg width="64" height="64" viewBox="0 0 48 48" fill="none">
        <path
          d="M38 20c0-7.7-6.3-14-14-14S10 12.3 10 20c0 .3 0 .7.1 1H9a7 7 0 000 14h8l4-8h-4l6-12 2 8h4l-3 12h12a7 7 0 000-14h-.1c.1-.3.1-.7.1-1z"
          fill="white"
          opacity="0.9"
        />
        <path d="M20 36l3-8h-4l5-10 1 6h3l-4 12h-4z" fill="#FFD700" />
      </svg>
    );
  if (c.includes("rain") || c.includes("drizzle"))
    return (
      <svg width="62" height="56" viewBox="0 0 48 48" fill="none">
        <path
          d="M36 22c0-6.6-5.4-12-12-12S12 15.4 12 22c0 .3 0 .5.1.8H11a6 6 0 000 12h26a6 6 0 000-12h-.1c.1-.3.1-.5.1-.8z"
          fill="white"
          opacity="0.85"
        />
        <line
          x1="16"
          y1="38"
          x2="14"
          y2="44"
          stroke="#60A5FA"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="24"
          y1="38"
          x2="22"
          y2="44"
          stroke="#60A5FA"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="32"
          y1="38"
          x2="30"
          y2="44"
          stroke="#60A5FA"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  if (c.includes("snow"))
    return (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <path
          d="M36 22c0-6.6-5.4-12-12-12S12 15.4 12 22c0 .3 0 .5.1.8H11a6 6 0 000 12h26a6 6 0 000-12h-.1c.1-.3.1-.5.1-.8z"
          fill="white"
          opacity="0.85"
        />
        <text x="16" y="46" fill="#BAE6FD" fontSize="14">
          ❄ ❄ ❄
        </text>
      </svg>
    );
  if (c.includes("cloud") || c.includes("overcast"))
    return (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <path
          d="M34 28c0-5.5-4.5-10-10-10a10 10 0 00-9.8 8H14a6 6 0 000 12h20a6 6 0 000-12h-.2z"
          fill="white"
          opacity="0.6"
        />
        <path
          d="M38 22c0-5.5-4.5-10-10-10a10 10 0 00-9.8 8H18a6 6 0 000 12h20a6 6 0 000-12h-.2z"
          fill="white"
          opacity="0.9"
        />
      </svg>
    );
  if (c.includes("mist") || c.includes("fog") || c.includes("haze"))
    return (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <line
          x1="8"
          y1="16"
          x2="40"
          y2="16"
          stroke="white"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.7"
        />
        <line
          x1="12"
          y1="24"
          x2="36"
          y2="24"
          stroke="white"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.5"
        />
        <line
          x1="8"
          y1="32"
          x2="40"
          y2="32"
          stroke="white"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>
    );
  // Default: sunny/clear
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
      <circle cx="24" cy="24" r="10" fill="#FCD34D" />
      <line
        x1="24"
        y1="4"
        x2="24"
        y2="10"
        stroke="#FCD34D"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <line
        x1="24"
        y1="38"
        x2="24"
        y2="44"
        stroke="#FCD34D"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <line
        x1="4"
        y1="24"
        x2="10"
        y2="24"
        stroke="#FCD34D"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <line
        x1="38"
        y1="24"
        x2="44"
        y2="24"
        stroke="#FCD34D"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <line
        x1="8.7"
        y1="8.7"
        x2="12.9"
        y2="12.9"
        stroke="#FCD34D"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <line
        x1="35.1"
        y1="35.1"
        x2="39.3"
        y2="39.3"
        stroke="#FCD34D"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <line
        x1="39.3"
        y1="8.7"
        x2="35.1"
        y2="12.9"
        stroke="#FCD34D"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <line
        x1="12.9"
        y1="35.1"
        x2="8.7"
        y2="39.3"
        stroke="#FCD34D"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function WeatherWidget() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(false);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const tick = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(tick);
  }, []);

  useEffect(() => {
    const load = async () => {
      try {
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            async ({ coords }) => {
              try {
                const data = await fetchWeatherByCoords(
                  coords.latitude,
                  coords.longitude,
                );
                setWeather(data);
              } catch {
                setError(true);
              }
            },
            async () => {
              try {
                const data = await fetchWeatherByCity("Hyderabad");
                setWeather(data);
              } catch {
                setError(true);
              }
            },
          );
        } else {
          const data = await fetchWeatherByCity("Hyderabad");
          setWeather(data);
        }
      } catch {
        setError(true);
      }
    };
    load();
  }, []);

  const condition = weather?.weather?.[0]?.description || "";

  return (
    <div
      className="weather-widget"
      style={{
        width: "507px",
        height: "177px",
        borderRadius: "19px",
        overflow: "hidden",
      }}
    >
      {/* Pink header */}
      <div
        style={{
          backgroundColor: "#FF4ADE",
          height: "55px",
          padding: "0 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span style={{ color: "white", fontWeight: 700, fontSize: "18px" }}>
          {formatDate(now)}
        </span>
        <span style={{ color: "white", fontWeight: 700, fontSize: "18px" }}>
          {formatTime(now)}
        </span>
      </div>
      {/* Dark body */}
      <div
        style={{
          backgroundColor: "#101744",
          height: "122px",
          padding: "0 20px",
          display: "flex",
          alignItems: "center",
        }}
      >
        {error ? (
          <p
            style={{
              color: "#9ca3af",
              textAlign: "center",
              padding: "16px 0",
              fontSize: "13px",
            }}
          >
            Unable to load weather. Check your API key.
          </p>
        ) : !weather ? (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              padding: "24px 0",
            }}
          >
            <div
              style={{
                width: "24px",
                height: "24px",
                border: "2px solid #4ADE80",
                borderTopColor: "transparent",
                borderRadius: "50%",
                animation: "spin 0.8s linear infinite",
              }}
            />
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            {/* Icon + condition */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "4px",
              }}
            >
              <WeatherIcon condition={condition} />
              <span
                style={{
                  color: "white",
                  fontSize: "12px",
                  textAlign: "center",
                  textTransform: "capitalize",
                  marginTop: "4px",
                }}
              >
                {condition}
              </span>
            </div>
            {/* Divider */}
            <div
              style={{
                width: "1px",
                height: "48px",
                backgroundColor: "rgba(255,255,255,0.2)",
              }}
            />
            {/* Temp + Pressure */}
            <div
              style={{ display: "flex", flexDirection: "column", gap: "6px" }}
            >
              <span
                style={{
                  color: "#FFFFFF",
                  fontSize: "42px",
                  fontWeight: 400,
                  lineHeight: "42px",
                }}
              >
                {Math.round(weather.main?.temp)}°C
              </span>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  color: "rgba(255,255,255,0.7)",
                  fontSize: "12px",
                }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="white"
                  opacity="0.7"
                >
                  <path d="M12 2a4 4 0 014 4v8a4 4 0 11-8 0V6a4 4 0 014-4zm0 2a2 2 0 00-2 2v8a2 2 0 004 0V6a2 2 0 00-2-2zm0 12a1 1 0 100 2 1 1 0 000-2z" />
                </svg>
                <span>{weather.main?.pressure} mbar Pressure</span>
              </div>
            </div>
            {/* Divider */}
            <div
              style={{
                width: "1px",
                height: "48px",
                backgroundColor: "rgba(255,255,255,0.2)",
              }}
            />
            {/* Wind + Humidity */}
            <div
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  color: "rgba(255,255,255,0.85)",
                  fontSize: "12px",
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M9.59 4.59A2 2 0 1111 8H2m10.59 11.41A2 2 0 1014 16H2m15.73-8.27A2.5 2.5 0 1119.5 12H2" />
                </svg>
                <span>{weather.wind?.speed} km/h Wind</span>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  color: "rgba(255,255,255,0.85)",
                  fontSize: "12px",
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="#60A5FA">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z" />
                  <path d="M12 2L8 10h8L12 2z" />
                </svg>
                <span>{weather.main?.humidity}% Humidity</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

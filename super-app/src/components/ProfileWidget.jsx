import React from "react";
import { useStore } from "../store/useStore";

export default function ProfileWidget() {
  const user = useStore((s) => s.user);
  const categories = useStore((s) => s.categories);
  if (!user) return null;

  return (
    <div
      className="profile-widget"
      style={{
        backgroundColor: "#5B4FCF",
        borderRadius: "20px",
        padding: "20px",
        display: "flex",
        gap: "30px",
        minHeight: "220px",
      }}
    >
      {/* Avatar */}
      <div
        style={{
          width: "110px",
          height: "160px",
          borderRadius: "16px",
          overflow: "hidden",
          backgroundColor: "#4A3FB5",
          border: "2px solid rgba(255,255,255,0.2)",
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <img
          src="/images/avatar.png"
          alt="avatar"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          onError={(e) => {
            e.target.style.display = "none";
            e.target.parentElement.innerHTML = `<span style="color:white;font-size:2.5rem;font-weight:700">${user.name?.[0]?.toUpperCase() || "U"}</span>`;
          }}
        />
      </div>
      {/* Info */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",

          flex: 1,
          minWidth: 0,
          padding: "4px 0",
        }}
      >
        <div>
          <p
            style={{
              color: "rgba(255,255,255,0.85)",
              fontSize: "16px",
              marginBottom: "2px",
            }}
          >
            {user.name}
          </p>
          <p
            style={{
              color: "rgba(255,255,255,0.6)",
              fontSize: "13px",
              marginBottom: "8px",
            }}
          >
            {user.email}
          </p>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "8px",
            marginTop: "12px",
            maxWidth: "200px",
          }}
        >
          {categories.map((cat) => (
            <span
              key={cat}
              style={{
                backgroundColor: "rgba(255,255,255,0.2)",
                color: "white",
                fontSize: "12px",
                fontWeight: 500,
                padding: "4px 14px",
                borderRadius: "999px",
                textTransform: "capitalize",
              }}
            >
              {cat}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

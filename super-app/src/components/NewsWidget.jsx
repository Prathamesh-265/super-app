import React, { useEffect, useState, useRef } from "react";
import { fetchTopHeadlines } from "../services/apiServices";

function formatDate(str) {
  if (!str) return "";
  const d = new Date(str);
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const yyyy = d.getFullYear();
  let h = d.getHours();
  const m = String(d.getMinutes()).padStart(2, "0");
  const ampm = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${mm}-${dd}-${yyyy} | ${String(h).padStart(2, "0")}:${m} ${ampm}`;
}

export default function NewsWidget() {
  const [articles, setArticles] = useState([]);
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const intervalRef = useRef(null);

  useEffect(() => {
    fetchTopHeadlines()
      .then((data) => {
        setArticles(data.filter((a) => a.title && a.title !== "[Removed]"));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!articles.length) return;
    intervalRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % articles.length);
    }, 2000);
    return () => clearInterval(intervalRef.current);
  }, [articles]);

  const article = articles[index];

  if (loading)
    return (
      <div
        style={{
          background: "white",
          borderRadius: "16px",
          height: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: "24px",
            height: "24px",
            border: "2px solid #ddd",
            borderTopColor: "#3b82f6",
            borderRadius: "50%",
            animation: "spin 0.8s linear infinite",
          }}
        />
      </div>
    );

  if (!article)
    return (
      <div
        style={{
          background: "white",
          borderRadius: "16px",
          height: "100%",
          minHeight: "500px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#9ca3af",
          fontSize: "14px",
          padding: "24px",
          textAlign: "center",
        }}
      >
        No articles available. Check your News API key.
      </div>
    );

  return (
    <div
      className="news-widget"
      style={{
        background: "white",
        borderRadius: "16px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        minHeight: "500px",
      }}
    >
      {/* Image with title overlay — fixed height */}
      <div
        style={{
          position: "relative",
          height: "280px",
          flexShrink: 0,
          overflow: "hidden",
        }}
      >
        {article.urlToImage ? (
          <img
            src={article.urlToImage}
            alt={article.title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
              display: "block",
            }}
            onError={(e) => {
              e.target.style.display = "none";
              e.target.parentElement.style.background =
                "linear-gradient(135deg,#3b82f6,#6366f1)";
            }}
          />
        ) : (
          <div
            style={{
              width: "100%",
              height: "100%",
              background: "linear-gradient(135deg,#3b82f6,#6366f1)",
            }}
          />
        )}
        {/* Title overlay on image */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            background:
              "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.2) 70%, transparent 100%)",
            padding: "50px 16px 16px",
          }}
        >
          <h3
            style={{
              color: "white",
              fontSize: "20px",
              fontWeight: 600,
              lineHeight: 1.3,
              margin: 0,
            }}
          >
            {article.title}
          </h3>
        </div>
      </div>

      {/* Date + Description — flex grows to fill remaining */}
      <div
        style={{
          padding: "14px 16px 10px",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        <p
          style={{
            color: "#6b7280",
            fontSize: "12px",
            marginBottom: "10px",
            fontWeight: 500,
            flexShrink: 0,
          }}
        >
          {formatDate(article.publishedAt)}
        </p>
        <p
          style={{
            color: "#374151",
            fontSize: "13px",
            lineHeight: "1.9",
            textAlign: "justify",
            margin: 0,
            flex: 1,
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 12,
            WebkitBoxOrient: "vertical",
          }}
        >
          {article.description}
          {article.description ? "......" : ""}
        </p>
      </div>

      {/* Dot indicators */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "6px",
          padding: "10px 0 14px",
          flexShrink: 0,
        }}
      >
        {articles.slice(0, 8).map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            style={{
              width: i === index ? "12px" : "6px",
              height: "6px",
              borderRadius: "999px",
              backgroundColor: i === index ? "#1f2937" : "#d1d5db",
              border: "none",
              cursor: "pointer",
              transition: "all 0.2s",
              padding: 0,
            }}
          />
        ))}
      </div>
    </div>
  );
}

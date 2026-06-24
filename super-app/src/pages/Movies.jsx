import React, { useEffect, useState } from "react";
import { useStore } from "../store/useStore";
import {
  searchMoviesByGenre,
  fetchMovieDetails,
} from "../services/apiServices";
import MovieModal from "../components/MovieModal";

export default function Movies() {
  const user = useStore((s) => s.user);
  const categories = useStore((s) => s.categories);
  const [moviesByCategory, setMoviesByCategory] = useState({});
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const load = async () => {
      const results = {};
      await Promise.all(
        categories.map(async (cat) => {
          try {
            const movies = await searchMoviesByGenre(cat);
            results[cat] = movies.slice(0, 4);
          } catch {
            results[cat] = [];
          }
        }),
      );
      setMoviesByCategory(results);
      setLoading(false);
    };
    load();
  }, [categories]);

  const openModal = async (movie) => {
    try {
      const details = await fetchMovieDetails(movie.imdbID);
      setSelected(details);
    } catch {
      setSelected(movie);
    }
  };

  return (
    <div
      style={{ minHeight: "100vh", backgroundColor: "#111111", padding: "0" }}
    >
      {/* ── Header ── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "24px 40px",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <h1
          style={{
            fontFamily: "'Single Day', cursive",
            fontWeight: 400,
            fontSize: "36px",
            color: "#4ADE80",
            margin: 0,
          }}
        >
          Super app
        </h1>

        {/* Avatar */}
        <div
          style={{
            width: "48px",
            height: "48px",
            borderRadius: "50%",
            overflow: "hidden",
            backgroundColor: "#5B4FCF",
            border: "2px solid rgba(255,255,255,0.2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <img
            src="/images/avatar.png"
            alt="avatar"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
            onError={(e) => {
              e.target.style.display = "none";
              e.target.parentElement.innerHTML = `<span style="color:white;font-weight:700;font-size:18px">${user?.name?.[0]?.toUpperCase() || "U"}</span>`;
            }}
          />
        </div>
      </div>

      {/* ── Content ── */}
      <div
        style={{ padding: "0 40px 40px", maxWidth: "1200px", margin: "0 auto" }}
      >
        <h2
          style={{
            color: "white",
            fontSize: "20px",
            fontWeight: 700,
            marginBottom: "32px",
          }}
        >
          Entertainment according to your choice
        </h2>

        {loading ? (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              padding: "80px 0",
            }}
          >
            <div
              style={{
                width: "36px",
                height: "36px",
                border: "3px solid #4ADE80",
                borderTopColor: "transparent",
                borderRadius: "50%",
                animation: "spin 0.8s linear infinite",
              }}
            />
          </div>
        ) : (
          <div
            style={{ display: "flex", flexDirection: "column", gap: "40px" }}
          >
            {categories.map((cat) => {
              const movies = moviesByCategory[cat] || [];
              return (
                <div key={cat}>
                  {/* Category label */}
                  <h3
                    style={{
                      color: "#9ca3af",
                      fontSize: "16px",
                      fontWeight: 500,
                      marginBottom: "16px",
                      textTransform: "capitalize",
                    }}
                  >
                    {cat}
                  </h3>

                  {movies.length === 0 ? (
                    <p style={{ color: "#6b7280", fontSize: "14px" }}>
                      No results found for "{cat}"
                    </p>
                  ) : (
                    <div
                      className="movies-grid"
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(4, 1fr)",
                        gap: "16px",
                      }}
                    >
                      {movies.map((movie) => (
                        <div
                          key={movie.imdbID}
                          onClick={() => openModal(movie)}
                          style={{
                            borderRadius: "12px",
                            overflow: "hidden",
                            cursor: "pointer",
                            backgroundColor: "#1a1a1a",
                            transition:
                              "transform 0.25s ease, box-shadow 0.25s ease",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform = "scale(1.05)";
                            e.currentTarget.style.boxShadow =
                              "0 8px 32px rgba(0,0,0,0.7)";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = "scale(1)";
                            e.currentTarget.style.boxShadow = "none";
                          }}
                        >
                          {movie.Poster && movie.Poster !== "N/A" ? (
                            <img
                              src={movie.Poster}
                              alt={movie.Title}
                              style={{
                                width: "100%",
                                aspectRatio: "2/3",
                                objectFit: "cover",
                                display: "block",
                              }}
                            />
                          ) : (
                            <div
                              style={{
                                width: "100%",
                                aspectRatio: "2/3",
                                background:
                                  "linear-gradient(135deg, #1f1f2e 0%, #2d2d3f 100%)",
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: "12px",
                                padding: "16px",
                              }}
                            >
                              {/* Film strip SVG icon */}
                              <svg
                                width="48"
                                height="48"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="#4ADE80"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <rect
                                  x="2"
                                  y="2"
                                  width="20"
                                  height="20"
                                  rx="2.18"
                                  ry="2.18"
                                />
                                <line x1="7" y1="2" x2="7" y2="22" />
                                <line x1="17" y1="2" x2="17" y2="22" />
                                <line x1="2" y1="12" x2="22" y2="12" />
                                <line x1="2" y1="7" x2="7" y2="7" />
                                <line x1="2" y1="17" x2="7" y2="17" />
                                <line x1="17" y1="17" x2="22" y2="17" />
                                <line x1="17" y1="7" x2="22" y2="7" />
                              </svg>
                              <span
                                style={{
                                  color: "#6b7280",
                                  fontSize: "11px",
                                  textAlign: "center",
                                  lineHeight: "1.4",
                                  fontWeight: 500,
                                }}
                              >
                                {movie.Title}
                              </span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {selected && (
        <MovieModal movie={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}

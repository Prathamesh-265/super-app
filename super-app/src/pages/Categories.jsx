import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";

const CATEGORIES = [
  {
    id: "action",
    label: "Action",
    bg: "#E53E1A",
    img: "/images/cat-action.jpg",
  },
  { id: "drama", label: "Drama", bg: "#B693E0", img: "/images/cat-drama.jpg" },
  {
    id: "romance",
    label: "Romance",
    bg: "#237A23",
    img: "/images/cat-romance.jpg",
  },
  {
    id: "thriller",
    label: "Thriller",
    bg: "#72AEE2",
    img: "/images/cat-thriller.jpg",
  },
  {
    id: "western",
    label: "Western",
    bg: "#8B3F17",
    img: "/images/cat-western.jpg",
  },
  {
    id: "horror",
    label: "Horror",
    bg: "#7250E8",
    img: "/images/cat-horror.jpg",
  },
  {
    id: "fantasy",
    label: "Fantasy",
    bg: "#E33BB8",
    img: "/images/cat-fantasy.jpg",
  },
  { id: "music", label: "Music", bg: "#ED1C24", img: "/images/cat-music.jpg" },
  {
    id: "fiction",
    label: "Fiction",
    bg: "#6DD15D",
    img: "/images/cat-fiction.jpg",
  },
];

export default function Categories() {
  const navigate = useNavigate();
  const setCategories = useStore((s) => s.setCategories);

  const [selected, setSelected] = useState([]);
  const [showError, setShowError] = useState(false);

  const toggle = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id],
    );
    setShowError(false);
  };

  const removeChip = (id) => {
    setSelected((prev) => prev.filter((c) => c !== id));
  };

  const handleNext = () => {
    if (selected.length < 3) {
      setShowError(true);
      return;
    }

    setCategories(selected);
    navigate("/dashboard");
  };

  return (
    <div
      className="bg-black flex"
      style={{
        minHeight: "100vh",
        width: "100vw",
        overflow: "hidden",
      }}
    >
      {/* LEFT SECTION */}
      <div
        className="flex flex-col justify-center"
        style={{
          width: "38%",
          minWidth: "520px",
          paddingLeft: "90px",
        }}
      >
        <h1
          style={{
            fontFamily: "'Single Day', cursive",
            fontSize: "48px",
            color: "#52FF70",
            marginBottom: "60px",
            fontWeight: 400,
          }}
        >
          Super app
        </h1>

        <h2
          style={{
            fontFamily: "Roboto, sans-serif",
            fontWeight: 700,
            fontSize: "68px",
            lineHeight: "140%",
            letterSpacing: "0%",
            color: "#FFFFFF",
            marginBottom: "40px",
          }}
        >
          Choose your
          <br />
          entertainment
          <br />
          category
        </h2>

        {/* SELECTED CHIPS */}
        <div
          className="flex flex-wrap gap-4"
          style={{
            maxWidth: "620px",
            minHeight: "120px",
          }}
        >
          {selected.map((id) => {
            const cat = CATEGORIES.find((c) => c.id === id);

            return (
              <div
                key={id}
                style={{
                  width: "193px",
                  height: "52px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  background: "#148A08",
                  color: "#fff",
                  padding: "0 18px",
                  borderRadius: "31px",
                  fontFamily: "Roboto, sans-serif",
                  fontSize: "20px",
                  fontWeight: 400,
                  boxSizing: "border-box",
                }}
              >
                {cat?.label}

                <button
                  onClick={() => removeChip(id)}
                  style={{
                    color: "#085C00",
                    fontWeight: 700,
                    fontSize: "22px",
                    lineHeight: 1,
                  }}
                >
                  X
                </button>
              </div>
            );
          })}
        </div>

        {showError && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginTop: "25px",
              color: "#FF2424",
              fontSize: "20px",
            }}
          >
            ⚠ Minimum 3 category required
          </div>
        )}
      </div>

      {/* RIGHT SECTION */}
      <div
        className="flex flex-col justify-center flex-1"
        style={{
          paddingRight: "70px",
          paddingTop: "60px",
        }}
      >
        {/* GRID */}
        <div
          className="grid"
          style={{
            gridTemplateColumns: "repeat(3, 250px)",
            gap: "24px",
            alignSelf: "center",
          }}
        >
          {CATEGORIES.map((cat) => {
            const isSelected = selected.includes(cat.id);

            return (
              <button
                key={cat.id}
                onClick={() => toggle(cat.id)}
                className="relative overflow-hidden text-left"
                style={{
                  width: "250px",
                  height: "251px",
                  backgroundColor: cat.bg,
                  borderRadius: "16px",
                  border: isSelected
                    ? "4px solid #22C55E"
                    : "4px solid transparent",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    top: "18px",
                    left: "16px",
                    color: "#FFFFFF",
                    fontSize: "30px",
                    fontWeight: 500,
                  }}
                >
                  {cat.label}
                </span>

                <img
                  src={cat.img}
                  alt={cat.label}
                  style={{
                    position: "absolute",
                    width: "209.62px",
                    height: "118px",
                    left: "20px",
                    bottom: "18px",
                    objectFit: "cover",
                    borderRadius: "11.66px",
                  }}
                />
              </button>
            );
          })}
        </div>

        {/* BUTTON */}
        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "flex-end",
            marginTop: "35px",
            paddingRight: "60px",
          }}
        >
          <button
            onClick={handleNext}
            style={{
              width: "180px",
              height: "56px",
              background: "#148A08",
              borderRadius: "33px",
              color: "#FFFFFF",
              fontSize: "24px",
              fontWeight: 500,
            }}
          >
            Next Page
          </button>
        </div>
      </div>
    </div>
  );
}

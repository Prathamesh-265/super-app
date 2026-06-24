import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";

const INITIAL = { name: "", username: "", email: "", mobile: "" };

export default function Register() {
  const setUser = useStore((s) => s.setUser);
  const navigate = useNavigate();
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [agree, setAgree] = useState(false);

  const validate = () => {
    const e = {};

    if (!form.name.trim()) e.name = "Field is required";
    else if (!/^[a-zA-Z\s]+$/.test(form.name.trim()))
      e.name = "Name must contain only letters.";

    if (!form.username.trim()) e.username = "Field is required";
    else if (/\s/.test(form.username) || !/^[a-zA-Z0-9_]+$/.test(form.username))
      e.username = "Username must be alphanumeric with no spaces.";

    if (!form.email.trim()) e.email = "Field is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Enter a valid email address.";

    if (!form.mobile.trim()) e.mobile = "Field is required";
    else if (!/^\d{10}$/.test(form.mobile))
      e.mobile = "Mobile must be exactly 10 digits.";

    if (!agree) e.agree = "Check this box if you want to proceed";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setUser({ ...form });
      navigate("/categories");
    }
  };

  return (
    <div className="min-h-screen flex bg-black">
      {/* ── Left panel: concert image ── */}
      <div className="hidden md:block w-1/2 relative overflow-hidden">
        <img
          src="/images/register-bg.jpg"
          alt="Concert background"
          className="absolute inset-0 w-full h-full object-cover"
          onError={(e) => {
            e.target.style.display = "none";
          }}
        />
        {/* Dark overlay for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
        {/* Bottom tagline */}
        <div className="absolute bottom-10 left-8 right-8">
          <h2 className="text-white text-3xl font-bold leading-tight drop-shadow-lg">
            Discover new things on
            <br />
            Superapp
          </h2>
        </div>
      </div>

      {/* ── Right panel: form ── */}
      <div className="w-full md:w-1/2 flex flex-col items-center justify-center px-8 md:px-14 py-12 bg-black">
        <h1
          style={{
            fontFamily: "'Single Day', cursive",
            fontWeight: 400,
            fontSize: "67px",
            lineHeight: "140%",
            letterSpacing: "0",
            color: "#4ADE80",
          }}
        >
          Super app
        </h1>
        <p className="text-gray-400 mb-8 text-sm tracking-wide">
          Create your new account
        </p>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="w-full max-w-md space-y-3"
        >
          {/* Name */}
          <div>
            <input
              type="text"
              placeholder="Name"
              value={form.name}
              onChange={handleChange("name")}
              className={`w-full bg-[#1e1e1e] text-white placeholder-gray-500 rounded-lg px-4 py-3 outline-none text-sm transition-colors duration-150
                ${
                  errors.name
                    ? "border border-red-500 focus:border-red-500"
                    : "border border-transparent focus:border-green-400"
                }`}
            />
            {errors.name && (
              <p className="text-red-500 text-xs mt-1">{errors.name}</p>
            )}
          </div>

          {/* Username */}
          <div>
            <input
              type="text"
              placeholder="UserName"
              value={form.username}
              onChange={handleChange("username")}
              className={`w-full bg-[#1e1e1e] text-white placeholder-gray-500 rounded-lg px-4 py-3 outline-none text-sm transition-colors duration-150
                ${
                  errors.username
                    ? "border border-red-500 focus:border-red-500"
                    : "border border-transparent focus:border-green-400"
                }`}
            />
            {errors.username && (
              <p className="text-red-500 text-xs mt-1">{errors.username}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange("email")}
              className={`w-full bg-[#1e1e1e] text-white placeholder-gray-500 rounded-lg px-4 py-3 outline-none text-sm transition-colors duration-150
                ${
                  errors.email
                    ? "border border-red-500 focus:border-red-500"
                    : "border border-transparent focus:border-green-400"
                }`}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          {/* Mobile */}
          <div>
            <input
              type="tel"
              placeholder="Mobile"
              value={form.mobile}
              onChange={handleChange("mobile")}
              maxLength={10}
              className={`w-full bg-[#1e1e1e] text-white placeholder-gray-500 rounded-lg px-4 py-3 outline-none text-sm transition-colors duration-150
                ${
                  errors.mobile
                    ? "border border-red-500 focus:border-red-500"
                    : "border border-transparent focus:border-green-400"
                }`}
            />
            {errors.mobile && (
              <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>
            )}
          </div>

          {/* Checkbox */}
          <div className="pt-1">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="agree"
                checked={agree}
                onChange={(e) => {
                  setAgree(e.target.checked);
                  if (e.target.checked)
                    setErrors((prev) => ({ ...prev, agree: "" }));
                }}
                className="w-4 h-4 accent-green-400 cursor-pointer shrink-0"
              />
              <label
                htmlFor="agree"
                className="text-gray-400 text-sm cursor-pointer leading-snug"
              >
                Share my registration data with Superapp
              </label>
            </div>
            {errors.agree && (
              <p className="text-red-500 text-xs mt-1 ml-7">{errors.agree}</p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="btn-green w-full py-3.5 text-sm font-bold tracking-widest uppercase mt-1"
          >
            Sign Up
          </button>

          {/* Footer links */}
          {/* Footer links */}
          <div className="pt-2 space-y-3">
            <p
              style={{
                fontFamily: "'Roboto', sans-serif",
                fontWeight: 500,
                fontSize: "18px",
                lineHeight: "142%",
                letterSpacing: "2%",
                color: "#9ca3af",
              }}
            >
              By clicking on Sign up, you agree to Superapp{" "}
              <a
                href="#"
                className="text-green-400 hover:underline font-medium"
              >
                Terms and Conditions of Use
              </a>
            </p>
            <p
              style={{
                fontFamily: "'Roboto', sans-serif",
                fontWeight: 500,
                fontSize: "18px",
                lineHeight: "142%",
                letterSpacing: "2%",
                color: "#9ca3af",
              }}
            >
              To learn more about how Superapp collects, uses, shares and
              protects your personal data please head Superapp{" "}
              <a
                href="#"
                className="text-green-400 hover:underline font-medium"
              >
                Privacy Policy
              </a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

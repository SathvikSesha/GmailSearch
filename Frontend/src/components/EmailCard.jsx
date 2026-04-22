import React from "react";
import "./Emailcard.css";

const EmailCard = ({ email }) => {
  const parseSender = (from = "") => {
    const match = from.match(/^(.+?)\s*<(.+?)>$/);
    if (match) {
      return { name: match[1].trim(), address: match[2].trim() };
    }
    return { name: from.trim(), address: from.trim() };
  };

  const getInitials = (name = "") => {
    const parts = name.split(" ").filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    if (parts.length === 1) return name.slice(0, 2).toUpperCase();
    return "?";
  };

  const PALETTES = [
    { from: "#6366f1", to: "#818cf8" }, 
    { from: "#f43f5e", to: "#fb7185" }, 
    { from: "#10b981", to: "#34d399" }, 
    { from: "#f59e0b", to: "#fbbf24" }, 
    { from: "#8b5cf6", to: "#a78bfa" }, 
    { from: "#0ea5e9", to: "#38bdf8" }, 
    { from: "#ec4899", to: "#f472b6" }, 
    { from: "#14b8a6", to: "#2dd4bf" }, 
  ];
  const paletteIdx = (email.from || "").charCodeAt(0) % PALETTES.length;
  const { from: c1, to: c2 } = PALETTES[paletteIdx];
  const c1Rgb = c1
    .replace("#", "")
    .match(/.{1,2}/g)
    ?.map((hex) => parseInt(hex, 16))
    .join(", ");

  const formatDate = (raw = "") => {
    if (!raw) return "";
    try {
      const d = new Date(raw);
      if (isNaN(d)) return raw;
      const now = new Date();
      const diffMin = (now - d) / 60000;
      if (diffMin < 1) return "just now";
      if (diffMin < 60) return `${Math.floor(diffMin)}m ago`;
      if (diffMin < 1440) return `${Math.floor(diffMin / 60)}h ago`;
      if (diffMin < 10080)
        return d.toLocaleDateString(undefined, { weekday: "short" });
      return d.toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
      });
    } catch {
      return raw;
    }
  };

  const { name: senderName, address: senderAddr } = parseSender(email.from);
  const initials = getInitials(senderName);

  return (
    <div
      className="ec-card"
      style={{ "--c1": c1, "--c2": c2, "--c1-rgb": c1Rgb }}
      role="listitem"
    >
      {/* Colour accent bar */}
      <div className="ec-accent" />

      {/* Avatar */}
      <div className="ec-avatar" aria-hidden="true">
        {initials}
      </div>

      {/* Content */}
      <div className="ec-content">
        <div className="ec-row-top">
          <span className="ec-name">{senderName}</span>
          <span className="ec-date">{formatDate(email.date)}</span>
        </div>
        <div className="ec-subject">{email.subject || "(No subject)"}</div>
        <div className="ec-addr">{senderAddr}</div>
      </div>

      {/* Chevron */}
      <div className="ec-chevron" aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path
            d="M5 3l4 4-4 4"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
};

export default EmailCard;

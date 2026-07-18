"use client";

import { Moon, Search } from "lucide-react";

export default function HeaderActions() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
      }}
    >
      <button
        type="button"
        aria-label="Rechercher"
        style={{
          width: "38px",
          height: "38px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "none",
          borderRadius: "999px",
          background: "transparent",
          color: "#333333",
          cursor: "pointer",
        }}
      >
        <Search size={19} strokeWidth={1.8} />
      </button>

      <button
        type="button"
        aria-label="Changer le thème"
        style={{
          width: "38px",
          height: "38px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "1px solid #e8e8e8",
          borderRadius: "999px",
          background: "#ffffff",
          color: "#333333",
          cursor: "pointer",
        }}
      >
        <Moon size={18} strokeWidth={1.8} />
      </button>
    </div>
  );
}
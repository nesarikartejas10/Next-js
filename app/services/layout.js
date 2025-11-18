import React from "react";

export default function ServicesLayout({ children }) {
  return (
    <section>
      <h3
        style={{
          display: "inline-block",
          padding: "20px",
          marginBottom: "40px",
          background: "lightblue",
        }}
      >
        Services Layout
      </h3>
      {children}
    </section>
  );
}

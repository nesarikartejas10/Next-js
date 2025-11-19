import Link from "next/link";
import React from "react";

export default function NotFound() {
  return (
    <>
      <h1
        style={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "red",
          background: "white",
          fontWeight: "bold",
          fontSize: "20px",
        }}
      >
        404 | page not found |{" "}
        <Link style={{ color: "green", textDecoration: "underline" }} href="/">
          Please go to Home
        </Link>
      </h1>
    </>
  );
}

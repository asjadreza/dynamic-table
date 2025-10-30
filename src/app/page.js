"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <div className="container text-center mt-5">
      <h1 className="fw-bold mb-4">Welcome to the Dynamic Table App</h1>
      <p className="mb-4">
        Click below to view dynamic data fetched from a public API.
      </p>

      <Link href="/dynamic-table" className="btn btn-primary">
        Go to Dynamic Table
      </Link>
    </div>
  );
}

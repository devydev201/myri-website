"use client";

import { useEffect, useState } from "react";

// The page is built ahead of time, so the year is refreshed in the browser after it loads.
const BUILD_YEAR = 2026;

export default function CurrentYear() {
  const [year, setYear] = useState(BUILD_YEAR);
  useEffect(() => {
    setYear(Math.max(BUILD_YEAR, new Date().getFullYear()));
  }, []);
  return <>{year}</>;
}

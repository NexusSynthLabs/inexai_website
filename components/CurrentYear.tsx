'use client';

import { useEffect, useState } from 'react';

/** Build-time year on the server, refreshed in the browser so it never goes stale. */
export default function CurrentYear() {
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <>{year}</>;
}

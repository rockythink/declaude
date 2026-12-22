"use client";

import { useEffect, useState } from "react";

export function useSiteUrl() {
  const [url, setUrl] = useState("");
  useEffect(() => setUrl(window.location.origin), []);
  return url;
}

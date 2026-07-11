"use client";

import { useEffect } from "react";

export default function BootstrapClient() {
  useEffect(() => {
    async function loadBootstrap() {
      await import("bootstrap/dist/js/bootstrap.bundle.min.js");
    }

    loadBootstrap();
  }, []);

  return null;
}
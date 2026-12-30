"use client";

import dynamic from "next/dynamic";

const App = dynamic(() => import("../App"));

export function ClientApp() {
  return <App />;
}

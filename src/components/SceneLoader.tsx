"use client";

import dynamic from "next/dynamic";

// WebGL only exists in the browser, so skip server prerendering for the scene.
const Scene = dynamic(() => import("./Scene"), { ssr: false });

export default function SceneLoader() {
  return <Scene />;
}

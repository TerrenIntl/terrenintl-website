"use client";

import dynamic from "next/dynamic";
import { Component, type ReactNode } from "react";

const Gallery = dynamic(() => import("./InteriorsGallery3D"), {
  ssr: false,
  loading: () => <div className="ih-gallery-3d-fallback" />,
});

/**
 * WebGL can fail for reasons entirely outside our control — no GPU,
 * a blocked context, driver issues, hardware acceleration disabled.
 * Without a boundary, any of those would take down the whole page.
 * This catches it and shows a calm fallback instead.
 */
class Gallery3DBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.error("InteriorsGallery3D failed to render:", error);
  }

  render() {
    if (this.state.failed) {
      return <div className="ih-gallery-3d-fallback" />;
    }
    return this.props.children;
  }
}

export default function InteriorsGallery3DLoader({
  lang = "en",
}: { lang?: "en" | "ar" } = {}) {
  return (
    <Gallery3DBoundary>
      <Gallery lang={lang} />
    </Gallery3DBoundary>
  );
}

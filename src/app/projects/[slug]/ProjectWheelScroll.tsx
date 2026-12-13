"use client";

import { useEffect } from "react";

export default function ProjectWheelScroll() {
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 701px)");
    const onWheel = (event: WheelEvent) => {
      if (!desktop.matches || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || !event.deltaY) return;
      if (!document.getElementById("project-detail-view")) return;
      const panel = document.getElementById("project-details-pane");
      if (!panel || panel.scrollHeight <= panel.clientHeight) return;
      // Preserve native scrolling inside the panel and route outside wheel events to it.
      if (event.target instanceof Node && panel.contains(event.target)) return;
      if (!event.cancelable) return;
      event.preventDefault();
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? panel.clientHeight : 1;
      panel.scrollBy({ top: event.deltaY * unit, behavior: "instant" });
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, []);
  return null;
}

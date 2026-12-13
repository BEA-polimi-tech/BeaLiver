"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const shortWords = /(^|[^\p{L}\p{N}\u00a0])(a|an|the|of|to|in|on|at|by|for|from|with|as|or|and|but|per|di|da|in|su|con|tra|fra|il|lo|la|i|gli|le|un|una|e|o|a|в|во|к|ко|с|со|у|о|об|от|до|за|на|по|из|и|а|но|не) +(?=[\p{L}\p{N}])/giu;
const excluded = "script,style,noscript,textarea,input,select,option,pre,code,svg,math,[contenteditable=true],[data-no-typography]";

function fixText(node: Text) {
  if (node.parentElement?.closest(excluded)) return;
  const before = node.data;
  if (!before.trim()) return;
  // Do not touch URLs, email addresses, or whitespace in code and controls.
  const after = before.split(/(https?:\/\/[^\s]+|[\w.+-]+@[\w.-]+\.[a-z]{2,})/gi).map((part, index) =>
    index % 2 ? part : part.replace(shortWords, "$1$2\u00a0")
  ).join("");
  if (after !== before) node.data = after;
}

function fixTree(root: Node) {
  if (root.nodeType === Node.TEXT_NODE) { fixText(root as Text); return; }
  if (root.nodeType !== Node.ELEMENT_NODE) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      return (node.parentElement?.closest(excluded))
        ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
    },
  });
  let node: Node | null;
  while ((node = walker.nextNode())) fixText(node as Text);
}

export default function Typography() {
  const pathname = usePathname();
  useEffect(() => {
    const roots = [document.querySelector("header"), document.querySelector(".site-content")].filter((root): root is Element => root !== null);
    let frame = 0;
    const run = () => { frame = 0; roots.forEach(fixTree); };
    const observer = new MutationObserver(() => {
      if (!frame) frame = requestAnimationFrame(run);
    });
    frame = requestAnimationFrame(run);
    roots.forEach(root => observer.observe(root, { subtree: true, childList: true, characterData: true }));
    return () => { observer.disconnect(); if (frame) cancelAnimationFrame(frame); };
  }, [pathname]);
  return null;
}

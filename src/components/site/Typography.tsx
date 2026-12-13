"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const shortWords = /(?:^|[^\p{L}\p{N}])((?:a|an|the|of|to|in|on|at|by|for|from|with|as|or|and|but|nor|so|yet|if|than|via|into|onto|upon|over|under|about|after|before|through|within|without|between|among|during|against|toward|towards|per|up|off|out|is|are|be|it|its|we|you|our|your|di|da|su|con|tra|fra|il|lo|la|i|gli|le|un|una|uno|e|o|al|del|nel|в|во|к|ко|с|со|у|о|об|от|до|за|на|по|из|и|а|но|не))(?=[ \t\r\n]+[\p{L}\p{N}])/giu;
const protectedText = /https?:\/\/[^\s]+|[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi;
const excluded = "script,style,noscript,textarea,input,select,option,pre,code,svg,math,[contenteditable=true],[data-no-typography]";
const blockTags = /^(ADDRESS|ARTICLE|ASIDE|BLOCKQUOTE|DD|DIV|DL|DT|FIGCAPTION|FIGURE|FOOTER|FORM|H[1-6]|HEADER|HR|LI|MAIN|NAV|OL|P|SECTION|TABLE|TD|TH|TR|UL|BR)$/;

function fixRun(nodes: Text[]) {
  if (!nodes.length) return;
  const source = nodes.map(node => node.data).join("");
  const protectedRanges = Array.from(source.matchAll(protectedText), m => [m.index!, m.index! + m[0].length]);
  const spaces = new Set<number>();
  // Look ahead rather than consuming whitespace: consecutive short words are all handled.
  for (const match of source.matchAll(shortWords)) {
    const start = match.index! + match[0].length;
    if (protectedRanges.some(([a,b]) => start >= a && start < b)) continue;
    const whitespace = source.slice(start).match(/^[ \t\r\n]+/)?.[0] ?? "";
    for (let i = 0; i < whitespace.length; i++) spaces.add(start + i);
  }
  let offset = 0;
  for (const node of nodes) {
    const before = node.data;
    const after = before.split("").map((char,i) => spaces.has(offset+i) ? "\u00a0" : char).join("");
    if (before !== after) node.data = after;
    offset += before.length;
  }
}

function fixTree(root: Element) {
  let run: Text[] = [];
  const flush = () => { fixRun(run); run = []; };
  function visit(node: Node) {
    if (node.nodeType === Node.TEXT_NODE) { run.push(node as Text); return; }
    if (!(node instanceof Element)) return;
    if (node.matches(excluded)) { flush(); return; }
    const block = blockTags.test(node.tagName) || /^(block|flex|grid|table|inline-flex|inline-grid|list-item)/.test(getComputedStyle(node).display);
    if (block) flush();
    for (const child of node.childNodes) visit(child);
    if (block) flush();
  }
  visit(root);
  flush();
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

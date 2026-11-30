"use client";

/*
 * "Let's Talk" buttons anywhere on the page call openTalk(). ContactSection
 * listens, scrolls into view and opens its form, optionally pre-filling
 * "What do you need help with?" with `prefill`.
 */
export const TALK_EVENT = "site:open-talk";

export function openTalk(prefill = "") {
  window.dispatchEvent(new CustomEvent(TALK_EVENT, { detail: { prefill } }));
}

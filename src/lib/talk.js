"use client";

/*
 * "Let's Talk" buttons anywhere on the page call openTalk(). ContactSection
 * listens, scrolls into view and opens its form, optionally pre-filling
 * "What do you need help with?" with `prefill`.
 */
import emailjs from "@emailjs/browser";

export const TALK_EVENT = "site:open-talk";
export const EMAIL = "mailofggprakash@gmail.com";

export function openTalk(prefill = "") {
  window.dispatchEvent(new CustomEvent(TALK_EVENT, { detail: { prefill } }));
}

// Checks the reply contact and sends the brief through EmailJS.
// Resolves to an error message (string) or null on success.
export async function sendBrief({ name, contact, need }) {
  name = name.trim();
  contact = contact.trim();
  need = need.trim();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contact);
  const isPhone = /^\+?[\d\s-]{8,}$/.test(contact);
  if (!isEmail && !isPhone) return "Add an email or phone number so I can reply.";
  try {
    await emailjs.send(
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
      {
        subject: "New project brief",
        from_name: name || "(no name)",
        from_email: contact,
        reply_to: isEmail ? contact : "",
        message: need || "(left blank)",
      },
      { publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY }
    );
    return null;
  } catch {
    return `Couldn't send right now. Please email me at ${EMAIL} instead.`;
  }
}

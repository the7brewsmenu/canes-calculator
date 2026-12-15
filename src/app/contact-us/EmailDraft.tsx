"use client";
import { useState } from "react";
import { Copy, Mail } from "lucide-react";
import { contactEmail } from "@/data/siteInfo";
const topics = [
  [
    "Nutrition correction",
    "Page address or title\nMenu item and serving size\nValue shown and suggested correction\nSource link and publication date",
  ],
  [
    "Website issue",
    "Page title\nDevice and browser\nSteps to reproduce\nWhat happened and what you expected",
  ],
  [
    "Privacy request",
    "What would you like us to review?\nApproximate date and subject of any previous email",
  ],
  [
    "Content or legal question",
    "Page address\nSpecific passage or material\nQuestion or requested change",
  ],
  [
    "General feedback",
    "Which feature or guide did you use?\nWhat would make it more useful?",
  ],
] as const;
export function EmailDraft() {
  const [topic, setTopic] = useState(0);
  const [status, setStatus] = useState("");
  const [subject, body] = topics[topic];
  async function copy() {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setStatus("Email address copied.");
    } catch {
      setStatus("Select the email address above and copy it manually.");
    }
  }
  return (
    <div className="email-draft">
      <label htmlFor="email-topic">What can we help with?</label>
      <select
        id="email-topic"
        value={topic}
        onChange={(e) => {
          setTopic(Number(e.target.value));
          setStatus("");
        }}
      >
        {topics.map(([label], i) => (
          <option value={i} key={label}>
            {label}
          </option>
        ))}
      </select>
      <strong>Include these details</strong>
      <ul aria-live="polite">
        {body.split("\n").map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <a
        href={
          "mailto:" +
          contactEmail +
          "?subject=" +
          encodeURIComponent("Cane’s Calc — " + subject) +
          "&body=" +
          encodeURIComponent(
            body
              .split("\n")
              .map((line) => line + " — ")
              .join("\r\n"),
          )
        }
      >
        <Mail size={18} />
        Open email draft
      </a>
      <button onClick={copy}>
        <Copy size={16} />
        Copy email address
      </button>
      <div role="status">{status}</div>
    </div>
  );
}

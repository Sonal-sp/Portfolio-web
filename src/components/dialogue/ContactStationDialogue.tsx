"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2, Github, Linkedin, Code2, MapPin } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export const ContactStationDialogue: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback("");

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 1 || trimmedName.length > 120) {
      setStatus("error");
      setFeedback("Please enter your name (1–120 characters).");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }

    if (trimmedMessage.length < 5 || trimmedMessage.length > 2000) {
      setStatus("error");
      setFeedback("Message should be between 5 and 2000 characters.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: subject.trim(),
          message: trimmedMessage,
          website,
        }),
      });

      const data = (await res.json()) as { error?: string; message?: string };

      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Could not send your message. Please try again.");
        return;
      }

      setStatus("success");
      setFeedback(data.message || "Signal received! Thank you for reaching out.");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error while contacting the dispatch relay. Please try again.");
    }
  };

  return (
    <div className="space-y-4">
      {/* Intro */}
      <div className="p-3.5 rounded-2xl bg-[#FFF0F3] border border-[#FECDD3] text-xs text-slate-700 leading-relaxed flex items-center justify-between gap-3">
        <div>
          <strong className="text-rose-700">Contact Station</strong> — send a message straight to Sonal&apos;s Gmail &amp; Supabase inbox, or connect via social channels.
        </div>
        <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[10px] text-rose-700 bg-white px-2.5 py-1 rounded-full border border-rose-200 shrink-0">
          <MapPin className="w-3 h-3" /> Mumbai
        </span>
      </div>

      {/* Contact Form */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
        {status === "success" ? (
          <div className="py-6 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="font-display font-bold text-sm text-slate-900">
              Message Stored Safely!
            </h4>
            <p className="font-sans text-xs text-slate-600 max-w-xs mx-auto">
              {feedback}
            </p>
            <button
              type="button"
              onClick={() => {
                setStatus("idle");
                setFeedback("");
              }}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-display text-xs font-semibold transition-colors"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3" noValidate>
            {/* Invisible honeypot */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-mono text-[10px] font-semibold text-slate-500 uppercase mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  maxLength={120}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-sans text-xs text-slate-900 focus:outline-none focus:border-rose-400 focus:bg-white transition-all"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] font-semibold text-slate-500 uppercase mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  maxLength={254}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@example.com"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-sans text-xs text-slate-900 focus:outline-none focus:border-rose-400 focus:bg-white transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-[10px] font-semibold text-slate-500 uppercase mb-1">
                Subject (Optional)
              </label>
              <input
                type="text"
                maxLength={200}
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Project collaboration, Rust, Data Science..."
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-sans text-xs text-slate-900 focus:outline-none focus:border-rose-400 focus:bg-white transition-all"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="font-mono text-[10px] font-semibold text-slate-500 uppercase">
                  Message *
                </label>
                <span className="font-mono text-[10px] text-slate-400">
                  {message.length}/2000
                </span>
              </div>
              <textarea
                rows={3}
                required
                maxLength={2000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share an idea, question, or opportunity..."
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-sans text-xs text-slate-900 focus:outline-none focus:border-rose-400 focus:bg-white transition-all resize-none"
              />
            </div>

            {status === "error" && feedback && (
              <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-[11px] flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{feedback}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="w-full py-2.5 px-4 rounded-xl bg-rose-500 hover:bg-rose-600 disabled:opacity-60 text-white font-display font-semibold text-xs shadow-sm shadow-rose-500/20 flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              {status === "submitting" ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Sending via Supabase...</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>

      {/* Direct Social Profile Links */}
      <div className="grid grid-cols-3 gap-2">
        <a
          href={PORTFOLIO_DATA.personal.github}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2.5 rounded-xl bg-white border border-slate-200/80 hover:border-slate-400 text-center transition-all group"
        >
          <Github className="w-4 h-4 mx-auto text-slate-800 group-hover:scale-110 transition-transform" />
          <span className="font-display font-bold text-[11px] text-slate-800 block mt-1">
            GitHub
          </span>
        </a>

        <a
          href={PORTFOLIO_DATA.personal.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2.5 rounded-xl bg-white border border-slate-200/80 hover:border-blue-300 text-center transition-all group"
        >
          <Linkedin className="w-4 h-4 mx-auto text-blue-600 group-hover:scale-110 transition-transform" />
          <span className="font-display font-bold text-[11px] text-slate-800 block mt-1">
            LinkedIn
          </span>
        </a>

        <a
          href={PORTFOLIO_DATA.personal.leetcode}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2.5 rounded-xl bg-white border border-slate-200/80 hover:border-amber-300 text-center transition-all group"
        >
          <Code2 className="w-4 h-4 mx-auto text-amber-600 group-hover:scale-110 transition-transform" />
          <span className="font-display font-bold text-[11px] text-slate-800 block mt-1">
            LeetCode
          </span>
        </a>
      </div>
    </div>
  );
};

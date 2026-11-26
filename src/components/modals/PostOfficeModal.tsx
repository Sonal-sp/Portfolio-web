"use client";

import React, { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { Mail, Github, Send, CheckCircle2, Sparkles, MapPin, Stamp } from "lucide-react";

export const PostOfficeModal: React.FC = () => {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;
    setSubmitted(true);
  };

  return (
    <div className="space-y-6 text-slate-800">
      {/* Post Office Banner */}
      <div className="p-5 rounded-3xl bg-rose-50/80 border border-rose-200/70 shadow-sm flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-rose-500 text-white flex items-center justify-center shrink-0 shadow-md text-xl">
          📮
        </div>
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 font-mono text-[11px] font-semibold mb-1">
            <Sparkles className="w-3 h-3 text-rose-600" />
            The Miniature Post Office • Dispatch & GitHub
          </div>
          <h3 className="font-display font-bold text-lg text-slate-900">
            Send a Dispatch Across the World
          </h3>
          <p className="font-sans text-xs text-slate-600 mt-1 leading-relaxed">
            Have a question about a project, want to discuss systems in Rust, data science pipelines, or explore a collaboration? Drop a letter in the mail slot below.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Direct Channels (Email & Strict GitHub) */}
        <div className="md:col-span-5 space-y-3">
          <span className="font-mono font-bold text-slate-700 text-[11px] uppercase tracking-wider block">
            Direct Station Channels
          </span>

          {/* Email Card */}
          <a
            href={`mailto:${PORTFOLIO_DATA.personal.email}`}
            className="p-4 rounded-2xl bg-white border border-slate-200/80 hover:border-rose-300 shadow-sm hover:shadow-md transition-all flex items-center gap-3 group block"
          >
            <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <span className="font-mono text-[10px] text-slate-400 block">DIRECT EMAIL</span>
              <span className="font-display font-bold text-xs text-slate-900 group-hover:text-rose-600">
                {PORTFOLIO_DATA.personal.email}
              </span>
            </div>
          </a>

          {/* Strict GitHub Card */}
          <a
            href={PORTFOLIO_DATA.personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-2xl bg-slate-900 text-white shadow-md hover:bg-slate-800 transition-all flex items-center gap-3 group block"
          >
            <div className="w-10 h-10 rounded-xl bg-white/10 text-white flex items-center justify-center group-hover:scale-105 transition-transform">
              <Github className="w-5 h-5" />
            </div>
            <div>
              <span className="font-mono text-[10px] text-slate-300 block">OFFICIAL GITHUB REPOSITORY</span>
              <span className="font-display font-bold text-xs text-white">
                github.com/Sonal-sp
              </span>
            </div>
          </a>

          {/* Location badge */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-600 text-xs flex items-center gap-2">
            <MapPin className="w-4 h-4 text-rose-500 shrink-0" />
            <span>Mumbai, India • DJSCE Campus</span>
          </div>
        </div>

        {/* Postal Form */}
        <div className="md:col-span-7 p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
          {submitted ? (
            <div className="py-8 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="font-display font-bold text-base text-slate-900">
                Dispatch Dispatched!
              </h4>
              <p className="font-sans text-xs text-slate-600 max-w-xs mx-auto">
                Thank you, {formState.name}! Your message has been sent to Sonal Parmar&apos;s station.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormState({ name: "", email: "", message: "" });
                }}
                className="mt-3 px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-mono text-xs hover:bg-slate-200"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div className="flex items-center justify-between mb-1">
                <span className="font-display font-bold text-xs text-slate-900">
                  Write a Letter to Sonal
                </span>
                <span className="font-mono text-[10px] text-slate-400">
                  Postage Free
                </span>
              </div>

              <div>
                <label className="font-mono text-[10px] text-slate-500 uppercase tracking-wide block mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="e.g. Marie Curie"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-sans text-xs text-slate-900 focus:outline-none focus:border-rose-400 focus:bg-white transition-all"
                />
              </div>

              <div>
                <label className="font-mono text-[10px] text-slate-500 uppercase tracking-wide block mb-1">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="name@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-sans text-xs text-slate-900 focus:outline-none focus:border-rose-400 focus:bg-white transition-all"
                />
              </div>

              <div>
                <label className="font-mono text-[10px] text-slate-500 uppercase tracking-wide block mb-1">
                  Message
                </label>
                <textarea
                  rows={3}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="What are you curious about or building?"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-sans text-xs text-slate-900 focus:outline-none focus:border-rose-400 focus:bg-white transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-display font-medium text-xs shadow-md shadow-rose-500/20 flex items-center justify-center gap-2 transition-all active:scale-95"
              >
                <Send className="w-3.5 h-3.5" />
                Drop Letter in Post Box
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

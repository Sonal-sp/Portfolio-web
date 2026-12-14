"use client";

import React from "react";

interface ProjectIllustrationProps {
  projectId: string;
}

export const ProjectIllustration: React.FC<ProjectIllustrationProps> = ({ projectId }) => {
  switch (projectId) {
    case "mini-redis":
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0" aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="#F3EFFF" />
          <rect x="14" y="16" width="36" height="10" rx="4" fill="#8B5CF6" />
          <rect x="14" y="29" width="36" height="10" rx="4" fill="#A78BFA" />
          <rect x="14" y="42" width="24" height="8" rx="4" fill="#DDD6FE" />
          <circle cx="44" cy="21" r="2.2" fill="#FEF08A" />
          <circle cx="44" cy="34" r="2.2" fill="#A7F3D0" />
          <path d="M44 43l5 4-5 4" stroke="#7C3AED" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );

    case "nova-voice-assistant":
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0" aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="#E8FAF0" />
          <rect x="26" y="14" width="12" height="22" rx="6" fill="#10B981" />
          <path d="M20 29a12 12 0 0 0 24 0" stroke="#059669" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          <line x1="32" y1="41" x2="32" y2="50" stroke="#059669" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="24" y1="50" x2="40" y2="50" stroke="#059669" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M13 24v6M51 24v6" stroke="#34D399" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case "my-cute-photobooth":
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0" aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="#FFF0F5" />
          <rect x="21" y="10" width="22" height="44" rx="5" fill="#FFFFFF" stroke="#FDA4AF" strokeWidth="2" />
          <rect x="25" y="15" width="14" height="10" rx="2.5" fill="#FECDD3" />
          <rect x="25" y="28" width="14" height="10" rx="2.5" fill="#BAE6FD" />
          <rect x="25" y="41" width="14" height="9" rx="2.5" fill="#DDD6FE" />
          <circle cx="45" cy="18" r="5" fill="#FDE047" />
          <path d="M17 44l3-3 3 3-3 3z" fill="#F43F5E" />
        </svg>
      );

    case "cine-ai":
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0" aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="#EEF2FF" />
          <rect x="13" y="24" width="38" height="25" rx="5" fill="#6366F1" />
          <path d="M13 24l4-9 34 3-3 6z" fill="#A5B4FC" />
          <polygon points="28,31 28,43 39,37" fill="#FFFFFF" />
          <circle cx="48" cy="16" r="5" fill="#FBBF24" />
        </svg>
      );

    case "geo-insights":
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0" aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="#E6F4FE" />
          <circle cx="32" cy="32" r="17" fill="#60A5FA" />
          <ellipse cx="32" cy="32" rx="8" ry="17" stroke="#E0F2FE" strokeWidth="2" fill="none" />
          <line x1="15" y1="32" x2="49" y2="32" stroke="#E0F2FE" strokeWidth="2" />
          <path d="M32 13c3.5 0 6 2.5 6 5.8 0 4.2-6 9.5-6 9.5s-6-5.3-6-9.5C26 15.5 28.5 13 32 13z" fill="#F59E0B" />
          <circle cx="32" cy="18.8" r="2" fill="#FFFFFF" />
        </svg>
      );

    case "safestep-capstone":
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0" aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="#FEF2F2" />
          <rect x="24" y="10" width="16" height="8" rx="3" fill="#FDA4AF" />
          <rect x="24" y="46" width="16" height="8" rx="3" fill="#FDA4AF" />
          <rect x="18" y="17" width="28" height="30" rx="8" fill="#F43F5E" />
          <path d="M22 32h5l3-6 4 12 3-6h5" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );

    case "cyberguard-pro":
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0" aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <path d="M32 12l16 6v13c0 10.5-6.8 18.2-16 21-9.2-2.8-16-10.5-16-21V18l16-6z" fill="#10B981" />
          <rect x="25" y="29" width="14" height="11" rx="3" fill="#FFFFFF" />
          <path d="M28 29v-3a4 4 0 0 1 8 0v3" stroke="#FFFFFF" strokeWidth="2.4" fill="none" />
        </svg>
      );

    case "pokemon-ar-sim":
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0" aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="#FFFBEB" />
          <circle cx="32" cy="32" r="14" fill="#FDE68A" stroke="#F59E0B" strokeWidth="2.5" />
          <path d="M18 32h28" stroke="#F59E0B" strokeWidth="2.5" />
          <circle cx="32" cy="32" r="4.5" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="2.2" />
          <path d="M47 16l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="#A855F7" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0" aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <rect x="16" y="23" width="26" height="22" rx="4" fill="#FB923C" />
          <path d="M42 29h7l5 7v9H42V29z" fill="#FDBA74" />
          <circle cx="24" cy="47" r="4" fill="#334155" />
          <circle cx="48" cy="47" r="4" fill="#334155" />
          <path d="M12 18h16" stroke="#F97316" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
  }
};

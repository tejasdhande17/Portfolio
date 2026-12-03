import React from "react";
import { cn } from "@/lib/utils";

interface TechSymbolProps {
  symbolKey: string;
  className?: string;
  size?: number;
}

export const TechSymbol: React.FC<TechSymbolProps> = ({
  symbolKey,
  className,
  size = 20,
}) => {
  const s = size;
  const baseClass = cn("shrink-0 transition-transform duration-300 group-hover:scale-110", className);

  switch (symbolKey) {
    case "java":
    case "java21":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={baseClass} aria-hidden="true">
          <path
            d="M8.85 16.46s-.74.43.52.57c1.54.17 2.32.15 4.02-.17 0 0 .45.28 1.07.52-3.8 1.63-8.6-.09-5.61-.92zm-.47-2.12s-.83.61.44.74c1.64.17 2.94.18 5.18-.25 0 0 .31.31.8.48-4.59 1.34-9.71.11-6.42-.97z"
            fill="#EA2D2E"
          />
          <path
            d="M13.23 10.6c.93 1.07-.24 2.04-.24 2.04s2.36-1.22 1.27-2.74c-1.01-1.42-1.78-2.13 2.41-4.57 0 0-6.58 1.64-3.44 5.27z"
            fill="#F89820"
          />
          <path
            d="M17.27 18.23s.55.45-.61.8c-2.21.67-9.21.87-11.15.03-.7-.3.61-.73 1.02-.81.43-.09.67-.08.67-.08-.77-.54-4.99 1.07-2.14 1.53 7.77 1.26 14.16-.57 12.21-1.47zM9.2 12.16s-3.51.83-1.24 1.14c.96.13 2.86.1 4.64-.05 1.45-.12 2.91-.38 2.91-.38s-.51.22-.88.47c-3.56.94-10.44.5-8.46-.46 1.68-.81 3.03-.72 3.03-.72z"
            fill="#5382A1"
          />
          <path
            d="M15.49 15.69c3.62-1.88 1.95-3.69.78-3.45-.29.06-.42.11-.42.11s.11-.17.31-.24c2.33-.82 4.13 2.42-.75 3.7 0 0 .06-.05.08-.12z"
            fill="#5382A1"
          />
          <path
            d="M12.06 2s2 2-1.9 5.08c-3.13 2.47-.71 3.88 0 5.49-1.83-1.65-3.17-3.1-2.27-4.46 1.32-1.98 4.98-2.95 4.17-6.11z"
            fill="#F89820"
          />
        </svg>
      );

    case "cpp":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={baseClass} aria-hidden="true">
          <path
            d="M12 2L3.34 7v10L12 22l8.66-5V7L12 2z"
            fill="#00599C"
          />
          <path
            d="M12 2L3.34 7v10L12 22V2z"
            fill="#004482"
          />
          <path
            d="M11.6 14.3a3 3 0 1 1 0-4.6l1.4-1.2a4.8 4.8 0 1 0 0 7l-1.4-1.2z"
            fill="#fff"
          />
          <path
            d="M15.5 11.3h1v-1h.9v1h1v.9h-1v1h-.9v-1h-1v-.9zm3.2 0h1v-1h.9v1h1v.9h-1v1h-.9v-1h-1v-.9z"
            fill="#fff"
          />
        </svg>
      );

    case "javascript":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={baseClass} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
          <path
            d="M13.2 17.6c.4.7.9 1.2 1.9 1.2.8 0 1.3-.4 1.3-.9 0-.7-.5-.9-1.4-1.3l-.5-.2c-1.4-.6-2.3-1.3-2.3-2.9 0-1.4 1.1-2.5 2.8-2.5 1.2 0 2.1.4 2.7 1.5l-1.5.9c-.3-.6-.7-.8-1.2-.8-.6 0-.9.3-.9.8 0 .5.3.8 1.2 1.1l.5.2c1.6.7 2.6 1.4 2.6 3 0 1.7-1.4 2.7-3.2 2.7-1.8 0-2.9-.8-3.5-2l1.5-.8zm-6.1.1c.3.5.6.9 1.2.9.6 0 1-.2 1-1.2v-6.2h1.9v6.3c0 1.9-1.1 2.8-2.7 2.8-1.5 0-2.3-.8-2.8-1.7l1.4-.9z"
            fill="#1A1A1A"
          />
        </svg>
      );

    case "springboot":
    case "springmvc":
    case "springai":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={baseClass} aria-hidden="true">
          <path
            d="M20.3 4.3c-.4.9-1 1.7-1.7 2.4A9.8 9.8 0 0 0 4.8 17.5a9.8 9.8 0 0 0 13.7 1.2c3.2-3 4.1-8.7 1.8-14.4z"
            fill={symbolKey === "springai" ? "#8B5CF6" : "#6DB33F"}
          />
          <path
            d="M7.8 16.8c2.6-2.8 6.4-4.7 10.6-5.2-3.4 1.6-6.2 3.9-8 6.4-.8.2-1.8-.3-2.6-1.2z"
            fill="#fff"
          />
          <circle cx="8.2" cy="17.2" r="1.2" fill="#fff" />
        </svg>
      );

    case "react":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={baseClass} aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(120 12 12)" />
        </svg>
      );

    case "html5":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={baseClass} aria-hidden="true">
          <path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" fill="#E34F26" />
          <path d="M12 4.4v15.6l5.2-1.6L18.4 4.4H12z" fill="#EF652A" />
          <path
            d="M7.3 7.5h9.4l-.2 2H9.3l.2 2.1h6.8l-.6 5.6-3.7 1.1-3.7-1.1-.2-2.7h2l.1 1.2 1.8.5 1.8-.5.2-2.2H7.7L7.3 7.5z"
            fill="#fff"
          />
        </svg>
      );

    case "css3":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={baseClass} aria-hidden="true">
          <path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" fill="#1572B6" />
          <path d="M12 4.4v15.6l5.2-1.6L18.4 4.4H12z" fill="#33A9DC" />
          <path
            d="M7.3 7.5h9.4l-.3 2h-7l.2 2h6.6l-.6 5.6-3.6 1.1-3.6-1.1-.2-2.6h2l.1 1.1 1.7.5 1.7-.5.2-2.2H7.7l-.4-5.9z"
            fill="#fff"
          />
        </svg>
      );

    case "bootstrap":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={baseClass} aria-hidden="true">
          <rect x="2.5" y="3.5" width="19" height="17" rx="4" fill="#7952B3" />
          <path
            d="M9 7.5h3.8c1.6 0 2.6.8 2.6 2.1 0 .9-.5 1.6-1.4 1.9 1.1.2 1.8 1 1.8 2.1 0 1.5-1.1 2.4-2.9 2.4H9V7.5zm2 3.4h1.6c.7 0 1.1-.4 1.1-1s-.4-1-1.1-1H11v2zm0 3.7h1.8c.8 0 1.3-.4 1.3-1.1s-.5-1.1-1.3-1.1H11v2.2z"
            fill="#fff"
          />
        </svg>
      );

    case "mysql":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={baseClass} aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7.5" ry="2.8" fill="#00758F" />
          <path d="M4.5 6v5c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V6" stroke="#00758F" strokeWidth="1.6" fill="#00758F" fillOpacity="0.18" />
          <path d="M4.5 11v5c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-5" stroke="#F29111" strokeWidth="1.6" fill="#F29111" fillOpacity="0.15" />
          <circle cx="16.5" cy="14.5" r="1.2" fill="#F29111" />
        </svg>
      );

    case "mongodb":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={baseClass} aria-hidden="true">
          <path
            d="M12 2.5s5.2 4.3 5.2 10.1c0 4.3-2.9 7.2-4.6 8.3l-.6 1.6-.6-1.6c-1.7-1.1-4.6-4-4.6-8.3C6.8 6.8 12 2.5 12 2.5z"
            fill="#47A248"
          />
          <path d="M12 4.5v16.4" stroke="#B8E986" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case "nodejs":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={baseClass} aria-hidden="true">
          <path d="M12 2.3l8.5 4.9v9.6L12 21.7l-8.5-4.9V7.2L12 2.3z" fill="#539E43" />
          <path d="M9.3 14.3c0 1 .7 1.5 1.9 1.5s1.8-.5 1.8-1.4V9.3h1.5v5.1c0 1.7-1.1 2.7-3.3 2.7-2 0-3.3-.9-3.3-2.5l1.4-.3z" fill="#fff" />
        </svg>
      );

    case "hibernate":
    case "jpa":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={baseClass} aria-hidden="true">
          <path d="M5.5 4.5h6l3 5.2-3 5.2h-6l3-5.2-3-5.2z" fill="#BCAE79" />
          <path d="M12.5 9.1h6l-3 5.2 3 5.2h-6l-3-5.2 3-5.2z" fill="#59666C" />
        </svg>
      );

    case "git":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={baseClass} aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" transform="rotate(45 12 12)" fill="#F05032" />
          <circle cx="10" cy="10" r="1.5" fill="#fff" />
          <circle cx="14.5" cy="12" r="1.5" fill="#fff" />
          <circle cx="10" cy="15.5" r="1.5" fill="#fff" />
          <path d="M10 10v5.5M10 10l4.5 2" stroke="#fff" strokeWidth="1.4" />
        </svg>
      );

    case "github":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor" className={baseClass} aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.34 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2z"
          />
        </svg>
      );

    case "linkedin":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={baseClass} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#0A66C2" />
          <path
            d="M7.5 10v7.5M7.5 6.8a1 1 0 1 0 0 2 1 1 0 0 0 0-2zM11 17.5V10h2.3v1.1c.5-.8 1.4-1.3 2.5-1.3 1.9 0 3.2 1.3 3.2 3.5v4.2h-2.4v-3.8c0-1.1-.5-1.8-1.5-1.8s-1.7.7-1.7 1.8v3.8H11z"
            stroke="#fff"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "leetcode":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={baseClass} aria-hidden="true">
          <path d="M13.5 3.5L6.2 10.8a4.5 4.5 0 0 0 0 6.4l1.9 1.9a4.5 4.5 0 0 0 6.4 0l2.1-2.1" stroke="#FFA116" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M10.5 14h8" stroke="#B3B3B3" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M15.8 6.8l-5.5 5.5" stroke="#FFA116" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case "postman":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={baseClass} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#FF6C37" />
          <path d="M8.5 14.5l5.8-5.8M14.3 8.7l-3.8 1.1 2.7 2.7 1.1-3.8z" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "swagger":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={baseClass} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#85EA2D" />
          <path
            d="M8.5 7.5c-1 0-1.5.6-1.5 1.5v1.6c0 .8-.4 1.2-1 1.4.6.2 1 .6 1 1.4V15c0 .9.5 1.5 1.5 1.5M15.5 7.5c1 0 1.5.6 1.5 1.5v1.6c0 .8.4 1.2 1 1.4-.6.2-1 .6-1 1.4V15c0 .9-.5 1.5-1.5 1.5"
            stroke="#173647"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="10" cy="12" r="0.9" fill="#173647" />
          <circle cx="12" cy="12" r="0.9" fill="#173647" />
          <circle cx="14" cy="12" r="0.9" fill="#173647" />
        </svg>
      );

    case "sdlc":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={baseClass} aria-hidden="true">
          <path
            d="M12 4a8 8 0 0 1 7.6 5.5M19.6 14.5A8 8 0 0 1 6.5 17.8M4.4 14.5A8 8 0 0 1 9 4.6"
            stroke="#38BDF8"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path d="M17.5 9.8l2.2.4.5-2.2M6.2 15.6l-.4 2.2 2.2.5M7.2 6.8l2.2-.3-.3-2.2" stroke="#38BDF8" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="2.2" fill="#0EA5E9" />
        </svg>
      );

    case "stlc":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={baseClass} aria-hidden="true">
          <rect x="4" y="3.5" width="16" height="17" rx="3" fill="#10B981" fillOpacity="0.16" stroke="#10B981" strokeWidth="1.6" />
          <path d="M8 9l1.8 1.8L13 7.6M8 14.5l1.8 1.8L13 13.1" stroke="#34D399" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14.5 9.5h2.5M14.5 15h2.5" stroke="#6EE7B7" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case "apitesting":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={baseClass} aria-hidden="true">
          <rect x="3" y="4.5" width="18" height="15" rx="3" fill="#F59E0B" fillOpacity="0.15" stroke="#F59E0B" strokeWidth="1.6" />
          <path d="M7.5 12l2.5 2.5 6-5.5" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="7" cy="7.5" r="0.9" fill="#F59E0B" />
          <circle cx="9.8" cy="7.5" r="0.9" fill="#F59E0B" />
        </svg>
      );

    case "maven":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={baseClass} aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="3" fill="#C71A36" />
          <path d="M6.5 16V8l3.5 4.5L13.5 8v8" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="17.2" cy="14.5" r="1.4" fill="#F89820" />
        </svg>
      );

    case "junit":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={baseClass} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#25A162" />
          <path d="M8 12.5l2.7 2.7L16.5 9.4" stroke="#fff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "jwt":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={baseClass} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#18181B" stroke="#D63AFF" strokeWidth="1.4" />
          <path d="M12 4.5v15M5.5 8.2l13 7.6M18.5 8.2l-13 7.6" stroke="#00F2E6" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case "restapi":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={baseClass} aria-hidden="true">
          <rect x="2.5" y="4" width="19" height="16" rx="3" fill="#0EA5E9" fillOpacity="0.16" stroke="#0EA5E9" strokeWidth="1.5" />
          <path d="M8 9l-2.5 3L8 15M16 9l2.5 3L16 15M13 8l-2 8" stroke="#38BDF8" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "vectordb":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={baseClass} aria-hidden="true">
          <circle cx="6" cy="7" r="2.2" fill="#A855F7" />
          <circle cx="18" cy="7" r="2.2" fill="#22D3EE" />
          <circle cx="12" cy="17.5" r="2.2" fill="#10B981" />
          <path d="M7.8 8.2l3 7.3M16.2 8.2l-3 7.3M8.2 7h7.6" stroke="#94A3B8" strokeWidth="1.4" />
        </svg>
      );

    case "dsa":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={baseClass} aria-hidden="true">
          <circle cx="12" cy="5.5" r="2.3" fill="#F59E0B" />
          <circle cx="6.5" cy="16.5" r="2.3" fill="#38BDF8" />
          <circle cx="17.5" cy="16.5" r="2.3" fill="#38BDF8" />
          <path d="M10.8 7.5L7.5 14.3M13.2 7.5l3.3 6.8" stroke="#CBD5E1" strokeWidth="1.5" />
        </svg>
      );

    case "oop":
    default:
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={baseClass} aria-hidden="true">
          <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" stroke="#6366F1" strokeWidth="1.7" fill="#6366F1" fillOpacity="0.16" />
          <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" stroke="#818CF8" strokeWidth="1.5" />
        </svg>
      );
  }
};

import React from 'react';

export type TechId =
  | 'java'
  | 'js'
  | 'react'
  | 'html5'
  | 'css3'
  | 'git'
  | 'github'
  | 'ts'
  | 'nextjs'
  | 'express'
  | 'vercel'
  | 'tailwind'
  | 'postgres'
  | 'three'
  | 'mongo'
  | 'node';

interface TechLogoProps {
  id: TechId;
  className?: string;
}

export function TechLogo({ id, className = 'h-5 w-5' }: TechLogoProps) {
  switch (id) {
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4"
            stroke="#61DAFB"
            strokeWidth="1.4"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4"
            stroke="#61DAFB"
            strokeWidth="1.4"
            transform="rotate(120 12 12)"
          />
        </svg>
      );
    case 'js':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
          <path
            d="M10.5 16.8c0 1.4-.8 2.2-2.2 2.2-.9 0-1.6-.4-2-.9l1.1-.8c.2.4.6.6 1 .6.5 0 .8-.2.8-.9V11h1.3v5.8zm4.8 2.2c-1.4 0-2.4-.6-2.9-1.5l1.1-.7c.3.5.8.9 1.7.9.7 0 1.2-.3 1.2-.8 0-.5-.4-.7-1.3-1.1l-.5-.2c-1.2-.5-1.9-1.1-1.9-2.3 0-1.1.9-2 2.3-2 1 0 1.7.3 2.2 1.2l-1.1.7c-.2-.4-.6-.6-1.1-.6-.5 0-.8.3-.8.7 0 .5.3.7 1.1 1l.5.2c1.4.6 2.1 1.1 2.1 2.4 0 1.4-1.1 2.1-2.6 2.1z"
            fill="#111827"
          />
        </svg>
      );
    case 'ts':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#3178C6" />
          <path
            d="M13.5 12.2H11V19H9.3v-6.8H6.8V10.8h6.7v1.4zm4.4 6.9c-1.3 0-2.2-.5-2.7-1.2l1-.9c.4.5.9.8 1.6.8.7 0 1.1-.3 1.1-.7 0-.5-.4-.7-1.3-1l-.5-.2c-1.1-.4-1.8-1-1.8-2.1 0-1.1.9-1.9 2.2-1.9 1 0 1.7.3 2.2 1l-1 .8c-.3-.4-.7-.6-1.2-.6-.5 0-.8.2-.8.6s.3.6 1.1.9l.5.2c1.3.5 2 1 2 2.2 0 1.3-1 2.1-2.7 2.1z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'java':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M9.5 17.2s-.8.5.6.6c1.7.2 2.6.2 4.5-.2 0 0 .5.3 1.2.6-4.2 1.8-9.5-.1-6.3-1zm-.5-2.1s-.9.7.5.8c1.9.2 3.4.2 6-.3 0 0 .3.3.9.5-5.1 1.5-10.7.1-7.4-1z"
            fill="#5382A1"
          />
          <path
            d="M13.2 10.6c1 1.2-.3 2.2-.3 2.2s2.6-1.4 1.4-3.1c-1.1-1.5-2-2.3 2.7-4.9 0 0-7.3 1.8-3.8 5.8z"
            fill="#F89820"
          />
          <path
            d="M18.3 18.8s.6.5-.7.9c-2.5.8-10.4 1-12.6 0-.8-.3.7-.8 1.2-.9.5-.1.8-.1.8-.1-.9-.6-5.7 1.3-2.5 1.8 8.9 1.4 16.2-.6 13.8-1.7z"
            fill="#5382A1"
          />
          <path
            d="M9.9 13s-3.8.9-1.3 1.2c1 .1 3.1.1 5-.1 1.6-.1 3.2-.4 3.2-.4s-.6.2-1 .5c-4 1-11.6.6-9.4-.5 1.9-.9 3.5-.7 3.5-.7zM16.8 16.4c4-2.1 2.2-4.1.9-3.8-.3.1-.5.1-.5.1s.1-.2.4-.3c2.7-.9 4.7 2.8-.9 4.3 0 0 .1-.1.1-.3z"
            fill="#5382A1"
          />
          <path
            d="M11.6 3.2s2.3 2.3-2.2 5.9c-3.6 2.8-.8 4.4 0 6.2-2.1-1.9-3.6-3.5-2.6-5.1 1.5-2.3 5.7-3.4 4.8-7z"
            fill="#F89820"
          />
        </svg>
      );
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M4 3l1.5 16.5L12 21.3l6.5-1.8L20 3H4z" fill="#E34F26" />
          <path d="M12 4.4v15.4l5.2-1.4L18.4 4.4H12z" fill="#EF652A" />
          <path
            d="M12 9.5H8.8l-.2-2.2H12V5.2H6.4l.6 6.4H12V9.5zm0 5.7l-2.4-.6-.2-1.7H7.3l.3 3.4L12 17.5v-2.3z"
            fill="#EBEBEB"
          />
          <path
            d="M12 9.5v2.1h2.9l-.3 3-2.6.7v2.2l4.4-1.2.5-6.8H12zm0-4.3v2.1h5.3l.2-2.1H12z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M4 3l1.5 16.5L12 21.3l6.5-1.8L20 3H4z" fill="#1572B6" />
          <path d="M12 4.4v15.4l5.2-1.4L18.4 4.4H12z" fill="#33A9DC" />
          <path
            d="M12 9.5H7.2l.2 2.1H12V9.5zm0-4.3H6.4l.2 2.1H12V5.2zm0 10l-2.4-.6-.2-1.7H7.3l.3 3.4L12 17.5v-2.3z"
            fill="#EBEBEB"
          />
          <path
            d="M12 9.5v2.1h2.9l-.3 3-2.6.7v2.2l4.4-1.2.6-6.8H12zm0-4.3v2.1h5.3l-.2 2.2H12v2.1h5l.4-6.4H12z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M21.4 11.1L12.9 2.6a1.3 1.3 0 00-1.8 0L9.3 4.4l2.2 2.2a1.5 1.5 0 011.9 1.9l2.1 2.1a1.5 1.5 0 11-.9.9l-2-2v5.2a1.5 1.5 0 11-1.2 0V9.4a1.5 1.5 0 01-.8-2L8.4 5.3 2.6 11.1a1.3 1.3 0 000 1.8l8.5 8.5a1.3 1.3 0 001.8 0l8.5-8.5a1.3 1.3 0 000-1.8z"
            fill="#F05032"
          />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#F8FAFC" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.38 9.38 0 0112 6.95c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.6.69.49A10.25 10.25 0 0022 12.23C22 6.58 17.52 2 12 2z"
          />
        </svg>
      );
    default:
      return null;
  }
}

const SVG_STRINGS: Record<string, string> = {
  react: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="2.2" fill="#61DAFB"/><ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" stroke-width="1.5"/><ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" stroke-width="1.5" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" stroke-width="1.5" transform="rotate(120 12 12)"/></svg>`,
  nextjs: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" fill="#0F172A" stroke="#F8FAFC" stroke-width="1.4"/><path d="M8.5 16V8l8.2 10.2" stroke="#F8FAFC" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M15.5 8v5" stroke="#F8FAFC" stroke-width="1.7" stroke-linecap="round"/></svg>`,
  js: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E"/><path d="M10.5 16.8c0 1.4-.8 2.2-2.2 2.2-.9 0-1.6-.4-2-.9l1.1-.8c.2.4.6.6 1 .6.5 0 .8-.2.8-.9V11h1.3v5.8zm4.8 2.2c-1.4 0-2.4-.6-2.9-1.5l1.1-.7c.3.5.8.9 1.7.9.7 0 1.2-.3 1.2-.8 0-.5-.4-.7-1.3-1.1l-.5-.2c-1.2-.5-1.9-1.1-1.9-2.3 0-1.1.9-2 2.3-2 1 0 1.7.3 2.2 1.2l-1.1.7c-.2-.4-.6-.6-1.1-.6-.5 0-.8.3-.8.7 0 .5.3.7 1.1 1l.5.2c1.4.6 2.1 1.1 2.1 2.4 0 1.4-1.1 2.1-2.6 2.1z" fill="#111827"/></svg>`,
  ts: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="3" fill="#3178C6"/><path d="M13.5 12.2H11V19H9.3v-6.8H6.8V10.8h6.7v1.4zm4.4 6.9c-1.3 0-2.2-.5-2.7-1.2l1-.9c.4.5.9.8 1.6.8.7 0 1.1-.3 1.1-.7 0-.5-.4-.7-1.3-1l-.5-.2c-1.1-.4-1.8-1-1.8-2.1 0-1.1.9-1.9 2.2-1.9 1 0 1.7.3 2.2 1l-1 .8c-.3-.4-.7-.6-1.2-.6-.5 0-.8.2-.8.6s.3.6 1.1.9l.5.2c1.3.5 2 1 2 2.2 0 1.3-1 2.1-2.7 2.1z" fill="#FFFFFF"/></svg>`,
  java: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"><path d="M9.5 17.2s-.8.5.6.6c1.7.2 2.6.2 4.5-.2 0 0 .5.3 1.2.6-4.2 1.8-9.5-.1-6.3-1zm-.5-2.1s-.9.7.5.8c1.9.2 3.4.2 6-.3 0 0 .3.3.9.5-5.1 1.5-10.7.1-7.4-1z" fill="#5382A1"/><path d="M13.2 10.6c1 1.2-.3 2.2-.3 2.2s2.6-1.4 1.4-3.1c-1.1-1.5-2-2.3 2.7-4.9 0 0-7.3 1.8-3.8 5.8z" fill="#F89820"/><path d="M18.3 18.8s.6.5-.7.9c-2.5.8-10.4 1-12.6 0-.8-.3.7-.8 1.2-.9.5-.1.8-.1.8-.1-.9-.6-5.7 1.3-2.5 1.8 8.9 1.4 16.2-.6 13.8-1.7z" fill="#5382A1"/><path d="M11.6 3.2s2.3 2.3-2.2 5.9c-3.6 2.8-.8 4.4 0 6.2-2.1-1.9-3.6-3.5-2.6-5.1 1.5-2.3 5.7-3.4 4.8-7z" fill="#F89820"/></svg>`,
  express: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" stroke="#BFA181" stroke-width="1.4"/><text x="12" y="15.5" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="#F8FAFC">ex</text></svg>`,
  vercel: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 4L21 19.5H3L12 4Z" fill="#F8FAFC"/></svg>`,
  tailwind: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.4 10.85 14.53 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.6 7.15 14.47 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.4 16.85 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.6 13.15 9.47 12 7 12z" fill="#38BDF8"/></svg>`,
  postgres: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"><ellipse cx="12" cy="6.5" rx="7" ry="3" fill="#336791" stroke="#93C5FD" stroke-width="1.3"/><path d="M5 6.5v5c0 1.66 3.13 3 7 3s7-1.34 7-3v-5" stroke="#93C5FD" stroke-width="1.3"/><path d="M5 11.5v5c0 1.66 3.13 3 7 3s7-1.34 7-3v-5" stroke="#93C5FD" stroke-width="1.3"/></svg>`,
  three: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"><path d="M4.5 5.5L19.5 9.8L8.5 20.5L4.5 5.5Z" stroke="#24ACA8" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 7.6L10.2 14.1L16.7 12.3" stroke="#BFA181" stroke-width="1.3" stroke-linejoin="round"/></svg>`,
  mongo: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 2.5c2.8 3.6 4.2 7 4.2 10.2 0 3.2-1.4 5.7-3.6 7.3l-.6 1.5-.6-1.5C9.2 18.4 7.8 15.9 7.8 12.7c0-3.2 1.4-6.6 4.2-10.2z" fill="#47A248"/><path d="M12 4.5v15.2" stroke="#A7F3D0" stroke-width="1"/></svg>`,
  node: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"><path d="M12 2.5l8.2 4.75v9.5L12 21.5l-8.2-4.75v-9.5L12 2.5z" fill="#5FA04E" fill-opacity="0.2" stroke="#5FA04E" stroke-width="1.6"/><text x="12" y="14.5" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" font-weight="700" fill="#86EFAC">JS</text></svg>`,
  git: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21.4 11.1L12.9 2.6a1.3 1.3 0 00-1.8 0L9.3 4.4l2.2 2.2a1.5 1.5 0 011.9 1.9l2.1 2.1a1.5 1.5 0 11-.9.9l-2-2v5.2a1.5 1.5 0 11-1.2 0V9.4a1.5 1.5 0 01-.8-2L8.4 5.3 2.6 11.1a1.3 1.3 0 000 1.8l8.5 8.5a1.3 1.3 0 001.8 0l8.5-8.5a1.3 1.3 0 000-1.8z" fill="#F05032"/></svg>`,
};

export function getTechLogoDataUri(symbol: string): string | null {
  const svg = SVG_STRINGS[symbol];
  if (!svg) return null;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

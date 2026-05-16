import { useState, useEffect, useRef, useCallback } from "react";
import "./App.css";

/* ─────────────────────────────────────────────
   SVG ICONS
───────────────────────────────────────────── */
const ICONS = {
  // Social & Contact
  github: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  ),
  twitter: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
    </svg>
  ),
  email: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
    </svg>
  ),

  // Skills & Tech
  react: (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
      <path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.373C4.15 10.14 3.317 12.27 3.317 14c0 2.5 1.313 4.748 2.994 6.224-.767 3.716.168 6.066 1.854 6.066.41 0 .783-.093 1.106-.278 1.375-.793 1.683-3.264.973-6.373 1.54-.823 3.38-1.713 5.254-2.37l-.258-.714c-2.366.824-4.414 1.802-5.84 2.664-.334-1.106-.4-2.424-.18-3.746.678-.424 1.38-.882 2.102-1.358.88-.575 1.776-1.185 2.656-1.796l-.26-.714c-1.602.546-3.07 1.13-4.318 1.72.24-1.472.066-2.816-.494-3.648.32-.17.73-.255 1.165-.255 1.104 0 2.428.776 3.852 2.1 1.547-1.422 2.97-2.1 3.852-2.1.435 0 .844.084 1.164.255-.56.832-.734 2.176-.494 3.648-1.248-.59-2.716-1.174-4.318-1.72l-.26.714c.88.61 1.776 1.22 2.656 1.796.72.476 1.424.934 2.1 1.358.22 1.322.154 2.64-.18 3.746-1.427-.862-3.474-1.84-5.84-2.664l-.258.714c1.874.657 3.714 1.547 5.254 2.37-.71 3.11-.402 5.58.973 6.373.323.185.696.278 1.106.278 1.686 0 2.62-2.35 1.854-6.066 1.68-1.476 2.994-3.724 2.994-6.224 0-1.73-.833-3.86-2.693-5.015.71-3.11.402-5.58-.973-6.373-.323-.185-.696-.278-1.106-.278z"/>
    </svg>
  ),
  backend: (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
      <path d="M20 8h-2.81c-.45-.78-1.07-1.45-1.82-1.96L17 4.41 15.59 3l-2.17 2.17C12.96 5.06 12.49 5 12 5s-.96.06-1.41.17L8.41 3 7 4.41l1.62 1.63C7.88 6.55 7.26 7.22 6.81 8H4v2h2.09c-.05.33-.09.66-.09 1v1H4v2h2v1c0 .34.04.67.09 1H4v2h2.81c1.04 1.79 2.97 3 5.19 3s4.15-1.21 5.19-3H20v-2h-2.09c.05-.33.09-.66.09-1v-1h2v-2h-2v-1c0-.34-.04-.67-.09-1H20V8zm-4 4v3c0 .22-.03.47-.07.7l-.1.65-.37.65c-.72 1.24-2.04 2-3.46 2s-2.74-.77-3.46-2l-.37-.64-.1-.65C8.03 15.48 8 15.23 8 15v-3c0-.23.03-.48.07-.7l.1-.65.37-.65c.3-.52.72-.97 1.21-1.31l.57-.39.74-.18c.31-.05.63-.08.94-.08.32 0 .63.03.94.08l.74.18.58.39c.49.34.91.79 1.21 1.31l.38.65.1.65c.04.22.07.47.07.7zm-2 0c0-.34-.05-.64-.14-.92l-.14-.45-.36-.45c-.36-.44-.8-.68-1.36-.68s-1 .24-1.36.68l-.36.45-.14.45c-.09.28-.14.58-.14.92v3c0 .34.05.64.14.92l.14.45.36.45c.36.44.8.68 1.36.68s1-.24 1.36-.68l.36-.45.14-.45c.09-.28.14-.58.14-.92v-3z"/>
    </svg>
  ),
  design: (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
      <path d="M12 22C6.49 22 2 17.51 2 12S6.49 2 12 2s10 4.04 10 9c0 3.31-2.69 6-6 6h-1.77c-.28 0-.5.22-.5.5 0 .12.05.23.13.33.41.47.64 1.06.64 1.67A2.5 2.5 0 0 1 12 22zm0-18c-4.41 0-8 3.59-8 8s3.59 8 8 8c.28 0 .5-.22.5-.5a.54.54 0 0 0-.14-.35c-.41-.46-.63-1.05-.63-1.65a2.5 2.5 0 0 1 2.5-2.5H16c2.21 0 4-1.79 4-4 0-3.86-3.59-7-8-7z"/>
      <circle cx="6.5" cy="11.5" r="1.5"/><circle cx="9.5" cy="7.5" r="1.5"/><circle cx="14.5" cy="7.5" r="1.5"/><circle cx="17.5" cy="11.5" r="1.5"/>
    </svg>
  ),
  database: (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
      <path d="M12 3C7.58 3 4 4.79 4 7v10c0 2.21 3.58 4 8 4s8-1.79 8-4V7c0-2.21-3.58-4-8-4zm0 2c3.87 0 6 1.5 6 2s-2.13 2-6 2-6-1.5-6-2 2.13-2 6-2zM6 17v-2.72c1.34.98 3.48 1.72 6 1.72s4.66-.74 6-1.72V17c0 .5-2.13 2-6 2s-6-1.5-6-2zm0-5v-2.72c1.34.98 3.48 1.72 6 1.72s4.66-.74 6-1.72V12c0 .5-2.13 2-6 2s-6-1.5-6-2z"/>
    </svg>
  ),
  api: (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
      <path d="M14 10H3v2h11v-2zm0-4H3v2h11V6zm4 8v-2h-2v2h-2v2h2v2h2v-2h2v-2h-2zM3 16h7v-2H3v2z"/>
    </svg>
  ),
  startup: (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
    </svg>
  ),
  git: (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
      <path d="M21.035 11.02l-8.05-8.05a1.48 1.48 0 0 0-2.1 0l-1.68 1.68 2.65 2.65a1.76 1.76 0 0 1 2.23 2.25l2.56 2.56a1.76 1.76 0 1 1-.93 1.55 1.75 1.75 0 0 1 .28-.88l-2.39-2.39v6.28a1.76 1.76 0 1 1-1.44-.05V9.48a1.76 1.76 0 0 1-1-2.28L9.55 4.6l-6.6 6.6a1.48 1.48 0 0 0 0 2.1l8.05 8.05a1.48 1.48 0 0 0 2.1 0l7.94-7.94a1.48 1.48 0 0 0 0-2.1z"/>
    </svg>
  ),
  responsive: (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
      <path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14h-4v2H6V4h12v12z"/>
    </svg>
  ),

  // Projects
  link: (
    <svg viewBox="0 0 24 24" width="56" height="56" fill="currentColor">
      <path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"/>
    </svg>
  ),
  fashion: (
    <svg viewBox="0 0 24 24" width="56" height="56" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-11.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5S13.33 10 12.5 10 11 9.33 11 8.5zm0 7c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5-.67 1.5-1.5 1.5-1.5-.67-1.5-1.5z"/>
    </svg>
  ),
  fintech: (
    <svg viewBox="0 0 24 24" width="56" height="56" fill="currentColor">
      <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"/>
    </svg>
  ),

  // Misc
  lightning: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
      <path d="M13 3h-2v10h2V3zm4.83 2.17l-1.42 1.42C17.99 7.86 19 9.81 19 12c0 3.87-3.13 7-7 7s-7-3.13-7-7c0-2.19 1.01-4.14 2.59-5.42L6.17 5.17C4.23 6.82 3 9.26 3 12c0 4.97 4.03 9 9 9s9-4.03 9-9c0-2.74-1.23-5.18-3.17-6.83zM11 15h2v-2h-2v2z"/>
    </svg>
  ),
  rocket: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
      <path d="M12 2.5s4.5 2.04 4.5 10.5c0 2.49-1.04 5.57-1.04 5.57l-3.46 2.93-3.46-2.93S7.5 15.49 7.5 13c0-8.46 4.5-10.5 4.5-10.5zm0 2.5c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
    </svg>
  ),
  diamond: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
      <path d="M12 2L2 12l10 10 10-10L12 2zm0 3.41L18.59 12 12 18.59 5.41 12 12 5.41z"/>
    </svg>
  ),
  globe: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
      <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2s.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56zm2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2s.07-1.35.16-2h4.68c.09.65.16 1.32.16 2s-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2s-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z"/>
    </svg>
  ),
  handshake: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
      <path d="M18.97 3.66c-1.57-1.24-3.7-1.52-5.45-.5L12 4.07l-1.52-.91c-1.75-1.02-3.88-.74-5.45.5-1.96 1.55-2.44 4.24-1.1 6.28l7.05 10.4c.26.39.78.39 1.04 0l7.05-10.4c1.34-2.04.86-4.73-1.1-6.28z"/>
    </svg>
  ),
  building: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
      <path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z"/>
    </svg>
  ),
  lightbulb: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
      <path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7zm2.85 11.1l-.85.6V16h-4v-2.3l-.85-.6C7.8 12.16 7 10.63 7 9c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.63-.8 3.16-2.15 4.1z"/>
    </svg>
  ),
  html5: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="#E44D26">
      <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z"/>
    </svg>
  ),
  css3: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="#1572B6">
      <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.33 4.171L12 19.351l5.38-1.443.745-8.157H8.531l-.232-2.718h11.311l.232-2.62z"/>
    </svg>
  ),
  javascript: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="#F7DF1E">
      <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z"/>
    </svg>
  ),
  nextjs: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
      <path d="M11.572 0c-.176 0-.31.001-.428.006-.16.007-.284.024-.387.05-.217.05-.396.135-.561.261-.165.127-.306.292-.432.486l-.25.391-3.868 6.484c-.95 1.59-1.86 3.113-2.731 4.594l-.004.007c-.76 1.296-1.486 2.533-2.147 3.694-.33.582-.646 1.16-.946 1.733-.044.084-.087.168-.13.253-.276.535-.528 1.079-.754 1.632-.081.198-.154.397-.22.6-.065.202-.12.41-.166.625-.025.12-.048.242-.07.37-.022.127-.042.257-.06.392-.035.263-.052.528-.052.799 0 .254.016.508.048.76.008.064.017.128.026.192.008.064.017.128.026.192.044.266.1.518.17.754.069.236.15.46.244.676.096.216.205.424.326.621.122.198.255.387.398.563.143.176.296.34.46.488.162.148.334.28.516.394.182.113.372.21.57.288.199.078.406.138.62.18.213.043.432.068.658.074.226.006.456-.011.691-.046.236-.036.473-.094.714-.172.241-.078.483-.177.728-.299.245-.122.49-.267.736-.438.246-.171.49-.368.734-.594.488-.453.96-1.016 1.413-1.694.454-.678.888-1.469 1.3-2.373.413-.904.804-1.92 1.17-3.05.367-1.13.71-2.372.794-3.464.084-1.092-.028-2.009-.335-2.736-.307-.727-.764-1.288-1.343-1.672-.579-.384-1.27-.575-2.035-.553-.765.022-1.568.28-2.377.774-.81.494-1.594 1.204-2.33 2.106-.736.902-1.397 1.975-1.96 3.19L7.32 6.422C8.18 4.97 9.04 3.636 9.9 2.417L10.18 1.96l.23-.353c.12-.18.224-.321.33-.43.107-.109.213-.186.328-.23.116-.044.244-.056.398-.035.154.022.34.077.596.165.256.088.58.215.975.38.395.166.86.376 1.4.631.54.255 1.148.56 1.825.918.677.358 1.418.772 2.22 1.243.802.471 1.66.997 2.57 1.58.91.583 1.856 1.22 2.84 1.911.984.692 1.997 1.44 3.04 2.246l.02.014.02.015c.21.153.398.281.568.385.17.104.323.187.463.248.14.062.27.103.394.123.124.02.247.02.373-.002.126-.022.26-.064.405-.127.146-.063.307-.15.485-.262.178-.112.378-.25.603-.417.224-.166.475-.361.757-.588.281-.227.594-.484.94-.774.347-.29.727-.614 1.142-.972l.03-.027c.208-.182.398-.344.57-.487.173-.143.33-.268.473-.375.144-.107.276-.198.4-.273.124-.075.244-.137.36-.186.115-.05.232-.089.35-.117.118-.027.242-.044.37-.05.128-.005.263.003.404.02.14.018.29.046.447.086.156.04.324.092.504.16.179.067.37.15.57.252.2.102.41.224.63.368.22.145.44.313.66.505.22.193.44.411.65.657.21.246.408.522.59.828.182.306.346.642.49 1.008.143.366.263.762.358 1.186.095.424.163.875.202 1.354.04.478.047.984.02 1.517-.027.533-.088 1.093-.183 1.679-.095.586-.225 1.198-.39 1.834-.165.636-.366 1.294-.604 1.97-.239.677-.515 1.373-.828 2.081-.313.709-.664 1.433-1.052 2.167-.388.734-.813 1.478-1.275 2.225-.462.747-.957 1.498-1.486 2.248h4.162c1.104 0 2-.895 2-2V2c0-1.105-.896-2-2-2H11.572z"/>
    </svg>
  ),
  nodejs: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="#339933">
      <path d="M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.255-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.273-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M14.188,16.407 c-3.847,0-4.644-1.765-4.644-3.246c0-0.141,0.114-0.255,0.256-0.255h1.137c0.127,0,0.232,0.093,0.25,0.219 c0.172,1.163,0.685,1.745,3.001,1.745c1.844,0,2.632-0.417,2.632-1.396c0-0.564-0.222-0.982-3.09-1.262 c-2.395-0.234-3.878-0.766-3.878-2.683c0-1.768,1.49-2.822,3.987-2.822c2.806,0,4.191,0.973,4.367,3.061 c0.008,0.069-0.018,0.139-0.071,0.187c-0.053,0.049-0.126,0.074-0.201,0.069h-1.145c-0.123,0-0.228-0.089-0.249-0.209 c-0.274-1.216-0.938-1.605-2.73-1.605c-2.012,0-2.246,0.701-2.246,1.226c0,0.638,0.277,0.824,3.004,1.183 c2.697,0.355,3.97,0.858,3.97,2.743C18.63,15.115,17.193,16.407,14.188,16.407z"/>
    </svg>
  ),
  firebase: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="#FFCA28">
      <path d="M3.89 15.672L6.255.461A.542.542 0 017.27.288l2.543 4.771zm16.794 3.692l-2.25-14a.54.54 0 00-.919-.295L3.316 19.365l7.856 4.427a1.621 1.621 0 001.588 0zM14.3 7.147l-1.82-3.482a.542.542 0 00-.96 0L3.53 17.984z"/>
    </svg>
  ),
  mongodb: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="#47A248">
      <path d="M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05V9.555h1.613zm-5.25 11.445v-8.4h-1.556v8.743c.252.076.518.141.787.208.257-.184.52-.38.769-.551z"/>
    </svg>
  ),
  figma: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="#F24E1E">
      <path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.495h3.117c1.655 0 3.003-1.348 3.003-3.003s-1.348-3.003-3.003-3.003h-3.117v6.006zm0 1.486v6.006h4.588c2.476 0 4.49-2.014 4.49-4.49s-2.014-4.49-4.49-4.49h-4.588zm3.117 4.52h-3.117v-3.034h3.117c1.655 0 3.003 1.348 3.003 3.003s-1.348 3.003-3.003 3.003zM4.514 9.49c0-2.476 2.014-4.49 4.49-4.49h4.589v8.982H9.004c-2.476-.001-4.49-2.015-4.49-4.492zm4.49 2.998h3.103V6.488H9.004c-1.655 0-3.003 1.348-3.003 3.003s1.348 3.003 3.003 3.003zm4.589 2.021v4.588c0 2.476-2.014 4.49-4.49 4.49s-4.49-2.014-4.49-4.49 2.014-4.49 4.49-4.49h4.49zm-4.589 7.574c1.655 0 3.003-1.348 3.003-3.003v-3.117H9.004c-1.655 0-3.003 1.348-3.003 3.003s1.348 3.003 3.003 3.003z"/>
    </svg>
  ),
  npm: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="#CB3837">
      <path d="M1.763 0C.786 0 0 .786 0 1.763v20.474C0 23.214.786 24 1.763 24h20.474c.977 0 1.763-.786 1.763-1.763V1.763C24 .786 23.214 0 22.237 0zM5.13 5.323l13.837.019-.009 13.836h-3.464l.01-10.382h-3.456L12.04 19.17H5.113z"/>
    </svg>
  ),
  vscode: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="#007ACC">
      <path d="M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z"/>
    </svg>
  ),
};

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const NAV_LINKS = [
  { href: "#about",        label: "About" },
  { href: "#skills",       label: "Skills" },
  { href: "#projects",     label: "Projects" },
  { href: "#services",     label: "Services" },
  { href: "#experience",   label: "Journey" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact",      label: "Contact" },
];

const TYPER_WORDS = ["Web Developer", "Founder", "Web3 Enthusiast", "Product Builder", "Digital Creator"];

const SOCIAL_LINKS = [
  { icon: ICONS.github, label: "GitHub",    href: "https://github.com" },
  { icon: ICONS.linkedin, label: "LinkedIn",  href: "https://linkedin.com" },
  { icon: ICONS.twitter,  label: "Twitter",   href: "https://x.com" },
  { icon: ICONS.instagram,  label: "Instagram", href: "https://instagram.com" },
  { icon: ICONS.email,  label: "Email",     href: "mailto:akpane923@gmail.com" },
];

const STATS = [
  { number: "12+",  label: "Projects Built" },
  { number: "8+",   label: "Technologies" },
  { number: "2k+",  label: "Hours Coding" },
  { number: "∞",    label: "Ideas in Motion" },
];

const TIMELINE_ITEMS = [
  { date: "2022", event: "First Line of Code", desc: "Discovered the power of building with HTML & CSS. Fell in love immediately." },
  { date: "2023", event: "Dove into JavaScript", desc: "Mastered the fundamentals, built mini projects, and found my calling as a developer." },
  { date: "2023", event: "Launched First Product", desc: "Deployed my first real web product — a local marketplace concept that solved a real problem." },
  { date: "2024", event: "Expanded Tech Stack", desc: "Adopted React, Node.js, Firebase, and started thinking in systems and scalable architecture." },
  { date: "2025", event: "Building Seriously", desc: "Now operating as a full-stack builder, founder, and product thinker. Focused on real impact." },
];

const SKILL_CATEGORIES = [
  { icon: ICONS.react, name: "Frontend Development", desc: "Building performant, beautiful user interfaces", tags: ["React", "Next.js", "JavaScript", "TypeScript", "HTML5", "CSS3"] },
  { icon: ICONS.backend, name: "Backend Development",  desc: "Server-side logic, APIs, and scalable architecture", tags: ["Python/Django", "FastAPI", "REST APIs", "Firebase", "Authentication"] },
  { icon: ICONS.design, name: "UI/UX Design",          desc: "Crafting intuitive, elegant digital experiences", tags: ["Figma", "Wireframing", "Prototyping", "Design Systems", "User Research"] },
  { icon: ICONS.database, name: "Database Management",   desc: "Designing and managing data structures efficiently", tags: ["MongoDB", "Firebase", "PostgreSQL", "SQL Basics"] },
  { icon: ICONS.api, name: "APIs & Integrations",   desc: "Connecting systems with modern API patterns", tags: ["REST", "GraphQL basics", "Webhooks", "Third-party SDKs"] },
  { icon: ICONS.startup, name: "Startup & Product",      desc: "Thinking beyond code — building real products", tags: ["MVP Planning", "Product Strategy", "Market Research", "Pitch Decks"] },
  { icon: ICONS.git, name: "Version Control",        desc: "Clean collaborative workflows and code history", tags: ["Git", "GitHub", "Branching", "Pull Requests", "CI basics"] },
  { icon: ICONS.responsive, name: "Responsive Design",      desc: "Pixel-perfect across all screen sizes", tags: ["Mobile-First", "Flexbox", "CSS Grid", "Media Queries"] },
];

const TECH_CHIPS = [
  { icon: ICONS.html5, name: "HTML5" }, { icon: ICONS.css3, name: "CSS3" }, { icon: ICONS.javascript, name: "JavaScript" },
  { icon: ICONS.react, name: "React" }, { icon: ICONS.nextjs, name: "Next.js" }, { icon: ICONS.nodejs, name: "Node.js" },
  { icon: ICONS.firebase, name: "Firebase" }, { icon: ICONS.mongodb, name: "MongoDB" }, { icon: ICONS.github, name: "GitHub" },
  { icon: ICONS.figma, name: "Figma" }, { icon: ICONS.npm, name: "NPM" }, { icon: ICONS.vscode, name: "VS Code" },
];

const PROJECTS = [
  {
    number: "01",
    title: "Just a Click",
    icon: ICONS.link,
    gradient: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
    desc: "A local hustle and job marketplace connecting clients with skilled workers across home services, digital gigs, tutoring, and logistics — empowering communities to exchange value with trust.",
    features: ["Client & Worker Accounts", "Escrow Payment System", "Ratings & Reviews", "In-app Messaging", "Verification Badges", "Job Posting & Search"],
    stack: ["React", "Node.js", "MongoDB", "Firebase", "Stripe API"],
    live: "#", github: "#",
  },
  {
    number: "02",
    title: "Ravissante",
    icon: ICONS.fashion,
    gradient: "linear-gradient(135deg, #1a0a0a, #2d1515, #1a0a0a)",
    desc: "A premium fashion and streetwear brand website for Ravissante — oversized tees, caps, beanies, and jean blazers. Luxury aesthetic, mobile-first design, and a compelling brand story.",
    features: ["Luxury Fashion Aesthetic", "Product Showcase", "Smooth Shopping UI", "Mobile-First Design", "Brand Storytelling", "Lookbook Gallery"],
    stack: ["React", "Next.js", "CSS Modules", "Framer Motion", "Shopify API"],
    live: "#", github: "#",
  },
  {
    number: "03",
    title: "Fintech App Concept",
    icon: ICONS.fintech,
    gradient: "linear-gradient(135deg, #0a1628, #0f2545, #051020)",
    desc: "A modern fintech dashboard concept exploring next-gen digital banking — clean wallet UI, real-time analytics, crypto integration, and a seamless transaction experience.",
    features: ["Wallet Dashboard", "Transaction History", "Analytics Charts", "Crypto Integration", "Spending Insights", "Modern Banking UI"],
    stack: ["React", "TypeScript", "Chart.js", "Firebase", "REST API"],
    live: "#", github: "#",
  },
];

const SERVICES = [
  { icon: ICONS.lightning, name: "Website Development",    desc: "Full-stack websites built for speed, scalability, and stunning UX — from landing pages to full web applications." },
  { icon: ICONS.diamond, name: "UI/UX Design",            desc: "Interface design that feels intuitive and premium. I design with both the user and the business goal in mind." },
  { icon: ICONS.startup, name: "Startup MVP Development", desc: "Got an idea? I'll help turn it into a working product — fast. From zero to a deployable MVP that validates your vision." },
  { icon: ICONS.react, name: "Frontend Development",    desc: "Pixel-perfect React & Next.js frontends with smooth animations, clean components, and responsive layouts." },
  { icon: ICONS.diamond, name: "Landing Page Design",      desc: "High-converting landing pages that tell your story clearly, build trust, and drive action from the first scroll." },
  { icon: ICONS.startup, name: "Product Strategy",         desc: "Beyond code — I think about product-market fit, user journeys, and roadmaps that position your idea for growth." },
];

const EXPERIENCE = [
  { period: "2025 — Present", role: "Independent Builder", org: "Self-Directed", desc: "Operating as a solo builder — designing, developing, and shipping digital products from concept to deployment. Building platforms that solve real problems in local economies and digital commerce.", tags: ["Product Design", "Full-Stack", "Startup Thinking"] },
  { period: "2024 — 2025",   role: "Startup Project Development", org: "Just a Click & Ravissante", desc: "Designed and developed two distinct startup projects simultaneously — a marketplace platform and a fashion brand website. Managed everything from ideation, design, and code to launch strategy.", tags: ["Marketplace", "E-commerce", "React", "Node.js"] },
  { period: "2023 — 2024",   role: "Freelance Web Developer", org: "Independent",       desc: "Took on freelance projects for clients needing web presence, landing pages, and UI improvements. Delivered quality work while sharpening my skills in real-world environments.", tags: ["Client Work", "UI/UX", "Delivery"] },
  { period: "2022 — 2023",   role: "Learning & Foundation",  org: "Self-Taught Journey", desc: "Committed to mastering web development foundations — HTML, CSS, JavaScript, React, and backend basics. Built dozens of projects to solidify fundamentals before going client-facing.", tags: ["HTML/CSS", "JavaScript", "React", "Growth"] },
];

const TESTIMONIALS = [
  { initials: "TN", name: "Tobi Nwosu", role: "Founder, StyleBox", text: "Elijah built our brand website and the result was beyond what we imagined. Clean, fast, and premium. He understood the vision from day one and brought it to life beautifully.", stars: 5 },
  { initials: "AO", name: "Amaka Obi",  role: "Freelance Photographer", text: "Working with Elijah was seamless. He rebuilt my portfolio site and the attention to detail was impressive — the animations, the layout, the mobile view. Clients actually compliment it now.", stars: 5 },
  { initials: "KA", name: "Kola Adesanya", role: "Digital Product Manager", text: "One of the few developers who thinks like a product person. Elijah doesn't just write code, he asks the right questions and thinks about the end user every step of the way.", stars: 5 },
];

const GOALS = [
  { icon: ICONS.globe, title: "Build Africa's Infrastructure", desc: "Create platforms that power local economies, connect talent to opportunity, and solve African-context problems at scale." },
  { icon: ICONS.lightbulb, title: "Ship 5 Products by 2026",       desc: "Stay in relentless builder mode. Not just side projects — real, deployed products with real users generating real value." },
  { icon: ICONS.lightning, title: "Master Full-Stack Engineering",  desc: "Go deeper into backend systems, cloud architecture, and databases to become a complete engineer who builds end-to-end." },
  { icon: ICONS.globe, title: "Impact at Scale",                desc: "Work on technology that reaches thousands — eventually millions. Every line of code written with that goal in mind." },
  { icon: ICONS.handshake, title: "Build in Public",                desc: "Share the journey, the failures, and the wins. Grow a community of builders and attract collaborators who share the vision." },
  { icon: ICONS.building, title: "Launch a Venture-Backed Startup", desc: "Turn one of these ideas into a fundable business. Build the team, the traction, and the story to raise and grow." },
];

/* ─────────────────────────────────────────────
   HOOKS
───────────────────────────────────────────── */
function useTyper(words, speed = 100) {
  const [display, setDisplay] = useState("");
  const [wordIdx, setWordIdx]   = useState(0);
  const [charIdx, setCharIdx]   = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    const delay   = deleting ? speed / 2 : speed;
    const timer   = setTimeout(() => {
      if (!deleting && charIdx < current.length) {
        setDisplay(current.slice(0, charIdx + 1));
        setCharIdx(c => c + 1);
      } else if (!deleting && charIdx === current.length) {
        setTimeout(() => setDeleting(true), 1800);
      } else if (deleting && charIdx > 0) {
        setDisplay(current.slice(0, charIdx - 1));
        setCharIdx(c => c - 1);
      } else {
        setDeleting(false);
        setWordIdx(i => (i + 1) % words.length);
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [words, wordIdx, charIdx, deleting, speed]);

  return display;
}

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

const SECTION_TITLES = {
  hero:         "Elijah Akpan | Web Developer & Founder",
  about:        "Elijah Akpan | About Me",
  skills:       "Elijah Akpan | Skills & Technologies",
  projects:     "Elijah Akpan | Featured Projects",
  services:     "Elijah Akpan | Services",
  experience:   "Elijah Akpan | Journey & Experience",
  testimonials: "Elijah Akpan | Testimonials",
  goals:        "Elijah Akpan | Vision & Goals",
  contact:      "Elijah Akpan | Let's Connect",
};

function useSectionTitle() {
  useEffect(() => {
    const sections = Object.keys(SECTION_TITLES)
      .map(id => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id;
          if (SECTION_TITLES[id]) document.title = SECTION_TITLES[id];
        }
      },
      { threshold: [0.15, 0.4, 0.6], rootMargin: "0px 0px -20% 0px" }
    );

    sections.forEach(s => observer.observe(s));
    return () => observer.disconnect();
  }, []);
}

/* ─────────────────────────────────────────────
   COMPONENTS
───────────────────────────────────────────── */

/* CURSOR */
function Cursor() {
  const cursorRef = useRef(null);
  const ringRef   = useRef(null);
  const pos        = useRef({ x: 0, y: 0 });
  const ring       = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const move = e => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + "px";
        cursorRef.current.style.top  = e.clientY + "px";
      }
    };
    const enterLink = () => { cursorRef.current?.classList.add("hovered"); ringRef.current?.classList.add("hovered"); };
    const leaveLink = () => { cursorRef.current?.classList.remove("hovered"); ringRef.current?.classList.remove("hovered"); };
    document.addEventListener("mousemove", move);
    document.querySelectorAll("a,button").forEach(el => { el.addEventListener("mouseenter", enterLink); el.addEventListener("mouseleave", leaveLink); });
    let raf;
    const followRing = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.12;
      ring.current.y += (pos.current.y - ring.current.y) * 0.12;
      if (ringRef.current) { ringRef.current.style.left = ring.current.x + "px"; ringRef.current.style.top = ring.current.y + "px"; }
      raf = requestAnimationFrame(followRing);
    };
    followRing();
    return () => { document.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, []);

  return (
    <>
      <div className="cursor"      ref={cursorRef} />
      <div className="cursor-ring" ref={ringRef} />
    </>
  );
}

/* SCROLL PROGRESS */
function ScrollProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const update = () => {
      const el  = document.documentElement;
      const pct = (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100;
      setPct(pct);
    };
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  return <div className="scroll-progress" style={{ width: `${pct}%` }} />;
}

/* LOADER */
function Loader({ hidden }) {
  return (
    <div className={`loader ${hidden ? "hidden" : ""}`}>
      <div className="loader-logo">E.</div>
      <div className="loader-bar-wrap"><div className="loader-bar" /></div>
      <div className="loader-text">Building something great</div>
    </div>
  );
}

/* PARTICLES */
function Particles() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id:       i,
    left:     `${Math.random() * 100}%`,
    delay:    `${Math.random() * 15}s`,
    duration: `${8 + Math.random() * 12}s`,
    size:     `${1 + Math.random() * 2}px`,
  }));
  return (
    <div className="particles">
      {particles.map(p => (
        <div key={p.id} className="particle" style={{ left: p.left, animationDelay: p.delay, animationDuration: p.duration, width: p.size, height: p.size }} />
      ))}
    </div>
  );
}

/* NAVBAR */
function Navbar({ light, setLight }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const s = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", s);
    return () => window.removeEventListener("scroll", s);
  }, []);

  const closeAndScroll = href => { setMenuOpen(false); document.querySelector(href)?.scrollIntoView({ behavior: "smooth" }); };

  return (
    <>
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-inner">
          <a className="nav-logo" href="#hero">Elijah.</a>
          <div className="nav-links">
            {NAV_LINKS.map(l => <a key={l.href} href={l.href}>{l.label}</a>)}
            <a className="nav-cta" href="#contact">Hire Me</a>
          </div>
          <button className="nav-mobile-btn" onClick={() => setMenuOpen(true)} aria-label="Open menu">
            <span /><span /><span />
          </button>
        </div>
      </nav>
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <button className="mobile-close" onClick={() => setMenuOpen(false)}>
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
          </svg>
        </button>
        {NAV_LINKS.map(l => <a key={l.href} href={l.href} onClick={() => closeAndScroll(l.href)}>{l.label}</a>)}
        <a href="#contact" onClick={() => closeAndScroll("#contact")} className="nav-cta">Hire Me</a>
      </div>
    </>
  );
}

/* HERO */
function Hero() {
  const typed = useTyper(TYPER_WORDS, 90);
  return (
    <section id="hero">
      <div className="container">
        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-badge reveal"><span className="hero-badge-dot" />Available for new projects</div>
            <h1 className="hero-title reveal reveal-delay-1">
              Building Digital<br />Products That<br /><span className="highlight">Create Real Impact.</span>
            </h1>
            <div className="hero-typer-wrap reveal reveal-delay-2">
              <span className="hero-typer-label">I am a</span>
              <span className="hero-typer">{typed}<span className="hero-typer-cursor" /></span>
            </div>
            <p className="hero-sub reveal reveal-delay-3">
              Founder, developer, and builder focused on technology, digital platforms, and scalable ideas that solve real problems for real people.
            </p>
            <div className="hero-btns reveal reveal-delay-4">
              <a className="btn-primary" href="#projects">View Projects →</a>
              <a className="btn-secondary" href="#contact">Contact Me</a>
            </div>
            <div className="hero-social reveal reveal-delay-5">
              {SOCIAL_LINKS.map(s => (
                <a key={s.label} href={s.href} aria-label={s.label} title={s.label}>{s.icon}</a>
              ))}
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-avatar-wrap">
              <div className="hero-avatar-ring" />
              <div className="hero-avatar">
                <div className="hero-avatar-glow" />
                <div className="hero-avatar-inner">
                  <div className="hero-avatar-initials">E.</div>
                </div>
              </div>
              <div className="hero-float-tag tag-1">
                <span className="tag-icon">{ICONS.react}</span>
                <span>React Developer</span>
                <span className="tag-dot" />
              </div>
              <div className="hero-float-tag tag-2">
                <span className="tag-dot" />
                <span className="tag-icon">{ICONS.rocket}</span>
                <span>Startup Founder</span>
              </div>
              <div className="hero-float-tag tag-3">
                <span className="tag-icon">{ICONS.diamond}</span>
                <span>UI/UX Design</span>
                <span className="tag-dot" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-scroll-hint">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}

/* ABOUT */
function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-visual-side reveal">
            <div className="about-portrait-frame">
              <div className="about-monogram">E.</div>
            </div>
            <div className="about-stats">
              {STATS.map(s => (
                <div className="stat-card" key={s.label}>
                  <div className="stat-number">{s.number}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="about-text">
            <div className="reveal">
              <div className="section-label">About Me</div>
              <h2 className="section-title">A builder who thinks in systems and ships in products.</h2>
            </div>
            <div className="reveal reveal-delay-1">
              <p>I'm <strong>Elijah</strong> — a self-taught developer and aspiring founder who fell in love with technology not as a tool, but as a <strong>lever for impact</strong>. I didn't start coding to get a job. I started because I had ideas, and code was the fastest way to make them real.</p>
              <p>I build digital products across the full stack from clean, responsive frontends with smooth micro-interactions, to backend systems that handle real data, real users, and real transactions. My obsession is the intersection of <strong>great design and working technology</strong>.</p>
              <p>My interest lies deeply in <strong>startups, fintech, marketplace platforms, and community-driven products</strong> especially those that serve local economies and emerging markets. I believe the next wave of transformative tech will come from places that have been underserved for too long.</p>
              <p>When I'm not building, I'm learning — studying how great products are made, how great founders think, and how great companies are built from scratch. I'm on a mission, and every project brings me closer to it.</p>
            </div>

            <div className="about-timeline reveal reveal-delay-2">
              <div className="timeline-title">The Journey</div>
              {TIMELINE_ITEMS.map((item, i) => (
                <div className="timeline-item" key={i}>
                  <div className="timeline-dot" />
                  <div>
                    <div className="timeline-date">{item.date}</div>
                    <div className="timeline-event">{item.event}</div>
                    <div className="timeline-desc">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* SKILLS */
function Skills() {
  const double = [...TECH_CHIPS, ...TECH_CHIPS];
  return (
    <section id="skills">
      <div className="container">
        <div className="skills-header reveal">
          <div className="section-label">Expertise</div>
          <h2 className="section-title">Skills &amp; Technologies</h2>
          <p className="section-sub">A curated set of tools I use to bring ideas to life — from pixel to production.</p>
        </div>
        <div className="skills-categories">
          {SKILL_CATEGORIES.map((cat, i) => (
            <div className={`skill-category-card reveal reveal-delay-${(i % 4) + 1}`} key={cat.name}>
              <div className="skill-cat-icon">{cat.icon}</div>
              <div className="skill-cat-name">{cat.name}</div>
              <div className="skill-cat-desc">{cat.desc}</div>
              <div className="skill-tags">
                {cat.tags.map(t => <span className="skill-tag" key={t}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="tech-marquee reveal">
        <div className="tech-track">
          {double.map((t, i) => (
            <div className="tech-chip" key={i}>
              <span className="tech-chip-icon">{t.icon}</span>
              {t.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* PROJECTS */
function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <div className="projects-header reveal">
          <div className="section-label">Portfolio</div>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-sub">Real ideas, real code, real outcomes. Here's what I've been building.</p>
        </div>
        <div className="projects-grid">
          {PROJECTS.map((p, i) => (
            <div className={`project-card reveal reveal-delay-${i + 1}`} key={p.title}>
              <div className="project-thumb" style={{ background: p.gradient }}>
                <span className="project-thumb-icon">{p.icon}</span>
              </div>
              <div className="project-body">
                <div className="project-number">{p.number}</div>
                <div className="project-title">{p.title}</div>
                <p className="project-desc">{p.desc}</p>
                <div className="project-features">
                  <div className="project-features-title">Key Features</div>
                  <div className="project-feature-list">
                    {p.features.map(f => (
                      <div className="project-feature-item" key={f}>{f}</div>
                    ))}
                  </div>
                </div>
                <div className="project-stack">
                  {p.stack.map(s => <span className="stack-badge" key={s}>{s}</span>)}
                </div>
                <div className="project-links">
                  <a className="project-link primary" href={p.live} target="_blank" rel="noreferrer">Live Demo ↗</a>
                  <a className="project-link"         href={p.github} target="_blank" rel="noreferrer">GitHub</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* SERVICES */
function Services() {
  return (
    <section id="services">
      <div className="container">
        <div className="reveal">
          <div className="section-label">What I Offer</div>
          <h2 className="section-title">Services</h2>
          <p className="section-sub">From a single landing page to a full product, I build what you need, the way it should be built.</p>
        </div>
        <div className="services-grid">
          {SERVICES.map((s, i) => (
            <div className={`service-card reveal reveal-delay-${(i % 3) + 1}`} key={s.name}>
              <span className="service-icon">{s.icon}</span>
              <div className="service-name">{s.name}</div>
              <p className="service-desc">{s.desc}</p>
              <button className="service-cta" onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}>
                Get Started →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* EXPERIENCE */
function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <div className="reveal">
          <div className="section-label">Journey</div>
          <h2 className="section-title">Experience &amp; Growth</h2>
          <p className="section-sub">Not a traditional CV, a real account of how I've been building, learning, and evolving.</p>
        </div>
        <div className="exp-timeline">
          {EXPERIENCE.map((e, i) => (
            <div className={`exp-item reveal reveal-delay-${i + 1}`} key={e.role}>
              <div className="exp-dot" />
              <div>
                <div className="exp-period">{e.period}</div>
                <div className="exp-role">{e.role}</div>
                <div className="exp-org">{e.org}</div>
                <p className="exp-desc">{e.desc}</p>
                <div className="exp-tags">
                  {e.tags.map(t => <span className="exp-tag" key={t}>{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* TESTIMONIALS */
function Testimonials() {
  return (
    <section id="testimonials">
      <div className="container">
        <div className="reveal">
          <div className="section-label">Social Proof</div>
          <h2 className="section-title">What People Say</h2>
          <p className="section-sub">Real words from people I've worked with and built for.</p>
        </div>
        <div className="testimonials-grid">
          {TESTIMONIALS.map((t, i) => (
            <div className={`testimonial-card reveal reveal-delay-${i + 1}`} key={t.name}>
              <div className="testimonial-stars">
                {Array.from({ length: t.stars }, (_, i) => (
                  <svg key={i} viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                  </svg>
                ))}
              </div>
              <div className="testimonial-quote">
                <svg viewBox="0 0 24 24" width="40" height="40" fill="currentColor">
                  <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z"/>
                </svg>
              </div>
              <p className="testimonial-text">{t.text}</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{t.initials}</div>
                <div>
                  <div className="testimonial-name">{t.name}</div>
                  <div className="testimonial-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* GOALS */
function Goals() {
  return (
    <section id="goals">
      <div className="container">
        <div className="reveal">
          <div className="section-label">Vision</div>
          <h2 className="section-title">Goals &amp; Ambitions</h2>
          <p className="section-sub">Where I'm going and what I'm building toward — unapologetically ambitious.</p>
        </div>
        <div className="goals-grid">
          {GOALS.map((g, i) => (
            <div className={`goal-card reveal reveal-delay-${(i % 3) + 1}`} key={g.title}>
              <span className="goal-icon">{g.icon}</span>
              <div className="goal-title">{g.title}</div>
              <p className="goal-desc">{g.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* CONTACT */
function Contact() {
  const [form, setForm]   = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent]   = useState(false);
  const [error, setError] = useState("");

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const submit = e => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) { setError("Please fill in all required fields."); return; }
    setError("");
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section id="contact">
      <div className="container">
        <div className="contact-inner">
          <div className="reveal">
            <div className="section-label">Get In Touch</div>
            <h2 className="contact-heading">Let's Build Something <span>Meaningful.</span></h2>
            <p className="contact-sub">Have a project, an idea, or just want to connect? My inbox is always open. I respond within 24 hours.</p>
          </div>

          <form className="contact-form reveal reveal-delay-1" onSubmit={submit}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Name *</label>
                <input className="form-input" type="text" name="name" placeholder="Your name" value={form.name} onChange={handle} />
              </div>
              <div className="form-group">
                <label className="form-label">Email *</label>
                <input className="form-input" type="email" name="email" placeholder="you@email.com" value={form.email} onChange={handle} />
              </div>
            </div>
            <div className="form-group full" style={{ marginBottom: "1rem" }}>
              <label className="form-label">Subject</label>
              <input className="form-input" type="text" name="subject" placeholder="What's this about?" value={form.subject} onChange={handle} />
            </div>
            <div className="form-group full" style={{ marginBottom: "0" }}>
              <label className="form-label">Message *</label>
              <textarea className="form-textarea" name="message" placeholder="Tell me about your project or idea..." value={form.message} onChange={handle} />
            </div>
            {error && <p style={{ color: "#f87171", fontSize: "0.82rem", marginTop: "0.75rem" }}>{error}</p>}
            <button type="submit" className={`form-submit ${sent ? "sent" : ""}`}>
              {sent ? (
                <>
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" style={{ marginRight: "8px" }}>
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                  Message Sent!
                </>
              ) : "Send Message →"}
            </button>
          </form>

          <div className="reveal reveal-delay-2">
            <a className="contact-email" href="mailto:akpane923@gmail.com">akpane923@gmail.com</a>
            <div className="contact-socials">
              {SOCIAL_LINKS.map(s => (
                <a key={s.label} className="contact-social-link" href={s.href} title={s.label} aria-label={s.label}>{s.icon}</a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* FOOTER */
function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const s = () => setShowTop(window.scrollY > 500);
    window.addEventListener("scroll", s);
    return () => window.removeEventListener("scroll", s);
  }, []);

  return (
    <>
      <footer>
        <div className="container">
          <div className="footer-inner">
            <div className="footer-logo">Elijah.</div>
            <div className="footer-links">
              {NAV_LINKS.slice(0, 5).map(l => <a key={l.href} href={l.href}>{l.label}</a>)}
            </div>
            <div className="footer-copy">© {new Date().getFullYear()} Elijah. All rights reserved.</div>
          </div>
        </div>
      </footer>
      <button className={`back-to-top ${showTop ? "visible" : ""}`} onClick={scrollTop} aria-label="Back to top">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
          <path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z"/>
        </svg>
      </button>
    </>
  );
}

/* ─────────────────────────────────────────────
   ROOT APP
───────────────────────────────────────────── */
export default function App() {
  const [loaded, setLoaded]   = useState(false);
  const [light, setLight]     = useState(false);

  useScrollReveal();
  useSectionTitle();

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 2200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("light", light);
  }, [light]);

  return (
    <>
      <Loader hidden={loaded} />
      <Cursor />
      <ScrollProgress />
      <div className="bg-grid" />
      <div className="bg-glow-1" />
      <div className="bg-glow-2" />
      <Particles />

      <Navbar light={light} setLight={setLight} />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Experience />
        <Testimonials />
        <Goals />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
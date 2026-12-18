/**
 * Tsinghua Heritage UI — Client half (v1.4.1).
 *
 * 清华园 · 四时 — Tsinghua visual theme for DeepSeek Harness:
 *  1. Complete light/dark semantic token swap (official Tsinghua Purple #660874 & White).
 *  2. Dedicated dual-layer backdrop engine with true crossfade, adjustable veil, blur,
 *     surface opacity, 4 four-season campus views, solid paper mode, and custom image upload.
 *  3. Seasonal ambience tied to the active scene: petals, light motes, ginkgo leaves, and snow.
 *  4. Claude-style serif typography applied through DSH's interface/body font preference.
 *  5. Title-page blank-session hero and sidebar university emblem.
 *  6. Compact floating appearance studio accessible from any view or the hero scene pill.
 *  7. Frosted glass panels across sidebar, composer, and dialogs (toggleable).
 *
 * Source file. Run `node tools/build.mjs` to inline assets/ into client.js.
 */
window.__ModuleLoader__.load({
  id: 'dsh-tsinghua-ui',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const TAG = '[tsinghua-ui]';

    /** Theme service for the light / dark / system switch in the appearance panel. */
    let themeRuntime = null;

    /** Cleared during disposal so the theme listener cannot re-apply the font we are removing. */
    let fontSyncActive = true;

    /** Public alias tokens (inline-applied by the theme presenter). */
    const TOKENS = {
      '--dsw-alias-bg-base': { light: 'rgba(247, 241, 252, 0.30)', dark: 'rgba(18, 14, 24, 0.30)' },
      '--dsw-alias-bg-layer-1': { light: '#FFFFFF', dark: '#19141F' },
      '--dsw-alias-bg-layer-2': { light: '#F3ECF8', dark: '#211B29' },
      '--dsw-alias-bg-overlay': { light: '#FFFFFF', dark: '#282032' },
      '--dsw-alias-border-l1': { light: '#6608740F', dark: '#FFFFFF0F' },
      '--dsw-alias-border-l2': { light: '#6608741A', dark: '#FFFFFF1F' },
      '--dsw-alias-brand-primary': { light: '#660874', dark: '#C29CC7' },
      '--dsw-alias-label-primary': { light: '#1D1622', dark: '#F4EFF7' },
      '--dsw-alias-label-secondary': { light: '#665D6F', dark: '#B6ABC2' },
      '--dsw-alias-state-error-primary': { light: '#A62A3E', dark: '#E890A2' },
      '--dsw-alias-state-idle-primary': { light: '#C9C0CE', dark: '#74697F' },
      '--dsw-alias-state-success-primary': { light: '#2F6A50', dark: '#86C4A8' },
      '--dsw-alias-state-warn-primary': { light: '#A97B1F', dark: '#E0C07A' },
      '--dsw-specific-sidebar-fill': {
        light: 'rgba(243, 236, 249, 0.36)',
        dark: 'rgba(12, 9, 17, 0.36)',
      },
    };

    /**
     * Full token map. Each name exists in the shipped design platform; the
     * light block is the paper-white/purple day palette, the dark block the
     * deep ink-purple night palette. Complete coverage avoids half-themed islands.
     */
    const THEME_CSS = `
/* ---------- day: paper white, official Tsinghua purple ---------- */
:root body {
  --dsw-alias-bg-base: rgba(247, 241, 252, 0.30);
  --dsw-alias-bg-document-preview: #F7F3FB;
  --dsw-alias-bg-document-selection: color-mix(in srgb, #660874 26%, transparent);
  --dsw-alias-label-document-preview: #665D6F;
  --dsw-alias-bg-layer-1: #FFFFFF;
  --dsw-alias-bg-layer-2: #F3ECF8;
  --dsw-alias-bg-layer-3: #FFFFFF;
  --dsw-alias-bg-module-platform: #F0E8F6;
  --dsw-alias-bg-multi-select: #EADFF2;
  --dsw-alias-bg-overlay: #FFFFFF;
  --dsw-alias-bg-skeleton: #6608740A;
  --dsw-alias-border-l1: #6608740F;
  --dsw-alias-border-l2: #6608741A;
  --dsw-alias-border-l3: #6608741F;
  --dsw-alias-border-l4: #66087429;
  --dsw-alias-brand-primary: #660874;
  --dsw-alias-brand-primary-invert: #660874;
  --dsw-alias-brand-text: #660874;
  --dsw-alias-button-primary-fill: var(--dsw-alias-brand-primary);
  --dsw-alias-button-primary-hover: #52065C;
  --dsw-alias-button-primary-dimmed: #E7D6EE;
  --dsw-alias-button-contrast-fill: #3E1645;
  --dsw-alias-button-elevated-fill: #FFFFFF;
  --dsw-alias-button-floating-fill: #FFFFFF;
  --dsw-alias-button-floating-hover: #F3ECF9;
  --dsw-alias-button-ghost-active-fill: #EFE3F4;
  --dsw-alias-button-ghost-active-hover: #E6D6EE;
  --dsw-alias-button-ghost-active-border: #B79BC0;
  --dsw-alias-button-info-fill: #660874;
  --dsw-alias-button-info-hover: #52065C;
  --dsw-alias-interactive-bg-hover: #6608740F;
  --dsw-alias-interactive-bg-active: #6608741A;
  --dsw-alias-interactive-bg-hover-accent: #66087424;
  --dsw-alias-interactive-bg-hover-solid: #EFE5F5;
  --dsw-alias-interactive-bg-hover-danger: #A62A3E0D;
  --dsw-alias-label-primary: #1D1622;
  --dsw-alias-label-primary-bluish: #3F1B47;
  --dsw-alias-label-primary-dimmed: #241C2A;
  --dsw-alias-label-primary-foreground: #FFFFFF;
  --dsw-alias-label-primary-inverted: #FFFFFF;
  --dsw-alias-label-secondary: #665D6F;
  --dsw-alias-label-tertiary: #877D92;
  --dsw-alias-label-caption: #9E94A9;
  --dsw-alias-label-dimmed: #E7E0EC;
  --dsw-alias-label-shimmer: color-mix(in srgb, #1D1622 30%, transparent);
  --dsw-alias-label-deep-diving: color-mix(in srgb, #660874 70%, #1D1622);
  --dsw-alias-label-deep-diving-shimmer: color-mix(in srgb, #660874 30%, #1D1622);
  --dsw-alias-link: #660874;
  --dsw-alias-menu-icon: #4A3F4F;
  --dsw-alias-markdown-citation: #EFE3F3;
  --dsw-alias-markdown-code-block: #F8F5FA;
  --dsw-alias-markdown-code-block-banner: #EDE5F4;
  --dsw-alias-markdown-code-segment-selected: #FFFFFF;
  --dsw-alias-markdown-code-segment-unselected: #EDE5F4;
  --dsw-alias-markdown-inline-code: #F3EDF8;
  --dsw-alias-markdown-placeholder: #EDE5F4;
  --dsw-alias-markdown-tag: #EFE3F3;
  --dsw-alias-scrollbar-bg-l1: #DCD4E2;
  --dsw-alias-scrollbar-bg-l2: #DCD4E2;
  --dsw-alias-scrollbar-hover-l1: #C6B9D0;
  --dsw-alias-scrollbar-hover-l2: #C6B9D0;
  --dsw-alias-state-business-primary: #660874;
  --dsw-alias-state-business-tertiary: #F0E6F4;
  --dsw-alias-state-error-primary: #A62A3E;
  --dsw-alias-state-error-secondary: #C45466;
  --dsw-alias-state-idle-primary: #C9C0CE;
  --dsw-alias-state-success-primary: #2F6A50;
  --dsw-alias-state-success-secondary: #4E8A6D;
  --dsw-alias-state-success-tertiary: #E3F0E9;
  --dsw-alias-state-warn-primary: #A97B1F;
  --dsw-alias-state-warn-secondary: #C9A044;
  --dsw-alias-state-warn-tertiary: #F7EEDB;
  --dsw-alias-state-warn-label: #8B6418;
  --dsw-alias-switch-thumb: #FFFFFF;
  --dsw-alias-toast-bg: #241B2B;
  --dsw-alias-toast-label: #FBF8FD;
  --dsw-alias-tooltip-bg: #241B2A;
  --dsw-alias-tooltip-key-bg: color-mix(in srgb, #241B2A, white 18%);
  --dsw-alias-turn-trigger-bg: #F6F1FA;
  --dsw-alias-turn-trigger-bg-hover: #EEE5F5;
  --dsw-specific-bubble: #F2E3F6;
  --dsw-specific-bubble-highlight: #E7D0EF;
  --dsw-specific-input-major: #FFFFFF;
  --dsw-specific-login-input: #F9F6FC;
  --dsw-alias-menu-group-header-fill: #FCFAFDF0;
  --dsw-menu-surface-fill: #FCFAFDEB;
  --dsw-specific-menu: var(--dsw-menu-surface-fill);
  --dsw-specific-selector: #EFE3F4;
  --dsw-specific-sidebar-fill: rgba(243, 236, 249, 0.36);
  --dsw-specific-sidebar-nav-item-active: #E5D4EE;
  --dsw-specific-sidebar-nav-item-active-accent: #D8BFE4;
  --dsw-specific-sidebar-nav-item-hover: #EFE2F5;
  --dsw-specific-tip: #F0E3F6;
  background-color: var(--dsw-alias-bg-base);
}

/* ---------- night: deep ink-purple, light Tsinghua-purple tint ---------- */
:root body[data-ds-dark-theme] {
  --dsw-alias-bg-base: rgba(18, 14, 24, 0.30);
  --dsw-alias-bg-document-preview: #141019;
  --dsw-alias-bg-document-selection: color-mix(in srgb, #C29CC7 30%, transparent);
  --dsw-alias-label-document-preview: #A99FB4;
  --dsw-alias-bg-layer-1: #19141F;
  --dsw-alias-bg-layer-2: #211B29;
  --dsw-alias-bg-layer-3: #2A2233;
  --dsw-alias-bg-module-platform: #231D2B;
  --dsw-alias-bg-multi-select: #2A2234;
  --dsw-alias-bg-overlay: #282032;
  --dsw-alias-bg-skeleton: #FFFFFF14;
  --dsw-alias-border-l1: #FFFFFF0F;
  --dsw-alias-border-l2: #FFFFFF1F;
  --dsw-alias-border-l3: #FFFFFF29;
  --dsw-alias-border-l4: #FFFFFF33;
  --dsw-alias-brand-primary: #C29CC7;
  --dsw-alias-brand-primary-invert: #F3EEF7;
  --dsw-alias-brand-text: #E5D2E8;
  --dsw-alias-button-primary-fill: var(--dsw-alias-brand-primary);
  --dsw-alias-button-primary-hover: #D1B0D6;
  --dsw-alias-button-primary-dimmed: #3A2E43;
  --dsw-alias-button-contrast-fill: #E4DAEC;
  --dsw-alias-button-elevated-fill: #2A2233;
  --dsw-alias-button-floating-fill: #251E2D;
  --dsw-alias-button-floating-hover: #2E2638;
  --dsw-alias-button-ghost-active-fill: #2C2436;
  --dsw-alias-button-ghost-active-hover: #332A3E;
  --dsw-alias-button-ghost-active-border: #6E5E7D;
  --dsw-alias-button-info-fill: #C29CC7;
  --dsw-alias-button-info-hover: #B489BE;
  --dsw-alias-interactive-bg-hover: #C29CC714;
  --dsw-alias-interactive-bg-active: #C29CC724;
  --dsw-alias-interactive-bg-hover-accent: #C29CC73D;
  --dsw-alias-interactive-bg-hover-solid: #2E2637;
  --dsw-alias-interactive-bg-hover-danger: #F25A5A26;
  --dsw-alias-label-primary: #F4EFF7;
  --dsw-alias-label-primary-bluish: #EFE7F6;
  --dsw-alias-label-primary-dimmed: #EDE7F2;
  --dsw-alias-label-primary-foreground: #140F19;
  --dsw-alias-label-primary-inverted: #2A2233;
  --dsw-alias-label-secondary: #B6ABC2;
  --dsw-alias-label-tertiary: #91869F;
  --dsw-alias-label-caption: #7E748B;
  --dsw-alias-label-dimmed: #E4DDEC;
  --dsw-alias-label-shimmer: color-mix(in srgb, #FFFFFF 45%, transparent);
  --dsw-alias-label-deep-diving: color-mix(in srgb, #C29CC7 55%, #B6ABC2);
  --dsw-alias-label-deep-diving-shimmer: color-mix(in srgb, #D6B8DB 65%, #C29CC7);
  --dsw-alias-link: #C29CC7;
  --dsw-alias-menu-icon: #D8CFE2;
  --dsw-alias-markdown-citation: #241D2B;
  --dsw-alias-markdown-code-block: #1A1620;
  --dsw-alias-markdown-code-block-banner: #211B29;
  --dsw-alias-markdown-code-segment-selected: #2A2233;
  --dsw-alias-markdown-code-segment-unselected: #1A1620;
  --dsw-alias-markdown-inline-code: #251E2D;
  --dsw-alias-markdown-placeholder: #251E2D;
  --dsw-alias-markdown-tag: #251E2D;
  --dsw-alias-scrollbar-bg-l1: #4B4256;
  --dsw-alias-scrollbar-bg-l2: #4B4256;
  --dsw-alias-scrollbar-hover-l1: #625870;
  --dsw-alias-scrollbar-hover-l2: #625870;
  --dsw-alias-state-business-primary: #C29CC7;
  --dsw-alias-state-business-tertiary: #382E43;
  --dsw-alias-state-error-primary: #E890A2;
  --dsw-alias-state-error-secondary: #E890A2;
  --dsw-alias-state-idle-primary: #74697F;
  --dsw-alias-state-success-primary: #86C4A8;
  --dsw-alias-state-success-secondary: #86C4A8;
  --dsw-alias-state-success-tertiary: #22382E;
  --dsw-alias-state-warn-primary: #E0C07A;
  --dsw-alias-state-warn-secondary: #E0C07A;
  --dsw-alias-state-warn-tertiary: #3A2F1B;
  --dsw-alias-state-warn-label: #E0C07A;
  --dsw-alias-switch-thumb: #B6ABC2;
  --dsw-alias-toast-bg: #2C2436;
  --dsw-alias-toast-label: #F7F2FA;
  --dsw-alias-tooltip-bg: #2A2233;
  --dsw-alias-tooltip-key-bg: color-mix(in srgb, #2A2233, white 18%);
  --dsw-alias-turn-trigger-bg: #251E2D;
  --dsw-alias-turn-trigger-bg-hover: #322A3C;
  --dsw-specific-bubble: #2A2233;
  --dsw-specific-bubble-highlight: #3A2E45;
  --dsw-specific-input-major: #1F1926;
  --dsw-specific-login-input: #1B1621;
  --dsw-alias-menu-group-header-fill: #241D2BF0;
  --dsw-menu-surface-fill: #2A233273;
  --dsw-specific-menu: var(--dsw-menu-surface-fill);
  --dsw-specific-selector: #2C2436;
  --dsw-specific-sidebar-fill: rgba(12, 9, 17, 0.36);
  --dsw-specific-sidebar-nav-item-active: #2F2739;
  --dsw-specific-sidebar-nav-item-active-accent: #3E3149;
  --dsw-specific-sidebar-nav-item-hover: #251F2D;
  --dsw-specific-tip: #2A2233;
}
`;

    /** Campus backdrop engine, Tsinghua purple/white palette, typography, hero, and studio UI. */
    const DETAIL_CSS = `
:root {
  --dsw-radius-sm: 10px;
  --dsw-radius-md: 14px;
  --dsw-radius-lg: 18px;
  --dsw-radius-xl: 22px;
  --dsw-radius-panel: 30px;
  --qh-serif: "Noto Serif SC", "Source Han Serif SC", "Songti SC", "STSong",
    Georgia, "SimSun", serif;
  --qh-latin: Georgia, "Palatino Linotype", "Times New Roman", serif;
  --qh-brush: "STXingkai", "华文行楷", "STKaiti", "KaiTi", serif;
  --qh-accent: #660874;
  --qh-ink: #660874;
  --qh-canvas-base: #F2ECF8;
  --qh-veil-rgb: 242, 233, 249;
  --qh-veil-top: 0.09;
  --qh-veil-mid: 0.165;
  --qh-veil-bot: 0.466;
  --qh-blur: 0px;
  --qh-bg-scale: 1;
}

:root body {
  --dsw-focus-ring-color: var(--dsw-alias-brand-primary);
  --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l1);
  --dsh-scrollbar-thumb-hover: var(--dsw-alias-scrollbar-hover-l1);
  background-color: transparent !important;
  background-image: none !important;
}

:root body[data-ds-dark-theme] {
  --qh-accent: #C29CC7;
  --qh-ink: #D2B2D8;
  --qh-canvas-base: #0F0B15;
  --qh-veil-rgb: 18, 14, 24;
}

/* Dedicated fixed backdrop behind the entire app (supports independent blur & true crossfade) */
.qh-backdrop {
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  overflow: hidden;
  background-color: var(--qh-canvas-base);
  transition: background-color 0.6s ease;
}
.qh-bg-layer {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center 42%;
  opacity: 0;
  filter: blur(var(--qh-blur, 0px));
  transform: scale(var(--qh-bg-scale, 1));
  will-change: opacity, filter, transform;
  transition: opacity 1.3s ease, filter 0.25s ease, transform 0.25s ease;
}
.qh-bg-layer.is-visible {
  opacity: 1;
}
.qh-bg-veil {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(var(--qh-veil-rgb), var(--qh-veil-top)) 0%,
    rgba(var(--qh-veil-rgb), var(--qh-veil-mid)) 38%,
    rgba(var(--qh-veil-rgb), var(--qh-veil-bot)) 100%
  );
  transition: background 0.3s ease;
}
@media (prefers-reduced-motion: reduce) {
  .qh-bg-layer, .qh-bg-veil, .qh-backdrop { transition: none; }
}

/* Display type in Noto Serif SC */
body :is(h1, h2, h3, h4) {
  font-family: var(--qh-serif);
  font-weight: 600;
  font-synthesis: none;
  letter-spacing: 0.01em;
}

::selection {
  background: rgba(102, 8, 116, 0.18);
}

/* Sidebar: the university name beside the emblem. */
.qh-brand {
  display: inline-flex;
  flex-direction: column;
  justify-content: center;
  gap: 1px;
  min-width: 0;
  white-space: nowrap;
}
.qh-brand-zh {
  font-family: var(--qh-serif);
  font-size: 15px;
  line-height: 18px;
  font-weight: 600;
  font-synthesis: none;
  letter-spacing: 0.16em;
  color: var(--dsw-alias-label-primary);
}
.qh-brand-en {
  font-family: var(--qh-latin);
  font-size: 8.5px;
  line-height: 10px;
  letter-spacing: 0.24em;
  color: var(--dsw-alias-label-tertiary);
}

/* Purple hairline across the very top of every screen. */
.qh-topline {
  position: fixed;
  inset: 0 0 auto 0;
  height: 1px;
  pointer-events: none;
  background: linear-gradient(90deg,
    transparent 0%,
    var(--dsw-alias-brand-primary) 16%,
    var(--qh-accent) 50%,
    var(--dsw-alias-brand-primary) 84%,
    transparent 100%);
  opacity: 0.65;
}

/* The emblem, printed on a white plate so it reads as a seal in both palettes. */
.qh-seal {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: 50%;
  background: #FFFFFF;
  box-shadow: inset 0 0 0 1px rgba(102, 8, 116, 0.12);
}
.qh-seal-img,
.qh-hero-seal img {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: contain;
  user-select: none;
  -webkit-user-drag: none;
}

/* Blank-session hero, set as a title page. */
[class*="_headline"]:has(.qh-hero) {
  flex-direction: column;
  gap: 18px;
}
[class*="_fishHitbox"]:has(.qh-hero) {
  display: contents;
}
[class*="_headline"]:has(.qh-hero) [class*="_titleGroup"] {
  font-family: var(--qh-serif);
  font-size: 18px;
  line-height: 26px;
  font-weight: 500;
  letter-spacing: 0.08em;
  color: var(--dsw-alias-label-secondary);
}

.qh-hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  animation: qh-rise 0.7s cubic-bezier(0.2, 0.7, 0.2, 1) both;
}
.qh-hero-seal {
  width: 76px;
  height: 76px;
  padding: 3px;
  border-radius: 50%;
  background: #FFFFFF;
  box-shadow:
    0 0 0 6px rgba(255, 255, 255, 0.5),
    0 10px 32px rgba(102, 8, 116, 0.18);
}
.qh-hero-name {
  margin-top: 20px;
  padding-left: 0.32em;
  font-family: var(--qh-serif);
  font-size: 30px;
  line-height: 38px;
  font-weight: 600;
  font-synthesis: none;
  letter-spacing: 0.32em;
  color: var(--dsw-alias-label-primary);
}
.qh-hero-latin {
  margin-top: 6px;
  padding-left: 0.28em;
  font-family: var(--qh-latin);
  font-size: 11px;
  line-height: 14px;
  letter-spacing: 0.28em;
  color: var(--dsw-alias-label-tertiary);
}
.qh-hero-motto {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 18px;
  font-family: var(--qh-brush);
  font-size: 28px;
  line-height: 34px;
  font-weight: 400;
  font-synthesis: none;
  letter-spacing: 0.12em;
  color: var(--qh-ink);
}
.qh-rule {
  width: 44px;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--qh-accent));
}
.qh-rule:last-child {
  background: linear-gradient(90deg, var(--qh-accent), transparent);
}
.qh-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--qh-accent);
}

.qh-scene-bar {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 18px;
}
.qh-scene {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 13px 5px 10px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 74%, transparent);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  font: inherit;
  font-size: 12px;
  line-height: 18px;
  font-weight: 400;
  letter-spacing: 0.04em;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease, background 0.2s ease;
}
.qh-scene b {
  font-family: var(--qh-serif);
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
}
.qh-scene:hover {
  border-color: var(--qh-accent);
  color: var(--dsw-alias-label-primary);
}
.qh-scene:focus-visible,
.qh-scene-tune:focus-visible,
.qh-fab:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}
.qh-scene-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--qh-accent);
}
.qh-scene-tune {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 74%, transparent);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease;
}
.qh-scene-tune:hover {
  border-color: var(--qh-accent);
  color: var(--dsw-alias-brand-primary);
}

@keyframes qh-rise {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .qh-hero { animation: none; }
}

.qh-hero-name,
.qh-hero-latin,
.qh-hero-motto,
[class*="_headline"]:has(.qh-hero) [class*="_titleGroup"] {
  text-shadow: 0 0 14px rgba(252, 250, 254, 0.9), 0 0 3px rgba(252, 250, 254, 0.8);
}
body[data-ds-dark-theme] :is(
  .qh-hero-name,
  .qh-hero-latin,
  .qh-hero-motto,
  [class*="_headline"]:has(.qh-hero) [class*="_titleGroup"]
) {
  text-shadow: 0 0 16px rgba(10, 7, 14, 0.95), 0 1px 3px rgba(10, 7, 14, 0.9);
}

/* Optional serif reading typography (controlled via body[data-qh-serif-body]) */
body[data-qh-serif-body] :is(.xMeOpW_body, .LOmM4q_bubble, ._2STzOG_root),
body[data-qh-serif-body] :is(.xMeOpW_body, .LOmM4q_bubble, ._2STzOG_root)
  :not(pre, code, kbd, samp, pre *, code *, svg, svg *, .katex, .katex *, button, button *) {
  font-family: var(--qh-serif);
  font-synthesis: none;
}
body[data-qh-serif-body] .xMeOpW_body {
  line-height: 1.8;
  letter-spacing: 0.012em;
}
body[data-qh-serif-body] .xMeOpW_body :is(p, li) {
  line-height: 1.8;
}
.xMeOpW_body :is(strong, b, h1, h2, h3, h4, h5, h6) {
  font-weight: 600;
}
.xMeOpW_body blockquote {
  border-left-color: var(--qh-accent);
}
body[data-qh-serif-body] .wnFoaW_title {
  font-family: var(--qh-serif);
  font-synthesis: none;
  letter-spacing: 0.02em;
}

/* ---------- Floating Appearance Studio (shell.overlay) ---------- */
.qh-studio-root {
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 900;
  pointer-events: auto;
  font-family: var(--dsw-font-family, var(--qh-serif));
}
.qh-fab {
  width: 34px;
  height: 34px;
  padding: 0;
  border-radius: 50%;
  border: 1px solid var(--dsw-alias-border-l2);
  background: color-mix(in srgb, var(--dsw-alias-bg-overlay) 78%, transparent);
  backdrop-filter: blur(14px) saturate(160%);
  -webkit-backdrop-filter: blur(14px) saturate(160%);
  color: var(--dsw-alias-label-secondary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  opacity: 0.45;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.14);
  transition: opacity 0.25s ease, transform 0.25s ease, border-color 0.25s ease, color 0.25s ease;
}
.qh-fab:hover,
.qh-fab.is-open {
  opacity: 1;
  transform: translateY(-1px);
  border-color: var(--qh-accent);
  color: var(--dsw-alias-brand-primary);
}
.qh-panel {
  position: absolute;
  right: 0;
  bottom: 44px;
  width: 316px;
  max-height: min(80vh, 580px);
  overflow-y: auto;
  padding: 14px 15px 12px;
  border-radius: 16px;
  border: 1px solid color-mix(in srgb, var(--qh-accent) 32%, var(--dsw-alias-border-l2));
  background: color-mix(in srgb, var(--dsw-alias-bg-overlay) 90%, transparent);
  backdrop-filter: blur(22px) saturate(170%);
  -webkit-backdrop-filter: blur(22px) saturate(170%);
  box-shadow: 0 16px 42px rgba(0, 0, 0, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.16);
  color: var(--dsw-alias-label-primary);
  font-size: 12.5px;
  line-height: 1.45;
  animation: qh-rise 0.22s ease both;
}
.qh-panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 12px;
  padding-bottom: 9px;
  border-bottom: 1px solid var(--dsw-alias-border-l1);
}
.qh-panel-title {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-family: var(--qh-serif);
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: var(--dsw-alias-label-primary);
}
.qh-panel-close {
  width: 24px;
  height: 24px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 15px;
}
.qh-panel-close:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.qh-sec {
  margin-bottom: 13px;
}
.qh-sec-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 7px;
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--dsw-alias-label-secondary);
}
.qh-scene-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
}
.qh-thumb {
  position: relative;
  height: 54px;
  padding: 0;
  border-radius: 9px;
  border: 1.5px solid var(--dsw-alias-border-l2);
  background-color: var(--dsw-alias-bg-layer-2);
  background-size: cover;
  background-position: center;
  overflow: hidden;
  cursor: pointer;
  transition: border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
}
.qh-thumb:hover {
  border-color: var(--qh-accent);
  transform: translateY(-1px);
}
.qh-thumb.is-active {
  border-color: var(--dsw-alias-brand-primary);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-brand-primary) 28%, transparent);
}
.qh-thumb-name {
  position: absolute;
  inset: auto 0 0 0;
  padding: 2px 4px;
  font-size: 10.5px;
  font-weight: 500;
  color: #FFFFFF;
  background: linear-gradient(180deg, transparent, rgba(16, 10, 22, 0.72));
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.qh-thumb-solid {
  background: linear-gradient(135deg, var(--qh-canvas-base), var(--dsw-alias-bg-layer-2));
}
.qh-thumb-solid .qh-thumb-name {
  background: none;
  color: var(--dsw-alias-label-secondary);
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
}
.qh-upload-row {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 7px;
}
.qh-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 5px 10px;
  border-radius: 8px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  transition: border-color 0.2s ease, background 0.2s ease;
}
.qh-btn:hover {
  border-color: var(--qh-accent);
}
.qh-btn-grow { flex: 1; }
.qh-btn-ghost {
  background: transparent;
  border-color: transparent;
  color: var(--dsw-alias-label-secondary);
}
.qh-btn-ghost:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.qh-slider-row {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 9px;
}
.qh-slider-row:last-child { margin-bottom: 0; }
.qh-slider-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  color: var(--dsw-alias-label-secondary);
}
.qh-slider-val {
  font-variant-numeric: tabular-nums;
  font-size: 11.5px;
  color: var(--dsw-alias-label-primary);
  font-weight: 500;
}
.qh-range {
  width: 100%;
  height: 4px;
  margin: 2px 0;
  accent-color: var(--dsw-alias-brand-primary);
  cursor: pointer;
}
.qh-seg {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
  gap: 3px;
  padding: 3px;
  border-radius: 9px;
  background: var(--dsw-alias-bg-layer-2);
  border: 1px solid var(--dsw-alias-border-l1);
}
.qh-seg-btn {
  padding: 4px 6px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.18s ease, color 0.18s ease;
}
.qh-seg-btn.is-active {
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-brand-primary);
  font-weight: 600;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.10);
}
.qh-switch-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 4px 0;
  cursor: pointer;
  user-select: none;
}
.qh-switch-row input {
  accent-color: var(--dsw-alias-brand-primary);
  width: 15px;
  height: 15px;
  cursor: pointer;
}
.qh-panel-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 10px;
  padding-top: 9px;
  border-top: 1px solid var(--dsw-alias-border-l1);
  font-size: 11px;
  color: var(--dsw-alias-label-tertiary);
}
.qh-error {
  margin-top: 5px;
  font-size: 11px;
  color: var(--dsw-alias-state-error-primary);
}

/* ====================================================================
   v1.1–v1.2 质感升级：官方紫白、局部柔光、精修首屏、侧栏铭牌与外观面板
   ==================================================================== */
:root {
  --qh-serif: "Noto Serif SC", "Source Han Serif SC", "Noto Serif CJK SC", "Songti SC", "STSong", Georgia, "SimSun", serif;
  --qh-latin: Georgia, "Palatino Linotype", "Times New Roman", serif;
  --qh-brush: "STXingkai", "华文行楷", "STKaiti", "KaiTi", "Kaiti SC", serif;
  --qh-accent: #660874;
  --qh-canvas-base: #F2ECF8;
  --qh-veil-rgb: 242, 233, 249;
  --qh-hero-scrim-rgb: 247, 240, 252;
  --qh-hero-scrim-a1: 0.46;
  --qh-hero-scrim-a2: 0.28;
  --qh-photo-filter: saturate(1.04) contrast(1.20) brightness(0.76);
  --qh-grain-opacity: 0.04;
  --qh-seal-plate: linear-gradient(150deg, #FFFFFF 0%, #FCF9FF 55%, #F1E8F6 100%);
  --qh-seal-shadow: 0 0 0 1px rgba(102, 8, 116, 0.08), 0 12px 28px -14px rgba(64, 22, 74, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.95);
  --qh-glass-filter: blur(18px) saturate(140%);
  --qh-glass-fill: rgba(255, 252, 255, 0.56);
  --qh-glass-fill-strong: rgba(255, 252, 255, 0.72);
  --qh-glass-line: rgba(102, 8, 116, 0.16);
  --qh-glass-line-soft: rgba(102, 8, 116, 0.09);
  --qh-glass-hi: rgba(255, 255, 255, 0.78);
  --qh-glass-drop: 0 16px 38px -20px rgba(64, 22, 74, 0.38);
}
:root body[data-ds-dark-theme] {
  --qh-accent: #C29CC7;
  --qh-ink: #D2B2D8;
  --qh-canvas-base: #0F0B15;
  --qh-veil-rgb: 18, 14, 24;
  --qh-hero-scrim-rgb: 18, 14, 24;
  --qh-hero-scrim-a1: 0.68;
  --qh-hero-scrim-a2: 0.46;
  --qh-photo-filter: saturate(0.88) contrast(1.06) brightness(0.90);
  --qh-grain-opacity: 0.055;
  --qh-seal-plate: linear-gradient(150deg, #FEFCFF 0%, #F2E9F7 100%);
  --qh-seal-shadow: 0 0 0 1px rgba(255, 255, 255, 0.34), 0 16px 36px -16px rgba(0, 0, 0, 0.68), inset 0 1px 0 rgba(255, 255, 255, 0.95);
  --qh-glass-fill: rgba(28, 22, 37, 0.56);
  --qh-glass-fill-strong: rgba(28, 22, 37, 0.72);
  --qh-glass-line: rgba(255, 255, 255, 0.14);
  --qh-glass-line-soft: rgba(255, 255, 255, 0.08);
  --qh-glass-hi: rgba(255, 255, 255, 0.16);
  --qh-glass-drop: 0 18px 42px -20px rgba(0, 0, 0, 0.72);
}
/* ---------- sidebar identity & purple hairline ---------- */
.qh-brand { align-items: flex-start; }
.qh-brand-zh {
  font-size: 13.5px;
  line-height: 15px;
  letter-spacing: 0.14em;
  color: var(--dsw-alias-brand-primary);
}
.qh-brand-en {
  font-size: 7px;
  line-height: 7px;
  font-weight: 600;
  letter-spacing: 0.20em;
  color: color-mix(in srgb, var(--dsw-alias-brand-primary) 62%, var(--dsw-alias-label-tertiary));
}
.qh-topline {
  opacity: 0.5;
  background: linear-gradient(90deg,
    transparent 0%,
    color-mix(in srgb, var(--dsw-alias-brand-primary) 55%, transparent) 18%,
    var(--qh-accent) 50%,
    color-mix(in srgb, var(--dsw-alias-brand-primary) 55%, transparent) 82%,
    transparent 100%);
}
.qh-seal {
  background: linear-gradient(160deg, #FFFFFF, #F8F4FC);
  box-shadow: inset 0 0 0 1px rgba(102, 8, 116, 0.10), 0 1px 2px rgba(20, 10, 30, 0.10);
}
:root body[data-ds-dark-theme] .qh-seal {
  background: linear-gradient(160deg, rgba(255, 255, 255, 0.90), rgba(245, 238, 250, 0.82));
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.26), 0 1px 3px rgba(0, 0, 0, 0.35);
}

/* ---------- frosted glass panels ---------- */
body[data-qh-glass] [class*="_sidebarCol"] {
  position: relative;
  isolation: isolate;
}
body[data-qh-glass] [class*="_sidebarCol"]::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  backdrop-filter: var(--qh-glass-filter);
  -webkit-backdrop-filter: var(--qh-glass-filter);
  box-shadow: inset -1px 0 0 var(--qh-glass-line-soft), inset 0 1px 0 var(--qh-glass-hi);
}
body[data-qh-glass] [class*="_composerSeat"] [class*="_card"],
body[data-qh-glass] [role="dialog"][class*="_dialog"] {
  position: relative;
  isolation: isolate;
  background: transparent;
  box-shadow: 0 0 0 0.5px var(--qh-glass-line), var(--qh-glass-drop);
}
body[data-qh-glass] [class*="_composerSeat"] [class*="_card"]::before,
body[data-qh-glass] [role="dialog"][class*="_dialog"]::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  border-radius: inherit;
  background: var(--qh-glass-fill);
  backdrop-filter: var(--qh-glass-filter);
  -webkit-backdrop-filter: var(--qh-glass-filter);
  box-shadow: inset 0 1px 0 var(--qh-glass-hi);
}
body[data-qh-glass] [role="dialog"][class*="_dialog"]::before {
  background: var(--qh-glass-fill-strong);
}

/* ---------- backdrop: grading, slow drift, grain, vignette ---------- */
.qh-bg-layer {
  filter: blur(var(--qh-blur, 0px)) var(--qh-photo-filter, saturate(1.04) contrast(1.06));
  transform-origin: center 44%;
  transition: opacity 1.5s cubic-bezier(0.4, 0, 0.2, 1), filter 0.3s ease, transform 0.3s ease;
  animation: qh-drift 56s ease-in-out infinite alternate;
}
@keyframes qh-drift {
  from { scale: 1.008; }
  to { scale: 1.04; }
}
.qh-bg-veil {
  background:
    radial-gradient(125% 90% at 50% 34%, rgba(var(--qh-veil-rgb), 0) 44%, rgba(var(--qh-veil-rgb), calc(var(--qh-veil-bot) * 0.58)) 100%),
    linear-gradient(180deg,
      rgba(var(--qh-veil-rgb), var(--qh-veil-top)) 0%,
      rgba(var(--qh-veil-rgb), var(--qh-veil-mid)) 42%,
      rgba(var(--qh-veil-rgb), var(--qh-veil-bot)) 100%);
  transition: background 0.35s ease;
}
.qh-backdrop::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E");
  background-size: 160px 160px;
  opacity: var(--qh-grain-opacity, 0.05);
  mix-blend-mode: overlay;
}
@media (prefers-reduced-motion: reduce) {
  .qh-bg-layer { animation: none !important; }
}

/* ---------- seasonal ambience: spring petals, summer motes, autumn leaves, winter snow ---------- */
.qh-fx {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}
.qh-fx-piece {
  position: absolute;
  top: -10vh;
  left: var(--x, 50%);
  width: var(--w, 10px);
  height: var(--h, 12px);
  opacity: 0;
  animation-duration: var(--dur, 20s);
  animation-delay: var(--delay, 0s);
  animation-iteration-count: infinite;
  animation-timing-function: linear;
  will-change: transform, opacity;
}
.qh-fx-spring .qh-fx-piece {
  background: linear-gradient(135deg, #fff2f8, #f6b8cf 55%, #d96b94);
  border-radius: 78% 22% 72% 28% / 68% 38% 62% 32%;
  box-shadow: 0 1px 4px rgba(140, 45, 80, 0.22);
  animation-name: qh-fx-fall;
}
.qh-fx-autumn .qh-fx-piece {
  background: linear-gradient(135deg, #ffe6a3, #e0a535 58%, #b27212);
  clip-path: polygon(50% 100%, 8% 54%, 0 20%, 24% 0, 42% 22%, 50% 6%, 58% 23%, 76% 0, 100% 20%, 92% 54%);
  filter: drop-shadow(0 1px 2px rgba(78, 44, 8, 0.32));
  animation-name: qh-fx-fall;
}
.qh-fx-winter .qh-fx-piece {
  background: radial-gradient(circle at 35% 35%, #ffffff, #e9f0fb);
  border-radius: 50%;
  box-shadow: 0 0 6px rgba(255, 255, 255, 0.65), 0 1px 3px rgba(83, 105, 138, 0.16);
  animation-name: qh-fx-snow;
}
.qh-fx-summer .qh-fx-piece {
  top: var(--y, 62%);
  background: radial-gradient(circle, rgba(255, 250, 220, 0.98), rgba(255, 232, 155, 0.38) 58%, rgba(255, 231, 153, 0) 76%);
  border-radius: 50%;
  box-shadow: 0 0 16px 5px rgba(255, 238, 176, 0.3);
  mix-blend-mode: screen;
  animation-name: qh-fx-mote;
  animation-timing-function: ease-in-out;
}
@keyframes qh-fx-fall {
  0% { transform: translate3d(0, -12vh, 0) rotate(0deg); opacity: 0; }
  9% { opacity: var(--op, 0.55); }
  50% { transform: translate3d(var(--dx, 8vw), 46vh, 0) rotate(var(--rot, 180deg)); }
  91% { opacity: var(--op, 0.55); }
  100% { transform: translate3d(calc(var(--dx, 8vw) * -0.55), 112vh, 0) rotate(calc(var(--rot, 180deg) * 2)); opacity: 0; }
}
@keyframes qh-fx-snow {
  0% { transform: translate3d(0, -10vh, 0); opacity: 0; }
  9% { opacity: var(--op, 0.75); }
  30% { transform: translate3d(var(--dx, 5vw), 28vh, 0); }
  62% { transform: translate3d(calc(var(--dx, 5vw) * -0.55), 62vh, 0); }
  91% { opacity: var(--op, 0.75); }
  100% { transform: translate3d(var(--dx, 5vw), 112vh, 0); opacity: 0; }
}
@keyframes qh-fx-mote {
  0% { transform: translate3d(0, 8vh, 0) scale(0.55); opacity: 0; }
  28% { opacity: var(--op, 0.45); }
  60% { transform: translate3d(var(--dx, 4vw), -7vh, 0) scale(1); }
  100% { transform: translate3d(calc(var(--dx, 4vw) * -0.5), -22vh, 0) scale(0.7); opacity: 0; }
}
@media (max-width: 720px) {
  .qh-fx-piece:nth-child(2n) { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .qh-fx { display: none !important; }
}

/* Horizontal campus identity. Keep the original proportions at both sizes. */
.qh-lockup, .qh-wordmark {
  display: block;
  background-color: #660874;
  mask: var(--qh-mark) center / contain no-repeat;
}
body[data-ds-dark-theme] :is(.qh-lockup, .qh-wordmark) { background-color: white; }
.qh-lockup {
  --qh-mark: url("__lockup__");
  width: min(278px, 65vw);
  aspect-ratio: 1538 / 494;
  margin-bottom: 12px;
}
.qh-wordmark {
  --qh-mark: url("__wordmark__");
  width: 67px;
  aspect-ratio: 984 / 348;
}
/* ---------- hero title page ---------- */
[class*="_headline"]:has(.qh-hero) { gap: 16px; }
[class*="_headline"]:has(.qh-hero) [class*="_titleGroup"] {
  font-size: 17px;
  letter-spacing: 0.1em;
}
.qh-hero {
  position: relative;
  isolation: isolate;
  animation: qh-rise 0.8s cubic-bezier(0.22, 0.8, 0.22, 1) both;
}
.qh-hero::before {
  content: '';
  position: absolute;
  z-index: -1;
  left: 50%;
  top: 45%;
  width: min(640px, 86vw);
  height: 380px;
  transform: translate(-50%, -50%);
  background: radial-gradient(closest-side,
    rgba(var(--qh-hero-scrim-rgb), var(--qh-hero-scrim-a1)) 0%,
    rgba(var(--qh-hero-scrim-rgb), var(--qh-hero-scrim-a2)) 48%,
    rgba(var(--qh-hero-scrim-rgb), 0) 100%);
  pointer-events: none;
}
.qh-hero-seal {
  position: relative;
  width: 74px;
  height: 74px;
  padding: 4px;
  background: var(--qh-seal-plate);
  box-shadow: var(--qh-seal-shadow);
}
.qh-hero-seal::after {
  content: '';
  position: absolute;
  inset: -7px;
  border-radius: 50%;
  border: 1px solid color-mix(in srgb, var(--qh-accent) 45%, transparent);
  opacity: 0.42;
  pointer-events: none;
}
.qh-hero-name {
  margin-top: 24px;
  padding-left: 0.26em;
  font-size: 32px;
  line-height: 1.3;
  letter-spacing: 0.26em;
  color: var(--dsw-alias-brand-primary);
}
.qh-hero-latin {
  margin-top: 8px;
  padding-left: 0.18em;
  font-size: 11px;
  line-height: 1.4;
  font-weight: 500;
  letter-spacing: 0.18em;
  color: color-mix(in srgb, var(--dsw-alias-brand-primary) 58%, var(--dsw-alias-label-secondary));
}
.qh-hero-motto {
  gap: 12px;
  margin-top: 16px;
  font-size: 25px;
  line-height: 1.35;
  letter-spacing: 0.12em;
}
.qh-rule { width: 52px; opacity: 0.9; }
.qh-dot { width: 5px; height: 5px; }
.qh-hero-name,
.qh-hero-latin,
.qh-hero-motto,
[class*="_headline"]:has(.qh-hero) [class*="_titleGroup"] {
  text-shadow: none;
}
body[data-ds-dark-theme] :is(
  .qh-hero-name,
  .qh-hero-latin,
  .qh-hero-motto,
  [class*="_headline"]:has(.qh-hero) [class*="_titleGroup"]
) {
  text-shadow: none;
}
.qh-scene-bar { gap: 8px; }
.qh-scene,
.qh-scene-tune {
  border: 1px solid color-mix(in srgb, var(--qh-accent) 14%, var(--dsw-alias-border-l2));
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 64%, transparent);
  backdrop-filter: blur(14px) saturate(150%);
  -webkit-backdrop-filter: blur(14px) saturate(150%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.28), 0 8px 22px -10px rgba(20, 10, 30, 0.38);
  color: var(--dsw-alias-label-secondary);
  transition: border-color 0.2s ease, color 0.2s ease, background 0.2s ease, transform 0.2s ease;
}
.qh-scene {
  height: 32px;
  padding: 0 14px 0 12px;
  gap: 8px;
  font-size: 12px;
  line-height: 1;
  letter-spacing: 0.04em;
}
.qh-scene b {
  font-family: var(--qh-serif);
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--dsw-alias-label-primary);
}
.qh-scene:hover,
.qh-scene-tune:hover {
  border-color: color-mix(in srgb, var(--qh-accent) 55%, var(--dsw-alias-border-l2));
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 78%, transparent);
  color: var(--dsw-alias-label-primary);
  transform: translateY(-1px);
}
.qh-scene-tune:hover { color: var(--dsw-alias-brand-primary); }
.qh-scene:active,
.qh-scene-tune:active { transform: translateY(0); }
.qh-scene-tune { width: 32px; height: 32px; }
.qh-scene:focus-visible,
.qh-scene-tune:focus-visible,
.qh-fab:focus-visible {
  outline: 2px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 68%, transparent);
  outline-offset: 2px;
}
.qh-scene-dot {
  width: 5px;
  height: 5px;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--qh-accent) 16%, transparent);
}

/* ---------- floating appearance studio ---------- */
.qh-fab {
  width: 36px;
  height: 36px;
  opacity: 0.55;
  border: 1px solid color-mix(in srgb, var(--qh-accent) 22%, var(--dsw-alias-border-l2));
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 78%, transparent);
  backdrop-filter: blur(16px) saturate(150%);
  -webkit-backdrop-filter: blur(16px) saturate(150%);
  box-shadow: 0 8px 22px -8px rgba(20, 10, 30, 0.40), inset 0 1px 0 rgba(255, 255, 255, 0.30);
}
.qh-fab:hover,
.qh-fab.is-open {
  border-color: color-mix(in srgb, var(--qh-accent) 58%, var(--dsw-alias-border-l2));
}
.qh-panel {
  bottom: 48px;
  width: 370px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  max-height: min(86vh, 730px);
  overflow: hidden;
  padding: 0;
  border-radius: 20px;
  border: 1px solid color-mix(in srgb, var(--qh-accent) 26%, var(--dsw-alias-border-l2));
  background:
    linear-gradient(180deg,
      color-mix(in srgb, var(--dsw-alias-bg-layer-1) 94%, transparent),
      color-mix(in srgb, var(--dsw-alias-bg-layer-2) 90%, transparent));
  backdrop-filter: blur(26px) saturate(150%);
  -webkit-backdrop-filter: blur(26px) saturate(150%);
  box-shadow:
    0 28px 70px -18px rgba(15, 8, 25, 0.45),
    0 4px 14px rgba(15, 8, 25, 0.12),
    inset 0 1px 0 rgba(255, 255, 255, 0.22);
  animation: qh-panel-in 0.24s cubic-bezier(0.22, 0.8, 0.22, 1) both;
  scrollbar-width: thin;
  scrollbar-color: var(--dsw-alias-scrollbar-bg-l1) transparent;
}
.qh-panel::-webkit-scrollbar { width: 8px; }
.qh-panel::-webkit-scrollbar-thumb {
  background: var(--dsw-alias-scrollbar-bg-l1);
  border-radius: 999px;
  border: 2px solid transparent;
  background-clip: content-box;
}
@keyframes qh-panel-in {
  from { opacity: 0; transform: translateY(8px) scale(0.985); }
  to { opacity: 1; transform: none; }
}
.qh-panel-head {
  flex: none;
  margin: 0;
  padding: 16px 16px 12px;
}
.qh-panel-body {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 2px 16px 4px;
  scrollbar-width: thin;
  scrollbar-color: var(--dsw-alias-scrollbar-bg-l1) transparent;
}
.qh-panel-body::-webkit-scrollbar { width: 8px; }
.qh-panel-body::-webkit-scrollbar-thumb {
  background: var(--dsw-alias-scrollbar-bg-l1);
  border-radius: 999px;
  border: 2px solid transparent;
  background-clip: content-box;
}
.qh-panel-title {
  gap: 8px;
  font-size: 14.5px;
  letter-spacing: 0.08em;
}
.qh-panel-close {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  transition: background 0.18s ease, color 0.18s ease;
}
.qh-panel-close:focus-visible,
.qh-btn:focus-visible,
.qh-seg-btn:focus-visible {
  outline: 2px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 68%, transparent);
  outline-offset: 1px;
}
.qh-sec { margin-bottom: 14px; }
.qh-sec + .qh-sec {
  padding-top: 12px;
  border-top: 1px solid var(--dsw-alias-border-l1);
}
.qh-sec-label {
  margin-bottom: 8px;
  font-size: 11px;
  letter-spacing: 0.10em;
  color: var(--dsw-alias-label-secondary);
}
.qh-sec-value {
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.02em;
  color: var(--dsw-alias-brand-primary);
}
.qh-scene-grid { gap: 8px; }
.qh-thumb {
  height: 58px;
  border-radius: 11px;
  border: 1px solid var(--dsw-alias-border-l2);
  transition: border-color 0.22s ease, box-shadow 0.22s ease;
}
.qh-thumb-img {
  position: absolute;
  inset: 0;
  background-image: var(--qh-thumb);
  background-position: var(--qh-thumb-pos, center);
  background-size: cover;
  transition: transform 0.6s cubic-bezier(0.22, 0.8, 0.22, 1);
}
.qh-thumb:hover {
  border-color: color-mix(in srgb, var(--qh-accent) 50%, var(--dsw-alias-border-l2));
  transform: none;
}
.qh-thumb:hover .qh-thumb-img { transform: scale(1.05); }
.qh-thumb.is-active {
  border-color: var(--dsw-alias-brand-primary);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-brand-primary) 20%, transparent);
}
.qh-thumb.is-active::after {
  content: '';
  position: absolute;
  top: 4px;
  right: 4px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background-color: var(--dsw-alias-brand-primary);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 10'%3E%3Cpath d='M2 5.2 4.1 7.3 8 3' fill='none' stroke='white' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  background-position: center;
  background-repeat: no-repeat;
  background-size: 8px 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
}
.qh-thumb-name {
  padding: 10px 4px 4px;
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.02em;
  background: linear-gradient(180deg, transparent, rgba(12, 8, 18, 0.72));
}
.qh-thumb-solid {
  background:
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='p'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.7' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23p)' opacity='.06'/%3E%3C/svg%3E"),
    linear-gradient(135deg, color-mix(in srgb, var(--qh-canvas-base) 86%, #FFFFFF), color-mix(in srgb, var(--dsw-alias-bg-layer-2) 90%, transparent));
}
.qh-thumb-solid .qh-thumb-name {
  padding: 0;
  color: var(--dsw-alias-label-primary);
}
.qh-btn {
  height: 32px;
  padding: 0 12px;
  white-space: nowrap;
  border-radius: 10px;
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 72%, transparent);
  font-size: 11.5px;
  font-weight: 500;
  letter-spacing: 0.02em;
  transition: border-color 0.2s ease, background 0.2s ease, color 0.2s ease, transform 0.15s ease;
}
.qh-btn:hover {
  border-color: color-mix(in srgb, var(--qh-accent) 55%, var(--dsw-alias-border-l2));
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 88%, transparent);
}
.qh-btn:active { transform: translateY(1px); }
.qh-btn.is-active {
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 45%, var(--dsw-alias-border-l2));
  color: var(--dsw-alias-brand-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 8%, transparent);
}
.qh-btn-dashed {
  border-style: dashed;
  border-color: color-mix(in srgb, var(--qh-accent) 34%, var(--dsw-alias-border-l2));
  background: transparent;
  color: var(--dsw-alias-label-secondary);
}
.qh-btn-dashed:hover {
  color: var(--dsw-alias-brand-primary);
  border-color: color-mix(in srgb, var(--qh-accent) 60%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 5%, transparent);
}
.qh-slider-row {
  gap: 6px;
  margin-bottom: 12px;
}
.qh-slider-top { font-size: 12px; }
.qh-slider-val {
  min-width: 44px;
  text-align: right;
  font-variant-numeric: tabular-nums;
  font-size: 11.5px;
  font-weight: 500;
  color: var(--dsw-alias-label-primary);
}
.qh-range {
  -webkit-appearance: none;
  appearance: none;
  height: 18px;
  margin: 0;
  background: transparent;
}
.qh-range:focus-visible { outline: none; }
.qh-range::-webkit-slider-runnable-track {
  height: 4px;
  border-radius: 999px;
  background: linear-gradient(90deg,
    var(--dsw-alias-brand-primary) 0 var(--qh-fill, 50%),
    color-mix(in srgb, var(--dsw-alias-label-primary) 10%, transparent) var(--qh-fill, 50%) 100%);
}
.qh-range::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 14px;
  height: 14px;
  margin-top: -5px;
  border-radius: 50%;
  background: #FFFFFF;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 40%, transparent);
  box-shadow: 0 1px 4px rgba(15, 8, 25, 0.30);
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}
.qh-range:hover::-webkit-slider-thumb { transform: scale(1.08); }
.qh-range:focus-visible::-webkit-slider-thumb {
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-brand-primary) 26%, transparent), 0 1px 4px rgba(15, 8, 25, 0.30);
}
.qh-range::-moz-range-track {
  height: 4px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 10%, transparent);
}
.qh-range::-moz-range-progress {
  height: 4px;
  border-radius: 999px;
  background: var(--dsw-alias-brand-primary);
}
.qh-range::-moz-range-thumb {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #FFFFFF;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 40%, transparent);
  box-shadow: 0 1px 4px rgba(15, 8, 25, 0.30);
}
.qh-seg {
  gap: 2px;
  border-radius: 11px;
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 86%, transparent);
  box-shadow: inset 0 1px 2px rgba(15, 8, 25, 0.04);
}
.qh-seg-btn {
  height: 26px;
  padding: 0 8px;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font: inherit;
  font-size: 11.5px;
  font-weight: 500;
  letter-spacing: 0.02em;
}
.qh-seg-btn:hover { color: var(--dsw-alias-label-primary); }
.qh-seg-btn.is-active {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 13%, var(--dsw-alias-bg-layer-1));
  color: var(--dsw-alias-brand-primary);
  font-weight: 600;
  box-shadow: 0 1px 3px rgba(15, 8, 25, 0.18), inset 0 0 0 1px color-mix(in srgb, var(--dsw-alias-brand-primary) 24%, transparent);
}
.qh-switch-row {
  padding: 8px 0 2px;
  font-size: 12px;
  color: var(--dsw-alias-label-secondary);
}
.qh-switch-row input.qh-switch-input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
  margin: 0;
  pointer-events: none;
}
.qh-toggle {
  position: relative;
  flex: none;
  width: 36px;
  height: 20px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 14%, transparent);
  box-shadow: inset 0 1px 2px rgba(15, 8, 25, 0.12);
  transition: background 0.2s ease;
}
.qh-toggle::after {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #FFFFFF;
  box-shadow: 0 1px 3px rgba(15, 8, 25, 0.30);
  transition: transform 0.2s cubic-bezier(0.22, 0.8, 0.22, 1);
}
.qh-switch-row input.qh-switch-input:checked + .qh-toggle {
  background: var(--dsw-alias-brand-primary);
}
.qh-switch-row input.qh-switch-input:checked + .qh-toggle::after {
  transform: translateX(16px);
}
.qh-switch-row input.qh-switch-input:focus-visible + .qh-toggle {
  outline: 2px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 68%, transparent);
  outline-offset: 2px;
}
.qh-panel-foot {
  flex: none;
  margin: 0;
  padding: 10px 16px 12px;
  font-size: 10.5px;
  letter-spacing: 0.04em;
}
.qh-panel-foot .qh-btn {
  height: 26px;
  padding: 0 10px;
  font-size: 11px;
}
.qh-error { margin-top: 6px; }
`;

    /** Emblem bytes, inlined by tools/build.mjs. */
    const SEAL_SRC = '__SEAL__';

    /** Four four-season campus scenes; artwork credits in README. */
    const SCENES = [
      { id: 'spring', season: '春', place: '春光', src: '__SCENE_spring__', pos: 'center 42%' },
      { id: 'summer', season: '夏', place: '浓荫', src: '__SCENE_summer__', pos: 'center 50%' },
      { id: 'autumn', season: '秋', place: '银杏', src: '__SCENE_autumn__', pos: 'center 48%' },
      { id: 'winter', season: '冬', place: '初雪', src: '__SCENE_winter__', pos: 'center 46%' },
    ];

    const PREFS_KEY = 'dsh-tsinghua-ui:prefs:v2';
    const LEGACY_PREFS_KEY = 'dsh-tsinghua-ui:prefs:v1';
    const CUSTOM_BG_KEY = 'dsh-tsinghua-ui:custom-bg';

    const DEFAULT_PREFS = {
      sceneId: 'auto',     // 'auto' | 'none' | 'custom' | scene.id
      veil: 30,            // 0..95 (%)
      blur: 0,             // 0..24 (px)
      surfaceAlpha: 30,    // 15..95 (%)
      rotate: '15m',       // 'off' | '15m' | '1h' | 'daily'
      serifBody: true,
      glass: true,
      seasonFx: true,      // seasonal ambience tied to the active campus scene
    };

    const ROTATE_MS = { off: 0, '15m': 15 * 60 * 1000, '1h': 60 * 60 * 1000, daily: 0 };

    function clamp(num, min, max, fallback) {
      const n = Number(num);
      return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
    }

    /** Current season index: spring=0, summer=1, autumn=2, winter=3. */
    function seasonIndex() {
      const month = new Date().getMonth() + 1;
      if (month >= 3 && month <= 5) return 0;
      if (month >= 6 && month <= 8) return 1;
      if (month >= 9 && month <= 11) return 2;
      return 3;
    }

    function loadCustomBg() {
      try {
        const val = localStorage.getItem(CUSTOM_BG_KEY);
        return val && val.startsWith('data:image/') ? val : '';
      } catch (e) {
        return '';
      }
    }

    function saveCustomBg(dataUrl) {
      if (!dataUrl) {
        try { localStorage.removeItem(CUSTOM_BG_KEY); } catch (e) {}
        return true;
      }
      try {
        localStorage.setItem(CUSTOM_BG_KEY, dataUrl);
        return true;
      } catch (e) {
        return false;
      }
    }

    function normalizePrefs(raw) {
      return {
        sceneId: typeof raw.sceneId === 'string' ? raw.sceneId : DEFAULT_PREFS.sceneId,
        veil: clamp(raw.veil, 0, 95, DEFAULT_PREFS.veil),
        blur: clamp(raw.blur, 0, 24, DEFAULT_PREFS.blur),
        surfaceAlpha: clamp(raw.surfaceAlpha, 15, 95, DEFAULT_PREFS.surfaceAlpha),
        rotate: raw.rotate in ROTATE_MS ? raw.rotate : DEFAULT_PREFS.rotate,
        serifBody: typeof raw.serifBody === 'boolean' ? raw.serifBody : DEFAULT_PREFS.serifBody,
        glass: typeof raw.glass === 'boolean' ? raw.glass : DEFAULT_PREFS.glass,
        seasonFx: typeof raw.seasonFx === 'boolean' ? raw.seasonFx : DEFAULT_PREFS.seasonFx,
      };
    }

    function loadPrefs() {
      try {
        let raw = JSON.parse(localStorage.getItem(PREFS_KEY) || 'null');
        if ((!raw || typeof raw !== 'object') && localStorage.getItem(LEGACY_PREFS_KEY)) {
          // v1 → v2: the scene ids and default grading changed, so return to
          // season-driven scenery; keep only non-default personal settings.
          const legacy = JSON.parse(localStorage.getItem(LEGACY_PREFS_KEY) || 'null');
          if (legacy && typeof legacy === 'object') {
            raw = {
              ...DEFAULT_PREFS,
              ...legacy,
              sceneId: 'auto',
              veil: legacy.veil === 42 ? DEFAULT_PREFS.veil : legacy.veil,
              surfaceAlpha: legacy.surfaceAlpha === 42 ? DEFAULT_PREFS.surfaceAlpha : legacy.surfaceAlpha,
            };
            const migrated = normalizePrefs(raw);
            try { localStorage.setItem(PREFS_KEY, JSON.stringify(migrated)); } catch (e) {}
            return migrated;
          }
        }
        if (raw && typeof raw === 'object') return normalizePrefs(raw);
      } catch (e) {}
      return { ...DEFAULT_PREFS };
    }

    let prefs = loadPrefs();
    let customBg = loadCustomBg();
    let autoSceneIndex = seasonIndex();
    let panelOpen = false;
    const subscribers = new Set();

    /**
     * Claude-like serif stack. DSH's ui-theme service owns the interface and
     * body font preference, so writing it through `setFontFamily('text', ...)`
     * makes the whole app read as one typeface instead of only the messages.
     */
    const CLAUDE_TEXT_FONT =
      '"Noto Serif SC", "Source Han Serif SC", "Noto Serif CJK SC", "Source Han Serif CN", "Songti SC", "STSong", "Georgia", "SimSun", serif';

    function currentThemeTextFont() {
      try {
        const snapshot = themeRuntime && typeof themeRuntime.getTheme === 'function'
          ? themeRuntime.getTheme()
          : null;
        return snapshot && snapshot.fontFamilies ? snapshot.fontFamilies.text || '' : '';
      } catch (error) {
        return '';
      }
    }

    function writeThemeTextFont(value) {
      if (!themeRuntime || typeof themeRuntime.setFontFamily !== 'function') return;
      try {
        themeRuntime.setFontFamily('text', value);
      } catch (error) {
        console.error(TAG, 'theme text font', error);
      }
    }

    /** Apply the default serif when requested. `force` is for explicit user actions. */
    function syncThemeTextFont(force) {
      if (!fontSyncActive || !prefs.serifBody) return;
      const current = currentThemeTextFont();
      if (current === CLAUDE_TEXT_FONT) return;
      if (force || current === '') writeThemeTextFont(CLAUDE_TEXT_FONT);
    }

    function releaseThemeTextFont() {
      if (currentThemeTextFont() === CLAUDE_TEXT_FONT) writeThemeTextFont('');
    }

    function notify() {
      subscribers.forEach((fn) => fn());
    }

    function persistPrefs() {
      try {
        localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
      } catch (e) {}
    }

    function resolveActiveScene() {
      if (prefs.sceneId === 'none') return { id: 'none', place: '纯色宣纸', src: '', pos: 'center' };
      if (prefs.sceneId === 'custom' && customBg) {
        return { id: 'custom', place: '自定义背景', src: customBg, pos: 'center center' };
      }
      if (prefs.sceneId !== 'auto') {
        const found = SCENES.find((s) => s.id === prefs.sceneId);
        if (found) return found;
      }
      return SCENES[autoSceneIndex % SCENES.length];
    }

    function sceneLabel(scene) {
      return scene.season ? `${scene.season} · ${scene.place}` : scene.place;
    }

    const FX_SEASONS = ['spring', 'summer', 'autumn', 'winter'];

    function fxRandom(seed) {
      let state = seed >>> 0;
      return function next() {
        state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
        return state / 4294967296;
      };
    }

    function fillSeasonFx(fx, seasonId) {
      const rnd = fxRandom(0x51ed270b + FX_SEASONS.indexOf(seasonId) * 982451653);
      const config = {
        spring: { count: 14, minW: 8, maxW: 15, ratio: 1.25, minDur: 17, maxDur: 30, dx: 9, minRot: 140, maxRot: 320, minOp: 0.40, maxOp: 0.75 },
        summer: { count: 10, minW: 4, maxW: 8, ratio: 1, minDur: 9, maxDur: 18, dx: 4.5, minRot: 0, maxRot: 0, minOp: 0.32, maxOp: 0.68 },
        autumn: { count: 14, minW: 10, maxW: 18, ratio: 1.05, minDur: 14, maxDur: 27, dx: 10, minRot: 180, maxRot: 400, minOp: 0.45, maxOp: 0.78 },
        winter: { count: 24, minW: 2.2, maxW: 5, ratio: 1, minDur: 16, maxDur: 36, dx: 5.5, minRot: 0, maxRot: 0, minOp: 0.50, maxOp: 0.90 },
      }[seasonId];
      if (!config) return;
      while (fx.firstChild) fx.removeChild(fx.firstChild);
      fx.className = 'qh-fx qh-fx-' + seasonId;
      for (let i = 0; i < config.count; i += 1) {
        const piece = document.createElement('span');
        piece.className = 'qh-fx-piece';
        const duration = config.minDur + rnd() * (config.maxDur - config.minDur);
        const width = config.minW + rnd() * (config.maxW - config.minW);
        piece.style.setProperty('--x', (((i + 0.15 + rnd() * 0.7) / config.count) * 100).toFixed(2) + '%');
        piece.style.setProperty('--delay', (-duration * (0.12 + rnd() * 0.88)).toFixed(1) + 's');
        piece.style.setProperty('--dur', duration.toFixed(1) + 's');
        piece.style.setProperty('--w', width.toFixed(1) + 'px');
        piece.style.setProperty('--h', (width * config.ratio).toFixed(1) + 'px');
        piece.style.setProperty('--dx', ((rnd() * 2 - 1) * config.dx).toFixed(1) + 'vw');
        piece.style.setProperty('--rot', (config.minRot + rnd() * (config.maxRot - config.minRot)).toFixed(0) + 'deg');
        piece.style.setProperty('--op', (config.minOp + rnd() * (config.maxOp - config.minOp)).toFixed(2));
        if (seasonId === 'summer') {
          piece.style.setProperty('--y', (24 + rnd() * 62).toFixed(1) + '%');
        }
        fx.appendChild(piece);
      }
    }

    // Dual-layer backdrop controller for smooth crossfades & independent blur
    let backdropEl = null;
    let bgLayers = [null, null];
    let activeLayerIdx = 0;
    let lastShownSrc = null;
    let fxEl = null;
    let fxSeason = null;

    function ensureBackdrop() {
      if (backdropEl && backdropEl.isConnected) {
        if (!fxEl) fxEl = backdropEl.querySelector('.qh-fx');
        return;
      }
      const wrap = document.createElement('div');
      wrap.className = 'qh-backdrop';
      wrap.setAttribute('aria-hidden', 'true');
      const l0 = document.createElement('div');
      l0.className = 'qh-bg-layer';
      const l1 = document.createElement('div');
      l1.className = 'qh-bg-layer';
      const veil = document.createElement('div');
      veil.className = 'qh-bg-veil';
      const fx = document.createElement('div');
      fx.className = 'qh-fx';
      fx.setAttribute('aria-hidden', 'true');
      wrap.append(l0, l1, veil, fx);
      document.body.prepend(wrap);
      backdropEl = wrap;
      bgLayers = [l0, l1];
      activeLayerIdx = 0;
      lastShownSrc = null;
      fxEl = fx;
      fxSeason = null;
    }

    function removeBackdrop() {
      if (backdropEl) {
        backdropEl.remove();
        backdropEl = null;
        bgLayers = [null, null];
        lastShownSrc = null;
        fxEl = null;
        fxSeason = null;
      }
    }

    function updateSeasonFx(scene) {
      if (!fxEl) return;
      const reduceMotion = typeof window !== 'undefined'
        && typeof window.matchMedia === 'function'
        && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const seasonId = prefs.seasonFx && !reduceMotion && scene && FX_SEASONS.includes(scene.id)
        ? scene.id
        : '';
      if (!seasonId) {
        if (fxEl.childElementCount) fxEl.textContent = '';
        fxEl.className = 'qh-fx';
        fxSeason = null;
        return;
      }
      if (fxSeason === seasonId && fxEl.childElementCount) return;
      fillSeasonFx(fxEl, seasonId);
      fxSeason = seasonId;
    }

    function applyVisuals() {
      const body = document.body;
      if (!body) return;
      ensureBackdrop();

      const dark = body.hasAttribute('data-ds-dark-theme');

      // Typography flags
      if (prefs.serifBody) body.setAttribute('data-qh-serif-body', '');
      else body.removeAttribute('data-qh-serif-body');

      // Frosted glass panels
      if (prefs.glass) body.setAttribute('data-qh-glass', '');
      else body.removeAttribute('data-qh-glass');

      // Blur & anti-edge-bleed scale
      const blurPx = clamp(prefs.blur, 0, 24, 0);
      body.style.setProperty('--qh-blur', `${blurPx}px`);
      body.style.setProperty('--qh-bg-scale', String((1 + blurPx * 0.0045).toFixed(3)));

      // Veil gradient opacity derived from user's veil slider (0..95%)
      const v = clamp(prefs.veil, 0, 95, 30) / 100;
      const topA = Math.max(0, v * 0.30).toFixed(3);
      const midA = Math.min(0.92, v * 0.55).toFixed(3);
      const botA = Math.min(0.96, Math.max(v, v * 1.02 + 0.16)).toFixed(3);
      body.style.setProperty('--qh-veil-top', topA);
      body.style.setProperty('--qh-veil-mid', midA);
      body.style.setProperty('--qh-veil-bot', botA);

      // Surface opacity for main canvas & sidebar
      const sa = clamp(prefs.surfaceAlpha, 15, 95, 30) / 100;
      const sideA = Math.min(0.96, sa + 0.06).toFixed(2);
      const baseRgb = dark ? '18, 14, 24' : '247, 241, 252';
      const sideRgb = dark ? '12, 9, 17' : '243, 236, 249';
      body.style.setProperty('--dsw-alias-bg-base', `rgba(${baseRgb}, ${sa.toFixed(2)})`);
      body.style.setProperty('--dsw-specific-sidebar-fill', `rgba(${sideRgb}, ${sideA})`);

      // Crossfade campus photo layer
      const scene = resolveActiveScene();
      if (!scene.src) {
        bgLayers[0].classList.remove('is-visible');
        bgLayers[1].classList.remove('is-visible');
        lastShownSrc = '';
      } else if (scene.src !== lastShownSrc) {
        const nextIdx = activeLayerIdx === 0 ? 1 : 0;
        const nextLayer = bgLayers[nextIdx];
        const prevLayer = bgLayers[activeLayerIdx];
        nextLayer.style.backgroundImage = `url("${scene.src}")`;
        nextLayer.style.backgroundPosition = scene.pos || 'center center';
        // Force style flush so opacity transition always plays cleanly
        void nextLayer.offsetWidth;
        nextLayer.classList.add('is-visible');
        prevLayer.classList.remove('is-visible');
        activeLayerIdx = nextIdx;
        lastShownSrc = scene.src;
      }

      updateSeasonFx(scene);
    }

    let rotateTimer = null;
    function syncRotateTimer() {
      if (rotateTimer) {
        clearTimeout(rotateTimer);
        rotateTimer = null;
      }
      if (prefs.sceneId === 'none' || prefs.sceneId === 'custom') return;
      if (prefs.rotate === 'daily') {
        const now = new Date();
        const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 5);
        rotateTimer = setTimeout(() => cycleScene(1), Math.max(1000, next.getTime() - now.getTime()));
        return;
      }
      const ms = ROTATE_MS[prefs.rotate] || 0;
      if (ms > 0) {
        rotateTimer = setTimeout(() => cycleScene(1), ms);
      }
    }

    function updatePrefs(patch, options = {}) {
      prefs = { ...prefs, ...patch };
      persistPrefs();
      applyVisuals();
      if (Object.prototype.hasOwnProperty.call(patch, 'serifBody')) {
        if (prefs.serifBody) {
          if (options.forceFont) syncThemeTextFont(true);
          else syncThemeTextFont(false);
        } else {
          releaseThemeTextFont();
        }
      }
      syncRotateTimer();
      notify();
    }

    function cycleScene(delta = 1) {
      const cur = resolveActiveScene();
      const idx = SCENES.findIndex((s) => s.id === cur.id);
      const nextIdx = idx >= 0
        ? (idx + delta + SCENES.length) % SCENES.length
        : (autoSceneIndex + delta + SCENES.length) % SCENES.length;
      autoSceneIndex = nextIdx;
      updatePrefs({ sceneId: SCENES[nextIdx].id });
    }

    function setPanelOpen(next) {
      panelOpen = Boolean(next);
      notify();
    }

    function useStore() {
      const [, tick] = React.useReducer((x) => x + 1, 0);
      React.useEffect(() => {
        subscribers.add(tick);
        return () => subscribers.delete(tick);
      }, []);
      return { prefs, customBg, scene: resolveActiveScene(), panelOpen };
    }

    /** Compress an uploaded image to <=1920px so it fits cleanly in localStorage. */
    function compressImageFile(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error('读取图片失败'));
        reader.onload = () => {
          const img = new Image();
          img.onerror = () => reject(new Error('图片格式不受支持'));
          img.onload = () => {
            const maxDim = 1920;
            let w = img.naturalWidth || img.width;
            let hgt = img.naturalHeight || img.height;
            if (w > maxDim || hgt > maxDim) {
              const ratio = Math.min(maxDim / w, maxDim / hgt);
              w = Math.round(w * ratio);
              hgt = Math.round(hgt * ratio);
            }
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = hgt;
            const c2d = canvas.getContext('2d');
            c2d.drawImage(img, 0, 0, w, hgt);
            let out = canvas.toDataURL('image/webp', 0.84);
            if (!out.startsWith('data:image/webp')) {
              out = canvas.toDataURL('image/jpeg', 0.84);
            }
            resolve(out);
          };
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
      });
    }

    function SlidersIcon(size = 15) {
      return h(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.8,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': 'true',
        },
        h('line', { x1: 4, y1: 21, x2: 4, y2: 14 }),
        h('line', { x1: 4, y1: 10, x2: 4, y2: 3 }),
        h('line', { x1: 12, y1: 21, x2: 12, y2: 12 }),
        h('line', { x1: 12, y1: 8, x2: 12, y2: 3 }),
        h('line', { x1: 20, y1: 21, x2: 20, y2: 16 }),
        h('line', { x1: 20, y1: 12, x2: 20, y2: 3 }),
        h('line', { x1: 1, y1: 14, x2: 7, y2: 14 }),
        h('line', { x1: 9, y1: 8, x2: 15, y2: 8 }),
        h('line', { x1: 17, y1: 16, x2: 23, y2: 16 })
      );
    }

    function CloseIcon({ size = 14 } = {}) {
      return h(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.7,
          strokeLinecap: 'round',
          'aria-hidden': 'true',
        },
        h('path', { d: 'M6 6l12 12M18 6L6 18' })
      );
    }

    function UploadIcon({ size = 13 } = {}) {
      return h(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.7,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': 'true',
        },
        h('path', { d: 'M12 16V5' }),
        h('path', { d: 'M7.5 9.5 12 5l4.5 4.5' }),
        h('path', { d: 'M4.5 19.5h15' })
      );
    }

    /** Tsinghua University emblem mark; `size`/`className` come from the owner. */
    function SealMark(props) {
      const given = props && typeof props.size === 'number' && props.size > 0 ? props.size : 24;
      const className = 'qh-seal' + (props && props.className ? ' ' + props.className : '');
      return h(
        'span',
        { className, style: { width: given, height: given }, 'aria-hidden': 'true' },
        h('img', {
          className: 'qh-seal-img',
          src: SEAL_SRC,
          alt: '',
          width: given,
          height: given,
          draggable: 'false',
        })
      );
    }

    /** The university name beside the sidebar emblem. */
    function BrandName() {
      return h(
        'span',
        { className: 'qh-brand' },
        h('span', { className: 'qh-wordmark', role: 'img', 'aria-label': '清华大学' })
      );
    }

    /** Blank-session title page: official lockup, motto, and scene pill. */
    function HeroTitle() {
      const { scene } = useStore();
      return h(
        'span',
        { className: 'qh-hero' },
        h('span', { className: 'qh-lockup', role: 'img', 'aria-label': '清华大学 Tsinghua University' }),
        h(
          'span',
          { className: 'qh-hero-motto', 'aria-label': '校训：自强不息，厚德载物' },
          h('i', { className: 'qh-rule' }),
          h('span', null, '自强不息'),
          h('i', { className: 'qh-dot' }),
          h('span', null, '厚德载物'),
          h('i', { className: 'qh-rule' })
        ),
        h(
          'span',
          { className: 'qh-scene-bar' },
          h(
            'button',
            {
              type: 'button',
              className: 'qh-scene',
              title: '切换下一处校景',
              onClick: (event) => {
                event.stopPropagation();
                cycleScene(1);
              },
            },
            h('span', { className: 'qh-scene-dot' }),
            '今日校景 · ',
            h('b', null, scene.place)
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'qh-scene-tune',
              title: '自定义背景与外观',
              'aria-label': '自定义背景与外观',
              onClick: (event) => {
                event.stopPropagation();
                setPanelOpen(!panelOpen);
              },
            },
            SlidersIcon(13)
          )
        )
      );
    }

    /** A one-pixel purple rule across the top of the window. */
    function TopLine() {
      return h('div', { className: 'qh-topline', 'aria-hidden': 'true' });
    }

    /** Floating Appearance Studio (bottom-right subtle trigger + popover panel). */
    function AppearanceStudio() {
      const { prefs: p, customBg: bg, scene, panelOpen: open } = useStore();
      const [errMsg, setErrMsg] = React.useState('');
      const rootRef = React.useRef(null);
      const fileRef = React.useRef(null);

      React.useEffect(() => {
        if (!open) return;
        const onKey = (e) => { if (e.key === 'Escape') setPanelOpen(false); };
        const onClickOutside = (e) => {
          if (rootRef.current && !rootRef.current.contains(e.target)) {
            if (e.target && e.target.closest && e.target.closest('.qh-scene-tune')) return;
            setPanelOpen(false);
          }
        };
        document.addEventListener('keydown', onKey);
        document.addEventListener('pointerdown', onClickOutside);
        return () => {
          document.removeEventListener('keydown', onKey);
          document.removeEventListener('pointerdown', onClickOutside);
        };
      }, [open]);

      const onFileChange = async (e) => {
        const file = e.target.files && e.target.files[0];
        e.target.value = '';
        if (!file) return;
        setErrMsg('');
        try {
          const dataUrl = await compressImageFile(file);
          if (!saveCustomBg(dataUrl)) {
            setErrMsg('图片体积过大，请选择更小的图片');
            return;
          }
          customBg = dataUrl;
          updatePrefs({ sceneId: 'custom' });
        } catch (err) {
          setErrMsg(err && err.message ? err.message : '导入图片失败');
        }
      };

      const onClearCustom = () => {
        setErrMsg('');
        saveCustomBg('');
        customBg = '';
        if (p.sceneId === 'custom') updatePrefs({ sceneId: 'auto' });
        else notify();
      };

      const themeOpts = [
        { id: 'light', label: '浅色' },
        { id: 'dark', label: '深色' },
        { id: 'system', label: '跟随系统' },
      ];
      const themePref = themeRuntime && typeof themeRuntime.getTheme === 'function'
        ? themeRuntime.getTheme().preference
        : 'system';
      const setThemeMode = (id) => {
        if (!themeRuntime || typeof themeRuntime.setTheme !== 'function') return;
        try {
          themeRuntime.setTheme(id);
        } catch (error) {
          console.error(TAG, 'theme switch', error);
        }
      };

      const onReset = () => {
        setErrMsg('');
        updatePrefs({ ...DEFAULT_PREFS });
        setThemeMode('system');
      };

      const rotateOpts = [
        { id: 'off', label: '关闭' },
        { id: '15m', label: '15分' },
        { id: '1h', label: '1小时' },
        { id: 'daily', label: '每日' },
      ];

      return h(
        'div',
        { className: 'qh-studio-root', ref: rootRef },
        open
          ? h(
              'div',
              { className: 'qh-panel', role: 'dialog', 'aria-label': '清华园外观设置' },
              h(
                'div',
                { className: 'qh-panel-head' },
                h(
                  'span',
                  { className: 'qh-panel-title' },
                  h(SealMark, { size: 20 }),
                  '清华园 · 四时'
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'qh-panel-close',
                    'aria-label': '关闭',
                    onClick: () => setPanelOpen(false),
                  },
                  h(CloseIcon, { size: 14 })
                )
              ),

              h(
                'div',
                { className: 'qh-panel-body' },
                // Section 0: Light / dark theme preference
                h(
                  'div',
                  { className: 'qh-sec' },
                  h('div', { className: 'qh-sec-label' }, h('span', null, '明暗模式')),
                  h(
                    'div',
                    { className: 'qh-seg' },
                    themeOpts.map((opt) =>
                      h(
                        'button',
                        {
                          key: opt.id,
                          type: 'button',
                          className: 'qh-seg-btn' + (themePref === opt.id ? ' is-active' : ''),
                          'aria-pressed': themePref === opt.id,
                          onClick: () => setThemeMode(opt.id),
                        },
                        opt.label
                      )
                    )
                  )
                ),
                // Section 1: Campus Scene Gallery + Custom Upload
                h(
                  'div',
                  { className: 'qh-sec' },
                h('div', { className: 'qh-sec-label' }, h('span', null, '四时校景'), h('span', { className: 'qh-sec-value' }, sceneLabel(scene))),
                h(
                  'div',
                  { className: 'qh-scene-grid' },
                  SCENES.map((s) =>
                    h(
                      'button',
                      {
                        key: s.id,
                        type: 'button',
                        className: 'qh-thumb' + (scene.id === s.id ? ' is-active' : ''),
                        style: { '--qh-thumb': `url("${s.src}")`, '--qh-thumb-pos': s.pos },
                        onClick: () => updatePrefs({ sceneId: s.id }),
                        'aria-pressed': scene.id === s.id,
                      },
                      h('span', { className: 'qh-thumb-img' }),
                      h('span', { className: 'qh-thumb-name' }, sceneLabel(s))
                    )
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'qh-thumb qh-thumb-solid' + (p.sceneId === 'none' ? ' is-active' : ''),
                      onClick: () => updatePrefs({ sceneId: 'none' }),
                      'aria-pressed': p.sceneId === 'none',
                    },
                    h('span', { className: 'qh-thumb-name' }, '纯色宣纸')
                  )
                ),
                h(
                  'label',
                  { className: 'qh-switch-row', title: '春花瓣、夏光点、秋银杏、冬雪' },
                  h('span', null, '季节特效'),
                  h('input', {
                    type: 'checkbox',
                    className: 'qh-switch-input',
                    checked: p.seasonFx,
                    onChange: (e) => updatePrefs({ seasonFx: e.target.checked }),
                  }),
                  h('span', { className: 'qh-toggle', 'aria-hidden': 'true' })
                ),
                h(
                  'div',
                  { className: 'qh-upload-row' },
                  h('input', {
                    ref: fileRef,
                    type: 'file',
                    accept: 'image/*',
                    style: { display: 'none' },
                    onChange: onFileChange,
                  }),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'qh-btn qh-btn-dashed qh-btn-grow',
                      onClick: () => fileRef.current && fileRef.current.click(),
                    },
                    h(UploadIcon, { size: 13 }),
                    bg ? '更换自定义背景' : '上传自定义背景'
                  ),
                  bg
                    ? h(
                        'button',
                        {
                          type: 'button',
                          className: 'qh-btn' + (p.sceneId === 'custom' ? ' is-active' : ''),
                          onClick: () => updatePrefs({ sceneId: 'custom' }),
                        },
                        p.sceneId === 'custom' ? '使用中' : '启用'
                      )
                    : null,
                  bg
                    ? h(
                        'button',
                        { type: 'button', className: 'qh-btn qh-btn-ghost', onClick: onClearCustom },
                        '清除'
                      )
                    : null
                ),
                errMsg ? h('div', { className: 'qh-error' }, errMsg) : null
              ),

              // Section 2: Optical Sliders
              h(
                'div',
                { className: 'qh-sec' },
                h('div', { className: 'qh-sec-label' }, h('span', null, '背景与通透')),
                h(
                  'div',
                  { className: 'qh-slider-row' },
                  h(
                    'div',
                    { className: 'qh-slider-top' },
                    h('span', null, '背景遮罩'),
                    h('span', { className: 'qh-slider-val' }, `${p.veil}%`)
                  ),
                  h('input', {
                    type: 'range',
                    className: 'qh-range',
                    min: 0,
                    max: 95,
                    step: 1,
                    value: p.veil,
                    style: { '--qh-fill': `${(p.veil / 95) * 100}%` },
                    onChange: (e) => updatePrefs({ veil: Number(e.target.value) }),
                  })
                ),
                h(
                  'div',
                  { className: 'qh-slider-row' },
                  h(
                    'div',
                    { className: 'qh-slider-top' },
                    h('span', null, '背景模糊'),
                    h('span', { className: 'qh-slider-val' }, `${p.blur} px`)
                  ),
                  h('input', {
                    type: 'range',
                    className: 'qh-range',
                    min: 0,
                    max: 24,
                    step: 1,
                    value: p.blur,
                    style: { '--qh-fill': `${(p.blur / 24) * 100}%` },
                    onChange: (e) => updatePrefs({ blur: Number(e.target.value) }),
                  })
                ),
                h(
                  'div',
                  { className: 'qh-slider-row' },
                  h(
                    'div',
                    { className: 'qh-slider-top' },
                    h('span', null, '界面不透明度'),
                    h('span', { className: 'qh-slider-val' }, `${p.surfaceAlpha}%`)
                  ),
                  h('input', {
                    type: 'range',
                    className: 'qh-range',
                    min: 15,
                    max: 95,
                    step: 1,
                    value: p.surfaceAlpha,
                    style: { '--qh-fill': `${((p.surfaceAlpha - 15) / 80) * 100}%` },
                    onChange: (e) => updatePrefs({ surfaceAlpha: Number(e.target.value) }),
                  })
                ),
                h(
                  'label',
                  { className: 'qh-switch-row' },
                  h('span', null, '磨砂玻璃面板'),
                  h('input', {
                    type: 'checkbox',
                    className: 'qh-switch-input',
                    checked: p.glass,
                    onChange: (e) => updatePrefs({ glass: e.target.checked }),
                  }),
                  h('span', { className: 'qh-toggle', 'aria-hidden': 'true' })
                )
              ),

              // Section 3: Rotation & Reading Font

              h(
                'div',
                { className: 'qh-sec' },
                h('div', { className: 'qh-sec-label' }, h('span', null, '自动换景')),
                h(
                  'div',
                  { className: 'qh-seg' },
                  rotateOpts.map((opt) =>
                    h(
                      'button',
                      {
                        key: opt.id,
                        type: 'button',
                        className: 'qh-seg-btn' + (p.rotate === opt.id ? ' is-active' : ''),
                        'aria-pressed': p.rotate === opt.id,
                        onClick: () => updatePrefs({ rotate: opt.id }),
                      },
                      opt.label
                    )
                  )
                )
              ),

              h(
                'label',
                { className: 'qh-switch-row' },
                h('span', null, '思源宋体界面与正文'),
                h('input', {
                  type: 'checkbox',
                  className: 'qh-switch-input',
                  checked: p.serifBody,
                  onChange: (e) => updatePrefs(
                    { serifBody: e.target.checked },
                    { forceFont: e.target.checked }
                  ),
                }),
                h('span', { className: 'qh-toggle', 'aria-hidden': 'true' })
              )
              ),

              h(
                'div',
                { className: 'qh-panel-foot' },
                h('span', null, 'v1.4.1'),
                h(
                  'button',
                  { type: 'button', className: 'qh-btn qh-btn-ghost', onClick: onReset },
                  '恢复默认'
                )
              )
            )
          : null,
        h(
          'button',
          {
            type: 'button',
            className: 'qh-fab' + (open ? ' is-open' : ''),
            title: '清华园外观设置',
            'aria-label': '清华园外观设置',
            'aria-expanded': open,
            onClick: () => setPanelOpen(!open),
          },
          SlidersIcon(15)
        )
      );
    }

    /** Keep one independently-failing surface from taking the palette down. */
    function guarded(label, run) {
      try {
        return run();
      } catch (error) {
        console.error(TAG, label, error);
        return () => {};
      }
    }

    return {
      inject: ['slots', 'theme'],
      apply(ctx) {
        themeRuntime = ctx.theme || null;
        fontSyncActive = true;
        ctx.effect(
          () => guarded('palette layer', () => ctx.theme.overrideTokens('dsh-tsinghua-ui', TOKENS)),
          'tsinghua-ui: palette layer'
        );
        ctx.effect(
          () => ctx.on('theme/change', () => {
            syncThemeTextFont(false);
            notify();
          }),
          'tsinghua-ui: theme preference'
        );
        syncThemeTextFont(false);

        ctx.effect(() => {
          const sheet = document.createElement('style');
          sheet.setAttribute('data-dsh-tsinghua-ui', '');
          sheet.textContent = THEME_CSS + DETAIL_CSS;
          document.head.appendChild(sheet);
          return () => sheet.remove();
        }, 'tsinghua-ui: stylesheet');

        ctx.effect(() => {
          applyVisuals();
          syncRotateTimer();
          const observer = new MutationObserver(() => applyVisuals());
          observer.observe(document.body, {
            attributes: true,
            attributeFilter: ['data-ds-dark-theme'],
          });
          return () => {
            observer.disconnect();
            if (rotateTimer) {
              clearTimeout(rotateTimer);
              rotateTimer = null;
            }
            removeBackdrop();
            fontSyncActive = false;
            releaseThemeTextFont();
            document.body.removeAttribute('data-qh-serif-body');
            document.body.removeAttribute('data-qh-glass');
            [
              '--qh-blur',
              '--qh-bg-scale',
              '--qh-veil-top',
              '--qh-veil-mid',
              '--qh-veil-bot',
              '--dsw-alias-bg-base',
              '--dsw-specific-sidebar-fill',
            ].forEach((k) => document.body.style.removeProperty(k));
          };
        }, 'tsinghua-ui: campus backdrop & preferences');

        function seat(name, component) {
          try {
            return ctx.slots.register({ name, priority: -1 }, component);
          } catch (error) {
            return ctx.slots.register({ name }, component);
          }
        }

        guarded('sidebar emblem', () =>
          ctx.slots.inject('sidebar.brand.mark', () => seat('sidebar.brand.mark', SealMark))
        );

        guarded('sidebar name', () =>
          ctx.slots.inject('sidebar.brand.name', () => seat('sidebar.brand.name', BrandName))
        );

        guarded('hero title page', () =>
          ctx.slots.inject('conversation.hero.brand.mark', () =>
            seat('conversation.hero.brand.mark', HeroTitle)
          )
        );

        guarded('top hairline', () =>
          ctx.slots.inject('shell.overlay', () =>
            ctx.slots.register({ name: 'shell.overlay', id: 'tsinghua-topline', order: 1 }, TopLine)
          )
        );

        guarded('appearance studio', () =>
          ctx.slots.inject('shell.overlay', () =>
            ctx.slots.register(
              { name: 'shell.overlay', id: 'tsinghua-studio', order: 2 },
              AppearanceStudio
            )
          )
        );
      },
    };
  },
});

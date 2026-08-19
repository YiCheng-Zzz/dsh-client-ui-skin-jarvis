window.__ModuleLoader__.load({
	id: "@linxin666/dsh-client-ui-skin-jarvis",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });

		//#region jarvis palette + chrome CSS
		const css = `
/* ===== Jarvis static scale (blue ramp) ===== */
body[data-dsh-jarvis]{
  --dsw-static-neutral-bluish-00: rgb(234,246,255);
  --dsw-static-neutral-bluish-50: rgb(10,21,38);
  --dsw-static-neutral-bluish-60: rgb(11,23,42);
  --dsw-static-neutral-bluish-75: rgb(13,27,48);
  --dsw-static-neutral-bluish-100: rgb(16,31,56);
  --dsw-static-neutral-bluish-150: rgb(18,36,65);
  --dsw-static-neutral-bluish-200: rgb(22,43,78);
  --dsw-static-neutral-bluish-300: rgb(31,58,102);
  --dsw-static-neutral-bluish-400: rgb(61,92,136);
  --dsw-static-neutral-bluish-500: rgb(87,120,159);
  --dsw-static-neutral-bluish-600: rgb(110,141,176);
  --dsw-static-neutral-bluish-700: rgb(143,169,198);
  --dsw-static-neutral-bluish-750: rgb(157,184,210);
  --dsw-static-neutral-bluish-800: rgb(179,201,222);
  --dsw-static-neutral-bluish-850: rgb(198,216,234);
  --dsw-static-neutral-bluish-875: rgb(216,229,242);
  --dsw-static-neutral-bluish-900: rgb(229,238,248);
  --dsw-static-neutral-bluish-950: rgb(238,245,252);
  --dsw-static-neutral-bluish-1000: rgb(242,248,253);
  --dsw-static-blue-50: rgb(232,249,255);
  --dsw-static-blue-50p: rgb(223,242,255);
  --dsw-static-blue-75: rgb(217,244,255);
  --dsw-static-blue-100: rgb(198,236,255);
  --dsw-static-blue-300: rgb(130,220,255);
  --dsw-static-blue-400: rgb(77,200,255);
  --dsw-static-blue-450: rgb(43,183,255);
  --dsw-static-blue-500: rgb(0,169,240);
  --dsw-static-blue-600: rgb(0,143,206);
  --dsw-static-blue-800: rgb(0,100,155);
  --dsw-static-blue-900: rgb(0,58,99);
  --dsw-static-blue-950: rgb(10,35,64);
  --dsw-static-deepseek-50: rgb(230,250,255);
  --dsw-static-deepseek-100: rgb(200,241,255);
  --dsw-static-deepseek-200: rgb(165,232,255);
  --dsw-static-deepseek-300: rgb(122,220,255);
  --dsw-static-deepseek-400: rgb(51,201,255);
  --dsw-static-deepseek-450: rgb(10,185,255);
  --dsw-static-deepseek-500: rgb(0,212,255);
  --dsw-static-deepseek-600: rgb(0,166,204);
  --dsw-static-deepseek-700-delete: rgb(0,128,160);
  --dsw-static-deepseek-800: rgb(10,74,102);
  --dsw-static-deepseek-900: rgb(10,53,80);
  --dsw-static-green-100: rgb(217,251,242);
  --dsw-static-green-400: rgb(62,230,200);
  --dsw-static-green-500: rgb(47,212,180);
  --dsw-static-green-900: rgb(10,47,42);
  --dsw-static-red-50: rgb(43,20,27);
  --dsw-static-red-100: rgb(65,28,38);
  --dsw-static-red-400: rgb(255,143,160);
  --dsw-static-red-500: rgb(255,107,128);
  --dsw-static-red-600: rgb(255,77,102);
  --dsw-static-red-900: rgb(43,13,21);
  --dsw-static-amber-100: rgb(58,48,24);
  --dsw-static-amber-400: rgb(255,209,102);
  --dsw-static-amber-500: rgb(255,197,61);
  --dsw-static-amber-600: rgb(230,165,35);
  --dsw-static-amber-900: rgb(46,35,16);
}

/* ===== Jarvis alias layer (identical for both color schemes) ===== */
body[data-dsh-jarvis],
body[data-dsh-jarvis][data-ds-dark-theme]{
  color-scheme: dark;
  --dsw-alias-bg-base: #050a14;
  --dsw-alias-bg-layer-1: #0a1526;
  --dsw-alias-bg-layer-2: #0d1c31;
  --dsw-alias-bg-layer-3: #10223c;
  --dsw-alias-bg-overlay: #142a4a;
  --dsw-alias-bg-module-platform: #0b1729;
  --dsw-alias-bg-multi-select: #0d1c31;
  --dsw-alias-bg-skeleton: rgba(0,212,255,.06);
  --dsw-alias-bg-mask-1: rgba(3,8,16,.55);
  --dsw-alias-bg-mask-2: rgba(3,8,16,.28);
  --dsw-alias-bg-mask-3: rgba(3,8,16,.68);
  --dsw-alias-bg-mask-photo: rgba(3,8,16,.88);
  --dsw-alias-bg-mask-drop: rgba(8,16,32,.7);
  --dsw-alias-border-l1: rgba(0,212,255,.10);
  --dsw-alias-border-l2: rgba(0,212,255,.18);
  --dsw-alias-border-l2-darkmode-thin: rgba(0,212,255,.14);
  --dsw-alias-border-l3: rgba(0,212,255,.30);
  --dsw-alias-border-l4: rgba(0,212,255,.45);
  --dsw-alias-border-inverted: rgba(0,212,255,.08);
  --dsw-alias-border-inverted2: rgba(0,212,255,.12);
  --dsw-alias-brand-primary: #00d4ff;
  --dsw-alias-brand-primary-invert: #03121f;
  --dsw-alias-brand-primary-new-colorprimary-new-color: #00d4ff;
  --dsw-alias-brand-text: #9be9ff;
  --dsw-alias-button-primary-fill: #00c8f0;
  --dsw-alias-button-primary-hover: #33dcff;
  --dsw-alias-button-primary-dimmed: #0e2c40;
  --dsw-alias-button-info-fill: #00a8d6;
  --dsw-alias-button-info-hover: #00c8f0;
  --dsw-alias-button-contrast-fill: #0e2138;
  --dsw-alias-button-elevated-fill: #10243e;
  --dsw-alias-button-floating-fill: #122742;
  --dsw-alias-button-floating-hover: #17314f;
  --dsw-alias-button-ghost-active-fill: rgba(0,212,255,.12);
  --dsw-alias-button-ghost-active-hover: rgba(0,212,255,.2);
  --dsw-alias-button-ghost-active-border: rgba(0,212,255,.5);
  --dsw-alias-button-tool-bar-fill: rgba(10,26,48,.6);
  --dsw-alias-button-tool-bar-hover: rgba(13,32,58,.75);
  --dsw-alias-button-tool-bar-fill-invisible: rgba(10,26,48,.4);
  --dsw-alias-interactive-bg-hover: rgba(0,212,255,.08);
  --dsw-alias-interactive-bg-hover-accent: rgba(0,212,255,.16);
  --dsw-alias-interactive-bg-active: rgba(0,212,255,.22);
  --dsw-alias-interactive-bg-hover-solid: #123058;
  --dsw-alias-interactive-bg-hover-danger: rgba(255,100,125,.10);
  --dsw-alias-label-primary: #e2f1ff;
  --dsw-alias-label-secondary: #9db8d4;
  --dsw-alias-label-tertiary: #6e8db0;
  --dsw-alias-label-caption: #52718f;
  --dsw-alias-label-dimmed: #3d5a7d;
  --dsw-alias-label-primary-dimmed: #b9d2ea;
  --dsw-alias-label-primary-bluish: #7ce8ff;
  --dsw-alias-label-primary-foreground: #031018;
  --dsw-alias-label-primary-inverted: #03121f;
  --dsw-alias-markdown-code-block: #060d1a;
  --dsw-alias-markdown-code-block-banner: #081223;
  --dsw-alias-markdown-inline-code: rgba(0,212,255,.08);
  --dsw-alias-markdown-placeholder: #0a1a30;
  --dsw-alias-markdown-tag: #0d2038;
  --dsw-alias-markdown-citation: #132a48;
  --dsw-alias-markdown-code-segment-selected: #0e2540;
  --dsw-alias-markdown-code-segment-unselected: #0a1a30;
  --dsw-alias-scrollbar-bg-l1: rgba(0,212,255,.20);
  --dsw-alias-scrollbar-bg-l2: rgba(0,212,255,.28);
  --dsw-alias-scrollbar-hover-l1: rgba(0,212,255,.40);
  --dsw-alias-scrollbar-hover-l2: rgba(0,212,255,.52);
  --dsw-alias-state-success-primary: #3ee6c8;
  --dsw-alias-state-success-secondary: #4ff0d4;
  --dsw-alias-state-success-tertiary: rgba(62,230,200,.14);
  --dsw-alias-state-error-primary: #ff6b80;
  --dsw-alias-state-error-secondary: #ff8fa0;
  --dsw-alias-state-warn-primary: #ffd166;
  --dsw-alias-state-warn-secondary: #ffdd88;
  --dsw-alias-state-warn-label: #ffd166;
  --dsw-alias-state-warn-tertiary: rgba(255,209,102,.14);
  --dsw-alias-state-business-primary: #00d4ff;
  --dsw-alias-state-business-tertiary: rgba(0,212,255,.14);
  --dsw-alias-toast-bg: #0e2138;
  --dsw-alias-tooltip-bg: #0e2138;
  --dsw-specific-bubble: #0c1c33;
  --dsw-specific-bubble-highlight: #123052;
  --dsw-specific-input-major: #0a1728;
  --dsw-specific-login-input: #081426;
  --dsw-specific-menu: #0e1f38;
  --dsw-specific-selector: #0d1f3a;
  --dsw-specific-sidebar-fill: #071020;
  --dsw-specific-sidebar-nav-item-active: rgba(0,212,255,.10);
  --dsw-specific-sidebar-nav-item-active-accent: #00d4ff;
  --dsw-specific-sidebar-nav-item-hover: rgba(0,212,255,.06);
  --dsw-specific-tip: #0a1728;
}

/* ===== right panel (aionui) — remap its private tokens ===== */
body[data-dsh-jarvis]{
  --aion-bg-base: #050a14;
  --aion-bg-1: #0a1526;
  --aion-bg-2: #0d1c31;
  --aion-bg-3: rgba(0,212,255,.16);
  --aion-bg-4: rgba(0,212,255,.34);
  --aion-bg-hover: rgba(0,212,255,.08);
  --aion-bg-active: rgba(0,212,255,.14);
  --aion-text-primary: #e2f1ff;
  --aion-text-secondary: #9db8d4;
  --aion-text-tertiary: #6e8db0;
  --aion-text-disabled: #3d5a7d;
  --aion-primary: #00d4ff;
  --aion-success: #3ee6c8;
  --aion-warning: #ffd166;
  --aion-danger: #ff6b80;
  --aion-brand: #7ce8ff;
  --aion-aou-1: rgba(0,212,255,.05);
  --aion-aou-2: rgba(0,212,255,.10);
  --aion-aou-3: rgba(0,212,255,.16);
  --aion-aou-4: rgba(0,212,255,.26);
  --aion-aou-5: rgba(0,212,255,.38);
  --aion-aou-6: #7ce8ff;
  --aion-fill-2: rgba(0,212,255,.06);
  --aion-fill-3: rgba(0,212,255,.12);
  --aion-border-base: rgba(0,212,255,.14);
  --aion-overlay-shadow: 0 8px 24px rgba(2,8,18,.6);
}

/* ===== refined scrollbars =====
 * Engine-agnostic path first: Windows overlay (Fluent) scrollbars ignore
 * ::-webkit-scrollbar entirely but honor scrollbar-width/scrollbar-color,
 * so these are applied UNCONDITIONALLY (classic Chromium then prefers this
 * path too — its ::-webkit-scrollbar rules are discarded once
 * scrollbar-width takes a non-auto value, which is acceptable). */
html[data-dsh-jarvis], html[data-dsh-jarvis] body, html[data-dsh-jarvis] body *{
  scrollbar-width: thin;
  scrollbar-color: rgba(0,212,255,.45) transparent;
}
/* engines that accept a length */
@supports (scrollbar-width: 7px){
  html[data-dsh-jarvis], html[data-dsh-jarvis] body, html[data-dsh-jarvis] body *{ scrollbar-width: 7px; }
}
/* Classic WebKit scrollbars (browsers that still render them) */
html[data-dsh-jarvis]::-webkit-scrollbar,
html[data-dsh-jarvis] ::-webkit-scrollbar{ width: 7px; height: 7px; }
html[data-dsh-jarvis]::-webkit-scrollbar-track,
html[data-dsh-jarvis] ::-webkit-scrollbar-track{ background: transparent; }
html[data-dsh-jarvis]::-webkit-scrollbar-corner,
html[data-dsh-jarvis] ::-webkit-scrollbar-corner{ background: transparent; }
html[data-dsh-jarvis]::-webkit-scrollbar-thumb,
html[data-dsh-jarvis] ::-webkit-scrollbar-thumb{
  border-radius: 999px;
  border: 1px solid rgba(0,212,255,.18);
  background: linear-gradient(180deg, rgba(0,212,255,.38), rgba(0,140,255,.22));
  background-clip: padding-box;
}
/* the right panel (aionui) ships its own 8px rules — beat them by specificity */
html[data-dsh-jarvis] .aionui-root ::-webkit-scrollbar{ width: 7px; height: 7px; }
html[data-dsh-jarvis] .aionui-root ::-webkit-scrollbar-thumb{
  border-radius: 999px;
  border: 1px solid rgba(0,212,255,.18);
  background: linear-gradient(180deg, rgba(0,212,255,.38), rgba(0,140,255,.22));
  background-clip: padding-box;
}

/* ===== Jarvis chrome ===== */
body[data-dsh-jarvis]{ background: #04070d; }
body[data-dsh-jarvis] .pI_x6G_frame{
  background-color: #04070d;
  background-image:
    linear-gradient(rgba(0,212,255,.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0,212,255,.035) 1px, transparent 1px),
    radial-gradient(1000px 700px at 82% -10%, rgba(0,140,255,.10), transparent 60%),
    radial-gradient(900px 620px at -10% 110%, rgba(0,212,255,.07), transparent 60%);
  background-size: 38px 38px, 38px 38px, auto, auto;
  background-repeat: repeat, repeat, no-repeat, no-repeat;
}
body[data-dsh-jarvis] .wSkVaW_root{ background: transparent; }
body[data-dsh-jarvis] .pI_x6G_sidebarCol{ box-shadow: 4px 0 24px rgba(0,0,0,.35); }
body[data-dsh-jarvis] .pI_x6G_detailsCol{ box-shadow: -4px 0 24px rgba(0,0,0,.35); }

/* composer: glass + HUD corners */
body[data-dsh-jarvis] .uV2eYG_card{
  border-radius: 12px;
  border-color: rgba(0,212,255,.22);
  background: rgba(10,23,40,.55);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 0 0 24px rgba(0,140,255,.10), 0 0 12px rgba(0,212,255,.08), inset 0 0 30px rgba(0,212,255,.03);
}
body[data-dsh-jarvis] .uV2eYG_card:focus-within{
  border-color: rgba(0,212,255,.5);
  box-shadow: 0 0 28px rgba(0,180,255,.2), 0 0 12px rgba(0,212,255,.15);
}
body[data-dsh-jarvis] .uV2eYG_card::before,
body[data-dsh-jarvis] .uV2eYG_card::after{
  content: ""; position: absolute; width: 14px; height: 14px; pointer-events: none; z-index: 1;
}
body[data-dsh-jarvis] .uV2eYG_card::before{
  top: -1px; left: -1px;
  border-top: 1.5px solid rgba(0,212,255,.55);
  border-left: 1.5px solid rgba(0,212,255,.55);
  border-top-left-radius: 12px;
}
body[data-dsh-jarvis] .uV2eYG_card::after{
  bottom: -1px; right: -1px;
  border-bottom: 1.5px solid rgba(0,212,255,.55);
  border-right: 1.5px solid rgba(0,212,255,.55);
  border-bottom-right-radius: 12px;
}

/* ===== J.A.R.V.I.S. watermark ===== */
.jarvis-skin-word{
  position: fixed; left: 50vw; top: 50vh;
  transform: translate(-50%, -50%);
  text-align: center; pointer-events: none; z-index: 9;
  mix-blend-mode: screen;
  font-family: 'Orbitron', 'Bahnschrift', 'Segoe UI', 'Microsoft YaHei', sans-serif;
}
.jarvis-skin-title{
  font-size: clamp(34px, 4.6vw, 56px); font-weight: 700;
  letter-spacing: .28em; text-indent: .28em; white-space: nowrap;
  color: #9be9ff;
  text-shadow: 0 0 16px rgba(0,212,255,.9), 0 0 46px rgba(0,140,255,.5), 0 2px 0 rgba(0,18,36,.9);
  animation: jarvis-skin-breathe-ghost 4.6s ease-in-out infinite;
}
@keyframes jarvis-skin-breathe-ghost{
  0%, 100% { opacity: .25; filter: brightness(.85); }
  50% { opacity: .75; filter: brightness(1.25); }
}
.jarvis-skin-line{
  margin-top: 20px;
  font-size: 14px; font-weight: 500; letter-spacing: .3em; text-indent: .3em; white-space: nowrap;
  color: #9be9ff;
  text-shadow: 0 0 12px rgba(0,212,255,.8), 0 0 30px rgba(0,140,255,.4);
  opacity: 0; transform: translateY(8px);
  transition: opacity .8s ease, transform .8s ease;
}
.jarvis-skin-word.jarvis-skin-thinking .jarvis-skin-line{ opacity: 1; transform: translateY(0); }
.jarvis-skin-line .jarvis-skin-line-in{
  display: inline-block;
  animation: jarvis-skin-breathe-line 4.6s ease-in-out infinite;
}
@keyframes jarvis-skin-breathe-line{
  0%, 100% { opacity: .2; filter: brightness(.85); }
  50% { opacity: .7; filter: brightness(1.2); }
}
@media (prefers-reduced-motion: reduce){
  .jarvis-skin-title, .jarvis-skin-line .jarvis-skin-line-in{ animation: none; }
}
`;
		const tagId = "@linxin666/dsh-client-ui-skin-jarvis/jarvis.module.css";
		//#endregion

		/** Thinking-state signal: assistant streaming marks or the running turn status. */
		const THINK_SELECTOR = "[data-streaming], .Md3f7G_turnStatus";

		function buildWatermark() {
			const el = document.createElement("div");
			el.className = "jarvis-skin-word";
			el.setAttribute("aria-hidden", "true");
			const title = document.createElement("div");
			title.className = "jarvis-skin-title";
			title.textContent = "J.A.R.V.I.S.";
			const line = document.createElement("div");
			line.className = "jarvis-skin-line";
			const inner = document.createElement("span");
			inner.className = "jarvis-skin-line-in";
			inner.textContent = "FOR YOU, SIR, ALWAYS";
			line.appendChild(inner);
			el.appendChild(title);
			el.appendChild(line);
			return el;
		}

		function injectFontLink() {
			if (document.querySelector('link[data-jarvis-font]') !== null) return;
			const link = document.createElement("link");
			link.rel = "stylesheet";
			link.href = "https://fonts.loli.net/css2?family=Orbitron:wght@400;500;700;900&display=swap";
			link.dataset.jarvisFont = "";
			document.head.appendChild(link);
		}

		/**
		 * Apply the jarvis skin: body attribute, palette + chrome stylesheet,
		 * Orbitron font, the breathing J.A.R.V.I.S. watermark, and the
		 * thinking-phase answer line. All writes are retracted by the effect
		 * disposer on dispose.
		 * @param ctx - owning context (the effect lifecycle owns retraction).
		 */
		function apply(ctx) {
			if (typeof document === "undefined") return;
			const body = document.body;
			if (body === null) return;
			body.setAttribute("data-dsh-jarvis", "");
			document.documentElement.setAttribute("data-dsh-jarvis", "");

			if (document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
				const tag = document.createElement("style");
				tag.dataset.plugin = "@linxin666/dsh-client-ui-skin-jarvis";
				tag.dataset.pluginCss = tagId;
				tag.textContent = css;
				document.head.appendChild(tag);
			}
			try { injectFontLink(); } catch { /* font is progressive enhancement */ }

			const wm = buildWatermark();

			/* Thinking watcher: FOR YOU, SIR, ALWAYS shows while the agent works. */
			let observer = null;
			let pending = null;
			let thinking = false;
			const sync = () => {
				pending = null;
				const on = document.querySelector(THINK_SELECTOR) !== null;
				if (on === thinking) return;
				thinking = on;
				if (on) wm.classList.add("jarvis-skin-thinking");
				else wm.classList.remove("jarvis-skin-thinking");
			};

			/* Fixed watermark: anchored to the center of the chat column
			 * (viewport-center fallback), never scrolls with content. The
			 * answer line always occupies layout space, so the logo sits a
			 * little above center when the line is hidden and the whole
			 * combo is centered when it shows. */
			let anchorTimer = null;
			const anchor = () => {
				if (!wm.isConnected) document.body.appendChild(wm);
				const col = document.querySelector(".pI_x6G_centerCol");
				if (col !== null) {
					const r = col.getBoundingClientRect();
					if (r.width > 80 && r.height > 80) {
						wm.style.left = (r.left + r.width / 2) + "px";
						wm.style.top = (r.top + r.height * 0.46) + "px";
						return;
					}
				}
				wm.style.left = "50vw";
				wm.style.top = "46vh";
			};
			anchor();
			anchorTimer = setInterval(anchor, 1000);
			window.addEventListener("resize", anchor);

			try {
				observer = new MutationObserver(() => {
					if (pending === null) pending = setTimeout(sync, 120);
				});
				observer.observe(document.documentElement, {
					subtree: true,
					childList: true,
					attributes: true,
					attributeFilter: ["data-streaming", "class"]
				});
				sync();
			} catch { /* observer is best-effort */ }

			try {
				ctx.effect(() => () => {
					body.removeAttribute("data-dsh-jarvis");
					document.documentElement.removeAttribute("data-dsh-jarvis");
					if (wm.parentNode !== null) wm.parentNode.removeChild(wm);
					if (anchorTimer !== null) clearInterval(anchorTimer);
					window.removeEventListener("resize", anchor);
					if (observer !== null) observer.disconnect();
					if (pending !== null) clearTimeout(pending);
				}, "ui-skin-jarvis: chrome");
			} catch { /* no ctx effect (should not happen for a client plugin) */ }
		}

		exports.apply = apply;
		return module.exports;
	}
});

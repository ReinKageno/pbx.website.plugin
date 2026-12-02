// ==UserScript==
// @name         PBxPlugin_STC
// @namespace    https://github.com/ReinKageno/pbx.website.plugin
// @version      0.0.1
// @description  Enhance school experience with overhaul ui and function.
// @author       Kanade, ReinKageno
// @match        https://studentclub.piwulangbecik.sch.id/*
// @iconURL      https://sleman.app.pbx.sch.id/assets/media/logos/logo-surat-pbx.png
// @updateURL    https://raw.githubusercontent.com/ReinKageno/pbx.website.plugin/refs/heads/main/pbxplugin.siswa.js
// @downloadURL  https://raw.githubusercontent.com/ReinKageno/pbx.website.plugin/refs/heads/main/pbxplugin.siswa.js
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_addStyle
// @run-at       document-start
// ==/UserScript==

(function () {
    "use strict";

    const STORAGE_KEY = `tm_dark_${location.hostname}`;
    const STYLE_ID = "tm-tailwind-dark-fallback-style";

    const fallbackCss = `
        html.tm-force-dark {
            color-scheme: dark;
        }

        @supports (color:color-mix(in lab,red,red)) {
            html.tm-force-dark header .bg-white\/90 {
                background-color: color-mix(in oklab,var(--color-black) 90%,transparent);
            }
        }

        html.tm-force-dark .btn-primary {
            background-color: var(--color-brand-400);
        }
        html.tm-force-dark .btn-primary:hover {
            background-color: var(--color-brand-500);
        }

        html.tm-force-dark .btn-secondary {
            background-color: var(--color-page);
        }
        html.tm-force-dark .btn-secondary:hover {
            background-color: var(--color-slate-700);
            color: var(--color-slate-50);
        }

        html.tm-force-dark .card {
            background-color: var(--color-page);
        }

        html.tm-force-dark section.bg-black,
        html.tm-force-dark section.bg-white,
        html.tm-force-dark footer.bg-black,
        html.tm-force-dark footer.bg-white,
        html.tm-force-dark footer.bg-black > *,
        html.tm-force-dark footer.bg-white > * {
            --color-black: #0f0f1e;
            border: none;
        }

        html.tm-force-dark {
            --color-page: #090912;
            --color-black: #090912;

            --color-red-50: oklch(39.6% .141 25.723);
            --color-red-100: oklch(44.4% .177 26.899);
            --color-red-200: oklch(50.5% .213 27.518);
            --color-red-300: oklch(57.7% .245 27.325);
            --color-red-400: oklch(63.7% .237 25.331);
            --color-red-500: oklch(70.4% .191 22.216);
            --color-red-600: oklch(80.8% .114 19.571);
            --color-red-700: oklch(88.5% .062 18.334);
            --color-red-800: oklch(93.6% .032 17.717);
            --color-red-900: oklch(97.1% .013 17.38);

            --color-orange-100: oklch(40.8% .123 38.172);
            --color-orange-200: oklch(90.1% .076 70.697);
            --color-orange-900: oklch(95.4% .038 75.164);

            --color-amber-50: oklch(41.4% .112 45.904);
            --color-amber-100: oklch(47.3% .137 46.201);
            --color-amber-200: oklch(55.5% .163 48.998);
            --color-amber-300: oklch(66.6% .179 58.318);
            --color-amber-400: oklch(76.9% .188 70.08);
            --color-amber-500: oklch(82.8% .189 84.429);
            --color-amber-600: oklch(87.9% .169 91.605);
            --color-amber-700: oklch(92.4% .12 95.746);
            --color-amber-800: oklch(96.2% .059 95.617);
            --color-amber-900: oklch(98.7% .022 95.277);

            --color-yellow-100: oklch(42.1% .095 57.708);
            --color-yellow-200: oklch(94.5% .129 101.54);
            --color-yellow-900: oklch(97.3% .071 103.193);

            --color-lime-100: oklch(40.5% .101 131.063);
            --color-lime-200: oklch(93.8% .127 124.321);
            --color-lime-900: oklch(96.7% .067 122.328);

            --color-emerald-100: oklch(37.8% .077 168.94);
            --color-emerald-200: oklch(90.5% .093 164.15);
            --color-emerald-900: oklch(95% .052 163.051);

            --color-teal-50: oklch(51.1% .096 186.391);
            --color-teal-200: oklch(91% .096 180.426);
            --color-teal-600: oklch(60% .118 184.704);
            --color-teal-700: oklch(98.4% .014 180.72);

            --color-cyan-100: oklch(39.8% .07 227.392);
            --color-cyan-200: oklch(91.7% .08 205.041);
            --color-cyan-900: oklch(95.6% .045 203.388);

            --color-sky-50: oklch(39.1% .09 240.876);
            --color-sky-200: oklch(44.3% .11 240.79);
            --color-sky-300: oklch(50% .134 242.749);
            --color-sky-400: oklch(58.8% .158 241.966);
            --color-sky-500: oklch(68.5% .169 237.323);
            --color-sky-600: oklch(74.6% .16 232.661);
            --color-sky-700: oklch(82.8% .111 230.318);
            --color-sky-800: oklch(90.1% .058 230.902);
            --color-sky-900: oklch(97.7% .013 236.62);

            --color-blue-100: oklch(37.9% .146 265.522);
            --color-blue-200: oklch(88.2% .059 254.128);
            --color-blue-900: oklch(93.2% .032 255.585);

            --color-purple-50: oklch(38.1% .176 304.987);
            --color-purple-100: oklch(49.6% .265 301.924);
            --color-purple-200: oklch(55.8% .288 302.321);
            --color-purple-600: oklch(90.2% .063 306.703);
            --color-purple-700: oklch(94.6% .033 307.174);
            --color-purple-900: oklch(97.7% .014 308.299);

            --color-pink-100: oklch(40.8% .153 2.432);
            --color-pink-200: oklch(89.9% .061 343.231);
            --color-pink-900: oklch(94.8% .028 342.258);

            --color-slate-50: oklch(20.8% .042 265.755);
            --color-slate-100: oklch(27.9% .041 260.031);
            --color-slate-200: oklch(37.2% .044 257.287);
            --color-slate-300: oklch(44.6% .043 257.281);
            --color-slate-400: oklch(55.4% .046 257.417);
            --color-slate-500: oklch(70.4% .04 256.788);
            --color-slate-600: oklch(86.9% .022 252.894);
            --color-slate-700: oklch(92.9% .013 255.508);
            --color-slate-800: oklch(96.8% .007 247.896);
            --color-slate-900: oklch(98.4% .003 247.858);

            --color-brand-50: #331c07;
            --color-brand-100: #5c350f;
            --color-brand-200: #6f3f0b;
            --color-brand-300: #8a4e05;
            --color-brand-400: #a85f00;
            --color-brand-500: #ffa600;
            --color-brand-600: #ffb02e;
            --color-brand-700: #ffc264;
            --color-brand-800: #ffd99e;
            --color-brand-900: #ffedcf;
            --color-brand-950: #fff8ed;
            --color-amber-brand: #ff7342;
        }

        html.tm-force-dark [class*="text-brand-"] {
            --color-brand-50: var(--tm-original-brand-50);
            --color-brand-100: var(--tm-original-brand-100);
            --color-brand-200: var(--tm-original-brand-200);
            --color-brand-300: var(--tm-original-brand-300);
            --color-brand-400: var(--tm-original-brand-400);
            --color-brand-500: var(--tm-original-brand-500);
            --color-brand-600: var(--tm-original-brand-600);
            --color-brand-700: var(--tm-original-brand-700);
            --color-brand-800: var(--tm-original-brand-800);
            --color-brand-900: var(--tm-original-brand-900);
            --color-brand-950: var(--tm-original-brand-950);
        }
    `;

    
    // ==========================================
    // CONFIGURATION
    // ==========================================
    
    // Assumes these are already defined:
    // STYLE_ID
    // STORAGE_KEY
    // fallbackCss
    // GM_getValue()
    // GM_setValue()
    
    const originalBrandColors = {};
    const originalClasses = new WeakMap();
    const transformedElements = new WeakSet();
    
    const SHADE_MAP = {
        50: 950,
        100: 900,
        200: 800,
        300: 700,
        400: 600,
        500: 500,
        600: 400,
        700: 300,
        800: 200,
        900: 100,
        950: 50,
    };
    
    const COLOR_MAP = {
        white: "black",
        black: "white",
    };
    
    // ==========================================
    // STYLE MANAGEMENT
    // ==========================================
    
    function ensureStyleElement() {
        let style = document.getElementById(STYLE_ID);
    
        if (!style) {
            style = document.createElement("style");
            style.id = STYLE_ID;
    
            (document.head || document.documentElement)
                .appendChild(style);
        }
    
        updateStylesheet();
    
        return style;
    }
    
    function updateStylesheet() {
        const style = document.getElementById(STYLE_ID);
    
        if (!style) return;
    
        style.textContent = `
            ${fallbackCss}
    
            ${generateBrandExclusionCSS()}
        `;
    }
    
    // ==========================================
    // BRAND COLOR PRESERVATION
    // ==========================================
    
    function captureBrandColors() {
        const styles = getComputedStyle(document.documentElement);
    
        const shades = [
            50, 100, 200, 300, 400, 500,
            600, 700, 800, 900, 950,
        ];
    
        for (const shade of shades) {
            const variable = `--color-brand-${shade}`;
    
            originalBrandColors[variable] =
                styles.getPropertyValue(variable).trim();
        }
    }
    
    function generateBrandExclusionCSS() {
        const declarations = Object.entries(originalBrandColors)
            .filter(([, value]) => value)
            .map(([name, value]) => `${name}: ${value};`)
            .join("\n");
    
        if (!declarations) return "";
    
        return `
            html.tm-force-dark [class*="text-brand-"] {
                ${declarations}
            }
        `;
    }
    
    // ==========================================
    // TAILWIND CLASS TRANSFORMATION
    // ==========================================
    
    function invertTailwindClass(className) {
        // Handle white and black.
        const simpleMatch = className.match(/^(bg|to)-(white|black)$/);
    
        if (simpleMatch) {
            const [, prefix, color] = simpleMatch;
    
            return `${prefix}-${COLOR_MAP[color]}`;
        }
    
        // Handle numbered Tailwind colors.
        const match = className.match(
            /^(bg)-([a-z]+)-(\d+)$/
        );
    
        if (!match) return className;
    
        const [, type, color, shade] = match;
    
        const invertedShade = SHADE_MAP[shade];
    
        if (invertedShade === undefined) {
            return className;
        }
    
        return `${type}-${color}-${invertedShade}`;
    }
    
    // ==========================================
    // ELEMENT TRANSFORMATION
    // ==========================================
    
    function transformElement(element, enabled) {
        if (!element || element.nodeType !== Node.ELEMENT_NODE) {
            return;
        }
    
        if (!originalClasses.has(element)) {
            originalClasses.set(element, [...element.classList]);
        }
    
        const original = originalClasses.get(element);
    
        const classes = enabled
            ? original.map(invertTailwindClass)
            : original;
    
        element.setAttribute("class", classes.join(" "));
    
        if (enabled) {
            transformedElements.add(element);
        } else {
            transformedElements.delete(element);
        }
    }
    
    function transformPage(enabled) {
        document.querySelectorAll("[class]").forEach(element => {
            transformElement(element, enabled);
        });
    }
    
    // ==========================================
    // DARK MODE
    // ==========================================
    
    function applyDarkMode(enabled) {
        ensureStyleElement();
    
        document.documentElement.classList.toggle(
            "dark",
            enabled
        );
    
        document.documentElement.classList.toggle(
            "tm-force-dark",
            enabled
        );
    
        const btn = document.getElementById("tm-dark-toggle-btn");
    
        if (btn) {
            btn.textContent = enabled
                ? "☀️ Light Mode"
                : "🌙 Dark Mode";
    
            btn.setAttribute("aria-pressed", String(enabled));
        }
    }
    
    // ==========================================
    // TOGGLE BUTTON
    // ==========================================
    
    function createToggleButton(enabled) {
        if (document.getElementById("tm-dark-toggle-btn")) {
            return;
        }
    
        const btn = document.createElement("button");
    
        btn.id = "tm-dark-toggle-btn";
        btn.type = "button";
    
        btn.textContent = enabled
            ? "☀️ Light Mode"
            : "🌙 Dark Mode";
    
        btn.setAttribute("aria-pressed", String(enabled));
    
        Object.assign(btn.style, {
            position: "fixed",
            bottom: "16px",
            right: "16px",
            zIndex: "2147483647",
            padding: "8px 12px",
            borderRadius: "9999px",
            border: "1px solid rgba(148, 163, 184, 0.4)",
            backgroundColor: "#1e293b",
            color: "#f8fafc",
            fontSize: "13px",
            fontFamily: "system-ui, -apple-system, sans-serif",
            fontWeight: "600",
            cursor: "pointer",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.25)",
        });
    
        btn.addEventListener("click", () => {
            const nextState =
                !document.documentElement.classList.contains(
                    "tm-force-dark"
                );
    
            GM_setValue(STORAGE_KEY, nextState);
    
            applyDarkMode(nextState);
            transformPage(nextState);
        });
    
        document.body.appendChild(btn);
    }
    
    // ==========================================
    // DYNAMIC CONTENT OBSERVER
    // ==========================================
    
    function observePage() {
        const observer = new MutationObserver(mutations => {
            const enabled =
                document.documentElement.classList.contains(
                    "tm-force-dark"
                );
    
            for (const mutation of mutations) {
    
                // Handle newly added elements.
                if (mutation.type === "childList") {
                    for (const node of mutation.addedNodes) {
                        if (node.nodeType !== Node.ELEMENT_NODE) {
                            continue;
                        }
    
                        if (node.hasAttribute("class")) {
                            transformElement(node, enabled);
                        }
    
                        node.querySelectorAll("[class]").forEach(element => {
                            transformElement(element, enabled);
                        });
                    }
                }
    
                // Handle elements whose classes change dynamically.
                if (
                    mutation.type === "attributes" &&
                    mutation.attributeName === "class"
                ) {
                    const element = mutation.target;
    
                    // Ignore changes caused by our own transformation.
                    if (transformedElements.has(element)) {
                        transformedElements.delete(element);
                        continue;
                    }
    
                    // Preserve the website's latest original classes.
                    originalClasses.set(
                        element,
                        [...element.classList]
                    );
    
                    if (enabled) {
                        transformElement(element, true);
                    }
                }
            }
        });
    
        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["class"],
        });
    
        return observer;
    }
    
    // ==========================================
    // INITIALIZATION
    // ==========================================
    
    function initializeDarkMode() {
        // Capture original colors before enabling dark mode.
        captureBrandColors();
    
        // Inject CSS, including brand color exclusions.
        ensureStyleElement();
    
        const savedPref = GM_getValue(STORAGE_KEY, false);
    
        applyDarkMode(savedPref);
    
        createToggleButton(savedPref);
    
        // Restore or transform existing page elements.
        transformPage(savedPref);
    
        // Watch dynamically generated content.
        observePage();
    }
    
    // Wait until the body exists.
    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initializeDarkMode,
            { once: true }
        );
    } else {
        initializeDarkMode();
    }
    
})();

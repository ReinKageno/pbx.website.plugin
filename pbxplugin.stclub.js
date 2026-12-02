// ==UserScript==
// @name         PBxPlugin_STC
// @namespace    https://github.com/ReinKageno/pbx.website.plugin
// @version      0.0.1
// @description  Enhance school experience with overhaul ui and function.
// @author       Kanade, ReinKageno
// @match        https://studentclub.piwulangbecik.sch.id/*
// @iconURL      https://sleman.app.pbx.sch.id/assets/media/logos/logo-surat-pbx.png
// @updateURL    https://raw.githubusercontent.com/ReinKageno/pbx.website.plugin/refs/heads/main/pbxplugin.stclub.js
// @downloadURL  https://raw.githubusercontent.com/ReinKageno/pbx.website.plugin/refs/heads/main/pbxplugin.stclub.js
// @grant        GM_addStyle
// @run-at       document-end
// ==/UserScript==

(function () {
    'use strict';

    const STORAGE_KEY = 'studentclub-dark-mode';

    GM_addStyle(`
        #studentclub-dark-toggle {
            position: fixed;
            bottom: 24px;
            right: 24px;
            z-index: 999999;

            width: 48px;
            height: 48px;
            border-radius: 50%;

            display: flex;
            align-items: center;
            justify-content: center;

            background: #252d3a !important;
            color: #facc15 !important;

            border: 1px solid #475569 !important;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.35);

            font-size: 22px;
            cursor: pointer;

            transition: transform 0.2s, background 0.2s;
        }

        #studentclub-dark-toggle:hover {
            transform: scale(1.1);
            background: #374151 !important;
        }

        #studentclub-dark-toggle:focus-visible {
            outline: 2px solid #60a5fa;
            outline-offset: 3px;
        }

        html.dark-mode h1,
        html.dark-mode h2,
        html.dark-mode h3,
        html.dark-mode h4 {
            color: var(--color-slate-50);
            text-wrap: balance;
        }

        html.dark-mode .card {
            border-color: var(--color-slate-500);
            --tw-shadow: 0 1px 3px 0 var(--tw-shadow-color,#fffffffa),0 1px 2px -1px var(--tw-shadow-color,#ffffffa);
            box-shadow: var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow);
        }
        
        html.dark-mode .text-brand-950 { color: var(--color-brand-50); }
        html.dark-mode .text-cyan-200 { color: var(--color-cyan-800); }
        html.dark-mode .text-cyan-900 { color: var(--color-cyan-100); }
        html.dark-mode .text-emerald-200 { color: var(--color-emerald-800); }
        html.dark-mode .text-emerald-900 { color: var(--color-emerald-100); }
        html.dark-mode .text-lime-200 { color: var(--color-lime-800); }
        html.dark-mode .text-lime-900 { color: var(--color-lime-100); }
        html.dark-mode .text-orange-200 { color: var(--color-orange-800); }
        html.dark-mode .text-orange-900 { color: var(--color-orange-100); }
        html.dark-mode .text-pink-200 { color: var(--color-pink-800); }
        html.dark-mode .text-pink-900 { color: var(--color-pink-100); }
        html.dark-mode .text-purple-200 { color: var(--color-purple-800); }
        html.dark-mode .text-purple-600 { color: var(--color-purple-400); }
        html.dark-mode .text-purple-700 { color: var(--color-purple-300); }
        html.dark-mode .text-purple-900 { color: var(--color-purple-100); }
        html.dark-mode .text-red-400 { color: var(--color-red-600); }
        html.dark-mode .text-red-600 { color: var(--color-red-400); }
        html.dark-mode .text-red-700 { color: var(--color-red-300); }
        html.dark-mode .text-red-800 { color: var(--color-red-200); }
        html.dark-mode .text-red-900 { color: var(--color-red-100); }
        html.dark-mode .text-sky-600 { color: var(--color-sky-400); }
        html.dark-mode .text-sky-700 { color: var(--color-sky-300); }
        html.dark-mode .text-sky-800 { color: var(--color-sky-200); }
        html.dark-mode .text-sky-900 { color: var(--color-sky-100); }
        html.dark-mode .text-slate-200 { color: var(--color-slate-800); }
        html.dark-mode .text-slate-300 { color: var(--color-slate-700); }
        html.dark-mode .text-slate-400 { color: var(--color-slate-600); }
        html.dark-mode .text-slate-500 { color: var(--color-slate-500); }
        html.dark-mode .text-slate-600 { color: var(--color-slate-400); }
        html.dark-mode .text-slate-700 { color: var(--color-slate-300); }
        html.dark-mode .text-slate-800 { color: var(--color-slate-200); }
        html.dark-mode .text-slate-900 { color: var(--color-slate-100); }
        html.dark-mode .text-teal-600 { color: var(--color-teal-400); }
        html.dark-mode .text-teal-700 { color: var(--color-teal-300); }

        html.dark-mode .border-red-200 { border-color: var(--color-red-800) }
        html.dark-mode .border-red-300 { border-color: var(--color-red-700) }
        html.dark-mode .border-sky-200 { border-color: var(--color-sky-800) }
        html.dark-mode .border-sky-300 { border-color: var(--color-sky-700) }
        html.dark-mode .border-slate-100 { border-color: var(--color-slate-800) }
        html.dark-mode .border-slate-200 { border-color: var(--color-slate-700) }
        html.dark-mode .border-slate-300 { border-color: var(--color-slate-600) }
        html.dark-mode .border-slate-900 { border-color: var(--color-slate-100) }

        html.dark-mode .input { color: var(--color-slate-100); }
        html.dark-mode .input:disabled { background-color: var(--color-slate-700); }
        html.dark-mode .label { color: var(--color-slate-300); }
        html.dark-mode .hint { color: var(--color-slate-300); }
        
        html.dark-mode .text-slate-600 { color: var(--color-slate-100); }
        html.dark-mode .text-\\[11px\\] { color: var(--color-slate-400); }
        
        html.dark-mode .btn-secondary { color: var(--color-slate-300); }
        html.dark-mode .btn-ghost { color: var(--color-slate-400); }
        
        html.dark-mode div.flex.flex-wrap.gap-1\\.5 {
            > span.items-center.rounded-full{
                &.text-slate-700 {
                    color: var(--color-slate-300);
                    background-color: var(--color-slate-700);
                }
                &.text-slate-600 {
                    color: var(--color-slate-300);
                    background-color: var(--color-slate-600);
                }
                &.text-purple-700 {
                    color: var(--color-purple-300);
                    background-color: var(--color-purple-700);
                }
                &.text-brand-900.bg-brand-50 {
                    color: var(--color-brand-50);
                    background-color: var(--color-brand-600);
                }
                &.text-brand-900.bg-brand-200 {
                    color: var(--color-brand-50);
                    background-color: var(--color-brand-700);
                }
                &.text-brand-950 {
                    color: var(--color-brand-50);
                    background-color: var(--color-brand-900);
                }
            }
        }

        html.dark-mode div.flex.flex-wrap.gap-2 {
            span.items-center.gap-1.rounded-full.text-xs.text-slate-600{
                background-color: var(--color-slate-700);
            }
        }

        html.dark-mode .bi.text-slate-400 { color: var(--color-slate-200) }

        html.dark-mode {
            --color-page: var(--color-slate-900);

            --color-red-900: oklch(2.9% .013 17.38);
            --color-red-800: oklch(6.4% .032 17.717);
            --color-red-700: oklch(11.5% .062 18.334);
            --color-red-600: oklch(19.2% .114 19.571);
            --color-red-500: oklch(29.6% .191 22.216);
            --color-red-400: oklch(36.3% .237 25.331);
            --color-red-300: oklch(42.3% .245 27.325);
            --color-red-200: oklch(49.5% .213 27.518);
            --color-red-100: oklch(55.6% .177 26.899);
            --color-red-50: oklch(60.4% .141 25.723);
            
            --color-orange-800: oklch(4.6% .038 75.164);
            --color-orange-700: oklch(9.9% .076 70.697);
            --color-orange-100: oklch(59.2% .123 38.172);
            
            --color-amber-900: oklch(1.3% .022 95.277);
            --color-amber-800: oklch(3.8% .059 95.617);
            --color-amber-700: oklch(7.6% .12 95.746);
            --color-amber-600: oklch(12.1% .169 91.605);
            --color-amber-500: oklch(17.2% .189 84.429);
            --color-amber-400: oklch(23.1% .188 70.08);
            --color-amber-300: oklch(33.4% .179 58.318);
            --color-amber-200: oklch(44.5% .163 48.998);
            --color-amber-100: oklch(52.7% .137 46.201);
            --color-amber-50: oklch(58.6% .112 45.904);
            
            --color-yellow-800: oklch(2.7% .071 103.193);
            --color-yellow-700: oklch(5.5% .129 101.54);
            --color-yellow-100: oklch(57.9% .095 57.708);
            
            --color-lime-800: oklch(3.3% .067 122.328);
            --color-lime-700: oklch(6.2% .127 124.321);
            --color-lime-100: oklch(59.5% .101 131.063);
            
            --color-emerald-800: oklch(5% .052 163.051);
            --color-emerald-700: oklch(9.5% .093 164.15);
            --color-emerald-100: oklch(62.2% .077 168.94);
            
            --color-teal-900: oklch(1.6% .014 180.72);
            --color-teal-700: oklch(9% .096 180.426);
            --color-teal-300: oklch(40% .118 184.704);
            --color-teal-200: oklch(48.9% .096 186.391);
            
            --color-cyan-800: oklch(4.4% .045 203.388);
            --color-cyan-700: oklch(8.3% .08 205.041);
            --color-cyan-100: oklch(60.2% .07 227.392);
            
            --color-sky-900: oklch(2.3% .013 236.62);
            --color-sky-700: oklch(9.9% .058 230.902);
            --color-sky-600: oklch(17.2% .111 230.318);
            --color-sky-500: oklch(25.4% .16 232.661);
            --color-sky-400: oklch(31.5% .169 237.323);
            --color-sky-300: oklch(41.2% .158 241.966);
            --color-sky-200: oklch(50% .134 242.749);
            --color-sky-100: oklch(55.7% .11 240.79);
            --color-sky-50: oklch(60.9% .09 240.876);
            
            --color-blue-800: oklch(6.8% .032 255.585);
            --color-blue-700: oklch(11.8% .059 254.128);
            --color-blue-100: oklch(62.1% .146 265.522);
            
            --color-purple-900: oklch(2.3% .014 308.299);
            --color-purple-800: oklch(5.4% .033 307.174);
            --color-purple-700: oklch(9.8% .063 306.703);
            --color-purple-300: oklch(44.2% .288 302.321);
            --color-purple-200: oklch(50.4% .265 301.924);
            --color-purple-100: oklch(61.9% .176 304.987);
            
            --color-pink-800: oklch(5.2% .028 342.258);
            --color-pink-700: oklch(10.1% .061 343.231);
            --color-pink-100: oklch(59.2% .153 2.432);
            
            --color-slate-900: oklch(1.6% .003 247.858);
            --color-slate-800: oklch(3.2% .007 247.896);
            --color-slate-700: oklch(7.1% .013 255.508);
            --color-slate-600: oklch(13.1% .022 252.894);
            --color-slate-500: oklch(29.6% .04 256.788);
            --color-slate-400: oklch(44.6% .046 257.417);
            --color-slate-300: oklch(55.4% .043 257.281);
            --color-slate-200: oklch(62.8% .044 257.287);
            --color-slate-100: oklch(72.1% .041 260.031);
            --color-slate-50: oklch(79.2% .042 265.755);
            
            --color-black: #fff;
            --color-white: #000;
        }

        
        html.dark-mode .from-amber-50 {
            --tw-gradient-from: var(--color-amber-50);
            --tw-gradient-stops: var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))
        }
    
        html.dark-mode .from-amber-400 {
            --tw-gradient-from: var(--color-amber-200);
            --tw-gradient-stops: var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))
        }
    
        html.dark-mode .from-brand-50 {
            --tw-gradient-from: var(--color-brand-50);
            --tw-gradient-stops: var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))
        }
    
        html.dark-mode .from-brand-100 {
            --tw-gradient-from: var(--color-brand-100);
            --tw-gradient-stops: var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))
        }
    
        html.dark-mode .from-brand-500 {
            --tw-gradient-from: var(--color-brand-500);
            --tw-gradient-stops: var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))
        }
    
        html.dark-mode .from-brand-600 {
            --tw-gradient-from: var(--color-brand-400);
            --tw-gradient-stops: var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))
        }
        
        html.dark-mode .from-red-400 {
            --tw-gradient-from: var(--color-red-200);
            --tw-gradient-stops: var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))
        }
    
        html.dark-mode .from-sky-400 {
            --tw-gradient-from: var(--color-sky-200);
            --tw-gradient-stops: var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))
        }
    
        html.dark-mode .from-slate-400 {
            --tw-gradient-from: var(--color-slate-200);
            --tw-gradient-stops: var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))
        }
    
        html.dark-mode .to-amber-600 {
            --tw-gradient-to: var(--color-amber-400);
            --tw-gradient-stops: var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))
        }
    
        html.dark-mode .to-brand-50 {
            --tw-gradient-to: var(--color-brand-50);
            --tw-gradient-stops: var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))
        }
    
        html.dark-mode .to-brand-700 {
            --tw-gradient-to: var(--color-brand-500);
            --tw-gradient-stops: var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))
        }
    
        html.dark-mode .to-brand-800 {
            --tw-gradient-to: var(--color-brand-600);
            --tw-gradient-stops: var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))
        }
    
        html.dark-mode .to-red-600 {
            --tw-gradient-to: var(--color-red-400);
            --tw-gradient-stops: var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))
        }
    
        html.dark-mode .to-sky-600 {
            --tw-gradient-to: var(--color-sky-400);
            --tw-gradient-stops: var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))
        }
    
        html.dark-mode .to-slate-600 {
            --tw-gradient-to: var(--color-slate-400);
            --tw-gradient-stops: var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))
        }
    `);

    // Restore saved preference
    let enabled = localStorage.getItem(STORAGE_KEY) !== 'false';

    function applyTheme() {
        document.documentElement.classList.toggle(
            'dark-mode',
            enabled
        );

        const button = document.getElementById(
            'studentclub-dark-toggle'
        );

        if (button) {
            button.textContent = enabled ? '☀' : '☾';
            button.title = enabled
                ? 'Switch to light mode'
                : 'Switch to dark mode';
            button.setAttribute(
                'aria-label',
                button.title
            );
        }

        localStorage.setItem(
            STORAGE_KEY,
            String(enabled)
        );
    }

    function createToggle() {
        if (document.getElementById('studentclub-dark-toggle')) {
            return;
        }

        const button = document.createElement('button');

        button.id = 'studentclub-dark-toggle';
        button.type = 'button';

        button.addEventListener('click', () => {
            enabled = !enabled;
            applyTheme();
        });

        document.body.appendChild(button);

        applyTheme();
    }

    // Initialize
    applyTheme();

    if (document.body) {
        createToggle();
    } else {
        document.addEventListener(
            'DOMContentLoaded',
            createToggle,
            { once: true }
        );
    }

})();
// ==UserScript==
// @name         PBxPlugin_S
// @namespace    https://github.com/ReinKageno/pbx.website.plugin
// @version      1.9.2
// @description  Enhance school experience with overhaul ui and function.
// @author       Kanade, ReinKageno
// @match        https://*.app.pbx.sch.id/*
// @iconURL      https://sleman.app.pbx.sch.id/assets/media/logos/logo-surat-pbx.png
// @updateURL    https://raw.githubusercontent.com/ReinKageno/pbx.website.plugin/refs/heads/main/pbxplugin.siswa.js
// @downloadURL  https://raw.githubusercontent.com/ReinKageno/pbx.website.plugin/refs/heads/main/pbxplugin.siswa.js
// @grant        none
// @run-at       document-start
// ==/UserScript==

(function () {
    'use strict';

    const scriptVersion = "1.9.2";
    const scriptState = "Stable";
    const attendanceAutomationSetting = 'tampermonkey_attendance_automation';
    const SUBJECT_FILTER_KEY = 'tampermonkey_hidden_subjects';
    let attendanceAutomationStarted = false;
    let attendanceAutomationRunId = 0;

    const customCSS = `
        [data-bs-theme="dark"] .card-body .text-muted {
            --kn-text-color: #C3C3D9;
            color: #C3C3D9 !important;
        }

        [data-bs-theme="light"] .card-body .text-muted,
        :root:not([data-bs-theme="dark"]) .card-body .text-muted {
            --kn-text-color: #7e8299;
            color: #7e8299 !important;
        }

        .card-body > div > .d-flex.justify-content-between,
        .card-body .border-bottom > .d-flex.justify-content-between {
            display: grid !important;
            grid-template-columns: 8fr 2fr !important;
            gap: 1rem !important;
            align-items: start !important;
        }

        /* Ensure children inside those rows respect the grid columns and don't overflow */
        .card-body > div > .d-flex.justify-content-between > div,
        .card-body .border-bottom > .d-flex.justify-content-between > div {
            width: 100% !important;
            flex: unset !important;
        }

        .card-body > div > .d-flex.justify-content-between > div.flex-shrink-0,
        .card-body .border-bottom > .d-flex.justify-content-between > div.flex-shrink-0 {
            display: flex;
            justify-content: flex-end;
        }

        .card-body .d-flex.align-items-center.bg-light {
            display: flex !important;
            flex-wrap: wrap !important;
        }

        .card-body .d-flex.align-items-center.bg-light > div:first-child {
            flex: 1 1 100% !important;
            max-width: 100% !important;
            margin-bottom: 0.5rem !important;
        }

        .card-body .d-flex.align-items-center.bg-light > span.badge,
        .card-body .d-flex.align-items-center.bg-light > button {
            display: inline-flex !important;
            align-items: center !important;
            justify-content: center !important;
            box-sizing: border-box !important;
            vertical-align: middle !important;
        }

        .card-body .d-flex.align-items-center.bg-light > span.badge {
            height: 24px !important; /* Matches typical compact button height */
            padding: 1.7rem 1.25rem !important;
            font-size: 0.75rem !important;
        }

        .card-body .cp-collapse-content.expanded {
            gap: 0.75rem !important; /* Forces Bootstrap gap-2 sizing equivalent */
        }

        @keyframes opacity-blink-slow {
            0% {
                opacity: 1;
            }
            20% {
                opacity: 0.9;
            }
            40% {
                opacity: 0.75;
            }
            50% {
                opacity: 0.25;
            }
            60% {
                opacity: 0.75;
            }
            80% {
                opacity: 0.9;
            }
            100% {
                opacity: 1;
            }
        }
        .progress {
            background-color: var(--bs-gray-200);
        }
        html[data-bs-theme="dark"] .progress {
            background-color: #14141f;
        }

        .progress-bar {
            animation: opacity-blink-slow 2s linear infinite;
        }

        .form-check-label {
            color: var(--kn-text-color) !important;
        }

        :root.is-atp-page.cp-text-expansion-enabled #kt_app_content .card:not(#custom-summary-banner) .card-body > div > div > div .text-muted.fs-7.cp-description-clamped {
            position: relative !important;
            max-height: 2.8em !important;
            overflow: hidden !important;
            transition: max-height 0.4s ease, opacity 0.3s ease !important;
            cursor: pointer;
        }

        :root.is-atp-page.cp-text-expansion-enabled #kt_app_content .card:not(#custom-summary-banner) .card-body > div > div > div .text-muted.fs-7.cp-description-clamped::after {
            content: "" !important;
            position: absolute !important;
            bottom: 0 !important;
            left: 0 !important;
            width: 100% !important;
            height: 1.5em !important;
            background: linear-gradient(to bottom, rgba(0, 0, 0, 0), var(--bs-card-bg, #ffffff)) !important;
            pointer-events: none !important;
            transition: opacity 0.3s ease;
        }

        :root.is-atp-page.cp-text-expansion-enabled #kt_app_content .card:not(#custom-summary-banner) .card-body > div > div > div .text-muted.fs-7.cp-description-clamped.cp-description-expanded {
            max-height: none !important;
        }

        :root.is-atp-page.cp-text-expansion-enabled #kt_app_content .card:not(#custom-summary-banner) .card-body > div > div > div .text-muted.fs-7.cp-description-clamped.cp-description-expanded::after {
            opacity: 0 !important;
        }

        /* Collapsible container styling */
        .cp-collapse-container {
            margin-top: 0.5rem;
        }

        .cp-collapse-toggle {
            cursor: pointer;
            user-select: none;
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            font-size: 0.8rem;
            font-weight: 600;
            color: #009ef7;
            background: transparent;
            border: none;
            padding: 0;
            margin-bottom: 0.5rem;
        }

        .cp-collapse-toggle:hover {
            color: #0095e8;
            text-decoration: underline;
        }

        .cp-collapse-content {
            display: none;
            flex-direction: column;
            gap: 0.5rem;
        }

        .cp-collapse-content.expanded {
            display: flex !important;
        }

        #custom-settings-modal {
            position: fixed;
            inset: 0;
            background: rgba(0, 0, 0, 0.5);
            backdrop-filter: blur(4px);
            z-index: 1099;
            display: none;
            align-items: center;
            justify-content: center;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        #custom-settings-modal.active {
            display: flex;
            opacity: 1;
        }
        .custom-settings-dialog {
            background: var(--bs-body-bg, #ffffff);
            color: var(--bs-body-color, #3f4254);
            width: 100%;
            max-width: 450px;
            max-height: 80vh;
            border-radius: 0.75rem;
            box-shadow: 0 0.5rem 1.5rem rgba(0, 0, 0, 0.15);
            transform: translateY(-20px);
            transition: transform 0.3s ease;
            overflow-x: hidden;
            overflow-y: scroll;
        }
        #custom-settings-modal.active .custom-settings-dialog {
            transform: translateY(0);
        }

        /* Hide scrollbar for Chrome, Safari, and Opera */
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }

        /* Hide scrollbar for IE, Edge, and Firefox */
        .no-scrollbar {
          -ms-overflow-style: none;  /* IE and legacy Edge */
          scrollbar-width: none;     /* Firefox and modern browsers */
        }

        /* Compact the calendar legend directly following the calendar card. */
        .card[x-data*="openEvent"] + .card.mt-5 {
            display: flex !important;
            flex-direction: row !important;
            align-items: center !important;
            flex-wrap: wrap !important;
            gap: 0.5rem 1rem !important;
            margin-top: 0.75rem !important;
            border: 0 !important;
            background: transparent !important;
            box-shadow: none !important;
        }

        .card[x-data*="openEvent"] + .card.mt-5 > .card-header {
            display: block !important;
            flex: 0 0 auto !important;
            min-height: 0 !important;
            padding: 0 !important;
            border: 0 !important;
        }

        .card[x-data*="openEvent"] + .card.mt-5 > .card-header .card-title {
            margin: 0 !important;
            font-size: 1.25rem !important;
        }

        .card[x-data*="openEvent"] + .card.mt-5 > .card-body {
            display: flex !important;
            flex: 1 1 auto !important;
            align-items: center !important;
            gap: 0.5rem 1rem !important;
            padding: 0 !important;
        }

        .card[x-data*="openEvent"] + .card.mt-5 > .card-body > div {
            gap: 0.4rem !important;
        }

        .cp-submission-description {
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 2;
            overflow: hidden;
            white-space: normal;
            cursor: pointer;
            margin: 0 1.25rem 1rem;
        }

        .cp-submission-description.is-expanded {
            display: block;
            -webkit-line-clamp: unset;
            overflow: visible;
        }

        .form-switch .form-check-input {
          width: 4rem;
        }
    `;

    // document-start can run before <head> exists.
    if (typeof GM_addStyle !== 'undefined') {
        GM_addStyle(customCSS);
    } else {
        const styleNode = document.createElement('style');
        styleNode.textContent = customCSS;
        const addStyle = () => (document.head || document.documentElement).appendChild(styleNode);
        if (document.head || document.documentElement) addStyle();
        else document.addEventListener('DOMContentLoaded', addStyle, { once: true });
    }

    const textarea = document.querySelector('textarea[name="catatan"]');

    if (textarea) {
        textarea.rows = 6;
    } else {
        const observer = new MutationObserver((mutations, obs) => {
            const el = document.querySelector('textarea[name="catatan"]');
            if (el) {
                el.rows = 6;
                obs.disconnect();
            }
        });
        observer.observe(document.body, { childList: true, subtree: true });
    }

    let metronicRetryCount = 0;
    function safeInitMetronic() {
        if (typeof KTMenu !== 'undefined' && typeof KTMenu.createInstances === 'function') {
            KTMenu.createInstances();
        } else if (metronicRetryCount < 50) {
            // Stop retrying after five seconds if the page does not load Metronic.
            metronicRetryCount++;
            setTimeout(safeInitMetronic, 100);
        }
    }

    function setupCollapsibles() {
        const containers = document.querySelectorAll('.card-body .d-flex.flex-column.gap-1');

        containers.forEach(container => {
            let wrapper = container.querySelector(':scope > .cp-collapse-container');
            let toggleBtn, contentDiv;

            if (!wrapper) {
                wrapper = document.createElement('div');
                wrapper.className = 'cp-collapse-container';

                toggleBtn = document.createElement('button');
                toggleBtn.type = 'button';
                toggleBtn.className = 'cp-collapse-toggle';

                contentDiv = document.createElement('div');
                contentDiv.className = 'cp-collapse-content'; // collapsed by default

                wrapper.appendChild(toggleBtn);
                wrapper.appendChild(contentDiv);
                container.appendChild(wrapper);

                toggleBtn.addEventListener('click', () => {
                    const isExpanded = contentDiv.classList.toggle('expanded');
                    updateButtonText(isExpanded);
                });
            } else {
                toggleBtn = wrapper.querySelector('.cp-collapse-toggle');
                contentDiv = wrapper.querySelector('.cp-collapse-content');
            }

            const allItems = container.querySelectorAll('.d-flex.align-items-center.bg-light');
            if (allItems.length === 0) return;

            let hasMovedItems = false;
            allItems.forEach(item => {
                if (item.parentNode !== contentDiv) {
                    contentDiv.appendChild(item);
                    hasMovedItems = true;
                }
            });

            function updateButtonText(isExpanded) {
                toggleBtn.innerHTML = isExpanded
                    ? `<span><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-caret-up-fill" viewBox="0 0 16 16">
                    <path d="m7.247 4.86-4.796 5.481c-.566.647-.106 1.659.753 1.659h9.592a1 1 0 0 0 .753-1.659l-4.796-5.48a1 1 0 0 0-1.506 0z"/>
                  </svg></span> Hide all ATP (${allItems.length})`
                    : `<span><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-caret-down-fill" viewBox="0 0 16 16">
                    <path d="M7.247 11.14 2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z"/>
                  </svg></span> Show all ATP (${allItems.length})`;
            }

            // Set initial text if not already set
            if (hasMovedItems || !toggleBtn.textContent.includes('ATP')) {
                updateButtonText(contentDiv.classList.contains('expanded'));
            }
        });
    }

    setupCollapsibles();

    // Rewrite ATP labels
    function rewriteLabels() {
        const originalText = rewriteLabels.originalText || (rewriteLabels.originalText = new WeakMap());
        const originalAttrs = rewriteLabels.originalAttrs || (rewriteLabels.originalAttrs = new WeakMap());
        const getOriginalAttr = (element, name) => {
            let values = originalAttrs.get(element);
            if (!values) { values = new Map(); originalAttrs.set(element, values); }
            if (!values.has(name)) values.set(name, element.getAttribute(name));
            return values.get(name);
        };
        const mapelCards = document.querySelectorAll('.card[data-mapel-card]');

        mapelCards.forEach(card => {
            const headerTitleEl = card.querySelector('.card-header [data-buka-mapel], .card-header h3');
            if (!headerTitleEl) return;

            const rawTitle = headerTitleEl.getAttribute('data-buka-mapel') || headerTitleEl.textContent.trim();

            // Extract ONLY uppercase letters from the title (e.g., "Prakarya Budi Daya" -> "PBD")
            // If there are no explicit capitals, it falls back to grabbing initials of words.
            let mapelCode = (rawTitle.match(/[A-Z]/g) || []).join('');

            if (rawTitle.startsWith('Bahasa')) {
                let initT = 'B.'
                let langT = 'LANG'
                if (rawTitle.includes('Indonesia')) {
                    langT = `ID`;
                }
                else if (rawTitle.includes('Inggris')) {
                    langT = 'EN';
                }
                else {
                    langT = (rawTitle.match(/[A-Z]/g) || []).join('').slice(1);
                }
                mapelCode = [initT, langT].join('');
            }
            if (rawTitle == 'Informatika') {
                mapelCode = 'IMT';
            }
            else if (rawTitle == 'Matematika') {
                mapelCode = 'MTK';
            }
            else if (rawTitle == 'Sejarah') {
                mapelCode = 'SJR';
            }

            if (!mapelCode || mapelCode.length < 2) {
                mapelCode = rawTitle.split(/\s+/).map(word => word[0] ? word[0].toUpperCase() : '').join('');
            }

            const cpSections = card.querySelectorAll('.card-body > div.border-bottom, .card-body > div:not(.border-bottom)');

            cpSections.forEach((section, cpIndex) => {
                const cpAutoNum = cpIndex + 1;

                const cpHeading = section.querySelector('h5.fw-bold');
                if (cpHeading) {
                    const walker = document.createTreeWalker(cpHeading, NodeFilter.SHOW_TEXT, null, false);
                    let node;
                    while (node = walker.nextNode()) {
                        if (!originalText.has(node)) originalText.set(node, node.nodeValue);
                        const sourceText = originalText.get(node);
                        if (sourceText.includes('CP')) {
                            // Extract the old number (e.g., 358 from CP358)
                            const match = sourceText.match(/CP(\d+)/);
                            const oldNum = match ? match[1] : '';

                            node.nodeValue = sourceText.replace(/CP\d+/, `CP-${mapelCode}-${cpAutoNum} [${oldNum}]`);
                        }
                    }
                }

                // Update CP Button attributes
                const cpButton = section.querySelector('.btn-open-submit[data-title*="CP"]');
                if (cpButton) {
                    let titleAttr = getOriginalAttr(cpButton, 'data-title');
                    let contextAttr = getOriginalAttr(cpButton, 'data-context');
                    let submitLabel = getOriginalAttr(cpButton, 'data-submit-label');

                    if (titleAttr) {
                        const match = titleAttr.match(/CP(\d+)/);
                        const oldNum = match ? match[1] : '';
                        cpButton.setAttribute('data-title', titleAttr.replace(/CP\d+/, `CP-${mapelCode}-${cpAutoNum} [${oldNum}]`));
                    }
                    if (contextAttr) {
                        const match = contextAttr.match(/CP(\d+)/);
                        const oldNum = match ? match[1] : '';
                        cpButton.setAttribute('data-context', contextAttr.replace(/CP\d+/, `CP-${mapelCode}-${cpAutoNum} [${oldNum}]`));
                    }
                    if (submitLabel) {
                        const match = submitLabel.match(/CP(\d+)/);
                        const oldNum = match ? match[1] : '';
                        cpButton.setAttribute('data-submit-label', submitLabel.replace(/CP\d+/, `CP-${mapelCode}-${cpAutoNum} [${oldNum}]`));
                    }
                }

                // Update sub-item TPs
                const tpRows = section.querySelectorAll('.d-flex.align-items-center.bg-light');
                tpRows.forEach((tpRow, tpIndex) => {
                    const tpAutoNum = tpIndex + 1;
                    const tpButton = tpRow.querySelector('.btn-open-submit[data-title*="TP"]');

                    if (tpButton) {
                        let titleAttr = getOriginalAttr(tpButton, 'data-title');
                        let contextAttr = getOriginalAttr(tpButton, 'data-context');

                        if (titleAttr) {
                            const match = titleAttr.match(/TP(\d+\.\d+)/);
                            const oldNum = match ? match[1] : '';
                            tpButton.setAttribute('data-title', titleAttr.replace(/TP\d+\.\d+/, `TP-${mapelCode}-${cpAutoNum}.${tpAutoNum} [${oldNum}]`));
                        }
                        if (contextAttr) {
                            const match = contextAttr.match(/TP(\d+\.\d+)/);
                            const oldNum = match ? match[1] : '';
                            tpButton.setAttribute('data-context', contextAttr.replace(/TP\d+\.\d+/, `TP-${mapelCode}-${cpAutoNum}.${tpAutoNum} [${oldNum}]`));
                        }
                    }
                });
            });
        });
    }

    rewriteLabels();

    // Run after page load and ensure it sweeps elements cleanly
    window.addEventListener('load', () => {
        setTimeout(rewriteLabels, 300);
    });

    function insertDashboardSummaryCard() {
        if (!window.location.pathname.includes('/siswa/atp')) return;

        const appContent = document.querySelector('#kt_app_content.app-content');
        if (!appContent) return;

        if (appContent.querySelector('#custom-summary-banner')) return;

        let totalT = 0;
        let totalTS = 0;
        let totalSB = 0;
        let totalHidden = 0;

        // Read user preference from settings (defaults to 'cp')
        const countMode = localStorage.getItem('tampermonkey_count_mode') || 'cp';
        const mapelCards = document.querySelectorAll('.card[data-mapel-card]');

        mapelCards.forEach(card => {
            if (getComputedStyle(card).display === 'none') {
                totalHidden++;
            }
            else {
                if (countMode === 'atp') {
                    const collapseContainers = card.querySelectorAll('.cp-collapse-content');
                    collapseContainers.forEach(container => {
                        const spans = container.querySelectorAll('span.badge');
                        spans.forEach(span => {
                            const text = span.textContent.trim();
                            if (text === 'T') {
                                totalT++;
                            } else if (text === 'TS') {
                                totalTS++;
                            } else if (text === 'SB') {
                                totalSB++;
                            }
                        });
                    });
                } else {
                    const badges = card.querySelectorAll('.badge.fs-8');
                    badges.forEach(badge => {
                        const text = badge.textContent.trim();
                        if (text.includes('CP: T —') || text === 'T' || (text.includes('Tercapai') && !text.includes('Sebagian'))) {
                            totalT++;
                        }
                        if (text.includes('CP: TS') || text === 'TS') {
                            totalTS++;
                        }
                        if (text.includes('CP: SB') || text === 'SB') {
                            totalSB++;
                        }
                    });
                }
            }
        });
        const bannerDiv = document.createElement('div');
        bannerDiv.id = 'custom-summary-banner';
        bannerDiv.className = 'card mb-5 shadow-sm';

        const totalPercent = (((totalTS + totalT) / (totalTS + totalT + totalSB)) * 100).toFixed(0);

        let hiddenSubjectCount = '';
        if (totalHidden > 0) {
            hiddenSubjectCount = '<code class="text-warning">' + totalHidden + ' Hidden Subjects</code>';
        }

        bannerDiv.innerHTML = `
            <div class="card-body py-4 px-5">
                <div class="d-flex align-items-center justify-content-between flex-wrap gap-3">
                    <div class="d-flex align-items-center">
                        <div class="symbol symbol-45px me-4">
                            <span class="symbol-label bg-light-primary text-primary fs-2 fw-bold">
                                <i class="ki-outline ki-chart-line-star fs-2x text-primary"></i>
                            </span>
                        </div>
                        <div>
                            <h4 class="fw-bold text-gray-800 mb-1">Learning Progress Statistics</h4>
                            <span class="text-muted fs-7">Accumulated overview of your current learning milestones. ${hiddenSubjectCount}</span>
                        </div>
                    </div>

                    <div class="d-flex align-items-center gap-3 flex-wrap">
                        <!-- T Counter (New) -->
                        <div class="bg-light-success ps-3 pe-4 py-2 rounded-pill d-flex align-items-center">
                            <span class="badge badge-circle badge-success me-2">T</span>
                            <span class="text-gray-800 fw-bold fs-6 me-1">${totalT}</span>
                            <span class="text-muted fs-8">Tercapai</span>
                        </div>

                        <!-- TS Counter -->
                        <div class="bg-light-info ps-3 pe-4 py-2 rounded-pill d-flex align-items-center">
                            <span class="badge badge-circle badge-info me-2">TS</span>
                            <span class="text-gray-800 fw-bold fs-6 me-1">${totalTS}</span>
                            <span class="text-muted fs-8">Tercapai Sebagian</span>
                        </div>

                        <!-- SB Counter -->
                        <div class="bg-light-warning ps-3 pe-4 py-2 rounded-pill d-flex align-items-center">
                            <span class="badge badge-circle badge-warning me-2">SB</span>
                            <span class="text-gray-800 fw-bold fs-6 me-1">${totalSB}</span>
                            <span class="text-muted fs-8">Sedang Berjalan</span>
                        </div>

                        <!-- Percent -->
                        <div class="ps-3 pe-4 py-2 d-flex align-items-center">
                            <span class="text-gray-800 fw-bold fs-6 me-1">${totalPercent}</span>
                            <span class="text-muted fs-8">%</span>
                        </div>
                    </div>
                </div>
            </div>
        `;

        appContent.insertBefore(bannerDiv, appContent.firstChild);
    }

    window.addEventListener('load', () => {
        setTimeout(insertDashboardSummaryCard, 600);
    });

    // Retrieve saved hidden subjects
    function getHiddenSubjects() {
        try {
            return new Set(
                JSON.parse(localStorage.getItem(SUBJECT_FILTER_KEY) || '[]')
            );
        } catch {
            return new Set();
        }
    }

    // Save hidden subjects
    function saveHiddenSubjects(hiddenSubjects) {
        localStorage.setItem(
            SUBJECT_FILTER_KEY,
            JSON.stringify([...hiddenSubjects])
        );
    }

    // Apply visibility to all subject cards
    function applySubjectVisibility() {
        const hiddenSubjects = getHiddenSubjects();

        document.querySelectorAll('[data-mapel-card]').forEach(card => {
            const header = card.querySelector('[data-buka-mapel]');
            if (!header) return;

            const subjectName = header.dataset.bukaMapel;

            card.style.display = hiddenSubjects.has(subjectName)
                ? 'none'
                : '';
        });
    }

    // Generate subject checkboxes inside the settings modal
    function renderSubjectFilters() {
        const container = document.getElementById('subject-filter-list');
        if (!container) return;

        const hiddenSubjects = getHiddenSubjects();
        const subjects = new Map();

        document.querySelectorAll('[data-mapel-card]').forEach(card => {
            const header = card.querySelector('[data-buka-mapel]');
            if (!header) return;

            const subjectName = header.dataset.bukaMapel;

            // Avoid duplicate subject entries
            if (!subjects.has(subjectName)) {
                subjects.set(subjectName, subjectName);
            }
        });

        container.replaceChildren();

        if (subjects.size === 0) {
            container.textContent = 'Tidak ada mata pelajaran ditemukan.';
            return;
        }

        subjects.forEach(subjectName => {
            const label = document.createElement('label');

            label.className = 'form-check form-check-custom form-check-solid';
            label.style.cursor = 'pointer';

            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.className = 'form-check-input';
            checkbox.checked = !hiddenSubjects.has(subjectName);

            const text = document.createElement('span');
            text.className = 'form-check-label text-gray-700 fs-7';
            text.textContent = subjectName;

            checkbox.addEventListener('change', () => {
                const currentHidden = getHiddenSubjects();

                if (checkbox.checked) {
                    currentHidden.delete(subjectName);
                } else {
                    currentHidden.add(subjectName);
                }

                saveHiddenSubjects(currentHidden);
                applySubjectVisibility();
            });

            label.append(checkbox, text);
            container.appendChild(label);
        });
    }

    function addProgressBars() {
        document.querySelectorAll('[data-mapel-card]').forEach(card => {
            const existingBars = card.querySelectorAll('.progress-bar');

            existingBars.forEach(bar => {
                // Prevent duplicate insertion
                if (bar.nextElementSibling?.classList.contains('bg-info')) {
                    return;
                }

                const newBar = document.createElement('div');
                newBar.className = 'progress-bar bg-info';
                newBar.style.width = '0%';

                // Insert immediately after the existing progress bar
                bar.after(newBar);
            });
        });
    }

    // Run when the page loads
    addProgressBars();

    function updateProgressBars() {
        document.querySelectorAll('[data-mapel-card]').forEach(card => {

            // Select only CP elements (must have both attributes)
            const cpElements = card.querySelectorAll(
                '[data-status][data-cp]'
            );

            const totalCP = cpElements.length;

            // Count TS (3) and T (4)
            const completedCP = [...cpElements].filter(el => {
                const status = el.dataset.status;
                return status === '3';
            }).length;

            // Calculate percentage
            const percentage = totalCP > 0
                ? (completedCP / totalCP) * 100
                : 0;

            // Find the existing progress container
            const progressContainer = card.querySelector(
                '.atp-progress-wrap .progress'
            );

            if (!progressContainer) return;

            // Find or create the info progress bar
            let infoBar = progressContainer.querySelector('.progress-bar.bg-info');

            if (!infoBar) {
                infoBar = document.createElement('div');
                infoBar.className = 'progress-bar bg-info';
                progressContainer.appendChild(infoBar);                
            }
            // Update progress
            infoBar.style.width = `${percentage}%`;
            infoBar.title = `${completedCP} dari ${totalCP} CP tercapai`;
        });
        requestAnimationFrame(() => {
            document.querySelectorAll('.progress-bar').forEach(bar => {
                bar.getAnimations().forEach(anim => {
                    // Only sync the keyframe animation, not the width transition
                    if (anim.animationName === 'opacity-blink-slow') {
                        anim.startTime = 0;
                    }
                });
            });
        });
    }

    // Initial update
    updateProgressBars();

    function updateCpPercentages() {
        document.querySelectorAll('[data-mapel-card]').forEach(card => {
            const cpSpans = [...card.querySelectorAll('span[data-cp]')];
            const percentBox = card.querySelector(
                '.atp-progress-wrap > .flex-shrink-0.text-end.lh-sm'
            );
            const mainPercent = percentBox?.querySelector(':scope > .fw-bold.fs-5');
            if (!mainPercent) return;
    
            let indicator = mainPercent.querySelector('[data-cp-percent]');
    
            // No status 3 CP in this card: remove any existing indicator.
            if (!cpSpans.some(span => span.dataset.status === '3')) {
                indicator?.remove();
                return;
            }
    
            const qualifyingCount = cpSpans.filter(span =>
                ['3', '4'].includes(span.dataset.status)
            ).length;
            
            const percent = cpSpans.length
                ? Math.round((qualifyingCount / cpSpans.length) * 100)
                : 0;
    
            if (!indicator) {
                indicator = document.createElement('div');
                indicator.className = 'fw-bold fs-5 opacity-50 d-inline';
                indicator.dataset.cpPercent = '';
                mainPercent.appendChild(indicator);
            }
    
            indicator.textContent = ` > ${percent}%`;
        });
    }

    function isAttendanceAutomationEnabled() {
        return localStorage.getItem(attendanceAutomationSetting) === 'true';
    }

    function waitForAttendanceElement(selector, timeout = 15000) {
        return new Promise((resolve, reject) => {
            const found = document.querySelector(selector);
            if (found) return resolve(found);

            const observer = new MutationObserver(() => {
                const element = document.querySelector(selector);
                if (element) {
                    observer.disconnect();
                    resolve(element);
                }
            });

            observer.observe(document.documentElement, { childList: true, subtree: true });
            setTimeout(() => {
                observer.disconnect();
                reject(new Error(`Could not find: ${selector}`));
            }, timeout);
        });
    }

    async function runAttendanceAutomation() {
        if (
            attendanceAutomationStarted ||
            !isAttendanceAutomationEnabled() ||
            !window.location.pathname.includes('/siswa/dashboard')
        ) return;

        attendanceAutomationStarted = true;
        const runId = ++attendanceAutomationRunId;

        try {
            const form = await waitForAttendanceElement('form[action*="/siswa/presensi"]');
            if (!isAttendanceAutomationEnabled() || runId !== attendanceAutomationRunId) {
                attendanceAutomationStarted = false;
                return;
            }

            const present = form.querySelector('input[type="radio"][name="status"][value="1"]');
            if (!present) throw new Error('Status 1 radio option was not found.');
            present.click();

            const submit = form.querySelector('button[type="submit"], input[type="submit"]');
            if (!submit) throw new Error('Submit button was not found.');
            if (isAttendanceAutomationEnabled() && runId === attendanceAutomationRunId) submit.click();
        } catch (error) {
            console.error('Attendance automation failed:', error);
        }
    }

    function initUserMenuEnhancements() {
        const userMenu = document.querySelector('.menu.menu-sub-dropdown');
        if (!userMenu) return;

        // Load saved theme preference on startup
        const savedTheme = localStorage.getItem('tampermonkey_theme_mode') || 'light';
        document.documentElement.setAttribute('data-bs-theme', savedTheme);

        if (!userMenu.querySelector('#custom-settings-trigger')) {
            const settingsItem = document.createElement('div');
            settingsItem.className = 'menu-item px-5';
            settingsItem.id = 'custom-settings-trigger';
            settingsItem.innerHTML = `
                <a href="#" class="menu-link px-5">
                    <span class="menu-icon"><i class="ki-outline ki-setting-2 fs-4"></i></span>
                    <span class="menu-title">Pengaturan Script</span>
                </a>
            `;
            const logoutControl = userMenu.querySelector(
                'form[action*="logout"], a[href*="logout"], button[name*="logout"]'
            );
            const logoutItem = logoutControl?.closest('.menu-item') || logoutControl;
            userMenu.insertBefore(settingsItem, logoutItem || null);

            settingsItem.querySelector('a').addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                e.stopImmediatePropagation();
                openSettingsModal();
            }, true);
        }

        // Build the Settings Modal Overlay DOM (hidden by default)
        if (!document.getElementById('custom-settings-modal')) {
            const modalWrapper = document.createElement('div');
            modalWrapper.id = 'custom-settings-modal';
            modalWrapper.innerHTML = `
                <div class="custom-settings-dialog no-scrollbar">
                    <div class="card-header d-flex align-items-center justify-content-between p-4 border-bottom">
                        <div class="d-flex fw-bold m-0 align-items-center ps-2"><i class="ki-outline ki-setting-3 fs-2 me-2"></i> <h5 class="mb-0">Pengaturan Script</h5></div>
                        <button type="button" class="btn btn-sm btn-icon btn-light-danger" id="close-settings-modal">
                            <i class="ki-outline ki-cross fs-2"></i>
                        </button>
                    </div>
                    <div class="card-body p-5">
                        <div class="d-flex flex-column gap-4">
                            <!-- Theme Controller Option -->
                            <div style="display: grid; grid-template-columns: 8fr 2fr; align-items: center; gap: 1rem;">
                                <div style="min-width: 0;">
                                    <div class="fw-bold text-gray-800">Mode Tampilan (Theme)</div>
                                    <span class="text-muted fs-7">Pilih tema terang atau gelap untuk portal.</span>
                                </div>
                                <div style="display: flex; justify-content: flex-end;">
                                    <div class="btn-group w-100" role="group">
                                        <button type="button" class="btn btn-sm btn-light-primary ${savedTheme === 'light' ? 'active' : ''}" id="theme-light-btn">Terang</button>
                                        <button type="button" class="btn btn-sm btn-light-primary ${savedTheme === 'dark' ? 'active' : ''}" id="theme-dark-btn">Gelap</button>
                                    </div>
                                </div>
                            </div>

                            <!-- Counting Mode Controller (Strict 8:2 Ratio via CSS Grid) -->
                            <div style="display: grid; grid-template-columns: 8fr 2fr; align-items: center; gap: 1rem;">
                                <div style="min-width: 0;">
                                    <div class="fw-bold text-gray-800">Metode Hitung Statistik</div>
                                    <span class="text-muted fs-7">Hitung berdasarkan Level CP atau detail ATP.</span>
                                </div>
                                <div style="display: flex; justify-content: flex-end;">
                                    <div class="btn-group w-100" role="group">
                                        <button type="button" class="btn btn-sm btn-light-primary ${localStorage.getItem('tampermonkey_count_mode') !== 'atp' ? 'active' : ''}" id="count-cp-btn">CP</button>
                                        <button type="button" class="btn btn-sm btn-light-primary ${localStorage.getItem('tampermonkey_count_mode') === 'atp' ? 'active' : ''}" id="count-atp-btn">ATP</button>
                                    </div>
                                </div>
                            </div>

                            <!-- Card description text expansion -->
                            <div style="display: grid; grid-template-columns: 8fr 2fr; align-items: center; gap: 1rem;">
                                <div style="min-width: 0;">
                                    <div class="fw-bold text-gray-800">Batasi Deskripsi CP</div>
                                    <span class="text-muted fs-7">Sembunyikan dan klik untuk perluas deskripsi CP.</span>
                                </div>
                                <div style="display: flex; justify-content: flex-end;">
                                    <div class="form-check form-switch form-check-custom form-check-solid">
                                        <input class="form-check-input" type="checkbox" id="text-expansion-toggle" ${localStorage.getItem('tampermonkey_text_expansion') !== 'false' ? 'checked' : ''}>
                                    </div>
                                </div>
                            </div>

                            <!-- Attendance automation -->
                            <div style="display: grid; grid-template-columns: 8fr 2fr; align-items: center; gap: 1rem;">
                                <div style="min-width: 0;">
                                    <div class="fw-bold text-gray-800">Presensi Otomatis</div>
                                    <span class="text-muted fs-7">Otomatis mengisi presensi dengan status hadir saat berada di dashboard siswa.</span>
                                </div>
                                <div style="display: flex; justify-content: flex-end;">
                                    <div class="form-check form-switch form-check-custom form-check-solid">
                                        <input class="form-check-input" type="checkbox" id="attendance-automation-toggle" ${isAttendanceAutomationEnabled() ? 'checked' : ''}>
                                    </div>
                                </div>
                            </div>

                            <!-- Subject Visibility Controller -->
                            <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                                <div>
                                    <div class="fw-bold text-gray-800">Filter Mata Pelajaran</div>
                                    <span class="text-muted fs-7">
                                        Pilih mata pelajaran yang ingin ditampilkan.
                                    </span>
                                </div>

                                <div id="subject-filter-list"
                                    style="
                                        display: grid;
                                        grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
                                        gap: 0.5rem;
                                        max-height: 220px;
                                        overflow-y: auto;
                                        padding: 0.5rem;
                                    ">
                                    <span class="text-muted fs-7">Memuat mata pelajaran...</span>
                                </div>

                                <div style="display:flex;">
                                    <button type="button" class="btn btn-sm btn-light-warning" id="clear-hidden-subjects">
                                        Reset Selection
                                    </button>
                                </div>
                            </div>


                            <div class="separator my-2"></div>

                            <!-- Script Version Info -->
                            <div style="display: grid; grid-template-columns: 8fr 2fr; align-items: center; gap: 1rem;">
                                <div style="min-width: 0;">
                                    <div class="fw-bold text-gray-800">Script Version</div>
                                    <span class="text-muted fs-7">PBxScripter v${scriptVersion} (Active)</span>
                                </div>
                                <div style="display: flex; justify-content: flex-end;">
                                    <span class="badge badge-light-success py-2 w-100 text-center d-block">${scriptState}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="card-footer d-flex justify-content-end p-3 border-top">
                        <button type="button" class="btn btn-sm btn-primary" id="save-settings-btn">Tutup & Simpan</button>
                    </div>
                </div>
            `;
            document.body.appendChild(modalWrapper);

            applySubjectVisibility();
            renderSubjectFilters();

            // Modal Controls Logic
            const modal = document.getElementById('custom-settings-modal');
            const closeBtn = document.getElementById('close-settings-modal');
            const saveBtn = document.getElementById('save-settings-btn');
            const lightBtn = document.getElementById('theme-light-btn');
            const darkBtn = document.getElementById('theme-dark-btn');
            const textExpansionToggle = document.getElementById('text-expansion-toggle');
            const attendanceAutomationToggle = document.getElementById('attendance-automation-toggle');
            const clearHiddenSubjects = document.getElementById('clear-hidden-subjects');

            textExpansionToggle.addEventListener('change', () => {
                const enabled = textExpansionToggle.checked;
                localStorage.setItem('tampermonkey_text_expansion', String(enabled));
                document.documentElement.classList.toggle('cp-text-expansion-enabled', enabled);
                updateDescriptionClamps();
            });

            attendanceAutomationToggle.addEventListener('change', () => {
                localStorage.setItem(attendanceAutomationSetting, String(attendanceAutomationToggle.checked));
                if (attendanceAutomationToggle.checked) {
                    runAttendanceAutomation();
                } else {
                    attendanceAutomationRunId++;
                    attendanceAutomationStarted = false;
                }
            });

            function clearHiddenSubject() {
                const currentHidden = getHiddenSubjects();
                const checkboxes = document.querySelectorAll("#subject-filter-list input[type='checkbox']");

                currentHidden.clear();

                checkboxes.forEach(checkbox => {
                    checkbox.checked = true;
                });

                saveHiddenSubjects(currentHidden);
                applySubjectVisibility();
            }

            function closeModal() {
                const existingBanner = document.getElementById('custom-summary-banner');
                if (existingBanner) existingBanner.remove();
                insertDashboardSummaryCard();

                modal.classList.remove('active');
                setTimeout(() => {
                    modal.style.display = 'none';
                }, 300);
            }

            clearHiddenSubjects.addEventListener('click', clearHiddenSubject);
            closeBtn.addEventListener('click', closeModal);
            saveBtn.addEventListener('click', closeModal);
            modal.addEventListener('click', (e) => {
                if (e.target === modal) closeModal();
            });

            // Theme Switcher Handlers
            lightBtn.addEventListener('click', () => {
                document.documentElement.setAttribute('data-bs-theme', 'light');
                localStorage.setItem('tampermonkey_theme_mode', 'light');
                lightBtn.classList.add('active');
                darkBtn.classList.remove('active');
            });

            darkBtn.addEventListener('click', () => {
                document.documentElement.setAttribute('data-bs-theme', 'dark');
                localStorage.setItem('tampermonkey_theme_mode', 'dark');
                darkBtn.classList.add('active');
                lightBtn.classList.remove('active');
            });

            const countCpBtn = document.getElementById('count-cp-btn');
            const countAtpBtn = document.getElementById('count-atp-btn');

            // Re-run summary banner calculation if on the dashboard
            countCpBtn.addEventListener('click', () => {
                localStorage.setItem('tampermonkey_count_mode', 'cp');
                countCpBtn.classList.add('active');
                countAtpBtn.classList.remove('active');
                if (typeof insertDashboardSummaryCard === 'function') {
                    const existingBanner = document.getElementById('custom-summary-banner');
                    if (existingBanner) existingBanner.remove();
                    insertDashboardSummaryCard();
                }
            });

            // Re-run summary banner calculation if on the dashboard
            countAtpBtn.addEventListener('click', () => {
                localStorage.setItem('tampermonkey_count_mode', 'atp');
                countAtpBtn.classList.add('active');
                countCpBtn.classList.remove('active');
                if (typeof insertDashboardSummaryCard === 'function') {
                    const existingBanner = document.getElementById('custom-summary-banner');
                    if (existingBanner) existingBanner.remove();
                    insertDashboardSummaryCard();
                }
            });
        }
    }

    let timeoutId = null;
    let setup = false;

    const savedTheme = localStorage.getItem('tampermonkey_theme_mode') || 'dark';
    document.documentElement.setAttribute('data-bs-theme', savedTheme);
    const textExpansionEnabled = localStorage.getItem('tampermonkey_text_expansion') !== 'false';
    document.documentElement.classList.toggle('cp-text-expansion-enabled', textExpansionEnabled);
    document.documentElement.classList.toggle('is-atp-page', window.location.pathname.startsWith('/siswa/atp'));

    function updateDescriptionClamps() {
        const selector = '#kt_app_content .card:not(#custom-summary-banner) .card-body > div > div > div .text-muted.fs-7';
        const shouldClamp = document.documentElement.classList.contains('is-atp-page') &&
            document.documentElement.classList.contains('cp-text-expansion-enabled');

        document.querySelectorAll(selector).forEach(description => {
            const wasExpanded = description.classList.contains('cp-description-expanded');
            description.classList.remove('cp-description-clamped', 'cp-description-expanded');
            description.removeAttribute('aria-expanded');
            if (!shouldClamp) return;

            const style = getComputedStyle(description);
            const lineHeight = parseFloat(style.lineHeight) || parseFloat(style.fontSize) * 1.5;
            if (description.scrollHeight > lineHeight * 2 + 1) {
                description.classList.add('cp-description-clamped');
                if (wasExpanded) {
                    description.classList.add('cp-description-expanded');
                    description.setAttribute('aria-expanded', 'true');
                }
            }
        });
    }
    updateDescriptionClamps();
    window.addEventListener('resize', updateDescriptionClamps);
    window.addEventListener('load', updateDescriptionClamps, { once: true });
    if (document.fonts?.ready) document.fonts.ready.then(updateDescriptionClamps);

    document.addEventListener('click', (e) => {
        if (e.target.closest('[data-kt-menu-trigger], .menu-sub-dropdown, .symbol')) {
            setTimeout(initUserMenuEnhancements, 50);
        }
    });

    document.addEventListener('click', (e) => {
        const description = e.target.closest('.text-muted.fs-7');
        if (!description || !description.matches(
            '#kt_app_content .card:not(#custom-summary-banner) .card-body > div > div > div .text-muted.fs-7.cp-description-clamped'
        )) return;

        const expanded = description.classList.toggle('cp-description-expanded');
        description.setAttribute('aria-expanded', String(expanded));
    });

    let pendingSubmissionDescription = '';
    let submissionOverlayObserver = null;
    let submissionOverlayTimer = null;

    function addDescriptionToSubmissionForm() {
        if (!pendingSubmissionDescription) return false;

        const visibleForms = [...document.querySelectorAll('form')].filter(form =>
            form.getClientRects().length > 0 && getComputedStyle(form).visibility !== 'hidden'
        );
        const overlayForm = form => form.closest('.modal, [role="dialog"], [class*="overlay"], [class*="modal"]');
        const submissionForm = visibleForms.find(form =>
            form.querySelector('input[type="file"], textarea') &&
            overlayForm(form)
        ) || visibleForms.find(overlayForm);
        if (!submissionForm) return false;

        const overlay = submissionForm.closest('.modal, [role="dialog"], [class*="overlay"], [class*="modal"]') || submissionForm;
        const host = overlay.querySelector('.modal-body') || submissionForm;
        let descriptionPanel = overlay.querySelector('#cp-submission-description');
        if (!descriptionPanel) {
            descriptionPanel = document.createElement('div');
            descriptionPanel.id = 'cp-submission-description';
            descriptionPanel.className = 'alert alert-light-primary cp-submission-description';
            descriptionPanel.setAttribute('role', 'button');
            descriptionPanel.setAttribute('tabindex', '0');
            descriptionPanel.setAttribute('aria-expanded', 'false');
            descriptionPanel.title = 'Click to expand description';
            const toggleDescription = () => {
                const expanded = descriptionPanel.classList.toggle('is-expanded');
                descriptionPanel.setAttribute('aria-expanded', String(expanded));
                descriptionPanel.title = expanded ? 'Click to collapse description' : 'Click to expand description';
            };
            descriptionPanel.addEventListener('click', toggleDescription);
            descriptionPanel.addEventListener('keydown', event => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    toggleDescription();
                }
            });

            const heading = [...overlay.querySelectorAll('h1, h2, h3, h4, h5, .modal-title')]
                .find(element => /kirim\s+bukti/i.test(element.textContent));
            const header = heading?.closest('.modal-header');
            const insertionPoint = header || heading;
            if (insertionPoint?.parentElement) {
                insertionPoint.insertAdjacentElement('afterend', descriptionPanel);
            } else {
                host.insertBefore(descriptionPanel, host.firstChild);
            }
        }
        descriptionPanel.textContent = pendingSubmissionDescription;
        descriptionPanel.classList.remove('is-expanded');
        descriptionPanel.setAttribute('aria-expanded', 'false');
        descriptionPanel.title = 'Click to expand description';
        return true;
    }

    document.addEventListener('click', (e) => {
        const submitButton = e.target.closest('.btn-open-submit');
        if (!submitButton) return;

        const description = submitButton.closest('.d-flex.justify-content-between')
            ?.querySelector('.text-muted.fs-7');
        if (!description || !description.textContent.trim()) return;
        pendingSubmissionDescription = description.textContent.trim();

        if (submissionOverlayObserver) submissionOverlayObserver.disconnect();
        clearTimeout(submissionOverlayTimer);
        if (addDescriptionToSubmissionForm()) return;

        submissionOverlayObserver = new MutationObserver(() => {
            if (addDescriptionToSubmissionForm()) {
                submissionOverlayObserver.disconnect();
                submissionOverlayObserver = null;
                clearTimeout(submissionOverlayTimer);
            }
        });
        submissionOverlayObserver.observe(document.body, { childList: true, subtree: true, attributes: true });
        submissionOverlayTimer = setTimeout(() => {
            if (submissionOverlayObserver) submissionOverlayObserver.disconnect();
            submissionOverlayObserver = null;
        }, 5000);
    }, true);

    function observePage() {
        if (!document.body || setup) return;
        setup = true;
    
        const observer = new MutationObserver((mutations) => {
            const isTyping = mutations.some(m =>
                m.target.tagName === 'INPUT' ||
                m.target.tagName === 'TEXTAREA'
            );
            if (isTyping) return;
    
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => {
                setupCollapsibles();
                rewriteLabels();
                updateProgressBars();
                updateCpPercentages();
                updateDescriptionClamps();
                applySubjectVisibility();
            }, 250);
    
            for (const mutation of mutations) {
                if (mutation.addedNodes.length) {
                    const dropdown = document.querySelector('.menu.menu-sub-dropdown');
                    if (dropdown && !dropdown.querySelector('#custom-settings-trigger')) {
                        initUserMenuEnhancements();
                    }
                }
            }
        });
    
        observer.observe(document.body, {
            childList: true,
            subtree: true,
            characterData: true,
            attributes: true,
            attributeFilter: ['data-status', 'data-value']
        });
    
        updateDescriptionClamps();
        updateCpPercentages();
    }

    if (document.body) observePage();
    else document.addEventListener('DOMContentLoaded', observePage, { once: true });

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', safeInitMetronic, { once: true });
    } else {
        safeInitMetronic();
    }

    runAttendanceAutomation();

    function openSettingsModal() {
        const modal = document.getElementById('custom-settings-modal');
        if (modal) {
            modal.style.display = 'flex';
            modal.style.pointerEvents = 'auto';
            setTimeout(() => {
                modal.classList.add('active');
            }, 10);
        }
        renderSubjectFilters();
    }
})();

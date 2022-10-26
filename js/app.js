/**
 * EXERCICES DE STYLE (D'UN PARSER) - Main Application Controller
 * v2.0.0
 */

(function () {
    let bundle = null;
    let parser = null;
    let activeCategory = "ALL";
    let activeQuery = "";
    let selectedPort = null;

    // DOM Elements
    const elements = {
        metricTotalPorts: document.getElementById('metric-total-ports'),
        metricParadigms: document.getElementById('metric-paradigms'),
        metricGrammarRules: document.getElementById('metric-grammar-rules'),
        metricLexiconEntries: document.getElementById('metric-lexicon-entries'),

        sentenceInput: document.getElementById('sentence-input'),
        parseBtn: document.getElementById('parse-btn'),
        parseStatusBadge: document.getElementById('parse-status-badge'),
        parseTokensBadge: document.getElementById('parse-tokens-badge'),

        indentedTreeBox: document.getElementById('indented-tree-box'),
        sexprTreeBox: document.getElementById('sexpr-tree-box'),
        tokensTableBody: document.getElementById('tokens-table-body'),

        // Ports Gallery
        portsSearchInput: document.getElementById('ports-search-input'),
        portsCategorySelect: document.getElementById('ports-category-select'),
        portsCountBadge: document.getElementById('ports-count-badge'),
        portsGrid: document.getElementById('ports-grid'),

        // Port Inspector
        inspectorLangName: document.getElementById('inspector-lang-name'),
        inspectorCategoryBadge: document.getElementById('inspector-category-badge'),
        inspectorParadigmText: document.getElementById('inspector-paradigm-text'),
        inspectorContrainteText: document.getElementById('inspector-contrainte-text'),
        inspectorMainFile: document.getElementById('inspector-main-file'),
        inspectorCodePreview: document.getElementById('inspector-code-preview'),
        copyCodeBtn: document.getElementById('copy-code-btn'),

        // Comparator
        comparatorSelectA: document.getElementById('comparator-select-a'),
        comparatorSelectB: document.getElementById('comparator-select-b'),
        comparatorTitleA: document.getElementById('comparator-title-a'),
        comparatorTitleB: document.getElementById('comparator-title-b'),
        comparatorContrainteA: document.getElementById('comparator-contrainte-a'),
        comparatorContrainteB: document.getElementById('comparator-contrainte-b'),
        comparatorCodeA: document.getElementById('comparator-code-a'),
        comparatorCodeB: document.getElementById('comparator-code-b'),

        // Reduced Simulator
        reducedInput: document.getElementById('reduced-input'),
        reducedAcceptBadge: document.getElementById('reduced-accept-badge'),
        reducedDoneBadge: document.getElementById('reduced-done-badge'),
        reducedExplain: document.getElementById('reduced-explain')
    };

    function init() {
        if (window.EXERCICES_BUNDLE) {
            bundle = window.EXERCICES_BUNDLE;
            setup();
        } else {
            console.error("Bundle not loaded.");
        }
    }

    function setup() {
        // Instantiate parser
        parser = StyleParserEngine.createParser({
            grammar: bundle.grammar,
            lexicon: bundle.lexicon,
            beam: 16
        });

        updateMetrics();
        populateComparatorSelects();
        bindEvents();
        renderPorts();

        // Initial parse
        executeParse(elements.sentenceInput.value.trim());

        // Initial selected port
        if (bundle.ports && bundle.ports.length > 0) {
            selectPort(bundle.ports.find(p => p.id === 'c') || bundle.ports[0]);
        }

        // Initial reduced test
        testReducedStream(elements.reducedInput.value.trim());

        // Initial comparator
        updateComparator();
    }

    function updateMetrics() {
        if (elements.metricTotalPorts) elements.metricTotalPorts.textContent = bundle.total_ports || 35;
        if (elements.metricGrammarRules) elements.metricGrammarRules.textContent = bundle.grammar.rules?.length || 43;
        if (elements.metricLexiconEntries) elements.metricLexiconEntries.textContent = Object.keys(bundle.lexicon.entries || {}).length || 74;

        const paradigms = new Set(bundle.ports.map(p => p.paradigm));
        if (elements.metricParadigms) elements.metricParadigms.textContent = paradigms.size;
    }

    function executeParse(sentence) {
        if (!sentence) return;
        const res = StyleParserEngine.parseSentence(parser, sentence);

        if (res.success) {
            elements.parseStatusBadge.className = 'badge badge-emerald';
            elements.parseStatusBadge.textContent = '✓ ANÁLISIS VÁLIDO (S)';
            elements.parseTokensBadge.textContent = `${res.tokens.length} TOKENS`;

            elements.sexprTreeBox.textContent = res.tree;
            elements.indentedTreeBox.textContent = StyleParserEngine.formatTreeIndented(res.tree);
        } else {
            elements.parseStatusBadge.className = 'badge badge-ruby';
            elements.parseStatusBadge.textContent = '✗ NO-PARSE (SIN COBERTURA)';
            elements.parseTokensBadge.textContent = `${res.tokens.length} TOKENS`;

            elements.sexprTreeBox.textContent = "(NO-PARSE)";
            elements.indentedTreeBox.textContent = "(El parser no pudo construir una hipótesis con símbolo raíz 'S' bajo la gramática actual)";
        }

        // Tokens table
        elements.tokensTableBody.innerHTML = '';
        res.tokens.forEach((tok, i) => {
            const tr = document.createElement('tr');
            const entries = parser.lexByWord.get(tok.toLowerCase()) || [];
            const cats = entries.map(e => parser.symStr(e.cat)).join(", ") || "DESCONOCIDO";
            tr.innerHTML = `
                <td style="font-family: var(--font-mono); color: var(--accent-violet);">#${i + 1}</td>
                <td style="font-weight: 600; color: #fff;">${escapeHtml(tok)}</td>
                <td><span class="badge badge-dim">${escapeHtml(cats)}</span></td>
            `;
            elements.tokensTableBody.appendChild(tr);
        });
    }

    function renderPorts() {
        const filtered = StyleParserEngine.filterPorts(bundle.ports, activeQuery, activeCategory);
        if (elements.portsCountBadge) {
            elements.portsCountBadge.textContent = `${filtered.length} / ${bundle.ports.length}`;
        }

        elements.portsGrid.innerHTML = '';

        filtered.forEach(p => {
            const card = document.createElement('div');
            card.className = 'port-card';
            if (selectedPort && selectedPort.id === p.id) {
                card.classList.add('active-card');
            }

            let badgeClass = 'badge-dim';
            if (p.category.includes('Esotérico')) badgeClass = 'badge-amber';
            else if (p.category.includes('Funcional') || p.category.includes('Lógico')) badgeClass = 'badge-violet';
            else if (p.category.includes('Estructural') || p.category.includes('Sistemas')) badgeClass = 'badge-cyan';
            else if (p.category.includes('Histórico')) badgeClass = 'badge-emerald';

            card.innerHTML = `
                <div>
                    <div class="port-card-title">
                        <span>${escapeHtml(p.name)}</span>
                        <span class="badge ${badgeClass}">${escapeHtml(p.category.split('/')[0].trim())}</span>
                    </div>
                    <div style="font-size: 0.75rem; color: var(--accent-violet); margin-top: 0.2rem;">${escapeHtml(p.paradigm)}</div>
                </div>
                <div class="port-card-desc">
                    ${escapeHtml(p.contrainte)}
                </div>
                <div style="font-size: 0.72rem; color: var(--text-dim); display: flex; justify-content: space-between;">
                    <span>📁 ${escapeHtml(p.main_file)}</span>
                    <span>${(p.total_bytes / 1024).toFixed(1)} KB</span>
                </div>
            `;

            card.addEventListener('click', () => {
                selectPort(p);
                document.querySelectorAll('.port-card').forEach(c => c.classList.remove('active-card'));
                card.classList.add('active-card');
            });

            elements.portsGrid.appendChild(card);
        });
    }

    function selectPort(p) {
        if (!p) return;
        selectedPort = p;

        elements.inspectorLangName.textContent = p.name;
        elements.inspectorCategoryBadge.textContent = p.category;
        elements.inspectorParadigmText.textContent = p.paradigm;
        elements.inspectorContrainteText.textContent = p.contrainte;
        elements.inspectorMainFile.textContent = `ports/${p.id}/${p.main_file}`;
        elements.inspectorCodePreview.textContent = p.code_preview || "(Sin código disponible)";
    }

    function populateComparatorSelects() {
        const ports = bundle.ports || [];
        elements.comparatorSelectA.innerHTML = '';
        elements.comparatorSelectB.innerHTML = '';

        ports.forEach(p => {
            const optA = document.createElement('option');
            optA.value = p.id;
            optA.textContent = `${p.name} [${p.category.split('/')[0].trim()}]`;
            if (p.id === 'c') optA.selected = true;
            elements.comparatorSelectA.appendChild(optA);

            const optB = document.createElement('option');
            optB.value = p.id;
            optB.textContent = `${p.name} [${p.category.split('/')[0].trim()}]`;
            if (p.id === 'prolog') optB.selected = true;
            elements.comparatorSelectB.appendChild(optB);
        });
    }

    function updateComparator() {
        const idA = elements.comparatorSelectA.value;
        const idB = elements.comparatorSelectB.value;
        const pA = bundle.ports.find(p => p.id === idA);
        const pB = bundle.ports.find(p => p.id === idB);

        if (pA) {
            elements.comparatorTitleA.textContent = `${pA.name} (${pA.main_file})`;
            elements.comparatorContrainteA.textContent = `Restricción: ${pA.contrainte}`;
            elements.comparatorCodeA.textContent = pA.code_preview || "";
        }
        if (pB) {
            elements.comparatorTitleB.textContent = `${pB.name} (${pB.main_file})`;
            elements.comparatorContrainteB.textContent = `Restricción: ${pB.contrainte}`;
            elements.comparatorCodeB.textContent = pB.code_preview || "";
        }
    }

    function testReducedStream(stream) {
        const res = StyleParserEngine.reducedAccepts(stream);

        if (res.accept) {
            elements.reducedAcceptBadge.className = 'badge badge-emerald';
            elements.reducedAcceptBadge.textContent = 'ACCEPT: TRUE (ACEPTA)';
        } else {
            elements.reducedAcceptBadge.className = 'badge badge-ruby';
            elements.reducedAcceptBadge.textContent = 'ACCEPT: FALSE (RECHAZA)';
        }

        if (res.done) {
            elements.reducedDoneBadge.className = 'badge badge-cyan';
            elements.reducedDoneBadge.textContent = 'DONE: TRUE (TERMINAL)';
        } else {
            elements.reducedDoneBadge.className = 'badge badge-amber';
            elements.reducedDoneBadge.textContent = 'DONE: FALSE (EN CURSO)';
        }

        if (res.accept) {
            elements.reducedExplain.textContent = `La corriente contiene al menos un verbo ('v') y concluyó con el punto de fin de oración ('.').`;
        } else if (!res.done) {
            elements.reducedExplain.textContent = `La corriente aún no concluyó; falta el punto terminal ('.').`;
        } else {
            elements.reducedExplain.textContent = `La corriente terminó con '.', pero carece de verbo ('v') para formar una oración válida.`;
        }
    }

    function bindEvents() {
        // Parse sentence button & enter
        elements.parseBtn.addEventListener('click', () => {
            executeParse(elements.sentenceInput.value.trim());
        });

        // Corpus sentence quick chips
        document.querySelectorAll('.chip-btn').forEach(chip => {
            chip.addEventListener('click', () => {
                const text = chip.getAttribute('data-sentence');
                elements.sentenceInput.value = text;
                executeParse(text);
            });
        });

        // Tabs
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const target = btn.getAttribute('data-tab');
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active-tab'));
                document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active-pane'));

                btn.classList.add('active-tab');
                const pane = document.getElementById(target);
                if (pane) pane.classList.add('active-pane');
            });
        });

        // Search & Category
        elements.portsSearchInput.addEventListener('input', (e) => {
            activeQuery = e.target.value;
            renderPorts();
        });

        elements.portsCategorySelect.addEventListener('change', (e) => {
            activeCategory = e.target.value;
            renderPorts();
        });

        // Copy Code
        elements.copyCodeBtn.addEventListener('click', () => {
            if (!selectedPort) return;
            navigator.clipboard.writeText(selectedPort.code_preview).then(() => {
                const orig = elements.copyCodeBtn.innerHTML;
                elements.copyCodeBtn.innerHTML = '✓ ¡Copiado!';
                setTimeout(() => { elements.copyCodeBtn.innerHTML = orig; }, 2000);
            });
        });

        // Comparator selects
        elements.comparatorSelectA.addEventListener('change', updateComparator);
        elements.comparatorSelectB.addEventListener('change', updateComparator);

        // Reduced simulator
        elements.reducedInput.addEventListener('input', (e) => {
            testReducedStream(e.target.value.trim());
        });
    }

    function escapeHtml(str) {
        if (!str) return "";
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();

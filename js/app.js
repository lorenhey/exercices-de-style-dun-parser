/**
 * EXERCICES DE STYLE (D'UN PARSER) — Controlador principal de la aplicación / Main Application Controller
 * v1.2.0
 */

(function () {
    let bundle = null;
    let parser = null;
    let activeCategory = "ALL";
    let activeQuery = "";
    let selectedPort = null;
    let currentLang = "es";
    let lastSentence = "";
    let lastReducedStream = "";
    let copyResetTimer = null;

    // 100% offline ES / EN UI dictionary (Spanish FIRST / default)
    const I18N = {
        es: {
            "page.title": "EXERCICES DE STYLE (D'UN PARSER) — Laboratorio Oulipiano de Sintaxis",
            "header.subtitle": "Un mismo parser sintáctico incremental reescrito bajo las restricciones de 35 lenguajes",
            "header.repo": "Repositorio GitHub",
            "doctrine.title": "Principio Oulipiano (Raymond Queneau, 1947):",
            "doctrine.invariant": "INVARIANTE: un parser sintáctico incremental",
            "doctrine.variation": "VARIACIÓN: el lenguaje de programación y su contrainte",
            "doctrine.question": "¿Cuántas formas distintas puede adoptar un algoritmo sin dejar de ser reconocible?",
            "metrics.portsTitle": "Estilos / Puertos",
            "metrics.portsSub": "Lenguajes y dialectos explorados",
            "metrics.paradigmsTitle": "Paradigmas y Restricciones",
            "metrics.paradigmsSub": "De C y Prolog a Brainfuck y Malbolge",
            "metrics.rulesTitle": "Reglas Gramaticales",
            "metrics.rulesSub": "Sintaxis generativa binaria/unaria",
            "metrics.lexiconTitle": "Entradas Léxicas",
            "metrics.lexiconSub": "Vocabulario y morfología castellana",
            "parser.title": "⚙️ Banco de Pruebas: Parser V7 en Vivo",
            "parser.statusValid": "✓ ANÁLISIS VÁLIDO (S)",
            "parser.statusNoParse": "✗ NO-PARSE (SIN COBERTURA)",
            "parser.noParseExplain": "(El parser no pudo construir una hipótesis con símbolo raíz 'S' bajo la gramática actual)",
            "parser.unknown": "DESCONOCIDO",
            "parser.inputLabel": "Oración a analizar incrementalmente (en castellano):",
            "parser.corpusLabel": "Oraciones canónicas del corpus:",
            "parser.parseBtn": "⚡ Analizar Sintácticamente (CKY + Beam)",
            "parser.tabIndent": "Árbol Unicode Indentado",
            "parser.tabSexpr": "S-Expression (Lisp AST)",
            "parser.tabTokens": "Desglose Léxico & Tokens",
            "parser.thToken": "Token",
            "parser.thCategories": "Categorías Léxicas",
            "gallery.title": "🎭 Le Musée: Galería de los 35 Estilos",
            "gallery.searchPlaceholder": "Buscar lenguaje (ej. Rust, Prolog, Brainfuck)...",
            "gallery.catAll": "Todas las familias (35)",
            "gallery.catSystems": "Estructural / Sistemas",
            "gallery.catFunctional": "Funcional Puro",
            "gallery.catLogic": "Lógico",
            "gallery.catOop": "Orientado a Objetos",
            "gallery.catHistorical": "Histórico / Arqueológico",
            "gallery.catEsoteric": "Esotérico (Brainfuck, etc.)",
            "inspector.paradigmLabel": "Paradigma:",
            "inspector.copyBtn": "📋 Copiar Código",
            "inspector.copyTitle": "Copiar código al portapapeles",
            "inspector.copied": "✓ ¡Copiado!",
            "inspector.contrainteLabel": "La Contrainte:",
            "inspector.noCode": "(Sin código disponible)",
            "comparator.title": "⚖️ Comparador Oulipiano: Dos Lenguajes, Un Mismo Algoritmo",
            "comparator.langA": "Lenguaje A:",
            "comparator.langB": "Lenguaje B:",
            "comparator.constraintPrefix": "Restricción: ",
            "reduced.title": "🔬 Autómata Reducido — Verificador de Corrientes (q/v/.)",
            "reduced.desc": "El benchmark mínimo común que conecta los puertos en lenguajes ultra-restrictivos (Brainfuck, Befunge, INTERCAL, Malbolge). Verifica la presencia obligatoria de al menos un verbo ('v') precedido o seguido de constituyentes nominales ('q') antes del punto terminal ('.').",
            "reduced.inputLabel": "Corriente de prueba (caracteres q, v, .):",
            "reduced.inputPlaceholder": "Ej. qv., v., qqqvqqq., qq.",
            "reduced.acceptTrue": "ACCEPT: TRUE (ACEPTA)",
            "reduced.acceptFalse": "ACCEPT: FALSE (RECHAZA)",
            "reduced.doneTrue": "DONE: TRUE (TERMINAL)",
            "reduced.doneFalse": "DONE: FALSE (EN CURSO)",
            "reduced.explainAccept": "La corriente contiene al menos un verbo ('v') y concluyó con el punto de fin de oración ('.').",
            "reduced.explainIncomplete": "La corriente aún no concluyó; falta el punto terminal ('.').",
            "reduced.explainReject": "La corriente terminó con '.', pero carece de verbo ('v') para formar una oración válida.",
            "footer.tribute": "Homenaje a Raymond Queneau y el Oulipo",
            "footer.quote": "«INVARIANTE: un parser incremental. VARIACIÓN: el lenguaje de programación.»"
        },
        en: {
            "page.title": "EXERCICES DE STYLE (D'UN PARSER) — Oulipian Syntax Workbench",
            "header.subtitle": "The same incremental syntactic parser rewritten under the constraints of 35 programming languages",
            "header.repo": "GitHub Repo",
            "doctrine.title": "Oulipian Principle (Raymond Queneau, 1947):",
            "doctrine.invariant": "INVARIANT: an incremental syntactic parser",
            "doctrine.variation": "VARIATION: the programming language and its contrainte",
            "doctrine.question": "How many different forms can an algorithm take without ceasing to be recognizable?",
            "metrics.portsTitle": "Styles / Ports",
            "metrics.portsSub": "Languages and dialects explored",
            "metrics.paradigmsTitle": "Paradigms & Constraints",
            "metrics.paradigmsSub": "From C and Prolog to Brainfuck and Malbolge",
            "metrics.rulesTitle": "Grammar Rules",
            "metrics.rulesSub": "Binary/unary generative syntax",
            "metrics.lexiconTitle": "Lexical Entries",
            "metrics.lexiconSub": "Spanish vocabulary and morphology",
            "parser.title": "⚙️ Workbench: Live Parser V7",
            "parser.statusValid": "✓ VALID PARSE (S)",
            "parser.statusNoParse": "✗ NO-PARSE (NO COVERAGE)",
            "parser.noParseExplain": "(The parser could not build a hypothesis rooted at 'S' under the current grammar)",
            "parser.unknown": "UNKNOWN",
            "parser.inputLabel": "Sentence to parse incrementally (in Spanish):",
            "parser.corpusLabel": "Canonical corpus sentences:",
            "parser.parseBtn": "⚡ Parse Syntactically (CKY + Beam)",
            "parser.tabIndent": "Indented Unicode Tree",
            "parser.tabSexpr": "S-Expression (Lisp AST)",
            "parser.tabTokens": "Lexical Breakdown & Tokens",
            "parser.thToken": "Token",
            "parser.thCategories": "Lexical Categories",
            "gallery.title": "🎭 Le Musée: Gallery of the 35 Styles",
            "gallery.searchPlaceholder": "Search language (e.g., Rust, Prolog, Brainfuck)...",
            "gallery.catAll": "All families (35)",
            "gallery.catSystems": "Structural / Systems",
            "gallery.catFunctional": "Pure Functional",
            "gallery.catLogic": "Logic",
            "gallery.catOop": "Object-Oriented",
            "gallery.catHistorical": "Historical / Archaeological",
            "gallery.catEsoteric": "Esoteric (Brainfuck, etc.)",
            "inspector.paradigmLabel": "Paradigm:",
            "inspector.copyBtn": "📋 Copy Code",
            "inspector.copyTitle": "Copy code to clipboard",
            "inspector.copied": "✓ Copied!",
            "inspector.contrainteLabel": "La Contrainte:",
            "inspector.noCode": "(No code available)",
            "comparator.title": "⚖️ Oulipian Comparator: Two Languages, One Algorithm",
            "comparator.langA": "Language A:",
            "comparator.langB": "Language B:",
            "comparator.constraintPrefix": "Constraint: ",
            "reduced.title": "🔬 Reduced Automaton — Stream Verifier (q/v/.)",
            "reduced.desc": "The minimal shared benchmark connecting ports in ultra-restrictive languages (Brainfuck, Befunge, INTERCAL, Malbolge). It checks for at least one verb ('v') preceded or followed by relative/nominal markers ('q') before the terminal period ('.').",
            "reduced.inputLabel": "Test stream (characters q, v, .):",
            "reduced.inputPlaceholder": "e.g. qv., v., qqqvqqq., qq.",
            "reduced.acceptTrue": "ACCEPT: TRUE",
            "reduced.acceptFalse": "ACCEPT: FALSE",
            "reduced.doneTrue": "DONE: TRUE (TERMINAL)",
            "reduced.doneFalse": "DONE: FALSE (IN PROGRESS)",
            "reduced.explainAccept": "The stream contains at least one verb ('v') and ended with the terminal period ('.').",
            "reduced.explainIncomplete": "The stream has not ended yet; the terminal period ('.') is missing.",
            "reduced.explainReject": "The stream ended with '.', but lacks a verb ('v') to form a valid sentence.",
            "footer.tribute": "Tribute to Raymond Queneau and Oulipo",
            "footer.quote": "“INVARIANT: an incremental parser. VARIATION: the programming language.”"
        }
    };

    const CATEGORY_EN = {
        "Estructural / Sistemas": "Structural / Systems",
        "Estructural / Didáctico": "Structural / Didactic",
        "Estructural / Científico": "Structural / Scientific",
        "Bajo Nivel / Hardware": "Low-Level / Hardware",
        "Estructural / Scripting": "Structural / Scripting",
        "Orientado a Objetos": "Object-Oriented",
        "Orientado a Objetos / Web": "Object-Oriented / Web",
        "Funcional Puro": "Pure Functional",
        "Funcional / Concurrente": "Functional / Concurrent",
        "Funcional": "Functional",
        "Funcional / Simbólico": "Functional / Symbolic",
        "Lógico": "Logic",
        "Vectorial / Array": "Array / Vector",
        "Científico / Matricial": "Scientific / Matrix",
        "Estadístico / Vectorial": "Statistical / Vector",
        "Simbólico": "Symbolic",
        "Histórico": "Historical",
        "Histórico / Negocios": "Historical / Business",
        "Histórico / Fundacional": "Historical / Foundational",
        "Histórico / Ortogonal": "Historical / Orthogonal",
        "Didáctico / Simbólico": "Didactic / Symbolic",
        "Scripting Clásico": "Classic Scripting",
        "Arqueológico": "Archaeological",
        "Esotérico / Minimalista": "Esoteric / Minimalist",
        "Esotérico / Bidimensional": "Esoteric / 2D",
        "Esotérico / Paródico": "Esoteric / Parodic",
        "Esotérico / Teatral": "Esoteric / Theatrical",
        "Esotérico / Criptográfico": "Esoteric / Cryptographic",
        "Otros": "Other"
    };

    const PORT_EN = {
        "c": { paradigm: "Procedural imperative", contrainte: "Manual memory management, node arena, compact structs." },
        "cpp": { paradigm: "Multiparadigm / RAII", contrainte: "Templates, std::variant, smart pointers, and hash maps." },
        "rust": { paradigm: "Strict memory safety", contrainte: "Borrow checker, lifetimes, algebraic enums, and strict ownership." },
        "ada": { paradigm: "Strong typing / Concurrency", contrainte: "Rigid package specifications and strict range checks." },
        "pascal": { paradigm: "Classic structured programming", contrainte: "Explicit Wirthian syntax, begin-end blocks, and typed pointers." },
        "fortran": { paradigm: "Numerical computing", contrainte: "Modules, intrinsic arrays, and historical scientific conventions." },
        "asm_x86_64": { paradigm: "Register architecture", contrainte: "Explicit register control, syscalls, and manual stack frames." },
        "vhdl": { paradigm: "Hardware description", contrainte: "Concurrent signals, entities, and synthesizable architectures." },
        "python": { paradigm: "Object-oriented / Expressive", contrainte: "Dynamic typing, dataclasses, generators, and clean unification." },
        "javascript": { paradigm: "Prototype / Functional", contrainte: "Native Map/Set primitives, dynamic arrays, and built-in JSON." },
        "java": { paradigm: "Strict OOP", contrainte: "Rigid class hierarchy, encapsulation, and generics." },
        "csharp": { paradigm: "Modern OOP", contrainte: "Records, pattern matching, LINQ, and generic collections." },
        "php": { paradigm: "Server-side scripting", contrainte: "Polymorphic associative arrays and typed classes." },
        "ruby": { paradigm: "Pure OOP / Expressive", contrainte: "Blocks, yield iterators, and fluid object expressiveness." },
        "haskell": { paradigm: "Immutable functional / Statically typed", contrainte: "Referential transparency, algebraic data types, monads, and lazy evaluation." },
        "erlang": { paradigm: "Message passing / Actors", contrainte: "Immutability, pattern matching in function heads, and atoms." },
        "sml": { paradigm: "Classic ML", contrainte: "Rigorous modules, signatures, and Hindley-Milner typing." },
        "lisp": { paradigm: "Homoiconicity", contrainte: "S-expressions, symbolic list manipulation, and macros." },
        "prolog": { paradigm: "Declarative logic programming", contrainte: "Horn clauses, native unification, and backtracking." },
        "apl": { paradigm: "Concise array programming", contrainte: "Special symbols and right-to-left implicit array operations." },
        "matlab": { paradigm: "Primitive matrices", contrainte: "1-based matrix structures and vectorized operations." },
        "r": { paradigm: "Statistical computing", contrainte: "Data frames, heterogeneous lists, and lazy evaluation." },
        "wolfram": { paradigm: "Term rewriting", contrainte: "Symbolic substitution rules and pattern transformations." },
        "basic": { paradigm: "Line-numbered / Structured BASIC", contrainte: "Constrained variables, flat linear arrays, and GOTO/GOSUB flow." },
        "cobol": { paradigm: "Documentary verbosity", contrainte: "Explicit divisions (IDENTIFICATION, DATA, PROCEDURE) and PIC clauses." },
        "algol60": { paradigm: "Canonical BNF grammar", contrainte: "Strict block structure, call-by-name, and array passing." },
        "algol68": { paradigm: "Systematic orthogonality", contrainte: "User-defined modes, unified typing, and custom operators." },
        "logo": { paradigm: "Lisp-like symbolic", contrainte: "Parenthesis-light list processing and visual procedures." },
        "perl": { paradigm: "TMTOWTDI", contrainte: "Sigils ($@%), dense regular expressions, and fast text manipulation." },
        "short_code": { paradigm: "Early mathematical code", contrainte: "Two-digit instructions and pre-assembler floating-point arithmetic." },
        "brainfuck": { paradigm: "Tape Turing machine", contrainte: "Only 8 commands (< > + - . , [ ]), memory as a flat byte tape." },
        "befunge": { paradigm: "2D toroidal pointer", contrainte: "Code executing in 2D (up, down, left, right) on a stack." },
        "intercal": { paradigm: "Satirical anti-language", contrainte: "Mandatory politeness (PLEASE DO) and cryptic operators (MINGLING)." },
        "spl": { paradigm: "Elizabethan dramaturgy", contrainte: "Code structured as a play (Acts, Scenes, Shakespearean dialogue)." },
        "malbolge": { paradigm: "Self-modifying base-3 code", contrainte: "Crazy operator and ternary memory, deliberately designed to be nearly impossible to write." }
    };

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

    function t(key) {
        return (I18N[currentLang] && I18N[currentLang][key]) || I18N.es[key] || key;
    }

    function getPortCategory(p) {
        if (currentLang === "en") {
            return p.category_en || CATEGORY_EN[p.category] || p.category;
        }
        return p.category;
    }

    function getPortParadigm(p) {
        if (currentLang === "en") {
            return p.paradigm_en || (PORT_EN[p.id] && PORT_EN[p.id].paradigm) || p.paradigm;
        }
        return p.paradigm;
    }

    function getPortContrainte(p) {
        if (currentLang === "en") {
            return p.contrainte_en || (PORT_EN[p.id] && PORT_EN[p.id].contrainte) || p.contrainte;
        }
        return p.contrainte;
    }

    function enrichPortsI18n() {
        if (!bundle || !Array.isArray(bundle.ports)) return;
        bundle.ports.forEach(p => {
            const en = PORT_EN[p.id] || {};
            p.category_en = CATEGORY_EN[p.category] || p.category;
            p.paradigm_en = en.paradigm || p.paradigm;
            p.contrainte_en = en.contrainte || p.contrainte;
        });
    }

    function applyStaticI18n() {
        document.documentElement.lang = currentLang;
        document.title = t("page.title");

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            el.textContent = t(key);
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            el.setAttribute('placeholder', t(key));
        });

        document.querySelectorAll('[data-i18n-title]').forEach(el => {
            const key = el.getAttribute('data-i18n-title');
            el.setAttribute('title', t(key));
        });

        document.querySelectorAll('.lang-btn').forEach(btn => {
            const isActive = btn.getAttribute('data-lang') === currentLang;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });
    }

    function setLanguage(lang) {
        const next = lang === "en" ? "en" : "es";
        currentLang = next;
        try {
            window.localStorage.setItem("exercices_lang", next);
        } catch (e) {
            // ignore storage errors in restricted contexts
        }

        applyStaticI18n();

        if (bundle) {
            const prevA = elements.comparatorSelectA.value || 'c';
            const prevB = elements.comparatorSelectB.value || 'prolog';
            populateComparatorSelects(prevA, prevB);
            renderPorts();
            if (selectedPort) selectPort(selectedPort);
            updateComparator();
            if (lastSentence) executeParse(lastSentence);
            testReducedStream(lastReducedStream);
        }
    }

    function init() {
        try {
            const saved = window.localStorage.getItem("exercices_lang");
            if (saved === "en" || saved === "es") {
                currentLang = saved;
            }
        } catch (e) {
            currentLang = "es";
        }

        if (window.EXERCICES_BUNDLE) {
            bundle = window.EXERCICES_BUNDLE;
            setup();
        } else {
            console.error("Bundle not loaded.");
        }
    }

    function setup() {
        enrichPortsI18n();

        // Instantiate parser
        parser = StyleParserEngine.createParser({
            grammar: bundle.grammar,
            lexicon: bundle.lexicon,
            beam: 16
        });

        applyStaticI18n();
        updateMetrics();
        populateComparatorSelects('c', 'prolog');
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
        lastSentence = sentence;
        const res = StyleParserEngine.parseSentence(parser, sentence);

        if (res.success) {
            elements.parseStatusBadge.className = 'badge badge-emerald';
            elements.parseStatusBadge.textContent = t('parser.statusValid');
            elements.parseTokensBadge.textContent = `${res.tokens.length} TOKENS`;

            elements.sexprTreeBox.textContent = res.tree;
            elements.indentedTreeBox.textContent = StyleParserEngine.formatTreeIndented(res.tree);
        } else {
            elements.parseStatusBadge.className = 'badge badge-ruby';
            elements.parseStatusBadge.textContent = t('parser.statusNoParse');
            elements.parseTokensBadge.textContent = `${res.tokens.length} TOKENS`;

            elements.sexprTreeBox.textContent = "(NO-PARSE)";
            elements.indentedTreeBox.textContent = t('parser.noParseExplain');
        }

        // Tokens table
        elements.tokensTableBody.innerHTML = '';
        res.tokens.forEach((tok, i) => {
            const tr = document.createElement('tr');
            const entries = parser.lexByWord.get(tok.toLowerCase()) || [];
            const cats = entries.map(e => parser.symStr(e.cat)).join(", ") || t('parser.unknown');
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

            const catLabel = getPortCategory(p).split('/')[0].trim();
            const paradigmLabel = getPortParadigm(p);
            const contrainteLabel = getPortContrainte(p);

            card.innerHTML = `
                <div>
                    <div class="port-card-title">
                        <span>${escapeHtml(p.name)}</span>
                        <span class="badge ${badgeClass}">${escapeHtml(catLabel)}</span>
                    </div>
                    <div style="font-size: 0.75rem; color: var(--accent-violet); margin-top: 0.2rem;">${escapeHtml(paradigmLabel)}</div>
                </div>
                <div class="port-card-desc">
                    ${escapeHtml(contrainteLabel)}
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
        elements.inspectorCategoryBadge.textContent = getPortCategory(p);
        elements.inspectorParadigmText.textContent = getPortParadigm(p);
        elements.inspectorContrainteText.textContent = getPortContrainte(p);
        elements.inspectorMainFile.textContent = `ports/${p.id}/${p.main_file}`;
        elements.inspectorCodePreview.textContent = p.code_preview || t('inspector.noCode');
    }

    function populateComparatorSelects(selectedA = 'c', selectedB = 'prolog') {
        const ports = bundle.ports || [];
        elements.comparatorSelectA.innerHTML = '';
        elements.comparatorSelectB.innerHTML = '';

        ports.forEach(p => {
            const catShort = getPortCategory(p).split('/')[0].trim();

            const optA = document.createElement('option');
            optA.value = p.id;
            optA.textContent = `${p.name} [${catShort}]`;
            if (p.id === selectedA) optA.selected = true;
            elements.comparatorSelectA.appendChild(optA);

            const optB = document.createElement('option');
            optB.value = p.id;
            optB.textContent = `${p.name} [${catShort}]`;
            if (p.id === selectedB) optB.selected = true;
            elements.comparatorSelectB.appendChild(optB);
        });
    }

    function updateComparator() {
        const idA = elements.comparatorSelectA.value;
        const idB = elements.comparatorSelectB.value;
        const pA = bundle.ports.find(p => p.id === idA);
        const pB = bundle.ports.find(p => p.id === idB);
        const prefix = t('comparator.constraintPrefix');

        if (pA) {
            elements.comparatorTitleA.textContent = `${pA.name} (${pA.main_file})`;
            elements.comparatorContrainteA.textContent = `${prefix}${getPortContrainte(pA)}`;
            elements.comparatorCodeA.textContent = pA.code_preview || "";
        }
        if (pB) {
            elements.comparatorTitleB.textContent = `${pB.name} (${pB.main_file})`;
            elements.comparatorContrainteB.textContent = `${prefix}${getPortContrainte(pB)}`;
            elements.comparatorCodeB.textContent = pB.code_preview || "";
        }
    }

    function testReducedStream(stream) {
        lastReducedStream = stream;
        const res = StyleParserEngine.reducedAccepts(stream);

        if (res.accept) {
            elements.reducedAcceptBadge.className = 'badge badge-emerald';
            elements.reducedAcceptBadge.textContent = t('reduced.acceptTrue');
        } else {
            elements.reducedAcceptBadge.className = 'badge badge-ruby';
            elements.reducedAcceptBadge.textContent = t('reduced.acceptFalse');
        }

        if (res.done) {
            elements.reducedDoneBadge.className = 'badge badge-cyan';
            elements.reducedDoneBadge.textContent = t('reduced.doneTrue');
        } else {
            elements.reducedDoneBadge.className = 'badge badge-amber';
            elements.reducedDoneBadge.textContent = t('reduced.doneFalse');
        }

        if (res.accept) {
            elements.reducedExplain.textContent = t('reduced.explainAccept');
        } else if (!res.done) {
            elements.reducedExplain.textContent = t('reduced.explainIncomplete');
        } else {
            elements.reducedExplain.textContent = t('reduced.explainReject');
        }
    }

    function bindEvents() {
        // Language switcher (ES / EN)
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                setLanguage(btn.getAttribute('data-lang'));
            });
        });

        // Parse sentence button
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
                elements.copyCodeBtn.textContent = t('inspector.copied');
                if (copyResetTimer) clearTimeout(copyResetTimer);
                copyResetTimer = setTimeout(() => {
                    elements.copyCodeBtn.textContent = t('inspector.copyBtn');
                    copyResetTimer = null;
                }, 2000);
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

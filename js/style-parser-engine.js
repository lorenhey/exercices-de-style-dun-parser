/**
 * EXERCICES DE STYLE (D'UN PARSER) — Motor del Parser de Estilos / Style Parser Engine
 * v1.2.0
 *
 * Banco de pruebas interactivo y laboratorio comparativo al estilo de Queneau.
 * Envuelve el ParserV7 canónico con visualización, evaluación de corrientes reducidas
 * y herramientas de exploración de ports.
 *
 * Interactive parser workbench and Queneau-style comparative laboratory.
 * Wraps the canonical ParserV7 with visualization, reduced stream evaluation,
 * and port exploration tools.
 */

(function (root, factory) {
    if (typeof module === 'object' && module.exports) {
        let ParserV7;
        try {
            ParserV7 = require('../ports/javascript/ParserV7').ParserV7;
        } catch (e) {
            ParserV7 = root.ParserV7;
        }
        module.exports = factory(ParserV7);
    } else {
        root.StyleParserEngine = factory(root.ParserV7);
    }
}(typeof self !== 'undefined' ? self : this, function (ParserV7Class) {

    /**
     * Instantiates a ParserV7 using either file paths or in-memory grammar/lexicon objects.
     */
    function createParser({ grammar, lexicon, beam = 16 } = {}) {
        const Cls = ParserV7Class || (typeof window !== 'undefined' ? window.ParserV7 : null);
        if (!Cls) {
            throw new Error("ParserV7 class not loaded");
        }
        return new Cls({ grammarPath: grammar, lexiconPath: lexicon, beam });
    }

    /**
     * Executes sentence parse and returns structured response.
     */
    function parseSentence(parser, sentence) {
        if (!parser || !sentence) {
            return {
                success: false,
                sentence: sentence || "",
                tree: "",
                tokens: []
            };
        }

        const toks = parser.splitMorphology(parser.tokenize(sentence));
        const tree = parser.parseSentence(sentence);

        return {
            success: Boolean(tree && tree.trim().length > 0),
            sentence,
            tree: tree || "",
            tokens: toks
        };
    }

    /**
     * Minimal q/v/. recognizer used across esoteric ports (Brainfuck, Malbolge, INTERCAL, etc.).
     * Validates that at least one verb 'v' is seen before terminal '.'.
     */
    function reducedAccepts(stream) {
        let seenVerb = false;
        let done = false;
        const clean = String(stream || "").trim();

        for (let i = 0; i < clean.length; i++) {
            const ch = clean[i];
            if (done) {
                return { accept: false, done: true };
            }
            if (ch === "v") {
                seenVerb = true;
            } else if (ch === "q") {
                continue;
            } else if (ch === ".") {
                done = true;
            } else {
                return { accept: false, done };
            }
        }
        return {
            accept: seenVerb && done,
            done
        };
    }

    /**
     * Converts a raw S-expression string into an indented Unicode tree format with branch symbols.
     */
    function formatTreeIndented(sExpr) {
        if (!sExpr || typeof sExpr !== 'string') return "(Sin análisis)";

        const tokens = [];
        let i = 0;
        while (i < sExpr.length) {
            const ch = sExpr[i];
            if (ch === '(' || ch === ')') {
                tokens.push(ch);
                i++;
            } else if (/\s/.test(ch)) {
                i++;
            } else {
                let start = i;
                while (i < sExpr.length && sExpr[i] !== '(' && sExpr[i] !== ')' && !/\s/.test(sExpr[i])) {
                    i++;
                }
                tokens.push(sExpr.substring(start, i));
            }
        }

        function parseNode() {
            if (tokens.length === 0 || tokens[0] !== '(') return null;
            tokens.shift(); // remove '('
            const label = tokens.shift();
            const children = [];

            while (tokens.length > 0 && tokens[0] !== ')') {
                if (tokens[0] === '(') {
                    children.push(parseNode());
                } else {
                    children.push(tokens.shift()); // leaf
                }
            }
            if (tokens[0] === ')') tokens.shift();

            return { label, children };
        }

        const ast = parseNode();
        if (!ast) return sExpr;

        const lines = [];
        function printNode(node, prefix = "", isLast = true, isRoot = true) {
            if (typeof node === 'string') {
                lines.push(`${prefix}${isLast ? "└── " : "├── "}«${node}»`);
                return;
            }

            if (isRoot) {
                lines.push(node.label);
            } else {
                lines.push(`${prefix}${isLast ? "└── " : "├── "}${node.label}`);
            }

            const nextPrefix = isRoot ? "" : `${prefix}${isLast ? "    " : "│   "}`;
            const total = node.children.length;
            node.children.forEach((c, idx) => {
                printNode(c, nextPrefix, idx === total - 1, false);
            });
        }

        printNode(ast);
        return lines.join("\n");
    }

    /**
     * Filters the 35 ports by search query and category.
     */
    function filterPorts(ports = [], query = "", category = "ALL") {
        if (!Array.isArray(ports)) return [];
        const q = query.toLowerCase().trim();

        return ports.filter(p => {
            if (category !== "ALL" && p.category !== category) return false;
            if (q) {
                const name = (p.name || "").toLowerCase();
                const id = (p.id || "").toLowerCase();
                const category = (p.category || "").toLowerCase();
                const categoryEn = (p.category_en || "").toLowerCase();
                const paradigm = (p.paradigm || "").toLowerCase();
                const paradigmEn = (p.paradigm_en || "").toLowerCase();
                const contrainte = (p.contrainte || "").toLowerCase();
                const contrainteEn = (p.contrainte_en || "").toLowerCase();
                if (
                    !name.includes(q) &&
                    !id.includes(q) &&
                    !category.includes(q) &&
                    !categoryEn.includes(q) &&
                    !paradigm.includes(q) &&
                    !paradigmEn.includes(q) &&
                    !contrainte.includes(q) &&
                    !contrainteEn.includes(q)
                ) {
                    return false;
                }
            }
            return true;
        });
    }

    return {
        createParser,
        parseSentence,
        reducedAccepts,
        formatTreeIndented,
        filterPorts
    };
}));

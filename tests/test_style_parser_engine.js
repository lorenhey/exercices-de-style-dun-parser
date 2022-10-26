/**
 * Node.js Test Suite for Exercices de Style Parser Engine (js/style-parser-engine.js)
 */

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const StyleParserEngine = require('../js/style-parser-engine.js');

let passedTests = 0;
let totalTests = 0;

function test(description, fn) {
    totalTests++;
    try {
        fn();
        console.log(`  ✓ ${description}`);
        passedTests++;
    } catch (err) {
        console.error(`  ✗ ${description}`);
        console.error(`    ${err.message}`);
        throw err;
    }
}

console.log('=== Running Exercices de Style Engine Tests ===\n');

// Load resources
const grammarPath = path.join(__dirname, '..', 'resources', 'grammar.json');
const lexiconPath = path.join(__dirname, '..', 'resources', 'lexicon.json');
const grammar = JSON.parse(fs.readFileSync(grammarPath, 'utf8'));
const lexicon = JSON.parse(fs.readFileSync(lexiconPath, 'utf8'));

// 1. Chart Parser V7 execution
test('createParser & parseSentence: parses canonical sentence into valid S-expression', () => {
    const parser = StyleParserEngine.createParser({ grammar, lexicon, beam: 16 });
    const sentence = "El filósofo que escribió el tratado murió en el exilio.";
    const result = StyleParserEngine.parseSentence(parser, sentence);

    assert.strictEqual(result.success, true, 'Parsing should succeed for canonical sentence');
    assert(result.tree.startsWith('(S '), `Tree should start with (S, got: ${result.tree}`);
    assert(result.tree.includes('(NP '), 'Tree should contain NP phrase');
    assert(result.tree.includes('(RELCLAUSE '), 'Tree should contain relative clause');
    assert(result.tree.includes('filósofo'), 'Tree should contain lexical token filósofo');
    assert.strictEqual(result.tokens.length, 10, `Expected 10 tokens, got ${result.tokens.length}`);
});

test('ParserV7: handles morphology and contractions', () => {
    const parser = StyleParserEngine.createParser({ grammar, lexicon });
    const tokens = parser.splitMorphology(parser.tokenize('al del'));
    assert.deepStrictEqual(tokens, ['a', 'el', 'de', 'el']);
});

// 2. Reduced Stream Recognizer (qv streams)
test('reducedAccepts: matches golden grammar behavior', () => {
    // Valid streams (seen verb 'v' and ended with '.')
    const v1 = StyleParserEngine.reducedAccepts("qv.");
    assert.strictEqual(v1.accept, true);
    assert.strictEqual(v1.done, true);

    const v2 = StyleParserEngine.reducedAccepts("v.");
    assert.strictEqual(v2.accept, true);
    assert.strictEqual(v2.done, true);

    const v3 = StyleParserEngine.reducedAccepts("qqqvvvq.");
    assert.strictEqual(v3.accept, true);
    assert.strictEqual(v3.done, true);

    // Invalid streams (no verb before '.')
    const inv1 = StyleParserEngine.reducedAccepts("qq.");
    assert.strictEqual(inv1.accept, false);
    assert.strictEqual(inv1.done, true);

    // Incomplete stream (no terminal '.')
    const inv2 = StyleParserEngine.reducedAccepts("qv");
    assert.strictEqual(inv2.accept, false);
    assert.strictEqual(inv2.done, false);
});

// 3. Tree Indentation Formatting
test('formatTreeIndented: converts S-expression to Unicode branch tree', () => {
    const sExpr = "(S (NP (DET el) (N sol)) (VP (V brilla)))";
    const formatted = StyleParserEngine.formatTreeIndented(sExpr);

    assert(formatted.includes('S'));
    assert(formatted.includes('├── NP') || formatted.includes('└── NP'));
    assert(formatted.includes('«el»'));
    assert(formatted.includes('«sol»'));
    assert(formatted.includes('«brilla»'));
});

// 4. Style Gallery Ports Integrity
test('Gallery Bundle: contains all 35 ports across paradigms', () => {
    const portsDir = path.join(__dirname, '..', 'ports');
    const portDirs = fs.readdirSync(portsDir).filter(p => fs.statSync(path.join(portsDir, p)).isDirectory());
    assert.strictEqual(portDirs.length, 35, `Expected 35 ports, got ${portDirs.length}`);

    // Check esoteric ports
    assert(portDirs.includes('brainfuck'));
    assert(portDirs.includes('befunge'));
    assert(portDirs.includes('intercal'));
    assert(portDirs.includes('malbolge'));
    assert(portDirs.includes('spl'));

    // Check classic & modern ports
    assert(portDirs.includes('c'));
    assert(portDirs.includes('rust'));
    assert(portDirs.includes('haskell'));
    assert(portDirs.includes('prolog'));
    assert(portDirs.includes('apl'));
});

// 5. Port Filtering
test('filterPorts: filters ports by category and text search', () => {
    const dummyPorts = [
        { id: 'brainfuck', name: 'Brainfuck', category: 'Esotérico', paradigm: 'Turing tape' },
        { id: 'haskell', name: 'Haskell', category: 'Funcional', paradigm: 'Pure functional' },
        { id: 'c', name: 'C', category: 'Sistemas', paradigm: 'Imperativo' }
    ];

    const esoterics = StyleParserEngine.filterPorts(dummyPorts, '', 'Esotérico');
    assert.strictEqual(esoterics.length, 1);
    assert.strictEqual(esoterics[0].id, 'brainfuck');

    const searchHask = StyleParserEngine.filterPorts(dummyPorts, 'pure');
    assert.strictEqual(searchHask.length, 1);
    assert.strictEqual(searchHask[0].id, 'haskell');
});

console.log(`\nAll ${passedTests}/${totalTests} engine tests passed successfully!`);

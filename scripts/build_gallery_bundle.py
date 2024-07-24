"""Genera data/exercices-bundle.js con los 35 ports, la gramática y el lexicón. / Generates data/exercices-bundle.js with all 35 ports, grammar, and lexicon."""

import os
import json

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PORTS_DIR = os.path.join(ROOT, "ports")
RESOURCES_DIR = os.path.join(ROOT, "resources")

# Load grammar and lexicon
with open(os.path.join(RESOURCES_DIR, "grammar.json"), "r", encoding="utf-8") as f:
    grammar = json.load(f)

with open(os.path.join(RESOURCES_DIR, "lexicon.json"), "r", encoding="utf-8") as f:
    lexicon = json.load(f)

# Categories and descriptions of the 35 ports
PORT_METADATA = {
    "c": {"lang": "C (C99)", "cat": "Estructural / Sistemas", "paradigm": "Imperativo procedural", "contrainte": "Gestión manual de memoria, arena de nodos, structs compactos."},
    "cpp": {"lang": "C++ (C++17)", "cat": "Estructural / Sistemas", "paradigm": "Multiparadigma / RAII", "contrainte": "Templates, std::variant, punteros inteligentes y hash maps."},
    "rust": {"lang": "Rust", "cat": "Estructural / Sistemas", "paradigm": "Seguridad de memoria estricta", "contrainte": "Borrow checker, lifetimes, enums algebraicos y ownership riguroso."},
    "ada": {"lang": "Ada", "cat": "Estructural / Sistemas", "paradigm": "Tipado fuerte / Concurrencia", "contrainte": "Especificaciones rígidas de paquetes, verificación estricta de rangos."},
    "pascal": {"lang": "Pascal", "cat": "Estructural / Didáctico", "paradigm": "Programación estructurada clásica", "contrainte": "Sintaxis explícita Wirthiana, bloques begin-end y punteros tipados."},
    "fortran": {"lang": "Fortran (F90)", "cat": "Estructural / Científico", "paradigm": "Cómputo numérico", "contrainte": "Módulos, arrays intrínsecos y convenciones científicas históricas."},
    "asm_x86_64": {"lang": "Assembly x86_64", "cat": "Bajo Nivel / Hardware", "paradigm": "Arquitectura de registros", "contrainte": "Control explícito de registros, llamadas a syscalls y llamadas de pila."},
    "vhdl": {"lang": "VHDL", "cat": "Bajo Nivel / Hardware", "paradigm": "Descripción de hardware", "contrainte": "Señales concurrentes, entidades y arquitecturas sintetizables."},
    "python": {"lang": "Python 3", "cat": "Estructural / Scripting", "paradigm": "Orientado a objetos / Expresivo", "contrainte": "Tipado dinámico, dataclasses, generadores y unificación limpia."},
    "javascript": {"lang": "JavaScript (ES6+)", "cat": "Estructural / Scripting", "paradigm": "Prototipos / Funcional", "contrainte": "Map/Set primitivos, arrays dinámicos y JSON nativo."},
    "java": {"lang": "Java", "cat": "Orientado a Objetos", "paradigm": "OOP estricto", "contrainte": "Jerarquía de clases rígida, encapsulamiento y generics."},
    "csharp": {"lang": "C#", "cat": "Orientado a Objetos", "paradigm": "OOP moderno", "contrainte": "Records, pattern matching, LINQ y colecciones genéricas."},
    "php": {"lang": "PHP", "cat": "Orientado a Objetos / Web", "paradigm": "Scripting de servidor", "contrainte": "Arrays asociativos polimórficos y clases tipadas."},
    "ruby": {"lang": "Ruby", "cat": "Orientado a Objetos", "paradigm": "OOP puro / Expresivo", "contrainte": "Bloques, iteradores yield y metamorfismo fluido."},
    "haskell": {"lang": "Haskell", "cat": "Funcional Puro", "paradigm": "Funcional inmutable / Tipado estático", "contrainte": "Pureza referencial, tipos algebraicos, mónadas y evaluación perezosa."},
    "erlang": {"lang": "Erlang", "cat": "Funcional / Concurrente", "paradigm": "Paso de mensajes / Actores", "contrainte": "Inmutabilidad, pattern matching en cabeceras de función y átomos."},
    "sml": {"lang": "Standard ML", "cat": "Funcional", "paradigm": "ML clásico", "contrainte": "Módulos rigurosos, signaturas y tipado Hindley-Milner."},
    "lisp": {"lang": "Common Lisp", "cat": "Funcional / Simbólico", "paradigm": "Homoiconicidad", "contrainte": "S-expressions, manipulación simbólica de listas y macros."},
    "prolog": {"lang": "Prolog", "cat": "Lógico", "paradigm": "Programación declarativa lógica", "contrainte": "Definición de cláusulas Horn, unificación nativa y backtracking."},
    "apl": {"lang": "APL", "cat": "Vectorial / Array", "paradigm": "Programación concisa de arreglos", "contrainte": "Símbolos especiales, operaciones vectoriales implícitas de derecha a izquierda."},
    "matlab": {"lang": "MATLAB", "cat": "Científico / Matricial", "paradigm": "Matrices primitivas", "contrainte": "Estructuras matriciales 1-based y operaciones vectorizadas."},
    "r": {"lang": "R", "cat": "Estadístico / Vectorial", "paradigm": "Análisis estadístico", "contrainte": "Dataframes, listas heterogéneas y evaluación perezosa."},
    "wolfram": {"lang": "Wolfram Language", "cat": "Simbólico", "paradigm": "Reescritura de términos", "contrainte": "Reglas de sustitución simbólica y transformaciones de patrones."},
    "basic": {"lang": "BASIC", "cat": "Histórico", "paradigm": "Líneas numeradas", "contrainte": "Variables restringidas, arrays lineales planos y saltos GOTO/GOSUB."},
    "cobol": {"lang": "COBOL", "cat": "Histórico / Negocios", "paradigm": "Verborragia documental", "contrainte": "Divisiones explícitas (IDENTIFICATION, DATA, PROCEDURE), pic clauses."},
    "algol60": {"lang": "ALGOL 60", "cat": "Histórico / Fundacional", "paradigm": "Gramática BNF canónica", "contrainte": "Estructura de bloques estricta, llamada por nombre y paso de arrays."},
    "algol68": {"lang": "ALGOL 68", "cat": "Histórico / Ortogonal", "paradigm": "Ortogonalidad sistemática", "contrainte": "Modos definidos por el usuario, tipado unificado y operadores personalizados."},
    "logo": {"lang": "Logo", "cat": "Didáctico / Simbólico", "paradigm": "Simbólico Lispiano", "contrainte": "Procesamiento de listas sin paréntesis y procedimientos visuales."},
    "perl": {"lang": "Perl", "cat": "Scripting Clásico", "paradigm": "TMTOWTDI", "contrainte": "Sigils ($@%), regexes densas y manipulación veloz de texto."},
    "short_code": {"lang": "Short Code (1949)", "cat": "Arqueológico", "paradigm": "Código matemático temprano", "contrainte": "Instrucciones de dos dígitos, aritmética en punto flotante pre-ensamblador."},
    "brainfuck": {"lang": "Brainfuck", "cat": "Esotérico / Minimalista", "paradigm": "Máquina de Turing de cinta", "contrainte": "Solo 8 comandos (< > + - . , [ ]), memoria como cinta de bytes."},
    "befunge": {"lang": "Befunge-93", "cat": "Esotérico / Bidimensional", "paradigm": "Puntero bidimensional en toroide", "contrainte": "Código que se ejecuta en 2D (arriba, abajo, izquierda, derecha) con pila."},
    "intercal": {"lang": "INTERCAL", "cat": "Esotérico / Paródico", "paradigm": "Anti-lenguaje satírico", "contrainte": "Modales obligatorios (PLEASE DO), operadores crípticos (MINGLING)."},
    "spl": {"lang": "Shakespeare (SPL)", "cat": "Esotérico / Teatral", "paradigm": "Dramaturgia isabelina", "contrainte": "Código estructurado como obra de teatro (Actos, Escenas, Diálogos shakesperianos)."},
    "malbolge": {"lang": "Malbolge", "cat": "Esotérico / Criptográfico", "paradigm": "Código auto-mutante en base 3", "contrainte": "Operador 'crazy', memoria ternaria, diseñado intencionalmente para ser casi imposible de escribir."}
}

ports_list = []
for p_name in sorted(os.listdir(PORTS_DIR)):
    p_path = os.path.join(PORTS_DIR, p_name)
    if not os.path.isdir(p_path):
        continue

    meta = PORT_METADATA.get(p_name, {
        "lang": p_name.capitalize(),
        "cat": "Otros",
        "paradigm": "General",
        "contrainte": "Restricciones intrínsecas del lenguaje."
    })

    # Find main file
    files = os.listdir(p_path)
    main_file = None
    code_snippet = ""
    total_size = 0

    for f in files:
        f_path = os.path.join(p_path, f)
        if os.path.isfile(f_path):
            total_size += os.path.getsize(f_path)
            # detect primary source
            if not main_file and not f.lower().startswith("readme") and not f.startswith("tb_") and not f.endswith(".txt"):
                main_file = f

    if not main_file and files:
        main_file = files[0]

    if main_file:
        f_full = os.path.join(p_path, main_file)
        try:
            with open(f_full, "r", encoding="utf-8", errors="replace") as sf:
                lines = [sf.readline() for _ in range(80)]
                code_snippet = "".join(lines)
        except Exception:
            code_snippet = "(No se pudo leer vista previa del archivo)"

    ports_list.append({
        "id": p_name,
        "name": meta["lang"],
        "category": meta["cat"],
        "paradigm": meta["paradigm"],
        "contrainte": meta["contrainte"],
        "main_file": main_file,
        "files_count": len(files),
        "total_bytes": total_size,
        "code_preview": code_snippet[:4000]
    })

bundle = {
    "version": "2.0.0",
    "total_ports": len(ports_list),
    "grammar": grammar,
    "lexicon": lexicon,
    "ports": ports_list
}

os.makedirs(os.path.join(ROOT, "data"), exist_ok=True)
with open(os.path.join(ROOT, "data", "exercices-bundle.js"), "w", encoding="utf-8") as f:
    f.write("window.EXERCICES_BUNDLE = " + json.dumps(bundle, ensure_ascii=False, indent=2) + ";\n")

print(f"Generado data/exercices-bundle.js con {len(ports_list)} ports y bundle de gramática/lexicón. / Generated data/exercices-bundle.js with {len(ports_list)} ports and grammar/lexicon bundle.")

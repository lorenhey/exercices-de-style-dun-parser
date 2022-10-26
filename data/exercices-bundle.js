window.EXERCICES_BUNDLE = {
  "version": "2.0.0",
  "total_ports": 35,
  "grammar": {
    "rules": [
      {
        "lhs": "S",
        "rhs": [
          "NP",
          "VP_FIN"
        ],
        "weight": 0.28,
        "op": "EMPTY"
      },
      {
        "lhs": "S",
        "rhs": [
          "VP_FIN"
        ],
        "weight": -0.08,
        "op": "LEFT"
      },
      {
        "lhs": "VP_FIN",
        "rhs": [
          "VP"
        ],
        "weight": 0.04,
        "op": "REQUIRE_LEFT",
        "args": {
          "key": "fin",
          "value": "yes"
        }
      },
      {
        "lhs": "VP_NF",
        "rhs": [
          "VP"
        ],
        "weight": 0.04,
        "op": "REQUIRE_LEFT",
        "args": {
          "key": "fin",
          "value": "no"
        }
      },
      {
        "lhs": "VP",
        "rhs": [
          "Vi"
        ],
        "weight": 0.1,
        "op": "LEFT"
      },
      {
        "lhs": "VP",
        "rhs": [
          "Vt",
          "NP"
        ],
        "weight": 0.22,
        "op": "LEFT"
      },
      {
        "lhs": "VP",
        "rhs": [
          "Vdt",
          "PP"
        ],
        "weight": 0.06,
        "op": "LEFT"
      },
      {
        "lhs": "VP",
        "rhs": [
          "VP",
          "NP"
        ],
        "weight": 0.08,
        "op": "LEFT"
      },
      {
        "lhs": "VP",
        "rhs": [
          "VP",
          "PP"
        ],
        "weight": 0.06,
        "op": "LEFT"
      },
      {
        "lhs": "VP",
        "rhs": [
          "VP",
          "Adv"
        ],
        "weight": 0.06,
        "op": "LEFT"
      },
      {
        "lhs": "VP",
        "rhs": [
          "Adv",
          "VP"
        ],
        "weight": 0.02,
        "op": "RIGHT"
      },
      {
        "lhs": "VP",
        "rhs": [
          "Cl",
          "VP"
        ],
        "weight": 0.06,
        "op": "RIGHT"
      },
      {
        "lhs": "VP",
        "rhs": [
          "Cl",
          "Vt"
        ],
        "weight": 0.18,
        "op": "RIGHT"
      },
      {
        "lhs": "VP",
        "rhs": [
          "Cl",
          "Vi"
        ],
        "weight": 0.1,
        "op": "RIGHT"
      },
      {
        "lhs": "Vt_NF",
        "rhs": [
          "Vt"
        ],
        "weight": 0.02,
        "op": "REQUIRE_LEFT",
        "args": {
          "key": "fin",
          "value": "no"
        }
      },
      {
        "lhs": "Vi_NF",
        "rhs": [
          "Vi"
        ],
        "weight": 0.02,
        "op": "REQUIRE_LEFT",
        "args": {
          "key": "fin",
          "value": "no"
        }
      },
      {
        "lhs": "VP",
        "rhs": [
          "Vt_NF",
          "Cl"
        ],
        "weight": 0.1,
        "op": "LEFT"
      },
      {
        "lhs": "VP",
        "rhs": [
          "Vi_NF",
          "Cl"
        ],
        "weight": 0.06,
        "op": "LEFT"
      },
      {
        "lhs": "PP",
        "rhs": [
          "P",
          "NP"
        ],
        "weight": 0.16,
        "op": "EMPTY"
      },
      {
        "lhs": "PP",
        "rhs": [
          "Pinf",
          "VP_NF"
        ],
        "weight": 0.3,
        "op": "EMPTY"
      },
      {
        "lhs": "NP",
        "rhs": [
          "Det",
          "NBar"
        ],
        "weight": 0.38,
        "op": "UNIFY"
      },
      {
        "lhs": "NP",
        "rhs": [
          "NBar"
        ],
        "weight": 0.08,
        "op": "LEFT"
      },
      {
        "lhs": "NP",
        "rhs": [
          "PropN"
        ],
        "weight": 0.1,
        "op": "LEFT"
      },
      {
        "lhs": "NBar",
        "rhs": [
          "N"
        ],
        "weight": 0.14,
        "op": "LEFT"
      },
      {
        "lhs": "NBar",
        "rhs": [
          "Adj",
          "NBar"
        ],
        "weight": 0.06,
        "op": "UNIFY"
      },
      {
        "lhs": "NBar",
        "rhs": [
          "NBar",
          "Adj"
        ],
        "weight": 0.08,
        "op": "UNIFY"
      },
      {
        "lhs": "NP",
        "rhs": [
          "NBar",
          "PP"
        ],
        "weight": 0.04,
        "op": "LEFT"
      },
      {
        "lhs": "RelClause",
        "rhs": [
          "Comp",
          "S_SUBJ_GAP"
        ],
        "weight": 0.3,
        "op": "UNIFY"
      },
      {
        "lhs": "RelClause",
        "rhs": [
          "Comp",
          "S_OBJ_GAP"
        ],
        "weight": 0.3,
        "op": "UNIFY"
      },
      {
        "lhs": "S_OBL",
        "rhs": [
          "S"
        ],
        "weight": 0.02,
        "op": "REQUIRE_LEFT",
        "args": {
          "key": "obl",
          "value": "yes"
        }
      },
      {
        "lhs": "S_OBL",
        "rhs": [
          "VP_FIN"
        ],
        "weight": 0.02,
        "op": "REQUIRE_LEFT",
        "args": {
          "key": "obl",
          "value": "yes"
        }
      },
      {
        "lhs": "NP_REL",
        "rhs": [
          "RelPro"
        ],
        "weight": 0.15,
        "op": "LEFT"
      },
      {
        "lhs": "NP_REL",
        "rhs": [
          "Det",
          "RelPro"
        ],
        "weight": 0.2,
        "op": "UNIFY"
      },
      {
        "lhs": "PP_REL",
        "rhs": [
          "P",
          "NP_REL"
        ],
        "weight": 0.22,
        "op": "UNIFY"
      },
      {
        "lhs": "RelClause",
        "rhs": [
          "PP_REL",
          "S_OBL"
        ],
        "weight": 0.18,
        "op": "RELCLAUSE_OBL"
      },
      {
        "lhs": "NBar",
        "rhs": [
          "NBar",
          "RelClause"
        ],
        "weight": 0.14,
        "op": "UNIFY",
        "post": [
          "PROPAGATE_IDX_TO_RIGHT"
        ]
      },
      {
        "lhs": "S_SUBJ_GAP",
        "rhs": [
          "VP_FIN"
        ],
        "weight": 0.22,
        "op": "MAKE_GAP",
        "args": {
          "type": "subj"
        }
      },
      {
        "lhs": "S_OBJ_GAP",
        "rhs": [
          "NP",
          "VP_OBJ_GAP"
        ],
        "weight": 0.22,
        "op": "MAKE_GAP",
        "args": {
          "type": "obj"
        }
      },
      {
        "lhs": "S_OBJ_GAP",
        "rhs": [
          "VP_OBJ_GAP"
        ],
        "weight": 0.12,
        "op": "MAKE_GAP",
        "args": {
          "type": "obj"
        }
      },
      {
        "lhs": "VP_OBJ_GAP",
        "rhs": [
          "Vt"
        ],
        "weight": 0.18,
        "op": "MAKE_GAP",
        "args": {
          "type": "obj"
        }
      },
      {
        "lhs": "VP_OBJ_GAP",
        "rhs": [
          "Vdt",
          "PP"
        ],
        "weight": 0.1,
        "op": "MAKE_GAP",
        "args": {
          "type": "obj"
        }
      },
      {
        "lhs": "VP_OBJ_GAP",
        "rhs": [
          "VP_OBJ_GAP",
          "PP"
        ],
        "weight": 0.04,
        "op": "LEFT"
      },
      {
        "lhs": "VP_OBJ_GAP",
        "rhs": [
          "VP_OBJ_GAP",
          "Adv"
        ],
        "weight": 0.04,
        "op": "LEFT"
      }
    ]
  },
  "lexicon": {
    "entries": {
      "el": [
        {
          "pos": "Det",
          "weight": 0.25,
          "feats": {
            "gen": "m",
            "num": "sg"
          }
        }
      ],
      "la": [
        {
          "pos": "Det",
          "weight": 0.25,
          "feats": {
            "gen": "f",
            "num": "sg"
          }
        },
        {
          "pos": "Cl",
          "weight": 0.18,
          "feats": {}
        }
      ],
      "los": [
        {
          "pos": "Det",
          "weight": 0.25,
          "feats": {
            "gen": "m",
            "num": "pl"
          }
        },
        {
          "pos": "Cl",
          "weight": 0.12,
          "feats": {}
        }
      ],
      "las": [
        {
          "pos": "Det",
          "weight": 0.25,
          "feats": {
            "gen": "f",
            "num": "pl"
          }
        },
        {
          "pos": "Cl",
          "weight": 0.12,
          "feats": {}
        }
      ],
      "un": [
        {
          "pos": "Det",
          "weight": 0.18,
          "feats": {
            "gen": "m",
            "num": "sg"
          }
        }
      ],
      "una": [
        {
          "pos": "Det",
          "weight": 0.18,
          "feats": {
            "gen": "f",
            "num": "sg"
          }
        }
      ],
      "que": [
        {
          "pos": "Comp",
          "weight": 0.3,
          "feats": {
            "idx": "?i"
          }
        },
        {
          "pos": "RelPro",
          "weight": 0.18,
          "feats": {
            "idx": "?i"
          }
        }
      ],
      "a": [
        {
          "pos": "P",
          "weight": 0.18,
          "feats": {}
        }
      ],
      "de": [
        {
          "pos": "P",
          "weight": 0.2,
          "feats": {}
        }
      ],
      "en": [
        {
          "pos": "P",
          "weight": 0.2,
          "feats": {}
        }
      ],
      "durante": [
        {
          "pos": "P",
          "weight": 0.16,
          "feats": {}
        }
      ],
      "sin": [
        {
          "pos": "Pinf",
          "weight": 0.14,
          "feats": {}
        },
        {
          "pos": "P",
          "weight": -0.1,
          "feats": {}
        }
      ],
      "lo": [
        {
          "pos": "Cl",
          "weight": 0.22,
          "feats": {}
        }
      ],
      "le": [
        {
          "pos": "Cl",
          "weight": 0.2,
          "feats": {}
        }
      ],
      "se": [
        {
          "pos": "Cl",
          "weight": 0.2,
          "feats": {}
        }
      ],
      "nunca": [
        {
          "pos": "Adv",
          "weight": 0.12,
          "feats": {}
        }
      ],
      "repentinamente": [
        {
          "pos": "Adv",
          "weight": 0.06,
          "feats": {}
        }
      ],
      "espontáneamente": [
        {
          "pos": "Adv",
          "weight": 0.06,
          "feats": {}
        }
      ],
      "filósofo": [
        {
          "pos": "N",
          "weight": 0.12,
          "feats": {
            "gen": "m",
            "num": "sg"
          }
        }
      ],
      "tratado": [
        {
          "pos": "N",
          "weight": 0.1,
          "feats": {
            "gen": "m",
            "num": "sg"
          }
        }
      ],
      "exilio": [
        {
          "pos": "N",
          "weight": 0.1,
          "feats": {
            "gen": "m",
            "num": "sg"
          }
        }
      ],
      "teoría": [
        {
          "pos": "N",
          "weight": 0.12,
          "feats": {
            "gen": "f",
            "num": "sg"
          }
        }
      ],
      "epistemología": [
        {
          "pos": "N",
          "weight": 0.1,
          "feats": {
            "gen": "f",
            "num": "sg"
          }
        }
      ],
      "científicos": [
        {
          "pos": "N",
          "weight": 0.1,
          "feats": {
            "gen": "m",
            "num": "pl"
          }
        }
      ],
      "décadas": [
        {
          "pos": "N",
          "weight": 0.1,
          "feats": {
            "gen": "f",
            "num": "pl"
          }
        }
      ],
      "paradigma": [
        {
          "pos": "N",
          "weight": 0.1,
          "feats": {
            "gen": "m",
            "num": "sg"
          }
        }
      ],
      "física": [
        {
          "pos": "N",
          "weight": 0.1,
          "feats": {
            "gen": "f",
            "num": "sg"
          }
        }
      ],
      "evidencia": [
        {
          "pos": "N",
          "weight": 0.1,
          "feats": {
            "gen": "f",
            "num": "sg"
          }
        }
      ],
      "investigador": [
        {
          "pos": "N",
          "weight": 0.1,
          "feats": {
            "gen": "m",
            "num": "sg"
          }
        }
      ],
      "hipótesis": [
        {
          "pos": "N",
          "weight": 0.1,
          "feats": {
            "gen": "f",
            "num": "sg"
          }
        }
      ],
      "manuscrito": [
        {
          "pos": "N",
          "weight": 0.1,
          "feats": {
            "gen": "m",
            "num": "sg"
          }
        }
      ],
      "anotaciones": [
        {
          "pos": "N",
          "weight": 0.1,
          "feats": {
            "gen": "f",
            "num": "pl"
          }
        }
      ],
      "revolución": [
        {
          "pos": "N",
          "weight": 0.1,
          "feats": {
            "gen": "f",
            "num": "sg"
          }
        }
      ],
      "estructuras": [
        {
          "pos": "N",
          "weight": 0.1,
          "feats": {
            "gen": "f",
            "num": "pl"
          }
        }
      ],
      "argumento": [
        {
          "pos": "N",
          "weight": 0.1,
          "feats": {
            "gen": "m",
            "num": "sg"
          }
        }
      ],
      "autor": [
        {
          "pos": "N",
          "weight": 0.1,
          "feats": {
            "gen": "m",
            "num": "sg"
          }
        }
      ],
      "capítulos": [
        {
          "pos": "N",
          "weight": 0.1,
          "feats": {
            "gen": "m",
            "num": "pl"
          }
        }
      ],
      "consecuencias": [
        {
          "pos": "N",
          "weight": 0.1,
          "feats": {
            "gen": "f",
            "num": "pl"
          }
        }
      ],
      "economistas": [
        {
          "pos": "N",
          "weight": 0.1,
          "feats": {
            "gen": "m",
            "num": "pl"
          }
        }
      ],
      "fenómeno": [
        {
          "pos": "N",
          "weight": 0.1,
          "feats": {
            "gen": "m",
            "num": "sg"
          }
        }
      ],
      "sistemas": [
        {
          "pos": "N",
          "weight": 0.1,
          "feats": {
            "gen": "m",
            "num": "pl"
          }
        }
      ],
      "crítica": [
        {
          "pos": "N",
          "weight": 0.1,
          "feats": {
            "gen": "f",
            "num": "sg"
          }
        }
      ],
      "empiristas": [
        {
          "pos": "N",
          "weight": 0.1,
          "feats": {
            "gen": "m",
            "num": "pl"
          }
        }
      ],
      "concepto": [
        {
          "pos": "N",
          "weight": 0.1,
          "feats": {
            "gen": "m",
            "num": "sg"
          }
        }
      ],
      "categorías": [
        {
          "pos": "N",
          "weight": 0.1,
          "feats": {
            "gen": "f",
            "num": "pl"
          }
        }
      ],
      "industrial": [
        {
          "pos": "Adj",
          "weight": 0.05,
          "feats": {
            "gen": "?g",
            "num": "sg"
          }
        }
      ],
      "contemporánea": [
        {
          "pos": "Adj",
          "weight": 0.08,
          "feats": {
            "gen": "f",
            "num": "sg"
          }
        }
      ],
      "alternativa": [
        {
          "pos": "Adj",
          "weight": 0.08,
          "feats": {
            "gen": "f",
            "num": "sg"
          }
        }
      ],
      "marginales": [
        {
          "pos": "Adj",
          "weight": 0.05,
          "feats": {
            "gen": "?g",
            "num": "pl"
          }
        }
      ],
      "extensas": [
        {
          "pos": "Adj",
          "weight": 0.06,
          "feats": {
            "gen": "f",
            "num": "pl"
          }
        }
      ],
      "sociales": [
        {
          "pos": "Adj",
          "weight": 0.05,
          "feats": {
            "gen": "?g",
            "num": "pl"
          }
        }
      ],
      "posteriores": [
        {
          "pos": "Adj",
          "weight": 0.05,
          "feats": {
            "gen": "?g",
            "num": "pl"
          }
        }
      ],
      "complejos": [
        {
          "pos": "Adj",
          "weight": 0.05,
          "feats": {
            "gen": "m",
            "num": "pl"
          }
        }
      ],
      "insuficiente": [
        {
          "pos": "Adj",
          "weight": 0.05,
          "feats": {
            "gen": "?g",
            "num": "sg"
          }
        }
      ],
      "tradicionales": [
        {
          "pos": "Adj",
          "weight": 0.05,
          "feats": {
            "gen": "?g",
            "num": "pl"
          }
        }
      ],
      "murió": [
        {
          "pos": "Vi",
          "weight": 0.12,
          "feats": {
            "fin": "yes",
            "obl": "yes"
          }
        }
      ],
      "colapsó": [
        {
          "pos": "Vi",
          "weight": 0.12,
          "feats": {
            "fin": "yes",
            "obl": "yes"
          }
        }
      ],
      "prevalecían": [
        {
          "pos": "Vi",
          "weight": 0.12,
          "feats": {
            "fin": "yes",
            "obl": "no"
          }
        }
      ],
      "emerge": [
        {
          "pos": "Vi",
          "weight": 0.12,
          "feats": {
            "fin": "yes",
            "obl": "yes"
          }
        }
      ],
      "materializaron": [
        {
          "pos": "Vi",
          "weight": 0.08,
          "feats": {
            "fin": "yes",
            "obl": "no"
          }
        }
      ],
      "escribió": [
        {
          "pos": "Vt",
          "weight": 0.12,
          "feats": {
            "fin": "yes",
            "obl": "no"
          }
        }
      ],
      "propuso": [
        {
          "pos": "Vt",
          "weight": 0.12,
          "feats": {
            "fin": "yes",
            "obl": "no"
          }
        }
      ],
      "transformó": [
        {
          "pos": "Vt",
          "weight": 0.12,
          "feats": {
            "fin": "yes",
            "obl": "no"
          }
        }
      ],
      "estudiaron": [
        {
          "pos": "Vt",
          "weight": 0.12,
          "feats": {
            "fin": "yes",
            "obl": "yes"
          }
        }
      ],
      "dominaba": [
        {
          "pos": "Vt",
          "weight": 0.12,
          "feats": {
            "fin": "yes",
            "obl": "no"
          }
        }
      ],
      "descubrieron": [
        {
          "pos": "Vt",
          "weight": 0.12,
          "feats": {
            "fin": "yes",
            "obl": "no"
          }
        }
      ],
      "contiene": [
        {
          "pos": "Vt",
          "weight": 0.12,
          "feats": {
            "fin": "yes",
            "obl": "no"
          }
        }
      ],
      "desarrolla": [
        {
          "pos": "Vt",
          "weight": 0.12,
          "feats": {
            "fin": "yes",
            "obl": "no"
          }
        }
      ],
      "refuta": [
        {
          "pos": "Vt",
          "weight": 0.12,
          "feats": {
            "fin": "yes",
            "obl": "yes"
          }
        }
      ],
      "previeron": [
        {
          "pos": "Vt",
          "weight": 0.12,
          "feats": {
            "fin": "yes",
            "obl": "no"
          }
        }
      ],
      "formularon": [
        {
          "pos": "Vt",
          "weight": 0.12,
          "feats": {
            "fin": "yes",
            "obl": "no"
          }
        }
      ],
      "introduce": [
        {
          "pos": "Vt",
          "weight": 0.12,
          "feats": {
            "fin": "yes",
            "obl": "no"
          }
        }
      ],
      "desestabiliza": [
        {
          "pos": "Vt",
          "weight": 0.12,
          "feats": {
            "fin": "yes",
            "obl": "no"
          }
        }
      ],
      "sugiere": [
        {
          "pos": "Vdt",
          "weight": 0.12,
          "feats": {
            "fin": "yes",
            "obl": "yes"
          }
        }
      ]
    }
  },
  "ports": [
    {
      "id": "ada",
      "name": "Ada",
      "category": "Estructural / Sistemas",
      "paradigm": "Tipado fuerte / Concurrencia",
      "contrainte": "Especificaciones rígidas de paquetes, verificación estricta de rangos.",
      "main_file": "main.adb",
      "files_count": 6,
      "total_bytes": 14807,
      "code_preview": "with Ada.Text_IO; use Ada.Text_IO;\nwith Ada.Strings.Unbounded; use Ada.Strings.Unbounded;\n\nwith Parser_V7;\n\nprocedure Main is\n   function S (U : Unbounded_String) return String is (To_String(U));\nbegin\n   Parser_V7.Reset;\n\n   -- incremental real\n   Parser_V7.Step(\"El\");\n   Parser_V7.Step(\"filósofo\");\n   Parser_V7.Step(\"murió\");\n\n   Put_Line(\"N=\" & Natural'Image(Parser_V7.Token_Count));\n   Put_Line(S(Parser_V7.Render_Best));\n\n   -- full sentence (si querés, tokenizás afuera y llamás Step por token)\nend Main;\n"
    },
    {
      "id": "algol60",
      "name": "ALGOL 60",
      "category": "Histórico / Fundacional",
      "paradigm": "Gramática BNF canónica",
      "contrainte": "Estructura de bloques estricta, llamada por nombre y paso de arrays.",
      "main_file": "parser_v7.a60",
      "files_count": 2,
      "total_bytes": 9244,
      "code_preview": "begin\n  comment\n    ParserV7 incremental (CKY) en ALGOL 60:\n      - tokens ya convertidos a categorías (enteros) y scores (reales)\n      - gramática en tablas: LHS[r], RHS1[r], RHS2[r], LEN[r], LOGW[r]\n      - beam por celda + unary closure\n      - backpointers: KIND=0 leaf(A=pos token), 1 unary(A=ptr child), 2 binary(A=ptr L, B=ptr R)\n\n    NOTA \"50s\":\n      - No hay JSON, no hay strings estándar en ALGOL 60.\n      - “Deck” externo: pegás las tablas ya generadas.\n  ;\n\n  integer MAXN, MAXJ, BEAM, NRULES, STARTSYM;\n  real NEG;\n\n  MAXN := 64;\n  MAXJ := 66;     comment MAXN + 2 ;\n  BEAM := 8;\n  NEG := -1.0e30;\n\n  comment ==== gramática (a completar con tu deck) ==== ;\n  comment NRULES y STARTSYM deben setearse según resources ;\n  NRULES := 0;\n  STARTSYM := 1;\n\n  integer array LHS[1:1], RHS1[1:1], RHS2[1:1], LEN[1:1];\n  real    array LOGW[1:1];\n\n  comment\n    IMPORTANTE:\n    Reemplazá las declaraciones de arriba por:\n      integer array LHS[1:NRULES], RHS1[1:NRULES], RHS2[1:NRULES], LEN[1:NRULES];\n      real    array LOGW[1:NRULES];\n    y asigná valores en un procedimiento LOAD_GRAMMAR (ver abajo).\n  ;\n\n  comment ==== tokens actuales (incremental) ==== ;\n  integer N;\n  integer array TokCat[1:MAXN];\n  real    array TokSc [1:MAXN];\n\n  comment ==== chart: celda(i,j) con BEAM items ==== ;\n  integer array Cat [1:MAXN, 1:MAXJ, 1:BEAM];\n  real    array Sc  [1:MAXN, 1:MAXJ, 1:BEAM];\n  integer array Kind[1:MAXN, 1:MAXJ, 1:BEAM];\n  integer array APtr[1:MAXN, 1:MAXJ, 1:BEAM];\n  integer array BPtr[1:MAXN, 1:MAXJ, 1:BEAM];\n\n  comment ==== util: pack/unpack de punteros a items ==== ;\n  integer procedure PACK(i, j, s);\n    integer i, j, s;\n    PACK := ((i * 1000) + j) * 10 + s;\n\n  integer procedure P_I(ptr); integer ptr;\n    P_I := ptr div 10000;\n\n  integer procedure P_J(ptr); integer ptr;\n    P_J := (ptr div 10) - (P_I(ptr) * 1000);\n\n  integer procedure P_S(ptr); integer ptr;\n    P_S := ptr - (ptr div 10) * 10;\n\n  comment ==== clear cell(i,j) ==== ;\n  procedure CLEARCELL(i, j);\n    integer i, j;\n    begin\n      integer s;\n      for s := 1 step 1 until BEAM do\n      begin\n        Cat[i,j,s] := 0;\n        Sc[i,j,s] := NEG;\n        Kind[i,j,s] := 0;\n        APtr[i,j,s] := 0;\n        BPtr[i,j,s] := 0;\n      end\n    end;\n\n  comment ==== insert con dedupe por Cat ==== ;\n  integer procedure INSERT(i, j, newCat, newSc, newKind, a, b);\n"
    },
    {
      "id": "algol68",
      "name": "ALGOL 68",
      "category": "Histórico / Ortogonal",
      "paradigm": "Ortogonalidad sistemática",
      "contrainte": "Modos definidos por el usuario, tipado unificado y operadores personalizados.",
      "main_file": "parser_v7.a68",
      "files_count": 2,
      "total_bytes": 8108,
      "code_preview": "# Parser V7 incremental (CKY) en ALGOL 68\n# - Gramática en tablas numéricas precompiladas (deck)\n# - Tokens ya “tageados” a categorías (enteros) + score (REAL)\n# - Beam por celda + unary closure + backpointers\n#\n# Probado mentalmente para estilo Algol68G / a68g.\n#\n\nMODE PTR = INT;\n\nINT maxn := 64;\nINT maxj := maxn + 2;\nINT beam := 8;\n\nREAL neg := -1.0e30;\n\n# -------------------------\n# Estado global\n# -------------------------\nINT n := 0;\n\n# tokens (incremental)\n[1:maxn]INT tokcat;\n[1:maxn]REAL toksc;\n[1:maxn]STRING toksurf;      # opcional (para render legible)\n\n# chart: celda(i,j) con beam slots\n[1:maxn, 1:maxj, 1:beam]INT  cat;\n[1:maxn, 1:maxj, 1:beam]REAL sc;\n[1:maxn, 1:maxj, 1:beam]INT  kind;   # 0 leaf, 1 unary, 2 binary\n[1:maxn, 1:maxj, 1:beam]PTR  aptr;   # leaf: token index; unary/binary: packed ptr\n[1:maxn, 1:maxj, 1:beam]PTR  bptr;\n\n# -------------------------\n# Gramática (deck)\n# -------------------------\nINT nrules := 0;\nINT startSym := 1;\n\nREF []INT  lhs, rhs1, rhs2, rlen;\nREF []REAL logw;\n\n# mapping id -> string (deck)\nREF []STRING id2sym;\n\nPROC sym = (INT id)STRING:\n  IF id2sym = NIL THEN \"<?>\"\n  ELIF id < LWB id2sym OR id > UPB id2sym THEN \"<?>\"\n  ELSE id2sym[id]\n  FI;\n\n# -------------------------\n# Pack/Unpack de punteros\n# ptr = ((i*1000)+j)*10 + s\n# -------------------------\nPROC pack = (INT i, j, s)PTR: (((i*1000)+j)*10 + s);\nPROC p_i  = (PTR p)INT: (p DIV 10000);\nPROC p_j  = (PTR p)INT: ((p DIV 10) - (p_i(p)*1000));\nPROC p_s  = (PTR p)INT: (p MOD 10);\n\n# -------------------------\n# Inicialización\n# -------------------------\nPROC reset = VOID:\n(\n  n := 0;\n  FOR i FROM 1 TO maxn DO\n    FOR j FROM 1 TO maxj DO\n      FOR s FROM 1 TO beam DO\n        cat[i,j,s] := 0;\n        sc[i,j,s] := neg;\n        kind[i,j,s] := 0;\n        aptr[i,j,s] := 0;\n        bptr[i,j,s] := 0\n      OD\n    OD\n  OD\n);\n\nPROC clearcell = (INT i, j)VOID:\n"
    },
    {
      "id": "apl",
      "name": "APL",
      "category": "Vectorial / Array",
      "paradigm": "Programación concisa de arreglos",
      "contrainte": "Símbolos especiales, operaciones vectoriales implícitas de derecha a izquierda.",
      "main_file": "parser_v7.apl",
      "files_count": 2,
      "total_bytes": 5778,
      "code_preview": "⎕IO←1\n:Namespace ParserV7\n\n⍝ =======================\n⍝ Config\n⍝ =======================\nMAXN←64\nBEAM←8\nNEG←¯1E30\nMAXJ←MAXN+1\n\n⍝ =======================\n⍝ Deck (toy) — reemplazá por tu deck real\n⍝ Símbolos: 1 S, 2 NP, 3 VP, 4 DET, 5 N, 6 V, 7 NOUN\n⍝ =======================\nId2Sym←'S' 'NP' 'VP' 'DET' 'N' 'V' 'NOUN'\nSTART←1\nFALLBACK←7\n\n⍝ Reglas unarias: [lhs rhs logw]\nUnary←⍪ 3 6 0            ⍝ VP -> V\n\n⍝ Reglas binarias: [lhs rhs1 rhs2 logw]\nBinary←⍪ 1 2 3 0         ⍝ S  -> NP VP\nBinary←Binary⍪ 2 4 5 0   ⍝ NP -> DET N\n\n⍝ Lexicón (lowercase): palabras y POS-id\nLexW←'el' 'filósofo' 'filosofo' 'murió' 'murio'\nLexP←4    5          5         6       6\n\n⍝ =======================\n⍝ Estado incremental\n⍝ =======================\nN←0\nTokSurf←⍬\nTokCat←⍬\nTokSc←⍬\nChart←(MAXN MAXJ)⍴⊂⍬   ⍝ Chart[i;j] = lista de items\n\n⍝ =======================\n⍝ Helpers\n⍝ =======================\n\nReset←{\n  N←0 ⋄ TokSurf←⍬ ⋄ TokCat←⍬ ⋄ TokSc←⍬\n  Chart←(MAXN MAXJ)⍴⊂⍬\n  0\n}\n\n⍝ lookup lexical (word->catid)\nLexLookup←{\n  w←⎕C ⍵\n  i←LexW⍳w\n  (i>⍴LexW):FALLBACK\n  LexP[i]\n}\n\n⍝ item fields: (cat score kind a b)\nCatOf←{⍵[1]}\nScOf ←{⍵[2]}\n\n⍝ Insert con dedupe por cat y beam\nInsert←{\n  ⍝ args: i j newItem\n  i j item←⍵\n  cell←Chart[i;j]\n  newCat←CatOf item\n  cats←CatOf¨cell\n  k←cats⍳newCat\n  :If k≤⍴cell\n      :If (ScOf item)>(ScOf cell[k])\n          cell[k]←item\n          Chart[i;j]←cell\n          1\n      :Else\n          0\n      :EndIf\n  :Else\n      :If (⍴cell)<BEAM\n          Chart[i;j]←cell,item\n"
    },
    {
      "id": "asm_x86_64",
      "name": "Assembly x86_64",
      "category": "Bajo Nivel / Hardware",
      "paradigm": "Arquitectura de registros",
      "contrainte": "Control explícito de registros, llamadas a syscalls y llamadas de pila.",
      "main_file": "parser_v7.asm",
      "files_count": 2,
      "total_bytes": 19517,
      "code_preview": "; ============================================================\n; Parser V7 incremental (CKY + beam + unary closure)\n; x86-64 Linux, NASM\n;\n; Output demo:\n;   N=<n> ACCEPT=<0|1> BEST_PTR=<int>\n;\n; Build:\n;   nasm -felf64 parser_v7.asm -o parser_v7.o\n;   ld -o parser_v7 parser_v7.o\n;   ./parser_v7\n; ============================================================\n\nBITS 64\ndefault rel\n\n%define MAXN 64\n%define MAXJ (MAXN+1)\n%define BEAM 8\n%define SIZE (MAXN*MAXJ*BEAM)\n\n%define NEG  -1073741824         ; ~ -2^30\n\n%define START_SYM    1           ; S\n%define FALLBACK_SYM 7           ; NOUN\n\nSECTION .data\n\n; ---- toy lexicon (lowercase) ----\n; entries: word ptr, len, pos(sym)\nlex_words: dq w_el, w_filosofo, w_murio\nlex_lens:  dd 2,    8,         5\nlex_pos:   dd 4,    5,         6\nLEX_N equ 3\n\nw_el:       db \"el\",0\nw_filosofo: db \"filosofo\",0\nw_murio:    db \"murio\",0\n\n; ---- toy grammar rules ----\n; unary: (lhs, rhs, logw)\nunary_lhs: dd 3\nunary_rhs: dd 6\nunary_w:   dd 0\nUNARY_N equ 1\n\n; binary: (lhs, rhs1, rhs2, logw)\nbinary_lhs: dd 1, 2\nbinary_r1:  dd 2, 4\nbinary_r2:  dd 3, 5\nbinary_w:   dd 0, 0\nBINARY_N equ 2\n\n; demo tokens (already lowercase/ascii)\nt1: db \"el\",0\nt2: db \"filosofo\",0\nt3: db \"murio\",0\n\nmsgN:      db \"N=\",0\nmsgA:      db \" ACCEPT=\",0\nmsgP:      db \" BEST_PTR=\",0\nmsgNL:     db 10,0\n\nSECTION .bss\n\n; token count\nn:      resd 1\n\n; chart arrays (parallel):\n; cat/sc/kind/a/b each int32\ncatA:   resd SIZE\nscA:    resd SIZE\nkindA:  resd SIZE\naA:     resd SIZE\nbA:     resd SIZE\n\n; scratch for printing\nbuf:    resb 64\n\nSECTION .text\n"
    },
    {
      "id": "basic",
      "name": "BASIC",
      "category": "Histórico",
      "paradigm": "Líneas numeradas",
      "contrainte": "Variables restringidas, arrays lineales planos y saltos GOTO/GOSUB.",
      "main_file": "parser_v7_vbnet.vbproj",
      "files_count": 3,
      "total_bytes": 43272,
      "code_preview": "<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <OutputType>Exe</OutputType>\n    <TargetFramework>net8.0</TargetFramework>\n    <RootNamespace>parser_v7_vbnet</RootNamespace>\n    <ImplicitUsings>enable</ImplicitUsings>\n  </PropertyGroup>\n</Project>"
    },
    {
      "id": "befunge",
      "name": "Befunge-93",
      "category": "Esotérico / Bidimensional",
      "paradigm": "Puntero bidimensional en toroide",
      "contrainte": "Código que se ejecuta en 2D (arriba, abajo, izquierda, derecha) con pila.",
      "main_file": "es2qv.py",
      "files_count": 4,
      "total_bytes": 4004,
      "code_preview": "#!/usr/bin/env python3\n# -*- coding: utf-8 -*-\n\nimport re\nimport sys\nimport unicodedata\n\n# Heurística mínima (sin diccionario):\n# - \"que\" -> q\n# - verbos probables por sufijos frecuentes (con acentos ya normalizados)\nVERB_SUFFIXES = (\n    # infinitivos / gerundios / participios\n    \"ar\", \"er\", \"ir\", \"ando\", \"iendo\", \"ado\", \"ido\",\n    # pretérito / imperfecto / condicional (formas comunes)\n    \"aron\", \"ieron\", \"aba\", \"aban\", \"ia\", \"ian\", \"ias\", \"iamos\",\n    \"aste\", \"iste\", \"o\", \"e\", \"a\", \"an\", \"en\", \"amos\", \"emos\", \"imos\",\n)\n\n# Para reducir falsos positivos con terminaciones \"a/o/e\":\n# - exigimos longitud mínima si el sufijo es muy corto\nSHORT_SUFFIX_MINLEN = {\n    \"o\": 5, \"a\": 5, \"e\": 5, \"an\": 5, \"en\": 5\n}\n\ndef strip_accents(s: str) -> str:\n    return \"\".join(\n        ch for ch in unicodedata.normalize(\"NFKD\", s)\n        if not unicodedata.combining(ch)\n    )\n\ndef looks_like_verb(w: str) -> bool:\n    if len(w) < 3:\n        return False\n    for suf in VERB_SUFFIXES:\n        if w.endswith(suf):\n            minlen = SHORT_SUFFIX_MINLEN.get(suf, 0)\n            return len(w) >= max(3, minlen)\n    return False\n\ndef main() -> None:\n    txt = sys.stdin.read()\n    txt = strip_accents(txt.lower())\n\n    # Tokenización ultraligera: palabras o signos de fin\n    tokens = re.findall(r\"[a-zñ]+|[.!?]\", txt)\n\n    out = []\n    for t in tokens:\n        if t in \".!?\":\n            out.append(\".\")\n        elif t == \"que\":\n            out.append(\"q\")\n        elif looks_like_verb(t):\n            out.append(\"v\")\n\n    sys.stdout.write(\"\".join(out))\n\nif __name__ == \"__main__\":\n    main()\n"
    },
    {
      "id": "brainfuck",
      "name": "Brainfuck",
      "category": "Esotérico / Minimalista",
      "paradigm": "Máquina de Turing de cinta",
      "contrainte": "Solo 8 comandos (< > + - . , [ ]), memoria como cinta de bytes.",
      "main_file": "parser_v7.bf",
      "files_count": 2,
      "total_bytes": 2898,
      "code_preview": "Parser v7 — Brainfuck port (incremental recognizer)\n---------------------------------------------------\nToken stream (one char per token, no spaces):\n  q = QUE (relativizador)\n  v = VERB\n  . = END (fin de oración)\n  cualquier otro char = OTHER\n\nEstados (internos 0..3, impresos como 1..4):\n  1: baseline (sin QUE activo, sin cierre relevante)\n  2: dentro de relativa (tras q)\n  3: fuera de relativa, “verbo principal ya visto / relativo cerrado”\n  4: dentro de relativa pero con “verbo principal ya visto”\n\nTransiciones (misma heurística que los ports esotéricos previos):\n  q: 1→2, 3→4 (si ya estabas en 2/4, te quedás)\n  v: 2→1, y cualquier otro estado →3\n  .: done=1; accept=1 si el estado actual es 3 (es decir, 0-based state==2)\n\nSalida (una línea por token):\n  <state> <accept> <done>\\n\n  donde accept/done son 0/1.\n\nNota: En muchos intérpretes, EOF entra como byte 0 y termina el loop.\n---------------------------------------------------\n\n>>>>>>>>++++++++++++++++++++++++++++++++++++++++++++++>+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++>++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++>++++++++++++++++++++++++++++++++++++++++++++++++>++++++++++++++++++++++++++++++++>++++++++++<<<<<<<<<<<<<,[>>[-]>[-]<<<>>>>[-]>[-]>[-]>[-]<<<<<<<[->>>>+>>+<<<<<<]>>>>>>[-<<<<<<+>>>>>>]<<<<<<>>>>>>>>[-<<+>+>]<[->+<]><<[-<<->>]<+<[->[-]<]<<<<>>>>>[<<+<[-]>>[-]>>>[-]<<<<<<[->>>+>>>+<<<<<<]>>>>>>[-<<<<<<+>>>>>>]<<<<<<>>>-->>[-]+<<[->>[-]<<]>>[-<<<<+>>>>]<<<<<>>>>[-]<<<<<]>>>>[-]>[-]>[-]>[-]<<<<<<<[->>>>+>>+<<<<<<]>>>>>>[-<<<<<<+>>>>>>]<<<<<<>>>>>>>>>[-<<<+>+>>]<<[->>+<<]>><<<[-<<->>]<+<[->[-]<]<<<<>>>>>[<[-]>>>[-]<<<<<<[->>>+>>>+<<<<<<]>>>>>>[-<<<<<<+>>>>>>]<<<<<<>>>>>[-]+<<[->>[-]<<]>>[-<<<<<+>>>>>]<<<<<>>>[-]>>>[-]<<<<<<[->>>+>>>+<<<<<<]>>>>>>[-<<<<<<+>>>>>>]<<<<<<>>>-->>[-]+<<[->>[-]<<]>>[-<<<<<+>>>>>]<<<<<>>>>[-]<<<<<]>>>>[-]>[-]>[-]>[-]<<<<<<<[->>>>+>>+<<<<<<]>>>>>>[-<<<<<<+>>>>>>]<<<<<<>>>>>>>>>>[-<<<<+>+>>>]<<<[->>>+<<<]>>><<<<[-<<->>]<+<[->[-]<]<<<<>>>>>[<[-]>>>[-]<<<<<<[->>>+>>>+<<<<<<]>>>>>>[-<<<<<<+>>>>>>]<<<<<<>>>->>[-]+<<[->>[-]<<]<<<[-]++>>>>>[-<<<<<[-]>>>>>]<[-]<<<<<]>>>>>>[-]>[-]>>>>[-<<<<<+>+>>>>]<<<<[->>>>+<<<<]>>>><<<<<+<<[-]>>>[-]<<<<<<[->>>+>>>+<<<<<<]>>>>>>[-<<<<<<+>>>>>>]<<<<<<>>>[->>+<<]>>.[-]>[-]>>>>>[-<<<<<<+>+>>>>>]<<<<<[->>>>>+<<<<<]>>>>><<<<<<.[-]>[-]>>>>[-<<<<<+>+>>>>]<<<<[->>>>+<<<<]>>>><<<<<<<<<[->>>>+<<<<]>>>>.[-]>[-]>>>>>[-<<<<<<+>+>>>>>]<<<<<[->>>>>+<<<<<]>>>>><<<<<<.[-]>[-]>>>>[-<<<<<+>+>>>>]<<<<[->>>>+<<<<]>>>><<<<<<<<[->>>+<<<]>>>.[-]>[-]>>>>>>[-<<<<<<<+>+>>>>>>]<<<<<<[->>>>>>+<<<<<<]>>>>>><<<<<<<.<<<<<<,]\n"
    },
    {
      "id": "c",
      "name": "C (C99)",
      "category": "Estructural / Sistemas",
      "paradigm": "Imperativo procedural",
      "contrainte": "Gestión manual de memoria, arena de nodos, structs compactos.",
      "main_file": "Makefile",
      "files_count": 3,
      "total_bytes": 61482,
      "code_preview": "CC=gcc\nCFLAGS=-O2 -std=c99 -Wall -Wextra -pedantic\n\nall: parser_v7\n\nparser_v7: parser_v7.c\n\t$(CC) $(CFLAGS) -o parser_v7 parser_v7.c\n\nclean:\n\trm -f parser_v7 out.json\n"
    },
    {
      "id": "cobol",
      "name": "COBOL",
      "category": "Histórico / Negocios",
      "paradigm": "Verborragia documental",
      "contrainte": "Divisiones explícitas (IDENTIFICATION, DATA, PROCEDURE), pic clauses.",
      "main_file": "parser_v7.cob",
      "files_count": 2,
      "total_bytes": 40197,
      "code_preview": "       IDENTIFICATION DIVISION.\n       PROGRAM-ID. NLPARSER7.\n\n       ENVIRONMENT DIVISION.\n       INPUT-OUTPUT SECTION.\n       FILE-CONTROL.\n           SELECT GRAMMAR-FILE ASSIGN TO \"resources/grammar.json\"\n               ORGANIZATION IS LINE SEQUENTIAL.\n           SELECT LEXICON-FILE ASSIGN TO \"resources/lexicon.json\"\n               ORGANIZATION IS LINE SEQUENTIAL.\n\n       DATA DIVISION.\n       FILE SECTION.\n       FD  GRAMMAR-FILE.\n       01  GRAMMAR-LINE               PIC X(1024).\n\n       FD  LEXICON-FILE.\n       01  LEXICON-LINE               PIC X(1024).\n\n       WORKING-STORAGE SECTION.\n\n       77  MAX-TOKENS                 PIC 9(3) VALUE 64.\n       77  MAX-RULES                  PIC 9(4) VALUE 2000.\n       77  MAX-LEX                    PIC 9(4) VALUE 5000.\n       77  MAX-FEATS                  PIC 9(2) VALUE 8.\n       77  MAX-CONSTR                 PIC 9(2) VALUE 8.\n       77  MAX-SYMS                   PIC 9(4) VALUE 4096.\n       77  BEAM                       PIC 9(2) VALUE 8.\n       77  MAX-NODES                  PIC 9(5) VALUE 60000.\n\n       77  I                          PIC 9(4) COMP-5.\n       77  J                          PIC 9(4) COMP-5.\n       77  K                          PIC 9(4) COMP-5.\n       77  R                          PIC 9(4) COMP-5.\n       77  A                          PIC 9(4) COMP-5.\n       77  B                          PIC 9(4) COMP-5.\n       77  N                          PIC 9(4) COMP-5.\n       77  SPAN                       PIC 9(4) COMP-5.\n       77  POS                        PIC 9(4) COMP-5.\n       77  FOUND                      PIC X VALUE \"N\".\n       77  EOF1                       PIC X VALUE \"N\".\n       77  EOF2                       PIC X VALUE \"N\".\n\n       77  TMP-ID                     PIC 9(4) COMP-5.\n       77  TMP-ID2                    PIC 9(4) COMP-5.\n\n       77  BEST-NODE                  PIC 9(5) COMP-5 VALUE 0.\n       77  BEST-SCORE                 COMP-2 VALUE -1.0E308.\n\n       77  START-ID                   PIC 9(4) COMP-5 VALUE 0.\n\n       77  JSON-LEN                   PIC 9(7) COMP-5 VALUE 0.\n\n       01  JSON-BUFFER.\n           05 JSON-TEXT               PIC X(2000000).\n\n       01  INTERN-IN                  PIC X(32).\n       01  INTERN-OUT                 PIC 9(4) COMP-5.\n\n       01  SYMTAB.\n           05 SYM-COUNT               PIC 9(4) COMP-5 VALUE 0.\n           05 SYM-STR OCCURS 4096 TIMES\n                                     PIC X(32).\n\n       * -----------------------------\n       * JSON mapping structures\n       * -----------------------------\n\n       01  GRAMMAR-JSON.\n           05 G-START                 PIC X(32).\n           05 G-RULES OCCURS 2000 TIMES.\n              10 G-LHS                PIC X(32).\n              10 G-RHS OCCURS 2 TIMES PIC X(32).\n              10 G-WEIGHT-TXT         PIC X(32).\n              10 G-PROPAGATE          PIC X(16).\n              10 G-CONSTRAINTS OCCURS 8 TIMES.\n                 15 GC-TYPE           PIC X(16).\n                 15 GC-TARGET         PIC X(16).\n                 15 GC-TARGET2        PIC X(16).\n                 15 GC-KEY            PIC X(32).\n"
    },
    {
      "id": "cpp",
      "name": "C++ (C++17)",
      "category": "Estructural / Sistemas",
      "paradigm": "Multiparadigma / RAII",
      "contrainte": "Templates, std::variant, punteros inteligentes y hash maps.",
      "main_file": "Makefile",
      "files_count": 3,
      "total_bytes": 43993,
      "code_preview": "CXX=g++\nCXXFLAGS=-O2 -std=c++17 -Wall -Wextra -pedantic\n\nall: parser_v7\n\nparser_v7: parser_v7.cpp\n\t$(CXX) $(CXXFLAGS) -o parser_v7 parser_v7.cpp\n\nclean:\n\trm -f parser_v7 out.json\n"
    },
    {
      "id": "csharp",
      "name": "C#",
      "category": "Orientado a Objetos",
      "paradigm": "OOP moderno",
      "contrainte": "Records, pattern matching, LINQ y colecciones genéricas.",
      "main_file": "ParserV7.csproj",
      "files_count": 3,
      "total_bytes": 40209,
      "code_preview": "<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <OutputType>Exe</OutputType>\n    <TargetFramework>net8.0</TargetFramework>\n    <ImplicitUsings>enable</ImplicitUsings>\n    <Nullable>enable</Nullable>\n    <LangVersion>latest</LangVersion>\n    <TreatWarningsAsErrors>false</TreatWarningsAsErrors>\n  </PropertyGroup>\n</Project>\n"
    },
    {
      "id": "erlang",
      "name": "Erlang",
      "category": "Funcional / Concurrente",
      "paradigm": "Paso de mensajes / Actores",
      "contrainte": "Inmutabilidad, pattern matching en cabeceras de función y átomos.",
      "main_file": "parser_v7.escript",
      "files_count": 2,
      "total_bytes": 51207,
      "code_preview": "#!/usr/bin/env escript\n%% -*- erlang -*-\n%% Parser V7 - Erlang escript\n%% CKY + beam + unary-closure + tokenización (al/del + enclíticos 1)\n%% Consume lexicon.json + grammar.json (mismos archivos neutrales del experimento).\n%%\n%% Uso:\n%%   ./parser_v7.escript --file corpus.txt --print --json out.json\n%%   ./parser_v7.escript --text \"...\" --trees --print\n\n-module(parser_v7).\n-export([main/1]).\n\n-define(DEFAULT_LEX, \"lexicon.json\").\n-define(DEFAULT_GRAM, \"grammar.json\").\n-define(DEFAULT_FILE, \"corpus.txt\").\n\n-record(symtab, {m = #{}, id2s = array:new(), next = 0}).\n-record(arena,  {arr = array:new(), next = 0}).\n\n-record(rule, {\n    lhs,\n    rhs_len,\n    rhs1,\n    rhs2 = undefined,\n    weight = 0.0,\n    op = empty,\n    arg_key = undefined,\n    arg_val = undefined,\n    arg_type = undefined,\n    post = 0  %% bit 1 = PROPAGATE_IDX_TO_RIGHT\n}).\n\n-record(token, {raw = \"\", text = \"\", index = 0}).\n-record(node, {\n    label,\n    is_leaf = false,\n    leaf_raw = undefined,\n    feats = [],\n    score = 0.0,\n    left = undefined,\n    right = undefined,\n    child = undefined\n}).\n\n-record(item, {cat, feats, feats_h, score, node}).\n\n%% ============================================================\n%% main / CLI\n%% ============================================================\n\nmain(Args) ->\n    Opts = parse_args(Args, #{\n        lex => ?DEFAULT_LEX,\n        grammar => ?DEFAULT_GRAM,\n        file => ?DEFAULT_FILE,\n        text => undefined,\n        json => undefined,\n        beam => 16,\n        topk => 1,\n        trees => false,\n        print => false\n    }),\n    LexPath = maps:get(lex, Opts),\n    GramPath = maps:get(grammar, Opts),\n\n    {St1, Lexicon} = load_lexicon(symtab_new(), LexPath),\n    {St2, Grammar} = load_grammar(St1, GramPath),\n    {St3, Const}   = ensure_constants(St2),\n\n    Corpus =\n        case maps:get(text, Opts) of\n            undefined -> read_file_utf8(maps:get(file, Opts));\n            T when is_list(T) -> T\n        end,\n\n    Sentences = split_sentences(Corpus),\n\n    Beam = maps:get(beam, Opts),\n    TopK = maps:get(topk, Opts),\n"
    },
    {
      "id": "fortran",
      "name": "Fortran (F90)",
      "category": "Estructural / Científico",
      "paradigm": "Cómputo numérico",
      "contrainte": "Módulos, arrays intrínsecos y convenciones científicas históricas.",
      "main_file": "fpm.toml",
      "files_count": 4,
      "total_bytes": 440,
      "code_preview": "name = \"nlp_parser_v7\"\nversion = \"0.1.0\"\nlicense = \"CC0-1.0\"\nauthor = \"Loren\"\nmaintainer = \"Loren\"\ncopyright = \"2026\"\n[build]\nauto-executables = true\nauto-tests = false\nauto-examples = false\n\n[dependencies]\njson-fortran.git = \"https://github.com/jacobwilliams/json-fortran.git\"\n"
    },
    {
      "id": "haskell",
      "name": "Haskell",
      "category": "Funcional Puro",
      "paradigm": "Funcional inmutable / Tipado estático",
      "contrainte": "Pureza referencial, tipos algebraicos, mónadas y evaluación perezosa.",
      "main_file": "parser_v7.cabal",
      "files_count": 3,
      "total_bytes": 552,
      "code_preview": "cabal-version:      2.4\nname:               parser_v7\nversion:            0.1.0.0\nbuild-type:         Simple\n\nexecutable parser_v7\n  main-is:          Main.hs\n  hs-source-dirs:   app\n  default-language: Haskell2010\n  ghc-options:      -O2 -Wall\n\n  build-depends:\n      base >=4.16 && <5\n    , aeson\n    , bytestring\n    , containers\n    , text\n    , unordered-containers\n    , vector\n"
    },
    {
      "id": "intercal",
      "name": "INTERCAL",
      "category": "Esotérico / Paródico",
      "paradigm": "Anti-lenguaje satírico",
      "contrainte": "Modales obligatorios (PLEASE DO), operadores crípticos (MINGLING).",
      "main_file": "parser_v7.i",
      "files_count": 2,
      "total_bytes": 7192,
      "code_preview": "DO ,10 <- #4 BY #11\nDO ,11 <- #4 BY #11\nDO ,12 <- #4 BY #11\nDO ,10 SUB #1 SUB #1 <- #1\nDO ,11 SUB #1 SUB #1 <- #0\nDO ,12 SUB #1 SUB #1 <- #0\nDO ,10 SUB #1 SUB #2 <- #1\nDO ,11 SUB #1 SUB #2 <- #0\nDO ,12 SUB #1 SUB #2 <- #0\nDO ,10 SUB #1 SUB #3 <- #1\nDO ,11 SUB #1 SUB #3 <- #0\nDO ,12 SUB #1 SUB #3 <- #0\nDO ,10 SUB #1 SUB #4 <- #1\nDO ,11 SUB #1 SUB #4 <- #0\nDO ,12 SUB #1 SUB #4 <- #0\nDO ,10 SUB #1 SUB #5 <- #1\nDO ,11 SUB #1 SUB #5 <- #0\nDO ,12 SUB #1 SUB #5 <- #0\nDO ,10 SUB #1 SUB #6 <- #3\nDO ,11 SUB #1 SUB #6 <- #0\nDO ,12 SUB #1 SUB #6 <- #0\nDO ,10 SUB #1 SUB #7 <- #1\nDO ,11 SUB #1 SUB #7 <- #0\nDO ,12 SUB #1 SUB #7 <- #0\nDO ,10 SUB #1 SUB #8 <- #1\nDO ,11 SUB #1 SUB #8 <- #0\nDO ,12 SUB #1 SUB #8 <- #0\nDO ,10 SUB #1 SUB #9 <- #2\nDO ,11 SUB #1 SUB #9 <- #0\nDO ,12 SUB #1 SUB #9 <- #0\nDO ,10 SUB #1 SUB #10 <- #1\nDO ,11 SUB #1 SUB #10 <- #0\nDO ,12 SUB #1 SUB #10 <- #1\nDO ,10 SUB #1 SUB #11 <- #1\nDO ,11 SUB #1 SUB #11 <- #0\nDO ,12 SUB #1 SUB #11 <- #0\nDO ,10 SUB #2 SUB #1 <- #2\nDO ,11 SUB #2 SUB #1 <- #0\nDO ,12 SUB #2 SUB #1 <- #0\nDO ,10 SUB #2 SUB #2 <- #2\nDO ,11 SUB #2 SUB #2 <- #0\nDO ,12 SUB #2 SUB #2 <- #0\nDO ,10 SUB #2 SUB #3 <- #2\nDO ,11 SUB #2 SUB #3 <- #0\nDO ,12 SUB #2 SUB #3 <- #0\nDO ,10 SUB #2 SUB #4 <- #2\nDO ,11 SUB #2 SUB #4 <- #0\nDO ,12 SUB #2 SUB #4 <- #0\nDO ,10 SUB #2 SUB #5 <- #2\nDO ,11 SUB #2 SUB #5 <- #0\nDO ,12 SUB #2 SUB #5 <- #0\nDO ,10 SUB #2 SUB #6 <- #1\nDO ,11 SUB #2 SUB #6 <- #0\nDO ,12 SUB #2 SUB #6 <- #0\nDO ,10 SUB #2 SUB #7 <- #2\nDO ,11 SUB #2 SUB #7 <- #0\nDO ,12 SUB #2 SUB #7 <- #0\nDO ,10 SUB #2 SUB #8 <- #2\nDO ,11 SUB #2 SUB #8 <- #0\nDO ,12 SUB #2 SUB #8 <- #0\nDO ,10 SUB #2 SUB #9 <- #2\nDO ,11 SUB #2 SUB #9 <- #0\nDO ,12 SUB #2 SUB #9 <- #0\nDO ,10 SUB #2 SUB #10 <- #2\nDO ,11 SUB #2 SUB #10 <- #0\nDO ,12 SUB #2 SUB #10 <- #1\nDO ,10 SUB #2 SUB #11 <- #2\nDO ,11 SUB #2 SUB #11 <- #0\nDO ,12 SUB #2 SUB #11 <- #0\nDO ,10 SUB #3 SUB #1 <- #3\nDO ,11 SUB #3 SUB #1 <- #0\nDO ,12 SUB #3 SUB #1 <- #0\nDO ,10 SUB #3 SUB #2 <- #3\nDO ,11 SUB #3 SUB #2 <- #0\nDO ,12 SUB #3 SUB #2 <- #0\nDO ,10 SUB #3 SUB #3 <- #3\nDO ,11 SUB #3 SUB #3 <- #0\nDO ,12 SUB #3 SUB #3 <- #0\nDO ,10 SUB #3 SUB #4 <- #3\nDO ,11 SUB #3 SUB #4 <- #0\n"
    },
    {
      "id": "java",
      "name": "Java",
      "category": "Orientado a Objetos",
      "paradigm": "OOP estricto",
      "contrainte": "Jerarquía de clases rígida, encapsulamiento y generics.",
      "main_file": "ParserV7.java",
      "files_count": 2,
      "total_bytes": 37556,
      "code_preview": "import java.util.*;\nimport java.util.regex.*;\nimport java.time.*;\n\n/**\n * ParserV7 - CKY + beam pruning + rasgos mínimos + evaluación.\n * Port \"conceptual\" del parser incremental en Python (Etapa 7).\n *\n * Compilar: javac ParserV7.java\n * Ejecutar: java ParserV7\n */\npublic class ParserV7 {\n\n    /* ============================================================\n     * Modelos de datos\n     * ============================================================ */\n\n    static final class Token {\n        final String raw;\n        final String text; // lower\n        final int index;\n        Token(String raw, String text, int index) { this.raw = raw; this.text = text; this.index = index; }\n        @Override public String toString(){ return raw; }\n    }\n\n    static final class Node {\n        final String label;\n        final List<Node> children;\n        final Map<String,String> feats;\n        final double score;\n        Node(String label, List<Node> children, Map<String,String> feats, double score) {\n            this.label = label;\n            this.children = children == null ? List.of() : children;\n            this.feats = feats == null ? Map.of() : feats;\n            this.score = score;\n        }\n        String pretty() { return pretty(0); }\n        String pretty(int indent) {\n            String pad = \"  \".repeat(indent);\n            String featsStr = \"\";\n            if (!feats.isEmpty()) {\n                List<String> parts = new ArrayList<>();\n                for (var e : feats.entrySet()) parts.add(e.getKey()+\"=\"+e.getValue());\n                Collections.sort(parts);\n                featsStr = \" [\" + String.join(\", \", parts) + \"]\";\n            }\n            if (children.isEmpty()) return pad + label + featsStr;\n            StringBuilder sb = new StringBuilder();\n            sb.append(pad).append(label).append(featsStr)\n              .append(\"  (score=\").append(String.format(Locale.US,\"%.3f\", score)).append(\")\\n\");\n            for (int i=0;i<children.size();i++){\n                sb.append(children.get(i).pretty(indent+1));\n                if (i<children.size()-1) sb.append(\"\\n\");\n            }\n            return sb.toString();\n        }\n    }\n\n    static final class LexEntry {\n        final String pos;\n        final Map<String,String> feats;\n        final double weight;\n        LexEntry(String pos, Map<String,String> feats, double weight) {\n            this.pos = pos; this.feats = feats; this.weight = weight;\n        }\n    }\n\n    static final class Item {\n        final String cat;\n        final Map<String,String> feats; // immutable-ish (treat as immutable)\n        final Node node;\n        final double score;\n        Item(String cat, Map<String,String> feats, Node node, double score) {\n            this.cat = cat; this.feats = feats; this.node = node; this.score = score;\n        }\n    }\n\n    interface Composer {\n        Map<String,String> compose(Map<String,String> a, Map<String,String> b);\n    }\n"
    },
    {
      "id": "javascript",
      "name": "JavaScript (ES6+)",
      "category": "Estructural / Scripting",
      "paradigm": "Prototipos / Funcional",
      "contrainte": "Map/Set primitivos, arrays dinámicos y JSON nativo.",
      "main_file": "ParserV7.js",
      "files_count": 3,
      "total_bytes": 17356,
      "code_preview": "\"use strict\";\n\nconst fs = require(\"fs\");\n\nclass ParserV7 {\n  constructor({ grammarPath, lexiconPath, beam = 8 } = {}) {\n    this.beam = beam;\n\n    // symbol table\n    this.sym2id = new Map(); // string -> int\n    this.id2sym = [null];    // 1-based\n\n    // start symbol id\n    this.startSym = 0;\n\n    // lexicon indexed by word\n    this.lexByWord = new Map(); // word -> [entry]\n\n    // rules\n    this.rules = [];\n\n    // indices\n    this.unaryIndex = new Map();  // rhs1 -> [ruleIdx]\n    this.binaryIndex = new Map(); // \"rhs1,rhs2\" -> [ruleIdx]\n\n    // node arena (1-based)\n    this.arena = [null];\n\n    if (grammarPath && lexiconPath) {\n      this.loadResources(grammarPath, lexiconPath);\n    }\n  }\n\n  // ---------- Public ----------\n  loadResources(grammarPath, lexiconPath) {\n    const g = JSON.parse(fs.readFileSync(grammarPath, \"utf8\"));\n    const l = JSON.parse(fs.readFileSync(lexiconPath, \"utf8\"));\n\n    const start = g.start ?? g.root ?? g.start_symbol ?? \"S\";\n    this.startSym = this.intern(start);\n\n    this.loadLexicon(l);\n    this.loadGrammar(g);\n    this.buildRuleIndex();\n  }\n\n  parseSentence(sentence) {\n    const toks0 = this.tokenize(sentence);\n    const toks = this.splitMorphology(toks0);\n    const n = toks.length;\n    if (n === 0) return \"\";\n\n    this.arena = [null];\n\n    // chart[i][j] with i in [0..n-1], j in [1..n]\n    // we'll store as chart[i][j] where spans are [i, j) (half-open)\n    const chart = Array.from({ length: n }, () => Array(n + 1).fill(null));\n\n    // seed\n    for (let i = 0; i < n; i++) {\n      chart[i][i + 1] = this.initCell();\n      this.seedLexical(chart[i][i + 1], toks[i]);\n      this.unaryClosure(chart[i][i + 1]);\n    }\n\n    // CKY\n    for (let span = 2; span <= n; span++) {\n      for (let i = 0; i <= n - span; i++) {\n        const j = i + span;\n        const cell = this.initCell();\n\n        for (let k = i + 1; k <= j - 1; k++) {\n          const left = chart[i][k];\n          const right = chart[k][j];\n          if (!left || !right) continue;\n          this.combineCells(cell, left, right);\n        }\n\n        this.unaryClosure(cell);\n        chart[i][j] = cell;\n"
    },
    {
      "id": "lisp",
      "name": "Common Lisp",
      "category": "Funcional / Simbólico",
      "paradigm": "Homoiconicidad",
      "contrainte": "S-expressions, manipulación simbólica de listas y macros.",
      "main_file": "parser_v7.lisp",
      "files_count": 2,
      "total_bytes": 39909,
      "code_preview": ";;;; Parser V7 - Common Lisp (SBCL recomendado)\n;;;; CKY + beam + unary-closure + tokenización (al/del + enclíticos 1)\n;;;; Consume lexicon.json + grammar.json (archivos neutrales).\n;;;;\n;;;; Run:\n;;;;   sbcl --script parser_v7.lisp -- --file corpus.txt --print --json out.json\n;;;;   sbcl --script parser_v7.lisp -- --text \"...\" --trees --print\n\n(eval-when (:compile-toplevel :load-toplevel :execute)\n  (handler-case\n      (progn\n        (require :asdf)\n        (handler-case\n            (progn\n              (load (merge-pathnames \"quicklisp/setup.lisp\" (user-homedir-pathname)) :if-does-not-exist nil)\n              (when (find-package :ql)\n                (funcall (intern \"QUICKLOAD\" :ql) :yason)))\n          (error () nil)))\n    (error () nil)))\n\n(defpackage :parser-v7\n  (:use :cl)\n  (:export :main))\n(in-package :parser-v7)\n\n;; -----------------------------\n;; Small utilities\n;; -----------------------------\n\n(defun starts-with-qmark-p (s)\n  (and (stringp s)\n       (> (length s) 0)\n       (char= (char s 0) #\\?)))\n\n(defun letterp* (ch)\n  ;; Prefer SBCL Unicode predicate when present, else alpha-char-p.\n  (let* ((pkg (find-package :sb-unicode))\n         (sym (and pkg (find-symbol \"ALPHABETIC-P\" pkg))))\n    (cond\n      ((and sym (fboundp sym)) (funcall (symbol-function sym) ch))\n      (t (alpha-char-p ch)))))\n\n(defun word-char-p (ch)\n  (or (letterp* ch) (char= ch #\\-) (char= ch #\\')))\n\n(defun string-downcase* (s)\n  (string-downcase s))\n\n(defun string-suffix-p (suffix s)\n  (let ((ls (length s)) (lf (length suffix)))\n    (and (>= ls lf)\n         (string= suffix s :start2 (- ls lf)))))\n\n(defun format-f (x &optional (digits 3))\n  (format nil (concatenate 'string \"~,\" (write-to-string digits) \"f\") x))\n\n;; -----------------------------\n;; Symtab\n;; -----------------------------\n\n(defstruct (symtab (:constructor make-symtab))\n  (map (make-hash-table :test 'equal) :type hash-table)\n  (vec (make-array 0 :adjustable t :fill-pointer 0)))\n\n(defun symtab-intern (st s)\n  (or (gethash s (symtab-map st))\n      (let ((id (fill-pointer (symtab-vec st))))\n        (vector-push-extend s (symtab-vec st))\n        (setf (gethash s (symtab-map st)) id)\n        id)))\n\n(defun symtab-str (st id)\n  (if (and (integerp id) (>= id 0) (< id (length (symtab-vec st))))\n      (aref (symtab-vec st) id)\n      \"?\"))\n\n(defun symtab-var-p (st id)\n  (starts-with-qmark-p (symtab-str st id)))\n\n;; -----------------------------\n"
    },
    {
      "id": "logo",
      "name": "Logo",
      "category": "Didáctico / Simbólico",
      "paradigm": "Simbólico Lispiano",
      "contrainte": "Procesamiento de listas sin paréntesis y procedimientos visuales.",
      "main_file": "parser_v7.lgo",
      "files_count": 2,
      "total_bytes": 10560,
      "code_preview": "; ============================\n; Parser V7 — Logo (UCBLogo)\n; CKY incremental + beam + unary closure + backpointers\n;\n; Gramática y lexicón se cargan como \"deck\" (listas Logo).\n; ============================\n\n; -------- Config --------\nmake \"MAXN 64\nmake \"BEAM 8\nmake \"NEG -1e30\nmake \"MAXJ :MAXN + 1\n\n; -------- Interning de símbolos --------\nmake \"SYMS []          ; lista de strings (1-index = id)\nmake \"RULES []         ; cada regla: [lhs rhs1 rhs2 len logw]\nmake \"LEX []           ; cada entrada: [word posid]\n\n; -------- Estado incremental --------\nmake \"N 0\nmake \"TOKSURF []       ; tokens (strings) 1..N\nmake \"TOKCAT []        ; cat id por token 1..N\nmake \"TOKSC  []        ; score por token 1..N (usamos 0)\n\n; -------- Chart (arrays lineales) --------\n; idx = (((i-1)*MAXJ + (j-1))*BEAM + (s-1)) + 1\n; i: 1..MAXN, j: 2..MAXN+1, s: 1..BEAM\nmake \"SIZE (:MAXN * :MAXJ * :BEAM)\n\nmake \"CAT  array :SIZE\nmake \"SC   array :SIZE\nmake \"KIND array :SIZE\nmake \"A    array :SIZE\nmake \"B    array :SIZE\n\nto IDX :i :j :s\n  output 1 + (( (:i - 1) * :MAXJ + (:j - 1) ) * :BEAM + (:s - 1))\nend\n\nto AGET :arr :k\n  output aref :arr :k\nend\n\nto ASET :arr :k :v\n  aset :arr :k :v\nend\n\nto CLEARALL\n  make \"N 0\n  make \"TOKSURF []\n  make \"TOKCAT []\n  make \"TOKSC  []\n  ; llenar arrays\n  localmake \"k 1\n  repeat :SIZE [\n    ASET :CAT  :k 0\n    ASET :SC   :k :NEG\n    ASET :KIND :k 0\n    ASET :A    :k 0\n    ASET :B    :k 0\n    make \"k :k + 1\n  ]\nend\n\nto CLEARCELL :i :j\n  localmake \"s 1\n  repeat :BEAM [\n    localmake \"k IDX :i :j :s\n    ASET :CAT  :k 0\n    ASET :SC   :k :NEG\n    ASET :KIND :k 0\n    ASET :A    :k 0\n    ASET :B    :k 0\n    make \"s :s + 1\n  ]\nend\n\n; -------- Helpers listas --------\nto POSINLIST :x :lst\n  ; devuelve índice 1..N o 0 si no está\n"
    },
    {
      "id": "malbolge",
      "name": "Malbolge",
      "category": "Esotérico / Criptográfico",
      "paradigm": "Código auto-mutante en base 3",
      "contrainte": "Operador 'crazy', memoria ternaria, diseñado intencionalmente para ser casi imposible de escribir.",
      "main_file": "parser_v7.hell",
      "files_count": 2,
      "total_bytes": 1135,
      "code_preview": "# Parser v7 – recognizer incremental (HeLL → Malbolge)\n# Tokens:\n#   'q' = relativizador\n#   'v' = verbo\n#   '.' = fin\n#\n# Estados internos:\n#   0 = base\n#   1 = relativa\n#   2 = verbo visto (estado bueno)\n#   3 = verbo visto dentro de relativa\n\nvar state = 0\nvar accept = 0\nvar done = 0\nvar c\n\nloop:\n  in c\n  if c == 0 goto end        # EOF\n\n  accept = 0\n  done = 0\n\n  if c == '.' goto dot\n  if c == 'q' goto que\n  if c == 'v' goto verb\n  goto emit\n\nque:\n  if state == 0 state = 1\n  if state == 2 state = 3\n  goto emit\n\nverb:\n  if state == 1 state = 0\n  else state = 2\n  goto emit\n\ndot:\n  done = 1\n  if state == 2 accept = 1\n  goto emit\n\nemit:\n  out (state + '1')\n  out ' '\n  out (accept + '0')\n  out ' '\n  out (done + '0')\n  out 10\n  goto loop\n\nend:\n  halt\n"
    },
    {
      "id": "matlab",
      "name": "MATLAB",
      "category": "Científico / Matricial",
      "paradigm": "Matrices primitivas",
      "contrainte": "Estructuras matriciales 1-based y operaciones vectorizadas.",
      "main_file": "ParserV7.m",
      "files_count": 3,
      "total_bytes": 29067,
      "code_preview": "classdef ParserV7 < handle\n    % Parser sintáctico generalista incremental (CKY + beam) con features.\n    % - Resources neutrales: grammar.json + lexicon.json\n    % - Salida: árbol bracketed estilo Penn (S-expr)\n    %\n    % Diseño:\n    %   - Chart CKY: chart{i,j} = array de items (top-K por score, dedup cat+feats)\n    %   - Items: cat, score, nodeId, featKeys, featVals, sig\n    %   - Arena de nodos para reconstruir árbol\n\n    properties\n        beam (1,1) double = 8\n\n        % Symbol table\n        sym2id containers.Map\n        id2sym cell\n\n        startSym (1,1) double = 0\n\n        % Lexicon: struct array\n        lex = struct('word',{},'pos',{},'logw',{},'fk',{},'fv',{},'sig',{})\n\n        % Grammar rules: struct array\n        rules = struct('lhs',{},'rhs',{},'logw',{},'prop',{},'cs',{})\n\n        % Indices for fast rule lookup\n        unaryIndex containers.Map  % key: rhs1 cat (string) -> vector of rule idx\n        binaryIndex containers.Map % key: \"rhs1,rhs2\" -> vector of rule idx\n\n        % Node arena (struct array)\n        arena = struct('label',{},'left',{},'right',{},'isLeaf',{},'leaf',{})\n    end\n\n    methods\n        function this = ParserV7(grammarPath, lexiconPath, varargin)\n            % ParserV7(grammarPath, lexiconPath, 'beam', 8)\n            this.sym2id = containers.Map('KeyType','char','ValueType','double');\n            this.id2sym = {};\n            this.unaryIndex = containers.Map('KeyType','char','ValueType','any');\n            this.binaryIndex = containers.Map('KeyType','char','ValueType','any');\n\n            if nargin >= 2 && ~isempty(grammarPath) && ~isempty(lexiconPath)\n                for k = 1:2:numel(varargin)\n                    if strcmpi(varargin{k}, 'beam')\n                        this.beam = varargin{k+1};\n                    end\n                end\n                this.loadResources(grammarPath, lexiconPath);\n            end\n        end\n\n        function loadResources(this, grammarPath, lexiconPath)\n            % Load JSON resources\n            g = jsondecode(fileread(grammarPath));\n            l = jsondecode(fileread(lexiconPath));\n\n            % Start symbol\n            start = '';\n            if isfield(g,'start'); start = g.start; end\n            if isempty(start) && isfield(g,'root'); start = g.root; end\n            if isempty(start) && isfield(g,'start_symbol'); start = g.start_symbol; end\n            if isempty(start); start = 'S'; end\n            this.startSym = this.intern(start);\n\n            % Lexicon entries\n            entries = [];\n            if isfield(l,'entries'); entries = l.entries; end\n            if isempty(entries) && isfield(l,'lexicon'); entries = l.lexicon; end\n            if isempty(entries)\n                this.lex = struct('word',{},'pos',{},'logw',{},'fk',{},'fv',{},'sig',{});\n            else\n                this.lex = this.readLexicon(entries);\n            end\n\n            % Grammar rules\n            rules = [];\n            if isfield(g,'rules'); rules = g.rules; end\n            if isempty(rules) && isfield(g,'productions'); rules = g.productions; end\n            if isempty(rules)\n                this.rules = struct('lhs',{},'rhs',{},'logw',{},'prop',{},'cs',{});\n"
    },
    {
      "id": "pascal",
      "name": "Pascal",
      "category": "Estructural / Didáctico",
      "paradigm": "Programación estructurada clásica",
      "contrainte": "Sintaxis explícita Wirthiana, bloques begin-end y punteros tipados.",
      "main_file": "parser_v7.pas",
      "files_count": 2,
      "total_bytes": 43310,
      "code_preview": "program parser_v7;\n\n{$mode delphiunicode}\n{$H+}\n\nuses\n  SysUtils, Classes, Character,\n  fpjson, jsonparser,\n  Generics.Collections;\n\ntype\n  TSymtab = class\n  private\n    FMap: TDictionary<string, Integer>;\n    FVec: TList<string>;\n  public\n    constructor Create;\n    destructor Destroy; override;\n    function Intern(const s: string): Integer;\n    function Str(id: Integer): string;\n    function IsVar(id: Integer): Boolean;\n  end;\n\n  TFeat = record\n    K: Integer;\n    V: Integer;\n  end;\n\n  TFeatList = class(TList<TFeat>)\n  public\n    procedure SortNorm;\n  end;\n\n  TLexEntry = class\n  public\n    Pos: Integer;\n    Weight: Double;\n    Feats: TFeatList;\n    constructor Create;\n    destructor Destroy; override;\n  end;\n\n  TRule = class\n  public\n    Lhs: Integer;\n    RhsLen: Integer;\n    Rhs1: Integer;\n    Rhs2: Integer;          // only if RhsLen=2\n    Weight: Double;\n    Op: string;\n    ArgKey: Integer;        // -1 if none\n    ArgVal: Integer;        // -1 if none\n    ArgType: Integer;       // -1 if none\n    PropIdxToRight: Boolean;\n  end;\n\n  TToken = record\n    Raw: string;\n    Text: string;\n    Index: Integer;\n  end;\n\n  TNode = class\n  public\n    LabelId: Integer;\n    IsLeaf: Boolean;\n    LeafRaw: string;\n    Feats: TFeatList;\n    Score: Double;\n    LeftId: Integer;   // -1 if none\n    RightId: Integer;  // -1 if none\n    ChildId: Integer;  // -1 if none (unary)\n    constructor Create;\n    destructor Destroy; override;\n  end;\n\n  TArena = class\n  private\n    FNodes: TObjectList<TNode>;\n  public\n"
    },
    {
      "id": "perl",
      "name": "Perl",
      "category": "Scripting Clásico",
      "paradigm": "TMTOWTDI",
      "contrainte": "Sigils ($@%), regexes densas y manipulación veloz de texto.",
      "main_file": "ParserV7.pm",
      "files_count": 3,
      "total_bytes": 19091,
      "code_preview": "package ParserV7;\n\nuse strict;\nuse warnings;\nuse utf8;\nuse JSON::PP ();\nuse Scalar::Util qw(looks_like_number);\n\n# ----------------------------\n# Constructor / Resource load\n# ----------------------------\nsub new {\n    my ($class, %opts) = @_;\n    my $self = bless {\n        beam        => $opts{beam} // 8,\n\n        sym2id      => {},   # string -> int\n        id2sym      => [undef],  # 1-based\n\n        start_sym   => 0,\n\n        lex_by_word => {},   # word -> [lex_entry...]\n        rules       => [],\n\n        unary_index => {},   # rhs1 -> [rule_idx...]\n        binary_index=> {},   # \"rhs1,rhs2\" -> [rule_idx...]\n\n        arena       => [undef],  # 1-based nodes\n    }, $class;\n\n    if ($opts{grammar_path} && $opts{lexicon_path}) {\n        $self->load_resources($opts{grammar_path}, $opts{lexicon_path});\n    }\n    return $self;\n}\n\nsub load_resources {\n    my ($self, $grammar_path, $lexicon_path) = @_;\n\n    my $g = _read_json($grammar_path);\n    my $l = _read_json($lexicon_path);\n\n    my $start = $g->{start} // $g->{root} // $g->{start_symbol} // 'S';\n    $self->{start_sym} = $self->_intern($start);\n\n    $self->_load_lexicon($l);\n    $self->_load_grammar($g);\n    $self->_build_rule_index();\n\n    return 1;\n}\n\nsub _read_json {\n    my ($path) = @_;\n    open my $fh, '<:encoding(UTF-8)', $path or die \"Cannot open $path: $!\";\n    local $/;\n    my $txt = <$fh>;\n    close $fh;\n\n    my $json = JSON::PP->new->utf8->relaxed->decode($txt);\n    return $json;\n}\n\n# ----------------------------\n# Symbol table\n# ----------------------------\nsub _intern {\n    my ($self, $s) = @_;\n    $s //= '';\n    $s =~ s/^\\s+|\\s+$//g;\n    return 0 if $s eq '';\n\n    my $key = uc($s);\n    if (exists $self->{sym2id}{$key}) {\n        return $self->{sym2id}{$key};\n    }\n    my $id = scalar(@{$self->{id2sym}});\n    $self->{sym2id}{$key} = $id;\n    $self->{id2sym}[$id] = $key;\n    return $id;\n"
    },
    {
      "id": "php",
      "name": "PHP",
      "category": "Orientado a Objetos / Web",
      "paradigm": "Scripting de servidor",
      "contrainte": "Arrays asociativos polimórficos y clases tipadas.",
      "main_file": "ParserV7.php",
      "files_count": 3,
      "total_bytes": 20051,
      "code_preview": "<?php\ndeclare(strict_types=1);\n\nfinal class ParserV7\n{\n    public int $beam;\n\n    /** @var array<string,int> */\n    private array $sym2id = [];\n    /** @var array<int,string|null> 1-based */\n    private array $id2sym = [null];\n\n    private int $startSym = 0;\n\n    /** @var array<string,array<int,array>> word -> entries */\n    private array $lexByWord = [];\n\n    /** @var array<int,array> */\n    private array $rules = [];\n\n    /** @var array<string,array<int,int>> rhs1 -> [ruleIdx...] */\n    private array $unaryIndex = [];\n    /** @var array<string,array<int,int>> \"rhs1,rhs2\" -> [ruleIdx...] */\n    private array $binaryIndex = [];\n\n    /** @var array<int,array> 1-based nodes */\n    private array $arena = [null];\n\n    public function __construct(string $grammarPath, string $lexiconPath, int $beam = 8)\n    {\n        $this->beam = max(1, $beam);\n        $this->loadResources($grammarPath, $lexiconPath);\n    }\n\n    public function loadResources(string $grammarPath, string $lexiconPath): void\n    {\n        $g = $this->readJson($grammarPath);\n        $l = $this->readJson($lexiconPath);\n\n        $start = $g['start'] ?? $g['root'] ?? $g['start_symbol'] ?? 'S';\n        $this->startSym = $this->intern((string)$start);\n\n        $this->loadLexicon($l);\n        $this->loadGrammar($g);\n        $this->buildRuleIndex();\n    }\n\n    public function parseSentence(string $sentence): string\n    {\n        $toks0 = $this->tokenize($sentence);\n        $toks  = $this->splitMorphology($toks0);\n        $n = count($toks);\n        if ($n === 0) return \"\";\n\n        $this->arena = [null];\n\n        // chart[i][j] spans [i,j) with i in [0..n-1], j in [1..n]\n        $chart = array_fill(0, $n, array_fill(0, $n + 1, null));\n\n        for ($i = 0; $i < $n; $i++) {\n            $cell = $this->initCell();\n            $this->seedLexical($cell, $toks[$i]);\n            $this->unaryClosure($cell);\n            $chart[$i][$i + 1] = $cell;\n        }\n\n        for ($span = 2; $span <= $n; $span++) {\n            for ($i = 0; $i <= $n - $span; $i++) {\n                $j = $i + $span;\n                $cell = $this->initCell();\n\n                for ($k = $i + 1; $k <= $j - 1; $k++) {\n                    $left = $chart[$i][$k];\n                    $right = $chart[$k][$j];\n                    if ($left === null || $right === null) continue;\n                    $this->combineCells($cell, $left, $right);\n                }\n\n                $this->unaryClosure($cell);\n                $chart[$i][$j] = $cell;\n"
    },
    {
      "id": "prolog",
      "name": "Prolog",
      "category": "Lógico",
      "paradigm": "Programación declarativa lógica",
      "contrainte": "Definición de cláusulas Horn, unificación nativa y backtracking.",
      "main_file": "parser_v7.pl",
      "files_count": 2,
      "total_bytes": 34108,
      "code_preview": "#!/usr/bin/env swipl\n% Parser V7 - Prolog (SWI-Prolog)\n% CKY + beam + unary-closure + tokenización (al/del + enclíticos 1)\n% Consume lexicon.json + grammar.json (archivos neutrales).\n%\n% Uso:\n%   swipl -q -s parser_v7.pl -- --file corpus.txt --print --json out.json\n%   swipl -q -s parser_v7.pl -- --text \"...\" --trees --print\n\n:- use_module(library(http/json)).\n:- use_module(library(readutil)).\n:- use_module(library(assoc)).\n:- use_module(library(lists)).\n\n:- initialization(main, main).\n\n% ============================================================================\n% Helpers básicos\n% ============================================================================\n\nis_var_atom(A) :-\n  atom(A),\n  sub_atom(A, 0, 1, _, '?').\n\nstring_lower(S, L) :- string_lower(S, L).\n\nsuffix_string(S, Suff) :-\n  string_length(S, LS),\n  string_length(Suff, LF),\n  LS >= LF,\n  Start is LS - LF,\n  sub_string(S, Start, LF, 0, Suff).\n\nmaybe_null(none, @(null)).\nmaybe_null(some(V), V).\n\n% ============================================================================\n% Feats: lista ordenada de (KeyAtom-ValAtom)\n% ============================================================================\n\nfeats_norm(FS0, FS) :-\n  sort(1, @=<, FS0, FS).\n\nfeats_find([], _, none).\nfeats_find([K-V|_], K, some(V)) :- !.\nfeats_find([_|T], K, V) :- feats_find(T, K, V).\n\n% Unificación con variables tipo '?x' (átomos)\nfeats_unify(A, B, Out) :-\n  empty_assoc(M0),\n  feats_to_assoc(A, M0, M1),\n  feats_unify_into(B, M1, M2),\n  assoc_to_list(M2, Pairs),\n  maplist(kv_to_feat, Pairs, FS0),\n  feats_norm(FS0, Out).\n\nkv_to_feat(K-V, K-V).\n\nfeats_to_assoc([], M, M).\nfeats_to_assoc([K-V|T], M0, M) :-\n  put_assoc(K, M0, V, M1),\n  feats_to_assoc(T, M1, M).\n\nfeats_unify_into([], M, M).\nfeats_unify_into([K-VB|T], M0, M) :-\n  ( get_assoc(K, M0, VA) ->\n      ( VA == VB ->\n          M1 = M0\n      ; is_var_atom(VA), \\+ is_var_atom(VB) ->\n          put_assoc(K, M0, VB, M1)\n      ; \\+ is_var_atom(VA), is_var_atom(VB) ->\n          M1 = M0\n      ; is_var_atom(VA), is_var_atom(VB) ->\n          M1 = M0\n      ; % ambos no-var y distintos\n        fail\n      )\n  ; put_assoc(K, M0, VB, M1)\n  ),\n  feats_unify_into(T, M1, M).\n"
    },
    {
      "id": "python",
      "name": "Python 3",
      "category": "Estructural / Scripting",
      "paradigm": "Orientado a objetos / Expresivo",
      "contrainte": "Tipado dinámico, dataclasses, generadores y unificación limpia.",
      "main_file": "parser_v7.py",
      "files_count": 3,
      "total_bytes": 29645,
      "code_preview": "from __future__ import annotations\nfrom dataclasses import dataclass\nfrom typing import Dict, List, Tuple, Optional, Callable, Set, Any\nimport re\nimport time\nimport json\n\n# ============================================================\n# Tipos base\n# ============================================================\n\nFeat = Dict[str, str]\n\n@dataclass(frozen=True)\nclass Token:\n    raw: str\n    text: str\n    i: int\n    start: int\n    end: int\n\n@dataclass(frozen=True)\nclass Node:\n    label: str\n    children: Tuple[\"Node\", ...] = ()\n    feats: Tuple[Tuple[str, str], ...] = ()\n    score: float = 0.0\n\n    def pretty(self, indent: int = 0) -> str:\n        pad = \"  \" * indent\n        feats_str = \"\"\n        if self.feats:\n            feats_str = \" [\" + \", \".join(f\"{k}={v}\" for k, v in self.feats) + \"]\"\n        if not self.children:\n            return f\"{pad}{self.label}{feats_str}\"\n        lines = [f\"{pad}{self.label}{feats_str}  (score={self.score:.3f})\"]\n        for ch in self.children:\n            lines.append(ch.pretty(indent + 1))\n        return \"\\n\".join(lines)\n\ndef feats_to_tuple(f: Feat) -> Tuple[Tuple[str, str], ...]:\n    return tuple(sorted(f.items()))\n\ndef tuple_to_feats(t: Tuple[Tuple[str, str], ...]) -> Feat:\n    return dict(t)\n\ndef unify(a: Feat, b: Feat) -> Optional[Feat]:\n    \"\"\"Unificación simple con variables '?x'.\"\"\"\n    out = dict(a)\n    for k, vb in b.items():\n        if k not in out:\n            out[k] = vb\n            continue\n        va = out[k]\n        if va == vb:\n            continue\n        if va.startswith(\"?\") and not vb.startswith(\"?\"):\n            out[k] = vb\n            continue\n        if vb.startswith(\"?\") and not va.startswith(\"?\"):\n            continue\n        if va.startswith(\"?\") and vb.startswith(\"?\"):\n            continue\n        return None\n    return out\n\ndef replace_feat_values(node: Node, mapping: Dict[str, str]) -> Node:\n    feats = dict(node.feats)\n    changed = False\n    for k, v in list(feats.items()):\n        if v in mapping:\n            feats[k] = mapping[v]\n            changed = True\n    new_children = []\n    for ch in node.children:\n        new_children.append(replace_feat_values(ch, mapping))\n    if changed or any(ch is not old for ch, old in zip(new_children, node.children)):\n        return Node(node.label, tuple(new_children), feats_to_tuple(feats), node.score)\n    return node\n\n"
    },
    {
      "id": "r",
      "name": "R",
      "category": "Estadístico / Vectorial",
      "paradigm": "Análisis estadístico",
      "contrainte": "Dataframes, listas heterogéneas y evaluación perezosa.",
      "main_file": "ParserV7.R",
      "files_count": 3,
      "total_bytes": 23018,
      "code_preview": "# ParserV7.R\n# CKY + beam + unary-closure + features + constraints\n# + modo incremental real: resetIncremental(), step(token), bestTree()\n\nsuppressWarnings({\n  if (!requireNamespace(\"jsonlite\", quietly = TRUE)) {\n    stop(\"Falta jsonlite. Instalá con: install.packages('jsonlite')\")\n  }\n})\n\nParserV7 <- R6::R6Class(\n  \"ParserV7\",\n  public = list(\n    beam = 8,\n\n    # symbol table\n    sym2id = NULL,  # env: string -> int\n    id2sym = NULL,  # character vector 1-based\n    startSym = 0L,\n\n    # lexicon: word -> list(entries)\n    lexByWord = NULL,\n\n    # grammar rules\n    rules = NULL,\n\n    # indices\n    unaryIndex = NULL,   # env: rhs1 -> integer vector of rule idx\n    binaryIndex = NULL,  # env: \"rhs1,rhs2\" -> integer vector\n\n    # arena nodes (1-based)\n    arena = NULL,\n\n    # incremental state\n    incTokens = NULL,\n    incChart  = NULL,    # list of rows; chart[[i]][[j]] is a cell for span [i,j)\n\n    initialize = function(grammarPath, lexiconPath, beam = 8L) {\n      self$beam <- as.integer(max(1L, beam))\n\n      self$sym2id <- new.env(parent = emptyenv())\n      self$id2sym <- character(0)\n\n      self$lexByWord <- new.env(parent = emptyenv())\n      self$rules <- list()\n\n      self$unaryIndex  <- new.env(parent = emptyenv())\n      self$binaryIndex <- new.env(parent = emptyenv())\n\n      self$arena <- list(NULL)\n\n      self$loadResources(grammarPath, lexiconPath)\n      self$resetIncremental()\n    },\n\n    # -------------------------\n    # Public API\n    # -------------------------\n    loadResources = function(grammarPath, lexiconPath) {\n      g <- private$readJson(grammarPath)\n      l <- private$readJson(lexiconPath)\n\n      start <- g$start %||% g$root %||% g$start_symbol %||% \"S\"\n      self$startSym <- private$intern(start)\n\n      private$loadLexicon(l)\n      private$loadGrammar(g)\n      private$buildRuleIndex()\n\n      invisible(TRUE)\n    },\n\n    parseSentence = function(sentence) {\n      toks0 <- private$tokenize(sentence)\n      toks  <- private$splitMorphology(toks0)\n      n <- length(toks)\n      if (n == 0) return(\"\")\n\n      self$arena <- list(NULL)\n\n"
    },
    {
      "id": "ruby",
      "name": "Ruby",
      "category": "Orientado a Objetos",
      "paradigm": "OOP puro / Expresivo",
      "contrainte": "Bloques, iteradores yield y metamorfismo fluido.",
      "main_file": "parser_v7.rb",
      "files_count": 2,
      "total_bytes": 23035,
      "code_preview": "#!/usr/bin/env ruby\n# Parser V7 - Ruby\n# CKY + beam + unary-closure + tokenización (al/del + enclíticos 1)\n# Consume lexicon.json + grammar.json (mismos archivos neutrales del experimento).\n#\n# Uso:\n#   ruby parser_v7.rb --file corpus.txt --print --json out.json\n#   ruby parser_v7.rb --text \"...\" --trees --print\n\nrequire 'json'\nrequire 'optparse'\n\n# =========================\n# Symtab\n# =========================\nclass Symtab\n  def initialize\n    @m = {}        # Text -> id\n    @id2s = []     # id -> Text\n  end\n\n  def intern(s)\n    id = @m[s]\n    return id if id\n    id = @id2s.length\n    @id2s << s\n    @m[s] = id\n    id\n  end\n\n  def str(id)\n    @id2s[id] || \"?\"\n  end\n\n  def var?(id)\n    s = str(id)\n    s.start_with?(\"?\")\n  end\nend\n\n# =========================\n# Feats helpers\n# =========================\nmodule Feats\n  FNV_OFF = 1469598103934665603\n  FNV_PR  = 1099511628211\n  MASK64  = 0xFFFFFFFFFFFFFFFF\n\n  module_function\n\n  def norm(fs)\n    fs.sort_by { |k,v| [k,v] }\n  end\n\n  def find(fs, key)\n    fs.each { |k,v| return v if k == key }\n    nil\n  end\n\n  def hash64(fs)\n    h = FNV_OFF\n    fs.each do |k,v|\n      h = ((h ^ k) * FNV_PR) & MASK64\n      h = ((h ^ v) * FNV_PR) & MASK64\n    end\n    h\n  end\n\n  # Unificación simple con variables \"?x\"\n  def unify(symtab, a, b)\n    mp = {}\n    a.each { |k,v| mp[k] = v }\n\n    b.each do |k,vb|\n      va = mp[k]\n      if va.nil?\n        mp[k] = vb\n        next\n      end\n      next if va == vb\n"
    },
    {
      "id": "rust",
      "name": "Rust",
      "category": "Estructural / Sistemas",
      "paradigm": "Seguridad de memoria estricta",
      "contrainte": "Borrow checker, lifetimes, enums algebraicos y ownership riguroso.",
      "main_file": "Cargo.toml",
      "files_count": 3,
      "total_bytes": 303,
      "code_preview": "[package]\nname = \"parser_v7\"\nversion = \"0.1.0\"\nedition = \"2021\"\n\n[dependencies]\nserde = { version = \"1\", features = [\"derive\"] }\nserde_json = \"1\"\n"
    },
    {
      "id": "short_code",
      "name": "Short Code (1949)",
      "category": "Arqueológico",
      "paradigm": "Código matemático temprano",
      "contrainte": "Instrucciones de dos dígitos, aritmética en punto flotante pre-ensamblador.",
      "main_file": "cky_incremental_pure.sc",
      "files_count": 3,
      "total_bytes": 24306,
      "code_preview": "; cky_incremental_pure.sc\n; Requiere un DECK previo (DM ...) que cargue:\n;   mem[1]=STARTSYM_ID, mem[2]=NRULES, mem[3]=N\n;   TOKBASE=100: token categories\n;   TSCBASE=200: token scores (logw)\n;   reglas en 10000..14000 (LHS,RHS1,RHS2,LEN,LOGW)\n;\n; Layout interno (hardcode):\n;   MAXN=64, MAXJ=66, BEAM=4, NEG=-1e30\n;   CATBASE=20000\n;   SCRBASE=CATBASE+CELLN\n;   KNDBASE=SCRBASE+CELLN\n;   ABASE  =KNDBASE+CELLN\n;   BBASE  =ABASE+CELLN\n\n; ------------------------\n; CONST INIT\n; ------------------------\nLI R20 64          ; MAXN\nLI R21 66          ; MAXJ\nLI R22 4           ; BEAM\nLI R23 -1e30       ; NEG_INF\n\nLI R24 20000       ; CATBASE\n; CELLN = MAXN*MAXJ*BEAM = 64*66*4 = 16896\nLI R25 16896\nAD R26 R24 R25     ; SCRBASE\nAD R27 R26 R25     ; KNDBASE\nAD R28 R27 R25     ; ABASE\nAD R29 R28 R25     ; BBASE\n\n; rules bases\nLI R10 10000       ; LHS\nLI R11 11000       ; RHS1\nLI R12 12000       ; RHS2\nLI R13 13000       ; LEN\nLI R14 14000       ; LOGW\n\n; tokens bases\nLI R15 100         ; TOKBASE\nLI R16 200         ; TSCBASE\n\n; load STARTSYM, NRULES, N\nLM R0 1            ; START\nLM R1 2            ; NRULES\nLM R2 3            ; N\n\n; t = 1\nLI R3 1\nLB MAIN_LOOP\nJG R3 R2 DONE_ALL\n\n; call STEP(t)\nCP R4 R3\nJS STEP\n\n; after step, print best root score\nCP R4 R3\nJS BESTROOTSCORE\nPR R30\n\n; t++\nAD R3 R3 1\nJM MAIN_LOOP\n\nLB DONE_ALL\nHL\n\n; ===========================\n; SUB: ADR(base,i,j,s) -> R0 addr\n; in: R0=base, R4=i, R5=j, R6=s\n; out: R0=addr\n; clobbers: R7,R8,R9\n; ===========================\nLB ADR\nSB R7 R4 1\nML R7 R7 R21\nSB R8 R5 1\nAD R7 R7 R8\nML R7 R7 R22\n"
    },
    {
      "id": "sml",
      "name": "Standard ML",
      "category": "Funcional",
      "paradigm": "ML clásico",
      "contrainte": "Módulos rigurosos, signaturas y tipado Hindley-Milner.",
      "main_file": "parser_v7.sml",
      "files_count": 2,
      "total_bytes": 12441,
      "code_preview": "(* ============================\n * Parser V7 — Standard ML (SML/NJ)\n * CKY incremental + beam + unary closure + backpointers\n * Deck: reglas/lexicon como listas SML.\n * ============================ *)\n\nstructure ParserV7 =\nstruct\n  (* ---------- Config ---------- *)\n  val MAXN  = 64\n  val BEAM  = 8\n  val NEG   = ~1.0E30\n  val MAXJ  = MAXN + 1\n\n  type sym = int          (* 0 = empty *)\n  type score = real\n\n  (* item fields: cat, sc, kind, a, b *)\n  (* kind: 0 leaf, 1 unary, 2 binary *)\n  type item = {cat:sym, sc:score, kind:int, a:int, b:int}\n\n  (* ---------- Deck (toy) ---------- *)\n  (* symbols: 1 S, 2 NP, 3 VP, 4 DET, 5 N, 6 V, 7 NOUN (fallback) *)\n  val id2sym : string vector =\n    Vector.fromList [\"<?>\",\"S\",\"NP\",\"VP\",\"DET\",\"N\",\"V\",\"NOUN\"]  (* index 1.. *)\n\n  val START : sym = 1  (* \"S\" id if you want: set to 1, and keep id2sym aligned *)\n  val FALLBACK : sym = 7\n\n  (* Rules *)\n  type rule1 = {lhs:sym, rhs:sym, logw:score}               (* unary *)\n  type rule2 = {lhs:sym, rhs1:sym, rhs2:sym, logw:score}    (* binary *)\n\n  val unaryRules : rule1 list =\n    [{lhs=3, rhs=6, logw=0.0}]   (* VP -> V *)\n\n  val binaryRules : rule2 list =\n    [{lhs=1, rhs1=2, rhs2=3, logw=0.0},   (* S  -> NP VP *)\n     {lhs=2, rhs1=4, rhs2=5, logw=0.0}]   (* NP -> DET N *)\n\n  (* Lexicon *)\n  val lexicon : (string * sym) list =\n    [(\"el\",4), (\"filósofo\",5), (\"filosofo\",5), (\"murió\",6), (\"murio\",6)]\n\n  (* ---------- State ---------- *)\n  val n : int ref = ref 0\n  val tokSurf : string array = Array.array(MAXN+1, \"\")\n  val tokCat  : sym array    = Array.array(MAXN+1, 0)\n  val tokSc   : score array  = Array.array(MAXN+1, 0.0)\n\n  val size = MAXN * MAXJ * BEAM\n\n  (* chart arrays *)\n  val catA  : sym array   = Array.array(size+1, 0)\n  val scA   : score array = Array.array(size+1, NEG)\n  val kindA : int array   = Array.array(size+1, 0)\n  val aA    : int array   = Array.array(size+1, 0)\n  val bA    : int array   = Array.array(size+1, 0)\n\n  fun idx (i:int, j:int, s:int) : int =\n    1 + (((i-1)*MAXJ + (j-1))*BEAM + (s-1))\n\n  fun pack (i:int, j:int, s:int) : int = ((i*1000)+j)*10 + s\n  fun pi (ptr:int) : int = ptr div 10000\n  fun pj (ptr:int) : int =\n    let val i = ptr div 10000\n    in (ptr div 10) - (i*1000) end\n  fun ps (ptr:int) : int = ptr mod 10\n\n  fun clearCell (i:int, j:int) =\n    let fun loop s =\n          if s>BEAM then ()\n          else\n            let val k = idx(i,j,s)\n            in\n              Array.update(catA, k, 0);\n              Array.update(scA, k, NEG);\n              Array.update(kindA, k, 0);\n              Array.update(aA, k, 0);\n              Array.update(bA, k, 0);\n"
    },
    {
      "id": "spl",
      "name": "Shakespeare (SPL)",
      "category": "Esotérico / Teatral",
      "paradigm": "Dramaturgia isabelina",
      "contrainte": "Código estructurado como obra de teatro (Actos, Escenas, Diálogos shakesperianos).",
      "main_file": "README.md",
      "files_count": 1,
      "total_bytes": 563,
      "code_preview": "# Shakespeare Programming Language\n\nThe source bundle references `parser_v7_spl.spl` as a `sandbox:/mnt/data/...` download, but the SPL source itself is not included here. The repo keeps this note so the missing artifact is explicit.\n\nThe described interface:\n\n- input: numeric tokens via `Listen to your heart.`\n- `6` = VERB\n- `9` = QUE\n- `10` = END\n- output per token: `step`, `token`, `state`, `accept`, `done`\n\nRun command intended by the original answer:\n\n```bash\npython -m pip install shakespearelang\nshakespeare run parser_v7_spl.spl\n```\n"
    },
    {
      "id": "vhdl",
      "name": "VHDL",
      "category": "Bajo Nivel / Hardware",
      "paradigm": "Descripción de hardware",
      "contrainte": "Señales concurrentes, entidades y arquitecturas sintetizables.",
      "main_file": "parser_v7.vhd",
      "files_count": 4,
      "total_bytes": 13716,
      "code_preview": "library ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\n\nuse work.Resources_Pkg.all;\n\nentity Parser_V7 is\n  generic (\n    MAXN : natural := 64;\n    BEAM : natural := 8\n  );\n  port (\n    clk  : in  std_logic;\n    rst  : in  std_logic;\n\n    -- Incremental input: un token por pulso\n    token_valid : in  std_logic;\n    token_str   : in  string(1 to WORD_MAX);\n    token_len   : in  natural range 0 to WORD_MAX;\n\n    -- Señales de estado\n    done         : out std_logic;  -- 1 por 1 ciclo cuando termina un Step\n    accept       : out std_logic;  -- 1 si hay parse S en span (1, N+1)\n    best_root_ptr: out integer;    -- ptr packed ((i*1000)+j)*10+s\n\n    token_count  : out natural range 0 to MAXN;\n\n    -- Debug: leer cualquier celda (i,j,s) del chart desde afuera\n    dbg_i    : in  natural range 1 to MAXN := 1;\n    dbg_j    : in  natural range 1 to MAXN+1 := 2;\n    dbg_s    : in  natural range 1 to BEAM := 1;\n    dbg_cat  : out sym_id_t;\n    dbg_sc   : out score_t;\n    dbg_kind : out natural range 0 to 2;\n    dbg_a    : out integer;\n    dbg_b    : out integer\n  );\nend entity;\n\narchitecture Behavioral of Parser_V7 is\n  constant MAXJ : natural := MAXN + 1;\n  constant NEG  : score_t := -1073741824; -- ~ -2^30\n\n  -- Un ítem del beam\n  type item_t is record\n    cat  : sym_id_t;\n    sc   : score_t;\n    kind : natural range 0 to 2;  -- 0 leaf, 1 unary, 2 binary\n    a    : integer;\n    b    : integer;\n  end record;\n\n  -- Chart: (i,j,s)\n  type chart_t is array (1 to MAXN, 1 to MAXJ, 1 to BEAM) of item_t;\n\n  -- Tokens almacenados\n  type tok_surf_t is array (1 to MAXN) of string(1 to WORD_MAX);\n\n  -- helpers pack/unpack de punteros\n  function pack(i,j,s : natural) return integer is\n  begin\n    return integer(((i*1000)+j)*10 + s);\n  end function;\n\n  function eq_token(a : string(1 to WORD_MAX); alen : natural;\n                    b : string(1 to WORD_MAX); blen : natural) return boolean is\n  begin\n    if alen /= blen then return false; end if;\n    for k in 1 to alen loop\n      if a(k) /= b(k) then return false; end if;\n    end loop;\n    return true;\n  end function;\n\n  function lex_lookup(w : string(1 to WORD_MAX); wlen : natural) return sym_id_t is\n  begin\n    for i in 0 to N_LEX-1 loop\n      if eq_token(w, wlen, LEXICON(i).w, LEXICON(i).len) then\n        return LEXICON(i).pos;\n      end if;\n"
    },
    {
      "id": "wolfram",
      "name": "Wolfram Language",
      "category": "Simbólico",
      "paradigm": "Reescritura de términos",
      "contrainte": "Reglas de sustitución simbólica y transformaciones de patrones.",
      "main_file": "ParserV7.wl",
      "files_count": 3,
      "total_bytes": 18907,
      "code_preview": "(* ParserV7.wl\n   CKY + beam + unary closure + features + constraints\n   + incremental real: ResetIncremental[], Step[token], BestTree[]\n*)\n\nBeginPackage[\"ParserV7`\"];\n\nCreateParser::usage = \"CreateParser[grammarPath, lexiconPath, beam] crea un parser.\";\nParseSentence::usage = \"ParseSentence[p, sentence] parsea batch y devuelve un árbol bracketed o \\\"\\\".\";\nResetIncremental::usage = \"ResetIncremental[p] resetea el estado incremental.\";\nStep::usage = \"Step[p, token] agrega token(s) y devuelve el mejor árbol del prefijo (o \\\"\\\").\";\nBestTree::usage = \"BestTree[p] devuelve el mejor árbol del prefijo actual (o \\\"\\\").\";\nParseSentenceIncremental::usage = \"ParseSentenceIncremental[p, sentence] usa Step internamente y devuelve el árbol final.\";\n\nBegin[\"`Private`\"];\n\n(* ---------------------------------------\n   Helpers: JSON / log\n---------------------------------------- *)\nReadJSON[path_] := Import[path, \"RawJSON\"];\n\nSafeLog[w_] := Log[Max[10^-12, N[w]]];\n\n(* ---------------------------------------\n   Symbol table\n---------------------------------------- *)\nIntern[p_, s_] := Module[{key},\n  key = ToUpperCase@StringTrim@ToString@s;\n  If[key === \"\", 0,\n    If[KeyExistsQ[p[\"sym2id\"], key],\n      p[\"sym2id\"][key],\n      p[\"nextSymId\"]++;\n      p[\"sym2id\"][key] = p[\"nextSymId\"];\n      p[\"id2sym\"][p[\"nextSymId\"]] = key;\n      p[\"nextSymId\"]\n    ]\n  ]\n];\n\nSymStr[p_, id_] := Lookup[p[\"id2sym\"], id, \"<?>\"];\n\n(* ---------------------------------------\n   Feature utilities\n---------------------------------------- *)\nFeatsFromEntry[p_, e_] := Module[{raw, feats = <||>, k, v},\n  raw = Lookup[e, \"feats\", Lookup[e, \"features\", Missing[]]];\n  If[raw === Missing[], Return[{feats, \"\"}]];\n\n  Which[\n    AssociationQ[raw],\n      Do[\n        k = Intern[p, kk];\n        v = Intern[p, ToString[raw[kk]]];\n        If[k != 0 && v != 0, feats[k] = v],\n      {kk, Keys[raw]}],\n\n    ListQ[raw],\n      Do[\n        If[AssociationQ[item] && KeyExistsQ[item, \"k\"] && KeyExistsQ[item, \"v\"],\n          k = Intern[p, item[\"k\"]];\n          v = Intern[p, item[\"v\"]];\n          If[k != 0 && v != 0, feats[k] = v]\n        ],\n      {item, raw}],\n\n    True, Null\n  ];\n\n  {KeySort@feats, FeatSig[feats]}\n];\n\nFeatSig[feats_Association] := Module[{keys},\n  keys = Sort[Keys[feats]];\n  StringRiffle[(ToString[#] <> \":\" <> ToString[feats[#]]) & /@ keys, \",\"]\n];\n\n(* ---------------------------------------\n   Chart cell / beam\n---------------------------------------- *)\nInitCell[] := <|\"items\" -> {}, \"byKey\" -> <||>|>;\n"
    }
  ]
};

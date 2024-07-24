# Test Harness

[Español](#español) · [English](#english)

---

## Español

El harness común registra hasta qué punto los ports conservan comportamientos compartidos.

No pretende certificar equivalencia perfecta entre implementaciones.

### Estructura

```text
tests/
├── qv_streams/
├── spanish_sentences/
├── spanish_streams/
├── golden/
└── run_tests.py
```

### Niveles

#### Traza

Secuencias reducidas `q/v/.` producen filas:

```text
state accept done
```

#### Reconocimiento

El test registra aceptación o rechazo de una secuencia.

#### Estructura

En ports completos se puede comparar:

- árbol;
- spans;
- best-1;
- n-best cuando el port lo soporte.

### Uso

```bash
python tests/run_tests.py
```

El script base valida fixtures y recursos compartidos. Los runners específicos de cada lenguaje pueden agregarse progresivamente.

---

## English

The common harness records how far different ports preserve shared behaviors.

It does not aim to certify strict equivalence across implementations.

### Structure

```text
tests/
├── qv_streams/
├── spanish_sentences/
├── spanish_streams/
├── golden/
└── run_tests.py
```

### Levels

#### Trace

Reduced `q/v/.` sequences produce rows of the form:

```text
state accept done
```

#### Recognition

The test records acceptance or rejection of a sequence.

#### Structure

In full ports, the following can be compared:

- tree;
- spans;
- best-1;
- n-best when supported by the port.

### Usage

```bash
python tests/run_tests.py
```

The base script validates shared fixtures and resources. Language-specific runners can be added incrementally.

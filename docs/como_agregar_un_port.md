# Cómo agregar un port / How to Add a Port

[Español](#español) · [English](#english)

---

## Español

Un nuevo port debe conservar una relación reconocible con el Parser V7, aunque la forma final dependa del lenguaje elegido.

### Ubicación

Cada ejercicio vive en:

```text
ports/<lenguaje>/
```

La carpeta debe incluir al menos:

- fuente principal;
- `README.md` con instrucciones de ejecución;
- indicación del estado del port.

### Estados

Usar una de estas categorías:

```text
REFERENCE      implementación de referencia
FULL           parser estructural
ADAPTATION     adaptación al paradigma del lenguaje
REDUCED        recognizer o proyección mínima
GENERATED      artefacto generado
EXPERIMENTAL   trabajo todavía no completamente validado
```

### Recursos

Cuando sea razonable, el port debe consumir:

```text
resources/grammar.json
resources/lexicon.json
resources/corpus.txt
```

Si el lenguaje no puede consumir esos recursos directamente, agregar el generador o el deck nativo que corresponda.

### Tests

Agregar al menos una forma de comparar el comportamiento con el harness común:

- stream `q/v/.` para reducciones;
- oración del corpus español para ports completos;
- salida esperada cuando sea estable.

### Criterio

No se exige que todos los ports sean idénticos.

Sí se exige que la diferencia sea explícita.

---

## English

A new port must maintain a recognizable relationship with Parser V7, even though its final form depends on the chosen language.

### Location

Each exercise lives in:

```text
ports/<language>/
```

The directory must include at least:

- the main source file;
- a `README.md` with execution instructions;
- an explicit status label for the port.

### Statuses

Use one of the following categories:

```text
REFERENCE      reference implementation
FULL           structural parser
ADAPTATION     adaptation to the language paradigm
REDUCED        recognizer or minimal projection
GENERATED      generated artifact
EXPERIMENTAL   work not yet fully validated
```

### Resources

Whenever reasonable, the port should consume:

```text
resources/grammar.json
resources/lexicon.json
resources/corpus.txt
```

If the language cannot consume those files directly, include the corresponding generator or native deck.

### Tests

Include at least one way to compare behavior against the common harness:

- a `q/v/.` stream for reduced projections;
- a Spanish corpus sentence for full ports;
- expected output wherever it is stable.

### Criterion

Ports are not required to be identical.

Differences are required to be explicit.

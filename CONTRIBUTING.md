# Contributing — Exercices de style (d’un parser)

[Español](#español) · [English](#english)

---

## Español

Gracias por interesarte en contribuir.  
Este repositorio es una colección de **ejercicios de estilo**: múltiples ports de un mismo gesto formal (un parser incremental generalista) en lenguajes muy distintos.

El objetivo no es "el mejor parser posible", sino **máxima expresividad comparativa**.

### 1) Filosofía del proyecto

Este repo vive en el cruce de:

- **Lingüística / Letras**: sintaxis, incrementalidad, proyección formal
- **Computación**: parsers, estados, trazas, equivalencias
- **Estilo**: límites de cada lenguaje como forma

Contribuir acá significa respetar ese espíritu.

### 2) Qué tipo de contribuciones se aceptan

#### A) Nuevos ports (lo más importante)

Un port nuevo es bienvenido si:

- implementa el Parser V7 (completo o minimalista),
- o preserva explícitamente el gesto `step(token)`.

#### B) Mejoras de documentación

- README por lenguaje
- manuales de ejecución
- notas teóricas (accesibles desde Letras)
- ejemplos y corpus de prueba

#### C) Suite de tests / harness

- nuevos casos de prueba `q/v/.`
- ampliación de la suite en español
- normalizadores de output
- runners más portables

#### D) Herramientas (`tools/`)

- generadores de deck
- conversores de formatos
- scripts de validación

### 3) Estructura recomendada para un port

Cada port debería vivir en:

```text
ports/<lenguaje>/
```

---

## English

Thank you for your interest in contributing.  
This repository is a collection of **exercises in style**: multiple ports of the same formal gesture (a general incremental parser) across very different programming languages.

The goal is not "the best possible parser", but **maximum comparative expressiveness**.

### 1) Project Philosophy

This repository sits at the intersection of:

- **Linguistics / Humanities**: syntax, incrementality, formal projection
- **Computing**: parsers, states, traces, equivalences
- **Style**: the boundaries of each language as form

Contributing here means respecting that spirit.

### 2) Accepted Types of Contributions

#### A) New Ports (most important)

A new port is welcome if it:

- implements Parser V7 (full or minimalist),
- or explicitly preserves the `step(token)` gesture.

#### B) Documentation Improvements

- per-language READMEs
- execution manuals
- theoretical notes (accessible to linguistics/humanities readers)
- examples and test corpora

#### C) Test Suite / Harness

- new `q/v/.` test cases
- expansion of the Spanish test suite
- output normalizers
- more portable runners

#### D) Tools (`tools/`)

- deck generators
- format converters
- validation scripts

### 3) Recommended Structure for a Port

Each port should live under:

```text
ports/<language>/
```

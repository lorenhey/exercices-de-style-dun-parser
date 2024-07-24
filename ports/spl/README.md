# Shakespeare Programming Language

[Español](#español) · [English](#english)

---

## Español

El paquete original referencia `parser_v7_spl.spl` como descarga `sandbox:/mnt/data/...`, pero el fuente SPL en sí no está incluido acá. El repositorio mantiene esta nota para que el artefacto faltante quede explícito.

Interfaz descripta:

- entrada: tokens numéricos mediante `Listen to your heart.`
- `6` = VERB
- `9` = QUE
- `10` = END
- salida por token: `step`, `token`, `state`, `accept`, `done`

Comando de ejecución previsto en la respuesta original:

```bash
python -m pip install shakespearelang
shakespeare run parser_v7_spl.spl
```

---

## English

The source bundle references `parser_v7_spl.spl` as a `sandbox:/mnt/data/...` download, but the SPL source itself is not included here. The repo keeps this note so the missing artifact is explicit.

The described interface:

- input: numeric tokens via `Listen to your heart.`
- `6` = VERB
- `9` = QUE
- `10` = END
- output per token: `step`, `token`, `state`, `accept`, `done`

Run command intended by the original answer:

```bash
python -m pip install shakespearelang
shakespeare run parser_v7_spl.spl
```

# Issue #5: Scripts SQL de esquema y catálogos

**Hito 1: Análisis y diseño** · Rama: `feature/scripts-sql` · Se integra a `develop` con un pull request revisado por otro integrante.

---

### 3.5 Scripts SQL

| Script | Contenido |
|---|---|
| `db/01_esquema.sql` | 12 tablas, restricciones, 3 funciones de validación y la vista `v_ficha_resumen` |
| `db/02_catalogos.sql` | 29 catálogos con 350 opciones, más 6 comunidades (desde la hoja Listas) |

```bash
createdb fichas
psql -v ON_ERROR_STOP=1 -d fichas -f db/01_esquema.sql
psql -v ON_ERROR_STOP=1 -d fichas -f db/02_catalogos.sql
```

Los dos scripts se probaron sobre una base vacía y se ejecutaron sin errores.

Las listas *SiNo*, *Comunidad* y *CatAnimal* no se cargan como catálogos:

- *SiNo* pasa a ser un `boolean`.
- *Comunidad* pasa a ser la tabla `comunidad`.
- *CatAnimal* pasa a ser el atributo `grupo`.

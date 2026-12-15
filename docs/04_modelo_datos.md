# Issue #4: Normalizar, hacer el diagrama ER y el diccionario

**Hito 1: Análisis y diseño** · Rama: `feature/modelo-datos` · Se integra a `develop` con un pull request revisado por otro integrante..

---

## Actividad 3. Normalizar y diseñar la base de datos

### 3.1 Revisión de la propuesta del compañero

La propuesta tiene una buena base: catálogo genérico, maestros de informante, plato e ingrediente, y tablas N:M para meses, significados e ingredientes por paso. La mantuvimos y la corregimos así:tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
fatal: not a git repository (or any parent up to mount point /)
Stopping at filesystem boundary (GIT_DISCOVERY_ACROSS_FILESYSTEM not set).
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git init
Initialized empty Git repository in /home/tebogodev/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua/.git/
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git remote add origin https://github.com/Zhunhmaybe/Proyecto-Angochagua.git
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout feature/arquitectura
error: pathspec 'feature/arquitectura' did not match any file(s) known to git
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git fetch origin
remote: Enumerating objects: 3, done.
remote: Counting objects: 100% (3/3), done.
remote: Compressing objects: 100% (2/2), done.
remote: Total 3 (delta 0), reused 3 (delta 0), pack-reused 0 (from 0)
Unpacking objects: 100% (3/3), 9.33 KiB | 9.33 MiB/s, done.
From https://github.com/Zhunhmaybe/Proyecto-Angochagua
 * [new branch]      develop              -> origin/develop
 * [new branch]      feature/arquitectura -> origin/feature/arquitectura
 * [new branch]      feature/hallazgos    -> origin/feature/hallazgos
 * [new branch]      feature/modelo-datos -> origin/feature/modelo-datos
 * [new branch]      feature/requisitos   -> origin/feature/requisitos
 * [new branch]      feature/scripts-sql  -> origin/feature/scripts-sql
 * [new branch]      main                 -> origin/main
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout feature/arquitectura
branch 'feature/arquitectura' set up to track 'origin/feature/arquitectura'.
Switched to a new branch 'feature/arquitectura'
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch feature/arquitectura
Your branch is up to date with 'origin/feature/arquitectura'.

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	"Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
	Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
	Hito1.md
	Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
	db/
	docs/

nothing added to commit but untracked files present (use "git add" to track)
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/06_arquitectura.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch feature/arquitectura
Your branch is up to date with 'origin/feature/arquitectura'.

Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	new file:   docs/06_arquitectura.md

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	"Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
	Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
	Hito1.md
	Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
	db/
	docs/01_hallazgos.md
	docs/03_requisitos.md
	docs/04_modelo_datos.md
	docs/05_scripts_sql.md

tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Arquitectura del proyecto"
[feature/arquitectura b71dfbb] Arquitectura del proyecto
 1 file changed, 41 insertions(+)
 create mode 100644 docs/06_arquitectura.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git push
Enumerating objects: 5, done.
Counting objects: 100% (5/5), done.
Delta compression using up to 32 threads
Compressing objects: 100% (3/3), done.
Writing objects: 100% (4/4), 1.58 KiB | 1.58 MiB/s, done.
Total 4 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To https://github.com/Zhunhmaybe/Proyecto-Angochagua.git
   e41e37c..b71dfbb  feature/arquitectura -> feature/arquitectura
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout feature/modelo-datos
branch 'feature/modelo-datos' set up to track 'origin/feature/modelo-datos'.
Switched to a new branch 'feature/modelo-datos'
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/04_modelo_datos.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Modelo de la base de datos, ya normalizado"
[feature/modelo-datos a88c311] Modelo de la base de datos, ya normalizado
 1 file changed, 383 insertions(+)
 create mode 100644 docs/04_modelo_datos.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git push
Enumerating objects: 5, done.
Counting objects: 100% (5/5), done.
Delta compression using up to 32 threads
Compressing objects: 100% (3/3), done.
Writing objects: 100% (4/4), 4.98 KiB | 4.98 MiB/s, done.
Total 4 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To https://github.com/Zhunhmaybe/Proyecto-Angochagua.git
   e41e37c..a88c311  feature/modelo-datos -> feature/modelo-datos
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout main 
branch 'main' set up to track 'origin/main'.
Switched to a new branch 'main'
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch main
Your branch is up to date with 'origin/main'.

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	"Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
	Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
	Hito1.md
	Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
	db/
	docs/

nothing added to commit but untracked files present (use "git add" to track)
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Subiendo carpeta para los documentos"
[main a4ee289] Subiendo carpeta para los documentos
 3 files changed, 131 insertions(+)
 create mode 100644 docs/01_hallazgos.md
 create mode 100644 docs/03_requisitos.md
 create mode 100644 docs/05_scripts_sql.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git reset
Unstaged changes after reset:
D	docs/01_hallazgos.md
D	docs/03_requisitos.md
D	docs/05_scripts_sql.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch main
Your branch is ahead of 'origin/main' by 1 commit.
  (use "git push" to publish your local commits)

Changes not staged for commit:
  (use "git add/rm <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	deleted:    docs/01_hallazgos.md
	deleted:    docs/03_requisitos.md
	deleted:    docs/05_scripts_sql.md

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	01_hallazgos.md
	03_requisitos.md
	05_scripts_sql.md
	"Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
	Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
	Hito1.md
	Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
	db/

no changes added to commit (use "git add" and/or "git commit -a")
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Carpeta para los documentos"
[main b229a4c] Carpeta para los documentos
 3 files changed, 131 deletions(-)
 delete mode 100644 docs/01_hallazgos.md
 delete mode 100644 docs/03_requisitos.md
 delete mode 100644 docs/05_scripts_sql.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ 
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
fatal: not a git repository (or any parent up to mount point /)
Stopping at filesystem boundary (GIT_DISCOVERY_ACROSS_FILESYSTEM not set).
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git init
Initialized empty Git repository in /home/tebogodev/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua/.git/
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git remote add origin https://github.com/Zhunhmaybe/Proyecto-Angochagua.git
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout feature/arquitectura
error: pathspec 'feature/arquitectura' did not match any file(s) known to git
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git fetch origin
remote: Enumerating objects: 3, done.
remote: Counting objects: 100% (3/3), done.
remote: Compressing objects: 100% (2/2), done.
remote: Total 3 (delta 0), reused 3 (delta 0), pack-reused 0 (from 0)
Unpacking objects: 100% (3/3), 9.33 KiB | 9.33 MiB/s, done.
From https://github.com/Zhunhmaybe/Proyecto-Angochagua
 * [new branch]      develop              -> origin/develop
 * [new branch]      feature/arquitectura -> origin/feature/arquitectura
 * [new branch]      feature/hallazgos    -> origin/feature/hallazgos
 * [new branch]      feature/modelo-datos -> origin/feature/modelo-datos
 * [new branch]      feature/requisitos   -> origin/feature/requisitos
 * [new branch]      feature/scripts-sql  -> origin/feature/scripts-sql
 * [new branch]      main                 -> origin/main
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout feature/arquitectura
branch 'feature/arquitectura' set up to track 'origin/feature/arquitectura'.
Switched to a new branch 'feature/arquitectura'
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch feature/arquitectura
Your branch is up to date with 'origin/feature/arquitectura'.

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/
        docs/

nothing added to commit but untracked files present (use "git add" to track)
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/06_arquitectura.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch feature/arquitectura
Your branch is up to date with 'origin/feature/arquitectura'.

Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
        new file:   docs/06_arquitectura.md

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/
        docs/01_hallazgos.md
        docs/03_requisitos.md
        docs/04_modelo_datos.md
        docs/05_scripts_sql.md

tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Arquitectura del proyecto"
[feature/arquitectura b71dfbb] Arquitectura del proyecto
 1 file changed, 41 insertions(+)
 create mode 100644 docs/06_arquitectura.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git push
Enumerating objects: 5, done.
Counting objects: 100% (5/5), done.
Delta compression using up to 32 threads
Compressing objects: 100% (3/3), done.
Writing objects: 100% (4/4), 1.58 KiB | 1.58 MiB/s, done.
Total 4 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To https://github.com/Zhunhmaybe/Proyecto-Angochagua.git
   e41e37c..b71dfbb  feature/arquitectura -> feature/arquitectura
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout feature/modelo-datos
branch 'feature/modelo-datos' set up to track 'origin/feature/modelo-datos'.
Switched to a new branch 'feature/modelo-datos'
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/04_modelo_datos.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Modelo de la base de datos, ya normalizado"
[feature/modelo-datos a88c311] Modelo de la base de datos, ya normalizado
 1 file changed, 383 insertions(+)
 create mode 100644 docs/04_modelo_datos.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git push
Enumerating objects: 5, done.
Counting objects: 100% (5/5), done.
Delta compression using up to 32 threads
Compressing objects: 100% (3/3), done.
Writing objects: 100% (4/4), 4.98 KiB | 4.98 MiB/s, done.
Total 4 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To https://github.com/Zhunhmaybe/Proyecto-Angochagua.git
   e41e37c..a88c311  feature/modelo-datos -> feature/modelo-datos
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout main 
branch 'main' set up to track 'origin/main'.
Switched to a new branch 'main'
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch main
Your branch is up to date with 'origin/main'.

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/
        docs/

nothing added to commit but untracked files present (use "git add" to track)
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Subiendo carpeta para los documentos"
[main a4ee289] Subiendo carpeta para los documentos
 3 files changed, 131 insertions(+)
 create mode 100644 docs/01_hallazgos.md
 create mode 100644 docs/03_requisitos.md
 create mode 100644 docs/05_scripts_sql.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git reset
Unstaged changes after reset:
D       docs/01_hallazgos.md
D       docs/03_requisitos.md
D       docs/05_scripts_sql.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch main
Your branch is ahead of 'origin/main' by 1 commit.
  (use "git push" to publish your local commits)

Changes not staged for commit:
  (use "git add/rm <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
        deleted:    docs/01_hallazgos.md
        deleted:    docs/03_requisitos.md
        deleted:    docs/05_scripts_sql.md

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        01_hallazgos.md
        03_requisitos.md
        05_scripts_sql.md
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/

no changes added to commit (use "git add" and/or "git commit -a")
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Carpeta para los documentos"
[main b229a4c] Carpeta para los documentos
 3 files changed, 131 deletions(-)
 delete mode 100644 docs/01_hallazgos.md
 delete mode 100644 docs/03_requisitos.md
 delete mode 100644 docs/05_scripts_sql.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ 
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
fatal: not a git repository (or any parent up to mount point /)
Stopping at filesystem boundary (GIT_DISCOVERY_ACROSS_FILESYSTEM not set).
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git init
Initialized empty Git repository in /home/tebogodev/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua/.git/
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git remote add origin https://github.com/Zhunhmaybe/Proyecto-Angochagua.git
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout feature/arquitectura
error: pathspec 'feature/arquitectura' did not match any file(s) known to git
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git fetch origin
remote: Enumerating objects: 3, done.
remote: Counting objects: 100% (3/3), done.
remote: Compressing objects: 100% (2/2), done.
remote: Total 3 (delta 0), reused 3 (delta 0), pack-reused 0 (from 0)
Unpacking objects: 100% (3/3), 9.33 KiB | 9.33 MiB/s, done.
From https://github.com/Zhunhmaybe/Proyecto-Angochagua
 * [new branch]      develop              -> origin/develop
 * [new branch]      feature/arquitectura -> origin/feature/arquitectura
 * [new branch]      feature/hallazgos    -> origin/feature/hallazgos
 * [new branch]      feature/modelo-datos -> origin/feature/modelo-datos
 * [new branch]      feature/requisitos   -> origin/feature/requisitos
 * [new branch]      feature/scripts-sql  -> origin/feature/scripts-sql
 * [new branch]      main                 -> origin/main
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout feature/arquitectura
branch 'feature/arquitectura' set up to track 'origin/feature/arquitectura'.
Switched to a new branch 'feature/arquitectura'
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch feature/arquitectura
Your branch is up to date with 'origin/feature/arquitectura'.

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/
        docs/

nothing added to commit but untracked files present (use "git add" to track)
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/06_arquitectura.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch feature/arquitectura
Your branch is up to date with 'origin/feature/arquitectura'.

Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
        new file:   docs/06_arquitectura.md

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/
        docs/01_hallazgos.md
        docs/03_requisitos.md
        docs/04_modelo_datos.md
        docs/05_scripts_sql.md

tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Arquitectura del proyecto"
[feature/arquitectura b71dfbb] Arquitectura del proyecto
 1 file changed, 41 insertions(+)
 create mode 100644 docs/06_arquitectura.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git push
Enumerating objects: 5, done.
Counting objects: 100% (5/5), done.
Delta compression using up to 32 threads
Compressing objects: 100% (3/3), done.
Writing objects: 100% (4/4), 1.58 KiB | 1.58 MiB/s, done.
Total 4 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To https://github.com/Zhunhmaybe/Proyecto-Angochagua.git
   e41e37c..b71dfbb  feature/arquitectura -> feature/arquitectura
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout feature/modelo-datos
branch 'feature/modelo-datos' set up to track 'origin/feature/modelo-datos'.
Switched to a new branch 'feature/modelo-datos'
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/04_modelo_datos.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Modelo de la base de datos, ya normalizado"
[feature/modelo-datos a88c311] Modelo de la base de datos, ya normalizado
 1 file changed, 383 insertions(+)
 create mode 100644 docs/04_modelo_datos.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git push
Enumerating objects: 5, done.
Counting objects: 100% (5/5), done.
Delta compression using up to 32 threads
Compressing objects: 100% (3/3), done.
Writing objects: 100% (4/4), 4.98 KiB | 4.98 MiB/s, done.
Total 4 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To https://github.com/Zhunhmaybe/Proyecto-Angochagua.git
   e41e37c..a88c311  feature/modelo-datos -> feature/modelo-datos
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout main 
branch 'main' set up to track 'origin/main'.
Switched to a new branch 'main'
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch main
Your branch is up to date with 'origin/main'.

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/
        docs/
                                                                                       git commit -m "Carpeta para los documentos"














































































































































































































































































































tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
fatal: not a git repository (or any parent up to mount point /)
Stopping at filesystem boundary (GIT_DISCOVERY_ACROSS_FILESYSTEM not set).
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git init
Initialized empty Git repository in /home/tebogodev/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua/.git/
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git remote add origin https://github.com/Zhunhmaybe/Proyecto-Angochagua.git
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout feature/arquitectura
error: pathspec 'feature/arquitectura' did not match any file(s) known to git
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git fetch origin
remote: Enumerating objects: 3, done.
remote: Counting objects: 100% (3/3), done.
remote: Compressing objects: 100% (2/2), done.
remote: Total 3 (delta 0), reused 3 (delta 0), pack-reused 0 (from 0)
Unpacking objects: 100% (3/3), 9.33 KiB | 9.33 MiB/s, done.
From https://github.com/Zhunhmaybe/Proyecto-Angochagua
 * [new branch]      develop              -> origin/develop
 * [new branch]      feature/arquitectura -> origin/feature/arquitectura
 * [new branch]      feature/hallazgos    -> origin/feature/hallazgos
 * [new branch]      feature/modelo-datos -> origin/feature/modelo-datos
 * [new branch]      feature/requisitos   -> origin/feature/requisitos
 * [new branch]      feature/scripts-sql  -> origin/feature/scripts-sql
 * [new branch]      main                 -> origin/main
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout feature/arquitectura
branch 'feature/arquitectura' set up to track 'origin/feature/arquitectura'.
Switched to a new branch 'feature/arquitectura'
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch feature/arquitectura
Your branch is up to date with 'origin/feature/arquitectura'.

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/
        docs/

nothing added to commit but untracked files present (use "git add" to track)
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/06_arquitectura.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch feature/arquitectura
Your branch is up to date with 'origin/feature/arquitectura'.

Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
        new file:   docs/06_arquitectura.md

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/
        docs/01_hallazgos.md
        docs/03_requisitos.md
        docs/04_modelo_datos.md
        docs/05_scripts_sql.md

tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Arquitectura del proyecto"
[feature/arquitectura b71dfbb] Arquitectura del proyecto
 1 file changed, 41 insertions(+)
 create mode 100644 docs/06_arquitectura.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git push
Enumerating objects: 5, done.
Counting objects: 100% (5/5), done.
Delta compression using up to 32 threads
Compressing objects: 100% (3/3), done.
Writing objects: 100% (4/4), 1.58 KiB | 1.58 MiB/s, done.
Total 4 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To https://github.com/Zhunhmaybe/Proyecto-Angochagua.git
   e41e37c..b71dfbb  feature/arquitectura -> feature/arquitectura
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout feature/modelo-datos
branch 'feature/modelo-datos' set up to track 'origin/feature/modelo-datos'.
Switched to a new branch 'feature/modelo-datos'
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/04_modelo_datos.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Modelo de la base de datos, ya normalizado"
[feature/modelo-datos a88c311] Modelo de la base de datos, ya normalizado
 1 file changed, 383 insertions(+)
 create mode 100644 docs/04_modelo_datos.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git push
Enumerating objects: 5, done.
Counting objects: 100% (5/5), done.
Delta compression using up to 32 threads
Compressing objects: 100% (3/3), done.
Writing objects: 100% (4/4), 4.98 KiB | 4.98 MiB/s, done.
Total 4 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To https://github.com/Zhunhmaybe/Proyecto-Angochagua.git
   e41e37c..a88c311  feature/modelo-datos -> feature/modelo-datos
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout main 
branch 'main' set up to track 'origin/main'.
Switched to a new branch 'main'
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch main
Your branch is up to date with 'origin/main'.

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/
        docs/

nothing added to commit but untracked files present (use "git add" to track)
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Subiendo carpeta para los documentos"
[main a4ee289] Subiendo carpeta para los documentos
 3 files changed, 131 insertions(+)
 create mode 100644 docs/01_hallazgos.md
 create mode 100644 docs/03_requisitos.md
 create mode 100644 docs/05_scripts_sql.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git reset
Unstaged changes after reset:
D       docs/01_hallazgos.md
D       docs/03_requisitos.md
D       docs/05_scripts_sql.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch main
Your branch is ahead of 'origin/main' by 1 commit.
  (use "git push" to publish your local commits)

Changes not staged for commit:
  (use "git add/rm <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
        deleted:    docs/01_hallazgos.md
        deleted:    docs/03_requisitos.md
        deleted:    docs/05_scripts_sql.md

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        01_hallazgos.md
        03_requisitos.md
        05_scripts_sql.md
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/

no changes added to commit (use "git add" and/or "git commit -a")
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Carpeta para los documentos"
[main b229a4c] Carpeta para los documentos
 3 files changed, 131 deletions(-)
 delete mode 100644 docs/01_hallazgos.md
 delete mode 100644 docs/03_requisitos.md
 delete mode 100644 docs/05_scripts_sql.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ 
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
fatal: not a git repository (or any parent up to mount point /)
Stopping at filesystem boundary (GIT_DISCOVERY_ACROSS_FILESYSTEM not set).
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git init
Initialized empty Git repository in /home/tebogodev/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua/.git/
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git remote add origin https://github.com/Zhunhmaybe/Proyecto-Angochagua.git
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout feature/arquitectura
error: pathspec 'feature/arquitectura' did not match any file(s) known to git
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git fetch origin
remote: Enumerating objects: 3, done.
remote: Counting objects: 100% (3/3), done.
remote: Compressing objects: 100% (2/2), done.
remote: Total 3 (delta 0), reused 3 (delta 0), pack-reused 0 (from 0)
Unpacking objects: 100% (3/3), 9.33 KiB | 9.33 MiB/s, done.
From https://github.com/Zhunhmaybe/Proyecto-Angochagua
 * [new branch]      develop              -> origin/develop
 * [new branch]      feature/arquitectura -> origin/feature/arquitectura
 * [new branch]      feature/hallazgos    -> origin/feature/hallazgos
 * [new branch]      feature/modelo-datos -> origin/feature/modelo-datos
 * [new branch]      feature/requisitos   -> origin/feature/requisitos
 * [new branch]      feature/scripts-sql  -> origin/feature/scripts-sql
 * [new branch]      main                 -> origin/main
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout feature/arquitectura
branch 'feature/arquitectura' set up to track 'origin/feature/arquitectura'.
Switched to a new branch 'feature/arquitectura'
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch feature/arquitectura
Your branch is up to date with 'origin/feature/arquitectura'.

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/
        docs/

nothing added to commit but untracked files present (use "git add" to track)
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/06_arquitectura.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch feature/arquitectura
Your branch is up to date with 'origin/feature/arquitectura'.

Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
        new file:   docs/06_arquitectura.md

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/
        docs/01_hallazgos.md
        docs/03_requisitos.md
        docs/04_modelo_datos.md
        docs/05_scripts_sql.md

tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Arquitectura del proyecto"
[feature/arquitectura b71dfbb] Arquitectura del proyecto
 1 file changed, 41 insertions(+)
 create mode 100644 docs/06_arquitectura.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git push
Enumerating objects: 5, done.
Counting objects: 100% (5/5), done.
Delta compression using up to 32 threads
Compressing objects: 100% (3/3), done.
Writing objects: 100% (4/4), 1.58 KiB | 1.58 MiB/s, done.
Total 4 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To https://github.com/Zhunhmaybe/Proyecto-Angochagua.git
   e41e37c..b71dfbb  feature/arquitectura -> feature/arquitectura
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout feature/modelo-datos
branch 'feature/modelo-datos' set up to track 'origin/feature/modelo-datos'.
Switched to a new branch 'feature/modelo-datos'
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/04_modelo_datos.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Modelo de la base de datos, ya normalizado"
[feature/modelo-datos a88c311] Modelo de la base de datos, ya normalizado
 1 file changed, 383 insertions(+)
 create mode 100644 docs/04_modelo_datos.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git push
Enumerating objects: 5, done.
Counting objects: 100% (5/5), done.
Delta compression using up to 32 threads
Compressing objects: 100% (3/3), done.
Writing objects: 100% (4/4), 4.98 KiB | 4.98 MiB/s, done.
Total 4 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To https://github.com/Zhunhmaybe/Proyecto-Angochagua.git
   e41e37c..a88c311  feature/modelo-datos -> feature/modelo-datos
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout main 
branch 'main' set up to track 'origin/main'.
Switched to a new branch 'main'
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch main
Your branch is up to date with 'origin/main'.

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/
        docs/

nothing added to commit but untracked files present (use "git add" to track)
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Subiendo carpeta para los documentos"
[main a4ee289] Subiendo carpeta para los documentos
 3 files changed, 131 insertions(+)
 create mode 100644 docs/01_hallazgos.md
 create mode 100644 docs/03_requisitos.md
 create mode 100644 docs/05_scripts_sql.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git reset
Unstaged changes after reset:
D       docs/01_hallazgos.md
D       docs/03_requisitos.md
D       docs/05_scripts_sql.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch main
Your branch is ahead of 'origin/main' by 1 commit.
  (use "git push" to publish your local commits)

Changes not staged for commit:
  (use "git add/rm <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
        deleted:    docs/01_hallazgos.md
        deleted:    docs/03_requisitos.md
        deleted:    docs/05_scripts_sql.md

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        01_hallazgos.md
        03_requisitos.md
        05_scripts_sql.md
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/

no changes added to commit (use "git add" and/or "git commit -a")
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Carpeta para los documentos"
[main b229a4c] Carpeta para los documentos
 3 files changed, 131 deletions(-)
 delete mode 100644 docs/01_hallazgos.md
 delete mode 100644 docs/03_requisitos.md
 delete mode 100644 docs/05_scripts_sql.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ 
^C
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ ^C
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ ^C
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch main
Your branch is ahead of 'origin/main' by 2 commits.
  (use "git push" to publish your local commits)

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	01_hallazgos.md
	03_requisitos.md
	05_scripts_sql.md
	"Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
	Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
	Hito1.md
	Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
	db/

nothing added to commit but untracked files present (use "git add" to track)
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git reset origin/main
mkdir -p docs
touch docs/.gitkeep
git add docs/.gitkeep
git commit -m "Agrega carpeta docs"
git push
[main c68297b] Agrega carpeta docs
 1 file changed, 0 insertions(+), 0 deletions(-)
 create mode 100644 docs/.gitkeep
Enumerating objects: 5, done.
Counting objects: 100% (5/5), done.
Delta compression using up to 32 threads
Compressing objects: 100% (2/2), done.
Writing objects: 100% (4/4), 337 bytes | 337.00 KiB/s, done.
Total 4 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To https://github.com/Zhunhmaybe/Proyecto-Angochagua.git
   e41e37c..c68297b  main -> main
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout feature/
error: pathspec 'feature/' did not match any file(s) known to git
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout feature/arquitectura 
Switched to branch 'feature/arquitectura'
Your branch is up to date with 'origin/feature/arquitectura'.
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch feature/arquitectura
Your branch is up to date with 'origin/feature/arquitectura'.

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	01_hallazgos.md
	03_requisitos.md
	05_scripts_sql.md
	"Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
	Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
	Hito1.md
	Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
	db/

nothing added to commit but untracked files present (use "git add" to track)
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git pull origin main
From https://github.com/Zhunhmaybe/Proyecto-Angochagua
 * branch            main       -> FETCH_HEAD
hint: You have divergent branches and need to specify how to reconcile them.
hint: You can do so by running one of the following commands sometime before
hint: your next pull:
hint:
hint:   git config pull.rebase false  # merge
hint:   git config pull.rebase true   # rebase
hint:   git config pull.ff only       # fast-forward only
hint:
hint: You can replace "git config" with "git config --global" to set a default
hint: preference for all repositories. You can also pass --rebase, --no-rebase,
hint: or --ff-only on the command line to override the configured default per
hint: invocation.
fatal: Need to specify how to reconcile divergent branches.
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ 
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
fatal: not a git repository (or any parent up to mount point /)
Stopping at filesystem boundary (GIT_DISCOVERY_ACROSS_FILESYSTEM not set).
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git init
Initialized empty Git repository in /home/tebogodev/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua/.git/
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git remote add origin https://github.com/Zhunhmaybe/Proyecto-Angochagua.git
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout feature/arquitectura
error: pathspec 'feature/arquitectura' did not match any file(s) known to git
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git fetch origin
remote: Enumerating objects: 3, done.
remote: Counting objects: 100% (3/3), done.
remote: Compressing objects: 100% (2/2), done.
remote: Total 3 (delta 0), reused 3 (delta 0), pack-reused 0 (from 0)
Unpacking objects: 100% (3/3), 9.33 KiB | 9.33 MiB/s, done.
From https://github.com/Zhunhmaybe/Proyecto-Angochagua
 * [new branch]      develop              -> origin/develop
 * [new branch]      feature/arquitectura -> origin/feature/arquitectura
 * [new branch]      feature/hallazgos    -> origin/feature/hallazgos
 * [new branch]      feature/modelo-datos -> origin/feature/modelo-datos
 * [new branch]      feature/requisitos   -> origin/feature/requisitos
 * [new branch]      feature/scripts-sql  -> origin/feature/scripts-sql
 * [new branch]      main                 -> origin/main
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout feature/arquitectura
branch 'feature/arquitectura' set up to track 'origin/feature/arquitectura'.
Switched to a new branch 'feature/arquitectura'
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch feature/arquitectura
Your branch is up to date with 'origin/feature/arquitectura'.

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/
        docs/

nothing added to commit but untracked files present (use "git add" to track)
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/06_arquitectura.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch feature/arquitectura
Your branch is up to date with 'origin/feature/arquitectura'.

Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
        new file:   docs/06_arquitectura.md

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/
        docs/01_hallazgos.md
        docs/03_requisitos.md
        docs/04_modelo_datos.md
        docs/05_scripts_sql.md

tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Arquitectura del proyecto"
[feature/arquitectura b71dfbb] Arquitectura del proyecto
 1 file changed, 41 insertions(+)
 create mode 100644 docs/06_arquitectura.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git push
Enumerating objects: 5, done.
Counting objects: 100% (5/5), done.
Delta compression using up to 32 threads
Compressing objects: 100% (3/3), done.
Writing objects: 100% (4/4), 1.58 KiB | 1.58 MiB/s, done.
Total 4 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To https://github.com/Zhunhmaybe/Proyecto-Angochagua.git
   e41e37c..b71dfbb  feature/arquitectura -> feature/arquitectura
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout feature/modelo-datos
branch 'feature/modelo-datos' set up to track 'origin/feature/modelo-datos'.
Switched to a new branch 'feature/modelo-datos'
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/04_modelo_datos.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Modelo de la base de datos, ya normalizado"
[feature/modelo-datos a88c311] Modelo de la base de datos, ya normalizado
 1 file changed, 383 insertions(+)
 create mode 100644 docs/04_modelo_datos.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git push
Enumerating objects: 5, done.
Counting objects: 100% (5/5), done.
Delta compression using up to 32 threads
Compressing objects: 100% (3/3), done.
Writing objects: 100% (4/4), 4.98 KiB | 4.98 MiB/s, done.
Total 4 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To https://github.com/Zhunhmaybe/Proyecto-Angochagua.git
   e41e37c..a88c311  feature/modelo-datos -> feature/modelo-datos
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout main 
branch 'main' set up to track 'origin/main'.
Switched to a new branch 'main'
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch main
Your branch is up to date with 'origin/main'.

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/
        docs/

nothing added to commit but untracked files present (use "git add" to track)
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Subiendo carpeta para los documentos"
[main a4ee289] Subiendo carpeta para los documentos
 3 files changed, 131 insertions(+)
 create mode 100644 docs/01_hallazgos.md
 create mode 100644 docs/03_requisitos.md
 create mode 100644 docs/05_scripts_sql.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git reset
Unstaged changes after reset:
D       docs/01_hallazgos.md
D       docs/03_requisitos.md
D       docs/05_scripts_sql.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch main
Your branch is ahead of 'origin/main' by 1 commit.
  (use "git push" to publish your local commits)

Changes not staged for commit:
  (use "git add/rm <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
        deleted:    docs/01_hallazgos.md
        deleted:    docs/03_requisitos.md
        deleted:    docs/05_scripts_sql.md

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        01_hallazgos.md
        03_requisitos.md
        05_scripts_sql.md
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/

no changes added to commit (use "git add" and/or "git commit -a")
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Carpeta para los documentos"
[main b229a4c] Carpeta para los documentos
 3 files changed, 131 deletions(-)
 delete mode 100644 docs/01_hallazgos.md
 delete mode 100644 docs/03_requisitos.md
 delete mode 100644 docs/05_scripts_sql.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ 
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
fatal: not a git repository (or any parent up to mount point /)
Stopping at filesystem boundary (GIT_DISCOVERY_ACROSS_FILESYSTEM not set).
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git init
Initialized empty Git repository in /home/tebogodev/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua/.git/
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git remote add origin https://github.com/Zhunhmaybe/Proyecto-Angochagua.git
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout feature/arquitectura
error: pathspec 'feature/arquitectura' did not match any file(s) known to git
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git fetch origin
remote: Enumerating objects: 3, done.
remote: Counting objects: 100% (3/3), done.
remote: Compressing objects: 100% (2/2), done.
remote: Total 3 (delta 0), reused 3 (delta 0), pack-reused 0 (from 0)
Unpacking objects: 100% (3/3), 9.33 KiB | 9.33 MiB/s, done.
From https://github.com/Zhunhmaybe/Proyecto-Angochagua
 * [new branch]      develop              -> origin/develop
 * [new branch]      feature/arquitectura -> origin/feature/arquitectura
 * [new branch]      feature/hallazgos    -> origin/feature/hallazgos
 * [new branch]      feature/modelo-datos -> origin/feature/modelo-datos
 * [new branch]      feature/requisitos   -> origin/feature/requisitos
 * [new branch]      feature/scripts-sql  -> origin/feature/scripts-sql
 * [new branch]      main                 -> origin/main
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout feature/arquitectura
branch 'feature/arquitectura' set up to track 'origin/feature/arquitectura'.
Switched to a new branch 'feature/arquitectura'
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch feature/arquitectura
Your branch is up to date with 'origin/feature/arquitectura'.

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/
        docs/

nothing added to commit but untracked files present (use "git add" to track)
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/06_arquitectura.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch feature/arquitectura
Your branch is up to date with 'origin/feature/arquitectura'.

Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
        new file:   docs/06_arquitectura.md

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/
        docs/01_hallazgos.md
        docs/03_requisitos.md
        docs/04_modelo_datos.md
        docs/05_scripts_sql.md

tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Arquitectura del proyecto"
[feature/arquitectura b71dfbb] Arquitectura del proyecto
 1 file changed, 41 insertions(+)
 create mode 100644 docs/06_arquitectura.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git push
Enumerating objects: 5, done.
Counting objects: 100% (5/5), done.
Delta compression using up to 32 threads
Compressing objects: 100% (3/3), done.
Writing objects: 100% (4/4), 1.58 KiB | 1.58 MiB/s, done.
Total 4 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To https://github.com/Zhunhmaybe/Proyecto-Angochagua.git
   e41e37c..b71dfbb  feature/arquitectura -> feature/arquitectura
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout feature/modelo-datos
branch 'feature/modelo-datos' set up to track 'origin/feature/modelo-datos'.
Switched to a new branch 'feature/modelo-datos'
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/04_modelo_datos.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Modelo de la base de datos, ya normalizado"
[feature/modelo-datos a88c311] Modelo de la base de datos, ya normalizado
 1 file changed, 383 insertions(+)
 create mode 100644 docs/04_modelo_datos.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git push
Enumerating objects: 5, done.
Counting objects: 100% (5/5), done.
Delta compression using up to 32 threads
Compressing objects: 100% (3/3), done.
Writing objects: 100% (4/4), 4.98 KiB | 4.98 MiB/s, done.
Total 4 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To https://github.com/Zhunhmaybe/Proyecto-Angochagua.git
   e41e37c..a88c311  feature/modelo-datos -> feature/modelo-datos
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout main 
branch 'main' set up to track 'origin/main'.
Switched to a new branch 'main'
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch main
Your branch is up to date with 'origin/main'.

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/
        docs/

nothing added to commit but untracked files present (use "git add" to track)
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Subiendo carpeta para los documentos"
[main a4ee289] Subiendo carpeta para los documentos
 3 files changed, 131 insertions(+)
 create mode 100644 docs/01_hallazgos.md
 create mode 100644 docs/03_requisitos.md
 create mode 100644 docs/05_scripts_sql.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git reset
Unstaged changes after reset:
D       docs/01_hallazgos.md
D       docs/03_requisitos.md
D       docs/05_scripts_sql.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch main
Your branch is ahead of 'origin/main' by 1 commit.
  (use "git push" to publish your local commits)

Changes not staged for commit:
  (use "git add/rm <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
        deleted:    docs/01_hallazgos.md
        deleted:    docs/03_requisitos.md
        deleted:    docs/05_scripts_sql.md

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        01_hallazgos.md
        03_requisitos.md
        05_scripts_sql.md
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/

no changes added to commit (use "git add" and/or "git commit -a")
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Carpeta para los documentos"
[main b229a4c] Carpeta para los documentos
 3 files changed, 131 deletions(-)
 delete mode 100644 docs/01_hallazgos.md
 delete mode 100644 docs/03_requisitos.md
 delete mode 100644 docs/05_scripts_sql.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ 
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
fatal: not a git repository (or any parent up to mount point /)
Stopping at filesystem boundary (GIT_DISCOVERY_ACROSS_FILESYSTEM not set).
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git init
Initialized empty Git repository in /home/tebogodev/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua/.git/
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git remote add origin https://github.com/Zhunhmaybe/Proyecto-Angochagua.git
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout feature/arquitectura
error: pathspec 'feature/arquitectura' did not match any file(s) known to git
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git fetch origin
remote: Enumerating objects: 3, done.
remote: Counting objects: 100% (3/3), done.
remote: Compressing objects: 100% (2/2), done.
remote: Total 3 (delta 0), reused 3 (delta 0), pack-reused 0 (from 0)
Unpacking objects: 100% (3/3), 9.33 KiB | 9.33 MiB/s, done.
From https://github.com/Zhunhmaybe/Proyecto-Angochagua
 * [new branch]      develop              -> origin/develop
 * [new branch]      feature/arquitectura -> origin/feature/arquitectura
 * [new branch]      feature/hallazgos    -> origin/feature/hallazgos
 * [new branch]      feature/modelo-datos -> origin/feature/modelo-datos
 * [new branch]      feature/requisitos   -> origin/feature/requisitos
 * [new branch]      feature/scripts-sql  -> origin/feature/scripts-sql
 * [new branch]      main                 -> origin/main
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout feature/arquitectura
branch 'feature/arquitectura' set up to track 'origin/feature/arquitectura'.
Switched to a new branch 'feature/arquitectura'
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch feature/arquitectura
Your branch is up to date with 'origin/feature/arquitectura'.

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/
        docs/

nothing added to commit but untracked files present (use "git add" to track)
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/06_arquitectura.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch feature/arquitectura
Your branch is up to date with 'origin/feature/arquitectura'.

Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
        new file:   docs/06_arquitectura.md

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/
        docs/01_hallazgos.md
        docs/03_requisitos.md
        docs/04_modelo_datos.md
        docs/05_scripts_sql.md

tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Arquitectura del proyecto"
[feature/arquitectura b71dfbb] Arquitectura del proyecto
 1 file changed, 41 insertions(+)
 create mode 100644 docs/06_arquitectura.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git push
Enumerating objects: 5, done.
Counting objects: 100% (5/5), done.
Delta compression using up to 32 threads
Compressing objects: 100% (3/3), done.
Writing objects: 100% (4/4), 1.58 KiB | 1.58 MiB/s, done.
Total 4 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To https://github.com/Zhunhmaybe/Proyecto-Angochagua.git
   e41e37c..b71dfbb  feature/arquitectura -> feature/arquitectura
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout feature/modelo-datos
branch 'feature/modelo-datos' set up to track 'origin/feature/modelo-datos'.
Switched to a new branch 'feature/modelo-datos'
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/04_modelo_datos.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Modelo de la base de datos, ya normalizado"
[feature/modelo-datos a88c311] Modelo de la base de datos, ya normalizado
 1 file changed, 383 insertions(+)
 create mode 100644 docs/04_modelo_datos.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git push
Enumerating objects: 5, done.
Counting objects: 100% (5/5), done.
Delta compression using up to 32 threads
Compressing objects: 100% (3/3), done.
Writing objects: 100% (4/4), 4.98 KiB | 4.98 MiB/s, done.
Total 4 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To https://github.com/Zhunhmaybe/Proyecto-Angochagua.git
   e41e37c..a88c311  feature/modelo-datos -> feature/modelo-datos
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout main 
branch 'main' set up to track 'origin/main'.
Switched to a new branch 'main'
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch main
Your branch is up to date with 'origin/main'.

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/
        docs/
                                                                                       git commit -m "Carpeta para los documentos"














































































































































































































































































































tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
fatal: not a git repository (or any parent up to mount point /)
Stopping at filesystem boundary (GIT_DISCOVERY_ACROSS_FILESYSTEM not set).
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git init
Initialized empty Git repository in /home/tebogodev/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua/.git/
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git remote add origin https://github.com/Zhunhmaybe/Proyecto-Angochagua.git
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout feature/arquitectura
error: pathspec 'feature/arquitectura' did not match any file(s) known to git
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git fetch origin
remote: Enumerating objects: 3, done.
remote: Counting objects: 100% (3/3), done.
remote: Compressing objects: 100% (2/2), done.
remote: Total 3 (delta 0), reused 3 (delta 0), pack-reused 0 (from 0)
Unpacking objects: 100% (3/3), 9.33 KiB | 9.33 MiB/s, done.
From https://github.com/Zhunhmaybe/Proyecto-Angochagua
 * [new branch]      develop              -> origin/develop
 * [new branch]      feature/arquitectura -> origin/feature/arquitectura
 * [new branch]      feature/hallazgos    -> origin/feature/hallazgos
 * [new branch]      feature/modelo-datos -> origin/feature/modelo-datos
 * [new branch]      feature/requisitos   -> origin/feature/requisitos
 * [new branch]      feature/scripts-sql  -> origin/feature/scripts-sql
 * [new branch]      main                 -> origin/main
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout feature/arquitectura
branch 'feature/arquitectura' set up to track 'origin/feature/arquitectura'.
Switched to a new branch 'feature/arquitectura'
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch feature/arquitectura
Your branch is up to date with 'origin/feature/arquitectura'.

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/
        docs/

nothing added to commit but untracked files present (use "git add" to track)
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/06_arquitectura.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch feature/arquitectura
Your branch is up to date with 'origin/feature/arquitectura'.

Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
        new file:   docs/06_arquitectura.md

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/
        docs/01_hallazgos.md
        docs/03_requisitos.md
        docs/04_modelo_datos.md
        docs/05_scripts_sql.md

tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Arquitectura del proyecto"
[feature/arquitectura b71dfbb] Arquitectura del proyecto
 1 file changed, 41 insertions(+)
 create mode 100644 docs/06_arquitectura.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git push
Enumerating objects: 5, done.
Counting objects: 100% (5/5), done.
Delta compression using up to 32 threads
Compressing objects: 100% (3/3), done.
Writing objects: 100% (4/4), 1.58 KiB | 1.58 MiB/s, done.
Total 4 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To https://github.com/Zhunhmaybe/Proyecto-Angochagua.git
   e41e37c..b71dfbb  feature/arquitectura -> feature/arquitectura
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout feature/modelo-datos
branch 'feature/modelo-datos' set up to track 'origin/feature/modelo-datos'.
Switched to a new branch 'feature/modelo-datos'
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/04_modelo_datos.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Modelo de la base de datos, ya normalizado"
[feature/modelo-datos a88c311] Modelo de la base de datos, ya normalizado
 1 file changed, 383 insertions(+)
 create mode 100644 docs/04_modelo_datos.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git push
Enumerating objects: 5, done.
Counting objects: 100% (5/5), done.
Delta compression using up to 32 threads
Compressing objects: 100% (3/3), done.
Writing objects: 100% (4/4), 4.98 KiB | 4.98 MiB/s, done.
Total 4 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To https://github.com/Zhunhmaybe/Proyecto-Angochagua.git
   e41e37c..a88c311  feature/modelo-datos -> feature/modelo-datos
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout main 
branch 'main' set up to track 'origin/main'.
Switched to a new branch 'main'
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch main
Your branch is up to date with 'origin/main'.

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/
        docs/

nothing added to commit but untracked files present (use "git add" to track)
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Subiendo carpeta para los documentos"
[main a4ee289] Subiendo carpeta para los documentos
 3 files changed, 131 insertions(+)
 create mode 100644 docs/01_hallazgos.md
 create mode 100644 docs/03_requisitos.md
 create mode 100644 docs/05_scripts_sql.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git reset
Unstaged changes after reset:
D       docs/01_hallazgos.md
D       docs/03_requisitos.md
D       docs/05_scripts_sql.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch main
Your branch is ahead of 'origin/main' by 1 commit.
  (use "git push" to publish your local commits)

Changes not staged for commit:
  (use "git add/rm <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
        deleted:    docs/01_hallazgos.md
        deleted:    docs/03_requisitos.md
        deleted:    docs/05_scripts_sql.md

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        01_hallazgos.md
        03_requisitos.md
        05_scripts_sql.md
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/

no changes added to commit (use "git add" and/or "git commit -a")
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Carpeta para los documentos"
[main b229a4c] Carpeta para los documentos
 3 files changed, 131 deletions(-)
 delete mode 100644 docs/01_hallazgos.md
 delete mode 100644 docs/03_requisitos.md
 delete mode 100644 docs/05_scripts_sql.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ 
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
fatal: not a git repository (or any parent up to mount point /)
Stopping at filesystem boundary (GIT_DISCOVERY_ACROSS_FILESYSTEM not set).
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git init
Initialized empty Git repository in /home/tebogodev/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua/.git/
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git remote add origin https://github.com/Zhunhmaybe/Proyecto-Angochagua.git
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout feature/arquitectura
error: pathspec 'feature/arquitectura' did not match any file(s) known to git
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git fetch origin
remote: Enumerating objects: 3, done.
remote: Counting objects: 100% (3/3), done.
remote: Compressing objects: 100% (2/2), done.
remote: Total 3 (delta 0), reused 3 (delta 0), pack-reused 0 (from 0)
Unpacking objects: 100% (3/3), 9.33 KiB | 9.33 MiB/s, done.
From https://github.com/Zhunhmaybe/Proyecto-Angochagua
 * [new branch]      develop              -> origin/develop
 * [new branch]      feature/arquitectura -> origin/feature/arquitectura
 * [new branch]      feature/hallazgos    -> origin/feature/hallazgos
 * [new branch]      feature/modelo-datos -> origin/feature/modelo-datos
 * [new branch]      feature/requisitos   -> origin/feature/requisitos
 * [new branch]      feature/scripts-sql  -> origin/feature/scripts-sql
 * [new branch]      main                 -> origin/main
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout feature/arquitectura
branch 'feature/arquitectura' set up to track 'origin/feature/arquitectura'.
Switched to a new branch 'feature/arquitectura'
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch feature/arquitectura
Your branch is up to date with 'origin/feature/arquitectura'.

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/
        docs/

nothing added to commit but untracked files present (use "git add" to track)
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/06_arquitectura.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch feature/arquitectura
Your branch is up to date with 'origin/feature/arquitectura'.

Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
        new file:   docs/06_arquitectura.md

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/
        docs/01_hallazgos.md
        docs/03_requisitos.md
        docs/04_modelo_datos.md
        docs/05_scripts_sql.md

tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Arquitectura del proyecto"
[feature/arquitectura b71dfbb] Arquitectura del proyecto
 1 file changed, 41 insertions(+)
 create mode 100644 docs/06_arquitectura.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git push
Enumerating objects: 5, done.
Counting objects: 100% (5/5), done.
Delta compression using up to 32 threads
Compressing objects: 100% (3/3), done.
Writing objects: 100% (4/4), 1.58 KiB | 1.58 MiB/s, done.
Total 4 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To https://github.com/Zhunhmaybe/Proyecto-Angochagua.git
   e41e37c..b71dfbb  feature/arquitectura -> feature/arquitectura
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout feature/modelo-datos
branch 'feature/modelo-datos' set up to track 'origin/feature/modelo-datos'.
Switched to a new branch 'feature/modelo-datos'
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/04_modelo_datos.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Modelo de la base de datos, ya normalizado"
[feature/modelo-datos a88c311] Modelo de la base de datos, ya normalizado
 1 file changed, 383 insertions(+)
 create mode 100644 docs/04_modelo_datos.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git push
Enumerating objects: 5, done.
Counting objects: 100% (5/5), done.
Delta compression using up to 32 threads
Compressing objects: 100% (3/3), done.
Writing objects: 100% (4/4), 4.98 KiB | 4.98 MiB/s, done.
Total 4 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To https://github.com/Zhunhmaybe/Proyecto-Angochagua.git
   e41e37c..a88c311  feature/modelo-datos -> feature/modelo-datos
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout main 
branch 'main' set up to track 'origin/main'.
Switched to a new branch 'main'
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch main
Your branch is up to date with 'origin/main'.

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/
        docs/

nothing added to commit but untracked files present (use "git add" to track)
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Subiendo carpeta para los documentos"
[main a4ee289] Subiendo carpeta para los documentos
 3 files changed, 131 insertions(+)
 create mode 100644 docs/01_hallazgos.md
 create mode 100644 docs/03_requisitos.md
 create mode 100644 docs/05_scripts_sql.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git reset
Unstaged changes after reset:
D       docs/01_hallazgos.md
D       docs/03_requisitos.md
D       docs/05_scripts_sql.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch main
Your branch is ahead of 'origin/main' by 1 commit.
  (use "git push" to publish your local commits)

Changes not staged for commit:
  (use "git add/rm <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
        deleted:    docs/01_hallazgos.md
        deleted:    docs/03_requisitos.md
        deleted:    docs/05_scripts_sql.md

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        01_hallazgos.md
        03_requisitos.md
        05_scripts_sql.md
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/

no changes added to commit (use "git add" and/or "git commit -a")
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git add docs/
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git commit -m "Carpeta para los documentos"
[main b229a4c] Carpeta para los documentos
 3 files changed, 131 deletions(-)
 delete mode 100644 docs/01_hallazgos.md
 delete mode 100644 docs/03_requisitos.md
 delete mode 100644 docs/05_scripts_sql.md
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ 
^C
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ ^C
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ ^C
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch main
Your branch is ahead of 'origin/main' by 2 commits.
  (use "git push" to publish your local commits)

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        01_hallazgos.md
        03_requisitos.md
        05_scripts_sql.md
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/

nothing added to commit but untracked files present (use "git add" to track)
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git reset origin/main
mkdir -p docs
touch docs/.gitkeep
git add docs/.gitkeep
git commit -m "Agrega carpeta docs"
git push
[main c68297b] Agrega carpeta docs
 1 file changed, 0 insertions(+), 0 deletions(-)
 create mode 100644 docs/.gitkeep
Enumerating objects: 5, done.
Counting objects: 100% (5/5), done.
Delta compression using up to 32 threads
Compressing objects: 100% (2/2), done.
Writing objects: 100% (4/4), 337 bytes | 337.00 KiB/s, done.
Total 4 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To https://github.com/Zhunhmaybe/Proyecto-Angochagua.git
   e41e37c..c68297b  main -> main
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout feature/
error: pathspec 'feature/' did not match any file(s) known to git
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git checkout feature/arquitectura 
Switched to branch 'feature/arquitectura'
Your branch is up to date with 'origin/feature/arquitectura'.
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch feature/arquitectura
Your branch is up to date with 'origin/feature/arquitectura'.

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        01_hallazgos.md
        03_requisitos.md
        05_scripts_sql.md
        "Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
        Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
        Hito1.md
        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
        db/

nothing added to commit but untracked files present (use "git add" to track)
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git pull origin main
From https://github.com/Zhunhmaybe/Proyecto-Angochagua
 * branch            main       -> FETCH_HEAD
hint: You have divergent branches and need to specify how to reconcile them.
hint: You can do so by running one of the following commands sometime before
hint: your next pull:
hint:
hint:   git config pull.rebase false  # merge
hint:   git config pull.rebase true   # rebase
hint:   git config pull.ff only       # fast-forward only
hint:
hint: You can replace "git config" with "git config --global" to set a default
hint: preference for all repositories. You can also pass --rebase, --no-rebase,
hint: or --ff-only on the command line to override the configured default per
hint: invocation.
fatal: Need to specify how to reconcile divergent branches.
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ 
^C
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ ^C
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ ^C
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git pull --no-rebase --no-edit origin main
From https://github.com/Zhunhmaybe/Proyecto-Angochagua
 * branch            main       -> FETCH_HEAD
Merge made by the 'ort' strategy.
 docs/.gitkeep | 0
 1 file changed, 0 insertions(+), 0 deletions(-)
 create mode 100644 docs/.gitkeep
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch feature/arquitectura
Your branch is ahead of 'origin/feature/arquitectura' by 2 commits.
  (use "git push" to publish your local commits)

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	01_hallazgos.md
	03_requisitos.md
	05_scripts_sql.md
	"Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
	Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
	Hito1.md
	Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
	db/

nothing added to commit but untracked files present (use "git add" to track)
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ ls
 01_hallazgos.md    05_scripts_sql.md   docs                                                          Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx   Idea_2.md
 03_requisitos.md   db                 'Ficha_campo_ingredientes_saberes_territorio_versión 1.xlsx'   Hito1.md                                        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch feature/arquitectura
Your branch is ahead of 'origin/feature/arquitectura' by 2 commits.
  (use "git push" to publish your local commits)

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	01_hallazgos.md
	03_requisitos.md
	05_scripts_sql.md
	"Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
	Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
	Hito1.md
	Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
	db/

nothing added to commit but untracked files present (use "git add" to track)
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git reset
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch feature/arquitectura
Your branch is ahead of 'origin/feature/arquitectura' by 2 commits.
  (use "git push" to publish your local commits)

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	01_hallazgos.md
	03_requisitos.md
	05_scripts_sql.md
	"Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
	Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
	Hito1.md
	Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
	db/

nothing added to commit but untracked files present (use "git add" to track)
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ ls
 01_hallazgos.md    05_scripts_sql.md   docs                                                          Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx   Idea_2.md
 03_requisitos.md   db                 'Ficha_campo_ingredientes_saberes_territorio_versión 1.xlsx'   Hito1.md                                        Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ git status
On branch feature/arquitectura
Your branch is ahead of 'origin/feature/arquitectura' by 2 commits.
  (use "git push" to publish your local commits)

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   docs/06_arquitectura.md

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	01_hallazgos.md
	03_requisitos.md
	05_scripts_sql.md
	"Ficha_campo_ingredientes_saberes_territorio_versi\303\263n 1.xlsx"
	Ficha_prueba_ANG-001_ColadaMorada_Zuleta.xlsx
	Hito1.md
	Tarea_PoC_Ficha_Ingredientes_Saberes_Territorio.pdf
	db/

no changes added to commit (use "git add" and/or "git commit -a")
tebogodev@fedora:~/Universidad/SeptimoSemestre/SoftwareEmpresarial/ProyectoAngochagua$ 


| Problema | Corrección |
|---|---|
| Faltaban 14 campos del Excel: idioma, años preparando, de quién aprendió, relato, tiempo declarado, quién prepara, sección E completa, valor energético, procesamiento, forma de obtención, técnica local, equipo y quién hace el paso | Se agregaron todos (ver 3.6) |
| Las FK a `CATALOGO_OPCION` no impedían guardar, por ejemplo, «Tubérculo» en `sexo_id` | Trigger `fn_validar_catalogos` |
| Solo había columnas «otro» en 3 listas | Se agregó un campo `*_otro` en cada lista que tiene «Otro» |
| `parte_planta_id` y `parte_animal_id` se podían llenar las dos a la vez | Una sola columna `parte_id` y un trigger que valida la categoría |
| `INGREDIENTE.categoria_animal_id` es redundante | Se eliminó: ahora es el `grupo` de la categoría |
| La comunidad aparecía en `INFORMANTE` y en `FICHA` | Se dejó solo en `FICHA`: el Excel tiene una sola comunidad |
| El nombre en kichwa estaba en `PLATO` e `INGREDIENTE` | Pasó a la ficha: lo da cada informante |
| `estado` era un texto libre | `CHECK` con BORRADOR/COMPLETA |

### 3.2 Proceso de normalización

**0FN. La ficha como una sola fila:**

```text
FICHA(codigo, fecha, comunidad, "lat, long", informante, edad, sexo, ..., plato, ...,
      significado1, significado2, significado3,
      ing1_nombre, ing1_categoria, ing1_parte, ing1_meses("Sep, Oct"), ... ing40_...,
      paso1_descripcion, paso1_ingredientes("2, 5"), ... paso25_...,
      total_ingredientes, total_pasos, horas_totales)
```

**1FN. Valores atómicos y sin grupos repetidos:**

| Qué se separó | Por qué | Resultado |
|---|---|---|
| `"lat, long"` | Dos valores en una celda | `latitud`, `longitud` |
| Ingredientes ×40 | Grupo repetido | `FICHA_INGREDIENTE(ficha, numero, …)` |
| Meses `"Sep, Oct"` | Varios valores en una celda | `FICHA_INGREDIENTE_MES` |
| Pasos ×25 | Grupo repetido | `PASO_PREPARACION(ficha, numero, …)` |
| Ingredientes del paso `"2, 5"` | Varios valores en una celda | `PASO_INGREDIENTE` |
| Significados ×3 | Grupo repetido | `FICHA_SIGNIFICADO(ficha, orden, …)` |
| Totales de la hoja 4 | Son datos calculados | Se quitan y se calculan en una vista |

**2FN. Sin dependencias parciales de la clave:**

| Atributos | Dependen de | Resultado |
|---|---|---|
| nombre común, nombre científico, categoría | el ingrediente, no su uso en la ficha | Maestro `INGREDIENTE` |
| nombre común, tipo de plato | el plato | Maestro `PLATO` |
| código, edad, sexo, rol | el informante | Maestro `INFORMANTE` |

Idioma, años preparando, de quién aprendió y nombre en kichwa se quedan en la ficha. Dependen de la entrevista (informante + plato), no de uno solo.

**3FN. Sin dependencias transitivas:**

| Dependencia transitiva | Solución |
|---|---|
| ficha → comunidad → piso ecológico | `COMUNIDAD(id, nombre, piso_ecologico_id)` |
| columna de lista → texto de la opción | `CATALOGO_OPCION`: la ficha guarda solo el `id` |
| ingrediente → categoría → ¿es animal? | `grupo` en la opción de la categoría |

### 3.3 Diagrama entidad-relación

Las columnas `*_id` marcadas como FK sin línea apuntan a `CATALOGO_OPCION`.

```mermaid
erDiagram
    CATALOGO ||--o{ CATALOGO_OPCION : contiene
    COMUNIDAD ||--o{ FICHA : registra
    INFORMANTE ||--o{ FICHA : cuenta
    PLATO ||--o{ FICHA : describe
    FICHA ||--o{ FICHA_SIGNIFICADO : tiene
    FICHA ||--o{ FICHA_INGREDIENTE : usa
    INGREDIENTE ||--o{ FICHA_INGREDIENTE : aparece
    FICHA_INGREDIENTE ||--o{ FICHA_INGREDIENTE_MES : disponible
    FICHA ||--o{ PASO_PREPARACION : sigue
    PASO_PREPARACION ||--o{ PASO_INGREDIENTE : interviene
    FICHA_INGREDIENTE ||--o{ PASO_INGREDIENTE : se_usa

    CATALOGO {
        varchar codigo PK
        varchar nombre
    }
    CATALOGO_OPCION {
        int id PK
        varchar catalogo_codigo FK
        varchar valor
        smallint orden
        boolean es_otro
        varchar grupo
        boolean activo
    }
    COMUNIDAD {
        int id PK
        varchar nombre UK
        int piso_ecologico_id FK
    }
    INFORMANTE {
        uuid id PK
        varchar codigo UK
        varchar nombre
        int rango_edad_id FK
        int sexo_id FK
        int rol_id FK
        varchar rol_otro
    }
    PLATO {
        uuid id PK
        varchar nombre_comun UK
        int tipo_plato_id FK
        varchar tipo_plato_otro
    }
    INGREDIENTE {
        uuid id PK
        varchar nombre_comun UK
        varchar nombre_cientifico
        int categoria_id FK
        varchar categoria_otro
    }
    FICHA {
        uuid id PK
        varchar codigo UK
        varchar estado
        date fecha_registro
        int comunidad_id FK
        numeric latitud
        numeric longitud
        numeric altitud_msnm
        uuid informante_id FK
        int idioma_id FK
        smallint anios_preparando
        int aprendio_de_id FK
        text relato_aprendizaje
        uuid plato_id FK
        varchar nombre_local_plato
        int ocasion_id FK
        int frecuencia_id FK
        text motivo_abandono
        numeric tiempo_declarado_horas
        int quien_prepara_id FK
        int naturaleza_id FK
        int como_come_id FK
        int como_sirve_id FK
        int orden_servicio_id FK
        int comida_dia_id FK
        timestamptz actualizado_en
    }
    FICHA_SIGNIFICADO {
        uuid ficha_id PK
        smallint orden PK
        int significado_id FK
    }
    FICHA_INGREDIENTE {
        uuid id PK
        uuid ficha_id FK
        smallint numero
        uuid ingrediente_id FK
        varchar nombre_local
        int valor_termico_id FK
        int valor_dual_id FK
        int parte_id FK
        int unidad_id FK
        numeric cantidad
        int procesamiento_id FK
        boolean es_indispensable
        int obtencion_id FK
        int disponibilidad_id FK
    }
    FICHA_INGREDIENTE_MES {
        uuid ficha_ingrediente_id PK
        int mes_id PK
        varchar mes_otro
    }
    PASO_PREPARACION {
        uuid id PK
        uuid ficha_id FK
        smallint numero
        text descripcion
        int tecnica_id FK
        int tecnica_local_id FK
        int utensilio_id FK
        int equipo_id FK
        int tiempo_minutos
        int responsable_id FK
        text gesto_ritual
        varchar evidencia_archivo
    }
    PASO_INGREDIENTE {
        uuid paso_id PK
        uuid ficha_ingrediente_id PK
    }
```

> Para que el diagrama se lea mejor, no se muestran las columnas `*_otro`. Están en el diccionario.

### 3.4 Diccionario de datos

PK = clave primaria, FK = clave foránea, UK = única, N = admite nulo.

**catalogo**

| Columna | Tipo | N | Restricción | Descripción |
|---|---|---|---|---|
| codigo | varchar(30) | No | PK | Nombre de la lista (SEXO, UNIDAD…) |
| nombre | varchar(100) | No | | Texto que se muestra |

**catalogo_opcion**

| Columna | Tipo | N | Restricción | Descripción |
|---|---|---|---|---|
| id | serial | No | PK | |
| catalogo_codigo | varchar(30) | No | FK catalogo; UK con valor | Lista a la que pertenece |
| valor | varchar(150) | No | | Texto de la opción |
| orden | smallint | No | | Orden en el desplegable |
| es_otro | boolean | No | | Habilita el texto «¿cuál?» |
| grupo | varchar(10) | Sí | VEGETAL / ANIMAL / GENERAL | Solo en categorías y partes |
| activo | boolean | No | | Desactivar en vez de borrar |

**comunidad**

| Columna | Tipo | N | Restricción | Descripción |
|---|---|---|---|---|
| id | serial | No | PK | |
| nombre | varchar(100) | No | UK | |
| piso_ecologico_id | int | Sí | FK (PISO_ECOLOGICO) | |

**informante**

| Columna | Tipo | N | Restricción | Descripción |
|---|---|---|---|---|
| id | uuid | No | PK | |
| codigo | varchar(20) | No | UK | Solo informantes ficticios |
| nombre | varchar(150) | Sí | | |
| rango_edad_id, sexo_id | int | Sí | FK | |
| rol_id / rol_otro | int / varchar | Sí | FK (ROL) | |

**plato**

| Columna | Tipo | N | Restricción | Descripción |
|---|---|---|---|---|
| id | uuid | No | PK | |
| nombre_comun | varchar(150) | No | UK | |
| tipo_plato_id / tipo_plato_otro | int / varchar | Sí | FK (TIPO_PLATO) | |

**ingrediente**

| Columna | Tipo | N | Restricción | Descripción |
|---|---|---|---|---|
| id | uuid | No | PK | |
| nombre_comun | varchar(150) | No | UK | |
| nombre_cientifico | varchar(150) | Sí | | |
| categoria_id / categoria_otro | int / varchar | Sí | FK (CATEGORIA_INGREDIENTE) | Define qué partes se permiten |

**ficha**

| Columna | Tipo | N | Restricción | Descripción |
|---|---|---|---|---|
| id | uuid | No | PK | |
| codigo | varchar(20) | No | UK, formato `AAA-000` | |
| estado | varchar(12) | No | BORRADOR / COMPLETA | |
| fecha_registro | date | Sí | | B6 |
| comunidad_id | int | Sí | FK comunidad | B7 |
| latitud, longitud | numeric(9,6) | Sí | rangos; se llenan las dos o ninguna | B8 |
| altitud_msnm | numeric(6,1) | Sí | 0 a 7000 | B9 |
| informante_id | uuid | Sí | FK informante | B12 |
| idioma_id / idioma_otro | int / varchar | Sí | FK (IDIOMA) | B16 |
| anios_preparando | smallint | Sí | 0 a 100 | B17 |
| aprendio_de_id | int | Sí | FK (APRENDIO_DE) | B18 |
| relato_aprendizaje | text | Sí | | B19 |
| plato_id | uuid | Sí | FK plato | B22 |
| nombre_local_plato | varchar(150) | Sí | | B23 |
| ocasion_id / ocasion_otro | int / varchar | Sí | FK (OCASION) | B25 |
| frecuencia_id | int | Sí | FK (FRECUENCIA) | B26 |
| motivo_abandono | text | Sí | | B27 |
| tiempo_declarado_horas | numeric(5,2) | Sí | > 0 | B28 |
| quien_prepara_id / _otro | int / varchar | Sí | FK (QUIEN_PREPARA) | B29 |
| naturaleza_id | int | Sí | FK (VALOR_TERMICO) | B34 |
| como_come_id / _otro | int / varchar | Sí | FK (COMO_COME) | B37 |
| como_sirve_id / _otro | int / varchar | Sí | FK (COMO_SIRVE) | B38 |
| orden_servicio_id / _otro | int / varchar | Sí | FK (ORDEN_SERVICIO) | B39 |
| comida_dia_id / _otro | int / varchar | Sí | FK (COMIDA_DIA) | B40 |
| actualizado_en | timestamptz | No | default now() | Para retomar la ficha |

**ficha_significado**

| Columna | Tipo | N | Restricción | Descripción |
|---|---|---|---|---|
| ficha_id | uuid | No | PK, FK ficha | |
| orden | smallint | No | PK, 1 a 3 | 1 = principal (B32) |
| significado_id | int | No | FK (SIGNIFICADO); UK con ficha_id | |

**ficha_ingrediente**

| Columna | Tipo | N | Restricción | Descripción |
|---|---|---|---|---|
| id | uuid | No | PK | |
| ficha_id | uuid | No | FK ficha; UK con numero | |
| numero | smallint | No | > 0 | Columna A |
| ingrediente_id | uuid | No | FK ingrediente | Columnas B, D y E |
| nombre_local | varchar(150) | Sí | | C |
| valor_termico_id, valor_dual_id | int | Sí | FK | F |
| parte_id / parte_otro | int / varchar | Sí | FK (PARTE_UTILIZADA), coherente con la categoría | G |
| unidad_id / unidad_otro | int / varchar | Sí | FK (UNIDAD) | H |
| cantidad | numeric(10,3) | Sí | > 0 | I |
| procesamiento_id / _otro | int / varchar | Sí | FK (PROCESAMIENTO) | J |
| es_indispensable | boolean | Sí | | K |
| obtencion_id | int | Sí | FK (FORMA_OBTENCION) | L |
| disponibilidad_id | int | Sí | FK (DISPONIBILIDAD) | N |

**ficha_ingrediente_mes**

| Columna | Tipo | N | Restricción | Descripción |
|---|---|---|---|---|
| ficha_ingrediente_id | uuid | No | PK, FK | |
| mes_id | int | No | PK, FK (MES_DISPONIBLE) | Columna M |
| mes_otro | varchar(150) | Sí | | |

**paso_preparacion**

| Columna | Tipo | N | Restricción | Descripción |
|---|---|---|---|---|
| id | uuid | No | PK | |
| ficha_id | uuid | No | FK ficha; UK con numero | |
| numero | smallint | No | > 0 | Columna A |
| descripcion | text | Sí | | B |
| tecnica_id / _otro | int / varchar | Sí | FK (TECNICA) | D |
| tecnica_local_id / _otro | int / varchar | Sí | FK (TECNICA_LOCAL) | E |
| utensilio_id / _otro | int / varchar | Sí | FK (UTENSILIO) | F |
| equipo_id / _otro | int / varchar | Sí | FK (EQUIPO) | G |
| tiempo_minutos | int | Sí | ≥ 0 | H |
| responsable_id | int | Sí | FK (RESPONSABLE_PASO) | I |
| gesto_ritual | text | Sí | | J |
| evidencia_archivo | varchar(255) | Sí | | K (solo el nombre del archivo) |

**paso_ingrediente**

| Columna | Tipo | N | Restricción | Descripción |
|---|---|---|---|---|
| paso_id | uuid | No | PK, FK paso | |
| ficha_ingrediente_id | uuid | No | PK, FK; misma ficha | Columna C |

### 3.6 Cómo se resolvieron los cinco casos

**a) Listas con la opción «Otro»**

- Cada opción tiene un indicador `es_otro`.
- Junto a cada lista que tiene «Otro» hay una columna `*_otro`, por ejemplo `rol_otro` o `parte_otro`.
- El trigger `fn_validar_catalogos` hace dos controles:
  - que el `*_id` pertenezca a su lista;
  - que el texto «otro» solo se guarde si se eligió una opción «Otro».

**b) Campos con varios valores en una celda**

| Campo | Solución |
|---|---|
| GPS (B8) | Dos columnas: `latitud`, `longitud` |
| Meses disponibles (columna M) | Tabla `ficha_ingrediente_mes` |
| Ingredientes del paso (3!C) | Tabla `paso_ingrediente` |
| Significados (B32 a B34) | Tabla `ficha_significado` |
| Valor energético (columna F) | Dos columnas (H-02) |

**c) Dependencia entre categoría y parte utilizada**

- Las categorías de *CatAnimal* tienen `grupo = 'ANIMAL'`. Las demás son `VEGETAL`, salvo Grasa, Endulzante, Agua, Otro, Mineral y Combustible, que son `GENERAL`.
- Las partes de *PartesAnimal* son `ANIMAL` y las de *PartesVegetal* son `VEGETAL`. «Otro» y «No aplica» son `GENERAL`.
- El trigger `fn_validar_parte` solo acepta una parte de su mismo grupo, o del grupo GENERAL.
- El frontend pide solo las partes del grupo que corresponde.

**d) Fichas incompletas**

- `estado` vale `BORRADOR` por defecto. En un borrador solo el código es obligatorio.
- La restricción `ck_ficha_completa` exige los datos mínimos para pasar a `COMPLETA`.
- El backend comprueba además que haya al menos 1 ingrediente, 1 paso y el significado principal.

**e) Datos calculados de la hoja 4_Resumen**

- No se guardan: los calcula la vista `v_ficha_resumen` (totales, indispensables, disponibilidad, pasos y horas).
- Así nunca quedan desactualizados.
- La vista también muestra el tiempo declarado, para compararlo con el calculado (H-07).

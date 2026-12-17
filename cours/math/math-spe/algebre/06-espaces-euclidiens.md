---
layout: chapitre
title: "Espaces euclidiens"
numero: 6
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Spé"
niveau_slug: "math-spe"
partie: "Algèbre"
source: "Math/Math Spé/Algèbre/06 Espaces Euclidiens"
pages: 68
---

## I. Formes bilinéaires symétriques, formes quadratiques, inégalité de Cauchy-Schwarz

Sous les conditions usuelles : réels et de dimension finie.

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

(1) Soit $E$ un $\mathbb{R}$-ev de dimension finie, on appelle **forme bilinéaire** sur $E$ toute application $b : E \times E \to \mathbb{R}$, linéaire par rapport à chacune de ses variables.

(2) Soit $b$ une forme bilinéaire sur $E$, on dit que $b$ est **symétrique** si $\forall (x,y) \in E^2$, $b(x,y) = b(y,x)$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Notations</span>

$\mathcal{B}(E)$ : ens. des formes bilinéaires et $\mathcal{S}(E)$ : ens. des formes bil. sym.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$\mathcal{B}(E)$ est un $\mathbb{R}$-ev et $\mathcal{S}(E)$ <span class="trnote" data-type="corrigé" data-page="001recto" data-note="scan 001recto : « sous-ev » (et non « sous-yev »)">sous-ev</span> de $\mathcal{B}(E)$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

$E$ $\mathbb{R}$-ev de dim finie, $b \in \mathcal{B}(E)$, $(e&#95;1,\dots,e&#95;n)$ base de $E$. On appelle **matrice de $b$** par rapport à la base $(e&#95;1,\dots,e&#95;n)$ : $M = (m&#95;{ij}) \in \mathcal{M}&#95;n(\mathbb{R})$ où $\forall i,j$, $m&#95;{ij} = b(e&#95;i,e&#95;j)$.

</div>

Expression analytique d'une $b \in \mathcal{B}(E)$ / $(e&#95;1,\dots,e&#95;n)$ :

$x \in E$, $x = \sum x&#95;k e&#95;k = \sum x&#95;i e&#95;i$ ; $y \in E$, $y = \sum y&#95;k e&#95;k = \sum y&#95;j e&#95;j$

$b(x,y) = b(\sum x&#95;i e&#95;i, \sum y&#95;j e&#95;j) = \sum x&#95;i y&#95;j b(e&#95;i,e&#95;j)$ (1)

$b$ est entièrement déterminée par les données de $M$, i.e. les coordonnées $(b(e&#95;i,e&#95;j))$.

$X = (x&#95;1,\dots,x&#95;n)^t$, $Y = (y&#95;1,\dots,y&#95;n)^t$

$$
b(x,y) = {}^tX M Y
$$

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

$E$ $\mathbb{R}$-ev de dim $n$, alors <span class="trnote" data-type="corrigé" data-page="001recto" data-note="scan 001recto : ℬ(E) → M_n(ℝ) (dém. 2) à (a_ij) quelconque ; cons. : dim ℬ(E) = n²)">$\mathcal{B}(E) \to \mathcal{M}&#95;n(\mathbb{R})$</span>, $b \mapsto M = (b(e&#95;i,e&#95;j))$ est un isomorphisme d'espaces vectoriels.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

lin ok.

1) injectivité : $M(b) = 0$, $M = 0 \Rightarrow b = 0$.

2) $\forall (a&#95;{ij})$, $\exists b(x,y)$ tq $b(x,y) = \sum&#95;{i,j} a&#95;{ij} x&#95;i y&#95;j \dots$ ; $M(b) = M$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Conséquence</span>

<span class="trnote" data-type="corrigé" data-page="001recto" data-note="scan 001recto : « dim ℬ(E) = n² » (et non dim 𝒮(E))">$\dim \mathcal{B}(E) = n^2$</span>.

</div>


### Formule de changement de base

$E$ $\mathbb{R}$-ev de dim $n$, <span class="trnote" data-type="corrigé" data-page="001verso" data-note="scan 001verso : b ∈ ℬ(E) (chg de base valable pour toute forme bilinéaire)">$b \in \mathcal{B}(E)$</span> ; $(e&#95;1,\dots,e&#95;n)$ base de $E$, $P$ matrice de passage ; $(e'&#95;1,\dots,e'&#95;n)$ ; $M = \mathrm{mat}&#95;{(e&#95;1,\dots,e&#95;n)}(b)$ ; $M' = \mathrm{mat}&#95;{(e'&#95;1,\dots,e'&#95;n)}(b)$

Soit $x \in E$ : $x = \sum x&#95;k e&#95;k = \sum x'&#95;k e'&#95;k$ ; $y = \sum y&#95;k e&#95;k = \sum y'&#95;k e'&#95;k$ ; $X, X', Y, Y'$ colonnes ; $X = PX'$, $Y = PY'$

On a $b(x,y) = {}^tX M Y = {}^tX' M' Y'$

et $X = PX'$ d'où ${}^tX M Y = {}^t(PX') M (PY') = {}^tX' {}^tP M P Y' = {}^tX' M' Y'$

d'où ${}^tX' ({}^tPMP - M') Y' = 0$ $\forall X', Y' \in \mathcal{M}&#95;{n,1}(\mathbb{R})$

Donc :

$$
M' = {}^tP M P
$$

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$E$ $\mathbb{R}$-ev de dim finie, <span class="trnote" data-type="corrigé" data-page="001verso" data-note="scan 001verso : « b ∈ ℬ(E), alors b ∈ 𝒮(E) ⇔ ... » (le 1ᵉʳ S(E) était un ℬ(E))">$b \in \mathcal{B}(E)$, alors $b \in \mathcal{S}(E)$</span> $\Leftrightarrow$ $\exists (e&#95;1,\dots,e&#95;n) \in E^n$ base de $E$ tq $\mathrm{mat}&#95;{(e&#95;1,\dots,e&#95;n)}(b)$ est sym.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

CN évidente. CS : soit $(e&#95;1,\dots,e&#95;n)$ base de $E$ et $\forall i,j$, $m&#95;{ij} = m&#95;{ji}$ ;

$b(x,y) = \sum x&#95;i y&#95;j b(e&#95;i,e&#95;j) = \sum x&#95;i y&#95;j m&#95;{ij} = \sum x&#95;j y&#95;i m&#95;{ji}$ (en posant $i' = j$, $j' = i$) $= b(y,x)$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

<span class="trnote" data-type="corrigé" data-page="001verso" data-note="scan 001verso : « E ℝ-ev de dim finie »">$E$ $\mathbb{R}$-ev de dim finie</span>, $(e&#95;1,\dots,e&#95;n)$ base de $E$, alors $\mathcal{S}(E) \to \mathcal{S}&#95;n(\mathbb{R})$, $b \mapsto M$ est un isom d'ev.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Conséquence</span>

$\dim \mathcal{S}(E) = \dim \mathcal{S}&#95;n(\mathbb{R}) = \frac{n(n+1)}{2}$.

</div>


<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

$b \in \mathcal{S}(E)$, alors $q : E \to \mathbb{R}$, $x \mapsto q(x) = b(x,x)$ est appelée **forme quadratique** associée à $b$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

$\Delta = &#92;&#123;(x,x) \mid x \in E&#92;&#125;$ = diagonale de $E^2$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$b \in \mathcal{S}(E)$ alors

1) $\forall (\lambda,x) \in \mathbb{R} \times E$, $q(\lambda x) = \lambda^2 q(x)$ ;

2) $\forall (x,y) \in E^2$, $b(x,y) = \frac{1}{2}(q(x+y) - q(x) - q(y))$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

1) $q(\lambda x) = b(\lambda x,\lambda x) = \lambda^2 b(x,x) = \lambda^2 q(x)$.

2) Soit $(x,y) \in E^2$ : dérivons : $q(x+y) = 2b(x,y) + b(x,x) + b(y,y) = 2b(x,y) + q(x) + q(y)$ ;

d'où $b(x,y) = \frac{1}{2}(q(x+y) - q(x) - q(y))$.

2) identité de polarisation : $b$ = la forme polaire de $q$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème (caractérisation des formes quadratiques)</span>

Soit $q : E \to \mathbb{R}$, $q$ est une forme quadratique de $E$ ssi :

1) $\forall (\lambda,x) \in \mathbb{R}\times E$, $q(\lambda x) = \lambda^2 q(x)$ ;

2) $\exists b \in \mathcal{S}(E)$, $\forall (x,y) \in E^2$, $b(x,y) = \frac{1}{2}(q(x+y) - q(x) - q(y))$ est bilinéaire symétrique.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

CN évidente. CS : $b(x,x) = \frac{1}{2}(q(2x) - 2q(x)) = \frac{1}{2}(4q(x) - 2q(x))$ (d'après 1) ;

d'où $q(x) = b(x,x)$ : $q$ forme quadratique.

</div>


<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

$M \in \mathcal{S}&#95;n(\mathbb{R})$ ; on dit que $M'$ est **congruente** à $M$ si $P \in GL&#95;n(\mathbb{R})$ et $M' = {}^tP M P$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

$b \in \mathcal{S}(E)$ est :

- **positive** si $\forall x \in E$, $b(x,x) \geq 0$ ;
- **négative** si $\forall x \in E$, $b(x,x) \leq 0$ ;
- **définie positive** si $\forall x \in E \setminus &#92;&#123;0&#92;&#125;$, $b(x,x) > 0$ ;
- **définie négative** si $\forall x \in E \setminus &#92;&#123;0&#92;&#125;$, $b(x,x) < 0$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque (abus de langage)</span>

$q$ forme quadratique : pas nég. / déf. pos. / déf. nég. ; et $b$ forme polaire : pas nég. / déf. pos. / déf. nég.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

$\mathcal{Q}(E)$ = les formes quadratiques ; $\mathcal{Q}(E)$ $\mathbb{R}$-ev de dim finie ; on a $\mathcal{Q}(E) \simeq \mathcal{S}(E)$, <span class="trnote" data-type="corrigé" data-page="002verso" data-note="scan 002verso : « expression analytique de q ∈ Q(E) » (et non « bijection analytique »)">expression analytique de $q \in \mathcal{Q}(E)$</span>.

</div>

Expression analytique : $E$, $(e&#95;1,\dots,e&#95;n)$ base de $E$, $x \in E$, $X = (x&#95;1,\dots,x&#95;n)^t$ ;

$$
q(x) = {}^tX M X = \sum a_{ij} x_i x_j
$$

$$
q(x) = \sum a_{ii} x_i^2 + 2\sum_{i<j} a_{ij} x_i x_j
$$

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

$E$ $\mathbb{R}$-ev de dim finie, $b \in \mathcal{S}(E)$ ; on dit que $b$ est **non dégénérée** si $\varphi : E \to E&#42;$, $x \mapsto b(x,\cdot)$ est inj.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Rappel</span>

$\varphi$ est linéaire : $\varphi(\lambda x + \mu y) = b(\lambda x + \mu y, \cdot) = \lambda b(x,\cdot) + \mu b(y,\cdot)$ $\Rightarrow$ $\varphi$ lin.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Conséquence</span>

$\forall \varphi \in E&#42;$, $\exists! x \in E$ tq $\varphi = b(x,\cdot)$ si $b$ non dégénérée.

</div>


### Inégalité de Cauchy-Schwarz

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

$E$ $\mathbb{R}$-ev de dim finie, $b \in \mathcal{S}(E)$ $b$ positive ; alors $\forall (x,y) \in E^2$, $b^2(x,y) \leq q(x) q(y)$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

3) $\forall x \in E$, $\lambda \in \mathbb{R}$, $q(x + \lambda y) = q(x) + 2\lambda b(x,y) + \lambda^2 q(y) \geq 0$.

cas où $b$ positive : on a un tr2 en $\lambda \geq 0$ :

1) $q(y) \geq 0$ donc $\Delta' = b^2(x,y) - q(x)q(y) \leq 0$ ;

2) $q(y) = 0$, $\forall \lambda \in \mathbb{R}$, $2\lambda b(x,y) + q(x) \geq 0$ (et ça diffère de 0) $\Rightarrow b(x,y) = 0$.

donc $b^2(x,y) \leq q(x)q(y)$ $\forall (x,y) \in E^2$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Complément (C-S)</span>

$E$ $\mathbb{R}$-ev de dim finie, $b \in \mathcal{S}(E)$ définie positive ; alors :

1) $\forall (x,y) \in E^2$, $b^2(x,y) \leq q(x)q(y)$ ;

2) l'inégalité (1) devient une égalité ssi $x$ et $y$ sont colinéaires.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

1) on a ; 2) si $x = \lambda y$, on a $y = \mu x$ ; supposons $x = \lambda y$ : $b^2(x,y) = b^2(\lambda y, y) = \lambda^2 b^2(y,y) = b(y,y) b(\lambda y, \lambda y) = q(y) q(x)$ ;

réciproquement : supposons $b^2(x,y) = q(x)q(y)$ ; si $x = 0$ ou $y = 0$ : ok ; $x \neq 0$, $y \neq 0$ : $q(x) > 0$ car $b$ déf pos : $q(x+\lambda y) = q(x) + 2\lambda b(x,y) + \lambda^2 q(y)$ ; $y \neq 0$, $q(y) > 0$ ; $2\lambda q(y) + 2b(x,y) = 0$ (en dérivant) ; $\lambda = -b(x,y)/q(y)$ ; d'où $q(x+\lambda y) = 0 \Rightarrow x + \lambda y = 0$ car $b$ déf pos.

</div>

### Égalité de Minkowski

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

Soit $E$ un e.v. à dim finie, $b \in \mathcal{S}(E)$ $b$ déf pos ; alors $\forall (x,y) \in E^2$ :

1) $\sqrt{q(x+y)} \leq \sqrt{q(x)} + \sqrt{q(y)}$ ;

2) si $b > 0$ et si on a égalité dans 1), alors $x$ et $y$ sont positivement colinéaires.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

On a $q(x+y) = q(x) + q(y) + 2b(x,y)$ ;

d'où $\leq q(x) + q(y) + 2\sqrt{q(x)}\sqrt{q(y)}$ (d'après C-S) $= (\sqrt{q(x)} + \sqrt{q(y)})^2$ ;

$\sqrt{\cdot}$ : $\sqrt{q(x+y)} \leq \sqrt{q(x)} + \sqrt{q(y)}$.

</div>


<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

On appelle **produit scalaire** sur $E$ $\mathbb{R}$-ev de dim finie, la donnée d'une forme bilinéaire symétrique définie positive.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Notation</span>

$b : E \times E \to \mathbb{R}$, $(x,y) \mapsto b(x,y) = (x&#124;y)$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

On appelle **espace vectoriel euclidien** la donnée d'un $\mathbb{R}$-ev de dim finie muni d'un produit scalaire.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$E$ $\mathbb{R}$-ev de dim finie, $b \in \mathcal{S}(E)$ ; alors $b$ est définie positive $\Rightarrow$ $b$ positive et non dégénérée.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$b$ définie positive alors $\forall x$, $b(x,x) \geq 0$ d'où $b$ positive ;

on veut montrer que $b$ est non dégénérée, i.e. $\varphi : E \to E&#42;$, $x \mapsto b(x,\cdot)$ ; supposons $x \in \mathrm{Ker} \varphi$ i.e. $\forall y \in E$, $b(x,y) = 0$, donc $b(x,x) = 0$ ; $x = 0$ car $b$ déf pos ;

3) si $b$ pos et non dégénérée, alors $b$ déf pos : supposons $\exists x \neq 0$, $b(x,x) = 0$ alors d'après Cauchy-Schwarz $b^2(x,y) \leq b(x,x)b(y,y) = 0$ ; $b(x,y) = 0$ $\forall y$, donc $x \in \mathrm{Ker} \varphi$ absurde.

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

$\mathbb{R}^n \times \mathbb{R}^n \to \mathbb{R}$, $(x,y) \mapsto (x&#124;y) = \sum x&#95;k y&#95;k$ est un ps sur $\mathbb{R}^n$, appelé « ps canonique » ; avec $x = (x&#95;1,\dots,x&#95;n)$, $y = (y&#95;1,\dots,y&#95;n)$.

</div>

## II. Orthonormalisation de Schmidt

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

Soit $E$ un e.e. ; $(e&#95;i)&#95;{i \in I}$ une famille d'elt de $E$. On dit que cette famille est **orthogonale** si $\forall (i,j) \in I^2$, $i \neq j$ : $(e&#95;i&#124;e&#95;j) = 0$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

$(e&#95;i)&#95;{i\in I}$ est **orthonormée** si $\forall (i,j) \in I^2$, $(e&#95;i&#124;e&#95;j) = \delta&#95;{ij}$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

Soit $E$ un $\mathbb{R}$-ev (déf générale), $K = \mathbb{R}$ ou $\mathbb{C}$, on appelle **norme** sur $E$ : application $E \to \mathbb{R}&#95;+$, $x \mapsto &#92;&#124;x&#92;&#124;$.

</div>


(suite) tq

1) axiome de séparation : $\forall x \in E$ ($&#92;&#124;x&#92;&#124; = 0 \Rightarrow x = 0$) ;

2) « » d'homogénéité : $\forall x \in E$, $\forall \lambda \in K$, $&#92;&#124;\lambda x&#92;&#124; = &#124;\lambda&#124; &#92;&#124;x&#92;&#124;$ ;

3) « » triangulaire : $\forall (x,y) \in E^2$, $&#92;&#124;x+y&#92;&#124; \leq &#92;&#124;x&#92;&#124; + &#92;&#124;y&#92;&#124;$.

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$E$ e.e. muni du ps $(\cdot&#124;\cdot)$, alors $E \to \mathbb{R}&#95;+$, $x \mapsto &#92;&#124;x&#92;&#124; = \sqrt{q(x)}$ est une norme sur $E$.

Cette norme s'appelle la **norme déduite du ps** $(\cdot&#124;\cdot)$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

1) $&#92;&#124;x&#92;&#124; = 0 \Leftrightarrow (x&#124;x) = 0 \Leftrightarrow x = 0$ car ps déf pos ;

2) $&#92;&#124;\lambda x&#92;&#124; = \sqrt{q(\lambda x)} = \sqrt{\lambda^2 q(x)} = &#124;\lambda&#124; &#92;&#124;x&#92;&#124;$ ;

3) c'est Minkowski : on a $\sqrt{q(x+y)} \leq \sqrt{q(x)} + \sqrt{q(y)}$ i.e. $&#92;&#124;x+y&#92;&#124; \leq &#92;&#124;x&#92;&#124; + &#92;&#124;y&#92;&#124;$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Cauchy-Schwarz</span>

$\forall (x,y) \in E^2$, $&#124;(x&#124;y)&#124; \leq &#92;&#124;x&#92;&#124; &#92;&#124;y&#92;&#124;$ et on a égalité ssi $x$ et $y$ sont colinéaires.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème d'orthonormalisation de Schmidt</span>

Soit $E$ e.e. de dim $n$, $(e&#95;1,\dots,e&#95;p)$ famille libre de $E$ (avec $p \leq n$) ; alors il existe une famille orthonormée $(\varepsilon&#95;1,\dots,\varepsilon&#95;p)$ et une seule telle que :

1) $\forall i \in [&#92;&#33;[1,p]&#92;&#33;]$, $(e&#95;i&#124;\varepsilon&#95;i) > 0$ ;

2) $\forall i \in [&#92;&#33;[1,p]&#92;&#33;]$, $\mathrm{Vect}(e&#95;1,\dots,e&#95;i) = \mathrm{Vect}(\varepsilon&#95;1,\dots,\varepsilon&#95;i)$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration par récurrence</span>

$\pi(k)$ : pour toute $(e&#95;1,\dots,e&#95;k)$ libre, alors existe une seule famille orthonormée $(\varepsilon&#95;1,\dots,\varepsilon&#95;k)$ tq

1) $\forall i \in [&#92;&#33;[1,k]&#92;&#33;]$, $(e&#95;i&#124;\varepsilon&#95;i) > 0$ ;

2) $\forall i \in [&#92;&#33;[1,k]&#92;&#33;]$, $\mathrm{Vect}(e&#95;1,\dots,e&#95;i) = \mathrm{Vect}(\varepsilon&#95;1,\dots,\varepsilon&#95;i)$.

Init $\pi(1)$ analyse : $\exists \lambda \in \mathbb{R}$, $\varepsilon&#95;1 = \lambda e&#95;1$ ; de plus $&#92;&#124;\varepsilon&#95;1&#92;&#124; = 1 \Rightarrow &#124;\lambda&#124; &#92;&#124;e&#95;1&#92;&#124; = 1$ ; $\lambda = \pm 1/&#92;&#124;e&#95;1&#92;&#124;$ ;

Or $(e&#95;1&#124;\varepsilon&#95;1) = \lambda (e&#95;1&#124;e&#95;1) > 0 \Rightarrow \lambda > 0$ ; d'où $\varepsilon&#95;1 = e&#95;1/&#92;&#124;e&#95;1&#92;&#124;$.

synthèse $\pi$ (hérédité) analyse : $\exists \varepsilon&#95;{k+1} \in \mathrm{Vect}(e&#95;1,\dots,e&#95;{k+1})$ ; $\varepsilon&#95;{k+1} = \lambda&#95;{k+1} e&#95;{k+1} + \mathrm{cl}(e&#95;1,\dots,e&#95;k) = \lambda e&#95;{k+1} + \mathrm{cl}(\varepsilon&#95;1,\dots,\varepsilon&#95;k)$ ;

$\varepsilon&#95;{k+1} = \lambda&#95;{k+1} e&#95;{k+1} + \sum \alpha&#95;i \varepsilon&#95;i$ ;

Or $(\varepsilon&#95;{k+1}&#124;\varepsilon&#95;i) = \lambda&#95;{k+1}(e&#95;{k+1}&#124;\varepsilon&#95;i) + \alpha&#95;i &#92;&#124;\varepsilon&#95;i&#92;&#124;^2 = 0$ ;

$\forall i \in [&#92;&#33;[1,k]&#92;&#33;]$, $\alpha&#95;i = -\lambda&#95;{k+1}(e&#95;{k+1}&#124;\varepsilon&#95;i)$ ;

d'où $\varepsilon&#95;{k+1} = \lambda&#95;{k+1}\big(e&#95;{k+1} - \sum&#95;{i=1}^{k} (e&#95;{k+1}&#124;\varepsilon&#95;i)\varepsilon&#95;i\big)$.

</div>


Comme $&#92;&#124;\varepsilon&#95;{k+1}&#92;&#124; = 1$ : $\lambda = \pm 1 / &#92;&#124;e&#95;{k+1} - \sum&#95;{i=1}^{k} (e&#95;{k+1}&#124;\varepsilon&#95;i)\varepsilon&#95;i&#92;&#124;$ ;

Or $(e&#95;{k+1}&#124;\varepsilon&#95;{k+1}) > 0$ ; $(e&#95;{k+1}&#124;\varepsilon&#95;{k+1}) = \lambda\big(&#92;&#124;e&#95;{k+1}&#92;&#124;^2 - \sum (e&#95;{k+1}&#124;\varepsilon&#95;i)(\varepsilon&#95;i&#124;e&#95;{k+1})\big)$ ;

on aboutit, en développant par rapport à $e&#95;{k+1}$ : $(e&#95;{k+1}&#124;\varepsilon&#95;{k+1}) = 1 = \lambda\big[(e&#95;{k+1}&#124;e&#95;{k+1}) - \sum&#95;{i=1}^{k} (e&#95;{k+1}&#124;\varepsilon&#95;i)(\varepsilon&#95;i&#124;e&#95;{k+1})\big] = \lambda &#92;&#124;e&#95;{k+1} - \sum (e&#95;{k+1}&#124;\varepsilon&#95;i)\varepsilon&#95;i&#92;&#124;^2 = 1$ ;

d'où $\lambda > 0$ ; d'où $\varepsilon&#95;{k+1}$ est unique.

synthèse : $(\varepsilon&#95;1,\dots,\varepsilon&#95;k, \varepsilon&#95;{k+1})$ est bon.

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$E$ e.e., $(e&#95;1,\dots,e&#95;p)$ famille orthogonale de vecteurs tous non nuls ; alors $(e&#95;1,\dots,e&#95;p)$ est libre.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$x = \sum \lambda&#95;i e&#95;i = 0 \Rightarrow (x&#124;e&#95;j) = \sum \lambda&#95;i (e&#95;i&#124;e&#95;j) = \lambda&#95;j = 0$, $\forall j \in [&#92;&#33;[1,p]&#92;&#33;]$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Corollaire</span>

Toute famille orthonormée de vecteurs d'un e.e. est libre.

</div>

## III. Orthogonalité

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

On dit que ($E$ e.e.)

1) $x$ et $y$ sont $\perp$ si $(x&#124;y) = 0$ (avec $&#92;&#124;x&#92;&#124;^2 = (x&#124;x)$) ;

2) $A \subset E$, $A^\perp = &#92;&#123;x \in E \mid \forall y \in A, (x&#124;y) = 0&#92;&#125;$ est l'**orthogonal de $A$**.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

pour tout $E$ e.e. :

1) $\forall A \subset E$, $A^\perp = (\mathrm{Vect} A)^\perp$ ss-ev de $E$ ;

2) $A \subset B \Rightarrow B^\perp \subset A^\perp$ ;

3) $(A \cup B)^\perp = A^\perp \cap B^\perp$ ;

4) $A \subset A^{\perp\perp}$ ;

5) $A = A^{\perp\perp}$ si $A$ ss-ev.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

$E$ e.e., $F$ ss-e de $E$ ; alors

1) $\dim F + \dim F^\perp = \dim E$ ;

2) $E = F \oplus F^\perp$ (on dit que $E$ est **somme directe orthogonale** de $F$ et $F^\perp$).

</div>

$F^\perp$ est le supplémentaire orthogonal de $F$.


dim : $p = \dim F$

$(\varepsilon&#95;1,\dots,\varepsilon&#95;p)$ d'après Schmidt, base de $F$ ; tq $\forall (i,j)$, $(\varepsilon&#95;i&#124;\varepsilon&#95;j) = \delta&#95;{ij}$, bon de $F$.

On complète avec $(\varepsilon&#95;{p+1},\dots,\varepsilon&#95;n)$ et on construit $(\varepsilon&#95;1,\dots,\varepsilon&#95;n)$ ; $(\varepsilon&#95;{p+1},\dots,\varepsilon&#95;n)$ bon de <span class="trnote" data-type="inferé" data-page="005recto" data-note="lu « bon de G », E d'après le contexte">$E$</span>.

$x \in F^\perp \Leftrightarrow x = \sum \lambda&#95;i \varepsilon&#95;i$, i.e. $\Leftrightarrow \forall y \in F$, $(x&#124;y) = 0 \Leftrightarrow \forall i \in [&#92;&#33;[1,p]&#92;&#33;]$, $(x&#124;\varepsilon&#95;i) = 0 \Leftrightarrow x = \sum&#95;{i=p+1}^{n} \lambda&#95;i \varepsilon&#95;i$ i.e. $x \in \mathrm{Vect}(\varepsilon&#95;{p+1},\dots,\varepsilon&#95;n)$

d'où $\dim F + \dim F^\perp = n$

2) $\Rightarrow F \cap F^\perp = &#92;&#123;0&#92;&#125; \Leftrightarrow \forall y \in F$, $(x&#124;y) = 0 \Rightarrow y = x = 0$

donc $V = F \oplus F^\perp$, $\dim V = \dim E$ ; donc $E = F \oplus F^\perp$.

## IV. Adjoint d'un endomorphisme

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

$\exists! \varphi : E \to E&#42;$, $x \mapsto \varphi(x) = (x&#124;\cdot) = (\cdot&#124;x)$, et un isomorphisme.

</div>

Comme le ps est parfait et non dégénéré donc inj, et $\dim E = \dim E&#42;$ d'où $\varphi$ isomorphisme.

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Conséquence</span>

$\forall \varphi \in E&#42;$, $\exists! x \in E$ tq $\varphi = (x&#124;\cdot)$ ;

i.e. $\forall \varphi \in E&#42;$, $\exists! x \in E$ tq $\forall y \in E$, $\varphi(y) = (x&#124;y) = (y&#124;x)$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition (adjoint)</span>

$E$ ece, $f \in \mathcal{L}(E)$, alors $\exists! f&#42; \in \mathcal{L}(E)$ tq $\forall (x,y) \in E^2$, $(f(x)&#124;y) = (x&#124;f&#42;(y))$ ;

$f&#42;$ est appelé **l'adjoint de $f$**.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

unicité : supposons que existe $\psi, \varphi \in \mathcal{L}(E)$ tq $\forall y\ \forall x$, $(f(x)&#124;y) = (x&#124;\psi(y)) = (x&#124;\varphi(y))$ ;

alors $(x &#124; \psi(y) - \varphi(y)) = 0$ ;

$E^\perp = &#92;&#123;x \mid \forall y, (x&#124;y) = 0&#92;&#125; = &#92;&#123;0&#92;&#125;$ ;

$\forall x$, $(x &#124; \varphi(y) - \psi(y)) = 0 \Rightarrow (\varphi - \psi)(y) \in E^\perp = &#92;&#123;0&#92;&#125;$ ;

d'où $(\varphi-\psi)(y) = 0 \Rightarrow \varphi(y) = \psi(y)$ ;

Existence : soit $y \in E$, un vecteur fixé, soit $\varphi \in E&#42;$ ; $\varphi : E \to \mathbb{R}$, $x \mapsto (f(x)&#124;y)$ ; $\varphi \in E&#42;$ ;

Or $E&#42; \simeq E$, $\exists! z \in E$ tq $\varphi = (\cdot&#124;z)$ ; $\exists! z \in E$ tq $\forall x \in E$, $\varphi(x) = (x&#124;z)$.

</div>


$\exists! y = f&#42;(x) \in E$ et on a $(f(x)&#124;y) = (x&#124;f&#42;(y))$ ;

$f&#42;$ linéaire ?

Soit $\lambda, \mu \in \mathbb{R}$, $\forall x \in E$, $\forall y \in E$ :

$(\varphi&#124;z) = (f&#42;(\lambda x + \mu y)&#124;z) - \lambda(f&#42;(x)&#124;z) - \mu(f&#42;(y)&#124;z) = (f(z)&#124;\lambda x + \mu y) = \lambda(f(z)&#124;x) + \mu(f(z)&#124;y) = (\lambda f&#42;(x) + \mu f&#42;(y)&#124;z) = 0$

d'où $f&#42;(\lambda x + \mu y) = \lambda f&#42;(x) + \mu f&#42;(y)$.

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

$E$ ece, $f \in \mathcal{L}(E)$ : on dit que $f$ est **symétrique** (ou **auto-adjoint**) ssi $f&#42; = f$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$E$ ece :

1) $(\mathrm{id})&#42; = \mathrm{id}$ ;

2) $\forall f \in \mathcal{L}(E)$, $f&#42;&#42; = f$ ;

3) $(\lambda f + \mu g)&#42; = \lambda f&#42; + \mu g&#42;$ ($\lambda,\mu \in \mathbb{R}$, $f,g \in \mathcal{L}(E)$, c'est la linéarité) ;

4) $(g \circ f)&#42; = f&#42; \circ g&#42;$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

1) $(\mathrm{id}(x)&#124;y) = (x&#124;y) = (x&#124;\mathrm{id}&#42;(y))$ $\forall x,y$ $\Rightarrow$ $\mathrm{id}&#42; = \mathrm{id}$ $\forall y$ ;

2) $\forall (x,y) \in E^2$ : $(f(x)&#124;y) = (x&#124;f&#42;(y)) = (f&#42;&#42;(x)&#124;y)$ $\Rightarrow \forall x,y$, <span class="trnote" data-type="corrigé" data-page="005verso" data-note="scan 005verso : « ((f − f**)(x)|y) = 0 » (et non « (f**(x)|y) = 0 »)">$((f-f&#42;&#42;)(x)&#124;y) = 0$</span> $\Rightarrow f&#42;&#42; = f$ ;

3) $((\lambda f + \mu g)(x)&#124;y) = \lambda(f(x)&#124;y) + \mu(g(x)&#124;y) = (x&#124;\lambda f&#42;(y)) + (x&#124;\mu g&#42;(y))$ $\Rightarrow (\lambda f + \mu g)&#42;(y) = \lambda f&#42;(y) + \mu g&#42;(y) = [\lambda f&#42; + \mu g&#42;](y)$ $\forall x$ ;

d'où $(\lambda f + \mu g)&#42; = \lambda f&#42; + \mu g&#42;$ ;

4) $(f(g(x))&#124;y) = (g(x)&#124;f&#42;(y)) = (x&#124;g&#42;(f&#42;(y)))$ d'où $(f \circ g)&#42; = g&#42; \circ f&#42;$.

</div>

Relation $f&#42;$ et $f$ :

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

$E$ ece, alors $f \in \mathcal{L}(E)$, $f&#42; \in \mathcal{L}(E)$, et <span class="trnote" data-type="corrigé" data-page="005verso" data-note="scan 005verso : « et commutatif » = le diagramme (E, J, E*) commute ; PAS « f et f* commutent »">le diagramme commute</span>.

</div>

• $f&#42;&#42;$ la transposée de $f&#42;$.


<span class="trnote" data-type="inferé" data-page="006recto" data-note="ligne matricielle partiellement lisible">dim : $A = {}^tA = J&#95;0^{-1} {}^tJ J&#95;0$ ; $f&#42; = J&#95;0^{-1} {}^tJ J&#95;0^{-1}$</span>

$(e&#95;1,\dots,e&#95;n)$ base de $E$

$[f(e&#95;i)] = [{}^tJ][f(e&#95;i)] = [\ ][f(e&#95;i)&#124;\cdot] = [(e&#95;i&#124;f(e&#95;j))] = (f&#42;(e&#95;i)&#124;\cdot) = {}^tJ(f&#42;(e&#95;i)) = {}^tJ {}^tf&#42;(e&#95;i)$

### Liaison matricielle

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$E$ ece, $f \in \mathcal{L}(E)$, $\mathcal{B} = (e&#95;1,\dots,e&#95;n)$ bon de $E$, $A = \mathrm{Mat}(f,\mathcal{B},\mathcal{B})$, alors ${}^tA = \mathrm{Mat}(f&#42;,\mathcal{B},\mathcal{B})$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

On a $f(e&#95;i) = \sum&#95;j a&#95;{ji} e&#95;j$ ; $f&#42;(e&#95;i) = \sum&#95;j b&#95;{ji} e&#95;j$ ;

$(f&#42;(e&#95;i)&#124;e&#95;j) = (f(e&#95;j)&#124;e&#95;i)$ ;

$b&#95;{ji} = a&#95;{ij}$ $\forall (i,j) \in [&#92;&#33;[1,n]&#92;&#33;]^2$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Corollaire</span>

$E$ ece, $f \in \mathcal{L}(E)$ alors :

- $f$ auto-adjoint ssi $\exists \mathcal{B}$ bon de $E$ tq $\mathrm{Mat}(f,\mathcal{B},\mathcal{B}) \in \mathcal{S}&#95;n(\mathbb{R})$ ;
- antisymétrique ssi $\mathrm{Mat}(f,\mathcal{B},\mathcal{B}) \in \mathcal{A}&#95;n(\mathbb{R})$ (même $\mathcal{B}$ bon de $E$).

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

KN si $f$ auto-adjoint d'où bon $E$ ;

2) si $\mathcal{B}$ bon $(e&#95;1,\dots,e&#95;n)$, $\mathrm{Mat}(f,\mathcal{B},\mathcal{B}) \in \mathcal{S}&#95;n(\mathbb{R})$ ;

on montre mq $\forall i$, $f(e&#95;i) = \sum&#95;j a&#95;{ji} e&#95;j$ ; $(f(e&#95;i)&#124;e&#95;j) = a&#95;{ji}$ ;

$f(e&#95;j) = \sum&#95;i a&#95;{ij} e&#95;i$ ;

d'où $(f(e&#95;i)&#124;e&#95;j) = a&#95;{ij} = a&#95;{ji} = (f(e&#95;j)&#124;e&#95;i) = (e&#95;i&#124;f(e&#95;j))$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Rappel</span>

$f$ auto-adjoint $\Leftrightarrow$ la matrice de $f$ ds 1 bon de $E$ est symétrique.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$\forall f \in \mathcal{L}(E)$, $\det f = \det f&#42;$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

1) d'abord $n = 1$ : <span class="trnote" data-type="inferé" data-page="006recto">${}^tf&#42; = {}^tJ = J&#95;0^{-1}$ ; $f&#42; = J&#95;0^{-1} {}^tJ J&#95;0^{-1}$</span> ;

2) M : $\mathcal{B} = (e&#95;1,\dots,e&#95;n)$ bon, $A = \mathrm{Mat}(f,\mathcal{B},\mathcal{B})$, $\mathrm{Mat}(f&#42;,\mathcal{B},\mathcal{B}) = {}^tA$ ;

dim : $\mathcal{B} = (e&#95;1,\dots,e&#95;n)$ base de $E$, $A = \mathrm{Mat}(f,\mathcal{B},\mathcal{B})$, $B = \mathrm{Mat}(f&#42;,\mathcal{B},\mathcal{B})$ ;

$\det f = \det A$, $\det f&#42; = \det {}^tA = \det A$.

</div>


<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

$\mathrm{Ker} f&#42; = (\mathrm{Im} f)^\perp$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$x \in \mathrm{Ker} f&#42; \Leftrightarrow \forall y \in E$, $(f(y)&#124;x) = (y&#124;f&#42;(x)) = 0 \Leftrightarrow \forall y \in E$, $(x&#124;f(y)) = 0 \Leftrightarrow x \in (\mathrm{Im} f)^\perp$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$\mathrm{Im} f&#42; = (\mathrm{Ker} f)^\perp$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

On a <span class="trnote" data-type="inferé" data-page="006verso">$\mathrm{Im} f&#42; \subset (\mathrm{Ker} f)^\perp$</span> : $&#92;&#124;f&#42;(x)&#92;&#124; = 0$ ; $(0&#124;x) = (f&#42;(x)&#124;x) = (f&#42;(x)&#124;f&#42;(x)) = 0$ $\forall x$ ; $f&#42;(x) = 0 \Leftrightarrow x \in \mathrm{Ker} f&#42;$.

</div>

## V. Groupe orthogonal d'un e.e.

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

On désigne (E ece) par $O(E)$ l'ens. des automorphismes de $E$ tq $\forall x \in E$, $&#92;&#124;f(x)&#92;&#124; = &#92;&#124;x&#92;&#124;$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

$O(E)$ est un ss-g de $GL(E)$ et est appelé **groupe orthogonal** de $E$ ;

tout elt de $O(E)$ — automorphisme orthogonal — est isométrie de $E$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

1) $O(E)$ non vide car $\mathrm{id} \in O(E)$ ;

de plus $\forall f,g \in O(E)$, $&#92;&#124;f \circ g^{-1}(x)&#92;&#124; = &#92;&#124;g^{-1}(x)&#92;&#124; = &#92;&#124;x&#92;&#124; = &#92;&#124;x&#92;&#124;$ ;

d'où $O(E)$ sous-groupe de $GL(E)$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Soit $E$ ece, $f \in \mathcal{L}(E)$ ; alors $f \in O(E) \Leftrightarrow (f(x)&#124;f(y)) = (x&#124;y)$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

(CS évident) si $f \in O(E)$ :

$(f(x)&#124;f(y)) = \frac{1}{2}\big(&#92;&#124;f(x)+f(y)&#92;&#124;^2 - &#92;&#124;f(x)&#92;&#124;^2 - &#92;&#124;f(y)&#92;&#124;^2\big) = \frac{1}{2}\big(&#92;&#124;f(x+y)&#92;&#124;^2 - &#92;&#124;f(x)&#92;&#124;^2 - &#92;&#124;f(y)&#92;&#124;^2\big) = \frac{1}{2}\big(&#92;&#124;x+y&#92;&#124;^2 - &#92;&#124;x&#92;&#124;^2 - &#92;&#124;y&#92;&#124;^2\big) = (x&#124;y)$.

</div>


<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

$f \in \mathcal{L}(E)$, alors $f \in O(E)$ ssi :

- $f \in GL(E)$ ;
- et $f^{-1} = f&#42;$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

si $f \in O(E) \Rightarrow f \in GL(E)$ ;

$(x&#124;y) = (f(x)&#124;f(y)) = (x&#124;f&#42;(f(y))) = (x&#124;f&#42;f(y))$ ;

d'où $f&#42; \circ f = \mathrm{id}$ (si $f$ bijective et $\dim E = n$) ;

et $f \in GL(E)$ ; d'où $f&#42; = f^{-1}$ ;

et $(f(x)&#124;f(y)) = (x&#124;f&#42;f(y)) = (x&#124;y)$ $\forall (x,y) \in E^2$ ;

$&#92;&#124;f(x)&#92;&#124;^2 = (f(x)&#124;f(x)) = (x&#124;f&#42;f(x)) = (x&#124;x) = &#92;&#124;x&#92;&#124;^2$.

</div>

### Représentation matricielle

$E$ ece : $f \in O(E) \Leftrightarrow \mathcal{B} = (e&#95;1,\dots,e&#95;n)$ bon ; $\Pi = \mathrm{Mat}(f,\mathcal{B},\mathcal{B})$ ; $\Pi' = \mathrm{Mat}(f^{-1},\mathcal{B},\mathcal{B})$ ; alors $\Pi^t\Pi = I = {}^t\Pi\Pi$ ;

$$
O_n(\mathbb{R}) = \{ A \in \mathcal{M}_n(\mathbb{R}) \mid A^tA = {}^tAA = I \}
$$

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$O&#95;n(\mathbb{R})$ sous-groupe de $GL&#95;n(\mathbb{R})$, c'est le groupe des matrices orthogonales d'ordre $n$ (resp. de degré $n$).

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

1) d'abord sur les matrices ;

2) $\varphi : O(E) \to GL&#95;n(\mathbb{R})$ isomorphisme de groupe ; $\varphi(O(E)) = O&#95;n(\mathbb{R})$ est un sous-groupe de $GL&#95;n(\mathbb{R})$ ;

Seule matrice de $O&#95;n(\mathbb{R})$ est orthogonale.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

L'image d'1 bon par une isométrie est 1 bon.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

si $f \in O(E)$ ; si $(e&#95;1,\dots,e&#95;n)$ bon et $(f(e&#95;i)&#124;f(e&#95;j)) = (e&#95;i&#124;e&#95;j) = \delta&#95;{ij}$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

$f \in GL(E)$ : $x \mapsto f(x)$ envoie une bon sur une bon, alors $f \in O(E)$.

</div>


<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Soit $E$ ece, $\mathcal{B} = (e&#95;1,\dots,e&#95;n)$ bon de $E$, $\varphi \in \mathcal{L}(E)$ ; on pose $\mathcal{B}' = (\varphi(e&#95;1),\dots,\varphi(e&#95;n))$ ; alors $\varphi \in O(E) \Leftrightarrow \mathcal{B}'$ bon.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

1) CN donc $\varphi \in GL(E)$, et alors $\mathcal{B}'$ base de $E$ ;

2) CS : $\varphi \in \mathcal{L}(E)$ tq $(\varphi(e&#95;1),\dots,\varphi(e&#95;n))$ bon, dc $\varphi$ bij ;

$x = \sum x&#95;k e&#95;k$ ; $\varphi(x) = \sum x&#95;k \varphi(e&#95;k)$ ;

$(\varphi(x)&#124;\varphi(x)) = &#92;&#124;\varphi(x)&#92;&#124;^2 = \sum x&#95;k^2$ ;

$(x&#124;x) = \sum x&#95;k^2$ ;

donc $\varphi \in O(E)$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Rappel</span>

La matrice d'une isométrie de $E$ ds une bon est une matrice orthogonale. ($O(E) \simeq O&#95;n(\mathbb{R})$)

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

$A \in \mathcal{M}&#95;n(\mathbb{R})$ ; $\forall i \in [&#92;&#33;[1,n]&#92;&#33;]$, $C&#95;i(A) = {}^t(\text{i-ème colonne de } A) \in \mathcal{M}&#95;{n,1}(\mathbb{R})$ ; avec $(\cdot&#124;\cdot)$ le ps canonique sur $\mathbb{R}^n$ ;

alors $A \in O&#95;n(\mathbb{R}) \Leftrightarrow \forall (i,j)$, $(C&#95;i(A)&#124;C&#95;j(A)) = \delta&#95;{ij}$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$A \in O&#95;n(\mathbb{R}) \Leftrightarrow A^tA = {}^tAA = I$ ;

Soit $A = (a&#95;{ij})$, ${}^tA = (b&#95;{ij})$ ;

$C = AB$, $c&#95;{ij} = \sum&#95;k a&#95;{ik} b&#95;{kj}$ ;

$C = BA$, $c&#95;{ij} = \sum&#95;k b&#95;{ik} a&#95;{kj} = (C&#95;i(A)&#124;C&#95;j(A))$ ;

si $c&#95;{ij} = \delta&#95;{ij}$ (CN) ; si $(C&#95;i(A)&#124;C&#95;j(A)) = \delta&#95;{ij}$ ; $DA = {}^tAA = I$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Corollaire</span>

$A \in \mathcal{M}&#95;n(\mathbb{R})$ alors $A \in O&#95;n(\mathbb{R})$ ssi $(C&#95;1(A),\dots,C&#95;n(A))$ bon de $\mathbb{R}^n$ pour le $(\cdot&#124;\cdot)$ canonique.

</div>

### Introduction matricielle. $(f(x)&#124;y) = (x&#124;f&#42;(y))$

$\mathcal{B} = (e&#95;1,\dots,e&#95;n)$ bon ;

$x = \sum x&#95;k e&#95;k$, $X = (x&#95;1,\dots,x&#95;n)^t \in \mathbb{R}^n$ ;

$y = \sum y&#95;k e&#95;k$, $Y = (y&#95;1,\dots,y&#95;n)^t \in \mathbb{R}^n$ ;

$A = \mathrm{Mat}(f,\mathcal{B},\mathcal{B})$, ${}^tA = \mathrm{Mat}(f&#42;,\mathcal{B},\mathcal{B})$ ;

$(AX&#124;Y) = (X&#124;{}^tAY)$ ; ${}^t(AX)Y = {}^tX({}^tAY)$ ;

la matrice de $(\cdot&#124;\cdot)$ est $I$ dans une bon ;

d'où $(x&#124;f(y)) = {}^tX AY$.


$$
{}^tX AY = (X|{}^tAY) = (AX|Y)
$$

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

$SO(E) = &#92;&#123; f \in O(E) \mid \det f = 1 &#92;&#125;$ : le **spécial orthogonal** de $E$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Rappel</span>

$O&#95;n(\mathbb{R}) = &#92;&#123; A \in \mathcal{M}&#95;n(\mathbb{R}) \mid \forall X \in \mathcal{M}&#95;{n,1}(\mathbb{R}), &#92;&#124;AX&#92;&#124; = &#92;&#124;X&#92;&#124; &#92;&#125;$ $= &#92;&#123; A \in \mathcal{M}&#95;n(\mathbb{R}) \mid \forall X,Y \in \mathcal{M}&#95;{n,1}(\mathbb{R}), (AX&#124;AY) = (X&#124;Y) &#92;&#125;$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$f \in O(E)$ alors $\det f = \pm 1$ (car $f^{-1} = f&#42;$).

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

on a $f&#42; \circ f = \mathrm{id}$ ; d'où $\det(f&#42; \circ f) = \det \mathrm{id} = 1 = (\det f)^2$ ; d'où $\det f = \pm 1$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$SO(E)$ est un ss-groupe de $O(E)$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Soit $\varphi : O(E) \to &#92;&#123;-1,1&#92;&#125;$, $f \mapsto \det f$ ;

$\varphi(f \circ g) = \varphi(f)\varphi(g)$ ;

d'où $SO(E) = &#92;&#123; f \in O(E) \mid \det f = 1&#92;&#125; = \varphi^{-1}(&#92;&#123;1&#92;&#125;)$ ;

isomorphisme (produit direct) ;

Rappel : $\varphi$ morphisme surjectif ;

on construit $f$ tq $\det f = -1$ : $\mathcal{B} = (e&#95;1,\dots,e&#95;n)$ bon, $f(e&#95;i) = e&#95;i$, $i < n$ et $f(e&#95;n) = -e&#95;n$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$SO&#95;n(\mathbb{R})$ ss-gr du groupe des matrices $+$ (orthogonales).

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

un isomorphisme de type de $O(E)$ sur $O&#95;n(\mathbb{R})$.

</div>

## VI. Réduction des endomorphismes symétriques

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

Soit $f \in \mathcal{L}(E)$, $f$ symétrique. Alors $\exists \mathcal{B}$ bon de $E$ tq $\mathrm{Mat}(f,\mathcal{B}) \in \mathcal{D}&#95;n(\mathbb{R})$ et $f$ est diagonalisable dans une bon de vecteurs propres.

</div>


<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Lemme 1</span>

$E$ ece, $f \in \mathcal{L}(E)$, $F$ ss-e de $E$, $f$-stable. Alors $F^\perp$ est $f&#42;$-stable.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration du lemme 1</span>

Soit $x \in F^\perp$ ; soit $y \in F^\perp$ tq $x = f&#42;(y)$ ; soit $z \in F$ :

$(x&#124;z) = (f&#42;(y)&#124;z) = (y&#124;f(z)) = (y&#124;w)$, $w \in F$ (car $F$ est $f$-stable) $= 0$ ;

d'où $x \in F^\perp$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Conséquence</span>

si $f$ symétrique, $f(F) \subset F \Rightarrow f&#42;(F^\perp) = F^\perp$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Lemme 2</span>

Tout endo symétrique a au moins une valeur propre réelle.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration du lemme 2</span>

$A = \mathrm{Mat}(f,(e&#95;1,\dots,e&#95;n))$, $\mathcal{B}$ bon de $E$ ; alors $A = \mathrm{Mat}(f,\mathcal{B},\mathcal{B}) \in \mathcal{S}&#95;n(\mathbb{R})$ ;

il suffit de mq $A$ a au moins 1 valeur propre réelle ;

$\exists \lambda$ valeur propre de $A$ ds $\mathbb{C}$, $X \neq 0$, $X \in \mathbb{C}^n$, vect propre associé à $\lambda$ ; $AX = \lambda X$ ;

$\bar{X} = (\bar{x}&#95;1,\dots,\bar{x}&#95;n)^t$, ${}^t\bar{X}$ est le transconjugué ;

$\bar{A}\bar{X} = \overline{AX} = \bar{\lambda}\bar{X}$ ;

on multiplie à gauche par ${}^t\bar{X}$ : ${}^t\bar{X}A\bar{X} = \bar{\lambda} {}^t\bar{X}\bar{X}$ ; ${}^t\bar{X}AX = \lambda \sum &#124;x&#95;i&#124;^2$ ;

comme $X \neq 0$, $\lambda \sum &#124;x&#95;i&#124;^2 = {}^t\bar{X}AX \in \mathbb{R}$ ; d'où $\lambda \in \mathbb{R}$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Cas</span>

$A \in \mathcal{S}&#95;n(\mathbb{R})$ mq $Sp(A) \subset \mathbb{R}$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration du théorème (récurrence sur dim E)</span>

$n = 1$ : $f(x) = \lambda x \Rightarrow &#92;&#123;\lambda&#92;&#125; = Sp(f)$ ;

$\pi(k)$ : $E$ ece dim $k$, alors $\exists$ bon de vect propres de $f$ ; $f \in \mathcal{L}(E)$ sym ;

$\pi(1)$ : ok.

$\pi(k) \Rightarrow \pi(k+1)$ : $E$ ece dim $n+1$ ;

d'après le lemme 2, $\exists \lambda$ valeur propre de $f$, $\lambda \in \mathbb{R}$, de vecteur propre $w$ ; $f(w) = \lambda w$ ;

$e&#95;1 = w/&#92;&#124;w&#92;&#124;$ ; $f(e&#95;1) = \lambda e&#95;1$ ; $F = \mathrm{Vect}(e&#95;1)$ ;

on a $E = F \oplus F^\perp$ ;

d'après le lemme 1, $F^\perp$ est $f$-stable : $f&#124;&#95;{F^\perp} \in \mathcal{L}(F^\perp)$ ;

$f&#124;&#95;{F^\perp}$ symétrique : $(f(x)&#124;y) = (f&#42;(x)&#124;y) = (x&#124;f(y))$ $\forall x,y \in F^\perp$ ;

d'après $\pi(k)$ : $(e&#95;2,\dots,e&#95;n)$ bon de vect. propres ;

donc $(e&#95;1, e&#95;2,\dots,e&#95;n)$ base de vect. propres de $f$ ;

<span class="trnote" data-type="inferé" data-page="008verso">$A = \mathrm{Mat}(f,(e&#95;1,e&#95;2,\dots,e&#95;n)) \in \mathcal{D}&#95;n(\mathbb{R})$</span>.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Rappel</span>

On diagonalise $f$ en diagonalisant dans le groupe orthogonal.

</div>


## VII. Réponse matricielle

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème (en fait, corollaire)</span>

Soit $A\in S_n(\mathbb{R})$ symétrique réelle. Alors :

1. toutes les valeurs propres de $A$ sont réelles ;
2. $A$ est diagonalisable au moyen d'une matrice de $O_n(\mathbb{R})$, i.e. $\exists \Delta\in D_n(\mathbb{R}) \mid A=P\Delta&#92;&#44;{}^tP$ avec $P\in O_n(\mathbb{R})$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

$P$ est la matrice de passage de la base canonique de $\mathbb{R}^n$ vers une base orthonormée de vecteurs propres de $A$ (dans la notion de changement de base, $\mathbb{R}^n$ est muni du produit scalaire canonique) ; les coefficients diagonaux de $\Delta$ sont (toutes) les valeurs propres de $A$.

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

<span class="trnote" data-type="inferé" data-page="009recto" data-note="coefficient en bas à droite peu lisible">
$$
A=\begin{pmatrix}\cos\theta & 1\\ 1 & \sin\theta\end{pmatrix}\in S_2(\mathbb{R})
$$
</span>

$$
P_A(\lambda)=\lambda^2-2\lambda+1=(\lambda-1)^2
$$

$AX=\lambda X$ donne

$$
\begin{cases} x+y=x\\ -x+(1-\lambda)y=y\end{cases}\qquad(\lambda=1)
$$

et $\dim V(1)=1<2$.

</div>

## VIII. Matrices symétriques positives, définies positives, négatives, définies négatives

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

On a vu que si $E$ est un $\mathbb{R}$-e.v. de dimension $n$, alors $S(E)$ est isomorphe à $S_n(\mathbb{R})$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

Soit $A\in S_n(\mathbb{R})$. On appelle **forme quadratique associée à $A$**, notée $q_A$ :

$$
q_A:\mathbb{R}^n\to\mathbb{R},\qquad X\mapsto {}^tXAX
$$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

Cela vient du fait que si $A\in S_n(\mathbb{R})$ et $q\in Q(E)$, la matrice de $q_A$ dans la base canonique de $\mathbb{R}^n$ est $A$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

Soit $A\in S_n(\mathbb{R})$. On dit que $A$ est :

- **positive** ssi $q_A\geq 0$, i.e. $\forall X\in\mathbb{R}^n,\ {}^tXAX\geq 0$ ;
- **négative** ssi $q_A\leq 0$, i.e. $\forall X\in\mathbb{R}^n,\ {}^tXAX\leq 0$ ;
- **définie positive** ssi $q_A>0$, i.e. $\forall X\in\mathbb{R}^n\setminus &#92;&#123;0&#92;&#125;,\ {}^tXAX>0$ ;
- **définie négative** ssi $q_A<0$, i.e. $\forall X\in\mathbb{R}^n\setminus &#92;&#123;0&#92;&#125;,\ {}^tXAX<0$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Rappel</span>

Soit $A\in S_n(\mathbb{R})$ : $A$ positive (resp. déf. pos.) ssi $-A$ est négative (resp. déf. nég.).

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Soit $A\in S_n(\mathbb{R})$, de valeurs propres $\lambda_1,\dots,\lambda_n$. Si $A$ est positive (resp. définie positive), alors $\forall i\in[[1,n]],\ \lambda_i\geq 0$ (resp. $>0$).

</div>


<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration (suite de la propriété précédente)</span>

$\forall X\in\mathbb{R}^n,\ {}^tXAX\geq 0$ ; en particulier, $\forall (i,j)\in[[1,n]]^2,\ {}^te_iAe_j=a&#95;{ij}$, donc ${}^te_iAe_i=a&#95;{ii}\geq 0$. D'où : $A$ déf. pos. $\Rightarrow a&#95;{ii}\geq 0$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Soit $A\in S_n(\mathbb{R})$. Alors :

- $A$ déf. pos. <span class="trnote" data-type="corrigé" data-page="009verso" data-note="scan 009verso : « A déf pos ⇔ sp A ⊂ ℝ₊* » (⇔ et non ⇒)">$\Leftrightarrow \mathrm{sp} A\subset\mathbb{R}&#95;+&#42;$</span> ;
- <span class="trnote" data-type="corrigé" data-page="009verso" data-note="scan 009verso : 2ᵉ ligne « A pos ⇔ sp A ⊂ ℝ₊ » (et non « déf. nég. ⇔ ℝ₋* »)">$A$ pos. $\Leftrightarrow \mathrm{sp} A\subset\mathbb{R}&#95;+$</span>.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

1) Si $A$ est symétrique réelle, $\mathrm{sp} A\subset\mathbb{R}$. Soit $\lambda\in\mathrm{sp} A$ et $AX=\lambda X$ avec $X\neq 0$ : ${}^tXAX=\lambda&#92;&#44;{}^tXX$, d'où $\lambda\geq 0$ (car ${}^tXX>0$), et $>0$ si $X\neq 0$.

2) C.S. : $A$ est diagonalisable car $A\in S_n(\mathbb{R})$ :

$$
A=P\Delta\,{}^tP,\qquad \Delta=\begin{pmatrix}\lambda_1&&0\\&\ddots&\\0&&\lambda_n\end{pmatrix},\qquad P\in O_n(\mathbb{R})
$$

Alors, pour $X\neq 0$ :

$$
{}^tXAX=(X|AX)=(X|P\Delta\,{}^tPX)=({}^tPX|\Delta\,{}^tPX)
$$

En posant $Y={}^tPX\neq 0$ (car $X\neq 0$ et $P$ inversible) :

$$
(Y|\Delta Y)=\sum_{i=1}^n \lambda_i y_i^2>0
$$

</div>

### Exercice théorique à connaître

<ol class="enonces">
<li>Soit $H$ une matrice symétrique réelle définie positive. Montrer qu'il existe une unique $A\in S_n(\mathbb{R})$ définie positive telle que $A^2=H$.</li>
</ol>


<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Prolongement</span>

Si $H\in S_n(\mathbb{R})$ est positive, alors il existe une unique $A\in S_n^+(\mathbb{R})$ telle que $H=A^2$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème de Cholesky (hp)</span>

Si $A\in S_n(\mathbb{R})$ est définie positive, alors il existe une unique $T\in\mathcal{T}&#95;n^+(\mathbb{R})$ (triangulaire supérieure, à diagonale $>0$) telle que $A={}^tT&#92;&#44;T$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Rappel</span>

$A\in S_n(\mathbb{R})$ est déf. pos. $\Leftrightarrow$ $(x,y)\mapsto (x&#124;y)&#95;A={}^tXAY=(x&#124;Ay)$ est un produit scalaire sur $\mathbb{R}^n$ :

- $b$ symétrique : $b(x,y)=(x&#124;Ay)=({}^tAx&#124;y)=(Ax&#124;y)=(y&#124;Ax)$ ;
- $b$ bilinéaire : $(x&#124;A(y+\mu z))=(x&#124;Ay)+\mu(x&#124;Az)$ ;
- symétrie : $(x&#124;x)=(x&#124;Ax)={}^tXAX\geq 0$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration (début)</span>

On munit $(e_1,\dots,e_n)$ (base canonique de $\mathbb{R}^n$) ; $G_A=((e_i&#124;e_j)&#95;A)$ est la matrice du produit scalaire. On orthonormalise la base canonique pour $(\bullet&#124;\bullet)&#95;A$, i.e. on cherche $(e_i&#124;e_j)&#95;A=\delta&#95;{ij}$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque (note en marge)</span>

**TT** : la trace de la matrice du produit scalaire dans une base orthonormée est l'identité.

</div>


<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration de Cholesky (suite : explications)</span>

Soit $T$ la matrice de passage de $(e_1,\dots,e_n)$ vers la base orthonormalisée. Relation entre $A$, $T$, $I$ :

$$
{}^tTAT=I,\qquad A=({}^tT)^{-1}T^{-1},\qquad A={}^tT\,T\ \ (T\text{ triangulaire supérieure})
$$

Il s'agit de montrer que $t&#95;{ii}>0$ : on a $e_i=\dots+\sum&#95;{k>i}t&#95;{ki}e_k$ et $(e_i&#124;e_j)&#95;A=t&#95;{ii}(e_i&#124;e_j)>0$, d'où $t&#95;{ii}>0$. Pour $T^{-1}$ : $t&#95;{ii}'=\dfrac{1}{t&#95;{ii}}>0$.

Unicité : si ${}^tTT={}^tT'T'$ avec $T,T'\in\mathcal{T}&#95;n^+(\mathbb{R})$, alors ${}^tT^{-1}{}^tT'=T'T^{-1}=\Delta\in D_n(\mathbb{R})$ (matrice diagonale), donc $t&#95;{ii}'=t&#95;{ii}$ pour tout $i$, d'où $T=T'$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque (notes en marge)</span>

<span class="trnote" data-type="illisible" data-page="010verso">Les colonnes de la matrice triangulaire … sont les valeurs propres de la matrice triangulaire ; les valeurs propres de $({}^tT)^{-1}$ sont les inverses de celles de $T^{-1}$.</span>

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Si $A\in GL_n(\mathbb{R})$, alors ${}^tAA$ (ou $A{}^tA$) est symétrique définie positive.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Posons $S={}^tAA$. Alors ${}^tS=S$. Soit $X\in\mathbb{R}^n$, $X\neq 0$ :

$$
{}^tXSX={}^tX{}^tAAX=(AX|AX)=||AX||^2>0
$$

car $X\neq 0$ et $A$ inversible.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

Si $A\in S_n(\mathbb{R})$, alors ${}^tAA\in S_n^+(\mathbb{R})$.

</div>

### Exercices théoriques

<ol class="enonces">
<li>Soit $A\in GL_n(\mathbb{R})$. Montrer qu'il existe un unique couple $(O,S)\in O_n(\mathbb{R})\times S_n^+(\mathbb{R})$ tel que $A=OS$.</li>
<li>Soit $A\in GL_n(\mathbb{R})$. Montrer qu'il existe un unique couple $(O,T)\in O_n(\mathbb{R})\times\mathcal{T}&#95;n^+(\mathbb{R})$ avec les $t&#95;{ii}>0$ tel que $A=OT$.</li>
</ol>


<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Lemme</span>

Toute matrice $A\in O_n(\mathbb{R})\cap\mathcal{T}&#95;n^+(\mathbb{R})$ avec $\forall i,\ a&#95;{ii}>0$ vérifie $A=I$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Écrivons $A=(C_1(A)&#124;\dots&#124;C_n(A))$ ; comme $A\in O_n(\mathbb{R})$, $(C_i(A)&#124;C_j(A))=\delta&#95;{ij}$. Montrons par récurrence $\Pi(h)$ : $\forall i\in[[1,h]],\ C_i(A)=e_i$.

Initialisation ($h=1$) : $C_1(A)=(a&#95;{11},0,\dots,0)$, et $&#124;&#124;C_1(A)&#124;&#124;^2=a&#95;{11}^2=1$ avec $a&#95;{11}>0$, donc $a&#95;{11}=1$.

Hérédité $\Pi(h)\Rightarrow\Pi(h+1)$ : $C&#95;{h+1}(A)=(a&#95;{1,h+1},\dots,a&#95;{h+1,h+1},0,\dots,0)$ et $&#124;&#124;C&#95;{h+1}(A)&#124;&#124;^2=a&#95;{h+1,h+1}^2=1$ avec $a&#95;{h+1,h+1}>0$, donc $a&#95;{h+1,h+1}=1$.

</div>


<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété (critère de Sylvester)</span>

Soit $A\in S_n(\mathbb{R})$ définie positive. Alors $\forall k\in[[1,n]]$, la matrice $A_k=(a&#95;{ij})&#95;{1\leq i,j\leq k}\in M_k(\mathbb{R})$ est symétrique définie positive, et $\det A_k>0$. La réciproque est vraie.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Soit $k\in[[1,n]]$, $X\in\mathbb{R}^k$ avec $X\neq 0$. Posons $\widetilde X=\begin{pmatrix}X\\0\end{pmatrix}\in\mathbb{R}^n$, $\widetilde X\neq 0$ :

$$
{}^t\widetilde X A\widetilde X=({}^tX,0)\begin{pmatrix}A_k&B\\{}^tB&0\end{pmatrix}\begin{pmatrix}X\\0\end{pmatrix}={}^tXA_kX>0
$$

(car $A$ déf. pos.), d'où ${}^tXA_kX>0$ : $A_k$ est déf. pos., donc $\det A_k>0$ (valeurs propres strictement positives).

</div>

## IX. Projection sur un s.e.v.

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

$E$ e.e.v., $F$ s.e.v. de $E$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Soit $E$ un e.e.v. et $F$ un s.e.v. de $E$. Alors $\forall x\in E,\ \exists! \hat y\in F$ tel que $&#124;&#124;x-\hat y&#124;&#124;=\min&#95;{y\in F}&#124;&#124;x-y&#124;&#124;$. Ce $\hat y$ est appelé la **projection de $x$ sur $F$**.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Soit $(e_1,\dots,e_p)$ une base orthonormée de $F$ et $\hat y=\sum&#95;{i=1}^p y_i e_i$. Alors :

$$
||x-\hat y||^2=||x||^2-2\sum_{i=1}^p y_i(x|e_i)+\sum_{i=1}^p y_i^2=||x||^2+\sum_{i=1}^p\bigl(y_i-(x|e_i)\bigr)^2-\sum_{i=1}^p (x|e_i)^2
$$

Le minimum est atteint pour $y_i=(x&#124;e_i)$, d'où :

$$
\hat y=\sum_{i=1}^p (x|e_i)e_i
$$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque (unicité)</span>

On a $E=F\oplus F^\perp$. Avec $(e_1,\dots,e_p)$ bon de $F$ et $(e&#95;{p+1},\dots,e_n)$ bon de $F^\perp$ : $x=\sum&#95;{i=1}^n x_i e_i$ avec $x_i=(x&#124;e_i)$, et pour $y=\sum&#95;{i=1}^p y_i e_i\in F$ :

$$
||x-y||^2=\sum_{i=1}^p (x_i-y_i)^2+\sum_{i=p+1}^n x_i^2
$$

</div>


<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

Soit $E$ un e.e.v. et $F$ un s.e.v. de $E$. Alors :

1. l'élément $\hat y\in F$ (projection de $x$ sur $F$) vérifie $(x-\hat y)\in F^\perp$ ;
2. si $\tilde y\in F$ vérifie $(x-\tilde y)\perp F$, alors $\tilde y=\hat y$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

On a $&#124;&#124;x-\hat y&#124;&#124;\leq &#124;&#124;x-y&#124;&#124;$ pour tout $y\in F$. De plus, pour tout $i$, $(x-\hat y&#124;e_i)=0$, d'où $x-\hat y\in F^\perp$. Alors $\hat y-\tilde y=\hat y-x+x-\tilde y\in F^\perp$ (car $\hat y-x\in F^\perp$ et $x-\tilde y\in F^\perp$) et $\hat y-\tilde y\in F$ (car $\hat y,\tilde y\in F$), donc $\hat y-\tilde y=0$, i.e. $\tilde y=\hat y$.

</div>

## X. Projecteurs orthogonaux et symétriques orthogonaux

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

Soit $E$ un e.e.v., $F$ et $G$ deux s.e.v. tels que $E=F\oplus G$. Soit $p\in\mathcal{L}(E)$ la projection sur $F$ parallèlement à $G$ ($x\mapsto x_F$). Alors $p$ est symétrique ssi $G=F^\perp$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration ($p$ = projecteur orthogonal)</span>

1) Si $p$ est un projecteur symétrique, $p=p^&#42;$ : $\forall (x,y)\in E^2,\ (p(x)&#124;y)=(x&#124;p^&#42;(y))=(x&#124;p(y))$.

Soit $(x,y)\in E^2$, avec $x=x_F+x&#95;{F^\perp}$ et $y=y_F+y&#95;{F^\perp}$ :

$$
(p(x)|y)=(x_F|y_F+y_{F^\perp})=(x_F|y_F)=(x_F+x_{F^\perp}|y_F)=(x|p(y))
$$

Donc $(p(x)&#124;y)=(x&#124;p(y))$ pour tout $(x,y)$, i.e. $p=p^{&#42;&#42;}=p^&#42;$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

Soit $E$ un e.e.v. On appelle **symétrie** tout $s\in\mathcal{L}(E)$ tel que $s^2=\mathrm{Id}$.

</div>


<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

Soit $s$ une symétrie symétrique sur $E$. Alors :

$$
E=\ker(s-\mathrm{Id})\oplus\ker(s+\mathrm{Id})
$$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$P(X)=X^2-1$ est scindé à racines simples $1$ et $-1$, et $P(s)=0$ ; donc $E=\ker(s-\mathrm{Id})\oplus\ker(s+\mathrm{Id})$. De plus, $s$ étant symétrique, $\ker(s-\mathrm{Id})\perp\ker(s+\mathrm{Id})$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Soit $E$ un e.e.v. et $p$ un projecteur. Alors $S=2p-\mathrm{Id}$ est une symétrie.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$S^2=(2p-\mathrm{Id})^2=4p^2-4p+\mathrm{Id}=\mathrm{Id}$ (car $p^2=p$).

Réc. : si $s$ est symétrique, alors $\frac12(\mathrm{Id}+s)$ est un projecteur. Réciproquement, si $E=F\oplus G$ et $s$ est la symétrie d'hyperplan $F$ et de direction $G$ ($x=x_F\mapsto 2x_F-x$), les projecteurs associés à $s$ sont :

$$
p:x\mapsto \tfrac12(x+s(x)),\qquad q:x\mapsto \tfrac12(x-s(x))
$$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Cas particulier</span>

Si $E=F\oplus F^\perp$, l'application $x=x_F+x&#95;{F^\perp}\mapsto 2x_F-x&#95;{F^\perp}$ est la **symétrie orthogonale par rapport à $F$**.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

On appelle **réflexion** toute symétrie orthogonale par rapport à un hyperplan.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

Soit $E$ un e.e.v. Toute isométrie de $E$ est produit de réflexions.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

Soit $E$ un e.e.v. et $s$ une symétrie (i.e. $s\in\mathcal{L}(E)$, $s^2=\mathrm{Id}$). Alors $s$ est une symétrie orthogonale ssi $s\in O(E)$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

1) C.N. : soit $F$ un s.e.v. de $E$, $E=F\oplus F^\perp$, et $s:E\to E$ définie par $x=x_F+x&#95;{F^\perp}\mapsto 2x_F-x&#95;{F^\perp}$. Alors :

$$
||s(x)||^2=||x_F||^2+||x_{F^\perp}||^2=||x||^2
$$

donc $s\in O(E)$.

2) Réciproque : si $s\in O(E)$, montrons que $G=F^\perp$ : pour $x=x_F+x_G$, on a $s(x)=x_F-x_G$.

</div>


<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration (suite)</span>

Pour $(x,y)\in F\times G$ tel que $&#92;&#124;&#124;x+y&#124;&#124;=&#124;&#124;x-y&#124;&#124;$ :

$$
\begin{aligned}
||x+y||^2 &= ||x-y||^2\\
||x||^2+||y||^2+2(x|y) &= ||x||^2+||y||^2-2(x|y)
\end{aligned}
$$

d'où $(x&#124;y)=0$.

</div>

## XI. Quelques notions sur les matrices de Gram

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

Soit $E$ un e.e.v. et $(x_1,\dots,x_p)\in E^p$. On appelle **matrice de Gram** du système $(x_1,\dots,x_p)$ :

$$
G(x_1,\dots,x_p)=\bigl((x_i|x_j)\bigr)_{(i,j)\in[[1,p]]^2}
$$

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

1. $(x_1,\dots,x_p)$ est libre ssi $G(x_1,\dots,x_p)\in GL_p(\mathbb{R})$ ;
2. $(x_1,\dots,x_p)$ est libre ssi $\det G(x_1,\dots,x_p)>0$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

1) Supposons $G(x_1,\dots,x_p)\notin GL_p(\mathbb{R})$ (C.S. : sens contraposé). Il existe $(\alpha_1,\dots,\alpha_p)\in\mathbb{R}^p\setminus&#92;&#123;0&#92;&#125;$ tel que $(\alpha_1,\dots,\alpha_p)&#92;&#44;G(x_1,\dots,x_p)=0$. Notons $C_i$ la $i$-ème colonne de $G(x_1,\dots,x_p)$ :

$$
C_i=\begin{pmatrix}(x_i|x_1)\\ \vdots\\ (x_i|x_p)\end{pmatrix}
$$

Alors :

$$
\sum_{i=1}^p \alpha_i C_i=\begin{pmatrix}(x_1|\sum_{i=1}^p\alpha_i x_i)\\ \vdots\\ (x_p|\sum_{i=1}^p\alpha_i x_i)\end{pmatrix}=0
$$

donc $\forall j\in[[1,p]],\ (x_j&#124;\sum&#95;{i=1}^p\alpha_i x_i)=0$, d'où $&#92;&#124;&#124;\sum&#95;{i=1}^p\alpha_i x_i&#124;&#124;^2=\sum&#95;{i=1}^p\alpha_i(x_i&#124;\sum_j\alpha_j x_j)=0$, i.e. $\sum&#95;{i=1}^p\alpha_i x_i=0$ avec $(\alpha_1,\dots,\alpha_p)\neq 0$ : le système est non libre.

C.N. : si $\sum&#95;{i=1}^p\alpha_i x_i=0$, alors $\forall j\in[[1,p]],\ \sum&#95;{i=1}^p\alpha_i(x_i&#124;x_j)=0$, i.e. $(\alpha_1,\dots,\alpha_p)&#92;&#44;G(x_1,\dots,x_p)=0$, d'où $G(x_1,\dots,x_p)\notin GL_p(\mathbb{R})$.

2) Si $(x_1,\dots,x_p)$ est libre, $G(x_1,\dots,x_p)\in S_p(\mathbb{R})$ et $G(x_1,\dots,x_p)={}^tP P$ où $P$ est la matrice des coordonnées des $x_i$ dans une base orthonormée : pour $(\alpha_1,\dots,\alpha_p)\neq 0$,

$$
(\alpha_1,\dots,\alpha_p)\,G(x_1,\dots,x_p)\,{}^t(\alpha_1,\dots,\alpha_p)=||\sum_{i=1}^p\alpha_i x_i||^2>0
$$

donc $G(x_1,\dots,x_p)$ est définie positive, d'où $\det G(x_1,\dots,x_p)>0$.

</div>


<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration (fin, autre méthode)</span>

Soit $F=\mathrm{Vect}(x_1,\dots,x_p)$, sous-espace de $E$, muni du produit scalaire induit (noté $(\bullet&#124;\bullet)&#95;F$). Dans une base orthonormée $(e_1,\dots,e_p)$ de $F$, avec $P$ la matrice de passage :

$$
P\,G(x_1,\dots,x_p)\,{}^tP=I={}^tP^{-1}P^{-1}={}^tQQ,\qquad Q=P^{-1}
$$

donc $G(x_1,\dots,x_p)={}^tQQ$ et $\det G(x_1,\dots,x_p)=(\det Q)^2>0$.

</div>

## XII. Opérateur associé à une forme quadratique

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

On a $E$ e.e.v. muni de $(\bullet&#124;\bullet)$. L'application $J:E\to E^&#42;$, $x\mapsto (x&#124;\bullet)$ est un isomorphisme. On se donne $b\in S(E)$ (forme bilinéaire symétrique) et $q$ la forme quadratique associée à $b$ ; on construit $u_q$ par le diagramme :

$$
E\xrightarrow{\ x\mapsto b(x,\bullet)\ }E^*\xrightarrow{\ J^{-1}\ }E
$$

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

On appelle **endomorphisme (ou opérateur) associé à la forme quadratique $q$** <span class="trnote" data-type="corrigé" data-page="013verso" data-note="scan 013verso : « u_q = J⁻¹∘b » (u_q, cohérent avec toute la suite ; ν_q était une coquille)">:</span>

$$
u_q=J^{-1}\circ b
$$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Rappel</span>

$u_q\in\mathcal{L}(E)$ et on a $J\circ u_q=J$ ; pour tout $x\in E$, $(J\circ u_q)(x)=b(x,\bullet)$, et :

$$
\forall (x,y)\in E^2,\quad (u_q(x)|y)=b(x,y)
$$

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

Soit $E$ un e.e.v., $b\in S(E)$ et $q$ la forme quadratique associée à $b$. Alors il existe un unique $u\in\mathcal{L}(E)$ tel que $\forall (x,y)\in E^2,\ (u(x)&#124;y)=b(x,y)$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

**Unicité** : si $(u(x)&#124;y)=(u'(x)&#124;y)=b(x,y)$ pour tout $(x,y)$, alors $((u-u')(x)&#124;y)=0$ pour tout $(x,y)$ ; en prenant $y=(u-u')(x)$, on obtient $(u-u')(x)=0$ pour tout $x\in E$, donc $u-u'=0$, i.e. $u=u'$.

**Existence** : fournie par $u_q$ (avec $J\circ u_q=J$).

**Rq** : $\forall y\in E,\ \exists! v\in E$ tel que $\forall x\in E,\ (v&#124;x)=b(x,y)$.

</div>


<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

L'opérateur $u_q$ est symétrique (i.e. $u_q&#42;=u_q$).

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$$
(u_q(x)|y)=b(x,y)=b(y,x)=(u_q(y)|x)=(x|u_q(y))
$$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Notation</span>

On note $L_s(E)$ l'ensemble des opérateurs symétriques de $E$ (aussi noté $\mathrm{sym}&#92;&#44;\mathcal{L}(E)$).

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

L'application $q\mapsto u_q$ est un isomorphisme d'e.v. de $Q(E)$ vers $L_s(E)$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$\dim Q(E)=\dim L_s(E)=\frac{n(n+1)}{2}$ (avec $n=\dim E$). Si $u_q=0$, alors $\forall (x,y)\in E^2,\ b(x,y)=(u_q(x)&#124;y)=0$, donc $q=0$ : l'application est injective, donc bijective.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

Soit $E$ un e.e.v., $q\in Q(E)$ et $u_q$ l'opérateur symétrique associé à $q$. Alors la matrice de $u_q$ dans une base orthonormée de $E$ est égale à la matrice de $b$ (forme polaire de $q$) relativement à cette base.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Soit $\mathcal{B}=(e_1,\dots,e_n)$ une base orthonormée de $(E,(\bullet&#124;\bullet))$. Pour tout $i\in[[1,n]]$, $u_q(e_i)=\sum&#95;{k=1}^n c&#95;{ki}e_k$, donc :

$$
(u_q(e_i)|e_j)=c_{ji}=b(e_i,e_j)
$$

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

On appelle **vecteur principal** de $q$ tout vecteur propre de $u_q$ ; **sous-espace principal** et **direction principale** de $q$ les sous-espaces propres et directions propres de $u_q$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

Soit $h\in\mathbb{R}$. L'ensemble $&#92;&#123;x\in E \mid q(x)=h&#92;&#125;$ est appelé **hyperquadrique de niveau $h$**.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

Selon $n=\dim E$ : $n=2$ → surface conique ; $n=3$ → surface quadrique ; $n\geq 4$ → hyperquadrique.

</div>

### Écrire l'équation d'une hyperquadrique relativement à une base orthonormée

Soit $S=&#92;&#123;x\in E \mid q(x)=h&#92;&#125;$ avec $h\in\mathbb{R}$. On a $\forall (x,y)\in E^2,\ (u_q(x)&#124;y)=b(x,y)$ où $b$ est la forme polaire de $q$. Comme $u_q$ est symétrique, $u_q$ est diagonalisable dans une base orthonormée $(e_1,\dots,e_n)$ de vecteurs propres de $u_q$, de valeurs propres $\lambda_1,\dots,\lambda_n$.


Avec $x=\sum&#95;{i=1}^n x_i e_i$ et $X$ la matrice colonne des $x_i$ :

$$
q(x)={}^tXAX,\qquad b(e_i,e_j)=(u_q(e_i)|e_j)=(\lambda_i e_i|e_j)=\lambda_i\delta_{ij}
$$

donc :

$$
q(x)=b(x,x)=\sum_{i,j}x_i x_j b(e_i,e_j)=\sum_{i=1}^n \lambda_i x_i^2
$$

et :

$$
S=\Bigl\{x=\sum_{i=1}^n x_i e_i \ \Big|\ \sum_{i=1}^n \lambda_i x_i^2=h\Bigr\}
$$

Cas particulier $n=2$ : dans $\mathbb{R}^2$ muni du produit scalaire canonique, pour $q$ de matrice $A=\begin{pmatrix}a&b\\b&c\end{pmatrix}$ :

$$
q(x,y)=(x,y)\,A\,{}^t(x,y)=(x\ y)\begin{pmatrix}a&b\\b&c\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}
$$

Dans la base orthonormée $(e_1,e_2)$ de vecteurs propres de valeurs propres $\lambda_1,\lambda_2$, l'équation réduite est :

$$
\lambda_1\xi^2+\lambda_2\eta^2=h
$$

### Réduction de 2 formes quadratiques

Soit $E$ un $\mathbb{R}$-e.e.v. de dimension finie, $q_1$ une forme quadratique définie positive et $q_2$ une forme quadratique sur $E$.

**Q** : peut-on trouver une base de $E$ qui soit orthonormée pour $q_1$ et orthogonale pour $q_2$ ?

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

Soit $E$ un $\mathbb{R}$-e.e.v. de dimension finie, $q_1\in Q(E)$ définie positive et $q_2\in Q(E)$. Alors il existe une base de $E$ orthonormée pour $q_1$ et orthogonale pour $q_2$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

On munit $E$ de la structure euclidienne définie par $q_1$ : $b_1$ forme polaire de $q_1$, $(x&#124;y)=b_1(x,y)$ est un produit scalaire sur $E$. Soit $b_2$ la forme bilinéaire symétrique associée à $q_2$ (pour cette structure euclidienne) et $u&#95;{q_2}$ l'opérateur symétrique associé à $q_2$. $u&#95;{q_2}$ est diagonalisable dans une base orthonormée $(e_1,\dots,e_n)$ de vecteurs propres, de valeurs propres $\lambda_1,\dots,\lambda_n$. Cette base est orthonormée pour $q_1$ et orthogonale pour $q_2$, car $b_1(e_i,e_j)=(e_i&#124;e_j)=\delta&#95;{ij}$ et $b_2(e_i,e_j)=\lambda_i\delta&#95;{ij}$.

</div>


## XIII. Racine matricielle

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque (notes en marge)</span>

<span class="trnote" data-type="corrigé" data-page="015recto" data-note="notes rouges relues sur le scan 015recto : A = ᵗPΔP (et non ᵗPP)">Notes en rouge : $A\in S_n(\mathbb{R})$ déf. pos. ; $A={}^tP\Delta P$ ; $\Delta\in D_n(\mathbb{R})$ ; $B={}^tQQ$ ; $P\in GL_n(\mathbb{R})$.</span>

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

Soient $A\in S_n(\mathbb{R})$ définie positive et <span class="trnote" data-type="corrigé" data-page="015recto" data-note="scan 015recto : « B ∈ S_n(ℝ) pos » (et non « quelconque »)">$B\in S_n(\mathbb{R})$ positive</span>. Alors il existe $P\in GL_n(\mathbb{R})$ telle que :

$$
{}^tPAP=I\qquad\text{et}\qquad {}^tPBP=D_n(\mathbb{R})
$$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration (matricielle)</span>

Toute matrice symétrique définie positive est congruente à $I$ : si $A\in S_n(\mathbb{R})$ est déf. pos., $(x,y)\mapsto (x&#124;y)&#95;A={}^tXAY$ est un produit scalaire sur $\mathbb{R}^n$ (base canonique). Donc $A$ est congruente à $I$ : il existe $Q\in GL_n(\mathbb{R})$ telle que ${}^tQAQ=I$.

Posons $B'={}^tQBQ$. Alors $B'$ est symétrique, $B'\in S_n(\mathbb{R})$, donc diagonalisable dans $O_n(\mathbb{R})$ : il existe $U\in O_n(\mathbb{R})$ telle que ${}^tUB'U=\Delta\in D_n(\mathbb{R})$ (relation de similitude).

Posons $P=QU\in GL_n(\mathbb{R})$. Comme $U\in O_n(\mathbb{R})$, $U^{-1}={}^tU$ et ${}^tUU=I$. Alors :

$$
{}^tPAP={}^tU\,{}^tQAQ\,U={}^tU I U=I
$$

et :

$$
{}^tPBP={}^tU\,{}^tQBQ\,U={}^tUB'U=\Delta\in D_n(\mathbb{R})
$$

</div>

<div class="trnote-bloc" data-type="illisible" data-page="015verso" data-note="page 015verso illisible ou quasi vierge (transparence du verso) — non transcrite"></div>


<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration (suite)</span>

$$
A^2=(I-2u\,{}^tu)(I-2u\,{}^tu)=I-4u\,{}^tu+4u({}^tuu){}^tu=I
$$

car ${}^tuu=&#92;&#124;u&#92;&#124;^2=1$. Donc $A$ est symétrique.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque (schéma)</span>

$H=u^\perp$ (droite) et $A(u)=-u$ : $A$ est la matrice de la **réflexion** d'hyperplan $H=u^\perp$.

</div>

### Exercice

<ol class="enonces">
<li>Soient $H,K$ deux matrices symétriques réelles, avec $H$ définie positive et $HK$ nilpotente. Montrer que $K=0$.</li>
</ol>

## XIV. Décomposition d'une isométrie

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

Soit $E$ un e.e.v., $u\in O(E)$ avec $u\neq\mathrm{Id}$, et $v=\dim\ker(u-\mathrm{Id})$. Alors il existe des réflexions $s_1,s_2,\dots,s&#95;{n-v}$ telles que $u=s_1\circ s_2\circ\dots\circ s&#95;{n-v}$, et le nombre de ces réflexions ne peut pas être strictement inférieur à $n-v$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

1) Montrons que le nombre de réflexions ne peut être $<n-v$. Supposons $u=s_1\circ\dots\circ s_k$ ($k$ réflexions), où $s_i$ est la réflexion d'hyperplan $H_i$.

**Lemme** : si $H_1,\dots,H_k$ sont $k$ hyperplans d'un e.e.v. de dimension $n$, alors $\dim(H_1\cap\dots\cap H_k)\geq n-k$.

Démonstration du lemme : chaque hyperplan $H_i$ a une équation $a&#95;{i1}x_1+\dots+a&#95;{in}x_n=0$. Pour $x=\sum x_i e_i$ :

$$
x\in H_1\cap\dots\cap H_k \iff \begin{cases} a_{11}x_1+\dots+a_{1n}x_n=0\\ \vdots\\ a_{k1}x_1+\dots+a_{kn}x_n=0\end{cases} \iff AX=0
$$

avec $A=(a&#95;{ij})\in M&#95;{k,n}(\mathbb{R})$ et $X=({}^t x_i)\in\mathbb{R}^n$ ; comme $\mathrm{rg}A\leq k$, $\dim\ker A\geq n-k$.

</div>

<div class="trnote-bloc" data-type="illisible" data-page="016verso" data-note="page 016verso illisible ou quasi vierge (transparence du verso) — non transcrite"></div>


<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite) : décomposition d'une isométrie en produit de réflexions</span>

<span class="trnote" data-type="illisible" data-page="017recto">… (ligne coupée en haut de page : « … ⊂ Ker(u − Id) ») …</span>

$n-k \subset V$, $k \ge n-\nu$.

**Existence** : démonstration par récurrence descendante sur $\nu$.

- démonstration pour $\nu = n-1$ : $F = \operatorname{Ker}(u - I)$, $u$ restreint à $F$ vaut $\mathrm{Id}$.

  Montrons que $\forall x \perp F$, alors $u(x) = -x$.

  Soit $y \in F$, i.e. $(y&#124;x) = 0$.

  $(u(x)&#124;y) = (u(x)&#124;u(y)) = (x&#124;y) = 0$ (u isométrique) donc $u(x) \perp F$, $\forall x \in F^{\perp}$, <span class="trnote" data-type="inferé" data-page="017recto">$u(x) = \lambda x$</span> (fin de ligne coupée en bord de page)

  et $&#124;&#124;u(x)&#124;&#124; = &#124;\lambda&#124; &#124;&#124;x&#124;&#124; = &#124;&#124;x&#124;&#124;$ ; si $\lambda = 1$ alors $u = I$ ; donc $\lambda = -1$.

  i.e. $u$ = réflexion d'hyperplan $F$.

- $\pi(\nu+1) \ge \pi(\nu)$ : $u$, $F = \operatorname{Ker}(u-I)$, $\dim F = \nu$.

  Prenons $x \in E \setminus F$ (il existe car $\nu < n$). $u(x) - x \neq 0$.

  $z = u(x) - x \neq 0$, $D = \mathbb{R}z$, $D^{\perp} =$ hyperplan $\perp z$.

  $s$ = réflexion d'hyperplan $D^{\perp}$.

  $u(x) = \frac{1}{2}(u(x)-x) + \frac{1}{2}(x+u(x))$

  $(u(x)-x &#124; u(x)+x) = 0$

  $s(u(x)) = \frac{1}{2}(x-u(x)) + \frac{1}{2}(x+u(x)) = x$.

  Soit $v = s \circ u$, $F \oplus \mathbb{R}x \subset \operatorname{Ker}(v-I)$ :

  - $v(x) = x$ ? oui car $s(u(x)) = x$.
  - prenons $y \in F$ : $u(y) = y$, $v(y) = s(u(y)) = s(y)$.

    Montrons que $y \in D^{\perp}$ : $(y&#124;u(x)-x) = (y&#124;u(x)) - (y&#124;x) = (u(y)&#124;u(x)) - (y&#124;x) = 0$.

  Donc $y \in D^{\perp}$ donc $s(y) = y$.

  $\dim \operatorname{Ker}(v-I) \ge \nu+1$, on applique l'hypothèse de récurrence :

  il existe $s_1, \ldots, s_q$, $q$ réflexions, telles que $v = s_1 \circ \ldots \circ s_q$, $q \le n-\nu-1$

  d'où $u = s \circ s_1 \circ \ldots \circ s_q$ et ce nombre ne peut être $< n-\nu$, donc $q = n-\nu$.

</div>

<div class="trnote-bloc" data-type="illisible" data-page="017verso" data-note="page 017verso illisible ou quasi vierge (transparence du verso) — non transcrite"></div>


## XV. Rotation dans un espace vectoriel euclidien de dimension 3

$E$ : espace vectoriel euclidien orienté, dimension 3.

On donne une rotation d'axe $D$, et d'angle de mesure $\theta$. On oriente $D$ en choisissant un vecteur unitaire $\vec{w}$, et on oriente le plan $P = (\mathbb{R}w)^{\perp}$, en choisissant une base orthonormale $(\vec{i}, \vec{j})$ de $P$ de manière à ce que $(\vec{i}, \vec{j}, \vec{w})$ soit une b.o.n. directe de $E$.

La matrice de la rotation $R$ d'axe $D$ et d'angle de mesure $\theta$, est, dans la base $(\vec{i}, \vec{j}, \vec{w})$ :
$$
\begin{pmatrix} \cos\theta & -\sin\theta & 0 \\ \sin\theta & \cos\theta & 0 \\ 0 & 0 & 1 \end{pmatrix}
$$

**Convention et notation** : soit un vecteur unitaire $w \in E$, et $\theta \in ]0, 2\pi[$, alors $[w; \theta]$ représente l'unique rotation de $E$, qui laisse $w$ invariant, et induit, sur $(\mathbb{R}w)^{\perp}$, orienté par $D$, la rotation (plane) d'angle de mesure $\theta$.

Quelques propriétés du produit vectoriel ; décomposition de la rotation.

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$\forall w \in E$, $u_w : E \to E$, $x \mapsto w \wedge x$ est antisymétrique.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$(u_w(x)&#124;y) = (w \wedge x &#124; y) = [w, x, y] = -[x, w, y] = -[w, y, x] = -(w \wedge y &#124; x) = -(x &#124; u_w(y))$

</div>

Matrice de $u_w$ dans une base $(e_1, e_2, e_3)$ :

On suppose que $w = \alpha e_1 + \beta e_2 + \gamma e_3$

on a : $e_1 \wedge e_2 = e_3$, $e_2 \wedge e_3 = e_1$, $e_3 \wedge e_1 = e_2$

ainsi $u_w(e_1) = \beta&#92;&#44; e_2 \wedge e_1 + \gamma&#92;&#44; e_3 \wedge e_1 = +\gamma e_2 - \beta e_3$

$u_w(e_2) = \alpha&#92;&#44; e_1 \wedge e_2 + \gamma&#92;&#44; e_3 \wedge e_2 = \alpha e_3 - \gamma e_1$


D'où $\operatorname{Mat}(u_w, e_1, e_2, e_3) = \begin{pmatrix} 0 & -\gamma & \beta \\ \gamma & 0 & -\alpha \\ -\beta & \alpha & 0 \end{pmatrix}$

Dans le cas où $e_3 = \frac{w}{&#124;&#124;w&#124;&#124;}$ ($w \neq 0$), on a :
$$
\begin{cases} \alpha = 0 \\ \beta = 0 \\ \gamma = ||w|| \end{cases}
$$
et alors la matrice vaut
$$
\begin{pmatrix} 0 & -||w|| & 0 \\ ||w|| & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}
$$

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$E \to \mathcal{A}(E)$, $w \mapsto u_w$ est un isomorphisme (Pourquoi $\dim E = 3$ ?)

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

- dim : si $\dim E = n$, alors $\dim \mathcal{A}(E) = \frac{n(n-1)}{2}$ ; d'où, pour $n = 3$, $\dim E = \dim \mathcal{A}(E) = 3$
- on vérifie que $u_w = 0$ entraîne $w = 0$ : si $u_w = 0$ alors pour une b.o.n. $(e_1, e_2, e_3)$, $w = \lambda e_1 + \mu e_2 + \nu e_3 = 0 \Rightarrow \lambda = \mu = \nu = 0$ <span class="trnote" data-type="illisible" data-page="018verso">… (fin de ligne coupée en bord de page) …</span>

</div>

**Décomposition de $[w; \theta]$ :**

- $w$ unitaire
- $(e_1, e_2, e_3)$ b.o.n. directe
- Invariants : $w = \alpha e_1 + \beta e_2 + \gamma e_3$ : $\mathbb{R}w = D$ (droite dirigée par $w$)
- $P = (\mathbb{R}w)^{\perp} = D^{\perp}$
- $\Pi_D$ : projection sur $D$
- $\Pi_P$ : projection sur $P$
- alors $\Pi_D + \Pi_P = I$ (projecteurs associés, et on sait que $\Pi_D$, $\Pi_P$ sont symétriques)


## XVI. Liste d'équivalence

- <span class="trnote" data-type="corrigé" data-page="019recto" data-note="scan 019recto (liste d'équivalence) : b ∈ O(E)">$b \in O(E)$</span>
- $\Leftrightarrow \forall (x,y) \in E^2$, $(b(x)&#124;b(y)) = (x&#124;y)$
- $\Leftrightarrow$ la matrice de $b$ est orthogonale, et alors $b$ conserve le produit scalaire (elle est bijective, en dimension finie)
- $\Leftrightarrow \forall x \in E$, $&#124;&#124;b(x)&#124;&#124; = &#124;&#124;x&#124;&#124;$
- $\Leftrightarrow$ l'image par $b$ d'une b.o.n. est une b.o.n.
- $\Leftrightarrow \forall (i,j)$, $(b(e_i)&#124;b(e_j)) = \delta&#95;{ij}$
- $\Leftrightarrow \forall i$, $(b(e_i)&#124;b(e_i)) = 1 \Leftrightarrow \forall i$, $&#124;&#124;b(e_i)&#124;&#124; = &#124;&#124;e_i&#124;&#124; = 1$
- $\Leftrightarrow A \in O(n)$
- $\Leftrightarrow {}^{t}A A = I$
- $\Leftrightarrow {}^{t}A A = A {}^{t}A = I$
- $\Leftrightarrow A \in GL&#95;{n}$ et ${}^{t}A = A^{-1}$

<div class="trnote-bloc" data-type="illisible" data-page="019verso" data-note="page 019verso illisible ou quasi vierge (transparence du verso) — non transcrite"></div>


## XVII. Exercices (TD du 07.01.94)

<ol class="enonces">
<li>**Ex 1.** $E$ e.v. de dimension $n$. $u \in \mathcal{O}(E)$ ; $E_u = &#92;&#123; v \in \mathcal{L}(E) \mid$ <span class="trnote" data-type="inferé" data-page="020recto">$vu - uv = 0$</span> $&#92;&#125;$. Trouver $\dim E_u$.</li>
<li>**Ex 2.** Soit $A \in GL&#95;{n}(\mathbb{R})$ ; montrer que $A^{-1} \in \operatorname{Vect}(I, A, \ldots, A^{n-1})$</li>
<li>**Ex 3.** $E$ e.v.e. ; $u \in \mathcal{L}(E)$, antisymétrique ; montrer que $\operatorname{rg} u$ est pair</li>
<li>**Ex 4.** $\alpha \in \mathbb{R}$, $\lim&#95;{n \to +\infty} \begin{pmatrix} 1 & \frac{\alpha}{n} \\ -\frac{\alpha}{n} & 1 \end{pmatrix}^n$</li>
<li>**Ex 5.** Recherche des idéaux bilatères de $\mathcal{M}&#95;{n}(\mathbb{R})$. Hypothèse : si $J$ est un idéal bilatère de $\mathcal{M}&#95;{n}(\mathbb{R})$, non réduit à zéro, et si $A \in J$, $A \neq 0$, alors toute matrice de même rang que $A$ est dans $J$ ; montrer ensuite que toute matrice de rang 1 est dans $J$ ; que peut-on conclure sur $J$ ?</li>
<li>**Ex 6.** Soit $n \ge 3$ un entier impair ; on désigne par $\sigma$ une permutation de $\llbracket 1, n \rrbracket$. Montrer que $\prod&#95;{k=1}^{n}(\sigma(k) - k)$ est pair.</li>
<li>**Ex 7.** (*) $A, B \in \mathcal{M}&#95;{n}(\mathbb{R})$. Montrer : $\exists X \in \mathcal{M}&#95;{n}(\mathbb{R}) \mid AX + XA = B$ ssi pour toute matrice $C$ telle que $AC = -CA$, $\operatorname{tr}(BC) = 0$</li>
<li>**Ex 8.** $E$ e.v.e., $\dim E = n$. $S = &#92;&#123; x \in E \mid &#124;&#124;x&#124;&#124; = 1 &#92;&#125;$ ; $a_1, \ldots, a_p$ vecteurs de $E$. $f : E \to E$, $x \mapsto \sum&#95;{i=1}^{p} (x&#124;a_i) a_i$. On suppose : $\exists k > 0$, $\forall u \in S$, $\sum&#95;{i=1}^{p} (u&#124;a_i)^2 = k$. Montrer que $f$ est une homothétie.</li>
</ol>

<div class="trnote-bloc" data-type="illisible" data-page="020verso" data-note="page 020verso illisible ou quasi vierge (transparence du verso) — non transcrite"></div>


## XVIII. Exercices (à préparer à la maison pour le 7/01/94)

<ol class="enonces">
<li>**Ex 1.** Calculer $I = \int&#95;{0}^{+\infty} \frac{\ln x}{x^2+1} dx$ et $J = \int&#95;{0}^{+\infty} \frac{\ln x}{(x^2+1)^2} dx$</li>
<li>**Ex 2.** Calculer $I = \int&#95;{0}^{+\infty} \ln\left(x + \frac{1}{x}\right) \frac{dx}{x^2+1}$</li>
<li>**Ex 3.** $A \in \mathcal{M}&#95;{2}(\mathbb{R})$ ; on suppose que $A$ a 2 valeurs propres $\alpha \pm i\beta$ où $\beta \neq 0$ ; montrer que $A$ est semblable à $\begin{pmatrix} \alpha & \beta \\ -\beta & \alpha \end{pmatrix}$</li>
<li>**Ex 4.** Valeurs propres de
$\begin{pmatrix} 0 & \cdots & 0 & a_1 \\ \vdots & & \vdots & a_2 \\ 0 & \cdots & 0 & \vdots \\ a_1 & a_2 & \cdots & a_n \end{pmatrix}$
</li>
<li>**Ex 5.** (*) Soient $n$ et $p$ deux entiers <span class="trnote" data-type="corrigé" data-page="021recto" data-note="scan 021recto (Ex 5) : « entiers pairs » (et non « premiers »)">pairs</span> non nuls ; $f : \mathbb{R} \to \mathbb{R}$ telle que :
$\forall (x_1, \ldots, x_n) \in \mathbb{R}^n, \quad f\left(\frac{1}{n}(x_1^p + \ldots + x_n^p)\right) = \frac{1}{n} \sum&#95;{i=1}^{n} (f(x_i))^p$
Calculer $f(1989)$ sachant qu'il est $> 1$.</li>
</ol>

<div class="trnote-bloc" data-type="illisible" data-page="021verso" data-note="page 021verso illisible ou quasi vierge (transparence du verso) — non transcrite"></div>


## XIX. Concours d'admission 1992 — Mathématiques II, deuxième épreuve, option M

École Nationale des Ponts et Chaussées, Écoles Nationales Supérieures de l'Aéronautique et de l'Espace, de Techniques Avancées, des Télécommunications, des Mines de Paris, des Mines de Saint-Étienne, des Mines de Nancy, des Télécommunications de Bretagne, École Polytechnique (Option T.A.)

**Concours d'admission 1992 — Mathématiques — Deuxième épreuve — Option M**

(Durée de l'épreuve : 4 heures)

Les candidats sont priés de mentionner de façon apparente sur la première page de la copie : MATHEMATIQUES II - M. L'énoncé de cette épreuve, particulière aux candidats de l'option M, comporte 4 pages.

### Notations et objectifs

- $n$ désigne un entier supérieur strictement à 1 et $E$ l'ensemble des matrices carrées $(n,n)$ à termes réels ; ${}^{t}A$ est la matrice transposée de $A$.
- Les vecteurs $x$, $y$, ... de $\mathbb{R}^n$ seront désignés aussi par des matrices colonnes $X$, $Y$, ... ; $\mathbb{R}^n$ sera muni du produit scalaire $(&#124;)$ défini par : $(x&#124;y) = (X&#124;Y) = {}^{t}X Y$.
- La norme d'un vecteur $X$ de $\mathbb{R}^n$ sera notée $&#124;&#124;X&#124;&#124;$. L'espace vectoriel $E$ sera muni du produit scalaire $((&#124;))$ défini par : $((A&#124;B)) = \operatorname{tr}({}^{t}A.B)$. Le couple $(E, ((&#124;)))$ est un espace euclidien. La norme d'une matrice $A$ sera notée $&#124;&#124;A&#124;&#124;$.
- (On rappelle : la trace du produit $AB$ est égale à la trace de $BA$ lorsque les produits $AB$ et $BA$ sont des matrices carrées.)

Le but du problème est de montrer que pour une matrice $M$ donnée, il est possible de trouver une matrice $P$ de rang inférieur à celui de $M$, telle que la distance de $M$ à $P$ soit la plus petite possible.

### Première partie — Étude des matrices de rang 1

#### I.1 Factorisation des matrices de rang 1

<ol class="enonces">
<li>a. Soit $m$ un endomorphisme de $\mathbb{R}^n$. Démontrer que $m$ est de rang 1 si et seulement s'il existe un vecteur $x$ de $\mathbb{R}^n$ et une forme linéaire $u$ définie sur $\mathbb{R}^n$, non nuls, tels que, pour tout vecteur $t$ de $\mathbb{R}^n$ : $m(t) = u(t).x$</li>
<li>Déterminer la matrice $M$ associée à cet endomorphisme $m$ dans la base canonique de $\mathbb{R}^n$.</li>
<li>**Exemple** : Expliciter $M$ lorsque : $x = e_i$ , $u = e_j&#42;$ ; $(e_i)$, $1 \le i \le n$ est la base canonique de $\mathbb{R}^n$ ; $(e_j&#42;)$, $1 \le j \le n$ la base duale associée.</li>
<li>b. En déduire l'expression générale d'une matrice $M$ de rang 1 à l'aide du produit d'une matrice colonne $X$ et d'une matrice ligne ${}^{t}Y$.</li>
<li>c. Etablir les relations qui lient les matrices colonnes $X$, $X'$ et $Y$, $Y'$ lorsqu'une même matrice $M$ de rang 1 est égale aux produits $X.{}^{t}Y$ et $X'.{}^{t}Y'$.</li>
</ol>

Tournez s'il vous plaît.


(page « - 2 - »)

#### I.2 Rang d'une famille de matrices de rang 1

<ol class="enonces">
<li>a. Démontrer que toute matrice $M$ de $E$ est égale à une somme de matrices de rang 1.</li>
<li>b. Soient $(X_1, X_2, \ldots, X_n)$ et $(Y_1, Y_2, \ldots, Y_n)$ deux bases de $\mathbb{R}^n$ ; démontrer que la suite des matrices $(X_i.{}^{t}Y_j)$, $1 \le i \le n$, $1 \le j \le n$ est une base de $E$.</li>
<li>c. Soient deux familles de vecteurs de $\mathbb{R}^n$ $(U_1, U_2, \ldots, U_p)$ et $(V_1, V_2, \ldots, V_q)$ de rangs $r$ et $s$. Déterminer le rang de la famille des matrices $(U_i.{}^{t}V_j)$, $1 \le i \le p$, $1 \le j \le q$, considérées comme vecteurs de $E$.</li>
</ol>

#### I.3 Orthogonalité des matrices de rang 1 dans E, $((&#124;))$

<ol class="enonces">
<li>a. A quelle condition sur les vecteurs $X$, $X'$, $Y$, $Y'$ de $\mathbb{R}^n$, les matrices $X.{}^{t}Y$ et $X'.{}^{t}Y'$ sont-elles orthogonales dans $E$, $((&#124;))$ ?</li>
<li>b. En déduire comment choisir deux suites $(X_i)$, $1 \le i \le n$ et $(Y_j)$, $1 \le j \le n$ de vecteurs de $\mathbb{R}^n$, pour que la suite des matrices $(X_i.{}^{t}Y_j)$ soit orthonormée dans $E$, $((&#124;))$.</li>
</ol>

#### I.4 Matrices diagonalisables de rang 1

Soit $A$ une matrice de rang 1 définie par $A = X.{}^{t}Y$ ; soit $a$ le réel ${}^{t}XY$.

<ol class="enonces">
<li>a. Démontrer que la matrice $A$ annule un polynôme de degré 2. En déduire les valeurs propres possibles de $A$.</li>
<li>b. Pour quelles valeurs du réel $a$ la matrice $A$ est-elle diagonalisable ?</li>
<li>c. **Exemple** : Considérer le cas suivant : $n = 3$,
$X = \begin{pmatrix}1\\0\\1\end{pmatrix}, \quad Y = \begin{pmatrix}1\\0\\\alpha\end{pmatrix}, \quad \alpha \text{ est un réel}.$
Discuter la diagonalisation de $A = X.{}^{t}Y$ suivant les valeurs de $\alpha$.</li>
<li>d. Démontrer que les matrices diagonalisables de rang 1 engendrent $E$.</li>
</ol>

### Deuxième partie

Soient $A$, $B$ deux matrices de $E$, soit $\Phi&#95;{A,B}$ l'endomorphisme de $E$ défini par la relation :
$$
\Phi_{A,B}(M) = A.M.{}^{t}B.
$$

Cette partie a pour but d'établir des propriétés de l'endomorphisme $\Phi&#95;{A,B}$.

#### II.1 Rang de l'endomorphisme $\Phi&#95;{A,B}$

<ol class="enonces">
<li>Déterminer, en fonction des rangs $r$ et $s$ des matrices $A$ et $B$, le rang de l'endomorphisme $\Phi&#95;{A,B}$.</li>
</ol>


(page « - 3 - »)

#### II.2 Vecteurs propres de $\Phi&#95;{A,B}$

<ol class="enonces">
<li>a. Démontrer que si $V$ et $W$ sont des vecteurs propres des matrices $A$ et $B$, la matrice $V.{}^{t}W$ est un vecteur propre de $\Phi&#95;{A,B}$.</li>
<li>b. Caractériser les matrices de rang 1 qui appartiennent au noyau de $\Phi&#95;{A,B}$.</li>
<li>c. Soit $X.{}^{t}Y$ une matrice de rang 1, vecteur propre associée à la valeur propre $\mu$, différente de zéro, de $\Phi&#95;{A,B}$. Est-ce que $X$ et $Y$ sont des vecteurs propres de $A$ et $B$ ?</li>
<li>d. Démontrer que si $A$ et $B$ sont des matrices diagonalisables, l'endomorphisme $\Phi&#95;{A,B}$ est aussi diagonalisable. Calculer alors la trace de $\Phi&#95;{A,B}$.</li>
<li>e. Déterminer les valeurs propres et les vecteurs propres de $\Phi&#95;{A,B}$, dans le cas suivant :
$n = 2 \text{ ; } A = B = \begin{pmatrix}0 & -1\\ 1 & 0\end{pmatrix}.$
</li>
</ol>

#### II.3 Propriétés d'orthogonalité de $\Phi&#95;{A,B}$

<ol class="enonces">
<li>a. L'endomorphisme $\Phi&#95;{A,B}$ est supposé orthogonal dans $E$, $((&#124;))$ ; c'est-à-dire : pour toutes matrices $M$ et $N$ de $E$, $((\Phi&#95;{A,B}(M) &#124; \Phi&#95;{A,B}(N))) = ((M &#124; N))$. En choisissant pour $M$ et $N$ deux matrices égales de rang 1, établir qu'il y a une relation simple, pour tout couple de vecteurs $X$ et $Y$ de $\mathbb{R}^n$, entre $&#124;&#124;AX&#124;&#124;^2.&#124;&#124;BY&#124;&#124;^2$ et $&#124;&#124;X&#124;&#124;^2.&#124;&#124;Y&#124;&#124;^2$.</li>
<li>b. En déduire une condition nécessaire et suffisante sur $A$ et $B$ pour que l'endomorphisme $\Phi&#95;{A,B}$ soit orthogonal dans $E$, $((&#124;))$.</li>
</ol>

### Troisième partie — Expression d'une matrice M de rang r à l'aide de matrices de rang 1

Désignons par $m$ l'endomorphisme de $\mathbb{R}^n$ associé dans la base canonique à une matrice $M$ de rang $r$, et par $m&#42;$ l'endomorphisme adjoint de $m$ : pour tous vecteurs $x$ et $y$ de $\mathbb{R}^n$, $(m&#42;(x) &#124; y) = (x &#124; m(y))$ ;

#### III.1 Valeurs propres de l'endomorphisme $m&#42; \circ m$

Montrer que le rang de l'endomorphisme composé $m&#42; \circ m$ est égal à $r$. Etablir l'existence d'une base orthonormée de $\mathbb{R}^n$ constituée de vecteurs propres $(v_i)$, $1 \le i \le n$ de $m&#42; \circ m$ telle que les valeurs propres $\alpha_i$ associées vérifient les relations :
$$
\alpha_{1} \ge \alpha_{2} \ge \ldots \ge \alpha_{r} > 0
$$

et si $r < n$ :
$$
\alpha_{r+1} = \alpha_{r+2} = \ldots = \alpha_{n} = 0.
$$

#### III.2

<ol class="enonces">
<li>a. Démontrer que les vecteurs $m(v_i)$ sont orthogonaux deux à deux. Calculer leurs normes.</li>
<li>b. En déduire qu'il existe deux bases orthonormées de $\mathbb{R}^n$, $(Z_i)$, $1 \le i \le n$ et $(Y_i)$, $1 \le i \le n$ telles que :
$M = \sum&#95;{i=1}^{n} \sqrt{\alpha_i}&#92;&#44; Y_i&#92;&#44; {}^{t}Z_i.$
</li>
</ol>

Tournez s'il vous plaît.


(page « - 4 - » ; un smiley est dessiné en haut de la page)

### Quatrième partie — Approximation d'une matrice de rang r par une matrice de rang inférieur s dans E, $((&#124;))$

La matrice $M$ de rang $r$ est donnée ainsi qu'un entier $s$ vérifiant $s < r$ ; le but de cette partie est de déterminer une matrice $P$ qui rende minimum la distance de $M$ à l'ensemble $\mathcal{R}&#95;{s}$ des matrices de rang inférieur ou égal à $s$. La distance de la matrice $M$ à $\mathcal{R}&#95;{s}$ est définie par la relation :
$$
d(M, \mathcal{R}_{s}) = \inf \{ ||M - N|| \mid N \in \mathcal{R}_{s} \}.
$$

Il sera admis dans la suite que si $N$ est une matrice de rang $q$, et $M$ une matrice de rang $r$, la suite décroissante $(\gamma_i)$ des valeurs propres de la matrice ${}^{t}(M - N)(M - N)$ vérifie pour $i$, $1 \le i \le n - q$, l'inégalité :
$$
\gamma_{i} \ge \alpha_{i+q}
$$
où $\alpha_i$ est la suite décroissante des valeurs propres de ${}^{t}M.M$.

#### IV.1 Résolution du problème d'approximation

Le rang $r$ de la matrice $M$ est supposé supérieur strictement à 1.

Soit $s$ un entier tel que $0 < s < r$.

<ol class="enonces">
<li>a. Démontrer l'inégalité : $d(M, \mathcal{R}&#95;{s}) \le \sqrt{\alpha&#95;{s+1} + \ldots + \alpha&#95;{r}}$, les $\alpha_i$ sont les valeurs propres de la matrice ${}^{t}M.M$.</li>
<li>b. Soit $N$ une matrice de $\mathcal{R}&#95;{s}$ ; comparer $&#124;&#124;M - N&#124;&#124;^2$ et $\alpha&#95;{s+1} + \ldots + \alpha&#95;{r}$.</li>
<li>c. En déduire la valeur de $d(M, \mathcal{R}&#95;{s})$. Existe-t-il une matrice $P$ de $\mathcal{R}&#95;{s}$ telle que $&#124;&#124;M - P&#124;&#124; = d(M, \mathcal{R}&#95;{s})$ ?</li>
<li>d. Est-ce que $\mathcal{R}&#95;{s}$ est un sous-ensemble fermé de $E$ ?</li>
</ol>

#### IV.2 Approximation par une matrice symétrique

Soit $s$ un entier, $1 \le s \le n$ ; soit $\mathcal{S}&#95;{s}$ l'ensemble des matrices symétriques de rang inférieur ou égal à $s$. Soient $A$ et $B$ deux matrices respectivement symétrique et antisymétrique.

<ol class="enonces">
<li>a. Que vaut $((A&#124;B))$ ?</li>
<li>b. Démontrer qu'il existe une matrice symétrique $U$ appartenant à $\mathcal{S}&#95;{s}$ approchant $A$ au plus près. Evaluer $&#124;&#124;A - U&#124;&#124;$ à l'aide des valeurs propres $\lambda_i$ de $A$ ($&#124;\lambda_1&#124; \ge &#124;\lambda_2&#124; \ge \ldots \ge &#124;\lambda_n&#124;$). A quelle condition y a-t-il unicité de la matrice $U$ ?</li>
<li>c. Soit $M$ une matrice de $E$ ; $M = A + B$ avec $A = {}^{t}A$, $B = -{}^{t}B$. Démontrer qu'il existe une unique matrice symétrique $V$ appartenant à $\mathcal{S}&#95;{s}$ approchant $M$ au plus près. La caractériser et donner la valeur de $d(M, \mathcal{S}&#95;{s})$.</li>
</ol>

Fin du problème.


## XX. Deuxième épreuve de mathématiques (ENSIM — 916 504 — J. 2322)

Durée : 4 heures

Les calculatrices programmables et alphanumériques sont autorisées, sous réserve des conditions définies dans la circulaire n° 86-228 du 28 juillet 1986.

### Notations

La base canonique de $\mathbb{R}^p$ ($p$ entier $\ge 2$) est notée $(e_1, e_2, \ldots, e_p)$. Tout endomorphisme de $\mathbb{R}^p$ est identifié à sa matrice dans la base canonique de $\mathbb{R}^p$ et $\mathcal{M}&#95;p$ désigne l'algèbre des matrices carrées d'ordre $p$ à coefficients réels.

On désigne par $S$ l'ensemble des matrices $H = (H&#95;{ij})$ de $\mathcal{M}&#95;p$ dont tous les éléments $H&#95;{ij}$ sont positifs ou nuls et vérifient $(\forall i \in &#92;&#123;1, 2, \ldots, p&#92;&#125;) \sum&#95;{j=1}^{p} H&#95;{ij} = 1$. On note $I$ la matrice Identité, $0$ la matrice nulle de $\mathcal{M}&#95;p$ et $U$ la matrice de $\mathcal{M}&#95;p$ dont tous les coefficients sont égaux à 1, enfin $E$ le sous-espace vectoriel réel de $\mathcal{M}&#95;p$ engendré par $I$ et $U$.

### I — Étude algébrique de E

<ol class="enonces">
<li>**1)** a) Montrer que $(I, U)$ est une base de $E$. b) Pour $n \in \mathbb{N}$, calculer $U^n$.</li>
<li>**2)** a) Montrer que $E$ est une sous-algèbre de l'algèbre $\mathcal{M}&#95;p$. b) Soit $A = \alpha I + \beta U$ un élément de $E$. Pour $n \in \mathbb{N}$, déterminer les composantes de $A^n$ dans la base $(I, U)$ en fonction de $\alpha$, $\beta$ et $n$.</li>
<li>**3)** a) Soit $A$ un élément de $E$ inversible dans $\mathcal{M}&#95;p$ et $\varphi$ l'endomorphisme de $E$ qui à toute matrice $M$ de $E$ associe $AM$. Prouver que $\varphi$ est un automorphisme et en déduire que $A^{-1}$ est élément de $E$. b) Pour $A = \alpha I + \beta U$, donner les conditions portant sur $\alpha$ et $\beta$ pour que $A$ soit inversible. Déterminer alors les composantes de $A^{-1}$ dans la base $(I, U)$. c) En déduire, pour $n \in \mathbb{Z}$, l'expression de $A^n$ dans cette base.</li>
</ol>

Tournez la page S.V.P.


(page « - 2 - »)

<ol class="enonces">
<li>**4)** Soit $A = \alpha I + \beta U$ un élément de $E$ où $\beta \neq 0$. a) Déterminer un polynôme $P$ à coefficients réels de la forme $P = X^2 + \gamma X + \delta$ tel que $P(A) = 0$. Prouver l'unicité d'un tel polynôme $P$. b) Soit $Q$ un polynôme à coefficients réels, montrer que $Q(A) = 0$ si et seulement si $P$ divise $Q$.</li>
</ol>

### II — Valeurs et vecteurs propres d'un élément de E

Dans toute la suite du problème, on posera :
$$
\Pi_{0} = \frac{1}{p} U \text{ et } \Pi_{1} = I - \Pi_{0}, \quad F_{0} = \operatorname{Ker} \Pi_{0} \text{ et } F_{1} = \operatorname{Ker} \Pi_{1}.
$$

<ol class="enonces">
<li>**1)** a) Montrer que $\Pi&#95;{0}$ et $\Pi&#95;{1}$ sont des projecteurs ; préciser leurs sous-espaces propres. b) Donner les images de $\Pi&#95;{0}$ et de $\Pi&#95;{1}$. Expliciter une base de $F&#95;{0}$ et une base de $F&#95;{1}$ en fonction des $e_j$ et du vecteur $f = \frac{1}{p}(e&#95;{1} + e&#95;{2} + \ldots + e&#95;{p})$.</li>
<li>**2)** a) Déterminer les sous-espaces propres de $U$ et exprimer $U$ en fonction de $\Pi&#95;{0}$ et $\Pi&#95;{1}$. b) Prouver que $(\Pi&#95;{0}, \Pi&#95;{1})$ est une base de $E$.</li>
<li>**3)** Soit $A = \alpha I + \beta U$ un élément de $E$. a) Déterminer les valeurs propres et les sous-espaces propres de $A$ ainsi que les composantes de $A$ dans la base $(\Pi&#95;{0}, \Pi&#95;{1})$. b) Pour $n \in \mathbb{N}$, donner les composantes de $A^n$ dans la base $(\Pi&#95;{0}, \Pi&#95;{1})$.</li>
<li>**4)** Soit $A = \alpha I + \beta U$, un élément de $E$ où $\beta \neq 0$. a) Déterminer les conditions sur $\alpha$ et $\beta$ pour avoir : $A \in S$. Prouver qu'alors $\alpha$ appartient à $]-1, 1[$. b) Si de plus $\alpha \neq -1$, en déduire la limite de la suite $(A^n)$. c) Si $\alpha = -1$ et $A \in S$, montrer que nécessairement $\beta = 1$ et $p = 2$. Etudier alors le comportement de $A^n$ lorsque $n$ tend vers l'infini.</li>
</ol>


(page « - 4 - »)

### IV — Étude des éléments de S

<ol class="enonces">
<li>**1)** a) Montrer que $H$ admet 1 pour valeur propre. b) Montrer que toute valeur propre de $H$ est de module au plus égal à 1.</li>
<li>**2)** a) Soit $\lambda$ une valeur propre de $H$, montrer qu'il existe un entier $k$ ($1 \le k \le p$) tel que : $&#124;\lambda - H&#95;{kk}&#124; \le 1 - H&#95;{kk}$. b) On suppose alors $\forall i \in &#92;&#123;1, 2, \ldots, p&#92;&#125;$, $H&#95;{ii} > 0$ ; que peut-on dire des valeurs propres de $H$ autres que 1 ? c) En déduire alors qu'il existe un disque fermé centré sur un $H&#95;{ii}$ particulier qui contient toutes les valeurs propres de la matrice $H$ et qui est inclus strictement dans le disque fermé de centre 0 et de rayon 1.</li>
</ol>

Fin de l'énoncé.


(page « - 3 - »)

### III — Application à la résolution de systèmes différentiels

Soit $A = \alpha I + \beta U$, un élément donné de $E$. On se propose d'étudier les solutions sur $\mathbb{R}$ du système différentiel :
$$
X' = AX \quad \text{où} \quad t \longmapsto X(t)
$$
est une application de classe $C^1$ sur $\mathbb{R}$ à valeurs dans $\mathbb{R}^p$.

<ol class="enonces">
<li>**1)** Soit $X$ une application de $\mathbb{R}$ dans $\mathbb{R}^p$. Pour tout nombre réel $t$, on écrit $X(t)$ sous la forme unique $X(t) = Y(t) + Z(t)$ où $Y(t)$ et $Z(t)$ appartiennent respectivement à $F&#95;{0}$ et à $F&#95;{1}$. a) Montrer que l'application $X$ est de classe $C^1$ sur $\mathbb{R}$ si et seulement si $Y$ et $Z$ le sont. b) Montrer que $X$ est solution du système différentiel $X' = AX$ si et seulement si les applications $Y$ et $Z$ sont solutions de systèmes différentiels que l'on précisera.</li>
<li>**2)** Pour tout élément $a$ de $\mathbb{R}^p$, on note $X_a$ l'unique solution de $X' = AX$ telle que $X(0) = a$. a) On écrit $a$ sous la forme $a = b + c$ où $b$ et $c$ appartiennent respectivement à $F&#95;{0}$ et à $F&#95;{1}$. Calculer $Y_b$ et $Z_c$ et en déduire $X_a$. b) Un nombre réel $t$ étant fixé, vérifier que l'application $a \longmapsto X_a(t)$ est un endomorphisme de $\mathbb{R}^p$ que l'on note $R(t)$. Ainsi $X_a(t) = R(t)a$. Prouver que $R(t)$ est un élément de $E$ et exprimer ses composantes dans la base $(\Pi&#95;{0}, \Pi&#95;{1})$ puis dans la base $(I, U)$.</li>
<li>**3)** Application numérique : $A$ matrice de $S$, $p = 3$, $\alpha = \frac{2}{3}$, $X(0) = a = \begin{pmatrix}1\\-1\\2\end{pmatrix}$. Supposons $t = 2$, calculer le vecteur $X(2)$, l'erreur sur la valeur absolue des composantes étant inférieure à $10^{-3}$.</li>
</ol>

Tournez la page S.V.P.

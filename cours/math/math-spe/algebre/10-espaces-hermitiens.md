---
layout: chapitre
title: "Espaces hermitiens"
numero: 10
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Spé"
niveau_slug: "math-spe"
partie: "Algèbre"
source: "Math/Math Spé/Algèbre/10 Espaces Hermitiens"
pages: 16
---

$E$ e.v. de <span class="trnote" data-type="inferé" data-page="001recto" data-note="« dimension finie » non écrit tel quel sur le scan 001recto (« E e.v. de spécialité MP* ») ; inféré du contexte (dim n utilisée ensuite)">dimension finie</span> $n$.

## I. Formes hermitiennes

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (1)</span>

On appelle **forme sesquilinéaire** sur $E$ toute application $h : E \times E \to \mathbb{C}$, $(x,y) \mapsto h(x,y)$, linéaire en $y$ et semi-linéaire en $x$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (2)</span>

On appelle **forme hermitienne** sur $E$ toute forme sesquilinéaire $h$ telle que $\forall (x,y) \in E^2$, $h(x,y) = \overline{h(y,x)}$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$\forall x \in E$, $h(x,x) \in \mathbb{R}$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Représentation matricielle d'une forme hermitienne dans un e.v. de dimension finie</span>

$E$ e.v. de dim $n$, $h$ forme hermitienne, $(e_1,\dots,e_n)$ base de $E$, $x = \sum x_i e_i$, $y = \sum y_i e_i$.

$$
h(x,y) = \sum_{i,j} \overline{x_i}\, y_j\, h(e_i,e_j)
$$

Soit $M = (h(e_i,e_j))&#95;{i,j}$ ; $X = (x_i)$, $\overline{X} = (\overline{x_i})$, $Y = (y_i) \in \mathbb{C}^n$ (vecteurs colonnes).

Donc $h(x,y) = {}^t\overline{X}&#92;&#44; M&#92;&#44; Y$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Explications : $h$ hermitienne</span>

$h(y,x) = {}^t\overline{Y}&#92;&#44; M&#92;&#44; X$ ; et $\forall (X,Y) \in (\mathbb{C}^n)^2$, ce scalaire vaut sa transposée : $h(y,x) = {}^tX&#92;&#44;{}^tM&#92;&#44;\overline{Y}$, et $h(y,x) = \overline{h(x,y)} = {}^tX&#92;&#44;\overline{M}&#92;&#44;\overline{Y}$ ; d'où, pour tous $X,Y$ : $M = {}^t\overline{M}$.

${}^t\overline{M}$ = transconjuguée de $M$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Notation</span>

${}^t\overline{M} = M^&#42;$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (3)</span>

$M \in \mathcal{M}&#95;n(\mathbb{C})$ est dite **hermitienne** ssi $M^&#42; = M$ (en particulier les matrices symétriques réelles).

</div>


<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété (1)</span>

$\mathcal{H}(E)$ (ensemble des formes hermitiennes sur $E$) est un $\mathbb{R}$-e.v.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété (2)</span>

$E$ e.v. de dimension $n$ ; alors $\mathcal{H}(E)$ est isomorphe au $\mathbb{R}$-e.v. des matrices hermitiennes.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (4)</span>

$E$ e.v., $(e_i)$ base de $E$, $h$ forme hermitienne. On appelle **matrice de $h$** : $M = (h(e_i,e_j))&#95;{i,j}$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété (3)</span>

$\forall A,B \in \mathcal{M}&#95;n(\mathbb{C})$ :

1) $(A+B)^&#42; = A^&#42; + B^&#42;$

2) $(A^&#42;)^&#42; = A$

3) $(\lambda A)^&#42; = \overline{\lambda}&#92;&#44; A^&#42;$ ( $= \lambda A^&#42;$ si $\lambda \in \mathbb{R}$)

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Formule de changement de base</span>

$h \in \mathcal{H}(E)$ ; $E$ e.v. de dim $n$ ; $(e_i)$, $(e'&#95;i)$ bases de $E$ ;

$P = \mathrm{Mat}(\mathrm{Id},(e'&#95;i),(e_i))$ ; $M = \mathrm{Mat}(h,(e_i))$ ; $M' = \mathrm{Mat}(h,(e'&#95;i))$.

Relation entre $x = \sum x_i e_i = \sum x'&#95;i e'&#95;i$ et $y = \sum y_i e_i = \sum y'&#95;i e'&#95;i$ : $X = P X'$, $Y = P Y'$.

$h(x,y) = {}^t\overline{X}&#92;&#44;M&#92;&#44;Y = {}^t\overline{X'}&#92;&#44;{}^t\overline{P}&#92;&#44;M&#92;&#44;P&#92;&#44;Y' = {}^t\overline{X'}&#92;&#44;M'&#92;&#44;Y'$

Donc $M' = {}^t\overline{P}&#92;&#44;M&#92;&#44;P = P^&#42;&#92;&#44;M&#92;&#44;P$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Application semi-linéaire associée à $h \in \mathcal{H}(E)$</span>

$\varphi : E \to E^&#42;$, $x \mapsto h(x,\cdot) = \varphi(x)$ ; $\varphi$ semi-linéaire car $h$ l'est.

Lorsque $\varphi$ bijective alors : $\forall \varphi \in E^&#42;$, $\exists!&#92;&#44; x \in E \mid \varphi = h(x,\cdot)$ ($\varphi$ semi-isomorphisme).

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (5)</span>

$h$ est **non dégénérée** ssi $\varphi$ injective ; dans le cas contraire $h$ est **dégénérée**.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Lorsque dim $E$ finie : $\varphi$ injective $\Leftrightarrow$ $\varphi$ surjective ; $h$ non dégénérée $\Leftrightarrow$ $\varphi$ semi-isomorphisme de $E$ sur $E^&#42;$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (6)</span>

$E$ e.v. de dim $n$, $(e_i)$ base de $E$, $h \in \mathcal{H}(E)$, $M = \mathrm{Mat}(h,(e_i))$. On appelle **rang de $h$** : $\mathrm{rg}&#92;&#44; h = \mathrm{rg}&#92;&#44; M$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété (4)</span>

Le rang de $h$ est le rang de la matrice de $h$ dans toute base de $E$.

</div>


<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété (5)</span>

$E$ e.v. de dim $n$, $h \in \mathcal{H}(E)$ ; alors $\mathrm{rg}&#92;&#44; h = \mathrm{rg}&#92;&#44; \varphi$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Rappel</span>

$(e_i)$ base de $E$ ; $(e_i^&#42;)$ base duale de $E^&#42;$ ; $M = (h(e_i,e_j))$ ; $A = \mathrm{Mat}(\varphi,(e_i),(e_i^&#42;))$ ; $\varphi \in E^&#42;$, $\varphi = \sum \varphi(e_i)&#92;&#44; e_i^&#42;$ ; $A = {}^t\overline{M}$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (7)</span>

$E$ e.v. de dim finie, $h \in \mathcal{H}(E)$. On appelle **noyau de $h$** : $\mathrm{Ker}&#92;&#44; h = \mathrm{Ker}&#92;&#44; \varphi$.

$\mathrm{Ker}&#92;&#44; h = &#92;&#123; x \in E \mid \forall y \in E,\ h(x,y) = 0 &#92;&#125; = \mathrm{Ker}&#92;&#44; \varphi$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété (6)</span>

$h$ non dégénérée $\Leftrightarrow \mathrm{Ker}&#92;&#44; h = &#92;&#123;0&#92;&#125;ーム$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Identité de polarisation</span>

$$
h(x,y) = \frac{1}{4}\Bigl( h(x+y,x+y) - h(x-y,x-y) + i\,h(x+iy,x+iy) - i\,h(x-iy,x-iy) \Bigr)
$$

$h$ est déterminée par sa diagonale de $E^2$ ; $x \mapsto h(x,x)$ est la forme polaire (quadratique) de cette application.

Expression dans une base de $E$ (ce n'est pas un polynôme homogène de degré 2, avec variables coordonnées) :

$$
h(x,x) = \sum_{i=1}^{n} a_{ii}\,|x_i|^2 + 2\sum_{i<j} a_{ij}\,\overline{x_i}\,x_j
$$

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (8)</span>

On dit que $h \in \mathcal{H}(E)$ est **positive** (resp. **négative**) si $\forall x \in E$, $h(x,x) \geq 0$ (resp. $\leq 0$) ;

**définie positive** (resp. **définie négative**) si de plus $h(x,x) = 0 \Rightarrow x = 0$ <span class="trnote" data-type="incertain" data-page="002recto" data-note="« (resp. ≤ 0) » repris tel quel du scan 002recto (formulation succincte) : à comprendre comme le signe ≤ 0 de la condition de négativité">(resp. $\leq 0$)</span>.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (9)</span>

On dit que $x \in E$ est **isotrope** si $h(x,x) = 0$.

On dit que le seul vecteur isotrope de $h$ est $0$ lorsque $h(x,x) = 0 \Rightarrow x = 0$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété (7) — Inégalité de Cauchy-Schwarz</span>

$h \in \mathcal{H}(E)$ positive ;

1) $\forall (x,y) \in E^2$, $&#124;h(x,y)&#124;^2 \leq h(x,x)&#92;&#44;h(y,y)$

2) si $h$ est définie positive alors on a égalité ssi $x$ et $y$ sont liés.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété (8)</span>

$h \in \mathcal{H}(E)$ : $h$ « définie positive » (resp. « définie négative ») $\Rightarrow$ $h$ « positive » (resp. « négative ») et $h$ non dégénérée.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété (9)</span>

$h \in \mathcal{H}(E)$ positive alors $\mathrm{Ker}&#92;&#44; h = C$ = <span class="trnote" data-type="corrigé" data-page="002recto" data-note="« -room » résidu parasite supprimé ; scan 002recto : « Ker h = C, C cône des vecteurs isotropes »">cône des vecteurs isotropes</span> $= &#92;&#123; x \in E \mid h(x,x) = 0 &#92;&#125;$.

</div>


<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (10)</span>

On appelle **produit scalaire hermitien (p.s.h.)**, noté $(\cdot&#124;\cdot)$, sur $E$ toute forme hermitienne définie positive ; alors $x \mapsto \sqrt{(x&#124;x)}$ est une norme.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Minkowski donne l'inégalité triangulaire.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (11)</span>

On appelle **espace hermitien** tout e.v. de dim finie muni d'un p.s.h.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (12) — Signature</span>

$E$ e.v. de dim finie, $h \in \mathcal{H}(E)$. On appelle **signature de $h$** : $\mathrm{sig}(h) = (\alpha,\beta) \in \mathbb{N}^2$ où $\alpha$ = dim max des s.e.v. $H$ de $E$ tels que $h&#124;&#95;{H \times H}$ déf pos ; $\beta$ = dim max des s.e.v. $H$ de $E$ tels que $h&#124;&#95;{H \times H}$ déf nég.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (1) — d'inertie de Sylvester</span>

$E$ e.v. de dim $n$, $h \in \mathcal{H}(E)$, $\mathrm{rg}&#92;&#44; h = r$. Alors il existe une base $(e_1,\dots,e_n)$ de $E$ telle que $\forall x \in E$, $x = \sum x_i e_i$, on ait :

$$
h(x,x) = \sum_{i=1}^{r} \varepsilon_i\, |x_i|^2 \qquad (\varepsilon_i = \pm 1)
$$

les entiers $p$ et $q$ (nombres de $+1$ et de $-1$) sont indépendants de la base choisie.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété (10) — Orthogonalité</span>

1) $\forall A \subset E$ : $A^\perp = (\mathrm{Vect}&#92;&#44; A)^\perp$

2) $(A \cap B)^\perp \supset A^\perp + B^\perp$

3) $(A \cup B)^\perp = A^\perp \cap B^\perp$

4) $A \subset A^{\perp\perp}$

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (13)</span>

$(e_i)&#95;{i \in I}$ famille d'éléments de $E$ est dite **orthogonale** pour $h$ ($\perp_h$) si $\forall i \neq j$, $h(e_i,e_j) = 0$ ;

**orthonormée** pour $h$ ($\perp_h$ normée) si de plus $\forall i,j$, $h(e_i,e_j) = \delta&#95;{ij}$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (2)</span>

$E$ e.v. de dim finie, $h \in \mathcal{H}(E)$ ; alors il existe une base <span class="trnote" data-type="corrigé" data-page="002verso" data-note="« orthonormée » supprimé : le scan 002verso énonce seulement « il existe une base ⊥-h de E » (h quelconque, peut être dégénérée)">$\perp$-$h$</span> de $E$.

</div>

## II. Adjoint d'un endomorphisme

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (3)</span>

$E$ espace hermitien, $(\cdot&#124;\cdot)$ p.s.h., $u \in \mathcal{L}(E)$ ; alors $\exists!&#92;&#44; u^&#42; \in \mathcal{L}(E)$ tel que $\forall (x,y) \in E^2$, $(u(x)&#124;y) = (x&#124;u^&#42;(y))$.

$u^&#42;$ est l'**adjoint** de $u$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (14)</span>

On note $u = u^&#42;$ : $u$ est **auto-adjoint** (ou hermitien) ;

$u = -u^&#42;$ : $u$ est **anti-hermitien**.

</div>


<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (fin)</span>

$y \in E$ ; $E \to \mathbb{C}$, $x \mapsto (y&#124;u(x))$ linéaire ; i.e. $(y&#124;u(\cdot)) \in E^&#42;$ ;

or $\varphi : E \to E^&#42;$, $x \mapsto (x&#124;\cdot)$ est un anti-isomorphisme ;

alors $\exists!&#92;&#44; y' \in E$ tel que $(y'&#124;\cdot) = (y&#124;u(\cdot))$ ; on note $y' = u^&#42;(y)$ ;

d'où $\forall x \in E$ : $(u^&#42;(y)&#124;x) = (y&#124;u(x))$, i.e. $(x&#124;u^&#42;(y)) = (u(x)&#124;y)$.

Montrons que $u^&#42;$ est linéaire : <span class="trnote" data-type="corrigé" data-page="003recto" data-note="chaîne de conjugaison remise en cohérence (semi-linéarité en la 1re variable) : (y1+λy2|u(x)) = (y1|u(x)) + λ̄(y2|u(x)) = (u*(y1)+λu*(y2)|x) ; le scan 003recto conclut bien « u* linéaire »">$(y_1 + \lambda y_2&#92;&#44;&#124;&#92;&#44;u(x)) = (u^&#42;(y_1+\lambda y_2)&#124;x) = (y_1&#124;u(x)) + \overline{\lambda}&#92;&#44;(y_2&#124;u(x)) = (u^&#42;(y_1) + \lambda&#92;&#44;u^&#42;(y_2)&#124;x)$ ; $\forall x$ donc $u^&#42;$ linéaire.</span>

Unicité : si $v$ convient aussi, $(u^&#42;(y) - v(y)&#124;x) = 0$ pour tout $x$, et comme $h$ est non dégénérée, $u^&#42;(y) = v(y)$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ est hermitien :

1) $\forall (u,v) \in \mathcal{L}(E)^2$ : $(u+v)^&#42; = u^&#42; + v^&#42;$

2) $\forall \lambda \in \mathbb{C}$, $\forall u \in \mathcal{L}(E)$ : $(\lambda u)^&#42; = \overline{\lambda}&#92;&#44; u^&#42;$

3) $(u^&#42;)^&#42; = u$

4) $\forall (u,v) \in \mathcal{L}(E)^2$ : $(v \circ u)^&#42; = u^&#42; \circ v^&#42;$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$\mathcal{L}(E) \to \mathcal{L}(E)$, $u \mapsto u^&#42;$ est un semi-isomorphisme.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (4) — d'orthonormalisation de Schmidt</span>

$E$ espace hermitien, $(e_i)$ base de $E$ ; alors $\exists!&#92;&#44; (\varepsilon_1,\dots,\varepsilon_n)$ bon de $E$ tel que :

1) $\forall k \in \llbracket 1,n \rrbracket$ : $\mathrm{Vect}(e_1,\dots,e_k) = \mathrm{Vect}(\varepsilon_1,\dots,\varepsilon_k)$

2) $\forall i \in \llbracket 1,n \rrbracket$ : $(\varepsilon_i&#124;\varepsilon_i) > 0$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Interprétation matricielle</span>

$E$ e.v. hermitien, $u \in \mathcal{L}(E)$, $u^&#42;$ adjoint de $u$, $A$ = matrice de $u$ dans une bon de $E$ ; alors $\mathrm{Mat}(u^&#42;) = {}^t\overline{A} = A^&#42;$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$(e_i)$ bon de $E$ : $(e_i&#124;e_j) = \delta&#95;{ij}$ ; $x = \sum x_i e_i$, $y = \sum y_i e_i$ ; $A = \mathrm{Mat}(u,(e_i))$, $B = \mathrm{Mat}(u^&#42;,(e_i))$ ;

$(u(x)&#124;y) = (x&#124;u^&#42;(y))$ ; $(u(e_i)&#124;e_j) = (e_i&#124;u^&#42;(e_j))$ ; $a&#95;{ji} = \overline{b&#95;{ij}}$ ;

Donc $A = {}^t\overline{B}$, i.e. $B = A^&#42;$ ; ou bien $(u(x)&#124;y) = {}^t\overline{AX}&#92;&#44;Y$ et $(x&#124;u^&#42;(y)) = {}^t\overline{X}&#92;&#44;B&#92;&#44;Y$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Conséquence</span>

$E$ hermitien, $u \in \mathcal{L}(E)$ ; alors $u$ hermitien ssi la matrice de $u$ dans une bon est hermitienne (quelle que soit la bon) ;

$u$ anti-hermitien ssi la matrice de $u$ est anti-hermitienne, i.e. $A^&#42; = -A$.

</div>


## III. Groupe unitaire d'une forme hermitienne

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (15)</span>

$E$ e.v., $h \in \mathcal{H}(E)$ ; $U(h) = &#92;&#123; \varphi \in \mathrm{GL}(E) \mid \forall (x,y) \in E^2,\ h(\varphi(x),\varphi(y)) = h(x,y) &#92;&#125;$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$U(h)$ est un s.g. de $\mathrm{GL}(E)$, appelé **groupe unitaire** de $h$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$\varphi \in U(h) \Leftrightarrow$ automorphisme orthogonal (pour $h$).

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (16)</span>

$h_1 \sim h_2$ ssi $\exists \varphi \in \mathrm{GL}(E)$ tel que $\forall (x,y) \in E^2$, $h_2(\varphi(x),\varphi(y)) = h_1(x,y)$ (cf chp 30).

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (5)</span>

$E$ e.v. de dim $n$, $h_1,h_2 \in \mathcal{H}(E)$ ;

$$
(h_1 \sim h_2) \Leftrightarrow \begin{cases} \mathrm{rg}\, h_1 = \mathrm{rg}\, h_2 \\ \mathrm{sig}\, h_1 = \mathrm{sig}\, h_2 \end{cases}
$$

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (6)</span>

$(h_1 \sim h_2) \Rightarrow U(h_1) \cong U(h_2)$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Conséquence</span>

$h_1, h_2 \in \mathcal{H}(E)$ déf pos $\Rightarrow U(h_1) \cong U(h_2)$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Rappel</span>

$U(\mathbb{C}^n) = &#92;&#123; \varphi \in \mathrm{GL}(\mathbb{C}^n) \mid \forall (x,y),\ X(\varphi(x),\varphi(y)) = X(x,y) &#92;&#125;$ ;

$X : \mathbb{C}^n \times \mathbb{C}^n \to \mathbb{C}$, $(x,y) \mapsto \sum \overline{x_i}&#92;&#44; y_i$, p.s.h. sur $\mathbb{C}^n$ ; $(e_i)$ base canonique, bon pour $X$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$h \mapsto U(h)$ ; si $h$ déf pos, $E$ e.v. de dim $n$, alors $U(h) \cong U_n(\mathbb{C})$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque — signature sur $\mathbb{C}^n$</span>

$(X&#124;Y) = \sum&#95;{k=1}^{n} \overline{X_k}&#92;&#44; Y_k = {}^t\overline{X}\cdot Y$ ;

$(AX&#124;Y) = {}^t\overline{AX}&#92;&#44;Y = (X&#124;A^&#42;Y)$ ; ${}^t\overline{X}AY = {}^t\overline{X}A^&#42;Y$.

</div>


<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (17)</span>

$E$ e.v. hermitien, $(\cdot&#124;\cdot)$ p.s.h. ; $U(E) = &#92;&#123; \varphi \in \mathrm{GL}(E) \mid \forall x,\ \Vert\varphi(x)\Vert = \Vert x\Vert &#92;&#125;$ ; c'est le **groupe unitaire** de $E$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Matrice de $\varphi \in U(E)$</span>

$\varphi$ auto-unitaire ; $E$, $(e_i)$ bon ; $A = \mathrm{Mat}(\varphi,(e_i))$ ;

$(\varphi(x)&#124;\varphi(y)) = (x&#124;y) \Rightarrow {}^t\overline{X}&#92;&#44;A^&#42;A&#92;&#44;Y = {}^t\overline{X}&#92;&#44;Y \Rightarrow A^&#42;A = I$ donc $AA^&#42; = I$ ;

$A$ **matrice unitaire**.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (18)</span>

$U_n(\mathbb{C}) = &#92;&#123; A \in \mathcal{M}&#95;n(\mathbb{C}) \mid A^&#42;A = I &#92;&#125;$ = s.g. de $\mathrm{GL}&#95;n(\mathbb{C})$, **groupe des matrices unitaires**.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$A \in \mathcal{M}&#95;n(\mathbb{C})$ alors $A \in U_n(\mathbb{C})$ ssi les colonnes de $A$ constituent une bon.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$U(E)$ est un groupe compact de $\mathcal{L}(E)$ :

$&#92;&#123; \varphi \in \mathrm{GL}(E) \mid \forall x,\ \Vert\varphi(x)\Vert = \Vert x\Vert &#92;&#125;$ ; $\Vert\varphi\Vert = \sup&#95;{x \neq 0} \frac{\Vert\varphi(x)\Vert}{\Vert x\Vert}$ ;

$(\varphi_n) \xrightarrow{\ \Vert\cdot\Vert\ } \varphi \in U(E)$ ; $\Vert\varphi_k(x) - \varphi(x)\Vert \leq \Vert\varphi_k - \varphi\Vert&#92;&#44;\Vert x\Vert$ ; $\Vert\varphi(x)\Vert = \Vert x\Vert$.

($A$ unitaire $\Leftrightarrow \forall x,\ \Vert Ax\Vert = \Vert x\Vert$, $\Vert\cdot\Vert$ norme hermitienne)

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ e.v. hermitien, $u \in \mathcal{L}(E)$ alors $\mathrm{rg}&#92;&#44; u = \mathrm{rg}&#92;&#44; u^&#42;$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ e.v. hermitien, $F$ s.e.v. de $E$, $u \in \mathcal{L}(E)$ ; $F$ stable par $u$ $\Rightarrow F^\perp$ stable par $u^&#42;$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Lemme</span>

$E$ e.v. hermitien, $F$ s.e.v. de $E$ : $E = F \oplus F^\perp$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$\mathrm{Ker}&#92;&#44; u^&#42; = (\mathrm{Im}&#92;&#44; u)^\perp$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$\overline{\det A} = \det \overline{A}$ (somme et produit) ; $A$ inversible ssi $\overline{A}$ inversible (car det).

</div>


<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$U(E)$ groupe unitaire d'un $E$ hermitien ; si $\varphi \in U(E)$ alors $&#124;\det\varphi&#124; = 1$ ; puisque la matrice de $\varphi$ dans une bon vérifie $A^&#42;A = I$ ; donc $&#124;\det A&#124; = 1$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (19)</span>

$SU(E) = &#92;&#123; \varphi \in U(E) \mid \det\varphi = 1 &#92;&#125;$ ; **spécial unitaire**.

$SU(E)$ s.g. de $U(E)$.

De même $U_n(\mathbb{C}) = &#92;&#123; A \mid AA^&#42; = I &#92;&#125;$ ; $SU_n(\mathbb{C}) = &#92;&#123; A \in U_n(\mathbb{C}) \mid \det A = 1 &#92;&#125;$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$U_n(\mathbb{C}) \to \mathbb{C}^&#42;$, $A \mapsto \det A$ est un morphisme de groupes, de noyau $SU_n(\mathbb{C})$ (de même $U(E) \to \mathbb{C}^&#42;$, $\varphi \mapsto \det\varphi$, $\mathrm{Ker} = SU(E)$).

</div>

## IV. Réduction des endomorphismes hermitiens

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Rappel</span>

$E$ hermitien ; alors $u \in \mathcal{L}(E)$ est hermitien ssi $u = u^&#42;$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (7)</span>

$E$ hermitien, $u \in \mathcal{L}(E)$ hermitien (ou anti-hermitien) ; alors :

1) toutes les valeurs propres de $u$ sont réelles : $\mathrm{sp}(u) \subset \mathbb{R}$

2) il existe une bon de vecteurs propres de $u$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

(1) $P_u$ scindé sur $\mathbb{C}$ ; soit $\lambda$ v.p. de $u$, $x$ v.p. de $u$ ; $\forall y \in E$, $(u(x)&#124;y) = (x&#124;u(y))$ ; pour $y = x$ : $(u(x)&#124;x) = (x&#124;u(x))$ ; $(\lambda x&#124;x) = (x&#124;\lambda x)$ ; $\overline{\lambda}&#92;&#44;\Vert x\Vert^2 = \lambda&#92;&#44;\Vert x\Vert^2$, $x \neq 0$ ; donc $\lambda \in \mathbb{R}$.

(2) Démonstration par récurrence sur dim $E$ :

- init : $n = 1$ : alors $u(x) = \lambda x$, $e_1$ vecteur unitaire de $E$ ;
- $\pi(n)$ : $\forall E$ hermitien de dim $n$, $\forall u \in \mathcal{L}(E)$ hermitien, il existe une bon de vecteurs propres de $u$ ;
- hérédité $\pi(n-1) \Rightarrow \pi(n)$ : on a $u = u^&#42;$ ; $\lambda$ v.p. de $u$ et $e_1$ unitaire tel que $\lambda \in \mathbb{R}$ ; $u(e_1) = \lambda e_1$, $\Vert e_1\Vert = 1$ ; $E = \mathbb{C}e_1 \oplus (\mathbb{C}e_1)^\perp$ ; $\dim(\mathbb{C}e_1)^\perp = n-1$ ; car $F$ stable par $u$ $\Rightarrow F^\perp$ stable par $u^&#42;$ ; car $u(\mathbb{C}e_1) \subset \mathbb{C}e_1$ ; donc $u \in \mathcal{L}((\mathbb{C}e_1)^\perp)$ ; $u&#124;$ hermitien $\Rightarrow$ on applique $\pi(n-1)$ à $u&#124;$ ; donc $\exists (e_i)&#95;{i \in \llbracket 2,n \rrbracket}$ bon de $(\mathbb{C}e_1)^\perp$ ; $(e_i)&#95;{i \in \llbracket 1,n \rrbracket}$ bon de $E$.

</div>


<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire (interprétation matricielle)</span>

$A \in \mathcal{M}&#95;n(\mathbb{C})$ hermitienne ; alors $\exists P \in U_n(\mathbb{C})$ tel que $A = P&#92;&#44;\Delta&#92;&#44;P^&#42;$ où $\Delta \in D_n(\mathbb{R})$ dont les éléments diagonaux sont les v.p. de $A$.

</div>

## V. Théorème de Schur (hp)

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (8) (hp)</span>

$E$ hermitien, $u \in \mathcal{L}(E)$ ; alors il existe une bon de $E$ qui trigonalise sup (ou inf) $u$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$E$ hermitien $\Rightarrow \exists$ bon qui trigonalise sup $u$ ; i.e. $(e_i)$ base de $E$ telle que $\forall i \in \llbracket 1,n \rrbracket$, $u(e_i) \in \mathrm{Vect}(e_1,\dots,e_i)$ ;

on applique Schmidt : $\exists!&#92;&#44; (\varepsilon_1,\dots,\varepsilon_n)$ bon tel que 1) $\forall k \in \llbracket 1,n \rrbracket$, $\mathrm{Vect}(e_1,\dots,e_k) = \mathrm{Vect}(\varepsilon_1,\dots,\varepsilon_k)$ ; 2) $(\varepsilon_i&#124;\varepsilon_i) > 0$ ;

il reste à vérifier que $\forall k$, $u(\varepsilon_k) \in \mathrm{Vect}(\varepsilon_1,\dots,\varepsilon_k)$ ; or $u(\varepsilon_k) = u\bigl(\sum&#95;{i \leq k} \alpha_i e_i\bigr) = \sum \alpha_i&#92;&#44; u(e_i) \in \mathrm{Vect}(e_1,\dots,e_k) = \mathrm{Vect}(\varepsilon_1,\dots,\varepsilon_k)$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Interprétation matricielle</span>

Soit $A \in \mathcal{M}&#95;n(\mathbb{C})$ ; alors $\exists U \in U_n(\mathbb{C})$, $T \in T_n^+(\mathbb{C})$ : $A = U&#92;&#44;T&#92;&#44;U^&#42;$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (9) — de Schur réel (hp)</span>

$E$ e.v., $u \in \mathcal{L}(E)$, $P_u$ scindé sur $\mathbb{R}$ ; alors il existe une bon de $E$ qui trigonalise sup ou inf $u$.

</div>

## VI. Réduction des endomorphismes normaux

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (20)</span>

$E$ hermitien, $u \in \mathcal{L}(E)$ ; on dit que $u$ est **normal** ssi $u&#92;&#44;u^&#42; = u^&#42;&#92;&#44;u$.

$A \in \mathcal{M}&#95;n(\mathbb{C})$ est dite **normale** si $A A^&#42; = A^&#42; A$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ hermitien, $u \in \mathcal{L}(E)$ ; alors $u$ normal ssi la matrice de $u$ dans une bon est normale.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

1) $u$ endomorphisme hermitien $\Rightarrow u$ normal (car $u = u^&#42;$) ;

2) $u$ endomorphisme unitaire $\Rightarrow u$ normal (car $u^&#42; = u^{-1}$) ;

3) **contre-exemple** : chercher <span class="trnote" data-type="corrigé" data-page="005recto" data-note="énoncé aligné sur le scan 005recto : « chercher A normale non unitaire et non hermitienne » (la version précédente « A*A = I (unitaire) » contredisait « non unitaire »)">$A \in \mathcal{M}&#95;n(\mathbb{C})$ normale, non unitaire et non hermitienne</span>.

</div>


<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ hermitien, $u$ normal ; alors $\mathrm{Ker}&#92;&#44; u^&#42; = \mathrm{Ker}&#92;&#44; u$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$x \in \mathrm{Ker}&#92;&#44; u \Rightarrow 0 = \Vert u(x)\Vert^2 = (u(x)&#124;u(x)) = (x&#124;u^&#42;u(x)) = (u^&#42;(x)&#124;u^&#42;(x)) = \Vert u^&#42;(x)\Vert^2$ ;

donc $\forall x \in E$, $\Vert u(x)\Vert = \Vert u^&#42;(x)\Vert$ ; d'où $\mathrm{Ker}&#92;&#44; u = \mathrm{Ker}&#92;&#44; u^&#42;$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire</span>

$\lambda$ v.p. de $u$ associée à $x$ ; alors $\overline{\lambda}$ v.p. de $u^&#42;$ associée à $x$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$v = u - \lambda&#92;&#44;\mathrm{Id}$ ; $v^&#42; = u^&#42; - \overline{\lambda}&#92;&#44;\mathrm{Id}$ ; $v$ est normal ; d'après la propriété précédente $\mathrm{Ker}&#92;&#44; v = \mathrm{Ker}&#92;&#44; v^&#42;$ ; or $v(x) = 0$ ; donc $v^&#42;(x) = 0$, i.e. $u^&#42;(x) = \overline{\lambda}&#92;&#44;x$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire</span>

$u$ endomorphisme normal d'un $E$ hermitien $\Rightarrow \mathrm{Ker}&#92;&#44; u = \mathrm{Ker}&#92;&#44; u^k$ ($k \in \mathbb{N}^&#42;$).

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Récurrence : soit $x \in \mathrm{Ker}&#92;&#44; u^k$ ; $u^{k-1}(u(x)) = u^k(x) = 0$ donc $u(x) \in \mathrm{Ker}&#92;&#44; u^{k-1} = \mathrm{Ker}&#92;&#44; u$ (récurrence) ; $u$ normal $\Rightarrow \mathrm{Ker}&#92;&#44; u = \mathrm{Ker}&#92;&#44; u^&#42;$ ; $u(x) \in \mathrm{Ker}&#92;&#44; u \Rightarrow u^&#42;(u(x)) = 0$ ; $\Vert u(x)\Vert^2 = (u^&#42;u(x)&#124;x) = 0$ ; donc $x \in \mathrm{Ker}&#92;&#44; u$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (10) — Réduction des endomorphismes normaux</span>

$E$ hermitien, $u$ normal $\Rightarrow$ $u$ diagonalisable dans une bon de $E$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Lemme</span>

$u$ normal, $\lambda_i \neq \lambda_j$ deux v.p. de $u$ ; alors $\mathrm{Ker}(u - \lambda_i&#92;&#44;\mathrm{Id}) \perp \mathrm{Ker}(u - \lambda_j&#92;&#44;\mathrm{Id})$ : si $x$, $y$ dans ces noyaux, <span class="trnote" data-type="corrigé" data-page="005verso" data-note="barres de conjugaison rétablies (semi-linéarité en la 1re variable ; u*(y) = λ̄_j y d'après le corollaire précédent) : λ̄_i(x|y) = (u(x)|y) = (x|u*(y)) = (x|λ̄_j y) = λ̄_j(x|y), d'où (x|y) = 0 car λ_i ≠ λ_j ; le scan 005verso écrit les v.p. sans barres mais conclut bien x ⊥ y">$\overline{\lambda_i} (x&#124;y) = (u(x)&#124;y) = (x&#124;u^&#42;(y)) = (x&#124;\overline{\lambda_j}&#92;&#44;y) = \overline{\lambda_j} (x&#124;y)$ ; d'où $(\overline{\lambda_i} - \overline{\lambda_j})(x&#124;y) = 0$, i.e. $(x&#124;y) = 0$ car $\lambda_i \neq \lambda_j$</span>.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

On sait que $E = \bigoplus_i \mathrm{Ker}(u - \lambda_i&#92;&#44;\mathrm{Id})$ (car $\mathrm{Ker}&#92;&#44; u^k = \mathrm{Ker}&#92;&#44; u$) ; d'après le lemme, les $V(\lambda_i)$ sont deux à deux orthogonaux ; si $(e_i)$ bon de $V(\lambda_i)$, alors $(e_1,\dots,e_n)$ bon de $E$.

</div>


<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (11) — réciproque</span>

$E$ hermitien, $u \in \mathcal{L}(E)$ diagonalisable dans une bon de $E$ ; alors $u$ normal.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\lambda_1,\dots,\lambda_n$ v.p., $e_1,\dots,e_n$ v.p. ; montrons $u^&#42;u = uu^&#42;$ ; $\forall i$ : $u(e_i) = \lambda_i e_i$ ; $u^&#42;(e_i) = \overline{\lambda_i}&#92;&#44; e_i$ ; $u^&#42;(u(e_i)) = \lambda_i\overline{\lambda_i}&#92;&#44;e_i = u(u^&#42;(e_i))$ ; donc $u^&#42;u = uu^&#42;$ sur la base, d'où $u$ normal.

(Autre rédaction, par récurrence sur dim $E$ : $n = 1$ ok ; $\pi(n-1) \Rightarrow \pi(n)$ ; $E = \mathbb{C}e_1 \oplus (\mathbb{C}e_1)^\perp$ ; $(\mathbb{C}e_1)$ stable par $u$ $\Rightarrow (\mathbb{C}e_1)^\perp$ stable par $u^&#42;$ ; et $(\mathbb{C}e_1)$ stable par $u^&#42;$ $\Rightarrow (\mathbb{C}e_1)^\perp$ stable par $u$ car $u^&#42;(e_1) = \overline{\lambda_1}&#92;&#44;e_1$ ; soit $v = u&#124;&#95;{(\mathbb{C}e_1)^\perp}$ ; on montre $v^&#42; = u^&#42;&#124;&#95;{(\mathbb{C}e_1)^\perp}$ : $(v(x)&#124;y) = (u(x)&#124;y) = (x&#124;u^&#42;(y))$ pour tous $x,y \in (\mathbb{C}e_1)^\perp$ ; par unicité $v^&#42; = u^&#42;&#124;&#95;{(\mathbb{C}e_1)^\perp}$ ; d'où $vv^&#42; = v^&#42;v$ ; $v$ normal par $\pi(n-1)$.)

</div>

## VII. Matrices hermitiennes positives, négatives, définies positives, définies négatives

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (21)</span>

$A \in \mathcal{M}&#95;n(\mathbb{C})$ hermitienne est dite **positive** (resp. **négative**) si $h_A$ est positive (resp. négative) ; **définie positive** (resp. **définie négative**) si $h_A$ est déf pos (resp. déf nég) ;

avec $h_A : \mathbb{C}^n \times \mathbb{C}^n \to \mathbb{C}$, $(X,Y) \mapsto {}^t\overline{X}&#92;&#44;A&#92;&#44;Y = (X&#124;AY)$ où $(x&#124;y) = \sum \overline{x_i}&#92;&#44;y_i$ ; $h_A = \mathrm{Mat}(h_A,(e_i))$, $(e_i)$ base canonique.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$A$ hermitienne ; alors $A$ positive $\Leftrightarrow \mathrm{sp}(A) \subset \mathbb{R}&#95;+$ (et $A$ déf pos $\Leftrightarrow \mathrm{sp}(A) \subset \mathbb{R}&#95;+^&#42;$).

</div>


<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) $A$ positive $\Rightarrow \mathrm{sp}(A) \subset \mathbb{R}&#95;+$ : $\lambda$ v.p., $AX = \lambda X$ ; ${}^t\overline{X}AX = \lambda&#92;&#44;{}^t\overline{X}X = \lambda&#92;&#44;\Vert X\Vert^2 \geq 0$ ; donc $\lambda \geq 0$.

2) $\mathrm{sp}(A) \subset \mathbb{R}&#95;+ \Rightarrow A$ positive : $(\lambda_i)$ v.p., $(e_i)$ bon ; $x = \sum x_k e_k$ ; $Ax = \sum \lambda_k x_k e_k$ ; ${}^t\overline{X}AX = \sum \lambda_k&#92;&#44;&#124;x_k&#124;^2 \geq 0$.

</div>

## VIII. Réduction simultanée de deux formes hermitiennes dont l'une est définie positive

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ e.v. de dim finie ; $h_0$ déf pos sur $E$, $h_1 \in \mathcal{H}(E)$ ; alors il existe une base orthonormée pour $h_0$ et orthogonale pour $h_1$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Interprétation matricielle</span>

$A$ h.d. pos, $B$ hermitienne ; alors $\exists P \in \mathrm{GL}&#95;n(\mathbb{C})$ tel que $P^&#42;A&#92;&#44;P = I$ et $P^&#42;B&#92;&#44;P = \Delta \in D_n(\mathbb{R})$ (on dit que $A$ et $B$ sont **congruentes** : $A = P^&#42;B&#92;&#44;P$ si $\exists P \in \mathrm{GL}&#95;n(\mathbb{C})$).

Toute $A$ h.d. pos est congruente à $I$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple (1)</span>

$A \in \mathcal{M}&#95;n(\mathbb{C})$ ; $\lambda_1,\dots,\lambda_n$ v.p. de $A$ ; comparer $\sum &#124;\lambda_i&#124;^2$ et $\sum&#95;{i,j} &#124;a&#95;{ij}&#124;^2$.

</div>

<div class="trnote-bloc" data-type="corrigé" data-page="006verso" data-note="résolution de l'exemple ① supprimée (tr(A*B), décomposition de Schur A = U T U*, inégalité sur les |t_ij|² et conséquence) : le scan 006verso contient le corrigé rédigé de cet exercice — jamais publié (règle du dépôt : seules les parties cours et les énoncés d'exercices sont publiés)"></div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple (2)</span>

$E$ hermitien de dim $n$, $u \in \mathcal{L}(E)$ ; $u$ normal ssi $\exists P \in U_n(\mathbb{C})$ tel que $A = P&#92;&#44;\Delta&#92;&#44;P^&#42;$ avec $\Delta$ diagonale ($A$ = matrice de $u$ dans une bon).

</div>

---
layout: chapitre
title: "Matrices"
numero: 3
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Spé"
niveau_slug: "math-spe"
partie: "Algèbre"
source: "Math/Math Spé/Algèbre/03 Matrices"
pages: 20
---

## I. Rappel

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$A$ = une matrice à $p$ lignes et $n$ colonnes à coef dans $K$ est une application $[&#92;&#33;[1,p]&#92;&#33;] \times [&#92;&#33;[1,n]&#92;&#33;] \to K$, $(i,j) \mapsto a&#95;{ij}$.

Notation matricielle : on écrit la matrice $\bigl(a&#95;{ij}\bigr)&#95;{(i,j)\in[&#92;&#33;[1,p]&#92;&#33;]\times[&#92;&#33;[1,n]&#92;&#33;]} = (a&#95;{ij})$, et on pose $m&#95;{ij} = a&#95;{ij}$ :

$$
\begin{pmatrix} \vdots & m_{ij} & \vdots \end{pmatrix}
$$

Cas particulier : lorsque $p = n$, $\mathcal{M}&#95;n(K) =$ ens des mat carrées d'ordre $n$ à coef ds $K$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$A, B \in \mathcal{M}&#95;{p,n}(K)$, $\lambda \in K$ :

$\lambda A = (\lambda a&#95;{ij})$, \quad $A + B = (a&#95;{ij} + b&#95;{ij})$.

Produit : $A \in \mathcal{M}&#95;{p,n}(K)$, $B \in \mathcal{M}&#95;{n,q}(K)$, alors $AB = (c&#95;{ij}) \in \mathcal{M}&#95;{p,q}(K)$ avec

$$
c_{ij} = \sum_{k=1}^{n} a_{ik}\,b_{kj}
$$

(opérations usuelles pour des anneaux).

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$\mathcal{M}&#95;{p,n}(K)$ est un $K$-ev de dim $n.p$ ; à une base est donnée par les matrices élémentaires $E&#95;{ij} \in \mathcal{M}&#95;{p,n}(K)$, $E&#95;{ij} = (\delta&#95;{ij})$.

Cas part : $\mathcal{M}&#95;n(K)$ est une $K$-algèbre ($\mathcal{L}(E)$ est une $K$-algèbre).

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$K$ corps commutatif. $E$ muni de lois $+$, $\cdot$ (loi externe de dom d'app $K$). On dit que $(E,+,\cdot)$ est une $K$-algèbre si :

1) $(E,+)$ est un $K$-cc
2) $(E,\times)$ est un anneau
3) $\forall (\lambda,\mu) \in K^2$, $\forall y \in E$, $\lambda(\mu y) = (\lambda\mu)y$

</div>


## II. Quelques calculs classiques

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$A \in \mathcal{M}&#95;n(K)$, $(i,j) \in [&#92;&#33;[1,n]&#92;&#33;]^2$ :

$$
E_{ij}A = \begin{pmatrix} 0 & & & 0 \\ \vdots & & & \vdots \\ a_{j1} & a_{j2} & \cdots & a_{jn} \\ \vdots & & & \vdots \\ 0 & & & 0 \end{pmatrix}\ \}^{i\text{ème ligne}}
$$

$$
AE_{ij} = \begin{pmatrix} 0 & \cdots & a_{1i} & \cdots & 0 \\ \vdots & & \vdots & & \vdots \\ 0 & \cdots & a_{ni} & \cdots & 0 \end{pmatrix}\ \}^{j\text{ème colonne}}
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) $C = AE&#95;{ij} = (c&#95;{pq})$, $A = (a&#95;{pq})$, $(i,j) \in [&#92;&#33;[1,n]&#92;&#33;]^2$, $E&#95;{ij} = (\delta&#95;{pq})$.

$c&#95;{pq} = \sum&#95;{k\in[&#92;&#33;[1,n]&#92;&#33;]} a&#95;{pk}&#92;&#44;(E&#95;{ij})&#95;{kq} = a&#95;{pi}&#92;&#44;\delta&#95;{qj}$.

On distingue 2 cas : 1) $q \neq j$ : $c&#95;{pq} = 0$, $\forall p$ ; 2) $q = j$ : $c&#95;{pj} = a&#95;{pi}$, $\forall p$.

b) à calcul direct : ${}^tD = {}^t({}^tA&#92;&#44;{}^t(E&#95;{ij})) = {}^tA&#92;&#44;E&#95;{ji}$, colonne $j$ de ${}^tA$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$\forall (i,j) \in [&#92;&#33;[1,n]&#92;&#33;]^2$, $V&#95;{ij} = I - E&#95;{ii} - E&#95;{jj} + E&#95;{ij} + E&#95;{ji}$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$AV&#95;{ij}$ = matrice obtenue en échangeant les lignes $i$ et $j$ de $A$ ; $V&#95;{ij}A$ = matrice obtenue en échangeant les colonnes $i$ et $j$ de $A$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$AV&#95;{ij} = (A - AE&#95;{ii} - AE&#95;{jj}) + AE&#95;{ij} + AE&#95;{ji}$, matrice déduite par permutation de la $i^{\text{ème}}$ et de la $j^{\text{ème}}$ ligne.

</div>

## III. Etude de la trace de $\mathcal{M}&#95;n(K)$

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$A \in \mathcal{M}&#95;n(K)$, $A = (a&#95;{ij})&#95;{(i,j)\in[&#92;&#33;[1,n]&#92;&#33;]^2}$ :

$$
\mathrm{tr}(A) = \sum_{i=1}^{n} a_{ii}
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$A, B \in \mathcal{M}&#95;n(K)$ : $\mathrm{tr}(AB) = \mathrm{tr}(BA)$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire</span>

$\mathrm{tr}(ABC) = \mathrm{tr}(CAB)$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

1) $\mathrm{tr} \in \mathcal{M}&#95;n(K)^&#42;$

2) soit $f \in (\mathcal{M}&#95;n(K))^&#42;$, alors il existe une matrice $F$ de $\mathcal{M}&#95;n(K)$ et une seule telle que $\forall A \in \mathcal{M}&#95;n(K)$, <span class="trnote" data-type="incertain" data-page="002" data-note="« + tr(FA) » lu tel quel sur le scan 002 ; la démo (scan 003) n'établit que f(A) = tr(^tF A) — le « + » reste à confirmer">$f(A) = \mathrm{tr}({}^tF A) + \mathrm{tr}(FA)$</span>.

</div>


<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) $f$ est linéaire.

2) soit $\varphi \in \mathcal{M}&#95;n(K)^&#42;$. $\forall (i,j) \in [&#92;&#33;[1,n]&#92;&#33;]^2$, on pose $\varphi&#95;{ij} = \varphi(E&#95;{ij})$ et $F = (\varphi&#95;{ij})&#95;{(i,j)\in[&#92;&#33;[1,n]&#92;&#33;]^2} \in \mathcal{M}&#95;n(K)$ ; alors $f(A) = \mathrm{tr}({}^tF A)$ convient, et $F$ existe alors elle est unique (elle coïncide avec $\varphi$ sur la base $(E&#95;{ij})$) : $\mathrm{tr}({}^tF)(E&#95;{ij}) = \varphi(E&#95;{ij})$, soit $\mathrm{tr}(E&#95;{ji}F) = \varphi&#95;{ij}$.

Synthèse : $\forall A = (a&#95;{ij}) \in \mathcal{M}&#95;n(K)$, $f(A) = \sum&#95;{i,j} a&#95;{ij}\varphi&#95;{ij} = \mathrm{tr}({}^tF A)$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

Soit $\mathcal{C}&#95;{\mathcal{M}&#95;n(K)}$ = « centre de $\mathcal{M}&#95;n(K)$ » = $&#92;&#123;A \in \mathcal{M}&#95;n(K) \mid \forall X \in \mathcal{M}&#95;n(K),&#92;&#32;AX = XA&#92;&#125;$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$\mathcal{C}&#95;{\mathcal{M}&#95;n(K)} = K&#92;&#44;\mathrm{Id}$ (« matrices scalaires »).

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Démontrons : $A \in \mathcal{C}&#95;{\mathcal{M}&#95;n(K)}$, $A = (a&#95;{ij})$, $X = (x&#95;{pq})$.

Alors $\forall (i,j)$, $\sum&#95;{k\in[&#92;&#33;[1,n]&#92;&#33;]} a&#95;{ik}x&#95;{kj} = \sum&#95;{k\in[&#92;&#33;[1,n]&#92;&#33;]} x&#95;{ik}a&#95;{kj}$.

En particulier pour $X \in \mathcal{D}&#95;n(K)$ (les matrices diagonales forment même une sous-algèbre) : $a&#95;{ij}(x&#95;{jj} - x&#95;{ii}) = 0$.

Prenons $(i,j)$ avec $i \neq j$, $x&#95;{ij} = 1$, $x&#95;{ii} = 0$ : $a&#95;{ij} = 0$.

$A \in \mathcal{C}&#95;{\mathcal{M}&#95;n(K)} \Rightarrow A \in \mathcal{D}&#95;n(K)$.

On repart de là : $\forall X$, $a&#95;{ii}x&#95;{ij} = x&#95;{ij}a&#95;{jj}$, $x&#95;{ij}(a&#95;{ii} - a&#95;{jj}) = 0$. Prenons $i,j$, $x&#95;{ij} = 1$ : $a&#95;{ii} = a&#95;{jj}$.

$\forall i$, $A = \lambda&#92;&#44;\mathrm{Id}$ ; alors $AX = \lambda X$.

Synthèse : $A = \lambda&#92;&#44;\mathrm{Id}$ alors $AX = \lambda X$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

Soit $f \in \mathcal{M}&#95;n(K)^&#42;$ telle que $\forall (X,Y) \in \mathcal{M}&#95;n(K)^2$, $f(XY) = f(YX)$ ; alors $\exists \lambda \in K$, $f = \lambda&#92;&#44;\mathrm{tr}$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

On synthétise : $\exists!&#92;&#32;F \in \mathcal{M}&#95;n(K)$ tq $f = \mathrm{tr}(\cdot F)$, $\forall A \in \mathcal{M}&#95;n(K)$, $f(A) = \mathrm{tr}(A&#92;&#44;F)$.

On va montrer que $F$ est une matrice scalaire.

Par hyp : $\forall (X,Y) \in (\mathcal{M}&#95;n(K))^2$, $f(XY) = f(YX)$, i.e. <span class="trnote" data-type="corrigé" data-page="003" data-note="scan 003 : on lit « tr(X(FY)) », cohérent avec l'étape suivante tr(X(YF−FY)) = 0 ; « x(yF) » corrigé en « X(FY) »">$\mathrm{tr}(XYF) = \mathrm{tr}(YXF) = \mathrm{tr}(X(FY))$</span> ; alors $\mathrm{tr}(X(YF - FY)) = 0$.

$\forall Y$, $YF - FY = 0$, $F \in \mathcal{C}&#95;{\mathcal{M}&#95;n(K)}$, $F = \lambda&#92;&#44;\mathrm{Id}$.

$f(A) = \mathrm{tr}(A&#92;&#44;\lambda&#92;&#44;\mathrm{Id}) = \lambda&#92;&#44;\mathrm{tr}&#92;&#44;A$.

</div>


## IV. Matrices et applications linéaires

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$E$ $K$-ev de dim $n$, $\mathcal{B} = (e_1,\dots,e_n)$ base de $E$ ; $F$ $K$-ev de dim $p$, $\mathcal{B}' = (e'&#95;1,\dots,e'&#95;p)$ base de $F$ ; $f \in \mathcal{L}(E,F)$.

On appelle **matrice de l'application linéaire** $f$ **relativement aux bases** $\mathcal{B}$ et $\mathcal{B}'$ la matrice $M = (a&#95;{ij})&#95;{\substack{1\le i\le p&#92;&#92; 1\le j\le n}} \in \mathcal{M}&#95;{p,n}(K) = \mathrm{Mat}(f,\mathcal{B},\mathcal{B}')$ où

$$
\forall j \in [\![1,n]\!],\quad f(e_j) = \sum_{i=1}^{p} a_{ij}\,e'_i
$$

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$E$ $K$-ev de dim $n$, $\mathcal{B}$ base ; $F$ $K$-ev de dim $p$, $\mathcal{B}'$ base ; alors

$$
\varphi : \mathcal{L}(E,F) \to \mathcal{M}_{p,n}(K),\quad f \mapsto \mathrm{Mat}(f,\mathcal{B},\mathcal{B}')
$$

est un isomorphisme d'ev.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire</span>

Si $F = E$, alors $\varphi : \mathcal{L}(E) \to \mathcal{M}&#95;n(K)$, $f \mapsto \mathrm{Mat}(f,\mathcal{B},\mathcal{B})$ est un isomorphisme d'algèbres.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire</span>

Soit $M \in \mathcal{M}&#95;{p,n}(K)$ ; alors $\exists!&#92;&#32;f \in \mathcal{L}(K^n, K^p)$ tq $\mathrm{Mat}\bigl(f,&#92;&#44;\mathcal{B}^{\mathrm{can}}\text{ de }K^n,&#92;&#32;\mathcal{B}^{\mathrm{can}}\text{ de }K^p\bigr) = M$, où $\mathcal{B}$ = base canonique de $K^n$ et $\mathcal{B}'$ = base canonique de $K^p$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

ex : $E \xrightarrow{f} F \xrightarrow{g} G$, dim $n$, $p$, bases $\mathcal{B}$, $\mathcal{B}'$, $\mathcal{B}''$ :

$$
\mathrm{Mat}(g\circ f,\mathcal{B},\mathcal{B}'') = \mathrm{Mat}(g,\mathcal{B}',\mathcal{B}'') \times \mathrm{Mat}(f,\mathcal{B},\mathcal{B}')
$$

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$E$ $K$-ev de dim $n$, $\mathcal{B} = (e_1,\dots,e_n)$ base de $E$. On appelle **matrice du système de vecteurs** $(\varepsilon_1,\dots,\varepsilon_n)$ **sur la base** $(e_1,\dots,e_n)$ la matrice de l'endomorphisme $f \in \mathcal{L}(E)$ tq $\forall i \in [&#92;&#33;[1,n]&#92;&#33;]$, $f(e_i) = \varepsilon_i$, relativement à $\mathcal{B}$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$f \in GL(E)$, $\mathcal{B} = (e_1,\dots,e_n)$ base de $E$ : alors $\mathrm{Mat}(f,\mathcal{B},\mathcal{B})$ est inversible.

$\mathrm{Mat}(f,\mathcal{B},\mathcal{B}')$ est appelée **matrice de passage** de la base $(e_1,\dots,e_n)$ vers la base $(\varepsilon_1,\dots,\varepsilon_n)$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire</span>

$E$ $K$-ev de dim $n$, $\mathcal{B} = (e_1,\dots,e_n)$ base de $E$ :

$$
GL(E) \to GL_n(K),\quad f \mapsto \mathrm{Mat}(f,\mathcal{B},\mathcal{B})
$$

est un isomorphisme de groupes.

</div>


<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème n°1</span>

$E$ $K$-ev de dim $n$, $\mathcal{B} = (e_1,\dots,e_n)$ base de $E$ ; $F$ $K$-ev de dim $p$, $\mathcal{B}' = (e'&#95;1,\dots,e'&#95;p)$ base de $F$ ; $f \in \mathcal{L}(E,F)$. On pose $\mathcal{B}^&#42; = (e_1^&#42;,\dots,e_n^&#42;)$ et $\mathcal{B}'^&#42; = (e_1'^&#42;,\dots,e_p'^&#42;)$ (bases duales) ; alors

$$
\mathrm{Mat}(f) = \bigl(e_i'^*(f(e_j))\bigr)_{(i,j)} = M \in \mathcal{M}_{p,n}(K)
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

${}^tf(e_j'^&#42;) = e_j'^&#42; \circ f = \sum&#95;{i=1}^{p} a&#95;{ij}&#92;&#44;e_i^&#42;$.

$\forall (i,j) \in [&#92;&#33;[1,n]&#92;&#33;]^2$, ${}^tf(e_j'^&#42;)(e_k) = a&#95;{kj}$.

${}^tf(e_i'^&#42;) = \sum&#95;{j=1}^{n} a&#95;{ij}&#92;&#44;e_j^&#42;$, et $\mathrm{Mat}({}^tf,\mathcal{B}'^&#42;,\mathcal{B}^&#42;) = {}^tA = {}^t\mathrm{Mat}(f,\mathcal{B},\mathcal{B}')$.

$f(e_j) = \sum&#95;{i=1}^{p} a&#95;{ij}&#92;&#44;e_i'$ ; $\forall (i,j)$, $e_i'^&#42;(f(e_j)) = \sum&#95;{k=1}^{p} a&#95;{kj}&#92;&#44;e_i'^&#42;(e_k') = a&#95;{ij}$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

On notera $P&#95;{\mathcal{B}}^{\mathcal{C}}$ la matrice de passage de $\mathcal{B}$ vers $\mathcal{C}$.

On a : $E$ $K$-ev de dim $n$, $\mathcal{B} = (e_1,\dots,e_n)$ base de $E$ et $\mathcal{C} = (c_1,\dots,c_n)$, alors $P&#95;{\mathcal{B}}^{\mathcal{C}} = \mathrm{Mat}(\mathrm{Id}&#95;E,\mathcal{C},\mathcal{B})$ mot d'un syst de vecteurs $(c_1,\dots,c_n)$ où $\mathcal{B} = (e_1,\dots,e_n)$ et $f(e_i) = c_i$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire</span>

$$
\bigl(P_{\mathcal{B}}^{\mathcal{C}}\bigr)^{-1} = P_{\mathcal{C}}^{\mathcal{B}}
$$

</div>

### Formule de changement de base

$E$ $K$-ev de dim $n$ : $\mathcal{B} = (e_1,\dots,e_n)$, $\mathcal{B}' = (e'&#95;1,\dots,e'&#95;n)$ bases.

Prenons $x \in E$, $X = \begin{pmatrix} x_1 &#92;&#92; \vdots &#92;&#92; x_n \end{pmatrix} \in K^n$, $X' = \begin{pmatrix} x'&#95;1 &#92;&#92; \vdots &#92;&#92; x'&#95;n \end{pmatrix} \in K^n$. Alors $x = \sum_i x_i e_i = \sum_i x'&#95;i e'&#95;i$, donc

$$
X_{\mathcal{B}} = P_{\mathcal{B}}^{\mathcal{B}'}\,X_{\mathcal{B}'}
$$

### Expression analytique d'une appl linéaire

$$
E \xrightarrow{f} F
$$

$\mathcal{B}(e_1,\dots,e_n)$, $\mathcal{B}'(e'&#95;1,\dots,e'&#95;p)$ bases. $\forall f \in \mathcal{L}(E,F)$, $x \in E$, $y = f(x)$ ; $M = \mathrm{Mat}(f,\mathcal{B},\mathcal{B}')$ ; $x = \sum x_i e_i$, $y = \sum y_i e'&#95;i$ ; $X = \begin{pmatrix} x_1&#92;&#92;\vdots&#92;&#92;x_n\end{pmatrix} \in K^n$, $Y = \begin{pmatrix} y_1&#92;&#92;\vdots&#92;&#92;y_p\end{pmatrix} \in K^p$ :

$$
\bigl(y = f(x)\bigr) \Leftrightarrow \bigl(Y = MX\bigr),\quad M \in \mathcal{M}_{p,n}(K)
$$


### Changement de base

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$\begin{cases} E : \mathcal{B} = (e_1,\dots,e_n),&#92;&#32;\mathcal{B}' = (e'&#95;1,\dots,e'&#95;n) &#92;&#92; F : \mathcal{C} = (c_1,\dots,c_p),&#92;&#32;\mathcal{C}' = (c'&#95;1,\dots,c'&#95;p) \end{cases}$

$P = P&#95;{\mathcal{B}}^{\mathcal{B}'}$, $Q = P&#95;{\mathcal{C}}^{\mathcal{C}'}$ ; $f \in \mathcal{L}(E,F)$, $M = \mathrm{Mat}(f,\mathcal{B},\mathcal{C})$ et $M' = \mathrm{Mat}(f,\mathcal{B}',\mathcal{C}')$ ; alors

$$
M' = Q^{-1} M P
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$$
\begin{CD} \mathcal{B} @>>> \mathcal{B}' \\ @VVV @VVV \\ \mathcal{C} @>>> \mathcal{C}' \end{CD}
$$

$Y = MX$, $Y' = M'X'$ ; $Y = QY'$, $X = PX'$ ; alors $M'X' = Y' = Q^{-1}Y = Q^{-1}MX = Q^{-1}MPX' = M'X'$, $\forall X$ ; donc $M' = Q^{-1}MP$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$M$ et $M' \in \mathcal{M}&#95;{p,n}(K)$ : on dit que $M$ et $M'$ sont **équivalentes** si $\exists Q \in GL_p(K)$ et $P \in GL_n(K)$ :

$$
M' = Q^{-1} M P
$$

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

On dit que 2 matrices $M, M' \in \mathcal{M}&#95;n(K)$ sont **semblables** si $\exists P \in GL_n(K)$ :

$$
M' = P M P^{-1}
$$

</div>

## V. Rang d'une matrice

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$E$ $K$-ev dim $n$, $F$ $K$-ev dim $p$, $u \in \mathcal{L}(E,F)$ ; alors $\mathrm{rg}&#92;&#44;u = \mathrm{rg}&#92;&#44;v$ si $\exists&#92;&#32;\alpha \in GL(E)$ tq $u = \beta \circ v \circ \alpha$, $\beta \in GL(F)$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Lemme</span>

$E \xrightarrow{f} F \xrightarrow{g} G$, $E,F,G$ $K$-ev de dim finie.

<span class="trnote" data-type="inferé" data-page="006">1) si $g$ injective, alors $\mathrm{rg}(g\circ f) = \mathrm{rg}(f)$
2) si $f$ surjective, alors $\mathrm{rg}(g\circ f) = \mathrm{rg}(g)$</span>

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Dans les deux cas : 1) $g(f(E)) = g(F)$, d'où $\dim g(f(E)) = \dim g(F) = \mathrm{rg}&#92;&#44;g = \mathrm{rg}(g\circ f)$ ; $\tilde f = f&#124;&#95;{\mathrm{Im}}$ ; $\mathrm{rg}&#92;&#44;\tilde f + \dim\ker\tilde f = \mathrm{rg}&#92;&#44;f = \mathrm{rg}(g\circ f) + \dim\ker g$.

</div>


<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) C.S : $\mathrm{rg}(\beta\circ u\circ\alpha) = \mathrm{rg}((\beta\circ u)\circ\alpha) = \mathrm{rg}(\beta\circ u) = \mathrm{rg}&#92;&#44;u$, $(\beta,\alpha) \in GL(F)\times GL(E)$.

2) $\mathrm{rg}&#92;&#44;u = \mathrm{rg}&#92;&#44;v \Leftarrow \exists&#92;&#32;v = \beta\circ u\circ\alpha$, $(\beta,\alpha) \in GL(F)\times GL(E)$.

$E = \ker u \oplus S$, $S \simeq \mathrm{Im}&#92;&#44;u$ ; $F = \mathrm{Im}&#92;&#44;u \oplus T$, $T \simeq$ (complement) ; $E = \ker v \oplus S'$, $F = \mathrm{Im}&#92;&#44;v \oplus T'$.

Commune : $\mathrm{rg}&#92;&#44;u = \mathrm{rg}&#92;&#44;v = r$ ; $\dim S = \dim S' = r$ et $\dim T = \dim T'$.

$(e_1,\dots,e_q)$ base de $\ker u$, $(e&#95;{q+1},\dots,e_n)$ base de $S$ ; base de $E$ $(e_1,\dots,e_n)$ ; $(\varepsilon_1,\dots,\varepsilon_r)$ base de $T$.

(lemme : $E = A\oplus B$, $(a_1,\dots,a_k)$ base de $A$, $(b_1,\dots,b_l)$ base de $B$ $\Rightarrow$ $(a_1,\dots,a_k,b_1,\dots,b_l)$ base de $E$)

On va construire $\alpha \in \mathcal{L}(E)$ tq $\forall i \in [&#92;&#33;[1,n]&#92;&#33;]$, $\alpha(e_i) = e_i$ ; $\alpha \in GL(E)$ ; $\forall i \in [&#92;&#33;[q+1,n]&#92;&#33;]$, $v(\alpha(e_i)) = 0$.

<span class="trnote" data-type="incertain" data-page="007" data-note="scan 007 : construction de α et β peu lisible (on lit « v = α∘u » avec la glose « u ↦ v ») — retranscrite telle quelle, démo incomplète">Soit $\alpha : S \xrightarrow{\sim} \mathrm{Im}&#92;&#44;u$, $\tilde e_i \mapsto u(e_i)$ ; $T \xrightarrow{\sim} \mathrm{Im}&#92;&#44;v$ ; restriction de $S$ et on a $v = \alpha$, $u \mapsto v$.</span>

L'image d'une base par un isom est une base : $(u(e_i))&#95;{i\in[&#92;&#33;[q+1,n]&#92;&#33;]}$ base de $\mathrm{Im}&#92;&#44;u$ ; $(v(\varepsilon_i))&#95;{i\in[&#92;&#33;[1,r]&#92;&#33;]}$ base de $\mathrm{Im}&#92;&#44;v$ ; $\forall i = q+1,\dots,n$, $\beta(u(e_i)) = v(\varepsilon_i)$ ; $\beta(w_j) = w'&#95;j$ ; $\beta \in GL(F)$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

On appelle $\mathrm{rg}(M) = \mathrm{rg}(f_M)$ où $f_M : K^n \to K^p$, $X \mapsto MX$ (écriture unique tq $\mathrm{Mat}(f) = M$).

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Rappel</span>

$\mathcal{B} = (e_1,\dots,e_n)$, $\mathcal{B}' = (e'&#95;1,\dots,e'&#95;p)$, $f_M : K^n \to K^p$ ; $M = \bigl(C_1(M) \mid \cdots \mid C_n(M)\bigr)$ avec $C_i(M) = \mathrm{col}&#95;i(M) \in K^p$ :

$$
\mathrm{rg}\,f_M = \mathrm{rg}\bigl(f_M(e_1),\dots,f_M(e_n)\bigr) = \dim\mathrm{Vect}\bigl(f_M(e_1),\dots,f_M(e_n)\bigr)
$$

$\mathrm{rg}&#92;&#44;M$ = nbr max de vecteurs colonne de $M$ linéairement indépendants.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

Le rang de $M \in \mathcal{M}&#95;{p,n}(K)$ est égal au rang de toute application linéaire que $M$ peut représenter.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Idée de démonstration</span>

$E \xrightarrow{f} F$, $f$ lin, $\dim E = n$, $\dim F = p$, $\mathcal{B} = (e_1,\dots,e_n)$ base de $E$, $\mathcal{B}' = (e'&#95;1,\dots,e'&#95;p)$ base de $F$ ; $M = \mathrm{Mat}(f,\mathcal{B},\mathcal{B}') \in \mathcal{M}&#95;{p,n}(K)$ ; $\varphi : K^n \xrightarrow{\sim} E$, $X \mapsto \sum x_i e_i$ ; $\psi : F \xrightarrow{\sim} K^p$ ; alors $f_M = \psi\circ f\circ\varphi$, donc $\mathrm{rg}&#92;&#44;M = \mathrm{rg}&#92;&#44;f_M = \mathrm{rg}&#92;&#44;f$.

</div>


<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$M \in \mathcal{M}&#95;{p,n}(K)$ : alors $\mathrm{rg}&#92;&#44;M = \mathrm{rg}&#92;&#44;{}^tM$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) vrai au cas de base ; 2) hérédité : $M'$ telle que $\mathrm{rg}&#92;&#44;{}^tM' = \mathrm{rg}&#92;&#44;M'$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire</span>

$\mathrm{rg}&#92;&#44;M$ = nbr max de lignes linéairement indépendantes.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$M \in \mathcal{M}&#95;{p,n}(K)$ :

$$
\mathrm{rg}\,M = \mathrm{rg}\,N \Leftrightarrow M \text{ et } N \text{ sont équivalentes}
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\Leftarrow$ : $M = QNP$, $Q \in GL_p(K)$, $P \in GL_n(K)$ $\Rightarrow$ $\exists&#92;&#32;\alpha \in GL(K^p)$, $\beta \in GL(K^n)$ tq $f_M = \alpha\circ f_N \circ \beta$ ; on a $\mathrm{rg}&#92;&#44;f_M = \mathrm{rg}&#92;&#44;f_N = \mathrm{rg}&#92;&#44;N$ donc $\mathrm{rg}&#92;&#44;M = \mathrm{rg}&#92;&#44;N$.

$K^n \xrightarrow{f_M} K^p$, $K^n \xrightarrow{f_N} K^p$ ; on a $\mathrm{rg}&#92;&#44;f_M = \mathrm{rg}&#92;&#44;f_N = \mathrm{rg}&#92;&#44;N$ ; donc $N = \Phi^{-1} M \Psi$ ; d'où $N = \Phi M \Psi$ (sous réserve de trouver des bases équivalentes).

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Attention</span>

$A, B \in \mathcal{M}&#95;n(K)$ : $A$ semblable à $B$ $\Rightarrow$ $A$ équivalente à $B$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Rappel</span>

Toute matrice $M \in \mathcal{M}&#95;{p,n}(K)$ de rang $r \in [&#92;&#33;[0,\min(p,n)]&#92;&#33;]$ est équivalente à

$$
J_n^r = \begin{pmatrix} I_r & 0 \\ 0 & 0 \end{pmatrix}
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Notation</span>

$\mathcal{T}&#95;n^+(K)$ = ens des matrices triang sup à coef ds $K$ ; $\mathcal{T}&#95;n^-(K)$ = ens des matrices « inf » à coef ds $K$.

$A \in \mathcal{T}&#95;n^+(K)$ : $A = (a&#95;{ij})$, $a&#95;{ij} = 0$ si $i > j$ ; \quad $A \in \mathcal{T}&#95;n^-(K)$ : $A = (a&#95;{ij})$, $a&#95;{ij} = 0$ si $i < j$.

</div>


## VI. Factorisation $A = LU$

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

Soit $A \in \mathcal{M}&#95;n(K)$, $A = (a&#95;{ij})&#95;{(i,j)\in[&#92;&#33;[1,n]&#92;&#33;]^2}$, avec $L \in \mathcal{T}&#95;n^-(K)$ à coef diagonaux $= 1$ et $U \in \mathcal{T}&#95;n^+(K)$ avec les coef diag $\neq 0$, tq $A = LU$ est unique. $\forall k \in [&#92;&#33;[1,n]&#92;&#33;]$,

$$
A_k = \begin{pmatrix} a_{11} & \cdots & a_{1k} \\ \vdots & & \vdots \\ a_{k1} & \cdots & a_{kk} \end{pmatrix} \text{ inversible}
$$

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Lemme</span>

$A \in \mathcal{M}&#95;n(K)$, par blocs $A = \begin{pmatrix} A&#95;{11} & A&#95;{12} &#92;&#92; A&#95;{21} & A&#95;{22} \end{pmatrix}$ ($p + q = n$) ; $B = \begin{pmatrix} B&#95;{11} & B&#95;{12} &#92;&#92; B&#95;{21} & B&#95;{22} \end{pmatrix}$ ; alors

$$
AB = \begin{pmatrix} A_{11}B_{11} + A_{12}B_{21} & A_{11}B_{12} + A_{12}B_{22} \\ A_{21}B_{11} + A_{22}B_{21} & A_{21}B_{12} + A_{22}B_{22} \end{pmatrix}
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Thm : 1) sup $A = LU$, $(\ell&#95;{ij}) = L$, $(u&#95;{ij}) = U$ ;

$A_k = (a&#95;{ij})&#95;{i,j\le k}$, $L_k = (\ell&#95;{ij})&#95;{i,j\le k}$, $U_k = (u&#95;{ij})&#95;{i,j\le k}$ ; alors $\forall k \in [&#92;&#33;[1,n]&#92;&#33;]$, $A_k = L_k U_k$ ;

$\det A_k = \det L_k\cdot\det U_k = 1\cdot\prod&#95;{i\le k} u&#95;{ii}$.

2) $\forall k$, $\det A_k \neq 0$ ; récurrence sur la taille de la matrice. $A = (a&#95;{ij})&#95;{i,j\le n}$, $\det A \neq 0$ ; $\forall j \le k$, $\det A_j \neq 0$ et $A_k = L_k U_k$.

$$
A_{k+1} = \begin{pmatrix} A_k & C \\ \Lambda & a_{k+1,k+1} \end{pmatrix} = \begin{pmatrix} L_k & 0 \\ X & 1 \end{pmatrix} \begin{pmatrix} U_k & Y \\ 0 & z \end{pmatrix}
$$

$XY + z = a&#95;{k+1,k+1}$ ; $\forall \lambda$, $\det U_k \neq 0$ et $A_k = L_k U_k$ $\Rightarrow$ $\exists!&#92;&#32;X$, $\Lambda = X U_k$ $\Leftrightarrow$ $X = \Lambda U_k^{-1}$ ; $C = L_k Y \Rightarrow Y = L_k^{-1}C$ ; récurrence, unicité.

</div>


## VII. Opérations élémentaires

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

On appelle **opérations élémentaires** sur une matrice $A \in \mathcal{M}&#95;{p,n}(K)$, $A = (L_1,\dots,L_p)$ en lignes, $(C_1,\dots,C_n)$ en colonnes, toute transfo de type :

a) $L_i \leftarrow L_i + \lambda L_j$, $\lambda \in K$, $i \neq j$ : $(I + \lambda E&#95;{ij})A$
b) $C_i \leftarrow C_i + \lambda C_j$, $\lambda \in K$, $i \neq j$ : $A(I + \lambda E&#95;{ij})$
c) $L_i \leftarrow \alpha L_i$, $\alpha \in K^&#42;$ : $D_i(\alpha)A$
d) $C_i \leftarrow \alpha C_i$, $\alpha \in K^&#42;$ : $A&#92;&#44;D_i(\alpha)$
e) permutation $L_i \leftrightarrow L_j$ : $V&#95;{ij}A$
f) permutation $C_i \leftrightarrow C_j$ : $A V&#95;{ij}$

avec $D_i(\alpha) = \mathrm{diag}(1,\dots,1,\underset{i}{\alpha},1,\dots,1)$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Les opérations élémentaires conservent le rang d'une matrice.

On a $\mathrm{rg}&#92;&#44;A = \mathrm{rg}&#92;&#44;A'$ $\Leftrightarrow$ $\mathrm{rg}&#92;&#44;f_A = \mathrm{rg}&#92;&#44;f&#95;{A'}$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Application</span>

Quand on a démontré l'existence d'une matrice ou plus, on peut multiplier cette matrice au moyen d'opérations élémentaires pour aboutir à une matrice « la plus simple possible » (triangulaire, présentation).

$A \mapsto T = (A \mid b)$ avec $b = \begin{pmatrix} a&#95;{1,n+1} &#92;&#92; \vdots &#92;&#92; a&#95;{p,n+1} \end{pmatrix}$ (système $(A\mid b)$, $n+1$ colonnes) ; on obtient une matrice avec des zéros en position triangulaire.

</div>

### Principe du Pivot de Gauss

$$
A = \begin{pmatrix} a_{11} & \cdots & a_{1n} \\ a_{21} & & \vdots \\ \vdots & & \vdots \\ a_{p1} & \cdots & a_{pn} \end{pmatrix}, \qquad b = a_{*,n+1}
$$

$A^0 = A$ ;

$$
A^1 = \begin{pmatrix} a_{11} & \cdots & a_{1n} \\ 0 & & \\ \vdots & \boxed{\phantom{xxx}} & \\ 0 & & \end{pmatrix}, \qquad L_i \leftarrow L_i - \frac{a_{i1}}{a_{11}}\,L_1
$$


et on reconnaît l'algorithme avec $A''$.

## VIII. Caractérisation du rang d'une matrice au moyen de matrices extraites

$A \in \mathcal{M}&#95;{p,n}(K)$, $1 \le p' \le p$, $1 \le n' \le n$ ; $I = &#92;&#123;\alpha_1,\dots,\alpha&#95;{p'}&#92;&#125;$, $J = &#92;&#123;\beta_1,\dots,\beta&#95;{n'}&#92;&#125;$, avec $1 \le \alpha_1 < \dots < \alpha&#95;{p'} \le p$ et $1 \le \beta_1 < \dots < \beta&#95;{n'} \le n$.

On appelle **matrice extraite** de $A$ relativement aux ensembles $I$ et $J$ la matrice $M&#95;{IJ}(A) \in \mathcal{M}&#95;{p',n'}(K)$ avec $M&#95;{IJ}(A) = (b&#95;{ij})&#95;{(i,j)\in[&#92;&#33;[1,p']&#92;&#33;]\times[&#92;&#33;[1,n']&#92;&#33;]}$ où $b&#95;{ij} = a&#95;{\alpha_i,\beta_j}$.

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$A \in \mathcal{M}&#95;{p,n}(K)$ ; $i \in [&#92;&#33;[1,p]&#92;&#33;]$, $j \in [&#92;&#33;[1,n]&#92;&#33;]$, $i' \in [&#92;&#33;[1,p]&#92;&#33;]$, $j' \in [&#92;&#33;[1,n]&#92;&#33;]$ : on dit que $M&#95;{ij}(A) \subset\subset M&#95;{i'j'}(A)$ si $i \le i'$, $j \le j'$ ; « $\subset\subset$ » relation d'ordre partiel sur $\mathcal{M}&#95;{p,n}(K)$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$A \in \mathcal{M}&#95;{p,n}(K)$ : $M&#95;{ij}(A)$ = matrice extraite de $A$ dont les lignes sont... On appelle **matrice bordante** de $M&#95;{ij}(A)$ toute matrice $M&#95;{i'j'}(A)$ où :

1) $M&#95;{ij}(A) \subset\subset M&#95;{i'j'}(A)$
2) Card $i' = $ Card $i + 1$ et Card $j' = $ Card $j + 1$

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$A \in \mathcal{M}&#95;{p,n}(K)$ :

1) s'il existe une matrice carrée inversible d'ordre $r$, $P$ extraite de $A$, alors $\mathrm{rg}&#92;&#44;A \ge r$
2) si de plus aucune bordante de $P$ n'est inversible, alors $\mathrm{rg}&#92;&#44;A = r$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire</span>

Le rang d'une matrice $A$ est l'ordre maximum des matrices carrées extraites de $A$ inversibles.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

On ne restreint pas la généralité en supposant que $P$ est en haut à gauche. Les opérations élémentaires conservent le rg d'une mat. $L_i \leftarrow \lambda L_i$, $\lambda \in K^&#42;$, $\mathrm{rg}&#92;&#44;A = \min(r,p)$.

$A = \bigl(C_1(A) \mid \cdots \mid C_n(A)\bigr)$, $\forall i \in [&#92;&#33;[1,r]&#92;&#33;]$, $C_i(P) \in K^r$. Comme $\varphi(C_i(A)) = C_i(P)$, la famille $(C_1(P),\dots,C_r(P))$ est libre de $K^r$ (lemme : $f : E \to F$ linéaire, $(e_i)&#95;{i\in I}$ famille de vecteurs de $E$, $(f(e_i))&#95;{i\in I}$ libre $\Rightarrow$ $(e_i)&#95;{i\in I}$ libre). $(C_1(A),\dots,C_r(A))$ libre.

</div>


<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite)</span>

$P = (a&#95;{\alpha_i,\beta_j}) \in GL_r(K)$ ; toute bordante de $P$ n'est pas inversible ; on pose $\mathrm{rg}&#92;&#44;A = r$ ; alors <span class="trnote" data-type="incertain" data-page="012" data-note="scan 012 : lecture incertaine des indices (C_r(P) vs C_{r+1}(P′), Vect(C_1(A)…C_r(A))) — conservé tel quel">$C_r(P) \in \mathrm{Vect}\bigl(C_1(A),\dots,C&#95;{r-1}(A)\bigr)$</span>.

$$
A = \begin{pmatrix} P & X \\ Y & Z \end{pmatrix}
$$

Soit $P'$ la matrice extraite d'ordre $r+1$, non inversible ; alors $\exists (\alpha_1,\dots,\alpha&#95;{r+1}) \in K^{r+1}$ non tous nuls tq $\sum_i \alpha_i&#92;&#44;C_i(P') = 0$. Supposons que $\alpha&#95;{r+1} = 0$ : alors $\sum&#95;{i\le r} \alpha_i&#92;&#44;C_i(P') = 0$, ce qui contredit l'indépendance de $P$ ; ainsi $\alpha&#95;{r+1} \neq 0$, d'où

$$
C_{r+1}(P') = \beta_1\,C_1(P') + \dots + \beta_r\,C_r(P'), \qquad \beta_i = -\frac{\alpha_i}{\alpha_{r+1}}
$$

On en déduit les coef $\beta_1,\dots,\beta_r$ sont indépendants de $\lambda$ ; la relation s'étend : $\forall \lambda \in [&#92;&#33;[r+1,p]&#92;&#33;]$,

$$
C_{r+1}(P'_\lambda) = \sum_{k=1}^{r} \beta_k\,C_k(P'_\lambda)
$$

d'où $\mathrm{rg}&#92;&#44;A = r$.

</div>


## Exercices (TD du 21/9/94)

<ol class="enonces">

<li>Soit $E$ $K$-ev dim finie $n \ge 1$, $p$ un projecteur de $E$. Montrer que $(I+p)$ est inversible, et expliciter l'inverse.</li>

<li>Soit $E$ $K$-ev dim finie, $u \in \mathcal{L}(E)$. Montrer qu'il existe $v \in GL(E)$ tel que $u \circ v \circ u = u$. En déduire que tout $u \in \mathcal{L}(E)$ est produit d'un projecteur et d'un automorphisme.</li>

<li>Soient $E$ et $F$ 2 $K$-ev dim finie ; $u, v \in \mathcal{L}(E,F)$. Montrer que :

$\bigl&#124;\mathrm{rg}(u) - \mathrm{rg}(v)\bigr&#124; \le \mathrm{rg}(u+v) \le \min\bigl(\dim E,\ \dim F,\ \mathrm{rg}&#92;&#44;u + \mathrm{rg}&#92;&#44;v\bigr)$
</li>

<li>(centrale) $E$ $K$-ev dim $n$ ($n \ge 1$) ; $f_1, f_2, \dots, f_n$ $n$ endomorphismes de $E$, nilpotents, et commutant deux à deux. Montrer que :

$\prod&#95;{i=1}^{n} f_i = 0$

(on pourra commencer par montrer que si $f \in \mathcal{L}(E)$ est nilpotent, et $F$ sev de $E$, $F \neq \emptyset$, $f$-stable, alors $\dim f(F) < \dim F$, puis montrer que si $g_1,\dots,g_n$ sont $n$ endomorphismes de $E$, commutant 2 à 2, et si $g = g_1^{\alpha_1}\cdots g_n^{\alpha_n}$ où les $\alpha_i \in \mathbb{N}$, alors, pour tout $i$, $\mathrm{Im}&#92;&#44;g$ est $g_i$-stable)</li>

<li>$E, F$ 2 $K$-ev dim finie, $f \in \mathcal{L}(E,F)$, $g \in \mathcal{L}(F,E)$ tels que $g\circ f\circ g = g$ et $f\circ g\circ f = f$.

1) Montrer que $E = \mathrm{Im}&#92;&#44;g \oplus \ker f$
2) Montrer que $\mathrm{rg}(g) = \mathrm{rg}(f)$.</li>

<li>Soient $A$ et $B$ dans $\mathcal{M}&#95;n(\mathbb{C})$ telles que : $\forall X \in \mathcal{M}&#95;n(\mathbb{C})$, $AXB = 0$. Montrer que $A = 0$ ou $B = 0$.</li>

<li>$E = \mathcal{C}([0,1],\mathbb{R})$ ; $E' = &#92;&#123;f \in E \mid \int_0^1 f = 0&#92;&#125;$ est un sev de $E$. Exhiber un supplémentaire de $E'$.</li>

<li>$\forall n \in \mathbb{N}^&#42;$, $p_n : \mathbb{R} \to \mathbb{R}$, $x \mapsto \arctan(nx)$. Montrer que $(p_n)&#95;{n\in\mathbb{N}^&#42;}$ est libre dans $\mathbb{R}^{\mathbb{R}}$.</li>

</ol>

<div class="trnote-bloc" data-type="illisible" data-page="014" data-note="page 014 illisible ou quasi vierge (transparence du verso) — non transcrite"></div>

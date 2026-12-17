---
layout: chapitre
title: "Formes bilinéaires symétriques et formes quadratiques"
numero: 9
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Spé"
niveau_slug: "math-spe"
partie: "Algèbre"
source: "Math/Math Spé/Algèbre/09 Formes bilinéaires symétriques et quadratiques"
pages: 18
---

<span class="trnote" data-type="inferé" data-page="001recto">$K$ corps tel que $\operatorname{car} K \neq 2$ (caractéristique $\neq 2$)</span>

## I. Généralités — Matrice d'une forme bilinéaire — Matrices congruentes

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition — Formes bilinéaires</span>

Soit $E$ un $K$-e.v. On appelle **forme bilinéaire** sur $E$ toute application $b : E \times E \to K$ linéaire par rapport à chaque variable.

Une application bilinéaire est dite **symétrique** si $\forall (x,y) \in E^2$, $b(x,y) = b(y,x)$ ; **antisymétrique** si $b(x,y) = -b(y,x)$.

On note $B(E)$ l'ensemble des applications bilinéaires sur $E$, $S(E)$ celles qui sont symétriques, $A(E)$ celles qui sont antisymétriques.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$B(E)$, $S(E)$, $A(E)$ sont des $K$-e.v.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété — Écriture d'une forme bilinéaire</span>

Soit $E$ un $K$-e.v. de dimension finie et $(e_i)$ une base de $E$. Pour $x = \sum x_i e_i$ et $y = \sum y_i e_i$ :

$$
b(x,y) = \sum_{i,j \in \llbracket 1,n \rrbracket} x_i y_j\, b(e_i,e_j)
$$

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition — Matrice d'une forme bilinéaire dans une base</span>

Soit $b \in B(E)$ et $(e_i)$ une base de $E$. On appelle **matrice de $b$ dans la base $(e_i)$** la matrice $\Pi = (m&#95;{ij})$ où $m&#95;{ij} = b(e_i,e_j)$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Conséquence — Formule matricielle</span>

Si $x = \sum x_i e_i$ et $y = \sum y_i e_i$, avec $X = \begin{pmatrix} x_1 \\ \vdots \\ x_n \end{pmatrix}$ et $Y = \begin{pmatrix} y_1 \\ \vdots \\ y_n \end{pmatrix}$ dans $K^n$ :

$$
b(x,y) = {}^tX\, \Pi\, Y \in K, \qquad b(y,x) = {}^tY\, \Pi\, X
$$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété — Isomorphisme avec les matrices</span>

$B(E)$ est isomorphe à $M_n(K)$ lorsque $E$ est de dimension $n$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Soit $(e_i)$ une base de $E$. Considérons l'application $\varphi : B(E) \to M_n(K)$, $b \mapsto \Pi = \operatorname{mat}(b, (e_i))$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$S(E)$ est isomorphe à $S_n(K)$, et $\dim S(E) = \dfrac{n(n+1)}{2}$.

</div>


<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété — Caractérisation des formes symétriques</span>

$E$ de dimension finie de dim $n$, $b \in B(E)$ : alors $b \in S(E)$ ssi la matrice de $b$ dans $(e_i)$ est symétrique.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

Les $b(e_i,e_j)$, pour $(i,j) \in &#92;&#91;&#91;1,n&#92;&#93;&#93;^2$, déterminent complètement $b$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Relation entre les matrices de $b$ dans deux bases de $E$</span>

$E$ de dimension finie de dim $n$, $b \in B(E)$, $(e_i)$ et $(e'&#95;i)$ deux bases de $E$. Notons $\Pi = \operatorname{mat}(b,(e_i))$, $\Pi' = \operatorname{mat}(b,(e'&#95;i))$, et $P$ la matrice de passage de $(e_i)$ à $(e'&#95;i)$.

Pour $x = \sum x_i e_i = \sum x'&#95;i e'&#95;i$ et $y = \sum y_i e_i = \sum y'&#95;i e'&#95;i$, on a $X = P X'$, $Y = P Y'$, donc :

$$
b(x,y) = {}^tX\, \Pi\, Y = {}^tX'\, {}^tP\, \Pi\, P\, Y' = {}^tX'\, \Pi'\, Y'
$$

pour tout $(X,Y) \in (K^n)^2$. Donc $\Pi' = {}^tP&#92;&#44; \Pi&#92;&#44; P$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition — Matrices congruentes</span>

On dit que deux matrices $A$ et $B$ sont **congruentes** si $\exists P \in GL_n(K)$ telle que $A = {}^tP B P$ (c'est une relation d'équivalence).

</div>

## II. Formes non dégénérées — Rang d'une forme bilinéaire

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition — Forme non dégénérée</span>

Soit $E$ un $K$-e.v. et $b \in S(E)$. On définit :
- $J_1 : E \to E^&#42;$, $x \mapsto b(x,\cdot)$
- $J_2 : E \to E^&#42;$, $x \mapsto b(\cdot,x)$

On dit que $b$ est **non dégénérée** si $J_1$ et $J_2$ sont injectives.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Cas particulier d'un e.v. de dimension finie — application transposée</span>

Si $f : E \to F$ est linéaire (avec $E$, $F$ de dimension finie), on définit <span class="trnote" data-type="inferé" data-page="001verso">$f^&#42; : F^&#42; \\to E^&#42;$</span>, $\varphi \mapsto {}^t f(\varphi) = \varphi \circ f$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$E \xrightarrow{J_1} E^&#42;$, $E \xrightarrow{J} E^&#42;&#42;$ (isomorphisme canonique) : alors $J_1 = {}^tJ_2 \circ J$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Soit $x \in E$ : $J_1(x) = b(x,\cdot)$, où $b(x,\cdot) : E \to K$, $y \mapsto b(x,y) = b(\cdot,x)(y) = J_2(x)(y)$.

Ainsi $\forall x \in E$, $\forall y \in E$ : $J_1(x)(y) = b(x,y)$.

D'autre part $J : E \to E^&#42;&#42;$, $x \mapsto J(x) = \langle \cdot, x \rangle$, avec $J(x) : E^&#42; \to K$, $\varphi \mapsto \varphi(x)$.

Donc $J_1(x) = {}^tJ_2(J(x))$ pour tout $x \in E$.

</div>


<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

Ainsi, $q(x) = \sum&#95;{i,j \in &#92;&#91;&#91;1,n&#92;&#93;&#93;} a&#95;{ij} x_i x_j$, avec $(a&#95;{ij})$ presque nulle.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$E$ de dimension finie de dim $n$, $(e_i)$ base de $E$, $q \in Q(E)$, $q \neq 0$ : alors $q$ est un polynôme homogène de degré 2 à $n$ variables $(x_i)$ :

$$
q(x) = \sum_{i,j} m_{ij} x_i x_j = \sum_{i,j} a_{ij} x_i x_j
$$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété — Expression dans une base</span>

$E$ de dimension finie de dim $n$, $(e_i)$ base de $E$ :

$$
q : x = \sum x_i e_i \mapsto \sum_{i,j} a_{ij} x_i x_j
$$

<span class="trnote" data-type="corrigé" data-page="002recto" data-note="conclusion du scan 002recto : « alors q ∈ Q(E) »">Alors $q \in Q(E)$.</span>

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration — Forme symétrisée</span>

$$
q(x) = \sum_i a_{ii} x_i^2 + \frac{1}{2}\sum_{i \neq j} (a_{ij} + a_{ji})\, x_i x_j, \qquad m_{ij} = \frac{1}{2}(a_{ij} + a_{ji})
$$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple — Le déterminant sur $M_2(\mathbb R)$</span>

$E = M_2(\mathbb R)$, $q : E \to \mathbb R$, $A \mapsto \det A$ ; c'est une forme quadratique, et $\det(\lambda A) = \lambda^2 q(A)$.

Pour $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix} = aE&#95;{11} + bE&#95;{12} + cE&#95;{21} + dE&#95;{22}$ : $q(A) = ad - bc$.

Sa forme polaire est :

$$
b(A,B) = \frac{1}{4}\big(\det(A+B) - \det A - \det B\big) = \frac{1}{4}\big(ad' + a'd - bc' - b'c\big)
$$

pour $B = \begin{pmatrix} a' & b' \\ c' & d' \end{pmatrix}$.

Matrice de $q$ dans la base $(E&#95;{11}, E&#95;{12}, E&#95;{21}, E&#95;{22})$ :

$$
\begin{pmatrix}
0 & 0 & 0 & \frac{1}{2} \\
0 & 0 & \frac{1}{2} & 0 \\
0 & \frac{1}{2} & 0 & 0 \\
\frac{1}{2} & 0 & 0 & 0
\end{pmatrix}
$$

matrice non dégénérée.

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple — $A \mapsto \operatorname{tr}(A^2)$ sur $M_n(\mathbb R)$</span>

$q : M_n(\mathbb R) \to \mathbb R$, $A \mapsto \operatorname{tr}(A^2)$ ; on a bien $\operatorname{tr}((\lambda A)^2) = \lambda^2 q(A)$.

Sa forme polaire :

$$
b(A,B) = \frac{1}{2}\big(\operatorname{tr}((A+B)^2) - \operatorname{tr}(A^2) - \operatorname{tr}(B^2)\big) = \frac{1}{2}\operatorname{tr}(AB + BA) = \operatorname{tr}(AB)
$$

car $\operatorname{tr}(AB) = \operatorname{tr}(BA)$. Donc $b$ est une forme bilinéaire symétrique.

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple — Matrice antisymétrique</span>

$A \in M_n(\mathbb R)$ antisymétrique : l'application $\mathbb R^n \to \mathbb R$, $x \mapsto {}^t x A x$ est <span class="trnote" data-type="inferé" data-page="002recto">nulle sur $\mathbb R^n$</span>.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Regroupement des termes pour obtenir la forme polaire de $q$</span>

$q(x) = \sum_i m&#95;{ii} x_i^2 + \sum&#95;{i<j} a&#95;{ij} x_i x_j$, avec $x = (x_1,\dots,x_n)$ et $y = (y_1,\dots,y_n)$ :

- $x_i^2 \mapsto x_i y_i$
- $x_i x_j \mapsto \dfrac{1}{2}(x_i y_j + x_j y_i)$

Alors $b(x,y) = \sum_i m&#95;{ii} x_i y_i + \sum&#95;{i<j} m&#95;{ij}(x_i y_j + x_j y_i)$.

</div>


## III. Orthogonalité par rapport à $b \in S(E)$ (quelconque)

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition — Vecteurs orthogonaux</span>

Soit $b \in S(E)$, $x, y \in E$. On dit que $x$ et $y$ sont **orthogonaux** par rapport à $b$ si $b(x,y) = 0$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Rappel</span>

$b(x,y) = \dfrac{1}{4}\big(q(x+y) - q(x-y)\big)$ pour tout $x \in E$. Donc $0$ est orthogonal à tout vecteur.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition — Orthogonal d'un vecteur</span>

Soit $x \in E$ et $b \in S(E)$. On appelle **orthogonal de $x$** :

$$
x^\perp = \{ y \in E \mid b(x,y) = 0 \}
$$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

Pour $b \in S(E)$, $J_b : E \to E^&#42;$, $x \mapsto b(x,\cdot) = b(\cdot,x)$ ; alors $x^\perp = \ker\big(J_b(x)\big)$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition — Orthogonal d'une partie</span>

Soit $A$ une partie de $E$. On appelle **orthogonal de $A$** :

$$
A^\perp = \{ x \in E \mid \forall y \in A,\ b(x,y) = 0 \} = \bigcap_{y \in A} y^\perp
$$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

<span class="trnote" data-type="incertain" data-page="002verso" data-note="J(A)° ⊂ E* : le scan identifie E et E** (isomorphisme canonique) de façon implicite">$A^\perp = J(A)^\circ$, où $J(A)^\circ = &#92;&#123; \varphi \in E^&#42; \mid \varphi&#124;&#95;A = 0 &#92;&#125;$.</span>

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

- CN : soit $x \in A^\perp$. Alors $\forall y \in A$, $b(x,y) = 0$, donc $\forall y \in A$, $J(x)(y) = b(x,y) = 0$ ; ainsi $\varphi = J(x)$ vérifie $\varphi&#124;&#95;A = 0$, donc $x \in J(A)^\circ$.
- CS : soit $x \in J(A)^\circ$. Alors $\forall \varphi \in J(A)$, $\varphi(x) = 0$. Soit $y \in A$ : $J(y) \in J(A)$, donc $J(y)(x) = b(x,y) = 0$ pour tout $y \in A$. Donc $x \in A^\perp$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Soit $E$ de dimension finie et $b \in S(E)$. Alors :

1. $\forall A$, $A^\perp = (\operatorname{Vect} A)^\perp$
2. <span class="trnote" data-type="inferé" data-page="002verso">$&#92;&#123;0&#92;&#125;^\perp = E$</span>
3. $(A \cap B)^\perp \supset A^\perp + B^\perp$
4. $A \subset A^{\perp\perp}$
5. $(A + B)^\perp = A^\perp \cap B^\perp$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

$E^\perp = \ker J = &#92;&#123; x \in E \mid b(x,\cdot) = 0 &#92;&#125;$.

</div>


<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration (suite)</span>

<span class="trnote" data-type="illisible" data-page="003recto">$({}^tJ_b(x), J_b) = {}^tJ_b(J_b(x)) = J_b(x) \circ J_b$ ; on prend $y \in E$ : $({}^tJ_b \circ J_b(x))(y) = J_b(x)(J_b(y)) = \ldots$</span>

<span class="trnote" data-type="corrigé" data-page="003recto" data-note="conclusion du scan 003recto : « J_1(x) = ^tJ_2(J_E(x)) ∀x, donc J_1 = ^tJ_2 ∘ J_E » (et non ^tJ_b = J_b)">Donc pour tout $x \in E$ : $J_1(x) = {}^tJ_2(J(x))$, i.e. $J_1 = {}^tJ_2 \circ J$.</span>

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition — Rang d'une forme bilinéaire</span>

Soit $E$ de dimension finie, $b \in B(E)$ et $(e_i)$ une base de $E$. On pose $\Pi = (b(e_i,e_j))$. On appelle **rang de $b$** :

$$
\operatorname{rg} b = \operatorname{rg} \Pi
$$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Cette définition ne dépend pas de la base choisie de $E$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Soit $(e')$ une autre base ; alors $\Pi' = \operatorname{mat}(b, (e'))$ et $\Pi' = {}^tP&#92;&#44; \Pi&#92;&#44; P$ avec $P \in GL_n(K)$. Donc $\operatorname{rg} \Pi' = \operatorname{rg} \Pi$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$E$ de dimension finie de dim $n$, $b \in S(E)$ : alors $\operatorname{rg} b = \operatorname{rg} J_b$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Soit $(e_i)$ une base de $E$, $\Pi = (b(e_i,e_j))$, et $(e_i^&#42;)$ la base dualée. Cherchons la matrice de $J_b : (e_i) \to (e_i^&#42;)$ :

$$
\forall j \in \[[1,n\]],\quad J_b(e_j) = b(e_j,\cdot) = \sum_i b(e_j,e_i)\, e_i^*
$$

Donc $\operatorname{Mat}\big(J_b, (e_i), (e_i^&#42;)\big) = {}^t\Pi$, d'où $\operatorname{rg} J_b = \operatorname{rg} {}^t\Pi = \operatorname{rg} \Pi = \operatorname{rg} b$.

Par contre $\operatorname{Mat}\big({}^tJ_b, (e_i^&#42;), (e_i)\big) = \Pi$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$E$ de dimension finie de dim $n$, $b \in B(E)$ : alors $b$ est non dégénérée ssi la matrice de $b$ dans toute base de $E$ est inversible.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque pratique</span>

Si $\exists$ une base telle que $\operatorname{mat}(b) \in GL_n(K)$, alors $b$ est non dégénérée ; on peut se ramener à partir de n'importe quelle base.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

<span class="trnote" data-type="corrigé" data-page="003recto" data-note="scan 003recto : « lorsque b ∈ S(E), J_1 = J_2 »">Lorsque $b \in S(E)$, on a $J_1 = J_2$ (on note alors $J_b$ l'application commune).</span>

</div>

<span class="trnote" data-type="illisible" data-page="003recto">— Donc … $\Leftrightarrow b \in S(E)$ —</span>


## IV. Formes quadratiques

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition — Forme quadratique associée</span>

Soit $b \in S(E)$. On appelle **forme quadratique associée à $b$** l'application $q : E \to K$, $x \mapsto q(x) = b(x,x)$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Soit une forme quadratique $q$ (de forme polaire $b$). Alors :

1. $\forall (x,\lambda) \in E \times K$, $q(\lambda x) = \lambda^2 q(x)$
2. $b(x,y) = \dfrac{1}{2}\big(q(x+y) - q(x) - q(y)\big)$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

$b(x,y) = \dfrac{1}{4}\big(q(x+y) - q(x-y)\big)$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Schéma — Caractérisation des formes quadratiques</span>

Soit $q : E \to K$. Alors $q$ est une forme quadratique sur $E$ ssi :

1. $\forall \lambda \in K$, $\forall x \in E$, $q(\lambda x) = \lambda^2 q(x)$
2. l'application $(x,y) \mapsto \dfrac{1}{2}\big(q(x+y) - q(x) - q(y)\big)$ est une **forme polaire** de $q$, i.e. il existe une forme bilinéaire symétrique $B$ sur $E$ telle que $q$ soit la forme quadratique associée à $B$ (une f.b.s. sur $E$).

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

- CN : OK.
- CS : il suffit de vérifier que $B(x,x) = q(x)$ → avec 2) OK.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$Q(E)$ (ensemble des formes quadratiques sur $E$) est un $K$-e.v.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$Q(E) \simeq S(E)$ (isomorphisme).

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Conséquence</span>

$E$ de dimension finie de dim $n$ : alors <span class="trnote" data-type="inferé" data-page="003verso">$Q(E) \simeq S_n(K)$</span>.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Expression matricielle d'une forme quadratique</span>

$E$ de dimension finie de dim $n$, $(e_i)$ base de $E$, $X = (x_i)$ :

$$
q(x) = {}^tX\, \Pi\, X = \sum_i m_{ii} x_i^2 + 2\sum_{i<j} m_{ij} x_i x_j
$$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Notion de polynôme à plusieurs indéterminées</span>

On appelle **polynôme à $n$ indéterminées** $X_1,\dots,X_n$ sur $K$ toute expression

$$
P(X_1,\dots,X_n) = \sum_{\alpha \in \mathbb N^n} a_\alpha X_1^{\alpha_1} \cdots X_n^{\alpha_n}
$$

où $(a&#95;\alpha)&#95;{\alpha \in \mathbb N^n}$ est presque nulle.

<span class="trnote" data-type="corrigé" data-page="003verso" data-note="scan 003verso : degré « d » (et condition P ≠ 0), pas n">On dit que $P$ est **polynôme homogène de degré $d$** à $n$ indéterminées $X_1,\dots,X_n$ si $P \neq 0$ et si, pour tout $\alpha$ tel que $a&#95;\alpha \neq 0$, $\sum_i \alpha_i = d$.</span>

</div>


<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Conséquence</span>

Soit $b \in S(E)$ et $J : E \to E^&#42;$. Alors :

$$
b \text{ non dégénérée} \Leftrightarrow E^\perp = \{0\} \Leftrightarrow \ker J = \{0\}
$$

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition — Vecteur isotrope</span>

Soit $b \in S(E)$ et $x \in E$. On dit que $x$ est **isotrope** pour $b$ (ou pour $q$) si $b(x,x) = 0$ (i.e. $q(x) = 0$).

Conséquence : l'ensemble $S = &#92;&#123; x \in E \mid q(x) = 0 &#92;&#125;$ des vecteurs isotropes contient $0$ et est stable par homothétie.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

(On appelle noyau d'une f.b.s. le noyau de $J$.) Alors $\ker b \subset S$, avec $\ker b = \ker J \subset E^\perp$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Si $x \in \ker b$, alors $\forall y \in E$, $b(x,y) = 0$. Donc $b(x,x) = 0$, i.e. $x \in S$.

</div>

<div class="bloc contre-exemple" markdown="1">

<span class="bloc-titre">Contre-exemple</span>

$E = \mathbb R^2$, $x = (x_1,x_2)$, $y = (y_1,y_2)$ : <span class="trnote" data-type="inferé" data-page="004recto">$b(x,y) = x_1 y_2 + x_2 y_1$, $q(x) = 2x_1 x_2$</span>.

$$
\Pi = \operatorname{Mat}(b,(e_i)) = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}
$$

$\operatorname{rg} b = 2 = \operatorname{rg} \Pi$. Le vecteur $c = \binom{1}{0}$ est un vecteur isotrope, mais <span class="trnote" data-type="inferé" data-page="004recto">$c \notin \ker b$</span>.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition — Forme définie</span>

Soit $q \in Q(E)$ (ou $b \in S(E)$). On dit que $q$ est **définie** si $0$ est le seul vecteur isotrope.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Si $q \in Q(E)$ est définie, alors $q$ est non dégénérée, i.e. $b$ est non dégénérée.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Si $b$ est dégénérée, alors $\ker b \neq &#92;&#123;0&#92;&#125;$, i.e. $\exists x \in \ker b$, $x \neq 0$, d'où $\forall y \in E$, $b(x,y) = 0$. Donc $b(x,x) = 0 = q(x)$. Donc $q$ n'est pas définie.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété — Isotropie et orthogonalité</span>

Soient $x, y \in E$ deux vecteurs isotropes. Alors $x + y$ est isotrope $\Leftrightarrow$ $x$ et $y$ sont orthogonaux.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$q(x \pm y) = q(x) + q(y) \pm 2b(x,y) = 2b(x,y)$. Donc $q(x+y) = 0 \Leftrightarrow b(x,y) = 0$.

</div>


<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition — Base orthogonale, base orthonormale</span>

Soit $(e_i)&#95;{i \in I}$ une base de $E$ et $b \in S(E)$ :

- $(e_i)$ est une **base orthogonale** si $\forall i \neq j$, $b(e_i,e_j) = 0$
- $(e_i)$ est une **base orthonormale** si $\forall i,j$, $b(e_i,e_j) = \delta&#95;{ij}$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété — Caractérisation des sous-espaces non dégénérés</span>

Soit $E$ un $K$-e.v., $b \in S(E)$, $H$ un sev de $E$. Alors les 3 assertions suivantes sont équivalentes :

1. $H \cap H^\perp = &#92;&#123;0&#92;&#125;$
2. $\forall x \in H$, $x \neq 0 \Rightarrow x \notin H^\perp$
3. $b&#124;&#95;{H \times H}$ est non dégénérée

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

- (i) $\Rightarrow$ (iii) : soit $x \in H$ tel que $x \neq 0$ et $x \in H^\perp$ ; alors $b(x,y) = 0$ pour tout $y \in H$ (car $x \in H^\perp$), donc $x \in \ker\big(b&#124;&#95;{H \times H}\big)$ ; donc $b&#124;&#95;{H \times H}$ est dégénérée.
- (ii) $\Rightarrow$ (i) : soit $x \neq 0$, $x \in \ker\big(b&#124;&#95;{H \times H}\big)$ avec $x \in H$ ; alors $b(x,y) = 0$ pour tout $y$, donc $x \in H^\perp$ ; donc $H \cap H^\perp \neq &#92;&#123;0&#92;&#125;$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

Un sev $H$ vérifiant l'une des 3 assertions précédentes est appelé sev <span class="trnote" data-type="inferé" data-page="004verso">non isotrope</span> de $E$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition — Parties orthogonales</span>

On dit que 2 parties $A$ et $B$ de $E$ sont **orthogonales** si $A \subset B^\perp$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

$A \subset B^\perp \Leftrightarrow B \subset A^\perp$ (car $B \subset A^{\perp\perp}$ et réciproquement).

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition — Somme directe orthogonale</span>

Soit $E$ de dimension finie, $b \in S(E)$. On dit que $E$ est **somme directe orthogonale** des $E_i$ si $E = \bigoplus_i E_i$ avec $\forall i \neq j$, $E_i \perp E_j$ (i.e. $E_i \subset E_j^\perp$). On note $E = \bigoplus_i E_i$.

</div>


### Cas de la dimension finie

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété — Dimension de l'orthogonal</span>

$E$ de dimension finie de dim $n$, $b \in S(E)$, $H$ un sev de $E$ : alors

$$
\dim H + \dim H^\perp = n
$$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$H^\perp = (J(H))^\circ$.

$$
\dim H + \dim H^\perp = \dim H + \dim (J(H))^\circ = n + \dim H - \dim J(H)
$$

Soit $J_H : H \to H^&#42;$, $x \mapsto J_b(x)&#124;&#95;H$. Alors $\dim H = \dim \ker J_H + \dim J_b(H)$.

Donc $\dim H + \dim H^\perp = n + \dim \ker J_H$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Corollaire</span>

$E$ de dimension finie de dim $n$, $b \in S(E)$ non dégénérée, $H$ un sev de $E$ : alors $\dim H + \dim H^\perp = n = \dim E$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème — Existence d'une base orthogonale</span>

$E$ de dimension finie de dim $n$, $b \in S(E)$ : alors il existe une base orthogonale de $E$ pour $b$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Par récurrence sur $\dim E$ :

- $n = 1$ : OK.
- $\Pi(n) \Rightarrow \Pi(n+1)$ (e.v. de dimension finie).
- Si $q = 0$ : toute base est orthogonale.
- Si $q \neq 0$ : $\exists e_n \in E$, $q(e_n) \neq 0$. Posons $F = \operatorname{Vect}(e_n)$. Alors $F^\perp = &#92;&#123; x \in E \mid b(x,e_n) = 0 &#92;&#125; = \ker\big(b(\cdot,e_n)\big)$ ; comme $b(e_n,e_n) \neq 0$, on a $b(e_n,\cdot) \in E^&#42; \setminus &#92;&#123;0&#92;&#125;$.

Le noyau d'une forme linéaire est un hyperplan et $e_n \notin F^\perp$.

Donc $E = F \oplus F^\perp$ et $\dim F^\perp = n-1$. On applique $\Pi(n)$ à $q&#124;&#95;{F^\perp}$ : soit $(e_1,\dots,e&#95;{n-1})$ une base orthogonale de $F^\perp$.

Donc $(e_1,\dots,e_n)$ est une base orthogonale de $E$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Interprétation matricielle d'une base orthogonale</span>

$E$ de dimension finie de dim $n$, $q \in Q(E)$ de forme polaire $b$, $(e_i)$ base orthogonale : alors $\Pi = (b(e_i,e_j))$ est diagonale, avec $a_i = b(e_i,e_i)$ ; pour $x = \sum x_i e_i$ :

$$
q(x) = \sum a_i x_i^2
$$

S'il existe une base orthonormée sur $E$, alors la matrice est égale à $I_n$ et $q(x) = \sum x_i^2$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

Toute matrice symétrique (sur $K$) est congruente à une matrice diagonale.

</div>


## V. Cas d'un espace euclidien, dimension finie

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Rappel — Signes d'une forme quadratique</span>

Soit $q \in Q(E)$ :

- $q$ est une **forme positive** si $\forall x \in E$, $q(x) \geq 0$
- $q$ est **définie positive** si $q(x) > 0$ pour $x \neq 0$
- $q$ est **définie négative** si $q(x) < 0$ pour $x \neq 0$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$q \in Q(E)$ : $q$ définie positive ssi $q$ définie et « positive » (idem pour définie négative).

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$q \in Q(E)$ : si $q$ est définie, alors $q$ est positive ou négative.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Montrons que $q(x)$ et $q(y)$ sont de même signe pour tout $x,y \in E^2$, i.e. $q(x)q(y) \geq 0$.

Soit <span class="trnote" data-type="corrigé" data-page="005verso" data-note="coefficient 2λb(x,y), cohérent avec Δ′ = b(x,y)² − q(x)q(y) écrit plus bas"> $\lambda \mapsto q(x + \lambda y) = \lambda^2 q(y) + 2\lambda b(x,y) + q(x)$</span> (trinôme en $\lambda$).

Si $x \neq 0$ ou $y \neq 0$, ce trinôme admet au moins une racine ; si on a $\lambda_1, \lambda_2$ comme racines, avec $q$ définie, $x + \lambda y = 0$...

Donc $\Delta \leq 0$, i.e. $\Delta' = b(x,y)^2 - q(x)q(y) \leq 0$, d'où $\operatorname{sgn}(q(x)) = \operatorname{sgn}(q(y))$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Inégalité de Cauchy-Schwarz</span>

Si $q$ est positive, alors $b(x,y)^2 \leq q(x)q(y)$ ; si de plus $q$ est définie positive, alors on a l'égalité ssi $x$ et $y$ sont colinéaires.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$q$ forme quadratique définie positive ssi $q$ positive et non dégénérée.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Inégalité de Minkowski</span>

$q \in Q(E)$, $q$ positive : alors

$$
\sqrt{q(x+y)} \leq \sqrt{q(x)} + \sqrt{q(y)}
$$

si de plus $q$ est définie, alors on a l'égalité ssi $x$ et $y$ sont liés.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Si $q \geq 0$, alors $\ker q = \ker b = \ker J = &#92;&#123;0&#92;&#125;$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

- CN : OK.
- CS : prenons $x$ tel que $q(x) = 0$ ; soit $y \in E$ : $b(x,y)^2 \leq q(x)q(y) = 0$. Donc $x \in \ker J$.

</div>


<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

À $A \in S_n(\mathbb{R})$, on associe à $A$ : $q_A : \mathbb{R}^n \to \mathbb{R}$, $\mathscr{X} \mapsto {}^t\mathscr{X}A\mathscr{X} = q_A(\mathscr{X})$.

$A$ « déf pos », « déf neg », « pos », « neg » selon $q_A$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Rappel</span>

$A$ positive ssi $Sp(A) \subset \mathbb{R}^{+}$ ;

$A$ déf pos ssi $Sp(A) \subset \mathbb{R}^{+&#42;}$.

</div>

## VI. Réduction des formes quadratiques lorsque $E$ est un e.v. réel de dimension finie <span class="trnote" data-type="corrigé" data-page="006recto" data-note="titre du scan 006recto : « lorsque E est un e.v. réel »">(titre d'après le scan 006recto)</span>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$E$ eev de dim finie $n$, $q \in \mathcal{Q}(E)$, $r = rg(q)$ : alors il existe une base orthogonale $(e_1,\dots,e_n)$ pour $q$ :
1) $\forall i \in [&#92;&#33;1,r&#92;&#33;]$, $q(e_i) = 1$
2) $\forall i \in [&#92;&#33;r+1,n&#92;&#33;]$, $q(e_i) = 0$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Rappel</span>

$$
\Pi = \begin{pmatrix} I_r & 0 \\ 0 & 0 \end{pmatrix}
$$

$$
x = \sum_{i=1}^{n} \xi_i e_i \quad ; \quad q(x) = \sum \xi_i^2
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

D'après le thm de 1ʳᵉ base $\perp$, il existe une base $\perp$ $(e_1,\dots,e_n)$ (pour $q$). La matrice de $q$ dans $(e_1,\dots,e_n)$ est
$$
\begin{pmatrix} a_1 & & 0 \\ & \ddots & \\ 0 & & a_n \end{pmatrix}
$$
de rang $r$ = nbr de coeff non nuls de la diagonale, après une permutation près. On a
$$
\begin{pmatrix} a_1 & & 0 \\ & \ddots & \\ 0 & & a_r \end{pmatrix}
$$
matrice de $q$.

<span class="trnote" data-type="illisible" data-page="006recto" data-note="passage griffonné sur le scan (changement de variables ξ/β) — transcrit tel quel">$\forall x \in E$ : $q(x) = \sum \alpha_i \xi_i^2$ ; $x = \sum \xi_i e_i$ ; $q(x) = \sum (\beta_i\xi_i)^2$

$\forall i$ : $\exists \beta_i$, $x_i = \beta_i\xi_i$

$\forall i \in [&#92;&#33;1,r&#92;&#33;]$ : $x_i = \beta_i\xi_i$

$\forall i \in [&#92;&#33;r+1,n&#92;&#33;]$ : $x_i = \xi_i$

$$
\begin{pmatrix} \xi_1 \\ \vdots \\ \xi_n \end{pmatrix} = \begin{pmatrix} \beta_1 & & 0 \\ & \ddots & \\ 0 & & \beta_n \end{pmatrix}\begin{pmatrix} \xi_1' \\ \vdots \\ \xi_n' \end{pmatrix}
$$

Soit $(\xi_i') = \begin{pmatrix} \xi_1' \\ \vdots \\ \xi_n' \end{pmatrix}$ avec
$$
\xi_i' = \begin{cases} \xi_i, & i \in [\!r+1,n\!] \\ \beta_i^{-1}\xi_i, & i \in [\!1,r\!] \end{cases}
$$

Alors $(e_i)$ base $\perp$ et $\forall x = \sum x_i e_i$, $q(x) = \sum x_i^2$.</span>

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Corollaire</span>

$E$ eev, $\dim E = n$, $q \in \mathcal{Q}(E)$ non dégénérée : alors il existe sur $E$ une base orthonormale $(e_1,\dots,e_n)$ ;
i.e. : $x = \sum x_i e_i$, alors $q(x) = \sum x_i^2$.

i.e. : la matrice de $q$ dans une base quelconque est congruente à $I$ ;
$q \mapsto (e_i) \mapsto I$ ; relation de congruence : $\Pi = {}^tPIP$.

</div>


<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (d'inertie de Sylvester)</span>

(thm de réduction des endomorphismes dans un eev)

Soit $E$ eev dim $n$, $r = rg(q)$, $q \in \mathcal{Q}(E)$ : alors il existe $(e_i)$ base orthogonale de $E$ et $p \in [&#92;&#33;0,r&#92;&#33;]$ tq
i) $\forall i \in [&#92;&#33;1,p&#92;&#33;]$, $q(e_i) = 1$
ii) $\forall i \in [&#92;&#33;p+1,r&#92;&#33;]$, $q(e_i) = -1$
iii) $\forall i \in [&#92;&#33;r+1,n&#92;&#33;]$, $q(e_i) = 0$

De plus cet entier $p$ ne dépend que de $q$ et non de la base.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

la matrice de $q$ dans $(e_i)$ est
$$
\begin{pmatrix} I_p & & 0 \\ & -I_{r-p} & \\ 0 & & 0 \end{pmatrix}
$$
si $x = \sum x_i e_i$ alors
$$
q(x) = \sum_{i=1}^{p} x_i^2 - \sum_{i=p+1}^{r} x_i^2
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Sylvester

(1) Il existe $(e_i)$ base $\perp$ telle que la matrice de $q$ dans cette base soit
$$
\begin{pmatrix} a_1 & & 0 \\ & \ddots & \\ 0 & & a_r \end{pmatrix}
$$
$\forall i \in [&#92;&#33;1,r&#92;&#33;]$, $\alpha_i \neq 0$.

Soit $p$ l'entier de $[&#92;&#33;0,r&#92;&#33;]$ tel que, à une permutation près,
$\alpha_i > 0$ $\forall i \in [&#92;&#33;1,p&#92;&#33;]$ et $\alpha_i < 0$ $\forall i \in [&#92;&#33;p+1,r&#92;&#33;]$.

On pose $\forall i \in [&#92;&#33;1,p&#92;&#33;]$ : $e_i' = \frac{e_i}{\sqrt{\alpha_i}}$ ; $\forall i \in [&#92;&#33;p+1,r&#92;&#33;]$ : $e_i' = \frac{e_i}{\sqrt{-\alpha_i}}$ ; $\forall i \in [&#92;&#33;r+1,n&#92;&#33;]$ : $e_i' = e_i$.

Donc $x = \sum x_i' e_i'$, $q(x) = \sum&#95;{i=1}^{p} x_i'^2 - \sum&#95;{i=p+1}^{r} x_i'^2$.

(2) Invariance de $p$ :

Soit $F := \mathrm{Vect}(e_1,\dots,e_p)$, $G := \mathrm{Vect}(e&#95;{p+1},\dots,e_r)$ ; $F' := \mathrm{Vect}(e_1',\dots,e&#95;{p'}')$, $G' := \mathrm{Vect}(e&#95;{p'+1}',\dots,e&#95;{r}')$.

Soit $x \in F \cap G'$ : $q(x) = \sum&#95;{i=1}^{p} x_i'^2 \geq 0$ et $q(x) = -\sum&#95;{i=p+1}^{r} x_i'^2 \leq 0$.

Donc $F \cap G' = &#92;&#123;0&#92;&#125;$, d'où (de même) $F' \cap G = &#92;&#123;0&#92;&#125;$.

<span class="trnote" data-type="corrigé" data-page="006verso" data-note="scan 006verso : « dim B = p+r−p′ ≤ n » (et non ≤ r)">Donc $B = F \oplus G'$ : $\dim B = p + r - p' \le n$ et $\dim B = p' + r - p \le n$.</span>

Donc $p' \le p$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

<span class="trnote" data-type="corrigé" data-page="006verso" data-note="scan 006verso : le couple (α,β) ∈ ℕ², pas (p,q)">$E$ eev dim $n$, $q \in \mathcal{Q}(E)$. On appelle **signature** de $q$ le couple $(\alpha,\beta) \in \mathbb{N}^2$ où $\alpha$ = dimension maximale des sev $H$ de $E$ tels que $q&#95;{&#124;H}$ soit déf pos, et $\beta$ = dimension maximale des sev $H$ de $E$ tels que $q&#95;{&#124;H}$ soit déf nég.</span>

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$E$ eev dim $n$, $q \in \mathcal{Q}(E)$ : alors $sgn(q) = (p, r-p)$ avec $r = rg(q)$ ; $p$ défini ci-dessus.

</div>


<span class="trnote" data-type="illisible" data-page="007recto">Exercice … (ligne illisible en haut de page)</span>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$E$ eev dim $n$, $q \in \mathcal{Q}(E)$, définie positive : alors il existe une base orthonormale de $E$ (pour $q$).

Démonstration linéaire : $n = rg(q)$, alors $\exists$ base $\perp$ $(e_1,\dots,e_n)$ et mat $= \begin{pmatrix} a_1 & 0 \\ 0 & a_n \end{pmatrix}$.

$\forall i$ : $\alpha_i > 0$ et $\alpha_i \neq 0$.

$\forall i = 1 \to n$, $\varepsilon_i = \frac{e_i}{\sqrt{\alpha_i}}$ ;

$(\varepsilon_1,\dots,\varepsilon_n)$ bon de $E$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Corollaire</span>

$q \in \mathcal{Q}(E)$ déf nég : alors il existe une base $\perp$ de $E$ telle que $\mathrm{Mat}(q) = -I$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (thm : $sgn(q) = (n,0)$)</span>

Soit $H$ : $\dim H = \alpha$ et $q&#95;{&#124;H}$ déf pos ; $H'$ : $\dim H' = \beta$ et $q&#95;{&#124;H'}$ déf nég.

Alors il existe une base $\perp$ $(e_1,\dots,e&#95;{\alpha})$ de $H$, $(e&#95;{\alpha+1},\dots,e&#95;{\alpha+\beta})$ de $H'$ :
$H = \mathrm{Vect}(e_1,\dots,e&#95;\alpha)$, $H' = \mathrm{Vect}(e&#95;{\alpha+1},\dots,e&#95;{\alpha+\beta})$ ;
$E = H \oplus H' \oplus G$ ;
$(e_1,\dots,e&#95;\alpha,\dots,e_n)$ base $\perp$ pour $q&#95;{&#124;G}$, d'où $(e_1,\dots,e_n)$ base de $E$.

$$
\mathrm{Mat}(q) = \begin{pmatrix} I_\alpha & & & 0 \\ & -I_\beta & & \\ & & \ddots & \\ 0 & & & 0 \end{pmatrix}
$$

$\alpha + \beta \le r$ ; si $\alpha + \beta < r$, $\exists j$ : $\alpha_j \neq 0$
- si $\alpha_j > 0$ : $H_1 = \mathrm{Vect}(e_1,\dots,e&#95;\alpha, e_j)$, $q&#95;{&#124;H_1}$ déf pos → absurde
- si $\alpha_j < 0$ : $H_2 = \mathrm{Vect}(e&#95;{\alpha+1},\dots,e&#95;{\alpha+\beta}, e_j)$, $q&#95;{&#124;H_2}$ déf nég → absurde

Donc $\alpha + \beta = r$ car $\alpha + \beta \le r$ ; $\beta = r - \alpha$ ; $(\alpha; r-\alpha)$ ; donc $\alpha = p$ → OK.

$$
q(x) = \sum_{i=1}^{\alpha} x_i^2 - \sum_{i=\alpha+1}^{r} x_i^2
$$

</div>

## VII. Formes quadratiques équivalentes

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$q_1, q_2$ sont équivalentes ssi $\exists \varphi \in GL(E)$ : $q_1 = q_2 \circ \varphi$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$q_1 \circ \varphi = q_2 \Leftrightarrow \forall (x,y) \in E^2$, $b_1(\varphi(x),\varphi(y)) = b_2(x,y)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

On a $b_1(\varphi(x),\varphi(y)) = \frac14\big(q_1\circ\varphi(x+y) - q_1\circ\varphi(x) - q_1\circ\varphi(y)\big) = \frac12\big(q_2(x+y) - q_2(x) - q_2(y)\big) = b_2(x,y)$.

CS évident.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

« $q_1 \sim q_2$ » est une relation d'équivalence.

</div>

Interprétation matricielle : « $q_1 \sim q_2$ » en dim finie ; $A_1 = \mathrm{Mat}(q_1, \mathcal{B})$, $A_2 = \mathrm{Mat}(q_2, \mathcal{B})$ ;
$$
X = \begin{pmatrix} x_1 \\ \vdots \\ x_n \end{pmatrix} \quad ; \quad \varphi(x) \Leftrightarrow MX
$$


$$
\varphi(x) = \sum x_i \varphi(e_i) \quad ; \quad q_1\circ\varphi(x) = q_1\Big(\sum x_i \varphi(e_i)\Big) \quad ; \quad {}^t(MX)A_1(MX) = {}^tX{}^tMA_1MX = {}^tXA_2X
$$

Donc ${}^tMA_1M = A_2$.

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ eev dim $n$, $q_1, q_2 \in \mathcal{Q}(E)$ : alors $(q_1 \sim q_2) \Leftrightarrow rg(q_1) = rg(q_2)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

CN : $q_1\circ\varphi = q_2$ « ${}^tMA_1M = A_2$ » ; alors $A_1$ et $A_2$ sont congruentes, d'où $rg(A_1) = rg(A_2)$.

CS : $r = rg(q_1) = rg(q_2)$
$\exists (e_i)$ : $\forall x = \sum x_i e_i$, $q_1(x) = \sum x_i^2$
$\exists (e_i')$ : $\forall x = \sum y_i e_i'$, $q_2(x) = \sum y_i^2$
$q_1 \circ \varphi = q_2$
Soit $\varphi : e_i \mapsto e_i'$ ; $\varphi \in GL(E)$
$\forall x = \sum x_i e_i$ : $q_2\circ\varphi(x) = \sum x_i^2$ → on a $q_2\circ\varphi = q_1$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ eev dim finie, $q_1, q_2 \in \mathcal{Q}(E)$ : alors $(q_1 \sim q_2) \Leftrightarrow \big(rg(q_1) = rg(q_2)$ et $sgn(q_1) = sgn(q_2)\big)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

CN : on reprend la dém. précédente
$sgn(q_1) = (\alpha_1, r-\alpha_1)$ avec $H_1$ ; $sgn(q_2) = (\alpha_2, r-\alpha_2)$ avec $H_2$.
On a $q&#95;{&#124;H_1}$ déf pos, $q&#95;{&#124;H_2}$ déf pos
$\varphi$ : $q_1\circ\varphi = q_2$ ; $q_2$ déf pos sur $\varphi(H_1)$
Donc $\dim\varphi(H_1) = \dim H_1 = \alpha_1 \leq \alpha_2$
De même $\alpha_2 \leq \alpha_1$ ; donc $\alpha_1 = \alpha_2$.

CS : $r = rg(q_1) = rg(q_2)$ ; $sgn(q_1) = sgn(q_2) = (\alpha, r-\alpha)$
$\exists (e_i)$, $\forall x = \sum x_i e_i$ : $q_1(x) = \sum&#95;{i=1}^{\alpha} x_i^2 - \sum&#95;{i=\alpha+1}^{r} x_i^2$ et $q_2(x) = \sum&#95;{i=1}^{\alpha} y_i^2 - \sum&#95;{i=\alpha+1}^{r} y_i^2$
Soit $\varphi : e_i \mapsto e_i'$ ; $\exists$ tq $q_2\circ\varphi = q_1$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ eev dim finie, $q \in \mathcal{Q}(E)$, $F, G$ sev, $E = F \oplus G$, $q&#95;{&#124;F}$ déf pos, $q&#95;{&#124;G}$ déf nég : alors $q$ est non dégénérée et $sgn(q) = (\dim F, \dim G)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\alpha = \dim F$ ; $n-\alpha = \dim G$
$x = \sum x_i e_i$ ;
$$
q(x) = \sum_{i=1}^{\alpha} x_i^2 - \sum_{i=\alpha+1}^{n} x_i^2
$$

</div>


## VIII. Groupe orthogonal d'une forme quadratique

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$E$ eev, $q \in \mathcal{Q}(E)$ :
$$
O(q) = \{ \varphi \in GL(E) \mid q\circ\varphi = q \}
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$O(q)$ sseq de $GL(E)$ ; $O(q)$ est le **groupe orthogonal** de la forme quadratique $q$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) $\mathrm{Id}&#95;E \in O(q)$

2) $\varphi_1,\varphi_2 \in O(q)$ : $q\circ\varphi_1 = q \Rightarrow q\circ(\varphi_1\circ\varphi_2) = (q\circ\varphi_1)\circ\varphi_2 = q\circ\varphi_2 = q$

Donc $\varphi = \varphi_1\circ\varphi_2 \in O(q)$ ; $\varphi \mapsto$ automorphisme orthogonal.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$\varphi \in GL(E)$, $q \in \mathcal{Q}(E)$ : $(q\circ\varphi = q \Leftrightarrow b(\varphi(x),\varphi(y)) = b(x,y)$, $\forall (x,y) \in E^2)$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ eev, $q_1, q_2 \in \mathcal{Q}(E)$ : si $q_1 \sim q_2$ alors $O(q_1) \simeq O(q_2)$ (isomorphes).

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\phi : O(q_2) \to O(q_1)$, $\exists f$ tq $q_2 = q_1\circ\varphi$
$\omega \mapsto \psi(\omega) = ?$
$\omega \in O(q_2)$ d'où $q_2\circ\omega = q_2$
$q_1\circ(\varphi\circ\omega) = (q_1\circ\varphi)\circ\omega = q_2\circ\omega = q_2 = q_1\circ\varphi$
$q_1\circ(\varphi\circ\omega\circ\varphi^{-1}) = q_1$
Soit $\psi : \omega \mapsto \varphi\circ\omega\circ\varphi^{-1}$ ; $\psi$ morphisme
Car $\psi(\omega_1\circ\omega_2) = (\varphi\circ\omega_1\circ\varphi^{-1})\circ(\varphi\circ\omega_2\circ\varphi^{-1}) = \psi(\omega_1)\circ\psi(\omega_2)$
analyse : $\exists f!$, $\psi(f) = \omega$ : $\varphi^{-1}\circ f\circ\varphi = \omega$ → injectivité
synthèse : $\psi(\varphi\circ\omega\circ\varphi^{-1}) = \omega$ → surjectif
Donc $\psi$ bij
Et $q_2\circ(\psi(\omega)) = q_2\circ\varphi\circ\omega\circ\varphi^{-1} = q_1\circ\omega\circ\varphi\circ\varphi^{-1} = q_1\circ\varphi = q_2$ → ok.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Corollaire</span>

$E$ eev dim $n$, $q_1, q_2 \in \mathcal{Q}(E)$ déf pos : alors $O(q_1) \simeq O(q_2)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$rg(q_1) = n = rg(q_2)$ ; $\exists \varphi$ : $q_1\circ\varphi = q_2$ dc $O(q_1) \simeq O(q_2)$ ; $sgn(q_1) = sgn(q_2)$.

</div>


<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Conséquence</span>

$E$ eev dim finie : alors, à un isomorphisme de groupe près, il n'y a qu'un seul groupe orthogonal pour une forme déf pos.

</div>

Cas particulier : $\mathbb{R}^n$ muni de $\mathbb{R}^n \to \mathbb{R}$, $(x_1,\dots,x_n) \mapsto \sum x_i^2$ (f déf pos quad) ; $O(\sum x_i^2) = O(n,\mathbb{R})$ ; la base canonique de $\mathbb{R}^n$ est orthonormée pour la fbs $(x,y) \mapsto \sum x_i y_i$ : p.s. canonique.

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ eev dim finie, $q \in \mathcal{Q}(E)$ déf pos : alors $O(q) \simeq O(n,\mathbb{R})$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$(e_1,\dots,e_n)$ bon pour $q$ ; $\mathrm{Mat}(q,(e_i)) = I_n$
$\forall x = \sum x_i e_i$ : $q(x) = \sum x_i^2$
$\varphi : E \to \mathbb{R}^n$ ; $x = \sum x_i e_i \mapsto (x_1,\dots,x_n)$
$q : E \to \mathbb{R}$ ; $x = \sum x_i e_i \mapsto \sum x_i^2$
Soit $\psi : O(q) \to O(\mathbb{R}^n)$ ; $\omega \mapsto \varphi\circ\omega\circ\varphi^{-1}$ ; matriciellement $\psi(\omega) = O\omega O^{-1}$, $\psi(\omega)(u) = O\omega O^{-1}u$
à finir : $\forall \omega \in O(q)$, $\psi(\varphi\circ\omega\circ\varphi^{-1}) = \omega$ dc $\psi$ bij.

</div>

Interprétation et commentaires matriciels : $q\circ\varphi = q$, $q \in \mathcal{Q}(E)$, $\varphi \in GL(E)$ ; $(e_1,\dots,e_n)$ base de $E$ ; $\Pi = \mathrm{Mat}(q,(e_i))$ ; $A = \mathrm{Mat}(\varphi,(e_i),(e_i))$
« $q\circ\varphi = q$ » $\Leftrightarrow$ ${}^t(AX)\Pi AX = {}^tX\Pi X$
Donc ${}^tA\Pi A = \Pi$.

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Sur les matrices orthogonales à coef dans $\mathbb{R}$ :
- tout inverse à droite est inverse à gauche (en dim finie)
- on peut parler de matrices à coef dans $\mathbb{R}$ ou $\mathbb{C}$
- le groupe $O(n)$ n'est pas compact.

</div>

## IX. Décomposition d'une forme quadratique en une somme de carrés

$q \in \mathcal{Q}(\mathbb{K}^n)$ : on appelle **réduction en carrés** toute décomposition du type
$$
q(x) = \sum \lambda_i u_i(x)^2
$$
où $\lambda_i \in \mathbb{K}^{&#42;}$ et les $u_i$ sont des formes linéaires sur $\mathbb{K}^n$ linéairement indépendantes.

La donnée de la réduction en carrés d'une $q$ revient à se donner une base orthogonale pour $q$.


Soit $(e_i^{&#42;})$ base $\perp$ pour $q$ : la matrice de $q$ dans $(e_i)$ est
$$
\begin{pmatrix} \lambda_1 & & 0 \\ & \ddots & \\ 0 & & \lambda_r \end{pmatrix} \quad \forall i,\ \lambda_i \neq 0
$$
Alors $q(x) = q\big(\sum x_i e_i^{&#42;}\big) = \sum \lambda_i x_i^2$.

On a introduit $(e_1^{&#42;},\dots,e_n^{&#42;})$ base duale de $(e_i)$ ; alors $\forall i$, $e_i^{&#42;}(x) = x_i$.

Donc $q(x) = \sum \lambda_i e_i^{&#42;}(x)^2$, i.e. $q = \sum \lambda_i e_i^{&#42;2}$.

Donc si $q = \sum \lambda_i u_i^2$ avec $\forall i\ \lambda_i \neq 0$ ($\lambda_i$ libres dans $\mathbb{K}^{&#42;n}$) et $(u_1,\dots,u_n)$ base de $(\mathbb{K}^n)^{&#42;}$,
alors (thm de dualité) $\exists (e_i) \in \mathbb{K}^n$ dont $(u_i)$ est la base duale ;
alors $(e_i)$ base $\perp$ pour $q$ :
$x = \sum x_i e_i$ ; $u_i(x) = x_i$ car $u_i(e_j) = \delta&#95;{ij}$
Donc $q\big(\sum x_i e_i\big) = \sum \lambda_i x_i^2$ et $A = \begin{pmatrix} \lambda_1 & & 0 \\ & \ddots & \\ 0 & & \lambda_r \end{pmatrix}$ → $rg(A) = rg(q) = r$.

### Méthode de Gauss pour une réduction effective

$$
q(x_1,\dots,x_n) = \sum_{i,j\le n} a_{ij}x_ix_j = \sum_{i\le n} a_{ii}x_i^2 + 2\sum_{i<j\le n} a_{ij}x_ix_j
$$

$q \neq 0$ ; par récurrence sur $n$ :
si $n = 1$ : $q(x) = a&#95;{11}x^2$, i.e. $q = a&#95;{11}u_1^2$ avec $u_1 = \mathrm{Id}$.

H(n) : si $q$ (forme quadratique) non nulle sur $\mathbb{K}^n$, $r = rg(q)$, alors $q(x) = \sum \lambda_i u_i^2(x)$ avec $(u_i)$ libres (formes linéaires).

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

(1) 1er cas : $\exists i$, $a&#95;{ii} \neq 0$ ; à une renumérotation près, on suppose $a&#95;{11} \neq 0$.

$$
q(x) = a_{11}x_1^2 + \Big(2\sum_{j=2}^{n} a_{1j}x_j\Big)x_1 + \sum_{2\le i,j\le n} a_{ij}x_ix_j + 2\sum_{2\le i<j\le n} a_{ij}x_ix_j
$$
$$
= a_{11}x_1^2 + S(x_2,\dots,x_n)x_1 + T(x_2,\dots,x_n)
$$
$$
= a_{11}\Big(x_1 + \frac{S}{a_{11}}\Big)^2 - \frac{S^2}{a_{11}} + T
$$
avec $\tilde f = T - \frac{S^2}{a&#95;{11}}$ forme quadratique sur $\mathbb{K}^{n-1}$.

Par H(n−1) : $\tilde f = \sum&#95;{i=2}^{n} \lambda_i \hat u_i(x_2,\dots,x_n)^2$, d'où
$$
q(x) = a_{11}\Big(x_1 + \frac{S}{a_{11}}\Big)^2 + \sum_{i=2}^{n} \lambda_i \hat u_i^2(x_2,\dots,x_n)
$$

Soit $\tilde q_1 : x \mapsto x_1 + \frac{S}{a&#95;{11}}(x_2,\dots,x_n)$ (forme linéaire), et $\tilde q_i$ ($i \geq 2$) les $\hat u_i$ prolongées à $\mathbb{K}^n$ ;
alors $q(x) = \sum&#95;{i=1}^{n} \lambda_i \tilde q_i^2(x)$.

On pose $u_i = \tilde q_i \circ p_i$ où $p_i$ est la projection sur $\mathrm{Vect}(e_2,\dots,e_n)$ parallèlement à $e_1$ (pour $i \geq 2$), et $u_1 = \tilde q_1$ ;
alors $q = \sum&#95;{i=1}^{n} \lambda_i u_i^2$.

Montrons que $(u_1,\dots,u_n)$ est libre dans $(\mathbb{K}^n)^{&#42;}$ : $(e_i^{&#42;})$ base canonique de $(\mathbb{K}^n)^{&#42;}$ ; la matrice du système de vecteurs $(u_1,\dots,u_n)$ sur $(e_1^{&#42;},\dots,e_n^{&#42;})$ est
$$
A' = \begin{pmatrix} 1 & 0 \\ X & A \end{pmatrix}
$$
où $A$ est la matrice du système $(\hat u_1,\dots,\hat u_n)$ sur $(e_1^{&#42;},\dots,e_n^{&#42;})$.

On a $rg(A') = rg(A) + 1$ ; $(u_1,\dots,u_n)$ libre ; les $\lambda_i \neq 0$ ; $q = \sum \lambda_i u_i^2$ ; $rg(q) = r$.

(2) 2e cas : $\forall i$, $a&#95;{ii} = 0$ ; $\exists (i,j)$, $i \neq j$, $a&#95;{ij} \neq 0$.

Sans restreindre la généralité, $a&#95;{12} \neq 0$.
$$
q(x) = 2\sum_{i<j\le n} a_{ij}x_ix_j
$$
$$
= 2\Big[\Big(\sum_{j=2}^{n} a_{1j}x_j\Big)x_1 + \Big(\sum_{j=3}^{n} a_{2j}x_j\Big)x_2 + \sum_{3\le i<j\le n} a_{ij}x_ix_j\Big]
$$
$$
= 2a_{12}x_1x_2 + 2\Big[\Big(\sum_{j=3}^{n} a_{1j}x_j\Big)x_1 + \Big(\sum_{j=3}^{n} a_{2j}x_j\Big)x_2 + \cdots\Big]
$$

</div>


$$
q(x) = \alpha x_1x_2 + S(x_2,\dots,x_n)x_1 + T(x_2,\dots,x_n)x_2 + \varphi(x_2,\dots,x_n)
$$
où $S, T$ sont des formes linéaires sur $(x_2,\dots,x_n)$ et $\varphi$ une forme quadratique sur $(x_2,\dots,x_n)$ :
$$
q(x) = \alpha\Big(x_1 + \frac{T}{\alpha}\Big)\Big(x_2 + \frac{S}{\alpha}\Big) + \Big(\varphi - \frac{ST}{\alpha}\Big)
$$

Et
$$
\Big(x_1 + \frac{T}{\alpha}\Big)\Big(x_2 + \frac{S}{\alpha}\Big) = \frac14\Big[\Big(x_1+x_2+\frac{T+S}{\alpha}\Big)^2 - \Big(x_1-x_2+\frac{T-S}{\alpha}\Big)^2\Big]
$$

Par H(n−1) : $\varphi - \frac{ST}{\alpha} = \sum&#95;{i\ge3} \tilde\lambda_i \tilde u_i(x_2,\dots,x_n)^2$, avec $u_1 = x_1+x_2+\frac{T+S}{\alpha}$ et $u_2 = x_1-x_2+\frac{T-S}{\alpha}$
où les $\lambda_i \neq 0$ ; $(u_i)$ libre.
Soit $p_i$ la projection sur $\mathrm{Vect}(e_3,\dots,e_n)$ parallèlement à $\mathrm{Vect}(e_1,e_2)$ ; $u_i = \tilde q_i \circ p_i$ ; $\lambda_1 = \frac{\alpha}{4}$, $\lambda_2 = -\frac{\alpha}{4}$ ;
$$
q(x) = \sum_{i=1}^{n} \lambda_i u_i^2
$$

$(e_i)$ base canonique de $\mathbb{K}^n$ ; $(e_i^{&#42;})$ base duale.
Matrice du système $(u_1,\dots,u_n)$ sur $(e_1^{&#42;},\dots,e_n^{&#42;})$ :
<span class="trnote" data-type="corrigé" data-page="009verso" data-note="ligne (1, −1, 0) : cohérent avec u_2 = x_1 − x_2 + (T−S)/α défini plus haut">$A' = \begin{pmatrix} 1 & 1 & 0 \\ 1 & -1 & 0 \\ X & & A \end{pmatrix}$</span>
$A = \mathrm{Mat}(\tilde u_2,\dots,\tilde u_n)$ sur $(e_3^{&#42;},\dots,e_n^{&#42;})$ ;
$rg(A') = rg(A) + 2$
<span class="trnote" data-type="illisible" data-page="009verso">(les nbr des λᵢ ≠ 0 donc le rang …)</span>

<span class="trnote" data-type="corrigé" data-page="009verso" data-note="3 blocs « ex » du scan 009verso supprimés : ils contenaient les résolutions (rg/sgn de xy+yz+zx, ker/rg/sgn de Σ c_ij(x_i−x_j)², réduction de Gauss et spectre de l'exercice « À faire ») — règle du dépôt : jamais de résolution publiée">ex. du scan 009verso : énoncés conservés ci-dessous, résolutions supprimées</span>

**À faire :**

<ol class="enonces">
<li>$q(x,y,z) = x^2 + 2y^2 + 3z^2 + xy - yz - 2zx$</li>
</ol>

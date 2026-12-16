---
layout: chapitre
title: "Champs de vecteurs"
numero: 23
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Spé"
niveau_slug: "math-spe"
partie: "Analyse"
source: "Math/Math Spé/Analyse/23 Champs de vecteurs"
pages: 4
---


## I. Généralités

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Champ de vecteurs</span>

Soit $E$ un $\mathbb{R}$-espace vectoriel de dimension finie ; $\Omega \subset E$, $\Omega$ ouvert.

On appelle **champ de vecteurs** sur $\Omega$ toute application $f : \Omega \to E$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Métrique, ouverts et différentiabilité</span>

$(E, \lVert \cdot \rVert)$ :

$$
d(a,b) = \lVert a-b \rVert
$$

- $A$ ouvert de $E$ si $\forall x \in A,\ \exists \varepsilon > 0,\ B(x,\varepsilon) \subset A$ ;
- topologie sur $E$ : topologie métrique de $d$ ;
- $\Omega$ ouvert de $E$ ;
- $f : \Omega \to E$ ;
- $f$ différentiable en $a \in \Omega$ si
$$
\lim_{u \to 0,\ u \in E} \frac{f(a+u) - f(a) - L(u)}{\lVert u \rVert} = 0
$$
avec $L \in \mathcal{L}(E)$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Vectorialisation de $E$</span>

On peut aussi vectorialiser $E$, en choisissant une origine.

Prenons $O \in E$ ; <span class="trnote" data-type="inferé" data-page="001" data-note="formule peu lisible : t : a ↦ vecteur Oa, norme du vecteur bc">$t : a \mapsto \overrightarrow{Oa}$ avec $d(b,c) = \lVert \overrightarrow{bc} \rVert$</span>.

Alors $E$ est un ouvert de $\vec{E}$ (structure vectorielle canonique) ;

$f$ différentiable en $a$ (application linéaire) : <span class="trnote" data-type="inferé" data-page="001" data-note="limite peu lisible">$\lim&#95;{\lVert u \rVert \to 0} \dfrac{f(a+u) - f(a) - L(u)}{\lVert u \rVert} = 0$</span>.

</div>

## II. Divergence

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Divergence</span>

$f : \Omega \to E$ ; $\Omega$ ouvert de $E$ ; on suppose que $f$ est différentiable sur $\Omega$.

Alors $\forall m \in \Omega$, on appelle **divergence** de $f$ en $m$, notée
$$
\operatorname{div} f(m) = \operatorname{Tr}\bigl(\mathrm{d}f(m)\bigr)
$$
(si $\mathrm{d}f(m) \in \mathcal{L}(E)$).

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Invariance par changement de base</span>

(déf. en $m$) : la divergence est invariante par changement de base.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Espace des champs de vecteurs</span>

$\mathcal{V}(\Omega,E)$ : $\mathbb{R}$-espace vectoriel des champs de vecteurs définis sur $\Omega$ ;

$\mathcal{V}&#95;1(\Omega,E)$ : champs de vecteurs différentiables sur $\Omega$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Linéarité de la divergence</span>

$\varphi : \mathcal{V}(\Omega,E) \to$ <span class="trnote" data-type="inferé" data-page="001" data-note="codomaine : fonctions Ω → ℝ">$\mathbb{R}^{\Omega}$</span>, $F \mapsto \operatorname{div} F$ ;

alors $\varphi$ est linéaire.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Application : divergence dans une base</span>

$E$ muni de la <span class="trnote" data-type="corrigé" data-page="001" data-note="scan 001verso : « (eᵢ) bonne de E »">bonne base</span> $(e_i)$ ;

$F \in \mathcal{V}(\Omega,E)$ : $m \mapsto F(m) = \sum_i P_i(m)&#92;&#44; e_i$, avec $P_i : \Omega \to \mathbb{R}$ ;

alors <span class="trnote" data-type="inferé" data-page="001" data-note="dF(m) = Σ dPᵢ(m) eᵢ">$\mathrm{d}F(m) = \sum_i \mathrm{d}P_i(m)&#92;&#44; e_i$</span>.

Repère $(a, e_1, \dots, e_n)$ de $E$ ; $\forall m \in \Omega$ : $m = a + \sum_i x_i e_i$ ;

$P_i(m) = P_i\bigl(a + \sum_i x_i e_i\bigr) = \widetilde{P_i}(x_1, \dots, x_n)$, avec $\widetilde{P_i} : \mathbb{R}^n \to \mathbb{R}$, $(x_1,\dots,x_n) \mapsto \widetilde{P_i}(x_1,\dots,x_n)$.

Soit $\widetilde{\Omega}$ ouvert de $\mathbb{R}^n$ ; $g : \Omega \to$ <span class="trnote" data-type="corrigé" data-page="001" data-note="scan 001verso : « g : Ω → ℝⁿ », puis « Ω̃ = g(Ω) »">$\mathbb{R}^n$</span>, $m \mapsto (x_1,\dots,x_n)$ ; alors <span class="trnote" data-type="inferé" data-page="001" data-note="peu lisible">$\widetilde{\Omega} = g(\Omega)$</span>.

Si $P_i = \widetilde{P_i} \circ g$ alors
$$
\mathrm{d}F(m) = \left( \frac{\partial P_i}{\partial x_j} \right)_{i,j}
$$

Donc
$$
\operatorname{div} F(m) = \sum_i \frac{\partial P_i}{\partial x_i}
$$

</div>

## III. Gradient d'une fonction numérique

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Gradient</span>

$E$ euclidien, $\Omega$ ouvert de $E$ ; $f : \Omega \to \mathbb{R}$ ; et $\forall m \in \Omega$, $\mathrm{d}f(m) \in E^{&#42;}$ ;

alors $\exists! \operatorname{grad} f(m) \in E$ tel que $(\mathrm{d}f(m))(h) = \bigl(\operatorname{grad} f(m) \mid h\bigr)$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Expression du gradient dans une base</span>

$(e_i)$ <span class="trnote" data-type="corrigé" data-page="001" data-note="scan 001verso : « (eᵢ) bon de E » (base orthonormée)">bonne base</span> de $E$ ; $(O, e_i)$ repère de $E$ :
$$
\mathrm{d}f(m)(h) = \sum_i h_i\, \frac{\partial f}{\partial x_i} = \sum_i h_i\, \bigl(\operatorname{grad} f(m)\bigr)_i = \bigl(h \mid \operatorname{grad} f(m)\bigr)
$$

Donc
$$
\operatorname{grad} f(m) = \sum_i \frac{\partial f}{\partial x_i}(m)\, e_i
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Linéarité du gradient</span>

$\mathcal{D}(\Omega,\mathbb{R})$ : $\mathbb{R}$-espace vectoriel des fonctions <span class="trnote" data-type="corrigé" data-page="001" data-note="scan 001verso : « R-ev des fct dif Ω → ℝ »">différentiables</span> sur $\Omega$, à valeurs dans $\mathbb{R}$ ;

$\operatorname{grad} : \mathcal{D}(\Omega,\mathbb{R}) \to \mathcal{V}(\Omega,E)$, $f \mapsto \operatorname{grad} f$, est linéaire.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Champ de gradient</span>

$\operatorname{grad}\bigl(\mathcal{D}(\Omega,\mathbb{R})\bigr)$ = espace des champs de gradient sur $\Omega$.

Tout élément de $\operatorname{grad}\bigl(\mathcal{D}(\Omega,\mathbb{R})\bigr)$ est appelé un **champ de gradient**.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Fonction potentielle scalaire</span>

Si $F$ est un champ de gradient sur $\Omega$, alors il existe $f \in \mathcal{D}(\Omega,\mathbb{R})$ telle que $F = \operatorname{grad} f$ ;

$f$ est une **fonction potentielle scalaire** de $F$. On dit que $F$ dérive d'un potentiel scalaire $f$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Potentiel scalaire défini à une constante additive près</span>

Si $\Omega$ est un ouvert connexe (ou convexe), un potentiel scalaire est défini à une constante additive près.

</div>

### 1) Cas d'un champ de gradient $C^1$

$F = \sum_i P_i e_i$, $(e_i)$ <span class="trnote" data-type="corrigé" data-page="002" data-note="scan 002recto : « (eᵢ) bon »">bonne base</span> de $E$.

On suppose que $F$ est un champ de gradient, alors $\exists f$ telle que $F = \operatorname{grad} f$.

Alors $\forall i$, $\dfrac{\partial f}{\partial x_i} = P_i$ (car $\dfrac{\partial f}{\partial x_i}(x_1,\dots,x_n) = P_i(x_1,\dots,x_n)$) ;

$$
\frac{\partial^2 f}{\partial x_j \partial x_i} = \frac{\partial P_i}{\partial x_j} = \frac{\partial P_j}{\partial x_i} = \frac{\partial^2 f}{\partial x_i \partial x_j}
$$

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème de Poincaré</span>

$F$ champ de vecteurs $C^1$ sur un ouvert $\Omega$ ; $F = \sum_i P_i e_i$, $(e_i)$ <span class="trnote" data-type="corrigé" data-page="002" data-note="scan 002recto : « (eᵢ) bon de E »">bonne base</span> de $E$ ;

si $\forall i,j \in [1,n]$, $\dfrac{\partial P_i}{\partial x_j} = \dfrac{\partial P_j}{\partial x_i}$ sur $\Omega$, ouvert étoilé par rapport à l'un de ses points,

alors $F$ est un champ de gradient, et l'on peut prendre
<div class="trnote-bloc" data-type="corrigé" data-page="002" data-note="scan 002recto : « f(m) = ∫₀¹ Σ Pᵢ(tx) xᵢ dt », pas f(x)">

$$
f(m) = \int_0^1 \sum_i P_i(tx)\, x_i\, \mathrm{d}t
$$

</div>

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Divergence du gradient</span>

Si $f$ est <span class="trnote" data-type="inferé" data-page="002" data-note="C² attendu pour le laplacien">$C^2$</span>, alors
$$
\Delta f = \sum_i \frac{\partial}{\partial x_i}\left( \frac{\partial f}{\partial x_i} \right)
$$
(c.-à-d. $\operatorname{div}(\operatorname{grad} f)$ = laplacien de $f$).

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Laplacien</span>

On définit le laplacien, noté $\Delta f$, de $\operatorname{grad} f$ : $\Delta f = \operatorname{div}(\operatorname{grad} f)$.

</div>

## IV. Rotationnel d'un champ de vecteurs (ev de dim 3)

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Endomorphisme et produit vectoriel</span>

$E$ ev de dim 3 ; <span class="trnote" data-type="incertain" data-page="002" data-note="symbole du scan peu clair (« ad(E) » ?) ; la conclusion φ(x) = R∧x n'exige un tel R que si φ est antisymétrique (cf. « i.e. E ≃ so(E) » ci-dessous)">$\varphi \in \mathcal{L}(E)$</span> ;

alors <span class="trnote" data-type="inferé" data-page="002" data-note="R ∈ E ; produit vectoriel">$\exists! R \in E$ tel que $\forall x \in E$, $\varphi(x) = R \wedge x$</span>.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Isomorphisme avec les endomorphismes antisymétriques</span>

i.e. : <span class="trnote" data-type="inferé" data-page="002" data-note="E ≃ so(E)">$E \to \mathfrak{so}(E)$, $A \mapsto R_A$</span>.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Rotationnel</span>

$\Omega$ ouvert de $E$, $E$ euclidien de dim 3 ;

$f : \Omega \to E$ ; on suppose $f$ différentiable sur $\Omega$.

Alors $\forall m \in \Omega$, on pose <span class="trnote" data-type="inferé" data-page="002" data-note="u(m) = df(m)">$u(m) = \mathrm{d}f(m)$</span> ;

alors $u(m) \in \mathcal{L}(E)$ ; $\forall x \in E$, $\exists! \operatorname{rot} f(m) \in E$ tel que
$$
u(m)(x) = \operatorname{rot} f(m) \wedge x
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Formule pratique</span>

$F = P e_1 + Q e_2 + R e_3$, $(e_i)$ base orthonormée ;

$f(m) = P(m) e_1 + Q(m) e_2 + R(m) e_3$ ;

alors
$$
J(f,m) = \begin{vmatrix}
e_1 & e_2 & e_3 \\
\dfrac{\partial}{\partial x_1} & \dfrac{\partial}{\partial x_2} & \dfrac{\partial}{\partial x_3} \\
P & Q & R
\end{vmatrix}
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Linéarité du rotationnel</span>

$\psi : \mathcal{V}(\Omega,E) \to \mathcal{V}(\Omega,E)$, $F \mapsto \operatorname{rot} F$, est linéaire ;

$\psi\bigl(\mathcal{V}(\Omega,E)\bigr)$ = espace des champs de rotationnel sur $\Omega$.

Tout élément de cet espace est appelé un **champ de rotationnel**.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Potentiel vecteur</span>

Si $F$ est un champ de rotationnel sur $\Omega$, alors il existe $G$ tel que $\operatorname{rot} G = F$ ;

$G$ est un **potentiel vecteur** de $F$. On dit que $F$ dérive du potentiel vecteur $G$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Potentiels vecteurs sur un ouvert étoilé</span>

Si $\Omega$ est un ouvert étoilé (par rapport à $a$) et si $F$ est un champ de rotationnel sur $\Omega$, alors tout autre potentiel vecteur s'écrit $G + \operatorname{grad} f$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Caractérisation des champs de rotationnel</span>

Si $\Omega$ est un ouvert étoilé (par rapport à $a$), $F$ champ $C^1$, avec <span class="trnote" data-type="inferé" data-page="002" data-note="lu « div F = 0 »">$\operatorname{div} F = 0$</span>, alors $F$ est un champ de rotationnel.

</div>

## V. Quelques formules d'analyse vectorielle

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Formules de dérivation</span>

$$
\operatorname{grad}(fg) = f\, \operatorname{grad} g + g\, \operatorname{grad} f
$$

<div class="trnote-bloc" data-type="incertain" data-page="002" data-note="symbole Δ confirmé au scan 002verso ; formule du laplacien d'un produit, identique au scan">

$$
\Delta(fg) = f\, \Delta g + g\, \Delta f + 2\, \bigl(\operatorname{grad} f \mid \operatorname{grad} g\bigr)
$$

</div>

<span class="trnote" data-type="illisible" data-page="002">(formules analogues …)</span>

</div>

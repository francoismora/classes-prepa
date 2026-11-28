---
layout: chapitre
title: "Coniques"
numero: 17
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Sup"
niveau_slug: "math-sup"
partie: "Analyse"
source: "Math/Math Sup/Analyse/17 Coniques"
pages: 2
---


$\mathcal{E}$ désigne le plan affine euclidien, rapporté à un repère orthonormé direct $(O, \vec{i}, \vec{j})$.

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

Une conique de $\mathcal{E}$ est une courbe $\mathcal{C}$ d'équation cartésienne

$$
ax^2 + 2bxy + cy^2 + dx + ey + f = 0 \quad \text{avec } (a, b, c) \neq (0, 0, 0)
$$

</div>

On cherche à « réduire » par changement de repère, l'équation de $\mathcal{C}$.

### I. Préliminaire : matrices symétriques de $\mathcal{M}&#95;2(\mathbb{R})$

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété 1</span>

Soit $A$ une matrice symétrique de $\mathcal{M}&#95;2(\mathbb{R})$ :

$$
A = \begin{pmatrix} a & b \\ b & c \end{pmatrix}
$$

alors $A$ est diagonalisable et admet une base orthonormée de vecteurs propres (le produit scalaire étant le produit scalaire canonique de $\mathbb{R}^2$).

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\det(A - \lambda \mathrm{Id}) = \lambda^2 - (a+c)\lambda + ac - b^2$

Soit $\Delta = (a+c)^2 - 4(ac - b^2) = (a-c)^2 + 4b^2 \geq 0$

1er cas : $\Delta = 0$ i.e. $a = c$ et $b = 0$, alors $A = a\mathrm{Id}$, $A$ est diagonale et n'importe quelle base est base de vecteurs propres.

2ème cas : $\Delta > 0$ $(\Delta \geq 0)$, l'équation $\lambda^2 - (a+c)\lambda + ac - b^2 = 0$ admet 2 racines distinctes $\lambda_1$ et $\lambda_2$.

$A$ admet donc 2 valeurs propres distinctes $\lambda$ et $\mu$ ; or $\dim \mathbb{R}^2 = 2$ donc $A$ est diagonalisable.

Soit $u_1, u_2$ vecteurs propres pour respectivement $\lambda$ et $\mu$.

Posons $u_i = x_i \vec{i} + y_i \vec{j}$ pour $i = 1, 2$ :

$$
Au_i = \begin{pmatrix} ax_i + by_i \\ bx_i + cy_i \end{pmatrix}
$$

$(Au_1 \mid u_2) = \lambda (u_1 \mid u_2) = (ax_1 + by_1)x_2 + (bx_1 + cy_1)y_2 = ax_1x_2 + by_2x_1 + bx_2y_1 + cy_1y_2$

$(Au_2 \mid u_1) = \mu (u_1 \mid u_2) = ax_1x_2 + bx_2y_1 + by_2x_1 + cy_1y_2 = \lambda (u_1 \mid u_2)$

or $\lambda \neq \mu$ donc $(u_1 \mid u_2) = 0$

et $(\frac{u_1}{\lVert u_1 \rVert}, \frac{u_2}{\lVert u_2 \rVert})$ est une base de vecteurs propres orthonormée.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

On peut aussi choisir (quitte à changer un vecteur en son opposé) une base orthonormée directe $(\vec{u}, \vec{v})$ de vecteurs propres ; la matrice de passage $P$ de la base $(\vec{i}, \vec{j})$ à la base $(\vec{u}, \vec{v})$ est une matrice de rotation.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété 2</span>

Soit $q(x,y) = ax^2 + 2bxy + cy^2$, et $A$ la matrice associée à $q$ :

$$
A = \begin{pmatrix} a & b \\ b & c \end{pmatrix}
$$

Soit $X$ le vecteur de coordonnées $\begin{pmatrix} x &#92;&#92; y \end{pmatrix}$ dans la base $(\vec{i}, \vec{j})$ ; alors $q(x,y) = {}^t X A X$.

Soit $(\vec{u}, \vec{v})$ une base orthonormée de vecteurs propres de $A$ ; si $X'$ a pour coordonnées $\begin{pmatrix} x' &#92;&#92; y' \end{pmatrix}$ dans la base $(\vec{u}, \vec{v})$, alors :

$$
q(x,y) = \lambda x'^2 + \mu y'^2 \qquad (A\vec{u} = \lambda \vec{u} \ ; \ A\vec{v} = \mu \vec{v})
$$

</div>

**Intérêt** : on a la même forme que $q$ mais sans terme en $x'y'$.

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $P$ la matrice de passage de $(\vec{i}, \vec{j})$ à $(\vec{u}, \vec{v})$.

$X = PX'$ donc

$$
q(x,y) = {}^t X A X = {}^t (PX') A P X' = {}^t X' \, {}^t P A P \, X'
$$

mais

$$
{}^t P A P = \mathrm{Mat}_{(\vec{u}, \vec{v})}(A\vec{u}, A\vec{v}) = \begin{pmatrix} \lambda & 0 \\ 0 & \mu \end{pmatrix}
$$

d'où $q(x,y) = \lambda x'^2 + \mu y'^2$.

</div>

### II. Réduction des coniques

On note $\varphi(x,y) = ax^2 + 2bxy + cy^2 + dx + ey + f$ avec $(a, b, c) \neq (0, 0, 0)$.

$\mathcal{C} = &#92;&#123; M(x,y) \mid \varphi(x,y) = 0 &#92;&#125;$

On note $A$ la matrice $\begin{pmatrix} a & b &#92;&#92; b & c \end{pmatrix}$, $A \neq 0$ ; $\lambda$, $\mu$ ses valeurs propres éventuellement confondues.

**1°) rotation des axes**

$X = PX'$ avec

$$
P = \begin{pmatrix} P_{11} & P_{12} \\ P_{21} & P_{22} \end{pmatrix}
$$

$$
\begin{cases} x = P_{11}x' + P_{12}y' \\ y = P_{21}x' + P_{22}y' \end{cases}
$$

dans $(O; \vec{u}, \vec{v})$

$$
M\begin{pmatrix} x' \\ y' \end{pmatrix} \in \mathcal{C} \Longleftrightarrow \lambda x'^2 + \mu y'^2 + (dP_{11} + eP_{21})x' + (dP_{12} + eP_{22})y' + f = 0
$$

$$
\Longleftrightarrow \lambda x'^2 + \mu y'^2 + d'x' + e'y' + f = 0
$$

**2°) Changement d'origine**

1er cas : $\lambda\mu \neq 0$

i.e. $ac - b^2 \neq 0$

i.e. $\det A \neq 0$

$$
M\begin{pmatrix} x' \\ y' \end{pmatrix} \in \mathcal{C} \Longleftrightarrow \lambda\left(x' + \frac{d'}{2\lambda}\right)^2 + \mu\left(y' + \frac{e'}{2\mu}\right)^2 + f' = 0 \quad \text{avec } f' = f - \frac{d'^2}{2\lambda} - \frac{e'^2}{2\mu}
$$

$\Omega(-\frac{d'}{2\lambda}, -\frac{e'}{2\mu})$ dans $(O; \vec{u}, \vec{v})$

$$
M\begin{pmatrix} x'' \\ y'' \end{pmatrix} \in \mathcal{C} \Longleftrightarrow \lambda x''^2 + \mu y''^2 + f' = 0
$$

a) $\lambda\mu > 0$ : si $\frac{f'}{\lambda} < 0$ : $\mathcal{C} = \emptyset$ ; si $\lambda$, $\mu$, $f'$ ont même signe $(f' \neq 0)$ : $\mathcal{C} \neq \emptyset$

si $\lambda\mu < 0$ : $\mathcal{C}$ est une ellipse

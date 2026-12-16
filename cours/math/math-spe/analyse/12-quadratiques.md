---
layout: chapitre
title: "Quadriques et coniques"
numero: 12
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Spé"
niveau_slug: "math-spe"
partie: "Analyse"
source: "Math/Math Spé/Analyse/12 Quadratiques"
pages: 12
---


## I. Généralités : réduction de la partie quadratique


<div class="bloc definition" markdown="1">
<span class="bloc-titre">Quadrique</span>

Soit $A \in S_3(\mathbb{R})$, $A \neq 0$ :

$$
A = \begin{pmatrix}
a & b'' & b' \\
b'' & a' & b \\
b' & b & a''
\end{pmatrix}
$$

$E$ espace vectoriel de dimension 3, muni d'un produit scalaire attaché à $E$ ; $(x &#124; y) = {}^t x y$ ; $(e_1, e_2, e_3)$ base orthonormée.

On appelle **quadrique** de $E$ toute partie $(S)$ de $E$ constituée des points $M$ tels que

<span class="trnote" data-type="inferé" data-page="001" data-note="facteur 2 lisible sur le scan 001recto (2cX + 2c'y + 2c''z = k), cohérent avec la réduction écrite plus bas sur la même page">
$$
{}^t X A X + 2cX + 2c'Y + 2c''Z = k \quad (1)
$$
</span>

où $X = (x,y,z)^t$ et $(c, c', c'', k) \in \mathbb{R}^4$.

${}^t X A X$ est la **partie quadratique** de (1).

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Cas particulier des coniques</span>

Les quadriques généralisent en dimension 3 la notion de conique : $E$ e.v. de dimension 2, $X = (x,y)^t$,

<span class="trnote" data-type="corrigé" data-page="001" data-note="matrice (a b ; b a') du scan 001recto, notation a, a', b comme en dimension 3">
$$
A = \begin{pmatrix} a & b \\ b & a' \end{pmatrix}
$$
</span>

et l'équation <span class="trnote" data-type="corrigé" data-page="001" data-note="termes linéaires 2cx + 2c'y lus sur le scan 001recto">${}^t X A X + 2c x + 2c' y = k$</span>.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Réduction de la partie quadratique</span>

$A \in S_3(\mathbb{R})$ est diagonalisable dans $O_3(\mathbb{R})$ : $\lambda_1, \lambda_2, \lambda_3$ valeurs propres réelles de $A$, $(\vec e_1', \vec e_2', \vec e_3')$ base orthonormée de vecteurs propres.

$$
A = P \Lambda P^{-1} = P \Lambda {}^t P, \quad
\Lambda = \begin{pmatrix}
\lambda_1 & 0 & 0 \\
0 & \lambda_2 & 0 \\
0 & 0 & \lambda_3
\end{pmatrix}, \quad
P = \mathrm{Mat}(\vec e_1'; \vec e_2'; \vec e_3')
$$

$X = P X'$, où $X'$ est le vecteur des coordonnées dans la base $(\vec e_1', \vec e_2', \vec e_3')$. On obtient :

$$
{}^t X' \Lambda X' + 2\alpha' x' + 2\beta' y' + 2\gamma' z' = k
$$

$$
\lambda_1 x'^2 + \lambda_2 y'^2 + \lambda_3 z'^2 + 2\alpha' x' + 2\beta' y' + 2\gamma' z' = k \quad (2)
$$

</div>

## II. Réduction de (2) lorsque λ₁λ₂λ₃ ≠ 0


On a $\lambda_1, \lambda_2, \lambda_3$ non nuls. L'équation (2) s'écrit :

$$
\lambda_1 \left(x' + \frac{\alpha'}{\lambda_1}\right)^2
+ \lambda_2 \left(y' + \frac{\beta'}{\lambda_2}\right)^2
+ \lambda_3 \left(z' + \frac{\gamma'}{\lambda_3}\right)^2 = h
$$

avec

$$
h = k + \frac{\alpha'^2}{\lambda_1} + \frac{\beta'^2}{\lambda_2} + \frac{\gamma'^2}{\lambda_3}
$$

Il faut un changement d'origine : $X = x' + \frac{\alpha'}{\lambda_1}$, $Y = y' + \frac{\beta'}{\lambda_2}$, $Z = z' + \frac{\gamma'}{\lambda_3}$, soit $O'\left(-\frac{\alpha'}{\lambda_1}, -\frac{\beta'}{\lambda_2}, -\frac{\gamma'}{\lambda_3}\right)$.

Donc :

$$
\lambda_1 X^2 + \lambda_2 Y^2 + \lambda_3 Z^2 = h
$$

$h \neq 0$ : quadrique **propre** ; $h = 0$ : quadrique **impropre**.

### 1) h ≠ 0

On se ramène à :

$$
\frac{X^2}{h/\lambda_1} + \frac{Y^2}{h/\lambda_2} + \frac{Z^2}{h/\lambda_3} = 1
$$

On pose $\frac{h}{\lambda_1} = \varepsilon_1 a^2$ avec $a > 0$ et ε₁ ∈ {−1 ; 1} ; de même $\frac{h}{\lambda_2} = \varepsilon_2 b^2$ ($b > 0$, ε₂ ∈ {−1 ; 1}) et $\frac{h}{\lambda_3} = \varepsilon_3 c^2$ ($c > 0$, ε₃ ∈ {−1 ; 1}).

Donc :

$$
\varepsilon_1 \frac{X^2}{a^2} + \varepsilon_2 \frac{Y^2}{b^2} + \varepsilon_3 \frac{Z^2}{c^2} = 1 \quad (4)
$$

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Quadriques propres</span>

**a)** tous les εᵢ = −1 : $\frac{X^2}{a^2} + \frac{Y^2}{b^2} + \frac{Z^2}{c^2} = -1$, d'où $S = \varnothing$.

**b)** tous les εᵢ = +1 :

$$
\frac{X^2}{a^2} + \frac{Y^2}{b^2} + \frac{Z^2}{c^2} = 1
$$

**ellipsoïde**.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Sections d'une ellipsoïde</span>

Section d'une ellipsoïde par un plan $Z = \mathrm{cte}$ (idem pour $x$ et $y$) :

$$
\frac{X^2}{a^2} + \frac{Y^2}{b^2} = 1 - \frac{Z^2}{c^2}
$$

si $&#124;Z&#124; \lt c$ : ellipse ; si $&#124;Z&#124; = c$ : 2 points $(0,0,c)$ et $(0,0,-c)$ ; si $&#124;Z&#124; \gt c$ : $\varnothing$.

</div>

Lorsque $a = b$ : $\frac{X^2+Y^2}{a^2} + \frac{Z^2}{c^2} = 1$ : **ellipsoïde de révolution** d'axe <span class="trnote" data-type="corrigé" data-page="001" data-note="le scan 001verso indique l'axe (O'z)">$(O'z)$</span> (2 des 3 coefficients sont égaux) ; si de plus $a = c$ : sphère. La section par un plan $z = \mathrm{cte}$ est un cercle.

Paramétrage d'une ellipsoïde : $X = a\sin\varphi\cos\theta$, $Y = b\sin\varphi\sin\theta$, $Z = c\cos\varphi$.

**c)** 2 des εᵢ sont égaux à 1 et un est égal à −1 (à une permutation circulaire près des indices) :

$$
\frac{X^2}{a^2} + \frac{Y^2}{b^2} - \frac{Z^2}{c^2} = 1
$$

**H₁ : hyperboloïde à 1 nappe**.

Section d'un H₁ par un plan $Z = \mathrm{cte}$ : $\frac{X^2}{a^2} + \frac{Y^2}{b^2} = 1 + \frac{Z^2}{c^2}$, on a donc une **ellipse**.

Lorsque $a = b$ : $\frac{X^2+Y^2}{a^2} - \frac{Z^2}{c^2} = 1$ : **H₁ de révolution** autour de $(O'z)$ ! car $f(x^2+y^2, z) = 0$ ; recherche d'une méridienne, $X = 0$ (ou $Y = 0$) : $\frac{Y^2}{b^2} - \frac{Z^2}{c^2} = 1$, d'où une **hyperbole** ; un H₁ de révolution est obtenu par rotation d'une hyperbole autour de son **axe non focal**.

Paramétrage d'un H₁ : $X = a\cos\theta \mathrm{ch} u$, $Y = b\sin\theta \mathrm{ch} u$, $Z = c \mathrm{sh} u$.

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">H₁ est une surface réglée</span>

Un H₁ $\frac{X^2}{a^2} + \frac{Y^2}{b^2} - \frac{Z^2}{c^2} = 1$ est une **surface réglée** (i.e. engendrée par une famille de droites dépendant d'un paramètre), car

$$
\frac{X^2}{a^2} - \frac{Z^2}{c^2} = 1 - \frac{Y^2}{b^2}
$$

$$
\left(\frac{X}{a} - \frac{Z}{c}\right)\left(\frac{X}{a} + \frac{Z}{c}\right)
= \left(1 - \frac{Y}{b}\right)\left(1 + \frac{Y}{b}\right)
$$

Posons $P = \frac{X}{a} - \frac{Z}{c}$, $\Phi = \frac{X}{a} + \frac{Z}{c}$, $R = 1 - \frac{Y}{b}$, $S = 1 + \frac{Y}{b}$ (formes linéaires sur $\mathbb{R}^3$).

Alors $\frac{P}{R} = \frac{S}{\Phi} = \lambda$ ; $D&#95;\lambda$ définie par $P = \lambda R$ et $S = \lambda \Phi$ est une **génératrice** de H₁.

On obtient les génératrices de H₁ : $(D&#95;\lambda)$ : $\frac{P}{R} = \frac{S}{\Phi} = \lambda$, et pour $\lambda = \infty$ : $R = 0$ et $\Phi = 0$.

$(D&#95;\lambda)$, $\lambda \in \overline{\mathbb{R}}$ : génératrice de H₁.

</div>

**d)** 2 des εᵢ = −1 et 1 des εᵢ = 1. À une permutation circulaire près des indices, on suppose ε₁ = ε₂ = −1 et ε₃ = 1 :

$$
\frac{X^2}{a^2} + \frac{Y^2}{b^2} - \frac{Z^2}{c^2} = -1
$$

**H₂ : hyperboloïde à 2 nappes**.

Section $Z = \mathrm{cte}$ : $\frac{X^2}{a^2} + \frac{Y^2}{b^2} = \frac{Z^2}{c^2} - 1$ → si $&#124;Z&#124; \lt c$ : $\varnothing$ ; si $&#124;Z&#124; = c$ : $X = 0$, $Y = 0$, soit 2 points $(0,0,c)$, $(0,0,-c)$ ; si $&#124;Z&#124; \gt c$ : ellipse.

Lorsque $a = b$ : H₂ de révolution d'axe $(O'z)$ : $\frac{X^2+Y^2}{a^2} - \frac{Z^2}{c^2} = -1$ (surface engendrée par une famille de coniques dépendant d'1 paramètre, tracées dans les plans $z = \mathrm{cte}$).

L'intersection d'un H₂ par un plan $X = \mathrm{cte}$ (ou $Y = \mathrm{cte}$) est une **hyperbole**.

Paramétrage d'un H₂ : $X = a \mathrm{sh} u \cos\theta$, $Y = b \mathrm{sh} u \sin\theta$, $Z = c \mathrm{ch} u$.

Un H₂ de révolution est obtenu par rotation d'une hyperbole autour de son **axe focal**.

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Rappel pratique</span>

Lorsque $\mathrm{rg} A = 3$ et que $A$ a au moins une valeur propre double, la quadrique est **de révolution**.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple (1)</span>

<div class="trnote-bloc" data-type="inferé" data-page="002" data-note="signe − du terme en y² et de l'entrée centrale de A, inféré de la factorisation du polynôme caractéristique écrite sur le scan">

$x^2 + 6xy - 2y^2 - 2yz + z^2 = 1$, avec

$$
A = \begin{pmatrix}
1 & 3 & 0 \\
3 & -2 & -1 \\
0 & -1 & 1
\end{pmatrix}
$$

</div>

$$
\chi_A(\lambda) = \begin{vmatrix}
1-\lambda & 3 & 0 \\
3 & -2-\lambda & -1 \\
0 & -1 & 1-\lambda
\end{vmatrix}
= (1-\lambda)\big[(-2-\lambda)(1-\lambda) - 1\big] - 3\big[3(1-\lambda)\big]
$$

$$
= (1-\lambda)\big[(\lambda-1)(\lambda+2) - 1 - 9\big]
= (1-\lambda)(\lambda^2 + \lambda - 12)
$$

etc. : dans la base orthonormée de vecteurs propres, $X^2 + 3Y^2 - 4Z^2 = 1$, donc **H₁**.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple (2)</span>

$xy + yz + zx = 1$, avec

$$
A = \begin{pmatrix}
0 & \frac12 & \frac12 \\
\frac12 & 0 & \frac12 \\
\frac12 & \frac12 & 0
\end{pmatrix}
$$

$$
\chi_A(\lambda) = \begin{vmatrix}
-\lambda & \frac12 & \frac12 \\
\frac12 & -\lambda & \frac12 \\
\frac12 & \frac12 & -\lambda
\end{vmatrix}
= (1-\lambda)(\ldots)
$$

1 : valeur propre simple, $-\frac12$ : valeur propre double, d'où <span class="trnote" data-type="incertain" data-page="002" data-note="le scan 002verso écrit « = -1 » (ce qui serait H₁) ; on garde = 1, cohérent avec l'énoncé xy+yz+zx = 1 et l'étiquette H₂ du scan">$X^2 - \frac{Y^2}{2} - \frac{Z^2}{2} = 1$</span> : **H₂ de révolution**.

</div>

### 2) h = 0 : quadrique impropre

$$
\lambda_1 X^2 + \lambda_2 Y^2 + \lambda_3 Z^2 = 0
$$

i.e. $\varepsilon_1 \frac{X^2}{a^2} + \varepsilon_2 \frac{Y^2}{b^2} + \varepsilon_3 \frac{Z^2}{c^2} = 0$ où $a^2 = \frac{1}{\lambda_1}$, $b^2 = \frac{1}{\lambda_2}$, $c^2 = \frac{1}{\lambda_3}$.

**a)** tous les εᵢ sont de même signe : $\frac{X^2}{a^2} + \frac{Y^2}{b^2} + \frac{Z^2}{c^2} = 0$, d'où un seul point $O'$.

**b)** 2 des εᵢ = 1 et 1 des εᵢ = −1 :

$$
\frac{X^2}{a^2} + \frac{Y^2}{b^2} - \frac{Z^2}{c^2} = 0
$$

on obtient le **cône** de sommet $O$. Avec $P = X$, $Q = Y$, $R = Z$ : $f(P/R, Q/R) = 0$.

Lorsque $a = b$ : $\frac{X^2+Y^2}{a^2} = \frac{Z^2}{c^2}$ → **cône de révolution** de sommet $O'$, d'axe $(O'z)$.

Paramétrage du cône :

$$
\begin{cases}
X = au\cos v \\
Y = bu\sin v \\
Z = cu
\end{cases}
\qquad\text{soit}\qquad
(u,v) \mapsto O' + u\begin{pmatrix} a\cos v \\ b\sin v \\ c \end{pmatrix}
$$

## III. Réduction d'une quadrique lorsque rg A = 2


On suppose, à une permutation circulaire près des indices, que $\lambda_3 = 0$ et $\lambda_1\lambda_2 \neq 0$ :

$$
\lambda_1 x'^2 + \lambda_2 y'^2 + 2\alpha' x' + 2\beta' y' + 2\gamma' z' = k
$$

d'où, après changement d'origine $O'' = \left(-\frac{\alpha'}{\lambda_1}, -\frac{\beta'}{\lambda_2}, 0\right)$ :

$$
\lambda_1 \left(x' + \frac{\alpha'}{\lambda_1}\right)^2
+ \lambda_2 \left(y' + \frac{\beta'}{\lambda_2}\right)^2
+ 2\gamma' z' = k + \frac{\alpha'^2}{\lambda_1} + \frac{\beta'^2}{\lambda_2} = h
$$

$$
\lambda_1 X^2 + \lambda_2 Y^2 + 2\gamma' Z' = h \quad (5)
$$

### 1) γ' = 0

**a) h = 0** : $\lambda_1 X^2 + \lambda_2 Y^2 = 0$, i.e. $\varepsilon_1 \frac{X^2}{a^2} + \varepsilon_2 \frac{Y^2}{b^2} = 0$.

**(1)** si ε₁ et ε₂ sont de même signe : $\frac{X^2}{a^2} + \frac{Y^2}{b^2} = 0$ → la droite $X = 0$, $Y = 0$ (droite $(O'Z')$).

**(2)** si ε₁ et ε₂ sont de signe opposé :

$$
\frac{X^2}{a^2} - \frac{Y^2}{b^2} = 0 = \left(\frac{X}{a} - \frac{Y}{b}\right)\left(\frac{X}{a} + \frac{Y}{b}\right) = 0
$$

d'où $S = D_1 \cup D_2$ avec $D_1 : \frac{X}{a} - \frac{Y}{b} = 0$ et $D_2 : \frac{X}{a} + \frac{Y}{b} = 0$ (2 droites sécantes).

**b) h ≠ 0** :

$$
\frac{X^2}{h/\lambda_1} + \frac{Y^2}{h/\lambda_2} = 1
$$

i.e. $\varepsilon_1 \frac{X^2}{a^2} + \varepsilon_2 \frac{Y^2}{b^2} = 1$ (6)

**(1)** si ε₁ = ε₂ = −1 : $\varnothing$.

**(2)** si ε₁ = ε₂ = +1 :

$$
\frac{X^2}{a^2} + \frac{Y^2}{b^2} = 1
$$

**cylindre elliptique**.

**(3)** si ε₁ = 1 et ε₂ = −1 :

$$
\frac{X^2}{a^2} - \frac{Y^2}{b^2} = 1
$$

**cylindre hyperbolique**.

### 2) γ' ≠ 0

$(S)$ s'écrit $\lambda_1 X^2 + \lambda_2 Y^2 + 2\gamma'\left[Z' - \frac{h}{2\gamma'}\right] = 0$. Par changement d'origine, on obtient :

$$
\lambda_1 X^2 + \lambda_2 Y^2 + 2\gamma' Z = 0
$$

d'où $Z = -\frac{\lambda_1}{2\gamma'} X^2 - \frac{\lambda_2}{2\gamma'} Y^2 = \varepsilon_1 \frac{X^2}{a^2} + \varepsilon_2 \frac{Y^2}{b^2}$.

**a)** ε₁ = ε₂ = 1.

**(1)** si ε₁ = ε₂ = 1, alors

$$
Z = \frac{X^2}{a^2} + \frac{Y^2}{b^2}
$$

(symétrique par rapport à $(O'z)$) : c'est une **paraboloïde elliptique**.

- la surface contient l'origine ;
- section par un plan $Z = \mathrm{cte} > 0$ : ellipse ;
- lorsque $a = b$ : **paraboloïde de révolution** autour de $(O'z)$ ;
- méridienne (ex. $Y = 0$) : $Z = \frac{X^2}{a^2}$, parabole d'axe de symétrie $(O'z)$.

**(2)** si 2 εᵢ sont de signe opposé (à une permutation circulaire près des indices, ε₁ = 1, ε₂ = −1) :

$$
Z = \frac{X^2}{a^2} - \frac{Y^2}{b^2}
$$

**paraboloïde hyperbolique**.

- section par un plan $Z \neq 0$ : $Z = \mathrm{cte}$ → $\frac{X^2}{a^2} - \frac{Y^2}{b^2} = Z$ : hyperbole ;
- si $Z = 0$ : $\frac{X}{a} = \pm\frac{Y}{b}$ → 2 droites.

Le paraboloïde hyperbolique est une surface réglée : avec $P = Z$, $\Phi = \frac{X}{a} - \frac{Y}{b}$, $R = \frac{X}{a} + \frac{Y}{b}$, car $Z = (\frac{X}{a} - \frac{Y}{b})(\frac{X}{a} + \frac{Y}{b})$ ; les génératrices sont les $D&#95;\lambda$ : $P = \lambda\Phi$ et $R = \lambda$ ; $(D&#95;\lambda)$ engendre le paraboloïde hyperbolique.

ex. : $xy = z$, d'où $z = \frac14\big((x+y)^2 - (x-y)^2\big)$.

## IV. Réduction d'une quadrique lorsque rg A = 1


$\lambda_1 \neq 0$, $\lambda_2 = \lambda_3 = 0$ :

$$
\lambda_1 x'^2 + 2\alpha' x' + 2\beta' y' + 2\gamma' z' = k
$$

d'où $\lambda_1 X^2 + 2\beta' y' + 2\gamma' z' = h'$ avec $h' = k + \frac{\alpha'^2}{\lambda_1}$.

### 1) (β', γ') = (0, 0)

$X^2 = \frac{h'}{\lambda_1}$ : si $\frac{h'}{\lambda_1} \lt 0$ : $\varnothing$ ; si $h' = 0$ : $X = 0$ : un **plan** ; si $\frac{h'}{\lambda_1} \gt 0$ : 2 plans $X = \pm\sqrt{\frac{h'}{\lambda_1}}$.

### 2) (β', γ') ≠ (0, 0)

**a)** si $\beta' = 0$ : $\lambda_1 X^2 + 2\gamma' z' = h'$.

- si $h' = 0$ : $z' = -\frac{\lambda_1}{2\gamma'} X^2$ : **cylindre parabolique** ;
- si $h' \neq 0$ : $z' = -\frac{h'}{2\gamma'} - \frac{\lambda_1}{2\gamma'} X^2$ : **cylindre parabolique**.

**b)** si $\beta' \neq 0$ :

- si $\gamma' = 0$ : on se ramène au cas précédent en permutant $y'$ et $z'$ ;
- si $\gamma' \neq 0$ : $\lambda_1 X^2 + 2\beta' y' + 2\gamma' z' = h'$ ; par rotation dans le plan $(O', y', z')$, on obtient $\lambda_1 X'^2 + \delta Y = h'$.

## V. Coniques


$E$ plan affine euclidien, muni d'un repère orthonormé $(O, \vec i, \vec j)$.

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Conique (équation cartésienne)</span>

Définition d'une conique par équation cartésienne : il s'agit de l'ensemble des points $M(x,y)$ tels que $f(x,y) = 0$ où :

$$
f(x,y) = (x,y)\, H \begin{pmatrix} x \\ y \end{pmatrix} + \delta x + \varepsilon y = k \quad (1)
$$

avec

$$
H = \begin{pmatrix} \alpha & \beta \\ \beta & \gamma \end{pmatrix}
$$

et $(\alpha, \beta, \gamma) \neq (0,0,0)$. On a : $(x,y) H (x,y)^t = \alpha x^2 + 2\beta xy + \gamma y^2 = q(x\vec i + y\vec j)$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Réduction de la forme quadratique</span>

On réduit la forme quadratique $q$ : il existe une base orthonormée directe $(\tilde i, \tilde j)$ telle que, dans cette base, $q(x\tilde i + y\tilde j) = \lambda x^2 + \mu y^2$, où $\lambda$ et $\mu$ sont les valeurs propres de $H$, $\tilde i$ et $\tilde j$ des vecteurs propres associés respectivement à $\lambda$ et $\mu$.

On note $P$ la matrice de passage de $(\vec i, \vec j)$ à $(\tilde i, \tilde j)$. On sait que $(x, y) = P(\tilde x, \tilde y)$.

Dans le repère $R_1 = (O, \tilde i, \tilde j)$, la conique a pour équation :

$$
\lambda X^2 + \mu Y^2 + \delta_1 X + \varepsilon_1 Y = k \quad (2)
$$

où $(\delta_1, \varepsilon_1) = {}^t P (\delta, \varepsilon)$.

</div>

On a 2 cas.

### 1) λμ ≠ 0

(2) s'écrit : $\lambda\left(X + \frac{\delta_1}{2\lambda}\right)^2 + \mu\left(Y + \frac{\varepsilon_1}{2\mu}\right)^2 = k_1$ où

$$
k_1 = k + \frac{\delta_1^2}{4\lambda} + \frac{\varepsilon_1^2}{4\mu}
$$

Dans le nouveau repère défini par $X_1 = X + \frac{\delta_1}{2\lambda}$ et $Y_1 = Y + \frac{\varepsilon_1}{2\mu}$ (i.e. $R_1' = (O_1; \tilde i, \tilde j)$ avec $O_1 = O - \frac{\delta_1}{2\lambda}\tilde i - \frac{\varepsilon_1}{2\mu}\tilde j$), la conique a pour équation :

$$
\lambda X_1^2 + \mu Y_1^2 = k_1 \quad (3)
$$

**a)** $\lambda$ et $\mu$ de même signe :

- **(i)** $k_1 = 0$ : $C = &#92;&#123;O_1&#92;&#125;$ ;
- **(ii)** $k_1 \neq 0$, signe de $k_1$ = signe de $\lambda$ = signe de $\mu$ : $\frac{X_1^2}{a^2} + \frac{Y_1^2}{b^2} = 1$ où $a = \sqrt{k_1/\lambda}$ et $b = \sqrt{k_1/\mu}$ → **ellipse** ;
- **(iii)** $k_1 \neq 0$, signe de $k_1$ = −signe de $\lambda$ = −signe de $\mu$ : alors $C = \varnothing$.

**b)** $\lambda$ et $\mu$ de signes contraires :

- **(i)** $k_1 = 0$ : $C$ est la réunion de 2 droites ;
- **(ii)** $k_1 \neq 0$, signe de $k_1$ = signe de $\lambda$ = −signe de $\mu$ : (3) s'écrit $\frac{X_1^2}{a^2} - \frac{Y_1^2}{b^2} = 1$ → $C$ : **hyperbole** d'axe focal $(O_1, \tilde i)$ ;
- **(iii)** $k_1 \neq 0$, signe de $k_1$ = −signe de $\lambda$ = signe de $\mu$ : (3) s'écrit $-\frac{X_1^2}{a^2} + \frac{Y_1^2}{b^2} = 1$ → hyperbole d'axe focal $(O_1, \tilde j)$.

### 2) λμ = 0 (λ ≠ 0, μ = 0)

Alors (2) s'écrit : $\lambda\left(X + \frac{\delta_1}{2\lambda}\right)^2 + \varepsilon_1 Y = k_1$ où $k_1 = k + \frac{\delta_1^2}{4\lambda}$.

**(i)** si $\varepsilon_1 \neq 0$, alors $\lambda\left(X + \frac{\delta_1}{2\lambda}\right)^2 + \varepsilon_1\left(Y - \frac{k_1}{\varepsilon_1}\right) = 0$. En faisant la translation des axes $X_1 = X + \frac{\delta_1}{2\lambda}$ et $Y_1 = Y - \frac{k_1}{\varepsilon_1}$, on a : $X_1^2 = 2pY_1$ avec $p = -\frac{\varepsilon_1}{2\lambda}$ : **parabole** de sommet $O_1$.

**(ii)** si $\varepsilon_1 = 0$, alors on a : si $k_1 = 0$ : 1 droite ; si $k_1 \neq 0$ : $\lambda X_1^2 = k_1$ — si signe de $k_1$ = signe de $\lambda$ : 2 droites ; si signe de $k_1$ = −signe de $\lambda$ : $\varnothing$.

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Dans le cas où $\lambda\mu \neq 0$, on peut commencer la réduction par la recherche du **centre**, qui s'obtient en résolvant $\frac{\partial f}{\partial x}(x,y) = 0$ et $\frac{\partial f}{\partial y}(x,y) = 0$, et on obtient l'équation « au centre ».

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition par foyer, directrice, excentricité</span>

$(F, D, e)$ avec $e > 0$. $(\mathcal C)$ est le lieu des points $M$ tels que $d(M,F) = e \cdot d(M,D)$.

Si $e \in ]0,1[$ : **ellipse** ; $e = 1$ : **parabole** ; $e > 1$ : **hyperbole**.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Représentation polaire</span>

$\mathcal C$ conique de foyer $F$, directrice $D$, excentricité $e$ ; posons $d = d(F,D)$. Il existe $\theta_0$ tel que $D$ ait pour équation $x\cos\theta_0 + y\sin\theta_0 - d = 0$.

Alors $\mathcal C$ a pour équation :

$$
r = \frac{p}{1 + e\cos(\theta - \theta_0)}
$$

où $p = e&#92;&#44;d$ (paramètre).

</div>

### 3) Représentations cartésiennes

**1) parabole** $y^2 = 2px$ : $F = O + \frac{p}{2}\vec i$ et $p = d(F,D)$ (directrice $D$ d'équation $x = -p/2$) — avec schéma sur le scan.

**2) ellipse**

$$
\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1
$$

où $0 < b < a$ ; alors $a = \frac{p}{1-e^2}$, $b = \frac{p}{\sqrt{1-e^2}}$, $c = \sqrt{a^2-b^2}$ (distance focale). La directrice a pour équation $x = -\frac{a^2}{c}$ et $e = \frac{c}{a}$.

**3) hyperbole**

$$
\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1
$$

$a = \frac{p}{e^2-1}$, $b = \frac{p}{\sqrt{e^2-1}}$ ; $c = \sqrt{a^2+b^2}$, $D$ directrice d'équation $x = \frac{a^2}{c}$ (ou $x = -\frac{a^2}{c}$) ; $F$ a pour abscisse $c$.

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition bifocale</span>

Soient $F$ et $F'$ distincts, et $a \in \mathbb{R}$ avec $a > c = \frac12 d(F,F')$ ; alors l'ensemble des points $M$ tels que $d(M,F) + d(M,F') = 2a$ est une **ellipse** de foyers $F$ et $F'$.

Si $0 < a < c = \frac12 d(F,F')$, l'ensemble des points $M$ tels que $&#124;d(M,F) - d(M,F')&#124; = 2a$ est une **hyperbole** de foyers $F$ et $F'$.

</div>

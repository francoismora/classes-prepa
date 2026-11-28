---
layout: chapitre
title: "Intégrales multiples"
numero: 18
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Sup"
niveau_slug: "math-sup"
partie: "Analyse"
source: "Math/Math Sup/Analyse/18 Intégrales multiples"
pages: 16
---

## Compléments de calcul intégral

### I. Intégrales doubles

**1°) Introduction**

Soit $K$ un compact de $\mathbb{R}^2$ (fermé borné) et $f : K \to \mathbb{R}$ bornée.

On veut définir $\iint_K f(x,y) dxdy$.

<span class="trnote" data-type="corrigé" data-page="001" data-note="« même subdivision » → « généralisation des sommes de Darboux » ; indice m (régions, aires) conforme au scan 001">On fait une généralisation des sommes de Darboux : si $d$ est un découpage de $K$ en $m$ régions $R_1, \ldots, R_m$ d'aires respectives $\chi_1, \ldots, \chi_m$, on pose :</span>

<div class="trnote-bloc" data-type="corrigé" data-page="001" data-note="sommes de Darboux : borne de sommation m (et non n), conforme au scan 001">
<div class="bloc definition" markdown="1">

<span class="bloc-titre">Sommes de Darboux</span>

$$
S(d) = \sum_{i=1}^{m} \chi_i \sup_{M \in R_i} f(M)
$$

$$
s(d) = \sum_{i=1}^{m} \chi_i \inf_{M \in R_i} f(M) \qquad s(d) \le S(d)
$$

</div>
</div>

L'ensemble des $S(d)$, où $d$ parcourt les découpages de $K$, est non vide et minoré, donc admet une borne inférieure notée $I&#95;+$ ; l'ensemble des $s(d)$ est non vide et majoré, donc admet une borne supérieure notée $I&#95;-$.

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Intégrabilité sur $K$</span>

$f$ sera dite **intégrable** sur $K$ si $I&#95;- = I&#95;+ = I$, et on note alors :

$$
I = \iint_K f(x,y) dxdy
$$

On admet que les fonctions continues sont intégrables.

</div>

**2°) Propriétés générales**

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Linéarité et additivité</span>

Si $f_1$ et $f_2$ sont continues sur $K$ :

$$
\iint_K (f_1 + \lambda f_2) dxdy = \iint_K f_1 dxdy + \lambda \iint_K f_2 dxdy
$$

Si $K = K_1 \cup K_2$ avec $K_1 \cap K_2 = \varnothing$, alors :

$$
\iint_K f dxdy = \iint_{K_1} f dxdy + \iint_{K_2} f dxdy
$$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Comparaison</span>

Si $f \ge g$ sur $K$, alors $\iint_K f dxdy \ge \iint_K g dxdy$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Interprétation géométrique (si $f \ge 0$)</span>

Si $S$ est la surface d'équation $z = f(x,y)$, alors $\iint_K f(x,y) dxdy = \mathrm{Vol}(\Delta)$, où $\Delta$ est la partie de l'espace délimitée par :

- $S$ ;
- le plan $xOy$ ;
- le cylindre engendré par les droites de direction $(Oz)$ s'appuyant sur le contour $\partial K$ de $K$.

</div>

**3°) Formules en coordonnées cartésiennes** ($f$ continue sur le domaine $K$)

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Formule 1</span>

Si $K$ est la région du plan :

$$
K = { (x,y) \mid a \le x \le b,\ \varphi_1(x) \le y \le \varphi_2(x) }
$$

où $\varphi_1$ et $\varphi_2$ sont deux applications continues de $[a,b]$ dans $\mathbb{R}$ telles que $\varphi_1 \le \varphi_2$, alors :

$$
\iint_K f(x,y) dxdy = \int_a^b \left( \int_{\varphi_1(x)}^{\varphi_2(x)} f(x,y) dy \right) dx
$$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

Calculer $I = \iint_D x^2 y dxdy$ où $D$ est le domaine défini par :

$$
D = { x \ge 0,\ x + y \le 1,\ x - y \le 1 }
$$

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Formule 2</span>

Si $K$ est la région du plan :

$$
K = { (x,y) \mid c \le y \le d,\ \psi_1(y) \le x \le \psi_2(y) }
$$

où $\psi_1, \psi_2$ sont deux applications continues de $[c,d]$ dans $\mathbb{R}$ telles que $\psi_1 \le \psi_2$, alors :

$$
\iint_K f(x,y) dxdy = \int_c^d \left( \int_{\psi_1(y)}^{\psi_2(y)} f(x,y) dx \right) dy
$$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

Calculer $I = \iint_D x^3 y^2 dxdy$ sur :

$$
D = { 0 \le x \le 1 - \tfrac{y}{4} }
$$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Cas particulier 1 : séparation des variables</span>

Si $K = [a,b] \times [c,d]$ et $f(x,y) = g(x) h(y)$, avec $g$ continue sur $[a,b]$ et $h$ continue sur $[c,d]$, alors :

$$
\iint_K f(x,y) dxdy = \left( \int_a^b g(x) dx \right) \left( \int_c^d h(y) dy \right)
$$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Cas particulier 2 : calcul d'aire</span>

Pour $f(x,y) = 1$ :

$$
\iint_{K_1} f(x,y) dxdy = \iint_{K_1} dxdy = \int_a^b ( \varphi_2(x) - \varphi_1(x) ) dx \quad (1^{\text{ère}} \text{ formule}) = \text{aire de } K_1
$$

De même, $\text{aire}(K_2) = \iint_{K_2} dxdy$.

</div>

**4°) Formules en changement de variables**

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Caractérisation des $C^1$ difféomorphismes</span>

Soit $\varphi : \Omega \to \Omega'$, $(u,v) \mapsto (\varphi_1(u,v), \varphi_2(u,v))$, avec $\Omega, \Omega'$ ouverts de $\mathbb{R}^2$, telle que $\varphi$ soit bijective de $\Omega$ sur $\Omega'$ et $C^1$ sur $\Omega$.

Alors $\varphi^{-1}$ est $C^1$ sur $\Omega$ (i.e. $\varphi$ est un $C^1$ difféomorphisme) si :

$$
\forall (u,v) \in \Omega,\quad \mathrm{Jac}(\varphi)(u,v) \neq 0
$$

avec :

$$
\mathrm{jac}(\varphi) = \begin{vmatrix}
\dfrac{\partial \varphi_1}{\partial u} & \dfrac{\partial \varphi_1}{\partial v} \\[2mm]
\dfrac{\partial \varphi_2}{\partial u} & \dfrac{\partial \varphi_2}{\partial v}
\end{vmatrix} \qquad (\text{jacobien de } \varphi)
$$

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Changement de variables</span>

Soit $f$ continue sur le compact $K \subset \mathbb{R}^2$, à valeurs dans $\mathbb{R}$. Soit $\varphi$ un $C^1$ difféomorphisme de $\overset{\circ}{K}$ sur $\varphi(\overset{\circ}{K})$ (i.e. injective sur $\overset{\circ}{K}$, $C^1$, $\mathrm{Jac}(\varphi) \neq 0$ sur $\overset{\circ}{K}$).

Alors :

$$
\iint_{\varphi(K)} f(\varphi(u,v)) \, |\mathrm{Jac}(\varphi)(u,v)| \, du \, dv = \iint_K f(x,y) dxdy
$$

</div>

<div class="trnote-bloc" data-type="corrigé" data-page="003" data-note="fin de la remarque : « |Jac φ(u,v)| = Jac(φ)(u,v) = ±1 » corrigé en « |Jac φ(u,v)| = ± Jac(φ)(u,v), signe ± ∈ {−1,+1} constant » — conforme au scan 003">
<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque importante</span>

$\mathrm{Jac}(\varphi) = \dfrac{\partial \varphi_1}{\partial u} \dfrac{\partial \varphi_2}{\partial v} - \dfrac{\partial \varphi_2}{\partial u} \dfrac{\partial \varphi_1}{\partial v}$, donc si $\varphi$ est $C^1$, $\mathrm{Jac}(\varphi)$ est continue à valeurs dans $\mathbb{R}$ ; donc si $\mathrm{Jac}(\varphi)$ ne s'annule pas, il garde un signe constant : $&#124;\mathrm{Jac}&#92;&#44;\varphi(u,v)&#124;$ vaut donc $\pm&#92;&#44;\mathrm{Jac}(\varphi)(u,v)$ sur $\overset{\circ}{K}$, le signe $\pm$ valant $-1$ ou $+1$ indépendamment de $(u,v)$.

</div>
</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Passage en coordonnées polaires</span>

Soit $\varphi : U \to V$, $(\rho,\theta) \mapsto (\rho \cos\theta, \rho \sin\theta)$, avec $U, V$ ouverts de $\mathbb{R}^2$ et $\varphi$ bijective de $U$ sur $V$ (par exemple :

$$
U = { (\rho,\theta) \mid \rho > 0,\ -\pi < \theta < \pi }, \qquad V = \mathbb{R}^2 \setminus { (x,0) \mid x \in \mathbb{R}^- }
$$

Alors $\varphi$ est $C^1$ et $\mathrm{Jac}(\varphi)(\rho,\theta) = \rho \neq 0$ ; généralement on impose $\rho > 0$.

$$
\iint_{\varphi(K)} f(x,y) dxdy = \iint_K f(\rho \cos\theta, \rho \sin\theta)\, \rho \, d\rho \, d\theta
$$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Application</span>

Calculer $\iint_D (x^2/a^2 + y^2/b^2) dxdy$ sur :

$$
D = { (x,y) \mid x^2/a^2 + y^2/b^2 \le 1 }
$$

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Corollaire : calcul d'aire en polaire</span>

$$
\mathcal{A} = \iint_K \rho \, d\rho \, d\theta \qquad (\rho \ge 0)
$$

En effet, supposons que $\varphi : (\rho,\theta) \mapsto (\rho \cos\theta, \rho \sin\theta)$ soit un $C^1$ difféomorphisme de $\overset{\circ}{K}$ sur $\varphi(\overset{\circ}{K})$ ; alors :

$$
\mathcal{A} = \iint_{\varphi(K)} dxdy = \iint_K \rho \, d\rho \, d\theta
$$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

Calculer l'aire des boucles de la courbe d'équation :

$$
\rho^2 = \frac{\cos 2\theta}{\cos^2 \theta}
$$

</div>

### III. Intégrales triples

On considère $K$ compact de $\mathbb{R}^3$ et $f : K \to \mathbb{R}$ continue. On suppose $K$ cubable.

**1°) Intégration en coordonnées cartésiennes**

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Formule 1 : intégration par piles</span>

Soit $D$ compact de $\mathbb{R}^2$, $\varphi_1, \varphi_2 : D \to \mathbb{R}$ continues, et $K$ tel que :

$$
K = { (x,y,z) \mid (x,y) \in D,\ \varphi_1(x,y) \le z \le \varphi_2(x,y) }
$$

Alors :

$$
\iiint_K f(x,y,z) dxdydz = \iint_D \left( \int_{\varphi_1(x,y)}^{\varphi_2(x,y)} f(x,y,z) dz \right) dxdy
$$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

$z \mapsto f(x,y,z)$ est continue sur $[\varphi_1(x,y), \varphi_2(x,y)]$, donc $\int_{\varphi_1(x,y)}^{\varphi_2(x,y)} f(x,y,z) dz$ est définie. On montrerait de plus que $(x,y) \mapsto \int_{\varphi_1(x,y)}^{\varphi_2(x,y)} f(x,y,z) dz$ est continue, donc intégrable sur $D$.

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

Calculer $\iiint_K xz dxdydz$ avec :

$$
K = { 0 \le y,\ 0 \le z,\ y^2 \le x,\ x + z \le 1 }
$$

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Formule 2 : intégration par tranches</span>

Soit $f$ continue sur $K$, avec $K$ inclus dans la tranche $a \le z \le b$. Soit $K_z = K \cap \Pi_z$, où $\Pi_z$ est le plan à $z$ constant ($x, y \in \mathbb{R}^2$).

Alors :

$$
\iiint_K f(x,y,z) dxdydz = \int_a^b \left( \iint_{K_z} f(x,y,z) dxdy \right) dz
$$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

Calculer $\iiint_D xyz dxdydz$ avec :

$$
D = { 0 \le z \le 1,\ x^2 + y^2 - z^2 \le 1 }
$$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Calcul du volume</span>

$$
\mathrm{Vol}(K) = \iiint_K dxdydz
$$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

Calculer le volume d'un cône d'angle au sommet $\alpha$, de hauteur $h$.

</div>

**2°) Changement de variables**

Soit $\varphi : \Omega \to \Omega'$, $(u,v,w) \mapsto (\varphi_1(u,v,w), \varphi_2(u,v,w), \varphi_3(u,v,w))$, avec $\Omega, \Omega'$ ouverts de $\mathbb{R}^3$.

<div class="bloc definition" markdown="1">

<span class="bloc-titre">$C^1$ difféomorphisme</span>

$\varphi$ est un $C^1$ difféomorphisme de $\Omega$ sur $\Omega'$ si $\varphi$ est bijective de $\Omega$ sur $\Omega'$, $C^1$ sur $\Omega$, et $\varphi^{-1}$ $C^1$ sur $\Omega'$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Caractérisation</span>

Soit $\varphi : \Omega \to \Omega'$ bijective de $\Omega$ sur $\Omega'$, $C^1$ sur $\Omega$. Alors $\varphi$ est un $C^1$ difféomorphisme de $\Omega$ sur $\Omega'$ (i.e. $\varphi^{-1}$ est $C^1$) si et seulement si $\mathrm{jac}(\varphi)$ ne s'annule pas sur $\Omega$, avec :

$$
\mathrm{Jac}\,\varphi = \begin{vmatrix}
\dfrac{\partial \varphi_1}{\partial u} & \dfrac{\partial \varphi_1}{\partial v} & \dfrac{\partial \varphi_1}{\partial w} \\[1.5mm]
\dfrac{\partial \varphi_2}{\partial u} & \dfrac{\partial \varphi_2}{\partial v} & \dfrac{\partial \varphi_2}{\partial w} \\[1.5mm]
\dfrac{\partial \varphi_3}{\partial u} & \dfrac{\partial \varphi_3}{\partial v} & \dfrac{\partial \varphi_3}{\partial w}
\end{vmatrix}
$$

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Changement de variables</span>

Soit $\varphi$ un $C^1$ difféomorphisme de $\overset{\circ}{K}$ sur $\varphi(\overset{\circ}{K})$ ($K$ compact de $\mathbb{R}^3$) et $f$ continue sur $\varphi(K)$.

Alors :

$$
\iiint_{\varphi(K)} f(x,y,z) dxdydz = \iiint_K f(\varphi(u,v,w)) \, |\mathrm{Jac}(\varphi)(u,v,w)| \, du \, dv \, dw
$$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

$\varphi$ étant un $C^1$ difféomorphisme, $\mathrm{Jac}(\varphi)$ ne s'annule pas sur $\overset{\circ}{K}$ et est continue, donc garde un signe constant.

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Passage en coordonnées cylindriques</span>

Avec $\Pi(\rho,\theta,z)$ défini par :

$$
x = \rho \cos\theta,\quad y = \rho \sin\theta,\quad z = z
$$

on a :

$$
dxdydz = \rho \, d\rho \, d\theta \, dz
$$

</div>

### III. Calculs d'intégrales curvilignes (application aux calculs d'aires)

**1°) Formule de Green-Riemann**

Soit, dans le plan euclidien orienté, un arc paramétré $C^1$ par morceaux, fermé, sans point double, i.e.

$$
\vec{\Gamma} : [a,b] \to \mathbb{R}^2,\quad C^1 \text{ par morceaux},\quad \vec{\Gamma} \text{ injective sur } [a,b[
$$

On note $(\Gamma^+)$ le support de $\vec{\Gamma}$ orienté dans le sens trigonométrique ($\Gamma$ reste à gauche du vecteur tangent).

Soit $\Omega$ un ouvert contenant $\Gamma$, $K$ le domaine délimité par $\Gamma$, et $\omega$ une forme différentielle $C^1$ sur $\Omega$, $\omega = P dx + Q dy$.

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Formule de Green-Riemann</span>

$$
\int_{\Gamma^+} P dx + Q dy = \iint_K \left( \frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} \right) dxdy
$$

</div>

**2°) Formules de calculs d'aires**

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Formules d'aire</span>

- Pour $P = 0$, $Q(x,y) = x$ :

$$
\mathcal{A}(K) = \int_{\Gamma^+} x dy
$$

- Pour $Q = 0$, $P(x,y) = -y$ :

$$
\mathcal{A}(K) = \int_{\Gamma^+} -y dx
$$

- Pour $P = -y/2$, $Q = +x/2$ :

$$
\mathcal{A}(K) = \frac{1}{2} \int_{\Gamma^+} (x dy - y dx)
$$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

Calculer l'aire d'une cardioïde délimitée par la courbe d'équation $r = a(1 + \cos\theta)$.

</div>

Passage en coordonnées cylindriques (formule) : pour $\varphi : U \to V = \varphi(K)$, $(\rho,\theta,z) \mapsto (\rho \cos\theta, \rho \sin\theta, z)$, $C^1$ difféomorphisme de $U$ sur $V$, on a $\mathrm{Jac}(\varphi) = \rho$.

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Formule en coordonnées cylindriques</span>

$$
\iiint_{\varphi(K)} f(x,y,z) dxdydz = \iiint_K f(\rho \cos\theta, \rho \sin\theta, z)\, \rho \, d\rho \, d\theta \, dz \qquad (\rho > 0)
$$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Passage en coordonnées sphériques</span>

Avec $\Pi(r,\theta,\varphi)$ défini par :

$$
x = r \cos\theta \sin\varphi,\quad y = r \sin\theta \sin\varphi,\quad z = r \cos\varphi
$$

on a :

$$
dxdydz = r^2 \sin\varphi \, dr \, d\theta \, d\varphi
$$

Pour $\Psi : (r,\theta,\varphi) \mapsto (r \cos\theta \sin\varphi, r \sin\theta \sin\varphi, r \cos\varphi)$, $C^1$ difféomorphisme de $\overset{\circ}{K}$ sur $\Psi(\overset{\circ}{K})$ :

$$
\iiint_{\Psi(K)} f(x,y,z) dxdydz = \iiint_K f(\Psi(r,\theta,\varphi))\, r^2 \sin\varphi \, dr \, d\theta \, d\varphi \qquad (\varphi \in ]0,\pi[)
$$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

Calculer $\iiint_D (x^2 + y^2 + z^2)^{-1/2} dxdydz$ sur $D$ : partie de l'espace comprise entre les sphères de centre $O$ et de rayons $1$ et $2$.

</div>

## Feuille d'exercices n° 32 — Intégrales multiples

<ol class="enonces">

<li>Calculer $\iint_K \sin(\frac{\pi x}{2y}) dxdy$ avec :

$$
K = { 1 \le x \le 4,\ \sqrt{x} \le y \le x,\ y \le 2 }
$$

</li>

<li>Calculer l'aire du domaine $K$ défini par :

$$
K = { x^2 + y^2 - x \le 0,\ x^2 + y^2 - y \ge 0 }
$$

</li>

<li>Calculer $\iint_K (y - x) dxdy$ avec :

$$
K = { \tfrac{1}{2}x + 4 \ge y \ge \tfrac{1}{2}x - 1,\ -\tfrac{2}{3}x + 5 \ge y \ge -\tfrac{2}{3}x + 1 }
$$

</li>

<li>Calculer l'aire du domaine $K$ défini par :

$$
K = { x^2 + y^2 \le 4,\ xy \ge 1 }
$$

</li>

<li>On considère les domaines :

$$
Q(R) = { x^2 + y^2 \le R^2,\ x \ge 0,\ y \ge 0 } \quad \text{et} \quad C(R) = { 0 \le x \le R,\ 0 \le y \le R }
$$

et les intégrales suivantes :

$$
I(R) = \int_0^R e^{-x^2} dx,\quad J(R) = \iint_{Q(R)} e^{-x^2 - y^2} dxdy,\quad K(R) = \iint_{C(R)} e^{-x^2 - y^2} dxdy
$$

a) Calculer $J(R)$.

b) Trouver une double inégalité liant $J(R)$, $J(\sqrt{2} R)$, $K(R)$. En déduire un encadrement de $I(R)$.

c) Justifier l'existence et calculer $I = \int_0^{+\infty} e^{-x^2} dx$.

</li>

<li>Calculer $\iint_K \frac{dxdy}{\sqrt{1 - x^2 - y^2}}$ avec :

$$
K = { (x,y) \mid x^2 + y^2 - x \le 0 }
$$

</li>

<li>Calculer le volume délimité par les plans $xOy$, $xOz$, $yOz$ et le plan $P$ d'équation $\frac{x}{a} + \frac{y}{b} + \frac{z}{c} = 1$.</li>

<li>Calculer le volume d'un tore obtenu par révolution autour de $Oz$ d'un cercle du plan $xOz$ de rayon $R$ et dont le centre est à la distance $a \ge R$ de $Oz$.</li>

<li>Calculer le volume d'une calotte sphérique de hauteur $h$ découpée dans une sphère de rayon $R$.</li>

<li>Calculer le volume de :

$$
K = { (x,y,z) \mid (x^2 + y^2 - 2Rx \le 0) \wedge (0 \le z \le \sqrt{x^2 + y^2}) }
$$

</li>

<li>Calculer le moment d'inertie par rapport à son centre d'une sphère homogène de masse $M$. En déduire le moment d'inertie par rapport à l'un de ses diamètres.</li>

<li>Calculer l'aire délimitée par une cardioïde d'équation $\rho(\theta) = a(1 + \cos\theta)$.</li>

<li>Calculer l'aire intérieure aux deux ellipses d'équations :

$$
\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1 \quad \text{et} \quad \frac{x^2}{b^2} + \frac{y^2}{a^2} = 1
$$

</li>

</ol>

<div class="trnote-bloc" data-type="illisible" data-page="010" data-note="page 010 quasi vierge (transparence du verso) — non transcrite"></div>

<div class="trnote-bloc" data-type="illisible" data-page="016" data-note="page 016 illisible ou quasi vierge (transparence du verso) — non transcrite"></div>

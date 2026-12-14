---
layout: chapitre
title: "Propriétés métriques des courbes"
numero: 10
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Spé"
niveau_slug: "math-spe"
partie: "Analyse"
source: "Math/Math Spé/Analyse/10 Propriétés métriques des courbes"
pages: 22
---


## I. Longueur d'un arc de courbe

Soit $E$ un espace affine euclidien (de dimension $n$), attaché à $\vec E$, espace vectoriel euclidien. On note $\lVert\ \rVert$ la norme sur $\vec E$.

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Arc paramétré</span>

Un **arc paramétré** dans $E$ est un couple $(I,f)$ : $I$ intervalle de $\mathbb{R}$ non vide, non réduit à un point ; $f : I \to E$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Reparamétrage de $(I,f)$</span>

$(J,g)$ arc paramétré ; c'est un **reparamétrage** de $(I,f)$ s'il existe $\theta : J \to I$ de classe $\mathrm{C}^1$, bijective, avec $\theta'(t) \neq 0$ pour tout $t \in J$, et $g = f \circ \theta$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Arc régulier</span>

$(I,f)$ arc paramétré est dit **régulier** si $\forall t \in I,\ f'(t) \neq \vec 0$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Longueur</span>

On appelle **longueur** de $(I,f)$ le nombre :

$$
L(I,f) = \int_a^b \lVert f'(t)\rVert\,dt
$$

avec $I = \mathopen]a,b[$ (ou $[a,b]$, etc.).

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

$(I,f)$ de classe $\mathrm{C}^1$, régulier ; $\theta : J \to I$ un reparamétrage de $(I,f)$ ; alors $L(J, f\circ\theta) = L(I,f)$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$g = f\circ\theta$. $g'(t) = f'(\theta(t))\cdot\theta'(t)$. $\lVert g'(t)\rVert = \lvert\theta'(t)\rvert\cdot\lVert f'(\theta(t))\rVert$.

$$
L(J,g) = \int_c^d \lVert g'(t)\rVert\,dt = \int_c^d \lvert\theta'(t)\rvert\,\lVert f'(\theta(t))\rVert\,dt
$$

- si $\theta' > 0$ : $L(J,g) = \int_c^d \theta'(t)\lVert f'(\theta(t))\rVert&#92;&#44;dt = \int&#95;{\theta(c)}^{\theta(d)} \lVert f'(u)\rVert&#92;&#44;du$ (changement de variable $u = \theta(t)$) $= \int_a^b \lVert f'(u)\rVert&#92;&#44;du = L(I,f)$ ;
- si $\theta' < 0$ : $L(J,g) = \int_c^d -\theta'(t)\lVert f'(\theta(t))\rVert&#92;&#44;dt = -\int&#95;{\theta(c)}^{\theta(d)} \lVert f'(u)\rVert&#92;&#44;du = \int_a^b \lVert f'(u)\rVert&#92;&#44;du$ (car $\theta(c) = b$, $\theta(d) = a$).

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$(I,f)$ de classe $\mathrm{C}^1$, régulier : $L$ est indépendante du paramétrage choisi. Donc, pour tout arc régulier $(I,f)$, on définit $L(I,f) = L(\text{arc})$ = longueur de l'arc.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

$\theta' > 0 \Leftrightarrow \theta$ « croissante » ; $\theta' < 0 \Leftrightarrow \theta$ « décroissante ».

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème (Heine)</span>

<span class="trnote" data-type="corrigé" data-page="001" data-note="Heine énoncé sur un segment [a,b] (scan 001recto : ∀(u,v)∈[a,b]²) ; « I intervalle quelconque » serait faux (ex. x↦1/x sur ]0,1])">$f : I \to E$ continue, $I=[a,b]$ un segment ; $f$ est continue sur $I$ si et seulement si $f$ est **uniformément continue** sur $I$.</span>

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

- *analyse* : supposons $f$ uniformément continue sur $I$. $\forall \varepsilon > 0,\ \exists \eta > 0,\ \forall (t,t')\in I^2,\ \lvert t - t'\rvert < \eta \Rightarrow \lVert f(t) - f(t')\rVert < \varepsilon$. Soit $\varepsilon > 0$ ; soit $t_0 \in I$ ; prenons $\delta = \eta/2$ ; si $\lvert t - t_0\rvert < \delta$ alors $\lvert t - t_0\rvert < \eta$ donc $\lVert f(t) - f(t_0)\rVert < \varepsilon$. Donc $f$ est continue en $t_0$.
- *synthèse* : supposons $f$ non uniformément continue sur $I$. $\exists \varepsilon_0 > 0,\ \forall \eta > 0,\ \exists (t,t')\in I^2,\ \lvert t - t'\rvert < \eta$ et $\lVert f(t) - f(t')\rVert \geq \varepsilon_0$. Prenons $\eta = 1/n$ ; $\exists (t_n, t'&#95;n)\in I^2,\ \lvert t_n - t'&#95;n\rvert < 1/n$ et $\lVert f(t_n) - f(t'&#95;n)\rVert \geq \varepsilon_0$. D'après le théorème de Bolzano-Weierstrass, il existe une sous-suite $(t&#95;{\varphi(n)})$ convergente ; notons $t$ sa limite. $t'&#95;{\varphi(n)} = t&#95;{\varphi(n)} + (t'&#95;{\varphi(n)} - t&#95;{\varphi(n)}) \to t + 0 = t$. Donc $f(t&#95;{\varphi(n)}) \to f(t)$ et $f(t'&#95;{\varphi(n)}) \to f(t)$. D'où $\lVert f(t&#95;{\varphi(n)}) - f(t'&#95;{\varphi(n)})\rVert \to 0$. Mais $\lVert f(t_n) - f(t'&#95;n)\rVert \geq \varepsilon_0$ pour tout $n$ : absurde.

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre"><span class="trnote" data-type="corrigé" data-page="002" data-note="bloc « Applications usuelles » présent en double dans la transcription ; un seul passage sur le scan (002recto), après la démonstration — doublon supprimé">Applications usuelles</span></span>

1/ $E_2$ ou $E_3$ affine euclidien, arc de classe $\mathrm{C}^1$ :

$$
f(t) = (x(t), y(t)) \text{ ou } f(t) = O + x(t)\vec\imath + y(t)\vec\jmath + z(t)\vec k
$$

$$
L = \int_a^b \sqrt{x'(t)^2+y'(t)^2}\,dt,\qquad L = \int_a^b \sqrt{x'(t)^2+y'(t)^2+z'(t)^2}\,dt
$$

2/ courbe polaire :

$$
f'(\theta) = r'\vec u(\theta) + r(\theta)\vec v(\theta),\qquad L = \int_a^b \sqrt{r'(\theta)^2 + r(\theta)^2}\,d\theta
$$

</div>

## II. Abscisse curviligne

$E$ espace euclidien de dimension $n$, attaché à $\vec E$ (repère orthonormé $(O; \vec e_1, \ldots, \vec e_n)$).

$(I,f)$ est un **paramétrage normal** d'une courbe si et seulement si $\forall t \in I,\ \lVert f'(t)\rVert = 1$.

**Question** : peut-on faire un paramétrage normal sur une courbe régulière ?

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème (de l'abscisse curviligne)</span>

$(I,f)$ arc paramétré, régulier, de classe $\mathrm{C}^k$ ($k \geq 1$).

1- $s : I \to \mathbb{R}$, $t \mapsto s(t) = \int&#95;{t_0}^t \lVert f'(u)\rVert&#92;&#44;du$, $\forall t \in I$, est un difféomorphisme de classe $\mathrm{C}^k$ de $I$ sur $J = s(I)$ (on note $\varphi = s^{-1} : J \to I$).

2- a) $\forall s_0 \in J$, $u \mapsto (f\circ\varphi)(u - s_0)$ est un paramétrage normal de $(I,f)$ ; b) $u \mapsto (f\circ\varphi)(s_0 - u)$ en est un autre.

3- Tout paramétrage normal de $(I,f)$ est de l'une de ces deux formes.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

$(I,f)$ de classe $\mathrm{C}^1$, régulier : $s(t) = \int&#95;{t_0}^t \lVert f'(u)\rVert&#92;&#44;du$ ; $s(b) = \int_a^b \lVert f'(u)\rVert&#92;&#44;du = L$.

Schéma : $f(a) \xrightarrow{(I,f)} f(b)$ ; en dessous $[a,b] \xrightarrow{s} [0,L]$, avec $g = f \circ s^{-1}$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration du théorème</span>

1- $(O; e_1, \ldots, e_n)$ repère orthonormé de $\vec E$ ; $f(t) = \sum f_i(t)\vec e_i$ ; $\lVert f'(t)\rVert = \sqrt{\sum f_i'(t)^2}$ pour tout $t$, donc $t \mapsto \lVert f'(t)\rVert$ est de classe $\mathrm{C}^{k-1}$. $s \in \mathrm{C}^k$, $s'(t) = \lVert f'(t)\rVert > 0$, donc $s$ est un homéomorphisme de classe $\mathrm{C}^k$ de $I$ sur $J = s(I)$ (intervalle, d'après Darboux), avec $f'(t) \neq \vec 0$ pour tout $t$ : $s$ est un difféomorphisme de classe $\mathrm{C}^k$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration (suite)</span>

2- $\psi : s_0 + J \to E$, $u \mapsto f\circ\varphi(u - s_0)$. C'est un paramétrage normal. Et en effet $\forall u,\ \lVert\psi'(u)\rVert = 1$. $\psi'(u) = \varphi'(u-s_0)\cdot f'(\varphi(u-s_0))$. $s\circ\varphi = \mathrm{Id}$ donc $(s'\circ\varphi)\varphi' = 1$. Avec $u \in s_0 + J$ : $s'\circ\varphi(u-s_0)\cdot\varphi'(u-s_0) = 1$. Pour tout $t$, $s'(t) = \lVert f'(t)\rVert$, donc $\varphi'(u-s_0) = 1/\lVert f'(\varphi(u-s_0))\rVert$ : OK. Donc $\psi$ est bien un paramétrage (normal) de $(I,f)$. b) idem.

3- $s_0 = 0$ : $\psi(u) = f\circ\varphi(u)$ est un paramétrage normal de $(I,f)$. Soit un autre paramétrage normal de $(I,f)$ : $(K,g)$. Il existe $\theta$ difféomorphisme de classe $\mathrm{C}^k$ de $J$ sur $K$, $g = \psi\circ\theta$. $g(u) = \psi(\theta(u))$ ; $\lVert g'(u)\rVert = \lVert\psi'(\theta(u))\rVert\cdot\lvert\theta'(u)\rvert$ ; $1 = 1\cdot\lvert\theta'(u)\rvert$ ; donc $\lvert\theta'(u)\rvert = 1$ pour tout $u$, i.e. $\theta(u) = u + \lambda$ ou $\theta(u) = -u + \mu$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque — abus de langage</span>

**Attention** : on appelle souvent « abscisse curviligne », notée $s$, le paramètre du paramétrage normal $(I,g)$, $\forall s \in I,\ \lVert g'(s)\rVert = 1$. En toute rigueur, l'abscisse curviligne désigne la fonction de changement de paramètre ($f = g\circ s$, $s : J \to I$).

</div>

## III. Trièdre de Frenet

$E_3$ ; $(I,g)$ de classe $\mathrm{C}^1$, régulier, paramétrage normal : $\forall s \in I,\ \lVert g'(s)\rVert = 1$. On note $M(s)$ le point $g(s) \in E_3$.

- $\vec T : I \to \vec E_3$, $s \mapsto \vec T(s) = g'(s)$ : **tangente unitaire** ;
- $\rho : I \to \mathbb{R}^+$, $s \mapsto \lVert g''(s)\rVert$ : 1re **courbure arithmétique** ;
- $R : I' \to \mathbb{R}^+$, $s \mapsto 1/\lVert g''(s)\rVert = 1/\rho(s)$ : **rayon de courbure arithmétique** ; $I' = I \setminus \lbrace s\in I \mid \rho(s) = 0\rbrace$ ;
- $\vec N : I' \to \vec E_3$, $s \mapsto g''(s)/\lVert g''(s)\rVert$ : **normale principale**.

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$\forall s \in I'$, $\vec T(s) \perp \vec N(s)$ i.e. $(\vec T(s)\mid \vec N(s)) = 0$. $(\vec T(s)\mid\vec T(s)) = 1 = (g'(s)\mid g'(s))$, on dérive : $2(g'(s)\mid g''(s)) = 0$.

</div>

- $\vec B : I' \to \vec E_3$, $s \mapsto \vec T(s)\wedge\vec N(s)$ : **binormale**.

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Trièdre de Frenet</span>

$\forall s \in I'$, la base orthonormée directe $(\vec T(s), \vec N(s), \vec B(s))$ est appelée **trièdre de Frenet** de $\Gamma$ au point $M(s)$.

</div>

Première formule : $\dfrac{d\vec T}{ds} = \dfrac{1}{R(s)}\vec N(s)$, avec $g'(s) = \vec T(s)$.

- **plan osculateur** : $(M(s); \vec T(s), \vec N(s))$ ; $\vec B(s)$ vecteur normal au plan osculateur ;
- **plan normal** : $(M(s); \vec N(s), \vec B(s))$ ;
- **normales** : toute droite passant par $M(s)$ et située dans le plan normal en $M(s)$ est appelée normale à la courbe en $M(s)$.

Pour un paramétrage normal, la courbure vaut $\rho(s) = \lVert g''(s)\rVert$.

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Calcul de la courbure pour un paramétrage quelconque (courbure arithmétique)</span>

$(J,f)$, $f : J \to E$ arc **birégulier** ; $(I,g)$ paramétrage normal. $D : J \to I$, $f = g\circ s$, $s(t) = \int&#95;{t_0}^t \lVert f'(u)\rVert&#92;&#44;du$.

$\forall t \in J$, $f(t) = g(s(t))$. $f'(t) = g'(s(t))&#92;&#44;s'(t)$. $f''(t) = g''(s(t))&#92;&#44;s'(t)^2 + g'(s(t))&#92;&#44;s''(t)$.

$$
\lVert f'(t)\wedge f''(t)\rVert = s'(t)^3\,\lVert g'(s(t))\wedge g''(s(t))\rVert = s'(t)^3\,\lVert g'(s(t))\rVert\,\lVert g''(s(t))\rVert
$$

(car $g' \perp g''$). $s'(t) = \lVert f'(t)\rVert$, $\rho(s(t)) = \lVert g''(s(t))\rVert$.

$$
\rho(s(t)) = \frac{\lVert f'(t)\wedge f''(t)\rVert}{\lVert f'(t)\rVert^3}
$$

</div>

Cons : $(M(s); \vec T(s), \vec N(s))$ plan osculateur de la courbe, $\vec B(s) = \vec T(s)\wedge\vec N(s)$ vecteur normal au P.O. ; $(M(s); \vec N(s), \vec B(s))$ plan normal à la courbe en $M(s)$. Toute droite passant par $M(s)$ et située dans le plan normal en $M(s)$ est appelée normale à la courbe en $M(s)$.

Pour un paramétrage normal $\rho(s) = \lVert g''(s)\rVert$ (courbure) ; $M(s) = g(s)$. Calcul de la courbure (arithmétique) pour un paramétrage quelconque : on se donne $(J,f)$, $J \to E$ arc birégulier, $t \mapsto f(t)$. $(I,g)$ paramétrage normal de l'arc $(J,f)$ : $f = g\circ s$, $t \mapsto s(t) = \int&#95;{t_0}^t \lVert f'(u)\rVert&#92;&#44;du$.

$\forall t \in J$, $f(t) = g(s(t))$, $f'(t) = g'(s(t))s'(t)$, $f''(t) = g''(s(t))s'(t)^2 + g'(s(t))s''(t)$.

$$
\lVert f'(t)\wedge f''(t)\rVert = s'(t)^3\lVert g'(s(t))\wedge g''(s(t))\rVert = s'(t)^3\lVert g'(s(t))\rVert\lVert g''(s(t))\rVert
$$

avec $\rho(s(t)) = \lVert g''(s(t))\rVert$. Courbure au point de paramètre $t$ :

$$
\rho(s) = \frac{\lVert f'(t)\wedge f''(t)\rVert}{\lVert f'(t)\rVert^3}
$$

## IV. Repère de Frenet pour une courbe plane

$E_2$ plan affine euclidien orienté ; $(I,g)$ paramétrage normal (i.e. arc régulier). $\vec T : I \to \vec E_2$, $s \mapsto \vec T(s) = g'(s)$ (tangente unitaire). $\vec N(s)$ = vecteur déduit de $\vec T(s)$ par la rotation $R(O, \pi/2)$ ; alors $\forall s$, $(g(s); \vec T(s), \vec N(s))$ est le **repère de Frenet** au point de paramètre $s$ ; repère local.

**Mouvement du repère de Frenet** (i.e. $d\vec T/ds$ ; $d\vec N/ds$) :

(1) $\forall s$, $\vec T(s)\cdot\vec T(s) = 1$ (produit scalaire $a\cdot b$). Par dérivation $\vec T'(s)\cdot\vec T(s) = 0$. Donc $\forall s \in I$, $\exists !\ \lambda \in \mathbb{R}$ tel que $\dfrac{d\vec T}{ds}(s) = \lambda\vec N(s)$. $\lambda$ = **courbure algébrique** au point de paramètre $s$. $R(s) = 1/\lambda(s)$ = **rayon de courbure algébrique** au point de paramètre $s$.

1re formule de Frenet :

$$
\frac{d\vec T}{ds} = \frac{1}{R(s)}\vec N(s)
$$

(2) Expression de $d\vec N/ds(s)$. $\forall s \in I$, $\vec N(s)\cdot\vec N(s) = 1$ ; $\vec N(s)\cdot\vec T(s) = 0$, d'où $\dfrac{d\vec N}{ds}\cdot\vec T(s) + \vec N(s)\cdot\dfrac{d\vec T}{ds}(s) = 0$, donc $\dfrac{d\vec N}{ds}\cdot\vec T(s) = -1/R(s)$.

2e formule de Frenet :

$$
\frac{d\vec N}{ds} = -\frac{1}{R(s)}\vec T(s)
$$

**Lien entre courbure arithmétique et courbure algébrique pour une courbe plane plongée dans $E_3$.** $E_3$ espace affine de dimension 3 ; $E_2 \subset E_3$ de dimension 2 (orientation induite de $E_3$ sur $E_2$). $(I,g)$ arc paramétré birégulier dont le support est inclus dans $E_2$ (i.e. $g(I) \subset E_2 \subset E_3$). On peut considérer $(I,g)$ sous deux aspects différents : (1) $(I,g)$ courbe de l'espace $E_3$ ; (2) $(I,g)$ courbe « du plan $E_2$ ».

- Plan : $\vec T(s) = g'(s)$ ; $\vec N(s) = R(O,\pi/2)(\vec T(s))$ ; $\dfrac{d\vec T}{ds} = \dfrac{1}{R}\vec N = \rho\vec N$ ; $\dfrac{d\vec N}{ds} = -\dfrac{\vec T}{R} = -\rho\vec T$.
- Espace : $\rho(s) = \lVert g''(s)\rVert$ (courbure arithmétique) ; $\vec N(s) = g''(s)/\lVert g''(s)\rVert$ ; $R(s) = 1/\rho(s)$ ; $\vec B(s) = \vec T(s)\wedge\vec N(s)$.

<span class="trnote" data-type="corrigé" data-page="007" data-note="scan 007verso : « ρ = |ρ| », i.e. la courbure arithmétique vaut |ρ| (la courbure algébrique vaut ±ρ)">i) $\rho\vec N = \dfrac{d\vec T}{ds} = g''(s) = \rho(s)\vec N(s)$ ; la courbure arithmétique vaut $\lvert\rho\rvert$ (la courbure algébrique vaut $\pm\rho$). ii) $\rho\vec N = \lvert\rho\rvert\vec N&#95;{\text{espace}}$, $\vec N&#95;{\text{plan}} = \dfrac{\rho}{\lvert\rho\rvert}\vec N(s)$.</span>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Indicatrice des tangentes</span>

$(J,f)$ courbe régulière ; on appelle **indicatrice des tangentes** (au point $O$ de l'arc paramétré) l'arc $t \mapsto F(t) = O + \dfrac{f'(t)}{\lVert f'(t)\rVert}$.

(On passe de l'indicatrice à l'origine par une translation.) <span class="trnote" data-type="incertain" data-page="007" data-note="scan 007verso : « lorsque (I,g) param normal, ρ(s) ≠ 0 ⇔ g''(s) » (lecture incertaine du « ≠ 0 »)">Lorsque $(I,g)$ est un paramétrage normal, alors $\rho(s) = \lVert g''(s)\rVert \neq 0$.</span>

</div>

## V. Courbure algébrique, normale principale plane

**Problème** : courbe régulière $(I,g)$ à paramétrage normal ; $g : I \to E$, $s \mapsto g(s)$. Pour tout $s$, $\varphi(s) = (\vec g(s); \vec T(s))$. Est-ce que $\varphi$ a de bonnes propriétés analytiques ?

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème (de relèvement $\mathrm{C}^1$)</span>

$\Omega = \lbrace z \in \mathbb{C} \mid \lvert z\rvert = 1\rbrace$, $I$ intervalle de $\mathbb{R}$, non vide, non réduit à un point. $F \in \mathrm{C}^1(I,\Omega)$ : alors $\exists !\ \varphi \in \mathrm{C}^0(I,\mathbb{R})$ telle que $\forall t \in I,\ e^{i\varphi(t)} = F(t)$. $F$ a été relevée par $\varphi$ ; $\varphi$ est un **relèvement** de $F$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

- *analyse* : $\exists \varphi \in \mathrm{C}^1(I,\mathbb{R})$ telle que $\forall t,\ e^{i\varphi(t)} = F(t)$. I.e. $i\varphi'(t)e^{i\varphi(t)} = F'(t)$, $\varphi'(t) = \dfrac{1}{i}\dfrac{F'(t)}{F(t)}$, continue.
- *synthèse* : $t_0 \in I$, $F(t_0) \in \Omega$. On pose $\varphi_0 \in \mathbb{R}$, $e^{i\varphi_0} = F(t_0)$. Posons $\varphi(t) = \varphi_0 + \dfrac{1}{i}\int&#95;{t_0}^t \dfrac{F'(u)}{F(u)}&#92;&#44;du \in \mathbb{R}$.

On a vu que $e^{i\varphi} = F$. Dérivons : $\varphi'(t) = \dfrac{1}{i}\dfrac{F'(t)}{F(t)}$, i.e. $F' - i\varphi'F = 0 \Leftrightarrow (e^{-i\varphi}F)' = 0$. $\forall t \in I$, $e^{-i\varphi(t)}F(t) = e^{-i\varphi(t_0)}F(t_0) = 1$, i.e. $\forall t \in I$, $F(t) = e^{i\varphi(t)}$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Résultat (corollaire)</span>

$F \in \mathrm{C}^1(I,\Omega)$ : alors $\exists \varphi \in \mathrm{C}^1(I,\mathbb{R})$ telle que $F = e^{i\varphi}$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Proposition</span>

$F \in \mathrm{C}^1(I,\Omega)$, $\varphi$, $\psi$ deux relèvements $\mathrm{C}^1$ de $F$ : alors $\exists k \in \mathbb{Z},\ \varphi = \psi + 2k\pi$. On dit que $\varphi$ est unique **modulo $2\pi$**.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$\varphi, \psi$ : $\forall t,\ e^{i\varphi(t)} = e^{i\psi(t)}$ i.e. $e^{i(\varphi(t)-\psi(t))} = 1$, donc $\exists k \in \mathbb{Z},\ \varphi(t) - \psi(t) = 2\pi k$. $I \to \mathbb{R}$, $t \mapsto \dfrac{\varphi(t)-\psi(t)}{2\pi} \in \mathbb{Z}$ est continue. Et d'après Darboux, les valeurs de $f$ sont constantes.

</div>

**Application aux courbes planes** $(I,g)$ paramétrage normal, courbe plane de classe $\mathrm{C}^1$ (direction fixe $(\vec x, \vec y)$, $\lVert\vec u\rVert = 1$) : il existe $\varphi \in \mathrm{C}^1$ telle que :

1°) $\varphi(s) = (\vec u(s); \vec T(s))$, $\vec T(s) = g'(s)$.

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$E_2$, $(\vec e_1, \vec e_2)$ repère orthonormé ; $g(s) = O + x(s)\vec x + y(s)\vec y$. $\vec T(s) = g'(s) = x'(s)\vec x + y'(s)\vec y$ et comme le paramétrage est normal, $x'(s)^2 + y'(s)^2 = 1$.

$F : I \to \Omega$, $s \mapsto F(s) = x'(s) + iy'(s) \in \Omega$. En appliquant le théorème de relèvement : $\exists \varphi \in \mathrm{C}^1(I,\mathbb{R})$ telle que $\forall s,\ e^{i\varphi(s)} = x'(s) + iy'(s)$.

D'où :

$$
\begin{cases} x'(s) = \cos\varphi(s) \\ y'(s) = \sin\varphi(s) \end{cases}
$$

On écrit en différentiant : $dx = \cos\varphi&#92;&#44;ds$, $dy = \sin\varphi&#92;&#44;ds$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

$\varphi = \rho$ **courbure algébrique** (ce que l'on écrit $\rho(s) = \dfrac{d\varphi}{ds}$).

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration (fin)</span>

$\vec N(s) = -\sin\varphi(s)\vec\imath + \cos\varphi(s)\vec\jmath$.

$$
\frac{d\vec T}{ds} = -\varphi'\sin\varphi\,\vec\imath + \varphi'\cos\varphi\,\vec\jmath = \rho(-\sin\varphi\,\vec\imath + \cos\varphi\,\vec\jmath)
$$

Comme le sinus et le cosinus ne s'annulent pas en même temps, $\rho(s) = \dfrac{d\varphi}{ds}$.

</div>

## VI. Expression de la courbure (et du rayon de courbure) algébrique pour une courbe plane

$(I,g)$ paramétrage normal :

$$
\begin{cases} \dfrac{d\vec T}{ds} = \rho\vec N \\[6pt] \dfrac{d\vec N}{ds} = -\rho\vec T \end{cases}
$$

$$
[g'(s); g''(s)] = [\vec T(s); \tfrac{d\vec T}{ds}] = [\vec T(s); \rho(s)\vec N(s)] = \rho(s)[\vec T(s); \vec N(s)]
$$

(déterminant dans une base orthonormée directe), donc $\rho(s) = [g'(s); g''(s)]$.

* $(J,f)$ paramétrage quelconque régulier : $f = g\circ s$. $\forall t \in J$ :

$$
f(t) = g(s(t)),\quad f'(t) = g'(s(t))s'(t),\quad f''(t) = g''(s(t))s'(t)^2 + g'(s(t))s''(t)
$$

$$
[f'(t); f''(t)] = [g'(s(t)); g''(s(t))]\,s'(t)^3 = \rho(s(t))\,s'(t)^3
$$

Donc :

$$
\rho(s(t)) = \frac{[f'(t); f''(t)]}{s'(t)^3}
$$

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Applications</span>

(1) $t \mapsto (x(t); y(t))$, dans le repère orthonormé direct $(O; \vec x, \vec y)$ :

$$
\left(\frac{ds}{dt}\right)^2 = x'(t)^2 + y'(t)^2,\qquad \frac{ds}{dt} = +\sqrt{x'(t)^2+y'(t)^2}\quad (ds/dt > 0 \text{ car orientation})
$$

D'où :

$$
\rho(t) = \pm\frac{x'(t)y''(t) - x''(t)y'(t)}{(x'(t)^2+y'(t)^2)^{3/2}}
$$

(2) polaire : $\theta \mapsto \varphi(\theta) = r(\theta)\vec u(\theta)$ :

$$
\left(\frac{ds}{d\theta}\right)^2 = r'(\theta)^2 + r(\theta)^2,\qquad \frac{ds}{d\theta} = +\sqrt{r'(\theta)^2+r(\theta)^2}
$$

$f'(\theta) = r'\vec u + r\vec v$ ; $f''(\theta) = (r''-r)\vec u + 2r'\vec v$ (point en coordonnées polaires).

$$
\begin{vmatrix} r' & r''-r \\ r & 2r' \end{vmatrix} = 2r'^2 - rr'' + r^2
$$

$$
\rho(\theta) = \pm\frac{2r'(\theta)^2 - r(\theta)r''(\theta) + r(\theta)^2}{(r'(\theta)^2 + r(\theta)^2)^{3/2}}
$$

<span class="trnote" data-type="corrigé" data-page="008" data-note="scan 008verso : θ ∈ [0, π[ (crochet fermé en 0)">(3) repère de Frenet de la cardioïde $r = 1 + \cos\theta$, $\theta \in [0,\pi[$ :</span> $\left(\dfrac{ds}{d\theta}\right)^2 = 4\cos^2(\theta/2)$, $\dfrac{ds}{d\theta} = 2\cos(\theta/2)$, $f = g\circ s$, $\dfrac{d\varphi}{ds}(s(\theta)) = \dfrac{d\varphi}{d\theta}\cdot\dfrac{1}{s'(\theta)}$,

$$
\vec T(\theta) = -\sin(\theta/2)\vec u(\theta) + \cos(\theta/2)\vec v(\theta),\qquad \vec N(\theta) = \cos(\theta/2)\vec u(\theta) - \sin(\theta/2)\vec v(\theta)
$$

</div>

<span class="trnote" data-type="corrigé" data-page="009" data-note="scan 009recto (haut de page) : dT/ds = dφ/dθ · 1/s′(θ) N = ρN et ρ(θ) = 3/(4 cos θ/2)">$\dfrac{d\vec T}{ds} = \rho\vec N$ et $\rho(\theta) = \dfrac{3}{4\cos(\theta/2)}$.</span>

## VII. Centre de courbure — Développée d'une courbe plane

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Centre de courbure</span>

$(I,g)$ paramétrage normal, $M(s) = g(s)$ : on appelle **centre de courbure** en $M(s)$ le point $C(s) = M(s) + R(s)\vec N(s)$, où $R$ = rayon de courbure algébrique ; $\vec N(s)$ = vecteur déduit de $\vec T(s)$ par la concavité de la courbe (courbe gauche) ; $\vec N(s)$ normale principale ; $R(s)$ rayon de courbure (arithmétique).

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Développée</span>

On appelle **développée** de $(I,g)$ le lieu des centres de courbure (plan ou espace).

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

La développée d'une courbe plane birégulière est l'**enveloppe des normales**.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

Quand on a une courbe en paramétrique (plane) : on cherche la développée comme enveloppe des normales. Pour une courbe en polaire, on cherche en général la développée comme le lieu des centres de courbure.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$(O; \vec x, \vec y)$ repère orthonormé direct, $E_2$, $s \mapsto g(s) = O + x(s)\vec x + y(s)\vec y$.

$M(s) = g(s)$ ; $C(s) = M(s) + R(s)\vec N(s)$.

$\vec T(s) = \cos\varphi(s)\vec x + \sin\varphi(s)\vec y$ ; $\vec N(s) = -\sin\varphi(s)\vec x + \cos\varphi(s)\vec y$ ; <span class="trnote" data-type="corrigé" data-page="009" data-note="scan 009recto + thm V (008recto) : c'est ρ(s) = dφ/ds (C = M + N/ρ = M + N/φ′)">$\rho(s) = \dfrac{d\varphi}{ds}$</span> ; $C(s) = M(s) + \dfrac{\vec N(s)}{\varphi'(s)}$.

Équation de la normale en $M(s)$ (point $(X,Y)$) : $(X - x(s))x'(s) + (Y - y(s))y'(s) = 0$, i.e. $X\cos\varphi + Y\sin\varphi = x(s)\cos\varphi(s) + y(s)\sin\varphi(s)$.

En dérivant par rapport à $s$ (famille $D$ des normales) :

$$
\begin{vmatrix} \cos\varphi & \sin\varphi \\ -\varphi'\sin\varphi & \varphi'\cos\varphi \end{vmatrix} = \varphi'(s) \neq 0
$$

<span class="trnote" data-type="corrigé" data-page="009" data-note="signe de X : C(s) = M(s) + N(s)/φ′(s) avec N = (−sinφ, cosφ) (scan 009recto) donne X = x − sinφ/φ′">et on trouve :</span>

$$
Y = y + \frac{\cos\varphi}{\varphi'},\qquad X = x - \frac{\sin\varphi}{\varphi'}
$$

</div>

**Développée d'une ellipse** :

$$
\begin{cases} x = a\cos t \\ y = b\sin t \end{cases},\qquad \begin{cases} x' = -a\sin t \\ y' = b\cos t \end{cases},\qquad \frac{ds}{dt} = \sqrt{a^2\sin^2 t + b^2\cos^2 t}
$$

D'où $-a\sin t&#92;&#44;(X - a\cos t) + b\cos t&#92;&#44;(Y - b\sin t) = 0$ (à un facteur $\lVert f'(t)\rVert$ près), puis le système :

$$
\begin{cases}
-a\sin t\,X + b\cos t\,Y = \dfrac{ab\sin 2t}{(a^2\sin^2 t+b^2\cos^2 t)^{3/2}} \\[6pt]
-a\cos t\,X - b\sin t\,Y = \dfrac{(b^2-a^2)\cos 2t}{(a^2\sin^2 t+b^2\cos^2 t)^{3/2}}
\end{cases}
$$

<span class="trnote" data-type="inferé" data-page="009">Seconds membres du système reconstitués d'après le contexte (écriture partiellement lisible sur le scan).</span>

<span class="trnote" data-type="corrigé" data-page="009" data-note="scan 009verso : = (b²−a²) cos³t et = (b²−a²) sin³t (exposants ³ lus sur le scan, cohérents avec le « d'où » X = (a²−b²)/a cos³t)">$-aX = (b^2-a^2)(\cos t\sin^2 t + \cos t\cos^2 t) = (b^2-a^2)\cos^3 t$ ; $bY = (b^2-a^2)(\cos^2 t\sin t - \sin t\cos^2 t) = (b^2-a^2)\sin^3 t$. D'où :</span>

$$
\begin{cases}
X = \dfrac{a^2-b^2}{a}\cos^3 t = \dfrac{e^2}{a}\cos^3 t \\[6pt]
Y = \dfrac{b^2-a^2}{b}\sin^3 t = -\dfrac{e^2}{b}\sin^3 t
\end{cases}
$$

Autre méthode : $-aX\cos t + bY\sin t = (b^2-a^2)\sin t\cos t$.

**Règle sur la développée (abscisse curviligne sur la développée)** : $(I,g)$ paramétrage normal, $I \to E_2$, $s \mapsto g(s) = M(s)$, repère $(g(s); \vec T(s); \vec N(s))$. $C(s) = M(s) + R(s)\vec N(s)$.

$$
\frac{dC}{ds} = \vec T(s) + R'(s)\vec N(s) + R(s)\left(-\frac{\vec T(s)}{R(s)}\right) = R'(s)\vec N(s)
$$

$\left\lVert\dfrac{dC}{ds}\right\rVert = \lvert R'(s)\rvert$ ; sur tout intervalle $J \subset I$ où $R'$ ne s'annule pas, on peut définir une abscisse curviligne $\sigma$ sur la développée de $\Gamma$ :

$$
\frac{d\sigma}{ds} = \left\lVert\frac{dC(s)}{ds}\right\rVert = \lvert R'(s)\rvert
$$

$$
\sigma(s) - \sigma(s_0) = \int_{s_0}^s \lvert R'(u)\rvert\,du
$$

Éventuellement, en changeant d'origine : $s_1 \mapsto \sigma(s_1) = \int&#95;{s_0}^{s_1}\lvert R'(u)\rvert&#92;&#44;du$ est une abscisse curviligne sur la développée.

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Conséquence importante</span>

Sur la longueur de la développée d'un « morceau » de courbe : $(I,g) : [s_0; s_1] \subset I$, sur lequel $R'$ ne s'annule pas ($R'$ ne change pas de signe) :

$$
L\bigl(\text{arc } C(s_0)C(s_1)\bigr) = \lvert R(s_1) - R(s_0)\rvert \quad\text{car}\quad \int_{s_0}^{s_1} R'(u)\,du = \int_{s_0}^{s_1}\lvert R'(u)\rvert\,du
$$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple : longueur de la développée d'une ellipse</span>

$\begin{cases} x = a\cos t \\ y = b\sin t \end{cases}$ ; $L = 4L'$ ;

$$
\frac{1}{R(t)} = \frac{[f'(t); f''(t)]}{s'(t)^3}
$$

$f'(t) = (-a\sin t; b\cos t)$ ; $f''(t) = (-a\cos t; -b\sin t)$ ;

$$
[f'(t); f''(t)] = ab
$$

(schéma de l'ellipse)

</div>

$$
\lVert f'(t)\rVert = \sqrt{x'(t)^2+y'(t)^2} = \sqrt{a^2\sin^2 t + b^2\cos^2 t}
$$

$L' = \lvert R(\pi/2) - R(0)\rvert$ ; $\dfrac{1}{R(t)} = \dfrac{ab}{(a^2\sin^2 t + b^2\cos^2 t)^{3/2}}$.

Donc :

$$
L = 4\,\frac{a^2-b^2}{ab}
$$

## VIII. Équation intrinsèque d'une courbe plane

**Problème** : on se donne $\rho \in \mathrm{C}(I; \mathbb{R})$ ; comment trouver les courbes planes admettant $\rho$ pour courbure algébrique ? — la donnée de la courbure algébrique conditionne une **équation intrinsèque de courbe**.

Cette expression n'est pas au programme. On pose en général la question sous la forme « Trouver les courbes planes telles que $R(s) = \text{cte}$ ou $R(s) = f(\operatorname{ch} s, \operatorname{sh} s)$ ».

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

Soit $\rho \in \mathrm{C}(I; \mathbb{R})$.

1) Il existe une courbe plane de classe $\mathrm{C}^1$, régulière (de classe $\mathrm{C}^k$), de paramétrage normal $(I,g)$, admettant $\rho$ pour courbure algébrique.

2) Toute courbe plane de classe $\mathrm{C}^k$, régulière, admettant $\rho$ pour courbure algébrique se déduit de $(I,g)$ par un **déplacement** du plan.

3) Si $\rho \in \mathrm{C}^k(I; \mathbb{R})$, alors toute courbe ayant pour courbure algébrique $\rho$ est de classe $\mathrm{C}^{k+2}$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Donc $\rho \in \mathrm{C}^k(I; \mathbb{R})$ ; $(O; \vec x, \vec y)$ repère orthonormé direct.

(1) *analyse* : d'après le théorème de relèvement, $\exists \varphi : I \to \mathbb{R}$ telle que $\forall s \in I$ :

$$
\begin{cases} x'(s) = \cos\varphi(s) \\ y'(s) = \sin\varphi(s) \end{cases}
$$

Et $\varphi'(s) = \rho(s)$. Prenons $s_0 \in I$ ; $M(s_0) = O + x_0\vec x + y_0\vec y$.

$$
\varphi(s) = \varphi_0 + \int_{s_0}^s \rho(u)\,du
$$

$$
M : \quad x(s) = x_0 + \int_{s_0}^s \cos\varphi(u)\,du,\qquad y(s) = y_0 + \int_{s_0}^s \sin\varphi(u)\,du
$$

On a 3 constantes : $x_0$ ; $y_0$ ; $\varphi_0$.

*synthèse* : la courbe $(I,g)$ a pour courbure algébrique $\rho$.

(2) On note $\Gamma(x_0; y_0; \varphi_0)$ la courbe correspondant à $(x_0; y_0; \varphi_0)$ :

$$
\Gamma(x_0;y_0;\varphi_0) : \begin{cases} x(s) = x_0 + \int_{s_0}^s \cos\varphi(u)\,du \\ y(s) = y_0 + \int_{s_0}^s \sin\varphi(u)\,du \end{cases} \quad\text{avec}\quad \varphi(s) = \varphi_0 + \int_{s_0}^s \rho(u)\,du
$$

Et alors $(X(s); Y(s))$ se déduit de $(x(s); y(s))$ par $R(O; \varphi_0) + \vec t&#95;{(x_0;y_0)}$ :

$$
\begin{pmatrix} \cos\varphi_0 & -\sin\varphi_0 \\ \sin\varphi_0 & \cos\varphi_0 \end{pmatrix} \begin{pmatrix} X(s) \\ Y(s) \end{pmatrix} = \begin{pmatrix} \cos\varphi_0\,x(s) - \sin\varphi_0\,y(s) \\ \sin\varphi_0\,x(s) + \cos\varphi_0\,y(s) \end{pmatrix} = \begin{pmatrix} \int_{s_0}^s \cos(\varphi_0+\varphi(u))\,du \\ \int_{s_0}^s \sin(\varphi_0+\varphi(u))\,du \end{pmatrix}
$$

</div>

(3) $\rho \in \mathrm{C}^k \Rightarrow \varphi \in \mathrm{C}^{k+1} \Rightarrow x(s), y(s) \in \mathrm{C}^{k+2}$.

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

$R(s) = s$ (i.e. $\rho(s) = \varphi'(s) = 1/s$) : $\varphi(s) = \ln s$ (à constante près, $\varphi_0 = 0$).

$$
dx = \cos\varphi\,ds,\qquad dy = \sin\varphi\,ds
$$

$\varphi \mapsto dX(\varphi) = e^\varphi\cos\varphi&#92;&#44;d\varphi$, $dY(\varphi) = e^\varphi\sin\varphi&#92;&#44;d\varphi$.

D'où $dZ = dx + i&#92;&#44;dy = e^{(1+i)\varphi}d\varphi$, d'où :

$$
Z(\varphi) = \frac{1}{1+i}e^{(1+i)\varphi} = \frac{1-i}{2}e^\varphi(\cos\varphi + i\sin\varphi)
$$

$$
\varphi \mapsto \begin{cases} X(\varphi) = \dfrac{e^\varphi}{2}(\cos\varphi + \sin\varphi) \\[6pt] Y(\varphi) = \dfrac{e^\varphi}{2}(\sin\varphi - \cos\varphi) \end{cases}
$$

$$
X(\varphi) = \frac{e^\varphi}{\sqrt 2}\cos\left(\varphi - \frac{\pi}{4}\right),\qquad Y(\varphi) = \frac{e^\varphi}{\sqrt 2}\sin\left(\varphi - \frac{\pi}{4}\right),\qquad r = \frac{e^\varphi}{\sqrt 2}
$$

: spirale logarithmique.

</div>

## IX. Utilisation du théorème des fonctions implicites

Pour la recherche d'une courbe tangente à une <span class="trnote" data-type="inferé" data-page="010">courbe donnée</span>.

$f : \mathbb{R}^2 \to \mathbb{R}$, $f \in \mathrm{C}^1$, $(x,y) \mapsto f(x,y)$. $\Gamma = \lbrace M(x,y) \in \mathbb{R}^2 \mid f(x,y) = 0\rbrace$.

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème (fonctions implicites pour 1 fonction de 2 inconnues)</span>

Soit $\Omega$ ouvert de $\mathbb{R}^2$ ; $f \in \mathrm{C}^1(\Omega; \mathbb{R})$ ; $(x_0; y_0) \in \Omega$ ; $f(x_0,y_0) = 0$ ; $\dfrac{\partial f}{\partial y}(x_0;y_0)$ existe, $\neq 0$, et est continue sur $\Omega$. Alors il existe $V$ voisinage de $x_0$ et une seule application $\varphi : V \to \mathbb{R}$ de classe $\mathrm{C}^1$ telle que :

1°) $\forall x \in V$, $(x; \varphi(x)) \in \Gamma$ et $f(x;\varphi(x)) = 0$ ;

2°) $\varphi(x_0) = y_0$ ;

3°) $\varphi'(x_0) = -\dfrac{\partial f/\partial x&#92;&#44;(x_0;y_0)}{\partial f/\partial y&#92;&#44;(x_0;y_0)}$.

</div>

Exemple : schéma (graphe de $\varphi$, point $(x_0, y_0)$, tangente au graphe en ce point).

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Conséquence</span>

On dit que $\varphi$ est « fonction implicite » si $y$ est représenté implicitement par $x$. La tangente au point $(x_0; y_0)$ = tangente au graphe de $\varphi$ en $(x_0; y_0)$ :

$$
y - y_0 = \varphi'(x_0)(x-x_0) = -\frac{\partial f/\partial x\,(x_0;y_0)}{\partial f/\partial y\,(x_0;y_0)}(x-x_0)
$$

i.e. :

$$
(x-x_0)\frac{\partial f}{\partial x}(x_0;y_0) + \frac{\partial f}{\partial y}(x_0;y_0)(y-y_0) = 0
$$

</div>

(1) Localement, ici, au voisinage $V(x_0;y_0)$, $\Gamma$ est représentée par un arc paramétré $t \mapsto \begin{cases} x(t) = t \\ y(t) = \varphi(t) \end{cases}$.

(2) Lorsque $\dfrac{\partial f}{\partial y}(x_0;y_0) = 0$ et $\dfrac{\partial f}{\partial x}(x_0;y_0) \neq 0$, on exprime alors $x$ en fonction de $y$ (i.e. $\exists \psi \mid f(\psi(y); y) = 0$).

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Application</span>

$\Gamma : \dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$ ; $f(x;y) = \dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}-1$.

Tangente : $(x-x_0)\dfrac{x_0}{a^2} + (y-y_0)\dfrac{y_0}{b^2} = 0$, i.e. $\dfrac{xx_0}{a^2} + \dfrac{yy_0}{b^2} = 1$.

</div>

**Problème inverse** : $I \to \mathbb{R}^2$, $t \mapsto \begin{cases} \varphi(t) = x \\ \psi(t) = y \end{cases} \in \mathrm{C}^1$. Soit $t_0 \in I$ avec $\varphi'(t_0) \neq 0$ : alors $\varphi$ induit un difféomorphisme de classe $\mathrm{C}^1$ de $V(t_0)$ dans $V(\varphi(t_0))$ et alors $t = \varphi^{-1}(x)$, équation cartésienne d'un morceau de courbe : $y = \psi\circ\varphi^{-1}(x)$.

## X. Développantes

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Développante</span>

Soit $(\Gamma)$ une courbe plane ; on appelle **développante** de $(\Gamma)$ toute courbe $(\mathcal E)$ admettant $(\Gamma)$ pour développée.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Proposition</span>

Soit $\Gamma$ une courbe plane régulière, de paramétrage normal $(I,g)$ ; alors les développantes de $(\Gamma)$ ont pour paramétrage $(J,F)$ : $J \subset I$ ; $\lambda \in \mathbb{R}$ ;

$$
s \mapsto F(s) = g(s) + (\lambda - s)\vec T(s)
$$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

- *analyse* : supposons qu'il existe $(\mathcal E)$, $(J,F)$ où $(\Gamma)$ est développante de $(\mathcal E)$. La courbe $(\mathcal E)$ est de classe $\mathrm{C}^2$. $\forall s \in J$, $\exists \lambda(s) \in \mathbb{R}$, $F(s) = g(s) + \lambda(s)\vec T(s)$. On dérive par $s$ : $F'(s) = (1+\lambda'(s))\vec T(s) + \lambda(s)\dfrac{\vec N(s)}{R(s)}$. On traduit : $\vec F(s) \perp \vec T(s)$ donc $(\vec F(s)\cdot\vec T(s)) = 0$ donc $1 + \lambda'(s) = 0$ donc $\lambda(s) = \lambda - s$.

</div>

- *analyse* : si $(\Gamma)$ a une développante $F(s) = g(s) + (\lambda - s)\vec T(s)$ avec $\lambda \in \mathbb{R}$.
- *synthèse* : on part de $s_0 \mapsto F(s) = g(s) + (\lambda-s)\vec T(s)$. On cherche à rectifier la courbe $(\mathcal E)$, i.e. on cherche une abscisse curviligne sur $(\mathcal E)$. $\sigma$ abscisse curviligne :

$$
\frac{d\sigma}{ds}(F(s)) = \left\lVert \frac{dF}{ds}\right\rVert = \frac{\lvert\lambda - s\rvert}{\lvert R(s)\rvert}
$$

<span class="trnote" data-type="corrigé" data-page="011" data-note="scan 011verso : I₋ = ]−∞, λ[ ∩ I et I₊ = ]λ, +∞[ ∩ I">$I&#95;- = \mathopen]-\infty, \lambda[\cap I$, $I&#95;+ = \mathopen]\lambda, +\infty[\cap I$. On fixe $F&#124;&#95;{I&#95;\pm}$.</span> (On se place sur $I&#95;\pm$ et on suppose $\forall s \in I&#95;\pm$, $R(s) \neq 0$ et $\dfrac{\lambda-s}{R(s)}$ est de signe constant sur $I&#95;\pm$ ; d'où $\dfrac{d\sigma}{ds} = \varepsilon\dfrac{\lambda-s}{R(s)}$, $\varepsilon \in \lbrace-1; +1\rbrace$.)

Alors $T&#95;{\mathcal E}(s) = \dfrac{dF}{d\sigma} = \dfrac{dF}{ds}\cdot\dfrac{ds}{d\sigma} = \vec N(s)$ : $T&#95;{\mathcal E} = N$, $N&#95;{\mathcal E} = -T$.

Le centre de courbure en $F(s)$ : $C&#95;{\mathcal E}(s) = F(s) + R&#95;{\mathcal E}(s)\vec N&#95;{\mathcal E}(s)$. En primitivant : $R&#95;{\mathcal E}(F(s)) = \lambda - s$.

$$
C_{\mathcal E}(s) = g(s) + (\lambda-s)\vec T(s) + (\lambda-s)(-\vec T(s)) = g(s)
$$

## XI. Étude locale d'une courbe paramétrée relativement au repère de Frenet

$(I,g)$ paramétrage normal, $(O; \vec\imath, \vec\jmath)$, courbe plane régulière ; $s_0 \in I$, $M_0 = g(s_0)$. Façon d'étudier la courbe au voisinage de $M_0$ : le repère $(I_0; \vec T(s_0), \vec N(s_0))$.

$$
g(s) = g(s_0) + (s-s_0)g'(s_0) + \frac{(s-s_0)^2}{2}g''(s_0) + \frac{(s-s_0)^3}{6}g'''(s_0) + o((s-s_0)^3)
$$

$$
= g(s_0) + (s-s_0)\vec T(s_0) + \frac{(s-s_0)^2}{2}\rho(s_0)\vec N(s_0) + o((s-s_0)^2)
$$

$M(s) = g(s) = O + x(s)\vec T_0 + y(s)\vec N_0$.

$x(s) = s - s_0$ ; $y(s) = \dfrac{(s-s_0)^2}{2}\rho(s_0)$ lorsque $\rho(s_0) \neq 0$. Dans le cas où $\rho(s_0) = 0$, on fait le développement limité au rang supérieur.

$g'(s) = \vec T(s)$ ; $g''(s) = \rho(s)\vec N(s)$ ; $g'''(s) = \rho'(s)\vec N(s) + \rho(s)\vec N'(s) = \rho'(s)\vec N(s) - \rho(s)^2\vec T(s)$.

Donc :

$$
g(s) = g(s_0) + (s-s_0)\vec T_0 + \frac{(s-s_0)^2}{2}\rho(s_0)\vec N_0 + \frac{(s-s_0)^3}{6}\bigl(\rho'(s_0)\vec N_0 - \rho(s_0)^2\vec T_0\bigr) + o((s-s_0)^3)
$$

i.e. $x(s) = (s-s_0) - \dfrac{(s-s_0)^3}{6}\rho(s_0)^2$ ; $y(s) = \dfrac{(s-s_0)^2}{2}\rho(s_0) + \dfrac{(s-s_0)^3}{6}\rho'(s_0)$.

(schémas : courbe concave $\rho > 0$ ; point d'inflexion $\rho = 0$)

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Cercle osculateur</span>

On appelle **cercle osculateur** à la courbe en $g(s_0)$ (ou cercle de courbure en $g(s_0)$) le cercle de courbure en $g(s_0)$ : centre $C(s_0)$ (centre de courbure en $g(s_0)$), rayon $R(s_0)$ (rayon de courbure algébrique en $g(s_0)$).

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

$f : I \to \mathbb{R}^2$, $f(t) = O + x(t)\vec\imath + y(t)\vec\jmath$ ; $(I,f)$ est un cercle osculateur à $(I,f)$ en $t_0$ si <span class="trnote" data-type="illisible" data-page="011">$x'(t_0)^2+y'(t_0)^2 - 2x'(t_0)\cdot\ldots - 2y'(t_0)y''(t_0)\cdot\ldots = o((t-t_0)^2)$</span>.

En curviligne : <span class="trnote" data-type="illisible" data-page="011">$X^2 + Y^2 - 2R(s)X\cdot\ldots = R(s)^2$</span>.

</div>

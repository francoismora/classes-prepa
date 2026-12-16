---
layout: chapitre
title: "Formes différentielles de degré 1"
numero: 18
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Spé"
niveau_slug: "math-spe"
partie: "Analyse"
source: "Math/Math Spé/Analyse/18 Formes différentielles de degré 1"
pages: 8
---

## I. Formes différentielles — théorème de Poincaré

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

Soit $\Omega$ un ouvert de $\mathbb{R}^n$ : on appelle **forme différentielle numérique** (de degré 1) sur $\Omega$ toute application $\omega : \Omega \to (\mathbb{R}^n)&#42; = \mathcal{L}(\mathbb{R}^n, \mathbb{R})$.

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

$f : \Omega \to \mathbb{R}$, $\Omega$ ouvert de $\mathbb{R}^n$, $f$ différentiable sur $\Omega$ : alors $df : \Omega \to \mathcal{L}(\mathbb{R}^n, \mathbb{R})$ est une 1-forme différentielle.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

On dit que $\omega$ (1-forme différentielle) est **exacte** si $\exists f : \Omega \to \mathbb{R}$ différentiable telle que $df = \omega$ (on dit aussi que $\omega$ admet une primitive, ou est primitivable).

</div>

Écriture canonique d'une 1-forme différentielle $\omega$ sur la base canonique de $\mathbb{R}^n$ :

- (CI) base canonique de $\mathbb{R}^n$ ;
- (CII) base duale.

$$
\omega : \Omega \to \mathcal{L}(\mathbb{R}^n, \mathbb{R})
$$

$\forall x \in \Omega$, $\omega(x) \in \mathcal{L}(\mathbb{R}^n, \mathbb{R})$.

D'où $\exists A_1, \ldots, A_n$, fonctions de $\Omega$ dans $\mathbb{R}$, telles que $\forall x$ :

$$
\omega(x) = \sum_j A_j(x)\, e_j^*
$$

On introduit, $\forall j$, $x_j = e_j&#42;$ restreinte à $\Omega$ : $x_j : \Omega \to \mathbb{R}$ linéaire.

Donc $\forall h \in \mathbb{R}^n$ :

$$
\omega(x)h = \sum_j A_j(x)\, h_j = \sum_j A_j(x)\, e_j^*(h)
$$

$\forall x \in \Omega$ :

$$
\omega(x) = \sum_j A_j(x)\, dx_j(x)
$$

On écrit :

$$
\omega = \sum_j A_j\, dx_j
$$

Dans le plan : $\omega = P dx + Q dy$ où $P, Q : \Omega \to \mathbb{R}$.

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Conséquence</span>

$\omega$ est continue ssi $\forall i$, $A_i$ est continue ; $\omega$ est $C^1$ ssi $\forall i$, $A_i$ est $C^1$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

$\omega = \sum_i A_i dx_i$, une 1-forme différentielle $C^1$. On dit que $\omega$ est **fermée** sur $\Omega$ si :

$$
\forall (i,j) \in [\![1,n]\!]^2,\quad \frac{\partial A_j}{\partial x_i} = \frac{\partial A_i}{\partial x_j}
$$

</div>

En particulier, si $\omega = P dx + Q dy$ avec $P, Q : \Omega \to \mathbb{R}$, $\omega$ est fermée si $\frac{\partial Q}{\partial x} = \frac{\partial P}{\partial y}$.

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$\omega$ 1-forme différentielle $C^1$ sur $\Omega$, $\omega = \sum A_i dx_i$. Si $\omega$ est exacte alors $\omega$ est fermée.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$\exists f$ différentiable sur $\Omega$, $df = \omega$.

$\forall (x,h) \in \Omega \times \mathbb{R}^n$ :

$$
df(x)h = \sum_j \frac{\partial f}{\partial x_j}(x)\, h_j
$$

Comme $\forall j$, $h = e_j$ : $\frac{\partial f}{\partial x_j}(x) = A_j(x)$ (car $e_j&#42;(h) = h_j$).

Par dérivation des dérivées partielles d'ordre 2 :

$$
\frac{\partial^2 f}{\partial x_j \partial x_i} = \frac{\partial A_j}{\partial x_i},\qquad \frac{\partial^2 f}{\partial x_i \partial x_j} = \frac{\partial A_i}{\partial x_j}
$$

Or $\frac{\partial^2 f}{\partial x_i \partial x_j} = \frac{\partial^2 f}{\partial x_j \partial x_i}$, d'où $\frac{\partial A_j}{\partial x_i} = \frac{\partial A_i}{\partial x_j}$ : $\omega$ est fermée.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

$A \subset E$ ($E$ espace vectoriel normé). $A$ est **étoilé / $a$** si :

$$
\forall x \in A,\quad [a,x] \subset A
$$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

Un convexe est étoilé / tous ses éléments.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$A$ étoilé / $a$ alors $A - &#92;&#123;a&#92;&#125;$ est étoilé / $0$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Soit $z \in A - &#92;&#123;a&#92;&#125;$, $z = x - a$, $\lambda \in [0,1]$ :

$$
\lambda z = \lambda(x-a) = \lambda x - \lambda a = \lambda x + (1-\lambda)a - a \in A - \{a\}
$$

(car $\lambda x + (1-\lambda)a \in [a,x] \subset A$).

Donc $\lambda z \in A - &#92;&#123;a&#92;&#125;$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème (Poincaré)</span>

$\omega$ 1-forme différentielle $C^1$ sur $\Omega$ ouvert de $\mathbb{R}^n$, $\omega = \sum A_i dx_i$, $\Omega$ étoilé / $a$ ($a \in \Omega$) ; si $\omega$ est fermée sur $\Omega$ alors $\omega$ est exacte sur $\Omega$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

**1er temps** : on construit $f : \Omega \to \mathbb{R}$, $df = \omega$, $\frac{\partial f}{\partial x_i} = A_i$.

Soit :

$$
f : \Omega \to \mathbb{R},\quad x \mapsto \int_0^1 \sum_j A_j(tx)\, x_j\, dt
$$

Soit $x = (x_j) \in \Omega$ fixé : $t \mapsto A_j(tx)$ continue, l'application $t \mapsto tx$ est bien définie.

Soit $g : \Omega \times [0,1] \to \mathbb{R}$, $(x,t) \mapsto g(x,t) = \sum_j A_j(tx)&#92;&#44; x_j$.

$(x_j, t) \mapsto A_j(tx) x_j$ continue en $(x_j, t)$ → OK, $g$ continue.

Vérifions que $\frac{\partial g}{\partial x_i}(x,t)$ est continue en $(x,t)$ :

$$
\frac{\partial g}{\partial x_i}(x,t) = A_i(tx) + t\, \frac{\partial A_i}{\partial x_i}(tx)\, x_i + \sum_{j \neq i} \frac{\partial A_j}{\partial x_i}(tx)\, t x_j
$$

$$
= A_i(tx) + t \sum_j \frac{\partial A_j}{\partial x_i}(tx)\, x_j \to \text{continue en } (x,t)
$$

$$
\frac{\partial f}{\partial x_i}(x) = \int_0^1 \left( A_i(tx) + t \sum_j \frac{\partial A_j}{\partial x_i}(tx)\, x_j \right) dt
$$

Or $\omega$ fermée : $\forall (i,j) \in [&#92;&#33;[1,n]&#92;&#33;]^2$, $\frac{\partial A_j}{\partial x_i} = \frac{\partial A_i}{\partial x_j}$, donc :

$$
\frac{\partial f}{\partial x_i}(x) = \int_0^1 \left( A_i(tx) + t \sum_j \frac{\partial A_i}{\partial x_j}(tx)\, x_j \right) dt
$$

$x$ fixé, on pose $\varphi : t \mapsto \varphi(t) = t&#92;&#44; A_i(tx)$ :

$$
\frac{d\varphi}{dt} = A_i(tx) + t \sum_j \frac{\partial A_i}{\partial x_j}(tx)\, x_j
$$

Donc :

$$
\frac{\partial f}{\partial x_i}(x) = \int_0^1 \frac{d\varphi}{dt}\, dt = \varphi(1) - \varphi(0) = A_i(x)
$$

**2ème temps** : $\Omega$ ouvert étoilé / $a$ ; $\Omega_a = \Omega - &#92;&#123;a&#92;&#125;$ ouvert étoilé / $0$.

$\forall x \in \Omega_a$ :

$$
\omega_a(x) = \omega(x+a) = \sum_j A_j(x+a)\, dx_j
$$

$\omega_a$ fermée → OK.

Soit, d'après le 1er temps, $\exists f_a$ telle que $df_a = \omega_a$.

Ccl : $\exists f : \Omega \to \mathbb{R}$, $df = \omega$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$\Omega$ ouvert convexe ; $\omega$ 1-forme différentielle de classe $C^1$ ; si $\omega$ admet deux primitives $f$ et $g$ alors $\exists c$ constante telle que $f = g + c$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$\exists f, g$ : $df = dg = \omega$, alors $d(f-g) = 0$, donc $f - g = $ cte car $\Omega$ convexe.

</div>

## II. Intégrale curviligne d'une 1-forme différentielle

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

Un **arc paramétré** de classe $C^k$ est un couple $([a,b], \varphi)$ avec $\varphi : [a,b] \to \mathbb{R}^n$ de classe $C^k$.

On dit que $([a,b],\varphi)$ et $([c,d],\psi)$ sont $C^k$ **équivalents** ssi $\exists \theta$ difféomorphisme $C^k$ de $[c,d]$ sur $[a,b]$ tel que $\varphi \circ \theta = \psi$ ; **positivement équivalents** si de plus $\theta$ est « croissant ».

Lorsqu'on écrira qu'un arc est orienté, on sous-entendra que le sens de parcours définit l'orientation.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

$([a,b],\varphi)$ arc paramétré $C^k$, $\Omega$ ouvert de $\mathbb{R}^n$ contenant $\varphi([a,b])$ ; $\omega$ 1-forme différentielle $C^1$ sur $\Omega$, $\omega = \sum A_j dx_j$. On appelle **intégrale curviligne** de la forme $\omega$ sur l'arc $([a,b],\varphi)$ :

$$
\int_\varphi \omega = \int_a^b \sum_j A_j(\varphi(t))\, \varphi_j'(t)\, dt = \int_a^b \omega(\varphi(t))(\varphi'(t))\, dt
$$

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

$([a,b],\varphi)$ et $([c,d],\psi)$ deux arcs paramétrés $C^k$ ; si $\Omega$ est un ouvert avec $\varphi([a,b]) = \psi([c,d]) \subset \Omega$ et $\omega$ est une 1-forme différentielle $C^1$ sur $\Omega$, alors :

$$
\int_\varphi \omega = \pm \int_\psi \omega
$$

selon que le changement de paramétrage est « croissant » ou « décroissant ».

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Conséquence</span>

$\int&#95;\varphi \omega$ ne dépend que de la classe d'orientation de l'arc paramétré.

</div>

$\Gamma^+$ : arc géométrique orienté déduit de $([a,b],\varphi)$. L'intégrale curviligne :

$$
\int_\Gamma \omega = \int_\varphi \omega
$$

D'où :

$$
\int_{\Gamma^-} \omega = - \int_{\Gamma^+} \omega
$$

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

$$
\int_\Gamma \frac{x\,dx + y\,dy}{x^2 + y^2}
$$

avec $x = a\cos^3 t$, $y = a\sin^3 t$, $t \in [0, 2\pi]$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

$([a,b],\varphi)$ arc paramétré de classe $C^k$, $\Omega$ ouvert contenant $\varphi([a,b])$ ; $\omega = \sum A_j dx_j$ 1-forme différentielle $C^1$ sur $\Omega$. On suppose $\omega$ exacte sur $\Omega$ : $\omega = df$. Alors :

$$
\int_\varphi \omega = f(\varphi(b)) - f(\varphi(a))
$$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$$
\int_\varphi \omega = \int_a^b \sum_j A_j(\varphi(t))\, \varphi_j'(t)\, dt = \int_a^b \omega(\varphi(t))(\varphi'(t))\, dt = \int_a^b df(\varphi(t))(\varphi'(t))\, dt
$$

$$
= \int_a^b \sum_j \frac{\partial f}{\partial x_j}(\varphi(t))\, \varphi_j'(t)\, dt = \int_a^b \frac{d}{dt} f(\varphi(t))\, dt = f(\varphi(b)) - f(\varphi(a))
$$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Corollaire</span>

Si $([a,b],\varphi)$ est une courbe fermée (i.e. $\varphi(a) = \varphi(b)$) et si $\omega$ est exacte, alors :

$$
\int_\varphi \omega = 0
$$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

$\omega = \dfrac{y&#92;&#44;dx - x&#92;&#44;dy}{x^2+y^2}$ sur $\mathbb{R}^2 &#92;&#123;0&#92;&#125;$ ; $\omega$ est fermée.

$$
\int_{C(0,1)} \omega = \int_0^{2\pi} \frac{-\sin^2\theta - \cos^2\theta}{1}\, d\theta = -2\pi
$$

avec $x = \cos\theta$, $y = \sin\theta$.

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple (à faire pour un cercle quelconque)</span>

$$
\int_{C^+} \omega = \int_0^{2\pi} \frac{(b + r\sin\theta)(-r\sin\theta) - (a + r\cos\theta)(r\cos\theta)}{(a + r\cos\theta)^2 + (b + r\sin\theta)^2}\, d\theta = \int_0^{2\pi} \frac{-br\sin\theta - ar\cos\theta - r^2}{a^2 + b^2 + r^2 + 2ar\cos\theta + 2br\sin\theta}\, d\theta
$$

avec $x = a + r\cos\theta$, $y = b + r\sin\theta$, $\theta \in [0, 2\pi]$.

<span class="trnote" data-type="illisible" data-page="003" data-note="fin du calcul pour un cercle quelconque (b = 0, r = 1, puis développement) non déchiffrée sur le scan">…</span>

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

$$
I = \int_\Gamma \frac{x\,dx + y\,dy}{x^2+y^2},\qquad \Gamma : x = a\cos^3 t,\ y = a\sin^3 t
$$

On vérifie que $\omega = P dx + Q dy$ est fermée sur un ouvert étoilé → $\omega$ est exacte, alors $I = 0$ car la courbe est fermée.

Or $I = \int_0^{2\pi} f(t)&#92;&#44; dt$ avec $f$ $2\pi$-périodique impaire, d'où $I = 0$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

$\omega = P dx + Q dy$, $\Gamma : x \in [a,b]$, $y = \varphi(x)$ ; $\omega$ définie sur $\Omega$ ouvert contenant $[a,b] \times \varphi([a,b])$ :

$$
\int_\Gamma \omega = \int_a^b \big( P(x,\varphi(x)) + Q(x,\varphi(x))\,\varphi'(x) \big)\, dx
$$

c'est-à-dire une intégrale curviligne se ramène à une intégrale de Riemann.

</div>

## III. Formule de Green-Riemann

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

$\Delta$ compact du plan limité par une courbe $\Gamma$, $C^1$ par morceaux, $\Gamma$ orientée ; $\omega = P dx + Q dy$ avec <span class="trnote" data-type="inferé" data-page="003">$P, Q$ de classe $C^1$ sur $\Delta$</span> ; alors :

$$
\int_\Gamma P\,dx + Q\,dy = \iint_\Delta \left( \frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} \right) dx\,dy
$$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Application</span>

Calcul d'une aire plane délimitée par une courbe fermée : $Q = x$, $P = 0$, alors :

$$
\int_\Gamma x\,dy = \iint_\Delta dx\,dy = \operatorname{aire}(\Delta)
$$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

<span class="trnote" data-type="inferé" data-page="003">$P = -y$, $Q = 0$</span> : $-\int&#95;\Gamma y&#92;&#44;dx = \iint&#95;\Delta dx&#92;&#44;dy = a(\Delta)$.

On en déduit :

$$
a(\Delta) = \frac12 \left( \int_\Gamma x\,dy - y\,dx \right)
$$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemples</span>

(1) $\Gamma : x = a\cos t$, $y = a\sin t$ (à faire).

(2) Courbe en polaire : $x(\theta) = r(\theta)\cos\theta$, $y(\theta) = r(\theta)\sin\theta$, $\theta \in ]\alpha,\beta[$ ; alors :

$$
x\,dy - y\,dx = r^2(\theta)\, d\theta
$$

Donc :

$$
a(\Delta) = \int_\alpha^\beta \frac{r^2(\theta)}{2}\, d\theta
$$

- cardioïde : $a = \frac12 \int_0^{2\pi} (1+\cos\theta)^2&#92;&#44; d\theta$ ;
- lemniscate $r^2 = \cos 2\theta$ : $a = \frac12 \int_0^{\pi/4} \cos 2\theta&#92;&#44; d\theta$.

</div>

## IV. Extension d'une intégrale curviligne

Soit <span class="trnote" data-type="corrigé" data-page="003" data-note="scan 003verso : l'intervalle est noté ⟦1,m⟧ (guillemets doubles), comme ⟦1,n⟧ plus haut — et non [[1,m]]">$\Gamma = (([a_i,b_i], \varphi_i))&#95;{i \in [&#92;&#33;1,m&#92;&#33;]}$</span> ; $\Omega$ ouvert contenant $\varphi_i([a_i,b_i])$ pour tout $i$ ; $\omega$ 1-forme différentielle $C^1$ sur $\Omega$.

On appellera $\Gamma$ l'arc $((\bigcup_i [a_i,b_i]); \varphi)$ tel que, $\forall i$, $\varphi&#95;{&#124;[a_i,b_i]} = \varphi_i$.

On appellera **intégrale curviligne** :

$$
\int_\Gamma \omega = \sum_i \int_{\Gamma_i} \omega
$$

(indépendant du paramétrage).

## V. Exercices

<ol class="enonces">
<li>$I = \int&#95;{\Gamma^+} P dx + Q dy$, avec $P(x,y) = e^{-x^2+y^2}\cos(2xy)$ et $Q(x,y) = e^{-x^2+y^2}\sin(2xy)$ : 1) calculer $I$ ; 2) effectuer le paramétrage de $\Gamma$ sur le rectangle $\Gamma^+$ ; 3) en déduire la valeur de $\int_0^{+\infty} e^{-x^2}\cos(bx) dx$ en fonction de $\int_0^{+\infty} e^{-x^2} dx$.</li>
</ol>

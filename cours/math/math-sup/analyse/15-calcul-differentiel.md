---
layout: chapitre
title: "Calcul différentiel"
numero: 15
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Sup"
niveau_slug: "math-sup"
partie: "Analyse"
source: "Math/Math Sup/Analyse/15 Calcul différentiel"
pages: 34
---

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Soit $f : \Omega \subset \mathbb{R}^p \to \mathbb{R}^n$, $\Omega$ ouvert de $\mathbb{R}^p$.

On note $\varphi&#95;{i,a}$ pour $a \in \Omega$ l'application partielle en $a$ selon la $i$-ème variable : $a = (a_1,\ldots,a_p)$,

$$
\varphi_{i,a}(x) = f(a_1,\ldots,a_{i-1},x,a_{i+1},\ldots,a_p)
$$

Si $n \geq 2$, on notera $(f_1,\ldots,f_n)$ les $n$ composantes de $f$.

On munit $\mathbb{R}^p$, $\mathbb{R}^n$ de la norme $\lVert \cdot \rVert$.

</div>

## I. Dérivées partielles premières

### 1°) Définition

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

Soit $\Omega$ ouvert, $a \in \Omega$ : il existe $r > 0$, $B(a,r) \subset \Omega$.

$\varphi&#95;{i,a}$ est donc définie sur $]a_i - r, a_i + r[ \subset \mathbb{R}$ ; pour $x \in I = ]a_i - r, a_i + r[$ :

$$
\lVert (a_1,\ldots,x,\ldots,a_p) - (a_1,\ldots,a_p) \rVert = |x - a_i| < r
$$

Si $\varphi&#95;{i,a}$ admet une dérivée en $a_i$, on appelle alors $\varphi'&#95;{i,a}(a_i)$ la dérivée partielle de $f$ par rapport à $x_i$ en $a$, et on note :

$$
\frac{\partial f}{\partial x_i}(a) = \varphi'_{i,a}(a_i)
$$

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

$f(x,y) = \frac{xy}{x^2+y^2}$, $(x,y) \neq (0,0)$ ; $f(0,0) = 0$.

- si $y \neq 0$, $\frac{\partial f}{\partial x}(x,y)$ existe et vaut $\frac{y(x^2+y^2) - xy \cdot 2x}{(x^2+y^2)^2} = \frac{y(y^2-x^2)}{(x^2+y^2)^2}$
- si $y = 0$ : $\frac{f(h,0) - f(0,0)}{h} = \frac{\Delta(h)}{h}$ ; pour $x \neq 0$, $\Delta(h) = 0$, $\frac{\Delta(h)}{h} \to 0$ quand $h \to 0$, donc $\frac{\partial f}{\partial x}(x,0) = 0$ ; si $x = 0$ : $\frac{f(h,0) - f(0,0)}{h} = \frac{\partial f}{\partial x}(0,0) = 0$

de même en $y$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Si $f$ et $g$ admettent une dérivée partielle par rapport à $x_i$ en $a$, alors $f + \lambda g$ aussi, et :

$$
\frac{\partial (f + \lambda g)}{\partial x_i}(a) = \frac{\partial f}{\partial x_i}(a) + \lambda \frac{\partial g}{\partial x_i}(a)
$$

Si $n = 1$, $fg$ admet une dérivée partielle par rapport à $x_i$ en $a$ :

$$
\frac{\partial (fg)}{\partial x_i}(a) = \frac{\partial f}{\partial x_i}(a)\, g(a) + f(a)\, \frac{\partial g}{\partial x_i}(a)
$$

</div>

### 2°) application linéaire tangente

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

Si $f$ admet en $a$ des dérivées partielles par rapport à chacune de ses variables, on appelle application linéaire tangente l'application $df(a) \in \mathcal{L}(\mathbb{R}^p, \mathbb{R}^n)$ définie par :

$$
df(a)(h_1,\ldots,h_p) = \sum_{i=1}^{p} h_i\, \frac{\partial f}{\partial x_i}(a)
$$

Si $n = 1$, on parle de forme linéaire tangente. Si $p = n = 1$ : $df(a) = h \mapsto f'(a)h$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

$f : \mathbb{R}^2 \to \mathbb{R}$, $(x,y) \mapsto x^2 y + \cos(xy)$ ; $a = (\pi,1)$.

$\frac{\partial f}{\partial x}(x,y) = 2xy - y^2\sin(xy)$ ; $\frac{\partial f}{\partial x}(\pi,1) = 2\pi$

$\frac{\partial f}{\partial y}(x,y) = x^2 - x\sin(xy)$ ; $\frac{\partial f}{\partial y}(\pi,1) = \pi^2$

$$
df(a) : (h,k) \mapsto 2\pi h + \pi^2 k
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Notation différentielle, pour $f : \mathbb{R}^p \to \mathbb{R}$ :

- $x_i : (x_1,\ldots,x_p) \mapsto x_i$
- $dx_i(h) = h_i$

Si $f : \mathbb{R}^p \to \mathbb{R}^n$ admet une application linéaire tangente en $a$, cette application vaut :

$$
df(a) = \sum_{i=1}^{p} \frac{\partial f}{\partial x_i}(a)\, dx_i
$$

$$
(\forall h \in \mathbb{R}^p)\quad df(a)(h) = \sum_{i=1}^{p} \frac{\partial f}{\partial x_i}(a)\, dx_i(h)
$$

ex : $d(xy) = y dx + x dy$ ; $d(\cos(xy)) = -y\sin(xy) dx - x\sin(xy) dy$

</div>

### 3°) fonction C^1

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

On dit que $f$ est $C^1$ sur $\Omega \subset \mathbb{R}^p$ si $f$ admet des dérivées partielles par rapport à chacune de ses variables, en tout point de $\Omega$, et si ces dérivées sont continues sur $\Omega$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

<span class="trnote" data-type="corrigé" data-page="002" data-note="règle 10 : underscore non intra-mot échappé en &#95; dans la formule inline">$\left( \frac{\partial f}{\partial x_i}(a) \text{ continue } \forall a \in \Omega \right)&#95;{i = 1..p}$</span> $\Leftrightarrow$ $\frac{\partial f}{\partial x_i} : a \mapsto \frac{\partial f}{\partial x_i}(a)$ est continue sur $\Omega$ pour $i = 1,\ldots,p$.

rem : $f$ est $C^1$ sur $\Omega$ si et seulement si chacune des composantes de $f$ est $C^1$ ; on se ramène à l'étude des fonctions de $\mathbb{R}^p \to \mathbb{R}$.

<span class="trnote" data-type="illisible" data-page="002">$\frac{\partial^2 f}{\partial x_j \partial x_i}(x_1,\ldots,x_p) = g(x_1,\ldots,x_p)$</span>

</div>

<div class="bloc contre-exemple" markdown="1">
<span class="bloc-titre">Contre-exemple</span>

$$
f(x,y) = \frac{xy}{x^2+y^2},\quad (x,y) \mapsto \frac{\partial f}{\partial x}(x,y) = \frac{y(y^2-x^2)}{(x^2+y^2)^2} \text{ pour } (x,y) \neq (0,0),\quad 0 \text{ en } (0,0)
$$

$\frac{\partial f}{\partial x}$ n'est pas continue car $\frac{\partial f}{\partial x}(0,y)$ n'admet pas de limite en $0$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

**Développement limité à l'ordre 1 d'une fonction $C^1$** : $f : \Omega \subset \mathbb{R}^p \to \mathbb{R}^n$, $a \in \Omega$ ; si $B(a,r) \subset \Omega$ :

$$
\forall h,\ a+h \in B(a,r) : \quad f(a+h) = f(a) + df(a)(h) + \lVert h \rVert \varepsilon(h)
$$

avec $\varepsilon(h) \to 0$ quand $h \to 0$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Posons $p = 3$, $n = 1$ ; $a = (a_1,a_2,a_3)$ :

$$
f(a_1+h_1, a_2+h_2, a_3+h_3) - f(a_1,a_2,a_3) = \Delta_1 + \Delta_2 + \Delta_3
$$

avec $\Delta_1 = f(a_1+h_1,a_2+h_2,a_3+h_3) - f(a_1,a_2+h_2,a_3+h_3)$ ; $\Delta_2 = f(a_1,a_2+h_2,a_3+h_3) - f(a_1,a_2,a_3+h_3)$ ; $\Delta_3 = f(a_1,a_2,a_3+h_3) - f(a_1,a_2,a_3)$.

$\varphi&#95;{1,b}$, $b = (a_2+h_2, a_3+h_3)$ : existence d'une dérivée partielle en tout point ; <span class="trnote" data-type="corrigé" data-page="003" data-note="règle 10 : barres verticales brutes échappées en &#124; dans la formule inline">$\lVert c - a \rVert = \max(&#124;h_1&#124;,&#124;h_2&#124;,&#124;h_3&#124;) \leq \lVert h \rVert < r$</span> avec $c_i \in \Omega$ permet de dire que $\varphi&#95;{1,b}$ est dérivable sur <span class="trnote" data-type="corrigé" data-page="003" data-note="règle 10 : barres de valeur absolue échappées en &#124; dans l'intervalle">$[a_1-&#124;h_1&#124;, a_1+&#124;h_1&#124;]$</span> ; pour $t \in [0,1]$ :

$$
\Delta_1 = h_1 \frac{\partial f}{\partial x_1}(a_1+th_1, a_2+th_2, a_3+th_3) = h_1 \frac{\partial f}{\partial x_1}(a) + h_1\varepsilon_1(h)
$$

avec $\varepsilon_1(h) = \frac{\partial f}{\partial x_1}(a_1+th_1, a_2+th_2, a_3+th_3) - \frac{\partial f}{\partial x_1}(a_1,a_2,a_3)$.

On recommence pour $\Delta_2$ avec $c = (a_1, a_2, a_3+th_3)$, puis pour $\Delta_3$ :

$$
\Delta_1 + \Delta_2 + \Delta_3 = df(a)(h) + h_1\varepsilon_1(h) + h_2\varepsilon_2(h) + h_3\varepsilon_3(h)
$$

or quand $h \to 0$ : $h_i \to 0$, $b_i \to 0$, $c_i \to 0$ car $t \in [0,1]$ ; $(a_1+th_1, a_2+th_2, a_3+th_3) \to a$, donc $\varepsilon(h) \to 0$ (car $\frac{\partial f}{\partial x_i}$ est continue en $a$). D'où :

$$
\lVert h_1\varepsilon_1(h) + h_2\varepsilon_2(h) + h_3\varepsilon_3(h) \rVert \leq \lVert h \rVert \big( |\varepsilon_1(h)| + |\varepsilon_2(h)| + |\varepsilon_3(h)| \big)
$$

$$
\varepsilon(h) = \frac{h_1\varepsilon_1(h) + h_2\varepsilon_2(h) + h_3\varepsilon_3(h)}{\lVert h \rVert},\ h \neq 0
$$

$\varepsilon(h) \to 0$ quand $\lVert h \rVert \to 0$ (et $\varepsilon(0) = 0$).

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

**Corollaire** : si $f$ est $C^1$ sur $\Omega$ alors $f$ est continue sur $\Omega$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$$
\big| f(a+h) - f(a) \big| = \Big| \sum_{i=1}^{p} h_i \frac{\partial f}{\partial x_i}(a) + \lVert h \rVert \varepsilon(h) \Big| \leq \Big( \sum_{i=1}^{p} \Big| \frac{\partial f}{\partial x_i}(a) \Big| \Big) \lVert h \rVert \underset{h \to 0}{\longrightarrow} 0
$$

$\lVert h \rVert \varepsilon(h) \to 0$ ; donc $f(a+h) \to f(a)$ quand $h \to 0$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Soit $f : \Omega \subset \mathbb{R}^p \to \mathbb{R}$, $g : I \subset \mathbb{R} \to \mathbb{R}^p$, $g(I) \subset \Omega$.

Si $f$ et $g$ sont $C^1$ sur $\Omega$ et $I$, alors $f \circ g$ est $C^1$ sur $I$.

Si $g = (g_1,\ldots,g_p)$, $t \mapsto (g_1(t),\ldots,g_p(t))$, alors $f \circ g : I \subset \mathbb{R} \to \mathbb{R}$, $t \mapsto f(g_1(t),\ldots,g_p(t))$ et :

$$
(f \circ g)'(t) = \sum_{i=1}^{p} \frac{\partial f}{\partial x_i}(g(t))\, g_i'(t)
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Si $g_1, g_2, g_3$ sont des applications $C^1$ de $I \to \mathbb{R}$ ; $h(t) = f(g_1(t), g_2(t), g_3(t))$ est $C^1$ sur $I$ ; avec $g(t) = (g_1(t), g_2(t), g_3(t))$ :

$$
h'(t) = \frac{\partial f}{\partial x_1}(g(t))\, g_1'(t) + \frac{\partial f}{\partial x_2}(g(t))\, g_2'(t) + \frac{\partial f}{\partial x_3}(g(t))\, g_3'(t)
$$

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

$g(t) = (\cos t, \sin t)$ ; $f(x,y) = e^{x+y}$ ; $h(t) = f(\cos t, \sin t) = e^{\cos t + \sin t}$.

$\frac{\partial f}{\partial x}(x,y) = e^{x+y}$ ; $\frac{\partial f}{\partial y}(x,y) = e^{x+y}$

$$
h'(t) = \frac{\partial f}{\partial x}(g(t))(-\sin t) + \frac{\partial f}{\partial y}(g(t))\cos t = e^{\cos t + \sin t}(\cos t - \sin t)
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Soit $f : \Omega \subset \mathbb{R}^p \to \mathbb{R}$ ; $G = (g_1,\ldots,g_p) : \Omega' \subset \mathbb{R}^q \to \mathbb{R}^p$, $(y_1,\ldots,y_q) \mapsto (g_1(y_1,\ldots,y_q), \ldots, g_p(y_1,\ldots,y_q)) \in \mathbb{R}^p$.

Si $f$ et $g$ sont $C^1$ sur $\Omega$ et $\Omega'$, et $g(\Omega') \subset \Omega$, alors $f \circ g$ est $C^1$ sur $\Omega'$ ; avec $h = f \circ g : \mathbb{R}^q \to \mathbb{R}$, $(y_1,\ldots,y_q) \mapsto f(g_1(y), \ldots, g_p(y))$ :

$$
\frac{\partial (f \circ g)}{\partial y_i}(y) = \sum_{j=1}^{p} \frac{\partial f}{\partial x_j}(g(y))\, \frac{\partial g_j}{\partial y_i}(y)
$$

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

$p = q = 2$ : $(r,\theta) \mapsto (r\cos\theta, r\sin\theta)$ ; $f(x,y) = x^2 y$ ; $h = f \circ g$ : $(r,\theta) \mapsto f(r\cos\theta, r\sin\theta)$.

$$
\frac{\partial h}{\partial r}(r,\theta) = \frac{\partial f}{\partial x}(g(r,\theta))\cos\theta + \frac{\partial f}{\partial y}(g(r,\theta))\sin\theta = 3r^2\cos^2\theta\sin\theta
$$

$$
\frac{\partial h}{\partial \theta}(r,\theta) = \frac{\partial f}{\partial x}(g(r,\theta))(-r\sin\theta) + \frac{\partial f}{\partial y}(g(r,\theta))(r\cos\theta)
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

(de la propriété précédente, $p = 3$, $q = 1$)

$h(t) = f(g_1(t), g_2(t), g_3(t))$, avec $t \mapsto g(t) = (g_1(t), g_2(t), g_3(t))$ de classe $C^1$ ; $f : (x,y,z) \mapsto f(x,y,z)$ de classe $C^1$ ; $g(I) \subset \Omega$ ; $t_0 \in I$.

$$
\frac{h(t)-h(t_0)}{t-t_0} = \frac{f(g_1(t),g_2(t),g_3(t)) - f(g_1(t_0),g_2(t_0),g_3(t_0))}{t-t_0} = \frac{\Delta_1}{t-t_0} + \frac{\Delta_2}{t-t_0} + \frac{\Delta_3}{t-t_0}
$$

$$
\Delta_1(t) = f(x,y,z) - f(x_0,y,z) = (x-x_0)\frac{\partial f}{\partial x}(\xi,y,z),\quad \xi \in ]x_0,x[
$$

$$
\Delta_2(t) = f(x_0,y,z) - f(x_0,y_0,z) = (y-y_0)\frac{\partial f}{\partial y}(x_0,\eta,z),\quad \eta \in ]y_0,y[
$$

$$
\Delta_3(t) = f(x_0,y_0,z) - f(x_0,y_0,z_0) = (z-z_0)\frac{\partial f}{\partial z}(x_0,y_0,\zeta),\quad \zeta \in ]z_0,z[
$$

$$
\frac{h(t)-h(t_0)}{t-t_0} = \frac{g_1(t)-g_1(t_0)}{t-t_0}\frac{\partial f}{\partial x}(\xi,y,z) + \frac{g_2(t)-g_2(t_0)}{t-t_0}\frac{\partial f}{\partial y}(x_0,\eta,z) + \frac{g_3(t)-g_3(t_0)}{t-t_0}\frac{\partial f}{\partial z}(x_0,y_0,g_3(t))
$$

Si $g_1,g_2,g_3$ sont $C^1$, alors $\frac{g_i(t)-g_i(t_0)}{t-t_0} \to g_i'(t_0)$ quand $t \to t_0$ ; de plus $\xi \to g_1(t_0)$, $\eta \to g_2(t_0)$, $\zeta \to g_3(t_0)$ quand $t \to t_0$.

Donc $\frac{\partial f}{\partial x}(\xi, g_2(t), g_3(t)) \to \frac{\partial f}{\partial x}(g_1(t_0), g_2(t_0), g_3(t_0))$ car $\frac{\partial f}{\partial x}$ est continue en $g(t_0)$, et :

$$
\frac{h(t)-h(t_0)}{t-t_0} \underset{t \to t_0}{\longrightarrow} g_1'(t_0)\frac{\partial f}{\partial x_1}(g(t_0)) + g_2'(t_0)\frac{\partial f}{\partial x_2}(g(t_0)) + g_3'(t_0)\frac{\partial f}{\partial x_3}(g(t_0))
$$

$h$ est dérivable en $t_0$ et $h'(t_0) = df(g(t_0))(g'(t_0))$.

De plus $g'$ est continue car $g$ est $C^1$, et $\frac{\partial f}{\partial x_i} \circ g$ est continue sur $I$ ; pour conclure, $h$ est $C^1$ sur $I$.

</div>

### 4°) Dérivée selon un vecteur

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

Soit $f : \Omega \subset \mathbb{R}^p \to \mathbb{R}^n$ et $\vec u \in \mathbb{R}^p$.

On dit que $f$ admet une dérivée selon le vecteur $\vec u$ en $a$ si $t \mapsto \frac{f(a+t\vec u) - f(a)}{t}$ admet une limite quand $t \to 0$.

Dans ce cas, on note cette dérivée $\frac{\partial f}{\partial \vec u}(a)$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Si $f$ est $C^1$, alors $f$ admet une dérivée selon tout vecteur $\vec u$ (en tout point de $\Omega$).

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Posons $h(t) = f(a + t\vec u)$ ; $p = 3$ :

$$
h(t) = f(a_1+tu_1, a_2+tu_2, a_3+tu_3)
$$

$t \mapsto (a_1+tu_1, a_2+tu_2, a_3+tu_3)$ est $C^1$ sur $]-\varepsilon,\varepsilon[$, avec $\varepsilon > 0$ tel que $B(a,\varepsilon) \subset \Omega$ ; pour tout $t$ : <span class="trnote" data-type="corrigé" data-page="006" data-note="règle 10 : valeur absolue |t| échappée en &#124;t&#124;">$\lVert a+t\vec u - a \rVert = &#124;t&#124;\lVert \vec u \rVert < \varepsilon$</span>, donc $a + t\vec u \in \Omega$ ; $h$ est définie sur $]-\varepsilon,\varepsilon[$ par composition.

$$
\lim_{t \to 0} \frac{h(t)-h(0)}{t} = h'(0) \quad \text{c'est-à-dire} \quad \lim_{t \to 0} \frac{f(a+t\vec u) - f(a)}{t}
$$

De plus :

$$
\frac{\partial f}{\partial \vec u}(a) = \frac{\partial f}{\partial x_1}(a)u_1 + \frac{\partial f}{\partial x_2}(a)u_2 + \frac{\partial f}{\partial x_3}(a)u_3 = df(a)(\vec u)
$$

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

$$
f(x,y) = \frac{x^2}{x^2 + (x-y)^2},\ (x,y) \neq (0,0) ;\quad f(x,y) = 0 \text{ sinon}
$$

Selon quelles directions $f$ admet-elle une dérivée en $(0,0)$ ?

Soit $\vec u = (h,k)$. <span class="trnote" data-type="inferé" data-page="006">$\frac{f(th,tk) - f(0,0)}{t} = \frac{1}{t}\cdot\frac{h^2}{h^2 + (h-k)^2}$</span>

- si $h \neq 0$ : pas de limite quand $t \to 0$
- si $h = 0$ (c'est-à-dire $\vec u \in \mathrm{Vect}(0,1)$) : la limite vaut $0$

$f$ n'admet donc une dérivée en $(0,0)$ que selon $\mathrm{Vect}(0,1)$.

</div>

### 5°) Dérivées partielles et extrema

Soit $f : \mathbb{R}^p \to \mathbb{R}$.

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

Si $f$ admet en $a$ des dérivées partielles par rapport à chacune de ses variables et si ces dérivées sont nulles, on dit que $a$ est un point critique de $f$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Si $f : \Omega \subset \mathbb{R}^p \to \mathbb{R}$, $\Omega$ ouvert, est de classe $C^1$, alors si $f$ admet un extremum local en $a$ (c'est-à-dire : $f$ admet un minimum local en $a$ si $\exists \varepsilon > 0$, $\forall x \in B(a,\varepsilon)$, $f(x) \geq f(a)$ ; $f$ admet un maximum local si $\exists \varepsilon > 0$, $\forall x \in B(a,\varepsilon)$, $f(x) \leq f(a)$), alors $df(a) = 0$ :

$$
\forall i \in \{1,\ldots,p\},\quad \frac{\partial f}{\partial x_i}(a) = 0
$$

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

$f(x,y) = x^2 - xy + y^2$ sur $\mathbb{R}^2$ ; $\mathbb{R}^2$ est ouvert.

Si $f$ admet un extremum en $a$, c'est un extremum local, donc $df(a) = 0$ :

$$
\frac{\partial f}{\partial x} = 2x - y = 0,\qquad \frac{\partial f}{\partial y} = -x + 2y = 0
$$

Si $f$ admet un extremum, c'est $a = (0,0)$ ; $f(0,0) = 0$.

Or c'est un minimum : $f(x,y) = (x-y)^2 + xy \geq 0$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Si on considère <span class="trnote" data-type="corrigé" data-page="007" data-note="règle 10 : | → &#124; et _ non intra-mot → &#95; dans f|_M">$\tilde f = f&#124;&#95;M$</span> avec $M = &#92;&#123;(x,y) \mid \lvert x \rvert + \lvert y \rvert \leq 1&#92;&#125;$ (losange), alors $\tilde f$ admet un minimum en $(0,0)$.

</div>

<div class="bloc contre-exemple" markdown="1">
<span class="bloc-titre">Contre-exemple</span>

$f(x,y) = x^2 - y^2$ : $\frac{\partial f}{\partial x}(0,0) = \frac{\partial f}{\partial y}(0,0) = 0$.

Or $f(0,k) = -k^2 \leq 0$ ; $f(h,0) = h^2 \geq 0$ : il n'y a ni maximum local ni minimum local en $(0,0)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $B(a,r) \subset \Omega$ ; $p = 3$ ; $\vec u$ de norme 1. Soit $\varepsilon > 0$ avec $\varepsilon \lVert \vec u \rVert < r$ ; $g(t) = f(a + t\vec u)$ ; $g$ est définie sur $]-\varepsilon,\varepsilon[$ car <span class="trnote" data-type="corrigé" data-page="007" data-note="règle 10 : valeur absolue |t| échappée en &#124;t&#124;">$\lVert t\vec u \rVert \leq &#124;t&#124; \lVert \vec u \rVert < r$</span>.

Supposons par exemple que $f(a) \geq f(x)$ (minimum local) ; alors pour $t \in ]-\varepsilon,\varepsilon[$ : $g(t) = f(a+t\vec u) \leq f(a) = g(0)$ ; $g$ admet un minimum local en $0$ ; $g$ est $C^1$ d'où $g'(0) = 0$ :

$$
\frac{\partial f}{\partial \vec u}(a) = 0 = \frac{\partial f}{\partial x_1}(a)u_1 + \frac{\partial f}{\partial x_2}(a)u_2 + \frac{\partial f}{\partial x_3}(a)u_3
$$

$\vec u = (1,0,0)$ donne $\frac{\partial f}{\partial x_1}(a) = 0$ ; de même avec $\vec u = (0,1,0)$ et $\vec u = (0,0,1)$ ; d'où $df(a) = 0$.

</div>

## II. Dérivées partielles d'ordre supérieur

Soit $f : \Omega \subset \mathbb{R}^p \to \mathbb{R}^n$.

### 1°) Définition

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

Si $\frac{\partial f}{\partial x_i}$ admet une dérivée partielle par rapport à $x_j$ en $a$, et si $\frac{\partial f}{\partial x_j}$ admet une dérivée partielle par rapport à $x_i$, on dira que $f$ admet une dérivée partielle d'ordre 2 (par rapport à $x_j$ ; $x_i$) en $a$. On note :

$$
\frac{\partial}{\partial x_j}\left(\frac{\partial f}{\partial x_i}\right)\Bigg|_a = \frac{\partial^2 f}{\partial x_j \partial x_i}(a)
$$

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

On dira que $f$ est $C^2$ sur $\Omega$ si, pour tout $a \in \Omega$ et tout couple $(i,j) \in &#92;&#123;1,\ldots,p&#92;&#125;^2$, $\frac{\partial^2 f}{\partial x_j \partial x_i}(a)$ existe, et si $\frac{\partial^2 f}{\partial x_j \partial x_i} : a \mapsto \frac{\partial^2 f}{\partial x_j \partial x_i}(a)$ est continue sur $\Omega$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

<span class="trnote" data-type="corrigé" data-page="008" data-note="règle 10 : backslash + ponctuation (\,) échappé en &#92;&#44; dans la formule inline">$f(x,y) = xy&#92;&#44;e^{x^2+y^2}$</span>

$$
\frac{\partial f}{\partial x}(x,y) = e^{x^2+y^2}(y + 2x^2y) = y\,e^{x^2+y^2}(2x^2+1)
$$

$$
\frac{\partial^2 f}{\partial x^2}(x,y) = e^{x^2+y^2}\big(2x(y+2x^2y) + 4xy\big) = e^{x^2+y^2}(2x + 4x^3 + 4xy^2)
$$

$$
\frac{\partial^2 f}{\partial y \partial x}(x,y) = e^{x^2+y^2}\big(2y(y+2x^2y) + 1 + 2x^2\big) = e^{x^2+y^2}(1 + 2x^2 + 2y^2 + 4x^2y^2) = \frac{\partial^2 f}{\partial x \partial y}(x,y)
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

* <span class="trnote" data-type="inferé" data-page="008">$f(x,y) = \frac{xy(x^2-y^2)}{x^2+y^2}$, $f(0,0) = 0$</span> (contre-exemple développé page suivante).

</div>

### 2°) propriété

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Si $f$ est $C^2$ alors $f$ est $C^1$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$f$ $C^2$ d'où $\frac{\partial f}{\partial x_i}$ est $C^1$, d'où $\frac{\partial f}{\partial x_i}$ est continue, d'où $f$ est $C^1$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème de Schwarz</span>

Si $f$ est $C^2$ sur $\Omega$ alors $\forall a \in \Omega$, $\forall (i,j)$ :

$$
\frac{\partial^2 f}{\partial x_j \partial x_i}(a) = \frac{\partial^2 f}{\partial x_i \partial x_j}(a)
$$

</div>

<div class="bloc contre-exemple" markdown="1">
<span class="bloc-titre">Contre-exemple</span>

$$
f(x,y) = \frac{xy(x^2-y^2)}{x^2+y^2},\ (x,y) \neq (0,0) ;\quad f(0,0) = 0
$$

$$
\left\lvert \frac{xy(x^2-y^2)}{x^2+y^2} \right\rvert \leq \lvert xy \rvert
$$

<span class="trnote" data-type="illisible" data-page="009">$\frac{\partial f}{\partial y}(x,y) = \cdots$</span>

$\frac{\partial f}{\partial y}(h,0) = h$ ; $\frac{\partial f}{\partial y}(0,0) = 0$

$$
\frac{\frac{\partial f}{\partial y}(h,0) - \frac{\partial f}{\partial y}(0,0)}{h} \underset{h \to 0}{\longrightarrow} 1
$$

donc $\frac{\partial^2 f}{\partial x \partial y}(0,0)$ existe et vaut $1$.

De même $\frac{\partial f}{\partial x}(0,k) = -k$ :

$$
\frac{\frac{\partial f}{\partial x}(0,k) - \frac{\partial f}{\partial x}(0,0)}{k} \underset{k \to 0}{\longrightarrow} -1
$$

or $\frac{\partial^2 f}{\partial y \partial x}(0,0)$ existe et vaut $-1$ ; les dérivées partielles d'ordre 2 en $(0,0)$ diffèrent.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Pour montrer que $f$ n'est pas $C^2$, on peut prendre un contre-exemple où le théorème de Schwarz n'est pas vérifié.

</div>

### 3°) dérivées d'ordre k

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

On introduit de même les dérivées d'ordre 3 ; par exemple pour $f : \mathbb{R}^3 \to \mathbb{R}$ : $\frac{\partial^3 f}{\partial x \partial y \partial z}$, $\frac{\partial^3 f}{\partial z \partial y \partial x}$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

On dira que $f$ est $C^k$ sur $\Omega$ si $f$ admet en tout point $a$ de $\Omega$ des dérivées d'ordre $k$ par rapport à <span class="trnote" data-type="inferé" data-page="010">toutes les variables</span> et si ses dérivées sont continues sur $\Omega$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$$
C^0(\Omega) \supset C^1(\Omega) \supset \ldots \supset C^k(\Omega) \supset \ldots \supset C^\infty(\Omega)
$$

($f$ est $C^\infty$ sur $\Omega$ $\Leftrightarrow$ $f$ est $C^k$ $\forall k$)

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$f$ est $C^k$, $k \geq 1$, si toutes ses dérivées partielles d'ordre 1 sont de classe $C^{k-1}$ sur $\Omega$ (par récurrence).

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$$
\frac{\partial^k f}{\partial x_{i_1} \cdots \partial x_{i_k}} = \frac{\partial^k f}{\partial x_{\sigma(1)} \cdots \partial x_{\sigma(k)}} \quad \forall \sigma \in \mathfrak{S}_k
$$

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

$f : \mathbb{R}^3 \to \mathbb{R}$, $(x,y,z) \mapsto f(x,y,z)$ de classe $C^2$ :

<span class="trnote" data-type="inferé" data-page="010">$\frac{\partial^2 f}{\partial z \partial y} = \frac{\partial^2 f}{\partial y \partial z}$</span>

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

La composée d'applications de classe $C^k$ est de classe $C^k$.

</div>

## III. Forme différentielle

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Soit $f : \Omega \subset \mathbb{R}^p \to \mathbb{R}$ ; $df(a) \in \mathcal{L}(\mathbb{R}^p, \mathbb{R})$.

Si $f$ est $C^1$ sur $\Omega$ : $df : a \mapsto df(a)$, de $\Omega$ dans $\mathcal{L}(\mathbb{R}^p, \mathbb{R})$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

Soit $\Omega$ ouvert de $\mathbb{R}^p$. On appelle forme différentielle (de degré 1) sur $\Omega$ une application $\omega : \Omega \to \mathcal{L}(\mathbb{R}^p, \mathbb{R})$.

Si $f$ est $C^1$ sur $\Omega$ : $df$ est une forme différentielle.

</div>

### 2°) propriété

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Toute forme différentielle sur $\Omega$ s'écrit de manière unique :

$$
\omega(x) = p_1(x)\,dx_1 + p_2(x)\,dx_2 + \ldots + p_p(x)\,dx_p
$$

avec $dx_i : (x_1,\ldots,x_p) \mapsto x_i$ ; $\omega : \Omega \to \mathcal{L}(\mathbb{R}^p, \mathbb{R})$, $\omega(x) \in \mathcal{L}(\mathbb{R}^p, \mathbb{R})$ ; $p_i : \Omega \to \mathbb{R}$.

$(dx_1,\ldots,dx_p)$ forme une base de $\mathcal{L}(\mathbb{R}^p, \mathbb{R})$ : si $\sum \lambda_i dx_i = 0$ alors $\forall x \in \Omega$, $\lambda_i(x) = 0$ pour tout $i \in ⟦1,p⟧$ ; en évaluant pour $x = e_1, \ldots, e_p$ (base canonique de $\mathbb{R}^p$), d'où $\lambda_1 = \ldots = \lambda_p = 0$ ; famille de $p$ formes linéaires, $\dim \mathcal{L}(\mathbb{R}^p, \mathbb{R}) = p$ ; c'est donc une base.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

On dira que $\omega$ est $C^k$ ($k \geq 0$, $k = \infty$) sur $\Omega$ si chacun des $p_i$ est $C^k$ de $\Omega \to \mathbb{R}$.

</div>

### 3. forme exacte

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

On dit que $\omega$ est exacte sur $\Omega$ s'il existe $f : \Omega \to \mathbb{R}$ de classe $C^1$ telle que $df = \omega$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

$\omega(x,y) = y dx + x dy$ $\Rightarrow$ $d(xy)$.

$\omega(x,y) = y dx - x dy$ ; si $\omega = df$, alors $y = \frac{\partial f}{\partial x}$ et $-x = \frac{\partial f}{\partial y}$ ; d'où $f(x,y) = xy + h(y)$ ; $\frac{\partial f}{\partial y} = x + h'(y) \neq -x$ ; contradiction : $\omega$ n'est pas exacte.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Si $\omega$ est $C^1$ sur $\Omega$ et $\omega$ est exacte sur $\Omega$, alors $\forall i, j \in ⟦1,p⟧$ ($i \neq j$) :

$$
\frac{\partial p_j}{\partial x_i} = \frac{\partial p_i}{\partial x_j}
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\omega = df$, $\omega$ $C^1$ d'où $\frac{\partial p_i}{\partial x_j}$ est continue ; d'après le théorème de Schwarz :

$$
\frac{\partial^2 f}{\partial x_j \partial x_i} = \frac{\partial^2 f}{\partial x_i \partial x_j}
$$

d'où $\frac{\partial p_j}{\partial x_i}(x) = \frac{\partial p_i}{\partial x_j}(x)$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Si $\omega$ est $C^1$ et si la condition précédente n'est pas vérifiée, alors $\omega$ n'est pas exacte.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

On dit que $\Omega$ ouvert est étoilé par rapport à $a \in \mathbb{R}^p$ si $\forall x \in \Omega$, $[a,x] \subset \Omega$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

Une partie convexe est étoilée par rapport à chacun de ses points ; un ouvert étoilé n'est pas forcément convexe.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Si $\omega$ est $C^1$ sur $\Omega$ ouvert étoilé par rapport à l'un de ses points et si $\forall i,j$ : $\frac{\partial p_i}{\partial x_j} = \frac{\partial p_j}{\partial x_i}$, alors $\omega$ est exacte sur $\Omega$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

$\omega = \frac{y dx - x dy}{y^2}$ ; $\Omega =$ <span class="trnote" data-type="inferé" data-page="012">$&#92;&#123;(x,y) \mid y \neq 0&#92;&#125;$</span>, ouvert, $\omega$ est $C^1$ sur $\Omega$.

$\omega = P dx + Q dy$ avec $P = \frac{y}{y^2} = \frac{1}{y}$, $Q = -\frac{x}{y^2}$ ; $\frac{\partial P}{\partial y} = -\frac{1}{y^2}$, $\frac{\partial Q}{\partial x} = -\frac{1}{y^2}$.

Mais $\Omega_1 = \mathbb{R} \times ]0,+\infty[$ et $\Omega_2 = \mathbb{R} \times ]-\infty,0[$ sont étoilés (connexes) ; $\omega$ est exacte sur $\Omega_1$ et sur $\Omega_2$.

Primitives de $df = \omega$ sur $\Omega_1$ et $\Omega_2$ : $\frac{\partial f}{\partial x} = \frac{1}{y}$, $\frac{\partial f}{\partial y} = -\frac{x}{y^2}$ ; $f(x,y) = \frac{x}{y} + h(y)$ avec $h$ $C^1$ ; $\frac{\partial f}{\partial y} = -\frac{x}{y^2} + h'(y)$ d'où $h'(y) = 0$ ; d'où $f(x,y) = \frac{x}{y} + K$ sur $\Omega_1$ ; sur $\Omega_2$ : $f(x,y) = \frac{x}{y} + K_2$.

</div>

### 4°) Intégrale curviligne

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

Soit $\omega$ une forme différentielle sur $\Omega$, $C^0$ ; $\Omega \subset \mathbb{R}^p$ ($p = 2$ en général). Soit $\gamma$ un arc paramétré $\gamma(I,\varphi)$, $\varphi : I = [a,b] \to \mathbb{R}^p$ de classe $C^1$. On suppose que le support $\Gamma$ de $\gamma$ est inclus dans $\Omega$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

On oriente $\gamma$ selon les $t$ croissants : $\Gamma$ est parcouru de $A(a)$ vers $B(b)$ ; selon les $t$ décroissants, de $B$ vers $A$.

On appelle intégrale curviligne de $\omega$ sur le contour $\Gamma$ orienté l'intégrale :

$$
\int_\Gamma \omega = \int_a^b \big[\omega(\varphi(t))\big]\big(\varphi'(t)\big)\,dt \quad \text{si } \Gamma \text{ est orienté selon les } t \text{ croissants}
$$

<span class="trnote" data-type="corrigé" data-page="013" data-note="scan 013 : si Γ orienté selon les t décroissants, ∫Γ ω = −∫_a^b [ω(φ(t))](φ′(t)) dt (signe −, bornes de a à b) ; la transcription avait −∫_b^a, qui redonne le signe du parcours croissant">
$$
\int_\Gamma \omega = -\int_a^b \big[\omega(\varphi(t))\big]\big(\varphi'(t)\big)\,dt \quad \text{si } \Gamma \text{ est orienté selon les } t \text{ décroissants}
$$
</span>

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$$
\int_{\overline{AB}} \omega = \int_a^b \big[\omega(\varphi(t))\big]\big(\varphi'(t)\big)\,dt \quad ; \quad \int_{\overline{BA}} \omega = \int_b^a \big[\omega(\varphi(t))\big]\big(\varphi'(t)\big)\,dt = -\int_{\overline{AB}} \omega
$$

Si $p = 2$ : $\omega = P dx + Q dy$, $\varphi : t \mapsto (x(t), y(t))$ :

$$
\int_\Gamma \omega = \int_a^b \Big[ P(\varphi(t))\,\varphi_1'(t) + Q(\varphi(t))\,\varphi_2'(t) \Big] dt
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

On étend la définition à $\Gamma$ arc paramétré $C^1$ par morceaux : si $\varphi : [a,b] \to \mathbb{R}^p$ et $(a_0,\ldots,a_n)$ est une subdivision de $[a,b]$ telle que $\varphi$ soit $C^1$ sur <span class="trnote" data-type="corrigé" data-page="013" data-note="règle 10 : underscore non intra-mot échappé en &#95; dans la formule inline">$[a_i, a&#95;{i+1}]$</span> pour $i = 0,\ldots,n-1$ :

$$
\int_\Gamma \omega = \sum_{i=0}^{n-1} \int_{a_i}^{a_{i+1}} \big[\omega(\varphi(t))\big]\big(\varphi'(t)\big)\,dt \quad \text{si } \Gamma \text{ est orienté dans le sens des } t \text{ croissants}
$$

$$
\int_\Gamma \omega = -\sum_{i=0}^{n-1} \int_{a_i}^{a_{i+1}} \big[\omega(\varphi(t))\big]\big(\varphi'(t)\big)\,dt \quad \text{si } \Gamma \text{ est orienté dans le sens des } t \text{ décroissants}
$$

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

<span class="trnote" data-type="corrigé" data-page="013" data-note="règle 10 : underscore non intra-mot échappé en &#95; dans la formule inline">$\int&#95;\Gamma x dy - y dx$</span>, $\Gamma$ étant orienté dans le sens trigonométrique (quart de cercle) :

- $\overline{AB}$ : $x = b$, $y = 0$, $t \in [0,1]$ ; <span class="trnote" data-type="corrigé" data-page="013" data-note="règle 10 : underscore non intra-mot échappé en &#95; dans la formule inline">$\int&#95;{\overline{AB}} \omega = \int_0^1 (0 \cdot 1 + t \cdot 0) dt = 0$</span>
- arc $\widehat{DC}$ : $x = \cos t$, $y = \sin t$, $t \in [0, \frac{\pi}{2}]$ ; <span class="trnote" data-type="corrigé" data-page="013" data-note="règle 10 : underscore non intra-mot échappé en &#95; dans la formule inline">$\int&#95;{\widehat{DC}} \omega = \int_0^{\pi/2} (\cos^2 t + \sin^2 t) dt = \frac{\pi}{2}$</span>
- $\overline{CA}$ : $x = 0$, $y = t$, $t \in [0,1]$ ; <span class="trnote" data-type="corrigé" data-page="013" data-note="règle 10 : underscore non intra-mot échappé en &#95; dans la formule inline">$\int&#95;{\overline{CA}} \omega = \int_1^0 0 dt = 0$</span>

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

$$
\int_{C^{\ast}} e^{x^2+y^2}\,dy - y^2 e^{x^2}\,dx + dz \quad \text{sur } C,\quad C = \{ z = 0,\ x^2 + y^2 - cy = 0 \}
$$

$\varphi(t) = (\sin t, 1 - \cos t, 0)$ ; $\varphi'(t) = (\cos t, \sin t, 0)$

$$
\int_{C^{\ast}} \omega = \int_0^{2\pi} \big[\omega(\varphi(t))\big]\big(\varphi'(t)\big)\,dt = \int_0^{2\pi} \Big[ (\cos^2 t)(1-\cos t)\sin t - (1-\cos t)\sin^2 t \cos t \Big] dt
$$

<span class="trnote" data-type="inferé" data-page="014">$= \int_0^{2\pi} \Big( \cos^3 t + 2\sin t\cos t + \sin^2 t\cos^2 t + \sin t\cos^2 t \Big) dt$</span>

$$
\int_0^{2\pi} \cos^3 t\,dt = 0 \quad ; \quad \cos t \sin^2 t = (1 - \cos^2 t)\cos t,\ \int_0^{2\pi} \cos t\sin^2 t\,dt = 0
$$

$$
\int_0^{2\pi} \sin^2 t \cos^2 t\,dt = \frac{1}{4}\int_0^{2\pi} \sin^2 2t\,dt = \frac{1}{4}\int_0^{2\pi} \frac{1 - \cos 4t}{2}\,dt = \frac{\pi}{4}
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$$
\int_\Gamma \omega_1 + \lambda\omega_2 = \int_\Gamma \omega_1 + \lambda \int_\Gamma \omega_2
$$

(si $\omega_1, \omega_2$ sont $C^0$ sur $\Omega$, et $\Gamma \subset \Omega$ orienté)

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Si $\Gamma = \widehat{AB}$, $C \in ]AB[$, $\Gamma_1 = \widehat{AC}$, $\Gamma_2 = \widehat{CB}$ (donc $\Gamma = \Gamma_1 + \Gamma_2$) :

$$
\int_\Gamma \omega = \int_{\Gamma_1} \omega + \int_{\Gamma_2} \omega
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

**Propriété 3** : soit $\omega$ $C^0$ sur $\Omega$, exacte ($df = \omega$), et $\Gamma = \widehat{AB} \subset \Omega$. Alors :

$$
\int_{\widehat{AB}} \omega = f(B) - f(A)
$$

L'intégrale ne dépend pas du chemin suivi pour aller de $A$ à $B$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$p = 3$ : $\omega = P dx + Q dy + R dz$ ; $\gamma$ paramétré de $\Gamma$, $\varphi : [a,b] \to \mathbb{R}^3$, $\varphi(a) = A$, $\varphi(b) = B$ ; $P = \frac{\partial f}{\partial x}$, $Q = \frac{\partial f}{\partial y}$, $R = \frac{\partial f}{\partial z}$ ; $\varphi(t) = (x(t), y(t), z(t))$.

$$
\int_{\widehat{AB}} \omega = \int_a^b \left[ \frac{\partial f}{\partial x}(\varphi(t))x'(t) + \frac{\partial f}{\partial y}(\varphi(t))y'(t) + \frac{\partial f}{\partial z}(\varphi(t))z'(t) \right] dt = \int_a^b \frac{d}{dt}\big[ f(\varphi(t)) \big] dt
$$

Or $f \circ \varphi$ est $C^1$ sur $[a,b]$ ; donc :

$$
\int_{\widehat{AB}} \omega = f \circ \varphi(b) - f \circ \varphi(a) = f(B) - f(A)
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

**Cas 1** : l'intégrale sur un contour $C^1$ fermé d'une forme $\omega$ exacte est nulle.

**Cas 2** : si $\Gamma$ est seulement $C^1$ par morceaux, le cas 1 s'applique encore :

$$
\int_\Gamma \omega = \sum_i \int_{A_i A_{i+1}} \omega = \sum_i \big( f(A_{i+1}) - f(A_i) \big) = 0
$$

</div>

## IV. Fonctions implicites

### 1°) En dim 2

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

Soit $f : \Omega \subset \mathbb{R}^2 \to \mathbb{R}$ de classe $C^k$ ($k \geq 1$). On note $\Gamma = &#92;&#123;(x,y) \mid f(x,y) = 0&#92;&#125;$. Soit $a \in \Gamma$ ($f(a) = 0$, $a = (x_0, y_0)$). Si $\frac{\partial f}{\partial y}(a) \neq 0$, il existe un voisinage $I$ de $x_0$ et une fonction $\varphi : I \to \mathbb{R}$ telle que :

- $\forall x \in I$, $f(x, \varphi(x)) = 0$
- $\varphi$ est de classe $C^k$
- $\varphi(x_0) = y_0$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Si $y = \varphi(x)$ appartient au graphe $G$, la tangente à $G$ en $(x_0, y_0)$ est dirigée par $(1, \varphi'(x_0))$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

Ellipse : $f(x,y) = \frac{x^2}{a^2} + \frac{y^2}{b^2} - 1$ avec $a > 0$, $b > 0$ ; $\varphi$ est définie implicitement par $f(x, \varphi(x)) = 0$ :

$$
\varphi(x) = b\sqrt{1 - \frac{x^2}{a^2}} \quad ; \quad \varphi(x) = -b\sqrt{1 - \frac{x^2}{a^2}}
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Calcul de $\varphi'(x)$ : $f(x, \varphi(x)) = 0$ donc :

$$
\frac{\partial f}{\partial x}(x, \varphi(x)) + \varphi'(x)\,\frac{\partial f}{\partial y}(x, \varphi(x)) = 0
$$

$f$ est $C^1$, $\frac{\partial f}{\partial y}$ est continue en $a$ ; $\frac{\partial f}{\partial y}(a) \neq 0$ ; $\varphi$ est de classe $C^1$, donc $\frac{\partial f}{\partial y}(x, \varphi(x)) \to \frac{\partial f}{\partial y}(a)$ quand $x \to x_0$ ; dans un voisinage de $x_0$ : $\frac{\partial f}{\partial y}(x, \varphi(x)) \neq 0$. D'où :

$$
\varphi'(x) = -\frac{\frac{\partial f}{\partial x}(x, \varphi(x))}{\frac{\partial f}{\partial y}(x, \varphi(x))} \quad ; \quad \varphi'(x_0) = -\frac{\frac{\partial f}{\partial x}(a)}{\frac{\partial f}{\partial y}(a)}
$$

La tangente est dirigée par $(1, \varphi'(x_0))$ ou $\left( \frac{\partial f}{\partial y}(a), -\frac{\partial f}{\partial x}(a) \right)$.

Équation de la tangente :

$$
\frac{\partial f}{\partial x}(a)(x - x_0) + \frac{\partial f}{\partial y}(a)(y - y_0) = 0
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Avec les mêmes hypothèses mais $\frac{\partial f}{\partial x}(a) \neq 0$ : d'après le théorème, il existe un voisinage $J$ de $y_0$ et une fonction $\psi : J \to \mathbb{R}$ de classe $C^k$ telle que $\psi(y_0) = x_0$ et $\forall y \in J$, $f(\psi(y), y) = 0$.

$$
\psi'(y) = -\frac{\frac{\partial f}{\partial y}(\psi(y), y)}{\frac{\partial f}{\partial x}(\psi(y), y)} \quad \text{dans un voisinage de } y_0
$$

La tangente en $a$ est dirigée par $(\psi'(y_0), 1)$ ou $\left( -\frac{\frac{\partial f}{\partial y}(a)}{\frac{\partial f}{\partial x}(a)}, 1 \right)$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

En dimension 3 : si $a$ est un point non critique, $\Gamma$ admet en $a$ un plan tangent, d'équation <span class="trnote" data-type="inferé" data-page="016">$\frac{\partial f}{\partial x}(a)(x-x_0) + \frac{\partial f}{\partial y}(a)(y-y_0) + \frac{\partial f}{\partial z}(a)(z-z_0) = 0$</span>

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

**Application** : équation d'une tangente à l'ellipse d'équation $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ en $(x_0, y_0)$ :

$$
f(x,y) = \frac{x^2}{a^2} + \frac{y^2}{b^2} - 1
$$

$$
\frac{2x_0}{a^2}(x - x_0) + \frac{2y_0}{b^2}(y - y_0) = 0
$$

$$
\frac{2x_0}{a^2}x + \frac{2y_0}{b^2}y - 2\left( \frac{x_0^2}{a^2} + \frac{y_0^2}{b^2} \right) = 0 \quad \Longleftrightarrow \quad \frac{x_0 x}{a^2} + \frac{y_0 y}{b^2} = 1
$$

</div>

### 2°) En dim 3

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

Soit $f : \Omega \subset \mathbb{R}^3 \to \mathbb{R}$ de classe $C^k$ ($k \geq 1$) ; $\Gamma = &#92;&#123;(x,y,z) \mid f(x,y,z) = 0&#92;&#125;$ ; soit $a = (x_0, y_0, z_0) \in \Gamma$ ; si $\frac{\partial f}{\partial z}(a) \neq 0$, il existe un voisinage $U$ de $(x_0, y_0)$ (dans $\mathbb{R}^2$) et une fonction $\varphi : U \to \mathbb{R}$ telle que :

- $\varphi(x_0, y_0) = z_0$
- $\varphi$ est de classe $C^k$
- $\forall (x,y) \in U$, $f(x, y, \varphi(x,y)) = 0$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Calcul des dérivées : $f(x, y, \varphi(x,y)) = 0$ donc :

$$
\frac{\partial f}{\partial x}(x, y, \varphi(x,y)) + \frac{\partial f}{\partial z}(x, y, \varphi(x,y))\,\frac{\partial \varphi}{\partial x}(x,y) = 0
$$

Dans un voisinage de $(x_0, y_0)$ : $\frac{\partial f}{\partial z}(x, y, \varphi(x,y)) \neq 0$ (car $\frac{\partial f}{\partial z}(a) \neq 0$ et $\frac{\partial f}{\partial z}$ est continue). D'où :

$$
\frac{\partial \varphi}{\partial x}(x,y) = -\frac{\frac{\partial f}{\partial x}(x, y, \varphi(x,y))}{\frac{\partial f}{\partial z}(x, y, \varphi(x,y))} \quad ; \quad \frac{\partial \varphi}{\partial y}(x,y) = -\frac{\frac{\partial f}{\partial y}(x, y, \varphi(x,y))}{\frac{\partial f}{\partial z}(x, y, \varphi(x,y))}
$$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque — Courbe tracée sur une surface</span>

Si $\overrightarrow{F}(t)$ est une courbe tracée sur $\mathcal S$, c'est-à-dire :

$$
\overrightarrow{F}(t) = \begin{pmatrix} x(t) \\ y(t) \\ z(t) \end{pmatrix}
$$

alors :

$$
\overrightarrow{F}'(t) = \begin{pmatrix} x'(t) \\ y'(t) \\ z'(t) \end{pmatrix}
$$

et on a, pour tout $t$ :

$$
\dfrac{\partial f}{\partial x}\bigl(\overrightarrow{F}(t)\bigr)\, x'(t) + \dfrac{\partial f}{\partial y}\bigl(\overrightarrow{F}(t)\bigr)\, y'(t) + \dfrac{\partial f}{\partial z}\bigl(\overrightarrow{F}(t)\bigr)\, z'(t) = 0
$$

Pour $t = t_0$ :

$$
\dfrac{\partial f}{\partial x}(a)\, x'(t_0) + \dfrac{\partial f}{\partial y}(a)\, y'(t_0) + \dfrac{\partial f}{\partial z}(a)\, z'(t_0) = 0
$$

$\overrightarrow{F}'(t_0)$ appartient au plan d'équation ; la tangente en $a$ à la courbe de paramétrage $\overrightarrow{F}(t)$ est contenue dans le plan d'équation :

$$
\dfrac{\partial f}{\partial x}(a)\,(x - x_0) + \dfrac{\partial f}{\partial y}(a)\,(y - y_0) + \dfrac{\partial f}{\partial z}(a)\,(z - z_0) = 0
$$

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Plan tangent</span>

On appelle **plan tangent en $a$ à la surface**

$$
\mathcal S = \{(x,y,z) \in \mathbb R^3 \mid f(x,y,z) = k\}
$$

le plan d'équation :

$$
\dfrac{\partial f}{\partial x}(a)\,(x - x_0) + \dfrac{\partial f}{\partial y}(a)\,(y - y_0) + \dfrac{\partial f}{\partial z}(a)\,(z - z_0) = 0
$$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

On admet de même l'existence de ce plan pour un point non critique de $\mathcal S$.

</div>

## V. Champs de vecteurs et champs scalaires

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Cadre de travail</span>

$\mathbb R^p$ ($p = 2$ ou $3$) est muni de sa structure d'espace affine euclidien et rapporté à un repère $(\mathcal O; \vec\imath, \vec\jmath)$ — ou $(\mathcal O; \vec\imath, \vec\jmath, \vec k)$ — ; $\mathbb R^n$ est muni de sa structure d'espace euclidien ($n = 1, 2, 3$).

</div>

### 1) Définitions

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Déf 1 — Champ de vecteurs</span>

On appelle **champ de vecteurs** (à $p$ composantes) une application :

$$
\overrightarrow{F} : \mathcal D \subset \mathbb R^n \longrightarrow \mathbb R^p, \qquad M \longmapsto \overrightarrow{F(M)}
$$

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Déf 2 — Champ scalaire</span>

On appelle **champ scalaire** une application :

$$
\mathcal D \subset \mathbb R^p \longrightarrow \mathbb R, \qquad M \longmapsto V(M)
$$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

On dira qu'un champ est de classe $C^k$ si, pour $p = 3$ : $(x,y,z) \mapsto (P(x,y,z), Q(x,y,z), R(x,y,z))$ est $C^k$, et si $(x,y,z) \mapsto V(x,y,z)$ est $C^k$ (champ scalaire).

</div>

### 2) Gradient

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition — Gradient</span>

Soit $f : \Omega \subset \mathbb R^p \to \mathbb R$ telle que $\mathrm df(a)$ soit une forme linéaire.

S'il existe $\overrightarrow{G} \in \mathbb R^p$ tel que, pour tout $x \in \mathbb R^p$ : $\mathrm df(a)(x) = (\overrightarrow{G} &#124; x)$,

ce vecteur s'appelle le **gradient de $f$ au point $a$**.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque — Expression en coordonnées</span>

Pour $p = 3$, avec $f : (x,y,z) \mapsto f(x,y,z)$ :

$$
\overrightarrow{\operatorname{grad} f}(a) = \begin{pmatrix} \dfrac{\partial f}{\partial x}(a) \\[1.5ex] \dfrac{\partial f}{\partial y}(a) \\[1.5ex] \dfrac{\partial f}{\partial z}(a) \end{pmatrix}
$$

- $\overrightarrow{\operatorname{grad} f}(a)$ est indépendant de la base choisie ;
- on considère $\overrightarrow{\operatorname{grad} f}$ comme un champ de vecteurs : $(x,y,z) \mapsto \overrightarrow{\operatorname{grad} f}(x,y,z)$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 1 — Linéarité</span>

$$
\overrightarrow{\operatorname{grad}(f \times g)}(a) = f(a)\, \overrightarrow{\operatorname{grad} g}(a) + \overrightarrow{\operatorname{grad} f}(a)\, g(a)
$$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété — Gradient et tangente</span>

Si $f$ est $C^1$ et

$$
\Gamma = \{(x,y) \mid f(x,y) = 0\}
$$

alors, pour $a \in \Gamma$ non critique, $\overrightarrow{\operatorname{grad} f}(a)$ est orthogonal à la tangente en $a$ à $\Gamma$ ; on dira qu'il est normal à $\Gamma$ en $a$.

Équation de la tangente $(\mathrm T)$ :

$$
(\mathrm T) : \dfrac{\partial f}{\partial x}(a)\,(x - x_0) + \dfrac{\partial f}{\partial y}(a)\,(y - y_0) = 0
$$

Si $f$ est $C^1$ et

$$
\Gamma = \{(x,y,z) \mid f(x,y,z) = 0\}
$$

alors, pour $a \in \Gamma$ non critique, $\overrightarrow{\operatorname{grad} f}(a)$ dirige la normale au plan tangent et est orthogonal à $\Gamma$ en $a$.

</div>

### 3) Divergence

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition — Divergence</span>

Si $\overrightarrow{F}$ est $C^1$ sur $\Omega \subset \mathbb R^p \to \mathbb R^p$, alors $\mathrm d\overrightarrow{F}(a) \in \mathcal L(\mathbb R^p, \mathbb R^p)$.

On appelle $\operatorname{div} \overrightarrow{F}(a)$ la trace de $\mathrm d\overrightarrow{F}(a)$.

Si $\overrightarrow{F}$ est considéré comme un champ de vecteurs, $\operatorname{div}(\overrightarrow{F})$ est un champ scalaire.

Expression en coordonnées cartésiennes, pour $p = 3$ :

$$
\overrightarrow{F} : \mathbb R^3 \to \mathbb R^3, \qquad (x,y,z) \mapsto \begin{pmatrix} P(x,y,z) \\ Q(x,y,z) \\ R(x,y,z) \end{pmatrix}
$$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Calcul de la matrice jacobienne</span>

$$
\mathrm d\overrightarrow{F}(a)(h) = \begin{cases} \dfrac{\partial P}{\partial x}(a)\, h_1 + \dfrac{\partial P}{\partial y}(a)\, h_2 + \dfrac{\partial P}{\partial z}(a)\, h_3 \\[2ex] \dfrac{\partial Q}{\partial x}(a)\, h_1 + \dfrac{\partial Q}{\partial y}(a)\, h_2 + \dfrac{\partial Q}{\partial z}(a)\, h_3 \\[2ex] \dfrac{\partial R}{\partial x}(a)\, h_1 + \dfrac{\partial R}{\partial y}(a)\, h_2 + \dfrac{\partial R}{\partial z}(a)\, h_3 \end{cases}
$$

$$
\mathcal M\bigl(\mathrm d\overrightarrow{F}(a)\bigr) = \begin{pmatrix} \dfrac{\partial P}{\partial x} & \dfrac{\partial P}{\partial y} & \dfrac{\partial P}{\partial z} \\[2ex] \dfrac{\partial Q}{\partial x} & \dfrac{\partial Q}{\partial y} & \dfrac{\partial Q}{\partial z} \\[2ex] \dfrac{\partial R}{\partial x} & \dfrac{\partial R}{\partial y} & \dfrac{\partial R}{\partial z} \end{pmatrix} = \operatorname{Jac}(\overrightarrow{F})(a)
$$

$$
\operatorname{div}(\overrightarrow{F})(a) = \dfrac{\partial P}{\partial x}(a) + \dfrac{\partial Q}{\partial y}(a) + \dfrac{\partial R}{\partial z}(a)
$$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 1 — Linéarité</span>

$$
\operatorname{div}(\overrightarrow{F} + \lambda \overrightarrow{G}) = \operatorname{div} \overrightarrow{F} + \lambda \operatorname{div} \overrightarrow{G}
$$

</div>

### 4) Rotationnel

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition — Rotationnel</span>

Dans une base $(\vec\imath, \vec\jmath, \vec k)$ de $\mathbb R^3$, pour $\overrightarrow{F} : \Omega \subset \mathbb R^3 \to \mathbb R^3$, $(x,y,z) \mapsto \overrightarrow{F}(x,y,z)$, on a, pour tout $M \in \Omega$ :

$$
\overrightarrow{\operatorname{rot} F}(M) = \vec\imath \wedge \dfrac{\partial \overrightarrow{F}}{\partial x}(M) + \vec\jmath \wedge \dfrac{\partial \overrightarrow{F}}{\partial y}(M) + \vec k \wedge \dfrac{\partial \overrightarrow{F}}{\partial z}(M)
$$

On vérifie que ceci est indépendant du choix de la base ; en coordonnées cartésiennes :

$$
\overrightarrow{\operatorname{rot} F}(M) = \begin{pmatrix} \dfrac{\partial R}{\partial y} - \dfrac{\partial Q}{\partial z} \\[1.5ex] \dfrac{\partial P}{\partial z} - \dfrac{\partial R}{\partial x} \\[1.5ex] \dfrac{\partial Q}{\partial x} - \dfrac{\partial P}{\partial y} \end{pmatrix}
$$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Soit $V$ un champ scalaire $C^2$ :

$$
\overrightarrow{\operatorname{rot}(\operatorname{grad} V)} = \vec 0
$$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$$
\operatorname{grad} V = \begin{pmatrix} \dfrac{\partial V}{\partial x} \\[1.5ex] \dfrac{\partial V}{\partial y} \\[1.5ex] \dfrac{\partial V}{\partial z} \end{pmatrix} \qquad \overrightarrow{\operatorname{rot} F} = \begin{pmatrix} \dfrac{\partial R}{\partial y} - \dfrac{\partial Q}{\partial z} \\[1.5ex] \dfrac{\partial P}{\partial z} - \dfrac{\partial R}{\partial x} \\[1.5ex] \dfrac{\partial Q}{\partial x} - \dfrac{\partial P}{\partial y} \end{pmatrix}
$$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

Si $V$ est $C^2$, alors $\overrightarrow{\operatorname{grad} V}$ est $C^1$, donc $\overrightarrow{\operatorname{rot} \operatorname{grad} V}$ existe et a pour composantes :

$$
\dfrac{\partial}{\partial y}\left(\dfrac{\partial V}{\partial z}\right) - \dfrac{\partial}{\partial z}\left(\dfrac{\partial V}{\partial y}\right) = 0
$$

D'après Schwarz, $\overrightarrow{\operatorname{rot} \operatorname{grad} V} = \vec 0$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Pour $\overrightarrow{F}$ de classe $C^2$ :

$$
\operatorname{div}(\overrightarrow{\operatorname{rot} F}) = 0
$$

(démonstration : avec Schwarz)

</div>

### 5) Laplacien

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition — Laplacien</span>

$$
\Delta f = \dfrac{\partial^2 f}{\partial x^2} + \dfrac{\partial^2 f}{\partial y^2} + \dfrac{\partial^2 f}{\partial z^2}
$$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 1</span>

$$
\Delta V = \operatorname{div}(\overrightarrow{\operatorname{grad} V})
$$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

$$
\overrightarrow{\operatorname{rot} \operatorname{rot} F} = -\Delta \overrightarrow{F} + \overrightarrow{\operatorname{grad} \operatorname{div} \overrightarrow{F}}
$$

</div>

### 6) Champ de gradient

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition — Champ de gradient</span>

Soit $\overrightarrow{F}$ un champ de vecteurs $C^0$ ; on dit que $\overrightarrow{F}$ est un **champ de gradient** si $\overrightarrow{F}$ dérive d'un potentiel $V$ :

$$
\overrightarrow{F} = \overrightarrow{\operatorname{grad} V}
$$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Si $\overrightarrow{F}$ est un champ $C^1$ et $\overrightarrow{F}$ dérive d'un potentiel $V$, alors $V$ est $C^2$ et :

$$
\overrightarrow{\operatorname{rot}(\overrightarrow{F})} = \vec 0
$$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Réciproque</span>

Si $\overrightarrow{F}$ est un champ $C^1$ sur un ouvert étoilé tel que $\overrightarrow{\operatorname{rot} \overrightarrow{F}} = \vec 0$, alors $\overrightarrow{F}$ dérive d'un potentiel.

D'où : $\overrightarrow{\operatorname{rot} F} = \vec 0$, $\overrightarrow{F}$ est exacte et $\omega = \mathrm dV$, avec

$$
\overrightarrow{F} = \begin{pmatrix} P \\ Q \\ R \end{pmatrix}, \qquad P = \dfrac{\partial V}{\partial x}, \quad Q = \dfrac{\partial V}{\partial y}, \quad R = \dfrac{\partial V}{\partial z}, \qquad \overrightarrow{F} = \overrightarrow{\operatorname{grad} V}
$$

</div>

### 7) Champ de rotationnel

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition — Champ de rotationnel</span>

On dira que $\overrightarrow{F}$ est un **champ de rotationnel** si $\overrightarrow{F}$ dérive d'un champ de vecteurs $\overrightarrow{W}$ :

$$
\overrightarrow{F} = \overrightarrow{\operatorname{rot} W}
$$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Si $\overrightarrow{F}$ dérive d'un champ $\overrightarrow{W}$, alors :

$$
\operatorname{div} \overrightarrow{F} = 0
$$

</div>

### 8) Circulation d'un champ

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition — Circulation d'un champ</span>

Si $\gamma$ est un arc $C^1$ par morceaux, de support $\Gamma$ orienté, et si $\overrightarrow{F}$ est un champ de vecteurs $C^0$ (avec $p = 3$) :

$$
\overrightarrow{F} = \begin{pmatrix} P \\ Q \\ R \end{pmatrix}
$$

La **circulation** de $\overrightarrow{F}$ sur $\Gamma$ est l'intégrale curviligne :

$$
\int_{\Gamma} P\, \mathrm dx + Q\, \mathrm dy + R\, \mathrm dz
$$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Application</span>

La circulation d'un champ ne dépend pas du chemin suivi ; si le contour est fermé, la circulation est nulle.

</div>

## Feuille d'exercices n° 31 — Calcul différentiel

<ol class="enonces">

<li>Étudier la continuité de $f$, l'existence des dérivées partielles et leur continuité pour $f$ définie par :
<ol type="a">
<li>

$f(x,y) = \begin{cases} \dfrac{x \sin y - y \sin x}{x^2 + y^2} & \text{si } (x,y) \neq (0,0) \\ 0 & \text{si } (x,y) = (0,0) \end{cases}$

</li>
<li>

$f(x,y) = \begin{cases} e^{\frac{1}{x^2+y^2-1}} & \text{si } x^2 + y^2 < 1 \\ 0 & \text{si } x^2 + y^2 \geq 1 \end{cases}$

</li>
<li>

$f(x,y) = \begin{cases} (x^2 + y^2)^x & \text{si } (x,y) \neq (0,0) \\ 1 & \text{si } (x,y) = (0,0) \end{cases}$

</li>
<li>$f(x,y) = x^2$ si $\lvert x \rvert > \lvert y \rvert$ ; $f(x,y) = y^2$ si $\lvert x \rvert \leq \lvert y \rvert$.</li>
</ol>
</li>

<li>(Suite ex 8 feuille 29) Soit $g$ une application $C^2$ de $\mathbb R$ dans $\mathbb R$ et

$f(x,y) = \begin{cases} \dfrac{g(x) - g(y)}{x - y} & \text{si } x \neq y \\ g'(x) & \text{si } x = y \end{cases}$

Montrer que $f$ est $C^1$ sur $\mathbb R^2$.

</li>

<li>Trouver les extrema sur $\mathbb R^2$ des fonctions suivantes :
<ol type="a">
<li>$f(x,y) = x^4 + y^4 - 4xy$</li>
<li>$f(x,y) = (x-y)^2 + (x+y)^3$</li>
<li>$f(x,y) = (x-y)e^{xy}$</li>
</ol>
</li>

<li>La fonction suivante est-elle continue sur $\mathbb R^2$ ? $C^1$ sur $\mathbb R^2$ ? $C^2$ sur $\mathbb R^2$ ?

$f(x,y) = \begin{cases} \dfrac{xy(x^2 - y^2)}{x^2 + y^2} & \text{si } (x,y) \neq (0,0) \\ 0 & \text{si } (x,y) = (0,0) \end{cases}$

</li>

<li>Résoudre les équations aux différentielles partielles suivantes :
<ol type="a">
<li>$2\dfrac{\partial f}{\partial x} - \dfrac{\partial f}{\partial y} = 0$ (effectuer le changement de variables $u = x + y$, $v = x + 2y$)</li>
<li>$y\dfrac{\partial f}{\partial x} - x\dfrac{\partial f}{\partial y} = 0$ (effectuer le changement de variables en polaires sur $\mathbb R^2 \setminus &#92;&#123;(0,0)&#92;&#125;$)</li>
</ol>
</li>

<li>Montrer que la relation $1 - y e^x + x e^y = 0$ définit implicitement $y$ en fonction de $x$ au voisinage du point $(0,1)$ et déterminer un DL d'ordre 3 au voisinage de 0 de la fonction implicite.</li>

<li>Chercher les solutions $C^2$ de l'équation sur $\mathbb R^{\ast} \times \mathbb R$ de

$x^2 \dfrac{\partial^2 f}{\partial x^2} + 2xy \dfrac{\partial^2 f}{\partial x \partial y} + y^2 \dfrac{\partial^2 f}{\partial y^2} = 0$

(On pourra poser $u = x$ et $v = y/x$.)

</li>

<li>Soit $f : \mathbb R^3 \to \mathbb R$ de classe $C^2$. Calculer le laplacien de $f$, $\Delta f = \dfrac{\partial^2 f}{\partial x^2} + \dfrac{\partial^2 f}{\partial y^2} + \dfrac{\partial^2 f}{\partial z^2}$, en coordonnées cylindriques.</li>

<li>Montrer que la forme différentielle $\omega$ est exacte (sur un domaine à préciser) et résoudre alors $\mathrm df = \omega$ dans les cas suivants :
<ol type="a">
<li>

$\omega = \dfrac{xy - 2x^2 - 1}{\sqrt{x^2+1}}&#92;&#44; \mathrm dx + \sqrt{x^2+1}&#92;&#44; \mathrm dy$

</li>
<li>

$\omega = \operatorname{Arctan}\left(\dfrac{y}{x}\right) \mathrm dx + \ln\left(\sqrt{x^2+y^2}\right) \mathrm dy$

</li>
</ol>
</li>

<li>Soit $\omega = x^2 \mathrm dy + y^2 \mathrm dx$. Trouver une fonction $\phi$ de $\mathbb R$ dans $\mathbb R$ telle que $\phi(x+y)\omega$ soit exacte. Intégrer alors cette différentielle.</li>

</ol>

<ol class="enonces" start="11">

<li>Soit le champ de vecteurs

$\overrightarrow{f}(M) = \begin{cases} P = \dfrac{x^3 - 3xy^2}{(x^2+y^2)^n} \\[2ex] Q = \dfrac{3xy^2 - y^3}{(x^2+y^2)^n} \end{cases}$

Trouver $n$ pour que ce champ dérive d'un potentiel scalaire. Étudier les équipotentielles (courbes de potentiel constant) en polaires.</li>

<li>À $\varphi$ fonction de $\mathbb R$ dans $\mathbb R$, on associe le champ de vecteurs

$\overrightarrow{f}(M) = \begin{cases} P = (1+x^2)\varphi(x) \\ Q = 2xy&#92;&#44;\varphi(x) \\ R = -3z \end{cases}$

<ol type="a">
<li>Trouver une fonction $\varphi$ telle que $\varphi(0) = 0$ et telle que le champ de vecteurs associé dérive d'un potentiel vecteur $\overrightarrow{W}$.</li>
<li>Déterminer $\overrightarrow{W}$ pour que sa troisième composante soit nulle et calculer alors sa circulation le long du cercle d'équations

$C = \begin{cases} x^2 + y^2 = 1 \\ z = 1 \end{cases}$

orienté dans le sens trigonométrique.</li>
</ol>
</li>

<li>Trouver les cercles du plan le long desquels l'intégrale curviligne de $\omega = x^2 \mathrm dy + y^2 \mathrm dx$ est nulle.</li>

</ol>

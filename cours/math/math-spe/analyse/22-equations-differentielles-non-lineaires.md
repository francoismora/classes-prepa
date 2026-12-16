---
layout: chapitre
title: "Équations différentielles non linéaires"
numero: 22
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Spé"
niveau_slug: "math-spe"
partie: "Analyse"
source: "Math/Math Spé/Analyse/22 Equations différentielles non linéaires"
pages: 12
---

## I. Généralités — problème de Cauchy — théorème de Cauchy-Lipschitz

Générales — pb de Cauchy — Thm Cauchy-Lipschitz.

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Solution d'une équation différentielle d'ordre $n$</span>

Soit $U \subset \mathbb{R}^n$, $F : U \to \mathbb{R}$ : on appelle **solution de l'éq diff** $F(t,y,\ldots,y^{(n)}) = 0$ tout couple $(I,\varphi)$ où $I$ est un intervalle de $\mathbb{R}$ (non réduit à un point), $\varphi : I \to \mathbb{R}^n$ fonction dérivable $n$ fois telle que $\forall t \in I$, $(t,\varphi(t),\ldots,\varphi^{(n)}(t)) \in U$ et $F(t,\varphi(t),\ldots,\varphi^{(n)}(t)) = 0$.

($n$ caractérise l'ordre de l'éq.)

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Cas particulier : forme résolue</span>

Lorsque $F(t,y,\ldots,y^{(n)}) = y^{(n)} - f(t,y,\ldots,y^{(n-1)})$, on dit que l'éq est sous **forme résolue**.

On s'intéressera aux éq diff du 1er ou 2nd ordre avec leur forme résolue (i.e. $y' = f(t,y)$ ou $y'' = f(t,y,y')$).

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Problème de Cauchy</span>

Problème de Cauchy associé à l'éq $y' = f(t,y)$ où $f : U \to \mathbb{R}^n$ : c'est la recherche de solutions de l'éq $(E)$ telles que

$$
\begin{cases}
\varphi(t_0) = y_0 \\
\forall t \in I,\ \varphi'(t) = f(t,\varphi(t))
\end{cases}
$$

$(t_0,y_0)$ : **condition initiale**.

<span class="trnote" data-type="corrigé" data-page="001" data-note="le scan (001recto) écrit le cas d'ordre 2 : φ(t₀)=y₀, φ′(t₀)=y₀′, φ″(t₀)=f(t,φ,φ′)">De même (ordre $2$) :</span>

$$
\begin{cases}
\varphi(t_0) = y_0 \\
\varphi'(t_0) = y_0' \\
\varphi''(t_0) = f(t_0, \varphi(t_0), \varphi'(t_0))
\end{cases}
$$

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Solution maximale</span>

Soit l'éq diff $y' = f(t,y)$ (ou $y'' = f(t,y,y')$) : on appelle **solution maximale** de l'éq toute sol $(I,\varphi)$ ne pouvant être prolongée à un intervalle $J$ contenant strictement $I$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

Cela revient à dire que si $(J,\psi)$ est une solution de $y' = f(t,y)$ avec $J \supset I$ et $\psi&#95;&#124;I = \varphi$ alors $I = J$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Cauchy-Lipschitz (éq diff du 1er ordre)</span>

$U$ ouvert de $\mathbb{R}^n$, $f : U \to \mathbb{R}^n$ de classe $C^1$ sur $U$, $(t_0,y_0) \in U$ : alors il existe une **solution maximale unique** $(I,\varphi)$ du problème de Cauchy en $(t_0,y_0)$, et $I$ est un intervalle ouvert contenant $t_0$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

(1) lorsque $f(t,u) = a(t)u + b(t)$ avec $a$ et $b$ continues, $f : A\times B \to \mathbb{R}$, $(t,u)\mapsto f(t,u)$ : éq linéaire ;

(2) $f : A\times B \to \mathbb{R}$ avec $A$ et $B$ deux ouverts de $\mathbb{R}$, $f$ de classe $C^1$ sur $A\times B$ ; $y' = f(t,y)$ où $(t_0,y_0)\in A\times B$, $y(t_0) = y_0$, admet une solution maximale unique sur un intervalle ouvert $I \subset A$ ;

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple : recherche de solutions maximales de $y' = y^2$</span>

$f : \mathbb{R}^2 \to \mathbb{R}$, $(t,u)\mapsto f(t,u) = u^2$, est $C^1$ sur $\mathbb{R}^2$.

D'après (2), pour $(t_0,y_0)\in\mathbb{R}^2$, d'après Cauchy-Lipschitz il existe une solution maximale unique $y$, définie sur $I$ intervalle ouvert maximal contenant $t_0$, avec $y(t_0) = y_0$.

L'éq $y' = y^2$ admet une solution maximale $y \equiv 0$ sur $\mathbb{R}$.

A-t-on d'autres solutions maximales sur $\mathbb{R}$ ? Supposons qu'il existe une solution non nulle $y$ de $y' = y^2$ : $\exists x_0\in\mathbb{R}$, $y(x_0)\neq 0$.

Alors $y$ est non nulle en tout point : si $\exists x_1$ tel que $y(x_1) = 0$, le problème de Cauchy $z' = z^2$, $z(x_1) = 0$ admet $z \equiv 0$ pour solution, d'où par unicité $y \equiv 0$, absurde.

Donc $y' = y^2$ donne $\frac{y'}{y^2} = 1$ (sur $\mathbb{R}$), d'où $\exists a\in\mathbb{R}$, $\forall x\in\mathbb{R}$, $-\frac{1}{y(x)} = x - a$, c'est-à-dire $y(x) = \frac{1}{a-x}$ : absurde car $y$ n'est pas définie en $a$.

Donc la seule solution maximale sur $\mathbb{R}$ est $0$.

Si $y$ est une solution maximale sur $I$ intervalle ouvert et si $y(x_0)\neq 0$, alors $y(x)\neq 0$ pour tout $x\in I$ ; dès lors $\forall x\in I$, $y(x) = \frac{1}{a-x}$ avec $a\in\mathbb{R}$ ; on a trouvé une solution max sur $]-\infty,a[$ et $]a,+\infty[$ : deux solutions maximales sont disjointes.

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple : $y' = y^2 + y + 1$ — recherche de solutions maximales</span>

$f : (t,u)\mapsto u^2+u+1$ est $C^1$.

**Analyse** : supposons $y$ solution maximale sur $I$ intervalle ouvert.

On a $\frac{y'}{y^2+y+1} = 1$ (car $y^2+y+1\neq 0$)

$\Leftrightarrow\ \frac{4}{3}\frac{y'}{1+\left(\frac{2}{\sqrt3}y+\frac{1}{\sqrt3}\right)^2} = 1$

$\Leftrightarrow\ \frac{2}{\sqrt3}\left(\operatorname{Arctan}\left(\frac{2}{\sqrt3}y+\frac{1}{\sqrt3}\right)\right)' = 1$

$\Leftrightarrow\ \operatorname{Arctan}\left(\frac{2}{\sqrt3}y+\frac{1}{\sqrt3}\right) = \frac{\sqrt3}{2}(t+a)$

Comme $\operatorname{Arctan} z \in ]-\frac{\pi}{2},\frac{\pi}{2}[$, il faut $\frac{\sqrt3}{2}(t+a)\in]-\frac{\pi}{2},\frac{\pi}{2}[$, donc $t\in]-a-\frac{\pi}{\sqrt3},-a+\frac{\pi}{\sqrt3}[$.

</div>

(suite de l'exemple précédent) La longueur de l'intervalle est $\frac{2\pi}{\sqrt3}$ (la solution max existe bien).

**Synthèse** : on va construire une solution sur $]b,c[$. On se ramène aux notations de l'analyse : on prend $b = a - \frac{\pi}{\sqrt3}$ et $c = a + \frac{\pi}{\sqrt3}$.

Changement de variable : $x \mapsto \frac{\sqrt3}{2}\tan\left(\frac{\sqrt3}{2}(x-a)\right) - \frac{1}{2}$.

Pour chaque $a\in\mathbb{R}$, $I_a = ]b,c[$ avec

$$
\begin{cases}
c = b + \frac{2\pi}{\sqrt3} \\
b = a - \frac{\pi}{\sqrt3}
\end{cases}
$$

et $x\mapsto \frac{\sqrt3}{2}\tan\left(\frac{\sqrt3}{2}(x-a)\right)-\frac12$ est solution sur $I_a$.

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple : $y' = \operatorname{ch}(x+y)$</span>

$1 + y' = \operatorname{ch}(x+y) + 1 = 2\operatorname{ch}^2\left(\frac{x+y}{2}\right)$

d'où $\frac{1+y'}{\operatorname{ch}^2\left(\frac{x+y}{2}\right)} = 2$, soit <span class="trnote" data-type="inferé" data-page="002" data-note="ligne « (th((x+y)/2))′ = 1 » partiellement lisible">$\left(\operatorname{th}\frac{x+y}{2}\right)' = 1$</span>.

Donc $\frac{x+y}{2}\in]-1,1[$, $x+y\in]-2,2[$.

**Analyse** : $f : (t,u)\mapsto \operatorname{ch}(t+u)$ est continue.

On fait intervenir la fonction $z : x\mapsto x+y(x)$ : $z(x) = x+y(x)$, $z' = 1+\operatorname{ch} z(x) = 2\operatorname{ch}^2\frac{z}{2}$

$\Rightarrow\ \forall x\in I,\ \frac{z'}{2\operatorname{ch}^2\frac{z}{2}} = 1$

Donc $\exists a\in\mathbb{R}$, $\forall x\in I$, $\operatorname{th}\frac{z(x)}{2} = x - a$.

**Synthèse** : $I = ]b,c[$, $b = a-1$, $c = b+2$ ; $x \mapsto y = 2\operatorname{Argth}(x-a) - x$ est solution.

Ce sont les solutions.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Cauchy-Lipschitz d'ordre 2</span>

$U$ ouvert de $\mathbb{R}^n$, $f : U \to \mathbb{R}^n$ de classe $C^1$, $(t_0,y_0,y_0') \in U$ : alors il existe une **solution maximale unique** $(I,\varphi)$ du problème de Cauchy

$$
\begin{cases}
y'' = f(t,y,y') \\
y(t_0) = y_0 \\
y'(t_0) = y_0'
\end{cases}
$$

et $I$ est un intervalle ouvert contenant $t_0$.

</div>

## II. Changement de variable pour une éq d'ordre 1

(1) Équation : $y' = f(t,y)$ avec $f \in C^1(U,\mathbb{R})$.

On suppose qu'on a une solution $(I,\varphi)$ où $I$ est un intervalle ouvert : $\forall t\in I$, $(t,\varphi(t))\in U$ et $\varphi'(t) = f(t,\varphi(t))$.

Soit $\Theta : I \to J$ un $C^1$-difféomorphisme de $I$ sur $J$ : $u \mapsto t = \Theta(u) \mapsto \varphi(t) = \varphi(\Theta(u))$.

Pour $w = \varphi\circ\Theta$ : $\forall u\in J$, $w(u) = \varphi(\Theta(u))$, $w'(u) = \Theta'(u)(\varphi'\circ\Theta)(u) = \Theta'(u) f(\Theta(u), w(u))$.

Alors $w$ est solution de

$$
\frac{dy}{du} = \Theta'(u)\, f(\Theta(u), y) \quad (2)
$$

On dit que (2) se déduit de (1) par changement de variable « $t = \Theta(u)$ ».

(2) Équation de 2ème ordre : $y'' = f(t,y,y')$.

Posons (chgt de (1)) $\Theta : u\mapsto t = \Theta(u)$ sur $I$, $w = \varphi\circ\Theta$ :

$w' = \Theta'(\varphi'\circ\Theta)$, $w'' = \Theta''(\varphi'\circ\Theta) + (\Theta')^2(\varphi''\circ\Theta)$

$\forall u$ : $w''(u) = \Theta''(u)\frac{w'(u)}{\Theta'(u)} + \Theta'(u)^2 f\left(\Theta(u), w(u), \frac{w'(u)}{\Theta'(u)}\right)$

car $\Theta$ est un $C^1$-diff de $J$ sur $I$, donc $\Theta' \neq 0$ $\forall u$.

D'où :

$$
y'' = \frac{\Theta''(u)}{\Theta'(u)}\, y'(u) + \Theta'(u)^2\, f\left(\Theta(u), y(u), \frac{y'(u)}{\Theta'(u)}\right)
$$

## III. Algorithme d'Euler pour une éq du 1er ordre

On donne

$$
\begin{cases}
y' = f(t,y) \\
y(t_0) = \alpha
\end{cases}
$$

et on suppose qu'on a une solution sur $[t_0, t_0+T]$.

Soit $t_0 < t_1 < \ldots < t_N = t_0 + T$.

On cherche des valeurs approchées de $y(t_0), \ldots, y(t_N)$.

$n$ fixé, $n \in \llbracket 0, N\rrbracket$.

$y' = f(t,y)$ donne par intégration : $y(t&#95;{n+1}) - y(t_n) = \int&#95;{t_n}^{t&#95;{n+1}} f(t,y(t))&#92;&#44;dt$.

On approxime l'intégrale avec la méthode des rectangles : on prend $\int&#95;{t_n}^{t&#95;{n+1}} f(t,y(t))&#92;&#44;dt \approx (t&#95;{n+1}-t_n) f(t_n, y(t_n))$.

On obtient l'algorithme : $\forall n$, $y&#95;{n+1} = y_n + (t&#95;{n+1}-t_n) f(t_n,y_n)$, et $y_0 = \alpha$.

**Interprétation géométrique** : si $y_i$ est une valeur approchée de $y(t_i)$, la droite passant par $(t_0,y_0)$ et de pente $f(t_0,y_0)$ a pour équation $Y - y_0 = f(t_0,y_0)(X-t_0)$.

## IV. Éq diff associée à une forme diff exacte

$\Omega$ ouvert de $\mathbb{R}^2$ ; $A, B : \Omega \to \mathbb{R}$, $(t,y)\mapsto A(t,y)$ et $(t,y)\mapsto B(t,y)$, continues.

On appelle **solution de l'éq** $A&#92;&#44;dt + B&#92;&#44;dx = 0$ tout couple $(I,\varphi)$ où $I$ est un intervalle de $\mathbb{R}$ (non vide, non réduit à un point), $\varphi : I \to \mathbb{R}$ dérivable telle que $\forall t$, $(t,\varphi(t))\in\Omega$ et $A(t,\varphi(t)) + B(t,\varphi(t))\varphi'(t) = 0$.

L'éq diff $A(t,x) + B(t,x)x' = 0$ est dite **associée** à la forme diff $\omega = A&#92;&#44;dt + B&#92;&#44;dx$.

On se place dans le cas où $\omega$ est exacte sur $\Omega$, i.e. $\exists F$ de classe $C^1$ sur $\Omega$ telle que $dF = \omega$ : alors $\frac{\partial F}{\partial t} = A$ et $\frac{\partial F}{\partial x} = B$.

On a $\frac{\partial F}{\partial t} + \frac{\partial F}{\partial x}\varphi' = 0$, i.e. $\frac{d}{dt}F(t,\varphi(t)) = 0$, donc $F(t,\varphi(t)) = \text{cte}$.

Les solutions sont en général obtenues implicitement par $F(t,\varphi(t)) = \text{cte}$.

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Existence et unicité (forme exacte)</span>

$\Omega$ ouvert de $\mathbb{R}^2$ ; $A, B \in C^1(\Omega,\mathbb{R})$ ; $(t_0,x_0)\in\Omega$ ; $\omega = A&#92;&#44;dt + B&#92;&#44;dx$ exacte.

1) si $B(t_0,x_0)\neq 0$, alors il existe un intervalle ouvert $I$ contenant $t_0$ et une seule application $\varphi : I \to \mathbb{R}$ dérivable telle que $\forall t\in I$, $(t,\varphi(t))\in\Omega$ et $A(t,\varphi(t)) + B(t,\varphi(t))\varphi'(t) = 0$, avec $\varphi(t_0) = x_0$ ;

2) si $\forall (t,x)\in\Omega$, $B(t,x)\neq 0$, et si $\varphi_1$ et $\varphi_2$ sont deux applications solutions définies respectivement sur $I_1$ et $I_2$, intervalles ouverts contenant $t_0$, avec $\varphi_1(t_0) = \varphi_2(t_0)$, alors $\varphi_1 = \varphi_2$ sur $I_1\cap I_2$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

1) $\Phi(t,x) = \int&#95;{t_0}^{t} A(s,x)&#92;&#44;ds + \int&#95;{x_0}^{x} B(t_0,s)&#92;&#44;ds$

où $\frac{\partial\Phi}{\partial t} = A$, $\frac{\partial\Phi}{\partial x} = B$, $\Phi(t_0,x_0) = 0$.

On applique le théorème des fonctions implicites à $\Phi$ en $(t_0,x_0)$ : il existe un intervalle ouvert contenant $t_0$ et une seule application $\varphi$ dérivable, $\varphi : I \to \mathbb{R}$, telle que $\forall t\in I$, $\Phi(t,\varphi(t)) = 0$, $\varphi(t_0) = x_0$, et

$$
\varphi'(t_0) = -\frac{\frac{\partial\Phi}{\partial t}(t_0,x_0)}{\frac{\partial\Phi}{\partial x}(t_0,x_0)}
$$

i.e. $A + B\varphi' = 0$.

2) On applique 1) à $(t_0,z)$ où $z = \varphi_1(t_0) = \varphi_2(t_0)$ : $B(t_0,z)\neq 0$. <span class="trnote" data-type="inferé" data-page="003" data-note="passage partiellement lisible : l'ensemble où φ₁ = φ₂ est un ouvert-fermé de I₁∩I₂">L'ensemble des $t\in I_1\cap I_2$ tels que $\varphi_1(t)=\varphi_2(t)$ est un ouvert-fermé de $I_1\cap I_2$</span>, connexe contenant $t_0$ ; donc $\varphi_1(t) = \varphi_2(t)$ pour tout $t\in I_1\cap I_2$.

</div>

## V. Équations à variables séparées — courbes intégrales

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Équations à variables séparées</span>

On se donne $A : I \to \mathbb{R}$, $B : J \to \mathbb{R}$ continues. On appelle $A(t)&#92;&#44;dt + B(x)&#92;&#44;dx = 0$ **éq à variables séparées**. C'est un cas particulier.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Solutions d'une éq à variables séparées</span>

On appelle **solution de cette éq diff** tout couple $(I,\varphi)$ où $A(t) + B(\varphi(t))\varphi'(t) = 0$ et la forme diff $\omega = A&#92;&#44;dt + B&#92;&#44;dx$ est exacte.

Alors les solutions sont obtenues de manière implicite par

$$
\int_{t_0}^{t} A(u)\,du + \int_{x_0}^{x} B(u)\,du = 0
$$

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Courbe intégrale de $F(x,y,y') = 0$</span>

On appelle **courbe intégrale** de $F(x,y,y') = 0$ tout arc paramétrique $i \to \mathbb{R}^2$, $t \mapsto (X(t),Y(t))$ tel que $X \in C^1$ et $\forall t$, $X'(t) \neq 0$ et $F\left(X(t), Y(t), \frac{Y'(t)}{X'(t)}\right) = 0$.

</div>

Lien entre une solution et une courbe intégrale de $F(x,y,y') = 0$ :

(1) si $x \mapsto y(x)$ (définie sur $K \subset \mathbb{R}$) est une solution de $F(x,y,y') = 0$, alors $t \mapsto (X(t),Y(t)) = (t, y(t))$ est une courbe intégrale de $F(x,y,y') = 0$ ;

(2) réciproquement, obtention d'une solution à partir d'une courbe intégrale $t \mapsto (X(t),Y(t))$. Comme $\forall t\in I$, $X'(t)\neq 0$, $X$ réalise un $C^1$-difféomorphisme de $I$ sur $J = X(I)$. On pose $X(t) = x$, $t = X^{-1}(x)$, $Y(t) = Y(X^{-1}(x)) = y(x)$ : $y$ est ainsi définie ; alors $y$ est solution de l'éq $F(x,y,y') = 0$ car $y'(x) = \frac{Y'(t)}{X'(t)}$.

## VI. Équation homogène du 1er ordre

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Équation homogène</span>

On dit que l'équation $F(x,y,y') = 0$ est **homogène** si elle est homogène de degré $r$ par rapport aux deux variables $x$ et $y$, c'est-à-dire si :

$$
\forall \lambda \in \mathbb{R}^*,\quad F(\lambda x, \lambda y, u) = \lambda^r F(x,y,u)
$$

En prenant $\lambda = \dfrac{1}{x}$, on obtient :

$$
F(x,y,y') = 0 \Leftrightarrow F\left(1, \frac{y}{x}, \frac{y'}{x}\right) = 0
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Réduction à une équation à variables séparées</span>

On introduit $G = F(1,u,v)$ ; on est alors ramené à $G\left(\frac{y}{x}, \frac{y'}{x}\right) = 0$. Lorsque $y' = \varphi\left(\frac{y}{x}\right)$, on dit que l'équation homogène est **sous forme réduite**.

En posant $y = u(x)x$, on a $\varphi(u) = y' = u'x + ux$, d'où $u'x = \varphi(u) - u$ : on est ramené à une équation à variables séparées,

$$
x\,du = (\varphi(u) - u)\,dx
$$

ou encore, sur tout intervalle $I$ où $\varphi(u) - u$ ne s'annule pas :

$$
\frac{du}{\varphi(u) - u} = \frac{dx}{x}
$$

d'où, par intégration :

$$
\int_{u_0}^{u} \frac{dt}{\varphi(t) - t} = \int_{x_0}^{x} \frac{dt}{t}
$$

<span class="trnote" data-type="inferé" data-page="004" data-note="fin de page relue avec incertitude">Si $x_0 = 1$ et $y = ux_0$ avec $\varphi(u_0) = u_0$, alors $x \mapsto y(x) = ux_0$ est solution de $y' = \varphi\left(\frac{y}{x}\right)$. </span>Les seules solutions de la forme $y = \lambda x$ sont celles où $\lambda$ vérifie $\varphi(\lambda) = \lambda$.

</div>

## VII. Équation du 2nd ordre se ramenant à une équation du 1er ordre

a) $y'' = f(y')$.

b) $y'' = f(y, y')$ : équation incomplète.

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Équation incomplète du 2nd ordre</span>

On cherche des solutions $y$ sur des intervalles sur lesquels $y'$ ne s'annule pas. Alors $y$ induit un difféomorphisme de classe $C^1$ de $I$ sur $J = y(I)$ ; en notant $\varphi = y^{-1}$, on a $\varphi(y(x)) = x$, donc :

$$
\varphi'(y(x)) = \frac{1}{y'(x)}
$$

puis, en dérivant :

$$
\varphi''(y(x))\,y'(x) = -\frac{y''}{(y')^2}
$$

c'est-à-dire :

$$
y'' = -y'^3\,\varphi''(y) = -\frac{\varphi''(y)}{\varphi'(y)^3}
$$

L'équation $y'' = f(y, y')$ devient :

$$
-\frac{\varphi''(y)}{\varphi'(y)^3} = f\left(y, \frac{1}{\varphi'(y)}\right)
$$

Si on pose $u = \varphi'$, alors $u' = -u^3 f\left(y, \frac{1}{u}\right)$ : on dit que l'on prend $y$ pour variable et $y'$ pour paramètre.

$$
u' = -u^3\,f\left(y, \frac{1}{u}\right)
$$

</div>

## VIII. Trois types d'équations incomplètes du 1er ordre

$$
f(t,y) = 0,\qquad f(y,y') = 0
$$

Comment résoudre $f(y,y') = 0$ ?

**Technique** : on introduit la courbe

$$
\Gamma = \{(x,y) \in \mathbb{R}^2 \mid f(x,y) = 0\}
$$

On suppose que l'on sait paramétrer la courbe $\Gamma$ : $t \mapsto (u(t), v(t))$, avec $u, v \in C^1$.

Alors $\forall t \in I$ : $x = u(t)$, $dx = u'(t)dt$, $y = v(t)$, et

$$
y' = \frac{dy}{dx} = \frac{v'(t)}{u'(t)}
$$

On obtient une courbe intégrale :

$$
t \mapsto \left(u(t),\ \int_{t_0}^{t} \frac{v'(s)}{u'(s)}\,ds\right)
$$

Cela revient à faire le changement de variable $x = u(t)$, c'est-à-dire $t = \varphi(x)$ avec $\varphi = u^{-1}$ : on pose $\Psi = v \circ \varphi$, et $\Psi'(t) = v'(\varphi(t))\varphi'(t) = \dfrac{v'(t)}{u'(t)}$. D'où la résolution de $f(y,y') = 0$.

## IX. Exercices

<ol class="enonces">
<li>Résoudre $2xyy' = x^2 + y^2$ avec la condition initiale $y(1) = 2$.</li>
<li>Objectif : résoudre $y = &#124;y''&#124;$ (1) sur $\mathbb{R}$. 1) Si $\varphi$ est solution de (1) sur $\mathbb{R}$, on définit $f, g : \mathbb{R} \to \mathbb{R}$ par $f(x) = (\varphi(x) + \varphi'(x))e^{-x}$ et $g(x) = (\varphi(x) - \varphi'(x))e^{x}$ ; étudier les variations de $f$ et $g$ pour montrer que si $\varphi$ s'annule en un point $a$, alors $\varphi \equiv 0$. 2) Résoudre (1) sur $\mathbb{R}$.</li>
<li>Résoudre $x^2y'' + 2xy' - 2y = 0$ (1) sur $\mathbb{R}&#95;+^{&#42;}$, et montrer qu'il existe $k > 0$ tel que toute solution $y$ de (1) vérifie $\left&#124;\int_a^b y(t)dt\right&#124; \leq k\left(&#124;y(a)&#124; + \int_a^b &#124;y'(t)&#124;dt\right)$.</li>
<li>Résoudre $\varphi' = \sin\varphi$ sur $\mathbb{R}$, avec la condition initiale $\varphi(0) = \frac{3\pi}{2}$.</li>
<li>Objectif : résoudre $y'^2 = &#124;y&#124;$. Indication : montrer qu'une solution possède au moins une racine.</li>
</ol>

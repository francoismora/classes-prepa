---
layout: chapitre
title: "Enveloppes d'une famille de droites"
numero: 9
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Spé"
niveau_slug: "math-spe"
partie: "Analyse"
source: "Math/Math Spé/Analyse/09 Enveloppes d'une famille de droites"
pages: 4
---


## I. Position du problème

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Famille de droites dépendant d'un paramètre</span>

Soit $\Sigma$ un plan affine (de la pratique, euclidien) ; $i$ un intervalle de $\mathbb{R}$. Parmi les droites affines de $\Sigma$ : $F : i \to \mathcal{D}$, $t \mapsto F(t) = D&#95;t$ ; alors $(D&#95;t)&#95;{t\in i}$ est appelée **famille de droites dépendant d'un paramètre** (notation : $(D&#95;t)&#95;{t\in i}$).

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Enveloppe d'une famille de droites</span>

$(D&#95;t)&#95;{t\in i}$ étant une famille de droites dépendant d'un paramètre, on appelle **enveloppe** de la famille $(D&#95;t)&#95;{t\in i}$ tout arc paramétré $(f)$ vérifiant :

- $\forall t\in i$ ; $f(t) \in D&#95;t$ ;
- $\forall t\in i$ ; la tangente en $f(t)$ à $(f)$ est $D&#95;t$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Point caractéristique</span>

Si $(f)$ est une enveloppe de la famille $(D&#95;t)$, alors $\forall t\in i$, $f(t)$ est appelé le **point caractéristique** de $D&#95;t$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Interprétation</span>

Cela revient à se donner la famille de toutes les tangentes à une courbe.

</div>

## II. Recherche et unicité de l'enveloppe de $(D&#95;t)&#95;{t\in I}$

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Cadre et hypothèses</span>

$\Sigma$ plan affine, $\mathcal{R}(O;\vec{x},\vec{y})$ repère ; $(D&#95;t)&#95;{t\in I}$ famille de droites de $\Sigma$ :

$$
\forall t\in I,\quad D_t : u(t)x + v(t)y + w(t) = 0,\qquad (u(t),v(t)) \neq (0,0)
$$

avec <span class="trnote" data-type="corrigé" data-page="001recto" data-note="scan 001recto : « u,v,w ∈ C^h(I,R), h≥1 » (note en marge « h≥1 ») — exposant h, pas 1">$u, v, w \in C^h(I,\mathbb{R})$, $h \geq 1$</span>, et

$$
(H)\qquad \forall t\in I,\quad \begin{vmatrix} u(t) & v(t) \\ u'(t) & v'(t) \end{vmatrix} \neq 0
$$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Analyse : recherche de l'enveloppe</span>

Supposons qu'il existe $(f)$ enveloppe de $(D&#95;t)&#95;{t\in i}$ : $f : t \mapsto f(t) = (x(t), y(t))$.

Traduction de la définition :

- (1) $\forall t\in i$, $f(t)\in D&#95;t$ : $u(t)x(t) + v(t)y(t) + w(t) = 0$ ;
- (2) $\forall t\in i$, $f'(t)$ est un vecteur directeur de $D&#95;t$.

$\vec{D&#95;t}$ est la droite vectorielle associée à $D&#95;t$ : $u(t)x + v(t)y = 0$ ; (rappel : $ax + by = 0$ est de direction $\binom{-b}{a}$ ou $\binom{b}{-a}$).

D'où, en écrivant que $f'(t) = (x'(t), y'(t))$ est colinéaire à $\binom{-v(t)}{u(t)}$ :

$$
\begin{vmatrix} x'(t) & -v(t) \\ y'(t) & u(t) \end{vmatrix} = 0
$$

soit (2) : $u(t)x'(t) + v(t)y'(t) = 0$.

En dérivant (1) : $u'(t)x(t) + u(t)x'(t) + v'(t)y(t) + v(t)y'(t) + w'(t) = 0$.

Donc $\forall t\in I$ :

$$
\begin{cases}
(1)\quad u(t)x(t)+v(t)y(t)+w(t)=0 \\
u'(t)x(t)+v'(t)y(t)+w'(t)=0
\end{cases}
$$

Si $(f)$ est enveloppe de $(D&#95;t)&#95;{t\in i}$, alors $(f)$ est unique et $\forall t\in I$, $(x(t),y(t))$ est l'unique solution du système linéaire :

$$
(3)\qquad
\begin{cases}
u(t)X + v(t)Y + w(t) = 0 \\
u'(t)X + v'(t)Y + w'(t) = 0
\end{cases}
$$

Synthèse : $\forall t\in I$, $(x(t),y(t))$ unique solution de (3) ; on obtient ainsi $f : t \mapsto f(t) = (x(t), y(t))$.

Si $u,v,w \in C^h$ alors $(f)\in C^{h+1}$ ; $(f)\in C^\infty$ si $(f)$ est enveloppe de $(D&#95;t)&#95;{t\in i}$ ?

(4) $\forall t\in i$, $f(t)\in D&#95;t$, c'est-à-dire $u(t)x(t)+v(t)y(t)+w(t)=0$ (3).

On se place en $t&#95;0\in I$ (fixé une fois pour toutes) et on vérifie que la tangente en $f(t&#95;0)$ obtenue coïncide avec $D&#95;{t&#95;0}$ : soit $p\geq 1$ le plus petit entier tel que $f^{(p)}(t&#95;0)\neq 0$.

En dérivant (3) : $\forall t$, $u(t)x'(t) + v(t)y'(t) = 0$ ; d'où $u(t&#95;0)x'(t&#95;0) + v(t&#95;0)y'(t&#95;0) = 0$.

Si $f'(t&#95;0) = 0$ : en dérivant <span class="trnote" data-type="corrigé" data-page="001verso" data-note="scan 001verso : « on dérive (p−1) fois » (Leibniz sur u x′ + v y′ = 0), et non « p fois (3) »">$(p-1)$ fois l'équation $u(t)x'(t)+v(t)y'(t)=0$</span> et en utilisant à chaque étape que les dérivées d'ordre $< p$ de $f$ en $t&#95;0$ sont nulles, on obtient $u(t&#95;0) x^{(p)}(t&#95;0) + v(t&#95;0) y^{(p)}(t&#95;0) = 0$ : $f^{(p)}(t&#95;0)$ est un vecteur directeur de $D&#95;{t&#95;0}$, donc la tangente en $f(t&#95;0)$ est $D&#95;{t&#95;0}$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème (enveloppe d'une famille de droites)</span>

Soit $\Sigma$ un plan affine, $\mathcal{R}(O;\vec{x},\vec{y})$ un repère ; $(D&#95;t)&#95;{t\in I}$ une famille de droites de $\Sigma$ :

$$
\forall t\in I,\quad D_t : u(t)X + v(t)Y + w(t) = 0
$$

où <span class="trnote" data-type="corrigé" data-page="001verso" data-note="scan 001verso : le théorème reprend C^h(I,R) (cadre 001recto : C^h, h≥1)">$u, v, w \in C^h(I,\mathbb{R})$</span> et

$$
\forall t\in I,\quad (u(t),v(t)) \neq (0,0)\quad\text{et}\quad \begin{vmatrix} u(t) & v(t) \\ u'(t) & v'(t) \end{vmatrix} \neq 0
$$

1) Si $(f)$ est une enveloppe de la famille $(D&#95;t)$, alors $\forall t$, $(x(t),y(t))$ est solution de $(\ast)$ :

$$
(\ast)\qquad
\begin{cases}
u(t)X + v(t)Y + w(t) = 0 \\
u'(t)X + v'(t)Y + w'(t) = 0
\end{cases}
$$

2) Réciproque : si $\forall t$, $(x(t),y(t))$ est solution de $(\ast)$ et si $\forall t\in I$, $\exists p \geq 1$ entier tel que $f^{(p)}(t) \neq 0$, alors $(f)$ définie par $f(t) = (x(t),y(t))$ est une enveloppe de $(D&#95;t)$ ; $f \in C^{p+1}$.

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Application : enveloppe des segments de longueur constante</span>

$(O;\vec{x},\vec{y})$ repère. Enveloppe des segments de longueur $2l$ dont les extrémités se déplacent sur $(Ox)$ et $(Oy)$ : déterminer l'enveloppe des droites $D$ coupant $(Ox)$ en $A$ et $(Oy)$ en $B$ avec $&#124;AB&#124; = 2l$.

On pose <span class="trnote" data-type="corrigé" data-page="002recto" data-note="scan 002recto : « a = 2l cos t ; b = 2l sin t » — « et » en français, pas « and »">$a = 2l\cos t$ et $b = 2l\sin t$</span> ; la droite $D&#95;t$ coupe $(Ox)$ en $A(a,0)$ et $(Oy)$ en $B(0,b)$ (schéma du scan : segment $[AB]$ de longueur $2l$) :

$$
\frac{x}{a} + \frac{y}{b} = 1
$$

D'où le système $(\ast)$ :

$$
\begin{cases}
x\sin t + y\cos t = 2l\sin t\cos t \\
x\cos t - y\sin t = 2l\cos 2t
\end{cases}
$$

et

$$
x = 2l\cos t\sin^2 t + 2l\cos t\cos 2t = l\cos t(1-\cos 2t) + 2l\cos t\cos 2t = l\cos t(1+\cos 2t) = 2l\cos^3 t
$$

Donc :

$$
\begin{cases}
x = 2l\cos^3 t \\
y = 2l\sin^3 t
\end{cases}
$$

$t\in[0,2\pi]$ ; par les symétries $t\mapsto\pi - t$ et $t\mapsto\frac{\pi}{2}-t$, on se ramène à l'étude sur $[0,\frac{\pi}{2}]$ — la courbe obtenue est l'**astroïde** (schéma du scan).

<span class="trnote" data-type="corrigé" data-page="002recto" data-note="scan 002recto : « enveloppe, a,b > 0 », pas « a,b ≠ 0 »">Enveloppe ($a, b > 0$)</span> : la droite s'écrit

$$
\frac{x}{a}(1-\lambda^2) + \frac{2y}{b}\lambda = 1+\lambda^2
$$

avec $u(\lambda) = \frac{1-\lambda^2}{a}$, $v(\lambda) = \frac{2\lambda}{b}$, $w(\lambda) = -1-\lambda^2$ ; $u'(\lambda) = -\frac{2\lambda}{a}$, $v'(\lambda) = \frac{2}{b}$, $w'(\lambda) = -2\lambda$.

D'où le système :

$$
\begin{cases}
\frac{1-\lambda^2}{a}x + \frac{2\lambda}{b}y - 1-\lambda^2 = 0 \\
-\frac{2\lambda}{a}x + \frac{2}{b}y - 2\lambda = 0
\end{cases}
$$

$$
\frac{x}{a}(1+\lambda^2) + \lambda^2 - 1 = 0
$$

soit $x = a\frac{1-\lambda^2}{1+\lambda^2}$ ; et

$$
y = \frac{b}{2\lambda}\left((\lambda^2+1) - \frac{1-\lambda^2}{a}x\right) = \frac{b}{2\lambda}\cdot\frac{(\lambda^2+1)^2 - (1-\lambda^2)^2}{1+\lambda^2} = \frac{2b\lambda}{1+\lambda^2}
$$

La droite $D&#95;\lambda$ est donc donnée par l'équation en $\lambda$ :

$$
\lambda^2\left(1+\frac{x}{a}\right) - 2\frac{y}{b}\lambda + 1-\frac{x}{a} = 0
$$

On a, avec $\lambda = \tan\theta$ : $\frac{x}{a} = \frac{1-\lambda^2}{1+\lambda^2} = \cos\theta$ et $\frac{y}{b} = \frac{2\lambda}{1+\lambda^2} = \sin\theta$, d'où

$$
\left(\frac{x}{a}\right)^2 + \left(\frac{y}{b}\right)^2 = \cos^2\theta + \sin^2\theta = 1
$$

</div>

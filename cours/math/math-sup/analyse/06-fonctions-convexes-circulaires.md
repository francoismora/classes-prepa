---
layout: chapitre
title: "Fonctions convexes, circulaires"
numero: 6
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Sup"
niveau_slug: "math-sup"
partie: "Analyse"
source: "Math/Math Sup/Analyse/06 Fonctions convexes, circulaires"
pages: 42
---

## I. Fonctions convexes

### I. Vocabulaire

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Cadre</span>

On se place dans le plan affine $\mathcal{E}$, rapporté à un repère $(O; \vec{i}; \vec{j})$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">1) Segment</span>

Soient $A, B \in \mathcal{E}$.

$$
[A,B] = \{ M \in \mathcal{E} \mid \overrightarrow{AM} = t\,\overrightarrow{AB},\ t \in [0;1] \}
$$

$$
= \{ M \in \mathcal{E} \mid x = t x_B + (1-t) x_A ;\ y = t y_B + (1-t) y_A,\ t \in [0;1] \}
$$

$\overrightarrow{AM} = t\overrightarrow{AB} \iff \forall O \in \mathcal{E},\ \overrightarrow{OM} = t\overrightarrow{OB} + (1-t)\overrightarrow{OA} \iff M = tB + (1-t)A$

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">2) Partie convexe</span>

On dit qu'une partie $\mathcal{P}$ de $\mathcal{E}$ est convexe $\iff \forall A \in \mathcal{P},\ \forall B \in \mathcal{P}$, $(A,B) \in \mathcal{P}^2 \Rightarrow [A,B] \subset \mathcal{P}$.

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

Schéma : la région située au-dessus d'une parabole est une partie convexe (« oui »).

</div>

<div class="bloc contre-exemple" markdown="1">

<span class="bloc-titre">Contre-exemples</span>

Schéma : un cœur et un anneau ne sont pas des parties convexes (« non »).

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">3) Épigraphe</span>

On considère $f : I \to \mathbb{R}$.

On note $\Gamma$ sa courbe représentative.

**Déf 1** : $M(x;y)$, $x \in I$, est au-dessus de $\Gamma \iff y \geq f(x)$

**Déf 2** : on appelle épigraphe l'ensemble des points au-dessus de $\Gamma$

$$
\{ M(x;y) \mid x \in I,\ y \geq f(x) \}
$$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

Garder l'exemple de $f$.

</div>

### II. Caractérisation des fonctions convexes

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

Les 4 propositions suivantes sont équivalentes :

1) $f$ est convexe

2) $\forall (x,y) \in I^2,\ \forall t \in [0;1],\ f(tx + (1-t)y) \leq t f(x) + (1-t) f(y)$

3) <span class="trnote" data-type="corrigé" data-page="002" data-note="chaîne des 3 cordes complète : le scan 002 comporte trois termes (cf. p. 003 « pente MxMy ≤ pente MxMz ≤ pente MyMz » et le récapitulatif p. 008) ; le terme intermédiaire (f(z)-f(x))/(z-x) avait été omis">$\forall (x,y,z) \in I^3,\ x < y < z \Rightarrow \dfrac{f(y)-f(x)}{y-x} \leq \dfrac{f(z)-f(x)}{z-x} \leq \dfrac{f(z)-f(y)}{z-y}$</span>

4) $\forall a \in I$, l'application $t \mapsto \dfrac{f(t)-f(a)}{t-a}$ est « croissante » sur $I \setminus &#92;&#123;a&#92;&#125;$

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

Si $f$ vérifie l'une des propositions, on dit que $f$ est convexe ; si $-f$ est convexe, on dit que $f$ est concave.

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemples</span>

$x \mapsto x^2$ est convexe (schéma : parabole, épigraphe au-dessus de la courbe), car $\forall x \geq y \geq 0$, $x + y \geq 0$.

$x \mapsto \ln x$, $x \in \mathbb{R}&#95;+&#42;$, est concave (schéma : courbe de $\ln$).

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Interprétation de la 2ᵉ proposition</span>

Schéma : courbe convexe entre $a$ et $b$, avec les points $M_a$ et $M_b$.

$tx + (1-t)y$ parcourt $[x;y]$

$$
\begin{cases}
tx + (1-t)y \\
t f(x) + (1-t) f(y)
\end{cases}
$$

parcourent la portion de courbe comprise entre $M_x(x; f(x))$ et $M_y(y; f(y))$.

Le point $M\big(tx + (1-t)y ;\ t f(x) + (1-t) f(y)\big)$ parcourt $[M_x; M_y]$.

Tout point du segment $[M_x; M_y]$ est au-dessus de la courbe : $[M_x, M_y]$ est au-dessus de $\Gamma$.

Géométriquement : tout arc de $\Gamma$ est au-dessous de sa corde.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Interprétation de la 3ᵉ proposition</span>

Schéma : théorème des 3 cordes : pente $M_x M_y \leq$ pente $M_x M_z \leq$ pente $M_y M_z$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

**1) $\Rightarrow$ 2)** : $M_x \in \mathcal{H}$, $M_y \in \mathcal{H}$, $\mathcal{H}$ est convexe ; donc $[M_x, M_y] \subset \mathcal{H}$, c'est-à-dire que tout point de $[M_x, M_y]$ est au-dessus de $\Gamma$ ;

i.e. $\forall t \in [0;1]$, $f(tx + (1-t)y) \leq t f(x) + (1-t) f(y)$

**2) $\Rightarrow$ 3)** : soit $x < y < z$

<span class="trnote" data-type="corrigé" data-page="003" data-note="(*) est « pente MxMy ≤ pente MxMz » : seule lecture compatible avec la ligne suivante (produit en croix « car z>x et y>x », scan 004) et avec la conclusion ; la transcription avait (f(z)-f(y))/(z-y) ≤ (f(z)-f(x))/(z-x), sens inversé">
$$
\frac{f(y)-f(x)}{y-x} \leq \frac{f(z)-f(x)}{z-x} \quad (*)
$$
</span>

$$
(*) \iff \frac{f(y)-f(x)}{y-x} \leq \frac{f(z)-f(y)}{z-y}
$$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration (suite)</span>

$$
(*) \iff (z-x)(f(y)-f(x)) \leq (f(z)-f(x))(y-x) \quad \text{car } z > x \text{ et } y > x
$$

$$
\iff f(z)\frac{y-x}{z-x} + f(x)\left(1 - \frac{y-x}{z-x}\right) \geq f(y)
$$

Posons $t = \dfrac{y-x}{z-x} \in \mathopen{]}0;1\mathclose{[}$

$$
tz + (1-t)x = \frac{y-x}{z-x} z + \frac{z-y}{z-x} x = y\frac{z-x}{z-x} = y
$$

Donc, d'après 2) : $f(y) \leq t f(z) + (1-t) f(x)$

D'où, d'après 2), on obtient $(&#42;)$.

On démontre de même $\dfrac{f(y)-f(x)}{y-x} \leq \dfrac{f(z)-f(y)}{z-y}$.

**3) $\Rightarrow$ 4)** : soit $a \in I$. Soient $t, t'$ tels que $t < t'$ et $t \neq a$, $t' \neq a$.

1er cas : $a < t < t'$, d'après 3) on a $\dfrac{f(t)-f(a)}{t-a} \leq \dfrac{f(t')-f(a)}{t'-a} \leq \dfrac{f(t')-f(t)}{t'-t}$ ; donc $V(t) \leq V(t')$

2ème cas : $t < a < t'$ : $\dfrac{f(t)-f(a)}{t-a} \leq \dfrac{f(t')-f(t)}{t'-t} \leq \dfrac{f(t')-f(a)}{t'-a}$ ; donc $V(t) \leq V(t')$

3ème cas : $t < t' < a$ : idem.

**4) $\Rightarrow$ 1)** : soit $A, B \in \mathcal{H}$. $A(x_A; y_A)$, $B(x_B; y_B)$, $y_A \geq f(x_A)$, $y_B \geq f(x_B)$. On veut montrer que $\forall M \in [A;B]$, $M \in \mathcal{H}$, i.e. $\forall t \in [0;1]$ : $t y_A + (1-t) y_B \geq f(t x_A + (1-t) x_B)$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration (suite)</span>

Schéma : segment $[A;B]$ au-dessus de la courbe.

Il suffit de montrer que $\forall t \in [0;1]$, $t f(x_A) + (1-t) f(x_B) \geq f(t x_A + (1-t) x_B)$

Appliquons à $a = t x_A + (1-t) x_B$

$x_A \neq x_B$ et $t \neq 0$, $t \neq 1$

On suppose $x_A < x_B$

$t \neq 0 : a < x_B$ ; $t \neq 1 : a > x_A$

$$
\frac{f(x_B)-f(a)}{x_B-a} \geq \frac{f(x_A)-f(a)}{x_A-a}
$$

$x_A - a < 0 \qquad x_B - a > 0$

$$
(f(x_A)-f(a))(x_B-a) \geq (f(x_B)-f(a))(x_A-a)
$$

<span class="trnote" data-type="corrigé" data-page="005" data-note="coefficients rétablis : en développant (f(x_A)-f(a))(x_B-a) ≥ (f(x_B)-f(a))(x_A-a), on obtient f(a)(x_B-x_A) ≤ (x_B-a) f(x_A) + (a-x_A) f(x_B) ; avec a = t x_A + (1-t) x_B, c'est exactement la ligne suivante t(x_B-x_A) f(x_A) + (1-t)(x_B-x_A) f(x_B) (scan 005)">
$$
f(a)(x_B-x_A) \leq (x_B-a) f(x_A) + (a-x_A) f(x_B)
$$
</span>

$$
f(a)(x_B-x_A) \leq t(x_B-x_A) f(x_A) + (1-t)(x_B-x_A) f(x_B)
$$

$x_B > x_A$ :

$$
(*) \quad f(a) \leq (1-t) f(x_B) + t f(x_A)
$$

$(&#42;)$ reste vraie pour $t = 0$ et $x_A = x_B$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

$\dfrac{f(t)-f(a)}{t-a}$ est « croissante », donc admet une limite à gauche et à droite en tout $a \in \mathring{I}$, si $f$ continue sur $\mathring{I}$.

Schéma : graphe avec deux points rouges et un segment, légendes « f convexe » et « f non continue sur I ».

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 2</span>

Si $f \in C^1$ : $f$ est convexe $\iff$ $f'$ est « croissante » (5) $\iff$ $\Gamma$ est au-dessus de toutes ses tangentes (6).

Schéma : parabole située au-dessus de ses tangentes.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

**1) $\Rightarrow$ 5)** : $x < y$, soit $x < a < y$ :

$$
\frac{f(a)-f(x)}{a-x} \leq \frac{f(y)-f(a)}{y-a}
$$

$a \to x$ : $f'(x) \leq \dfrac{f(y)-f(x)}{y-x}$ ; $a \to y$ : $\dfrac{f(y)-f(x)}{y-x} \leq f'(y)$

Donc $f'(x) \leq \dfrac{f(y)-f(x)}{y-x} \leq f'(y)$, donc $f'$ est « croissante ».

**5) $\Rightarrow$ 1)** : soit $x \leq y$ et $\varphi(t) = t f(x) + (1-t) f(y) - f(tx + (1-t)y)$

$\varphi$ est $C^1$ car $f$ est $C^1$

$$
\varphi'(t) = f(x) - f(y) - (x-y) f'(tx + (1-t)y)
$$

$$
\varphi'(t) = (x-y)\left( \frac{f(x)-f(y)}{x-y} - f'(tx+(1-t)y) \right)
$$

Si $x < y$ : (1) d'après le TAF, $\exists c \in \mathopen{]}x;y\mathclose{[}$ :

$$
\varphi'(t) = (x-y)\big( f'(c) - f'(tx+(1-t)y) \big)
$$

$t \mapsto tx + (1-t)y$ est « décroissante » de $[0;1]$ dans $[x;y]$

$f'$ est « croissante »

$f'(tx+(1-t)y)$ est « décroissante »

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration (suite)</span>

$g(t) = f'(tx+(1-t)y) - f'(a)$, avec <span class="trnote" data-type="inferé" data-page="007">$t_0 = \dfrac{y-a}{y-x}$</span>

Tableau de variations de $g$ : $g'$ est positive, nulle en $t_0$, négative ; <span class="trnote" data-type="corrigé" data-page="007" data-note="c'est la ligne φ du tableau (scan 007) qui est nulle en 0, maximale en t₀, nulle en 1 (φ(0)=φ(1)=0), et non la ligne g">$\varphi$ est nulle en $0$, maximale en $t_0$, nulle en $1$</span>.

$\forall t \in [0;1]$, $\varphi(t) \geq 0$

Pour $x = y$ : inégalité vraie.

En échangeant $x$ et $y$, on prouve l'inégalité pour $x > y$.

**5) $\Rightarrow$ 6)** : en $x_0$ la tangente a pour équation $y = f(x_0) + f'(x_0)(x - x_0)$

$$
\varphi(x) = f(x) - f(x_0) - f'(x_0)(x-x_0)
$$

$\varphi$ est $C^1$

$\varphi'(x) = f'(x) - f'(x_0)$

$\varphi'(x) \geq 0$ pour $x \geq x_0$ ; $\varphi'(x) \leq 0$ pour $x \leq x_0$ (car $f'$ est « croissante »)

Tableau de variations de $\varphi$ : minimum $0$ atteint en $x_0$

$\forall x \in I$, $\varphi(x) \geq 0$ cqfd

**6) $\Rightarrow$ 5)** : $\forall x,\ \forall x_0$ : $f(x) \geq f(x_0) + f'(x_0)(x-x_0)$

Soit $x_0 < x$ : $\dfrac{f(x)-f(x_0)}{x-x_0} \geq f'(x_0)$

On a aussi $f(x_0) \geq f(x) + f'(x)(x_0 - x)$

D'où $f'(x_0) \leq \dfrac{f(x)-f(x_0)}{x-x_0} \leq f'(x)$, donc $f'$ est « croissante ».

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 3</span>

Si $f$ est $C^2$ : $f$ convexe $\iff$ $f'' \geq 0$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Récapitulatif</span>

Si $f$ est $C^2$, $f$ est convexe ssi :

1) $\mathcal{H}$ convexe (épigraphe)

2) $\forall t \in [0;1]$, $t f(x) + (1-t) f(y) \geq f(tx + (1-t)y)$

3) $\forall (x,y,z) \in I^3$, $x < y < z \Rightarrow \dfrac{f(y)-f(x)}{y-x} \leq \dfrac{f(z)-f(x)}{z-x} \leq \dfrac{f(z)-f(y)}{z-y}$

4) $\forall a \in I$, $t \mapsto \dfrac{f(t)-f(a)}{t-a}$ est « croissante » sur $I \setminus &#92;&#123;a&#92;&#125;$

5) $f'$ est « croissante »

6) $\Gamma$ est au-dessus de toutes ses tangentes

</div>

## II. Fonctions circulaires réciproques

### I. Fonction Arcsin

<div class="bloc definition" markdown="1">

<span class="bloc-titre">1) Définition</span>

$\sin$ est « strictement croissante » de $[-\frac{\pi}{2}, \frac{\pi}{2}]$ sur $[-1;1]$, elle est donc bijective de $[-\frac{\pi}{2}, \frac{\pi}{2}]$ sur $[-1;1]$. On appelle Arcsin son application réciproque.

$$
\begin{cases}
y = \operatorname{Arcsin} x \\
x \in [-1;1]
\end{cases}
\iff
\begin{cases}
x = \sin y \\
y \in [-\frac{\pi}{2}, \frac{\pi}{2}]
\end{cases}
$$

Schéma : courbe de $\sin$, portion sur $[-\frac{\pi}{2}, \frac{\pi}{2}]$ tracée en gras, droite $y = x$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">2) Propriétés</span>

- **Prop 1** : elle est impaire, strictement « croissante » et continue
- **Prop 2** : $\forall x \in [-1;1]$, $\sin(\operatorname{Arcsin}(x)) = x$
- **Prop 3** : $\operatorname{Arcsin}(\sin x) : \mathbb{R} \to [-\frac{\pi}{2}, \frac{\pi}{2}]$ ; <span class="trnote" data-type="corrigé" data-page="009" data-note="scan 009 : « elle est 2π-périodique, impaire » — « elle » désigne Arcsin∘sin (la fonction composée), et non sin">elle est $2\pi$-périodique, impaire</span>

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Étude sur $[0, \pi]$</span>

Sur $[0, \frac{\pi}{2}]$ : $\sin$ est bijective ;

Sur $[\frac{\pi}{2}, \pi]$ : $x - \pi \in [-\frac{\pi}{2}, 0]$

$\operatorname{Arcsin}(\sin(x-\pi)) = x - \pi$

$-\operatorname{Arcsin}(\sin x) = x - \pi$

$f(x) = \pi - x$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 4</span>

Schéma : graphe de $\operatorname{Arcsin}(\sin x)$ sur $[-\pi, \pi]$ (fonction en dents de scie).

Arcsin est dérivable sur $\mathopen{]}-1;1\mathclose{[}$ de dérivée $(\operatorname{Arcsin})'(x) = \dfrac{1}{\cos(\operatorname{Arcsin} x)} = \dfrac{1}{\sqrt{1-x^2}}$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$(\sin y)' = \cos y$ qui s'annule en $y = \pm\frac{\pi}{2}$

$\cos$ s'annule pour $\operatorname{Arcsin} x = \frac{\pi}{2} \Rightarrow x = 1$ ; $\operatorname{Arcsin} x = -\frac{\pi}{2} \Rightarrow x = -1$

$(\operatorname{Arcsin} x)' = \dfrac{1}{\cos(\operatorname{Arcsin} x)}$

Posons $z = \operatorname{Arcsin} x \in [-\frac{\pi}{2}, \frac{\pi}{2}]$

$\cos^2 z = 1 - \sin^2 z$

$\cos z \geq 0$ donc $\cos z = \sqrt{1-\sin^2 z} = \sqrt{1-x^2}$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Équivalent</span>

$\operatorname{Arcsin} x \underset{0}{\sim} x$ (quand $x \to 0$)

Démonstration : Arcsin est continue, donc $\operatorname{Arcsin} x \to 0$ quand $x \to 0$ ; $\sin(\operatorname{Arcsin} x) \underset{0}{\sim} \operatorname{Arcsin} x$ ; donc $x \underset{0}{\sim} \operatorname{Arcsin} x$ (quand $x \to 0$)

</div>

### II. Fonction Arccos

<div class="bloc definition" markdown="1">

<span class="bloc-titre">1) Définition</span>

$\cos$ est continue sur $[0, \pi]$ et « strictement décroissante » de $[0, \pi]$ sur $[-1;1]$, donc bijective. La fonction réciproque s'appelle Arccos.

$$
\begin{cases}
y = \operatorname{Arccos} x \\
x \in [-1;1]
\end{cases}
\iff
\begin{cases}
\cos y = x \\
y \in [0, \pi]
\end{cases}
$$

Schéma : courbe de $\cos$ restreinte à $[0, \pi]$, droite $y = x$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriétés</span>

- **Prop 1** : Arccos est continue sur $[-1;1]$ et « décroissante »
- **Prop 2** : $\cos(\operatorname{Arccos} x) = x$, $\forall x \in [-1;1]$
- **Prop 3** : $\operatorname{Arccos}(\cos x) : \mathbb{R} \to [0, \pi]$ ; elle est $2\pi$-périodique, paire

Schéma : graphe en dents de scie de $\operatorname{Arccos}(\cos x)$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 4</span>

Arccos est dérivable sur $\mathopen{]}-1;1\mathclose{[}$ de dérivée $(\operatorname{Arccos})' = -\dfrac{1}{\sqrt{1-x^2}}$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$(\cos y)' = -\sin y$ ; $\sin y = 0$ sur $y = 0$ ou $y = \pi$

$(\operatorname{Arccos} x)' = \dfrac{1}{-\sin(\operatorname{Arccos} x)}$

Posons $z = \operatorname{Arccos} x \in [0, \pi]$

$\sin z \geq 0$ ; $\sin z = \sqrt{1-\cos^2 z} = \sqrt{1-x^2}$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Corollaires</span>

- **Corollaire 1** : Arccos est $C^\infty$ sur $\mathopen{]}-1;1\mathclose{[}$
- **Corollaire 2** : $\operatorname{Arccos} x + \operatorname{Arcsin} x = \frac{\pi}{2}$

Démonstration : $y(x) = \operatorname{Arccos} x + \operatorname{Arcsin} x$

$y'(x) = -\dfrac{1}{\sqrt{1-x^2}} + \dfrac{1}{\sqrt{1-x^2}} = 0$

Donc $y$ est constante ; $y(0) = \frac{\pi}{2}$, donc $y \equiv \frac{\pi}{2}$

$y = \frac{\pi}{2} - \operatorname{Arcsin} x$

$\cos y = \cos\left(\frac{\pi}{2} - \operatorname{Arcsin} x\right) = \sin(\operatorname{Arcsin} x) = x$

$\operatorname{Arcsin} x \in [-\frac{\pi}{2}, \frac{\pi}{2}]$ donc $y \in [0, \pi]$

Donc $y = \operatorname{Arccos} x$

</div>

### III. Fonction Arctan

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

$\tan$ est « strictement croissante » sur $\mathopen{]}-\frac{\pi}{2}, \frac{\pi}{2}\mathclose{[}$, de $\tan\mathopen{]}-\frac{\pi}{2}, \frac{\pi}{2}\mathclose{[}$ sur $\mathbb{R}$ ; donc $\tan : \mathopen{]}-\frac{\pi}{2}, \frac{\pi}{2}\mathclose{[} \to \mathbb{R}$ est bijective, de $\mathopen{]}-\frac{\pi}{2}, \frac{\pi}{2}\mathclose{[}$ sur $\mathbb{R}$.

Sa fonction réciproque : $\mathbb{R} \to \mathopen{]}-\frac{\pi}{2}, \frac{\pi}{2}\mathclose{[}$

$$
\begin{cases}
y = \operatorname{Arctan} x \\
y \in \mathopen{]}-\frac{\pi}{2}, \frac{\pi}{2}\mathclose{[}
\end{cases}
\iff
\begin{cases}
x = \tan y \\
x \in \mathbb{R}
\end{cases}
$$

Schéma : courbes de $\tan$ et de Arctan, symétriques par rapport à la droite $y = x$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriétés</span>

- **Prop 1** : Arctan est « croissante » sur $\mathbb{R}$, continue, impaire
- **Prop 2** : $\forall x \in \mathbb{R}$, $\tan(\operatorname{Arctan} x) = x$
- **Prop 3** : $\operatorname{Arctan}(\tan x)$ est définie sur $\mathbb{R} \setminus &#92;&#123;\frac{\pi}{2} + k\pi,\ k \in \mathbb{Z}&#92;&#125;$, $\pi$-périodique

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Schéma</span>

Graphe de $\operatorname{Arctan}(\tan x)$ : droites d'équation $y = x + k\pi$, $k \in \mathbb{Z}$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriétés (suite)</span>

- **Prop 4** : Arctan est dérivable sur $\mathbb{R}$, $(\operatorname{Arctan})'(x) = \dfrac{1}{1+x^2}$

Démonstration : $(\operatorname{Arctan})'(x) = \dfrac{1}{\tan'(\operatorname{Arctan} x)} = \dfrac{1}{1+x^2}$

- **Prop 5** : $\operatorname{Arctan} x \underset{0}{\sim} x$
- **Prop 6** : pour $x > 0$ : $\operatorname{Arctan} x + \operatorname{Arctan}\dfrac{1}{x} = \dfrac{\pi}{2}$ ; pour $x < 0$ : $\operatorname{Arctan} x + \operatorname{Arctan}\dfrac{1}{x} = -\dfrac{\pi}{2}$

</div>

### IV. Formulaire

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Formulaire</span>

Tableau (trois colonnes) :

- $\sin(\operatorname{Arcsin} x) = x$ ; $\cos(\operatorname{Arcsin} x) = \sqrt{1-x^2}$ ; $\tan(\operatorname{Arcsin} x) = \dfrac{x}{\sqrt{1-x^2}}$
- $\cos(\operatorname{Arccos} x) = x$ ; $\sin(\operatorname{Arccos} x) = \sqrt{1-x^2}$ ; $\tan(\operatorname{Arccos} x) = \dfrac{\sqrt{1-x^2}}{x}$
- $\tan(\operatorname{Arctan} x) = x$ ; $\cos(\operatorname{Arctan} x) = \dfrac{1}{\sqrt{1+x^2}}$ ; $\sin(\operatorname{Arctan} x) = \dfrac{x}{\sqrt{1+x^2}}$

</div>

<div class="trnote-bloc" data-type="illisible" data-page="016" data-note="page 016 illisible ou quasi vierge (transparence du verso) — non transcrite"></div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration (suite de la prop 6)</span>

$$
\tan y = \tan\left(\frac{\pi}{2} - \operatorname{Arctan}\frac{1}{x}\right)
$$

$$
= -\operatorname{cotan}\left(-\operatorname{Arctan}\frac{1}{x}\right) = \operatorname{cotan}\left(\operatorname{Arctan}\frac{1}{x}\right)
$$

$$
= \frac{1}{\frac{1}{x}} = x
$$

Pour $x < 0$ : $y = -\frac{\pi}{2} - \operatorname{Arctan}\frac{1}{x} \in \mathopen{]}-\frac{\pi}{2}, 0\mathclose{[} \subset \mathopen{]}-\frac{\pi}{2}, \frac{\pi}{2}\mathclose{[}$

</div>

### IV. Formulaire (suite)

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Formulaire</span>

- $\sin(\operatorname{Arcsin} x) = x$ ; $\cos(\operatorname{Arcsin} x) = \sqrt{1-x^2}$ ; $\tan(\operatorname{Arcsin} x) = \dfrac{x}{\sqrt{1-x^2}}$
- $\sin(\operatorname{Arccos} x) = \sqrt{1-x^2}$ ; $\cos(\operatorname{Arccos} x) = x$ ; $\tan(\operatorname{Arccos} x) = \dfrac{\sqrt{1-x^2}}{x}$
- $\sin(\operatorname{Arctan} x) = \dfrac{x}{\sqrt{1+x^2}}$ ; $\cos(\operatorname{Arctan} x) = \dfrac{1}{\sqrt{1+x^2}}$ ; $\tan(\operatorname{Arctan} x) = x$
- $1 + \tan^2 y = \dfrac{1}{\cos^2 y}$, avec $y = \operatorname{Arctan} x$
- $1 + x^2 = \dfrac{1}{\cos^2 y}$ ; $\cos y > 0$ ; $\cos y = \dfrac{1}{\sqrt{1+x^2}}$

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Arccotan</span>

On définit aussi Arccotan :

$$
\tan\left(x + \frac{\pi}{2}\right) = -\operatorname{cotan}(x)
$$

Schéma : courbe de $\operatorname{cotan}$ sur $\mathopen{]}0, \pi\mathclose{[}$.

Arccotan est la fonction réciproque de $\operatorname{cotan} : \mathopen{]}0, \pi\mathclose{[} \to \mathbb{R}$ ; elle est définie sur $\mathbb{R}$, à valeurs dans $\mathopen{]}0, \pi\mathclose{[}$.

</div>

<div class="trnote-bloc" data-type="illisible" data-page="018" data-note="page 018 illisible ou quasi vierge (transparence du verso) — non transcrite"></div>

## III. Fonctions hyperboliques

### I. Fonctions hyperboliques directes

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

$$
\operatorname{sh} x = \frac{e^x - e^{-x}}{2}
$$

$$
\operatorname{ch} x = \frac{e^x + e^{-x}}{2}
$$

$$
\operatorname{th} x = \frac{\operatorname{sh} x}{\operatorname{ch} x}
$$

</div>

#### 1) Sinus hyperbolique

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriétés</span>

- $\operatorname{sh} x$ est définie sur $\mathbb{R}$, de classe $C^\infty$, impaire
- $(\operatorname{sh} x)' = \operatorname{ch} x > 0$
- $\operatorname{sh} x$ est une bijection, strictement « croissante » de $\mathbb{R}$ dans $\mathbb{R}$
- $(\operatorname{sh} x)'' = \operatorname{sh} x > 0$ pour $x > 0$ ; $< 0$ pour $x < 0$
- $\operatorname{sh} x$ est convexe sur $\mathbb{R}&#95;+$, concave sur $\mathbb{R}&#95;-$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Limites et équivalents</span>

- $\operatorname{sh} x \to +\infty$ quand $x \to +\infty$ (branche infinie) ; $\operatorname{sh} x \to -\infty$ quand $x \to -\infty$
- $\dfrac{\operatorname{sh} x}{x} \to +\infty$ quand $x \to +\infty$ (branche parabolique de direction $(Oy)$)
- $\operatorname{sh} x \underset{+\infty}{\sim} \dfrac{1}{2} e^x$
- $\operatorname{sh} x \underset{-\infty}{\sim} -\dfrac{1}{2} e^{-x}$
- $\forall x > 0$, $\operatorname{sh} x > x$

Schéma : graphe de $\operatorname{sh}$.

</div>

#### 2) Cosinus hyperbolique

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriétés</span>

- $\operatorname{ch} x$ est définie sur $\mathbb{R}$, $C^\infty$, paire
- $(\operatorname{ch} x)' = \operatorname{sh} x$
- $(\operatorname{ch} x)'' = \operatorname{ch} x$ ; $\operatorname{ch} x$ est convexe
- $\forall x \in \mathbb{R}$ ($e^x \geq 1$ ou $e^{-x} \geq 1$)
- donc $\forall x \in \mathbb{R}$, $\operatorname{ch} x \geq 1$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Limites et équivalents</span>

- $\operatorname{ch} x \underset{+\infty}{\sim} \dfrac{1}{2} e^x$
- $\operatorname{ch} x \underset{-\infty}{\sim} \dfrac{1}{2} e^{-x}$
- en particulier $\operatorname{ch} x$ admet une branche parabolique de direction $(Oy)$ en $+\infty$ et en $-\infty$

Schéma : graphe de $\operatorname{ch}$.

</div>

#### 3) Tangente hyperbolique

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

$\operatorname{th} x = \dfrac{\operatorname{sh} x}{\operatorname{ch} x}$ est définie sur $\mathbb{R}$, $C^\infty$, impaire.

$$
\operatorname{th} x = \frac{e^x - e^{-x}}{e^x + e^{-x}} = \frac{e^{2x}-1}{e^{2x}+1} = \frac{1-e^{-2x}}{1+e^{-2x}}
$$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriétés</span>

- $(\operatorname{th} x)' = 1 - \operatorname{th}^2 x = \dfrac{1}{\operatorname{ch}^2 x}$

car $e^x = \operatorname{ch} x + \operatorname{sh} x$ ; $e^{-x} = \operatorname{ch} x - \operatorname{sh} x$

donc $\operatorname{ch}^2 x - \operatorname{sh}^2 x = 1$

- $\operatorname{th}$ est strictement « croissante » sur $\mathbb{R}$
- $\operatorname{th} x \to 1$ quand $x \to +\infty$
- $\operatorname{th} x \underset{0}{\sim} x$
- $\forall x > 0$, $\operatorname{th} x < x$
- $\operatorname{th}$ est concave sur $\mathbb{R}&#95;+$ ($f'$ est « décroissante »), convexe sur $\mathbb{R}&#95;-$

Schéma : graphe de $\operatorname{th}$, avec l'asymptote horizontale $y = 1$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">4) Fonction coth</span>

$\operatorname{coth} x = \dfrac{\operatorname{ch} x}{\operatorname{sh} x}$, $x \neq 0$

- coth est impaire, $C^\infty$ sur $\mathbb{R}^&#42;$
- $(\operatorname{coth})'(x) = 1 - \operatorname{coth}^2 x = -\dfrac{1}{\operatorname{sh}^2 x}$
- $\operatorname{coth} x \underset{0}{\sim} \dfrac{1}{x}$

*Graphe de coth : deux branches strictement « décroissantes », asymptotes horizontales $y = 1$ et $y = -1$, asymptote verticale $x = 0$.*

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Formules</span>

$$
\operatorname{ch}^2 x - \operatorname{sh}^2 x = 1
$$

DL : ch, sh, th admettent des DL en 0 à n'importe quel ordre.

$$
\operatorname{ch} x = \frac{e^x + e^{-x}}{2} = 1 + \frac{x^2}{2!} + \frac{x^4}{4!} + \cdots + \frac{x^{2n}}{(2n)!} + o(x^{2n})
$$

$$
\operatorname{sh} x = x + \frac{x^3}{3!} + \frac{x^5}{5!} + \cdots + \frac{x^{2n+1}}{(2n+1)!} + o(x^{2n+1})
$$

$$
\operatorname{th} x = x - \frac{x^3}{3} + \frac{2}{15}x^5 - \frac{17}{315}x^7 + o(x^8)
$$

</div>

### Fonctions hyperboliques réciproques

**1) Fonction Argument cosinus hyperbolique**

ch est continue et strictement « croissante » sur $[0,+\infty[$, de $[0,+\infty[$ sur $[1,+\infty[$ ; donc $\operatorname{ch}&#124;&#95;{[0,+\infty[}$ est une bijection de $[0,+\infty[$ sur $[1,+\infty[$. Sa fonction réciproque s'appelle **Argument cosinus hyperbolique** (noté Arg ch).

*Graphe : courbes de ch et de Arg ch.*

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">1) Fonction Argument cosinus hyperbolique (suite)</span>

**Prop** : Argch est continue sur $[1,+\infty[$ à valeurs dans $\mathbb{R}&#95;+$, $C^\infty$ sur $]1,+\infty[$ et $(\operatorname{Argch})'(x) = \dfrac{1}{\sqrt{x^2-1}}$

- $(\operatorname{ch} x)' = \operatorname{sh} x$
- $\operatorname{sh} x = 0 \Leftrightarrow x = 0$
- $x = \operatorname{Argch} y$ : <span class="trnote" data-type="inferé" data-page="024">$x = 0 \Leftrightarrow y = 1$</span>
- Argch est dérivable sur $]1,+\infty[$ de dérivée $\dfrac{1}{\operatorname{sh}(\operatorname{Argch} x)}$

On pose $y = \operatorname{Argch} x$ ; $\operatorname{ch} y = x$

- $\operatorname{sh}^2 y + 1 = \operatorname{ch}^2 y$
- $\operatorname{sh}^2 y = x^2 - 1$
- $y \geq 0$ car $y = \operatorname{Argch}$, donc $\operatorname{sh} y \geq 0$
- $\operatorname{sh} y = \sqrt{x^2-1}$
- $\dfrac{1}{\sqrt{x^2-1}}$ est $C^\infty$ sur $]1,+\infty[$ donc Argch est $C^\infty$ sur $]1,+\infty[$

**Prop** :

$$
\operatorname{ch}(\operatorname{Argch} x) = x,\quad \operatorname{sh}(\operatorname{Argch} x) = \sqrt{x^2-1},\quad \operatorname{th}(\operatorname{Argch} x) = \frac{\sqrt{x^2-1}}{x}
$$

**Prop** : expansion logarithmique : $\operatorname{Argch} x = \ln\left(x + \sqrt{x^2-1}\right)$

**Dem** : $y = \operatorname{Argch} x$ ; $\operatorname{ch} y = x$ ; $\operatorname{sh} y = \sqrt{x^2-1}$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">1) Fonction Argument cosinus hyperbolique (fin)</span>

- $e^y = \operatorname{ch} y + \operatorname{sh} y = x + \sqrt{x^2-1}$
- $x \geq 1$ donc $x + \sqrt{x^2-1} > 0$
- $y = \ln\left(x + \sqrt{x^2-1}\right)$

**rem** : $\dfrac{1}{\sqrt{x^2-1}}$ est définie sur $]-\infty,-1[ \cup ]1,+\infty[$ ($I_1 = ]-\infty,-1[$, $I_2 = ]1,+\infty[$)

- sur $I_2$ : $\int \dfrac{1}{\sqrt{x^2-1}} dx = \operatorname{Argch} x + c_2$
- sur $I_1$ :

$$
\int \frac{1}{\sqrt{x^2-1}} dx = -\operatorname{Argch}(-x) + c_1 = -\ln\left(-x+\sqrt{x^2-1}\right) = \ln\frac{1}{-x+\sqrt{x^2-1}} + c_1 = \ln\frac{\sqrt{x^2-1}+x}{-1} + c_1 = \ln\left|x+\sqrt{x^2-1}\right| + c_1
$$

une primitive est $\ln&#124;x+\sqrt{x^2-1}&#124;$ sur $I_1$ et $I_2$ (ln est définie sur l'intervalle)

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">2) Étude de Arg sh hyp</span>

**Déf** : sh est continue et strictement « croissante » sur $\mathbb{R}$, de $\mathbb{R}$ dans $\mathbb{R}$ ; elle réalise une bijection de $\mathbb{R}$ sur $\mathbb{R}$ ; sa fonction réciproque s'appelle Arg sh.

**Prop** : $\operatorname{Argsh} : \mathbb{R} \to \mathbb{R}$, Argsh est impaire, $C^\infty$ sur $\mathbb{R}$, $(\operatorname{Argsh})'(x) = \dfrac{1}{\sqrt{1+x^2}}$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">2) Argument sinus hyperbolique (suite)</span>

*Graphe : courbes de sh et de Arg sh.*

- $(\operatorname{ch} y)' = \operatorname{sh} y \neq 0$
- donc Argsh est dérivable sur $\mathbb{R}$ de dérivée $\dfrac{1}{\operatorname{ch}(\operatorname{Argsh} x)}$
- $\operatorname{ch}^2 y = 1 + \operatorname{sh}^2 y$, $y = \operatorname{Argsh} x$, $\operatorname{ch} y \geq 0$
- donc $\operatorname{ch} y = \sqrt{1+\operatorname{sh}^2 y} = \sqrt{1+x^2}$

**Prop** :

$$
\operatorname{sh}(\operatorname{Argsh} x) = x,\quad \operatorname{ch}(\operatorname{Argsh} x) = \sqrt{1+x^2},\quad \operatorname{th}(\operatorname{Argsh} x) = \frac{x}{\sqrt{1+x^2}}
$$

**Prop** :

$$
\operatorname{Argsh} x = x - \frac{1}{2}\cdot\frac{x^3}{3} + \frac{1\cdot 3}{2\cdot 4}\cdot\frac{x^5}{5} + \cdots + (-1)^n \frac{1\cdot 3\cdots(2n-1)}{2\cdot 4\cdots 2n}\cdot\frac{x^{2n+1}}{2n+1} + o(x^{2n+1})
$$

**Prop** : $\operatorname{Argsh} x = \ln\left(x + \sqrt{1+x^2}\right)$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">3) Fonction Argument tangente hyperbolique</span>

**Déf** : th est continue et strictement « croissante » sur $\mathbb{R}$ à valeurs dans $]-1,1[$ ; donc th réalise une bijection de $\mathbb{R}$ sur $]-1,1[$ ; la fonction réciproque s'appelle Argth.

$y = \operatorname{Argth} x$ ; $x \in ]-1,1[ \Leftrightarrow \operatorname{th} y = x$ ; $y \in \mathbb{R}$

**Prop** : Argth est impaire, $C^\infty$ sur $]-1,1[$ de dérivée $\dfrac{1}{1-x^2}$

- $(\operatorname{th} y)' = \dfrac{1}{\operatorname{ch}^2 y} \neq 0 = 1 - \operatorname{th}^2 y$
- Argth est dérivable sur $]-1,1[$ et $(\operatorname{Argth})'(x) = \dfrac{1}{1-\operatorname{th}^2(\operatorname{Argth} x)} = \dfrac{1}{1-x^2}$

**Prop** :

$$
\operatorname{Argth} x = x + \frac{x^3}{3} + \frac{x^5}{5} + \cdots + \frac{x^{2n+1}}{2n+1} + o(x^{2n+1})
$$

**Prop** : <span class="trnote" data-type="corrigé" data-page="027" data-note="scan 027 : « Argth x ∼ x (en 0) » ; de plus « Argth x < x pour x > 0 » est faux (Argth x > x pour x > 0, cf. tableau récapitulatif p. 030)">$\operatorname{Argth} x \underset{0}{\sim} x$</span>

**Prop** : $\operatorname{Argth} x = \dfrac{1}{2}\ln\left(\dfrac{1+x}{1-x}\right)$

- **dem** : $y = \operatorname{Argth} x$ ; $\operatorname{th} y = x = \dfrac{e^{2y}-1}{e^{2y}+1}$
- $e^{2y}(1-x) = x+1$ ; or $1-x \neq 0$ et $\dfrac{1+x}{1-x} > 0$
- donc $2y = \ln\left(\dfrac{1+x}{1-x}\right)$
- $y = \dfrac{1}{2}\ln\left(\dfrac{1+x}{1-x}\right)$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">4) Fonction Argcoth</span>

- Soit $f$ la restriction de coth à $]0,+\infty[$ ; $g$ idem à $]-\infty,0[$
- $f$ et $g$ sont continues et strictement « décroissantes » sur $\mathbb{R}^&#42;&#95;+$ et $\mathbb{R}^&#42;&#95;-$ donc réalisent chacune une bijection de $\mathbb{R}^&#42;&#95;+$ sur $]1,+\infty[$ et de $\mathbb{R}^&#42;&#95;-$ sur $]-\infty,-1[$ resp. On appelle **Argcoth** la fonction définie par :

$$
\operatorname{Argcoth}(x) = \begin{cases} f^{-1}(x) & \text{si } x > 1 \\ g^{-1}(x) & \text{si } x < -1 \end{cases}
$$

**Prop** : Argcoth est définie sur $]-\infty,-1[ \cup ]1,+\infty[$, $C^\infty$ sur son domaine, de dérivée $\dfrac{1}{1-x^2}$

- **dem** : $(\operatorname{coth} y)' = -\dfrac{1}{\operatorname{sh}^2 y} = 1 - \operatorname{coth}^2 y$
- donc Argcoth est dérivable sur $D_f$ de dérivée $\operatorname{Argcoth}'(x) = \dfrac{1}{1-x^2}$

**Prop** : $\operatorname{Argcoth} x = \dfrac{1}{2}\ln\left(\dfrac{x+1}{x-1}\right)$

- **dem** : $\operatorname{Argcoth} x = y$ ; $\operatorname{coth} y = x = \dfrac{1}{\operatorname{th} y} = \dfrac{e^{2y}+1}{e^{2y}-1}$
- $e^{2y}(x-1) = 1+x$
- pour $&#124;x&#124; > 1$ : $x - 1 \neq 0$ et $\dfrac{1+x}{x-1} > 0$
- ( $\operatorname{Argth} x = \dfrac{1}{2}\ln\left&#124;\dfrac{1+x}{1-x}\right&#124;$, $x \in ]-1,1[$ )
- $\operatorname{Argcoth} x = \dfrac{1}{2}\ln\left&#124;\dfrac{1+x}{1-x}\right&#124;$, $&#124;x&#124; > 1$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Tableau récapitulatif — fonctions circulaires</span>

- **cos** : $D_f = \mathbb{R} \to [-1,1]$, paire ; $\cos x = 1 - \dfrac{x^2}{2!} + \dfrac{x^4}{4!} + \cdots$ ; $C^\infty$ ; graphe en cosinus.
- **Arccos** : $D_f = [-1,1] \to [0,\pi]$ ; $(\operatorname{Arccos})'(x) = -\dfrac{1}{\sqrt{1-x^2}}$, $x \in ]-1,1[$ ; $C^\infty$ ; graphe « décroissante ».
- **sin** : $D_f = \mathbb{R} \to [-1,1]$, impaire ; $\sin x = x - \dfrac{x^3}{3!} + \dfrac{x^5}{5!} + \cdots$ ; $\sin x \geq x$ ($x \leq 0$), $\sin x \leq x$ ($x \geq 0$) ; $C^\infty$ ; graphe en sinus.
- **Arcsin** : $D_f = [-1,1] \to \left[-\dfrac{\pi}{2},\dfrac{\pi}{2}\right]$, impaire ; $\operatorname{Arcsin} x = x + \dfrac{1}{2}\cdot\dfrac{x^3}{3} + \dfrac{1\cdot 3}{2\cdot 4}\cdot\dfrac{x^5}{5} + \cdots$ ; $(\operatorname{Arcsin})'(x) = \dfrac{1}{\sqrt{1-x^2}}$, $x \in ]-1,1[$ ; $C^\infty$ ; $\operatorname{Arcsin} x \geq x$ ($x \geq 0$), $\operatorname{Arcsin} x \leq x$ ($x \leq 0$) ; graphe.
- **tan** : $D_f = \mathbb{R} \setminus &#92;&#123;\dfrac{\pi}{2}+k\pi,\ k \in \mathbb{Z}&#92;&#125; \to \mathbb{R}$, impaire ; $\tan x = x + \dfrac{x^3}{3} + \dfrac{2}{15}x^5 + \cdots$ ; $(\tan x)' = 1 + \tan^2 x = \dfrac{1}{\cos^2 x}$, $x \in D_f$ ; $C^\infty$ ; $\tan x \geq x$ ($x \geq 0$), $\tan x \leq x$ ($x \leq 0$) ; graphe.
- **Arctan** : $D_f = \mathbb{R} \to \left]-\dfrac{\pi}{2},\dfrac{\pi}{2}\right[$, impaire ; $\operatorname{Arctan} x = x - \dfrac{x^3}{3} + \dfrac{x^5}{5} - \cdots$ ; $(\operatorname{Arctan})'(x) = \dfrac{1}{1+x^2}$, $x \in \mathbb{R}$ ; $C^\infty$ ; $\operatorname{Arctan} x \leq x$ ($x \geq 0$), $\operatorname{Arctan} x \geq x$ ($x \leq 0$) ; graphe.
- **cotan** : $D_f = \mathbb{R} \setminus &#92;&#123;k\pi,\ k \in \mathbb{Z}&#92;&#125; \to \mathbb{R}$, impaire ; $(\operatorname{cotan} x)' = -1 - \operatorname{cotan}^2 x = -\dfrac{1}{\sin^2 x}$, $x \in D_f$ ; $C^\infty$ ; $\operatorname{cotan} x \geq \dfrac{1}{x}$ ($x > 0$) ; graphe.
- **Arcotan** : $D_f = \mathbb{R} \to ]0,\pi[$ ; graphe « décroissante ».

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Tableau récapitulatif — fonctions hyperboliques</span>

- **ch** : paire ; $\operatorname{ch} x = \dfrac{e^x + e^{-x}}{2}$ ; $\operatorname{ch} x \underset{+\infty}{\sim} \dfrac{e^x}{2}$, $\operatorname{ch} x \underset{-\infty}{\sim} \dfrac{e^{-x}}{2}$ ; $\operatorname{ch} x = 1 + \dfrac{x^2}{2!} + \dfrac{x^4}{4!} + \cdots$ ; $x \in \mathbb{R}$, $C^\infty$ ; graphe.
- **Argch** : $D_f = [1,+\infty[ \to \mathbb{R}&#95;+$ ; $\operatorname{Argch} x = \ln\left(x+\sqrt{x^2-1}\right)$ ; $(\operatorname{Argch})'(x) = \dfrac{1}{\sqrt{x^2-1}}$, $x \in ]1,+\infty[$ ; $C^\infty$ ; graphe.
- **sh** : $D_f = \mathbb{R} \to \mathbb{R}$, impaire ; $\operatorname{sh} x = \dfrac{e^x - e^{-x}}{2}$ ; $\operatorname{sh} x \underset{+\infty}{\sim} \dfrac{e^x}{2}$, $\operatorname{sh} x \underset{-\infty}{\sim} -\dfrac{e^{-x}}{2}$ ; $\operatorname{sh} x = x + \dfrac{x^3}{3!} + \dfrac{x^5}{5!} + \cdots$ ; $\operatorname{sh} x \geq x$ ($x \geq 0$), $\operatorname{sh} x \leq x$ ($x \leq 0$) ; $x \in \mathbb{R}$, $C^\infty$ ; graphe.
- **Argsh** : $D_f = \mathbb{R} \to \mathbb{R}$, impaire ; $\operatorname{Argsh} x = \ln\left(x+\sqrt{1+x^2}\right)$ ; $\operatorname{Argsh} x = x - \dfrac{1}{2}\cdot\dfrac{x^3}{3} + \dfrac{1\cdot 3}{2\cdot 4}\cdot\dfrac{x^5}{5} - \cdots$ ; $(\operatorname{Argsh})'(x) = \dfrac{1}{\sqrt{1+x^2}}$, $x \in \mathbb{R}$ ; $C^\infty$ ; $\operatorname{Argsh} x \geq x$ ($x \leq 0$), $\operatorname{Argsh} x \leq x$ ($x \geq 0$) ; graphe.
- **th** : $D_f = \mathbb{R} \to ]-1,1[$, impaire ; $\operatorname{th} = \dfrac{\operatorname{sh}}{\operatorname{ch}}$ ; $\operatorname{th} x = x - \dfrac{x^3}{3} + \dfrac{2}{15}x^5 - \cdots$ ; $\operatorname{th}' x = 1 - \operatorname{th}^2 x$, $x \in \mathbb{R}$ ; $C^\infty$ ; $\operatorname{th} x \leq x$ ($x \geq 0$), $\operatorname{th} x \geq x$ ($x \leq 0$) ; graphe (asymptotes $y = \pm 1$).
- **Argth** : $D_f = ]-1,1[ \to \mathbb{R}$, impaire ; $\operatorname{Argth} x = \dfrac{1}{2}\ln\left(\dfrac{1+x}{1-x}\right)$ ; $\operatorname{Argth} x = x + \dfrac{x^3}{3} + \dfrac{x^5}{5} + \cdots$ ; $(\operatorname{Argth})'(x) = \dfrac{1}{1-x^2}$, $x \in ]-1,1[$ ; $C^\infty$ ; $\operatorname{Argth} x \geq x$ ($x \geq 0$), $\operatorname{Argth} x \leq x$ ($x \leq 0$) ; graphe.
- **coth** : $D_f = \mathbb{R}^&#42; \to \mathbb{R}\setminus[-1,1]$, impaire ; $\operatorname{coth} x = \dfrac{\operatorname{ch} x}{\operatorname{sh} x}$ ; $\operatorname{coth}' x = 1 - \operatorname{coth}^2 x = -\dfrac{1}{\operatorname{sh}^2 x}$, $x \in \mathbb{R}^&#42;$ ; $C^\infty$ ; $\operatorname{coth} x \geq \dfrac{1}{x}$ ($x > 0$) ; graphe.
- **Argcoth** : $D_f = \mathbb{R}\setminus[-1,1] \to \mathbb{R}^&#42;$, impaire ; $\operatorname{Argcoth} x = \dfrac{1}{2}\ln\left&#124;\dfrac{x+1}{x-1}\right&#124;$ ; $(\operatorname{Argcoth})'(x) = \dfrac{1}{1-x^2}$, $x \in D_f$ ; $C^\infty$ ; graphe.

</div>

## Feuille d'exercices n° 14 — Fonctions trigonométriques réciproques, hyperboliques et hyperboliques réciproques

<ol class="enonces">
<li>Construire la courbe représentative de la fonction $f(x) = \operatorname{Arccos}(\cos x) + \frac{1}{2}\operatorname{Arccos}(\cos(2x))$.</li>
<li>Simplifier les expressions des fonctions suivantes :
<ol type="a">
<li>$f(x) = \operatorname{Arctan}\left(\frac{x}{\sqrt{1-x^2}}\right)$. Retrouver le résultat par dérivation</li>
<li>$f(x) = \operatorname{Arccos}\left(\frac{1-x^2}{1+x^2}\right) - 2\operatorname{Arctan} x$. Même question qu'au a).</li>
<li>$f(x) = \operatorname{Arctan}\left(\sqrt{\frac{1-\sin x}{1+\sin x}}\right)$.</li>
</ol>
</li>
<li>Résoudre l'équation : $\operatorname{Arcsin}\left(\frac{2x}{1+x^2}\right) = 2\operatorname{Arctan} x$.</li>
<li>Montrer que $\operatorname{Arctan}\frac{1}{2} + \operatorname{Arctan}\frac{1}{5} + \operatorname{Arctan}\frac{1}{8} = \frac{\pi}{4}$.</li>
<li>Trouver une CNS simple sur $a$ et $b$ pour que $\operatorname{Arctan}(a) + \operatorname{Arctan}(b) = \operatorname{Arctan}\left(\frac{a+b}{1-ab}\right)$.</li>
<li>Résoudre l'équation : $4\operatorname{Arctan}(x) - \operatorname{Arctan}\left(\frac{1}{239}\right) = \frac{\pi}{4}$. On commencera par montrer que cette équation admet une unique solution.</li>
<li>Etudier les fonctions suivantes a) $f(x) = x^{\operatorname{Arctan} x}$. b) $f(x) = \operatorname{Arccos}(8x^4 - 6x^2 + 1)$ et le prolongement par continuité de la fonction suivante : $f(x) = \dfrac{\operatorname{Arcsin} x - \frac{\pi}{4}}{2x^2 - 1}$</li>
<li>Calculer $\operatorname{ch} 3x$, linéariser $\operatorname{ch}^5 x$.</li>
<li>Calculer $\sum&#95;{k=0}^{n} \operatorname{ch}(a+kb)$ et $\sum&#95;{k=0}^{n} \operatorname{sh}(a+kb)$ puis $\sum&#95;{k=0}^{n} k\operatorname{sh}(kb)$.</li>
<li>Etudier les limites des fonctions suivantes :
<ol type="a">
<li>$\left(\frac{\operatorname{ch} x}{1+\operatorname{sh} x}\right)^x$ en $+\infty$</li>
<li>$\left(\frac{\operatorname{ch}\sqrt{x}}{\cos x}\right)^{\operatorname{cotan} x}$ en $0^+$</li>
<li>$\left(\operatorname{ch}\sqrt{x+1} - \operatorname{ch}\sqrt{x}\right)^{1/\sqrt{x}}$ en $+\infty$</li>
</ol>
</li>
<li>Résoudre les équations suivantes :
<ol type="a">
<li>$a\operatorname{ch} x + b\operatorname{sh} x = 0$ &nbsp; $(a,b) \in \mathbb{R}^2$</li>
<li>$\sqrt{\operatorname{ch} x} + \sqrt{\operatorname{sh} x} = m$ &nbsp; $m \in \mathbb{R}$</li>
</ol>
</li>
<li>Résoudre le système suivant :

$$
\begin{cases}
\operatorname{ch} x + \operatorname{ch} y = a \\
\operatorname{sh} x + \operatorname{sh} y = b
\end{cases}
\quad a,b \in \mathbb{R}
$$

</li>
<li>Transformer les expressions suivantes :
<ol type="a">
<li>$\operatorname{Argsh}(4x^3+3x)$</li>
<li>$\operatorname{Argth}\sqrt{\frac{\operatorname{ch} x - 1}{\operatorname{ch} x + 1}}$</li>
<li>$f(x) = \operatorname{Argth}\left(\frac{1+3\operatorname{th} x}{3+\operatorname{th} x}\right)$</li>
</ol>
</li>
</ol>

<div class="trnote-bloc" data-type="illisible" data-page="032" data-note="page 032 illisible ou quasi vierge (transparence du verso) — non transcrite"></div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Fonctions circulaires — méthodes</span>

- $\operatorname{Arccos}(-x) = \pi - \operatorname{Arccos} x$
- $\sqrt{1-x^2}$ : poser $x = \sin y$ ou $x = \cos y$
- $\dfrac{1-x^2}{1+x^2}$ : poser $x = \tan y$
- <span class="trnote" data-type="inferé" data-page="033">$\sqrt{\dfrac{1-x}{1+x}}$</span> : poser $x = \cos y$
- lors de manipulation de fonctions circulaires réciproques : poser $x = \operatorname{Arctan} y$ et travailler sur les fonctions circulaires directes
- Equation avec les fonctions circulaires réciproques : vérifier que la solution est unique ou non

**Méthodes pour les résolutions d'équations**

- remplacer $x$ par (au choix) :

$$
\begin{pmatrix}
\sin y & \sin^2 y & \cos\frac{\pi}{2}-y \\
\cos y & \cos^2 y & \sin\frac{\pi}{2}-y \\
\tan y & \tan^2 y &
\end{pmatrix}
$$

- composer par sin, cos, tan et développer avec les formules
- faire attention au coefficient : calculer par exemple $\tan 2x$ puis $\tan 3x$ et $\tan x$ avec les formules (idem pour cos et sin)

</div>

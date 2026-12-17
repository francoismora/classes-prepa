---
layout: chapitre
title: "Équations différentielles"
numero: 13
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Sup"
niveau_slug: "math-sup"
partie: "Analyse"
source: "Math/Math Sup/Analyse/13 Equations différentielles"
pages: 16
---

# Équation différentielle

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Généralités</span>

On considère des fonctions à valeurs réelles ou complexes :

$f : \mathbb{R} \to \mathbb{K}$, $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$ ; $f = f_1 + if_2$, $f' = f'&#95;1 + if'&#95;2$ ; $\alpha \in \mathbb{C}$ s'écrit $\alpha = a + ib$.

$f, g : I \to \mathbb{K}$ : $(x,y) \mapsto f(x)\cdot g(y)$, <span class="trnote" data-type="inferé" data-page="001">$\arg(x+iy)$</span>.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Solution d'une équation différentielle</span>

Une solution de l'équa diff $y' = f(x,y)$ sur $I$ est une application $y : I \to \mathbb{K}$ telle que : $I \subset J_1$, $y(I) \subset J_2$, $y$ dérivable sur $I$ et $y'(x) = f(x,y(x))$ pour tout $x \in I$.

</div>

## I. Équations linéaires du 1er ordre

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Forme générale</span>

équation de la forme $a(x)y' + b(x)y = c(x)$.

</div>

### 1) Dorénavant — hypothèse

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Déf</span>

$a,b,c : I \to \mathbb{K}$, $I$ intervalle de $\mathbb{R}$ (on suppose que $a,b,c$ sont continues sur $I$).

Soit $(E)$ : $a(x)y' + b(x)y = c(x)$. On appelle équation homogène associée à $E$ l'équation $(H)$ : $a(x)y' + b(x)y = 0$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Notation</span>

$\mathcal{Y}&#95;E$ : l'ensemble des solutions de $E$ sur $I$ ; $\mathcal{Y}&#95;H$ : celui de $H$ sur $I$.

</div>

### 2) Structure des solutions

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Prop 1</span>

$\mathcal{Y}&#95;E$ est soit vide, soit un sev de $\mathcal{C}^1(I,\mathbb{K})$ ; si $\mathcal{Y}&#95;E \neq \varnothing$ alors $\mathcal{Y}&#95;E = \mathcal{Y}&#95;H +$ une sol de $E$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Soit $y_0 \in \mathcal{Y}&#95;E$.

$y \in \mathcal{Y}&#95;E \Leftrightarrow a(x)y' + b(x)y = c(x) = a(x)y'&#95;0 + b(x)y_0$

$\Leftrightarrow y - y_0 \in \mathcal{Y}&#95;H$

$\Leftrightarrow y \in y_0 + \mathcal{Y}&#95;H$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

Pour trouver $\mathcal{Y}&#95;E$, il faut résoudre $(H)$ et trouver une solution particulière.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Prop 2</span>

si $a(x) \neq 0$ sur $I$ ($a$ ne s'annule pas sur $I$), $\mathcal{Y}&#95;H$ est une droite vectorielle (sur $\mathbb{K}$) de base $e^{-A}$ où $A$ est une primitive de $\frac{b}{a}$ sur $I$.

cad : $\mathcal{Y}&#95;H = &#92;&#123;\lambda e^{-\int \frac{b}{a}} \mid \lambda \in \mathbb{K}&#92;&#125;$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration (suite)</span>

Déroulé : $y \in \mathcal{Y}&#95;H \Leftrightarrow y' + \frac{b(x)}{a(x)}y = 0$

$\Leftrightarrow e^{F(x)}\left(y' + \frac{b(x)}{a(x)}y\right) = 0$

$y \in \mathcal{Y}&#95;H \Leftrightarrow (y e^{F(x)})' = 0$

$\Leftrightarrow \exists \lambda \in \mathbb{K},\ y e^{F(x)} = \lambda$

$\Leftrightarrow \exists \lambda \in \mathbb{K},\ y = \lambda e^{-F(x)}$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

ex : <span class="trnote" data-type="corrigé" data-page="002" data-note="coefficient « x » confirmé sur le scan p.2">$xy' + y = 0$</span> ; on se place sur $\mathbb{R}^{+&#42;}$ (puis $\mathbb{R}^&#42;$), sur $I$ : $y = \frac{\lambda}{x}$ ; la seule solution sur $\mathbb{R}$ <span class="trnote" data-type="inferé" data-page="002">nulle en $0$</span> est la fonction nulle.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Prop 3</span>

si $a$ ne s'annule pas sur $I$, $\mathcal{Y}&#95;E$ est non vide.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$y \in \mathcal{Y}&#95;E \Leftrightarrow y' + \frac{b(x)}{a(x)}y = \frac{c(x)}{a(x)}$

$\Leftrightarrow (e^{F(x)}y)' = e^{F(x)}\frac{c(x)}{a(x)}$

posons <span class="trnote" data-type="corrigé" data-page="002" data-note="scan p.2 : « posons g(x) = e^{F(x)} c(x)/a(x) » (fonction g, exposant +F)">$g(x) = e^{F(x)}\frac{c(x)}{a(x)}$</span> ; <span class="trnote" data-type="corrigé" data-page="002" data-note="scan p.2 : « g est continue » (et non « y₀ »)">$g$ est continue sur $I$</span> donc admet une primitive $G$ sur $I$

$y \in \mathcal{Y}&#95;E \Leftrightarrow (e^{F}y)' = G'(x)$

i.e. $y = e^{-F(x)}G(x) + \lambda e^{-F(x)}$, $\lambda \in \mathbb{K}$

une sol part de $\mathcal{Y}&#95;E$ est : $y_p = e^{-F(x)}\int \frac{c(t)}{a(t)} e^{F(t)} dt$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

ex : $y' + y = 2$ ;

$y_p = e^{-x}\int_0^x 2e^t dt = 2e^{-x}(e^x - 1) = 2(1 - e^{-x})$

$\mathcal{Y}&#95;E = &#92;&#123;x \mapsto 2 + \lambda e^{-x} \mid \lambda \in \mathbb{C}&#92;&#125;$

</div>

### 3) Méthode de variation de la constante

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Méthode de variation de la constante</span>

1) Résolution de $(H)$ $\to \lambda e^{-F(x)}$

On cherche une sol part de $(E)$ sous la forme $y(x) = \lambda(x) e^{-F(x)}$ avec $\lambda$ dérivable :

$y' = \lambda' e^{-F} + \lambda(-F') e^{-F}$

$a(x)y' + b(x)y = a(x)\left[\lambda' e^{-F} + \lambda\left(-\frac{b}{a}\right)e^{-F}\right] + b(x)\lambda e^{-F} = a(x)\lambda' e^{-F}$

$y \in \mathcal{Y}&#95;E \Leftrightarrow a(x)\lambda' e^{-F} = c(x) \Leftrightarrow \lambda' = \frac{c(x)}{a(x)} e^{F(x)}$

$\lambda$ est une primitive de $\frac{c}{a} e^{F}$.

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

ex : $xy' + y =$ <span class="trnote" data-type="corrigé" data-page="002" data-note="scan p.2 : x/(1+x²) (la p. 3 écrit x²/(1+x²))">$\frac{x}{1+x^2}$</span> ; on se place sur $I = \mathbb{R}^{+&#42;}$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple (suite)</span>

<span class="trnote" data-type="corrigé" data-page="003" data-note="scan p.3 : dénominateurs x²">$y = \frac{\lambda}{x^2}$ sur $I$ ; $y(x) = \frac{\lambda(x)}{x^2}$</span>

<span class="trnote" data-type="corrigé" data-page="003" data-note="scan p.3 : x(λ′(x)/x² − 2λ(x)/x³) + 2λ(x)/x² (termes en λ partiellement raturés sur le scan)">$x\left(\frac{\lambda'(x)}{x^2} - \frac{2\lambda(x)}{x^3}\right) + \frac{2\lambda(x)}{x^2} = \frac{x^2}{1+x^2}$</span>

$\lambda'(x) = \frac{x^2}{1+x^2} = 1 - \frac{1}{1+x^2}$

$\lambda(x) = x - \mathrm{Arctan}~x$

<span class="trnote" data-type="corrigé" data-page="003" data-note="scan p.3 : dernier terme en λ/x²">$y&#95;{sol} : \frac{1}{x} - \frac{\mathrm{Arctan}~x}{x^2} + \frac{\lambda}{x^2}$</span> ($\lambda \in \mathbb{R}$)

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Problème de raccord de solutions</span>

sur $I_2$ : <span class="trnote" data-type="corrigé" data-page="003" data-note="scan p.3 : λ₂/x²">$y = \frac{\lambda_2}{x^2} + y_0$</span> ; sur $I_1$ : <span class="trnote" data-type="corrigé" data-page="003" data-note="scan p.3 : λ₁/x²">$y = \frac{\lambda_1}{x^2} + y_0$</span>, avec $y_0 = \frac{x - \mathrm{Arctan}~x}{x^2}$

Existe-t-il des solutions sur $\mathbb{R}$ ?

si $\lambda \neq 0$ : $y \underset{x \to 0}{\longrightarrow} \pm\infty$ ; pas de prolongement possible

idem si $\lambda_1 = \lambda_2 = 0$ : $y_0$ est-elle sol sur $\mathbb{R}$ ?

Il faut vérifier que $y_0$ est continue, dérivable en $0$ et que, dans ce cas, $0 \times y'(0) + 1 \times y_0(0) = 0$

- $y_0$ est continue en posant $y_0(0) = 0$
- <span class="trnote" data-type="inferé" data-page="003" data-note="équivalent, lu « = x²/3 »">$y_0(x) \sim \frac{x}{3}$</span> voilà
- $y_0$ est dérivable en $0$ et sa dérivée est $\frac{1}{3}$
- $y_0$ est la seule sol sur $\mathbb{R}$

</div>

### 4) Conditions initiales — Problème de Cauchy

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété (problème de Cauchy)</span>

Soit $I$ tel que $a$ ne s'annule pas sur $I$. Soit $(t_0, y_0) \in I \times \mathbb{K}$ ; alors il existe une unique sol de $E$ telle que $y(t_0) = y_0$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Soit $y_0$ une sol part de $E$. Les sol de $E$ sont de la forme $y(t) = y_0(t) + \lambda e^{-F(t)}$ (sol de $(H)$)

$y(t_0) = y_0 \Leftrightarrow y_0(t_0) + \lambda e^{-F(t_0)} = y_0 \Leftrightarrow \lambda = e^{F(t_0)}(y_0 - y_0(t_0))$

on conclut à une unique sol, d'où <span class="trnote" data-type="corrigé" data-page="003" data-note="scan p.3 : y(t) = y₀(t) + (y₀ − y₀(t₀)) e^{F(t₀)−F(t)} (terme y₀(t) ajouté)">$y(t) = y_0(t) + (y_0 - y_0(t_0)) e^{F(t_0) - F(t)}$</span>

</div>

## II. E.D. linéaire du second ordre à coefficients constants

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Forme générale</span>

$ay'' + by' + cy = \varphi(x)$ avec $a,b,c \in \mathbb{K}$, $a \neq 0$.

</div>

### 1) Résolution de l'équation homogène

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Équation homogène</span>

$(H)$ : $ay'' + by' + cy = 0$

a) sur $\mathbb{C}$, $a,b,c \in \mathbb{C}$ constantes :

$\mathcal{Y}&#95;H$ est un sev de $\mathcal{C}^2(\mathbb{R},\mathbb{K})$. Équation caractéristique : $ar^2 + br + c = 0$

On cherche des sol de la forme $e^{rx}$ :

$e^{rx} \in \mathcal{Y}&#95;H \Leftrightarrow e^{rx}(ar^2+br+c) = 0 \Leftrightarrow r$ solution de l'EC

1er cas $\Delta > 0$ : (EC) admet 2 sol $r_1$ et $r_2$ ; $(e^{r_1 x}, e^{r_2 x})$ est une famille libre de $\mathcal{Y}&#95;H$

$\Delta = 0$ : racine double $r_0$ ; $xe^{r_0 x}$ est aussi sol et $(e^{r_0 x}, xe^{r_0 x})$ est une famille libre

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$\mathcal{Y}&#95;H$ est un sev de dim 2 ; si $\Delta > 0$ une base est $(e^{r_1 x}, e^{r_2 x})$ ; si $\Delta = 0$ : $(e^{r_0 x}, xe^{r_0 x})$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

soit $y \in \mathcal{Y}&#95;H$ et $r$ sol de (EC). posons $z = e^{-rx}y$ ; $y$ est dérivable 2 fois sur $\mathbb{R}$

$y = e^{rx}z$

$y' = e^{rx}(rz + z')$

$y'' = e^{rx}(r^2 z + 2rz' + z'')$

$ay'' + by' + cy = 0 \Leftrightarrow e^{rx}\left[(ar^2+br+c)z + (2ar+b)z' + az''\right] = 0$

$z'$ vérif $(2ar+b)z' + az'' = 0$ ; $z' = \lambda e^{-\frac{2ar+b}{a}x} \in \mathcal{C}^1$

$\frac{b}{a} = -r_1 - r_2$, $r = r_1 \Rightarrow \frac{2ar_1+b}{a} = r_1 - r_2$

$z'(x) = \frac{\lambda}{r_2-r_1} e^{(r_2-r_1)x} + c$, $c \in \mathbb{K}$

$z(x) = \frac{\lambda}{(r_2-r_1)^2} e^{(r_2-r_1)x} + cx + c'$, $z \in \mathcal{C}^2$

$y \in \mathrm{Vect}(e^{r_1 x}, e^{r_2 x})$

si $\Delta = 0$ : $z'(x) = \lambda$ ; $z(x) = \lambda x + \mu$ ; $y(x) = e^{r_0 x}(\lambda x + \mu) \in \mathrm{Vect}(e^{r_0 x}, xe^{r_0 x})$

la famille est bien génératrice

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Solutions de l'équation homogène</span>

si $\Delta > 0$ : $\mathcal{Y}&#95;H = &#92;&#123;\lambda e^{r_1 x} + \mu e^{r_2 x} \mid \lambda,\mu \in \mathbb{K}&#92;&#125;$

si $\Delta = 0$ : $\mathcal{Y}&#95;H = &#92;&#123;(\lambda + \mu x)e^{r_0 x} \mid \lambda,\mu \in \mathbb{K}&#92;&#125;$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Cas réel</span>

b) sur $\mathbb{R}$ ($(a,b,c) \in \mathbb{R}^3$, $a \neq 0$) :

1er cas $\Delta > 0$ : $r_1, r_2$ 2 sol $\neq$ de (EC) ; $\mathcal{Y}&#95;H = &#92;&#123;\lambda e^{r_1 x} + \mu e^{r_2 x} \mid \lambda,\mu \in \mathbb{R}^2&#92;&#125;$

si $\Delta = 0$ : $r_0$ racine double de (EC) ; $\mathcal{Y}&#95;H = &#92;&#123;(\lambda + \mu x)e^{r_0 x} \mid \lambda,\mu \in \mathbb{R}^2&#92;&#125;$

si $\Delta < 0$ : $r = \alpha + i\beta$ et $\bar r$ sont les 2 sol de (EC) ; on considère une sol complexe de (E) :

$y = \lambda e^{rx} + \mu e^{\bar r x}$ est sol complexe de $ay''+by'+cy = 0$

avec $r = \alpha + i\beta$, $\lambda = a + ib$ ($(a,b) \in \mathbb{R}^2$) :

$y = e^{\alpha x}\left(\lambda e^{i\beta x} + \mu e^{-i\beta x}\right) = 2e^{\alpha x}\mathrm{Re}(\lambda e^{i\beta x}) = 2e^{\alpha x}(a\cos\beta x - b\sin\beta x)$

$y \in \mathrm{Vect}(e^{\alpha x}\cos\beta x, e^{\alpha x}\sin\beta x)$

réciproquement $e^{\alpha x}\cos\beta x$ et $e^{\alpha x}\sin\beta x$ sont solutions de $(H)$ et forment une famille libre

$\mathcal{Y}&#95;H = &#92;&#123;e^{\alpha x}(\lambda\cos\beta x + \mu\sin\beta x) \mid (\lambda,\mu) \in \mathbb{R}^2&#92;&#125;$

$\mathcal{Y}&#95;H = &#92;&#123;\lambda e^{\alpha x}\cos(\beta x + \varphi) \mid \lambda,\varphi \in \mathbb{R}&#92;&#125;$

</div>

### 2) Résolution de (E)

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$\mathcal{Y}&#95;E$ est un sev affine de $\mathcal{C}^2(\mathbb{R},\mathbb{K})$, direction $\mathcal{Y}&#95;H$ : $\mathcal{Y}&#95;E = \mathcal{Y}&#95;H +$ une sol de $E$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

Pour résoudre $(E)$ on cherche une sol part $y_0$, alors $\mathcal{Y}&#95;E = y_0 + \mathcal{Y}&#95;H$.

Résolution dans le cas où $\varphi(x) = e^{mx}P(x)$, $P \in \mathbb{K}[X]$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété (solution particulière)</span>

Il existe une sol particulière de $E$ de la forme $e^{mx}Q(x)$ avec $Q$ de degré :

- si $\deg P = n$ et $m$ n'est pas racine de (EC) : <span class="trnote" data-type="inferé" data-page="005">degré $n$</span>
- si $\deg P = n$ et $m$ est racine simple de (EC) : <span class="trnote" data-type="inferé" data-page="005">degré $n+1$</span>
- si $\deg P = n$ et $m$ est racine double de (EC) : <span class="trnote" data-type="inferé" data-page="005">degré $n+2$</span>

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Écrivons $P = \sum&#95;{k=0}^{n} a_k x^k$, $Q = \sum&#95;{k=0}^{n} b_k x^k$

$Q' = \sum b_k k x^{k-1} = \sum&#95;{k=0}^{n-1}(k+1)b&#95;{k+1}x^k$

$Q'' = \sum b_k k(k-1)x^{k-2} = \sum&#95;{k=0}^{n-2}(k+2)(k+1)b&#95;{k+2}x^k$

$e^{mx}Q(x) \in \mathcal{Y}&#95;E \Leftrightarrow y = e^{mx}Q$, $a(e^{mx}Q)'' + b(e^{mx}Q)' + c e^{mx}Q = \varphi$

$(e^{mx}Q)' = e^{mx}(Q' + mQ)$

$(e^{mx}Q)'' = e^{mx}(Q'' + 2mQ' + m^2Q)$

$(aQ'' + 2amQ' + am^2Q) + b(Q' + mQ) + cQ = P$

$\Leftrightarrow aQ'' + (2am+b)Q' + (am^2+bm+c)Q = P$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration (suite)</span>

avec $\lambda = 2am+b$ et $\mu = am^2+bm+c = P(m)$ :

$$
(*) \Leftrightarrow \sum_{k=0}^{n+2}\Big[a(k+2)(k+1)b_{k+2} + \lambda(k+1)b_{k+1} + \mu b_k\Big]x^k = \sum_{k=0}^{n} a_k x^k
$$

1er cas : $\mu \neq 0$ i.e. $m$ n'est pas racine de l'EC

$$
(*) \Leftrightarrow \begin{cases}
n = p\\
\forall k \le n-2 : a(k+2)(k+1)b_{k+2} + \lambda(k+1)b_{k+1} + \mu b_k = a_k\\
\lambda n\, b_n + \mu b_{n-1} = a_{n-1}\\
\mu b_n = a_n
\end{cases}
$$

$$
\begin{aligned}
\mu b_n &= a_n\\
\mu b_{n-1} + \lambda n b_n &= a_{n-1}\\
\mu b_{n-2} + \lambda(n-1)b_{n-1} + a n(n-1)b_n &= a_{n-2}\\
&\vdots\\
2a b_2 + \lambda b_1 + \mu b_0 &= a_0
\end{aligned}
$$

<span class="trnote" data-type="corrigé" data-page="006" data-note="dernière ligne du système aligné corrigée d'après le scan p.6 : 2a b₂ + λ b₁ + μ b₀ = a₀">dernière ligne du système aligné : $2a b_2 + \lambda b_1 + \mu b_0 = a_0$</span>

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Résolution du système (*) — trois cas</span>

Système triangulaire de coef diagonaux $\mu \neq 0$. C'est un système de Cramer. Il admet une unique sol $(b_0, b_1, \ldots, b_p)$. Il existe une unique sol de $(E)$ de la forme $e^{mx}Q(x)$.

2ème cas : $\mu = 0$, $\lambda \neq 0$ :

$$
\begin{cases}
2am+b = 0\\
am^2+bm+c = 0
\end{cases}
\Leftrightarrow m \text{ racine simple de (EC)}
$$

$$
(*) \Leftrightarrow \begin{cases}
n = p+1\\
\forall k \le n-2 : a(k+2)(k+1)b_{k+2} + \lambda(k+1)b_{k+1} = a_k\\
\lambda(n+1)b_{n+1} = a_{n-1}
\end{cases}
$$

<span class="trnote" data-type="corrigé" data-page="006" data-note="dernière ligne du système corrigée d'après le scan p.6 : λ(n+1)b_{n+1} = a_{n-1}">dernière ligne du système : $\lambda(n+1)b&#95;{n+1} = a&#95;{n-1}$</span>

Système triangulaire avec des $\lambda$ sur la diagonale. Il existe une unique sol $(b_0,\ldots,b_p)$. On trouve une sol de $(E)$ de la forme $e^{mx}Q(x)$ avec $Q$ de degré $\deg P + 1$.

3ème cas : $\lambda = \mu = 0$ : $m$ racine double de (EC)

$$
(*) \Leftrightarrow \begin{cases}
n = p+2\\
\forall k \le n-2 : a(k+2)(k+1)b_{k+2} = a_k
\end{cases}
$$

Il existe une unique sol $(b_0,\ldots,b_p)$ du système et $Q$ est déterminé <span class="trnote" data-type="illisible" data-page="006">ainsi que les coef $b_0$ et $b_p$</span>.

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

ex : $y'' + y' - 6y = e^{2x}$

$(H)$ a pour solutions $\lambda e^{2x} + \mu e^{-3x}$

on cherche une sol part de $E$ sous la forme $e^{2x}(ax^2+bx+c)$

$(e^{2x}(ax^2+bx+c))' = e^{2x}(ax^2 + (4a+b)x + 2b+c)$

$(e^{2x}(ax^2+bx+c))'' = e^{2x}(ax^2 + (6a+b)x + 4a+4b+c)$

$y''+y'-6y = e^{2x}\big((a+a-6a)x^2 + (6a+b+4a+b-6b)x + (4a+4b+c+2b+c-6c)\big) = e^{2x}$

<span class="trnote" data-type="illisible" data-page="006">$a_n = 1 \Rightarrow a = -\frac{1}{4}$</span>

<span class="trnote" data-type="illisible" data-page="006">$2a+3b = 0 \Rightarrow b = -\frac{2}{5}$</span>

$y = \lambda e^{2x} + \mu e^{-3x} + e^{2x}$<span class="trnote" data-type="illisible" data-page="006">$\big(\ldots\big)$</span>

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Application : second membre trigonométrique</span>

Résolution de $ay''+by'+cy = P(x)\cos(\omega x) - Q(x)\sin(\omega x)$ avec $P,Q \in \mathbb{R}[X]$ (avec $m = i\omega$), avec $a,b,c$ réels ($a \neq 0$) :

(1) On se place dans $\mathbb{C}$ et on résout $ay''+by'+cy = e^{i\omega x}P(x)$ dans $\mathbb{C}$

(2) $z$ est une sol part de $(E')$ alors $y = \mathrm{Re}(z)$ est une solution part de $(E)$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

ex : <span class="trnote" data-type="corrigé" data-page="007" data-note="scan p.7 : y″ + y = x sin x + sin x">$y'' + y = x\sin x + \sin x$</span>

$(H)$ a pour sol $\lambda\cos x + \mu\sin x$

sol particulière de $y'' + y = x\sin x$ : on résout $y'' + y = xe^{ix}$

cherchons une solution sous la forme $y = e^{ix}(ax^2+bx+c)$

$y' = e^{ix}(iax^2 + (2a+ib)x + (b+ic))$

$y'' = e^{ix}(ax^2 + (4ai+b)x + (2ib-2a+c))$

$y'' + y = e^{ix}(2ax^2 + (4ai+2b)x + 2ib-2a+2c) = xe^{ix}$

$= \mathrm{Re}\big((\cos x + i\sin x)(2ax^2 + (4ai+2b)x + 2ib-2a+2c)\big) = x\sin x$

<span class="trnote" data-type="illisible" data-page="007">développement : $(2ax^2+2bx)\cos x + bx\cos x - 2a\cos x + c\cos x - 4a\sin x - 2bx\sin x$</span>

$= (2ax^2 + bx - 2a)\cos x - (4ax+2b)\sin x = x\sin x$

On peut prendre $c = 0$

<span class="trnote" data-type="illisible" data-page="007">$3a^2 + 6bx = x$</span>

il suffit de prendre la partie imaginaire nulle et la partie réelle égale à $x\sin x$

résultat : <span class="trnote" data-type="corrigé" data-page="007" data-note="scan p.7 : y_p = −x²/4 cos x + x/4 sin x">$y_p = -\frac{x^2}{4}\cos x + \frac{x}{4}\sin x$</span>

On cherche une solution part de $y'' + y = \sin x$ $(E_2)$ : $y'' + y = e^{ix}$

on la cherche sous la forme $y = \lambda x e^{ix}$

$\lambda \cdot 2i = 1 \Rightarrow \lambda = -\frac{i}{2}$

une sol part de $(E_2)$ est $y&#95;{p_2} = -\frac{i}{2}x e^{ix}$ ; une sol part de $(E)$ est $y_p + y&#95;{p_2}$

les sol de $(E)$ sont de la forme <span class="trnote" data-type="corrigé" data-page="007" data-note="scan p.7 : coefficient x/4 sin x (et non x/2)">$y = \lambda\cos x + \mu\sin x - \frac{x^2}{4}\cos x + \frac{x}{4}\sin x - \frac{1}{2}\sin x$</span>

</div>

## III. Équations linéaires du second ordre à coefficients non constants

### 1) Équation linéaire du second ordre à coefficients non constants

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Équation à coefficients non constants</span>

$a(x)y'' + b(x)y' + c(x)y = f(x)$

On se place sur $I$ où $a$ ne s'annule pas et $b,c,f$ continues.

Résolution de l'éq. homogène : on admet que c'est un sev de dim 2. Il faut trouver 2 sol indépendantes $y_1, y_2$ ; alors $\mathcal{Y}&#95;H = &#92;&#123;\lambda y_1 + \mu y_2 \mid \lambda,\mu \in \mathbb{K}&#92;&#125;$.

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

ex : <span class="trnote" data-type="corrigé" data-page="007" data-note="scan p.7 : (x+1)y″ − y′ − xy = 0, avec « eˣ est solution »">$(x+1)y'' - y' - xy = 0$</span> ($e^x$ est solution)

cherchons une sol de la forme <span class="trnote" data-type="corrigé" data-page="007" data-note="scan p.7 : y = eˣ z">$y = e^{x}z$</span>

<span class="trnote" data-type="corrigé" data-page="007" data-note="scan p.7 : y′ = eˣ(z′ + z)">$y' = e^{x}(z' + z)$</span>

<span class="trnote" data-type="corrigé" data-page="007" data-note="scan p.7 : (x+1)y″ − y′ − xy = (x+1)z″ + (2x+1)z′ = 0">$(x+1)y'' - y' - xy = (x+1)z'' + (2x+1)z' = 0$</span>

$\frac{b(x)}{a(x)} = \frac{2x+1}{x+1} = 2 - \frac{1}{x+1}$

$z' = \lambda e^{-\int \frac{b}{a}} = \lambda e^{-(2x - \ln&#124;x+1&#124;)}$ <span class="trnote" data-type="illisible" data-page="007">$= \lambda e^{-2x}(x+1)$</span>

$z = \lambda e^{-2x}(ax^2+bx+c)$

<span class="trnote" data-type="corrigé" data-page="007" data-note="scan p.7 : z′ = λe^{−2x}(−2ax² + (2a−2b)x + b−2c) ⇒ a=0, b=−1/2, c=−3/4">$z' = \lambda e^{-2x}(-2ax^2 + (2a-2b)x + b-2c) \Rightarrow a = 0,\ b = -\frac{1}{2},\ c = -\frac{3}{4}$</span>

<span class="trnote" data-type="illisible" data-page="007">$z = \lambda e^{-2x}\left(-\frac{x}{2} - \frac{3}{4}\right)$</span>

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple (suite)</span>

sur $I_0 = ]-\infty, -1[$ ; $I_1 = ]-1, +\infty[$

$z = A(2x+3)e^{-2x}$

<span class="trnote" data-type="corrigé" data-page="008" data-note="scan p.8 : y = A(2x+3)e^{−x} + B eˣ">$y = A(2x+3)e^{-x} + B e^{x}$</span>

<span class="trnote" data-type="corrigé" data-page="008" data-note="scan p.8 : base (eˣ, (2x+3)e^{−x})">$(e^{x}, (2x+3)e^{-x})$</span> base de $\mathcal{Y}&#95;H$

</div>

### 2) Équations à variables séparables

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Équations à variables séparables</span>

Équation de la forme $f(y)y' = g(x)$ ; $f,g$ continues sur $I$.

$G$ primitive de $g$, $F$ primitive de $f$ ; alors $F(y) = G(x)$.

Il faut ensuite exprimer $y$ en fonction de $x$ (ce qui n'est pas toujours possible).

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemples</span>

ex 1 : $y' = \frac{-y^2}{x}$ ; on cherche une solution qui ne s'annule pas

$-\frac{y'}{y^2} = \frac{1}{x}$

$F(y) = G(x)$

$\frac{1}{y} = \ln&#124;x&#124; + c$

$y = \frac{1}{\ln&#124;x&#124; + c}$

ex 2 : <span class="trnote" data-type="corrigé" data-page="008" data-note="ligne peu lisible sur le scan p.8 ; équation 2y + y′(y−3x) = 0 confirmée par l'ex. 10 de la feuille (p. 9)">$2y + y'(y-3x) = 0$</span>

</div>

### 3) Équations homogènes

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Équations homogènes</span>

$y' = f\left(\frac{y}{x}\right)$

1°) on cherche les solutions affines

2°) on cherche les solutions sous forme paramétrique : $y = m(x) x$, $m$ dérivable

On pose $y = m(x) x$

$\frac{dy}{dx} = m(x) + x\frac{dm}{dx} = m(x) + x m'(x) = f(m(x))$

$x dm = [f(m)-m] dx$

équation du type à variables séparables

</div>

## Feuille d'exercices n° 25 — Équations différentielles

<ol class="enonces">
<li>Résoudre les équations différentielles du premier ordre suivantes :
a) $y' + iy = 2$
b) $xy' - y = x^2\cos x$
c) $xy' - y = x^2\cos x + 3x^2 + 3x + 2$
d) $(x-1)y' + y = \ln x$
</li>
<li>Trouver une solution bornée au voisinage de $\frac{\pi}{2}$ de l'équation : $y' + y\tan(x) - y^2 = 0$</li>
<li>Résoudre les équations différentielles suivantes :
a) $y'' - 3y' + 2y = 3\cos x + x\sin x$
b)
$\begin{cases} y'' + 4y' + 5y = e^{-2x}\sin(\omega x)\\ y(0) = 0\\ y'(0) = 0 \end{cases}$
c) $y'' + y' - 2y = e^{-2x} + x$
</li>
<li>Résoudre les deux problèmes de Cauchy suivants :
a)
$\begin{cases} y' = xy^2\\ y(0) = 1 \end{cases}$
b)
$\begin{cases} y' = y^{2/3}\\ y(1) = 1 \end{cases}$
</li>
<li>Résoudre les deux systèmes différentiels suivants :
a)
$\begin{cases} x' = x + y + \sin t\\ y' = -x + 3y \end{cases}$
b)
$\begin{cases} x' = 2x + y + e^{-t}\sin t\\ y' = -x + 2y \end{cases}$
</li>
<li>Résoudre $y''' - y'' + y' - y = 0$.</li>
<li>On considère l'équation différentielle suivante : $(E)$ : <span class="trnote" data-type="corrigé" data-page="009" data-note="scan p.9 : dernier terme 2xy″ (double prime)">$x^2y - y' + 2xy'' = 0$</span>
a) Soit $f$ un $\mathcal{C}^1$ difféomorphisme de $I$ sur $J$. On pose $z(t) = y(f^{-1}(t))$ sur $J$. Trouver l'équation différentielle vérifiée par $z$ sur $J$
b) Résoudre $2f'(x)^2 = &#124;x&#124;$.
c) Résoudre $(E)$. Existe-t-il une solution sur $\mathbb{R}$ ?
</li>
<li>Résoudre les équations suivantes :
a) $y'' - 4y' + 4y = \frac{e^{2x}}{1+x^2}$
b) $y'^2 + y^2 = 1$
c) $y' = \frac{1+y^2}{1+x^2}$
</li>
<li>Résoudre l'équation :
$\begin{cases} 2y + y'(y-3x) = 0 & (E)\\ y(1) = 2 \end{cases}$
(On trouvera les courbes intégrales de $(E)$ sous forme paramétrée.) Comment les différentes courbes intégrales de $(E)$ se déduisent-elles les unes des autres ?
</li>
<li>Quelle forme doit-on donner à un miroir pour que les rayons issus d'un point O soient réfléchis horizontalement ? (On pourra utiliser les coordonnées polaires)</li>
<li>Équation différentielle d'un mouvement de poursuite.
Le mobile $m$ poursuit le mobile $M$. Le vecteur vitesse de $m$ est donc toujours colinéaire et de même sens que le vecteur $\overrightarrow{mM}$. On se place dans les conditions suivantes :
- $M$ a un mouvement rectiligne uniforme
- $m$ se déplace avec une vitesse de norme constante ;
- à l'instant initial $m$ est à une distance $d$ de $M$ et $\overrightarrow{mM}$ est orthogonal à la trajectoire de $M$.
Trouver une équation différentielle du second ordre vérifiée par $y(x)$ où $(x,y(x))$ sont les coordonnées de $m$. À quelle condition $m$ rattrape-t-il $M$ et calculer alors le temps de la course.
</li>
</ol>

<div class="trnote-bloc" data-type="illisible" data-page="010" data-note="page 010 illisible ou quasi vierge (transparence du verso) — non transcrite"></div>

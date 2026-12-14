---
layout: chapitre
title: "Séries de fonctions"
numero: 4
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Spé"
niveau_slug: "math-spe"
partie: "Analyse"
source: "Math/Math Spé/Analyse/04 Séries de fonctions"
pages: 12
---


## I. Les principaux types de convergence

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$A \subset E$ evn, $F$ evn, $(u&#95;n)&#95;{n \geq 0}$ où $\forall n, u&#95;n \in F^A$.

On dit que la série de fonctions $\sum&#95;{n \geq 0} u&#95;n$ converge simplement sur $A$ si la suite $(S&#95;n)&#95;{n \geq 0}$ où $\forall n, S&#95;n = \sum&#95;{k=0}^{n} u&#95;k$ converge simplement (CVS) sur $A$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$\sum u&#95;n$ série de fonctions définie sur $A \to F$. La série $\sum u&#95;n$ CVS sur $A$ ssi $\forall x \in A, \sum u&#95;n(x)$ CV dans $F$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Conséquence</span>

Supposons $\sum u&#95;n$ CVS sur $A$. Alors $\forall x \in A$ : $\sum&#95;{n=0}^{+\infty} u&#95;n(x) = S(x)$, avec $S : x \mapsto S(x) = \lim&#95;{n \to +\infty} \sum&#95;{k=0}^{n} u&#95;k(x)$.

Alors en posant $R&#95;n(x) = S(x) - S&#95;n(x) = \sum&#95;{k=n+1}^{+\infty} u&#95;k(x)$, on a $\lim&#95;{n \to +\infty} R&#95;n(x) = 0$.

**En résumé** : si $\sum u&#95;n$ CVS sur $A$, alors $(R&#95;n) \xrightarrow{CVS} 0$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition 2</span>

$\sum&#95;{n \geq 0} u&#95;n$, où $\forall n \in \mathbb{N}, u&#95;n \in F^A$. On dit que $\sum u&#95;n$ CVU sur $A$ si $(S&#95;n) \xrightarrow{CVU} S$ sur $A$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Conséquence</span>

1) si $\sum u&#95;n$ CVU sur $A$, alors $(R&#95;n) \xrightarrow{CVU} 0$ ;

2) réciproquement, si $\sum u&#95;n$ CVS sur $A$ et $R&#95;n = S - S&#95;n \xrightarrow{CVU} 0$ sur $A$, alors $\sum u&#95;n$ CVU sur $A$ (avec $S(x) = \sum&#95;{k=0}^{+\infty} u&#95;k(x)$) ;

3) autre rédaction : si $\sum u&#95;n$ CVS sur $A$ et $(R&#95;n) \xrightarrow{CVU} 0$, alors $\sum u&#95;n$ CVU sur $A$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition 3</span>

On dit que $\sum u&#95;n$ vérifie Cauchy uniformément sur $A$ si $(S&#95;n)&#95;{n \geq 0}$ vérifie le critère de Cauchy uniforme sur $A$, i.e.

$$
\forall \varepsilon > 0\ \exists N\ |\ \forall n \geq N,\ \forall p \in \mathbb{N},\ \forall x \in A,\ \left\|\sum_{k=n}^{n+p} u_k(x)\right\| \leq \varepsilon
$$

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème de Cauchy</span>

$\sum u&#95;n$, $u&#95;n \in F^A$.

1) si $\sum u&#95;n$ CVU sur $A$, alors $\sum u&#95;n$ vérifie Cauchy uniformément sur $A$ ;

2) si $F$ banach et si $\sum u&#95;n$ vérifie Cauchy uniformément sur $A$, alors $\sum u&#95;n$ CVU sur $A$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition 4 (convergence normale)</span>

$\sum&#95;{n \geq 0} u&#95;n$ où $\forall n \in \mathbb{N}, u&#95;n \in F^A$.

On dit que la série $\sum u&#95;n$ converge normalement sur $A$ s'il existe $(\alpha&#95;n)&#95;{n} \in \mathbb{R}&#95;+^{\mathbb{N}}$ tel que

$$
\forall n,\ \|u_n\|_\infty \leq \alpha_n \quad \text{et} \quad \sum \alpha_n \text{ CV}
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

La relation précédente est équivalente à $\forall n \in \mathbb{N}, \sup&#95;{x \in A} &#92;&#124;u&#95;n(x)&#92;&#124; \leq \alpha&#95;n$.

On se place alors dans $\mathcal{B}(A,F)$, l'ev des applications bornées de $A$ vers $F$, qu'on munit de la norme de la CVU.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$\sum u&#95;n$ série de fonctions de $\mathcal{B}(A,F)$ : alors, si $F$ banach, $\sum u&#95;n$ CVN $\Rightarrow$ $\sum u&#95;n$ CVU dans $(\mathcal{B}(A,F), &#92;&#124;\cdot&#92;&#124;&#95;{\infty})$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$\sum u&#95;n$ série de fonctions $A \to F$, $F$ complet : si la série $\sum u&#95;n$ CVN sur $A$, alors $\sum u&#95;n$ CVU sur $A$.

($\sum u&#95;n$ CVN sur $A$) $\Rightarrow$ ($\sum u&#95;n$ CVS sur $A$).

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Montrons que $\sum u&#95;n$ vérifie Cauchy uniformément sur $A$ : $\forall \varepsilon > 0\ \exists N \in \mathbb{N}\ &#124;\ \forall n \geq N,\ \forall p \in \mathbb{N},$

$$
\left\|\sum_{k=n}^{n+p} u_k\right\|_\infty \leq \sum_{k=n}^{n+p} \|u_k\|_\infty \leq \sum_{k=n}^{n+p} \alpha_k \leq \varepsilon
$$

Comme $\sum \alpha&#95;n$ CV : $\forall \varepsilon > 0\ \exists N\ &#124;\ \forall n \geq N,\ \forall p \geq 0,$

$$
\left|\sum_{k=n+1}^{n+p} \alpha_k\right| \leq \varepsilon
$$

Donc, uniformément, $\sum u&#95;k$ vérifie le critère de Cauchy dans $F$ complet : $\sum u&#95;n$ CVU.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Conséquence</span>

Pour une série de fonctions sur un evn : CVU $\Rightarrow$ CVS, et CVN $\Rightarrow$ CVS (car $\sum &#92;&#124;u&#95;n&#92;&#124;&#95;{\infty}$ CV).

Si $\sum u&#95;n$ CVN sur $A$, alors $\forall x \in A$, $\sum u&#95;n(x)$ CV.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

La série de fonctions, pour $n \geq 1$, $u&#95;n : \mathbb{R} \to \mathbb{R}$,

$$
u_n(x) = \begin{cases} 0 & \text{si } x \neq \frac{1}{n} \\ \frac{1}{n} & \text{si } x = \frac{1}{n} \end{cases}
$$

D'où $\sum u&#95;n$ CVU sur $\mathbb{R}$ et $\sum u&#95;n$ ne CVN pas sur $\mathbb{R}$ (complet).

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Montrons que $\sum u&#95;n$ CVU sur $\mathbb{R}$ : $\forall x \in \mathbb{R}$,

$$
\sum_{k=n+1}^{+\infty} |u_k(x)| \leq \frac{1}{n} < \varepsilon
$$

(avec $x = \frac{1}{n}$ : $\leq \frac{1}{n} < \varepsilon$) ;

ainsi $\forall x \in \mathbb{R}$ : <span class="trnote" data-type="incertain" data-page="002recto" data-note="S_{n+1}(x) ≤ 1/n n'est pas toujours vrai (ex. x = 1 : u_1(1) = 1) ; la majoration utile pour la CVU est celle du reste R_{n+1}(x) = Σ_{k=n+1}^{+∞} u_k(x) ≤ 1/n, ligne au-dessus">$\sum&#95;{k=0}^{n+1} u&#95;k(x) \leq \frac{1}{n}$</span>, d'où $\sum u&#95;n$ CVU sur $\mathbb{R}$.

Supposons (par l'absurde) que $\sum u&#95;n$ CVN sur $\mathbb{R}$ : il existerait $(\alpha&#95;n)&#95;{n \geq 0}$ telle que $\forall x \in \mathbb{R}, \forall n \geq 1, &#124;u&#95;n(x)&#124; < \alpha&#95;n$ ; pour $x = \frac{1}{n}$ : $u&#95;n\left(\frac{1}{n}\right) = \frac{1}{n} \leq \alpha&#95;n$ ; donc $\sum \frac{1}{n}$ CV, absurde.

</div>

### 1) Interprétation fonctionnelle de la CVN

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$F$ banach $(\mathcal{B}(A,F), &#92;&#124;\cdot&#92;&#124;&#95;{\infty})$.

Si $\sum u&#95;n$ CVN sur $A$ alors $u&#95;n \in \mathcal{B}(A,F)$ et on a $(S&#95;n)$ CV dans $(\mathcal{B}(A,F), &#92;&#124;\cdot&#92;&#124;&#95;{\infty})$.

**Résumé** : $\exists (\alpha&#95;n)&#95;{n \geq 0} &#124; \forall n, \sup&#95;{x \in A} &#92;&#124;u&#95;n(x)&#92;&#124; \leq \alpha&#95;n$ et $\sum \alpha&#95;n$ CV, d'où $\sum u&#95;n(x)$ CV dans $F$ ;

d'où si $S&#95;n \to S$ alors $\sum u&#95;n$ <span class="trnote" data-type="inferé" data-page="002recto">CVU</span> sur $A$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

$$
\sum_{n \geq 2} \frac{1}{n} \arctan \frac{x}{n},\quad x \in \mathbb{R}
$$

1) montrons que $\sum u&#95;n$ CVS sur $\mathbb{R}$ ;

2) $\sum u&#95;n$ CVU sur tout compact de $\mathbb{R}$ ;

3) $\sum u&#95;n$ ne CVU pas sur $\mathbb{R}$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) <span class="trnote" data-type="corrigé" data-page="002recto" data-note="scan 002recto : |arctan x| ≤ π/2 (la lecture « ≤ 1 » était une erreur : |arctan| atteint π/2, supérieur à 1)">$\forall x \in \mathbb{R}, &#124;\arctan x&#124; \leq \frac{\pi}{2}$</span> ; $\forall x, &#124;u&#95;n(x)&#124; \leq \frac{&#124;x&#124;}{n^2}$ donc CV ; d'où $\sum u&#95;n(x)$ CV dans $\mathbb{R}$.

2) Soit $K$ compact de $\mathbb{R}$ : $\exists c \geq 0 &#124; K \subset [-c,c]$. $\forall x \in K, &#124;u&#95;n(x)&#124; \leq \frac{c}{n^2}$ ; de même que précédemment, donc $\sum u&#95;n$ CVN sur $K$, et la CVN sur $[-c,c]$ entraîne la CVU sur $[-c,c]$.

3) Supposons que la série de fonctions $\sum u&#95;n$ soit CVU sur $\mathbb{R}$ : alors elle vérifie Cauchy uniformément sur $\mathbb{R}$ :

$$
\forall \varepsilon > 0\ \exists n\ |\ \forall m \geq n,\ \forall x \in \mathbb{R},\ \left|\sum_{k=n+1}^{m} \frac{1}{k} \arctan \frac{x}{k}\right| \leq \varepsilon
$$

En faisant $x \to +\infty$ : $\left&#124;\sum&#95;{k=n+1}^{m} \frac{\pi}{2} \frac{1}{k}\right&#124; \leq \varepsilon$, ce que l'on contredit avec la <span class="trnote" data-type="inferé" data-page="002recto">divergence</span> de la série harmonique, ce qui est absurde.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

Pour $n \geq 1$, $f&#95;n : \mathbb{R} \to \mathbb{R}$,

$$
f_n(x) = \begin{cases} x^2 \sin \frac{1}{nx} & \text{si } x \neq 0 \\ 0 & \text{si } x = 0 \end{cases}
$$

1) $f&#95;n \in \mathcal{C}(\mathbb{R}, \mathbb{R})$ ; $&#92;&#124;\sin&#92;&#124;&#95;{\infty} \leq 1$ ;

$\forall x \in \mathbb{R}$ fixé, $&#124;f&#95;n(x)&#124; \leq \frac{x^2}{n&#124;x&#124;} = \frac{&#124;x&#124;}{n} \to 0$ ;

2) $(f&#95;n) \xrightarrow{CVS} 0$ ;

3) $(f&#95;n) \xrightarrow{CVU} 0$ sur tout $K$ compact de $\mathbb{R}$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite)</span>

3) $\forall n \geq 1, K \subset ]-a,a[$ ; $\forall x \in K, &#92;&#124;f&#95;n(x)&#92;&#124; \leq \frac{a^2}{n} \to 0$ ;

$\sup &#92;&#124;f&#95;n&#92;&#124;&#95;{\infty} \not\to 0$ : si $\forall \varepsilon > 0\ \exists n&#95;0\ \forall n \geq n&#95;0\ \forall x \in \mathbb{R}&#42;, x^2\left&#124;\sin \frac{1}{nx}\right&#124; \leq \varepsilon$, alors, en posant $y = \frac{1}{n&#124;x&#124;}$ : $\forall y \in ]0, y&#42;[, &#124;\sin y&#124; \leq \varepsilon$ ;

d'où $\lim&#95;{y \to 0} &#124;\sin y&#124; \leq \lim&#95;{y \to 0} \varepsilon$, i.e. $1 \leq 0$ : absurde.

</div>

## II. Propriétés analytiques de la somme d'une série de fonctions

### 1) Continuité

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème 1</span>

$\sum&#95;{n \geq 0} u&#95;n$ où $u&#95;n \in F^A$, $a \in A$ <span class="trnote" data-type="inferé" data-page="002verso">($A \subset E$, $F$ evn)</span>.

On suppose $\forall n, u&#95;n$ continue en $a$, et $\sum u&#95;n$ CVU sur $A$.

Alors $S = \sum&#95;{n=0}^{+\infty} u&#95;n$ est continue en $a$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$S&#95;n = \sum&#95;{k=0}^{n} u&#95;k$ ; d'après la propriété précédente, $(S&#95;n)$ CVU vers $S = \sum u&#95;n$ ; en appliquant le théorème de continuité sous les limites CVU, on en déduit que $S$ est continue en $a$ ;

i.e. $\lim&#95;{x \to a} \sum&#95;{n=0}^{+\infty} u&#95;n(x) = \left(\sum&#95;{n=0}^{+\infty} u&#95;n\right)(a) = \sum&#95;{n=0}^{+\infty} u&#95;n(a)$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire 2</span>

$\sum u&#95;n$ série de fonctions $A \to F$ : si $\forall n, u&#95;n \in \mathcal{C}(A,F)$ et si $\sum u&#95;n$ CVU sur $V$ (compact de $A$), alors $\sum&#95;{n=0}^{+\infty} u&#95;n \in \mathcal{C}(A,F)$.

On en déduit : pour $a \in A$, $S = \lim S&#95;n$ et $\forall K$ compact de $A$, $S&#124;&#95;{K}$ est continue sur $K$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire</span>

$\sum u&#95;n$ série de fonctions $A \to F$ : on suppose $\forall n, u&#95;n \in \mathcal{C}(A,F)$ et $\sum u&#95;n$ CVU sur $A$ ; alors $\sum&#95;{n=0}^{+\infty} u&#95;n \in \mathcal{C}(A,F)$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

$\sum&#95;{n \geq 2} \frac{1}{n} \arctan \frac{x}{n}$ CVU (CVN) sur tout compact $K \subset \mathbb{R}$ ;

$f(x) = \sum&#95;{n \geq 2} \frac{1}{n} \arctan \frac{x}{n}$ est continue sur $\mathbb{R}$.

</div>

### 2) Interversion de limites (hp)

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (interversion des limites)</span>

$F$ Banach ; $\sum u&#95;n$ série de fonctions, $u&#95;n \in F^A$, $a \in A$.

On suppose :

1) $\sum u&#95;n$ CVU sur $A$ (alors $S = \sum u&#95;n$) ;

2) $\forall n \in \mathbb{N}, \lim&#95;{x \to a} u&#95;n(x) = \alpha&#95;n$.

Alors :

1) $\sum \alpha&#95;n$ CV ;

2) $\lim&#95;{x \to a} \sum&#95;{n=0}^{+\infty} u&#95;n(x) = \sum&#95;{n=0}^{+\infty} \lim&#95;{x \to a} u&#95;n(x)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\forall n, S&#95;n = \sum&#95;{k=0}^{n} u&#95;k$ ; $\lim&#95;{x \to a} S&#95;n(x) = \sum&#95;{k=0}^{n} \lim&#95;{x \to a} u&#95;k(x) = \sum&#95;{k=0}^{n} \alpha&#95;k$.

D'après le théorème sur l'interversion des limites appliqué aux suites de fonctions : $\sum&#95;{k=0}^{n} \alpha&#95;k$ est CV.

Et en appliquant le 2ème résultat de ce théorème :

$$
\lim_{x \to a} S(x) = \lim_{x \to a} \sum_{n=0}^{+\infty} u_n(x) = \sum_{n=0}^{+\infty} \alpha_n = \sum_{n=0}^{+\infty} \lim_{x \to a} u_n(x)
$$

i.e. $\lim&#95;{x \to a} \lim&#95;{n \to +\infty} \sum&#95;{k=0}^{n} u&#95;k(x) = \lim&#95;{n \to +\infty} \lim&#95;{x \to a} \sum&#95;{k=0}^{n} u&#95;k(x)$.

</div>

### 3) Intégrabilité

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème 2</span>

$u&#95;n \in \mathbb{R}^{[a,b]}$. On suppose :

1) $\sum u&#95;n$ CVU sur $[a,b]$ ;

2) $\forall n, u&#95;n \in \mathcal{R}([a,b], \mathbb{R})$.

Alors :

$$
\int_a^b \sum_{n=0}^{+\infty} u_n(x)\, \mathrm{d}x = \sum_{n=0}^{+\infty} \int_a^b u_n(x)\, \mathrm{d}x
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$S&#95;n = \sum&#95;{k=0}^{n} u&#95;k \in \mathcal{R}([a,b], \mathbb{R})$ ; $S&#95;n \xrightarrow{CVU} S = \sum&#95;{n=0}^{+\infty} u&#95;n(x)$ sur $[a,b]$.

D'après le théorème d'intégrabilité des suites de fonctions :

$$
\int_a^b S(x)\, \mathrm{d}x = \lim_{n \to +\infty} \int_a^b S_n(x)\, \mathrm{d}x
$$

i.e. $\int&#95;a^b \left(\sum&#95;{n=0}^{+\infty} u&#95;n(x)\right) \mathrm{d}x = \lim&#95;{n \to +\infty} \int&#95;a^b \sum&#95;{k=0}^{n} u&#95;k(x)&#92;&#44; \mathrm{d}x = \sum&#95;{n=0}^{+\infty} \int&#95;a^b u&#95;k(x)&#92;&#44; \mathrm{d}x$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème 2′</span>

$(u&#95;n)&#95;{n \geq 0} \in (\mathbb{R}^{[a,b]})&#95;{\mathbb{N}}$. On suppose :

1) $\forall n, u&#95;n \in \mathcal{R}([a,b], \mathbb{R})$ ;

2) $\sum u&#95;n$ CVU sur $[a,b]$ vers $S$.

Alors :

1) $\sum&#95;{n=0}^{+\infty} u&#95;n \in \mathcal{R}([a,b], \mathbb{R})$ ;

2)

$$
\int_a^b \left(\sum_{n=0}^{+\infty} u_n(x)\right) \mathrm{d}x = \sum_{n=0}^{+\infty} \int_a^b u_n(x)\, \mathrm{d}x
$$

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème 2″</span>

$E$ un Banach ; $(u&#95;n)&#95;{n \geq 0} \in (E&#95;{[a,b]})&#95;{\mathbb{N}}$. On suppose :

1) $\forall n, u&#95;n \in \mathcal{R}([a,b], E)$ ;

2) $\sum u&#95;n$ CVU sur $[a,b]$ vers $S$.

Alors :

1) $\sum&#95;{n=0}^{+\infty} u&#95;n \in \mathcal{R}([a,b], E)$ ;

2)

$$
\int_a^b \sum_{n=0}^{+\infty} u_n(x)\, \mathrm{d}x = \sum_{n=0}^{+\infty} \int_a^b u_n(x)\, \mathrm{d}x
$$

</div>

### 4) Dérivabilité

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème 3</span>

$(u&#95;n)&#95;{n \geq 0} \in (\mathbb{R}^{[a,b]})&#95;{\mathbb{N}}$. On suppose :

1) $\exists x&#95;0 \in [a,b] / \sum&#95;{n=0}^{+\infty} u&#95;n(x&#95;0)$ CV ;

2) $\forall n, u&#95;n \in \mathcal{C}^1([a,b], \mathbb{R})$ et $\sum u&#95;n'$ CVU sur $[a,b]$ vers $\sum u&#95;n'$.

Alors :

1) $\sum u&#95;n$ CVU sur $[a,b]$ vers $\sum u&#95;n$ ;

2) $\sum&#95;{n=0}^{+\infty} u&#95;n$ est dérivable sur $[a,b]$ (vers $\sum u&#95;n'$) : $\forall x \in [a,b], \sum&#95;{n=0}^{+\infty} u&#95;n'(x) = \left(\sum&#95;{n=0}^{+\infty} u&#95;n\right)'(x)$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème 3′</span>

$I$ intervalle de $\mathbb{R}$ : $E$ banach ; $(u&#95;n)&#95;{n \geq 0} \in (\mathcal{C}^1(I, E))&#95;{\mathbb{N}}$. On suppose :

1) $\forall n, u&#95;n \in \mathcal{C}^1(I, E)$ ;

2) $\exists x&#95;0 \in I / \sum u&#95;n(x&#95;0)$ CV ;

3) $\sum u&#95;n'$ CVU sur $I$.

Alors :

1) $\sum u&#95;n$ CVS sur $I$ vers $\sum u&#95;n$ ;

2) $\sum u&#95;n$ CVU sur tout segment borné de $I$ ;

3) $\sum&#95;{n=0}^{+\infty} u&#95;n$ est dérivable sur $I$ et $\left(\sum&#95;{n=0}^{+\infty} u&#95;n\right)' = \sum u&#95;n'$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

**Au programme** : seul le cas $E = \mathbb{R}$ est exigé.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

$f(x) = \sum&#95;{n=1}^{+\infty} \frac{1}{n^2} \arctan \frac{x}{n}$ ; on montre que $f \in \mathcal{C}^1(\mathbb{R}, \mathbb{R})$.

$u&#95;n := x \mapsto \frac{1}{n^2} \arctan \frac{x}{n}$ sur $\mathbb{R}$.

1) $\forall n, u&#95;n(x) = \frac{1}{n^2} \arctan \frac{x}{n}$ ; $\forall x, &#124;u&#95;n(x)&#124; \leq \frac{\pi}{2n^2}$ ;

2) $\exists x&#95;0 \in \mathbb{R} / \sum u&#95;n(x&#95;0)$ CV ;

3) $\sum u&#95;n'$ : <span class="trnote" data-type="inferé" data-page="003verso">$u&#95;n'(x) = \frac{1}{n(n^2+x^2)}$</span>, et $\frac{1}{n^2x^2+n^2} \leq \frac{1}{n^2} = \alpha&#95;n$ ; $\sum \frac{1}{n^2}$ CVN sur $\mathbb{R}$ donc CVU sur $\mathbb{R}$.

On peut alors donner la limite de $f'$ : $\forall \varepsilon > 0\ \exists N\ &#124;\ \forall n \geq N,$

<span class="trnote" data-type="inferé" data-page="003verso">

$$
\sum_{k=n+1}^{+\infty} |u_k'(x)| \leq \sum_{k=n+1}^{+\infty} \frac{1}{k^2} \leq \varepsilon
$$

</span>

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Rappel (fin du chapitre précédent, haut de page)</span>

$\forall n\in\mathbb{N}$, $\dfrac{1}{n^{2}+\alpha x^{2}}\xrightarrow[n\to\infty]{}0$ et $\displaystyle\sum&#95;{n>N}\dfrac{1}{n^{2}+\alpha x^{2}}\le\varepsilon$ pour $x\ge a$ <span class="trnote" data-type="inferé" data-page="004recto">(lecture partielle)</span>

$E=\mathbb{K}$, $A\subset\mathbb{K}$, $f&#95;n:A\to E$, $x\mapsto f&#95;n(x)$ <span class="trnote" data-type="inferé" data-page="004recto">(détail de la ligne peu lisible)</span>

</div>

## III. Approximation de fonctions sur un segment

### 1) Les fonctions en escalier et les fonctions réglées

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Subdivisions d'un segment</span>

Soit $[a,b]$ avec $a<b$. Une **subdivision** de $[a,b]$ est la donnée d'une suite finie
$$
\sigma=(a_{0}=a<a_{1}<\cdots<a_{p}=b)
$$
Les $a&#95;i$ sont les **bornes** de la subdivision $\sigma$.

On note $\mathcal{S}(a,b)$ l'ensemble des subdivisions de $[a,b]$. À une subdivision $\sigma\in\mathcal{S}(a,b)$, $\sigma=(a&#95;0,\dots,a&#95;p)$, on associe l'ensemble de ses bornes
$$
S(\sigma)=\{a_{0},\dots,a_{p}\}
$$

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Raffinement</span>

Soient $\sigma,\sigma'\in\mathcal{S}(a,b)$. On dit que $\sigma'$ **raffine** $\sigma$ si $S(\sigma)\subset S(\sigma')$, c'est-à-dire si $\sigma'\in\mathcal{S}(a,b)$ a pour ensemble de bornes $S'=S\cup S'$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Fonctions en escalier</span>

Soit $f:[a,b]\to E$. On dit que $f$ est une **fonction en escalier** si
$$
\exists\sigma=(a_{0}=a,\dots,a_{p}=b)\in\mathcal{S}(a,b)\ \text{telle que}\ \forall k\in\{0,\dots,p-1\},\ f_{|]a_{k},a_{k+1}[}\ \text{est constante.}
$$

**Extension** : $f:I\to E$, où $I$ est un intervalle de $\mathbb{R}$, est en escalier sur $I$ s'il existe une suite finie $a&#95;0<a&#95;1<\cdots<a&#95;p$ avec $(a&#95;0,a&#95;p)\in\mathbb{R}^{2}$, $a&#95;p=\sup I$ <span class="trnote" data-type="inferé" data-page="004recto">(et $a&#95;0=\inf I$)</span>, telle que $f$ soit constante sur chaque $]a&#95;i,a&#95;{i+1}[$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Fonctions en escalier bornées</span>

Toute fonction en escalier sur $I$ est bornée ; la réciproque est fausse.

</div>

<div class="bloc contre-exemple" markdown="1">
<span class="bloc-titre">Contre-exemple (fonction de Dirichlet)</span>

$$
x\mapsto\begin{cases}1 & \text{si }x\in\mathbb{Q}\\ 0 & \text{si }x\in\mathbb{R}\setminus\mathbb{Q}\end{cases}
$$
n'est en escalier sur aucun intervalle non réduit à un point.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Notation</span>

$$
E^{[a,b]}=\{\text{fonctions }[a,b]\to E\}
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Espace vectoriel des fonctions</span>

$E^{[a,b]}$, muni des lois usuelles, est un $\mathbb{K}$-espace vectoriel.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Fonctions continues par morceaux</span>

Soit $f:[a,b]\to E$. On dit que $f$ est **continue par morceaux** sur $[a,b]$ si
$$
\exists\sigma=(a_{0}=a<\cdots<a_{p}=b)\in\mathcal{S}(a,b)\ \text{telle que}\ \forall k\in\{0,\dots,p-1\},\ f_{|]a_{k},a_{k+1}[}\ \text{se prolonge en une fonction continue sur }[a_{k},a_{k+1}].
$$

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Notation</span>

$$
C_m([a,b],E)=\{f:[a,b]\to E\ \text{continues par morceaux sur }[a,b]\}\quad(\text{« morceaux »})
$$

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

Schéma : le graphe d'une fonction en escalier sur $[a&#95;0,a&#95;3]$ (paliers sur $[a&#95;0,a&#95;1]$, $[a&#95;1,a&#95;2]$, $[a&#95;2,a&#95;3]$).

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Espace vectoriel</span>

$C&#95;m([a,b],E)$ est un $\mathbb{K}$-espace vectoriel (muni des lois de $E^{[a,b]}$).

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Fonctions réglées — condition locale</span>

Soit $f:I\to E$ et $a\in I$. Lorsque $a$ est un point de discontinuité de $f$ :
1) si $a$ est intérieur à $I$ : les limites à gauche et à droite de $f$ en $a$ existent dans $E$ ;
2) si $a=\inf I$ : $f$ admet une limite à droite finie en $a$ ;
3) si $a=\sup I$ : $f$ admet une limite à gauche finie en $a$.

Lorsque $a$ n'est pas un point de discontinuité de $f$ (c'est-à-dire $f$ continue en $a$), aucune condition supplémentaire.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

$x\mapsto\sin\dfrac{1}{x}$, prolongée par $0$ en $0$, n'est pas réglée en $0$ (pas de limite en $0$).

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Fonctions réglées</span>

$f:I\to E$ est une **fonction réglée** si
$$
\forall a\in I,\quad \lim_{\substack{x\to a\\ x<a}}f(x)\in E\quad\text{et}\quad \lim_{\substack{x\to a\\ x>a}}f(x)\in E
$$
c'est-à-dire si $f$ admet en tout point de $I$ une limite à gauche et une limite à droite finies.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Notation</span>

$$
C([a,b],E)=\{f:[a,b]\to E\mid f\ \text{continue sur }[a,b]\}
$$
(aussi noté $C^{0}([a,b],E)$).

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Espace vectoriel</span>

$C([a,b],E)$ est un $\mathbb{K}$-espace vectoriel de $E^{[a,b]}$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Notation</span>

$$
R(I,E)=\{f\in E^{I}\mid f\ \text{réglée}\}
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre"><span class="trnote" data-type="corrigé" data-page="005recto" data-note="scan 005recto : la chaîne d'inclusions se poursuit par ⊂ E^{[a,b]}">Inclusions</span></span>

$$
C([a,b],E)\subset C_m([a,b],E)\subset R([a,b],E)\subset E^{[a,b]}
$$

</div>

### 2) Les théorèmes d'approximation (escalier, continues, C¹ par morceaux)

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Norme uniforme sur les fonctions continues par morceaux</span>

Soit $E$ un $\mathbb{K}$-evn et $a<b$. Alors
$$
C_m([a,b],E)\to\mathbb{R},\quad f\mapsto\|f\|_{\infty}=\sup_{t\in[a,b]}\|f(t)\|
$$
est une norme sur $C&#95;m([a,b],E)$ (norme de la convergence uniforme, notée $&#92;&#124;\cdot&#92;&#124;&#95;\infty$).

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$C&#95;m([a,b],E)$ s'injecte dans $\mathcal{B}([a,b],E)$ (fonctions bornées sur $[a,b]$), sur lequel on dispose d'une norme uniforme.

Soit $f\in C&#95;m([a,b],E)$ : il existe $\sigma=(a&#95;0=a<\cdots<a&#95;p=b)\in\mathcal{S}([a,b])$ telle que, pour tout $k\in&#92;&#123;0,\dots,p-1&#92;&#125;$, <span class="trnote" data-type="inferé" data-page="004verso" data-note="restriction écrite f_{|[…]} (accolade ouvrante ajoutée)">$f&#95;&#124;]a&#95;{k},a&#95;{k+1}[$}</span> se prolonge continuement sur $[a&#95;k,a&#95;{k+1}]$. Sur $[a,b]$, en notant
$$
\tilde{f}:[a,b]\to E,\quad x\mapsto\begin{cases}
\tilde{f}_{k}(x) & x\in\,]a_{k},a_{k+1}[\\
\lim_{x\to a_{k}^{+}}f(x) & x=a_{k}\\
\lim_{x\to a_{k+1}^{-}}f(x) & x=a_{k+1}
\end{cases}
$$
Donc $\tilde{f}$ est continue sur le compact $[a&#95;k,a&#95;{k+1}]$, donc bornée ; d'où $\tilde{f}$ est bornée par un certain $M$, et $f$ est bornée :
$$
\|f\|_{\infty}\le\max_{0\le k\le p}\|\tilde{f}_{k}\|_{\infty}<+\infty
$$
(les valeurs aux bornes étant les $\tilde{f}(a&#95;k)$).

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Récapitulatif des inclusions</span>

$$
C([a,b],E)\subset C_m([a,b],E)\subset\mathcal{B}([a,b],E),\qquad C_m([a,b],E)\subset R([a,b],E)
$$

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème 1</span>

Soit $f\in C([a,b],E)$. Alors
$$
\forall\varepsilon>0\ \exists\varphi\in\mathscr{E}([a,b],E)\ \big|\ \forall x\in[a,b],\ \|f(x)-\varphi(x)\|\le\varepsilon
$$
On dit que $\varphi$ est une **approximation uniforme à $\varepsilon$ près** de $f$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Rappel — formulation séquentielle et équivalences</span>

Soit $f\in C([a,b],E)$ : il existe $(\varphi&#95;{n})&#95;{n\in\mathbb{N}}\in\mathscr{E}([a,b],E)^{\mathbb{N}}$ telle que $(\varphi&#95;{n})\xrightarrow[n\to\infty]{CVU}f$ sur $[a,b]$.

Diverses formes d'équivalence entre « $\forall\varepsilon>0$, il existe… » :
1°) $\exists(\varphi&#95;{n})&#95;{n}\in\mathscr{E}([a,b],E)^{\mathbb{N}},\ \forall n\ &#92;&#124;f-\varphi&#95;{n}&#92;&#124;&#95;\infty\le\dfrac{1}{n}$ ;
2°) $(\varphi&#95;{n})$ converge uniformément vers $f$ quand $n\to\infty$ : $\forall\varepsilon>0\ \exists n&#95;0$ tel que $\forall n\ge n&#95;0$, $&#92;&#124;f-\varphi&#95;{n}&#92;&#124;&#95;\infty\le\varepsilon$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration du théorème 1</span>

D'après le théorème d'Heine : $\forall\varepsilon>0\ \exists\eta>0$ tel que $\forall(u,v)\in[a,b]^{2}$, $&#124;u-v&#124;<\eta\Rightarrow&#92;&#124;f(u)-f(v)&#92;&#124;\le\varepsilon$.

Prenons une subdivision $\sigma=(a&#95;0=a<\cdots<a&#95;p=b)$ telle que $\forall k\in&#92;&#123;0,\dots,p-1&#92;&#125;$, $a&#95;{k+1}-a&#95;k\le\eta$. Pour tout $k\in&#92;&#123;0,\dots,p-1&#92;&#125;$, posons
$$
\varphi(x)=\begin{cases}
f(a_{k}) & x\in[a_{k},a_{k+1}[\\
f(b) & x=b
\end{cases}
$$
Alors $\varphi\in\mathscr{E}([a,b],E)$.

Prenons $x\in[a,b]$ : si $x=b$, alors $\varphi(x)-f(x)=0$ ; si $x<b$, il existe $k$ tel que $x\in&#92;&#44;]a&#95;k,a&#95;{k+1}[$ et $&#92;&#124;f(x)-f(a&#95;k)&#92;&#124;=&#92;&#124;f(x)-\varphi(x)&#92;&#124;\le\varepsilon$.

Donc $&#92;&#124;f-\varphi&#92;&#124;&#95;\infty\le\varepsilon$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème 2</span>

Soit $f\in C&#95;m([a,b],E)$. Alors
$$
\forall\varepsilon>0\ \exists\varphi\in C([a,b],E)\ /\ \|f-\varphi\|_{\infty}\le\varepsilon
$$
(c'est-à-dire <span class="trnote" data-type="inferé" data-page="005verso">$\overline{C([a,b],E)}=C&#95;m([a,b],E)$</span> pour la norme uniforme).

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration du théorème 2</span>

Comme $f\in C&#95;m([a,b],E)$ : il existe $\sigma=(a&#95;0=a<\cdots<a&#95;p=b)\in\mathcal{S}([a,b])$ telle que, pour tout $k\in&#92;&#123;0,\dots,p-1&#92;&#125;$, $f$ se prolonge continuement sur $[a&#95;k,a&#95;{k+1}]$. Soit
$$
\tilde{f}_{k}:[a_{k},a_{k+1}]\to E,\quad x\mapsto\begin{cases}
f(x) & x\in\,]a_{k},a_{k+1}[\\
\lim_{x\to a_{k}^{+}}f(x) & x=a_{k}\\
\lim_{x\to a_{k+1}^{-}}f(x) & x=a_{k+1}
\end{cases}
$$
Alors il existe $\varphi&#95;k\in C([a&#95;k,a&#95;{k+1}],E)$ telle que $&#92;&#124;\tilde{f}^{k}-\varphi&#95;{k}&#92;&#124;\le\varepsilon$ (théorème 1). Soit $\sigma'=\bigcup&#95;{k}&#92;&#123;a&#95;{k}&#92;&#125;\in\mathcal{S}([a,b])$ la subdivision associée. Soit
$$
\varphi:[a,b]\to E,\quad x\mapsto\begin{cases}
\varphi_{k}(x) & x\in\,]a_{k},a_{k+1}[\\
f(a_{k}) & x=a_{k}
\end{cases}
$$
Alors $\varphi\in C([a,b],E)$ et, pour tout $x\in[a,b]$, $&#92;&#124;f(x)-\varphi(x)&#92;&#124;\le\varepsilon$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (fin)</span>

Alors 2 cas se présentent :
1) si $x=a&#95;k$ : $\varphi(x)-\tilde{f}(x)=0$ ;
2) si $x\in&#92;&#44;]a&#95;k,a&#95;{k+1}[$ : $&#92;&#124;\tilde{f}(x)-f(x)&#92;&#124;=&#92;&#124;\varphi&#95;{k}(x)-f&#95;{k}(x)&#92;&#124;\le\varepsilon$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème 3</span>

Soit $f\in C([a,b],E)$. Alors
$$
\forall\varepsilon>0\ \exists\varphi\in C^{1}_{m}([a,b],E)\ \big|\ \|f-\varphi\|_{\infty}\le\varepsilon
$$
c'est-à-dire <span class="trnote" data-type="inferé" data-page="006recto" data-note="sous-script peu lisible sur le scan">$\overline{C^{1}&#95;m([a,b],E)}=C([a,b],E)$</span>.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration du théorème 3</span>

Théorème d'Heine : il existe $\eta>0$, module de continuité uniforme de $f$ sur $[a,b]$. Soit $\sigma=(a&#95;0=a<\cdots<a&#95;p=b)$ telle que $\forall k\in&#92;&#123;0,\dots,p-1&#92;&#125;$, $a&#95;{k+1}-a&#95;k\le\eta$. Posons
$$
\varphi:[a,b]\to E,\quad x\mapsto\begin{cases}
\dfrac{f(a_{k+1})-f(a_{k})}{a_{k+1}-a_{k}}\,(x-a_{k})+f(a_{k}) & x\in[a_{k},a_{k+1}[\\
f(b) & x=b
\end{cases}
$$
Soit $\varphi\in C^{1}&#95;m([a,b],E)$.

Soit $x\in&#92;&#44;]a&#95;k,a&#95;{k+1}[$ : alors il existe $k$ tel que $a&#95;k<x<a&#95;{k+1}$ et
$$
\|\varphi(x)-f(x)\|\le\frac{x-a_{k}}{a_{k+1}-a_{k}}\,\|f(a_{k+1})-f(a_{k})\|+\|f(a_{k})-f(x)\|\le 1\times\varepsilon+\varepsilon
$$

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème 3' (preuve admise)</span>

Si $f:[a,b]\to E$ est réglée, alors
$$
\forall\varepsilon>0\ \exists\varphi\in\mathscr{E}([a,b],E)\ /\ \forall x\in[a,b],\ \|f(x)-\varphi(x)\|\le\varepsilon
$$

</div>

<ol class="enonces">
<li>Soit $E$ un espace de Banach et $(\varphi&#95;{n})\in\mathscr{E}([a,b],E)^{\mathbb{N}}$ convergeant uniformément sur $[a,b]$ vers une fonction $f$. Montrer que $f$ admet en chaque point de $[a,b]$ une limite à droite et une limite à gauche.</li>
</ol>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Lemme</span>

Toute $f\in\mathscr{E}([a,b],E)$ est réglée sur $[a,b]$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration du lemme</span>

Soit $y\in&#92;&#44;]a,b[$ et $\varepsilon>0$. Comme $(\varphi&#95;{n})$ converge uniformément vers $f$ sur $[a,b]$ :
$$
\forall\varepsilon>0\ \exists n_{0}\ \forall n\ge n_{0}\ \forall x\in[a,b],\ \|\varphi_{n}(x)-f(x)\|\le\varepsilon
$$
Alors, pour $y'$ assez proche de $y$ :
$$
\|f(y)-f(y')\|\le\|f(y)-\varphi_{n}(y)\|+\|\varphi_{n}(y)-\varphi_{n}(y')\|+\|\varphi_{n}(y')-f(y')\|
$$
donc
$$
\|f(y)-f(y')\|\le\varepsilon+\|\varphi_{n}(y)-\varphi_{n}(y')\|+\varepsilon
$$
et, $\varphi&#95;{n}$ étant en escalier (constante au voisinage de $y$), $&#92;&#124;\varphi&#95;{n}(y)-\varphi&#95;{n}(y')&#92;&#124;=0$ pour $y'$ assez proche de $y$ : ainsi $f$ admet une limite à droite en $y$ (de même à gauche). Donc il existe $U\in\mathcal{V}(y)$ telle que, pour tout $y'\in U\cap&#92;&#44;]a,b[$, $&#92;&#124;f(y^{+})-f(y')&#92;&#124;\le\varepsilon$ <span class="trnote" data-type="inferé" data-page="006recto">(fin de la démonstration peu lisible)</span>.

</div>

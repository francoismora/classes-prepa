---
layout: chapitre
title: "Continuités"
numero: 4
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Sup"
niveau_slug: "math-sup"
partie: "Analyse"
source: "Math/Math Sup/Analyse/04 Continuités"
pages: 26
---

## I. Continuité en un point sur une partie

Not. : $f : A \subset \mathbb{R} \to \mathbb{R}$, $x_0 \in A$, $f(x_0)$ existe.

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition 1</span>

On dit que $f$ est continue en $x_0$ ssi $\lim&#95;{x \to x_0, x \in A} f(x)$ existe et vaut $f(x_0)$.

</div>

Caractérisation :

$$\forall \varepsilon > 0\ \exists \alpha > 0\ \forall x \in A \quad (&#124;x-x_0&#124; < \alpha \Rightarrow &#124;f(x)-f(x_0)&#124; < \varepsilon)$$

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition 2</span>

On dit que $f$ est continue à droite (resp. à gauche) en $x_0$ ssi $\lim&#95;{x \to x_0,\ x \in A \cap ]x_0,+\infty[} f(x)$ existe et vaut $f(x_0)$ (resp. $\lim&#95;{x \to x_0,\ x \in A \cap ]-\infty,x_0]} f(x)$ existe et vaut $f(x_0)$).

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

$f$ admet une limite à droite $f(x_0+0)$ et <span class="trnote" data-type="inferé" data-page="001">$f(x_0+0) = f(x_0)$</span> ssi $f$ est continue à droite.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition 3</span>

Soit $B \subset A$. $f$ est continue sur $B$ ssi $f$ est continue en tout point de $B$.

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

$\mathbb{1}&#95;{\mathbb{Q}}$ : tout $]a,b[$ contient un rationnel et un irrationnel.

$\mathbb{1}&#95;{\mathbb{Q}}(x) - \mathbb{1}&#95;{\mathbb{Q}}(y) = 1$

Si $f(x)$ tendait vers $\ell \in \mathbb{R}$ quand $x$ tend vers $x_0$ :

$\exists \alpha > 0\ \forall x \in ]x_0-\alpha, x_0+\alpha[\quad &#124;f(x)-\ell&#124; < \frac{1}{2}$

$a = x_0-\alpha$, $b = x_0+\alpha$, $x \in \mathbb{R}\setminus\mathbb{Q} \cap ]a,b[$

$\mathbb{1}&#95;{\mathbb{Q}}(x) - \mathbb{1}&#95;{\mathbb{Q}}(y) = 1$, $y \in \mathbb{Q} \cap ]a,b[$

</div>


$$\ &#124;\mathbb{1}&#95;{\mathbb{Q}}(x) - \mathbb{1}&#95;{\mathbb{Q}}(z)&#124; \le &#124;\mathbb{1}&#95;{\mathbb{Q}}(x)-\ell&#124; + &#124;\mathbb{1}&#95;{\mathbb{Q}}(z)-\ell&#124; < 1\quad \text{absurde}$$

$\mathbb{1}&#95;{\mathbb{Q}}$ n'a de limite en aucun point.

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple 2</span>

$\frac{1}{x} : \mathbb{R}^{&#42;} \to \mathbb{R}$

$$\left&#124;\frac{1}{x}-\frac{1}{x_0}\right&#124; = \frac{&#124;x-x_0&#124;}{x x_0} < \varepsilon$$

prenons $x > \frac{x_0}{2}$ : $\left&#124;\frac{1}{x}-\frac{1}{x_0}\right&#124; < \frac{2&#124;x-x_0&#124;}{x_0^2}$

si $&#124;x-x_0&#124; < \frac{\varepsilon x_0^2}{2}$ alors $\left&#124;\frac{1}{x}-\frac{1}{x_0}\right&#124; < \varepsilon$

et $x > \frac{x_0}{2}$

$$\alpha = \min\left(\frac{\varepsilon x_0^2}{2}, \frac{x_0}{2}\right)$$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple 3</span>

$$&#124;\sin x - \sin x_0&#124; = 2\left&#124;\cos\left(\frac{x+x_0}{2}\right)\right&#124; \left&#124;\sin\left(\frac{x-x_0}{2}\right)\right&#124; \le 2\left&#124;\sin\frac{x-x_0}{2}\right&#124; \le &#124;x-x_0&#124;$$

pour $\varepsilon$ donné on choisit $\alpha = \varepsilon$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple 4</span>

$E(x)$ continue sur $\mathbb{R}\setminus\mathbb{Z}$ ; $E(x)$ est continue à droite sur $\mathbb{R}$, à gauche sur $\mathbb{R}\setminus\mathbb{Z}$.

</div>

### 1) Autres caractérisations

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Application</span>

Pour montrer que $f$ n'est pas continue en un point, il suffit d'exhiber une suite $(x_n)$ de $A$ telle que $x_n \to x_0$ mais $f(x_n)$ ne tende pas vers $f(x_0)$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 1</span>

$f$ est continue en $x_0$ ssi ($\forall (x_n) \in \mathbb{R}^{\mathbb{N}}$ de $A$ telle que $x_n \underset{n \to +\infty}{\longrightarrow} x_0$, $f(x_n) \to f(x_0)$).

</div>


<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 2</span>

$f$ est continue en $x_0$ ssi elle est continue à droite et à gauche.

</div>

### 2) Prolongement par continuité

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Soit $f : A \subset \mathbb{R} \to \mathbb{R}$ et $x_0 \in \overline{A}$ avec $f$ non définie en $x_0$. Si $\lim&#95;{x \to x_0, x \in A} f(x)$ existe (vaut $\ell$), alors

$$\tilde{f} : \begin{cases} \tilde{f}(x) = f(x) & \text{si } x \ne x_0 \\ \tilde{f}(x_0) = \ell & \text{si } x = x_0 \end{cases}$$

$\tilde{f}$ est continue en $x_0$.

</div>

ex : $\frac{\sin x}{x}$, on la prolonge par continuité en $x_0 = 0$ par $1$.

## II. Propriétés locales des fonctions continues

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 1</span>

Si $f$ et $g$ sont continues en $x_0$, alors $f+g$ et $f \times g$ sont continues en $x_0$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

L'ensemble des applications continues en $x_0$, définies sur $A$, est un sous-anneau de $\mathbb{R}^A$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 2</span>

Si $f$ est continue en $x_0$ et $f(x_0) \ne 0$, alors $\frac{1}{f}$ est définie au voisinage de $x_0$ et est continue en $x_0$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 3</span>

Si $f$ est continue en $x_0$ alors $&#124;f&#124;$ est continue en $x_0$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Corollaire</span>

Si $f$ et $g$ sont continues en $x_0$, alors $\min(f,g)$ et $\max(f,g)$ sont continues en $x_0$.

</div>

$$\min(f,g) = \frac{f+g-&#124;f-g&#124;}{2}$$

$$\max(f,g) = \frac{f+g+&#124;f-g&#124;}{2}$$


<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

$P(x)$ polynôme est continue sur $\mathbb{R}$ ; $\frac{P(x)}{Q(x)}$ est continue sur $\mathbb{R} \setminus Z$ où $Z$ est l'ensemble des racines de $Q$.

</div>

### 1) Composition

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 4</span>

Si $f : A \to \mathbb{R}$, $g : B \to \mathbb{R}$, si $f(A) \subset B$, si $f$ est continue en $x_0 \in A$, si $g$ est continue en $f(x_0) \in B$, alors $g \circ f$ est continue en $x_0$.

</div>

ex : $\cos x = \sin\left(x + \frac{\pi}{2}\right)$ est continue sur $\mathbb{R}$ ; $\tan x$ est continue sur $\mathbb{R} \setminus \left&#92;&#123; \frac{k\pi}{2} \mid k \in \mathbb{Z} \right&#92;&#125;$.

## III. Théorème fondamental sur les fonctions continues

### 1) Caractérisation par les ouverts

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 1</span>

$f : \mathbb{R} \to \mathbb{R}$ ; $f$ est continue sur $\mathbb{R}$ ssi l'image réciproque de tout ouvert de $\mathbb{R}$ est un ouvert de $\mathbb{R}$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

On suppose $f$ continue.

Soit $\mathcal{O}'$ un ouvert de $\mathbb{R}$ et $\Theta = f^{-1}(\mathcal{O}')$.

$\Theta = f^{-1}(\mathcal{O}') = &#92;&#123; x \mid f(x) \in \mathcal{O}' &#92;&#125;$

Soit $x_0 \in \Theta$, $y_0 = f(x_0) \in \mathcal{O}'$.

$\mathcal{O}'$ étant un ouvert, $\exists \varepsilon > 0$ : $]y_0-\varepsilon, y_0+\varepsilon[ \subset \mathcal{O}'$.

$f$ est continue en $x_0$ donc $\exists \alpha > 0$ : $&#124;x-x_0&#124; < \alpha \Rightarrow &#124;f(x)-f(x_0)&#124; < \varepsilon$

$&#124;x-x_0&#124; < \alpha \Rightarrow &#124;f(x)-y_0&#124; < \varepsilon$

$&#124;x-x_0&#124; < \alpha \Rightarrow f(x) \in ]y_0-\varepsilon, y_0+\varepsilon[ \subset \mathcal{O}'$

</div>


<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration (suite)</span>

$$\forall x \in ]x_0-\alpha, x_0+\alpha[\quad x \in f^{-1}(\mathcal{O}')$$

$$\exists \alpha > 0\ ]x_0-\alpha, x_0+\alpha[ \subset \Theta$$

$\Theta$ est un voisinage de $x_0$ quelconque, donc de tout point de <span class="trnote" data-type="inferé" data-page="005">$\Theta$</span> ; $\Theta$ est ouvert.

($\Leftarrow$) On suppose que si $\mathcal{O}'$ est un ouvert de $\mathbb{R}$ alors $\mathcal{O} = f^{-1}(\mathcal{O}')$ est un ouvert de $\mathbb{R}$.

Soit $x_0 \in \mathbb{R}$ et $\varepsilon > 0$.

$\mathcal{O}' = ]f(x_0)-\varepsilon, f(x_0)+\varepsilon[$ ouvert de $\mathbb{R}$.

$f^{-1}(\mathcal{O}')$ est un ouvert $\mathcal{O}$ qui contient $x_0$ car $f(x_0) \in \mathcal{O}'$.

$\mathcal{O}$ est un voisinage de $x_0$.

$\exists \alpha > 0\ ]x_0-\alpha, x_0+\alpha[ \subset \mathcal{O}$

$$\forall x \in ]x_0-\alpha, x_0+\alpha[\ :\ f(x) \in \mathcal{O}'\ \text{cad}\ &#124;f(x)-f(x_0)&#124; < \varepsilon$$

$f$ est continue en $x_0$ quelconque donc continue sur $\mathbb{R}$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Corollaire</span>

$f : \mathbb{R} \to \mathbb{R}$ est continue sur $\mathbb{R}$ ssi l'image réciproque de tout fermé est un fermé.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

si $f$ est définie sur $A$ : $f^{-1}(\mathbb{R}\setminus F) = A \setminus f^{-1}(F)$

ici $\Theta = \mathbb{R}$ : $f^{-1}(\mathbb{R}\setminus F) = \mathbb{R} \setminus f^{-1}(F)$ ; $f^{-1}(F) = \mathbb{R} \setminus f^{-1}(\mathbb{R}\setminus F)$ ; $f^{-1}(F)$ est fermé ssi $f^{-1}(\mathbb{R}\setminus F)$ est ouvert.

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

si $f = \sin x$ : $f^{-1}(]-1,1[) = \mathbb{R} \setminus &#92;&#123; \frac{\pi}{2} + k\pi,\ k \in \mathbb{Z} &#92;&#125;$

<span class="trnote" data-type="inferé" data-page="005" data-note="formule peu nette">$f(x) = -\frac{1}{x(x+1)}$, $f : ]0,1[ \to \mathbb{R}$</span>

$f^{-1}(\mathbb{R}) = ]0,1[$ ouvert mais <span class="trnote" data-type="inferé" data-page="005" data-note="« pas fermé »">pas fermé</span>

$f$ n'est pas continue sur $\mathbb{R}$.

</div>


<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 2</span>

Soit $f$ continue sur $[a,b] \to \mathbb{R}$. Si $f(a) f(b) < 0$ alors il existe $c \in ]a,b[$ tel que $f(c) = 0$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Soit $f(a) > 0$.

Soit $E = &#92;&#123; x \in ]a,b[ \mid f(x) < 0 &#92;&#125;$.

$E$ non vide, minoré par $a$, donc admet une borne inférieure notée $c$.

$c \in \overline{E}$ : $c$ est la limite d'une suite $c = \lim c_n$, $c_n \in E$.

$f(c_n) < 0$

$f(c_n) \to f(c)$ car $f$ continue

$f(c) \le 0$

Supposons $f(c) < 0$.

$\Rightarrow$ par continuité de $f$ en $c$ :

$\exists \alpha > 0\ \forall x\ \text{tq}\ &#124;x-c&#124; \le \alpha : &#124;f(x)-f(c)&#124; < \varepsilon$

pour $\varepsilon = -\frac{f(c)}{2} > 0$

$\forall x$ tel que $x \in [a,b]$ et $&#124;x-c&#124; \le \alpha$ : $f(x) < 0$

soit <span class="trnote" data-type="inferé" data-page="006" data-note="lecture : min(α, (c−a)/2)">$a' = \min\left(\alpha, \frac{c-a}{2}\right)$</span>

$\forall x \in ]c-a', c+a'[$ : $f(x) < 0$

$c > c-a' > 0$ contradiction, $c = \inf(E)$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Corollaire</span>

Si $f$ continue $[a,b] \to [a,b]$ alors $f$ admet un point fixe dans $[a,b]$ (i.e. $\exists x \in [a,b]$ tel que $f(x) = x$).

</div>

*Schéma : graphe de $f$ sur $[a,b]$ et droite $y = x$, qui se coupent.*


<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$g(x) = f(x) - x$ est continue sur $[a,b]$

$g(a) = f(a) - a \ge 0$ car $f(a) \in [a,b]$

$g(b) = f(b) - b \le 0$

si $g(a) = 0$ ou $g(b) = 0$ alors $a$ ou $b$ est point fixe

si $g(a) \ne 0$ et $g(b) \ne 0$ : $g(a) g(b) < 0$

donc $\exists c \in ]a,b[$ : $g(c) = 0$ c'est-à-dire $f(c) = c$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Corollaire 2</span>

Si $f$ est continue sur $[a,b]$ et si $y \in ]f(a), f(b)[$ ou $y \in ]f(b), f(a)[$, alors il existe $c \in ]a,b[$ tel que $f(c) = y$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$g(x) = f(x) - y$ ; $g(a) = f(a) - y < 0$ ; $g(b) = f(b) - y > 0$

$\exists c \in ]a,b[$ : $g(c) = 0$ c'est-à-dire $f(c) = y$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 3</span>

L'image d'un intervalle par une application continue est un intervalle.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Rappel</span>

$I$ est un intervalle de $\mathbb{R}$ si $\forall x \in I\ \forall y \in I\ (x \le z \le y \Rightarrow z \in I)$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$f : I \to \mathbb{R}$, $I$ intervalle.

Soit $x' \in f(I)$ et $y' \in f(I)$, soit $x' \le z' \le y'$.

$x' = f(x)$, $y' = f(y)$ avec $x, y \in I$.

$f(x) \le z' \le f(y)$.

Si $z' = f(x)$ ou $z' = f(y)$ alors $z' \in f(I)$.

Sinon $f(x) < z' < f(y)$.

$f$ est continue sur $[x,y] \subset I$ car $I$ intervalle.

$\exists z \in ]x,y[$ tel que $f(z) = z'$, donc $z' \in f(I)$.

</div>


<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 4</span>

$f$ continue $I \to \mathbb{R}$ bornée, $m = \inf_I f$ et $M = \sup_I f$ existent :

$$]m,M[ \subset f(I) \subset [m,M]$$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Soit $y' \in ]m,M[$

$m = \inf_I f$ : $\forall \varepsilon > 0\ \exists x \in I$ tel que $m \le f(x) < m+\varepsilon$

$\varepsilon = y' - m > 0$

$\exists x \in I$ : $m \le f(x) < y'$

$\exists y \in I\ \forall \varepsilon > 0$ : $M-\varepsilon < f(y) \le M$

si $\varepsilon = M - y'$

$m \le f(x) < y' < f(y) \le M$

d'où $]m,M[ \subset f(I)$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">**Attention**</span>

$f(]0,1[) = ]1,+\infty[$ (ouvert, non borné) pour $f = \frac{1}{x}$

$f(]0,+\infty[) = [-1,1[$ (non ouvert)

<span class="trnote" data-type="illisible" data-page="008">$f(]0,1[) = ]0,1[$ (fonction notée $E(x)$)</span>

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 5</span>

L'image d'un compact par une application continue est un compact.

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

$f([0,4] \cup [5,9]) = [-1,1]$ (compact)

</div>


<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Soit $f : K \to \mathbb{R}$, $K$ compact, $f$ continue.

Soit $(y_n)$ une suite de $f(K)$ : $y_n = f(x_n)$ où $x_n \in K$.

$K$ compact : il existe $x&#95;{\varphi(n)} \to \ell \in K$.

$f$ continue : $f(x&#95;{\varphi(n)}) = y&#95;{\varphi(n)} \to f(\ell) \in f(K)$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 6</span>

L'image d'un segment par une application continue est un segment (= intervalle fermé borné).

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Soit $I$ un intervalle borné et $f$ continue sur $I$ : $]m,M[ \subset f(I) \subset [m,M]$

c'est-à-dire $m$ et $M$ sont dans $\overline{f(I)}$

Si $I = [a,b]$, $I$ compact, $f(I)$ compact donc fermé

donc $\overline{f(I)} = f(I)$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

Si $f$ est continue sur $[a,b]$, $f$ est bornée et atteint ses bornes : $f([a,b]) = [m,M]$.

</div>

## IV. Continuité uniforme

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Rappel</span>

$f$ est continue sur $A$ :

$$\forall x_0 \in A\ \forall \varepsilon > 0\ \exists \alpha > 0\ (&#124;x-x_0&#124; < \alpha,\ x \in A \Rightarrow &#124;f(x)-f(x_0)&#124; < \varepsilon)$$

pour $f = \frac{1}{x}$, $\alpha = \min\left(\frac{x_0}{2}, \frac{\varepsilon x_0^2}{2}\right)$ : $\alpha$ dépend de $x_0$

ici pour $\varepsilon$ fixé $\alpha \to 0$ quand $x_0 \to 0$

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

On dira que $f$ est uniformément continue sur $A$ si :

$$\forall \varepsilon > 0\ \exists \alpha > 0\ \forall (x,x') \in A^2\quad &#124;x-x'&#124; < \alpha \Rightarrow &#124;f(x)-f(x')&#124; < \varepsilon$$

</div>

* notion globale


ex : pour $\sin$ : $\forall x, x'$ : $&#124;\sin x - \sin x'&#124; \le &#124;x-x'&#124;&#124;$ ; $\sin$ est u.c. sur $\mathbb{R}$

* $f(x) = x^2$

négation : $\exists \varepsilon > 0\ \forall \alpha > 0\ \exists (x,x') \in A^2$ tels que $&#124;x-x'&#124; < \alpha$ et $&#124;f(x)-f(x')&#124; \ge \varepsilon$

ici $\varepsilon = 1$

$x' = x + \frac{\alpha}{2}$ $\Rightarrow$ $&#124;x-x'&#124; < \alpha$ et $&#124;f(x)-f(x')&#124; \ge 1$

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Technique</span>

Pour montrer que $f$ n'est pas u.c., on met en évidence deux suites $x_n$ et $x_n'$ telles que $x_n - x_n' \to 0$ mais $f(x_n) - f(x_n')$ ne tend pas vers $0$.

</div>

ex : $x_n = \sqrt{n}$ et $x&#95;{n+1} = \sqrt{n+1}$ ; $x&#95;{n+1} - x_n = \frac{1}{\sqrt{n}+\sqrt{n+1}} \to 0$

$x&#95;{n+1}^2 - x_n^2 = 1$

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 1</span>

Si $f$ est uniformément continue sur $A$, elle est continue sur $A$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$$\forall \varepsilon > 0\ \exists \alpha > 0\ \forall (x,x') \in A^2\ (&#124;x-x'&#124; < \alpha \Rightarrow &#124;f(x)-f(x')&#124; < \varepsilon)\ (1)$$

Soit $\varepsilon > 0$ et $x_0 \in A$.

On applique (1) avec $x_0 = x'$ et $\varepsilon$ :

$\exists \alpha > 0\ \forall x \in A\ (&#124;x-x_0&#124; < \alpha \Rightarrow &#124;f(x)-f(x_0)&#124; < \varepsilon)$

$f$ est continue en tout $x_0$ de $A$, donc sur $A$.

La réciproque est fausse : $x^2$ est continue sur $\mathbb{R}$, non u.c.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Propriété 2 (théorème de Heine)</span>

Si $f$ est continue sur $K$, compact, elle est u.c. sur $K$.

</div>

ex : $x^2$ u.c. sur $[0,1]$


<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$\exists \varepsilon > 0\ \forall \alpha > 0\ \exists (x,x') \in K^2$ tels que $&#124;x-x'&#124; < \alpha$ et $&#124;f(x)-f(x')&#124; \ge \varepsilon$

pour $\alpha = \frac{1}{n}$ : $\exists (x_n, x_n') \in K^2$ tels que $&#124;x_n - x_n'&#124; < \alpha$ et $&#124;f(x_n) - f(x_n')&#124; \ge \varepsilon$

$K$ compact donc on extrait une suite $x&#95;{\varphi(n)}$ qui converge vers $\ell \in K$

$&#124;x'&#95;{\varphi(n)} - \ell&#124; \le &#124;x&#95;{\varphi(n)} - x'&#95;{\varphi(n)}&#124; + &#124;x&#95;{\varphi(n)} - \ell&#124; \le &#124;x&#95;{\varphi(n)} - \ell&#124; + \frac{1}{n}$

$f(x&#95;{\varphi(n)}) \to f(\ell)$ car $f$ continue

$f(x'&#95;{\varphi(n)}) \to f(\ell)$

d'où $&#124;f(x&#95;{\varphi(n)}) - f(x'&#95;{\varphi(n)})&#124; \to 0$ absurde

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Corollaire</span>

Une fonction continue est u.c. sur tout segment, inclus dans son domaine de définition.

</div>

### 1) Applications lipschitziennes

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

$f : I \to \mathbb{R}$ est lipschitzienne de rapport $k > 0$ s'il existe $k > 0$ tel que :

$$\forall x, y \quad &#124;f(x)-f(y)&#124; \le k&#124;x-y&#124;$$

</div>

ex : <span class="trnote" data-type="inferé" data-page="011" data-note="fonction valeur absolue">$x \mapsto &#124;x&#124;$</span> est 1-lipschitzienne

$$&#124;&#124;x&#124; - &#124;x'&#124;&#124; \le &#124;x-x'&#124;$$

égalité : <span class="trnote" data-type="inferé" data-page="011" data-note="cohérence : égalité si même signe">si $xx' \ge 0$ alors égalité, si $xx' < 0$ alors pas d'égalité</span>

<span class="trnote" data-type="inferé" data-page="011">$&#124;\forall x \ne x' tels que xx' < 0&#124;$ : $&#124;&#124;x&#124;-&#124;x'&#124;&#124; < &#124;x-x'&#124;$</span>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">**Attention**</span>

$\sin$ n'est pas lipschitzienne de rapport $k<1$ : on a $&#124;\sin x - \sin x'&#124; \le k&#124;x-x'&#124;$ seulement pour $k \ge 1$

$x \ge 0$ : $&#124;\sin x&#124; \le &#124;x&#124;$

</div>


pour $x \ne 0$ : $\left&#124;\frac{\sin x}{x}\right&#124; \le 1$ ; $\frac{\sin x}{x} \to 1$ quand $x \to 0$

<span class="trnote" data-type="illisible" data-page="012">cas : les 0 diapo, et les ω</span>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

On dira que $f$ est contractante si $f$ est lipschitzienne de rapport $k < 1$.

</div>

ex : $f(x) = \sin\frac{x}{2}$ ; $f(x) = \frac{1}{2}\sin x$

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Une application lipschitzienne est u.c.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

pour $\varepsilon > 0$ : $&#124;x-y&#124; < \frac{\varepsilon}{k+1} \Rightarrow &#124;f(x)-f(y)&#124; < \varepsilon$

La réciproque est fausse :

$$\left&#124;\frac{\sqrt{x}-\sqrt{y}}{x-y}\right&#124; \to +\infty\ \text{quand } x \to 0$$

donc on ne peut pas avoir $&#124;\sqrt{x}&#124; \le k&#124;x&#124;$

$\sqrt{x}$ est u.c. sur $[0,1]$ (car continue sur $[0,1]$ compact) mais pas lipschitzienne.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Propriété 2 (théorème du point fixe)</span>

Soit $f$ telle que :

1) $f(I) \subset I$  ($I$ intervalle, $I$ stable par $f$)
2) $I$ fermé
3) $f$ est contractante sur $I$

alors $f$ admet un unique point fixe sur $I$ : $\ell$, et $\ell$ est limite de toute suite du type $u_0 \in I$, $u&#95;{n+1} = f(u_n)$.

</div>


<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration (suite)</span>

<span class="trnote" data-type="inferé" data-page="013" data-note="argument quand x → +∞">$f(x) \le kx$ quand $x \to +\infty$, avec $k > 0$ car $f$ non constante ; or si $g(x) > 0$ et $x \ge 0$ alors $\frac{f(x)}{x} > 1$ ; impossible car $\frac{f(x)}{x} \to k < 1$ quand $x \to +\infty$</span>

$\exists b$ tel que $g(b) \le 0$

si $g(b) = 0$ : $b$ point fixe de $f$

si $g(b) < 0$ : $g$ continue (car $f$ lipschitzienne), $g(a) > 0$, donc $\exists c \in ]a,b[$ : $g(c) = 0$ point fixe

2ème point : la suite $u&#95;{n+1} = f(u_n)$, $u_0 \in I$, est bien définie car $I$ stable par $f$

récurrence : $u_n$ est définie et $u_n \in I$ ; si $u_n \in I$ alors $f(u_n)$ est définie donc $u&#95;{n+1}$ définie ; $u&#95;{n+1} \in I$ car $f(I) \subset I$

Soit $\ell$ le point fixe.

$$&#124;u&#95;{n+1} - \ell&#124; = &#124;f(u_n) - f(\ell)&#124; \le k&#124;u_n - \ell&#124;$$

$$&#124;u_n - \ell&#124; \le k^n &#124;u_0 - \ell&#124; \quad \text{avec } k < 1$$

donc $u_n - \ell \to 0$, $u_n \to \ell$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

$$&#124;u&#95;{n+1} - u_n&#124; \le k&#124;u_n - u&#95;{n-1}&#124;$$

$$\le k^n &#124;u_1 - u_0&#124;$$

$$&#124;u_n - u_p&#124; \le \sum&#95;{i=p}^{n-1} &#124;u&#95;{i+1} - u_i&#124;$$

$$&#124;u_n - u_p&#124; \le &#124;u_1 - u_0&#124; \sum&#95;{i=p}^{n-1} k^i$$

$$&#124;u_n - u_p&#124; \le &#124;u_1 - u_0&#124; k^p \left(\frac{1-k^{n-p}}{1-k}\right) \le \frac{&#124;u_1-u_0&#124;}{1-k} k^p$$

en faisant tendre $p \to +\infty$ : $&#124;u_p - \ell&#124; \le \frac{&#124;u_1-u_0&#124;}{1-k} k^p$

</div>


<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

$\sin\frac{x}{2}$ sur $[0,1]$ : $0$ est l'unique point fixe.

$u&#95;{n+1} = \sin\frac{u_n}{2}$, $u_0 \in ]0,1]$, $u_n \to 0$ quand $n \to +\infty$

&#124;u&#95;{n+1}-l&#124; = <span class="trnote" data-type="corrigé" data-page="014" data-note="scan 014 : |f(u_n)-l|, et non sin((u_n-l)/2)">$&#124;f(u_n)-l&#124;$</span> $\le \frac{1}{2}&#124;u_n-l&#124;$

&#124;u_n-l&#124; $\le \frac{1}{2^n}&#124;u_0-l&#124;$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration (unicité du point fixe)</span>

si $f$ admet 2 points fixes $l$, $l'$ :

&#124;f(l)-f(l')&#124; $\le k&#124;l-l'&#124;$

&#124;l-l'&#124; $\le k&#124;l-l'&#124;$

si $l \ne l'$ on aurait &#124;l-l'&#124; $<$ &#124;l-l'&#124; car $k<1$

d'où $l = l'$

</div>

critère : $x \in I = ]a,b[$ ; $f$ admet un point fixe (on l'a vu) ; si $I = ]a,+\infty[$ ; si $f(a)=a$ <span class="trnote" data-type="illisible" data-page="014">cr</span>

On suppose (sans restriction sur $f$) $f(a) > a$

$g(x) = f(x) - x$

$g(a) > 0$

$h(x) = f(x) - kx$

$-k&#124;x-y&#124; \le f(x)-f(y) \le k&#124;x-y&#124;$

$f(x)-f(y) \le k(x-y)$

$h(x) \le h(y)$ : $h$ est décroissante

$h(a) = f(a)-ka > g(a)$

supposons que $\forall x > a$, $g(x) > 0$

$h$ est décroissante et minorée par $0$


<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

&#124;u_n-u_p&#124; $\le \frac{k^p}{1-k}&#124;u_1-u_0&#124;$, $n \ge p$

donc $\frac{k^p}{1-k} \to 0$

$\forall \varepsilon>0$ $\exists p \in \mathbb{N}$ $\forall n \ge p$ &#124;u_n-u_p&#124; $< \frac{\varepsilon}{2}$

$\forall \varepsilon>0$ $\exists p \in \mathbb{N}$ $\forall n,q \ge p$ &#124;u_n-u_q&#124; $< \varepsilon$ : critère de Cauchy

$(u_n)$ est une suite de Cauchy, donc converge vers $l$

$l = f(l)$ (cas $f$ continue)

</div>

## V. Continuité et monotonie

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Rappel</span>

si $f$ est monotone sur $I$ alors pour tout $a \in I$, $f$ admet une limite à droite et à gauche en $a$ (éventuellement infinie) ;

si $f$ est croissante : $f(a-0) \le f(a) \le f(a+0)$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 1</span>

Soit $f$ continue sur $I$, strictement monotone. Alors $f$ est une bijection de $I$ dans $f(I) = J$ ($J$ intervalle). $f^{-1}$ est monotone (de même sens que $f$), bijective de $J$ dans $I$, et continue.

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

$\ln$ est strictement croissante sur $\mathbb{R}&#95;+&#42;$... $\ln\mathbb{R}&#95;+&#42; = \mathbb{R}$

(graphe : courbes représentatives de exp et ln, symétriques par rapport à la droite $y=x$).

</div>


<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration (f bijective de I dans J, et g = f⁻¹ continue)</span>

$f(I) = J \Rightarrow$ $f$ surjective

si $x \ne y$ alors ($x<y \Rightarrow f(x)<f(y)$), donc $f(x) \ne f(y)$ : une application strictement monotone est injective

Montrons que $g = f^{-1}$ est continue en $y_0 \in J$

$y_0 = f(x_0)$ avec $x_0 \in I$

Il suffit de montrer que $g(y_0-0) = g(y_0) = g(y_0+0) = y_0$ pour un point de $J$, et $g(y_0) = g(y_0+0)$ pour $y_0 = \inf J$ ; $g(y_0) = g(y_0-0)$ pour $y_0 = \sup J$

supposons que $y_0 \ne \sup J$ et montrons que $g(y_0) = g(y_0+0)$

$x_0 \ne \sup I$ (car $f$ strictement croissante et $y_0 \ne \sup J$)

$\forall \varepsilon>0$, $\exists \varepsilon_0$ tel que $x_0+\varepsilon_0 \in I$

soit $0 < \varepsilon < \varepsilon_0$

$y = f(x_0+\varepsilon) \in J$ ; posons $y&#95;+ = f(x_0+\varepsilon)$

$y_0 = f(x_0) < y \le y&#95;+$

$\forall y \in ]y_0, y&#95;+[$, on a $g(y_0) \le g(y) \le g(y&#95;+)$

$x_0 \le g(y) \le x_0+\varepsilon$

$g(y&#95;+) \le g(y_0)+\varepsilon$

$\forall \varepsilon>0$ avec $\varepsilon<\varepsilon_0$, $\forall y \in ]y_0,y&#95;+[$, &#124;g(y)-g(y_0)&#124; $\le \varepsilon$

$\inf&#95;{y>y_0} g(y) = g(y_0) = g(y_0+0)$

</div>


<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 2</span>

$f$ monotone sur $I$.

$f$ est continue sur $I$ si et seulement si $f(I)$ est un intervalle.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration (⇐)</span>

Supposons $f$ non continue à droite en $x_0$, et $f$ croissante.

$f$ non continue à droite en $x_0$ c'est dire $f(x_0) < f(x_0+0)$.

Soit $J = ]f(x_0), f(x_0+0)[$

$f(x_0+0) = \inf&#92;&#123;f(x) \mid x > x_0&#92;&#125;$

$\forall \varepsilon>0$ $\exists x>x_0$ : $f(x_0+0) \le f(x) \le f(x_0+0)+\varepsilon$

$f(x_0) < t < f(x)$

par hypothèse $f(I)$ est un intervalle, $t \in f(I)$, $t = f(y)$, $y \in I$

si $y \le x_0$ alors $f(y) \le f(x_0)$, impossible car $t > f(x_0)$

si $y > x_0$ alors $f(y) \ge f(x_0+0)$ car $f(x_0+0) = \inf&#92;&#123;f(x) \mid x>x_0&#92;&#125;$, impossible car $t < f(x_0+0)$

d'où $f$ est continue à droite en $x_0$, de même à gauche, donc $f$ est continue sur $I$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 3</span>

si $f$ est continue, injective de $I \to \mathbb{R}$, alors $f$ est strictement monotone.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

si $x<y<z$ alors $f(x)<f(y)<f(z)$ ou $f(x)>f(y)>f(z)$

$\exists x<y<z$ non ([$f(x)<f(y)$ et $f(y)<f(z)$] ou [$f(x)>f(y)$ et $f(y)>f(z)$])

soit ($f(x) \ge f(y)$ ou $f(y) \ge f(z)$) et ($f(x) \le f(y)$ ou $f(y) \le f(z)$)

$f$ injective donc les inégalités sont strictes

donc $\exists x<y<z$ tel que ($f(x)>f(y)$ et $f(y)>f(z)$) ou ($f(x)<f(y)$ et $f(y)<f(z)$)

</div>


<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration (suite)</span>

supposons <span class="trnote" data-type="corrigé" data-page="018" data-note="scan 018 : f(z)>f(y) et f(z)>f(x)">$f(z) > f(y)$ et $f(z) > f(x)$</span>

1er cas : <span class="trnote" data-type="inferé" data-page="018">$f(x) < f(z) < f(y)$</span>

$f(z) \in ]f(x), f(y)[$

$\exists y_1 \in ]x,y[$ tel que $f(y_1) = f(z)$

or $z>y$ donc $y_1 \ne z$, impossible car $f$ injective

2ème cas : <span class="trnote" data-type="corrigé" data-page="018" data-note="scan 018 : f(y)&lt;f(x)&lt;f(z)">$f(y) < f(x) < f(z)$</span> ; $\exists x_1 \in ]y,z[$ tel que $f(x_1) = f(x)$

or $x<y$ donc $x_1 \ne x$, absurde car $f$ injective

alors $f(x)<f(y)<f(z)$ ou $f(x)>f(y)>f(z)$

2e étape : montrons que $f$ est monotone

soit $x_0,y_0 \in I$, $x_0<y_0$

$f(x_0)<f(y_0)$ ou $f(y_0)<f(x_0)$

supposons $f(x_0)<f(y_0)$ et montrons que $f$ est croissante

soit $x \le y$ ; on fait le tri des cas :

- $x_0 \le x \le y \le y_0$
- $x \le x_0 \le y \le y_0$
- $x \le x_0 \le y_0 \le y$
- $x \le y \le x_0 \le y_0$
- $x_0 \le y_0 \le x \le y$

par exemple si $x_0 \le x \le y_0 \le y$ : $f(x_0) \le f(x) \le f(y_0)$ et $f(x) \le f(y_0) \le f(y)$, donc $f(x) \le f(y)$ car $x \le y$

donc $f$ est croissante

si on avait $f(x_0)>f(y_0)$, on aurait (même raisonnement) $f$ décroissante

</div>


## Feuille d'exercices n° 12 — Continuité —

<ol class="enonces">
<li>Étudier la continuité et tracer le graphe de la fonction $f$ dans les deux cas suivants :
a) $f(x) = E(x)^2 + (2E(x)+1)(x-E(x))$
b) $f(x) = xE(\frac{1}{x})$</li>
<li>Trouver toutes les applications continues de $\mathbb{R}$ dans $\mathbb{R}$ telles que :
a) $\forall x,y \in \mathbb{R}$, $f(x+y) = f(x)+f(y)$
b) $\forall x,y \in \mathbb{R}$, $f(x+y) = f(x)f(y)$</li>
<li>Que penser d'une fonction continue sur $\mathbb{R}$, périodique qui n'admet pas de plus petite période strictement positive ?</li>
<li>Soit $I$ un intervalle non vide de $\mathbb{R}$. Déterminer les fonctions $f$ continues de $I$ dans $\mathbb{R}$ telles que &#124;f&#124; $= 1$.</li>
<li>Montrer qu'une fonction polynôme de degré impair admet une racine réelle.</li>
<li>Soit $f$ continue de $[0,1]$ dans $\mathbb{R}$ telle que $f(0)=f(1)$. Montrer que pour tout $p \in \mathbb{N}^&#42;$ il existe $a \in [0,\frac{p-1}{p}]$ tel que $f(a) = f(a+\frac{1}{p})$.</li>
<li>Soit $f$ une application continue sur $\mathbb{R}$ telle que $\lim&#95;{+\infty} f(x) = \lim&#95;{-\infty} f(x) = +\infty$. Montrer que $m = \inf&#95;{\mathbb{R}} f$ existe et est atteint par $f$.</li>
<li>Soit $f : \mathbb{R}^&#42; \to \mathbb{R}$, $x \mapsto \sin(1/x)$. Montrer que $f$ est continue, bornée mais non uniformément continue sur $\mathbb{R}^&#42;$.</li>
<li>Soit $f$ et $g$ continues sur $[a,b]$. Montrer que $h(x) = \sup&#95;{y \in [a,b]}(f(y) + xg(y))$ est définie pour tout $x$ dans $[a,b]$ et que la fonction $h$ est lipschitzienne sur $[a,b]$.</li>
<li>Montrer que si $f$ est continue sur $[a,b]$ et si $f$ vérifie : $\forall x,y \in [a,b]$, $x \ne y \Rightarrow$ $&#124;f(x)-f(y)&#124; $<$ &#124;x-y&#124;$, alors $f$ admet un unique point fixe $L$ sur $[a,b]$ et $L$ est limite de toute suite de la forme $u&#95;{n+1} = f(u_n)$ avec $u_0$ dans $[a,b]$. Contre-exemple si $f$ est continue sur $]a,+\infty[$.</li>
<li>Soit $f$ continue sur $\mathbb{R}$ telle que pour tout $x$ non nul on ait : &#124;f(x)&#124; $<$ &#124;x&#124;. Montrer que $f(0)=0$. Soit $a$ et $b$ tels que $0 < a < b$ ; montrer qu'il existe $k \in ]0,1[$ tel que pour tout $x$ dans $]-b,-a[$ ou dans $[a,b]$, on ait : &#124;f(x)&#124; $\le k&#124;x&#124;$. Montrer à l'aide d'un exemple simple qu'il est impossible d'obtenir une majoration de ce type sur un segment de la forme $[-b,b]$.</li>
</ol>

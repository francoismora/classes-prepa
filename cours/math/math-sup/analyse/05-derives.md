---
layout: chapitre
title: "Dérivés"
numero: 5
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Sup"
niveau_slug: "math-sup"
partie: "Analyse"
source: "Math/Math Sup/Analyse/05 Dérivés"
pages: 62
---

## I. Généralités

### 1) fonctions dérivables en un point

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition 1</span>

Soit $f : I \to \mathbb{R}$ ($I$ intervalle de $\mathbb{R}$), $x_0 \in I$, et $V : I \setminus &#92;&#123;x_0&#92;&#125; \to \mathbb{R}$, $x \mapsto \frac{f(x) - f(x_0)}{x - x_0}$, qui admet une limite dans $\mathbb{R}$ quand $x$ tend vers $x_0$ (en appartenant à $I \setminus &#92;&#123;x_0&#92;&#125;$).

On dit que $f$ est dérivable en $x_0$. $\lim\limits&#95;{\substack{x \to x_0 \\ x \in I \setminus &#92;&#123;x_0&#92;&#125;}} V$ est unique, s'appelle le nombre dérivé de $f$ en $x_0$ et se note $f'(x_0)$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

si $I = [a, +\infty[$, dire que $f$ est dérivable en $a$, c'est dire que $\lim\limits&#95;{\substack{x \to a \\ x > a}} \frac{f(x) - f(a)}{x - a}$ existe.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition 2</span>

$f$ est dérivable à droite (resp. à gauche) en $x_0 \in I$ si $\lim\limits&#95;{\substack{x \to x_0 \\ x > x_0}} V(x)$ existe (et $\in \mathbb{R}$) (resp. $\lim\limits&#95;{\substack{x \to x_0 \\ x < x_0}} V(x)$ existe et $\in \mathbb{R}$).

On appelle dérivée à droite (resp. à gauche) cette limite et on la note $f'&#95;d(x_0)$ (resp. $f'&#95;g(x_0)$).

</div>

### 2) Conséquence immédiate

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 1</span>

si $f$ est dérivable en $x_0$, $f$ est continue en $x_0$.

si $f$ est dérivable à droite (resp. à gauche) alors elle est continue à droite (resp. à gauche).

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$&#124;f(x) - f(x_0)&#124; = \frac{&#124;f(x) - f(x_0)&#124;}{x - x_0}(x - x_0)$, $x \neq x_0$.

$\lim\limits&#95;{\substack{x \to x_0 \\ x \neq x_0}} &#124;f(x) - f(x_0)&#124; = 0 = f'(x_0) \cdot 0$

</div>

$\lim\limits&#95;{\substack{x \to x_0 \\ x \neq x_0}} &#124;f(x) - f(x_0)&#124; = 0$, donc $f(x_0 - 0) = f(x_0 + 0) = f(x_0)$.

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 2</span>

$f$ est dérivable en $x_0$ si et seulement si $f$ est dérivable à droite et à gauche et $f'&#95;d(x_0) = f'&#95;g(x_0)$. Et on a alors $f'(x_0) = f'&#95;d(x_0) = f'&#95;g(x_0)$, car $g$ admet une limite en $x_0$ ssi $g$ admet une limite à droite et à gauche et $g(x_0 - 0) = g(x_0 + 0)$.

On applique à $g(x) = V(x)$, $x \neq x_0$.

</div>

### 3) Exemples

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemples</span>

- $\sin x$ :

$$
V(x) = \frac{\sin x - \sin x_0}{x - x_0} = \frac{\sin\frac{x - x_0}{2}}{\frac{x - x_0}{2}} \cos\frac{x + x_0}{2}
$$

$V(x) \underset{x \to x_0,&#92;&#44; x \neq x_0}{\longrightarrow} \cos\frac{2x_0}{2}$, donc $\sin$ est dérivable en $x_0$ et $\sin'(x_0) = \cos x_0$.

- $\sqrt{x}$ :

$$
\frac{\sqrt{x} - \sqrt{x_0}}{x - x_0} = \frac{1}{\sqrt{x} + \sqrt{x_0}} \underset{x \to x_0}{\longrightarrow} \frac{1}{2\sqrt{x_0}}
$$

$\sqrt{x}$ n'est pas dérivable en $0$.

- $&#124;x&#124;$ : $V(x) = -1$ si $x < 0$ ; $V(x) = 1$ si $x > 0$.

$f'&#95;d(0) = 1$, $f'&#95;g(0) = -1$. donc $&#124;x&#124;$ n'est pas dérivable en $0$.

</div>

### 4) Interprétation géométrique de $f'(x_0)$

$V(x)$ représente la pente de la droite $(M_0, M)$.

Dire que $f$ admet en $x_0$ une dérivée $f'(x_0)$ c'est dire que $(\Gamma)$ la courbe représentative de $f$ admet en $x_0$ une tangente **non verticale** $T$ ayant pour caractéristique $\overrightarrow{M_0} = \begin{pmatrix} 1 \\ f'(x_0) \end{pmatrix}$.

si $\frac{f(x) - f(x_0)}{x - x_0} \to \pm\infty$ quand $x \to x_0$, on dit que $(\Gamma)$ admet en $x_0$ une tangente **verticale**.

ex :

- $\sqrt{x}$ admet en $0$ une ½ tangente verticale à droite ;
- $f$ est continue, non dérivable à droite et à gauche (½ tangente verticale à droite et à gauche).

### 5) fonction dérivée et dérivées successives

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition 1</span>

On dit que $f$ est dérivable sur $A \subset I$ si $f$ est dérivable en tout point $x_0$ de $A$. On définit la fonction dérivée notée $f'$, $f' : A \to \mathbb{R}$, $x \mapsto f'(x)$.

</div>

ex : $\sqrt{x}$ est dérivable sur $\mathbb{R}&#95;+^&#42;$ : $(\sqrt{x})' = \frac{1}{2\sqrt{x}}$.

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition 2</span>

si $f'$ est définie sur $J \subset I$, $J$ intervalle et si $f'$ est dérivable en $x_0 \in J$, on appelle dérivée seconde de $f$ en $x_0$ sa dérivée en $x_0$ : $(f')'(x_0) = f''(x_0)$. On dit que $f$ est dérivable 2 fois en $x_0$.

</div>

ex : $(\sqrt{x})' = \frac{1}{2\sqrt{x}}$ et est dérivable sur $\mathbb{R}&#95;+^&#42;$ de dérivée $-\frac{1}{2}\left(\frac{1}{2} x^{-\frac{3}{2}}\right) = -\frac{1}{4}\frac{1}{x^{3/2}}$.

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition 3</span>

On définit par récurrence $f^{(n+1)}$ si $f^{(n)}$ est dérivable sur $I$ ; on note $f^{(n+1)}$ sa $(n+1)$-ième dérivée, et on l'appelle dérivée $(n+1)$-ième de $f$ sur $I$.

</div>

**Attention** : $f^n = \overbrace{f \circ f \circ \cdots \circ f}^{n \text{ fois}}$ (et non $f^{(n)}$).

ex : $\sin^{(n)} x = \sin\left(x + n\frac{\pi}{2}\right)$, $\cos^{(n)} x = \cos\left(x + n\frac{\pi}{2}\right)$.

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition 4</span>

On dit que $f$ est de classe $C^k$ sur $I$ ($k \in \mathbb{N}$) si $f$ est dérivable $k$ fois sur $I$ et si $f^{(k)}$ est continue sur $I$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition 5</span>

$f$ est de classe $C^\infty$ sur $I$ si $f$ est de classe $C^k$ sur $I$ $\forall k \in \mathbb{N}$.

</div>

ex :

- $\sqrt{x}$ est $C^\infty$ sur $\mathbb{R}&#95;+^&#42;$ <span class="trnote" data-type="inferé" data-page="004">(ni $C^\infty$ sur $\mathbb{R}$)</span> ;
- $f$ :

$$
f : \begin{cases} x^2 \sin\frac{1}{x}, & x \neq 0 \\ 0, & x = 0 \end{cases}
$$

$f$ continue $C^0$ ; $f$ dérivable sur $\mathbb{R}^&#42;$, $f'(x) = 2x\sin\frac{1}{x} - \cos\frac{1}{x}$ ;

$$
\frac{f(x)}{x} = x\sin\frac{1}{x} \underset{x \to 0}{\longrightarrow} 0
$$

$f'(0) = 0$.

$f'(x)$ n'a pas de limite quand $x \to 0$. Alors $f$ est $C^0$, dérivable sur $\mathbb{R}$ mais pas $C^1$.

si $f(x) = x^3\sin\frac{1}{x}$ alors $f \in C^1$ sur $\mathbb{R}$ mais pas $C^2$.

- $\tan x$ sur $]-\frac{\pi}{2}, \frac{\pi}{2}[$ :

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque importante</span>

$f$ est $C^n$ ($n \geq 1$) si $f'$ est $C^{n-1}$.

$f^{(n)} = (f')^{(n-1)} = (f^{(n-1)})'$

</div>

$\tan' x = 1 + \tan^2 x$ ($C^0$) $= \frac{1}{\cos^2 x}$

d'où $\tan$ est $C^1$.

$\tan''(x) = 2\tan x \tan'(x)$ ($\tan' x$ est $C^{n-1}$, $\tan x$ est $C^n$)

et $\tan$ est $C^\infty$ sur $]-\frac{\pi}{2}, \frac{\pi}{2}[$ ($\forall n \in \mathbb{N}$) :

$$
\tan''(x) = \underbrace{2\tan(x)}_{C^n}\,\underbrace{\tan'(x)}_{C^{n-1}} \in C^{n-1}
$$

donc $\tan x$ est $C^{n+1}$.

## II. Calculs de dérivées

### 1) Opération

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 1</span>

si $f, g : I \to \mathbb{R}$ dérivables en $x_0$ alors :

- $f + g$ est dérivable en $x_0$ et $(f + g)'(x_0) = f'(x_0) + g'(x_0)$ ;
- $fg$ est dérivable en $x_0$ et $(fg)'(x_0) = f'(x_0)g(x_0) + g'(x_0)f(x_0)$ ;
- $\forall \lambda \in \mathbb{R}$, $\lambda f$ est dérivable en $x_0$ et $(\lambda f)'(x_0) = \lambda f'(x_0)$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

si $f, g$ dérivables sur $I$ : $(f + g)' = f' + g'$, $(fg)' = f'g + fg'$, $(\lambda f)' = \lambda f'$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$$
V(x) = \frac{f(x)g(x) - f(x_0)g(x_0)}{x - x_0} = \frac{f(x) - f(x_0)}{x - x_0} g(x) + \left(\frac{g(x) - g(x_0)}{x - x_0}\right) f(x_0)
$$

$g(x)$ continue en $x_0$

$$
V(x) \underset{x \to x_0}{\longrightarrow} f'(x_0) g(x_0) + g'(x_0) f(x_0)
$$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

$(f_1 f_2 \cdots f_n)' = \sum\limits&#95;{i=1}^{n} f_1 \cdots f&#95;{i-1} f_i' f&#95;{i+1} \cdots f_n$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

$P(x) = (x - x_1) \cdots (x - x_n)$

$$
P'(x) = \sum_{i=1}^{n} (x - x_1) \cdots (x - x_{i-1})(x - x_{i+1}) \cdots (x - x_n)
$$

$$
\begin{cases}
P'(a) = \sum\limits_{i=1}^{n} \frac{P(a)}{a - x_i}, & a \notin \{x_1, \ldots, x_n\} \\
P'(x_j) = \prod\limits_{\substack{i = 1 \\ i \neq j}}^{n} (x_j - x_i)
\end{cases}
$$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 2</span>

- si $f, g : I \to \mathbb{R}$ dérivables en $x_0$
- si $f(x_0) \neq 0$ alors $\frac{1}{f}$ est dérivable en $x_0$ et $\left(\frac{1}{f}\right)'(x_0) = -\frac{f'(x_0)}{f^2(x_0)}$
- si $g(x_0) \neq 0$ alors $\frac{f}{g}$ est dérivable en $x_0$ et $\left(\frac{f}{g}\right)'(x_0) = \frac{f'(x_0)g(x_0) - g'(x_0)f(x_0)}{g^2(x_0)}$

</div>

ex : $f(x) = \frac{ax + b}{cx + d}$, $f'(x) = \frac{ad - bc}{(cx + d)^2}$

### 2) Composition

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 3</span>

$f : I \to \mathbb{R}$, $g : J \to \mathbb{R}$

- si $f(I) \subset J$
- $f$ est dérivable en $x_0 \in I$
- $g$ est dérivable en $f(x_0) \in J$

alors $g \circ f$ est dérivable en $x_0$ et $(g \circ f)'(x_0) = g'(f(x_0)) \cdot f'(x_0)$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$\frac{g \circ f(x) - g \circ f(x_0)}{x - x_0}$

$$
V(y) = \begin{cases} \frac{g(y) - g(y_0)}{y - y_0}, & y \neq y_0 \\ g'(y_0), & y = y_0 \end{cases} \qquad y \to y_0
$$

$V$ est continue en $y_0 = f(x_0)$

$$
\frac{g \circ f(x) - g \circ f(x_0)}{x - x_0} = V(f(x)) \times \frac{f(x) - y_0}{x - x_0}
$$

car pour $y = f(x)$ si $y \neq y_0$ : $V(y)(y - y_0) = g(y) - g(y_0)$ ; si $y = y_0$ : $V(y)(y - y_0) = 0 = g(y) - g(y_0)$

$f(x) \to f(x_0) = y_0$ quand $x \to x_0$

$V$ est continue en $y_0$ : $V(f(x)) \to V(y_0) = g'(y_0)$

$\frac{f(x) - y_0}{x - x_0} \to f'(x_0)$

donc $\frac{g \circ f(x) - g \circ f(x_0)}{x - x_0} \to f'(x_0) \times g'(f(x_0))$

</div>

### 4) fonction réciproque

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 4</span>

- si $f$ bijective de $I \to J$
- $f$ dérivable en $x_0$ et $f'(x_0) \neq 0$

alors $f^{-1}$ est dérivable en $y_0 = f(x_0)$ et

$$
\boxed{(f^{-1})'(y_0) = \frac{1}{f'(f^{-1}(y_0))}}
$$

$(f^{-1})'(y_0) = \frac{1}{f'(x_0)} = \frac{1}{f'(f^{-1}(y_0))}$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

$f(x) = x^3$ ($x \neq 0$), $f'(a) = 3a^2$, $f^{-1}(x) = x^{1/3}$, $(f^{-1})'(x) = \frac{1}{3} x^{-\frac{2}{3}}$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$V = \frac{f^{-1}(y) - f^{-1}(y_0)}{y - y_0}$, $y \neq y_0$.

$y \in J = f(I)$, $y = f(x)$, $x \in I$.

$$
V = \frac{x - x_0}{f(x) - f(x_0)}
$$

quand $y \to y_0$ c'est $f(x) \to f(x_0)$ et $f$ continue en $x_0$, donc $x = f^{-1}(y) \to f^{-1}(y_0) = x_0$, donc $x \to x_0$.

donc $V(y) \to \frac{1}{f'(x_0)} = \frac{1}{f'(f^{-1}(y_0))}$ quand $y \to y_0$.

</div>

App : $\left(x^{\frac{1}{3}}\right)' = \frac{1}{3\left(x^{\frac{2}{3}}\right)} = \frac{1}{3} x^{\frac{1}{3} - 1}$

$\left(e^x\right)' = \frac{1}{\frac{1}{e^x}} = e^x$

Application

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

On dit que $f$ est un $C^k$ difféomorphisme de $I$ dans $J$ ($k \geq 1$) si $f$ est bijective de $I$ dans $J$, $f$ est $C^k$ sur $I$ et $f^{-1}$ est $C^k$ sur $J$.

</div>

ex : $x \mapsto x^3$ est un $C^1$ difféomorphisme de $\mathbb{R}^&#42;$ dans $\mathbb{R}^&#42;$.

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$f$ est un $C^k$ difféomorphisme de $I \to J$ ssi $f$ est bijective de $I \to J$, $f$ est $C^k$ sur $I$ et $f'$ ne s'annule pas sur $I$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

si $f$ est bijective et $f'$ ne s'annule pas, $f$ est continue donc $f^{-1}$ est dérivable sur $J$ et $(f^{-1})' = \frac{1}{f' \circ f^{-1}}$.

$f'$ continue car $f$ est $C^k$ ; $f^{-1}$ continue ($f$ bijective et continue).

$(f^{-1})' = \frac{1}{f' \circ f^{-1}}$ ne s'annule pas sur $J$.

$f^{-1}$ est $C^1$.

donc $f$ $C^1$ difféomorphisme $\Rightarrow$ $f$ est un difféomorphisme.

si $f' \neq 0$ et $f$ bijective de $I$ sur $J$, $f$ est $C^k$ sur $I$, alors $f^{-1}$ est $C^k$ sur $J$.

</div>

$f^{-1}$ est dérivable sur $I$ ; $(f^{-1} \circ f)'(x) = 1 = (f^{-1})'(f(x))&#92;&#44; f'(x)$ ; $f'(x)$ ne s'annule pas sur $I$.

### 5) Calculs de dérivées n-ièmes

T1. Récurrence :

$$
\left(\frac{1}{x+a}\right)^{(n)} = \frac{(-1)^n n!}{(x+a)^{n+1}}
$$

T2. Formule de Leibniz :

Soit $f$ et $g$ dérivables $n$ fois sur $I$. Alors $(fg)$ est dérivable $n$ fois sur $I$ et

$$
(fg)^{(n)}(x_0) = \sum_{k=0}^{n} C_n^k\, f^{(k)}(x_0)\, g^{(n-k)}(x_0)
$$

ex :

$$
\left(\frac{x}{x+a}\right)^{(n)} = \left[x \times \frac{1}{x+a}\right]^{(n)} = C_n^0\, x \left(\frac{1}{x+a}\right)^{(n)} + C_n^1 \left(\frac{1}{x+a}\right)^{(n-1)}
$$

$$
= \frac{(-1)^n n!}{(x+a)^{n+1}} + n\,\frac{(-1)^{n-1}(n-1)!}{(x+a)^n} = \frac{(-1)^n n!}{(x+a)^{n+1}}\,(x - (x+a)) = -\frac{a\,(-1)^n n!}{(x+a)^{n+1}}
$$

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$n = 1$ :

si $fg$ dérivables en $x_0$ alors $fg$ est dérivable et

$$
(fg)'(x_0) = f(x_0)g'(x_0) + g(x_0)f'(x_0) = C_1^0 f^{(0)}(x_0) g^{(1)}(x_0) + C_1^1 f^{(1)}(x_0) g^{(0)}(x_0)
$$

Supposons que si $f$ et $g$ dérivables $n$ fois ($n \geq 1$) alors $(fg)$ est dérivable $n$ fois et

$$
(fg)^{(n)}(x_0) = \sum_{k=0}^{n} C_n^k f^{(k)}(x_0) g^{(n-k)}(x_0)
$$

</div>

et $fg$ dérivable $(n+1)$ fois sur $I$, $fg$ dérivable $n$ fois en $x_0$ :

$$
(fg)^{(n)}(x) = \sum_{k=0}^{n} C_n^k f^{(k)}(x) g^{(n-k)}(x)
$$

$f$ est $(n+1)$ fois dérivable sur $I$ ; $g^{(k)}$ est $(n+1-k)$ fois dérivable sur $I$ et $g^{(n-k)}$ est $k$ fois dérivable ($k+1 = n+1-n+k$) donc $k+1 \geq 1$ ; or $0 \leq k \leq n$ donc $k+1 \geq 1$ et $n+1-k \geq 1$.

pour tout $0 \leq k \leq n$, $f^{(k)}$ et $g^{(n-k)}$ sont dérivables sur $I$ par sommes et produits.

$(fg)^{(n)}$ est dérivable sur $I$.

$$
(fg)^{(n+1)}(x) = \left[\left((fg)^{(n)}\right)'\right](x) = \sum_{k=0}^{n} C_n^k \left[ f^{(k+1)}(x) g^{(n-k)}(x) + f^{(k)}(x) g^{(n-k+1)}(x) \right]
$$

$$
(fg)^{(n+1)}(x) = \sum_{k=0}^{n} C_n^k f^{(k+1)}(x) g^{(n-k)}(x) + \sum_{k=0}^{n} C_n^k f^{(k)}(x) g^{(n-k+1)}(x) \quad (S_2)
$$

$$
= \sum_{k=1}^{n} C_n^{k-1} f^{(k)}(x) g^{(n-k)}(x) + S_2
$$

$$
= \sum_{k=1}^{n} \left(C_n^{k-1} + C_n^k\right) f^{(k)}(x) g^{(n-k)}(x) + f(x) g^{(n+1)}(x) + f^{(n+1)}(x) g(x)
$$

$$
= \sum_{k=1}^{n} C_{n+1}^k f^{(k)}(x) g^{(n+1-k)}(x) + C_{n+1}^0 f^{(0)}(x) g^{(n+1)}(x) + C_{n+1}^{n+1} f^{(n+1)}(x) g^{(0)}(x)
$$

### 6) recherche de la classe d'une fonction

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 1</span>

$C^n(I)$ est un sous-anneau de $(\mathbb{R}^I, +, \times)$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

si $f$ et $g$ sont $C^n$ sur $I$ alors $fg \in C^n$ : $(fg)^{(n)} = f^{(n)} g + \cdots$

si $\lambda \in \mathbb{R}$, $(\lambda f) \in C^n(I)$.

$C^n(I)$ stable par $-$.

si $fg$ $C^n$, $(fg)$ est dérivable $n$ fois sur $I$ :

$$
(fg)^{(n)} = \sum_{k=0}^{n} C_n^k f^{(k)} g^{(n-k)}
$$

$f$ est de classe $C^n$, $f^{(k)}$ est $C^{n-k}$ donc $C^0$ ; $g^{(n-k)}$ est $C^k$ donc $C^0$ ; par somme et produit $(fg)^{(n)} \in C^0(I)$ donc $(fg) \in C^n(I)$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 2</span>

Si $f$ est $C^n$ sur $I$, $g$ est $C^n$ sur $I$ et $g$ ne s'annule pas sur $I$ alors $\frac{f}{g}$ est $C^n$ sur $I$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$n = 0$ connu.

Hypothèse : $V(f/g) \in C^n(I)$, $g$ ne s'annule pas sur $I$ donc $\frac{f}{g} \in C^n(I)$.

Supposons $f, g$ $C^{n+1}$ sur $I$, $g$ ne s'annule pas sur $I$ $\Leftrightarrow$ donc $\frac{f}{g}$ est dérivable,

$$
\left(\frac{f}{g}\right)' = \frac{f'g - g'f}{g^2}
$$

$f'g$ sont $C^n$ et $f, g$ $C^{n+1}$ donc $C^n$ ; <span class="trnote" data-type="corrigé" data-page="012" data-note="scan 012 : « N = f'g − g'f » (prime sur gf)">$N = f'g - g'f$</span> est $C^n$ ; $D = g^2$ est $C^n$ et ne s'annule pas sur $I$.

</div>

D'après Hn appliquée à $(N, D)$ : $\frac{N}{D}$ est $C^n$, donc $\left(\frac{f}{g}\right)'$ est $C^n$, donc $\frac{f}{g}$ est $C^{n+1}$.

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 3</span>

- $f : I \to \mathbb{R}$ $C^n$
- $g : J \to \mathbb{R}$ $C^n$ et $f(I) \subset J$

alors $g \circ f$ est $C^n$ sur $I$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Hn : pour tout couple $(f, g)$ tel que $f : I \to \mathbb{R}$ $C^n$, $g : J \to \mathbb{R}$ $C^n$, $f(I) \subset J$, alors $g \circ f$ est $C^n$ sur $I$.

$n = 0$ ok.

$n \to n+1$ : soit $f$ et $g$ $C^{n+1}$ ($n \geq 0$). $g \circ f$ est dérivable et

$$
(g \circ f)'(x) = g'(f(x))\, f'(x)
$$

avec $f'$ $C^n$ et $g'$ $C^n$. $f$ est $C^{n+1}$ donc $C^n$.

d'après Hn appliquée à $(f, g')$ : $g' \circ f$ est $C^n$ ; or $(g \circ f)' = (g' \circ f) \times f'$ est un produit de fonctions $C^n$, donc $(g \circ f)'$ est $C^n$ (propriété 1) ;

donc $g \circ f$ est $C^{n+1}$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Corollaire</span>

$f$ est $C^n$ difféomorphe de $I \to J$ ssi :

- $f$ bijective de $I \to J$
- $f$ $C^n$
- $f'$ ne s'annule pas sur $I$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

si $f$ est un $C^n$ difféomorphe : $f$ bijective, $f$ $C^n$, $f^{-1}$ $C^n$ et $f'$ ne s'annule pas.

d'après le théorème précédent, $f'$ est au moins $C^0$ et

$$
(f^{-1})' = \frac{1}{f' \circ f^{-1}}
$$

supposons $f^{-1}$ $C^k$ ($k \leq n-1$) : $f'$ est $C^{n-1}$ et donc $C^k$ ; $f^{-1}$ est $C^k$, $f' \circ f^{-1}$ ne s'annule pas ; $(f^{-1})'$ est $C^k$ ; $f^{-1}$ est $C^{k+1}$.

la propriété est vraie à l'ordre 1, récurrente pour tout $k \leq n-1$ ; donc vraie à l'ordre $n$ : $f^{-1}$ est $C^n$.

</div>

## III. Théorèmes fondamentaux

### 1) Extrema locaux

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

On dit que $f : I \to \mathbb{R}$ admet un **maximum local** en $x_0 \in I$ si :

$$
\exists \alpha > 0 \quad \forall x \in \left]x_0 - \alpha, x_0 + \alpha\right[ \subset I, \quad f(x) \leq f(x_0)
$$

(et un **minimum local** en $x_0$ si $f(x) \geq f(x_0)$).

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 1</span>

si $f$ admet en $x_0 \in I$ un extremum local et si $f$ est dérivable en $x_0$ alors $f'(x_0) = 0$

</div>

ex : $&#124;x&#124;$ admet un minimum en $0$ mais $&#124;x&#124;$ n'est pas dérivable en $0$.

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$$
\frac{f(x) - f(x_0)}{x - x_0} \underset{\substack{x \to x_0 \\ x \neq x_0}}{\longrightarrow} f'(x_0)
$$

supposons que $f$ admet un max local en $x_0$ ; soit $\alpha > 0$

$$
\forall x \in I \cap \left]x_0 - \alpha, x_0 + \alpha\right[, \quad f(x) \leq f(x_0)
$$

$$
\forall x \in \left]x_0, x_0 + \alpha\right[, \quad \frac{f(x) - f(x_0)}{x - x_0} \leq 0
$$

par passage à la limite quand $x \to x_0^+$ : $f'(x_0) \leq 0$

sur $\left]x_0 - \alpha, x_0\right[$ : $\frac{f(x) - f(x_0)}{x - x_0} \geq 0$, donc $f'(x_0) \geq 0$

donc $f'(x_0) = 0$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

on a choisi $\alpha$ tel que $\left]x_0 - \alpha, x_0 + \alpha\right[ \subset I$, ce qui est possible car $x_0 \in I$.

La réciproque est fausse : $f'(0) = 0$ mais $0$ n'est ni maxi ni mini local.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 2 (théorème de Rolle)</span>

1) $f$ est continue sur $[a, b]$
2) $f$ est dérivable sur $]a, b[$
3) $f(a) = f(b)$

alors $\exists c \in \left]a, b\right[$ tel que $f'(c) = 0$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$f([a, b]) = [m, M]$ (cas $f$ est continue sur $[a, b]$).

si $m = M$, $f$ est constante et n'importe quel point convient.

si $m \neq M$ : $&#92;&#123;f(a), f(b)&#92;&#125; \neq &#92;&#123;m, M&#92;&#125;$.

supposons par ex : $f(a) \neq M$. $M = f(x_0) = \max\limits&#95;{x \in [a, b]} f(x)$.

$f$ admet un maximum (local) en $x_0$ ;

$x_0 \neq a$ car $f(a) \neq M$ ;

$x_0 \neq b$ car $f(b) = f(a)$ et $f(b) \neq M$ ;

$x_0 \in \left]a, b\right[$, $f$ est dérivable en $x_0$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 3 (théorème des accroissements finis)</span>

$f : [a, b] \to \mathbb{R}$

- continue sur $[a, b]$
- dérivable sur $]a, b[$

alors $\exists c \in \left]a, b\right[$ tel que

$$
f'(c) = \frac{f(b) - f(a)}{b - a}
$$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

On pose $m = \frac{f(b) - f(a)}{b - a}$ et $y = f(a) + m(x - a)$ (équation de la corde $(AB)$), puis

$$
\varphi(x) = \overline{PH} = f(x) - \bigl(f(a) + m(x - a)\bigr)
$$

$\varphi$ est définie sur $[a, b]$, continue sur $[a, b]$ car $f$ est dérivable sur $]a, b[$, et $\varphi(a) = \varphi(b) = 0$.

D'après le théorème de Rolle, $\exists c \in \left]a, b\right[$ : $\varphi'(c) = 0 = f'(c) - m$, d'où $f'(c) = m = \frac{f(b) - f(a)}{b - a}$.

</div>

**autre formulation** : si de plus $f$ est continue sur $[a, b]$ et dérivable sur $]a, b[$, alors

$$
\exists \theta \in \left]0, 1\right[ \quad \frac{f(a + h) - f(a)}{h} = f'(a + \theta h)
$$

(théorème appliqué à $[a, a+h]$).

ex1 (calcul de majoration), $a > b > 0$ :

$$
\left|\sqrt[3]{1+a} - \sqrt[3]{1+b}\right| = \frac{b - a}{3\sqrt[3]{(1+c)^2}}, \quad c \in \left]a, b\right[
$$

$$
\leq \frac{1}{3}|b - a|
$$

ex2 (calcul de limite) :

$$
\frac{\sin x - \sin\frac{x}{2}}{e^x - e^{\frac{x}{2}}} = \frac{\left(x - \frac{x}{2}\right)\cos c}{\left(x - \frac{x}{2}\right) e^{c'}}, \quad c, c' \in \left]\frac{x}{2}, x\right[
$$

d'où

$$
\lim_{x \to 1} \frac{\sin x - \sin\frac{1}{2}}{e^x - e^{\frac{1}{2}}} = \lim_{x \to 1} \frac{\cos c}{e^{c'}} = \frac{\cos 1}{e}
$$

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Corollaire 1 du TAF</span>

- $f$ est continue sur $[a, b]$
- $f$ est dérivable sur $]a, b[$
- $m \leq f'(x) \leq M$ sur $]a, b[$

alors $m(b - a) \leq f(b) - f(a) \leq M(b - a)$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$\exists c \in \left]a, b\right[$ : $\frac{f(b) - f(a)}{b - a} = f'(c)$ ;

$$
m \leq \frac{f(b) - f(a)}{b - a} \leq M
$$

or $b - a > 0$, donc $m(b - a) \leq f(b) - f(a) \leq M(b - a)$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Corollaire n°2</span>

(cad $I = \left]a, +\infty\right[$, $\left]-\infty, b\right[$, etc.)

- $f$ continue sur $I$ intervalle
- $f$ dérivable sur $I$
- $f'$ est bornée ($&#124;f'&#124; \leq M$)

alors $f$ est $M$-lipschitzienne sur $I$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

soit $x, y \in I$ ; supposons $x < y$. On applique le TAF sur $[x, y]$ : <span class="trnote" data-type="corrigé" data-page="018" data-note="scan 018 : « ]x,y[ = [x,y]° ⊂ I » (intérieur de [x,y])">$]x, y[ = [x, y]^\circ \subset I$</span> ;

$$
\frac{f(y) - f(x)}{y - x} = f'(c), \quad c \in \left]x, y\right[
$$

$$
|f(y) - f(x)| \leq M|y - x|
$$

pour $x > y$, l'inégalité est toujours vraie en échangeant $x$ et $y$ ; l'inégalité est vraie pour $y < x$.

$$
\forall (x, y) \in I^2, \quad |f(x) - f(y)| \leq M|x - y|
$$

</div>

App : $U&#95;{n+1} = \frac{1}{2}\left(U_n + \frac{a}{U_n}\right)$, $a > 0$

$f(x) = \frac{1}{2}\left(x + \frac{a}{x}\right)$

$$
f'(x) = \frac{1}{2}\left(1 - \frac{a}{x^2}\right)
$$

pour $x \geq \sqrt{a}$ : $0 \leq f'(x) \leq \frac{1}{2}$

sur $I = \left[\sqrt{a}, +\infty\right[$ : $f$ est contractante, $I$ fermé, stable par $f$ ;

donc d'après le théorème du point fixe, $U_n$ converge vers l'unique point fixe de $f$ dans $I$, soit $\sqrt{a}$ :

$$
|U_n - \sqrt{a}| \leq \frac{1}{2^n}|U_0 - \sqrt{a}|
$$

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

si $f$ est $C^1$ sur $[a, b]$ :

1°) $f'$ est continue sur $[a, b]$ donc bornée ;
2°) $&#124;f'&#124; \leq M$ donc $f$ est lipschitzienne.

$f$ est u.c. (d'après le théorème de Heine) pour $f$ $C^1$.

</div>

### 2) Dérivabilité en 1 point à problème

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 4</span>

- si $f$ est continue sur $[a, b]$
- si $f$ est dérivable sur $]a, b[$ sauf éventuellement en $x_0 \in \left]a, b\right[$
- si $f'(x) \to \ell$ quand $x \to x_0$

alors $f$ est dérivable en $x_0$ et $f'(x_0) = \ell$.

</div>

ex : $f(x) = \cos\sqrt{x}$ est dérivable sur $\mathbb{R}$ ; $f$ est dérivable en $0$ et $f'(0) = -\frac{1}{2}$ ;

$$
f'(a) = -\frac{\sin\sqrt{a}}{2\sqrt{a}} \underset{a \to 0}{\longrightarrow} -\frac{1}{2}
$$

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$$
V(x) = \frac{f(x) - f(x_0)}{x - x_0}
$$

pour $x > x_0$, TAF sur $]x_0, x[$ :

$$
V(x) = f'(c), \quad c \in \left]x_0, x\right[
$$

$f'(c) \to \ell$ quand $x \to x_0^+$ car $c \in \left]x_0, x\right[$ et $f'(x) \to \ell$ ($x \to x_0^+$) ;

$$
V(x) \underset{x \to x_0^+}{\longrightarrow} \ell
$$

donc $f$ est dérivable à droite et $f'&#95;d(x_0) = \ell$ ;

et chose à gauche ;

$f$ est dérivable en $x_0$ et $f'(x_0) = \ell$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Corollaire</span>

- $f$ continue sur $[a, b]$
- $f$ est $C^1$ sur $[a, x_0[ \cup \left]x_0, b\right]$
- $f'(x) \to \ell$ quand $x \to x_0$

alors $f$ est $C^1$ sur $[a, b]$.

</div>

<div class="bloc contre-exemple" markdown="1">

<span class="bloc-titre">Contre-exemple</span>

(lorsque $f'$ n'a pas de limite en $x_0$, le théorème ne s'applique pas)

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

quand le thm ne s'applique pas, on revient au taux de variation.

</div>

ex : $f(x) = x^2\sin\frac{1}{x}$ ;

$$
f'(x) = 2x\sin\frac{1}{x} - \cos\frac{1}{x} \text{ diverge quand } x \to 0
$$

$$
V(x) = \frac{f(x)}{x} = x\sin\frac{1}{x} \underset{x \to 0}{\longrightarrow} 0
$$

- avec les 2 hyp que permet : si $f'(x) \to +\infty$ quand $x \to x_0$ alors $\frac{f(x) - f(x_0)}{x - x_0} \to +\infty$ quand $x \to x_0$.

## IV. Dérivées et variations

si $f$ est dérivable sur $I$ (continue sur $I$) :

- si $f' \geq 0$ sur $I$ alors $f$ est **croissante** sur $I$
- si $f' \leq 0$ sur $I$ alors $f$ est **décroissante** sur $I$
- si $f' = 0$ sur $I$ alors $f$ est constante sur $I$

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

1) soit $x < y$ ; TAF sur $[x, y]$ :

$$
\frac{f(y) - f(x)}{y - x} = f'(c), \quad c \in \left]x, y\right[
$$

$f(y) - f(x) \geq 0$ car $f' \geq 0$ ;

2) on applique 1) à $-f$ ;

3) $f$ et $-f$ sont croissantes et décroissantes, donc $f$ est constante.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 2</span>

- si $f$ continue sur $I$
- si $f$ dérivable sur $I$

alors :

- si $f' > 0$ sur $I$ alors $f$ est **strictement croissante** sur $I$
- si $f' < 0$ sur $I$ alors $f$ est **strictement décroissante** sur $I$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 3</span>

- si $f$ est continue en un voisinage de $x_0$
- si $f$ est dérivable en ce voisinage, sauf éventuellement en $x_0$
- si $f'(x_0) = 0$
- si $f'$ change de signe en $x_0$

alors $f$ admet un extremum local en $x_0$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

un $C^1$ difféomorphisme de $I \to J$ est strictement monotone :

$f'$ continue ne s'annule pas, donc $f'$ garde le signe constant, donc $f$ est monotone.

</div>

## V. Formule de Taylor

### 1) Inégalité de Taylor-Lagrange (résultat de Taylor-Lagrange)

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

- si $f$ est $C^n$ sur $[a,b]$ ;
- si $f$ est $(n+1)$ fois dérivable sur $]a,b[$ ;
- et si $&#124;f^{(n+1)}&#124; \le M$ sur $]a,b[$

alors

$$
\left| f(b) - f(a) - \frac{f'(a)}{1!}(b-a) - \dots - \frac{f^{(n)}(a)}{n!}(b-a)^n \right| \le M\, \frac{(b-a)^{n+1}}{(n+1)!}
$$

</div>

**ex :** $\sin$ est $C^5$ sur $[0,2]$ :

$$
\left| \sin x - x + \frac{x^3}{3!} \right| \le \frac{|x|^5}{5!}
$$

d'où $\dfrac{\sin x - x}{x^3} \to -\dfrac{1}{6}$ quand $x \to 0$.

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

**Lemme** (formule de Taylor-Lagrange). Sous les mêmes hypothèses :

$$
\exists c \in ]a,b[\; /\; f(b) - \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(b-a)^k = f^{(n+1)}(c)\, \frac{(b-a)^{n+1}}{(n+1)!}
$$

Soit $\varphi(x) = f(b) - \left[ \sum&#95;{k=0}^{n} \frac{f^{(k)}(x)}{k!}(b-x)^k \right] - A&#92;&#44; \frac{(b-x)^{n+1}}{(n+1)!}$

avec $A = \left[ f(b) - \sum&#95;{k=0}^{n} \frac{f^{(k)}(a)}{k!}(b-a)^k \right] \dfrac{(n+1)!}{(b-a)^{n+1}}$, $b \ne a$.

$\varphi$ est dérivable sur $]a,b[$ et continue sur $[a,b]$.

$$
\varphi'(x) = -\sum_{k=1}^{n} \left[ \frac{f^{(k)}(x)}{k!}(b-x)^k - k\, \frac{(b-x)^{k-1}}{k!} f^{(k)}(x) \right] - f'(x) - A\, \frac{(b-x)^n}{n!}
$$

les termes se télescopent, d'où

$$
\varphi'(x) = \frac{(b-x)^n}{n!} \left( f^{(n+1)}(x) - A \right)
$$

$\varphi(b) = \varphi(a) = 0$ par choix de $A$.

Donc (Rolle) $\exists c \in ]a,b[$ tel que $\varphi'(c) = 0$.

</div>

Si $b \ne a$ (si $b = a$, c'est évident) : $b - c \ne 0$, donc $f^{(n+1)}(c) = A$, d'où

$$
\left| f(b) - \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(b-a)^k \right| = |f^{(n+1)}(c)|\, \frac{(b-a)^{n+1}}{(n+1)!} \le M\, \frac{|b-a|^{n+1}}{(n+1)!}
$$

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire</span>

- si $f$ est $C^{n+1}$ sur $[a,b]$, alors

$$
\left| f(b) - \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(b-a)^k \right| \le \sup_{x \in [a,b]} |f^{(n+1)}(x)| \cdot \frac{|b-a|^{n+1}}{(n+1)!}
$$

</div>

### 2) Formule de Taylor-Young

$f$ dérivable en $a$ :

$$
\frac{f(x)-f(a)}{x-a} - f'(a) \underset{x \to a}{\longrightarrow} 0
$$

posons $x = a+h$ :

$$
f(a+h) = f(a) + f'(a)\, h + h\, \varepsilon(h), \qquad \varepsilon(h) \underset{h \to 0}{\longrightarrow} 0
$$

avec $\varepsilon(h) = \dfrac{f(a+h)-f(a)}{h} - f'(a)$.

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

- si $f$ est $C^n$ sur un voisinage $V$ de $a$, alors $\forall h$ tel que $[a, a+h] \subset V$ :

$$
f(a+h) = f(a) + f'(a)\, h + f''(a)\, \frac{h^2}{2!} + \dots + f^{(n)}(a)\, \frac{h^n}{n!} + h^n\, \varepsilon(h)
$$

avec $\varepsilon(h) \underset{h \to 0}{\longrightarrow} 0$.

</div>

**Dem.** (suite). Posons

$$
\frac{f(a+h) - \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}\, h^k}{h^n} = \varepsilon(h), \qquad h \ne 0
$$

$\varepsilon(0) = 0$.

Il s'agit que $\varepsilon$ soit continue en $0$.

$f$ est $C^n$ sur $[a, a+h]$.

Pour $n \ge 1$, on applique la formule de Taylor-Lagrange à l'ordre $n-1$ :

$$
f(a+h) - \sum_{k=0}^{n-1} \frac{f^{(k)}(a)}{k!}\, h^k = f^{(n)}(c)\, \frac{h^n}{n!}, \qquad c \in ]a, a+h[
$$

d'où

$$
h^n \varepsilon(h) = f^{(n)}(c)\, \frac{h^n}{n!} - f^{(n)}(a)\, \frac{h^n}{n!}
$$

$$
\varepsilon(h) = \frac{f^{(n)}(c) - f^{(n)}(a)}{n!}
$$

$c \in ]a, a+h[$, $c \to a$ quand $h \to 0$ ; or $f^{(n)}$ est continue, donc $\varepsilon(h) \to 0$ quand $h \to 0$.

**ex :** $\ln(1+x) = x - \dfrac{x^2}{2} + \dfrac{x^3}{3} - \dfrac{x^4}{4} + \dots \pm \dfrac{x^n}{n} + x^n&#92;&#44; \varepsilon(x)$, avec $f(x) = \dfrac{1}{1+x}$, d'où $f^{(n)}(x) = \dfrac{(-1)^{n-1}(n-1)!}{(1+x)^n}$ ($n \ge 1$).

Donc $\ln(1+x) = x + x&#92;&#44; \varepsilon(x) = x + o(x)$,

d'où $\ln(1+x) \underset{x \to 0}{\sim} x$

et $\ln(1+x) - x + \dfrac{x^2}{2} \sim \dfrac{x^3}{3}$.

## Plan du cours (page récapitulative)

**I. Généralités**

- 1) $f$ est dérivable en un point

- Dérivabilité en un point ;
- Dérivabilité à droite et à gauche en un point.

- 2) Conséquences immédiates

- dérivabilité en un point, ou dérivabilité à droite ou à gauche $\Rightarrow$ continuité en un point, ou continuité à droite ou à gauche ;
- $f$ dérivable si $f$ dérivable à droite et à gauche.

- 3) Exemples

- 4) Interprétation géométrique

- 5) Fonctions dérivées et dérivées successives

- fonction dérivée ;
- dérivée seconde ;
- dérivée $n$-ième ;
- $f$ de classe $C^k$ ;
- $f$ de classe $C^\infty$.

**II. Calculs de dérivées**

- 1) Opérations

- si $f$, $g$ dérivables, alors $f+g$, $f \times g$, $\dfrac{f}{g}$ dérivables ;
- **remarque** : voir la dérivée de produit et de polynôme ;
- dérivée de l'inverse… et de rapport.

(suite du plan du cours)

- 2) Composition

- Dérivée de la composée.

- 3) Fonction réciproque

- Dérivée de la fonction réciproque ;
- $C^k$ difféomorphisme ;
- $f$ $C^k$ difféom. $\Leftrightarrow$ $f$ $C^k$, et $f' \ne 0$ et $f$ bijective.

- 5) Calculs de dérivées $n$-ièmes

- formule de Leibniz.

- 6) Recherche de la <span class="trnote" data-type="corrigé" data-page="026" data-note="scan 026 : « recherche de la classe d'une fonction »">classe</span> d'une fonction

- $C^n(I)$ est un sous-anneau ;
- $C^n(I)$ stable par inverse si $g \ne 0$ ;
- <span class="trnote" data-type="corrigé" data-page="026" data-note="scan 026 : « C^n(I) stable par la composition » (et non C^∞(I))">$C^n(I)$</span> stable par la composition ;
- $f$ $C^n$ difféom. $\Leftrightarrow$ $f$ $C^n$, $f$ bijective et $f'$ ne s'annule pas.

**III. Théorèmes fondamentaux**

- 1) Extremum local

- extremum local ;
- $x_0 \in \overset{\circ}{I}$, $x_0$ extremum $\Rightarrow$ $f'(x_0) = 0$ ;
- th. de Rolle ;
- th. des accroissements finis.

## Théorème du point fixe et résolution de $f(x)=0$ (polycopié)

### I. Principe

#### 1) Rappel : théorème du point fixe

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème du point fixe</span>

Soit $f : I \longrightarrow I$ une application contractante sur $I$ **fermé** ; alors $f$ admet un unique point fixe $L$ sur $I$ et $L$ est limite de toute suite $(u_n)$ définie par :

$$
u_{n+1} = f(u_n), \qquad u_0 \in I
$$

</div>

On cherche à résoudre $f(x)=0$, ce qui revient à trouver un point fixe d'une fonction $g$ en posant par exemple $g(x) = f(x) - x$. (Le bon choix de $g$ ne sera pas toujours celui-ci.)

#### 2) Rappel 2

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Rappel</span>

Si $f$ est dérivable sur $I$ et $&#124;f'(x)&#124; \le k < 1$ sur $I$, alors $f$ est contractante.

</div>

On cherchera ainsi à se placer sur un intervalle $I$ stable par $f$ sur lequel $&#124;f'&#124; \le k < 1$.

#### 3) Exemples

**Exemple 1.** On veut résoudre numériquement l'équation $x^2 + x - 1 = 0$.

On cherche d'abord à isoler les racines. Une étude des variations de $f$ montre que $f$ admet une racine entre $\dfrac{1}{2}$ et $1$.

(tableau de variation de $f$)

$f(x) = 0 \Leftrightarrow x^2 + x = 1 \Leftrightarrow x = \dfrac{1}{1+x}$ car $-1$ n'est pas solution.

Essayons de voir si la fonction $g(x) = \dfrac{1}{1+x}$ vérifie les conditions d'application du théorème du point fixe sur $I = \left[\dfrac{1}{2}&#92;&#44; 1\right]$ :

- $g(I) = \left[\dfrac{1}{2}&#92;&#44; \dfrac{2}{3}\right]$, donc $I$ est stable par $g$ ;
- $&#124;g'(x)&#124; = \dfrac{1}{(1+x)^2} \le \dfrac{4}{9} < 1$, donc $g$ est contractante sur $I$ ;

donc toute suite définie par $u_0 \in I$ et $u&#95;{n+1} = g(u_n)$ converge vers la racine cherchée. On a de plus la majoration d'erreur :

$$
|u_n - a| \le \left(\frac{4}{9}\right)^n |u_0 - a| \le \frac{1}{2}\left(\frac{4}{9}\right)^n
$$

(suite du polycopié)

**Exemple 2.** On veut résoudre $f(x)=0$ avec $f(x) = x^3 + 2x - 2$.

$f$ admet une racine (unique) $a$ sur $\mathbb{R}$ et $\dfrac{1}{2} < a < 1$.

On prend $g(x) = \dfrac{2-x^3}{2}$. Mais on ne peut pas majorer correctement $g'$ sur $I = \left[\dfrac{1}{2}&#92;&#44; 1\right]$ : le choix de $g$ n'est pas bon.

Par contre, si on prend $g(x) = \dfrac{2}{x^2+2}$, on peut vérifier les conditions d'application du théorème du point fixe sur $I$.

### II. Méthodes classiques

On suppose que $f$ admet une unique racine $r$ sur $\left]a,b\right[$.

### 1) Méthode d'interpolation linéaire

Elle revient à prendre $g(x) = x - \dfrac{f(x)}{\varphi(x)}$ avec $\varphi(x) = \dfrac{f(b)-f(x)}{b-x}$ pour $x \ne b$, c'est-à-dire

$$
g(x) = \frac{x\, f(b) - b\, f(x)}{f(b) - f(x)}
$$

### 2) Méthode de Newton

Elle revient à prendre $g(x) = x - \dfrac{f(x)}{f'(x)}$.

**Ex :** $f(x) = x^2 - a$ avec $a > 0$. $f$ admet $\sqrt{a}$ pour racine.

La suite correspondante est définie par la récurrence :

$$
u_{n+1} = \frac{1}{2}\left( u_n + \frac{a}{u_n} \right)
$$

Dans ce cas $g$ est contractante sur $\left]\sqrt{a}, +\infty\right[$. De plus $\left]\sqrt{a}, +\infty\right[$ est stable par $g$ ; donc l'algorithme converge toujours s'il est initialisé par la donnée de $u_0 \ge \sqrt{a}$.

Si $0 < u_0 < \sqrt{a}$, $u_1 > \sqrt{a}$ ; donc l'algorithme converge pour tout $u_0 > 0$.

## Feuille d'exercices n° 13 — Dérivées

<ol class="enonces">
<li>Calculer les dérivées des fonctions suivantes :
  - a) $\dfrac{1}{\sqrt[3]{1-x^2}}$ ;
  - b) $\ln\left( \dfrac{\sqrt{1+x}+\sqrt{1-x}}{\sqrt{1+x}-\sqrt{1-x}} \right)$ ;
  - c) $\log_a(\log_b x)$.</li>
<li>Soit $f$ dérivable sur $I$. Montrer que si $f$ est paire (resp. impaire), $f'$ est impaire (resp. paire). La réciproque est-elle vraie ?</li>
<li>Soit $f : \mathbb{R} \to \mathbb{R}$ de classe $C^2$ et $F : \mathbb{R} \to \mathbb{R}$ définie par $F(t) = 2f(t) - t&#92;&#44; f'(t)$. Montrer que $f$ est paire si et seulement si $F$ est paire.</li>
<li>Soit $f(x) = \dfrac{\tan(2x) - 2\tan x}{\sin(2x) - 2\sin x}$. Domaine de définition ? Continuité ? Quels sont les points où l'on peut prolonger la fonction par continuité ? Sur quel domaine ce prolongement est-il dérivable ? $C^1$ ?</li>
<li>Etudier la continuité et la dérivabilité, le caractère $C^1$, des fonctions suivantes :
  - a) $f : x \mapsto e^{-1/x^2}$ si $x \ne 0$, $f(0) = 0$ ;
  - b) $\sin(\sqrt{x})$ ;
  - c) $\cos(\sqrt{x})$ : est-elle $C^2$ ?</li>
<li>Quelle est la classe de l'application $f$, définie sur $\mathbb{R}$ par $f(x) = &#124;x&#124;^{\alpha}$ ($\alpha > 0$) ?</li>
<li>Donner l'expression des dérivées $n$-ièmes des fonctions suivantes :
  - a) $\ln(1+x)$ ;
  - b) $\dfrac{1-x}{1+x}$ ;
  - c) $\sin^2 x$ ;
  - d) $x^{n-1}\ln x$ ;
  - e) $e^x \cos x$.</li>
<li>Soit $f$ la fonction de l'exercice <span class="trnote" data-type="corrigé" data-page="029" data-note="scan 029 imprimé : « exercice 4 » (coquille probable de l'original — la fonction visée est e^{-1/x^2}, ex. 5a)">4</span>.
  - a) Montrer que $f$ est $C^\infty$ sur $\mathbb{R}^&#42;$ et montrer que $f^{(n)}$ se met sous la forme : $x^{-3n} P_n(x)&#92;&#44; e^{-1/x^2}$ où $P_n$ est un polynôme.
  - b) On pose $f(x) = 0$ pour $x \le 0$. Montrer que $f$ est $C^\infty$ sur $\mathbb{R}$.</li>
<li>a) Montrer que la suite $S_n = \sum&#95;{k=n}^{2n} \dfrac{1}{k}$ converge. On note $S$ sa limite.
  b) Soit alors $f$ continue sur $[0,1]$, dérivable en $0$ telle que $f(0)=0$. Montrer que la suite $t_n(f) = \sum&#95;{k=n}^{2n} f\left(\dfrac{1}{k}\right)$ converge. En calculant $t_n(f)$ pour $f(x) = \ln(1+x)$, trouver $S$.</li>
<li>Soit $f : [0,1] \to \mathbb{R}$ continue, dérivable en $1$, telle que $f(0)=0$, $f(1)=1$, $f'(1) < 0$. Montrer que $f$ n'est pas injective.</li>
<li>Soit $f$ une application de classe $C^n$ sur $[a,b]$, qui s'annule en $n$ points distincts. Montrer que $f^{(n)}$ s'annule en au moins un point sur $[a,b]$.</li>
<li>* Généralisation du théorème de Rolle : soit $f : [a, +\infty[ \to \mathbb{R}$ continue sur $[a,+\infty[$, dérivable sur $]a, +\infty[$ telle que $\lim\limits&#95;{x \to +\infty} f(x) = f(a)$. Montrer qu'il existe $c > a$ tel que $f'(c) = 0$.</li>
<li>Soit $f$ une application $C^1$ sur $[0,1]$ telle que $f(0)=0$ et $\forall x \in [0,1]$, $f'(x) > 0$. Montrer qu'il existe un réel $m > 0$ tel que $\forall x \in [0,1]$, $f(x) \ge m x$.</li>
</ol>

<div class="trnote-bloc" data-type="illisible" data-page="030" data-note="page 030 illisible (transparence du verso) — non transcrite"></div>

## Feuille d'exercices n° 13 (suite) — Fonctions convexes

<ol class="enonces" start="14">
<li value="14">Soit $f$ de classe $C^2$ sur $[a,b]$. Montrer qu'il existe $c \in ]a,b[$ tel que : $f(b) = f(a) + (b-a) f'(a) + \dfrac{(b-a)^2}{2} f''(c)$.</li>
<li value="15">Règle de l'Hopital :
  - a) lemme : montrer que si $f$ et $g$ sont deux fonctions continues sur $[a,b]$, dérivables sur $]a,b[$, alors il existe $c \in ]a,b[$ tel que $(f(b)-f(a))&#92;&#44; g'(c) - (g(b)-g(a))&#92;&#44; f'(c) = 0$.
  - b) Soit $f$ et $g$ : $I \to \mathbb{R}$, et $a \in \overset{\circ}{I}$. On suppose qu'il existe un voisinage $V$ de $a$ tel que $f$ et $g$ sont continues sur $V$, dérivables sur $V \setminus &#92;&#123;a&#92;&#125;$ et que $g$ et $g'$ ne s'annulent pas sur $V \setminus &#92;&#123;a&#92;&#125;$. Si $f(a) = g(a) = 0$ et $\lim\limits&#95;{x \to a} \dfrac{f'}{g'} = L$, montrer que $\lim\limits&#95;{x \to a} \dfrac{f}{g} = L$.
  - c) Déterminer à l'aide de b) la limite de $\dfrac{\ln(1+x) - x + \frac{1}{2}x^2}{x^2}$ en $0$.</li>
<li value="16">Soit $f$ de classe $C^2$ sur $[a,b]$.
  - a) Calculer la limite de $\dfrac{f(a+2h) - 2f(a+h) + f(a)}{h^2}$ quand $h$ tend vers $0$.
  - b) Si $f$ est $C^3$, calculer la limite de $\dfrac{f(a+3h) - 3f(a+2h) + 3f(a+h) - f(a)}{h^3}$ quand $h$ tend vers $0$. Généralisation ?</li>
<li value="17">Soit $f$ une fonction de classe $C^2$ sur $\mathbb{R}$ telle que $f$ et $f''$ soient bornées sur $\mathbb{R}$. Montrer que $f'$ est alors aussi bornée sur $\mathbb{R}$ et que si $&#124;f&#124; \le M_0$ et $&#124;f''&#124; \le M_2$ alors $&#124;f'&#124; \le 2\sqrt{M_0 M_2}$.</li>
<li value="18">Soit $f$ deux fois dérivable sur $[a,b]$ telle que $f(a) = f(b) = 0$ et $f'' \le 0$. Montrer que $f$ est positive sur $[a,b]$.</li>
<li value="19">Soit $f$ deux fois dérivable sur $\mathbb{R}$. On suppose $f$, $f'$, $f''$ positives.
  - a) Montrer que $f$ et $f'$ admettent une limite finie en $-\infty$.
  - b) Montrer que $f$ tend vers $0$ quand $x$ tend vers $-\infty$.
  - c) On suppose $f$ strictement croissante. Montrer que $f(x) \underset{x \to +\infty}{\longrightarrow} +\infty$.</li>
<li value="19">a) Déterminer $I$, le plus grand intervalle de la forme $]a, +\infty[$ sur lequel est définie la fonction $f(x) = \tan\left(\dfrac{1}{x}\right) - 2x$.
  b) Montrer que sur $I$, $f$ s'annule en un unique point $b$ tel que $\dfrac{2}{\pi} < b < \dfrac{3}{\pi}$.
  c) Montrer que $\sin\left(\dfrac{1}{x}\right)$ est convexe sur $]b, +\infty[$ et en déduire que : $\forall u, v \in \left]0, \dfrac{1}{b}\right]&#92;&#59; \sin u + \sin v \ge 2&#92;&#44; \sin\left(\dfrac{2uv}{u+v}\right)$.</li>
<li value="20">Montrer que $f$ est convexe sur un intervalle $I$ si et seulement si $\forall n \ge 2$, $\forall (\lambda_1, \lambda_2, \dots, \lambda_n) \in \mathbb{R}&#95;+&#42;n$, $\forall (x_1, x_2, \dots, x_n)$, $\sum&#95;{i=1}^{n} \lambda_i = 1 \Rightarrow f\left(\sum&#95;{i=1}^{n} \lambda_i x_i\right) \le \sum&#95;{i=1}^{n} \lambda_i f(x_i)$.</li>
</ol>

<div class="trnote-bloc" data-type="illisible" data-page="032" data-note="page 032 illisible (transparence du verso) — non transcrite"></div>

## Notes de méthode — dérivées usuelles

- Vérifier avant d'étudier une fonction qu'elle est { paire, impaire
  - pour le domaine d'étude ;
  - pour la parité de la dérivée.
- Pour connaître la parité de $f(x)$, poser $g(x) = f(x) - f(-x)$ ou $g(x) = f(x) + f(-x)$.
- Dérivée de <span class="trnote" data-type="corrigé" data-page="033" data-note="scan 033 : « Dérivée de e^{f(x)}g(x) : e^{f(x)}(g(x)f'(x) + g'(x)) » — produit e^{f(x)}·g(x), exposant f(x) et non g(x)">$e^{f(x)} g(x)$ : $e^{f(x)}\bigl(g(x) f'(x) + g'(x)\bigr)$</span>.
- $f(x) = e^{ax}$, $a \in \mathbb{R}$ : $f'(x) = a&#92;&#44; e^{ax}$ ; $f^{(n)}(x) = a^n e^{ax}$.
- Pour travailler avec des **sup** ou des **inf** dans des inégalités : isoler les éléments et les majorer ou les minorer par leur sup ou inf astucieux.

<div class="trnote-bloc" data-type="illisible" data-page="034" data-note="page 034 illisible (transparence du verso) — non transcrite"></div>

<div class="trnote-bloc" data-type="illisible" data-page="048" data-note="page 048 illisible (transparence du verso) — non transcrite"></div>

## Énoncé divers — « Moca Granger, Mathématique, SUP1 »

<ol class="enonces">
<li>

Soit $f : \mathbb{R} \to \mathbb{R}$, $x \mapsto &#124;x&#124;^{\alpha}$, $\alpha > 0$. Déterminer la classe de $f$.

</li>
</ol>

<div class="trnote-bloc" data-type="illisible" data-page="052" data-note="page 052 illisible (transparence du verso) — non transcrite"></div>

<div class="trnote-bloc" data-type="illisible" data-page="056" data-note="page 056 illisible (transparence du verso) — non transcrite"></div>

## Travaux dirigés du lundi 3/01/94 — Résolution de $f(x)=0$

Principe général : On cherche à trouver une approximation des racines de $f(x)=0$. On commence par séparer les racines, c'est-à-dire par chercher des segments $[a, b]$ inclus dans le domaine de définition de $f$ sur lesquels $f$ admet une unique racine $r$. Dans toute la suite nous ferons les hypothèses suivantes :

Sur $[a, b]$ :

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Hypothèses (H)</span>

- $f$ est continue ;
- $f(a) f(b) < 0$ ;
- $f$ admet une unique racine $r$.

</div>

### 1) Méthode de dichotomie

**Principe :** soit $c = \frac{a+b}{2}$. On calcule $f(c)$. Si $f(c)f(a) = 0$ alors $r = c$. Si $f(c)f(a) < 0$ alors $r \in I$ avec $I = [a, c]$ (justifier), sinon $r \in I$ avec $I := [c, b]$. On se place alors sur $I$ pour lequel (H) est vérifié et on recommence.

On construit ainsi les deux suites suivantes $(a_n)$ et $(b_n)$ : $a_0 = a$, $b_0 = b$, et la récurrence en posant $c := \frac{a_n + b_n}{2}$ :

- si $f(c) = 0$ : $a&#95;{n+1} = b&#95;{n+1} = c$ ;
- si $f(a_n) f(c) < 0$ : $a&#95;{n+1} = a_n$ et $b&#95;{n+1} = c$ ;
- si $f(a_n) f(c) > 0$ : $a&#95;{n+1} = c$ et $b&#95;{n+1} = b_n$.

<ol class="enonces">
<li>

Montrer que les suites $(a_n)$ et $(b_n)$ sont adjacentes et qu'elles convergent vers $r$. Donner une majoration de l'erreur $e = &#124;b_n - r&#124;$.

</li>
</ol>

### 2) Méthode d'interpolation linéaire (de la sécante, des parties proportionnelles)

**Principe :** ici on considère comme valeur approchée $c$ de $r$ l'abscisse du point d'intersection de la droite $AB$ et de l'axe $Ox$. On étudie alors le signe de $f(a) f(c)$…

<ol class="enonces">
<li>

Calculer $c$.

</li>
<li>

On suppose $f$ de classe $C^2$.

a) Justifier l'existence de $M_1 = \sup&#95;{x \in [a, b]} &#124;f'(x)&#124;$ et de $M_2 = \sup&#95;{x \in [a, b]} &#124;f''(x)&#124;$.

b) Montrer que pour $x$ fixé dans $]a, b[$, il existe $d \in ]a, b[$ tel que :

$f(x) = f(a) + \frac{f(b) - f(a)}{b - a}(x - a) + \frac{(x-a)(x-b)}{2} f''(d)$

c) Que représente la quantité $Q(x) = f(x) - f(a) - \frac{f(b)-f(a)}{b-a}(x-a)$ ?

d) On suppose $c \in ]a, b[$. Montrer que $&#124;Q(r)&#124; \leq \frac{&#124;(r-a)(r-b)&#124;}{2} M_2 \leq \frac{(b-a)^2}{8} M_2$, puis donner une majoration de $&#124;c - r&#124;$.

</li>
<li>

On suppose $f'' > 0$ et $f' > 0$ sur $]a, b[$. On pose $g(x) = \frac{b f(x) - x f(b)}{f(x) - f(b)} = b - f(b)\frac{x-b}{f(x) - f(b)}$. On construit la suite $(x_n)$ par $x_0 = b$ et $x&#95;{n+1} = g(x_n)$. On pourra montrer que $g$ est croissante et que $(x_n)$ est croissante.

</li>
</ol>

### 3) Méthode de Newton

**Principe :** on suppose depuis que $f$ est dérivable sur $[a, b]$ et que sa dérivée ne s'annule pas. On prend alors comme valeur approchée $c$ de la racine $r$ l'abscisse du point d'intersection de la tangente à la courbe en $B$ et de l'axe $Ox$.

<ol class="enonces">
<li>

Calculer $c$.

</li>
<li>

On suppose $f$ de classe $C^2$ et que $c \in ]a, b[$. En utilisant la formule de Taylor-Lagrange, montrer que $&#124;c - r&#124; \leq \frac{(b-a)^2}{2} \cdot \frac{M_2}{&#124;f'(b)&#124;}$.

</li>
<li>

On suppose $f'' > 0$ et $f' > 0$ sur $]a, b[$. On pose $g(x) = x - \frac{f(x)}{f'(x)}$. On construit la suite $(x_n)$ par $x_0 = b$ et $x&#95;{n+1} = g(x_n)$. Montrer que cette suite est définie et qu'elle converge vers $r$.

</li>
</ol>

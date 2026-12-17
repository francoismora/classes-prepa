---
layout: chapitre
title: "Suites d'applications"
numero: 7
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Sup"
niveau_slug: "math-sup"
partie: "Analyse"
source: "Math/Math Sup/Analyse/07 Suites d'applications"
pages: 12
---

On se donne une suite d'applications $(f_n)&#95;{n \in \mathbb{N}}$ avec $f_n : I \to \mathbb{R}$, $x \mapsto f_n(x)$.

ex : $t \mapsto t^n$, $(t^n)&#95;{n \in \mathbb{N}}$ (suite)

## I. Convergence simple d'une suite d'applications

**Def** : On dit que $(f_n)$ converge simplement si $\forall x \in I$, $f_n(x)$ est une suite convergente ($n \in \mathbb{N}$).

si on note $f(x)$ sa limite, on définit $f : x \mapsto f(x)$. On dit $(f_n)$ converge simplement vers $f$.

*(Graphique : les courbes de $f_1$, $f_2$, …, $f_n$ s'approchent de la courbe de $f$ ; abscisses $0$ et $1$ repérées.)*

Pour $t$ fixé : $(t^n) \underset{n \to +\infty}{\longrightarrow} 0$ si $0 \le t < 1$ ; $1^n \to 1$ quand $n \to +\infty$.

$(f_n)$ converge simplement vers $f$ :

$$
f(t) = \begin{cases}
0 & \text{si } 0 \le t < 1\\
1 & \text{si } t = 1
\end{cases}
$$

Traduction : $\forall x \in I$, $\forall \varepsilon > 0$, $\exists N \in \mathbb{N}$, $\forall n \ge N$, $&#124;f_n(x) - f(x)&#124; \le \varepsilon$

$N$ dépend de $\varepsilon$ et de $x$.

pour $\varepsilon = 10^{-2}$, $x \neq 1$, $x > 0$ : $t^n < 10^{-2} \Leftrightarrow n \ge \frac{-2\ln 10}{\ln x}$

## II. Convergence uniforme

**Def** : On dit que $(f_n)$ converge uniformément sur $I$ vers une fonction $f$ si $\mu_n = \sup&#95;{x \in I} &#124;f_n(x) - f(x)&#124;$ converge vers 0 quand $n \to +\infty$.

**Prop 1** : Si $(f_n)$ converge uniformément vers $f$, alors $(f_n)$ converge simplement vers $f$.

Dem : $0 \le &#124;f_n(x) - f(x)&#124; \le \mu_n$ donc $f_n(x) \to f(x)$ quand $n \to +\infty$. $(f_n) \to f$ simplement.

**Csq** : Pour étudier la cv uniforme, on étudie d'abord la convergence simple ; si $(f_n)$ cv simplement vers $f$, on étudie alors $\mu_n = \sup&#95;{x \in I} &#124;f_n(x) - f(x)&#124;$.

ex : $(t^n)&#95;{n \in \mathbb{N}}$ : $f_n(x) - f(x) = t^n - 0$ sur $]0,1[$ = 0 en 1. $\sup&#95;{t \in ]0,1[} &#124;f_n(t) - f(t)&#124; = \sup &#124;t^n&#124; = 1$ donc ce n'est pas uniforme.

**T1** : Pour montrer une cv uniforme, on essaie de majorer &#124;f_n(x) - f(x)&#124; sur $I$ par une constante $\mu_n$ avec $\mu_n \to 0$ quand $n \to +\infty$.

**T2** : Pour montrer que $(f_n)$ n'est pas cv uniforme, il suffit d'exhiber une suite $x_n$ telle que $f_n(x_n) - f(x_n) \underset{n \to +\infty}{\nrightarrow} 0$.

ex $(t^n)$ : $x_n = 1 - \frac{1}{n}$

ex 1 : $f_n(x) = \frac{n e^{-x} + x^2}{n + x}$ sur $[0,1]$

- $f_n(x) \underset{n \to +\infty}{\longrightarrow} e^{-x}$

$$
\left| \frac{n e^{-x} + x^2}{n + x} - e^{-x} \right|
= \left| \frac{x^2 - x e^{-x}}{n + x} \right|
\le \frac{1}{n}\left( |x| + |e^{-x}| \right)
\le \frac{2}{n} \to 0
$$

- cv uni sur $[0,1]$

ex 2 : <span class="trnote" data-type="inferé" data-page="003">$f_n(x) = n^n x e^{-nx}$</span> sur $]0, +\infty[$

- si $x \neq 0$ : $n^n e^{-nx} \underset{n \to +\infty}{\longrightarrow} 0$
- si $x = 0$ : $f_n(0) = 0 \underset{n}{\longrightarrow} 0$
- $f_n \underset{n}{\longrightarrow} f = 0$
- $\sup&#95;{x \in [a,b], b > a > 0} &#124;f_n(x)&#124; \le n^n b e^{-na} \to 0$ si $a > 0$
- d'où $(f_n)$ converge uniformément sur tout $[a,b] \subset \mathbb{R}&#95;+^&#42;$

$$
f_n'(x) = n^n e^{-nx} - n^{n+1}x\,e^{-nx} = e^{-nx}\left(n^n - n^{n+1}x\right) = n^n e^{-nx}(1 - nx)
$$

$$
\begin{array}{c|ccc}
x & 0 & \frac{1}{n} & +\infty\\ \hline
f_n'(x) & + & 0 & -\\
f_n(x) & 0 \nearrow & \frac{n^{n-1}}{e} & \searrow 0
\end{array}
$$

$\mu_n = \frac{n^{n-1}}{e}$ si $n \ge 1$ : il n'y a pas cvu sur $\mathbb{R}&#95;+$

*(Graphique : pics de $f_n$ de plus en plus écrasés.)* <span class="trnote" data-type="inferé" data-page="004">si $a > 0$ il y a cvu</span> *(sur $[a, +\infty[$).*

*(Graphique : pics de même hauteur se décalant vers la droite — pas de cvu sur $\mathbb{R}&#95;+$.)*

**Remarque** sur $[a, +\infty[$ : car pour $n \ge \frac{1}{a}$, <span class="trnote" data-type="corrigé" data-page="004" data-note="Scan 004 (002verso), remarque : « car pour n ≥ 1/a, |f_n(a)| &lt; n^n a e^{-na} » — c'est f_n(a) (maximum sur [a,+∞[), pas f_n(x), qui est écrit sur le scan">$&#124;f_n(a)&#124; < n^n a e^{-na}$</span>

## Énoncés d'exercices

<ol class="enonces">
<li>$f_n(x) = \ln(x + \frac{1}{n})$ sur $[1, +\infty[$</li>
<li>$f_n(x) = n x^2 e^{-nx}$</li>
<li>$f_n(x) = \frac{4 - (\ln x)^{2n}}{3 + (\ln x)^{2n}}$ sur $]0, 1]$</li>
<li>$f_n(x) = -1$ si $x = 0$</li>
<li>
$f_n(x) = \begin{cases} \left(1 - \frac{x}{n}\right)^n & \text{si } &#124;x&#124; < n\\ 0 & \text{si } &#124;x&#124; \ge n \end{cases}$
</li>
<li>ex 3 :
$f_n(x) = \begin{cases} n^2 x & \text{si } x \in [0, \frac{1}{n}]\\ -n^2 x + 2n & \text{si } x \in [\frac{1}{n}, \frac{2}{n}]\\ 0 & \text{si } x \in [\frac{2}{n}, 1] \end{cases}$
</li>
</ol>

## Traduction de la cvu

$\forall \varepsilon > 0$, $\exists N \in \mathbb{N}$, $\forall n \ge N$, $0 \le \mu_n < \varepsilon \Leftrightarrow \forall \varepsilon > 0$, $\exists N \in \mathbb{N}$, $\forall n \ge N$, $\forall x \in I$, $&#124;f_n(x) - f(x)&#124; \le \varepsilon$

- sinon à 2 près : $\forall \varepsilon > 0$, $\exists N \in \mathbb{N}$, $\forall n \ge N$, $\forall x \in I$, $&#124;f_n(x) - f(x)&#124; < \frac{\varepsilon}{2}$
- d'où $\forall \varepsilon > 0$ : $\mu_n \le \frac{\varepsilon}{2} < \varepsilon$

**d'où** (à un facteur 2 près) :

$$
f_n \underset{cvu}{\longrightarrow} f \text{ sur } I
\Leftrightarrow
\forall \varepsilon > 0,\ \exists N \in \mathbb{N},\ \forall n \ge N,\ \forall x \in I,\ |f_n(x) - f(x)| \le \varepsilon
$$

*(Graphique : la courbe de $f_n$ « coincée » dans un tube autour de celle de $f$.)*

## III. Approximation uniforme des fcts continues sur $[a,b]$

### 1) Classe de fonctions

**a) fcts en escalier**

**Def** : On dit que $f : [a,b] \to \mathbb{R}$ est une fonction en escalier s'il existe une subdivision $x_0 < x_1 < \ldots < x&#95;{n+1}$ de $[a,b]$ telle que $f&#124;&#95;{]x_i, x&#95;{i+1}[}$ soit constante.

*(Graphique : fonction en escalier.)*

$\mathcal{E}&#95;{[a,b]}$ : l'ensemble des fcts en escalier de $[a,b]$

**Prop** : $(\mathcal{E}&#95;{[a,b]}, +, \times)$ est un sous-anneau de $\mathbb{R}^{[a,b]}$

- $\forall \lambda \in \mathbb{R}$, $\forall f \in \mathcal{E}&#95;{[a,b]}$ : $\lambda f \in \mathcal{E}&#95;{[a,b]}$
- $\forall f, g \in \mathcal{E}&#95;{[a,b]}$ : $fg \in \mathcal{E}&#95;{[a,b]}$

Dem : soit $f, g \in \mathcal{E}&#95;{[a,b]}$

$x_0 = a < x_1 < \ldots < x_n = b$ : subdivision associée à $f$

$y_0 = a < y_1 < \ldots < y_m = b$ : « idem » à $g$

sur $]x_i, x&#95;{i+1}[$ : $\lambda f$ est constante, donc $\lambda f \in \mathcal{E}&#95;{[a,b]}$

Soit $(z_0 < z_1 < \ldots < z_p)$ la subdivision de $[a,b]$ obtenue en réordonnant l'ensemble $&#92;&#123;x_i&#92;&#125;&#95;{i=0,\ldots,n} \cup &#92;&#123;y_j&#92;&#125;&#95;{j=0,\ldots,m}$

sur $]z_i, z&#95;{i+1}[$ : $f$ et $g$ st constantes car

$]z_i, z&#95;{i+1}[ \subset ]x_j, x&#95;{j+1}[$ et $\subset ]y_k, y&#95;{k+1}[$

donc $f + g$ et $fg$ sont constantes

- donc $\mathcal{E}&#95;{[a,b]}$ est stable par $+$ et $\times$ ($\lambda = -1$)
- $\mathbb{1}&#95;{[a,b]}$ (fct constante égale à 1) est dans $\mathcal{E}&#95;{[a,b]}$

**b) fonctions affines par morceaux**

**Def** : $f : [a,b] \to \mathbb{R}$ est affine par morceaux sur $[a,b]$ s'il existe une subdivision $x_0 = a < x_1 < \ldots < x_n = b$ de $[a,b]$ telle que $f&#124;&#95;{]x_i, x&#95;{i+1}[}$ soit affine ($i = 0, \ldots, n-1$)

*(Graphique : fonction affine par morceaux.)*

*Note en marge : les fcts en escalier sont affines par morceaux ; <span class="trnote" data-type="corrigé" data-page="007" data-note="Scan 007 (004recto), note en marge : « -les fcts en escalier st affines par morceaux -la prop n'est pas vraie » — « même » n'est pas écrit sur le scan (c'est la réciproque qui est fausse)">la prop n'est pas vraie ici</span>.*

**c) fonctions continues par morceaux**

**Def** : $f : [a,b] \to \mathbb{R}$ est continue par morceaux s'il existe une subdivision $x_0 = a < x_1 < \ldots < x_n = b$ telle que $f&#124;&#95;{]x_i, x&#95;{i+1}[}$ soit prolongeable en une fonction continue sur $[x_i, x&#95;{i+1}]$ ($i = 0, \ldots, n-1$)

*(Graphique : fonction continue par morceaux.)*

### 2) Approximation

**Prop 1** : Soit $f$ continue $[a,b] \to \mathbb{R}$. $\forall \varepsilon > 0$, $\exists \varphi&#95;\varepsilon \in \mathcal{E}&#95;{[a,b]}$, $\forall x \in [a,b]$, $&#124;f(x) - \varphi&#95;\varepsilon(x)&#124; < \varepsilon$

*(Graphique : approximation de $f$ par une fonction en escalier.)*

**Corollaire** : $f$ est limite uniforme d'une suite de fonctions en escalier.

Dem : D'après Heine, $f$ est u.c. sur $[a,b]$

- Soit $\varepsilon > 0$
- $\exists \alpha > 0$, $\forall x, y \in [a,b]$, $&#124;x - y&#124; < \alpha \Rightarrow &#124;f(x) - f(y)&#124; < \varepsilon$
- Soit $x_i = a + (b-a)\frac{i}{n}$ avec $\frac{b-a}{n} < \alpha$ (en choisissant $n > \frac{b-a}{\alpha}$)
- $x_0, \ldots, x_n$ est une subdivision régulière de $[a,b]$

*(Graphique : subdivision régulière de $[a,b]$ et approximation de $f$ en escalier.)*

Soit $\varphi&#95;\varepsilon$ fonction en escalier définie par $\varphi&#95;\varepsilon&#124;&#95;{[x_i, x&#95;{i+1}[} = f(x_i)$ ($i = 0, \ldots, n-1$)

sur $]x_i, x&#95;{i+1}[$ : &#124;(f - \varphi_\varepsilon)(x)&#124; = &#124;f(x) - f(x_i)&#124;

or $0 \le x - x_i < x&#95;{i+1} - x_i = \frac{b-a}{n} < \alpha$

donc $\forall x \in [a,b]$, $&#124;f(x) - \varphi&#95;\varepsilon(x)&#124; < \varepsilon$

**Corollaire** : $(\varphi&#95;{\frac{1}{n}})&#95;{n \in \mathbb{N}^&#42;}$ converge uniformément vers $f$

**Prop 2** : Soit $f$ continue sur $[a,b]$. $\forall \varepsilon > 0$, $\exists \psi&#95;\varepsilon$ telle que $\psi&#95;\varepsilon$ soit continue affine par morceaux et $\forall x \in [a,b]$, $&#124;f(x) - \psi&#95;\varepsilon(x)&#124; < \varepsilon$

*(Graphique : approximation de $f$ par des segments.)*

Il existe $n$ tel que $x_i = a + \frac{b-a}{n} i$ soit une subdivision régulière de $[a,b]$ et $\frac{b-a}{n} < \alpha$, avec $\alpha$ module de continuité uniforme de $f$ pour $\varepsilon > 0$ donné

*(Graphique : approximation affine par morceaux de $f$.)*

Soit $A_i = (x_i, f(x_i))$ et $\mathcal{B}$ la ligne brisée reliant ces points

$\mathcal{B}$ est le graphe de la fonction

$$
\psi_\varepsilon(x) = (x - x_i)\left(\frac{f(x_{i+1}) - f(x_i)}{x_{i+1} - x_i}\right) + f(x_i) \quad \text{sur } [x_i, x_{i+1}[
$$

$\psi&#95;\varepsilon$ est affine par morceaux

$\psi&#95;\varepsilon$ est continue

$\forall x \in ]x_i, x&#95;{i+1}[$ :

$$
\begin{aligned}
|\psi_\varepsilon(x) - f(x)|
&= \left| f(x_i) - f(x) + \frac{f(x_{i+1}) - f(x_i)}{x_{i+1} - x_i}(x - x_i) \right|\\
&\le |f(x_i) - f(x)| + |f(x_{i+1}) - f(x_i)|\,\frac{|x - x_i|}{|x_{i+1} - x_i|}
\le \varepsilon
\end{aligned}
$$

avec $\frac{&#124;x - x_i&#124;}{&#124;x&#95;{i+1} - x_i&#124;} \le 1$

*(Graphiques : courbe de $f$ et de son approximation affine par morceaux.)*

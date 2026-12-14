---
layout: chapitre
title: "Exercices — Séries, suites, etc."
numero: 5
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Spé"
niveau_slug: "math-spe"
partie: "Analyse"
source: "Math/Math Spé/Analyse/05 Exercices Séries, suites, etc"
pages: 50
---


## I. Problème — valeurs approchées d'une fonction (extrait, page 3 du sujet)

<ol class="enonces">
<li> b) En déduire un encadrement de la fonction $f_1$ sur $]0,1]$. c) Calculer $g\left(\frac{1}{2}\right)$ et $g'\left(\frac{1}{2}\right)$ à la précision $10^{-3}$.</li>
<li> **II.3.** Calcul de valeurs approchées de $g(x)$ et de $g'(x)$ lorsque $x \in [1,3]$ et d'une valeur approchée de $\alpha$.
La méthode consiste, cette fois, à évaluer $g$ et $g'$ à l'aide de $f_2$ et à approcher $f_2$ grâce au développement taylorien de $t \mapsto e^t$.
a) On écrit à nouveau $e^t = S_n(t) + R_n(t)$. Montrer que, pour tout élément $t$ de $[1,3]$ :
$\frac{t^{n+1}}{(n+1)!} \leq R_n(t) \leq \frac{e^3&#92;&#44; t^{n+1}}{(n+1)!}$
b) En déduire un encadrement de la fonction $f_2$ sur l'intervalle $[1,3]$.
c) Calculer des valeurs approchées des nombres $f_2(2)$, $g(2)$ et $g'(2)$ à la précision $10^{-3}$. Que peut-on en déduire en particulier pour le nombre $\alpha$ ?
d) Justifier l'encadrement $2,2 < \alpha < 2,4$. Donner une valeur approchée du nombre $g(\alpha)$.</li>
<li> **II.4.** Dessiner la courbe représentative de la fonction $g$.</li>
<li> **II.5.** Comportement asymptotique de $g$ et calcul de $g$ et $g'$ pour de grandes valeurs de la variable.
a) Déterminer deux suites $(a_p)&#95;{p>0}$ et $(b_p)&#95;{p>0}$ de réels telles que, pour tout réel $x > 0$ et pour tout entier $n \geq 1$ :
$g(x) = \sum&#95;{p=1}^{n} \frac{a_p}{x^p} + b_n e^{-x} + n!&#92;&#44; e^{-x} f&#95;{n+1}(x) \qquad (3)$
Dans la suite du problème, on suppose $x$ fixé $> 1$ et on pose : $r_n = n!&#92;&#44; e^{-x} f&#95;{n+1}(x)$.
b) Montrer que $\lim&#95;{n\to\infty} r_n = +\infty$. Ainsi, l'utilisation de trop grandes valeurs de $n$, dans la formule (3), ne pouvant convenir au calcul approché de $g(x)$, on se propose de déterminer une valeur optimale de $n$, c'est-à-dire un entier $n_x$ minimisant $r_n$.
c) À l'aide de la relation trouvée dans I.4 a), étudier $\frac{r_n}{r&#95;{n-1}} - 1$ et déterminer un tel entier.
d) On choisit $x = 30$. Montrer que $r_8$ est le minimum de la suite $(r_n)$. Déterminer une valeur approchée par excès de $r_8$ : à cet effet on étudiera la convexité de la fonction $t \mapsto \frac{e^t}{t^9}$ et on majorera cette fonction par des fonctions linéaires sur chacun des intervalles $[1,9]$ et $[9,30]$.
e) Déterminer enfin à l'aide de ce qui précède des valeurs approchées de $g(30)$ et de $g'(30)$. Quelles sont les précisions obtenues ?
</li>
</ol>

## II. Exercices à préparer à la maison pour le 16/12/94

<ol class="enonces">
<li> Nature de la suite $(u_n)&#95;{n\geq 1}$ où $u_n = \sqrt{1! + \sqrt{2! + \ldots + \sqrt{n!}}}$.</li>
<li> $\lim&#95;{x\to 0} \frac{\arctan(x^2 - x^2\cos x)}{(1-\sqrt{\cos x})\ln\frac{\sin x}{x}}$</li>
<li> $E$ euclidien, <span class="trnote" data-type="illisible" data-page="002" data-note="mot illisible après (x,y)">$A = &#92;&#123;(x,y) \in E^2 \mid (x,y)\ P\ldots&#92;&#125;$</span>. Rq. $A$ ouvert de $E^2$ ?</li>
<li> $x \in ]0,1[$ ; calculer $\sum&#95;{n=0}^{\infty} \frac{x^n}{1 - x^{2^{n+1}}}$.</li>
<li> (oral Mines 94) Nature de $\sum&#95;{n\geq 1} u_n$ où $u_n = a^{n^{1/2} - n^{1/3}}$, $a > 0$.
</li>
</ol>

## III. Exercices du TD du 7/12/94

<ol class="enonces">
<li> $(u_n)&#95;{n\geq 1}$ suite récurrente telle que : 1) $\forall n$, $u_n > 0$ ; 2) $\forall (n,p)$, $u_n \leq \frac{p}{n} + \frac{1}{p}$. Mq : $(u_n)$ converge.</li>
<li> Nature de $\sum u_n$, $u_n = \sqrt[m]{n+1} - \sqrt[n]{n}$.</li>
<li> Nature de $\sum u_n$, $u_n = (-1)^n \sin\left(\frac{1}{(-1)^n + \sqrt{n}}\right)$, $n \geq 2$.</li>
<li> Nature de $\sum u_n$, où
$u_n = \begin{cases} \frac{1}{n^2} & \text{si } n \neq k^2 \\ \frac{1}{n} & \text{si } n \text{ est un carré} \end{cases}$</li>
<li> Nature de la série $\sum u_n$ où $u_n = \left&#124;\sum&#95;{k=n}^{\infty} \frac{(-1)^k}{k}\right&#124;^{\ln n}$</li>
<li> $u_n = \sum&#95;{k=1}^{n} (-1)^{k+1} \sqrt{k}$. Mq : $u_n \sim (-1)^{n+1} \frac{\sqrt{n}}{2}$.</li>
<li> Soit $(v_n)&#95;{n\geq 1}$ une suite à valeurs dans $\mathbb{R}&#95;+&#42;$ vérifiant $\forall n \geq 1$, $v&#95;{n+1} - 2v_n = \frac{2^n}{n&#92;&#44; v&#95;{n+1}}$. Rq : $v_n \sim \ln n$.
</li>
</ol>

## IV. Exercices à préparer à la maison pour le 9/12/94

<ol class="enonces">
<li> $f : \mathbb{R} \to \mathbb{R}$,
$f : x \mapsto \begin{cases} x^3 \sin\frac{1}{x}, & x \neq 0 \\ 0, & x = 0 \end{cases}$
Déterminer le développement limité en 0 du plus élevé possible.</li>
<li> $(a_n)$, $(b_n)$ deux suites de $\mathbb{R}&#95;+&#42;$ telles que $\lim a_n = a > 0$, $\lim b_n = b > 0$. Calculer $\lim \left(\frac{a_n + b_n}{2}\right)^n$.</li>
<li> Triangle d'angles $2\alpha$, $2\beta$, $2\gamma$. Mq : $\sin\alpha \sin\beta \sin\gamma \leq \frac{1}{8}$.</li>
<li> Nature de $\sum u_n$ où $u_n = \mathrm{Arccos}\left(\frac{\sqrt{3}}{2} + \frac{(-1)^n}{n^\alpha}\right) - \frac{\pi}{6}$ ($\alpha > 0$).</li>
<li> $f \in \mathcal{C}^2(\mathbb{R},\mathbb{R})$, $f$ et $f''$ bornées sur $\mathbb{R}$. Mq : $f'$ bornée sur $\mathbb{R}$.
</li>
</ol>

<ol class="enonces">
<li> Problème E 3070 [1985, 57] (« Bound for a Sum »), proposé par Gérard Letac (Université Paul Sabatier, Toulouse). Soient $a$ et $(t_n)&#95;{n\geq 1}$ des nombres strictement positifs, la suite $(t_n)&#95;{n\geq 1}$ étant bornée. Montrer que
$t_1^{-a} + \sum&#95;{n=1}^{\infty} t_1 t_2 \cdots t_n t&#95;{n+1}^{-a} \geq \sum&#95;{n=0}^{\infty} \left(\frac{a}{a+1}\right)^{n-a}.$
</li>
</ol>

## V. ENS de l'enseignement technique, Section A1 — Mathématiques I (4 h) — 1982

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Notations et résultats admis</span>

On désigne par $\mathcal{C}$ l'espace vectoriel des fonctions continues de $\mathbb{R}$ dans $\mathbb{R}$, et par $\mathcal{C}&#95;2$ l'espace vectoriel des fonctions deux fois continûment dérivables de $\mathbb{R}$ dans $\mathbb{R}$.

On note $\mathcal{P}$ l'espace vectoriel des fonctions continues de $\mathbb{R}$ dans $\mathbb{R}$ périodiques de période 1, et $\mathcal{P}&#95;2$ le sous-espace $\mathcal{C}&#95;2 \cap \mathcal{P}$.

On considère $a$, $b$ et $c$, des éléments fixés de $\mathcal{P}$ vérifiant : $\forall x \in \mathbb{R}$, $a(x) > 0$ et $c(x) \leq 0$, et $\exists x \in \mathbb{R}$, $c(x) \neq 0$.

Si $f$ appartient à $\mathcal{C}&#95;2$, on note $\tilde f$ l'élément de $\mathcal{C}$ défini par : $\forall x \in \mathbb{R}$, $\tilde f(x) = a(x) f''(x) + b(x) f'(x) + c(x) f(x)$.

On pose : $E = &#92;&#123; f \in \mathcal{P}&#95;2 ; \tilde f = 0 &#92;&#125;$.

On pourra utiliser, sans démonstration, les résultats suivants : l'application linéaire de $\mathcal{C}&#95;2$ dans $\mathcal{C}$, $f \mapsto \tilde f$, est surjective, et l'application linéaire de $E$ dans $\mathbb{R}^2$, $f \mapsto (f(0), f'(0))$, est un isomorphisme.

On désigne par $L$ l'application linéaire de $\mathcal{P}&#95;2$ dans $\mathcal{P}$ définie par : $\forall f \in \mathcal{P}&#95;2$, $L(f) = \tilde f$.

Chacune des questions peut être résolue indépendamment des autres à condition d'admettre, en cas de besoin, les résultats figurant dans l'énoncé des questions précédentes.

</div>

<ol class="enonces">
<li> 1° Soit $f$ un élément de $\mathcal{C}&#95;2$ et $x_0$ appartenant à $\mathbb{R}$. Montrer que si $f$ admet en $x_0$ un maximum local positif ou nul, on a : $\tilde f(x&#95;0) \leq 0$.</li>
<li> 2° Montrer qu'il existe $\varphi$ appartenant à $\mathcal{C}&#95;2$ tel que $\forall x \in \mathbb{R}$, $\tilde\varphi(x) > 0$ (on pourra chercher $\varphi$ de la forme <span class="trnote" data-type="inferé" data-page="006">$x \mapsto e^{\lambda x}$</span>).</li>
<li> 3° Soit $g$ un élément de $\mathcal{P}&#95;2$ tel que $\forall x \in \mathbb{R}$, $\tilde g(x) \geq 0$. Montrer que, pour tout intervalle compact $J$ de $\mathbb{R}$ d'extrémités $\alpha$ et $\beta$, on a $\forall x \in J$, $g(x) \leq \max&#92;&#123;0, g(\alpha), g(\beta)&#92;&#125;$ (on pourra faire intervenir $g + \varepsilon\varphi$, $\varphi$ étant la fonction introduite dans 2°).</li>
<li> 4° Démontrer $\forall f \in \mathcal{P}&#95;2$, $[\forall x \in \mathbb{R}, \tilde f(x) \geq 0] \Rightarrow [\forall x \in \mathbb{R}, f(x) \leq 0]$. En déduire que l'application $L$ est injective.</li>
<li> 5° Démontrer $\forall f \in \mathcal{C}&#95;2$, $[\tilde f \in \mathcal{P}, f(0) = f(1), f'(0) = f'(1)] \Rightarrow [f \in \mathcal{P}&#95;2]$.</li>
<li> 6° Montrer que l'application linéaire de $E$ dans $\mathbb{R}^2$, $f \mapsto (f(0) - f(1), f'(0) - f'(1))$, est un isomorphisme.</li>
<li> 7° Montrer que l'application $L$ est surjective.</li>
<li> 8° On désigne par $V$ l'application réciproque de $L$, et on considère $\mathcal{P}$ et $\mathcal{P}&#95;2$ comme des espaces normés, la norme sur chacun de ces espaces étant définie par $&#92;&#124;f&#92;&#124; = \sup&#95;{x \in \mathbb{R}} &#124;f(x)&#124;$.
a) Montrer que $V$ est une application linéaire continue de $\mathcal{P}$ dans $\mathcal{P}&#95;2$ (on pourra utiliser 4°).
b) Montrer que, s'il existe un réel strictement positif $m$ tel que $\forall x \in \mathbb{R}$, $c(x) \leq -m$, on a $\forall f \in \mathcal{P}$, $&#92;&#124;V(f)&#92;&#124; \leq \frac{1}{m}&#92;&#124;f&#92;&#124;$.
</li>
</ol>

## VI. ENS Paris, Groupe A — seconde composition — problème 6514 (conjecture d'Ilieff-Sendov)

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Préambule</span>

On désigne par $\mathbb{C}$ le corps des nombres complexes, et on note &#124;z&#124; la valeur absolue, ou module, du nombre complexe $z$ ; on note $\mathrm{Re}(z)$ sa partie réelle. On munit $\mathbb{C}$ de la structure d'espace vectoriel réel euclidien de dimension 2 donnée par la norme $z \mapsto &#124;z&#124;$. On admettra le <span class="trnote" data-type="corrigé" data-page="007" data-note="scan 007 : « théorème de d'Alembert-Gauss »">théorème de d'Alembert-Gauss</span>, qui dit que tout polynôme non constant en une variable à coefficients dans $\mathbb{C}$ a une racine dans $\mathbb{C}$.

Soit $S \in \mathbb{C}[X]$ un polynôme à coefficients complexes, de degré au moins égal à 2. Soit $z$ une racine de $S$. On dit que $S$ et $z$ vérifient (IS) s'il existe une racine $\zeta$ du polynôme dérivé $S'$ de $S$ vérifiant $&#124;z - \zeta&#124; \leq 1$. On dit que $S$ vérifie (IS) si, pour toute racine $z$ de $S$, $S$ et $z$ vérifient (IS). La conjecture d'Ilieff-Sendov est que tout polynôme de $\mathbb{C}[X]$, de degré au moins égal à 2, et dont les racines sont de module au plus 1, vérifie (IS).

Dans toute la suite, on fixe un entier $n \geq 2$ et un polynôme $P = a_n X^n + \cdots + a_0$ de $\mathbb{C}[X]$, de degré $n$. On note $z_0, z_1, \ldots, z_m$ les racines distinctes de $P$ (ainsi $m$ est un entier $\geq 0$) ; pour $i = 0, \ldots, m$, on note $n_i$ la multiplicité de $z_i$. On a donc
$$
P = a_n \prod_{i=0}^{m} (X - z_i)^{n_i} \quad \text{et} \quad \sum_{i=0}^{m} n_i = n.
$$
On suppose que les $z_i$ vérifient $&#124;z_i&#124; \leq 1$.

Enfin on rappelle qu'un polynôme est dit unitaire s'il est non nul et si son terme de plus haut degré a pour coefficient 1.

</div>

<ol class="enonces">
<li> **I. — Quelques cas simples de la conjecture. A.**
1° Prouver que si $n = 2$, alors $P$ vérifie (IS).
2° Montrer que si $n_0 \geq 2$, alors $P$ et $z_0$ vérifient (IS).
3° Montrer qu'il existe des nombres complexes $w_1, \ldots, w_m$ non racines de $P$ tels que
$P' = n a_n \prod&#95;{j=0}^{m} (X - z_j)^{n_j-1} \prod&#95;{j=1}^{m} (X - w_j).$
On conserve dans la suite du I. A. les notations de cette formule.
4° On suppose $n_0 = 1$. Calculer $\prod&#95;{j=1}^{m} (z_0 - w_j)$ en fonction de $n$ et des $z_i$.
5° Prouver que si on a $n \geq 2$, alors $P$ vérifie (IS).
6° Décomposer la fraction rationnelle $P'/P$ en éléments simples.
7° Soit $j \in &#92;&#123;1, \ldots, m&#92;&#125;$. En considérant $(P'/P)(w_j)$, montrer que $w_j$ est un barycentre à coefficients strictement positifs des $z_i$, et qu'on a &#124;w_j&#124; \leq 1. En déduire que si $z_0 = 0$, alors $P$ et $z_0$ vérifient (IS).</li>
<li> **I. B.** Changons légèrement de notation en posant $P' = n a_n \prod&#95;{i=1}^{m+1} (X - t_i)$, où les $t_i$ sont des nombres complexes. Dans cette partie I. B., on suppose $n_0 = 1$.
1° Prouver que si on a $\left&#124;\frac{P''(z_i)}{P'(z_i)}\right&#124; \geq n-1$, alors $P$ et $z_i$ vérifient (IS).
</li>
</ol>

<ol class="enonces">
<li> **I. B. (suite).**
2° Calculer $(P''/P')(z_i)$ en termes des $z_i$ [utiliser le polynôme $P/(X - z_i)$].
3° Montrer que si $z \in \mathbb{C}$ vérifie $&#124;z&#124; \leq 1$, $z \neq 1$, alors on a $\mathrm{Re}\left(\frac{1}{1-z}\right) \geq \frac{1}{2}$.
4° On suppose $z_0 = 1$, et on range les $t_i$ de sorte que $\mathrm{Re}\left(\frac{1}{1-t_1}\right) \geq \mathrm{Re}\left(\frac{1}{1-t_i}\right)$ pour $i = 1, \ldots, n-1$. Prouver qu'on a : $\mathrm{Re}\left(\frac{1}{1-t_1}\right) \geq 1$ puis $\left&#124;t_1 - \frac{1}{2}\right&#124; \leq \frac{1}{2}$ et $&#124;t_1 - 1&#124; \leq 1$.
5° On suppose $z_0$ de module 1. Prouver que $P$ et $z_0$ vérifient (IS). [Utiliser une transformation géométrique simple de $\mathbb{C}$].</li>
<li> **II. — Cas d'une racine réelle.** Dans toute cette partie, on suppose que $n_0 = 1$ et que $z_0$ est un nombre réel $a$ vérifiant $0 < a < 1$. Pour $w \in \mathbb{C} - &#92;&#123;1/a&#92;&#125;$, on pose $T(w) = \frac{w-a}{aw-1}$. On note $\tilde P$ le polynôme de $\mathbb{C}[X]$ tel qu'on ait $\tilde P(X) = (aX-1)^n P\left(\frac{X-a}{aX-1}\right)$, et on écrit $\tilde P(X) = b_n X^n + \cdots + b_0$, $b_i \in \mathbb{C}$.
1° Calculer $T\circ T(w)$ pour $w \in \mathbb{C} - &#92;&#123;1/a&#92;&#125;$, et trouver l'image par $T$ du cercle unité, de son intérieur, et de son extérieur privé du point $1/a$.
2° Prouver qu'on a $b_0 = 0$, $&#124;b_1&#124; \leq &#124;b_n&#124;$, et $&#124;b&#95;{n-1}&#124; \leq (n-1)&#124;b_n&#124;$.
On pose
$R(X) = \sum&#95;{i=1}^{n} \left[ (n-i) b_i X^i + \frac{i b_i}{a} X^{i-1} \right]$
et on écrit $R(X) = A \prod&#95;{i=1}^{n-1} (X - \gamma_i)$, où $A$ est non nul et où les $\gamma_i$ sont rangés de sorte qu'on ait $&#124;\gamma_1&#124; \leq \cdots \leq &#124;\gamma&#95;{n-1}&#124;$.
3° Prouver qu'on a $\prod&#95;{i=1}^{n-1} &#124;\gamma_i&#124; \leq \frac{1}{n - a(n-1)}$.
4° Soit $w \in \mathbb{C} - &#92;&#123;1/a&#92;&#125;$. Calculer $P'(T(w))$ en fonction de $a$, $w$ et $R(w)$.
5° Soit $\mu$ un nombre réel tel que $&#124;\gamma_1&#124; \leq \mu < \frac{1}{a}$. Prouver que $P'$ a une racine $\zeta$ vérifiant $&#124;\zeta - a&#124; \leq \frac{\mu(1-a^2)}{1-a\mu}$. Si $\mu$ vérifie $\mu \leq \frac{1}{1+a-a^2}$, prouver que $P'$ a une racine $\zeta$ vérifiant $&#124;\zeta - a&#124; \leq 1$.
6° Montrer que si on a $n \leq 4$, alors $P$ et $a$ vérifient (IS), et en déduire que si $n \leq 4$, alors pour toute racine $z$ de $P$ de module compris strictement entre 0 et 1, $P$ et $z$ vérifient (IS).
7° Montrer que tout polynôme de $\mathbb{C}[X]$, de degré 3 ou 4, ayant toutes ses racines de module au plus 1 vérifie (IS).
8° On suppose qu'on a $n = 5, 6$ ou $7$ et que $P$ a un zéro au moins double de module 1. Montrer que $P$ et $a$ vérifient (IS). [On pourra étudier la fonction $(n-2)\ln(1+a-a^2) - \ln(n-(n-1)a)$]
</li>
</ol>

<ol class="enonces">
<li> **II. (suite).** 9° Montrer que tout polynôme de $\mathbb{C}[X]$, de degré 5, 6 ou 7, ayant un zéro au moins double de module 1, et toutes ses racines de module au plus 1, vérifie (IS).</li>
<li> **III. — Continuité des racines d'un polynôme.** On note $\mathbb{C}[X]&#95;n$ l'espace vectoriel des polynômes de $\mathbb{C}[X]$ de degré au plus $n$. Pour $S = \sum&#95;{i=0}^{n} s_i X^i \in \mathbb{C}[X]&#95;n$, on pose &#124;S&#124; = \sum&#95;{i=0}^{n}&#124;s_i&#124;. C'est une norme sur $\mathbb{C}[X]&#95;n$.
1° Prouver que si $S \in \mathbb{C}[X]$ est de degré $n$, toute racine $z$ de $S$ dans $\mathbb{C}$ vérifie &#124;z&#124; \leq \frac{&#124;S&#124;}{&#124;s_n&#124;}.
2° Soit $S_k$ une suite de polynômes de degré $n$ qui converge vers $S$, de degré $n$, dans $\mathbb{C}[X]&#95;n$ quand $k$ tend vers l'infini. On pose $S_k = \alpha_k \prod&#95;{i=1}^{n} (X - x&#95;{i,k})$. Soit $z$ une racine de $S$ dans $\mathbb{C}$ et $p$ sa multiplicité. Soit $\varepsilon$ un nombre réel, $\varepsilon > 0$ ; montrer que pour $k$ assez grand, $p$ au moins des nombres complexes $x&#95;{i,k}$ ($i = 1, \ldots, n$) sont à distance au plus $\varepsilon$ de $z$.</li>
<li> **IV. — Polynômes extrémaux.** Soit $k$ un entier vérifiant $n \geq k+1 \geq 2$. On note $P_n(k)$ la partie de $\mathbb{C}[X]&#95;n$ formée des polynômes unitaires de degré $n$ ayant au plus $k+1$ racines distinctes, toutes de module au plus 1. Pour $S \in P_n(k)$ et pour $z$ une racine de $S$, on note $I_S(z)$ la plus courte distance de $z$ aux racines de $S'$. On note $I(S)$ le plus grand des $I_S(z)$ quand $z$ parcourt l'ensemble des racines de $S$.
A. 1° Montrer qu'on a $I(S) \leq 2$ pour $S \in P_n(k)$, et qu'il existe un polynôme $S$ de $P_n(n-1)$ tel que $I(S) = 1$. On note $I(P_n(k))$ la borne supérieure des $I(S)$ quand $S$ parcourt $P_n(k)$.
2° Prouver que si on a $I(P_n(k)) \leq 1$, alors tout polynôme de $P_n(k)$ vérifie (IS).
3° Prouver que $P_n(k)$ est une partie compacte de $\mathbb{C}[X]&#95;n$.
4° Prouver que $I : S \mapsto I(S)$ est une application continue de $P_n(k)$ dans $\mathbb{R}$ et qu'il existe un polynôme $S$ de $P_n(k)$ vérifiant $I(S) = I(P_n(k))$.
B. On appelle **polynôme extrêmal** de $P_n(k)$ un polynôme $S$ de $P_n(k)$ vérifiant $I(S) = I(P_n(k))$.
1° Prouver qu'un polynôme extrêmal de $P_n(k)$ a une racine de module 1. [Utiliser une transformation géométrique simple de $\mathbb{C}$]
2° Prouver que pour tout nombre réel $\theta$, un polynôme extrêmal de $P_n(k)$ a au moins une racine de la forme $e^{i\alpha}$ où $\alpha \in [\theta, \theta+\pi[$.
3° On suppose $n = 5, 6$ ou $7$ et $k = 3$. On note $S$ un polynôme extrêmal de $P_n(k)$. On suppose que $S$ a une racine $a$ réelle vérifiant $0 < a < 1$. Prouver que $S$ et $a$ vérifient (IS). [Dans le cas où $S$ a exactement 2 zéros distincts $u$ et $v$ de module 1, on pourra prouver que leur somme est nulle, et établir la formule &#124;a - \zeta&#124;^2 \leq \frac{2^{n-2}&#124;a-u&#124;\cdot&#124;a-v&#124;}{n}, où $\zeta$ est la racine de $S'$ la plus proche de $a$.]
4° On suppose $n = 5, 6$ ou $7$. Prouver qu'on a $I(P_n(3)) \leq 1$.
5° Prouver que tout polynôme de $\mathbb{C}[X]$ ayant au plus 4 racines distinctes, ces racines étant toutes de module au plus 1, vérifie (IS).
Remarque : on ne semble pas savoir démontrer la conjecture dans le cas général. Outre ceux envisagés dans le problème, d'autres cas particuliers ont été établis, notamment celui des polynômes de degré 5, ou celui des polynômes ayant au plus 4 coefficients non nuls.
</li>
</ol>

<ol class="enonces">
<li>Nature de $\sum u_n$ et de $\sum v_n$ avec $u_n=\frac{1}{(\ln n)^{\ln n}}$ et $v_n=e^{-\sqrt{\ln n}}$.</li>
<li>Nature de $\sum u_n$ avec $u_n=\frac{n!}{n^n}$, puis avec $u_n=\frac{1}{\ln n!}$.</li>
<li>Nature de $\sum u_n$ avec <span class="trnote" data-type="inferé" data-page="009" data-note="exposant x^2 inféré d'après le corrigé">$u_n=\int_n^{+\infty}\frac{\sin\ln x}{x^2}dx$</span>.</li>
</ol>

Note de méthode (marge, en rouge) : « approche pour étudier une série à termes réels : 1) définition → rigoureux ; 2) positivité → TCD, TCI ; 3) strictement positive → <span class="trnote" data-type="illisible" data-page="009">…</span> ; 4) la suite converge-t-elle vers 0 ? »

<ol class="enonces">
<li>Nature de $\sum u_n$ avec $u_n=\int_0^{\pi/2}\cos^n x\sin(nx)dx$.</li>
<li>Nature de $\sum u_n$ avec $u_n\ge0$ (alors $\sum u_n$ CV) ; et $\sum\frac{u_n}{n}$ avec $\frac{u_n}{n}\to e^{-1}$ <span class="trnote" data-type="incertain" data-page="009">…</span>.</li>
<li>Soit $g:\mathbb R\to\mathbb R$ continue et surjective ; montrer que $g$ admet un point fixe (discuter : si $\lim g=+\infty$ en $-\infty$ et $\lim g=-\infty$ en $+\infty$ ; cas d'une limite monotone ; cas où $g$ est constante égale à $\ell$). <span class="trnote" data-type="incertain" data-page="009">…</span></li>
</ol>

<ol class="enonces">
<li>$\sum u_n$ CV ; $\sum u_n$ avec $u_n$ positif. — n°3 : dans un anneau $A$, $(1-xy)^{-1}$ existe ; montrer que $(1-yx)$ est inversible, d'inverse $1+y(1-xy)^{-1}x$ <span class="trnote" data-type="incertain" data-page="010">…</span>, et que $(1+u)^{-1}=\sum_p(-u)^p$.</li>
<li>« Application directe » (marge, « à savoir » en rouge) : nature de $\sum&#95;{n\ge1}\frac{\cos n\theta}{n}$ et de $\sum&#95;{n\ge1}\frac{\sin n\theta}{n}$.</li>
</ol>

Remarque (marge, en rouge) : inégalité arithmético-géométrique $\sqrt[n]{a_1\times\cdots\times a_n}\le\frac1n(a_1+\cdots+a_n)$.

« Exemple important » (marge, en vert) : si $u_n\sim v_n$, les séries $\sum u_n$ et $\sum v_n$ ne sont pas toujours de même nature ; exemple : $u_n=\frac{(-1)^n}{\sqrt n}+\frac1n$ et $v_n=\frac{(-1)^n}{\sqrt n}$ (alors $u_n\sim v_n$, $\sum u_n$ diverge et $\sum v_n$ converge).

<ol class="enonces">
<li>Nature de $\sum\frac{\sin^n n}{n}$ et de $\sum\frac{(\ln(n+1))^n}{n}$ (Rq de marge : séries convergentes).</li>
<li>Nature de $\sum&#95;{n\ge2}u_n$ avec $u_n=\frac{(-1)^n}{\sqrt{n+(-1)^n}}$.</li>
<li>Nature de $\sum u_n$ avec $u_n=\sin(\pi\sqrt{1+n^2})$.</li>
</ol>

<ol class="enonces">
<li>Nature de $\sum u_n$ avec $u_n=\sin\pi(2+\sqrt3)^n$.</li>
<li>Nature de $\sum u_n$ avec $u_n=\int&#95;{n\pi}^{(n+1)\pi}\frac{2\sin x}{1+x^2}dx$ (on montre $u_n\sim\ln\tanh n$).</li>
<li>$(a_n)&#95;n$ suite strictement croissante d'entiers naturels ; on pose $u_n=\mathrm{pgcd}(a_1,\dots,a_n)$. Montrer que $\sum&#95;{i=1}^{n}\frac1{a_i}\le\frac{c}{a_1}$ et que $\sum u_n\le\frac{c}{a_1}$ <span class="trnote" data-type="incertain" data-page="011">…</span>.</li>
<li>Nature de $\sum&#95;{n\ge1}u_n$ avec <span class="trnote" data-type="illisible" data-page="011">$u_n=\frac{e^{4n}-e^{2n}}{(2n+1)!}$</span>.</li>
<li>$x\in\mathbb R$ ; nature de $\sum u_n$ avec <span class="trnote" data-type="inferé" data-page="011" data-note="« √[n!]{ } » lu comme n! d'après le corrigé (u_{n+1}/u_n → x)">$u_n=n!\prod&#95;{k=1}^{n}\sin\frac{x}{k}$</span>.</li>
</ol>

<ol class="enonces">
<li><span class="trnote" data-type="incertain" data-page="011">Exo 1b</span> : nature de $\sum&#95;{n\ge1}u_n$ avec $u_n=\frac{(-1)^n}{n\ln n}$.</li>
<li>Nature de $\sum&#95;{n\ge2}u_n$ avec $u_n=n\tan(\frac\pi4+\frac1n)$.</li>
<li>Pour $n\ge1$ : $u_n=\int_0^1\frac{dt}{(1+t)^n}$ et $v_n=\int_1^{+\infty}\frac{dt}{(1+t)^n}$ ; nature de $\sum u_n$ et de $\sum v_n$ ?</li>
</ol>

<ol class="enonces">
<li>Nature de $\sum&#95;{n\ge2}\frac{1}{n^{\ln^\alpha n}}$, où $\alpha$ désigne le nombre de chiffres de $n$ <span class="trnote" data-type="incertain" data-page="012">…</span>.</li>
<li>Nature de $\sum&#95;{n\in A}\frac1n$, où $A$ est l'ensemble des $n\in\mathbb N$ tels que 6 n'est pas un chiffre de $n$ (la marge indique : elles divergent).</li>
</ol>

## VII. TD du 18/04

<ol class="enonces">
<li>Soit $\varphi:]a,b[\to\mathbb R$ de classe $C^1$ telle que $\exists\lambda\in]0,1[$ <span class="trnote" data-type="illisible" data-page="012">…</span> (au voisinage du TAF, il existe $c\in]x,y[$ tel que $\varphi(x)-\varphi(y)=(x-y)\varphi'(c)$). Montrer que $\varphi$ est strictement croissante sur $]a,+\infty[$, donc injective, et que pour tout $x\ge a$, $\varphi(x)\ge x\varphi(a)$, d'où $\varphi(a)\ge a=a_0$. b) Pour la suite définie par $a&#95;{n+1}=\varphi(a_n)$, $a_0=a$ : si elle est majorée, elle converge vers $\ell$ avec $\varphi(\ell)=\ell$.</li>
</ol>

Remarques de marge (en rouge) : « Rq : si pour tout $x$, $&#92;&#124;f(x)-y&#92;&#124;\le$ <span class="trnote" data-type="illisible" data-page="012">…</span> pour tout $y$ (proposition de Darboux) » ; « Rq : la continuité n'est pas un concept local ».

<!-- reste de la page : corrigé du TD 18/04, non transcrit -->

Note de marge : « ex 1 : TD 2-3-94 » <span class="trnote" data-type="incertain" data-page="013">…</span> ; Rq (en rouge) : $E(\sqrt n)\sim\sqrt n$ quand $n\to+\infty$ <span class="trnote" data-type="incertain" data-page="013">…</span>.

<ol class="enonces">
<li>n°2 : $u_n\in\mathbb R&#95;+&#42;$ ; <span class="trnote" data-type="illisible" data-page="013">$u_n=\frac{\sqrt n}{\sqrt[3]{n}}\bigl(\sqrt[n]{1+\frac1{n^2}}-1\bigr)$</span> (Rq de marge : $\frac{\sqrt{n+1}}{\sqrt n}\to1$, $\frac{\sqrt n}{\sqrt{n-1}}\sim1$ quand $n\to+\infty$).</li>
<li>Nature de $\sum_n\sin\frac{n^2\pi}{n+1}$.</li>
</ol>

<ol class="enonces">
<li>Nature de $\sum u_n$ avec $u_n=\frac{(-1)^n}{\sqrt{n+(-1)^n}}$.</li>
<li>n°2 : $u_n\in\mathbb R&#95;+&#42;$ et $v_n=\frac{u_n}{\prod&#95;{k=0}^{n}(1+u_k)}$ ; nature de $\sum v_n$.</li>
</ol>

Remarques de marge (en rouge) : « Déterminer son DL en $+\infty$ <span class="trnote" data-type="illisible" data-page="013">…</span> » ; « Rq : $P(x)\sim a_nx^n$ à l'infini » ; « Rq : $\frac{f(x)}{x}\to f'(0)$ quand $x\to0$ » ; « à retenir ».

<!-- n°2 (haut de page) : corrigé seul, non transcrit -->

<ol class="enonces">
<li>n°4 : $f\in C^0([-1,1],\mathbb R)$, $f(0)=0$, $u_n=\sum&#95;{k=0}^{n}f(\frac{k}{n^2})$ ; limite de $u_n$ ?</li>
<li>$i_n=\int_1^{+\infty}\frac{dx}{x\sqrt{1+x^2+x^{2n}}}$ ($n\in\mathbb N&#42;$, $n\ge1$) : nature de $\sum i_n$ ?</li>
</ol>

<ol class="enonces">
<li>n°5 : nature de $\sum u_n$ avec $u_n=\frac{1}{n\ln n(\ln\ln n)^\alpha}$.</li>
<li>① Soit $f$ telle que, pour tout $x$, <span class="trnote" data-type="incertain" data-page="014">$&#92;&#124;f'(x)-f(x)+f(0)&#92;&#124;\le kx^2$</span> ; en déduire que $f'(0)$ existe et que $f(x)=f(0)+xf'(0)+O(x^2)$. Application : $\varphi:]0,1[\to\mathbb R$ dérivable avec, pour tout $x$, $&#92;&#124;\varphi'(x)&#92;&#124;\le k$ ; montrer que, pour tous $a,b\in]0,1[$, $&#92;&#124;\varphi(a)-\varphi(b)&#92;&#124;\le k&#92;&#124;a-b&#92;&#124;$ (critère de Cauchy).</li>
<li>ex 6 : $f:I\to\mathbb R$ continue <span class="trnote" data-type="illisible" data-page="014">… (hypothèse sur $f'$)</span> ; montrer que <span class="trnote" data-type="incertain" data-page="014">$\ln\frac{f(x)}{f(a)}\le(\varepsilon+2)(x-a_0)$</span>.</li>
</ol>

Note de marge : $f:I\to\mathbb R$ continue ; on suppose 1) $f'\ge0$ ($f'\in C^0(I,\mathbb R)$), 2) <span class="trnote" data-type="illisible" data-page="015">… ($f'$ s'annule en un point $a$ de $I$)</span> ; alors <span class="trnote" data-type="illisible" data-page="015">…</span>.

<ol class="enonces">
<li>n°8 : nature de $\sum u_n$ avec $u_n=(\cos\frac1n)^n-e^{-1/6}$ ; avec $u_n=\frac{(-1)^n}{\sqrt n}$ ; et, pour $a\in\mathbb R$, $u_n=\ln\frac{\sqrt n+(-1)^n}{\sqrt n+a}$.</li>
</ol>

<ol class="enonces">
<li>Nature de $\sum u_n$ avec $u_n=\frac{(-1)^n}{\sqrt{n+(-1)^n}}$.</li>
<li>« à savoir » (marge) : $f:[0,a]\to\mathbb R$ continue telle que <span class="trnote" data-type="inferé" data-page="015" data-note="numérateur lu d'après la résolution (f(2t)-f(t))">$\lim&#95;{t\to0}\frac{f(2t)-f(t)}{t}$</span> existe ; montrer que $f$ est dérivable en 0.</li>
</ol>

## VIII. TD du 9/12/94

Remarque de marge (ex 1, en rouge) : si $f$ admet un DL d'ordre 2 en 0, alors $f$ est dérivable en 0, mais $f'$ peut admettre un DL d'ordre 0 sans que $f''(0)$ existe.

<ol class="enonces">
<li>n°2 : $(a_n)\to a$, $(b_n)\to b$ ; quid de $\frac{a_n+b_n}{2}$, de $a_nb_n$, de $\frac{a_n}{b_n}$ ?</li>
<li>ex 3 : <span class="trnote" data-type="illisible" data-page="016">$u_n\to\ell$, $a_n=e^{u_n}$, $b_n=e^{v_n}$ ; quid de $a_n+b_n$ ?</span></li>
<li>ex 4 : montrer que $\sin\alpha\sin\beta\sin\gamma\le\frac18$ <span class="trnote" data-type="incertain" data-page="016">(pour $\alpha+\beta+\gamma=\pi$)</span>.</li>
<li>ex 5 : TLC — $(u_n)$ suite réelle, $\sum a_n$ CV <span class="trnote" data-type="illisible" data-page="016">…</span>.</li>
</ol>

<ol class="enonces">
<li>ex 6 : sur $E=\mathbb R_n[X]$, $\lVert P\rVert=\sum&#95;{i=0}^{n}&#92;&#124;P(a_i)&#92;&#124;$ où $(a_0,\dots,a_n)\in\mathbb R^{n+1}$ ; montrer que c'est une norme. $(P_n)$ suite de polynômes : si $\lim P_n=f$ (CV), a-t-on $f\in\mathbb R[X]$ ?</li>
<li>ex 7 : $f:[0,1]\to\mathbb R$, $x\mapsto\sum_n4^n(x^{2^n}-x^{2^{n+1}})$ ; convergence simple ? uniforme ?</li>
<li>ex 8 : $(\varphi_n)\in C([0,1],\mathbb R)^\mathbb N$, CV en norme sup vers $\varphi\in C([0,1],\mathbb R)^+$ ; montrer que $\lim_n\int_0^1\ln\varphi_n(t)dt=\int_0^1\ln\varphi(t)dt$.</li>
</ol>

Remarque de marge (en rouge) : « $u/\ln u$ est lipschitzienne ».

## IX. TD du 16/01/95

<ol class="enonces">
<li>Calculer <span class="trnote" data-type="inferé" data-page="017" data-note="radicande 1-x^2 lu d'après la résolution (x = sin u)">$i=\int_0^1\arctan\sqrt{1-x^2}dx$</span>.</li>
<li>Montrer que $e\notin\mathbb Q$ (écrire $e=\frac pq$ avec $p\wedge q=1$, $p,q\in\mathbb N&#42;$).</li>
</ol>

Note de marge (en rouge) : « extension de la comparaison d'une série entière à l'infini → série géométrique » <span class="trnote" data-type="illisible" data-page="017">…</span>.

<ol class="enonces">
<li>$f_n:\mathbb R&#95;+\to\mathbb R$, $x\mapsto x^\alpha e^{-nx}$ : montrer que $f_n\to0$ simplement sur $\mathbb R&#95;+$, et étudier la convergence uniforme ($&#92;&#124;&#92;&#124;f_n&#92;&#124;&#92;&#124;&#95;\infty$).</li>
<li>ex 1 : <span class="trnote" data-type="illisible" data-page="017">$u_n=\frac{(n+1)^{\frac{n+1}{n}}}{n^{\frac{n+1}{n}}}$</span> ; limite de $u_n$ ?</li>
</ol>

<ol class="enonces">
<li>Ex : <span class="trnote" data-type="illisible" data-page="022">$[x,5] = \bar{x}x(x+1)/25$</span></li>
<li>Rappel : $u&#95;n = \frac{(-1)^n \sin n}{n + (-1)^n \sin n}$.</li>
<li>Comparer $\sqrt{n}$ et $\sqrt{n+1}$, $n \geq 0$.</li>
<li>$f&#95;n : [0;1] \to \mathbb{R}$, $t \mapsto t^n \sin \pi t$ ; $\lim&#95;{n \to +\infty} \sup&#95;{[0;1]} f&#95;n(t)$.</li>
</ol>

<ol class="enonces">
<li>$A \in \mathcal{M}&#95;n(\mathbb{K})$ ($\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$) ; $\forall k \in \mathbb{N}$, $u&#95;k : \mathbb{R} \to \mathcal{M}&#95;n(\mathbb{K})$, $t \mapsto \frac{t^k}{k!} A^k$. 1) Montrer que $\sum u&#95;k$ converge sur $\mathbb{R}$, de somme $S$. 2) On pose $S(t) = \sum&#95;{k=0}^{+\infty} \frac{t^k}{k!} A^k = \exp(tA)$. 3) <span class="trnote" data-type="inferé" data-page="022">En déduire qu'il existe une unique $S$ telle que $\forall t \in \mathbb{R}$, $S'(t) = A S(t)$</span>.</li>
<li>Soit $a \in ]0,+\infty[$ ; $f(x) = \sum&#95;{n \geq 1} \frac{x^n}{n!}\sin(a^n x)$. a) Étudier la convergence simple de cette série en tout $x \in \mathbb{R}$. b) $f \in \mathcal{C}^1$ sur $\mathbb{R}$, puis $\mathcal{C}^\infty$. c) $\forall x \in \mathbb{R}$ : $f(x) = \sum&#95;{n \geq 1} \frac{x^n}{n!}\sin(a^n x)$.</li>
</ol>

<ol class="enonces">
<li>Étudier la convergence sur $\mathbb{R}^+$ de $\sum (-1)^n \frac{x}{(1+x^2)^n}$ ?</li>
<li>Soit $\varphi \in \mathcal{E}([-1,1],\mathbb{R})$ ; on suppose $\exists A > 0$, $\forall x \in [-1,1]$, $&#124;\varphi(x)&#124; \leq A &#124;x&#124;$. Existe-t-il $f \in \mathcal{E}([-1,1],\mathbb{R})$ telle que $\forall x \in [-1,1]$ : $f(x) - f(x/2) = \varphi(x)$ ?</li>
</ol>

<ol class="enonces">
<li>$E = \mathcal{E}^1([-1,1],\mathbb{R})$ muni de la norme $&#92;&#124;f&#92;&#124; = \sup&#95;{[-1,1]} &#124;f&#124;$ : est-il complet ? Et pour $&#92;&#124;&#124;f&#92;&#124;&#124; = \sup&#95;{[-1,1]} &#124;f&#124; + \sup&#95;{[-1,1]} &#124;f'&#124;$ ?</li>
<li>Nature de $\sum u&#95;n$, avec $u&#95;n = \int&#95;{1}^{+\infty} e^{-x^n} dx$.</li>
<li>$f \in \mathcal{E}(\mathbb{R}^2,\mathbb{R})$ : 1) $\forall \lambda \in \mathbb{R}$, $\forall (x,y) \in \mathbb{R}^2$, $f(\lambda x, \lambda y) = \lambda^2 f(x,y)$ ; 2) $\sum x^n$ CV et $\sum y^n$ CV $\Rightarrow$ $\sum f(x^n, y^n)$ CV.</li>
</ol>

<ol class="enonces">
<li>Ex : $\forall f \in \mathcal{E}^\infty([0,1],\mathbb{R})$, $R&#95;n = \sum&#95;{k=0}^{n} \frac{k}{n^2} f(\frac{k}{n^2})$ <span class="trnote" data-type="illisible" data-page="025">…</span></li>
</ol>

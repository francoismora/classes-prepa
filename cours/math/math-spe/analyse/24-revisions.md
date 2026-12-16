---
layout: chapitre
title: "Révisions"
numero: 24
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Spé"
niveau_slug: "math-spe"
partie: "Analyse"
source: "Math/Math Spé/Analyse/24 Révisions"
pages: 76
---


## I. Exercices

<ol class="enonces">
<li>$A\in\mathcal{M}&#95;6(\mathbb{R})$ ; montrer que $\det\left(\sum&#95;{n=0}^{+\infty}\frac{A^{2n}}{(2n)!}\right)\geq 0$.</li>
<li>$f:\mathbb{R}&#95;+\to\mathbb{R}&#95;+$ continue, telle que $\int&#95;0^{+\infty}f$ converge. Montrer que $\lim&#95;{h\to 0^+, h\neq 0}\sum&#95;{n=0}^{+\infty}h f(nh)=\int&#95;0^{+\infty}f$.</li>
<li>Solution générale de $y''+(x-1)y'-xy=0$, sachant que $x\mapsto e^x$ est une solution particulière.</li>
<li>Trouver $f\in\mathcal{C}(\mathbb{R},\mathbb{R})$ telle que $\forall (x,y)\in\mathbb{R}^2$, $f(x)f(y)=\int&#95;{x-y}^{x+y}f(t)\mathrm{d}t$.</li>
<li>Résoudre $y''+2y'+y=x^2e^{-x}$.</li>
<li>Solution générale sur $\mathbb{R}$ de : $y^{(4)}-2y^{(3)}+2y''-2y'+y=0$.</li>
<li>$A_1,A_2\in\mathcal{C}(\mathbb{R},\mathbb{R})$ avec $A_1\leq A_2$ ; $y_i$ ($i=1,2$) deux fonctions non nulles de $\mathcal{D}^2(\mathbb{R},\mathbb{R})$ telles que $A_i y_i+y_i''=0$. Montrer qu'entre 2 zéros consécutifs de $y_1$ existe un zéro de $y_2$.</li>
<li>Déterminer les fonctions continues $f:\mathbb{R}&#95;+\to\mathbb{R}&#95;+$ telles que $\forall x>0$, $f(x)>0$ et $\int&#95;0^x f^2(t)\mathrm{d}t=\frac{2}{\alpha}\left(\int&#95;0^x f\right)^2$.</li>
<li>$a\in[-1,1]$, $f\in\mathcal{C}(\mathbb{R},\mathbb{R})$ telle que $\forall x$, $B(x)=\int&#95;0^{ax}f$ ; montrer que $f=0$ (« imp. $f=0$ »).</li>
</ol>

## II. Exercice (polyexo 103)

<ol class="enonces">
<li>Calculer $\prod&#95;{j=1}^{n-1}\sin\frac{j\pi}{2n}$ (début de polyexo 103).</li>
</ol>

## III. Problème — Fonctions de Bessel $J_n$ (Mathématiques SP PH-M, J. 1889, p. 277–301, durée 4 heures)

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque (en-tête du sujet)</span>

Les calculatrices programmables et alphanumériques sont autorisées, sous réserve des conditions définies dans la circulaire n° 86-228 du 28 juillet 1986.

**Thème général.** Le problème a pour objectif la mise en évidence de certaines propriétés des fonctions $J_n$ de $\mathbb{R}$ vers $\mathbb{R}$ définies, pour tout entier relatif $n$, par :

$$
x \mapsto J_n(x)=\frac{1}{\pi}\int_0^{\pi}\cos(x\sin\theta-n\theta)\,\mathrm{d}\theta .
$$

Dans la première partie, on propose aux candidats l'étude des propriétés de ces fonctions, considérées comme coefficients de Fourier des fonctions $\theta\mapsto\cos(x\sin\theta)$ et $\theta\mapsto\sin(x\sin\theta)$.

La deuxième partie est consacrée à l'étude de l'espace vectoriel des fonctions $y$ développables en série entière en $x$ et solutions sur $\mathbb{R}$ de l'équation différentielle :

$$
x^2 y''+x y'+(x^2-n^2)y=0 ;
$$

elle fait apparaître la fonction $J_n$ comme génératrice de cet espace.

Enfin, la troisième partie fait découvrir les propriétés d'orthogonalité des fonctions $y_k:x\mapsto y_k(x)=J_n(s_k x)$, où les réels $s_k$ sont les zéros dans l'intervalle $]0,+\infty[$ de $J_n(x)$.

</div>

### 1) Première partie — Développement en série de Fourier des fonctions $\theta\mapsto\cos(x\sin\theta)$ et $\theta\mapsto\sin(x\sin\theta)$

On considère les fonctions $a$ et $b$ des variables réelles $x$ et $\theta$ définies sur $\mathbb{R}^2$ par $a(x,\theta)=\cos(x\sin\theta)$ et $b(x,\theta)=\sin(x\sin\theta)$.

<ol class="enonces">
<li>Étude des fonctions $\theta\mapsto a(x,\theta)$ et $\theta\mapsto b(x,\theta)$, où $x$ est un réel donné. a) Vérifier que ces fonctions sont périodiques, et préciser leur période. b) Dans le cas particulier où $x=2$, étudier leurs variations, et construire leurs courbes représentatives respectives dans un plan affine euclidien rapporté à un repère orthonormé d'axes $x'Ox$ et $y'Oy$ (on prendra comme unités de longueur 2 cm sur l'axe $x'Ox$ et 4 cm sur l'axe $y'Oy$).</li>
</ol>

(suite du problème, page 2)

<ol class="enonces">
<li>Développement en série entière en $x$ de la fonction $J_0$. a) À tout $p\in\mathbb{N}$ on associe l'intégrale $I_p=\int&#95;0^{\pi}\sin^{2p}\theta\mathrm{d}\theta$. Trouver une relation de récurrence entre $I_p$ et $I&#95;{p+1}$. Calculer alors la valeur de $I_p$ pour tout $p$ de $\mathbb{N}$. b) Établir la convergence normale sur tout intervalle compact $[a,b]$ de $\mathbb{R}$ de la série de fonctions $\sum&#95;{p=0}^{+\infty}(-1)^p\frac{x^{2p}\sin^{2p}\theta}{(2p)!}$ de la variable réelle $\theta$, lorsque $x$ est un nombre réel fixé. c) Démontrer alors, pour tout $x\in\mathbb{R}$, l'égalité : $\frac{1}{\pi}\int&#95;0^{\pi}\cos(x\sin\theta)\mathrm{d}\theta=\sum&#95;{p=0}^{+\infty}\frac{(-1)^p}{(p!)^2}\left(\frac{x}{2}\right)^{2p}$. d) En déduire les développements en série entière en $x$ des fonctions $x\mapsto\frac{1}{\pi}\int&#95;0^{\pi}\cos^2(x\sin\theta)\mathrm{d}\theta$ et $x\mapsto\frac{1}{\pi}\int&#95;0^{\pi}\sin^2(x\sin\theta)\mathrm{d}\theta$.</li>
</ol>

(suite, page 3)

<ol class="enonces">
<li>Développement en série de Fourier des fonctions $\theta\mapsto a(x,\theta)$ et $\theta\mapsto b(x,\theta)$. a) Vérifier que, pour tout $p$ de $\mathbb{N}$ et pour tout $x$ de $\mathbb{R}$, les intégrales $\int&#95;0^{\pi}\sin(x\sin\theta)\sin(2p\theta)\mathrm{d}\theta$ et $\int&#95;0^{\pi}\cos(x\sin\theta)\cos((2p+1)\theta)\mathrm{d}\theta$ ont pour valeur 0. On pose, pour tout réel $x$ et pour tout entier relatif $n$ : $\frac{1}{\pi}\int&#95;0^{\pi}\cos(x\sin\theta-n\theta)\mathrm{d}\theta=J_n(x)$. b) Montrer que les fonctions $\theta\mapsto a(x,\theta)$ et $\theta\mapsto b(x,\theta)$ sont développables en série de Fourier. Calculer leurs coefficients de Fourier respectifs, à l'aide des intégrales $J_n(x)$, et vérifier enfin que, pour tout $(x,\theta)$ de $\mathbb{R}^2$, on a : $\cos(x\sin\theta)=J_0(x)+2\sum&#95;{p=1}^{+\infty}J&#95;{2p}(x)\cos(2p\theta)$ et $\sin(x\sin\theta)=2\sum&#95;{p=0}^{+\infty}J&#95;{2p+1}(x)\sin((2p+1)\theta)$. c) En déduire les développements en série de Fourier ci-dessus, en démontrant que, pour tout $(x,\theta)$ de $\mathbb{R}^2$, on a : $e^{ix\sin\theta}=\sum&#95;{n=-\infty}^{+\infty}J_n(x)e^{in\theta}$, après avoir trouvé la relation simple de colinéarité liant $J_n(x)$ et $J&#95;{-n}(x)$ (on pourra, par exemple, dans l'expression intégrale de $J&#95;{-n}(x)$, effectuer un changement de variable).</li>
</ol>

(suite, page 4)

<ol class="enonces">
<li>Applications du théorème de Parseval. a) En appliquant le théorème de Parseval aux fonctions $\theta\mapsto a(x,\theta)$ et $\theta\mapsto b(x,\theta)$, donner une expression sous forme d'intégrale de chacune des sommes $(J_0(x))^2+2\sum&#95;{p=1}^{+\infty}(J&#95;{2p}(x))^2$ et $2\sum&#95;{p=0}^{+\infty}(J&#95;{2p+1}(x))^2$. b) En déduire, pour tout $x$ réel, les égalités : $J_0^2(x)+2\sum&#95;{k=1}^{+\infty}(-1)^kJ_k^2(x)=J_0(2x)$ et $J_0^2(x)+2\sum&#95;{k=1}^{+\infty}J_k^2(x)=1$.</li>
</ol>

### 2) Deuxième partie — Recherche de solutions de l'équation différentielle $x^2y''+xy'+(x^2-n^2)y=0$

<ol class="enonces">
<li>Dérivabilité des fonctions $J_n$. Prouver que la fonction $J_n$ est de classe $\mathcal{C}^{\infty}$ sur $\mathbb{R}$. Exprimer sous forme d'intégrales les dérivées successives $J_n^{(k)}(x)$.</li>
<li>Équation différentielle admettant $J_n$ pour solution. a) $n$ étant un entier relatif fixé, vérifier que, pour tout $x$ de $\mathbb{R}$ : $xJ_n'(x)=-x^2(J_n''(x)+J_n(x))+\frac{n}{\pi}\int&#95;0^{\pi}x\cos\theta\cos(x\sin\theta-n\theta)\mathrm{d}\theta$. b) En déduire que la fonction $J_n$ est solution sur $\mathbb{R}$ de l'équation différentielle $(\mathcal{E}&#95;n)$ : $x^2y''+xy'+(x^2-n^2)y=0$.</li>
</ol>

(suite, page 5)

<ol class="enonces">
<li>Développement en série entière en $x$ de $J_n(x)$. a) Pour tout entier $p$ strictement positif, on pose : $J_n(x)-\sum&#95;{k=0}^{p}\frac{x^k}{k!}J_n^{(k)}(0)=R_p(x)$. Trouver, pour tout $x\in\mathbb{R}$, un majorant de $&#124;R_p(x)&#124;$ ayant pour limite 0 lorsque $p$ tend vers l'infini. En déduire que $J_n$ est développable en série de Mac Laurin, de rayon de convergence infini. b) $k$ étant un entier strictement positif fixé, démontrer par récurrence que, pour tout $n$ entier relatif, on a : $J_n^{(k)}=\frac{1}{2^k}\sum&#95;{i=0}^{k}(-1)^i\mathrm{C}&#95;k^i J&#95;{n-k+2i}$. c) Calculer $J_n^{(k)}(0)$ pour tout $n$ entier naturel et pour tout $k$ entier strictement positif. d) En déduire que, pour tout $n$ entier naturel, on a : $J_n(x)=\left(\frac{x}{2}\right)^n\sum&#95;{p=0}^{+\infty}\frac{(-1)^p}{p!(n+p)!}\left(\frac{x}{2}\right)^{2p}$.</li>
<li>Recherche de l'ensemble des solutions de $(\mathcal{E}&#95;n)$ sur $\mathbb{R}$ développables en série entière en $x$. a) $n$ étant un entier naturel donné, à quelles conditions doit satisfaire une suite réelle $(a_p)&#95;{p\in\mathbb{N}}$ pour que la fonction $y$, somme de la série entière de terme général $a_px^p$, soit solution de $(\mathcal{E}&#95;n)$ sur son intervalle ouvert de convergence, supposé a priori non vide ? b) Pour toute suite $(a_p)&#95;{p\in\mathbb{N}}$ vérifiant ces conditions, calculer, pour tout entier naturel $k$, $a&#95;{n+2k}$ en fonction de $a_n$. Quelles sont les valeurs des autres termes de la suite ? c) Déduire de ce qui précède que l'espace vectoriel des solutions de $(\mathcal{E}&#95;n)$ sur $\mathbb{R}$ développables en série entière en $x$ est de dimension 1, et donner une base de cet espace.</li>
</ol>

(suite, page 6)

### 3) Troisième partie — Propriétés d'orthogonalité des fonctions $J_n$

<ol class="enonces">
<li>Construction d'un espace préhilbertien $\mathcal{C}(0,1)$. Soit $\mathcal{C}(0,1)$ l'espace vectoriel des fonctions réelles de la variable réelle $x$ définies et continues sur l'intervalle $[0,1]$. Démontrer qu'en associant à tout couple $(f,g)$ de vecteurs de cet espace le nombre réel $(f\bullet g)=\int&#95;0^1 xf(x)g(x)\mathrm{d}x$, on définit sur $\mathcal{C}(0,1)$ une forme bilinéaire symétrique définie positive ; l'espace $\mathcal{C}(0,1)$ devient ainsi un espace préhilbertien réel.</li>
<li>Orthogonalité de la suite des fonctions $x\mapsto J_n(s_k x)$, où les réels $s_k$ sont les racines strictement positives de l'équation $J_n(x)=0$. a) Vérifier que, pour tout entier naturel $n$ et pour tout $\alpha$ réel non nul, la fonction $y:x\mapsto y(x)=J_n(\alpha x)$ est solution sur $\mathbb{R}$ de l'équation différentielle : $x^2y''+xy'+(\alpha^2x^2-n^2)y=0$. b) En déduire, pour tout couple $(\alpha,\beta)$ de réels distincts non nuls, une primitive de la fonction : $x\mapsto(\alpha^2-\beta^2)xJ_n(\alpha x)J_n(\beta x)$. c) On admet que l'ensemble des zéros de la fonction $J_n$ sur l'intervalle $]0,+\infty[$ s'identifie à l'ensemble des termes ${s_1,\dots,s_k,\dots}$ d'une suite tendant vers l'infini (que l'on peut supposer croissante). Démontrer que la suite $(y_k)&#95;{k\in\mathbb{N}}$ des restrictions à l'intervalle $[0,1]$ des fonctions $x\mapsto J_n(s_k x)$ est orthogonale dans l'espace préhilbertien $\mathcal{C}(0,1)$ défini ci-dessus.</li>
</ol>

Fin de l'énoncé.

## IV. Problème — Irrationalité de $\pi^2$ (concours commun 1990, B 90 Math II, option M, mathématiques 2ᵉ épreuve, durée 4 heures)

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque (en-tête du sujet)</span>

École nationale des ponts et chaussées et écoles associées (Écoles nationales supérieures de l'aéronautique et de l'espace, de techniques avancées, des télécommunications, des mines de Paris, des mines de Saint-Étienne, des mines de Nancy, des télécommunications de Bretagne, École polytechnique), concours d'admission 1990, mathématiques, 2ᵉ épreuve, option M, durée 4 heures.

L'objectif du problème est de prouver que $\pi^2$ est irrationnel en utilisant la relation $\frac{\pi^2}{6}=\sum&#95;{n=1}^{+\infty}\frac{1}{n^2}$, ce qui fait l'objet de la partie I, et une expression intégrale faisant intervenir la somme de cette série, ce qui est l'objet de la partie III. La partie II est consacrée à l'étude d'intégrales utiles pour la partie III.

</div>

### 1) Partie I

Dans cette partie, on désigne par $f$ la fonction numérique paire, $2\pi$-périodique sur $\mathbb{R}$, définie sur $[0,\pi]$ par $f(x)=\pi-x$.

<ol class="enonces">
<li>Montrer que $f$ est développable en série de Fourier trigonométrique et expliciter ce développement.</li>
<li>En déduire la somme de la série numérique $\sum&#95;{k=0}^{+\infty}\frac{1}{(2k+1)^2}$.</li>
</ol>

(suite, page 2)

<ol class="enonces">
<li>En déduire le résultat annoncé au préliminaire : $\sum&#95;{k=1}^{+\infty}\frac{1}{k^2}=\frac{\pi^2}{6}$.</li>
</ol>

### 2) Partie II

On désigne par $K$ et $\Delta$ les parties de $\mathbb{R}^2$ définies par : $K=[0,1]\times[0,1]$ et $\Delta=K\setminus&#92;&#123;(1,1)&#92;&#125;$.

Soit $\mathcal{C}(\Delta)$ l'espace vectoriel des fonctions continues sur $\Delta$, à valeurs réelles. Étant donné un élément $f$ de $\mathcal{C}(\Delta)$, on pose, pour tout réel $y$ de $[0,1[$ : $F(y)=\int&#95;0^1 f(x,y)\mathrm{d}x$.

On sait que $F$ est continue sur $[0,1[$ ; on pose alors, pour tout réel $\alpha$ de $[0,1[$ : $I&#95;\alpha(f)=\int&#95;0^\alpha F(y)\mathrm{d}y$.

On note enfin $J$ le sous-espace vectoriel de $\mathcal{C}(\Delta)$ constitué des fonctions $f$ telles que $I&#95;\alpha(f)$ admet une limite finie lorsque $\alpha$ tend vers 1. On pose dans ce cas : $I(f)=\lim&#95;{\alpha\to 1}I&#95;\alpha(f)$.

L'application $f\mapsto I(f)$ est une forme linéaire sur l'espace $J$.

<ol class="enonces">
<li>Soit $f$ un élément de $\mathcal{C}(\Delta)$ admettant un prolongement continu $\tilde{f}$ sur $K$. Montrer que $f$ est un élément de $J$ et que $I(f)=\iint_K\tilde{f}(x,y)\mathrm{d}x\mathrm{d}y$.</li>
<li>Soit $h$ la fonction définie sur $\Delta$ par : $h(x,y)=\frac{xy(1-x)(1-y)}{1-xy}$. a) Montrer que, pour tout élément $(x,y)$ de $K$, on a : $(1-x)(1-y)\leq(1-\sqrt{xy})^2$. En déduire que la limite de $h(x,y)$ est nulle lorsque $(x,y)$ tend vers $(1,1)$ dans $\Delta$, et qu'ainsi $h$ est un élément de $J$.</li>
</ol>

(suite, page 3)

<ol class="enonces">
<li>2° b) Montrer que, pour tout $(x,y)\in K$, on a les inégalités $0\leq\tilde{h}(x,y)\leq g(\sqrt{xy})$, et que $\tilde{h}(x,y)=g(\sqrt{xy})$ si et seulement si $x=y$, la fonction $g$ étant définie sur $[0,1]$ par : $g(u)=\frac{u^2(1-u)}{1+u}$.</li>
<li>2° c) Montrer que $g$ atteint son maximum en un point unique $\lambda$ de $[0,1]$, solution d'une équation du second degré que l'on explicitera, et prouver que $g(\lambda)=\lambda^5$.</li>
<li>2° d) En conclure que $\sup&#95;{(x,y)\in K}h(x,y)=\lambda^5$.</li>
<li>3°) Dans cette question et la suivante, on suppose $f(x,y)=\varphi(xy)$ où $\varphi$ est une fonction positive continue sur $[0,1[$. On pose, pour tout élément $y$ de $[0,1[$ : $\psi(y)=\int&#95;0^y\varphi(u)\mathrm{d}u$. a) Montrer que la fonction continue $F$ est définie sur $[0,1[$ par : $F(0)=\varphi(0)$ et $F(y)=\frac{1}{y}\psi(y)$ si $y\neq 0$. Montrer également : $I&#95;\alpha(f)=\int&#95;0^\alpha\frac{\psi(y)}{y}\mathrm{d}y$. b) Soit, par exemple, $k$ étant un réel positif arbitraire : $\varphi(u)=\frac{1}{(1-u)^k}$. En considérant l'intégrale $I&#95;\alpha(f)$, trouver les valeurs de $k$ pour lesquelles $f$ est un élément de $J$. On distinguera les 3 cas : $k<1$, $k=1$, $k>1$.</li>
<li>4°) On se propose de prouver que $f$ appartient à $J$ si et seulement si l'intégrale $\int&#95;0^1\varphi(u)(1-u)\mathrm{d}u$ est convergente et que : $I(f)=-\int&#95;0^1\varphi(y)\ln y\mathrm{d}y$. a) Montrer que, pour tout réel $\alpha$ de $[0,1[$ : (1) $\int&#95;0^\alpha\psi(y)\mathrm{d}y=\psi(\alpha)(\alpha-1)+\int&#95;0^\alpha\varphi(y)(1-y)\mathrm{d}y$.</li>
</ol>

(suite, page 4)

<ol class="enonces">
<li>4° b) En déduire que si $\int&#95;0^1\varphi(y)(1-y)\mathrm{d}y$ est convergente, l'intégrale $\int&#95;0^1\psi(y)\mathrm{d}y$ est convergente et que $f$ est un élément de $J$.</li>
<li>4° c) On suppose que $f$ est un élément de $J$. Montrer que l'intégrale $\int&#95;0^1\psi(y)\mathrm{d}y$ est convergente et que $\lim&#95;{\alpha\to 1}\psi(\alpha)(\alpha-1)=0$. Pour cette dernière propriété, on pourra minorer l'intégrale $\int&#95;\alpha^{(\alpha+1)/2}\psi(y)\mathrm{d}y$. En déduire que l'intégrale $\int&#95;0^1\varphi(y)(1-y)\mathrm{d}y$ est convergente. Montrer que l'intégrale $\int&#95;0^1\varphi(y)\ln y\mathrm{d}y$ converge et prouver enfin : $I(f)=-\int&#95;0^1\varphi(y)\ln y\mathrm{d}y$.</li>
</ol>

### 3) Partie III

Soit $f$ une fonction définie sur $\Delta$ par : $f(x,y)=\frac{P(x)Q(y)}{1-xy}$ où $P$ et $Q$ sont des polynômes réels.

<ol class="enonces">
<li>1°) $r$ et $s$ étant deux entiers positifs ou nuls, on étudie le cas des fonctions : $g&#95;{r,s}(x,y)=\frac{x^ry^s}{1-xy}$. a) Calculer $G&#95;{r,s}(y)=\int&#95;0^1 g&#95;{r,s}(x,y)\mathrm{d}x$ pour $y\in[0,1[$. On utilisera un développement en série entière de $x\mapsto\frac{1}{1-xy}$ et on justifiera l'intégration terme à terme.</li>
</ol>

(suite, page 5)

<ol class="enonces">
<li>III.1° b) Exprimer $I&#95;\alpha(g&#95;{r,s})$ sous forme d'une série.</li>
<li>III.1° c) En déduire que $g&#95;{r,s}$ est un élément de $J$ et calculer $I(g&#95;{r,s})$, que l'on notera $I&#95;{r,s}$. Montrer enfin que : $I&#95;{r,r}=\frac{1}{(r+1)^2}+\frac{1}{(r+2)^2}+\dots+\frac{1}{(r+n)^2}+\dots$ et, si $r>s$ : $I&#95;{r,s}=\frac{1}{r-s}\left[\frac{1}{s+1}+\frac{1}{s+2}+\dots+\frac{1}{r}\right]$.</li>
<li>2°) Les polynômes $P$ et $Q$ sont supposés maintenant à coefficients entiers. On désigne par $n$ le degré du polynôme de plus grand degré. Montrer que $f$ appartient à $J$ et que $I(f)$ est de la forme : $I(f)=\frac{1}{d_n^2}\left(a_n+b_n\frac{\pi^2}{6}\right)$ où $a_n$ et $b_n$ sont des entiers de $\mathbb{Z}$ et où $d_n$ désigne le plus petit commun multiple des $n$ premiers naturels non nuls.</li>
<li>3°) On pose : $P_n(x)=\frac{1}{n!}\frac{\mathrm{d}^n}{\mathrm{d}x^n}\left(x^n(1-x)^n\right)$ pour tout réel $x$, et on considère la fonction $f_n$ définie sur $\Delta$ par : $f_n(x,y)=\frac{P_n(x)(1-y)^n}{1-xy}$. a) Montrer que $f_n$ appartient à $J$ et que, pour tout élément $y$ de $[0,1[$ : $\int&#95;0^1 f_n(x,y)\mathrm{d}x=(-1)^n\int&#95;0^1\frac{(h(x,y))^n}{1-xy}\mathrm{d}x$, où $h$ est la fonction définie dans la question II.2°. b) En déduire que : $0 < &#124;I(f_n)&#124;\leq\lambda^{5n}\frac{\pi^2}{6}$, $\lambda$ étant le nombre introduit dans la partie II, 2°.</li>
</ol>

(suite, page 6)

<ol class="enonces">
<li>III.3° c) Prouver d'autre part que $I(f_n)$ est de la forme (3). On posera : $I(f_n)=\frac{1}{d_n^2}\left(A_n+B_n\frac{\pi^2}{6}\right)$. </li>
<li>III.3° d) On admet que, pour tout entier $n$, $d_n < 3^n$. Montrer : (4) pour tout $n$, $0 < &#124;A_n+B_n\frac{\pi^2}{6}&#124;\leq\left(\frac{5}{6}\right)^n\frac{\pi^2}{6}$.</li>
<li>III.3° e) À partir de la relation (4), prouver finalement que $\pi^2$ est irrationnel.</li>
</ol>

Fin du problème.

## V. Problème 5804 (Algèbre et Analyse)

N. B. — Les parties II et III sont indépendantes.

Dans tout le problème, $\lambda$ est un nombre réel de valeur absolue inférieure ou égale à 1. À chaque valeur de $\lambda$ on associe l'ensemble $F&#95;\lambda$ des fonctions réelles de la variable réelle $x$, définies, dérivables et vérifiant la relation (E) : $f'(x) = f(\lambda x)$, pour toute valeur de $x$. Dans la relation (E), $f'(x)$ désigne la dérivée de $f(x)$ et $\lambda$ est constant.

<ol class="enonces">
<li>I.1 a) Démontrer que toute fonction de $F&#95;\lambda$ est indéfiniment dérivable.</li>
<li>I.1 b) Établir, pour une fonction de $F&#95;\lambda$, la relation $f^{(p)}(x) = \lambda^{\alpha_p} f(\lambda^{\beta_p} x)$, où $f^{(p)}(x)$ désigne la dérivée d'ordre $p$ de $f(x)$ et où $\alpha_p$, $\beta_p$ sont deux entiers positifs qui dépendent uniquement de $p$. Calculer $\alpha_p$ et $\beta_p$.</li>
<li>I.2. Pour quelle valeur de $\lambda$ peut-on avoir, dans $F&#95;\lambda$, des fractions rationnelles non nulles ? Déterminer $F&#95;\lambda$ pour cette valeur de $\lambda$.</li>
<li>I.3. Déterminer $F&#95;\lambda$ pour $\lambda = 1$ et pour $\lambda = -1$. Pour quelle valeur de $\lambda$ a-t-on dans $F&#95;\lambda$ des fonctions admettant une plus petite période strictement positive ?</li>
<li>I.4 a) Déterminer les fonctions de $F&#95;\lambda$ égales à la somme d'une série entière en $x$ ; pour $&#124;\lambda&#124; < 1$ on ne cherchera pas à sommer cette série.</li>
<li>I.4 b) Montrer que toute fonction de $F&#95;\lambda$ est développable en série entière par rapport à $x$ ; quel est l'intervalle de convergence ?</li>
<li>II. Dans cette partie, on suppose que $\lambda$ est situé dans l'intervalle ouvert $]0,1[$. On désigne par $f&#95;\lambda(x)$ la seule fonction de $F&#95;\lambda$ égale à 1 pour $x$ égal à 0.</li>
<li>II.1. Déterminer les variations et tracer la courbe représentative de la fonction $f&#95;\lambda(x)$ pour $x$ positif. Étudier, en particulier, la branche infinie, la concavité et la position relative des diverses courbes.</li>
<li>II.2 a) Montrer que, pour $-1 \le x \le 0$, $f&#95;\lambda(x)$ est strictement positive.</li>
<li>II.2 b) Montrer que, pour $0 < \lambda \le \frac{1}{2}$, l'équation $f&#95;\lambda(x) = 0$ a une racine et une seule dans l'intervalle ouvert $]-2,-1[$ ; cette unique racine est désignée par $a(\lambda)$.</li>
</ol>

<ol class="enonces">
<li>II.2 c) Montrer que $a(\lambda)$ tend vers $-1$ quand $\lambda$ tend vers 0 et déterminer la partie principale de $a(\lambda) + 1$ par rapport à $\lambda$.</li>
<li>II.3 a) En utilisant (E), montrer que la seule limite finie possible pour $f&#95;\lambda(x)$, quand $x$ devient infini négatif, est zéro.</li>
<li>II.3 b) Montrer que, s'il existe $x_0$ tel que, pour $x < x_0$, $f&#95;\lambda(x)$ garde un signe constant, $f&#95;\lambda(x)$ tend vers zéro quand $x$ devient infini négatif.</li>
<li>II.3 c) Est-ce que $f&#95;\lambda(x)$ peut avoir une limite infinie quand $x$ devient infini négatif ?</li>
<li>II.4 a) $n$ étant un nombre réel fixé strictement positif, quelle est la limite, pour $x$ devenant infini positif, de la fonction $\frac{f&#95;\lambda(x)}{x^n}$ ?</li>
<li>II.4 b) En déduire qu'il ne peut exister de polynôme à coefficients réels $P(x,y)$, non identiquement nul, tel que $P[x, f&#95;\lambda(x)] = 0$ pour toute valeur de $x$. On pourra ordonner $P(x,y)$ suivant les puissances de $y$ : $P(x,y) = A_0(x) y^q + A_1(x) y^{q-1} + \dots + A_q(x)$.</li>
<li>II.5 a) On suppose $x \ge 0$ ; $p$ est un entier positif quelconque. Établir l'inégalité (1) $f&#95;\lambda^{(p)}(x) \le e^{\lambda^p x}$, où $f&#95;\lambda^{(p)}(x)$ désigne la dérivée d'ordre $p$ de $f&#95;\lambda(x)$ et $e$ est la base des logarithmes népériens. En déduire qu'il existe une constante $K_p$ et un polynôme $\Pi_p(x)$ (non uniques) tels que l'on ait, pour $x$ positif, (2) $f&#95;\lambda(x) \le K_p e^{(\lambda^p x)} + \Pi_p(x)$. Il n'est pas nécessaire d'expliciter $K_p$ et $\Pi_p(x)$.</li>
<li>II.5 b) En déduire que $f&#95;\lambda(x) e^{-mx}$ tend vers zéro quand $x$ devient infini positif, quelle que soit la constante $m$ strictement positive.</li>
<li>II.5 c) Quelle est la limite, lorsque $x$ devient infini positif, de $[f&#95;\lambda(x)]^{1/x}$ ?</li>
<li>II.6 a) Discuter, suivant les nombres réels $m$ et $n$, la nature de l'intégrale $\int_0^{+\infty} x^n f&#95;\lambda(x) e^{-mx} dx$.</li>
<li>II.6 b) $x$ étant un nombre réel, déterminer la nature des séries de termes généraux $u_n = \frac{n^x}{f(n)}$ et $v_n = (-1)^n u_n$.</li>
<li>II.7 a) Établir la relation $\int_0^{+\infty} e^{-x f&#95;\lambda(x)} dx = \sum&#95;{p=0}^{h} \lambda^{\frac{p(p-1)}{2}} + \lambda^{\frac{(h-2)(h+1)}{2}} \int_0^{+\infty} e^{-\left(\frac{u}{\lambda^{h+1}}\right)^{h+1}} f&#95;\lambda(u) du$.</li>
<li>II.7 b) En déduire $\int_0^{+\infty} e^{-x f&#95;\lambda(x)} dx = \sum&#95;{n=0}^{\infty} \lambda^{\frac{n(n-1)}{2}}$.</li>
<li>III. On suppose, dans III, que $-1 \le \lambda \le 1$. $f&#95;\lambda(x)$ désigne la seule fonction de $F&#95;\lambda$ égale à 1 pour $x$ égal à 0. On définit une fonction $g(x,\lambda)$ des deux variables réelles $x$ et $\lambda$ par l'égalité $g(x,\lambda) = f&#95;\lambda(x)$ pour $-1 \le \lambda \le 1$ et pour $x$ réel quelconque.</li>
<li>III.1 a) Montrer, pour $&#124;\lambda&#124; \le 1$, $&#124;\lambda'&#124; \le 1$, $n$ étant un entier positif quelconque, l'inégalité $&#124;\lambda^{\frac{n(n-1)}{2}} - \lambda'^{\frac{n(n-1)}{2}}&#124; \le \frac{n(n-1)}{2} &#124;\lambda - \lambda'&#124;$.</li>
<li>III.1 b) $x$ étant fixé, soit $\varepsilon$ un nombre strictement positif arbitraire. Déterminer, en fonction de $x$ et de $\varepsilon$, une valeur $\eta$ strictement positive telle que $&#124;\lambda - \lambda'&#124; < \eta$ entraîne $&#124;g(x,\lambda) - g(x,\lambda')&#124; < \varepsilon$.</li>
</ol>

<ol class="enonces">
<li>III.2. Montrer que $g(x,\lambda)$ admet pour $-1 < \lambda < 1$ et pour toute valeur de $x$, des dérivées partielles d'ordre quelconque. Vérifier les relations (3) $2\lambda g'&#95;\lambda(x,\lambda) = x^2 g''&#95;x(x,\lambda)$ et (4) $2 g'&#95;x(x,\lambda) = x^2 g(\lambda^2 x, \lambda)$.</li>
<li>III.3 a) Montrer, pour $&#124;x&#124; \le \Lambda$ et $&#124;\lambda&#124; < 1$, les inégalités $&#124;g'&#95;x(x,\lambda)&#124; \le e^{\Lambda}$ et $&#124;g'&#95;\lambda(x,\lambda)&#124; \le \frac{\Lambda^2}{2} e^{\Lambda}$.</li>
<li>III.3 b) En déduire que $g(x,\lambda)$ est continue par rapport à l'ensemble des deux variables $x$ et $\lambda$ en tout point de son domaine de définition, c'est-à-dire pour $&#124;\lambda&#124; \le 1$, pour $x$ réel quelconque.</li>
<li>III.4. Calculer l'intégrale double $I = \iint_D [x^2 g(\lambda^2 x, \lambda) - 2 g(\lambda x, \lambda)] dx d\lambda$. $D$ est le domaine plan défini dans le repère orthonormé $Ox$, $O\lambda$ par les conditions $x \ge 0$, $\lambda \ge 0$, $0 \le a \le x + \lambda \le b \le 1$, $a$ et $b$ étant des constantes.</li>
<li>III.5. Calculer l'intégrale triple $J = \iiint_V [x^2 g(\lambda^2 x, \lambda) - 2 g(\lambda x, \lambda)] dx d\lambda dz$. $V$ est le domaine défini dans le repère orthonormé $Ox$, $O\lambda$, $Oz$ par les conditions $x \ge 0$, $\lambda \ge 0$, $z \ge 0$, $c\left(1 - \frac{x+\lambda}{a}\right) \le z \le c\left(1 - \frac{x+\lambda}{b}\right)$, $a$, $b$, $c$ étant des constantes positives telles que $a \le b \le 1$.</li>
</ol>

FIN.

## VI. Exercices (révisions)

<ol class="enonces">
<li>Exercice 1. Pour tout $n \in \mathbb{N}$, $F_n = 2^{2^n} + 1$. Montrer que, pour $n \ne m$, $\operatorname{pgcd}(F_n, F_m) = 1$.</li>
<li>Exercice 2. Soit $n \in \mathbb{N}^{&#42;}$. Trouver les solutions en nombres entiers strictement positifs de : $x + 2y = n$. En déduire le dse (développement en série entière) de $\frac{x^3}{(1-x^2)(1-x)}$.</li>
<li>Exercice 3 (Wilson). Si $p \in \mathbb{P}$, $p \ge 3$, montrer que $(p-1)! + 1 \equiv 0 \pmod{p}$.</li>
<li>Exercice 4. Un entier congru à 7 modulo 8 peut-il être somme de 3 carrés ?</li>
<li>Exercice 5 (mines). Soit $n \in \mathbb{N}^{&#42;}$, $N$ le nombre de diviseurs de $n$, $P$ le produit de ces diviseurs ; donner une relation entre $n$, $N$ et $P$.</li>
<li>Exercice 6. Si $n$ est un entier impair, alors $24 \mid n(n^2-1)$. (en marge : « 4R »)</li>
<li>Exercice 7. Étudier les idéaux d'un corps $K$.</li>
<li>Exercice 8. Étudier le centre de $S_n$ ($n \ge 3$).</li>
<li>Exercice 9. Soit $p \in \mathbb{P}$ tel que $p \equiv 3 \pmod{4}$ ; montrer que, dans $\mathbb{Z}/p\mathbb{Z}$, l'équation $a^2 + b^2 = 0$ a pour seule racine $a = b = 0$.</li>
<li>Exercice 10. Soit $p$ un entier impair, somme de 2 carrés ; montrer que $p-1$ est divisible par 4.</li>
</ol>

## VII. Exercices (11/12 & 13/9/95)

<ol class="enonces">
<li>Exercice 1. $A \in \mathcal{M}&#95;n(\mathbb{R})$ ; on suppose $\operatorname{sp}({}^tA A - A {}^tA) \subset \mathbb{R}^+$ ; que peut-on dire de ${}^tA A - A {}^tA$ ?</li>
<li>Exercice 2. Trouver $f \in \mathcal{C}(\mathbb{R},\mathbb{R})$ telle que : $\forall (x,y) \in \mathbb{R}^2$, $f(x) - f(y) = \int&#95;{x+2y}^{y+2x} f(t) dt$.</li>
<li>Exercice 3. Intégrer sur $]0,1[$ : $x^2(1-x) y'' - x(1+x) y' + y = 0$.</li>
<li>Exercice 4 (mines — donné à un oral de Berthelot). Résoudre sur $\mathbb{R}$ : $&#124;x&#124; y' + (1-x) x y = x$.</li>
<li>Exercice 5. $p \ge 2$ ; application $\mathcal{M}&#95;n(\mathbb{R}) \to \mathcal{M}&#95;n(\mathbb{R})$, $X \mapsto X^p$. Différentielle.</li>
<li>Exercice 6. 1) Déterminer les applications $F \in \mathcal{C}^2(\mathbb{R}^2,\mathbb{R})$ telles que : $\forall (x,y) \in \mathbb{R}^2$, $\frac{\partial F}{\partial x}(x,y) = 0$. 2) Déterminer les applications $F \in \mathcal{C}^1(\mathbb{R}^2,\mathbb{R})$ telles que $\forall (x,y) \in \mathbb{R}^2$, $\frac{\partial F}{\partial x}(x,y) = h(x)$ (resp. $k(y)$), où $h$ et $k$ sont données continues. 3) Résoudre <span class="trnote" data-type="inferé" data-page="020" data-note="le « 0 » est inféré, peu lisible sur le scan">$\frac{\partial^2 F}{\partial x^2}(x,y) = 0$</span> sur $\mathbb{R}^2$, puis $\frac{\partial^2 F}{\partial x \partial y}(x,y) = 0$.</li>
<li>Exercice 7. Soit $p$ nombre premier, $p \equiv 3 \pmod{4}$ ; montrer que, dans $\mathbb{Z}/p\mathbb{Z}$, l'équation $a^2 + b^2 = 0$ a pour seule solution $a = b = 0$.</li>
<li>Exercice 8. Tracer $z = \frac{1}{\sqrt{1+\sin 2\theta} + \sqrt{1-\sin 2\theta}}$.</li>
</ol>

## VIII. Problème 1 (suite de l'énoncé)

<ol class="enonces">
<li>Donner sur l'intervalle $]-\infty,0[$ une expression générale des solutions de l'équation sans second membre, puis celle des solutions de $(E)$.</li>
<li>Démontrer qu'il existe une solution $\psi$ de $(E)$ sur $]-\infty,0[$ et une seule, admettant une limite finie au point $0$, et exprimer cette solution à l'aide de $G$.</li>
<li>**II.3** Solutions de $(E)$ dans l'intervalle $]2,+\infty[$ : déterminer l'expression générale des solutions de $(E)$ sur l'intervalle $]2,+\infty[$.</li>
<li>**III**
<ol>
<li>**III.1** Étude de $(E)$ sur $]-\infty,2[$
<ol>
<li>Prouver qu'il existe une solution $g$ de $(E)$ sur l'intervalle $]-\infty,2[$ et une seule. À cet effet, on prouvera que les restrictions de $g$, si $g$ existe, aux intervalles $]-\infty,0[$ et $]0,2[$ sont respectivement égales aux fonctions $\psi$ et $\varphi$ ; on en déduira l'unicité de $g$, puis son existence.</li>
<li>Montrer que la restriction de $g$ à l'intervalle $]-2,+2[$ est égale à $f$.</li>
</ol>
</li>
<li>**III.2** Étude de $(E)$ sur $]0,+\infty[$ : montrer qu'il existe une solution $h$ et une seule de $(E)$ sur l'intervalle $]0,+\infty[$. À cet effet, on pourra, par exemple, utiliser dans l'équation différentielle $(E)$ le changement de variable $x \mapsto 2-x=t$. Quelle relation lie les deux fonctions $g$ et $h$ ?</li>
<li>**III.3** Étude de $(E)$ sur $\mathbb{R}$ : étudier l'existence éventuelle de solutions de $(E)$ sur $\mathbb{R}$.</li>
</ol>
</li>
</ol>

## IX. Problème 2 (6 points)

On se propose de construire le développement en série de Fourier d'une fonction $2\pi$-périodique impaire à partir de celui de sa dérivée seconde.

<ol class="enonces">
<li>**I.** Dans cette partie, $\varphi$ désigne une fonction continue sur $]0,\pi[$, à valeurs réelles, admettant des limites finies en $0$ et en $\pi$.
<ol>
<li>**I.1 a)** Prouver l'existence et l'unicité de la fonction $h$ $2\pi$-périodique, à valeurs réelles, impaire, telle que, pour tout $x$ de $]0,\pi[$, $h(x)=\varphi(x)$.</li>
<li>**I.1 b)** Exprimer les coefficients de Fourier de la fonction $h$ à l'aide d'intégrales portant sur $\varphi$.</li>
</ol>
</li>
</ol>

<ol class="enonces">
<li>**I.2**
<ol>
<li>Prouver l'existence et l'unicité de la fonction $g$ $2\pi$-périodique, paire, à valeurs réelles, continue sur $\mathbb{R}$, dérivable sur $]0,\pi[$, vérifiant $\int_0^\pi g(t)dt = 0$ et $g'=\varphi$ sur $]0,\pi[$. Expliciter $g$ sur $]0,\pi[$ à l'aide de $\varphi$.</li>
<li>Montrer que $g$ est de classe $C^1$ par morceaux et comparer $g'$ et $h$.</li>
<li>Exprimer les coefficients de Fourier de la fonction $g$ au moyen de ceux de la fonction $h$, à l'aide d'une intégration par parties.</li>
</ol>
</li>
<li>**I.3**
<ol>
<li>Prouver l'existence et l'unicité de la fonction $f$ $2\pi$-périodique, impaire, à valeurs réelles, continue sur $\mathbb{R}$, dérivable dans $]0,\pi[$ et vérifiant $f''=g$ sur cet intervalle.</li>
<li>Prouver que cette fonction est de classe $C^1$ et comparer $f'$ et $g$.</li>
<li>Exprimer les coefficients de Fourier de la fonction $f$ en utilisant ceux de la fonction $g$.</li>
</ol>
</li>
<li>**II. Application à un exemple** — la fonction $\varphi$ est ici définie sur $]0,\pi[$ par $\varphi(x)=-2$ :
<ol>
<li>Déterminer sur $]-\pi,+\pi[$ les fonctions $h$, $g$, $f$ introduites précédemment. Représenter graphiquement ces fonctions sur l'intervalle $]-2\pi,2\pi[$.</li>
<li>Calculer les coefficients de Fourier de $h$ et en déduire ceux de $g$ et ceux de $f$.</li>
<li>Écrire les développements en série de Fourier des fonctions $h$, $g$, $f$, en précisant leurs sommes en tout point $x$.</li>
</ol>
</li>
<li>**III. Applications numériques** — en utilisant ce qui précède, calculer les sommes des séries numériques suivantes : $\sum&#95;{n=0}^{+\infty} \frac{(-1)^n}{2n+1}$, $\sum&#95;{n=0}^{+\infty} \frac{1}{(2n+1)^2}$, $\sum&#95;{n=0}^{+\infty} \frac{1}{(2n+1)^4}$.</li>
</ol>

Fin de l'énoncé.

Énoncés notés en marge de la page :

<ol class="enonces">
<li>Résoudre sur $\mathbb{R}$ l'équation <span class="trnote" data-type="inferé" data-page="026" data-note="formule en haut à droite de la page, confirmée à la relecture">$y(x)y'(x)y''(x) = x e^{-x^2}$</span>.</li>
<li><span class="trnote" data-type="corrigé" data-page="026" data-note="énoncé en marge droite (en rouge), relu : f continue 2π-périodique höldérienne d'exposant α (la condition « f(x+y)=f(x)f(y) » était une mauvaise lecture)">Soit $f:\mathbb{R}\to\mathbb{R}$ continue, $2\pi$-périodique, telle que $\forall (x,y)\in\mathbb{R}^2$, $&#124;f(x)-f(y)&#124; \le C&#124;x-y&#124;^\alpha$ ($\alpha>0$) ; montrer que $&#124;a_n(f)&#124; \le C\frac{\pi^\alpha}{n^\alpha}$ pour $n\ge 1$</span>.</li>
</ol>

Énoncés notés en marge de la page :

<ol class="enonces">
<li>Extrema de <span class="trnote" data-type="inferé" data-page="028" data-note="formule de marge, lecture incertaine">$f(x,y)=\frac{1}{2}xy+(12x-y)\left(\frac{x}{2}+\frac{y}{3}\right)$</span>.</li>
<li><span class="trnote" data-type="inferé" data-page="028" data-note="formule de marge, lecture incertaine">$f(x,y)=(x^2+y^2)\sin\frac{1}{x^2+y^2}$</span> pour $(x,y)\neq(0,0)$, avec $f(0,0)=0$ : $f$ est-elle différentiable en $(0,0)$ ? de classe $C^1$ en $(0,0)$ ?</li>
<li>Identité d'Euler : si $f:C\to F$ (où $C$ est un cône de $E$, $E$ et $F$ de dimension finie) est positivement homogène de degré $\alpha$, c'est-à-dire <span class="trnote" data-type="inferé" data-page="028">$f(\lambda x)=\lambda^\alpha f(x)$ pour $\lambda>0$</span>, et de classe $C^1$, alors <span class="trnote" data-type="inferé" data-page="028">$\sum_i x_i\frac{\partial f}{\partial x_i}(x) = \alpha f(x)$</span>.</li>
</ol>

Énoncés notés en marge de la page :

<ol class="enonces">
<li>Si $f:C\to F$ est positivement homogène de degré $\alpha$ et de classe $C^1$ sur le cône ouvert $C$, montrer que pour tout $x\in C$ : <span class="trnote" data-type="inferé" data-page="028">$\langle df(x), x\rangle = \alpha f(x)$</span> (identité d'Euler), et que $df$ est homogène de degré $\alpha-1$.</li>
<li>Extrema sur $D=&#92;&#123;(x,y)\mid x^2+y^2\lt 9&#92;&#125;$ de la fonction <span class="trnote" data-type="illisible" data-page="028" data-note="formule de marge illisible">$f(x,y)=\dots$</span>.</li>
<li>Pour $p\in\mathbb{N}$, soit $\varphi_p:M_n(\mathbb{R})\to M_n(\mathbb{R})$, $X\mapsto X^p$ : calculer sa différentielle $d\varphi_p(X)$.</li>
<li><span class="trnote" data-type="inferé" data-page="028" data-note="formule de marge, lecture incertaine">$f(x,y)=xy\frac{x^2-y^2}{x^2+y^2}$</span> pour $(x,y)\neq(0,0)$ : montrer que $f$ est de classe $C^1$ sur $\mathbb{R}^2$ et comparer $\frac{\partial^2 f}{\partial x\partial y}(0,0)$ et $\frac{\partial^2 f}{\partial y\partial x}(0,0)$.</li>
</ol>

Énoncés notés en marge de la page :

<ol class="enonces">
<li>« Même genre » : <span class="trnote" data-type="inferé" data-page="029" data-note="formule de marge, lecture incertaine">$f(x,y)=\frac{x\sin y - y\sin x}{x^2+y^2}$</span> (étude au voisinage de $(0,0)$).</li>
<li>Calculer <span class="trnote" data-type="inferé" data-page="029" data-note="formule de marge, lecture incertaine">$\int_0^1 \frac{x^e\ln x}{1-x^e}dx$</span> pour $e>0$ <span class="trnote" data-type="illisible" data-page="029" data-note="fin de l'énoncé de marge illisible">(… équivalent …)</span>.</li>
<li>Montrer que <span class="trnote" data-type="inferé" data-page="029">$\binom{2n}{n}\sim\frac{4^n}{\sqrt{\pi n}}$</span>.</li>
</ol>

Énoncés notés en marge de la page :

<ol class="enonces">
<li>Trouver les polynômes $P\in\mathbb{C}[X]$ tels que <span class="trnote" data-type="inferé" data-page="029">$P(X^2)=P(X)P(X-1)$</span>.</li>
<li>Étudier la suite <span class="trnote" data-type="inferé" data-page="029" data-note="énoncé noté « à faire » en marge">$u_n=\sin(n! e)$</span>.</li>
<li>Étudier <span class="trnote" data-type="inferé" data-page="029">$\sin\big(x(1-\sqrt{3})^n\big)$</span>.</li>
</ol>

Énoncés notés en marge de la page :

<ol class="enonces">
<li>Exemple (TPE 94) : <span class="trnote" data-type="inferé" data-page="030" data-note="énoncé de marge, lecture incertaine">$F(x_1,\dots,x_n)=\sqrt{x_1^2+\cdots+x_n^2}$</span> sur $\mathbb{R}^n\setminus&#92;&#123;0&#92;&#125;$ vérifie $\Delta F=0$.</li>
<li>Montrer que pour $f\in C^2(\mathbb{R}^2,\mathbb{R})$, $\Delta f$ est invariant par changement de base orthonormée.</li>
</ol>

Énoncés notés en marge de la page :

<ol class="enonces">
<li>Soit $E$ un espace vectoriel normé et $f:E\setminus&#92;&#123;0&#92;&#125;\to E$, $x\mapsto\frac{x}{&#92;&#124;x&#92;&#124;^2}$ : calculer $df$ et $d^2f$.</li>
<li>Si $f\in C^2(\mathbb{R}^2,\mathbb{R})$ vérifie <span class="trnote" data-type="inferé" data-page="030" data-note="formule de marge, lecture incertaine">$f(x+h,y+h)-f(x+h,y-h)-f(x-h,y+h)+f(x-h,y-h)=0$</span> pour tous $x,y,h$, que peut-on conclure sur $\frac{\partial^2 f}{\partial x\partial y}$ ?</li>
</ol>

Énoncés notés en marge de la page :

<ol class="enonces">
<li>Ex : <span class="trnote" data-type="corrigé" data-page="031" data-note="« a^x » corrigé en « a² » (relu sur le scan)">$\omega = (x^2y^2 - a^2)&#92;&#44;dx - 2xy&#92;&#44;dy$</span> sur <span class="trnote" data-type="inferé" data-page="031" data-note="domaine peu lisible sur le scan">$\mathbb{R}^2 \times \mathbb{R}$</span> ; montrer qu'il existe un facteur intégrant $f$ de $\omega$ tel que $f&#92;&#44;\omega$ soit exacte ; trouver une application $\varphi(x,y)$ telle que $\varphi&#92;&#44;\omega$ soit exacte.</li>
<li>Ex (ENSI) : soit $\varphi \in C^1(\mathbb{R}^2;\mathbb{R})$ ; <span class="trnote" data-type="inferé" data-page="031" data-note="forme exacte de la 1-forme peu lisible en marge">$\omega(x,y) = \varphi(x^2+y^2)\left(\frac{2x}{1+x^2}&#92;&#44;dx + \frac{2y}{1+y^2}&#92;&#44;dy\right)$</span> soit exacte.</li>
</ol>

Énoncés notés en marge de la page :

<ol class="enonces">
<li>Ex : <span class="trnote" data-type="inferé" data-page="031" data-note="exposant peu lisible">$xy = a^2$</span>, $a > 0$ ; enveloppe des droites (AB) d'une famille de courbes <span class="trnote" data-type="illisible" data-page="031" data-note="définition de la famille illisible">…</span></li>
<li>Ex : trouver $f$ et $g$ telles que <span class="trnote" data-type="inferé" data-page="031" data-note="dernier coefficient de la 1-forme peu lisible">$\omega = xz&#92;&#44;dx + f(y)&#92;&#44;g(z)&#92;&#44;dz + \frac{x^2+y^2}{z}&#92;&#44;dy$</span> soit exacte.</li>
</ol>

Énoncé noté en marge de la page :

<ol class="enonces">
<li>Ex : aire du domaine limité par les deux ellipses $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ et $\frac{x^2}{b^2} + \frac{y^2}{a^2} = 1$.</li>
</ol>

Énoncés notés en marge de la page :

<ol class="enonces">
<li>Ex : courbe $(\mathcal{C})$, $(T)$ tangente en $M$, $(N)$ normale en $M$ ; <span class="trnote" data-type="corrigé" data-page="032" data-note="milieu de l'énoncé relu : une droite coupe (C) en P et Q">une droite coupe $(\mathcal{C})$ en $P$ et $Q$</span> ; montrer que $\overrightarrow{TP}$ est une direction de $(N)$.</li>
<li>Ex : $\omega = \arctan\frac{y}{x}&#92;&#44;dx + \ln(x^2+y^2)&#92;&#44;dy$ sur $\mathbb{R}&#42; \times \mathbb{R}$ ; montrer que $\omega$ est exacte et en trouver une primitive.</li>
</ol>

Énoncés notés en marge de la page :

<ol class="enonces">
<li>Ex (Centrale) : $P \in \mathbb{Z}[X]$ possédant 4 racines entières $n_1, n_2, n_3, n_4$. 1) <span class="trnote" data-type="illisible" data-page="033" data-note="questions 1 et 2 illisibles">…</span> 3) En déduire les $n \in \mathbb{Z}$ tels que $P(n) = 14$.</li>
<li>Ex (Mines) : 1) $(u_n)&#95;{n\geqslant1} \in \mathbb{R}^{\mathbb{N}}$ telle que $\sum&#95;{n\geqslant1} &#124;u_n&#124; < +\infty$ ; on pose $f(x) = \sum&#95;{n\geqslant1} u_n \sin(nx)$, continue. 2) Montrer que $f\in C^1([0,\pi],\mathbb{R})$ et $f(0)=f(\pi)=0$. 3) <span class="trnote" data-type="incertain" data-page="033" data-note="question 3 partiellement lisible : limite de ∫|f|, convergence de Σu_n">limite de $\int_0^\pi &#124;f(x)&#124;&#92;&#44;dx$, convergence de $\sum&#95;{n\geqslant1} u_n$</span></li>
<li>Ex (Centrale 94) : nature de $\sum&#95;{n\geqslant1} (-1)^n\left(e - \left(1+\frac{1}{n}\right)^n\right)$.</li>
</ol>

Énoncés notés en marge de la page :

<ol class="enonces">
<li>Ex (TPE) : <span class="trnote" data-type="illisible" data-page="033" data-note="début de l'énoncé illisible">$\dfrac{n}{(p_i q_i)^{t} - (p_m q_m)^{t}}$</span>.</li>
<li>Soit $A \in M_n(\mathbb{R})$ et $P$ telle que $PA + A^\top P = I_n$ ; montrer que toute solution $x : \mathbb{R} \to \mathbb{R}^n$ de $y' = Ay$ <span class="trnote" data-type="illisible" data-page="033" data-note="conclusion illisible">…</span>.</li>
</ol>

## X. Algèbre

Énoncés notés en marge de la page :

<ol class="enonces">
<li>$E = M_n(\mathbb{R})$, $n \geqslant 2$ ; $\varphi : E \to \mathbb{R}$ linéaire non nulle telle que $\forall (X,Y) \in E^2$, $\varphi(XY) = \varphi(X)\varphi(Y)$. 1) Montrer que $X \in GL_n(\mathbb{R}) \Rightarrow \varphi(X) \neq 0$. 2) Montrer que $n = 2$.</li>
<li>Ex : $A \in GL_p(\mathbb{R})$ ; <span class="trnote" data-type="illisible" data-page="034" data-note="suite de l'énoncé illisible">… $\frac{1}{\mathrm{Tr} A}$ …</span></li>
<li>$E = M_n(\mathbb{R})$ ; à $(A,B)$ on associe $b(A,B) = \mathrm{Tr}(AB)$ <span class="trnote" data-type="illisible" data-page="034" data-note="question illisible">…</span>.</li>
</ol>

Énoncés notés en marge de la page :

<ol class="enonces">
<li>$E = \mathbb{R}[X]$, $(P&#124;Q) = \int&#95;{-1}^{1} P(t)Q(t)&#92;&#44;dt$ ; $T : E \to E$, $P \mapsto T(P) = \left[(1-X^2)P'\right]'$. 1) Montrer que $T$ est symétrique. 2) Soit $(P_k)$ la suite de polynômes obtenue en appliquant le procédé de Schmidt à la base $(X^k)$. 3) Calculer $T(P_k)$.</li>
<li>n°1 (TD 29/3/95) : <span class="trnote" data-type="corrigé" data-page="034" data-note="numéro relu « n°1 » (et non « n°2 ») ; début de l'énoncé relu : f_n(x) = x^n ln x">$f_n(x)=x^n\ln x$ pour $x\in]0,1[$, avec $f_n(0)=f_n(1)=0$</span> ; $\int &#124;\ln x&#124;&#92;&#44; x^{\alpha}&#92;&#44;dx$ ; existence de $\sum&#95;{n} f_n(x)$ : CVN, CVU sur $]0,1[$ ; même question pour $\sum&#95;{n} (-1)^n f_n(x)$.</li>
</ol>

Énoncé noté en marge de la page :

<ol class="enonces">
<li>n°2 (analyse) : $f : \mathbb{R} \to \mathbb{R}$ telle que &#124;f(x) - f(y)&#124; \leqslant M&#92;&#44;&#124;x - y&#124; ; 1) montrer que $f$ est dérivable.</li>
</ol>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Proposition notée en marge</span>

Tout corps fini est commutatif.

</div>

Énoncés notés en marge de la page :

<ol class="enonces">
<li>n°2 (arithmétique) : $K$ corps fini ; calculer le produit des éléments non nuls de $K$ ; en déduire, pour $p$ premier, la valeur de $(p-1)!$ dans $\mathbb{Z}/p\mathbb{Z}$.</li>
<li>Ex (Mines) : $\mathbb{Z}/8\mathbb{Z} \cong \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/4\mathbb{Z}$ ?</li>
</ol>

Énoncés notés en marge de la page :

<ol class="enonces">
<li>Ex (TPE 94) : $A, B \in M_n(\mathbb{R})$ ; montrer que $\mathrm{Tr}\left((AB-BA)^2\right) \geqslant 0$.</li>
<li>Ex (Mines 93) : calculer $\begin{vmatrix} 1+x_1 & \cdots & 1+x_n \\ \vdots & & \vdots \\ 1+x_1^n & \cdots & 1+x_n^n \end{vmatrix}$.</li>
<li>Ex (ENSI) : $A, B \in S_n^+(\mathbb{R})$ ; montrer que pour $\alpha \in ]0,1[$ : $\det(\alpha A + (1-\alpha)B) \geqslant (\det A)^{\alpha}(\det B)^{1-\alpha}$.</li>
</ol>

## XI. Arithmétique

Énoncé :

<ol class="enonces">
<li>n°2 : résoudre dans $\mathbb{N}^2$ le système $x + 2y = n$, $3y = n - x$.</li>
</ol>

Énoncés :

<ol class="enonces">
<li>Ex 3 : Wilson.</li>
<li>Ex : $H$ et $K$ deux sous-groupes finis d'un groupe $G$ tels que $H \cap K = &#92;&#123;e&#92;&#125;$. Montrer que : 1) $H \times K \to G$, $(h,k) \mapsto hk$ ; $\mathrm{Card}(HK) = \mathrm{Card}&#92;&#44;H \cdot \mathrm{Card}&#92;&#44;K$ ; 2) si $G$ est de cardinal $pq$ avec $p, q$ premiers et $p > q$, alors $G$ admet au plus un sous-groupe d'ordre $p$.</li>
</ol>

Énoncés :

<ol class="enonces">
<li>Ex 4 : soit $n \in \mathbb{N}$ tel que $n \equiv 7 \pmod{8}$ (c'est-à-dire $n \equiv -1 \pmod{8}$) ; soient $a, b, c$ tels que $a^2+b^2+c^2 \equiv -1 \pmod{8}$ ; calculer $a^4+b^4+c^4$ et $a^6+b^6+c^6$ modulo 8.</li>
<li>Ex 5 (Mines) : soit $n \in \mathbb{N}&#42;$, $n = \prod&#95;{i=1}^{m} p_i^{\alpha_i}$ ; $S = &#92;&#123;p_i&#92;&#125;$ ; <span class="trnote" data-type="inferé" data-page="038" data-note="définition de D peu lisible">$\mathcal{D} = &#92;&#123;d \in \mathbb{N} : d \mid n&#92;&#125;$</span> ; soit $f : \mathcal{D} \to \mathcal{D}$, $p \mapsto \frac{n}{p}$ (bijection) ; en déduire <span class="trnote" data-type="illisible" data-page="038" data-note="conclusion illisible">$\prod&#95;{p \in \mathcal{D}} f(p) = \prod p = n^{\ldots}$</span>.</li>
</ol>

Énoncés :

<ol class="enonces">
<li>Ex 10 : on a $2p+1 = a^2+b^2$ ; montrer que $p$ est divisible par 2.</li>
<li>Combien y a-t-il de carrés dans $\mathbb{Z}/p\mathbb{Z}$ ?</li>
<li>Le nombre <span class="trnote" data-type="inferé" data-page="038" data-note="nombre en chiffres partiellement lisible">$\underbrace{2\cdots2}&#95;{n}\underbrace{5\cdots5}&#95;{n}\underbrace{2\cdots2}&#95;{n}$</span> est-il divisible par 3, par 7, par 8 ?</li>
</ol>

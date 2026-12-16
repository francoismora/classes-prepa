---
layout: chapitre
title: "Intégrales doubles"
numero: 20
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Spé"
niveau_slug: "math-spe"
partie: "Analyse"
source: "Math/Math Spé/Analyse/20 Intégrales doubles"
pages: 8
---

## I. Partie quarrable du plan

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Objectif</span>

- donner un sens à la notion d'aire ;
- maillage du plan.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Vocabulaire</span>

$E_h$ = pavage dans $\mathbb{R}^2$ :

$$
E_h=\left\{\left[\frac{m}{2^h},\frac{m+1}{2^h}\right[\times\left[\frac{p}{2^h},\frac{p+1}{2^h}\right[\right\},\quad (m,p)\in\mathbb{Z}^2
$$

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

Soit $A\subset\mathbb{R}^2$, A bornée. Pour tout $h$ :

- $n_h^A$ = nombre d'éléments de $E_h$ inclus dans A ;
- $n_h'^A$ = nombre d'éléments de $E_h$ <span class="trnote" data-type="corrigé" data-page="001recto" data-note="« cadrant » mal lu : le scan porte « coupant »">coupant</span> A.

Alors

$$
\lim_{h\to+\infty}\frac{n_h^A}{2^{2h}}=\alpha(A),\qquad \lim_{h\to+\infty}\frac{n_h'^A}{2^{2h}}=\alpha'(A)
$$

où $\alpha(A)$ = aire inf de A et $\alpha'(A)$ = aire sup de A. On dira que A est quarrable si $\alpha(A)=\alpha'(A)$, valeur notée $\mu(A)$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$\wp$ = ensemble des parties <span class="trnote" data-type="corrigé" data-page="001recto" data-note="« quvariables » mal lu : le scan porte « quarrable »">quarrable</span> de $\mathbb{R}^2$.

1) $A,B\in\wp$ alors $A\cup B\in\wp$ et $A\cap B\in\wp$ ;

2) $\mu:\wp\to\mathbb{R}$, $A\mapsto\mu(A)$, avec $\mu(A\cup B)=\mu(A)+\mu(B)-\mu(A\cap B)$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

Soit $A\in\wp$ : on appelle $\mu$-partition de A la donnée d'une suite finie $(A_i)&#95;{1\le i\le n}$ d'éléments de $\wp$ telle que :

1) $A=\bigcup&#95;{i=1}^{n}A_i$ ;

2) $\forall i,j$ avec $i\ne j$ : $\mu(A_i\cap A_j)=0$.

</div>

## II. Intégrabilité d'une fonction sur une partie quarrable

Soit $A\in\wp$, $f\in\mathcal{F}(A,\mathbb{R})$. Sommes de Darboux associées à $f$ pour une $\mu$-partition $p=(A_i)&#95;{1\le i\le n}$ de A : pour $1\le i\le n$, $m_i=\inf&#95;{A_i}f$ et $M_i=\sup&#95;{A_i}f$ ;

$$
s(p)=\sum_{i=1}^{n}m_i\mu(A_i),\qquad S(p)=\sum_{i=1}^{n}M_i\mu(A_i)
$$

(sommes de Darboux associées à $f$).

$\wp&#95;\mu(A)$ = ensemble des $\mu$-partitions de A.

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$\forall(p,q)\in(\wp&#95;\mu(A))^2$, on a $s(p)\le S(q)$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Conséquence</span>

$\sigma(f)=\sup&#95;{p\in\wp&#95;\mu(A)}s(p)$ (intégrale inf de $f$ sur A) ; $\Sigma(f)=\inf&#95;{p\in\wp&#95;\mu(A)}S(p)$ (intégrale sup de $f$ sur A) ; alors $\sigma(f)\le\Sigma(f)$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

On dira que $f$ est intégrable si $\sigma(f)=\Sigma(f)$. Alors

$$
\iint_A f(x,y)\,dx\,dy=\sigma(f)=\Sigma(f)
$$

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

A compact quarrable de $\mathbb{R}^2$, $f\in\mathcal{C}(A,\mathbb{R})$ : alors $\iint_A f$ existe.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Sommes de Riemann</span>

Sommes de Riemann associées à une $\mu$-partition : $f\in\mathcal{B}(A,\mathbb{R})$, $A\in\wp$, $p=(A_i)&#95;{1\le i\le n}\in\wp&#95;\mu(A)$ ; pour tout $i$, $m_i=\inf&#95;{A_i}f$, $M_i=\sup&#95;{A_i}f$. Pour tout $(\sigma_i)&#95;{1\le i\le n}$ tel que $\sigma_i\in[m_i;M_i]$ :

$$
S(f,p,(\sigma_i))=\sum_{i=1}^{n}\sigma_i\mu(A_i)
$$

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème de convergence des sommes de Riemann</span>

A compact et quarrable, $f\in\mathcal{C}(A,\mathbb{R})$. Alors $\forall\varepsilon>0$, il existe $\eta>0$ tel que : pour tout $p=(A_i)&#95;{1\le i\le n}\in\wp&#95;\mu(A)$ vérifiant $\mathcal{S}(p)=\max&#95;{1\le i\le n}\mu(A_i)\le\eta$, et pour tout $(\sigma_i)&#95;{1\le i\le n}$ avec $\sigma_i\in[m_i;M_i]$, on a

$$
\left|S(f,p,(\sigma_i))-\iint_A f\right|\le\varepsilon
$$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

$$
\lim_{n\to+\infty}\frac{1}{n^2}\sum_{i,j}f\left(\frac{i}{n},\frac{j}{n}\right),\qquad f:[0,1]^2\to\mathbb{R}
$$

</div>

## III. Propriétés des intégrales doubles de f

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

$f,g$ intégrables alors $\alpha f+\beta g$ intégrable.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

$\mathcal{I}(A)$ = ensemble des fonctions intégrables sur A, c'est un espace vectoriel, et $f\mapsto\iint_A f$ est linéaire.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

$\forall f\in\mathcal{I}(A,\mathbb{R})$ : si $f\ge 0$ alors $\iint_A f\ge 0$. <span class="trnote" data-type="illisible" data-page="001verso" data-note="fin de la ligne hors champ du scan">…</span>

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème (intégrale double sur un rectangle)</span>

1) $A=[a,b]\times[c,d]$ (A quarrable), $f\in\mathcal{C}(A,\mathbb{R})$ ;

2) alors

$$
\iint_A f(x,y)\,dx\,dy=\int_a^b\left(\int_c^d f(x,y)\,dy\right)dx=\int_c^d\left(\int_a^b f(x,y)\,dx\right)dy
$$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Cas particulier</span>

Si $A=[a,b]\times[c,d]$ et $f(x,y)=\varphi(x)\psi(y)$ :

$$
\iint_A f=\int_a^b\varphi(x)\,dx\times\int_c^d\psi(y)\,dy
$$

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème (Fubini)</span>

$A=&#92;&#123;(x,y)\in\mathbb{R}^2 : a\le x\le b, \varphi_1(x)\le y\le\varphi_2(x)&#92;&#125;$, avec $\varphi_1,\varphi_2\in\mathcal{C}([a,b])$ ; $f\in\mathcal{C}(A,\mathbb{R})$ alors

$$
\iint_A f=\int_a^b\left(\int_{\varphi_1(x)}^{\varphi_2(x)}f(x,y)\,dy\right)dx
$$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple : inégalité de Cauchy-Schwarz</span>

Retrouver l'inégalité de Cauchy-Schwarz à partir des intégrales doubles : si $f,g\in\mathcal{C}([a,b],\mathbb{R})$ alors

$$
\left(\int_a^b fg\right)^2\le\left(\int_a^b f^2\right)\left(\int_a^b g^2\right)
$$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Soit

$$
I=\iint_\Delta\left(f(x)g(y)-f(y)g(x)\right)^2dxdy\ge 0,\quad \Delta=[a,b]^2
$$

$$
I=\iint_\Delta\left(f^2(x)g^2(y)-2f(x)f(y)g(x)g(y)+f^2(y)g^2(x)\right)dxdy
$$

$$
I=\iint_\Delta f^2(x)g^2(y)dxdy-2\iint_\Delta f(x)g(x)f(y)g(y)dxdy+\iint_\Delta g^2(x)f^2(y)dxdy
$$

$$
I=\int_a^b f^2\int_a^b g^2-2\left(\int_a^b fg\right)^2+\int_a^b f^2\int_a^b g^2\ge 0
$$

d'où $\left(\int_a^b fg\right)^2\le\int_a^b f^2\int_a^b g^2$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

$f\in\mathcal{C}(A,\mathbb{R})$, A compact quarrable : si $\iint_A f=0$ alors $f=0$ sur A.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Conséquence</span>

L'inégalité de Cauchy-Schwarz est une égalité si et seulement si $f$ et $g$ sont colinéaires.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$\forall (x,y) : f(x)g(y)=f(y)g(x)$ ; si $f\ne 0$, il existe $y_0$ tel que $f(y_0)\ne 0$ ; alors $g=\frac{g(y_0)}{f(y_0)}f$ ; d'où $f,g$ colinéaires.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque (adaptation aux sommes finies)</span>

Adaptation à $\sum a_kb_k\le\sqrt{\sum a_k^2}\sqrt{\sum b_k^2}$, avec

$$
S=\sum_k\sum_l\left(a_kb_l-a_lb_k\right)^2
$$

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème (changement de variable dans une intégrale double)</span>

$k$ compact plan quarrable, limité par une courbe $C^1$ par morceaux. $U$ ouvert de $\mathbb{R}^2$, $U\supset k$, $\varphi:U\to\mathbb{R}^2$ difféomorphisme de $U$ sur $\varphi(U)$. $f:\varphi(k)\to\mathbb{R}$ continue. Alors

$$
\iint_{\varphi(k)}f(x,y)\,dx\,dy=\iint_k f(\varphi(u,v))\,|\det J_{(u,v)}\varphi|\,du\,dv
$$

</div>

## IV. Lien entre intégrale double et volume d'une partie de ℝ³

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Exemple : pavage de l'espace</span>

$$
E_h=\left\{\left[\frac{m}{2^h},\frac{m+1}{2^h}\right[\times\left[\frac{p}{2^h},\frac{p+1}{2^h}\right[\times\left[\frac{q}{2^h},\frac{q+1}{2^h}\right[\right\},\quad (m,p,q)\in\mathbb{Z}^3
$$

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

$B\subset\mathbb{R}^3$, B bornée. Pour tout $k$ : $n_k^B$ = nombre d'éléments de $E_k$ contenus dans B ; $n_k'^B$ = nombre d'éléments de $E_k$ <span class="trnote" data-type="corrigé" data-page="002verso" data-note="« cadrant » mal lu : le scan porte « coupant »">coupant</span> B.

$$
\lim_{k\to+\infty}\frac{n_k^B}{2^{3k}}=v_i(B),\qquad \lim_{k\to+\infty}\frac{n_k'^B}{2^{3k}}=v_s(B)
$$

($v_i(B)$ = volume inf de B, $v_s(B)$ = volume sup de B). On dira que B est cubable si $v_i(B)=v_s(B)=v(B)$. On appelle $\mathcal{C}$ l'ensemble des parties de $\mathbb{R}^3$ cubables.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

1) $A,B\in\mathcal{C}$ alors $A\cup B$ et $A\cap B\in\mathcal{C}$ ;

2) $v:\mathcal{C}\to\mathbb{R}$ ; $\forall A,B\in\mathcal{C}$, $v(A\cup B)=v(A)+v(B)-v(A\cap B)$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

A partie de $\mathbb{R}^2$ quarrable et compacte ; $f\in\mathcal{C}(A,\mathbb{R})$ ; $B=&#92;&#123;(x,y,z)\in\mathbb{R}^3 : (x,y)\in A, 0\le z\le f(x,y)&#92;&#125;$ alors

1) $B\in\mathcal{C}$ ;

2) $v(B)=\iint_A f(x,y)dxdy$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Tout pavé de $\mathbb{R}^2$ est quarrable. Si $A=&#92;&#123;(x,y)\in\mathbb{R}^2 : a\le x\le b, \varphi_1(x)\le y\le\varphi_2(x)&#92;&#125;$ avec $\varphi_1,\varphi_2$ continues, alors A est quarrable.

</div>

## V. Exercices

<ol class="enonces">
<li>Calculer $I=\iint&#95;{D_a}\frac{dxdy}{1+y\cos x}$, où $0\le x\le\pi/2$ et $0\le y\le a<1$.</li>
<li>Calculer $I=\iint_D\frac{dxdy}{(4x^2+y^2+1)^2}$, sur $D : x^2+y^2\le 1$ et <span class="trnote" data-type="incertain" data-page="003recto" data-note="pente peu lisible sur le scan">$y\ge 2x$</span>.</li>
<li>Soit $D_a=&#92;&#123;(x,y) : x^2+y^2\le a^2&#92;&#125;$, $\Delta_a=&#92;&#123;(x,y) : &#124;x&#124;\le a, &#124;y&#124;\le a&#92;&#125;$, $f:(x,y)\mapsto e^{-x^2-y^2}$, $I_a=\iint&#95;{D_a}f$, $J_a=\iint&#95;{\Delta_a}f$. (1) Calculer $I_a$ ; (2) montrer que $I_a\le J_a\le I&#95;{a\sqrt2}$ ; (3) en déduire $\int_0^{+\infty}e^{-x^2}dx$.</li>
<li>À l'aide de $\iint_D e^{-xy}\sin x dxdy$, montrer que, $\forall u>0$, $\int_0^u\frac{\sin x}{x}(1-e^{-ux})dx$ est égal à <span class="trnote" data-type="corrigé" data-page="003verso" data-note="membre de droite mal lu : le scan porte 1 − e^(−uy)(cos u + y sin u) au numérateur, sur 1+y²">$\int_0^u\frac{1-e^{-uy}(\cos u+y\sin u)}{1+y^2}dy$</span>.</li>
<li>En calculant de deux manières $J=\iint_D e^{-x^2-y^2}dxdy$ (D judicieusement choisi), montrer que $\left(\int_0^{+\infty}e^{-x^2}dx\right)^2=J$ ; en déduire $\int_0^{+\infty}e^{-x^2}dx$.</li>
<li>Soit $x_0\in[a,b]$, $f\in\mathcal{C}([a,b],\mathbb{R})$. Montrer que $\int&#95;{x_0}^x\left(\int&#95;{x_0}^u(u-v)^nf(v)dv\right)du=\int&#95;{x_0}^x\frac{(x-v)^{n+1}}{n+1}f(v)dv$.</li>
<li>On pose $F(x)=\frac{1}{(n-1)!}\int&#95;{x_0}^x(x-v)^{n-1}f(v)dv$. Montrer que F est une primitive d'ordre $n$ de $f$ (i.e. $F^{(n)}=f$).</li>
<li>Calculer $I=\iint_D(x^2+y^2)dxdy$, où D est le triangle $y\ge 0$, $x\ge 0$, $\frac{x}{a}+\frac{y}{b}\le 1$.</li>
<li>Calculer $I_0=\iint_D e^{-(x^2+xy+y^2)}dxdy$.</li>
<li>Dans $\mathbb{R}^3$ euclidien $(e_1,e_2,e_3)$ : une forme quadratique est <span class="trnote" data-type="corrigé" data-page="004verso" data-note="mot mal lu : le scan porte « invariante »">invariante</span> par changement de base orthonormée.</li>
</ol>

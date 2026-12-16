---
layout: chapitre
title: "Intégrales triples"
numero: 21
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Spé"
niveau_slug: "math-spe"
partie: "Analyse"
source: "Math/Math Spé/Analyse/21 Intégrales triples"
pages: 6
---

## I. Généralités, parties cubables de $\mathbb{R}^3$

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Rappels (donnés dans le chapitre 35)</span>

- $\mathcal{E}$ = ensemble des parties cubables ;
- $\nu:\mathcal{E}\to\mathbb{R}$, $A\mapsto\nu(A)$ = volume de $A$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

1) $A,B\in\mathcal{E}$ alors $A\cup B\in\mathcal{E}$ et $A\cap B\in\mathcal{E}$ ;

2) $\nu(A\cup B)=\nu(A)+\nu(B)-\nu(A\cap B)$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Partition ; parties disjointes</span>

On appelle **partition** de $A\in\mathcal{E}$ toute suite $(A_i)&#95;{i\ge 1}$ telle que :

1) $A=\bigcup&#95;{i\ge 1}A_i$ ;

2) $\nu(A_i\cap A_j)=0$ si $i\ne j$.

On dit que $A$ et $B$ sont **disjointes** si $A,B\in\mathcal{E}$ et $\nu(A\cap B)=0$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

<span class="trnote" data-type="illisible" data-page="001recto" data-note="ligne barrée sur le scan, partiellement lisible">Admis et transparent au reste du cours : … sont denses</span>.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Intégrale d'une fonction sur $A\in\mathcal{E}$ (sommes de Darboux)</span>

Soit $f\in\mathcal{B}(A;\mathbb{R})$, $A\in\mathcal{E}$, et $\rho$ une $\nu$-partition de $A$, $\rho\in\mathcal{P}&#95;\nu(A)$.

Pour tout $i$ : $m_i=\inf&#95;{A_i}f$, $\Pi_i=\sup&#95;{A_i}f$.

$$
s(\rho)=\sum_i m_i\,\nu(A_i),\qquad S(\rho)=\sum_i \Pi_i\,\nu(A_i)
$$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$\forall(\rho,\rho')\in\mathcal{P}&#95;\nu(A)^2$, $s(\rho)\le S(\rho')$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Intégrabilité</span>

$$
\underline{\sigma}(f)=\sup_{\rho\in\mathcal{P}_\nu(A)}s(\rho),\qquad \overline{\Pi}(f)=\inf_{\rho\in\mathcal{P}_\nu(A)}S(\rho)
$$

On dit que $f$ est **intégrable** sur $A$ si $\underline{\sigma}(f)=\overline{\Pi}(f)$ ; on note alors $\iiint_A f$ (ou $\iiint_A f(x,y,z)dxdydz$).

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

$A$ compact cubable de $\mathbb{R}^3$ ; $f\in\mathcal{C}(A;\mathbb{R})$ ; alors $f$ est intégrable sur $A$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Notation</span>

On note $\mathcal{I}(A;\mathbb{R})$ l'ensemble des fonctions intégrables sur $A$ ($f:A\to\mathbb{R}$).

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$\mathcal{I}(A;\mathbb{R})\subset\mathcal{B}(A;\mathbb{R})$ ;

l'application $f\mapsto\iiint_A f$ est linéaire ;

$\mathcal{I}(A;\mathbb{R})$ est une $\mathbb{R}$-algèbre.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème (positivité et monotonie)</span>

1) $f\in\mathcal{I}(A;\mathbb{R})$, $f\ge 0$ alors $\iiint_A f\ge 0$ ;

2) $f,g\in\mathcal{I}(A;\mathbb{R})$, $f\le g$ alors $\iiint_A f\le\iiint_A g$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Sommes de Riemann</span>

$f:A\to\mathbb{R}$ bornée, $A\in\mathcal{E}$ ; $\rho=(A_i)$, $\rho\in\mathcal{P}&#95;\nu(A)$ ; $m_i=\inf&#95;{A_i}f$, $\Pi_i=\sup&#95;{A_i}f$ ; $(\sigma_i)&#95;{i}\in\prod_i[m_i;\Pi_i]$ ;

$$
S(f,\rho,\sigma)=\sum_i\sigma_i\,\nu(A_i)
$$

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème (sommes de Riemann)</span>

$f\in\mathcal{C}(A;\mathbb{R})$, $A\in\mathcal{E}$, $A$ compact. Alors :

$$
\forall\varepsilon>0,\ \exists\alpha>0:\ \forall\rho=(A_i)\in\mathcal{P}_\nu(A)\ \text{tq}\ \max_i\Delta(A_i)\le\alpha\ \text{et}\ \forall(\sigma_i)\in\prod_i[m_i;\Pi_i],\quad \left|S(f,\rho,\sigma)-\iiint_A f\right|\le\varepsilon
$$

</div>

## II. Méthode de calcul et théorème de changement de variable

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème (Fubini)</span>

$A\in\mathcal{E}$ ; $\psi_1,\psi_2:A\to\mathbb{R}$ continues ; $\psi_1\le\psi_2$ ;

$$
B=\left\{(x,y,z)\in\mathbb{R}^3\ /\ (x,y)\in A\ \text{et}\ \psi_1(x,y)\le z\le\psi_2(x,y)\right\}
$$

$f:B\to\mathbb{R}$ continue ; alors $B$ est cubable de $\mathbb{R}^3$ et

$$
\iiint_B f(x,y,z)dzdydx=\iint_A\left(\int_{\psi_1(x,y)}^{\psi_2(x,y)}f(x,y,z)dz\right)dydx
$$

En particulier, si $A=&#92;&#123;(x,y)\in\mathbb{R}^2: a\le x\le b,\ \psi_1(x)\le y\le\psi_2(x)&#92;&#125;$, alors

$$
\iiint_B f=\int_a^b\left(\int_{\psi_1(x)}^{\psi_2(x)}\left(\int_{\psi_1(x,y)}^{\psi_2(x,y)}f(x,y,z)dz\right)dy\right)dx
$$

Enfin, si $f=1$, alors

$$
\nu(B)=\int_a^b\left(\int_{\psi_1(x)}^{\psi_2(x)}\left(\int_{\psi_1(x,y)}^{\psi_2(x,y)}dz\right)dy\right)dx
$$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Méthode de calcul simple</span>

$B=&#92;&#123;(x,y,z)\in\mathbb{R}^3: a\le x\le b,\ \varphi_1(x)\le y\le\varphi_2(x),\ \varphi_1(x,y)\le z\le\varphi_2(x,y)&#92;&#125;$, $x$ fixé dans $[a;b]$ ; alors

$$
\iiint_B f=\int_a^b\left(\iint_{B_x}f(x,y,z)dydz\right)dx
$$

Et si $f=1$ : $\nu(B)=\int_a^b\operatorname{aire}(B_x)dx$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Cas particulier : nappe de révolution d'axe $Ox$</span>

Si $B$ est une nappe de révolution d'axe $Ox$ : $r(x)$ = <span class="trnote" data-type="inferé" data-page="002recto" data-note="formule peu lisible sur le scan">rayon de $B_x$ vu de $(0,0,x)$</span> et $\operatorname{aire}(B_x)=\pi r^2(x)$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème de changement de variable</span>

$K$ compact cubable de $\mathbb{R}^3$ ; $U$ ouvert de $\mathbb{R}^3$ contenant $K$ ; $\varphi:U\to\mathbb{R}^3$, $\varphi$ injectif, un $C^1$-difféomorphisme de $K$ sur $\varphi(K)$ ; alors $\forall f\in\mathcal{C}(\varphi(K);\mathbb{R})$ :

$$
\iiint_{\varphi(K)}f=\iiint_K(f\circ\varphi)\,\left|\det J\big(\varphi(u,v,w)\big)\right|
$$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Coordonnées usuelles</span>

- **cylindriques** : $x=r\cos\theta$, $y=r\sin\theta$, $z=z$ ; $\det J=r$ ;
- **sphériques** : $x=r\sin\varphi\cos\theta$, $y=r\sin\varphi\sin\theta$, $z=r\cos\varphi$ ; $\det J=r^2\sin\varphi$.

</div>

## III. Aire d'un morceau de surface

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Morceau de surface</span>

Nappe paramétrée $(D,F)$, $D$ ouvert de $\mathbb{R}^2$ ; $F:D\to\mathcal{E}(\mathbb{R}^3)$ de classe $C^1$.

On appelle **morceau de surface** tout couple <span class="trnote" data-type="corrigé" data-page="002recto" data-note="scan 002recto : « On appelle morceau de surface tout couple (A,g) »">$(A,g)$</span> où $A$ compact quarrable de $D$ et $g:A\to\mathcal{E}(\mathbb{R}^3)$ tel qu'il existe $U$ ouvert contenant $A$ et $F:U\to\mathcal{E}(\mathbb{R}^3)$ de classe $C^1$ avec $F&#95;{&#124;A}=g$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Aire d'un morceau de surface</span>

On appelle **aire** du morceau de surface $(A,g)=\Sigma$ :

$$
\operatorname{aire}(\Sigma)=\iint_A\left\|\frac{\partial g}{\partial u}\wedge\frac{\partial g}{\partial v}(u,v)\right\|dudv
$$

(norme euclidienne de $\mathbb{R}^3$).

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple : graphe $z=\varphi(u,v)$</span>

Si $g(u,v)=(u,v,\varphi(u,v))$ :

$$
\frac{\partial g}{\partial u}(u,v)=\begin{pmatrix}1\\0\\\frac{\partial\varphi}{\partial u}\end{pmatrix},\qquad \frac{\partial g}{\partial v}(u,v)=\begin{pmatrix}0\\1\\\frac{\partial\varphi}{\partial v}\end{pmatrix}
$$

d'où

$$
\operatorname{aire}(\Sigma)=\iint_A\sqrt{1+\left(\frac{\partial\varphi}{\partial u}\right)^2+\left(\frac{\partial\varphi}{\partial v}\right)^2}\,dudv
$$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple : surface de révolution</span>

Ou bien <span class="trnote" data-type="corrigé" data-page="002verso" data-note="scan 002verso : aire(Σ)=∬_A |r|√(1+f'²) dr dθ — la valeur absolue |r| avait été omise">$g(r,\theta)=(r\cos\theta,r\sin\theta,f(r))$</span>, et alors

$$
\operatorname{aire}(\Sigma)=\iint_A |r|\sqrt{1+f'(r)^2}\,drd\theta
$$

</div>

## IV. Exercices

<ol class="enonces">
<li>Calculer $I=\iiint_B\cos(x+y+z)dxdydz$, où $B=\mathcal{B}(0,1)$ (boule unité de $\mathbb{R}^3$).</li>
<li>$f_1,f_2,f_3,g_1,g_2,g_3\in\mathcal{C}([0,1];\mathbb{R})$ <span class="trnote" data-type="incertain" data-page="003recto" data-note="hypothèse en marge : « dis j » lu, sens incertain (disjointes ?)">« dis j » (disjointes ?)</span> ; $A=\big((f_i\mid g_j)\big)=\left(\int_0^1 f_i g_j\right)\in M_3(\mathbb{R})$. Montrer que $\det A=\frac{1}{3!}\iiint&#95;{[0,1]^3}F(x_1,x_2,x_3)G(x_1,x_2,x_3)dx_1dx_2dx_3$, avec $F(x_1,x_2,x_3)=\det\begin{pmatrix}f_1(x_1)&f_2(x_1)&f_3(x_1)\\f_1(x_2)&f_2(x_2)&f_3(x_2)\\f_1(x_3)&f_2(x_3)&f_3(x_3)\end{pmatrix}$, idem pour $G$.</li>
<li><span class="trnote" data-type="incertain" data-page="003recto" data-note="énoncé en marge partiellement lisible ; borne sup lue π/2 (le scan porte un « 2 » sous le π, et la formule n'est vraie qu'avec π/2)">Exercice : montrer que $\forall x\ge 0$, $\int_0^{\pi/2} e^{-x\cos t}\cos(x\sin t)dt=\frac{\pi}{2}-\int_0^x\frac{\sin t}{t}dt$</span></li>
</ol>

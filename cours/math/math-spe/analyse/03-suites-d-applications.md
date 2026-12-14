---
layout: chapitre
title: "Suites d'applications"
numero: 3
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Spé"
niveau_slug: "math-spe"
partie: "Analyse"
source: "Math/Math Spé/Analyse/03 Suites d'applications"
pages: 16
---


## I. Rappels de MPSI

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">(1) Suites doubles</span>

$(a&#95;{n,p})&#95;{p\in\mathbb{N}}$ : suite double.

$\forall (n,p)\in\mathbb{N}^2$, $u&#95;{n,p}=\frac{n}{n+p}$

Or $\forall n$, $\lim&#95;{p\to\infty}u&#95;{n,p}=0$ et $\lim_n\lim_p u&#95;{n,p}=0$

$\forall p$, $\lim&#95;{n\to\infty}u&#95;{n,p}=1$ et $\lim_p\lim_n u&#95;{n,p}=1$

</div>

<div class="bloc contre-exemple" markdown="1">
<span class="bloc-titre">(2) Limite simple de fonctions continues</span>

$\forall n\geq 1$ : $f_n:[0,1]\to\mathbb{R}$, $x\mapsto x^n$

Graphiquement, $\forall n$, $f_n$ est continue sur $[0,1]$.

$\forall x$ fixé :

$$
\lim_{n\to\infty}f_n(x)=\begin{cases}0 & \text{si }x\in[0,1[\\ 1 & \text{si }x=1\end{cases}
$$

mais

$$
f:x\mapsto\begin{cases}0 & \text{si }x<1\\ 1 & \text{si }x=1\end{cases}
$$

$ f\notin\mathcal{C}^0([0,1])$ et $f$ non continue en $1$.

</div>

<div class="bloc contre-exemple" markdown="1">
<span class="bloc-titre">(3) Limite et intégrale</span>

$$
\lim_{n\to\infty}\int_0^1 f_n(x)\,dx=\int_0^1\lim_{n\to\infty}f(x)\,dx
$$

$\forall n\geq 1$, $f_n:[0,1]\to\mathbb{R}$, <span class="trnote" data-type="inferé" data-page="001recto">$x\mapsto nx(1-x^n)$</span>

$\forall x\in[0,1]$, $\lim&#95;{n\to\infty}f_n(x)=0$

d'où $\lim&#95;{n\to\infty}\int_0^1 f_n(x)&#92;&#44;dx=$ <span class="trnote" data-type="inferé" data-page="001recto" data-note="intégrale de $nx(1-x^n)$">$\frac{n^2}{2(n+2)}\to+\infty$</span>

</div>

## II. Définitions des notions de base : Cv simple, Cv uniforme, Cv de Cauchy

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Convergence simple</span>

$E,F$ e.v.n., $A\subset E$, $(f_n)&#95;{n\geq 0}$ suite d'applications de $A$ vers $F$.

On dit que $(f_n)$ **converge simplement** (cvs) sur $A$ si $\exists f\in F^A$ tel que $\forall x\in A$, $\lim&#95;{n\to\infty}f_n(x)=f(x)$.

La fonction $f$ est appelée **limite simple** de $(f_n)$ sur $A$ (noté $f_n\xrightarrow{cvs}f$).

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Conséquence</span>

Si $f$ existe, elle est unique.

$(f_n)\xrightarrow{cvs}f$ sur $A$ si et seulement si : $\forall\varepsilon>0$, $\forall x\in A$, $\exists n_0\in\mathbb{N}$ tel que $\forall n\geq n_0$, $&#92;&#124;f_n(x)-f(x)&#92;&#124;\leq\varepsilon$

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Convergence uniforme</span>

$E,F$ e.v.n., $A\subset E$, $(f_n)&#95;{n\geq 0}$ suite d'applications de $A$ vers $F$.

On dit que $(f_n)$ **converge uniformément** (cvu, ou **convergente**) sur $A$ si $\exists f:A\to F$ telle que $\forall\varepsilon>0$, $\exists n_0\in\mathbb{N}$, $\forall x\in A$, $\forall n\geq n_0$, $&#92;&#124;f_n(x)-f(x)&#92;&#124;\leq\varepsilon$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Conséquence</span>

Si $f$ existe, elle est unique ; $f$ est la limite uniforme de $(f_n)$, et $(f_n)\xrightarrow{cvs}f$ sur $A$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Cv uniforme ⇒ cv simple</span>

Si $(f_n)\xrightarrow{cvu}f$ alors $(f_n)\xrightarrow{cvs}f$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque sur la notation</span>

La notation de <span class="trnote" data-type="corrigé" data-page="001verso" data-note="scan 001verso : « la notation de CvS est parallèle » (pas CvU)">CvS</span> est « parallèle » : CvU = « uniformisable ».

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Préciser le domaine de la CvU</span>

Lorsque l'on parle de CvU, il faut très souvent préciser le domaine sur lequel elle a lieu :

(1) une suite $(f_n):A\subset E\to F$ peut très bien être cvu <span class="trnote" data-type="incertain" data-page="001verso" data-note="scan 001verso : « cvu sur A mais pas sur D⊂A » ; mathématiquement c'est l'inverse (cvu sur A entraîne cvu sur D⊂A), l'énoncé visé est sans doute « cvu sur D⊂A mais pas sur A »">sur $A$ mais pas sur $D\subset A$</span> ;

(2) d'où la caractérisation de la CvU sur $A$ : $\forall\varepsilon>0$, $\exists n_0$, $\forall n\geq n_0$, $\sup&#95;{x\in A}&#92;&#124;f_n(x)-f(x)&#92;&#124;\leq\varepsilon$ ;

(3) en pratique, quand on demande d'étudier la CvU d'une suite $(f_n)$, on commence en général par étudier la CvS sur $A$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Caractérisation de la cvu</span>

$(f_n)&#95;{n\geq 0}$ : $f_n:A\to F$ est cvu vers $f\in F^A$ sur $A$ si et seulement si :

1) $f_n\xrightarrow{cvs}f$ sur $A$ : $\forall x\in A$, $f_n(x)\to f(x)$ ;

2) $\lim&#95;{n\to\infty}\sup&#95;{x\in A}&#92;&#124;f_n(x)-f(x)&#92;&#124;=0$

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Critère de Cauchy uniforme</span>

$(f_n)&#95;{n\geq 0}$ : $f_n:A\subset E\to F$. On dit que $(f_n)$ vérifie le **critère de Cauchy uniforme** sur $A$ si $\forall\varepsilon>0$, $\exists n_0\in\mathbb{N}$, $\forall n,m\geq n_0$, $\sup&#95;{x\in A}&#92;&#124;f_n(x)-f_m(x)&#92;&#124;\leq\varepsilon$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Cv uniforme et critère de Cauchy (F complet)</span>

$(f_n)&#95;{n\geq 0}$, $f_n\in F^A$ : si $F$ est complet, alors $(f_n)$ est cvu sur $A$ si et seulement si $(f_n)$ vérifie le critère de Cauchy uniforme sur $A$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\forall\varepsilon>0$, $\exists n_0$ tel que $\forall p,q\geq n_0$, $\forall x\in A$ : $&#92;&#124;f_p(x)-f_q(x)&#92;&#124;\leq\varepsilon$

$\forall x\in A$ : $&#92;&#124;f_p(x)-f_q(x)&#92;&#124;\leq&#92;&#124;f_p(x)-f(x)&#92;&#124;+&#92;&#124;f(x)-f_q(x)&#92;&#124;\leq\varepsilon$, i.e. $(f_n(x))&#95;n$ est une suite de Cauchy de $F$

Soit $f:x\mapsto\lim&#95;{m\to\infty}f_m(x)$

Alors $f_n(x)\to f(x)$ quand $n\to\infty$, et $\forall\varepsilon>0$, $\forall n\geq n_0$, $\forall x\in A$ : $&#92;&#124;f_n(x)-f(x)&#92;&#124;\leq\varepsilon$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Caractérisation séquentielle de la cvu vers 0</span>

$(f_n)&#95;{n\geq 0}$ : $\forall n$, $f_n\in F^A$. On suppose que $(f_n)\xrightarrow{cvs}0$.

Si $(x_n)&#95;{n\geq 0}$ <span class="trnote" data-type="incertain" data-page="002recto" data-note="la démo (m_n = sup_{x∈A}|f_n(x)|, « d'où m_n ≤ ε ») exige de lire « pour toute suite (x_n) » ; avec une seule suite (x_n) l'énoncé serait faux">est une suite d'éléments de $A$ telle que $f_n(x_n)\to0$</span>, alors $(f_n)\xrightarrow{cvu}0$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$m_n=\sup&#95;{x\in A}&#92;&#124;f_n(x)&#92;&#124;\geq0$ ; $\forall\varepsilon>0$, $\exists n_0$, $\forall n\geq n_0$ : $&#92;&#124;f_n(x_n)&#92;&#124;\leq\varepsilon$ ; d'où de même $m_n\leq\varepsilon$ pour $n\geq n_0$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Application : $f_n(x)=\frac{x\sqrt{n}}{1+nx^2}$ sur $[0,1]$</span>

$f_n:[0,1]\to\mathbb{R}$, $x\mapsto\frac{x\sqrt{n}}{1+nx^2}$ ; $(f_n)\xrightarrow{cvs}0$ sur $[0,1]$

1) cvs : $\forall x\in[0,1]$, $\lim&#95;{n\to\infty}\frac{x\sqrt{n}}{1+nx^2}=0$ ; $\lim&#95;{n\to\infty}f_n(0)=0$

2) cvu : soit $x_n=\frac{1}{\sqrt{n}}$ ; alors $f_n(x_n)=f_n(\frac{1}{\sqrt{n}})=\frac{1}{2}\not\to0$ : $(f_n)$ n'est pas cvu sur $[0,1]$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Cas où $f\in\mathcal{C}(\mathbb{R},\mathbb{R})$ : $f_n(x)=\sqrt{&#124;x&#124;+\frac{1}{n}}$</span>

$\forall n\geq1$, $f_n:\mathbb{R}\to\mathbb{R}$, $x\mapsto f_n(x)=\sqrt{&#124;x&#124;+\frac1n}$

1) cvs : $\forall x\in\mathbb{R}$, $\lim&#95;{n\to\infty}f_n(x)=\sqrt{&#124;x&#124;}=f(x)$ avec $f:x\mapsto\sqrt{&#124;x&#124;}$ ; d'où la limite simple de $(f_n)$ sur $\mathbb{R}$ est $f$

$0\leq&#92;&#124;f_n(x)-f(x)&#92;&#124;=\sqrt{&#124;x&#124;+\frac1n}-\sqrt{&#124;x&#124;}=\frac{\frac1n}{\sqrt{&#124;x&#124;+\frac1n}+\sqrt{&#124;x&#124;}}\leq\frac{1}{\sqrt{n}}$

Donc $(f_n)\xrightarrow{cvu}f$ sur $\mathbb{R}$.

Et $f$ est continue sur $\mathbb{R}$ mais non dérivable en $0$, alors que chaque $f_n$ est dérivable sur $\mathbb{R}$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">(2) $f_n:\mathbb{R}\to\mathbb{R}$, <span class="trnote" data-type="corrigé" data-page="002verso" data-note="scan 002verso : dénominateur 2x+n (et non x²+n)">$x\mapsto\frac{x}{2x+n}$</span></span>

$\forall n\geq1$, <span class="trnote" data-type="corrigé" data-page="002verso" data-note="scan 002verso : f_n : R → R₊, x ↦ x/(2x+n), étude sur R₊">$f_n:\mathbb{R}\to\mathbb{R}&#95;+$, $x\mapsto\frac{x}{2x+n}$</span>

Étude de la cvs et de la cvu de $(f_n)$ sur <span class="trnote" data-type="corrigé" data-page="002verso" data-note="scan 002verso : étude sur R₊">$\mathbb{R}&#95;+$</span>.

1) cvs : $(f_n)\xrightarrow{cvs}0$ sur <span class="trnote" data-type="corrigé" data-page="002verso" data-note="scan 002verso : cvs 0 sur R₊">$\mathbb{R}&#95;+$</span>.

2) cvu : si <span class="trnote" data-type="corrigé" data-page="002verso" data-note="scan 002verso : si x_n = n², f_n(x_n) = 1/2 ↛ 0, donc (f_n) non cvu sur R₊">$x_n=n^2$</span>, alors $f_n(x_n)=\frac{n^2}{2n^2+n}\to\frac{1}{2}\neq0$ : $(f_n)$ n'est pas cvu vers $0$ sur $\mathbb{R}&#95;+$

**La cvu dépend du domaine de définition.**

Étude sur $[0,a]$ : $\forall x\in[0,a]$, $&#124;f_n(x)&#124;\leq\frac{a}{n}\to0$ ; donc $(f_n)\xrightarrow{cvu}0$ sur tout $[0,a]$ (tout borné).

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">(3) $g_n=\frac{f_n}{1+&#124;f_n&#124;}$</span>

$f_n:A\subset E\to\mathbb{R}$, $(f_n)\xrightarrow{cvu}f$ sur $A$. On pose $g_n=\frac{f_n}{1+&#124;f_n&#124;}$ ; a-t-on $g_n\xrightarrow{cvu}g\circ f$ sur $A$ ?

$&#124;g(u)-g(v)&#124;\leq&#124;u-v&#124;$ donc $&#124;g(f_n)-g(f)&#124;\leq&#124;f_n-f&#124;$

</div>

## III. Interprétation fonctionnelle de la convergence uniforme (applications bornées, norme infinie)

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Espace des applications bornées</span>

$A\subset E$ evn, $F$ evn, $\mathcal{B}(A,F)$ evn des applications bornées de $A$ dans $F$.

On définit $\mathcal{B}(A,F)\to\mathbb{R}$, $f\mapsto&#92;&#124;f&#92;&#124;&#95;\infty=\sup&#95;{x\in A}&#92;&#124;f(x)&#92;&#124;$ : norme de la cv uniforme.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">$&#92;&#124;.&#92;&#124;&#95;\infty$ est une norme sur $\mathcal{B}(A,F)$</span>

$&#92;&#124;.&#92;&#124;&#95;\infty$ est une norme sur $\mathcal{B}(A,F)$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Cv uniforme et norme $&#92;&#124;.&#92;&#124;&#95;\infty$</span>

$(f_n)&#95;{n\geq 0}$ suite d'éléments de $\mathcal{B}(A,F)$ : alors $(f_n)\xrightarrow{cvu}f$ sur $A$ si et seulement si :

1) $f\in\mathcal{B}(A,F)$ ;

2) $&#92;&#124;f_n-f&#92;&#124;&#95;\infty\to0$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) Supposons $(f_n)$ cvu sur $A$. Alors $\exists C\in\mathbb{R}&#42;+$ tel que $\forall n\in\mathbb{N}$, $\forall x\in A$ : $&#92;&#124;f_n(x)&#92;&#124;\leq C$ ; comme $&#92;&#124;f&#92;&#124;&#95;\infty\leq&#92;&#124;f-f_n&#92;&#124;&#95;\infty+&#92;&#124;f_n&#92;&#124;&#95;\infty$, on a $f\in\mathcal{B}(A,F)$.

2) $\forall\varepsilon>0$, $\exists n_0$ tel que $\forall n\geq n_0$, $\forall x\in A$ : $&#92;&#124;f_n(x)-f(x)&#92;&#124;\leq\varepsilon$ (cvu), d'où $&#92;&#124;f_n-f&#92;&#124;&#95;\infty=\sup&#95;{x\in A}&#92;&#124;f_n(x)-f(x)&#92;&#124;\leq\varepsilon$ ; réciproquement, si $&#92;&#124;f_n-f&#92;&#124;&#95;\infty\to0$, alors $\forall\varepsilon>0$, $\exists n_0$, $\forall n\geq n_0$ : $&#92;&#124;f_n-f&#92;&#124;&#95;\infty\leq\varepsilon$, donc $\forall x\in A$, $&#92;&#124;f_n(x)-f(x)&#92;&#124;\leq\varepsilon$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Complétude de $(\mathcal{B}(A,F),&#92;&#124;.&#92;&#124;&#95;\infty)$</span>

Si $F$ est un Banach, alors $(\mathcal{B}(A,F),&#92;&#124;.&#92;&#124;&#95;\infty)$ est un Banach.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$(f_n)$ suite de Cauchy de $\mathcal{B}(A,F)$ :

$\forall\varepsilon>0$, $\exists n_0$, $\forall p,q\geq n_0$, $\forall x\in A$ : $&#92;&#124;f_p(x)-f_q(x)&#92;&#124;\leq\varepsilon$

$\forall x\in A$ : $(f_n(x))&#95;n$ est une suite de Cauchy de $F$ (complet)

$\exists f\in F^A$ tel que $\forall x\in A$, $f_n(x)\to f(x)$ quand $n\to\infty$

$\forall p\geq n_0$, $\forall x\in A$ : $&#92;&#124;f_p(x)-f(x)&#92;&#124;\leq\varepsilon$

Donc $&#92;&#124;f_p-f&#92;&#124;&#95;\infty\leq\varepsilon$ pour $p\geq n_0$

D'après la proposition précédente, $f_n\to f$ et $f\in\mathcal{B}(A,F)$.

</div>

## IV. Propriétés de la limite : continuité, interversion des limites, intégration, dérivation (Dini, Weierstrass)

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème 1 : continuité de la limite uniforme</span>

$(f_n)&#95;{n\geq 0}$ : $f_n:A\subset E\to F$. On suppose :

1) $(f_n)\xrightarrow{cvu}f$ sur $A$ vers $f\in F^A$ ;

2) $\forall n$, $f_n$ est continue en $a\in A$.

Alors $f$ est continue en $a$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Explicitons 1) : $\forall\varepsilon>0$, $\exists n_0\in\mathbb{N}$ tel que $\forall n\geq n_0$ et $\forall x\in A$ : $&#92;&#124;f_n(x)-f(x)&#92;&#124;\leq\varepsilon$

Soit $\varepsilon>0$ et $n\geq n_0$ :

$$
\Vert f(x)-f(a)\Vert\leq\Vert f(x)-f_n(x)\Vert+\Vert f_n(x)-f_n(a)\Vert+\Vert f_n(a)-f(a)\Vert
$$

$\exists U\in\mathcal{V}(a)$ tel que $\forall x\in U\cap A$ : $&#92;&#124;f_n(x)-f_n(a)&#92;&#124;\leq\varepsilon$ (car $f_n$ continue en $a$)

Donc $\forall x\in U\cap A$ : $&#92;&#124;f(x)-f(a)&#92;&#124;\leq\varepsilon$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire 1</span>

$(f_n)&#95;{n\geq 0}$ : $f_n:A\to F$. On suppose $\forall n$, $f_n\in\mathcal{C}(A,F)$ (continues sur $A$) et $(f_n)\xrightarrow{cvu}f$ ; alors $f\in\mathcal{C}(A,F)$.

La limite uniforme d'une suite d'applications continues est continue sur $A$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire 2 : cvu sur les compacts</span>

$(f_n)&#95;{n\geq 0}$ : $f_n:A\to F$. On suppose $\forall n$, $f_n\in\mathcal{C}(A,F)$ et $(f_n)\xrightarrow{cvu}f$ sur tout compact de $A$ ; alors $f$ est continue sur $A$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration du corollaire 2</span>

CvS de $(f_n)$ sur $A$. Soit $x\in A$ ; alors $&#92;&#123;x&#92;&#125;$ est compact de $A$ et on applique la condition 2) : $f_n(x)\to f(x)$ ; i.e. la limite simple de $(f_n)$ sur $A$ est $f:A\to F$, $x\mapsto f(x)=\lim&#95;{n\to\infty}f_n(x)$.

Soit $a\in A$ : $&#92;&#123;a&#92;&#125;$ est compact de $A$, $f_n$ est continue en $a$ et $(f_n)\xrightarrow{cvu}f$ sur $&#92;&#123;a&#92;&#125;$ ; d'après le théorème 1, $f$ est continue en $a$ ; donc $f$ est continue sur $A$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Application</span>

$f_n\xrightarrow[K]{cvu}f$, $K$ compact de $A$ : d'après le corollaire 1, $f$ est continue sur $K$ ; si $(f_n)\xrightarrow{cvu}f$ sur tout compact de $A$, alors $f$ est continue sur $A$.

**Le théorème de cvu est donc une condition suffisante.**

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exercice</span>

$f_n:]0,1[\to\mathbb{R}$, $x\mapsto x^n$ : pseudo-cvu sur $]0,1[$ (limite simple $f=0$, les $f_n$ étant continues).

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Interprétation fonctionnelle</span>

$\mathcal{D}(A,F)$ : espace des applications de $A$ dans $F$ ; $\mathcal{C}&#95;b(A,F)$ : cas des fonctions continues bornées de $A$ vers $F$, sous-espace de $\mathcal{D}(A,F)$ muni de la norme induite.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">$\mathcal{C}&#95;b(A,F)$ <span class="trnote" data-type="corrigé" data-page="003verso" data-note="scan 003verso : « C_b(A,F) est un fermé de D(A,F) » (la démo prouve la stabilité), pas « partie de »">fermé</span> de $\mathcal{D}(A,F)$</span>

$\mathcal{C}&#95;b(A,F)$ est un <span class="trnote" data-type="corrigé" data-page="003verso" data-note="scan 003verso : « C_b(A,F) est un fermé de D(A,F) »">fermé</span> de $\mathcal{D}(A,F)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$(f_n)&#95;{n\geq 0}$ suite convergente d'éléments de $\mathcal{C}&#95;b(A,F)$ ; donc $(f_n)$ converge dans $\mathcal{D}(A,F)$ vers $f$ et $\forall\varepsilon>0$, $\exists n_0$, $\forall n\geq n_0$, $\forall x\in A$ : $&#92;&#124;f_n(x)-f(x)&#92;&#124;\leq\varepsilon$

Comme $&#92;&#124;f&#92;&#124;&#95;\infty\leq&#92;&#124;f-f_n&#92;&#124;&#95;\infty+&#92;&#124;f_n&#92;&#124;&#95;\infty$, on a $f\in\mathcal{B}(A,F)$ ; et on montre de même que $f$ est limite uniforme sur $A$ de fonctions continues, donc $f$ continue sur $A$ ; i.e. $f\in\mathcal{C}&#95;b(A,F)$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Complétude de $\mathcal{C}&#95;b(A,F)$</span>

Si $F$ banach, alors $\mathcal{C}&#95;b(A,F)$ est un banach.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Un fermé d'un complet est complet.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Cas particulier</span>

$A$ partie compacte d'un evn $E$ : alors $\mathcal{C}(A,F)=\mathcal{C}&#95;b(A,F)$ ; en effet $\forall f\in\mathcal{C}(A,F)$, $f$ est bornée car $x\mapsto&#92;&#124;f(x)&#92;&#124;$ est continue sur un compact.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">$\mathcal{C}(A,F)$ banach pour $A$ compacte</span>

Si $F$ banach, alors $(\mathcal{C}(A,F),&#92;&#124;.&#92;&#124;&#95;\infty)$ est banach, $A$ compacte $\subset E$.

Exemplification : $A=[a,b]\subset\mathbb{R}$, $F=\mathbb{R}$ : $\mathcal{C}([a,b],\mathbb{R})$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème d'interversion des limites (hp)</span>

$A\subset E$ evn, $F$ banach, $a\in\overline{A}$, $(f_n)&#95;{n\geq 0}$ suite d'applications $A\to F$.

1) $(f_n)\xrightarrow{cvu}f$ sur $A$ ;

2) $\forall n$, $\lim&#95;{x\to a}f_n(x)=\ell_n$ existe, avec $\ell_n\in F$.

Alors :

1) $(\ell_n)$ converge vers une limite $\ell$ ;

2) $\lim&#95;{x\to a}f(x)=\ell$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) Montrons que $(\ell_n)$ est une suite de Cauchy d'éléments de $F$.

La cvu sur $A$ s'écrit : $\forall\varepsilon>0$, $\exists n_0$ tel que $\forall n\geq n_0$, $\forall x\in A$ : $&#92;&#124;f_n(x)-f(x)&#92;&#124;\leq\varepsilon$

Comme $&#92;&#124;.&#92;&#124;$ est continue, on en déduit : $\lim&#95;{x\to a}&#92;&#124;f_n(x)-f(x)&#92;&#124;=&#92;&#124;\ell_n-\ell&#92;&#124;\leq\varepsilon$

i.e. $(\ell_n)$ est de Cauchy dans $F$ (complet), donc converge vers $\ell$.

2) Soit $\varepsilon>0$. Pour $n,m\geq n_0$ et $x\in A$ :

$$
\|\ell_n-\ell_m\|\leq\|\ell_n-f_n(x)\|+\|f_n(x)-f_m(x)\|+\|f_m(x)-\ell_m\|\leq 3\varepsilon
$$

d'où $\exists U\in\mathcal{V}(a)$ tel que $\forall x\in U\cap A$ : $&#92;&#124;f(x)-\ell&#92;&#124;\leq\varepsilon$, c'est-à-dire $\ell=\lim&#95;{x\to a}f(x)$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Rappel (evn)</span>

$A\subset E$ espace vectoriel normé ; $\forall n\geq0$, $f_n:A\to F$, $(f_n)&#95;{n\geq 0}$ :

1) $(f_n)\xrightarrow{cvu}f$ sur $A$ ;

2) $\forall n$, $\lim&#95;{x\to a}f_n(x)=a_n$ ;

alors 1) $a_n\to a$ ; 2) $\lim&#95;{x\to a}f=a$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Application</span>

Cela permet d'appliquer le théorème à $E=\mathbb{K}$, $A=\mathbb{R}$, $F=\mathbb{R}$.

On retrouve le théorème de continuité lorsque $F$ est complet : pour $a\in A$, $f$ continue en $a$ donc $\lim&#95;{x\to a}f(x)=f(a)$ ; d'où

$$
\lim_n\lim_{x\to a}f_n(x)=f(a)=\lim_{x\to a}\lim_n f_n(x)
$$

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème 2 : intégration et convergence uniforme</span>

$(f_n)\in\mathcal{C}([a,b],\mathbb{R})$ (avec $\mathbb{R}$ complet). On suppose $(f_n)\xrightarrow{cvu}f$. Alors :

1) $f\in\mathcal{C}([a,b],\mathbb{R})$ ;

2) $\lim&#95;{n\to\infty}\int_a^b f_n(x)&#92;&#44;dx=\int_a^b\lim&#95;{n\to\infty}f_n(x)&#92;&#44;dx$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (condition suffisante)</span>

1) On peut montrer qu'une limite uniforme de fonctions continues est continue.

2) Pour $n\geq n_0$ :

$$
\left|\int_a^b f_n(t)\,dt-\int_a^b f(t)\,dt\right|
\leq\int_a^b |f_n(t)-f(t)|\,dt
\leq\int_a^b \|f_n-f\|_\infty\,dt
\leq\varepsilon(b-a)
$$

Donc $\forall n\geq n_0$, $\int_a^b &#124;f_n-f&#124;\leq\varepsilon(b-a)$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Cela peut être faux avec $\lim\int\neq\int\lim$ lorsque la cv n'est pas uniforme.

</div>

<div class="bloc contre-exemple" markdown="1">
<span class="bloc-titre">Contre-exemple sur $[0,1]$</span>

$f_n:[0,1]\to\mathbb{R}$, <span class="trnote" data-type="inferé" data-page="004verso">$x\mapsto nx^n$</span> :

$$
\int_0^1 f_n(x)\,dx=\frac{n}{n+1}\underset{n\to\infty}{\longrightarrow}1
$$

alors que $(f_n)\xrightarrow{cvs}0$ sur $[0,1]$ (sans cvu) et $\int_0^1\lim&#95;{n\to\infty}f_n(x)&#92;&#44;dx=0$.

</div>

<div class="bloc contre-exemple" markdown="1">
<span class="bloc-titre">Contre-exemple</span>

**Attention**, le théorème (d'interversion limite/intégrale) n'est vrai que pour des fonctions intégrables sur un segment.

Sur $\mathbb{R}&#95;+$, on considère les fonctions « chapeau » :

$$
f_n(x)=\begin{cases}
\dfrac{1}{n} & \text{si } 0\le x\le n,\\[2mm]
0 & \text{si } x\ge n+1,\\[1mm]
\text{affine sur } [n,n+1].
\end{cases}
$$

(Graphe : plateau de hauteur $\frac{1}{n}$ sur $[0,n]$, puis segment affine descendant jusqu'à $0$ en $n+1$.)

On a :
- $\forall n\ge 1,\ f_n\in\mathcal{E}(\mathbb{R}&#95;+,\mathbb{R})$ ;
- $\forall x,\ 0\le f_n(x)\le\dfrac{1}{n}$, donc $(f_n)$ converge simplement vers $0$ ;
- $\displaystyle\int_0^{+\infty}\lim&#95;{n\to\infty}f_n=0$ mais $\displaystyle\int_0^{+\infty}f_n=1+\dfrac{1}{2n}\underset{n\to\infty}{\longrightarrow}1$.

Ainsi, sur $\mathbb{R}&#95;+$ : $\lim_n\int f_n\neq\int\lim f_n$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Stm 2′</span>

Soit $(f_n)&#95;{n\ge 0}$ une suite d'applications de $[a,b]$ dans $\mathbb{R}$ telles que $f_n\in\mathcal{R}([a,b],\mathbb{R})$.

On suppose que $(f_n)\xrightarrow[\mathrm{CVU}]{}f$ sur $[a,b]$.

Alors :
1. $f\in\mathcal{R}([a,b],\mathbb{R})$ ;
2. $\displaystyle\lim&#95;{n\to\infty}\int_a^b f_n=\int_a^b\lim&#95;{n\to\infty}f_n$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $f:[a,b]\to\mathbb{R}$ bornée. Alors :

$$
f\in\mathcal{R}([a,b],\mathbb{R})\iff \forall\varepsilon>0\ \exists(x_0,\dots,x_n)\in\mathcal{S}([a,b])\ \text{t.q.}\ \sum_{i=1}^n(x_i-x_{i-1})(M_i-m_i)\le\varepsilon
$$

où $M&#95;{i}=\sup&#95;{[x&#95;{i-1},x&#95;{i}]}f$ et $m&#95;{i}=\inf&#95;{[x&#95;{i-1},x&#95;{i}]}f$. De plus : $\forall\varepsilon>0\ \exists(u,v)\in\mathcal{E}([a,b],\mathbb{R})^2$ tel que $u\le f\le v$ et $\int_a^b(v-u)\le\varepsilon$.

En particulier, si $(f_n)\xrightarrow[\mathrm{CVU}]{}f$ sur $[a,b]$ avec $f_n\in\mathcal{R}([a,b],\mathbb{R})$, alors $f\in\mathcal{R}([a,b],\mathbb{R})$.

Soit $\varepsilon>0$. On fixe une subdivision $\sigma=(x_0=a,\dots,x_n=b)\in\mathcal{S}[a,b]$ telle que $\sum&#95;{i=1}^{n}(x&#95;{i}-x&#95;{i-1})(M&#95;{i}-m&#95;{i})\le\varepsilon$, et l'on note $S(\sigma)=\sum&#95;{i=1}^{n}(x&#95;{i}-x&#95;{i-1})M&#95;{i}$ (somme de Darboux supérieure), $s(\sigma)=\sum&#95;{i=1}^{n}(x&#95;{i}-x&#95;{i-1})m&#95;{i}$ (somme de Darboux inférieure).

Soit $\alpha>0$ (que l'on prend petit). Par convergence uniforme : $\exists n_0\ \forall n\ge n_0\ \forall x\in[a,b],\ &#124;f_n(x)-f(x)&#124;\le\alpha$.

Comme $f_n\in\mathcal{R}([a,b],\mathbb{R})$, il existe une subdivision $\sigma=(x_0=a,\dots,x_n=b)$ telle que, en posant $M&#95;{i,n}=\sup&#95;{[x&#95;{i-1},x&#95;{i}]}f_n$ et $m&#95;{i,n}=\inf&#95;{[x&#95;{i-1},x&#95;{i}]}f_n$ <span class="trnote" data-type="corrigé" data-page="005recto" data-note="scan 005recto : la borne sur la somme des oscillations de f_n est ε/2 (et non 1/n)">:</span>

$$
\sum_{i=1}^n(x_i-x_{i-1})(M_{i,n}-m_{i,n})\le\frac{\varepsilon}{2}.
$$

De &#124;f(x)-f_n(x)&#124;\le\alpha pour tout $x$, on déduit $f_n(x)-\alpha\le f(x)\le f_n(x)+\alpha$, d'où $M_i\le M&#95;{i,n}+\alpha$ et $m_i\ge m&#95;{i,n}-\alpha$. Alors <span class="trnote" data-type="corrigé" data-page="005recto" data-note="scan 005recto : dans le bloc ci-dessous la borne est ε/2 + 2α(b-a) (et non 1/n + …)">:</span>

$$
\sum_{i=1}^n(x_i-x_{i-1})(M_i-m_i)\le\sum_{i=1}^n(x_i-x_{i-1})(M_{i,n}-m_{i,n}+2\alpha)\le\frac{\varepsilon}{2}+2\alpha(b-a).
$$

Donc $f\in\mathcal{R}([a,b],\mathbb{R})$. Pour l'intégrale : $\forall\varepsilon>0\ \exists n_0\ \forall n\ge n_0\ \forall x\in[a,b],\ &#124;f_n(x)-f(x)&#124;\le\varepsilon$, d'où

$$
\left|\int_a^b f-\int_a^b f_n\right|\le\int_a^b|f-f_n|\le\varepsilon(b-a),
$$

ce qui conclut.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Stm 2″</span>

Soit $E$ un $\mathbb{K}$-espace vectoriel de dimension finie ($\mathbb{K}=\mathbb{R}$ ou $\mathbb{C}$), et $(f_n)$ une suite d'applications de $[a,b]$ dans $E$ telles que :
1. $(f_n)\xrightarrow[\mathrm{CVU}]{}f$ sur $[a,b]$ ;
2. les $f_n\in\mathcal{R}([a,b],E)$.

Alors $f\in\mathcal{R}([a,b],E)$ et :

$$
\lim_{n\to\infty}\int_a^b f_n(t)\,dt=\int_a^b\lim_{n\to\infty}f_n(t)\,dt.
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (définition de l'intégrale d'une application à valeurs dans $E$)</span>

Pour définir l'intégrale d'une application $f:[a,b]\to E$ ($E$ de dimension finie sur $\mathbb{K}=\mathbb{R}$ ou $\mathbb{C}$), on se ramène aux coordonnées : <span class="trnote" data-type="illisible" data-page="005verso">…</span> les applications $\varphi\in\mathcal{E}([a,b],E)$ sont intégrables, et

$$
f\in\mathcal{R}([a,b],E)\iff\forall\varepsilon>0\ \exists\varphi\in\mathcal{E}([a,b],E)\ \text{t.q.}\ \int_a^b\|f-\varphi\|\le\varepsilon.
$$

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Thm 3</span>

Soit $(f_n)&#95;{n\ge0}$ où $f_n:[a,b]\to\mathbb{R}$, telle que :
1. $\forall n,\ f_n\in\mathcal{C}^1([a,b],\mathbb{R})$ ;
2. $\exists x_0\in[a,b]$ tel que $(f_n(x_0))$ converge ;
3. $(f_n')\xrightarrow[\mathrm{CVU}]{}\varphi$ sur $[a,b]$.

Alors :
1. $(f_n)\xrightarrow[\mathrm{CVU}]{}f$ sur $[a,b]$ ;
2. $f$ est dérivable sur $[a,b]$ et $f'=\varphi$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Rappel : si $f\in\mathcal{C}^1(I,\mathbb{R})$, $x_0\in I$, alors $\forall x\in I$ :

$$
f(x)-f(x_0)=\int_{x_0}^x f'(t)\,dt,\qquad\text{d'où}\qquad |f(x)-f(x_0)|\le\int_{x_0}^x|f'(t)|\,dt\le\int_a^b|f'(t)|\,dt.
$$

1) $(f_n(x_0))$ converge vers $\ell\in\mathbb{R}$. Pour $x\in[a,b]$ :
$$
f_n(x)=f_n(x_0)+\int_{x_0}^x f_n'(t)\,dt,
$$
donc, par interversion limite/intégrale (Stm 2′) appliquée à $(f_n')$ :
$$
\lim_{n\to\infty}f_n(x)=\lim_{n\to\infty}f_n(x_0)+\int_{x_0}^{x}\varphi(t)\,dt=\ell+\int_{x_0}^{x}\varphi(t)\,dt.
$$
Ainsi $(f_n(x))$ converge simplement vers $f(x):=\ell+\int&#95;{x_0}^{x}\varphi(t)&#92;&#44;dt$ pour tout $x\in[a,b]$.

2) D'après le théorème d'interversion précédent, $\varphi$ est continue ; par suite $f$ est une primitive de $\varphi$ :
$$
f(x)=\ell+\int_{x_0}^x\varphi(t)\,dt,
$$
et comme $x\mapsto\int&#95;{x_0}^x\varphi(t)&#92;&#44;dt\in\mathcal{C}^1$ avec $\left(\int&#95;{x_0}^x\varphi\right)'=\varphi(x)$, on a : $f$ est dérivable sur $[a,b]$ et $f'=\varphi\in\mathcal{E}([a,b],\mathbb{R})$, i.e. $f\in\mathcal{C}^1([a,b],\mathbb{R})$ et $f'=\varphi$.

Il reste à montrer la CVU de $(f_n)$ vers $f$. Pour $x\in[a,b]$ :
$$
|f_n(x)-f(x)|\le|f_n(x_0)-f(x_0)|+\left|\int_{x_0}^x\bigl(f_n'(t)-\varphi(t)\bigr)\,dt\right|\le|f_n(x_0)-f(x_0)|+\|f_n'-\varphi\|_\infty(b-a).
$$
Soit $\varepsilon>0$ : comme $(f_n(x_0))$ converge et $(f_n')$ CVU, $\exists n_0\ \forall n\ge n_0,\ &#124;f_n(x_0)-f(x_0)&#124;\le\varepsilon$ et $\forall t\in[a,b],\ &#124;f_n'(t)-\varphi(t)&#124;\le\varepsilon$. Alors $\forall n\ge n_0\ \forall x\in[a,b],\ &#124;f_n(x)-f(x)&#124;\le\varepsilon$, ce qui conclut.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Suite : on choisit $n\ge\max(n_0,n_1)$ (indépendance de $n$ par rapport à $x$).

Rappel : supposons à chaque fois l'énoncé <span class="trnote" data-type="illisible" data-page="006recto">…</span> continu.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Thm 3′</span>

Soit $E$ un $\mathbb{K}$-evn de dimension finie et $(f_n)$ une suite d'applications de $[a,b]$ dans $E$ telles que :
1. $\forall n,\ f_n\in\mathcal{C}^1([a,b],E)$ ;
2. $\exists x_0\in[a,b]$ tel que $(f_n(x_0))$ converge ;
3. $(f_n')\xrightarrow[\mathrm{CVU}]{}\varphi$ sur $[a,b]$.

Alors :
1. $(f_n)\xrightarrow[\mathrm{CVU}]{}f$ sur $[a,b]$ ;
2. $f$ est dérivable sur $[a,b]$ et $f'=\varphi$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

On a encore $f_n(x)-f_n(x_0)=\int&#95;{x_0}^{x} f_n'(t)&#92;&#44;dt$ et $\left&#92;&#124;\int&#95;{x_0}^{x} f'(t)&#92;&#44;dt\right&#92;&#124;\le\int&#95;{x_0}^{x}&#92;&#124;f'(t)&#92;&#124;&#92;&#44;dt$ ; on raisonne avec une composante (dans une base de $E$).

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Thm 3″ (hp)</span>

Soit $I$ un intervalle de $\mathbb{R}$ (non vide), non réduit à un point, $E$ un evn complet (Banach), et $(f_n)&#95;{n\ge0}$ une suite d'applications de $I$ dans $E$ telles que :
1. $\forall n,\ f_n$ dérivable sur $I$ ;
2. $\exists x_0\in I$ tel que $(f_n(x_0))$ converge ;
3. $(f_n')\xrightarrow[\mathrm{CVU}]{}\varphi$ sur toute partie bornée de $I$.

Alors :
1. $(f_n)$ CVS vers $f$ sur $I$ ;
2. $(f_n)$ CVU vers $f$ sur toute partie bornée de $I$ ;
3. $f$ est dérivable sur $I$ et $f'=\varphi$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (par idée)</span>

Par le théorème des accroissements finis, on montre que $(f_n)$ est de Cauchy uniforme sur $I$ : $\exists n_0$ tel que $&#92;&#124;f_n-f_m&#92;&#124;&#95;\infty\le\varepsilon$…

On applique l'inégalité des accroissements finis à $f_n-f_m$ :
$$
\|f_n(x)-f_m(x)-(f_n(x_0)-f_m(x_0))\|\le\varepsilon|x-x_0|,
$$
d'où $&#92;&#124;f_n(x)-f_m(x)&#92;&#124;\le&#92;&#124;f_n(x_0)-f_m(x_0)&#92;&#124;+\varepsilon&#124;x-x_0&#124;$.

Donc $(f_n)$ est une suite de Cauchy de $E$, complet : elle converge uniformément sur toute partie bornée de $I$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite et fin)</span>

Sur une partie bornée $A$ de $I$ : $\exists M$ tel que $\forall x\in A,\ &#124;x-x_0&#124;\le M$.

La relation précédente donne alors, pour $n,m$ assez grands :
$$
\forall x\in I,\quad \|f_n(x)-f_m(x)\|\le\|f_n(x_0)-f_m(x_0)\|+\varepsilon|x-x_0|\le\varepsilon+\varepsilon M.
$$

$(f_n)$ est donc une suite de Cauchy uniforme sur $A$ ; comme $E$ est complet, $(f_n)$ CVU sur $A$ (caractérisation de Cauchy de la convergence uniforme).

Il reste à montrer que $f$ est dérivable sur $I$ et que $f'=\varphi$.

On introduit
$$
\varphi_n(x)=\begin{cases}\dfrac{f_n(x)-f_n(x_0)}{x-x_0} & \text{si } x\neq x_0,\\[2mm] f_n'(x_0) & \text{si } x=x_0,\end{cases}
$$
et l'on a la formule
$$
(t,s)\longmapsto\begin{cases}\dfrac{f(t)-f(s)}{t-s} & \text{si } t\neq s,\\[2mm] f'(s) & \text{si } t=s.\end{cases}
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

- ✗ <span class="trnote" data-type="illisible" data-page="006verso">…</span> : $f_n(t)\to\varphi(t)$ (propriété des limites).
- ✗ $f_n$ continue, $f_n$ dérivable et continue, et $t\mapsto\dfrac{1}{1-t^2}$ <span class="trnote" data-type="illisible" data-page="006verso">…</span>

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (fin)</span>

$\forall n,\ \varphi_n\in\mathcal{C}^1(I,E)$.

Soit $\varepsilon>0$. Par CVU de $(f_n')$ sur les parties bornées : $\exists n_0\ \forall n\ge n_0\ \forall t\in I,\ &#92;&#124;f_n'(t)-\varphi(t)&#92;&#124;\le\varepsilon$.

En appliquant l'inégalité des accroissements finis à $f_n-f_m$ entre $s$ et $t$ :
$$
\forall t\in I,\quad \|f_n(t)-f_m(t)-(f_n(s)-f_m(s))\|\le\varepsilon|t-s|.
$$

En intégrant cette relation entre $s$ et $t$ <span class="trnote" data-type="illisible" data-page="006verso">…</span> :
$$
\|f_n(s)-f_m(s)\|\le\varepsilon.
$$
I.e. $\forall\varepsilon>0\ \exists n_0\ \forall n\ge n_0\ \forall t\in I,\ &#92;&#124;\varphi_n(t)-\varphi_m(t)&#92;&#124;\le\varepsilon$ : $(\varphi_n)$ est une suite de Cauchy uniforme sur $I$ ; comme $E$ est complet, $\varphi_n$ CVU vers $\varphi$, et $\varphi$ est continue sur $I$ :
$$
\lim_{t\to s}\varphi(t)=\varphi(s).
$$
Donc $f$ est dérivable sur $I$ et $f'=\varphi$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Thm (1) d'Dini</span>

Soit $(f_n)&#95;{n\ge0}$ une suite d'applications de $[a,b]$ dans $\mathbb{R}$ telle que :
1. $\forall n,\ f_n$ continue sur $[a,b]$ ;
2. $(f_n)\xrightarrow[\mathrm{CVS}]{}f$ sur $[a,b]$, avec $f$ continue ;
3. $(f_n)$ est monotone (par ex. $\forall n,\ f_n\ge f&#95;{n+1}$).

Alors $(f_n)\xrightarrow[\mathrm{CVU}]{}f$ sur $[a,b]$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Posons $g_n=f_n-f$. Par convergence simple, $\forall x\in[a,b],\ g_n(x)\to0$.

Montrons que $(g_n)$ converge uniformément vers $0$, c'est-à-dire : $\forall\varepsilon>0\ \exists n_0\ \forall n\ge n_0\ \forall x,\ &#124;g_n(x)&#124;\le\varepsilon$.

La convergence uniforme de $g_n$ vers $0$ revient à dire que, pour $\varepsilon>0$ fixé, les ensembles
$$
A_n=\{x\in[a,b]\mid g_n(x)\ge\varepsilon\}
$$
vérifient : $\exists n_0\ \forall n\ge n_0,\ A_n=\varnothing$.

Raisonnons par l'absurde : supposons $\forall n,\ A_n\neq\varnothing$.
1. les $A_n\subset[a,b]$ sont emboîtés : supposons $\forall n,\ A_n\supset A&#95;{n+1}$ ;
2. $A_n$ est fermé (car $g_n$ est continue) ;
3. les $A_n$ sont des fermés emboîtés d'un compact, non vides, donc $\bigcap_n A_n\neq\varnothing$.

C'est-à-dire : $\exists x\in[a,b]$ tel que $\forall n,\ g_n(x)\ge\varepsilon$, i.e. $0\ge\varepsilon$ : absurde.

Donc $\forall x\in[a,b],\ g_n(x)\le\varepsilon$ pour $n\ge n_0$ : $(g_n)$ CVU vers $0$, i.e. $(f_n)$ CVU vers $f$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Thm (2) de Weierstrass (hp)</span>

Soit $f\in\mathcal{C}([a,b],\mathbb{R})$. Alors $\forall\varepsilon>0\ \exists P\in\mathbb{R}[X]\ \forall x\in[a,b],\ &#124;f(x)-P(x)&#124;\le\varepsilon$.

Autrement dit : l'ensemble des fonctions polynomiales sur $[a,b]$ est dense dans $\mathcal{C}([a,b],\mathbb{R})$ (pour la norme $&#92;&#124;\cdot&#92;&#124;&#95;\infty$).

Si $f\in\mathcal{C}([a,b],\mathbb{R})$, il existe donc une suite $(P_n)$ de polynômes telle que $(P_n)\xrightarrow[\mathrm{CVU}]{}f$ sur $[a,b]$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (par « convolution », en 3 étapes)</span>

**1ère étape** : $a=0$, $b=1$, et $f(0)=f(1)=0$.

On prolonge alors $f$ à $\mathbb{R}$ tout entier (par $0$ hors de $[0,1]$) ; la prolongée, encore notée $f$, est continue sur $\mathbb{R}$, donc uniformément continue sur $\mathbb{R}$. Alors, pour $&#124;x-y&#124;$ assez petit :
1. $x\ge y\ge 0$ : <span class="trnote" data-type="illisible" data-page="007recto">…</span>
2. $x\le y\le 0$ : <span class="trnote" data-type="illisible" data-page="007recto">…</span>
3. $x\le 0\le y$ : $f(x)=f(0)$ et $f(y)=f(0)$ <span class="trnote" data-type="illisible" data-page="007recto">…</span>
4. $0\le x\le y\le 1$ : $f(x)-f(y)=f(x)-f(0)+f(0)-f(y)$, d'où $&#124;f(x)-f(y)&#124;\le\varepsilon$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite)</span>

3) ou 4) : $\forall(x,y),\ &#124;f(x)-f(y)&#124;\le&#124;f(x)-f(0)&#124;+&#124;f(0)-f(y)&#124;\le\varepsilon$.

On introduit
$$
Q_n(x)=\frac{1}{C_n}(1-x^2)^n\quad\text{où}\quad C_n=\int_{-1}^1(1-t^2)^n\,dt=2\int_0^1(1-t^2)^n\,dt.
$$

1. Montrons que : $\forall x\in[-1,1],\ 0\le Q_n(x)\le\frac{1}{C_n}$ et $\int&#95;{-1}^1 Q_n(t)&#92;&#44;dt=1$.
2. $\forall\delta\in]0,1[$, $(Q_n)$ CVU vers $0$ sur $[-1,-\delta]\cup[\delta,1]$.
3. On pose $P_n(x)=\int&#95;{-1}^1 f(x+t)Q_n(t)&#92;&#44;dt$. Montrons que $P_n$ est un polynôme (c'est « la convolée » de $f$ et de $Q_n$).
4. Montrons que $(P_n)$ CVU vers $f$ sur $[0,1]$.

**Comment minorer $C_n$ ?** On a $C_n=2\int_0^1(1-t^2)^n&#92;&#44;dt$. Par l'inégalité de Bernoulli, $(1-t^2)^n\ge 1-nt^2$ (graphe au brouillon : $(1-t^2)^n$ au-dessus de $1-nt^2$ sur $[0,\frac{1}{\sqrt n}]$). En effet, par récurrence :
$$
(1-t^2)^{n+1}=(1-t^2)^n(1-t^2)\ge(1-nt^2)(1-t^2)=1-t^2-nt^2+nt^4\ge 1-(n+1)t^2+nt^4\ge 1-(n+1)t^2.
$$
Donc, comme $1-nt^2\ge0$ sur $[0,\frac{1}{\sqrt n}]$ :
$$
C_n\ge 2\int_0^{1/\sqrt n}(1-nt^2)\,dt=2\left[t-\frac{nt^3}{3}\right]_0^{1/\sqrt n}=2\left(\frac{1}{\sqrt n}-\frac{1}{3\sqrt n}\right)=\frac{4}{3\sqrt n},
$$
d'où $\dfrac{1}{C_n}\le\dfrac{3}{4}\sqrt n\le\sqrt n$.

Si $&#124;x&#124;\ge\delta$ : $0\le Q_n(x)\le\sqrt n&#92;&#44;(1-\delta^2)^n$.

$P_n(x)$ est bien définie : $\forall x\in[0,1]$,
$$
\int_{-1}^1 f(x+t)Q_n(t)\,dt=\int_{-x}^{1-x}f(u)Q_n(u-x)\,du
$$
et, en prolongeant $f$ par $0$ hors de $[0,1]$ :
$$
P_n(x)=\int_0^1 f(u)Q_n(u-x)\,du.
$$
Or (formule de Taylor pour le polynôme $Q_n$) :
$$
Q_n(u-x)=\frac{1}{C_n}\sum_{k=0}^{2n}\frac{Q_n^{(k)}(-x)}{k!}\,u^k,
$$
donc
$$
P_n(x)=\sum_{k=0}^{2n}\frac{Q_n^{(k)}(-x)}{k!\,C_n}\int_0^1 f(u)u^k\,du,
$$
si bien que $\forall x,\ P_n(x)$ est un polynôme en $x$ (de degré $\le 2n$).

Enfin, $\forall x\in[0,1]$ :
$$
P_n(x)-f(x)=\int_{-1}^1\bigl(f(x+t)-f(x)\bigr)Q_n(t)\,dt.
$$

$f$ est uniformément continue sur $\mathbb{R}$ : $\forall\varepsilon>0\ \exists\delta\in]0,1[\ \forall u,v\in\mathbb{R},\ &#124;u-v&#124;\le\delta\Rightarrow&#124;f(u)-f(v)&#124;\le\varepsilon$.

Alors :
$$
\int_\delta^1|f(x+t)-f(x)|Q_n(t)\,dt\le\varepsilon\int_\delta^1 Q_n(t)\,dt\le\varepsilon\int_{-1}^1 Q_n(t)\,dt=\varepsilon.
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (fin)</span>

Pour les parties extérieures, avec $M=\sup&#95;{\mathbb{R}}&#124;f&#124;$ :
$$
\int_{-1}^{-\delta}|f(x+t)-f(x)|Q_n(t)\,dt+\int_\delta^1|f(x+t)-f(x)|Q_n(t)\,dt\le 2M\left(\int_{-1}^{-\delta}Q_n+\int_\delta^1 Q_n\right)
$$
$$
\le 2M\,\sqrt n(1-\delta^2)^n\,(1-\delta+1+\delta)\le 4M\sqrt n(1-\delta^2)^n\underset{n\to\infty}{\longrightarrow}0.
$$

Donc : $\forall\varepsilon>0\ \exists n_0\ \forall n\ge n_0,\ \sqrt n(1-\delta^2)^n\le\varepsilon$, d'où
$$
\forall\varepsilon>0\ \exists n_0\ \forall n\ge n_0\ \forall x\in[0,1],\quad |P_n(x)-f(x)|\le\varepsilon.
$$
Ainsi $(P_n)$ CVU vers $f$ sur $[0,1]$.

**1er lemme** : $a=0$, $b=1$, $f(0),f(1)$ quelconques. On pose
$$
g(x)=f(x)-f(0)-x\bigl(f(1)-f(0)\bigr),
$$
d'où $g(0)=g(1)=0$. D'après ce qui précède, $\forall\varepsilon>0\ \exists P\in\mathbb{R}[X],\ &#92;&#124;g-P&#92;&#124;&#95;\infty\le\varepsilon$. Or $f=g+A$ où $A:x\mapsto f(0)+x(f(1)-f(0))$ est un polynôme, donc $&#92;&#124;f-(P+A)&#92;&#124;&#95;\infty\le\varepsilon$.

**2ème lemme** : pour passer de $[a,b]$ à $[0,1]$, on pose $p:[0,1]\to[a,b],\ t\mapsto(b-a)t+a$, et $g=f\circ p$.

</div>


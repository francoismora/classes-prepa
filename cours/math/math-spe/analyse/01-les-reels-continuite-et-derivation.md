---
layout: chapitre
title: "Les réels, continuité et dérivation"
numero: 1
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Spé"
niveau_slug: "math-spe"
partie: "Analyse"
source: "Math/Math Spé/Analyse/01 Les réels, continuité et dérivation"
pages: 76
---


## I. Théorème fondamental sur ℝ

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$\mathbb{R}$ est un corps commutatif totalement ordonné, archimédien complet (toute suite de $\mathbb{R}^{\mathbb{N}}$ de Cauchy est convergente).

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

Si $K$ est un corps commutatif totalement ordonné, archimédien, complet, alors $K$ est isomorphe à $\mathbb{R}$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Conséquence</span>

$\mathbb{Q}$ est dense dans $\mathbb{R}$, i.e. $\forall (x,y)\in\mathbb{R}^{2},\ x<y,\ \exists q\in\mathbb{Q}$ / $x<q<y$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$y-x>0$, $\exists n\geq 1$, $n\in\mathbb{N}$ / $n(y-x)\geq 1$ ($\mathbb{R}$ archimédien) ; $m=E(ny)$ ($x<m/n<y$) ;

$m\leq ny<m+1$ ; $m/n\leq y<m/n+1/n$ ; $n(y-x)\geq 1$, $ny-1\geq nx$, $x\leq y-1/n$, $x<m/n$ ; $x<m/n\leq y$.

(si on applique ceci à $x$, $y'$ avec $y'=y-(y-x)/2$, on obtient $x<m'/n'\leq y'<y$… d'où $\exists q\in\mathbb{Q}$ / $x<q<y$)

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Proposition</span>

$\mathbb{R}\setminus\mathbb{Q}$ est dense dans $\mathbb{R}$ : $\forall (x,y)\in\mathbb{R}^{2},\ x<y,\ \exists r\in\mathbb{R}\setminus\mathbb{Q}$ / $x<r<y$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$x<y$, $\exists m/n\in\mathbb{Q}$ ($n>0$) / $x<m/n<y$ ;

$\sqrt{2}\notin\mathbb{Q}$ car si $\sqrt{2}=p/q$ (fraction irréductible), $p^{2}=2q^{2}$ ; $2\mid p^{2}\Rightarrow 2\mid p$, $p=2\alpha$ ; $4\alpha^{2}=2q^{2}$, $2\alpha^{2}=q^{2}$, $2\mid q^{2}$, $2\mid q$ <span class="trnote" data-type="inferé" data-page="001recto" data-note="fin de l'argument">: absurde, contradiction avec l'irréductibilité de $p/q$</span> ;

$\exists k\in\mathbb{N}^{&#42;}$ / $\sqrt{2}/k<y-m/n$ ($\mathbb{R}$ archimédien) ;

$x<m/n<m/n+\sqrt{2}/k<y$ ;

et $m/n+\sqrt{2}/k\notin\mathbb{Q}$.

</div>

## II. Propriétés liées à l'ordre

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$(A,B)$ deux sous-ensembles de $\mathbb{R}$ sont dits **adjacents** ssi :

1/ $\forall (a,b)\in A\times B,\ a\leq b$ ;

2/ $\forall \varepsilon>0,\ \exists (a,b)\in A\times B$ / $b-a\leq\varepsilon$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$(A,B)$ couple d'ensembles adjacents, alors : $\exists! c\in\mathbb{R}$ / $\forall (a,b)\in A\times B,\ a\leq c\leq b$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\varepsilon&#95;n=1/n$ ($n\geq 1$), $\exists (a&#95;n,b&#95;n)\in A\times B$ / $b&#95;n-a&#95;n\leq 1/n$ ;

$\forall (n,p)\in\mathbb{N}^{&#42;2},\ a&#95;n\leq b&#95;p$ ;

$b&#95;n-b&#95;p\leq b&#95;n-a&#95;n\leq 1/n$ ; $b&#95;p-b&#95;n\leq b&#95;p-a&#95;p\leq 1/p$ ; $&#124;b&#95;p-b&#95;n&#124;\leq\max(1/p,1/n)$ ;

d'où $(b&#95;n)$ suite de Cauchy, $\exists c\in\mathbb{R}$ / $(b&#95;n)$ converge vers $c$ ;

$a&#95;n-c=(a&#95;n-b&#95;n)+(b&#95;n-c)\to 0+0$ donc $(a&#95;n)\to c$.

lemme : $(u&#95;n)$ converge vers $\lambda$, $\forall n,\ u&#95;n\leq A$, alors $\lambda\leq A$.

Conséquence : $\forall (n,p),\ a&#95;n\leq b&#95;p$ ; $n$ fixé, $p\to+\infty$ : $a&#95;n\leq c$ ; $p$ fixé, $n\to+\infty$ : $c\leq b&#95;p$ ; $\forall n,p,\ a&#95;n\leq c\leq b&#95;p$ ;

on a : $&#92;&#123;$ $\forall a\in A,\ a\leq b&#95;n\Rightarrow a\leq c$ ; $\forall n\in\mathbb{N}$ $&#92;&#125;$ i.e. pour $b\in B$ : $a&#95;n\leq b\Rightarrow c\leq b$ ;

$\exists c\in\mathbb{R}$ / $\forall (a,b)\in A\times B,\ a\leq c\leq b$.

unicité : soit $c'$ tel que $\forall (a,b)\in A\times B,\ a\leq c'\leq c\leq b$ ; $\forall (a,b),\ b-a\geq c'-c$ ; d'où d'après 2/, $\forall\varepsilon>0,\ c'-c\leq\varepsilon$ ; donc $c'=c$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

**Attention** : ce théorème permet d'obtenir des valeurs approchées de $c$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème de la borne supérieure</span>

Toute partie majorée non vide de $\mathbb{R}$ admet une borne supérieure.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$A\neq\emptyset$, majorée ; $B=$ ensemble des majorants, $B\neq\emptyset$ ; on va montrer que $(A,B)$ est un couple d'ensembles adjacents ;

on se donne $\varepsilon>0$ ; comme $B\neq\emptyset$, il existe $b&#95;0\in B$ ;

$I=&#92;&#123;n\in\mathbb{N}$ / $b&#95;0-n\varepsilon\in B&#92;&#125;$ ; $I\neq\emptyset$ ;

$I$ est-il majoré ? soit $a\in A$ ; $\forall n\in I,\ a\leq b&#95;0-n\varepsilon\Rightarrow n\leq(b&#95;0-a)/\varepsilon$ ;

$I$ majoré, $n&#95;0=\max I$, $b&#95;0-n&#95;0\varepsilon\in B$ et $b&#95;0-(n&#95;0+1)\varepsilon\notin B$, donc $\exists a\in A$ / $b&#95;0-(n&#95;0+1)\varepsilon\leq a$ ;

$(b&#95;0-n&#95;0\varepsilon)-a\leq\varepsilon$ ; $\in B$ / $\in A$ ;

$(A,B)$ couple d'ensembles adjacents ; donc $\exists! c\in\mathbb{R}$ / $\forall (a,b)\in A\times B,\ a\leq c\leq b$ ;

$c$ majore $A$, $c\in B$, $c=$ plus petit élément de $B$, car sinon $a\leq c'<c\leq b$ et $b-a\geq c'-c>0$ ce qui contredit $(A,B)$ adjacents ;

i.e. $c=\sup A$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Conséquence</span>

Toute partie minorée non vide de $\mathbb{R}$ admet une borne inférieure ($-A$ majorée non vide, $\exists c\in\mathbb{R}$ / $c=\sup(-A)$, $-c=\inf(A)$).

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$A$ majorée non vide, $(m=\sup A)$ ssi $&#92;&#123;$ $\forall a\in A,\ m\geq a$ (1) ; $\forall\varepsilon>0,\ \exists a\in A$ / $m-\varepsilon<a\leq m$ (2) $&#92;&#125;$ ;

si $m\in A$, $m=\max A$ ;

$(m=\sup A)\Leftrightarrow$ { 1/ $\forall a\in A,\ a\leq m$ ; 2/ $\forall r\in\mathbb{R}$ / $r<m,\ \exists a\in A$ / $r<a\leq m$ } ;

$(\mu=\inf A)\Leftrightarrow$ { 1/ $\forall a\in A,\ a\geq\mu$ ; 2/ $\forall\varepsilon>0,\ \exists a\in A$ / $\mu\leq a<\mu+\varepsilon$ }.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème de la limite monotone pour les suites</span>

Toute suite croissante majorée (resp. décroissante minorée) converge vers la borne sup (resp. inf) de l'ensemble des termes de la suite.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$(a&#95;n),(b&#95;n)$ suites **adjacentes** : 1/ $(a&#95;n)$ croissante, $(b&#95;n)$ décroissante ; 2/ $(b&#95;n-a&#95;n)\to 0$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (suites adjacentes)</span>

$(a&#95;n),(b&#95;n)$ deux suites adjacentes, alors $(a&#95;n)$ et $(b&#95;n)$ convergent vers une limite commune $c$, et $\forall n,\ a&#95;n\leq c\leq b&#95;n$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$A=&#92;&#123;a&#95;n$ / $n\in\mathbb{N}&#92;&#125;$, $B=&#92;&#123;b&#95;n$ / $n\in\mathbb{N}&#92;&#125;$ ;

si $\exists n&#95;0,p&#95;0$ / $a&#95;{n&#95;0}>b&#95;{p&#95;0}$ ; $\forall n\geq\max(n&#95;0,p&#95;0),\ a&#95;n\geq a&#95;{n&#95;0}>b&#95;{p&#95;0}\geq b&#95;n$ ;

d'où $&#124;b&#95;n-a&#95;n&#124;\geq&#124;b&#95;{p&#95;0}-a&#95;{n&#95;0}&#124;>0$ absurde car $(b&#95;n-a&#95;n)\to 0$ ;

d'où $\forall n,p,\ a&#95;n\leq b&#95;p$ ;

d'où $(a&#95;n),(b&#95;n)$ convergent (car elles sont croissante majorée, décroissante minorée) ;

$(a&#95;n)\to a$, $(b&#95;n)\to b$ ;

lemme : $(u&#95;n+u'&#95;n)$ converge vers $(a+a')$ si $(u&#95;n)$ converge vers $a$ et $(u'&#95;n)$ converge vers $a'$ ;

donc ici, $b-a=0$, $a=b=c$ ;

$\forall n,p,\ a&#95;n\leq b&#95;p$ ($p\to+\infty$, $n$ fixé) $a&#95;n\leq c$ ; $b&#95;p\geq c$ ($n\to+\infty$, $p$ fixé) ;

d'où : $\forall n,\ b&#95;n\geq c\geq a&#95;n$.

</div>

## III. Topologie de ℝ

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

On appelle **intervalle** de $\mathbb{R}$ l'un des 9 sous-ensembles de $\mathbb{R}$ :

1/ $]-\infty,+\infty[=\mathbb{R}$ ; 4/ $]-\infty,b[$ ; 7/ $]a,b[$ — $(a,b)\in\mathbb{R}^{2}$ ;

2/ $]a,+\infty[$ ; 5/ $]-\infty,b]$ ; 8/ $[a,b[$ ;

3/ $[a,+\infty[$ ; 6/ $]a,b]$ ; 9/ $[a,b]$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$A\subset\mathbb{R}$ est un intervalle ssi $\forall (x,y)\in A^{2}$ / $x<y$, $[x,y]\subset A$.

</div>

On définit sur $\mathbb{R}$ la norme $\lvert\cdot\rvert$ (valeur absolue) par : $\forall x\in\mathbb{R}$, $\lvert x\rvert=\max(x,-x)$ ; $d$, distance associée à $\lvert\cdot\rvert$ : $d(x,y)=\lvert x-y\rvert$.

Topologie de $\mathbb{R}$ associée à $d$.

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$A\subset\mathbb{R}$, $A$ ouvert ssi $\forall x\in A,\ \exists\rho>0$ / $]x-\rho,x+\rho[\subset A$ ;

tout ouvert de $\mathbb{R}$ est réunion d'intervalles ouverts.

</div>

Topologie de l'ordre : $E$ ensemble totalement ordonné ; intervalles ouverts : $]a,b[$, $\emptyset$, $E$, $]-\infty,a[$, $]b,+\infty[$ ; $]a,+\infty[=&#92;&#123;x\in E$ / $a\leq x,\ x\neq a&#92;&#125;$ ; <span class="trnote" data-type="corrigé" data-page="005recto" data-note="intervalle ouvert lu sur le scan : ]-∞,b[ (et non ]-∞,b])">$]-\infty,b[=&#92;&#123;x\in E$ / $x\leq b,\ x\neq b&#92;&#125;$</span>.

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$\mathcal{J}$ = famille des intervalles ouverts de $E$ ; $\mathcal{T}$ = ensemble des réunions d'éléments de $\mathcal{J}$ ; $\mathcal{T}\subset\mathcal{P}(E)$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$\mathcal{T}$ est une topologie sur $E$ (topologie de l'ordre).

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

on a : $\mathcal{T}=\mathcal{O}&#95;d$, la topologie de l'ordre coïncide avec celle associée à $d$ pour $\mathbb{R}$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Conséquence</span>

$[a,b]$ est un compact de $\mathbb{R}$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème de Bolzano-Weierstrass</span>

Toute partie infinie bornée de $\mathbb{R}$ admet au moins un point d'accumulation.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Rappel</span>

$A\subset\mathbb{R}$, $a\in\mathbb{R}$ point d'accumulation de $A$ ssi $\forall V\in\mathcal{V}(a),\ (V\setminus&#92;&#123;a&#92;&#125;)\cap A\neq\emptyset$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$A\subset\mathbb{R}$, bornée, $A\subset[a,b]$. Supposons que $A$ n'admette pas de point d'accumulation, et montrons que $A$ est finie.

$\forall x\in[a,b]$, $x$ n'est pas point d'accumulation de $A$, $\exists V\in\mathcal{V}(x)$ / $(V\setminus&#92;&#123;x&#92;&#125;)\cap A=\emptyset$ et tel que $V&#95;x$ ouvert.

$(V&#95;x)&#95;{x\in[a,b]}$ recouvrement ouvert de $[a,b]$ compact ; $\exists &#92;&#123;x&#95;1,\dots,x&#95;p&#92;&#125;\subset[a,b]$ / $[a,b]\subset\bigcup&#95;{i=1}^{p}V&#95;{x&#95;i}$ ;

$A\cap[a,b]=A=\bigcup&#95;{i=1}^{p}(V&#95;{x&#95;i}\cap A)$, card $\leq p$ ;

donc card $A\leq p$ … $A$ finie ;

donc par contraposée, toute partie infinie bornée de $\mathbb{R}$ admet au moins un point d'accumulation.

</div>

## IV. Sous-groupes additifs de ℝ

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Proposition</span>

$\forall a\in\mathbb{R}$, $a\mathbb{Z}$ est un sous-groupe additif de $\mathbb{R}$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

On dit qu'un sous-groupe additif $G$ de $\mathbb{R}$ est **discret** ssi $\exists a\in\mathbb{R},\ G=a\mathbb{Z}$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

Tout sous-groupe additif de $\mathbb{R}$ est dense ou discret.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $G$ sous-groupe additif de $\mathbb{R}$.

- si $G=&#92;&#123;0&#92;&#125;$, $G=0\mathbb{Z}$ donc $G$ discret.
- si $G\neq&#92;&#123;0&#92;&#125;$, $\exists x\in G$ / $x\neq 0$, $&#92;&#123;x,-x&#92;&#125;\subset G$, $x>0$ ou $(-x)>0$ ; donc $G\cap\mathbb{R}^{+&#42;}\neq\emptyset$, c'est une partie minorée par 0, non vide de $\mathbb{R}$, donc $\exists a\in\mathbb{R}$ / $a=\inf(G\cap\mathbb{R}^{+&#42;})$, $a\geq 0$.
  - **cas $a>0$** : montrons que $G=a\mathbb{Z}$. D'après la caractérisation de la borne inf, (i) $\exists x\in G$ / $a\leq x<2a$ ; si $a<x$, $\exists x'\in G$ / $a\leq x'<x<2a$ ; $0<x-x'<a$ ; $x-x'\in G\cap\mathbb{R}^{+&#42;}$ or $a=\inf(G\cap\mathbb{R}^{+&#42;})$ absurde donc $x=a$ ; donc $a\in G$ ; $a=\min(G\cap\mathbb{R}^{+&#42;})$. $G$ est un sous-groupe additif, donc $a\mathbb{Z}\subset G$. (ii) soit $x\in G\setminus&#92;&#123;0&#92;&#125;$, $n=E(x/a)$ ; $n\leq x/a<n+1$ ; $na\leq x<na+a$ ; $0\leq x-na<a$ ; donc $(x-na)\in G\cap\mathbb{R}^{+&#42;}$ car $a=\min(G\cap\mathbb{R}^{+&#42;})$ ; donc $x-na=0$, $x=na$ ; donc $G\subset a\mathbb{Z}$ ; d'où $G=a\mathbb{Z}$.
  - **cas $a=0$** : montrons que $\forall (x,y)\in\mathbb{R}^{2}$, $]x,y[\cap G\neq\emptyset$ (i.e. $G$ dense dans $\mathbb{R}$). Soit $(x,y)\in\mathbb{R}^{2}$ / $x<y$. $y-x>0$ ; $a=0$, donc $\exists a'\in G$ / $a'>0$ et $a'<y-x$ ; $n=E(x/a')$ ; on a $na'\leq x<(n+1)a'$ ; or $(n+1)a'=na'+a'\leq x+a'<y$ ; donc $x<(n+1)a'<y$ ; d'où $G\cap ]x,y[\neq\emptyset$, $G$ dense dans $\mathbb{R}$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

<span class="trnote" data-type="inferé" data-page="007recto" data-note="f' est utilisée dans la preuve">$f\in C^{1}([a,b],\mathbb{R})$</span>, $f^{-1}(&#92;&#123;0&#92;&#125;)\cap f'^{-1}(&#92;&#123;0&#92;&#125;)=\emptyset$ alors $f^{-1}(&#92;&#123;0&#92;&#125;)$ fini.

si $f^{-1}(&#92;&#123;0&#92;&#125;)$ infini, $f^{-1}(&#92;&#123;0&#92;&#125;)$ est infini borné de $\mathbb{R}$, d'après BW $\exists a'\in f^{-1}(&#92;&#123;0&#92;&#125;)$ point d'accumulation de $f^{-1}(&#92;&#123;0&#92;&#125;)$ ;

$f(a')=0$, $\forall V\in\mathcal{V}(a')$, $(V\setminus&#92;&#123;a'&#92;&#125;)\cap f^{-1}(&#92;&#123;0&#92;&#125;)\neq\emptyset$ ;

$\exists (w&#95;n)\to a'$ ($w&#95;n\in[a,b]$), $f(w&#95;n)\to 0$ ;

rg $f'(w)=0$ … $\lim&#95;{w\to a'}\frac{f(w)-f(w&#95;n)}{w-w&#95;n}=f'(w)$ … $0\in f'^{-1}(0)\cap f^{-1}(0)$.

</div>

<ol class="enonces">
<li>Application 1 : $(a,b)\in\mathbb{R}^{&#42;2}$ : 1/ $a\mathbb{Z}+b\mathbb{Z}$ est un sous-groupe additif de $\mathbb{R}$ ; 2/ $a\mathbb{Z}+b\mathbb{Z}$ est un sous-groupe discret ssi $\dfrac{b}{a}\in\mathbb{Q}$.</li>
<li>Cas de 2 fermés de $\mathbb{R}$ dont la somme n'est pas fermée.</li>
<li>Application 2 : $&#92;&#123;\cos n \mid n\in\mathbb{N}&#92;&#125;$ <span class="trnote" data-type="inferé" data-page="008recto" data-note="« = ]-1;1] » se comprend « dense dans [-1,1] » (cf. p. 008verso)">dense dans $[-1,1]$</span>, i.e. $\forall a\in[-1,1]$, $\exists\varphi:\mathbb{N}\to\mathbb{N}$ tq $\cos(\varphi(n))\to a$.</li>
</ol>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Lemme (admis)</span>

$E,F$ deux <span class="trnote" data-type="inferé" data-page="008recto" data-note="lecture incertaine">espaces métriques</span>, $A\subset E$, $f:A\to F$, $B\subset A$, $B$ dense dans $A$ ; $f(B)$ dense dans $f(A)$ (topologie induite) ; alors $f$ continue en $x&#95;0$ ssi $\lim&#95;{x\to x&#95;0}f(x)=f(x&#95;0)$.

</div>

<ol class="enonces">
<li>ex : trouver les $f\in C^{0}(\mathbb{R},\mathbb{R})$ admettant $1$ et $\sqrt{2}$ pour période.</li>
</ol>

## V. Lemmes de Césaro

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (Césaro, fini)</span>

$(u&#95;n)\in\mathbb{R}^{\mathbb{N}}\to\lambda\in\mathbb{R}$ alors $v&#95;n=\frac{1}{n}\sum&#95;{k=1}^{n}u&#95;k\to\lambda$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (Césaro, infini)</span>

$(u&#95;n)\in\mathbb{R}^{\mathbb{N}}\to+\infty$ alors $(v&#95;n)\to+\infty$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

si $(u&#95;n)\to+\infty$ : $\forall B>0\ \exists n&#95;0\in\mathbb{N}$ / $\forall n\geq n&#95;0,\ u&#95;n\geq B$ ;

$v&#95;n=\frac{1}{n}\sum&#95;{k=1}^{n&#95;0}u&#95;k+\frac{1}{n}\sum&#95;{k=n&#95;0+1}^{n}u&#95;k$ <span class="trnote" data-type="illisible" data-page="008verso">…</span> la première somme est négligeable devant $n$, la seconde est minorée par $\frac{n-n&#95;0}{n}B$ ;

donc $v&#95;n\geq B$ à partir d'un certain rang ; d'où $(v&#95;n)\to+\infty$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

<span class="trnote" data-type="illisible" data-page="008verso">…</span> si $(u&#95;n)$ non majorée, alors $\lim u&#95;n=+\infty$ (Césaro) ; d'où $(u&#95;n)$ majorée ; $(u&#95;n)$ croissante, $\lim u&#95;n=\lambda$ ; donc $(u&#95;n)\to\lambda$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">2ème lemme de Césaro</span>

① $(u&#95;n)\in(\mathbb{R}^{+&#42;})^{\mathbb{N}}$, on suppose $\dfrac{u&#95;{n+1}}{u&#95;n}\to\lambda\in\mathbb{R}^{+&#42;}\cup&#92;&#123;+\infty&#92;&#125;$ alors $\sqrt[n]{u&#95;n}\to\lambda$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$a&#95;n=\dfrac{u&#95;{n+1}}{u&#95;n}$, $\ln u&#95;{n+1}-\ln u&#95;n\to\ln\lambda$ <span class="trnote" data-type="inferé" data-page="008verso" data-note="ou $-\infty$ ou $+\infty$">(ou $\pm\infty$)</span> ; la suite continue sur p. 009recto.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite)</span>

$\frac{1}{n-1}\sum&#95;{k=2}^{n}(\ln u&#95;k-\ln u&#95;{k-1})\to\ln\lambda$ (ou $-\infty$ ou $+\infty$) ;

$\frac{\ln u&#95;n}{n-1}-\frac{\ln u&#95;1}{n-1}\to\ln\lambda$ ou $\pm\infty$ ;

d'où $\frac{\ln u&#95;n}{n-1}\to\ln\lambda$ ou $\pm\infty$ ;

$\frac{\ln u&#95;n}{n}=\frac{\ln u&#95;n}{n-1}\cdot\frac{n-1}{n}+\frac{\ln u&#95;1}{n}\to\ln\lambda$ ou $\pm\infty$ ;

puisque $\exp$ est continue, $\sqrt[n]{u&#95;n}\to\lambda$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">2ème lemme de Césaro (②)</span>

Recherche d'équivalent avec Césaro : $(u&#95;n)\sim(v&#95;n)$ est une relation d'équivalence sur l'ensemble des suites numériques ; cas particulier : $\forall n,\ u&#95;n>0$, $(u&#95;n)\sim(v&#95;n)\Leftrightarrow\lim\dfrac{u&#95;n}{v&#95;n}=1$. <span class="trnote" data-type="illisible" data-page="009recto">…</span>

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

hp : plutôt cas à démontrer à chaque fois.

Soit $I$ un intervalle ouvert contenant 0, $f:I\to\mathbb{R}$ continue, $\forall x\in I\cap\mathbb{R}^{+&#42;},\ 0<f(x)<x$ ; $u&#95;0\in I\cap\mathbb{R}^{+&#42;}$, on définit $u&#95;{n+1}=f(u&#95;n)$ ;

alors 1/ $(u&#95;n)\to 0$ ;

2/ si $\exists a>0,\ \exists p>1,\ p\in\mathbb{R}$ / <span class="trnote" data-type="inferé" data-page="009recto" data-note="formule lue au voisinage de 0">$f(x)-x=-a&#92;&#44;x^{p}+o(x^{p})$</span>, alors <span class="trnote" data-type="inferé" data-page="009recto" data-note="équivalent">$u&#95;n\sim(a(p-1)n)^{-\frac{1}{p-1}}$</span>.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

la suite $(u&#95;n)$ est bien définie (récurrence) pour tout $n$ ; $0<u&#95;{n+1}=f(u&#95;n)<u&#95;n$ donc $(u&#95;n)$ décroissante minorée par 0 ;

d'où $(u&#95;n)\to\lambda\geq 0$ ;

si $\lambda\neq 0$, on aurait $f(\lambda)=\lambda$ (car $f$ continue) absurde car $0<f(x)<x$ sur $I\cap\mathbb{R}^{+&#42;}$ ; donc $\lambda=0$ : 1/ $(u&#95;n)\to 0$.

2/ : <span class="trnote" data-type="illisible" data-page="009recto">…</span> <span class="trnote" data-type="corrigé" data-page="009recto" data-note="lu sur le scan : u_{n+1}^α − u_n^α = −αa·u_n^{α+p−1} + o(u_n^{α+p−1})">$u&#95;{n+1}^{\alpha}-u&#95;n^{\alpha}\sim-\alpha a&#92;&#44;u&#95;n^{\alpha+p-1}+o(u&#95;n^{\alpha+p-1})$</span> ; il suffit de prendre $\alpha=1-p$ ;

on applique Césaro : <span class="trnote" data-type="corrigé" data-page="009recto" data-note="lu sur le scan : u_n^α/n → a(p−1), d'où u_n ~ [a(p−1)n]^{1/α}">$\dfrac{u&#95;n^{\alpha}}{n}\to a(p-1)$</span> <span class="trnote" data-type="illisible" data-page="009recto">…</span> <span class="trnote" data-type="corrigé" data-page="009recto" data-note="lu sur le scan : u_n ~ [(p−1)a·n]^{1/α} = [a(p−1)n]^{1/α}">d'où $u&#95;n\sim[a(p-1)n]^{1/\alpha}$</span> avec $\alpha=1-p$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$\forall x>0,\ \ln(1+x)<x$ ; <span class="trnote" data-type="illisible" data-page="009recto">…</span> $u&#95;{n+1}^{\alpha}-u&#95;n^{\alpha}=(\ln(1+u&#95;n))^{\alpha}-u&#95;n^{\alpha}=\cdots=-\frac{\alpha}{2}u&#95;n^{\alpha+1}+o(u&#95;n^{\alpha+1})$ ; Césaro : $\dfrac{u&#95;n^{\alpha}}{n}\to\frac{\alpha}{2}$ <span class="trnote" data-type="illisible" data-page="009recto">…</span> d'où <span class="trnote" data-type="corrigé" data-page="009recto" data-note="conclusion lue sur le scan : u_n ~ 2/n (α = −1)">$u&#95;n\sim\frac{2}{n}$</span>.

</div>

## VI. Valeur approchée d'un réel par défaut et par excès à $p$ près

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$\forall x\in\mathbb{R},\ \forall n\in\mathbb{N},\ <span class="trnote" data-type="corrigé" data-page="009verso" data-note="base p (générique) lue sur le scan : U_n = E(p^n x)/p^n ; l'entier est noté k, « à p^{-n} près »">\exists! k\in\mathbb{Z}$ / $k\cdot p^{-n}\leq x<(k+1)\cdot p^{-n}$</span> ;

on pose : $k\cdot p^{-n}$ = valeur approchée **par défaut** de $x$ à $p^{-n}$ près, et $(k+1)\cdot p^{-n}$ = valeur approchée **par excès** de $x$, à $p^{-n}$ près.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

Soit $x\in\mathbb{R}$, $(u&#95;n),(v&#95;n)$ un couple de suites adjacentes convergentes vers $x$ : $u&#95;n\leq x\leq v&#95;n$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$E(p^{n}x)\leq p^{n}x<E(p^{n}x)+1$ et $E(p^{n+1}x)\leq p^{n+1}x<E(p^{n+1}x)+1$ <span class="trnote" data-type="illisible" data-page="009verso">…</span> ;

mq $u&#95;n\leq x\leq v&#95;n$ avec $u&#95;n=E(p^{n}x)/p^{n}$, $v&#95;n=(E(p^{n}x)+1)/p^{n}$ ;

$(u&#95;n)$ croissante, $(v&#95;n)$ décroissante, $v&#95;n-u&#95;n=1/p^{n}\to 0$ ;

donc $(u&#95;n),(v&#95;n)$ suites adjacentes convergentes vers $x$ ; d'où $u&#95;n\leq x\leq v&#95;n$.

</div>

## VII. Ordre sur $\overline{\mathbb{R}}$ : droite numérique achevée

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

On munit $\overline{\mathbb{R}}=\mathbb{R}\cup&#92;&#123;-\infty,+\infty&#92;&#125;$ (où $-\infty\neq+\infty$) d'une relation d'ordre.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Proposition</span>

On définit la relation $\leq$ sur $\overline{\mathbb{R}}$ par :

1/ $\forall x\in\overline{\mathbb{R}},\ -\infty\leq x\leq+\infty$ ;

2/ $\forall (x,y)\in\mathbb{R}^{2},\ x\leq y$ ssi relation d'ordre usuelle sur $\mathbb{R}$ ;

$\leq$ est une relation d'ordre totale sur $\overline{\mathbb{R}}$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

Topologie de l'ordre sur $\overline{\mathbb{R}}$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Les intervalles ouverts de $\overline{\mathbb{R}}$ sont : $]a,b[$, $]a,+\infty[$, $]-\infty,b[$, $]-\infty,+\infty[=\overline{\mathbb{R}}$, $[-\infty,a[$, $[-\infty,b[$ <span class="trnote" data-type="illisible" data-page="010recto">…</span> ; pour $E$ totalement ordonné : $]-\infty,a[$, $]a,b[$, $]b,+\infty[$, $E=]-\infty,+\infty[$, $]-\infty,a[$, $]a,+\infty[$, $\emptyset$ <span class="trnote" data-type="illisible" data-page="010recto">…</span>

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Conséquence</span>

Tout ouvert de $\overline{\mathbb{R}}$ pour la topologie de l'ordre est réunion d'intervalles ouverts.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Proposition</span>

$E$ ensemble totalement ordonné ($\mathcal{T}$ = topologie de l'ordre), $F\subset E$, $F\neq\emptyset$ : la topologie induite par $E$ sur $F$ coïncide avec la topologie de l'ordre induite par $E$ sur $F$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Conséquence</span>

La topologie induite par $\overline{\mathbb{R}}$ sur $\mathbb{R}$ coïncide avec la topologie usuelle.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Comme tout voisinage de $-\infty$ ou $+\infty$ est compact, on déduit que $\mathbb{R}$ est dense dans $\overline{\mathbb{R}}$, ce qui justifie la notation $\overline{\mathbb{R}}=\mathbb{R}\cup&#92;&#123;-\infty,+\infty&#92;&#125;$ ; $\overline{\mathbb{R}}$ = droite numérique achevée.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

Toute partie non vide de $\overline{\mathbb{R}}$ admet une borne supérieure et une borne inférieure <span class="trnote" data-type="inferé" data-page="010recto" data-note="« tout pavé … a une borne sup et inf »">(toute partie non vide majorée admet une borne sup, toute partie non vide minorée admet une borne inf)</span>.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$A\subset\overline{\mathbb{R}}$, $A$ intervalle de $\overline{\mathbb{R}}$ ssi $\forall (x,y)\in A^{2}$, $]x,y[\subset A$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

La topologie de $\overline{\mathbb{R}}$ est métrisable.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

On dit qu'une topologie $\mathcal{T}$ sur $E$ est **métrisable** s'il existe une distance $d$ sur $E$ telle que la topologie associée à la distance $d$ coïncide avec $\mathcal{T}$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Lemme : la topologie $\mathcal{T}$ est caractérisée par les suites <span class="trnote" data-type="illisible" data-page="010recto">…</span>

$f:\mathbb{R}\to]-1,1[,\ x\mapsto\dfrac{x}{1+\lvert x\rvert}$ est un homéomorphisme ;

$f':\overline{\mathbb{R}}\to[-1,1],\ x\mapsto\dfrac{x}{1+\lvert x\rvert}$ (avec $+\infty\mapsto 1$, $-\infty\mapsto-1$) ;

$f'$ réalise un homéomorphisme de $(\overline{\mathbb{R}},\mathcal{T}\text{ordre})$ sur $[-1,1]$ muni de la topologie induite ;

$[-\infty,+\infty]\xrightarrow{f'}f'([-\infty,+\infty])=f'(&#92;&#123;-\infty,+\infty&#92;&#125;\cup\mathbb{R})$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite)</span>

On définit $\delta:\overline{\mathbb{R}}\times\overline{\mathbb{R}}\to\mathbb{R}$, $(x,y)\mapsto\delta(x,y)=\lvert f(x)-f(y)\rvert$ (distance) ; <span class="trnote" data-type="illisible" data-page="010verso">…</span> $(\overline{\mathbb{R}},\delta)$ isométrique à $([-1,1],\mathcal{T}\text{usuelle})$ via $\varphi=f'$ ; donc $(\overline{\mathbb{R}},\mathcal{T}\text{ordre})$ est métrisable.

</div>

## VIII. Équations récurrentes linéaires du second ordre

Hyp : $\mathbb{K}=\mathbb{R}$ ou $\mathbb{C}$ ; <span class="trnote" data-type="inferé" data-page="010verso" data-note="coefficients">$(a,b,c)\in\mathbb{K}^{3}$, $a\neq 0$</span> ; on considère la suite $(u&#95;n)\in\mathbb{K}^{\mathbb{N}}$ telle que $\forall n\in\mathbb{N},\ a&#92;&#44;u&#95;{n+2}+b&#92;&#44;u&#95;{n+1}+c&#92;&#44;u&#95;n=0$.

Une telle suite est déterminée par la donnée de $u&#95;0,u&#95;1$.

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$L(E)=&#92;&#123;(u&#95;n)\in\mathbb{K}^{\mathbb{N}}$ / $\forall n\in\mathbb{N},\ a&#92;&#44;u&#95;{n+2}+b&#92;&#44;u&#95;{n+1}+c&#92;&#44;u&#95;n=0&#92;&#125;$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Proposition</span>

$L(E)$ est un $\mathbb{K}$-espace vectoriel de dimension 2.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\varphi:L(E)\to\mathbb{K}^{2}$, $u\mapsto(u&#95;0,u&#95;1)$ ;

$\varphi$ est linéaire ;

$\varphi$ est injective : si $u&#95;0=u&#95;1=0$ alors $\forall n,\ u&#95;n=0$ (récurrence) ;

$\varphi$ est surjective : étant donnés $(u&#95;0,u&#95;1)\in\mathbb{K}^{2}$, on construit $u$ par récurrence <span class="trnote" data-type="illisible" data-page="010verso">…</span> ;

donc $\dim L(E)=2$.

équation caractéristique : $a&#92;&#44;r^{2}+b&#92;&#44;r+c=0$ ; discriminant $\Delta=b^{2}-4ac$ ;

si $\Delta\neq 0$, deux racines distinctes $r&#95;1,r&#95;2\in\mathbb{C}$ : $u&#95;n=\alpha r&#95;1^{n}+\beta r&#95;2^{n}$ ;

si $\Delta=0$, racine double $r$ : $u&#95;n=(\alpha n+\beta)r^{n}$ ;

cas $\mathbb{K}=\mathbb{R}$ : si $\Delta>0$, $r&#95;1,r&#95;2\in\mathbb{R}$ ; si $\Delta=0$, $u&#95;n=(\alpha+\beta n)r^{n}$ ; si $\Delta<0$, $r&#95;{1,2}=\rho e^{\pm i\theta}$ et $u&#95;n=\rho^{n}(\alpha\cos(n\theta)+\beta\sin(n\theta))$ <span class="trnote" data-type="illisible" data-page="010verso">…</span>

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Linéarisation de la récurrence</span>

Soit $(u&#95;{n})&#95;{n}$ telle que $\forall n,\ u&#95;{n+2} = a&#42;u&#95;{n+1} + b&#42;u&#95;{n}$.

On pose

$$
U_n = \begin{pmatrix} u_n \\ u_{n+1} \end{pmatrix}
$$

Alors $\forall n$ on a

$$
U_{n+1} = \begin{pmatrix} u_{n+1} \\ u_{n+2} \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ b & a \end{pmatrix} \begin{pmatrix} u_n \\ u_{n+1} \end{pmatrix}
$$

c'est-à-dire $U&#95;{n+1} = A&#42;U_n$ avec

$$
A = \begin{pmatrix} 0 & 1 \\ b & a \end{pmatrix}
$$

d'où (récurrence) $U&#95;{n+1} = A&#42;U_n = A^{n+1}&#42;U_0$, soit $U_n = A^n&#42;U_0$. La 2ᵉ composante de $U&#95;{n+1}$ redonne la récurrence : $u&#95;{n+2} = b&#42;u&#95;{n} + a&#42;u&#95;{n+1}$.

Polynôme caractéristique ($\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$) :

$$
P_A = \chi_A = X^2 - \operatorname{tr}(A)\,X + \det(A) = X^2 - aX - b
$$

Si $P_A$ est scindé à racines simples $r_1 \ne r_2$, alors

$$
A = P \begin{pmatrix} r_1 & 0 \\ 0 & r_2 \end{pmatrix} P^{-1}
$$

avec, pour les vecteurs propres :

$$
\begin{pmatrix} 0 & 1 \\ b & a \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix} = r \begin{pmatrix} x \\ y \end{pmatrix} \Leftrightarrow \begin{cases} y = rx \\ bx + ay = ry \end{cases}
$$

(équation caractéristique), d'où $y = r_1&#42;x$ ou $y = r_2&#42;x$, et

$$
P = \begin{pmatrix} 1 & 1 \\ r_1 & r_2 \end{pmatrix}, \qquad P^{-1} = \frac{1}{r_2 - r_1} \begin{pmatrix} r_2 & -1 \\ -r_1 & 1 \end{pmatrix}
$$

Alors

$$
U_n = \begin{pmatrix} u_n \\ u_{n+1} \end{pmatrix} = \frac{1}{r_2 - r_1} \begin{pmatrix} 1 & 1 \\ r_1 & r_2 \end{pmatrix} \begin{pmatrix} r_1^n & 0 \\ 0 & r_2^n \end{pmatrix} \begin{pmatrix} -r_2 & 1 \\ r_1 & -1 \end{pmatrix} \begin{pmatrix} u_0 \\ u_1 \end{pmatrix}
$$

et

$$
u_n = \frac{1}{r_2 - r_1} \left[ u_0 \left( r_2 r_1^n - r_1 r_2^n \right) + u_1 \left( r_2^n - r_1^n \right) \right]
$$

2ᵉ cas : $P_A$ admet une racine double $r = \frac{a}{2}$ (i.e. $a^2 + 4b = 0$). Alors $A$ n'est pas diagonalisable (sinon $A = P&#42;r&#42;I&#95;{2}&#42;P^{-1} = \frac{a}{2}&#42;I&#95;{2} \ne A$) mais $A$ est trigonalisable :

$$
A = P \begin{pmatrix} r & 1 \\ 0 & r \end{pmatrix} P^{-1}
$$

On cherche $(x,y)$ et $(v,w)$ libres tels que $A&#42;v = r&#42;v + w$ :

$$
\begin{pmatrix} 0 & 1 \\ b & a \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix} = \frac{a}{2} \begin{pmatrix} x \\ y \end{pmatrix} + \begin{pmatrix} v \\ w \end{pmatrix}
$$

On peut choisir $v = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$ ; d'où

$$
P = \begin{pmatrix} 1 & 0 \\ r/2 & 1 \end{pmatrix}
$$

et

<span class="trnote" data-type="inferé" data-page="011recto">
$$
A^n = P \begin{pmatrix} r^n & n r^{n-1} \\ 0 & r^n \end{pmatrix} P^{-1} = \begin{pmatrix} (1-r) r^n & n r^{n-1} \\ -n r^{n+1} & r^n \end{pmatrix}
$$
</span>

</div>

**2 exemples d'équations récurrentes linéaires d'ordre 2 à coefficients constants**

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">(1) Exemple trigonométrique</span>

$(\Delta&#95;{n})&#95;{n \in \mathbb{N}}$, $\Delta&#95;{0} = 1$, et $\forall n \ge 1$ :

$$
\Delta_{n+1} = 2\cos\varphi\,\Delta_n - \Delta_{n-1}
$$

Équation caractéristique : $r^2 - 2\cos\varphi&#42;r + 1 = 0 = (r - e^{i\varphi})&#42;(r - e^{-i\varphi})$, donc $r&#95;{1,2} = \cos\varphi \pm i\sin\varphi$.

On écrit $\Delta&#95;{n} = \alpha&#42;\cos(n\varphi) + \beta&#42;\sin(n\varphi)$.

- $n = 0$ : $\Delta&#95;{0} = 1 \Rightarrow \alpha = 1$ ;
- $\Delta&#95;{1} = 2\cos\varphi = \alpha&#42;\cos\varphi + \beta&#42;\sin\varphi = \cos\varphi + \beta&#42;\sin\varphi$, d'où $\beta = \cotan\varphi$.

D'où $\Delta&#95;{n} = \cos(n\varphi) + \cotan\varphi&#42;\sin(n\varphi) = \frac{\sin((n+1)\varphi)}{\sin\varphi}$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">(2) Exemple intégral</span>

$I&#95;{n} = \int_0^{\pi/2} \frac{(\cos x - \cos a)^n}{\cos x + \cos a}&#92;&#44;dx$, avec $a \in ]0, \pi[$.

(intégration par parties)

On a

$$
\frac{\cos x - \cos a}{\cos x + \cos a} = \frac{\sin\frac{x+a}{2}\,\sin\frac{a-x}{2}}{\cos\frac{x+a}{2}\,\cos\frac{x-a}{2}}
$$

et, quand $x \to a$ : $\frac{\cos x - \cos a}{x - a} \to -\sin a$, donc la fonction se prolonge continûment en $a$.

De plus :

$$
I_{n+1} + I_{n-1} = \int_0^{\pi/2} \frac{(\cos x - \cos a)^{n+1} + (\cos x - \cos a)^{n-1}}{\cos x + \cos a}\,dx = 2\cos a \int_0^{\pi/2} \frac{(\cos x - \cos a)^n}{\cos x + \cos a}\,dx = 2\cos a\, I_n
$$

D'où $I&#95;{n+1} - 2\cos a&#42;I&#95;{n} + I&#95;{n-1} = 0$.

</div>

## IX. Fonctions numériques de la variable réelle : continuité, continuité uniforme, monotonie

### 1) Rappels : continuité et continuité uniforme

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Caractérisations de la continuité en un point</span>

$A \subset \mathbb{R}$, $f : A \to \mathbb{R}$, $a \in A$. Alors on a les équivalences :

i) $f$ continue en $a$ ;

ii) $\forall \varepsilon > 0\ \exists \eta > 0\ \forall x \in A\ (&#124;x - a&#124; \le \eta \Rightarrow &#124;f(x) - f(a)&#124; \le \varepsilon)$ ;

iii) $\forall \varepsilon > 0\ \exists \alpha > 0\ \forall x \in A\ (&#124;x - a&#124; < \alpha \Rightarrow &#124;f(x) - f(a)&#124; < \varepsilon)$ ;

iv) $\lim&#95;{x \to a} f(x) = f(a)$ ;

v) $\forall (u&#95;{n})&#95;{n} \in A^{\mathbb{N}}\ ((u&#95;{n})&#95;{n} \to a \Rightarrow (f(u&#95;{n}))&#95;{n} \to f(a))$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Stabilité de la continuité</span>

$\mathscr{C}(\mathbb{R}, \mathbb{R})$ : l'ensemble $&#92;&#123; f \in \mathbb{R}^{\mathbb{R}} \mid f \text{ continue} &#92;&#125;$ est un sous-espace vectoriel de $\mathbb{R}^{\mathbb{R}}$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Signe local d'une fonction continue</span>

$A \subset \mathbb{R}$, $a \in \mathbb{R}$, $f(a) > 0$ et $f$ continue en $a$ ; alors <span class="trnote" data-type="inferé" data-page="012recto">$f$ reste définie et $> 0$ sur un voisinage $V(a)$ de $a$</span>.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Caractérisations de la continuité uniforme</span>

$f : A \to \mathbb{R}$. Alors on a les équivalences :

i) $f$ uniformément continue ;

ii) $\forall \varepsilon > 0\ \exists \alpha > 0\ \forall (x,y) \in A^2\ (&#124;x - y&#124; < \alpha \Rightarrow &#124;f(x) - f(y)&#124; \le \varepsilon)$ ;

iii) $\forall \varepsilon > 0\ \exists \alpha > 0\ \forall (x,y) \in A^2\ (&#124;x - y&#124; < \alpha \Rightarrow &#124;f(x) - f(y)&#124; < \varepsilon)$ ;

iv) $\forall ((u&#95;{n})&#95;{n}, (v&#95;{n})&#95;{n}) \in (A^{\mathbb{N}})^2\ ((u&#95;{n} - v&#95;{n})&#95;{n} \to 0 \Rightarrow (f(u&#95;{n}) - f(v&#95;{n}))&#95;{n} \to 0)$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Application</span>

<span class="trnote" data-type="corrigé" data-page="012recto" data-note="lu sur le scan : « le produit de 2 f unif cont n'est pas forcément unif cont » (ex. x↦x² ci-dessous)">Le produit de 2 fonctions uniformément continues n'est pas forcément uniformément continue</span>.

</div>

<div class="bloc contre-exemple" markdown="1">
<span class="bloc-titre">Continuité mais pas continuité uniforme sur $\mathbb{R}$</span>

$f : \mathbb{R} \to \mathbb{R}$, $x \mapsto x^2$ est continue mais pas uniformément continue : avec $u&#95;{n} = n + \frac{1}{n}$ et $v&#95;{n} = n$, on a $(u&#95;{n} - v&#95;{n})&#95;{n} = (\frac{1}{n})&#95;{n} \to 0$ mais $(u&#95;{n}^2 - v&#95;{n}^2)&#95;{n} = (2 + \frac{1}{n^2})&#95;{n} \to 2 \ne 0$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Composition</span>

La composée de 2 fonctions uniformément continues est uniformément continue.

</div>

### 2) Propriétés globales (par continuité)

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">TVI</span>

$I \subset \mathbb{R}$ intervalle de $\mathbb{R}$, $f : I \to \mathbb{R}$ continue, alors $f(I)$ est un intervalle (cf chap « espaces connexes »).

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire</span>

$f : [a,b] \to \mathbb{R}$ continue, $f(a)&#42;f(b) < 0$ alors $\exists c \in ]a,b[\ f(c) = 0$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Compact</span>

$A$ compact de $\mathbb{R}$ ($\Leftrightarrow A$ fermé borné), $f \in \mathscr{C}(A, \mathbb{R})$ alors

i) $f(A)$ est compact ;

ii) $f$ atteint ses bornes ($f$ admet un min et un max).

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Heine</span>

$A$ compact de $\mathbb{R}$, $f \in \mathscr{C}(A, \mathbb{R})$ alors $f$ est uniformément continue.

</div>

### 3) <span class="trnote" data-type="inferé" data-page="012verso">Grands théorèmes</span> (très utiles)

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">(1) Croissance au plus linéaire d'une fonction uniformément continue</span>

$f : \mathbb{R} \to \mathbb{R}$ uniformément continue ; alors <span class="trnote" data-type="corrigé" data-page="012verso" data-note="énoncé lu sur le scan : croissance au plus linéaire, ∃(a,b)∈ℝ², |f(x)| ≤ a|x|+b">$\exists (a,b) \in \mathbb{R}^{2}\ \forall x\in\mathbb{R},\ &#92;&#124;f(x)&#92;&#124; \le a&#92;&#124;x&#92;&#124; + b$</span>.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Explicitons la continuité uniforme de $f$ sur $\mathbb{R}$ : $\forall \varepsilon > 0\ \exists \alpha > 0\ \forall (x,y) \in \mathbb{R}^2\ (&#124;x - y&#124; < \alpha \Rightarrow &#124;f(x) - f(y)&#124; \le \varepsilon)$.

Soit $x \in \mathbb{R}$, posons $n = E(\frac{x}{\alpha})$ ; alors $n \le \frac{x}{\alpha} < n+1$, i.e. $n\alpha \le x < (n+1)\alpha$. On a

$$
|f(n\alpha) - f(0)| = \left| \sum_{k=0}^{n-1} \left( f((k+1)\alpha) - f(k\alpha) \right) \right| \le \sum_{k=0}^{n-1} |f((k+1)\alpha) - f(k\alpha)| \le n\varepsilon \le \frac{x}{\alpha}\,\varepsilon
$$

d'où $&#124;f(x)&#124; \le \frac{x}{\alpha}\varepsilon + &#124;f(0)&#124; + \varepsilon$, i.e. $&#124;f(x)&#124; \le \frac{\varepsilon}{\alpha}&#42;&#124;x&#124; + (&#124;f(0)&#124; + \varepsilon)$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">(2) Limite de $\frac{f(n)}{n}$</span>

$f : \mathbb{R} \to \mathbb{R}$ uniformément continue sur $\mathbb{R}$, et $\forall x&#95;{0}\ \lim&#95;{n \to \infty} \frac{f(nx&#95;{0})}{n} = \ell&#95;{x&#95;{0}}$ ; alors $\lim&#95;{n \to \infty} \frac{f(n)}{n} = \ell$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $\varepsilon > 0$ ; d'après la continuité uniforme de $f$, $\exists \alpha > 0\ \forall (x,y) \in \mathbb{R}^2\ (&#124;x - y&#124; \le \alpha \Rightarrow &#124;f(x) - f(y)&#124; \le \varepsilon)$ ; par hypothèse $\lim&#95;{n \to \infty} \frac{f(n\alpha)}{n} = \ell&#95;{\alpha}$ ; il existe $n&#95;0 \in \mathbb{N}$ tel que $\forall n \ge n&#95;0,\ \left&#124; \frac{f(n)}{n} - \ell \right&#124; \le \varepsilon$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite)</span>

Soit $p = E(\frac{x}{\alpha})$ ; alors $p\alpha \le x \le (p+1)\alpha$ ; de plus $&#124;f(p\alpha) - \lambda&#124; \le \varepsilon$ et $&#124;f(x) - f(p\alpha)&#124; \le \varepsilon$ ; d'où $&#124;f(x) - \lambda&#124; \le 2\varepsilon$ ; donc $\lim&#95;{x \to +\infty} f(x) = \lambda$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">(3) Prolongement aux bornes d'un intervalle ouvert</span>

$a, b \in \mathbb{R}$, $a < b$, $f : ]a,b[ \to \mathbb{R}$ uniformément continue sur $]a,b[$ ; alors

i) $f$ est bornée sur $]a,b[$ ;

ii) $f$ admet une limite en $a$ et $f$ se prolonge par continuité en $a$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Par continuité uniforme, $\forall \varepsilon > 0\ \exists \alpha > 0\ \forall x, y \in ]a, a+\alpha[\ (&#124;x - y&#124; \le \alpha \Rightarrow &#124;f(x) - f(y)&#124; \le \varepsilon)$ ; d'où $&#124;f(x)&#124; \le \varepsilon + &#124;f(a+\alpha)&#124;$ pour tout $x \in ]a, a+\alpha[$ : $f$ est bornée sur $]a, a+\alpha[$ ; de même sur $]b-\alpha, b[$.

Pour la limite en $a$ : <span class="trnote" data-type="inferé" data-page="013recto">critère de Cauchy</span> : $\forall \varepsilon > 0\ \exists \delta > 0\ \forall x, y \in ]a, a+\delta[ \cap ]a,b[\ (&#124;f(x) - f(y)&#124; \le \varepsilon)$ ; donc $\lim&#95;{x \to a} f(x)$ existe.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Lorsqu'on ne connaît pas la limite, le critère de Cauchy s'impose.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">(4) La fonction racine cubique est uniformément continue sur $\mathbb{R}&#95;+$</span>

$f : \mathbb{R}&#95;+ \to \mathbb{R}$, $x \mapsto \sqrt[3]{x}$ est uniformément continue.

Pour montrer la continuité en $a$, on peut utiliser le TAF.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$$
|f(x) - f(y)| = |\sqrt[3]{x} - \sqrt[3]{y}| = \frac{|x-y|}{x^{2/3} + x^{1/3}y^{1/3} + y^{2/3}}
$$

Sur $[1, +\infty[$ : $\frac{&#124;x-y&#124;}{x^{2/3} + x^{1/3}y^{1/3} + y^{2/3}} \le \frac{&#124;x-y&#124;}{3}$, donc $f$ est lipschitzienne (de constante $\frac13$) sur $[1, +\infty[$.

Sur $[0,1]$ : $f$ est uniformément continue (compacité) ; soit $r = \min(\alpha, \dots)$ tel que :

1) $\forall (x,y) \in [0,1]^2\ (&#124;x - y&#124; \le r \Rightarrow &#124;f(x) - f(y)&#124; \le \varepsilon)$ ;

2) $\forall (x,y) \in [1, +\infty[^2\ (&#124;x - y&#124; \le r \Rightarrow &#124;f(x) - f(y)&#124; \le \varepsilon)$ ;

3) cas général $x \le 1 \le y$ : $&#124;f(x) - f(y)&#124; \le &#124;f(x) - f(1)&#124; + &#124;f(1) - f(y)&#124; \le 2\varepsilon$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration directe : <span class="trnote" data-type="corrigé" data-page="013verso" data-note="lu sur le scan : racine cubique ∛x (et non √x)">$\sqrt[3]{x}$</span> est uniformément continue sur $\mathbb{R}&#95;+$</span>

Soit $\varepsilon > 0$ ; on veut <span class="trnote" data-type="corrigé" data-page="013verso" data-note="lu sur le scan : ∛(x+h) − ∛x, développement du cube (³√x+ε)³">$&#124;\sqrt[3]{x+h} - \sqrt[3]{x}&#124; \le \varepsilon$</span>. On a $x + h \le (\sqrt[3]{x} + \varepsilon)^3 = x + 3\varepsilon\sqrt[3]{x^2} + 3\varepsilon^2\sqrt[3]{x} + \varepsilon^3$. On pose $\alpha = \frac{\varepsilon^2}{4}$ ; si $h \le \alpha$ alors $&#124;\sqrt[3]{x+h} - \sqrt[3]{x}&#124; \le \varepsilon$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">(5) Moyenne de Cesàro pondérée</span>

$(u&#95;{n})&#95;{n} \to \lambda$, et $v&#95;{n} = \frac{\sum&#95;{p=0}^{n} p&#42;u&#95;{p}}{\sum&#95;{p=0}^{n} p} = \frac{\sum&#95;{p=0}^{n} p&#42;u&#95;{p}}{n(n+1)/2}$ ; alors $(v&#95;{n})&#95;{n} \to \lambda$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $\varepsilon > 0$ ; $\exists n&#95;0 \in \mathbb{N}\ \forall n \ge n&#95;0\ &#124;u&#95;{n} - \lambda&#124; \le \varepsilon$. Soit $n \ge n&#95;0$ :

$$
|v_n - \lambda| \le \frac{1}{n(n+1)/2} \left( \sum_{p=0}^{n_0} p\,|u_p - \lambda| + \sum_{p=n_0+1}^{n} p\,|u_p - \lambda| \right) \le \frac{\sum_{p=0}^{n_0} p\,|u_p - \lambda|}{n(n+1)/2} + \varepsilon \le \varepsilon
$$

Donc $(v&#95;{n})&#95;{n} \to \lambda$. <span class="trnote" data-type="inferé" data-page="013verso">On en déduit le théorème de Cesàro : si $(u&#95;{n})&#95;{n} \to \lambda$ alors $\sigma&#95;{n} = \frac{1}{n+1}\sum&#95;{p=0}^{n} u&#95;{p} \to \lambda$.</span>

</div>

### 4) Monotonie (applications monotones)

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème de la limite monotone</span>

$A \subset \mathbb{R}$, $f : A \to \mathbb{R}$ monotone ($f$ « croissante » ou $f$ « décroissante ») ; alors $f$ admet une limite à droite (dans $\overline{\mathbb{R}}$) en tout $a \in \overline{A}$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $a \in \overline{A}$ ; montrons que $\lim&#95;{x \to a} f(x) = \inf&#92;&#123; f(x) \mid x \in A, x < a &#92;&#125;$ (notation $f(a^+)$). La limite est finie ssi $A \cap ]-\infty, a[$ est minorée (borne inf). Soit $\varepsilon > 0$ ; par définition de la borne inf, $\exists \delta > 0\ \forall x \in ]a - \delta, a[ \cap A\ (&#124;f(x) - f(a^+)&#124; \le \varepsilon)$ ; donc la limite existe.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

<span class="trnote" data-type="illisible" data-page="014recto">…</span> (en-tête de page : définition de la borne sup, $x \le f(y) \le a$, $V = ]a, +\infty[$, suite $(u&#95;{n})$ de $A \cap ]a, +\infty[$)

</div>

| | $f$ | $f$ « croissante » | $f$ « décroissante » |
|---|---|---|---|
| $\lim&#95;{x \to a,\ x < a} f$ | | $\sup f(x)$ ($x \in A$, $x < a$) | $\inf f(x)$ ($x \in A$, $x < a$) |
| $\lim&#95;{x \to a,\ x > a} f$ | | <span class="trnote" data-type="corrigé" data-page="014recto" data-note="tableau lu sur le scan : à droite, f croissante → inf f(x) (x>a), f décroissante → sup f(x) (x>a)">$\inf f(x)$ ($x \in A$, $x > a$)</span> | <span class="trnote" data-type="corrigé" data-page="014recto" data-note="tableau lu sur le scan : à droite, f décroissante → sup f(x) (x>a)">$\sup f(x)$ ($x \in A$, $x > a$)</span> |

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire</span>

$i$ intervalle de $\mathbb{R}$, $f : i \to \mathbb{R}$ monotone ; alors

1) $\forall a \in i \setminus &#92;&#123;\sup i&#92;&#125;$, $f$ admet une limite à droite finie en $a$ ;

2) $\forall a \in i \setminus &#92;&#123;\inf i&#92;&#125;$, $f$ admet une limite à gauche finie en $a$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Notation</span>

Pour $a \in i$ : $f(a^-) \le f(a) \le f(a^+)$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Continuité et injectivité</span>

$i$ intervalle de $\mathbb{R}$ (non réduit à un point), $f \in \mathscr{C}(i, \mathbb{R})$ et $f$ injective ; alors $f$ est strictement monotone sur $i$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $a < b$, $a, b \in i$ ; comme $f$ est injective, $f(a) \ne f(b)$. Soit $(x,y) \in i^2$, $x \le y$ ; montrons que $f(y) - f(x)$ est du signe de $f(b) - f(a)$. Soit $\alpha \in ]0,1[$ tel que $y = \alpha&#42;x + (1-\alpha)&#42;b$. Posons $F(t) = f(tb + (1-t)y) - (t&#42;f(b) + (1-t)&#42;f(a))$ ; $F \in \mathscr{C}([0,1], \mathbb{R})$ (somme, composée et quotient de fonctions continues) ; $F(0) = f(a) - f(b)$ et $F(1) = f(y) - f(b)$ ; pour tout $t \in ]0,1[$, $F(t) \ne 0$ ; comme $F([0,1])$ est connexe (image d'un connexe par une continue) et $F(0)&#42;F(1) < 0$... on conclut que $F$ ne s'annule pas, d'où $F([0,1]) \subset \mathbb{R}^&#42;$ du signe de $f(b) - f(a)$, d'où le résultat.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">(1) Point fixe sur $[0,1]$</span>

$f : [0,1] \to [0,1]$ continue admet un point fixe : introduire $A = &#92;&#123; x \in [0,1] \mid f(x) \le x &#92;&#125;$ (non vide) ou $g : x \mapsto f(x) - x$, continue ; soit $m = \sup A$ ; montrer que $m \in A$ et $f(m) = m$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">(2)</span>

$f : \mathbb{R}&#95;+^&#42; \to \mathbb{R}$, $x \mapsto g(x) = \frac{f(x)}{x}$, avec $f$ continue.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Caractérisation des fonctions continues monotones</span>

$i$ intervalle de $\mathbb{R}$ (non réduit à un point), $f : i \to \mathbb{R}$ monotone et $f(i)$ intervalle de $\mathbb{R}$ ; alors $f$ est continue sur $i$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Il suffit de traiter le cas $f$ « croissante ». Soit $x_0 \in i$ ; on a $\forall x \in i\ f(x&#95;{0}^-) \le f(x) \le f(x&#95;{0}^+)$. Par définition de la borne inf, il existe $y \in ]x&#95;{0}^+, x[$ tel que $f(x&#95;{0}^+) \le f(y) \le f(x)$. Si $f$ est discontinue en $x&#95;{0}$, comme $f(i)$ est un intervalle, il existe $x, y \in i$ avec $f(x) \le y < f(x&#95;{0}^+)$ ; on aboutit à une contradiction : 1er cas $x \le x&#95;{0}$ alors $y \le f(x) \le f(x&#95;{0})$, ce qui contredit $y \ge f(x&#95;{0}^+)$ ; 2ᵉ cas $x > x&#95;{0}$ alors $f(x&#95;{0}^+) \le f(x) = y$, ce qui contredit $y < f(x&#95;{0}^+)$. Donc $f(x&#95;{0}^+) = f(x&#95;{0})$, et de même à gauche : $f$ est continue en $x&#95;{0}$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Homéomorphismes monotones</span>

$i, j$ intervalles de $\mathbb{R}$ (non réduits à un point), $f$ homéomorphisme de $i$ sur $j$ ; alors $f$ est strictement monotone de $i$ sur $j$ et $f^{-1}$ a un sens de variation <span class="trnote" data-type="corrigé" data-page="014verso" data-note="lu « même sens de variation que f » (cf. démo ci-dessous et 014verso)">le même que celui de</span> $f$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème de la réciproque</span>

$i$ intervalle de $\mathbb{R}$, $f \in \mathscr{C}(i, \mathbb{R})$ injective ; alors $f$ réalise un homéomorphisme de $i$ sur $j = f(i)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

D'après le théorème précédent, $f : i \to j$ est bijective, strictement monotone et continue ; montrons que $f^{-1} : j \to i$ est continue : $f^{-1}$ est strictement monotone et de même sens de variation que $f$ ; de plus $f^{-1}(j) = i$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Complément (hp)</span>

$i$ intervalle de $\mathbb{R}$, $f : i \to \mathbb{R}$ monotone ; alors l'ensemble des points de discontinuité de $f$ est au plus dénombrable.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration 1 (sur un segment)</span>

Soit $f : [a,b] \to \mathbb{R}$ monotone (par exemple « croissante »). Posons $\sigma : [a,b] \to \mathbb{R}$ :

$$
\sigma(x) = \begin{cases} f(x^+) - f(x^-) & \text{si } x \in ]a,b[ \\ f(a^+) - f(a) & \text{si } x = a \\ f(b) - f(b^-) & \text{si } x = b \end{cases}
$$

Alors : $f$ discontinue en $x \Leftrightarrow \sigma(x) > 0$. Pour $n \ge 0$, posons $D_n = &#92;&#123; t \in [a,b] \mid \sigma(t) \ge \frac{1}{n+1} &#92;&#125;$ et $D = \bigcup&#95;{n \ge 0} D_n$. On construit une suite finie $a < s_1 < x < s_2 < \dots < s_p < b$ telle que $\sum&#95;{k=1}^{p} \sigma(s_k) \le f(b) - f(a)$ ; d'où $D_n$ est finie ; d'où $D$ est au plus dénombrable.

Application à un intervalle quelconque : tout intervalle de $\mathbb{R}$ est réunion au plus dénombrable de segments de $\mathbb{R}$, par exemple $[a, +\infty[ = \bigcup&#95;{n \in \mathbb{N}} [a, n]$, $]a,b[ = \bigcup&#95;{n} [a + \frac1n, b - \frac1n]$, $\mathbb{R} = \bigcup&#95;{n \in \mathbb{N}} ]-n, n[$ ; le théorème appliqué à chaque segment donne le résultat sur $i$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration 2 (axiome du choix)</span>

On utilise : si $\phi : E \to \mathcal{P}(E)$ vérifie $\forall x \in E\ \phi(x) \ne \emptyset$, alors $\exists \psi : E \to F\ \forall x \in E\ \psi(x) \in \phi(x)$ (axiome du choix).

Application : soit $D$ l'ensemble des points de discontinuité de $f : i \to \mathbb{R}$ monotone. Pour $x \in D$, posons $\phi(x) = ]f(x^-), f(x^+)[ \cap \mathbb{Q} \ne \emptyset$, i.e. $\phi : D \to \mathcal{P}(\mathbb{Q})$. Si $x < y$ alors $f(x^+) \le f(y^-)$, donc $\phi(x) \cap \phi(y) = \emptyset$ ; ainsi $\phi$ est injective ($x \ne y \Rightarrow \phi(x) \ne \phi(y)$) ; d'où $D$ est équipotent à $\phi(D) \subset \mathbb{Q}$, donc $D$ est au plus dénombrable.

</div>

## X. Dérivation des fonctions vectorielles de la variable réelle

### 1) Généralités sur la dérivation

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Dérivabilité en un point, application dérivée</span>

$i$ intervalle de $\mathbb{R}$, $a \in i$, $f : i \to E$ ($E$ evn). On dit que $f$ est dérivable en $a$ si $\tau : i \setminus &#92;&#123;a&#92;&#125; \to E$, $x \mapsto \frac{f(x) - f(a)}{x - a}$ admet une limite en $a$ ; si cette limite existe, elle est notée $f'(a) = \lim&#95;{x \to a} \frac{f(x) - f(a)}{x - a}$. Lorsque $f$ est dérivable en tout point de $i$, on note $f' = (x \mapsto f'(x)) : i \to E$ l'application dérivée de $f$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Dérivées à droite et à gauche</span>

$f : i \to E$, $a \in i$ avec $a \in ]a, +\infty[ \cap i$ : on dit que $f$ est dérivable à droite en $a$ si $\lim&#95;{x \to a,\ x > a} \frac{f(x) - f(a)}{x - a}$ existe ; cette limite est notée $f'&#95;{d}(a)$. De même, pour $a \in ]-\infty, a[ \cap i$, on définit la dérivée à gauche en $a$, notée $f'&#95;{g}(a)$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Conséquences</span>

(1) $f : i \to E$, $a \in i$ ; alors $f$ est dérivable en $a$ ssi $f$ est dérivable à gauche et à droite en $a$ avec $f'&#95;{g}(a) = f'&#95;{d}(a)$ ;

(2) si $f$ est dérivable en $a$, alors $f$ est continue en $a$ ;

(3) $f$ est dérivable en $a$ ssi $f$ admet un DL&#95;{1}(a).

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration de (2)</span>

$\lim&#95;{x \to a} \frac{f(x) - f(a)}{x - a} = f'(a)$, d'où $f(x) = f(a) + (x-a)&#42;f'(a) + (x-a)&#42;\varepsilon(x)$ avec $\lim&#95;{x \to a} \varepsilon(x) = 0$ ; d'où $f(x) = f(a) + (x-a)&#42;f'(a) + o(x-a)$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Rappel : notation $o$</span>

$f : i \to E$, $g : i \to E$, $a \in i$ : $f = o(g)$ en $a$ $\Leftrightarrow \forall \varepsilon > 0\ \exists V \in \mathcal{V}(a)\ \forall x \in V\ &#92;&#124;f(x)&#92;&#124; \le \varepsilon&#42;&#92;&#124;g(x)&#92;&#124;$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Notation</span>

$\mathscr{D}(i, E)$ désigne l'ensemble des fonctions $i \to E$ dérivables sur $i$ ; $\mathscr{D}(a, i, E)$ les fonctions $i \to E$ dérivables en $a$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème de composition des fonctions dérivables</span>

$i, j$ deux intervalles de $\mathbb{R}$, $a \in i$, $f : i \to \mathbb{R}$ avec $f(i) \subset j$, $f$ dérivable en $a$, et $g : j \to E$ dérivable en $f(a)$ ; alors $g \circ f$ est dérivable en $a$ et $(g \circ f)'(a) = f'(a)&#42;g'(f(a))$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit

$$
\varphi : y \mapsto \begin{cases} \frac{g(y) - g(f(a))}{y - f(a)} & \text{si } y \ne f(a) \\ g'(f(a)) & \text{si } y = f(a) \end{cases}
$$

$g$ dérivable en $f(a)$ $\Rightarrow \varphi$ continue en $f(a)$. De plus :

$$
\frac{g(f(x)) - g(f(a))}{x - a} = \frac{f(x) - f(a)}{x - a}\,\varphi(f(x)) \xrightarrow[x \to a]{} f'(a)\,g'(f(a))
$$

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Dérivabilité de $f^{-1}$</span>

$f : i \to j$ homéomorphisme de $i$ sur $j$, $x&#95;{0} \in i$ ; si $f$ est dérivable en $x&#95;{0}$ avec $f'(x&#95;{0}) \ne 0$, alors $f^{-1}$ est dérivable en $f(x&#95;{0})$ et $(f^{-1})'(f(x&#95;{0})) = \frac{1}{f'(x&#95;{0})}$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit

$$
u = \begin{cases} \frac{u - x_0}{f(u) - f(x_0)} & \text{si } u \ne x_0 \\ \frac{1}{f'(x_0)} & \text{si } u = x_0 \end{cases}
$$

Montrons que $x \mapsto \frac{f(x) - f(x&#95;{0})}{x - x&#95;{0}}$ est continue en $x&#95;{0}$ (somme et quotient de fonctions continues, car $f$ dérivable en $x&#95;{0}$) ; sa limite vaut $f'(x&#95;{0}) \ne 0$ ; comme $f^{-1}$ est continue sur $j$ (composée de fonctions continues), on obtient

$$
\lim_{y \to f(x_0)} \frac{f^{-1}(y) - x_0}{y - f(x_0)} = \frac{1}{f'(x_0)}
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Dérivation coordonnée par coordonnée (dimension finie)</span>

$E$ evn de dimension finie $p$ ($(E, &#92;&#124;&#92;&#124;&#95;&#92;&#124;)&#92;&#124;$), $i \to \mathbb{R}^p \simeq E$, $f = (f&#95;{1}, \dots, f&#95;{p})$, $a \in i$ ; alors $f$ est dérivable en $a$ ssi $\forall k\ f&#95;{k}$ est dérivable en $a$, et en ce cas $f'(a) = (f&#95;{1}'(a), \dots, f&#95;{p}'(a))$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$$
\frac{f(x) - f(a)}{x - a} = \left( \frac{f_1(x) - f_1(a)}{x-a}, \dots, \frac{f_p(x) - f_p(a)}{x-a} \right)
$$

On se ramène au théorème sur les limites : $g : i \to \mathbb{R}^p$, $x \mapsto (g&#95;{1}(x), \dots, g&#95;{p}(x))$ admet une limite en $a$ ssi $\forall k\ g&#95;{k}$ admet une limite en $a$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire (base de $E$)</span>

$E$ evn de dimension finie $p$, $(e&#95;{1}, \dots, e&#95;{p})$ base de $E$, $f : i \to E$, $x \mapsto f(x)$ ; alors $f(x) = \sum&#95;{k=1}^{p} f&#95;{k}(x)&#42;e&#95;{k}$ où $f&#95;{k} : i \to \mathbb{R}$. Et $f$ est dérivable en $a$ ssi $\forall k\ f&#95;{k}$ est dérivable en $a$, et alors $f'(a) = \sum&#95;{k=1}^{p} f&#95;{k}'(a)&#42;e&#95;{k}$.

</div>

### 2) Cas des fonctions numériques de la variable réelle

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Extremums</span>

$f : i \to \mathbb{R}$, $x&#95;{0} \in i$ :

1) $x&#95;{0}$ est un minimum local de $f$ si $\exists V \in \mathcal{V}(x&#95;{0})\ \forall x \in V \cap i\ f(x) \ge f(x&#95;{0})$ ;

2) $x&#95;{0}$ est un extremum local si c'est un max local ou un min local ;

3) $x&#95;{0}$ est un minimum global (absolu) si $\forall x \in i\ f(x&#95;{0}) \le f(x)$ (et max global).

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Lemme</span>

$f : i \to \mathbb{R}$, $x&#95;{0} \in i°$, $f$ dérivable en $x&#95;{0}$ ; si $x&#95;{0}$ réalise un extremum local de $f$ alors $f'(x&#95;{0}) = 0$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Supposons $x&#95;{0}$ max local de $f$ : $\exists V \in \mathcal{V}(x&#95;{0})\ \forall x \in V\ f(x) \le f(x&#95;{0})$ (le limite est un problème local). Si $x < x&#95;{0}$ : $\lim&#95;{x \to x&#95;{0},\ x < x&#95;{0}} \frac{f(x) - f(x&#95;{0})}{x - x&#95;{0}} \ge 0$, d'où $f'(x&#95;{0}) \ge 0$ car $f$ est dérivable en $x&#95;{0}$. Si $x > x&#95;{0}$ : $\lim&#95;{x \to x&#95;{0},\ x > x&#95;{0}} \frac{f(x) - f(x&#95;{0})}{x - x&#95;{0}} \le 0$, d'où $f'(x&#95;{0}) \le 0$. Donc $f'(x&#95;{0}) = 0$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Rolle</span>

$f \in \mathscr{C}([a,b], \mathbb{R}) \cap \mathscr{D}(]a,b[, \mathbb{R})$, $f(a) = f(b)$ ; alors $\exists c \in ]a,b[\ f'(c) = 0$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) Si $f$ est constante : ok.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration de Rolle (suite)</span>

2) Sinon $f([a,b]) = [m, M]$ avec $m < M$. Comme $f$ est continue sur le compact $[a,b]$, $\exists c \in [a,b]\ f(c) = \min&#95;{x \in [a,b]} f(x) = m$ et $\exists d \in [a,b]\ f(d) = \max&#95;{x \in [a,b]} f(x) = M$. Alors $c \in ]a,b[$ ou $d \in ]a,b[$ (car $f(a) = f(b)$) ; le lemme précédent assure que $f'(c) = 0$ (ou $f'(d) = 0$).

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Des accroissements finis</span>

$f \in \mathscr{C}([a,b], \mathbb{R}) \cap \mathscr{D}(]a,b[, \mathbb{R})$ ; alors $\exists c \in ]a,b[\ \frac{f(b) - f(a)}{b - a} = f'(c)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Posons $\varphi(x) = f(x) - \frac{f(b) - f(a)}{b - a}&#42;(x - a)$ ; alors $\varphi(a) = \varphi(b) = f(a)$ ; on applique Rolle à $\varphi$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Accroissements généralisés</span>

$\forall f, g \in \mathscr{C}([a,b], \mathbb{R}) \cap \mathscr{D}(]a,b[, \mathbb{R})$, $\exists c \in ]a,b[\ (f(b) - f(a))&#42;g'(c) - (g(b) - g(a))&#42;f'(c) = 0$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit

$$
\varphi : x \mapsto \begin{vmatrix} f(x) & g(x) & 1 \\ f(a) & g(a) & 1 \\ f(b) & g(b) & 1 \end{vmatrix} = f(x)*(g(b) - g(a)) - g(x)*(f(b) - f(a)) + (f(b)*g(a) - f(a)*g(b))
$$

On applique Rolle à $\varphi$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire (sens de variation)</span>

$f \in \mathscr{C}(I, \mathbb{R}) \cap \mathscr{D}(I°, \mathbb{R})$ ; alors :

- $f' \ge 0$ sur $I°$ $\Rightarrow$ $f$ « croissante » sur $I$ ;
- $f' \le 0$ sur $I°$ $\Rightarrow$ $f$ « décroissante » sur $I$ ;
- $f' = 0$ sur $I°$ $\Rightarrow$ $f$ constante sur $I$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">De Darboux (propriété de Darboux des fonctions dérivées)</span>

$i$ intervalle de $\mathbb{R}$, $f \in \mathscr{D}(i, \mathbb{R})$ ; alors $f'(i)$ est un intervalle.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\forall (a,b) \in i^2$ avec $a < b$, $\forall \lambda \in ]\min(f'(a), f'(b)), \max(f'(a), f'(b))[$, montrons $\exists x \in ]a,b[\ f'(x) = \lambda$.

1) Si $f'(a) < f'(b)$ : $\lambda = f'(a)$ convient ;

2) Si $f'(a) > f'(b)$ : $\lambda \in ]f'(b), f'(a)[$ ; montrons $\exists (u,v) \in ]a,b[^2$, $u < v$, $\varphi(u) = \varphi(v)$, avec $\varphi : x \mapsto f(x) - \lambda&#42;x$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration de Darboux (suite)</span>

Par l'absurde : si <span class="trnote" data-type="corrigé" data-page="018recto" data-note="lu sur le scan : ∀(u,v), φ(u)≠φ(v) (φ injective), et non φ(u)=φ(v)">$\varphi(u) \ne \varphi(v)$ pour $u \ne v$</span>... Or $\varphi$ est décroissante et continue, d'où strictement monotone ; d'où $\varphi'(a) = f'(a) - \lambda < 0$ et $\varphi'(b) = f'(b) - \lambda > 0$, absurde. D'où $\exists u \ne v$ avec $\varphi(u) = \varphi(v)$ ; par Rolle, $\exists c \in ]u,v[\ \varphi'(c) = 0$, i.e. $f'(c) = \lambda$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Application : $y' = E(y)$</span>

$\forall x \in \mathbb{R}\ y'(x) = E(y(x))$. Si $y$ est constante, alors $y'$ est constante. Sinon $\exists a < b$ avec $y'(a) \ne y'(b)$ ; par Darboux, $\exists x&#95;{0} \in ]a,b[$ tel que $y'(x&#95;{0}) = \lambda$ (entre $y'(a)$ et $y'(b)$) ; d'où <span class="trnote" data-type="inferé" data-page="018recto">$y' = \lambda&#42;y$ et $y(x) = \mu&#42;E(\lambda&#42;x)$</span>.

</div>

### 3) Dérivation de $b(f(x), g(x))$ et de $b$ bilinéaire continue

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Dérivation d'un produit bilinéaire</span>

$E&#95;{1}, E&#95;{2}, F$ evn, $i$ intervalle de $\mathbb{R}$, $a \in i$, $f : i \to E&#95;{1}$ et $g : i \to E&#95;{2}$ dérivables en $a$, $b : E&#95;{1} \times E&#95;{2} \to F$ bilinéaire continue ; alors $p : i \to F$, $x \mapsto p(x) = b(f(x), g(x))$ est dérivable en $a$ et

$$
p'(a) = b(f'(a), g(a)) + b(f(a), g'(a))
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

On cherche $\lim \frac{p(x) - p(a)}{x - a}$ :

$$
\frac{p(x) - p(a)}{x - a} = \frac{b(f(x), g(x)) - b(f(a), g(a))}{x - a} = b\left( \frac{f(x) - f(a)}{x - a}, g(x) \right) + b\left( f(a), \frac{g(x) - g(a)}{x - a} \right)
$$

Comme $f$ est dérivable en $a$, $\lim&#95;{x \to a} \frac{f(x) - f(a)}{x - a} = f'(a)$ et $\lim&#95;{x \to a} g(x) = g(a)$ ($b$ continue) ; de plus $\lim&#95;{x \to a} \frac{g(x) - g(a)}{x - a} = g'(a)$. D'où $\lim \frac{p(x) - p(a)}{x - a} = p'(a) = b(f'(a), g(a)) + b(f(a), g'(a))$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Application</span>

$E&#95;{1} = E&#95;{2} = E$ evn, $F = \mathbb{R}$, $i$ intervalle de $\mathbb{R}$, $f, g : i \to E$ dérivables, $b : E \times E \to \mathbb{R}$ bilinéaire continue (en dimension finie) ; alors $x \mapsto (f \mid g)(x)$ est dérivable et $p'(a) = (f'(a) \mid g(a)) + (f(a) \mid g'(a))$.

Exemple : $E&#95;{1} = E&#95;{2} = E = \mathbb{R}$ (unité de dimension 1), $b$ = produit usuel : $p'(a) = f'(a)&#42;g(a) + f(a)&#42;g'(a)$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Dérivation d'une forme $n$-linéaire</span>

$E&#95;{1}, \dots, E&#95;{n}, F$ ($n+1$) evn, $i$ intervalle de $\mathbb{R}$, $a \in i$, $\forall k \in [&#92;&#33;[1, n]&#92;&#33;]\ f&#95;{k} : i \to E&#95;{k}$ dérivable en $a$, $\varphi : E&#95;{1} \times \dots \times E&#95;{n} \to F$ $n$-linéaire continue ; alors $p : i \to F$, $x \mapsto p(x) = \varphi(f&#95;{1}(x), \dots, f&#95;{n}(x))$ est dérivable en $a$ et

$$
p'(a) = \sum_{k=1}^{n} \varphi(f_1(a), \dots, f_{k-1}(a), f_k'(a), f_{k+1}(a), \dots, f_n(a))
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$$
\frac{p(x) - p(a)}{x - a} = \sum_{k=1}^{n} \varphi\left( f_1(a), \dots, f_{k-1}(a), \frac{f_k(x) - f_k(a)}{x - a}, f_{k+1}(a), \dots, f_n(a) \right) \xrightarrow[x \to a]{} \sum_{k=1}^{n} \varphi(f_1(a), \dots, f_k'(a), \dots, f_n(a))
$$

(par continuité de $\varphi$).

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Application : dérivée d'un déterminant</span>

$i$ intervalle de $\mathbb{R}$, $A : i \to \mathcal{M}&#95;{n}(\mathbb{R})$, $x \mapsto A(x) = (a&#95;{ij}(x))$ ; alors $p : i \to \mathbb{R}$, $x \mapsto p(x) = \det A(x)$ est dérivable et

$$
p'(a) = \sum_{j=1}^{n} \det(C_1(a), \dots, C_j'(a), \dots, C_n(a))
$$

où $C&#95;{j}(x) = (a&#95;{1j}(x), \dots, a&#95;{nj}(x))^T$ (base de $\mathcal{M}&#95;{n,1}(\mathbb{R})$), via $\psi : (\mathcal{M}&#95;{n,1}(\mathbb{R}))^n \to \mathbb{R}$, $(u&#95;{1}, \dots, u&#95;{n}) \mapsto \det(u&#95;{1}, \dots, u&#95;{n})$, $n$-linéaire continue.

</div>

### 4) Inégalité des accroissements finis et applications

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">(IAF)</span>

$a < b$, $E$ evn, $f : [a,b] \to E$, $g : [a,b] \to \mathbb{R}$ ; $f \in \mathscr{C}([a,b], E) \cap \mathscr{D}(]a,b[, E)$, $g \in \mathscr{C}([a,b], \mathbb{R}) \cap \mathscr{D}(]a,b[, \mathbb{R})$ ; on suppose $\forall x \in ]a,b[\ &#92;&#124;f'(x)&#92;&#124; \le g'(x)$ ; alors

$$
\|f(b) - f(a)\| \le g(b) - g(a)
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

On prend $\varepsilon > 0$ fixé mais quelconque ; posons

$$
\varphi_\varepsilon : [a,b] \to \mathbb{R},\quad x \mapsto \|f(x) - f(a)\| - (g(x) - g(a)) - \varepsilon(x - a)
$$

et $U&#95;{\varepsilon} = &#92;&#123; x \in [a,b] \mid \varphi&#95;{\varepsilon}(x) \le \varepsilon &#92;&#125;$. Alors $U&#95;{\varepsilon} \ne \emptyset$ car $a \in U&#95;{\varepsilon}$ ; toute partie majorée non vide de $\mathbb{R}$ admet une borne sup, $U&#95;{\varepsilon} \subset [a,b]$ ; soit $c = \sup U&#95;{\varepsilon}$ ; on a $c > a$ ; par continuité de $\varphi&#95;{\varepsilon}$, $\varphi&#95;{\varepsilon}(c) = 0$ ; il existe $\delta > 0$ tel que $\forall x \in ]c, c+\delta[\ \varphi&#95;{\varepsilon}(x) \le \frac{\varepsilon}{2}$ ; d'où $c = \max U&#95;{\varepsilon}$. Supposons $c < b$ ; exploitons la dérivabilité de $f$ et $g$ en $c$ : $\forall x \in ]c, c+\delta[$ :

$$
\left\| \frac{f(x) - f(c)}{x - c} - f'(c) \right\| \le \frac{\varepsilon}{3} \quad\text{et}\quad \frac{g(x) - g(c)}{x - c} - g'(c) \le \frac{\varepsilon}{3}
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration de l'IAF (suite)</span>

$\forall x \in ]c, c+\delta[\ &#92;&#124;f(x) - f(c)&#92;&#124; \le g(x) - g(c) + \varepsilon(x - c) + \frac{\varepsilon}{2}$. Par hypothèse $c \in U&#95;{\varepsilon}$ donc $\varphi&#95;{\varepsilon}(c) \le \varepsilon$. Montrons que $\forall x \in ]c, c+\delta[\cap U&#95;{\varepsilon}$... :

$$
\|f(x) - f(a)\| \le \|f(x) - f(c)\| + \|f(c) - f(a)\| \le g(x) - g(c) + \varepsilon(x-c) + \frac{\varepsilon}{2} + g(c) - g(a) + \varepsilon(c-a) + \varepsilon
$$

donc $\sup U&#95;{\varepsilon} > c$, absurde ; d'où $b = c$. Ainsi $\forall \varepsilon > 0\ b \in U&#95;{\varepsilon}$, i.e. $&#92;&#124;f(b) - f(a)&#92;&#124; \le g(b) - g(a) + \varepsilon(b-a) + \varepsilon$. Lemme : si $u, v \in \mathbb{R}$ et $\forall \varepsilon > 0\ u \le v + \varepsilon$ alors $u \le v$ (si on veut une relation indépendante de la position de $c$ par rapport à $b$).

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">IAF</span>

$(a,b) \in \mathbb{R}^2$, $f \in \mathscr{C}([a,b], E) \cap \mathscr{D}(]a,b[, E)$, $g \in \mathscr{C}([a,b], \mathbb{R}) \cap \mathscr{D}(]a,b[, \mathbb{R})$, $\forall x \in ]a,b[\ &#92;&#124;f'(x)&#92;&#124; \le g'(x)$ ; alors $&#92;&#124;f(b) - f(a)&#92;&#124; \le g(b) - g(a)$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Limite $C^1$ de l'IAF</span>

$E$ evn de dimension finie, $f \in \mathscr{C}^1([a,b], E)$, $g \in \mathscr{C}^1([a,b], \mathbb{R})$ (i.e. $f$ dérivable en tout point de $[a,b]$ et $f' : [a,b] \to E$ continue) ; alors $&#92;&#124;f(b) - f(a)&#92;&#124; \le g(b) - g(a)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

On se ramène au cas d'égalité. $E$ evn de dimension finie $p$, $(e&#95;{1}, \dots, e&#95;{p})$ base de $E$ ; $f(x) = \sum&#95;{i=1}^{p} f&#95;{i}(x)&#42;e&#95;{i}$ avec $f&#95;{i} \in \mathscr{C}^1([a,b], \mathbb{R})$ ; on pose $W(x) = \sum&#95;{i=1}^{p} \int_a^x &#124;f&#95;{i}'&#124;$ (astuce du choix de la base). On a $&#92;&#124; \int_a^b W(x)&#92;&#44;dx &#92;&#124; \le \int_a^b &#92;&#124;W(x)&#92;&#124;&#92;&#44;dx$. Comme $f \in \mathscr{C}^1([a,b], E)$ : $f(b) - f(a) = \int_a^b f'(t)&#92;&#44;dt$, donc

$$
\|f(b) - f(a)\| = \left\| \int_a^b f'(t)\,dt \right\| \le \int_a^b \|f'(t)\|\,dt = \int_a^b g'(t)\,dt = g(b) - g(a)
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire</span>

$f : [a,b] \to E$, $f \in \mathscr{C}([a,b], E) \cap \mathscr{D}(]a,b[, E)$ et $\sup&#95;{x \in ]a,b[} &#92;&#124;f'(x)&#92;&#124;$ existe dans $\mathbb{R}$ ; alors

$$
\|f(b) - f(a)\| \le (b - a)*\sup_{x \in ]a,b[} \|f'(x)\|
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration du corollaire</span>

$M = \sup&#95;{x \in [a,b]} &#92;&#124;f'(x)&#92;&#124; \in \mathbb{R}&#95;{+}$ ; soit $g : [a,b] \to \mathbb{R}$, $x \mapsto M&#42;x$ ; alors $g'(x) = M \ge &#92;&#124;f'(x)&#92;&#124;$ ; d'où (TAF) $&#92;&#124;f(b) - f(a)&#92;&#124; \le M&#42;(b - a)$. Rq : on ne suppose plus $a < b$, donc $&#92;&#124;f(a) - f(b)&#92;&#124; \le M&#42;&#124;b - a&#124;$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Application du TAF</span>

(1) $i$ intervalle de $\mathbb{R}$ (non réduit à un point), $f \in \mathscr{C}(i, E) \cap \mathscr{D}(i°, E)$ ; alors :

1) si $\forall x \in i°\ &#92;&#124;f'(x)&#92;&#124; \le k$ alors $f$ est $k$-lipschitzienne sur $i$ ;

2) si $\forall x \in i°\ &#92;&#124;f'(x)&#92;&#124; = 0$ alors $f$ est constante sur $i$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\forall x \in i\ \forall h \in i$ avec $x + h \in i$ : $&#92;&#124;f(x+h) - f(x)&#92;&#124; \le k&#42;&#124;h&#124;$. Comme $&#92;&#124;f'&#92;&#124;$ est continue et par passage à la limite $&#92;&#124;f'(x)&#92;&#124; \le k$ ; donc $\forall a, b \in i$, $a < b$, $\forall x \in ]a,b[\ &#92;&#124;f'(x)&#92;&#124; \le k$ ; d'où $&#92;&#124;f(b) - f(a)&#92;&#124; \le k&#42;&#124;b - a&#124;$. 2) On applique 1) avec $k = 0$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">(2) Prolongement $C^1$ en une borne (espace complet)</span>

$E$ **complet** (banach), $f : ]a,b[ \to E$, $f \in \mathscr{D}(]a,b[, E)$ et $\lim&#95;{x \to a,\ x \ne a} f'(x)$ existe et vaut $\lambda \in E$ ; alors 1) $f$ admet un seul prolongement continu en $a$ et 2) $\tilde f$ est dérivable sur <span class="trnote" data-type="corrigé" data-page="019verso" data-note="lu sur le scan : f̃ dérivable sur [a,b[ (et non ]a,b[)">$[a,b[$</span> et « atterrit » en $a$ : $\tilde f'(a) = \lambda$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Exploitons $\lim&#95;{x \to a} f'(x) = \lambda$ : $\forall \varepsilon > 0\ \exists \alpha > 0\ \forall x \in ]a, a+\alpha[\ &#92;&#124;f'(x) - \lambda&#92;&#124; \le \varepsilon$. Par l'IAF : $\forall (u,v) \in ]a, a+\alpha[^2\ &#92;&#124;f(u) - f(v)&#92;&#124; \le k&#42;&#124;u - v&#124;$. Soit $\varepsilon > 0$, on prend $\min(\alpha, \varepsilon)$ : $\forall (u,v) \in ]a, a+\delta[^2\ &#92;&#124;f(u) - f(v)&#92;&#124; \le \varepsilon$. Par le critère de Cauchy, il existe une limite de $f$ en $a$ (unicité, $E$ complet) ; soit

$$
\tilde f : [a,b[ \to E,\quad x \mapsto \begin{cases} f(x) & \text{si } x \in ]a,b[ \\ \lim_{x \to a} f(x) & \text{si } x = a \end{cases}
$$

$\tilde f \in \mathscr{C}([a,b[, E)$. Montrons que $\tilde f$ est dérivable en $a$ : soit $F : [a,b[ \to E$, $x \mapsto F(x) = \int_a^x (f'(t) - \lambda)&#92;&#44;dt$. Par l'IAF : $&#92;&#124;F(x) - F(a)&#92;&#124; \le \varepsilon&#42;(x - a)$, i.e. $&#92;&#124;(f(x) - f(a)) - \lambda&#42;x - (f(a) - \lambda&#42;a)&#92;&#124; \le \varepsilon&#42;(x - a)$, i.e. $&#92;&#124; \frac{f(x) - f(a)}{x - a} - \lambda &#92;&#124; \le \varepsilon$ ; i.e. $\tilde f$ est dérivable en $a$ et $\tilde f'(a) = \lambda$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">(1) Autre version de l'appl 2 (on ne suppose plus $E$ complet, mais de dimension finie)</span>

$f : ]a,b[ \to E$ continue, $f \in \mathscr{D}(]a,b[, E)$ avec $\lim&#95;{x \to a} f'(x) = \lambda \in E$ ; alors $\tilde f : [a,b[ \to E$, $x \mapsto f(x)$ si $x \in ]a,b[$, $\lim&#95;{x \to a} f(x)$ si $x = a$, est dérivable en $a$ ($\tilde f'(a) = \lambda$).

Démonstration : cas particulier de l'appl 2 sur un evn de dimension finie (qui est complet).

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">(2) Dérivabilité en un point à partir de la limite de $f'$</span>

$i$ intervalle de $\mathbb{R}$ (non réduit à un point), $a \in i$, $f \in \mathscr{C}(i, E) \cap \mathscr{D}(i \setminus &#92;&#123;a&#92;&#125;, E)$ ; on suppose $\lim&#95;{x \to a,\ x \ne a} f'(x) = \lambda \in E$ ; alors $f$ est dérivable en $a$ et $f'(a) = \lambda$.

**Attention** : si la continuité de $f$ sur $i$ n'est pas assurée, le résultat est faux.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Il suffit de faire la démonstration pour $a^+$ ; car si $a \in i°$ on se ramène à l'appl 2 ; on applique l'appl 2 sur $]a, a+\alpha[$ et $]a-\alpha, a[$ : $f'(a^+) = f'(a^-) = \lambda$.

</div>

<div class="bloc contre-exemple" markdown="1">
<span class="bloc-titre">Contre-exemple classique</span>

$f : [0,1] \to \mathbb{R}$, $x \mapsto x^2&#42;\sin\frac{1}{x}$ si $x \ne 0$, $f(0) = 0$ ; alors $f \in \mathscr{C}([0,1], \mathbb{R})$ et $\lim&#95;{x \to 0} \frac{f(x) - f(0)}{x} = 0 = f'(0)$ ; mais pour $x \ne 0$, $f'(x) = 2x&#42;\sin\frac{1}{x} - \cos\frac{1}{x}$ n'a pas de limite en $0$ : avec $X&#95;{n} = \frac{1}{2n\pi}$, $f'(X&#95;{n}) = -\cos(2n\pi) = -1$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

<span class="trnote" data-type="illisible" data-page="020recto">ex⁺ : « déf cste TAF » ; si min de la norme réelle et IAF de $f'$ utilisables ; $f(1) = &#124;\omega&#124; = 0$ ; $\forall x \ne 0$ le TAF donne une forme d'égalité…</span>

</div>

### 5) Dérivabilité d'ordre $n$, et fonctions $C^n$

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Dérivée d'ordre 2 en un point</span>

$f : i \to E$, $a \in i$ ; $f$ admet une dérivée d'ordre 2 en $a$ si :

1) $f'$ existe en un voisinage de $a$ ;

2) $f'$ est continue en $a$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Dérivée d'ordre $n$ en un point</span>

$f : i \to E$, $a \in i$, $n \ge 2$ ; $f$ admet une dérivée d'ordre $n$ en $a$ si :

1) $f^{(n-1)}$ existe en un voisinage de $a$ ;

2) $f^{(n-1)}$ admet une dérivée continue en $a$ ;

on note alors $f^{(n)}(a) = (f^{(n-1)})'(a)$.

Notation : $f^{(0)} = f$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Classe $C^1$</span>

$f : i \to E$ est de classe $C^1$ sur $i$ si $f \in \mathscr{D}(i, E)$ et $f'$ est continue sur $i$. On pose $\mathscr{C}^0(i, E) = \mathscr{C}(i, E)$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Classe $C^n$</span>

On dit que $f : i \to E$ est de classe $C^n$ sur $i$ ($\mathscr{C}^n(i, E)$) si $f$ est de classe $C^{n-1}$ sur $i$ et $f^{(n-1)}$ est dérivable sur $i$ avec $f^{(n)}$ continue sur $i$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Classe $C^1$ par morceaux</span>

$f : [a,b] \to E$ est de classe $C^1$ par morceaux sur $[a,b]$ s'il existe une subdivision croissante finie $a = a&#95;{0} < a&#95;{1} < \dots < a&#95;{n} = b$ telle que $\forall k$, <span class="trnote" data-type="inferé" data-page="020verso" data-note="accolade fermante orpheline supprimée">$f&#124;&#95;]a&#95;{k}, a&#95;{k+1}[$</span> se prolonge en une application de classe $C^1$ sur $[a&#95;{k}, a&#95;{k+1}]$ (prolongement).

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Rq</span>

Si $f : i \to \mathbb{R}$ est de classe $C^k$ par morceaux et si sa restriction à tout segment de $i$ est de classe $C^k$ par morceaux, alors $f$ est de classe $C^k$ par morceaux.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">De Leibniz</span>

$E&#95;{1}, E&#95;{2}, F$ evn, $i$ intervalle de $\mathbb{R}$, $b : E&#95;{1} \times E&#95;{2} \to F$ bilinéaire continue ; $f : i \to E&#95;{1}$, $g : i \to E&#95;{2}$ $n$ fois dérivables sur $V(a)$ ; alors $p : i \to F$, $x \mapsto p(x) = b(f(x), g(x))$ est $n$ fois dérivable sur $V(a)$ et

$$
\forall x \in V(a),\quad p^{(n)}(x) = \sum_{k=0}^{n} \binom{n}{k}\, b(f^{(k)}(x), g^{(n-k)}(x))
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Composition de fonctions $C^n$</span>

$i, j$ intervalles de $\mathbb{R}$, $f : i \to \mathbb{R}$, $g : j \to E$, $f(i) \subset j$, $f \in \mathscr{C}^n(i, \mathbb{R})$, $g \in \mathscr{C}^n(j, E)$ ; alors $g \circ f \in \mathscr{C}^n(i, E)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (récurrence)</span>

Init $n = 1$ : $(g \circ f)' = (g' \circ f)&#42;f'$ est continue, donc $g \circ f \in \mathscr{C}^1(i, E)$. Avec $b : \mathbb{R} \times E \to E$ bilinéaire continue, $(\lambda, x) \mapsto \lambda&#42;x$ : $(g \circ f)'(x) = f'(x)&#42;g'(f(x))$. Si $f \in \mathscr{C}^k(i, \mathbb{R})$ et $g \in \mathscr{C}^k(j, E)$ alors $g \circ f \in \mathscr{C}^k(i, E)$ ; i.e. si $(g \circ f)' \in \mathscr{C}^{k-1}(i, E)$ alors $g \circ f \in \mathscr{C}^k(i, E)$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$i$, $j$ intervalles de $\mathbb{R}$, $n \geq 1$, $n \in \mathbb{N}$. On dit que $f$ est un $\mathscr{C}^n$-difféomorphisme de $i$ sur $j$ si :

1) $f$ bij de $i$ sur $j$ ;

2) $f \in \mathscr{C}^n(]i,j[)$ ;

3) <span class="trnote" data-type="corrigé" data-page="021recto" data-note="lu sur le scan : 3) f⁻¹ ∈ C^n(j,i) (et non f' ∈ C^0)">$f^{-1} \in \mathscr{C}^n(j,i)$</span>

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème ($\mathscr{C}^n$-difféomorphisme)</span>

$i$, $j$ intervalles, $n \in \mathbb{N}^&#42;$ ; $f$ homéomorphe de $i$ sur $j$, $f \in \mathscr{C}^n(]i,j[)$ ; alors $f$ et $f^{-1}$ sont des $\mathscr{C}^n$-difféomorphismes si et seulement si $\forall x \in i,\ f'(x) \neq 0$.

</div>

<div class="bloc contre-exemple" markdown="1">
<span class="bloc-titre">Contre-exemple</span>

$f : \mathbb{R} \to \mathbb{R}$, $x \mapsto x^3$ ; $f'(0) = 0$ ; $f \in \mathscr{C}^\infty(\mathbb{R},\mathbb{R})$ mais $f$ n'est pas un $\mathscr{C}^n$-difféomorphisme ; $f$ est un homéomorphe de $\mathbb{R}$ sur $\mathbb{R}$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (condition nécessaire)</span>

$&#124;f'&#124; = &#124;3x^2&#124;$ ; $f'((f^{-1})\circ f) = 1$ ; $f'(u) \neq 0\ \forall u \in i$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Conséquence</span>

$n = 1$ : $f' \neq 0\ \forall x \in i$ et $f$ homéo ; alors $f^{-1}$ est dérivable et $(f^{-1})' = \dfrac{1}{f'\circ f^{-1}}$.

Généralisation : $f \in \mathscr{C}^n$ et $f'$ continue, alors $f^{-1} \in \mathscr{C}^n$, d'où $(f^{-1})'$ continue ; $(f^{-1})' \in \mathscr{C}^0(i,j)$ ; <span class="trnote" data-type="inferé" data-page="021recto" data-note="lecture peu sûre de cette ligne">$H(b) = \dfrac{1}{f'(f^{-1}(b))}$</span> ; idem.

</div>

## XI. Formules de Taylor

### 1) Inégalité de Taylor-Lagrange

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

Soit $f : [a,b] \to E$, $E$ evn, on suppose $f$ de classe $\mathscr{C}^n$ sur $[a,b]$ (ou $]a,b[$) ; alors $\exists M \geq 0$ tel que, pour tout $x \in ]\min(a,b),\max(a,b)[$ :

$$
\left\|f(b) - \sum_{k=0}^{n}\frac{(b-a)^k}{k!}f^{(k)}(a)\right\| \leq M\frac{|b-a|^{n+1}}{(n+1)!}
$$

avec $M = \sup&#95;{[a,b]}&#92;&#124;f^{(n+1)}&#92;&#124;&#95;{\infty}$ (ou sur $[b,a]$).

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

L'inégalité de Taylor-Lagrange est une inégalité globale.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Idée : utiliser l'IAF. On pose, pour $x \in [a,b]$ :
$$
\varphi(x) = f(b) - \sum_{k=0}^{n}\frac{(b-x)^k}{k!}f^{(k)}(x)
= f(b) - f(x) - \sum_{k=1}^{n}\frac{(b-x)^k}{k!}f^{(k)}(x)
$$
$\varphi \in \mathscr{C}^1$ et :
$$
\varphi'(x) = -f'(x) - \sum_{k=1}^{n}\left[-\frac{(b-x)^{k-1}}{(k-1)!}f^{(k)}(x) + \frac{(b-x)^k}{k!}f^{(k+1)}(x)\right]
$$
En posant $\ell = k-1$ (somme télescopique) :
$$
\varphi'(x) = \sum_{\ell=0}^{n-1}\frac{(b-x)^{\ell}}{\ell!}f^{(\ell+1)}(x) - \sum_{k=1}^{n}\frac{(b-x)^k}{k!}f^{(k+1)}(x) = -\frac{(b-x)^n}{n!}f^{(n+1)}(x)
$$
D'où, pour tout $x \in ]\min(a,b),\max(a,b)[$ : &#92;&#124;\varphi'(x)&#92;&#124; \leq M\dfrac{&#124;b-x&#124;^n}{n!}.

(1) si $a < b$ : $g(x) = -M\dfrac{(b-x)^{n+1}}{(n+1)!}$ ; (2) si $b < a$ : $g(x) = M\dfrac{(b-x)^{n+1}}{(n+1)!}$ ; alors &#92;&#124;\varphi&#92;&#124; \leq g sur $[a,b]$.

D'après l'IAF : &#92;&#124;\varphi(b) - \varphi(a)&#92;&#124; \leq &#124;g(b) - g(a)&#124;, d'où, comme $\varphi(b) = 0$ :
$$
\|\varphi(a)\| = \left\|f(b) - \sum_{k=0}^{n}\frac{(b-a)^k}{k!}f^{(k)}(a)\right\| \leq M\frac{(b-a)^{n+1}}{(n+1)!}
$$

</div>

### 2) La formule de Taylor avec reste intégral

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

Soit $f \in \mathscr{C}^{n+1}([a,b],E)$ ; alors :
$$
f(b) = \sum_{k=0}^{n}\frac{(b-a)^k}{k!}f^{(k)}(a) + \int_a^b \frac{(b-t)^n}{n!}f^{(n+1)}(t)\,dt
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Cette formule se généralise d'où le cas de l'intégration, avec $f$ de classe $\mathscr{C}^{n+1}$ sur $]a,b[$ et $\mathscr{C}^n$ sur $[a,b]$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Par récurrence. $n = 0$ : $f \in \mathscr{C}^1([a,b],\mathbb{R})$. Sens de primitivation : pour tout $f \in \mathscr{C}^1([a,b],\mathbb{R})$ :
$$
f(b) = f(a) + \int_a^b f'(t)\,dt
$$
Gén : on utilise une IPP :
$$
\int_a^b \frac{(b-t)^{n-1}}{(n-1)!}f^{(n)}(t)\,dt = \left[-\frac{(b-t)^n}{n!}f^{(n)}(t)\right]_a^b + \int_a^b \frac{(b-t)^n}{n!}f^{(n+1)}(t)\,dt
$$
d'où :
$$
f(b) = \sum_{k=0}^{n}\frac{(b-a)^k}{k!}f^{(k)}(a) + \int_a^b \frac{(b-t)^n}{n!}f^{(n+1)}(t)\,dt
$$

</div>

### 3) Formule de Taylor-Young

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$a \in \mathbb{R}$, $V \in \mathcal{V}(a)$ ; $f : V \to E$ et $f$ est $n$ fois dérivable en $a$ ; alors :
$$
\lim_{x\to a}\frac{1}{(x-a)^n}\left(f(x) - \sum_{k=0}^{n}\frac{(x-a)^k}{k!}f^{(k)}(a)\right) = 0
$$
Ainsi s'écrit aussi : $f(x) = \sum&#95;{k=0}^{n}\dfrac{(x-a)^k}{k!}f^{(k)}(a) + o((x-a)^n)$ (quand $x \to a$).

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Rappels : notations de Landau ($o$, $O$, $\sim$)</span>

$f$, $g : I \to E$, $x_0 \in \overline{I}$ (notation de Landau) :

- $f = o(g)$ $(x_0)$ : $f$ est négligeable devant $g$ au voisinage de $x_0$ : $\forall \varepsilon > 0\ \exists U \in \mathcal{V}(x_0)&#124; \forall x \in U,\ &#92;&#124;f(x)&#92;&#124; \leq \varepsilon&#92;&#124;g(x)&#92;&#124;$
- $f = O(g)$ $(x_0)$ : $f$ est dominée par $g$ au voisinage de $x_0$ : $\exists M > 0\ \exists U \in \mathcal{V}(x_0)&#124; \forall x \in U,\ &#92;&#124;f(x)&#92;&#124; \leq M&#92;&#124;g(x)&#92;&#124;$
- $f \sim g$ $(x_0)$ ssi $f - g = o(g)$ $(x_0)$

Si $f = o(g)$ $(x_0)$, alors $f = O(g)$ $(x_0)$.

Les définitions s'acceptent aussi pour les suites à valeurs dans un evn.

**Extension** : $f, g : I \to E$, $x_0 \in \overline{I}$ ; $f = o(g)$ : $\forall \varepsilon > 0\ \exists U \in \mathcal{V}(x_0)\ \forall x \in U \cap I,\ &#92;&#124;f(x)&#92;&#124; \leq \varepsilon&#92;&#124;g(x)&#92;&#124;$ ; $f = O(g)$ : $\exists M > 0\ \exists U \in \mathcal{V}(x_0)\ \forall x \in U \cap I,\ &#92;&#124;f(x)&#92;&#124; \leq M&#92;&#124;g(x)&#92;&#124;$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (Taylor-Young)</span>

Par récurrence sur $n \geq 1$ :
$$
\lim_{x\to a}\frac{f(x) - \sum_{k=0}^{n}\frac{(x-a)^k}{k!}f^{(k)}(a)}{(x-a)^n} = 0
$$
qui est la déf de la dérivabilité $n$-ième.

$\Pi(n)$ : $f$ est $n$ fois dérivable en $a$ et $\lim&#95;{x\to a}\frac{1}{(x-a)^n}\left(f(x) - \sum&#95;{k=0}^{n}\frac{(x-a)^k}{k!}f^{(k)}(a)\right) = 0$.

Comme $f'$ est $n$ fois dérivable en $a$, $f'$ est $(n-1)$ fois dérivable en $a$ ; on applique la récurrence à $f'$ :
$$
\lim_{x\to a}\frac{1}{(x-a)^{n-1}}\left(f'(x) - \sum_{k=0}^{n-1}\frac{(x-a)^k}{k!}f^{(k+1)}(a)\right) = 0
$$
On pose $R(x) = f(x) - \sum&#95;{k=0}^{n}\frac{(x-a)^k}{k!}f^{(k)}(a)$.

$\forall \varepsilon > 0\ \exists \alpha > 0$, $x \in ]a-\alpha,a+\alpha[\setminus&#92;&#123;a&#92;&#125; \Rightarrow &#92;&#124;R(x)&#92;&#124; \leq \varepsilon&#124;x-a&#124;^n$, i.e. $&#92;&#124;R'(x)&#92;&#124; \leq \varepsilon&#124;x-a&#124;^{n-1}$.

Suivant 2 cas : <span class="trnote" data-type="inferé" data-page="022recto" data-note="fonction auxiliaire de majoration">$g(x) = \varepsilon\frac{(x-a)^n}{n}$ (si $x \geq a$), $g(x) = \varepsilon\frac{(a-x)^n}{n}$ (si $x < a$)</span>.

IAF : pour $x \in ]a-\alpha,a+\alpha[\setminus&#92;&#123;a&#92;&#125;$ : &#92;&#124;R(x) - R(a)&#92;&#124; \leq &#124;g(x) - g(a)&#124;.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (fin : Taylor avec reste intégral et Taylor-Lagrange)</span>

Soit $M = \sup&#95;{t\in[a,b]}&#92;&#124;f^{(n+1)}(t)&#92;&#124;$, $f \in \mathscr{C}^{n+1}([a,b],\mathbb{R})$.
$$
\begin{aligned}
\left\|f(b) - \sum_{k=0}^{n}\frac{(b-a)^k}{k!}f^{(k)}(a)\right\|
&= \left\|\int_a^b \frac{(b-t)^n}{n!}f^{(n+1)}(t)\,dt\right\| \\
&\leq \int_a^b \frac{(b-t)^n}{n!}\|f^{(n+1)}(t)\|\,dt \\
&\leq \frac{M}{n!}\int_a^b (b-t)^n\,dt \leq M\frac{(b-a)^{n+1}}{(n+1)!}
\end{aligned}
$$

</div>

## XII. Exercices d'analyse

<ol class="enonces">
<li>Nature de $\sum u_n$ où $u_n = \operatorname{Argch}\left(\frac{n+1}{n}\right)$ ; $u_n = \dfrac{(-1)^n}{\sqrt{n+(-1)^n}}$.</li>
<li>Soit $(u_n)&#95;{n\geq 1}$ une suite positive. Pour tout $n \geq 1$, on pose : $v_n = \dfrac{u_n}{\prod&#95;{k=1}^{n}(1+u_k)}$. Montrer que $\sum v_n$ CV ; et que, lorsque $\sum u_n$ DV, on a : $\sum&#95;{n=1}^{+\infty} v_n = 1$.</li>
<li>$B$ boule unité fermée de $\mathbb{R}^n$ ; $f : B \to \mathbb{R}$. On suppose que : $\forall x \in \mathbb{R}$, $f^{-1}(]x,+\infty[)$ est fermée. Mq. $f$ est majorée et atteint sa borne supérieure.</li>
<li>$n \in \mathbb{N}^&#42;$. Existence et calcul de $I = \int_1^{+\infty}\dfrac{dx}{x\sqrt{1+x^n+x^{2n}}}$</li>
<li>$f : [0,1] \to \mathbb{R}$, dérivable sur $]0,1[$. On suppose : $\exists k > 0\ \forall x \in ]0,1[,\ &#124;xf'(x) - f(x) + f(0)&#124; \leq kx^2$. Mq. $f$ est dérivable en $0$.</li>
<li>$f \in \mathscr{C}^1([1,+\infty[,\mathbb{R}^&#42;)$, $\lim&#95;{+\infty}\dfrac{f'}{f} = \lambda < 0$. Nature de $\sum f(n)$.</li>
<li>$f \in \mathscr{C}^2(\mathbb{R},\mathbb{R})$, majorée, $f'' \geq 0$. Mq. $f$ est constante.</li>
<li>Nature de $\sum u_n$ où $u_n = (n+1)^{\frac{n+1}{n}} - (n-1)^{\frac{n-1}{n}}$, $n \geq 2$.</li>
<li>$f : [0,1] \to \mathbb{R}$, continue en $0$, tq. $\lim&#95;{h\to 0^+}\dfrac{f(2h)-f(h)}{h}$ existe. Mq. $f$ dérivable en $0$.</li>
</ol>

<!-- verso non utilisé (page blanche) -->

## XIII. Exercices (TD 30/11/94)

<ol class="enonces">
<li>Nature de la suite $(u_n)&#95;{n\geq 1}$ où $u_n = \sum&#95;{k=0}^{n}\dfrac{1}{\binom{n}{k}}$.</li>
<li>Caractériser les réels $a$ tels que la suite $(u_n)&#95;{n \geq 0}$ définie par : $u_0 = a$, $\forall n \geq 0,\ u&#95;{n+1} = 2u_n - n^2$, vérifie $u_n \geq 0$ pour tout $n \geq 0$.</li>
<li>$\mathcal{V}(x_0)$ = voisinage de $x_0$ de $\mathbb{R}$ ; $f : \mathcal{V}(x_0) \to \mathbb{R}$, continue en $x_0$. Mq. $f$ est dérivable en $x_0$ ssi $\lim&#95;{h\to 0^+,\ k\to 0^+}\dfrac{f(x_0+h) - f(x_0-k)}{h+k}$ existe.</li>
<li>$f : I \to \mathbb{R}&#95;+^&#42;$. Mq. $\ln f$ est convexe ssi $\forall n \in \mathbb{N}^&#42;,\ f^{1/n}$ convexe.</li>
<li>Déterminer les fonctions dérivables $f : \mathbb{R} \to \mathbb{R}$ telles que $\forall (x,y) \in \mathbb{R}^2,\ f(x + yf(x)) = f(x)f(y)$.</li>
<li>$B$ boule fermée unité de $\mathbb{R}^n$ ; $f : B \to \mathbb{R}$ t.q. $\forall x \in \mathbb{R}$, $f^{-1}([x,+\infty[)$ est fermée. Mq. $f$ est majorée et atteint sa borne supérieure.</li>
<li>Déterminer les fcts continues $f : [0,1] \to \mathbb{R}$ t.q. $\forall x \in [0,1],\ f(\sin x) = f(x)$.</li>
<li>$f : [a,b] \to \mathbb{R}$, convexe, continue ; mq si $f$ atteint sa borne supérieure en $c \in ]a,b[$, alors $f$ est cte.</li>
<li>Mq. $\dfrac{2}{3}n^{3/2} \leq \sum&#95;{k=1}^{n}\sqrt{k} \leq \dfrac{4n+3}{6}\sqrt{n}$.</li>
<li>$(a_n)&#95;{n\geq 1}$ une suite d'élts de $\mathbb{R}&#95;+^&#42;$ ; on pose : $v_n = n(1 + a&#95;{n+1} - 1)$ ; mq : $\forall k \in \mathbb{N}^&#42; \exists n > k,\ v_n > 1$.</li>
</ol>

<!-- verso non utilisé (page blanche) -->

## XIV. Exercices (à finir à la maison) pour le 25/11/94

<ol class="enonces">
<li>Nature $\int_0^{+\infty}\dfrac{1}{\sqrt{x}}\sin\left(x + \dfrac{1}{x}\right)dx$</li>
<li>$E$ K-ev de dim $n \geq 1$ ; $F$ et $H$ deux sev de dim $p \leq n-1$ ; mq. il existe un supplémentaire commun à $F$ et $H$.</li>
<li>$a, b \neq 0$. Sur $(\mathcal{C})$, la courbe $(\mathcal{D})$ d'équation polaire $\rho = a + b\cos\theta$ coupant $(\mathcal{C})$ en 4 pts $M_i(\theta_i,\rho_i)$. Mq. $\sum&#95;{i=1}^{4}\rho_i = $ cte.</li>
<li>Mq. $3^{n+3} - 4^{4n+2}$ est divisible par 11.</li>
<li>(*) (ens) Pour $n \geq 2$, $u_n = 1 + \dfrac{1}{2} + \dots + \dfrac{1}{n}$ <span class="trnote" data-type="inferé" data-page="025recto" data-note="exercice classique : la somme harmonique n'est pas entière">$\notin \mathbb{N}$</span>.</li>
</ol>

<!-- verso non utilisé (page blanche) -->

## XV. Exercices (à proposer à la maison) pour le 8/12/94

<ol class="enonces">
<li>$(u_n) \to \lambda$ ; $v_n = \dfrac{1}{2^n}\sum&#95;{k=0}^{n}\binom{n}{k}u_k$. Nature de la suite $(v_n)$.</li>
<li>Existe-t-il une bijection continue de $[0,1[$ sur $\mathbb{R}$ ?</li>
<li>Montrer qu'il existe une fonction continue, strictement décroissante, surjective, $g : \mathbb{R} \to \mathbb{R}$ telle que $\forall x,\ g(g(x)) = 2x + 2$. Existe-t-il une telle fonction $g$ telle que $g(g(x)) = x + 1$ ?</li>
<li>$(u,v,w) \in \mathbb{R}^3$, $uvw \neq 0$ ;
$$
A = -\frac{2}{3}\begin{pmatrix}
-\frac{1}{2} & \frac{v}{u} & \frac{w}{u}\\
\frac{u}{v} & -\frac{1}{2} & \frac{w}{v}\\
\frac{u}{w} & \frac{v}{w} & -\frac{1}{2}
\end{pmatrix}
$$
Interprétation géométrique.</li>
<li>(oral X) (*) : $A$ anneau unitaire ; $x$ et $y$ de $A$ tels que $(1 - xy)$ inversible ; mq. $(1 - yx)$ est inversible.</li>
</ol>

<!-- notes de corrigé en haut de page et transparence illisible : non transcrits (règle 4) -->

## XVI. Problème sur les e.v.n.

— 1 —

On désigne par $E$ le $\mathbb{R}$-ev des fonctions-polynômes définies sur $[-1,+1]$ à valeurs dans $\mathbb{R}$.

Pour tout $P \in E$, on pose :
$$
\|P\|_1 = \sup_{k\geq 0}\left|\frac{P^{(k)}(0)}{k!}\right|,\qquad
\|P\|_2 = \sum_{k\geq 0}\left|\frac{P^{(k)}(0)}{k!}\right|,\qquad
\|P\|_3 = \sup_{x\in[-1,1]}|P(x)|
$$

**I)**

<ol class="enonces">
<li>**1)** a) Vérifier que les deux applications &#92;&#124;\cdot&#92;&#124;&#95;1 et &#92;&#124;\cdot&#92;&#124;&#95;2 sont des normes sur $E$. On admet que &#92;&#124;\cdot&#92;&#124;&#95;3 est une norme sur $E$.
b) Les normes &#92;&#124;\cdot&#92;&#124;&#95;1 et &#92;&#124;\cdot&#92;&#124;&#95;2 sont-elles équivalentes ?</li>
<li>**2)** Pour $P \in E$ et $r > 0$, on pose : $B_1(P,r) = &#92;&#123;Q \in E &#124; &#92;&#124;P - Q&#92;&#124;&#95;1 < r&#92;&#125;$, $B_2(P,r) = &#92;&#123;Q \in E &#124; &#92;&#124;P - Q&#92;&#124;&#95;2 < r&#92;&#125;$
a) Montrer que $B_2(P,r) \subset B_1(P,r)$. Une boule ouverte $B_1(P,r)$ est-elle ouverte dans $E$ muni de la norme &#92;&#124;\cdot&#92;&#124;&#95;2 ?
b) Montrer qu'il existe $(P,r) \in E \times \mathbb{R}&#95;+&#42;$ tel que la boule ouverte $B_2(P,r)$ ne soit pas ouverte dans $E$ muni de la norme &#92;&#124;\cdot&#92;&#124;&#95;1.</li>
<li>**3)** a) Quel que soit $n \in \mathbb{N}$, on désigne par $\Phi_n$ l'application linéaire (inutile de vérifier la linéarité) : $\Phi_n : E \to \mathbb{R}$, $P \mapsto P^{(n)}(0)$. Montrer que $\Phi_n$ est continue dans $(E,&#92;&#124;\cdot&#92;&#124;&#95;2)$. Calculer alors la norme de $\Phi_n$.
b) Soit $\mu : E \to E$, $P \mapsto \mu(P)$ définie de la manière suivante : pour tout $P(x) = \sum&#95;{k=0}^{\deg P}a_k x^k$, on pose : $\mu(P)(x) = \sum&#95;{k=0}^{\deg P}\dfrac{a_k}{k+1}x^{k+1}$.</li>
</ol>

— 2 —

<ol class="enonces">
<li>(suite de la question 3) (i) L'application $\mu$ est-elle continue de $(E,&#92;&#124;\cdot&#92;&#124;&#95;1)$ vers $(E,&#92;&#124;\cdot&#92;&#124;&#95;1)$ ?
(ii) L'application $\mu$ est-elle continue de $(E,&#92;&#124;\cdot&#92;&#124;&#95;2)$ vers $(E,&#92;&#124;\cdot&#92;&#124;&#95;2)$ ?
(iii) Montrer que $\mu$ n'est pas continue de $(E,&#92;&#124;\cdot&#92;&#124;&#95;1)$ vers $(E,&#92;&#124;\cdot&#92;&#124;&#95;2)$.</li>
<li>Soit $\varphi : E \times E \to E$, $(P,Q) \mapsto PQ$ ($PQ$ désigne le produit de deux polynômes). $\varphi$ est-elle continue lorsque $E$ est muni de la norme &#92;&#124;\cdot&#92;&#124;&#95;1 ?</li>
<li>Soit $(P_n)&#95;{n\geq 1}$ une suite d'éléments de $E$ ; on pose : $P_n(x) = \sum&#95;{i \geq 0}\varphi_i(n)x^i$.
Cela revient à se donner une suite de suites : $\varphi_0, \varphi_1, \dots, \varphi_m, \dots$ telle que, pour tout $n$ entier, la suite de réels : $\varphi_0(n), \varphi_1(n), \dots, \varphi_m(n), \dots$ ait tous ses éléments nuls à partir d'un certain rang (dépendant de $n$).
Soit $L$ le polynôme : $L(x) = \sum&#95;{k\geq 0}\ell_k x^k$.
a) Montrer que, dans $(E,&#92;&#124;\cdot&#92;&#124;&#95;1)$, la suite $(P_n)&#95;{n \geq 1}$ converge vers $L$ seulement si, pour $n \to +\infty$ : $\varphi_0(n) \to \ell_0$, $\dots$, $\varphi_p(n) \to \ell_p$ et pour $q \geq p+1$, $\varphi_q(n) \to 0$.
b) La réciproque est-elle vraie ?</li>
<li>Soit la suite $(P_n)&#95;{n \geq 0}$ : $P_0(x) = 1$, $\forall n \geq 1$, $P_n(x) = 1 + \sum&#95;{k=1}^{n}\dfrac{x^k}{k^2}$.
a) La suite $(P_n)&#95;{n \geq 0}$ est-elle de Cauchy dans $(E,&#92;&#124;\cdot&#92;&#124;&#95;1)$ et dans $(E,&#92;&#124;\cdot&#92;&#124;&#95;2)$ ?</li>
</ol>

— 3 —

<ol class="enonces">
<li>(suite de la question 6) b) Pour $i \in &#92;&#123;1,3&#92;&#125;$, $(E,&#92;&#124;\cdot&#92;&#124;&#95;i)$ est-il complet ?</li>
<li>La boule $B_1^f(0,1)$ (boule fermée) est-elle une partie compacte de $(E,&#92;&#124;\cdot&#92;&#124;&#95;1)$ ?</li>
<li>$E$ est muni dans cette question de la norme &#92;&#124;\cdot&#92;&#124;&#95;3. Déterminer les valeurs du réel $a$ pour lesquelles la forme linéaire $E \to \mathbb{R}$, $P \mapsto P(a)$ est continue.</li>
<li>On désigne par $F$ le sev de $E$ constitué des fonctions-polynômes $P$ telles que $P(0) = P'(0) = 0$ ; on munit $F$ de la norme induite par &#92;&#124;\cdot&#92;&#124;&#95;1.
Soit $f$ l'application de $F$ vers $F$ définie par : $\forall P \in F$, $\forall x \in [-1,+1]$, $f(P)(x) = x^2 + \int_0^x P(t)&#92;&#44;dt$.
a) $f$ est-elle contractante ? $f$ a-t-elle des points fixes ?
b) $(F,&#92;&#124;\cdot&#92;&#124;&#95;1)$ est-il complet ?</li>
</ol>

**II)** On définit sur $E$ une relation d'ordre, notée $\leqslant$, en disant que l'on a : $f \leqslant g$ si et seulement si : $\forall n \in \mathbb{N}$, $f^{(n)}(0) \leq g^{(n)}(0)$ (inutile de vérifier que c'est une relation d'ordre). Dans la partie II, $E$ est muni de &#92;&#124;\cdot&#92;&#124;&#95;2.

<ol class="enonces">
<li>Montrer que, quelque soit $f \in E$ : &#92;&#123;g \in E &#124; f \leqslant g&#92;&#125;$ et &#92;&#123;h \in E &#124; h \leqslant f&#92;&#125;$ sont fermés.</li>
<li>Étant donnés deux éléments $f$ et $g$ de $E$ tels que l'on ait $f \leqslant g$, on désigne par $[f,g]$ le sous-ensemble de $E$ constitué des éléments $h \in E$ tels que $f \leqslant h \leqslant g$. Montrer que $[f,g]$ est compact.</li>
</ol>

— 4 —

<ol class="enonces">
<li>(question plus difficile). Soit $(f_p)&#95;{p\geq 0}$ une suite d'éléments de $E$ convergeant vers la fonction nulle, notée $\mathbf{0}$, et telle que, quel que soit $p \in \mathbb{N}$, on ait $\mathbf{0} \leqslant f_p$. Montrer que $\bigcup&#95;{p\geq 0}[0,f_p]$ est compact (on pourra utiliser la propriété de Borel-Lebesgue ou toute autre méthode).</li>
</ol>

**III)** On munit $E$ d'une norme quelconque, notée &#92;&#124;\cdot&#92;&#124; ; on désigne pour $n \geq 1$ la fonction-polynôme $e_n$ définie par : $x \mapsto e_n(x) = x^{n-1}$. On rappelle que $(e_n)&#95;{n\geq 1}$ est une base de $E$. On suppose que, pour tout $n \geq 1$, &#92;&#124;e_n&#92;&#124; = 1, et pour tout $i \geq 1$, on pose $S_i = \mathrm{Vect}(e_1,\dots,e_i)$ ; pour $i \geq 2$, on pose : $r_i = \inf&#92;&#123;&#92;&#124;P + e_i&#92;&#124; &#124; P \in S&#95;{i-1}&#92;&#125;$.

<ol class="enonces">
<li>Montrer que $0 < r_i \leq 1$.</li>
<li>On définit la suite $(t_i)&#95;{i\geq 1}$ par $t_1 = 1$, $t_2 = \frac{1}{3}$ et pour <span class="trnote" data-type="inferé" data-page="028verso" data-note="la récurrence doit démarrer en $i=2$ pour définir $t_3$">$i \geq 2$</span>, $t&#95;{i+1} = \frac{1}{3}r_i t_i$.
a) Montrer que pour $i \geq 2$ et $k \geq 1$ : $0 < t&#95;{i+k} \leq \frac{1}{3^k}r_i t_i \leq \frac{1}{3^{i+k-1}}$.
b) Montrer que la suite $u_n = \sum&#95;{i=1}^{n}t_i e_i$ est de Cauchy.</li>
<li>Soit $m$ un entier supérieur ou égal à $2$, $a_1,\dots,a&#95;{m-1}$ des réels ; on pose : $u = \sum&#95;{i=1}^{m-1}a_i e_i$. Montrer que, pour $n > m$ : &#92;&#124;u_n - u&#92;&#124; \geq \frac{r_m t_m}{2}. En déduire que $E$ n'est pas complet.</li>
</ol>

<!-- en-tête partiellement lisible en haut de page : « Résumé (…) fonctions convexes », folio (4) -->

## XVII. Résumé : fonctions convexes

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (convexité)</span>

$I$ : intervalle de $\mathbb{R}$, $f : I \to \mathbb{R}$. Les 3 assertions suivantes sont équivalentes :

1) $\forall (\lambda,x,y) \in ]0,1[ \times I^2,\ f(\lambda x + (1-\lambda)y) \leq \lambda f(x) + (1-\lambda) f(y)$

2) $\operatorname{épi}(f) = &#92;&#123;(x,y) \in I \times \mathbb{R} &#124; y \geq f(x)&#92;&#125;$ est une partie convexe de $\mathbb{R}^2$

3) $\forall n \in \mathbb{N}\setminus&#92;&#123;0,1&#92;&#125;$, $\forall (\lambda_1,\dots,\lambda_n,x_1,\dots,x_n) \in ]0,1[^n \times I^n$ tels que $\sum&#95;{i=1}^n \lambda_i = 1$, alors $f\big(\sum&#95;{i=1}^n \lambda_i x_i\big) \leq \sum&#95;{i=1}^n \lambda_i f(x_i)$

On dit alors que $f$ est convexe ; $f$ est concave si $(-f)$ est convexe.

$f$ est strictement convexe (de même pour strictement concave) : $\forall (\lambda,x,y) \in ]0,1[ \times I^2$, $x \neq y$, $f(\lambda x + (1-\lambda)y) < \lambda f(x) + (1-\lambda) f(y)$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriétés</span>

1) $(f_i)&#95;{i\in A}$ famille de fonctions convexes définies sur $I$ à valeurs dans $\mathbb{R}$ ; alors si : $\forall x \in I$, $f(x) = \sup&#95;{i\in A} f_i(x)$ est fini, alors $f$ est convexe.

2) $f : I \to \mathbb{R}$ convexe, $\varphi : J \to \mathbb{R}$ convexe croissante, $f(I) \subset J$ ; alors $\varphi \circ f$ est convexe. (la composée de 2 fonctions convexes n'est pas en général convexe)

(pt) $f : I \to \mathbb{R}$ convexe ssi $\forall x \in I$, $p : I\setminus&#92;&#123;x&#92;&#125; \to \mathbb{R}$, $y \mapsto \dfrac{f(y)-f(x)}{y-x}$ est croissante.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriétés (dérivées)</span>

Si $f : I \to \mathbb{R}$ convexe ; alors :

1) $f$ a en tout point de $I^{\circ}$ une dérivée à gauche et une dérivée à droite. Si $a < b$, alors : $f'&#95;g(a) \leq f'&#95;d(a) \leq \dfrac{f(b)-f(a)}{b-a} \leq f'&#95;g(b) \leq f'&#95;d(b)$

2) …

Si $f : I \to \mathbb{R}$ convexe, alors $f$ est continue sur $I^{\circ}$.

Si $f : I \to \mathbb{R}$ dérivable ; alors : $f$ convexe ssi $f'$ est croissante. (conséquence : si $f$ convexe et dérivable, alors $f'$ est continue)

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Corollaire</span>

$f : I \to \mathbb{R}$, 2 fois dérivable sur $I$ ; alors : $f$ convexe $\iff f'' \geq 0$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Inégalités de convexité</span>

1) $a, b > 0$, $\alpha \in [0,1]$, alors : $a^\alpha b^\beta \leq \alpha a + \beta b$ où $\beta = 1-\alpha$.

2) $I \subset \mathbb{R}&#95;+^&#42;$, $\ln f$ convexe $\implies f$ convexe

3) $\sqrt[n]{\prod x_i} \leq \dfrac{1}{n}\sum x_i$ ($x_i \geq 0$)

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (inégalité de Jensen, assertion 3)</span>

$f$ convexe $\implies$ $\forall (\lambda_1,\dots,\lambda_n) \in (\mathbb{R}&#95;+^&#42;)^n$, $\forall (x_1,\dots,x_n) \in I^n$ tels que $\sum&#95;{i=1}^n \lambda_i = 1$, alors $f\big(\sum&#95;{i=1}^n \lambda_i x_i\big) \leq \sum&#95;{i=1}^n \lambda_i f(x_i)$.

Soit $\Pi(n)$ cette assertion. $\Pi(2)$ ok. $\Pi(n)$ :
$$
\begin{aligned}
f\left(\sum_{i=1}^n \lambda_i x_i\right)
&= f\left(\lambda_n x_n + \left(\sum_{i=1}^{n-1}\lambda_i\right)\left(\sum_{i=1}^{n-1}\frac{\lambda_i}{\sum_{j=1}^{n-1}\lambda_j}x_i\right)\right) \\
&\leq \lambda_n f(x_n) + \sum_{i=1}^{n-1}\lambda_i\, f\left(\sum_{i=1}^{n-1}\frac{\lambda_i}{\sum_{j=1}^{n-1}\lambda_j}x_i\right) \\
&\overset{\Pi(n-1)}{\leq} \lambda_n f(x_n) + \sum_{i=1}^{n-1}\lambda_i f(x_i)
\end{aligned}
$$

</div>

<!-- reste de la page : transparence du verso (illisible) -->

## XVIII. Exercice 28

<ol class="enonces" start="28">
<li>Soit $E$ un evn ; $A$ une partie complète de $E$, $f$, $g$ deux applications de $A$ vers $A$ telles que :
1) $\exists \alpha \in ]0,\frac{1}{2}[$, $\forall (x,y) \in A^2$, $&#92;&#124;f(x) - g(y)&#92;&#124; \leq \alpha[&#92;&#124;x - f(x)&#92;&#124; + &#92;&#124;y - g(y)&#92;&#124;]$
Montrer qu'il existe un seul point fixe commun à $f$ et $g$.</li>
</ol>

<!-- la suite de la page est le corrigé de l'exercice 28 : non transcrite (règle 4) -->

<!-- page de corrigé de l'exercice 28 : non transcrite (règle 4) -->

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

On se ramène aux suites ; en effet, posons $s_n = \sum&#95;{k=0}^{n} a_k$, alors, en vertu de la continuité de $f$, $(f(s_n))$ est une suite Cv (cf. séquence 1, caractérisation de la continuité avec les suites) c'est-à-dire :

$$
(1)\quad f(s_n) = \sum_{k=0}^{n} f(a_k)
$$

ce qui revient à la Cv de la série $\sum f(a_n)$ ; enfin la relation (1) et la continuité de $f$ donnent :

$$
\sum_{n=0}^{\infty} f(a_n) = f\left(\sum_{n=0}^{\infty} a_n\right)
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

La définition de la &#124;Cv&#124; d'une série montre l'importance des séries à valeurs dans $\mathbb{R}$ ; ainsi, pour qu'une série à valeurs positives Cv, il faut et il suffit que la suite des sommes partielles $(s_n)$, qui est croissante, soit majorée. Nous poursuivrons cette étude en séquence 5.

</div>

## XIX. Applications d'un espace métrique dans un e.v.n. (négligeable, dominé, équivalent)

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Fonction définie au voisinage d'un point</span>

On donne un espace métrique $(E,d)$ et un e.v.n. $(F, &#92;&#124;\cdot&#92;&#124;)$ ; $x_0 \in E$.

On dit qu'une fonction $f$ à valeurs dans $F$ est **définie au voisinage de $x_0$** si elle est définie sur un voisinage de $x_0$, sauf peut-être au point $x_0$ lui-même.

On fera les conventions suivantes :

1) toutes les fonctions définies en $x_0$ seront supposées continues en ce point ;

2) toute fonction définie au voisinage de $x_0$, et admettant une limite finie en $x_0$, sera prolongée par continuité en $x_0$.

On notera $\mathscr{F&#95;{x_0}}$ l'ensemble des fonctions définies au voisinage de $x_0$ et $\mathcal{V}(x_0)$ l'ensemble des voisinages de $x_0$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Négligeable, dominée, équivalente</span>

Soit $f$ et $g$ dans $\mathscr{F&#95;{x_0}}$.

1) On dit que $f$ est **négligeable devant** $g$ ou que $g$ est **prépondérante sur** $f$ si :

$$
\forall \varepsilon > 0,\ \exists U_\varepsilon \in \mathcal{V}(x_0)\ /\ \forall x \in U_\varepsilon - \{x_0\},\quad \|f(x)\| \le \varepsilon \|g(x)\|
$$

2) On dit que $f$ est **dominée par** $g$ si :

$$
\exists \alpha > 0,\ \exists U \in \mathcal{V}(x_0)\ /\ \forall x \in U - \{x_0\},\quad \|f(x)\| \le \alpha \|g(x)\|
$$

3) On dit que $f$ est **équivalente à** $g$ si :

$$
\forall \varepsilon > 0,\ \exists U_\varepsilon \in \mathcal{V}(x_0)\ /\ \forall x \in U_\varepsilon - \{x_0\},\quad \|f(x) - g(x)\| \le \varepsilon \|g(x)\|
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarques</span>

1) La relation « f est équivalente à g » équivaut à « f − g est négligeable devant g » et se note : $f \sim g$.

2) La relation « f est négligeable devant g » ou « g prépondérante sur f » s'écrit : $f \ll g$ (notation de Hardy) ou $f = o(g)$ (notation de Landau).

Les notations de Hardy et de Landau sont au programme de Spéciales.

3) La relation « f est dominée par g » s'écrit : $f \lhd g$ ou $f = O(g)$.

4) Dans les trois définitions, si $f$ et $g$ sont définies en $x_0$, alors on peut remplacer $U&#95;\varepsilon - &#92;&#123;x_0&#92;&#125;$ ou $U - &#92;&#123;x_0&#92;&#125;$ par $U&#95;\varepsilon$ ou $U$.

5) Lorsqu'il y a plusieurs valeurs de l'ensemble de départ qui interviennent : $x_0$, $x_1$, …, on peut écrire $f \underset{x_0}{\sim} g$ pour bien indiquer qu'il s'agit de l'équivalence au voisinage de $x_0$ ; idem pour $f \underset{x_0}{=} o(g)$, $f \underset{x_0}{\lhd} g$, $f \underset{x_0}{=} O(g)$ ; s'il n'y a qu'une seule valeur qui intervient, cette précaution est inutile.

Nous allons établir quelques propriétés de $O$, $o$, $\sim$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriétés de $O$</span>

Soit $f$, $g$, $h$ éléments de $\mathscr{F&#95;{x_0}}$ ; alors :

1) $f = O(f)$

2) Si $f = O(g)$ et $g = O(h)$, alors $f = O(h)$

3) Si $f = O(h)$ et $g = O(h)$, alors $f + g = O(h)$

4) Si $f = O(g)$ et si $\lim&#95;{x_0} g = 0$, alors $\lim&#95;{x_0} f = 0$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Ces quatre assertions sont faciles à justifier ;

- 1) est évident.

- Montrons 2) :

$$
\exists U \in \mathcal{V}(x_0),\ \exists k > 0\ \forall x \in U - \{x_0\},\quad \|f(x)\| \le k\|g(x)\|
$$

$$
\exists V \in \mathcal{V}(x_0),\ \exists \ell > 0\ \forall x \in V - \{x_0\},\quad \|g(x)\| \le \ell\|h(x)\|
$$

d'où, en prenant $W = U \cup V$ et $m = k\ell$, on a :

$$
\forall x \in W - \{x_0\},\quad \|f(x)\| \le m\|h(x)\|
$$

- Montrons 3) :

$$
\exists U \in \mathcal{V}(x_0),\ \exists k > 0\ \forall x \in U - \{x_0\},\quad \|f(x)\| \le k\|h(x)\|
$$

$$
\exists V \in \mathcal{V}(x_0),\ \exists \ell > 0\ \forall x \in U - \{x_0\},\quad \|g(x)\| \le \ell\|h(x)\|
$$

en prenant $W = U \cup V$ et $m = k + \ell$, on a :

$$
\forall x \in W - \{x_0\},\quad \|(f+g)(x)\| \le m\|h(x)\|
$$

- Vous vérifierez 4) à titre d'exercice.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriétés de $o$</span>

Soit $f$, $g$, $h$ dans $\mathscr{F&#95;{x_0}}$ ; alors :

1) Si $f = o(g)$, alors $f = O(g)$

2) Si $f = o(g)$ et $g = O(h)$, alors $f = o(h)$

3) Si $f = O(g)$ et $g = o(h)$, alors $f = o(h)$

4) Si $f = o(h)$ et $g = o(h)$, alors $f + g = o(h)$

5) Si $f = o(g)$ et $g = o(h)$, alors $f = o(h)$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) Prenons $\varepsilon = 1$ ; alors il existe $U \in \mathcal{V}(x_0)$ tel que :

$$
\forall x \in U - \{x_0\},\quad \|f(x)\| \le \|g(x)\|
$$

ce qui assure $f = O(g)$.

2) Soit $\varepsilon > 0$ ; alors il existe $U \in \mathcal{V}(x_0)$ tel que :

$$
\forall x \in U - \{x_0\},\quad \|f(x)\| \le \varepsilon\|g(x)\|
$$

comme $g = O(h)$, il existe $k > 0$ et $V \in \mathcal{V}(x_0)$ tel que :

$$
\forall x \in V,\quad \|g(x)\| \le k\|h(x)\|
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite)</span>

en prenant $W = U \cup V$, on déduit :

$$
\forall x \in W - \{x_0\},\quad \|f(x)\| \le \varepsilon k\|h(x)\|
$$

ce qui assure $f = o(h)$.

3) laissé en exercice.

4) Soit $\varepsilon > 0$ ; alors il existe $U \in \mathcal{V}(x_0)$ tel que :

$$
\forall x \in U - \{x_0\},\quad \|f(x)\| \le \frac{\varepsilon}{2}\|h(x)\|
$$

et il existe $V \in \mathcal{V}(x_0)$ tel que : $\forall x \in V - &#92;&#123;x_0&#92;&#125;,\ &#92;&#124;g(x)&#92;&#124; \le \frac{\varepsilon}{2}&#92;&#124;h(x)&#92;&#124;$ ; on prend alors $W = U \cup V$, ce qui assure $f + g = o(h)$.

5) laissé en exercice.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriétés de $\sim$</span>

Soit $f$, $g$, $h$ dans $\mathscr{F&#95;{x_0}}$ ; alors :

1) $f \sim f$

2) Si $f \sim g$, alors $g \sim f$

3) Si $f \sim g$ et $g \sim h$, alors $f \sim h$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) Est une conséquence du fait que la fonction nulle est négligeable devant toute fonction de $\mathscr{F&#95;{x_0}}$.

2) On suppose que $f - g = o(g)$ et on montre que $g = O(f)$.

$$
\forall \varepsilon \in \left]0,1\right[,\ \exists U \in \mathcal{V}(x_0)\ /\ \forall x \in U - \{x_0\},\quad \|f(x) - g(x)\| \le \varepsilon\|g(x)\|
$$

Comme $&#92;&#124;g(x)&#92;&#124; \le &#92;&#124;f(x)&#92;&#124; + &#92;&#124;f(x) - g(x)&#92;&#124;$, on pose $k = \frac{1}{1-\varepsilon}$, ce qui donne :

$$
\exists U \in \mathcal{V}(x_0),\ \exists k > 0\ /\ \forall x \in U - \{x_0\},\quad \|g(x)\| \le k\|f(x)\|
$$

Comme $f - g = o(g)$ et $g = O(f)$, alors $f - g = o(f)$ (cf. prop. précédente) et, si $f - g = o(f)$, alors, pour tout scalaire $\lambda$, $\lambda(f-g) = o(f)$ ; il suffit de prendre $\lambda = -1$.

3) Soit $f - g = o(g)$ et $g - h = o(h)$ ; alors :

$$
f - h = (f - g) + (g - h)
$$

il suffit de montrer que $f - g = o(h)$ ; or, $f - g = o(g)$ entraîne d'après le 2) que $g = O(h)$, car $g - h = o(h)$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Limite et équivalence</span>

Soit $f$ et $g$ dans $\mathscr{F&#95;{x_0}}$ tels que $f \sim g$ et $\lim&#95;{x_0} g = \ell \in F$.

Alors $\lim&#95;{x_0} f = \ell$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Comme $\lim&#95;{x_0} g = \ell$, il existe un voisinage $U$ de $x_0$ sur lequel $g$ est bornée ; posons $M > 0$ tel que :

$$
\forall x \in U,\quad \|g(x)\| \le M
$$

Explicitons les deux hypothèses ; pour $\varepsilon > 0$ :

$$
\exists V \in \mathcal{V}(x_0)\ /\ \forall x \in V - \{x_0\},\quad \|f(x) - g(x)\| \le \frac{\varepsilon}{2M}\|g(x)\|
$$

$$
\exists W \in \mathcal{V}(x_0)\ /\ \forall x \in W,\quad \|g(x) - \ell\| \le \frac{\varepsilon}{2}
$$

Comme $&#92;&#124;f(x) - \ell&#92;&#124; \le &#92;&#124;f(x) - g(x)&#92;&#124; + &#92;&#124;g(x) - \ell&#92;&#124;$, cela assure le résultat.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

On peut donner une extension des relations de prépondérance et de domination lorsque $f$ et $g$ ne sont pas à valeurs dans le même e.v.n. ; ainsi on suppose $f$ à valeurs dans $F$ et $g$ à valeurs dans $G$, $F$ et $G$ étant deux e.v.n. :

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Domination et négligeabilité (espaces d'arrivée distincts)</span>

On dit que $f$ est dominée par $g$ (resp. négligeable devant $g$) si $&#92;&#124;f&#92;&#124;$ est dominée par $&#92;&#124;g&#92;&#124;$ (resp. $&#92;&#124;f&#92;&#124;$ négligeable devant $&#92;&#124;g&#92;&#124;$).

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Caractérisation de $f = o(\varphi)$</span>

Soit $f \in \mathscr{F&#95;{x_0}}$ et $\varphi$ définie au voisinage de $x_0$ à valeurs dans $\mathbb{R}$.

Alors $f = o(\varphi)$ ssi il existe une fonction $\alpha$ définie au voisinage de $x_0$, à valeurs dans $F$, telle que $f = \alpha\varphi$ et $\lim&#95;{x_0} \alpha = 0$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

- Supposons que $f = o(\varphi)$ ; alors $f = O(\varphi)$, donc il existe $U \in \mathcal{V}(x_0)$ sur lequel $f$ et $\varphi$ sont définis, et tout zéro de $\varphi$ sur $U$ est un zéro de $f$.

Posons :

$$
\alpha : t \longmapsto \alpha(t) = \begin{cases} \dfrac{f(t)}{\varphi(t)} & \text{si } \varphi(t) \neq 0 \\ 0 & \text{si } \varphi(t) = 0 \end{cases}
$$

alors $f = \alpha\varphi$.

Comme $f = o(\varphi)$, pour $\varepsilon > 0$, il existe $V \in \mathcal{V}(x_0)$ tel que

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite)</span>

$$
\forall x \in V - \{x_0\},\quad \|f(x)\| \le \varepsilon |\varphi(x)|
$$

d'où $\forall x \in V \cup U - &#92;&#123;x_0&#92;&#125;,\ &#92;&#124;\alpha(x)&#92;&#124;&#92;&#44;&#124;\varphi(x)&#124; \le \varepsilon&#124;\varphi(x)&#124;&#124;$ ; on déduit $\forall x \in V \cap U - &#92;&#123;x_0&#92;&#125;,\ &#92;&#124;\alpha(x)&#92;&#124; \le \varepsilon$, c'est-à-dire $\lim&#95;{x_0} \alpha = 0$.

- La réciproque est immédiate.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Dans le cas où l'on prend des fonctions à valeurs dans $\mathbb{R}$, on peut préciser l'équivalence de deux fonctions :

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Équivalents de fonctions numériques</span>

Soit $f$ et $g$ dans $\mathscr{F&#95;{x_0}}$, à valeurs dans $\mathbb{R}$.

1) Alors $f \sim g$ ssi il existe une fonction numérique $\alpha$ définie au voisinage de $x_0$ telle que $f = (1+\alpha)g$ et $\lim&#95;{x_0} \alpha = 0$.

2) Si $f$ et $g$ ne s'annulent pas sur un voisinage $U$ de $x_0$, alors :

$$
f \sim g \iff \lim_{x_0} \frac{f}{g} = 1
$$

Démonstration : laissée en exercice (on peut utiliser la proposition précédente).

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Opérations sur les limites</span>

Soit $f$ et $g$ dans $\mathscr{F&#95;{x_0}}$, à valeurs dans $\mathbb{R}$ ; si $\lim&#95;{x_0} f$ et $\lim&#95;{x_0} g$ existent, alors

1) $\lim&#95;{x_0} (f+g) = \lim&#95;{x_0} f + \lim&#95;{x_0} g$

2) $\lim&#95;{x_0} (fg) = \left(\lim&#95;{x_0} f\right)\left(\lim&#95;{x_0} g\right)$

3) $\lim&#95;{x_0} (\lambda f) = \lambda \lim&#95;{x_0} f$ (pour $\lambda \in \mathbb{R}$)

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

On déduit alors que si $\mathcal{E}$ est l'ensemble des fonctions définies sur $U \subset E$, à valeurs dans $\mathbb{R}$ et continues en $x_0 \in E$, alors $\mathcal{E}$ a une structure d'algèbre (le produit $fg$ étant défini par $(fg)(x) = f(x)g(x)$), en utilisant le fait qu'une fonction est continue en $x_0$ ssi $\lim&#95;{x_0} f = f(x_0)$ (cf. séquence 1 p.28).

Nous allons maintenant établir une condition nécessaire et suffisante pour qu'une fonction ait une limite sans connaître la valeur de cette limite, lorsque l'espace d'arrivée est complet ; c'est tout simplement l'analogue des suites de Cauchy.

</div>


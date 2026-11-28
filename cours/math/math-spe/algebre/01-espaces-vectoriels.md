---
layout: chapitre
title: "Espaces vectoriels"
numero: 1
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Spé"
niveau_slug: "math-spe"
partie: "Algèbre"
source: "Math/Math Spé/Algèbre/01 Espaces vectoriels"
pages: 20
---

(réviser le cours de sup : algèbre linéaire)

## I. Généralités sur les ev et sev

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

On appelle **espace vectoriel** sur le corps $\mathbb{K}$ la donnée d'un triplet $(E,+,\cdot)$ où $E\neq\emptyset$, $+$ est une loi de composition interne sur $E$, $\cdot$ une loi de composition externe sur $E$ avec $\mathbb{K}$ comme domaine opérateur :

$$
\mathbb{K}\times E\to E,\quad (\lambda,x)\mapsto\lambda\cdot x
$$

avec les conditions :
1) $E$ est un groupe pour $+$ (abélien) ;
2) a) $\forall(\lambda,x,y)\in\mathbb{K}\times E^2$, $\lambda\cdot(x+y)=\lambda\cdot x+\lambda\cdot y$ ;

b) $\forall(\lambda,\mu,x)\in\mathbb{K}^2\times E$, $(\lambda+\mu)\cdot x=\lambda\cdot x+\mu\cdot x$ ;

c) $\forall(\lambda,\mu,x)\in\mathbb{K}^2\times E$, $(\lambda\mu)\cdot x=\lambda\cdot(\mu\cdot x)$ ;

d) $\forall x\in E$, $1x=x$.

(donc non vide)

(on écrit en abrégé : $E$ est un $\mathbb{K}$-ev)

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

abrég. : « $\mathbb{K}$-ev » ; les élé de $\mathbb{K}$ = « scalaires », les élé de $E$ = « vecteurs ».

La commutativité est une conséquence des axiomes :

$$
(1+1)\cdot(x+y)=(1+1)x+(1+1)y=x+x+y+y=1(x+y)+1(x+y)=x+y+x+y
$$

d'où $x+y=y+x$ car $x$ et $y$ sont réguliers.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$E$ $\mathbb{K}$-ev. On dit que $F$ sous-ensemble non vide de $E$ est un **sous-espace vectoriel** de $E$ si $F$, muni des lois induites par celles de $E$, a une structure d'ev.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ $\mathbb{K}$-ev, $F\subset E$ ; alors $F$ est un sous-espace vectoriel de $E$ ssi
1) $F\neq\emptyset$ ;
2) $\forall(\lambda,\mu,x,y)\in\mathbb{K}^2\times F^2$, $\lambda x+\mu y\in F$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$E$, $F$ deux $\mathbb{K}$-ev ; $f:E\to F$. $f$ est **linéaire** si $\forall(\lambda,\mu,x,y)\in\mathbb{K}^2\times E^2$ : $f(\lambda x+\mu y)=\lambda f(x)+\mu f(y)$.

On écrit $\mathcal{L}(E,F)$ au lieu de $l&#95;{E,F}$ <span class="trnote" data-type="inferé" data-page="001">(notation usuelle : $\mathcal{L}(E,F)$)</span>.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$f:E\xrightarrow{\text{linéaire}}F$ : $\mathrm{Ker} f=\lbrace x\in E\ /\ f(x)=0\rbrace=f^{-1}(\lbrace 0\rbrace)$.

</div>


rappel : $E$, $F$ deux ev ; $f:E\to F$, $A\subset F$ :
$f^{-1}(A)=\lbrace x\in E\ /\ f(x)\in A\rbrace$ (préimage pour $f$, ou image réciproque) ;
$B\subset E$, $f(B)=\lbrace f(b)\ /\ b\in B\rbrace$.

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$f\in\mathcal{L}(E,F)$ : $\mathrm{Ker} f$ est un sev de $E$ ; $f(E)$ est un sev de $F$ : $\mathrm{Im} f$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$f:E\to F$ linéaire ; alors $f$ injective ssi $\mathrm{Ker} f=\lbrace 0\rbrace$ <span class="trnote" data-type="corrigé" data-page="002" data-note="scan p.002 : « alors f inj ssi Ker f = {0} » — injectivité (et non bijectivité)">.</span>

notation : $\mathcal{L}(E,F)$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$\mathcal{L}(E,F)$ est un $\mathbb{K}$-ev.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\forall(f,g)\in\mathcal{L}(E,F)^2$, $\forall\lambda\in\mathbb{K}$, on définit $f+g$ et $\lambda f$ par : $\forall x\in E$, $(f+g)(x)=f(x)+g(x)$ et $(\lambda f)(x)=\lambda\cdot f(x)$.

Cas particulier $F=E$ : $\mathcal{L}(E,E)=\mathcal{L}(E)$ est l'ev des **endomorphismes** de $E$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$E$, $F$ deux ev. On dit que $f$ est un **isomorphisme** de $E$ sur $F$ si $f\in\mathcal{L}(E,F)$ et $f$ bij.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$f$ linéaire bij de $E$ sur $F$ ; alors $f^{-1}$ est linéaire de $F$ vers $E$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Toute intersection de sev de $E$ est un sev de $E$ <span class="trnote" data-type="inferé" data-page="002">(réf. : facile pour $\cap$)</span>.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$E$ $\mathbb{K}$-ev, $A\subset E$. On appelle **sous-espace vectoriel engendré par $A$**, noté $\mathrm{Vect}(A)$, l'intersection des sev de $E$ contenant $A$ ; c'est le plus petit sev de $E$ contenant $A$ :

$$
\forall B\ \text{sev de }E,\quad A\subset B\Rightarrow \mathrm{Vect}(A)\subset B
$$

</div>


$\mathrm{Vect}(A)$ : $A\subset B\Rightarrow\mathrm{Vect}(A)\subset B$ ; i.e. $\lbrace B\subset E,\ B\ \text{sev de }E,\ A\subset B\rbrace\subset\mathcal{P}(E)$.

## II. Familles libres, liées, génératrices, combinaisons linéaires, bases

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$E$ $\mathbb{K}$-ev, $(u_i)&#95;{i\in I}$ une famille d'élé de $E$. On dit que $(u_i)&#95;{i\in I}$ est **libre** si, pour toute partie finie $J\subset I$, pour tout $(\lambda_i)&#95;{i\in J}\in\mathbb{K}^J$ :

$$
\sum_{i\in J}\lambda_i u_i=0\Rightarrow\forall i\in J,\ \lambda_i=0
$$

Dans le cas contraire, $(u_i)&#95;{i\in I}$ est **liée** (i.e. il existe $J\subset I$ finie et $(\lambda_i)&#95;{i\in J}\in\mathbb{K}^J$ non tous nuls tels que $\sum&#95;{i\in J}\lambda_i u_i=0$).

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$E$ $\mathbb{K}$-ev, $(u_i)&#95;{i\in I}$ famille d'élé de $E$. On dit que $x\in E$ est une **combinaison linéaire** d'élé de la famille $(u_i)&#95;{i\in I}$ s'il existe $J\subset I$, $J$ finie, et $(\lambda_i)&#95;{i\in J}\in\mathbb{K}^J$ tels que $x=\sum&#95;{i\in J}\lambda_i u_i$.

On note $\mathcal{C}((u_i)&#95;{i\in I})$ l'ensemble des CL d'élé de la famille $(u_i)&#95;{i\in I}$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$E$ $\mathbb{K}$-ev, $A\subset E$. $A$ est une partie **libre** si la famille canoniquement associée à $A$ est une famille libre.

$I\neq\emptyset$, $E$ ensemble non $\emptyset$ : on appelle **famille d'élé de $E$ indexée sur $I$** toute application de $I$ vers $E$ (i.e. $f:I\to E$ ; on identifie $f(i)$ et $f$, et on convient de noter la famille $(f_i)&#95;{i\in I}$).

b) si $E$ est un ensemble non $\emptyset$, $A\subset E$, on appelle **famille canoniquement associée à $A$** l'application injective $f:A\to E$, $a\mapsto f(a)=a$ ; on note $A=(a)&#95;{a\in A}$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$(u_i)&#95;{i\in I}$ famille d'élé de $E$ $\mathbb{K}$-ev. On dit que cette famille est **génératrice** si tout $x\in E$ est une combinaison linéaire d'élé de $(u_i)&#95;{i\in I}$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

Tout $\mathbb{K}$-ev admet (au moins) une base et toutes les bases d'un même ev sont équipotentes.

</div>

## III. Sommes et sommes directes de sev

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$E$ $\mathbb{K}$-ev, $(E_i)&#95;{i\in\lbrack 1,n\rbrack}$ famille de $n$ sev de $E$. On appelle **somme des $n$ sev**, notée $\sum&#95;{i=1}^n E_i$ :

$$
\sum_{i=1}^n E_i=\left\lbrace x\in E\ /\ \exists(x_1,\dots,x_n)\in\prod_{i=1}^n E_i\ /\ x=\sum_{i=1}^n x_i\right\rbrace
$$

</div>


cas particulier : $E_1+E_2=\lbrace x_1+x_2\ /\ x_1\in E_1,\ x_2\in E_2\rbrace$.

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$\sum&#95;{i=1}^n E_i$ est un sev de $E$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$\sum&#95;{i=1}^n E_i=\mathrm{Vect}\left(\bigcup&#95;{i=1}^n E_i\right)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

i) $\forall i\in\lbrack 1,n\rbrack$, $E_i\subset\sum&#95;{j=1}^n E_j$ (d'abord $\bigcup_i E_i\subset\sum_j E_j$), d'où $\mathrm{Vect}\left(\bigcup&#95;{i=1}^n E_i\right)\subset\sum&#95;{j=1}^n E_j$ car $\mathrm{Vect}\left(\bigcup E_i\right)$ est le plus petit sev contenant $\bigcup E_i$ ;

ii) $\forall x\in\sum&#95;{i=1}^n E_i$, $\exists(x_1,\dots,x_n)\in\prod E_i$ tel que $x=\sum&#95;{i=1}^n x_i$.

(remarque : $E$ $\mathbb{K}$-ev, $A\subset E$, $\mathcal{C}(A)$ = ens des combinaisons linéaires d'élé de $A$, i.e. de la famille canoniquement associée à $A$) ; alors $\mathrm{Vect}(A)=\mathcal{C}(A)$ : $\forall a\in A$, $a=1\cdot a$ ; $\mathcal{C}(A)$ est un sev de $E$ contenant $A$ : $\forall x,y\in\mathcal{C}(A)$, $\forall(\lambda,\mu)\in\mathbb{K}^2$, $x=\sum&#95;{i\in I}\lambda_i a_i$, $y=\sum&#95;{j\in J}\mu_j a_j$ avec $a_i\in A$, donc $\lambda x+\mu y=\sum\lambda_i a_i+\sum\mu_j a_j\in\mathcal{C}(A)$ ; i.e. $\mathcal{C}(A)\subset\mathrm{Vect}(A)$ ; et $\forall i\in\lbrack 1,n\rbrack$, $\forall a\in E_i$, $a\in\mathrm{Vect}(A)$, d'où $\sum&#95;{i=1}^n E_i\subset\mathrm{Vect}\left(\bigcup E_i\right)$ ; donc $\sum E_i=\mathrm{Vect}\left(\bigcup E_i\right)$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Rappel</span>

$E_1,\dots,E_n$ $n$ ev, $n\in\mathbb{N}^{&#42;}$. On pose $E=\prod&#95;{i=1}^n E_i$ (produit cartésien). On munit $E$ des lois : $x=(x_1,\dots,x_n)$, $y=(y_1,\dots,y_n)$ ;

— $E\times E\to E$, $(x,y)\mapsto x+y$, avec $x+y=(x_1+y_1,\dots,x_n+y_n)$ ;

— $\mathbb{K}\times E\to E$, $(\lambda,x)\mapsto\lambda x$, avec $\lambda x=(\lambda x_1,\dots,\lambda x_n)$ ;

(structure produit sur $E$).

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ $\mathbb{K}$-ev, $(E_i)&#95;{i\in\lbrack 1,n\rbrack}$ $n$ sev de $E$ ; alors $\varphi:\prod&#95;{i=1}^n E_i\to E$, $(x_1,\dots,x_n)\mapsto\sum x_i$, est linéaire et surjective. $\mathrm{Im}\varphi=\sum&#95;{i=1}^n E_i$. ($\prod E_i$ muni de la structure induite par l'ev $E^n$.)

</div>


<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

On dit que la somme des $n$ sev $(E_i)&#95;{i\in\lbrack 1,n\rbrack}$ est **directe** si $\varphi$ est injective (i.e. $\mathrm{Ker}\varphi=\lbrace 0\rbrace$) ; on pose alors $\sum&#95;{i=1}^n E_i=\bigoplus&#95;{i=1}^n E_i$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

On dit que $E$ est **somme directe** des $n$ sev $(E_i)&#95;{i\in\lbrack 1,n\rbrack}$ si $\varphi$ est un isomorphisme de $\prod&#95;{i=1}^n E_i$ sur $E$, et on écrit $E=\bigoplus&#95;{i=1}^n E_i$.

Cas particulier ($n=2$) : lorsque $E=E_1\oplus E_2$, on dit que $E_1$ et $E_2$ sont **en somme directe** (ou **supplémentaires**) : $E_1$ est un sev supplémentaire de $E_2$ dans $E$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ $\mathbb{K}$-ev, $(E_i)&#95;{i\in\lbrack 1,n\rbrack}$ $n$ sev de $E$ ; alors la somme des $n$ sev $(E_i)$ est directe ssi $\forall i\in\lbrack 2,n\rbrack$, $E_i\cap\left(\sum&#95;{j=1}^{i-1}E_j\right)=\lbrace 0\rbrace$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\Leftarrow$ supposons la somme directe. Prenons $x\in E_i\cap\sum&#95;{j<i}E_j$ et montrons $x=0$ : par définition, il existe $(x_1,\dots,x&#95;{i-1})\in\prod&#95;{j<i}E_j$ tel que $x=\sum&#95;{j<i}x_j$. D'où, en posant $x_i=-x$, on a $\sum&#95;{j\leq i}x_j=0$, donc $\varphi(x_1,\dots,x&#95;{i-1},0,\dots,0)=0$ ; par injectivité de $\varphi$, $\forall j\in\lbrack 1,i\rbrack\ x_j=0$, i.e. $x=0$.

$\Rightarrow$ supposons $\forall i\geq2$, $E_i\cap\left(\sum&#95;{j<i}E_j\right)=\lbrace 0\rbrace$, et montrons $\varphi$ injective : soit $(x_1,\dots,x_n)\in\prod E_i$ tel que $\sum&#95;{j=1}^n x_j=0$ ; alors $x&#95;{i_0}=-\sum&#95;{j<i_0}x_j\in E&#95;{i_0}\cap\sum&#95;{j<i_0}E_j=\lbrace 0\rbrace$ pour $i_0$ le plus grand indice tel que $x&#95;{i_0}\neq0$ ; d'où tous les $x_j$ sont nuls.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

(exemple reconnaissable par récurrence)

1) $E=\mathcal{M}&#95;n(\mathbb{K})$ <span class="trnote" data-type="inferé" data-page="005">(matrices carrées)</span> ; $S=\lbrace M\in E\ /\ {}^tM=M\rbrace$ (matrices symétriques), $A=\lbrace M\in E\ /\ {}^tM=-M\rbrace$ (matrices antisymétriques). On appelle ${}^tM=B=(b&#95;{ij})$ où $b&#95;{ij}=a&#95;{ji}$. $M\in S\Rightarrow{}^tM=M$ ; $M\in A\Rightarrow{}^tM=-M$. Alors $E=S\oplus A$ : analyse : supposons $M=S_0+A_0$ avec $S_0\in S$, $A_0\in A$ ; d'où $M=\frac{M+{}^tM}{2}+\frac{M-{}^tM}{2}$ avec $\frac{M+{}^tM}{2}\in S$ et $\frac{M-{}^tM}{2}\in A$.

Extension : si $\mathrm{carac}(\mathbb{K})\neq2$ <span class="trnote" data-type="inferé" data-page="005">(où $\frac{1}{2}$ existe, ex. $\mathbb{K}=\mathbb{R}$ ou $\mathbb{C}$)</span>, alors $\mathcal{M}&#95;n(\mathbb{K})=S\oplus A$.

2) $E=\mathbb{K}^{\mathbb{N}}$ ; $P$ = sev de $E$ constitué des fonctions paires, $I$ = sev des fonctions impaires ; alors $E=P\oplus I$. analyse-synthèse : $f(x)=\frac{1}{2}(f(x)+f(-x))+\frac{1}{2}(f(x)-f(-x))$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

**Caractéristique d'un corps.** $\varphi:\mathbb{Z}\to\mathbb{K}$, $n\mapsto n\cdot1$, est un morphisme d'anneaux : $\varphi(n+n')=\varphi(n)+\varphi(n')$, $\varphi(nn')=\varphi(n)\varphi(n')$, $\varphi(1)=1$.

On a 2 cas à envisager :

1er cas : $\varphi$ injective, i.e. $\mathrm{Ker}\varphi=\lbrace 0\rbrace$, i.e. $\forall n\in\mathbb{Z}^{&#42;}$, $\varphi(n)\neq0$ ; alors $\mathbb{K}$ est de **caractéristique nulle**.

</div>


<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque (caractéristique d'un corps, suite)</span>

2ème cas : $\exists(n,p)\in\mathbb{Z}^2$, $n>p$, $\varphi(n)=\varphi(p)$, i.e. $(n-p)\cdot1=0$, i.e. $n_0=n-p>0$, $n_0\cdot1=\varphi(n_0)=0$. $G=\lbrace n\in\mathbb{Z}\ /\ n\cdot1=0\rbrace=\mathrm{Ker}\varphi$ est un sous-groupe de $\mathbb{Z}$, d'où $\exists! n_0\in\mathbb{N}^{&#42;}$ tel que $G=n_0\mathbb{Z}$ ; $n_0$ est appelée la **caractéristique** du corps $\mathbb{K}$ (lorsqu'elle est $\neq0$, c'est le plus petit entier $n_0>0$ tel que $1+1+\dots+1$ ($n_0$ fois) $=0$).

(ex. : $\mathbb{Z}/p\mathbb{Z}$ est un corps, de caractéristique $p$)

</div>

## IV. Projecteurs, projections

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$E$ $\mathbb{K}$-ev, $p\in\mathcal{L}(E)$. On dit que $p$ est un **projecteur** ssi $p^2=p$ ($p\circ p$).

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Le seul projecteur inversible, c'est $\mathrm{Id}$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Si $p$ est un projecteur, alors $\mathrm{Im} p=\lbrace x\in E\ /\ p(x)=x\rbrace$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$x\in\mathrm{Im} p$ : $x=p(y)$, donc $p(x)=p^2(y)=p(y)=x$, d'où $\mathrm{Im} p\subset\lbrace x\in E\ /\ p(x)=x\rbrace$ ; réciproquement, $x\in\lbrace x\in E\ /\ p(x)=x\rbrace\Rightarrow x=p(x)\in\mathrm{Im} p$. Donc $\mathrm{Im} p=\lbrace x\in E\ /\ p(x)=x\rbrace$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété (lemme)</span>

$E$ $\mathbb{K}$-ev, $p$ projecteur de $E$ ; alors $E=\mathrm{Ker} p\oplus\mathrm{Im} p$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

analyse : soit $x=n+i\in\mathrm{Ker} p\cap\mathrm{Im} p$ ; $p(x)=p(n)+p(i)=i$ et $p(x)=x$, d'où $x=i$ puis $n=0$ : la décomposition est unique, i.e. $\mathrm{Ker} p\cap\mathrm{Im} p=\lbrace 0\rbrace$ ;

synthèse : $\forall x\in E$, $x=(x-p(x))+p(x)$ avec $x-p(x)\in\mathrm{Ker} p$ et $p(x)\in\mathrm{Im} p$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Si $p\in\mathcal{L}(E)$ vérifie $E=\mathrm{Im} p\oplus\mathrm{Ker} p$, alors $p$ est un projecteur ($p^2=p$).

</div>


<div class="bloc contre-exemple" markdown="1">
<span class="bloc-titre">Contre-exemple</span>

$f:\mathbb{R}^2\to\mathbb{R}^2$, $\mathbb{R}^2$ vu comme $\mathbb{R}$-ev, $(x,y)\mapsto(x+y,x+2y)$.

— $f$ est linéaire ;

— $\mathrm{Ker} f=\lbrace(x,y)\ /\ x+y=0\rbrace=\mathrm{Vect}(1,-1)=\mathbb{R}\cdot(1,-1)$ ;

— $\mathrm{Im} f=\mathbb{R}\cdot(1,2)\subsetneq\mathbb{R}^2$ ;

$$
\begin{vmatrix}1&1\\1&2\end{vmatrix}=1\neq0
$$

— donc $\mathbb{R}^2=\mathrm{Ker} f\oplus\mathrm{Im} f$, mais $f(u)=(1,2)$ et $f(v)=(3,6)$ avec $v=3u$ : $f$ n'est pas injective bien que $\mathbb{R}^2=\mathrm{Ker} f\oplus\mathrm{Im} f$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$E$ $\mathbb{K}$-ev, $(p_i)&#95;{i\in I}$ famille de projecteurs de $E$. On dit que cette famille est **orthogonale** ssi $\forall(i,j)\in I^2$, $i\neq j$, $p_i\circ p_j=0$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ $\mathbb{K}$-ev, $(E_i)&#95;{i\in\lbrack 1,n\rbrack}$ $n$ sev de $E$, $E=\bigoplus&#95;{i=1}^n E_i$. $\forall x\in E$, $\exists!(x_1,\dots,x_n)\in\prod E_i$ tel que $x=\sum x_i$. Alors :

1) $\forall i\in\lbrack 1,n\rbrack$, $p_i:E\to E$, $x=\sum&#95;{k=1}^n x_k\mapsto x_i$, est un projecteur de $E$ ;

2) $(p_i)&#95;{i\in\lbrack 1,n\rbrack}$ est une famille libre de projecteurs telle que $\sum&#95;{i=1}^n p_i=\mathrm{Id}$.

Équivalences : $E=\bigoplus&#95;{i=1}^n E_i\iff\forall x\in E\ \exists!(x_1,\dots,x_n)\in\prod E_i\ /\ x=\sum x_i\iff\varphi$ est un isomorphisme.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

unicité : $x=\sum x_k=\sum y_k$ ; linéarité : $p_i(\lambda x+\mu y)=\lambda x_i+\mu y_i$ ; $\forall x\in E$, $x=\sum&#95;{k=1}^n x_k$, $p_i(x)=x_i$ donc $p_i^2=p_i$ ; $i\neq j$ : $p_i\circ p_j=0$ ; $(\sum p_i)(x)=\sum p_i(x)=x$. La famille $(p_i)$ est dite **associée** à la famille $(E_i)$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ $\mathbb{K}$-ev, $(p_i)&#95;{i\in\lbrack 1,n\rbrack}$ famille libre de projecteurs telle que $\sum p_i=\mathrm{Id}$ ; alors $E=\bigoplus&#95;{i=1}^n\mathrm{Im} p_i$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\forall x\in E$, $p_1(x)+\dots+p_n(x)=x$, d'où $x\in\sum E_k$ (avec $E_k=\mathrm{Im} p_k$) : $E=\sum E_k$. Unicité : soit $x=\sum x_k$ avec $x_k\in\mathrm{Im} p_k$ ; alors $p_i(x)=\sum&#95;{k=1}^n p_i(x_k)=p_i(x_i)=x_i$, donc la décomposition de $x$ est unique.

</div>


**Projections.** $E$ $\mathbb{K}$-ev, $F,G$ 2 sev de $E$ tels que $E=F\oplus G$.

$p:E\to E$, $x\mapsto p(x)=x_F$ (**projection sur $F$ parallèlement à $G$**) ; $q:E\to E$, $x\mapsto x_G=x-x_F$ (projection sur $G$ parallèlement à $F$).

1) $p,q$ sont linéaires ;
2) $p,q$ sont des projecteurs ;
3) $p\circ q=q\circ p=0$ (orthogonaux) ;
4) $p+q=\mathrm{Id}$ ;
5) $\mathrm{Im} p=F$, $\mathrm{Im} q=G$ ; $\mathrm{Ker} p=G$, $\mathrm{Ker} q=F$.

(diagramme : axes $F$ et $G$, avec $x$, $p(x)$, $q(x)$)

d'où : si $p$ est un projecteur, alors $p$ est le projecteur sur $\mathrm{Im} p$ // $\mathrm{Ker} p$, et $q=\mathrm{Id}-p$ est la projection sur $\mathrm{Ker} p$ // $\mathrm{Im} p$.

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

Soit $E$ $\mathbb{K}$-ev, $f\in\mathcal{L}(E)$, et $S$ un sev de $E$ tel que $E=\mathrm{Ker} f\oplus S$. Alors $S$ est isomorphe à $\mathrm{Im} f$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

On construit une application linéaire bijective de $S$ sur $\mathrm{Im} f$ : posons $\tilde f:S\to\mathrm{Im} f$, $s\mapsto f(s)=f&#124;&#95;S$.

— linéarité : $\forall(s,s')\in S^2$, $\forall(\lambda,\mu)\in\mathbb{K}^2$, $\tilde f(\lambda s+\mu s')=\lambda\tilde f(s)+\mu\tilde f(s')$ ;

— injectivité : $s\in S$, $\tilde f(s)=0\Rightarrow f(s)=0\Rightarrow s\in S\cap\mathrm{Ker} f=\lbrace 0\rbrace$, donc $s=0$ ;

— surjectivité : soit $u\in\mathrm{Im} f$, $\exists x\in E$ tel que $f(x)=u$ ; comme $E=\mathrm{Ker} f\oplus S$, $x=n+s$ avec $n\in\mathrm{Ker} f$, $s\in S$, donc $f(x)=f(s)=\tilde f(s)=u$ : $\tilde f$ est surjective.

Donc $\tilde f$ est un isomorphisme.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (admis)</span>

Tout sev d'un $\mathbb{K}$-ev possède un supplémentaire.

**Corollaire.** Soit $E$ $\mathbb{K}$-ev, $F$ sev de $E$, $S$ et $S'$ deux sev de $E$ tels que $E=F\oplus S=F\oplus S'$ ; alors $S\cong S'$.

</div>


(marge : l'idée d'isomorphisme est liée à une application linéaire qui doit être mise en évidence)

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

idée : construire un projecteur de noyau $F$ : $p$ = projection sur $S_1$ // $F$ ; d'où $E=\mathrm{Ker} p\oplus S_1$ et $S_1\cong\mathrm{Im} p$ ; de même $S_2\cong\mathrm{Im} f&#124;&#95;{S_2}$ ; $S_1\cong S_2$ (la composée de 2 iso est un iso).

</div>

## V. Dualité, orthogonalité, transposée d'une application linéaire (fin)

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$E$ $\mathbb{K}$-ev : toute application linéaire de $E$ vers $\mathbb{K}$ ($\mathbb{K}$-ev) est appelée **forme linéaire**. L'ensemble $\mathcal{L}(E,\mathbb{K})$ des formes linéaires sur $E$ est appelé **dual** de $E$ et noté $E^{&#42;}$. Et $E^{&#42;&#42;}=(E^{&#42;})^{&#42;}$ = **bidual** de $E$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Soit $E$ $\mathbb{K}$-ev ; alors $(x,\varphi)\in E\times E^{&#42;}\mapsto\langle x,\varphi\rangle=\varphi(x)\in\mathbb{K}$ est une forme bilinéaire (bilinéaire canonique) sur $E\times E^{&#42;}$.

Soit $E,F,G$ trois $\mathbb{K}$-ev. On dit que $f:E\times F\to G$ est **bilinéaire** si :
$\forall(x,y,z,t)\in E^2\times F^2$, $\forall(\lambda,\mu)\in\mathbb{K}^2$ : $f(\lambda x+\mu y,z)=\lambda f(x,z)+\mu f(y,z)$ et $f(x,\lambda z+\mu t)=\lambda f(x,z)+\mu f(x,t)$.

Lorsque $G=\mathbb{K}$, on dit que $f$ est une **forme bilinéaire**.

Vérification : $\Phi(x,\lambda\varphi+\mu\psi)=\langle x,\lambda\varphi+\mu\psi\rangle=(\lambda\varphi+\mu\psi)(x)=\lambda\varphi(x)+\mu\psi(x)=\lambda\langle x,\varphi\rangle+\mu\langle x,\psi\rangle$ ; $\Phi(\lambda x+\mu y,\varphi)=\langle\lambda x+\mu y,\varphi\rangle=\lambda\langle x,\varphi\rangle+\mu\langle y,\varphi\rangle$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$\langle x,\varphi\rangle$ s'écrit aussi $\langle\varphi,x\rangle&#95;{E^{&#42;}\times E^{&#42;&#42;}}$ lorsqu'il y a ambiguïté (crochet de dualité).

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

**Application canonique de $E$ dans son bidual $E^{&#42;&#42;}$** : $J:E\to E^{&#42;&#42;}$, $x\mapsto J(x)$, où $J(x):E^{&#42;}\to\mathbb{K}$, $\varphi\mapsto J(x)(\varphi)=\langle x,\varphi\rangle$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$J\in\mathcal{L}(E,E^{&#42;&#42;})$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$J(\lambda x+\mu y)=\lambda J(x)+\mu J(y)$ : $\forall\varphi\in E^{&#42;}$, $J(\lambda x+\mu y)(\varphi)=\langle\lambda x+\mu y,\varphi\rangle=\lambda\langle x,\varphi\rangle+\mu\langle y,\varphi\rangle=\lambda J(x)(\varphi)+\mu J(y)(\varphi)=(\lambda J(x)+\mu J(y))(\varphi)$.

</div>


<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$E$ $\mathbb{K}$-ev, $A\subset E$, $B\subset E^{&#42;}$ (sous-ensembles de $E$ et de $E^{&#42;}$) :

1) on appelle **orthogonal de $A$ dans $E^{&#42;}$** : $A^\perp=\lbrace\varphi\in E^{&#42;}\ /\ A\subset\mathrm{Ker}\varphi\rbrace$, i.e. $\lbrace\varphi\in E^{&#42;}\ /\ \forall a\in A,\ \varphi(a)=0\rbrace$ ; c'est l'ensemble des formes linéaires qui s'annulent sur $A$ (lorsque $A=\emptyset$, $A^\perp=E^{&#42;}$) ;

2) on appelle **orthogonal de $B$ dans $E$** : $B^\circ=\lbrace x\in E\ /\ \forall\varphi\in B,\ \varphi(x)=0\rbrace=\bigcap&#95;{\varphi\in B}\mathrm{Ker}\varphi$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$E$ $\mathbb{K}$-ev, $\varphi\in E^{&#42;}$ : $\mathrm{Ker}\varphi=\lbrace x\in E\ /\ \varphi(x)=0\rbrace=\varphi^{-1}(0)$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ $\mathbb{K}$-ev :
1) $\forall A\in\mathcal{P}(E)$, $A^\perp$ sev de $E^{&#42;}$ ;
2) $\forall(A,B)\in\mathcal{P}(E)^2$, $A\subset B\Rightarrow B^\perp\subset A^\perp$ ;
3) $A^\perp=(\mathrm{Vect} A)^\perp$ ;
4) $\forall A,B\subset E$, $(A\cup B)^\perp=A^\perp\cap B^\perp$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) trivial ($0\in A^\perp$) ;
2) $A\subset B\Rightarrow B^\perp\subset A^\perp$ : prenons $\varphi\in B^\perp$ et montrons $\varphi\in A^\perp$ : comme $\varphi\in B^\perp$, $\forall x\in B$, $\varphi(x)=0$ ; or $A\subset B$, donc à fortiori $\forall x\in A$, $\varphi(x)=0$, donc $\varphi\in A^\perp$ ;
3) $A\subset\mathrm{Vect} A\Rightarrow(\mathrm{Vect} A)^\perp\subset A^\perp$ ; et $A^\perp\subset(\mathrm{Vect} A)^\perp$ : prenons $\varphi\in A^\perp$ et montrons $\forall x\in\mathrm{Vect} A$, $\varphi(x)=0$ : comme $x\in\mathrm{Vect} A$, $\exists a_1,\dots,a_p\in A$, $\lambda_1,\dots,\lambda_p\in\mathbb{K}$ tels que $x=\sum\lambda_i a_i$ ; alors $\varphi(x)=\sum\lambda_i\varphi(a_i)=0$ ;
4) $A\subset A\cup B\Rightarrow(A\cup B)^\perp\subset A^\perp$, de même $\subset B^\perp$, donc $(A\cup B)^\perp\subset A^\perp\cap B^\perp$ ; réciproquement, $\varphi\in A^\perp\cap B^\perp\Rightarrow\forall x\in A\cup B$, $\varphi(x)=0$, d'où $\varphi\in(A\cup B)^\perp$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ $\mathbb{K}$-ev, $E^{&#42;}$ dual de $E$ :
1) $\forall B\subset E^{&#42;}$, $B^\circ$ sev de $E$ ;
2) $\forall A,B\subset E^{&#42;}$, $A\subset B\Rightarrow B^\circ\subset A^\circ$ ;
3) $\forall B\subset E^{&#42;}$, $B^\circ=(\mathrm{Vect} B)^\circ$ ;
4) $\forall A,B\subset E^{&#42;}$, $(A\cup B)^\circ=A^\circ\cap B^\circ$.

</div>

pour montrer : $C\subset A$ et $C\subset B\iff C\subset A\cap B$ ; $A\cup B\subset C\iff A\subset C$ et $B\subset C$.


<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ $\mathbb{K}$-ev, $A\subset E$, $B\subset E^{&#42;}$ ; alors
1) $A\subset(A^\perp)^\circ$ ;
2) $B\subset(B^\circ)^\perp$ <span class="trnote" data-type="corrigé" data-page="011" data-note="scan p.011 : « 1) A ⊂ A^{⊥°}, 2) B ⊂ B^{°⊥} » (th. du double orthogonal)">(th. du bi-orthogonal)</span>.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$(A^\perp)^\circ=\lbrace x\in E\ /\ \forall\varphi\in A^\perp,\ \varphi(x)=0\rbrace$. Prenons $x\in A$ et montrons $x\in(A^\perp)^\circ$, i.e. $\forall\varphi\in A^\perp$, $\varphi(x)=0$ : or, pour $\varphi\in A^\perp$, $\varphi(x)=0$ pour tout $x\in A$ ; donc c'est ok.

</div>

**Transposée d'une application linéaire (fin)**

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$E,F$ deux $\mathbb{K}$-ev, $f\in\mathcal{L}(E,F)$. On appelle **transposée** de $f$, notée ${}^tf$, l'application ${}^tf:F^{&#42;}\to E^{&#42;}$, $\varphi\mapsto{}^tf(\varphi)=\varphi\circ f$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

1) $\forall f\in\mathcal{L}(E,F)$, ${}^tf\in\mathcal{L}(F^{&#42;},E^{&#42;})$ ;
2) $\mathcal{L}(E,F)\to\mathcal{L}(F^{&#42;},E^{&#42;})$, $f\mapsto{}^tf$, est linéaire : $\forall f,g\in\mathcal{L}(E,F)$, $\forall\lambda\in\mathbb{K}$, ${}^t(\lambda f+g)=\lambda{}^tf+{}^tg$ ;
3) $E,F,G$ trois $\mathbb{K}$-ev, $f\in\mathcal{L}(E,F)$, $g\in\mathcal{L}(F,G)$ ; alors ${}^t(g\circ f)={}^tf\circ{}^tg$ ;
4) $\mathrm{GL}(E)=\lbrace f\in\mathcal{L}(E)\ /\ f\ \text{bij}\rbrace$ ; $f\in\mathrm{GL}(E)$ ; alors ${}^t(f^{-1})=({}^tf)^{-1}$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$\forall\varphi\in F^{&#42;}$, $\forall x\in E$ : ${}^tf(\varphi)(x)=\varphi(f(x))=\langle f(x),\varphi\rangle&#95;{F,F^{&#42;}}=\langle x,{}^tf(\varphi)\rangle&#95;{E,E^{&#42;}}$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) $\forall(\varphi,\psi)\in F^{&#42;2}$, $\forall(\lambda,\mu)\in\mathbb{K}^2$ : ${}^tf(\lambda\varphi+\mu\psi)=(\lambda\varphi+\mu\psi)\circ f=\lambda\varphi\circ f+\mu\psi\circ f=\lambda{}^tf(\varphi)+\mu{}^tf(\psi)$ ;

2) $\forall\psi\in F^{&#42;}$ : ${}^t(\lambda f+\mu g)(\psi)=\psi\circ(\lambda f+\mu g)=\lambda\psi\circ f+\mu\psi\circ g=\lambda{}^tf(\psi)+\mu{}^tg(\psi)=(\lambda{}^tf+\mu{}^tg)(\psi)$ ;

3) $f\in\mathcal{L}(E,F)$, $g\in\mathcal{L}(F,G)$ : ${}^t(g\circ f)(\varphi)=\varphi\circ(g\circ f)=(\varphi\circ g)\circ f={}^tf(\varphi\circ g)=({}^tf\circ{}^tg)(\varphi)$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$f\in\mathcal{L}(E,F)$ ; alors $\mathrm{Ker}&#92;&#44;{}^tf=(\mathrm{Im} f)^\perp$.

</div>


<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\mathrm{Ker}&#92;&#44;{}^tf=\lbrace\varphi\in F^{&#42;}\ /\ {}^tf(\varphi)=0\rbrace=\lbrace\varphi\in F^{&#42;}\ /\ \forall x\in E,\ \varphi(f(x))=0\rbrace=(\mathrm{Im} f)^\perp=\lbrace\varphi\in F^{&#42;}\ /\ \forall y\in\mathrm{Im} f,\ \varphi(y)=0\rbrace$.

**Conséquence.** Si $f\in\mathcal{L}(E,F)$ est surjective, alors ${}^tf$ est injective ($(\mathrm{Im} f)^\perp=F^\perp=\lbrace 0\rbrace=\mathrm{Ker}&#92;&#44;{}^tf$).

</div>

## VI. Hyperplans

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

Soit $E$ $\mathbb{K}$-ev. On dit que $H$ est un **hyperplan** de $E$ si
1) $H$ sev de $E$ ;
2) $\exists D$ droite vectorielle de $E$ telle que $E=H\oplus D$.

($D$ droite de $E$ si $\exists a\in E$, $a\neq0$ / $D=\mathbb{K}a$.)

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$E$ $\mathbb{K}$-ev, $H\subset E$, $\varphi\in E^{&#42;}$, $\varphi\neq0$ ; alors $H$ est un hyperplan de $E$ ssi $H=\mathrm{Ker}\varphi$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\Rightarrow$ supposons $H$ hyperplan : $\exists a\neq0$, $E=H\oplus\mathbb{K}a$. Posons $\varphi:E=H\oplus\mathbb{K}a\to\mathbb{K}$, $x=h+\lambda a\mapsto\lambda$ (avec $a=x_0/\varphi(x_0)$ tel que $\varphi(a)=1$). Linéarité : $x=h+\lambda a$, $y=h'+\mu a$ ; $\varphi(x+y)=\varphi(h+h'+(\lambda+\mu)a)=\lambda+\mu=\varphi(x)+\varphi(y)$ ; $\varphi(\alpha x)=\alpha\lambda=\alpha\varphi(x)$. $\mathrm{Ker}\varphi\supset H$ ; réciproquement, $x\in\mathrm{Ker}\varphi$, $x=h+\lambda a$, $\varphi(x)=0=\lambda$, d'où $x=h\in H$ ; ainsi $H=\mathrm{Ker}\varphi$.

$\Leftarrow$ $\varphi\neq0$ : $\exists x_0\in E$ tel que $\varphi(x_0)\neq0$ ; on pose $a=x_0/\varphi(x_0)$, $\varphi(a)=1$. $\forall x\in E$, $x=(x-\varphi(x)a)+\varphi(x)a$ avec $x-\varphi(x)a\in\mathrm{Ker}\varphi=H$ ; donc $E=H\oplus\mathbb{K}a$ : $H$ est un hyperplan.

</div>


<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ $\mathbb{K}$-ev, $H$ hyperplan de $E$, $a\in E\setminus H$ ; alors $E=H\oplus\mathbb{K}a$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

i) $H\cap\mathbb{K}a=\lbrace 0\rbrace$ : prenons $x\in H\cap\mathbb{K}a$ ; $\exists\lambda\in\mathbb{K}$, $x=\lambda a$ ; si $\lambda\neq0$, alors $a=\frac{x}{\lambda}\in H$ (car stable par combinaisons linéaires), or $a\notin H$ ; donc $\lambda=0$.

ii) $E=H+\mathbb{K}a$ : comme $H$ est un hyperplan, $\exists b\in E$, $b\neq0$ / $E=H\oplus\mathbb{K}b$ ; donc $\exists!(h,\lambda)\in H\times\mathbb{K}$ tel que $a=h+\lambda b$, et $\lambda\neq0$ car $a\notin H$ ; d'où $b=\frac{a-h}{\lambda}$. Prenons $x\in E$ ; comme $E=H\oplus\mathbb{K}b$, $\exists(h',\mu)\in H\times\mathbb{K}$ tel que $x=h'+\mu b=h'+\mu\frac{a-h}{\lambda}=h'-\frac{\mu}{\lambda}h+\frac{\mu}{\lambda}a\in H+\mathbb{K}a$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$E$ $\mathbb{K}$-ev, $\mathcal{D}(E)$ ensemble des sev stricts de $E$ (i.e. $A\in\mathcal{D}(E)$ si $A$ sev de $E$ et $A\neq E$), $\mathcal{D}(E)$ ordonné par inclusion. $H$ sev de $E$ ; alors $H$ hyperplan de $E$ ssi $H$ est un élément maximal de $\mathcal{D}(E)$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Rappel</span>

Soit $E$ un ensemble ordonné par $\subset$. $A\subset E$. On dit que $m\in A$ est un **élément maximal** de $A$ si : $x\in A$, $m\subset x$ entraîne $m=x$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Supposons que $H$ est un hyperplan de $E$ ; montrons que $H$ est un élément maximal de $\mathcal{D}(E)$. Prenons $\Omega\in\mathcal{D}(E)$ tel que $H\subset\Omega$ ; supposons $H\subsetneq\Omega$ : $\exists a\in\Omega$ tel que $a\notin H$. D'après la propriété précédente, $E=H\oplus\mathbb{K}a$. Or $H\subset\Omega$ et $\mathbb{K}a\subset\Omega$ (car $a\in\Omega$), d'où $E\subset\Omega$ : absurde. Donc $H=\Omega$.

Supposons $H$ maximal. Soit $a\notin H$, $a\in E$ ; alors $H+\mathbb{K}a\neq\lbrace 0\rbrace$ ; posons $\Omega=H\oplus\mathbb{K}a$, d'où $H\subset\Omega$ et $\Omega=E$. On conclut que $H$ est maximal.

</div>

**Équation d'un hyperplan.** Soit $H$ hyperplan de $E$. D'après la caractérisation d'un hyperplan au moyen d'une forme linéaire : $\exists\varphi\in E^{&#42;}$, $\varphi\neq0$ tel que $\mathrm{Ker}\varphi=H\iff x\in H$ ssi $\varphi(x)=0$. On dit que « $\varphi(x)=0$ » est une **équation** de $H$.

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

$\mathbb{R}^2$, $\varphi:\mathbb{R}^2\to\mathbb{R}$, $(x,y)\mapsto 2x+y$ ; la relation $2x+y=0$ est une équation d'hyperplan.

</div>


<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ $\mathbb{K}$-ev, $\varphi,\psi\in E^{&#42;}$, $\varphi\neq0$ et $\psi\neq0$ ; on suppose $\mathrm{Ker}\varphi=\mathrm{Ker}\psi$ ; alors $\exists\lambda\in\mathbb{K}^{&#42;}$ tel que $\psi=\lambda\varphi$. Toutes les équations d'un hyperplan sont proportionnelles.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Posons $H=\mathrm{Ker}\varphi=\mathrm{Ker}\psi$ ; alors $H$ est un hyperplan de $E$. Comme $H$ est un élément maximal de $\mathcal{D}(E)$ : $\exists x_0\in E\setminus H$, $\varphi(x_0)\neq0$ et $\psi(x_0)\neq0$. Soit $f=\psi(x_0)\varphi-\varphi(x_0)\psi\in E^{&#42;}$. On a $f(x_0)=0$. Prenons $x\in E$ et montrons $f(x)=0$ : on a $E=H+\mathbb{K}x_0$ ; $x=h+\lambda x_0$ avec $h\in H$ ; $f(x)=f(h)+\lambda f(x_0)=0+\lambda\cdot0=0$.

</div>


<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Équivalents</span>

$(E_i)&#95;{i\in I}$ libre ; les $(E_i)&#95;{i\in I}$ sont en somme directe $\iff$ $\varphi:\prod&#95;{i\in I}E_i\to E$, $(x_i)&#95;{i\in I}\mapsto\sum&#95;{i\in I}x_i$, est injective

$\iff$ l'écriture de zéro est unique

$\iff$ l'écriture de $x\in\mathrm{Im}\varphi$ est unique

$\iff$ $\forall i\in\lbrack 2,n\rbrack$, $E_i\cap\left(\sum&#95;{j<i}E_j\right)=\lbrace 0\rbrace$

$E=\bigoplus&#95;{i\in I}E_i$ $\iff$ $\forall x\in E\ \exists!(x_i)&#95;{i\in I}\in\prod&#95;{i\in I}E_i\ /\ x=\sum&#95;{i\in I}x_i$

$\iff$ $\varphi\in\mathrm{GL}(E)$

$\iff$ $\exists(p_i)&#95;{i\in I}$ / $p_i\circ p_j=0\ \forall(i,j)\in I^2,\ i\neq j$ ; $\sum&#95;{i\in I}p_i=\mathrm{Id}$ ; $\mathrm{Im} p_i=E_i$.

</div>

<div class="trnote-bloc" data-type="illisible" data-page="016" data-note="page 016 illisible ou quasi vierge (transparence du verso) — non transcrite"></div>



## Exercices

<ol class="enonces">
<li>Pour tout $n\in\mathbb{N}$, soit $f_n:\mathbb{R}\to\mathbb{R}$, $x\mapsto\cos(nx)$. Montrer que la famille $(f_n)&#95;{n\in\mathbb{N}}$ est une famille libre de $\mathbb{R}^{\mathbb{R}}$.</li>
<li>Pour tout $n\geq1$, soit $f_n:\mathbb{R}\to\mathbb{R}$, $x\mapsto e^{nx}$. Montrer que $(f_n)&#95;{n\geq1}$ est libre dans $\mathbb{R}^{\mathbb{R}}$.</li>
<li>Pour tout $a\in\mathbb{R}$, soit $f_a:\mathbb{R}\to\mathbb{R}$, $x\mapsto\lvert x-a\rvert$. Montrer que $(f_a)&#95;{a\in\mathbb{R}}$ est libre de $\mathbb{R}^{\mathbb{R}}$ (i.e. $\forall p$, $\forall(a_1,\dots,a_p)\in\mathbb{R}^p$ deux à deux distincts, $\forall x\in\mathbb{R}$, $\sum&#95;{i=1}^p\lambda_i\lvert x-a_i\rvert=0\Rightarrow\forall i\in\lbrack 1,p\rbrack\ \lambda_i=0$).</li>
</ol>


<ol class="enonces">
<li>Soit $A\subset\mathbb{R}$ <span class="trnote" data-type="illisible" data-page="018">non vide, avec des conditions de séparation partiellement lisibles ($\forall y\in A\ \exists\alpha\ldots\ f_a(y)\neq0$…)</span> ; pour $a\in A$, soit $f_a:\mathbb{R}&#95;+^{&#42;}\to\mathbb{R}$, $x\mapsto x^a$ <span class="trnote" data-type="inferé" data-page="018">(domaine et formule inférés du contexte)</span>. Montrer que $(f_a)&#95;{a\in A}$ est libre de $\mathbb{R}^{\mathbb{R}&#95;+^{&#42;}}$.</li>
<li>Application : pour $(a,b,c)\in\mathbb{R}^3$, soit $f&#95;{a,b,c}:\mathbb{R}&#95;+^{&#42;}\to\mathbb{R}$, $x\mapsto ax+\frac{b}{x}+c$ <span class="trnote" data-type="inferé" data-page="018">(formule exacte inférée du contexte)</span>. Montrer que $(f&#95;{a,b,c})&#95;{(a,b,c)\in\mathbb{R}^3}$ est libre de $\mathbb{R}^{\mathbb{R}&#95;+^{&#42;}}$.</li>
<li>$E$ $\mathbb{K}$-ev, $\mathrm{carac}(\mathbb{K})\neq2$, $f\in\mathcal{L}(E)$. Montrer que $E=\mathrm{Ker}(f-\mathrm{Id})\oplus\mathrm{Ker}(f+\mathrm{Id})$.</li>
<li>$E=\mathbb{R}[X]$, ev des polynômes à coefficients réels (de degré indéterminé). $A=\lbrace P\in E\ /\ P(1)=0\rbrace$ <span class="trnote" data-type="inferé" data-page="018">(condition $P(1)=0$ inférée)</span>, $B=\lbrace\lambda X+\mu\ /\ (\lambda,\mu)\in\mathbb{R}^2\rbrace$. Montrer que $E=A\oplus B$.</li>
</ol>


<ol class="enonces">
<li>$E$ $\mathbb{K}$-ev de dimension finie, $f\in\mathcal{L}(E)$. Montrer que $E=\mathrm{Ker} f\oplus\mathrm{Im} f\iff\mathrm{Im} f=\mathrm{Im} f^2\iff\mathrm{Ker} f=\mathrm{Ker} f^2$.</li>
<li>$E$ $\mathbb{K}$-ev, $f\in\mathcal{L}(E)$ : $E=\mathrm{Ker} f\oplus\mathrm{Im} f\Rightarrow\mathrm{Im} f=\mathrm{Im} f^2$.</li>
<li>$E$ $\mathbb{K}$-ev, $f\in\mathcal{L}(E)$ : $\mathrm{Im} f=\mathrm{Im} f^2\Rightarrow\mathrm{Ker} f\cap\mathrm{Im} f=\lbrace 0\rbrace$.</li>
</ol>

<div class="bloc contre-exemple" markdown="1">
<span class="bloc-titre">Exemple (contre-exemple en dimension infinie)</span>

$E=\mathbb{R}[X]$, $f:E\to E$, $P\mapsto P'$, $f\in\mathcal{L}(E)$.

$\mathrm{Ker} f=\lbrace P\ /\ P'=0\rbrace$ = ensemble des polynômes constants ; $\mathrm{Im} f=\mathbb{R}[X]$ donc $f$ est surjective ; $\mathrm{Im} f=\mathrm{Im} f^2$ ; or $\mathrm{Ker} f\cap\mathrm{Ker} f^2\neq\lbrace 0\rbrace$. Donc $\mathrm{Im} f=\mathrm{Im} f^2\nRightarrow E=\mathrm{Ker} f\oplus\mathrm{Im} f$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Mais si $E$ est un $\mathbb{K}$-ev de dimension finie, alors $\mathrm{Im} f=\mathrm{Im} f^2\Rightarrow E=\mathrm{Ker} f\oplus\mathrm{Im} f$.

**Théorème du rang** : $\dim E=\mathrm{rg} f+\dim\mathrm{Ker} f$ (pour $E$ de dimension finie).

**Formule des 4 dimensions** : si $\dim E=n<+\infty$, $A,B$ deux sev, alors $\dim A+B=\dim A+\dim B-\dim A\cap B$ ; d'où $\dim A\cap B=0$, i.e. $A\cap B=\lbrace 0\rbrace$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Lemme</span>

$E$ $\mathbb{K}$-ev de dimension finie, $f\in\mathcal{L}(E)$ : $E=\mathrm{Ker} f+\mathrm{Im} f\iff E=\mathrm{Ker} f\oplus\mathrm{Im} f$.

</div>


<ol class="enonces">
<li>$\mathbb{R}^4$ ; $(\mathbb{R}^2,+)$ est un groupe pour la structure produit. <span class="trnote" data-type="illisible" data-page="020">$f:\mathbb{R}^2\times\mathbb{R}^2\to\mathbb{R}^2$, $(x,y)\mapsto\alpha(x,y)=(\alpha x,0)$ ; « tous les autres … sont nuls sauf le dernier » : énoncé partiellement illisible</span></li>
<li>$E$ $\mathbb{K}$-ev de dimension finie, $f,g\in\mathcal{L}(E)$, $f\circ g=0$. Montrer que $\mathrm{rg} f+\mathrm{rg} g\leq\dim E$.</li>
<li><span class="trnote" data-type="illisible" data-page="020">énoncé peu lisible : $E$ $\mathbb{K}$-ev, … $\dim(B\cap A)+\dim(A\cap C)$…</span></li>
</ol>

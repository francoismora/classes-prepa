---
layout: chapitre
title: "Séries"
numero: 2
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Spé"
niveau_slug: "math-spe"
partie: "Analyse"
source: "Math/Math Spé/Analyse/02 Séries"
pages: 26
---


## I. Généralités sur les séries

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$E$ evn, $\mathbb{K}=\mathbb{R}$ ou $\mathbb{C}$.

Soit $(u_n)&#95;n \in E^{\mathbb{N}}$ ; on appelle **série de terme général** $u_n$ la donnée du couple $(u_n, s_n)&#95;{n\ge0} \in (E^{\mathbb{N}})^{\mathbb{N}}$ où

$$
\forall n\ge0,\quad s_n=\sum_{k=0}^{n}u_k
$$

$(s_n)&#95;n$ s'appelle la **suite des sommes partielles** associée à la suite $(u_n)&#95;n$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

L'application $E^{\mathbb{N}}\to E^{\mathbb{N}}$, $u=(u_n)&#95;n \mapsto \sigma=(s_n)&#95;{n\ge0}$ avec $\forall n,\ s_n=\sum&#95;{k=0}^{n}u_k$, est un endomorphisme.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) $\varphi(\lambda u+\mu v)=\sigma$ où

$$
\sigma=\sum_{k=0}^{n}(\lambda u_k+\mu v_k)=\lambda\sum_{k=0}^{n}u_k+\mu\sum_{k=0}^{n}v_k=\lambda\varphi(u)+\mu\varphi(v)
$$

2) Prenons $\sigma\in E^{\mathbb{N}}$ ; supposons $\exists u\ &#124;\ \varphi(u)=\sigma$ ; alors $\forall n\ge1$, $s_n=\sum&#95;{k=0}^{n}u_k$ ;

$$
s_n-s_{n-1}=u_n \quad (u_0=s_0)
$$

$(u_n)&#95;n$ est unique ; réciproquement $s_0=u_0$ et $\forall n\ge1$, $s_n=s&#95;{n-1}+u_n$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$\varphi : E^{\mathbb{N}} \to s(E)^{\mathbb{N}}$, $u \mapsto (u_n,s_n)&#95;{n\ge0}=\varphi(u)$ est linéaire et injective.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Corollaire</span>

$\varphi(E^{\mathbb{N}})$ s'identifie à $(E\times E)^{\mathbb{N}}$ ; en posant $S(E)$ l'espace vectoriel des séries à valeurs dans $E$, $S(E)$ est isomorphe à $E^{\mathbb{N}}$ (i.e. $S(E)=\varphi(E^{\mathbb{N}})$).

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Notation</span>

Lorsqu'on donne une suite $(u_n)&#95;n$ à valeurs dans $E$, la série de terme général $u_n$ se note, de façon abrégée, $\sum u_n$ (où $\sum&#95;{n\ge0}u_n$) ;

ceci se lit : « soit la série de terme général $u_n$ ».

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

On a $&#124;u_n&#124;\ge u_n$ ; si $u_n\ge0$ (à partir d'un certain rang), la série de t.g. $u_n$, à termes de $\mathbb{R}&#95;+$, se note $\sum&#95;{n\ge0}u_n=\sum &#124;u_n&#124;$ ;

inversement, si $\sum&#95;{n\ge0}u_n$ est donnée, on définit de façon analogue $\sum&#95;{n\ge0}&#124;u_n&#124;$ ; on dit que la série de t.g. $u_n$ est **absolument convergente** si $\sum &#124;u_n&#124;$ est CV.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$E$ evn ; on se donne $\sum u_n$, la série de t.g. $u_n$ ; on dit que cette série est **convergente** (CV) si la suite $(s_n)&#95;{n\ge0}$ est CV ;

lorsque $(s_n)$ CV, on dit que sa limite est la somme de la série.

**Étudier la nature d'une série**, c'est déterminer si elle CV ou diverge.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

La nature d'une série est invariante par changement de norme équivalente.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Lemme</span>

$E$, $&#92;&#124;\cdot&#92;&#124;&#95;1$ et $&#92;&#124;\cdot&#92;&#124;&#95;2$ deux normes équivalentes ; $(u_n)$ suite de $E$, $a\in E$ :

$(u_n)\to a$ dans $(E,&#92;&#124;\cdot&#92;&#124;&#95;1)$ ssi $(u_n)\to a$ dans $(E,&#92;&#124;\cdot&#92;&#124;&#95;2)$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

Lorsque la série de t.g. $u_n$, notée $\sum u_n$, est CV dans l'evn $E$, la limite de la suite $(s_n)&#95;{n\ge0}$ est appelée **somme de la série** de t.g. $u_n$, et on note

$$
\lim s_n=\sum_{n\ge0}u_n\in E
$$

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

On dit que la série de t.g. $u_n$, notée $\sum u_n$, vérifie le **critère de Cauchy** si la suite $(s_n)$ est une suite de Cauchy de $E$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Le critère de Cauchy des séries s'écrit :

$$
\forall\varepsilon>0\ \exists n_0\ |\ \forall p\ge0,\ \forall n\ge n_0,\quad \Big\|\sum_{k=n+1}^{n+p}u_k\Big\|\le\varepsilon
$$

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème de Cauchy</span>

1) $E$ evn : $\sum u_n$ CV si la série $\sum u_n$ vérifie le critère de Cauchy ;

2) la réciproque est vraie lorsque $E$ est complet.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$, $F$ evn, $(u_n)&#95;{n\ge0}\in E^{\mathbb{N}}$, $\varphi\in L_c(E,F)$ ;

si $\sum u_n$ CV, alors $\sum\varphi(u_n)$ CV et

$$
\sum_{n\ge0}\varphi(u_n)=\varphi\Big(\sum_{n\ge0}u_n\Big)
$$

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

On dit que la série de terme général $u_n$ ($\sum u_n$) est **absolument convergente** (notée <span class="trnote" data-type="corrigé" data-page="002recto" data-note="le scan 002recto note « |CV| » (convergence absolue), et non « |C| »">|CV|</span>) si la série de t.g. $&#92;&#124;u_n&#92;&#124;$, c'est-à-dire $\sum&#92;&#124;u_n&#92;&#124;$, est CV.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$\sum u_n$ est **semi-convergente** si :

1) $\sum u_n$ CV ;
2) $\sum&#92;&#124;u_n&#92;&#124;$ n'est pas <span class="trnote" data-type="corrigé" data-page="002recto" data-note="le scan 002recto écrit « n'est pas |CV| »">|CV|</span>.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$E$ banach : si $\sum u_n$ est <span class="trnote" data-type="corrigé" data-page="002recto" data-note="le scan 002recto écrit « Σu_n est |CV| »">|CV|</span> alors $\sum u_n$ est CV (la convergence absolue entraîne la convergence), et

$$
\Big\|\sum_{n\ge0}u_n\Big\|\le\sum_{n\ge0}\|u_n\|
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$(\sigma_n)&#95;n$ suite de $E$ ;

$$
\|\sigma_{n+p}-\sigma_n\|=\Big\|\sum_{k=n+1}^{n+p}u_k\Big\|\le\sum_{k=n+1}^{n+p}\|u_k\|
$$

$\sigma_n=\sum&#95;{k=0}^{n}&#92;&#124;u_k&#92;&#124;$ ; $(\sigma_n)$ CV (suite croissante majorée), donc $(\sigma_n)$ suite de Cauchy, d'où complet ;

ainsi $(\sigma_n)$ CV, donc $\sum u_n$ CV, et par continuité de $&#92;&#124;\cdot&#92;&#124;$ :

$$
\Big\|\sum_{n\ge0}u_n\Big\|\le\sum_{n\ge0}\|u_n\|
$$

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème — espaces produits</span>

$E_1,\dots,E_p$ ($p$ evn) ; $E=E_1\times\dots\times E_p$ muni d'une structure produit (normes $N_1,N_2,N^p$) ;

$u_n=(u_n^{(1)},\dots,u_n^{(p)})$ à valeurs dans $E$ ;

alors $\sum u_n$ à valeurs dans $E$ est CV ssi $\forall i$, $\sum u_n^{(i)}$ est CV dans $E_i$ ;

et en ce cas :

$$
\sum_{n\ge0}u_n=\Big(\sum_{n\ge0}u_n^{(1)},\dots,\sum_{n\ge0}u_n^{(p)}\Big)
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Bien revenir aux suites (la convergence d'une série se ramène à celle de la suite des sommes partielles).

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Corollaire</span>

$E$ evn de dimension finie ; $\sum u_n$ série à valeurs dans $E$ ($\dim E=p$) ;

alors $\sum&#92;&#124;u_n&#92;&#124;$ CV ssi les composantes $u_n^{(1)},\dots,u_n^{(p)}$ de $u_n$ dans une base de $E$ sont telles que les séries $\sum u_n^{(i)}$ sont CV.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

Nature de $\sum&#95;{n\ge1}\frac{a^n}{n^2}$ ($a\in\mathbb{C}$) : on pose $u_n=\frac{a^n}{n^2}$ ;

- si $&#124;a&#124;\le1$ : $&#124;u_n&#124;\le\frac{1}{n^2}$ et $\sum\frac{1}{n^2}$ CV, donc $\sum u_n$ CV absolue ;
- si $&#124;a&#124;>1$ : $&#124;u_n&#124;=\frac{&#124;a&#124;^n}{n^2}\to+\infty$, donc $\sum u_n$ DV.

<span class="trnote" data-type="illisible" data-page="002recto">détail des calculs de sommes partielles en bas de page illisible</span>

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$\sum u_n$ CV $\Rightarrow$ $(u_n\to0)$ (condition nécessaire de convergence) ;

la réciproque est fausse : contre-exemple de la série harmonique $\sum\frac1n$, qui diverge bien que $\frac1n\to0$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\sigma_n=\sum&#95;{k=0}^{n}u_k\to s\in E$ ;

$$
u_n=\sigma_n-\sigma_{n-1}\to s-s=0
$$

ou bien, par le critère de Cauchy : $\forall\varepsilon>0\ \exists n_0\ &#124;\ \forall p\ge q\ge n_0,\ \big&#92;&#124;\sum&#95;{k=q+1}^{p}u_k\big&#92;&#124;\le\varepsilon$ ;

en prenant <span class="trnote" data-type="incertain" data-page="002verso" data-note="le scan 002verso écrit « pour p=q+1 » (avec q=n), la transcription a écrit p=n+1 — équivalent, mais à confirmer">$p=n+1$</span> : $\forall\varepsilon>0\ \exists n_0\ &#124;\ \forall n\ge n_0,\ &#92;&#124;u&#95;{n+1}&#92;&#124;\le\varepsilon$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

Soit $f\in\mathcal{C}([0,1],\mathbb{R})$ et $u_n=\int_0^1 f(x)(-x)^n&#92;&#44;dx$ ;

alors $\sum u_n$ CV et

$$
\sum_{n\ge0}u_n=\int_0^1\frac{f(x)}{1+x}\,dx
$$

avec l'estimation du reste :

$$
\Big|\int_0^1\frac{f(x)(-x)^{n+1}}{1+x}\,dx\Big|\le\|f\|_\infty\int_0^1x^{n+1}\,dx\le\frac{\|f\|_\infty}{n+2}
$$

</div>

## II. Séries à termes positifs

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Soit $\sum&#95;{n\ge0}u_n$ une série à termes positifs (i.e. $\forall n\in\mathbb{N},\ u_n\ge0$) ;

$s_n=\sum&#95;{k=0}^{n}u_k$ ;

alors :

1) $(s_n)$ est croissante ;
2) $\sum u_n$ CV ssi $(s_n)$ majorée.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Corollaire</span>

$(u_n)$, $(v_n)$ à termes de $\mathbb{R}&#95;+^&#42;$ ;

$\exists a,b>0\ \forall n,\ a\le\frac{u_n}{v_n}\le b$ ;

alors les séries $\sum u_n$ et $\sum v_n$ ont même nature.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$s_n=\sum&#95;{k=0}^{n}u_k$, $s'&#95;n=\sum&#95;{k=0}^{n}v_k$ ;

1) si $\sum v_n$ CV, alors $s_n\le b&#92;&#44;s'&#95;n$ donc $(s_n)$ est majorée ;

idem, si $\sum u_n$ DV, alors $(s'&#95;n)\to+\infty$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème de comparaison</span>

$\sum u_n$, $\sum v_n$ à termes positifs ;

en supposant $u_n\le v_n$ $\forall n$ (ou bien $\exists n_0\ \forall n\ge n_0,\ u_n\le v_n$, à partir d'un certain rang) ;

alors :

1) si $\sum v_n$ CV, alors $\sum u_n$ CV ;
2) si $\sum u_n$ DV, alors $\sum v_n$ DV.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$s_n\le s'&#95;n$ ; $D_n=\sum&#95;{k=0}^{n}u_k$, $s'&#95;n=\sum&#95;{k=0}^{n}v_k$ ;

par hypothèse $(s'&#95;n)$ est majorée, donc $(s_n)$ aussi, donc $(s_n)$ converge.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

La nature d'une série est un concept asymptotique : on ne modifie pas la nature d'une série en changeant un nombre fini de termes — la seule chose qui puisse changer est la somme de la série, en cas de CV.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ muni de $&#92;&#124;\cdot&#92;&#124;&#95;1$ et $&#92;&#124;\cdot&#92;&#124;&#95;2$, deux normes équivalentes ; $\sum u_n$ série à termes de $E$ ;

alors $\sum u_n$ est CV absolue dans $(E,&#92;&#124;\cdot&#92;&#124;&#95;1)$ ssi $\sum u_n$ est CV absolue dans $(E,&#92;&#124;\cdot&#92;&#124;&#95;2)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\exists a,b>0$ tels que $a&#92;&#124;x&#92;&#124;&#95;1\le&#92;&#124;x&#92;&#124;&#95;2\le b&#92;&#124;x&#92;&#124;&#95;1$ ;

$$
\sigma_n=\sum_{k=0}^{n}\|u_k\|_2,\qquad \sigma'_n=\sum_{k=0}^{n}\|u_k\|_1
$$

$(\sigma_n)$ CV ssi $(\sigma'&#95;n)$ CV ;

si $(\sigma_n)$ CV, alors $(\sigma_n)$ est majorée, donc $(\sigma'&#95;n)$ est majorée.

</div>

## III. Série géométrique — Règle de d'Alembert

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

On appelle **série géométrique** toute série $\sum u_n$ (d'un corps $\mathbb{K}$) telle que $\forall n\in\mathbb{N},\ u_n=a&#92;&#44;q^n$, avec $a\in\mathbb{K}$, $q\in\mathbb{K}$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

La série géométrique $\sum a q^n$ est CV ssi $&#124;q&#124;<1$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

- si $&#124;q&#124;>1$ : $\forall n\in\mathbb{N},\ &#124;q&#124;^n>1$, donc $&#124;aq^n&#124;\not\to0$ ;
- si $&#124;q&#124;=1$ : $\sum a q^n$ diverge ;
- si $&#124;q&#124;<1$ :

$$
\sum_{k=0}^{n}q^k=\frac{1-q^{n+1}}{1-q}\xrightarrow[n\to\infty]{}\frac{1}{1-q}
$$

donc $\sum aq^n$ CV.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Soit $\sum u_n$ une série à termes dans $\mathbb{R}&#95;+^&#42;$ ;

si $\exists k\in&#92;&#44;]0,1[$ tel que $\forall n,\ \frac{u&#95;{n+1}}{u_n}\le k$, alors $\sum u_n$ CV.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

TCI (théorème de comparaison indirecte) : $\sum u_n$ et $\sum v_n$ séries à termes de $\mathbb{R}&#95;+^&#42;$ ;

$$
\frac{u_{n+1}}{u_n}\le\frac{v_{n+1}}{v_n}\ \forall n \quad\Longrightarrow\quad \Big(\sum v_n\text{ CV}\Rightarrow\sum u_n\text{ CV}\Big)\ \text{et}\ \Big(\sum u_n\text{ DV}\Rightarrow\sum v_n\text{ DV}\Big)
$$

On a $u_n\le\frac{u_0}{v_0}v_n$, d'où $\sum u_n$ CV ;

2ème résultat : si $\exists n_0\ \forall n\ge n_0,\ \frac{u&#95;{n+1}}{u_n}\le\frac{v&#95;{n+1}}{v_n}$, alors $\exists C\ \forall n\ge n_0,\ u_n\le C&#92;&#44;v_n$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite)</span>

$u&#95;{n+1}\ne0$ ; $\sum v_n$ CV ; $u&#95;{n+1}\le(\lambda+\varepsilon)u_n$ ; le TCD assure que $\sum u_n$ CV.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Règle de d'Alembert</span>

Soit $\sum u_n$ à termes de $\mathbb{R}&#95;+^&#42;$ ; on calcule

$$
\lim\frac{u_{n+1}}{u_n}=\lambda\in\overline{\mathbb{R}}_+
$$

alors :

1) si $0\le\lambda<1$ : $\sum u_n$ CV ;
2) si $\lambda>1$ : $\sum u_n$ DV ;
3) si $\lambda=1$ : cas douteux de la règle d'Alembert ;

sauf si $\frac{u&#95;{n+1}}{u_n}\to1^+$, auquel cas $\sum u_n$ DV.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\lambda\in\mathbb{R}&#95;+$ ; $\forall\varepsilon>0\ \exists n_0\ &#124;\ \forall n\ge n_0,\ \lambda-\varepsilon\le\frac{u&#95;{n+1}}{u_n}\le\lambda+\varepsilon$ ;

alors $\forall n\ge n_0,\ u&#95;{n+1}\le(\lambda+\varepsilon)u_n$ ;

on applique la propriété précédente avec $k=\lambda+\varepsilon\in&#92;&#44;]0,1[$ (si $\lambda<1$) ;

si $\lambda>1$ : on choisit $\varepsilon$ assez petit pour que $\lambda-\varepsilon>1$ ;

$$
\frac{u_{n+1}}{u_n}\ge\lambda-\varepsilon>1
$$

on utilise le TCD : on obtient $\exists n_0\ \forall n\ge n_0,\ u&#95;{n+1}\ge u_n>0$ ;

i.e. $(u_n)$ ne tend pas vers 0 ;

alors $\forall A>0\ \exists n_0\ &#124;\ \forall n\ge n_0,\ \frac{u&#95;{n+1}}{u_n}\ge A$ ; avec $A=1$ : $u&#95;{n+1}\ge u_n>0$ ;

cas $\lambda=1$ : $\frac{u&#95;{n+1}}{u_n}\to1$ ; par un DL (série harmonique) :

$$
\sum\frac{1}{n(n+1)}=1-\frac{1}{p+1}\le1
$$

(somme majorée) ;

en conclusion $u&#95;{n+1}\ge u_n\ge0$, d'où $u_n\not\to0$.

</div>

### Version de la règle d'Alembert pour des séries à termes d'un evn $E$

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$\sum u_n$ série à valeurs dans un evn $E$, avec $\forall n,\ u&#95;{n+1}\ne0$ ;

$$
\lim_{n\to+\infty}\frac{\|u_{n+1}\|}{\|u_n\|}=\lambda\in\overline{\mathbb{R}}_+
$$

alors :

1) si $\lambda<1$ : $\sum u_n$ CV (absolument, si $E$ complet) ;
2) si $\lambda>1$ : $\sum u_n$ DV ;
3) si $\lambda=1$ (avec $\frac{&#92;&#124;u&#95;{n+1}&#92;&#124;}{&#92;&#124;u_n&#92;&#124;}\to1^+$) : cas douteux de la règle d'Alembert ; en quel cas $\sum u_n$ DV.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) $u_n\ne0$ et $\frac{u&#95;{n+1}}{u_n}\to\lambda$ (hypothèse) ;

2) $\forall\varepsilon>0\ \exists n_0\ &#124;\ \forall n\ge n_0,\ \frac{&#92;&#124;u&#95;{n+1}&#92;&#124;}{&#92;&#124;u_n&#92;&#124;}\le\lambda+\varepsilon$, d'où $&#92;&#124;u&#95;{n+1}&#92;&#124;\le(\lambda+\varepsilon)&#92;&#124;u_n&#92;&#124;$ ;

2 bis : $&#92;&#124;u_n&#92;&#124;\to0$ ;

3) si $\frac{&#92;&#124;u&#95;{n+1}&#92;&#124;}{&#92;&#124;u_n&#92;&#124;}\ge1$ : $\exists n_0\ &#124;\ \forall n\ge n_0,\ &#92;&#124;u&#95;{n+1}&#92;&#124;\ge\frac{&#92;&#124;u_n&#92;&#124;}{2}>0$ ; donc $&#92;&#124;u_n&#92;&#124;\not\to0$.

</div>

## IV. Utilisation des relations de comparaison pour l'étude de la convergence

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$\sum u_n$ série réelle, $\sum v_n$ série à termes de $\mathbb{R}&#95;+$, CV ;

alors :

1) si $u_n=o(v_n)$, alors $\sum u_n$ est CV (absolument) ;
2) si $u_n=O(v_n)$, alors $\sum&#124;u_n&#124;$ est CV.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) $\forall\varepsilon>0\ \exists n_0\ &#124;\ \forall n\ge n_0,\ &#124;u_n&#124;\le\varepsilon v_n$ ;

le TCD assure que $\sum&#124;u_n&#124;$ CV, d'où CV ;

2) $\exists M>0\ \exists n_0\ &#124;\ \forall n\ge n_0,\ &#124;u_n&#124;\le M v_n$, et le TCD conclut.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété (équivalents pour suites numériques)</span>

$\sum u_n$ série à termes de $\mathbb{R}$, $\sum v_n$ série à termes de $\mathbb{R}&#95;+$, $(u_n)\sim(v_n)$ ;

alors $\sum u_n$ et $\sum v_n$ ont même nature.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Ce qui est important, c'est d'avoir un signe constant à partir d'un certain rang ;

si ($u_n\ge0$ et $v_n>0$ à partir d'un certain rang), alors $\sum u_n$ a même nature que $\sum v_n$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\exists n_0\ &#124;\ \forall n\ge n_0,\ v_n>0$ (à partir d'un certain rang) ;

$(u_n-v_n)=o(v_n)$ car $\frac{u_n}{v_n}\to1$ ;

mq : $\forall\varepsilon>0\ \exists n_0\ &#124;\ \forall n\ge n_0,\ &#124;u_n-v_n&#124;\le\varepsilon v_n$ ;

i.e.

$$
(1-\varepsilon)v_n\le u_n\le(1+\varepsilon)v_n
$$

- 1er cas : $\sum v_n$ CV $\Rightarrow$ $u_n\le(1+\varepsilon)v_n$, le TCD assure que $\sum u_n$ CV ;
- 2ème cas : $\sum v_n$ DV, $u_n\ge(1-\varepsilon)v_n$ avec $(1-\varepsilon)>0$, le TCD assure que $\sum u_n$ DV.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$S_c(E)$ = ensemble des séries à valeurs dans $E$ ;

alors :

1) $S_c(E)$ est un sev de $S(E)$ ;
2)

$$
\delta : S_c(E)\to E,\quad \sum u_n\mapsto\sum_{n\ge0}u_n
$$

est linéaire.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

1) $\sum u_n$ CV et $\sum v_n$ CV $\Rightarrow$ $\sum(u_n+v_n)$ CV ;
2) $\sum u_n$ CV et $\sum v_n$ DV $\Rightarrow$ $\sum(u_n+v_n)$ DV ;
3) $\sum u_n$ DV $\Rightarrow$ dans tous les cas $\sum(u_n+v_n)$ DV et $\sum v_n$ DV.

</div>

## V. Séries de Riemann — séries de Bertrand

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème — relation entre suites et séries</span>

$(a_n)&#95;{n\ge0}$ suite à valeurs dans un evn $E$ ;

alors la suite $(a_n)$ CV ssi la série $\sum(a_n-a&#95;{n+1})$ CV ;

en ce cas :

$$
\sum_{n=0}^{+\infty}(a_n-a_{n+1})=a_0-\lim_{n\to+\infty}a_n
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$$
\lim_{n\to\infty}\sum_{k=0}^{n}(a_k-a_{k+1})=a_0-\lim_{k\to\infty}a_{k+1}
$$

Cette relation redonne le cas précédent.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

On appelle **série de Riemann** la série $\sum&#95;{n\ge1}u_n$ où $u_n=\frac{1}{n^\alpha}$, $\alpha\in\mathbb{R}$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

La série de Riemann $\sum&#95;{n\ge1}\frac{1}{n^\alpha}$ CV ssi $\alpha>1$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) $\alpha=1$ : $\sum&#95;{n\ge1}\frac1n$ DV car $S&#95;{2n}-S_n\ge\frac12$ ;

2) $\alpha<1$ : $a_n=\frac{1}{n^\alpha}\ge\frac1n$, et le TCD d'où $\sum\frac{1}{n^\alpha}$ DV ;

3) $\alpha>1$ : on pose

$$
a_n=\frac{1}{n^{\alpha-1}}-\frac{1}{(n+1)^{\alpha-1}}=\frac{1}{(n+1)^{\alpha-1}}\Big[\Big(1+\frac1n\Big)^{\alpha-1}-1\Big]=\frac{1}{n^{\alpha-1}}\Big[1-\Big(1+\frac1n\Big)^{1-\alpha}\Big]
$$

$\sum a_n$ CV (somme télescopique, $a_n$ décroissante) ; de plus

$$
(1+u)^\alpha=1+\alpha u+o(u)
$$

d'où

$$
a_n=\frac{1}{n^{\alpha-1}}\Big[\frac{\alpha-1}{n}+o\Big(\frac1n\Big)\Big]
$$

$$
a_n=\frac{\alpha-1}{n^\alpha}+o\Big(\frac{1}{n^\alpha}\Big)
$$

$$
\frac{1}{n^\alpha}\sim\frac{1}{\alpha-1}a_n
$$

le théorème sur les équivalents permet de conclure à la CV de $\sum\frac{1}{n^\alpha}$ pour $\alpha>1$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Corollaire 1</span>

$(u_n)&#95;{n\ge1}$ suite numérique, $\exists\alpha>0,\ (u_n)\sim\frac{\lambda}{n^\alpha}$ ;

alors $\sum u_n$ CV ssi $\alpha>1$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Corollaire 2</span>

$(u_n)&#95;n\in\mathbb{R}^{\mathbb{N}}$ ;

1) si $\exists\alpha>1$ tel que $(n^\alpha u_n)$ est bornée, alors $\sum u_n$ CV ;
2) si $\exists\alpha\le1$ tel que $(n^\alpha u_n)\to+\infty$, alors $\sum u_n$ DV.

</div>

### Critère de condensation de Cauchy

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

Soit $(u_n)&#95;{n\ge0}$ une suite $\ge0$ ;

alors $\sum&#95;{n\ge0}u_n$ et $\sum&#95;{n\ge0}2^n u&#95;{2^n}$ ont même nature.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $p\in\mathbb{N}$ ; alors $\forall n\in[&#92;&#33;[2^p+1,&#92;&#44;2^{p+1}]&#92;&#33;]$ (suite décroissante) :

$$
u_{2^{p+1}}\le u_n\le u_{2^p}
$$

d'où

$$
2^p u_{2^{p+1}}\le\sum_{n=2^p+1}^{2^{p+1}}u_n\le 2^p u_{2^p}
$$

Posons $D_n=\sum&#95;{k=0}^{n}u_k$ et $\sigma_q=\sum&#95;{p=0}^{q}2^p u&#95;{2^p}$ ; en sommant :

$$
\frac12\sum_{p=0}^{q-1}2^{p+1}u_{2^{p+1}}\le\sum_{n=2}^{2^q}u_n\le\sum_{p=0}^{q-1}2^p u_{2^p}
$$

$$
\frac12(\sigma_{q+1}-\sigma_0)\le D_{2^{q+1}}-D_1\le\sigma_q
$$

Comme $u_n\ge0$, les sommes partielles $(D_n)$ sont **croissantes** ;

on établit l'équivalence entre :

(1) $\sum u_n$ CV $\Leftrightarrow$ $(D_n)$ majorée $\Leftrightarrow$ $(\sigma_n)$ majorée, et alors $\sum 2^n u&#95;{2^n}$ CV ;

(2) $\sum 2^n u&#95;{2^n}$ CV $\Rightarrow$ $(\sigma_q)$ majorée $\Rightarrow$ $D&#95;{2^q}$ majorée ; et $D_n\le D&#95;{2^r}\le M$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Application 1 : redémonstration du théorème de Riemann</span>

Lemme : si $u_n=\frac{1}{n^\alpha}\ge0$, alors

$$
2^n u_{2^n}=\frac{2^n}{2^{n\alpha}}=(2^{1-\alpha})^n
$$

série géométrique, CV ssi $2^{1-\alpha}<1$, i.e. $\alpha>1$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

On appelle **série de Bertrand** $\sum&#95;{n\ge2}u_n$ où $u_n=\frac{1}{n^\alpha(\ln n)^\beta}$, $(\alpha,\beta)\in\mathbb{R}^2$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$$
\sum\frac{1}{n^\alpha(\ln n)^\beta}\ \text{CV}\iff\big[(\alpha>1)\ \text{ou}\ (\alpha=1\ \text{et}\ \beta>1)\big]
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

(1) $\alpha>1$ : $u_n=\frac{1}{n^\alpha(\ln n)^\beta}$ ; soit $\gamma=\frac{\alpha+1}{2}$ ;

$$
n^\gamma u_n=\frac{1}{n^{\alpha-\gamma}(\ln n)^\beta}\to0
$$

on applique le corollaire 2 (aux séries de Riemann et à la série de Bertrand) ;

(2) $\alpha<1$ : $\gamma=\frac{1+\alpha}{2}$ ;

$$
n^\gamma u_n=\frac{n^{\frac{1-\alpha}{2}}}{(\ln n)^\beta}\to+\infty
$$

TCD d'où $\sum u_n$ DV ;

(3) $\alpha=1$ : $u_n=\frac{1}{n(\ln n)^\beta}$ ; on introduit $\varphi(x)=x(\ln x)^\beta$, de dérivée

$$
\varphi'(x)=(\ln x)^\beta+\beta(\ln x)^{\beta-1}=(\ln x)^{\beta-1}(\ln x+\beta)
$$

$u_n$ est décroissante à partir d'un certain rang ; par le critère de condensation :

$$
2^n u_{2^n}=\frac{1}{(\ln 2^n)^\beta}=\frac{1}{(n\ln2)^\beta}
$$

et $(2^n u&#95;{2^n})$ CV ssi $\beta>1$ (série de Riemann en $\frac{1}{n^\beta}$).

</div>

## VI. Utilisation des relations de comparaison pour les séries à termes dans un evn

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$\sum u_n$ série à valeurs dans un evn $E$, $\sum v_n$ série à valeurs dans $\mathbb{R}&#95;+$ ;

si $\sum v_n$ CV :

- $u_n=O(v_n)$ alors $\sum u_n$ <span class="trnote" data-type="corrigé" data-page="005verso" data-note="le scan 005verso conclut « Σu_n |CV| » (convergence absolue), pas seulement « CV »">est |CV|</span> ;
- $u_n=o(v_n)$ alors $\sum u_n$ <span class="trnote" data-type="corrigé" data-page="005verso" data-note="le scan 005verso conclut « Σu_n |CV| » (convergence absolue), pas seulement « CV »">est |CV|</span> ;

(et si $E$ est complet : convergence absolue $\Rightarrow$ convergence).

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème — équivalents</span>

$\sum u_n$ série à valeurs dans un evn $E$, $\sum v_n$ série à termes de $\mathbb{R}&#95;+$, $\lambda\in E\setminus&#92;&#123;0&#92;&#125;$ ;

si $u_n\sim v_n\lambda$, alors :

1) si $\sum v_n$ CV, alors $\sum u_n$ <span class="trnote" data-type="corrigé" data-page="005verso" data-note="le scan 005verso conclut « Σu_n |CV| » (convergence absolue)">|CV|</span> ;
2) si <span class="trnote" data-type="corrigé" data-page="005verso" data-note="le scan 005verso écrit « si E complet, alors Σu_n et Σv_n ont même nature »">$E$ est complet</span>, alors $\sum u_n$ et $\sum v_n$ ont même nature.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite)</span>

$\forall\varepsilon>0\ \exists n_0\ &#124;\ \forall n\ge n_0,\ &#92;&#124;u_n-\lambda v_n&#92;&#124;\le\varepsilon v_n$

d'où $\big&#124;&#92;&#124;u_n&#92;&#124;-&#124;\lambda&#124;v_n\big&#124;\le\varepsilon v_n$, i.e.

$$
(|\lambda|-\varepsilon)v_n\le\|u_n\|\le(|\lambda|+\varepsilon)v_n
$$

si $\sum v_n$ diverge : avec $\varepsilon=\frac{&#124;\lambda&#124;}{2}$, on a $&#92;&#124;u_n&#92;&#124;\ge\frac{&#124;\lambda&#124;}{2}v_n$, donc $\sum&#92;&#124;u_n&#92;&#124;$ diverge ;

mq : si $\sum v_n$ CV, montrons que $\sum u_n$ CV :

$$
\Big\|\sum_{k=n_0}^{p}(u_k-\lambda v_k)\Big\|=\Big\|\sum_{k=n_0}^{p}u_k-\Big(\sum_{k=n_0}^{p}v_k\Big)\lambda\Big\|
$$

$$
\Big|\ |\lambda|\sum_{k=n_0}^{p}v_k-\Big\|\sum_{k=n_0}^{p}u_k\Big\|\ \Big|\le\varepsilon\sum_{k=n_0}^{p}v_k
$$

avec $\varepsilon=\frac{&#124;\lambda&#124;}{2}$ :

$$
\sum_{k=n_0}^{p}v_k\le\Big\|\sum_{k=n_0}^{p}u_k\Big\|=\|S_p-S_{n_0-1}\|
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Conséquence</span>

$\sum u_n$ à valeurs dans un evn $E$, $\lambda\in E\setminus&#92;&#123;0&#92;&#125;$, $u_n\sim\frac{1}{n^\alpha}\lambda$ :

- si $\alpha>1$ : $\sum u_n$ CV (absolument) ;
- si $\alpha\le1$ : $\sum u_n$ DV.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème de sommation des relations de comparaison</span>

$\sum u_n$ à valeurs dans $E$ banach, $\sum v_n$ à valeurs dans $\mathbb{R}&#95;+$, $\lambda\in E\setminus&#92;&#123;0&#92;&#125;$ ;

alors :

**1er cas** : $\sum v_n$ CV

- $u_n=O(v_n)$ alors $\displaystyle\sum&#95;{k=n_0}^{+\infty}u_k=O\Big(\sum&#95;{k=n_0}^{+\infty}v_k\Big)$ ;
- $u_n=o(v_n)$ alors $\displaystyle\sum&#95;{k=n_0}^{+\infty}u_k=o\Big(\sum&#95;{k=n_0}^{+\infty}v_k\Big)$ ;
- $u_n\sim v_n\lambda$ alors $\displaystyle\sum&#95;{k=n_0}^{+\infty}u_k\sim\Big(\sum&#95;{k=n_0}^{+\infty}v_k\Big)\lambda$ ;

**2ème cas** : $\sum v_n$ DV

- $u_n=O(v_n)$ alors $\displaystyle\sum&#95;{k=0}^{n}u_k=O\Big(\sum&#95;{k=0}^{n}v_k\Big)$ ;
- $u_n=o(v_n)$ alors $\displaystyle\sum&#95;{k=0}^{n}u_k=o\Big(\sum&#95;{k=0}^{n}v_k\Big)$ ;
- $u_n\sim v_n\lambda$ alors $\displaystyle\sum&#95;{k=0}^{n}u_k\sim\Big(\sum&#95;{k=0}^{n}v_k\Big)\lambda$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration — 1er cas</span>

$\sum u_n$ CV, $s=\sum&#95;{n\ge0}u_n=\lim S_n$ ;

$$
R_n=\sum_{k=n+1}^{+\infty}u_k=s-S_n
$$

est le reste d'ordre $n$ de la série, et il est CV ;

dans le 1er cas, comme $\sum v_n$ CV, il en est de même pour $\sum&#92;&#124;u_n&#92;&#124;$, de par :

$$
\forall\varepsilon>0\ \exists n_0\ \forall n\ge n_0,\quad \|u_n\|\le C v_n
$$

d'où, pour $p\ge n\ge n_0$ :

$$
\Big\|\sum_{k=n+1}^{p}u_k\Big\|\le C\sum_{k=n+1}^{p}v_k
$$

et à la limite $p\to+\infty$ :

$$
\Big\|\sum_{k=n+1}^{+\infty}u_k\Big\|\le C\sum_{k=n+1}^{+\infty}v_k \tag{1}
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite)</span>

$u_n\sim v_n\lambda$ :

$$
\sum_{k=n+1}^{+\infty}(u_k-v_k\lambda)=o\Big(\sum_{k=n+1}^{+\infty}v_k\Big)
$$

On a $\sum u_n$ CV et $\sum v_n$ CV, donc

$$
\sum_{k=n+1}^{+\infty}u_k-\sum_{k=n+1}^{+\infty}v_k\lambda=o\Big(\sum_{k=n+1}^{+\infty}v_k\Big)
$$

**2ème cas** ($u_k=o(v_k)$) : montrons que $\sum u_k=o(\sum v_k)$ ;

mq : $\forall\varepsilon>0\ \exists n_0\ \forall n\ge n_0,\ &#92;&#124;u_n&#92;&#124;\le\varepsilon v_n$ ;

$\forall A>0\ \exists n_0'\ \forall n\ge n_0',\ \sum&#95;{k=0}^{n}v_k>A$ (car $\sum v_k$ DV vers $+\infty$) ;

alors :

$$
\Big\|\sum_{k=n_0+1}^{p}u_k\Big\|\le\sum_{k=n_0+1}^{p}\|u_k\|\le\sum_{k=0}^{n_0}\|u_k\|+\varepsilon\sum_{k=n_0+1}^{p}v_k\le\varepsilon\sum_{k=0}^{p}v_k+\sum_{k=0}^{n_0}\|u_k\|
$$

on pose $A=\frac{1}{\varepsilon}\sum&#95;{k=0}^{n_0}&#92;&#124;u_k&#92;&#124;$ ;

alors $\exists n_0'\ &#124;\ \forall n\ge n_0',\ \sum&#95;{k=0}^{n}v_k\ge\frac{1}{\varepsilon}\sum&#95;{k=0}^{n_0}&#92;&#124;u_k&#92;&#124;$,

d'où

$$
\Big\|\sum_{k=n_0+1}^{n}u_k\Big\|\le2\varepsilon\sum_{k=0}^{n}v_k
$$

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Application</span>

$$
\sum_{k=1}^{n}\frac1k\sim\ln n
$$

car $\ln(n+1)-\ln n=\ln(1+\frac1n)\sim\frac1n$, donc $\sum&#95;{k=n_0}^{n}[\ln(k+1)-\ln k]\sim\sum&#95;{k=n_0}^{n}\frac1k$, d'où $\sum&#95;{k=1}^{n}\frac1k\sim\ln(n+1)\sim\ln n$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Application</span>

Pour $u_n=\frac{1}{n^\alpha}$ avec $\alpha>1$ (seul cas de CV) :

$$
R_n=\sum_{k=n+1}^{+\infty}\frac{1}{k^\alpha}\sim\frac{1}{(\alpha-1)n^{\alpha-1}}
$$

justifié par :

$$
a_n=\frac{1}{n^{\alpha-1}}-\frac{1}{(n+1)^{\alpha-1}}=\frac{1}{n^{\alpha-1}}\Big[1-\Big(\frac{n}{n+1}\Big)^{\alpha-1}\Big]=\frac{1}{n^{\alpha-1}}\Big[1-\Big(1+\frac1n\Big)^{1-\alpha}\Big]
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (fin)</span>

$$
a_n=\frac{1}{n^{\alpha-1}}\Big[\frac{\alpha-1}{n}+o\Big(\frac1n\Big)\Big]
$$

$$
\frac{1}{n^{\alpha-1}}-\frac{1}{(n+1)^{\alpha-1}}\sim\frac{\alpha-1}{n^\alpha}
$$

par le théorème de sommation des relations de comparaison :

$$
\sum_{k=n+1}^{+\infty}\Big(\frac{1}{k^{\alpha-1}}-\frac{1}{(k+1)^{\alpha-1}}\Big)\sim(\alpha-1)\sum_{k=n+1}^{+\infty}\frac{1}{k^\alpha}
$$

or la somme de gauche télescope : $\sum&#95;{k=n+1}^{+\infty}\big(\frac{1}{k^{\alpha-1}}-\frac{1}{(k+1)^{\alpha-1}}\big)=\frac{1}{(n+1)^{\alpha-1}}\sim\frac{1}{n^{\alpha-1}}$,

d'où $R_n=\sum&#95;{k=n+1}^{+\infty}\frac{1}{k^\alpha}\sim\frac{1}{(\alpha-1)n^{\alpha-1}}$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple — constante d'Euler</span>

Soit $u_n=\sum&#95;{k=1}^{n}\frac1k-\ln n$ ; étudions sa nature :

$$
u_n-u_{n+1}=\frac{1}{n+1}+\ln\Big(1+\frac1n\Big)\underset{DL}{=}-\frac{1}{n+1}+\frac1n-\frac{1}{2n^2}+o\Big(\frac{1}{n^2}\Big)=\frac{1}{n(n+1)}+O\Big(\frac{1}{n^2}\Big)
$$

$\sum&#95;{n\ge1}(u_n-u&#95;{n+1})$ CV, donc $(u_n)$ CV vers une constante $C$, dite « constante d'Euler » :

$$
\sum_{k=1}^{n}\frac1k-\ln n=C+o(1)
$$

Posons $\sigma_n=\sum&#95;{k=1}^{n}\frac1k-\ln n-C=u_n-C$ ;

$$
\sigma_n-\sigma_{n+1}=u_n-u_{n+1}=\frac{1}{n(n+1)}-\frac{1}{2n^2}+o\Big(\frac{1}{n^2}\Big)\sim\frac{1}{2n^2}
$$

$$
\sum_{k=n}^{+\infty}(\sigma_k-\sigma_{k+1})\sim\frac12\sum_{k=n}^{+\infty}\frac{1}{k^2}\sim\frac{1}{2n}
$$

donc $\sigma_n\sim\frac{1}{2n}$, et finalement :

$$
\sum_{k=1}^{n}\frac1k=\ln n+C+\frac{1}{2n}+o\Big(\frac1n\Big)
$$

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (construction d'une extraction de Cauchy)</span>

Pour définir proprement $\varphi:\mathbb{N}\to\mathbb{N}$ à partir de $\varphi(n)$ :

1) si $E$ est complet et $(u_n)$ suite de Cauchy de $E$ : $\exists\varphi$ injective, $\mathbb{N}\to\mathbb{N}$, telle que $\forall n\in\mathbb{N}$,

$$
\|u_{\varphi(n)}-u_{\varphi(n+1)}\|\le\frac{1}{2^n}
$$

2) réciproquement, si dans $E$ toute série $\sum&#92;&#124;u_n&#92;&#124;$ CV entraîne $\sum u_n$ CV, alors $E$ est complet.

Construction : soit $n\in\mathbb{N}$ ; $\exists n_0\in\mathbb{N}\ &#124;\ \forall p\ge n_0,\ &#92;&#124;u_p-u_n&#92;&#124;\le\frac{1}{2^n}$ ;

$$
S_n=\Big\{k\in\mathbb{N}\ \Big|\ \forall p\ge k,\ \|u_p-u_k\|\le\frac{1}{2^n}\Big\}
$$

$$
\varphi(0)=\min S_0,\qquad \varphi(1)=\max(1+\varphi(0),\min S_1),\qquad \varphi(n)=\max(1+\varphi(n-1),\min S_n)
$$

on a $\varphi(n+1)>\varphi(n)\ge\min S_n$, d'où

$$
\|u_{\varphi(n+1)}-u_{\varphi(n)}\|\le\frac{1}{2^n}
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (fin)</span>

2) $(u_n)$ suite de Cauchy d'éléments de $E$ telle que $u_n\to u\in E$ : il existe $\varphi$ injective $\mathbb{N}\to\mathbb{N}$ telle que $\forall n,\ &#92;&#124;u&#95;{\varphi(n)}-u&#95;{\varphi(n+1)}&#92;&#124;\le\frac{1}{2^n}$ ;

corollaire : $\sum&#92;&#124;u_n&#92;&#124;<+\infty\Rightarrow\sum u_n$ CV ;

en effet, par le TCD :

$$
\sum_{k=0}^{n}\|u_{\varphi(k+1)}-u_{\varphi(k)}\|\le\sum\frac{1}{2^n}\ \text{CV}
$$

donc $\sum&#92;&#124;u&#95;{\varphi(n+1)}-u&#95;{\varphi(n)}&#92;&#124;$ CV,

donc $\sum(u&#95;{\varphi(n+1)}-u&#95;{\varphi(n)})$ CV,

donc $\sum&#95;{k=0}^{n-1}(u&#95;{\varphi(k+1)}-u&#95;{\varphi(k)})=u&#95;{\varphi(n)}-u&#95;{\varphi(0)}$ CV,

donc $(u&#95;{\varphi(n)})$ CV, donc $(u_n)$ CV et $u_n\to u$ ;

donc $E$ est complet.

</div>

## VII. Sommation d'Abel — Théorème d'Abel

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Lemme (sommation d'Abel)</span>

$(\varepsilon_n)&#95;n$ suite à valeurs dans $\mathbb{K}$, $(v_n)&#95;n$ suite à valeurs dans un evn $E$ ;

pour $(n,m)\in\mathbb{N}^2$ avec $n\le m$ :

$$
\sum_{p=n}^{m}\varepsilon_p v_p=\varepsilon_m V_{n,m}+\sum_{p=n}^{m-1}(\varepsilon_p-\varepsilon_{p+1})V_{n,p}
$$

où $V&#95;{n,p}=\sum&#95;{k=n}^{p}v_k$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$v_p=V&#95;{n,p}-V&#95;{n,p-1}$ ;

$$
\sum_{p=n}^{m}\varepsilon_p v_p=\sum_{p=n}^{m}\varepsilon_p(V_{n,p}-V_{n,p-1})=\sum_{p=n}^{m}\varepsilon_p V_{n,p}-\sum_{p=n-1}^{m-1}\varepsilon_{p+1}V_{n,p}
$$

$$
=\varepsilon_m V_{n,m}+\sum_{p=n}^{m-1}(\varepsilon_p-\varepsilon_{p+1})V_{n,p}-\varepsilon_n V_{n,n-1}
$$

et comme $V&#95;{n,n-1}=0$ :

$$
\sum_{p=n}^{m}\varepsilon_p v_p=\varepsilon_m V_{n,m}+\sum_{p=n}^{m-1}(\varepsilon_p-\varepsilon_{p+1})V_{n,p}
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque (transformation d'Abel)</span>

$(\varepsilon_n)&#95;n$ suite de $\mathbb{K}$, $(v_n)&#95;n$ suite d'un evn $E$ ; on introduit $\forall n\in\mathbb{N},\ V_n=\sum&#95;{k=0}^{n}v_k$ ;

$$
\sum_{p=n}^{m}\varepsilon_p v_p=\varepsilon_m V_m-\varepsilon_n V_{n-1}+\sum_{p=n}^{m-1}(\varepsilon_p-\varepsilon_{p+1})V_p
$$

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème d'Abel (hypothèse : suite décroissante positive)</span>

$(\varepsilon_n)&#95;n$ suite à valeurs dans $\mathbb{K}$, $(v_n)&#95;n$ suite à valeurs dans un evn complet $E$ ;

on suppose :

1) $\exists A>0\ \forall (n,m)\in\mathbb{N}^2,\ n\le m,\quad\big&#92;&#124;\sum&#95;{k=n}^{m}v_k\big&#92;&#124;\le A$ ;
2) $(\varepsilon_n)&#95;n$ CV vers 0 ;
3) $\sum&#124;\varepsilon_n-\varepsilon&#95;{n+1}&#124;$ CV ;

alors $\sum\varepsilon_n v_n$ CV.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$$
\sum_{p=n}^{m}\varepsilon_p v_p=\varepsilon_m V_{n,m}+\sum_{p=n}^{m-1}(\varepsilon_p-\varepsilon_{p+1})V_{n,p}
$$

$$
\Big\|\sum_{p=n}^{m}\varepsilon_p v_p\Big\|\le|\varepsilon_m|\,\|V_{n,m}\|+\sum_{p=n}^{m-1}|\varepsilon_p-\varepsilon_{p+1}|\,\|V_{n,p}\|
$$

$$
\le A\Big[|\varepsilon_m|+\sum_{p=n}^{m-1}|\varepsilon_p-\varepsilon_{p+1}|\Big]
$$

d'après 2) : $\forall\varepsilon>0\ \exists n_0\ \forall m\ge n_0,\ &#124;\varepsilon_m&#124;\le\frac{\varepsilon}{2}$ ;

d'après 3) : $\exists n_0'\ \forall n\ge n_0',\ A\sum&#95;{p=n}^{m-1}&#124;\varepsilon_p-\varepsilon&#95;{p+1}&#124;\le\frac{\varepsilon}{2}$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite)</span>

$n \geq \max(n_0, n_0')$

<span class="trnote" data-type="incertain" data-page="008recto" data-note="le scan 008recto semble écrire ‖Σ_{k=p}^n ε_k θ_k‖ ≤ 2ε ; « ℓ_k » est peut-être une mauvaise lecture de ε_kθ_k">
$$
\left\|\sum_{k=p}^{n} \ell_k\right\| \leq 2\varepsilon
$$
</span>

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

On peut remplacer la condition 3) par : $\exists A \geq 0&#92;&#44; \forall n \geq 0&#92;&#44; \left&#92;&#124;\sum&#95;{k=0}^{n}\theta_k\right&#92;&#124; \leq A$ (càd).

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (d'abord 2ᵉ version, càd du 1ᵉʳ)</span>

Soit $(E, ‖·‖)$ un <span class="trnote" data-type="inferé" data-page="008recto">espace vectoriel normé</span> complet.

On suppose : $(u_n) \in E^{\mathbb{N}}$ et <span class="trnote" data-type="inferé" data-page="008recto">$\sum&#95;{n} ‖u_n‖ \leq A$</span> :

1) $\exists A \geq 0&#92;&#44; \forall n&#92;&#44; \left&#92;&#124;\sum&#95;{k=0}^{n} u_k\right&#92;&#124; \leq A$ ;
2) $(\varepsilon_n) \to 0$ ;
3) $(\varepsilon_n)$ décroissante,

alors <span class="trnote" data-type="corrigé" data-page="008recto" data-note="le scan 008recto conclut « Σ ε_n θ_n CV » : le facteur ε_n manquait dans la conclusion">$\sum \varepsilon_n u_n$ converge</span>.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

<span class="trnote" data-type="corrigé" data-page="008recto" data-note="formule corrigée d'après 008recto : transformation d'Abel Σ_{p=0}^n ε_pθ_p = ε_nV_n + Σ_{p=0}^{n-1}(ε_p-ε_{p+1})V_p, avec V_n = Σ_{p=0}^n θ_p">
$$
\sum_{p=0}^{n}\varepsilon_p\theta_p = \varepsilon_n V_n + \sum_{p=0}^{n-1}(\varepsilon_p-\varepsilon_{p+1})\, V_p,\qquad V_n=\sum_{p=0}^{n}\theta_p
$$
</span>

<span class="trnote" data-type="corrigé" data-page="008recto" data-note="majoration corrigée d'après 008recto : norme de Σ ε_pθ_p ; télescopage Σ_{p=0}^{n-1}(ε_p-ε_{p+1}) = ε_0 - ε_n">
$$
\left\|\sum_{p=0}^{n}\varepsilon_p\theta_p\right\| \leq \varepsilon_n\|V_n\| + \sum_{p=0}^{n-1}(\varepsilon_p-\varepsilon_{p+1})\,\|V_p\| \leq A\bigl(\varepsilon_n+\varepsilon_0-\varepsilon_n\bigr)=A\varepsilon_0
$$
</span>

Et $(\varepsilon_n) \to 0$.

Donc <span class="trnote" data-type="corrigé" data-page="008recto" data-note="le scan 008recto conclut « Donc Σ ε_n θ_n CV »">$\sum \varepsilon_n \theta_n$ converge</span>.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Cas particulier</span>

$$
\sum (-1)^n a_n \quad \text{où} \quad (a_n) \geq 0
$$

i.e. $V&#95;{2n} = 1$ et $V&#95;{2n+1} = 0$.

**Théorème de Leibniz** : $\sum (-1)^n a_n$ où $(a_n) \geq 0$ <span class="trnote" data-type="inferé" data-page="008recto">décroissante vers 0</span>, alors la série converge.

</div>

## VIII. Séries alternées (critère de Leibniz)

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$\sum u_n$ série à termes réels (série numérique).

On dit que $\sum u_n$ est **alternée** si $((-1)^n u_n)&#95;{n \geq 0}$ est de signe constant.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Si $\sum u_n$ est alternée, il existe une suite $(a_n)&#95;n \in \mathbb{R}^{\mathbb{N}}$ telle que $\forall n,\ u_n = (-1)^n a_n$.

D'où si $\sum u_n$ est une série alternée, il existe une suite $(a_n)&#95;n \in (\mathbb{R}&#95;+)^{\mathbb{N}}$ telle que $\forall n,\ u_n = (-1)^n a_n$ ; en fait $\forall n,\ u_n = (-1)^{n+1} a_n$.

Il suffit de se limiter au 1ᵉʳ cas : $\sum u_n$ et $\sum (-1)^n a_n$ sont de même nature.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème de Leibniz (critère spécial des séries alternées)</span>

Soit $\sum (-1)^n a_n$ où $(a_n) \searrow 0$, alors $\sum (-1)^n a_n$ CV.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$s_n = \sum&#95;{k=0}^{n} (-1)^k a_k$

$(s&#95;{2n}, s&#95;{2n+1})$ est un couple de suites adjacentes :

$$
s_{2n+1} - s_{2n} = -a_{2n+1} \to 0
$$

$$
s_{2n+2} - s_{2n} = a_{2n+2} - a_{2n+1} \leq 0
$$

$$
s_{2n+3} - s_{2n+1} = a_{2n+2} - a_{2n+3} \geq 0
$$

Donc $\exists \ell \in \mathbb{R}$ : $(s&#95;{2n}) \to \ell$ et $(s&#95;{2n+1}) \to \ell$.

**Lemme** : $(U_n)$ suite, $(U&#95;{\sigma(n)}) \to \ell$ alors $(U_n) \to \ell$.

Majoration du reste d'ordre $n$ :

$$
R_n = \sum_{k=n+1}^{+\infty} (-1)^k a_k = s - s_n
$$

$$
s_{2n} \leq s \leq s_{2n+1} \text{ donc } |R_{2n}| \leq a_{2n+2},\quad |R_{2n+1}| \leq a_{2n+2}
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$\sum (-1)^n a_n$ où $(a_n) \searrow 0$. Alors :

1) $\sum (-1)^n a_n$ CV ;
2) $\forall n,\ &#124;R_n&#124; \leq a&#95;{n+1}$.

</div>

## IX. Série produit (produit de Cauchy) et théorème de Mertens

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

Soient $\sum u_n$, $\sum \theta_n$ deux séries réelles ou complexes. On appelle **série produit** de $\sum u_n$ et $\sum \theta_n$ (produit de Cauchy) la série $\sum w_n$ où $\forall n,\ w_n = \sum&#95;{p=0}^{n} u_p&#92;&#44; \theta&#95;{n-p}$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

C'est en fait l'inversion normale du produit de 2 polynômes : si $P = \sum a_k X^k$ et $Q = \sum b_k X^k$, alors $R = PQ$ avec $c_k = \sum&#95;{p=0}^{k} a_p b&#95;{k-p}$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

Soient $\sum u_n$, $\sum \theta_n$ deux séries (réelles ou complexes), toutes deux absolument convergentes. Alors :

1) $\sum w_n$ est absolument convergente ;

2)
$$
\sum_{n \geq 0} w_n = \left(\sum_{n \geq 0} u_n\right)\left(\sum_{n \geq 0} \theta_n\right)
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite)</span>

$$
u_n = \sum_{p+q=n} u_p v_q,\qquad s_n' = \sum_{p+q \leq n} u_p v_q,\qquad s_n s_n' = \sum_{i=0}^{n}\sum_{j=0}^{n} u_i v_j
$$

(sur le dessin : le triangle $D_n = &#92;&#123;(i,j) \mid i+j \leq n&#92;&#125;$ et le carré $[0,n]^2$)

On sépare en 2 cas :

**1)** $(u_n) \in \ell^\infty$ et $\theta_n \in \ell^1$ : comme $\sum u_n$ et $\sum \theta_n$ sont à termes positifs, les suites $(D_n)$, $(D_n')$ sont majorées, d'où

$$
\sum_{p+q \leq n} u_p \theta_q \leq \sum_{k=0}^{n} w_k
$$

suite CV $(D_n'')$, donc $\sum w_n$ CV et $\sum u_n \cdot \sum \theta_n = \sum w_n$.

**2)** Cas général : on pose $u_n' = &#124;u_n&#124;$, $\theta_n' = &#124;\theta_n&#124;$, $w_n' = \sum&#95;{p=0}^{n} &#124;u_p&#124;&#124;\theta&#95;{n-p}&#124;$. D'après le 1er cas, $\sum w_n'$ CV ; et $&#124;w_n&#124; \leq w_n'$ (théorème de comparaison), donc $\sum &#124;w_n&#124;$ CV. Majoration du reste :

$$
\left|\sum_{p+q \geq n} u_p \theta_q\right| \leq \sum_{p+q \geq n} |u_p|\,|\theta_q| \to 0
$$

d'où $\sum w_n = \sum u_n \sum \theta_n$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">1ʳᵉ extension valable</span>

On a besoin d'une (algèbre) produit : le produit de Cauchy de $\sum U_n$ par $\sum \theta_n$, c'est la série $\sum W_n = \sum&#95;{p+q=n} U_p \otimes \theta_q$ (algèbre de Bochner). Si $\sum U_n$ et $\sum \theta_n$ sont absolument convergentes, alors :

1) $\sum ‖W_n‖$ est absolument convergente ;
2) $\sum W_n = \sum U_n \sum \theta_n$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">2ᵉ extension non triviale</span>

$E$, $G$ deux evn complets, $b : E \times G \to F$ bilinéaire continue. On définit $\sum w_n$ avec $w_n = \sum&#95;{p=0}^{n} b(u_p, \theta&#95;{n-p})$.

Si $\sum u_n$ est &#124;CV&#124; dans $E$ et $\sum \theta_n$ est &#124;CV&#124; dans $G$, alors :

1) $\sum b(\ldots)$ est &#124;CV&#124; dans $F$ ;

2)
$$
\sum_{n \geq 0} w_n = b\left(\sum_{n \geq 0} u_n,\ \sum_{n \geq 0} \theta_n\right)
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$\sum u_n$ &#124;CV&#124; et $\sum \theta_n$ &#124;CV&#124; $\Rightarrow \sum w_n$ &#124;CV&#124;.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

Avec $u_n = \frac{(-1)^n}{(n+1)^\alpha}$ et $\theta_n = \frac{(-1)^n}{(n+1)^\beta}$ :

$$
w_n = (-1)^n \sum_{k=0}^{n} \frac{1}{(k+1)^\alpha (n-k+1)^\beta}
$$

$$
|w_n| \geq \frac{1}{n+1} \sum_{k=0}^{n} \frac{1}{(k+1)(n-k+1)}
$$

Par télescopage, $\frac{1}{(k+1)(n-k+1)} = \frac{1}{n+2}\left(\frac{1}{k+1} + \frac{1}{n-k+1}\right)$ et $h(n-h)+1 \geq n+1$, d'où

$$
|w_n| \leq \frac{1}{n+1} \sum_{h=0}^{n} \frac{1}{h} \to 0
$$

donc $w_n \to 0$ et $\sum w_n$ converge.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème de Mertens</span>

(Hypothèses : $\sum ‖u_n‖$ &#124;CV&#124; et $\sum \theta_n$ CV.) Alors $\sum w_n$ CV et

$$
\sum_{n \geq 0} w_n = \left(\sum_{n \geq 0} u_n\right)\left(\sum_{n \geq 0} \theta_n\right)
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$$
|W_{n+1} - W_n| = \left|\sum_{k=0}^{n+1} w_k - \sum_{k=0}^{n} w_k\right| = |w_{n+1}| \to 0
$$

par télescopage des sommes partielles.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

$$
w_n = 2\cdot 2^{-n} + 2\sum_{k=1}^{n} 2^{-k}\, 2^{k-1} = 2\left[\left(1 - 2^{-(n+1)}\right) + \sum_{k=1}^{n} 2^{-k}\, 2^{k-1}\right] = 2\left(-\sum_{k=0}^{n} 2^{-k} + \sum_{k=1}^{n+1} 2^{k-1}\right) = 0
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$(u_n) \searrow$, $\sum u_n$ CV $\Rightarrow$ $\lim&#95;{n} n u_n = 0$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\sum u_n$ CV $\Rightarrow$ 1) montrons que $\sum_n n(u_n - u&#95;{n+1})$ CV (sommation d'Abel) ;

$$
\sum_{k=0}^{n} k(u_k - u_{k+1}) = \sum_{k=0}^{n} k u_k - \sum_{k=1}^{n+1} (k-1) u_k = \sum_{k=0}^{n} u_k - n u_{n+1}
$$

Donc $\sum&#95;{k=0}^{n} k(u_k - u&#95;{k+1}) = \sum&#95;{k=0}^{n} u_k - n u&#95;{n+1} \leq \sum&#95;{k=0}^{+\infty} u_k$ : la suite $(n u_n)$ est CV donc $n u_n \to \lambda \geq 0$, i.e. $u_n \sim \frac{\lambda}{n}$, ce qui est absurde car $\sum u_n$ CV ; donc $\lambda = 0$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

$f \in \mathcal{C}([0,+\infty[,\mathbb{R})$ et $\int_0^{+\infty} f$ CV. Alors $\forall \varepsilon > 0\ \exists A > 0 \mid \forall a \geq A,\ \left&#124;\int_a^{+\infty} f\right&#124; \leq \varepsilon$, et avec $u_n = \int_n^{n+1} f$ :

$$
\sum_n \int_n^{n+1} |f| \text{ CV}
$$

Si de plus $(u_n) \searrow$ et $\sum u_n$ CV alors $\lim n u_n = 0$ ($2n&#92;&#44; u&#95;{2n} \leq \varepsilon$, $(2n+1) u&#95;{2n+1} \leq u&#95;{2n}$, d'où $\lim n u_n = 0$).

</div>

## X. Règle de d'Alembert (convergence absolue) et règle de Raabe-Duhamel

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Règles de Raabe-Duhamel — énoncé 1</span>

Soit $(u_n)&#95;{n \geq 0} \in (\mathbb{R}&#95;+^{\ast})^{\mathbb{N}}$. On suppose $\exists \alpha \in \mathbb{R},\ \frac{u&#95;{n+1}}{u_n} = 1 - \frac{\alpha}{n} + o\left(\frac{1}{n}\right)$.

Alors $\exists K > 0,\ u_n \sim \frac{K}{n^\alpha}$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

On pose $v_n = n^\alpha u_n$, $\ln v_n = \alpha \ln n + \ln u_n$. Pour étudier la série $\sum (\ln u&#95;{n+1} - \ln u_n)$ :

$$
\ln v_{n+1} - \ln v_n = \alpha \ln\left(1 + \frac{1}{n}\right) + \ln\frac{u_{n+1}}{u_n} = \alpha\left(\frac{1}{n} + O\left(\frac{1}{n^2}\right)\right) + \left(-\frac{\alpha}{n} + O\left(\frac{1}{n^2}\right)\right) = O\left(\frac{1}{n^2}\right)
$$

Donc la série $\sum (\ln v&#95;{n+1} - \ln v_n)$ est absolument convergente, donc CV ; ainsi $\ln v_n \to \lambda$ ; $v_n \to e^\lambda = K > 0$ ; d'où $u_n \sim \frac{K}{n^\alpha}$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Règle n° 2</span>

Soit $(u_n)&#95;{n \geq 0} \in (\mathbb{R}&#95;+^{\ast})^{\mathbb{N}}$, on suppose $\exists \alpha \in \mathbb{R},\ \frac{u&#95;{n+1}}{u_n} = 1 - \frac{\alpha}{n} + o\left(\frac{1}{n}\right)$.

Alors : si $\alpha < 1$, $\sum u_n$ diverge ; si $\alpha > 1$, $\sum u_n$ CV ; si $\alpha = 1$, on ne peut rien dire.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

On va utiliser le TCI avec $v_n = \frac{1}{n^\alpha}$ :

$$
\frac{v_{n+1}}{v_n} = \left(\frac{n}{n+1}\right)^\alpha = \left(1 + \frac{1}{n}\right)^{-\alpha} = 1 - \frac{\alpha}{n} + o\left(\frac{1}{n}\right)
$$

Le signe de $\frac{u&#95;{n+1}}{u_n} - \frac{v&#95;{n+1}}{v_n}$ est constant au voisinage de $+\infty$ (comparaison) :

- si $\alpha < 1$, $\sum v_n$ diverge donc $\sum u_n$ diverge ;
- si $\alpha > 1$, $\frac{u&#95;{n+1}}{u_n} \leq \frac{v&#95;{n+1}}{v_n}$ et $\sum \frac{1}{n^\alpha}$ CV, donc le TCI conclut que $\sum u_n$ CV.

</div>

## XI. Sommation par paquets (stabilité de la convergence)

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Quand on a une somme finie à calculer, on peut « associer » les termes comme on veut : $u_0 + u_1 + \cdots + u_n = (u_0 + u_1) + \cdots + (u_k + u&#95;{k+1}) + \cdots$ ; l'objectif est de généraliser à une somme infinie.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (sommation par paquets)</span>

$\sum u_n$ une série à termes dans un evn $E$, $\varphi : \mathbb{N} \to \mathbb{N}$ strictement croissante. On définit la série $\sum \theta_n$ où $\theta_n = \sum&#95;{k=\varphi(n)+1}^{\varphi(n+1)} u_k$.

Si $\sum u_n$ CV, alors $\sum \theta_n$ CV et

$$
\sum_{n=0}^{+\infty} \theta_n = \sum_{n=0}^{+\infty} u_n
$$

Si de plus $\sum u_n$ est absolument convergente, alors $\sum \theta_n$ est absolument convergente et idem.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Visualisation</span>

On obtient $\sum \theta_n$ à partir de $\sum u_n$ par « association de termes » :
$(u_0 + \cdots + u&#95;{\varphi(0)}) + (u&#95;{\varphi(0)+1} + \cdots + u&#95;{\varphi(1)}) + \cdots = \theta_0 + \theta_1 + \cdots$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$s_n' = \sum&#95;{k=0}^{n} \theta_k = s&#95;{\varphi(n)}$ ; donc $(s_n')$ CV et $\lim s_n' = s$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

On peut aussi prendre $\theta_n'$ unitaire : $\forall n \geq 1,\ \theta_n' = \sum&#95;{k=\varphi(n-1)+1}^{\varphi(n)} u_k$ ; si $\sum u_n$ CV alors $\sum \theta_n'$ CV et

$$
\sum_{n=0}^{+\infty} u_n = \sum_{k=0}^{\varphi(0)} u_k + \sum_{n=0}^{+\infty} \theta_n'
$$

</div>

<div class="bloc contre-exemple" markdown="1">
<span class="bloc-titre">Contre-exemple</span>

$u_n = (-1)^n$, $\varphi(n) = 2n$ : $\sum u_n$ diverge, mais $\forall n \geq 1,\ \theta_n = 0$ et $\theta_0 = 1$, donc $\sum \theta_n$ CV.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (réciproque partielle)</span>

Soit $\sum u_n$ une série à valeurs dans $E$ evn, $\varphi : \mathbb{N} \to \mathbb{N}$ strictement croissante, $\theta_n = \sum&#95;{k=\varphi(n)+1}^{\varphi(n+1)} u_k$.

On suppose que $\sum \theta_n$ CV.

Alors la série $\sum u_n$ CV et de plus les 2 conditions suivantes :

1) $(u_n)&#95;{n \geq 0} \in c_0^E$ (i.e. $u_n \to 0$) ;
2) $\exists K > 0 \mid \forall n,\ \varphi(n+1) - \varphi(n) \leq K$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) $s_n' = \sum&#95;{k=0}^{n} \theta_k = s&#95;{\varphi(n)}$ ; comme $\sum \theta_n$ CV, $(s&#95;{\varphi(n)})$ CV car majorée ; comme $\forall n,\ \varphi(n) \geq n$, $s_n \leq s&#95;{\varphi(n)} \leq M$ ; ainsi $(s_n)$ CV car majorée, et $\sum&#95;{n=0}^{+\infty} u_n = \sum \theta_n$.

2) $s' = \sum&#95;{n=0}^{+\infty} \theta_n \in E$ ; montrons que $\forall \varepsilon > 0\ \exists n_0 \mid \forall n \geq n_0,\ ‖s_n' - s'‖ \leq \varepsilon$.

Comment majorer $s_n' - s_n$ ? On pose $\omega(n) = \max&#92;&#123;k \in \mathbb{N} \mid \varphi(k) \leq n&#92;&#125;$ ; pour $n \geq \varphi(0)$ : $\omega(\omega(n)) \leq n < \varphi(\omega(n)+1)$, $\omega$ croissante, $\lim \omega(n) = +\infty$.

On a $\forall \ell,\ \varphi(\ell+1) - \varphi(\ell) \leq K$, donc $\varphi(\ell+1) - \varphi(0) \leq (\ell+1)K$, d'où

$$
n \leq \varphi(\omega(n)+1) = \varphi(0) + (\omega(n)+1)K \quad\Rightarrow\quad \frac{n - \varphi(0)}{K} \leq \omega(n) + 1,\quad \lim \omega(n) = +\infty
$$

D'après la composée des limites, $(\omega(n)) \to +\infty$. Soit $\varepsilon > 0$ ; $\exists N_0 \mid \forall n \geq N_0,\ ‖s_n' - s'‖ \leq \varepsilon$ ; pour $n \geq N_0$ on majore $‖s&#95;{\omega(n)} - s‖ \leq (K+1)\varepsilon$ ; on choisit $n \geq \max(N_0, \varphi(0))$ tel que $\varphi(\omega(n)+1) \geq n$ : $‖s_n - s‖ \leq (K+1)\varepsilon$.

</div>

## XII. Espaces $\ell^p$ ($p > 1$) : Hölder, Minkowski, complétude

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

hp : à considérer comme cas <span class="trnote" data-type="corrigé" data-page="011verso" data-note="le scan 011verso écrit « à considérer comme cas du Banach »">du</span> Banach.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$$
\ell^p = \ell^p_{\mathbb{K}} = \left\{ u = (u_n)_{n \geq 0} \in \mathbb{K}^{\mathbb{N}} \mid \sum_{n \geq 0} |u_n|^p \text{ CV} \right\},\quad \mathbb{K} = \mathbb{R} \text{ ou } \mathbb{C}
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Inégalité de Hölder</span>

On donne $p \in \mathbb{R}$, $p > 1$ et $q$ tel que $\frac{1}{p} + \frac{1}{q} = 1$. Alors, pour $(u_n) \in \ell^p$, $(v_n) \in \ell^q$ :

$$
\sum_{n \geq 0} |u_n|\,|v_n| \leq \left(\sum_{n \geq 0} |u_n|^p\right)^{1/p} \left(\sum_{n \geq 0} |v_n|^q\right)^{1/q}
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Si $p = q = 2$ : Cauchy-Schwarz.

**Lemme** : $a, b \geq 0$, $\alpha, \beta \geq 0$, $\alpha + \beta = 1$ $\Rightarrow$ $\alpha a + \beta b \geq a^\alpha b^\beta$ (convexité de $\ln$).

$U = \sum &#124;u_n&#124;^p$, $V = \sum &#124;v_n&#124;^q$ ; cas $U, V > 0$ (sinon Hölder est évident). On applique le lemme à $a = \frac{&#124;u_n&#124;^p}{U}$, $b = \frac{&#124;v_n&#124;^q}{V}$ :

$$
\frac{|u_n|\,|v_n|}{U^{1/p} V^{1/q}} \leq \frac{1}{p}\frac{|u_n|^p}{U} + \frac{1}{q}\frac{|v_n|^q}{V}
$$

et on somme : $\sum \frac{&#124;u_n&#124;&#124;v_n&#124;}{U^{1/p}V^{1/q}} \leq \frac{1}{p} + \frac{1}{q} = 1$, d'où le résultat.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Inégalité de Minkowski</span>

$(u_n), (v_n) \in \mathbb{K}^{\mathbb{N}}$, $p > 1$ ($p = 1$ : inégalité triangulaire). Alors :

$$
\left(\sum_{n \geq 0} |u_n + v_n|^p\right)^{1/p} \leq \left(\sum_{n \geq 0} |u_n|^p\right)^{1/p} + \left(\sum_{n \geq 0} |v_n|^p\right)^{1/p}
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$&#124;u_n + v_n&#124;^p = &#124;u_n+v_n&#124;^{p-1}&#92;&#44;&#124;u_n + v_n&#124; \leq &#124;u_n+v_n&#124;^{p-1}(&#124;u_n&#124; + &#124;v_n&#124;)$, donc

$$
\sum |u_n+v_n|^p \leq \sum |u_n+v_n|^{p-1}|u_n| + \sum |u_n+v_n|^{p-1}|v_n|
$$

On applique Hölder (avec $\frac{1}{q} = 1 - \frac{1}{p}$, $(p-1)q = p$) :

$$
\sum |u_n+v_n|^p \leq \left(\sum |u_n|^p\right)^{1/p}\left(\sum |u_n+v_n|^p\right)^{(p-1)/p} + \left(\sum |v_n|^p\right)^{1/p}\left(\sum |u_n+v_n|^p\right)^{(p-1)/p}
$$

d'où, en divisant par $\left(\sum &#124;u_n+v_n&#124;^p\right)^{(p-1)/p}$ :

$$
\left(\sum |u_n+v_n|^p\right)^{1/p} \leq \left(\sum |u_n|^p\right)^{1/p} + \left(\sum |v_n|^p\right)^{1/p}
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$\ell^p$ est un evn.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Rappel : $\ell^p \subset \ell^\infty$ et $\forall u \in \ell^p,\ \forall n,\ &#124;u_n&#124; \leq \left(\sum&#95;{k \geq 0} &#124;u_k&#124;^p\right)^{1/p}$.

Soient $u, v \in \ell^p$ ; par Minkowski :

$$
\left(\sum_{n \geq 0} |u_n + v_n|^p\right)^{1/p} \leq \left(\sum_{n \geq 0} |u_n|^p\right)^{1/p} + \left(\sum_{n \geq 0} |v_n|^p\right)^{1/p}
$$

Donc $\sum &#124;u_n + v_n&#124;^p$ est majorée, donc convergente : $u + v \in \ell^p$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$u = (u_n)&#95;{n \geq 0} \mapsto ‖u‖ := \left(\sum&#95;{n \geq 0} &#124;u_n&#124;^p\right)^{1/p}$ est une norme sur $\ell^p$ ($p \geq 1$).

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$‖u‖ = 0 \Rightarrow \sum &#124;u_n&#124;^p = 0 \Rightarrow \forall n,\ u_n = 0 \Rightarrow u = 0$ ; $\forall \lambda \in \mathbb{K},\ ‖\lambda u‖ = &#124;\lambda&#124; ‖u‖$ ; inégalité triangulaire (Minkowski).

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Rappel</span>

$\ell^2 \times \ell^2 \to \mathbb{R}$, $(u,v) \mapsto (u&#124;v) = \sum u_n v_n = \varphi(u,v)$ : déf. positive, bilinéaire, symétrique ; $\forall (u,v) \in \ell^2,\ &#124;(u&#124;v)&#124; \leq \frac{1}{2}(‖u‖^2 + ‖v‖^2)$ ; $‖u+v‖^2 = (u+v&#124;u+v)$, donc CV.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$\ell^p$ est un Banach pour la norme $u \mapsto ‖u‖ = \left(\sum&#95;{n \geq 0} &#124;u_n&#124;^p\right)^{1/p}$ ($p \geq 1$).

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$(u^{(m)})&#95;{m \geq 0}$ suite de Cauchy de $\ell^p$ :

$$
\forall \varepsilon > 0\ \exists N \in \mathbb{N} \mid \forall p,q \geq N,\quad ‖u^{(p)} - u^{(q)}‖ \leq \varepsilon
$$

$$
\forall m \geq N,\quad \sum_{n \geq 0} |u_n^{(p)} - u_n^{(q)}|^p \leq \varepsilon^p
$$

donc $\forall n \in \mathbb{N}$, $(u_n^{(m)})&#95;m$ est de Cauchy dans $\mathbb{K}$ (complet) : $\exists u_n,\ u_n^{(m)} \to u_n$ ; on pose $u = (u_n)$ ; montrons $u \in \ell^p$ et $u^{(m)} \to u$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite)</span>

On fixe $n \geq n_0$ : $\forall p,q \geq N,\ \sum&#95;{k=0}^{n} &#124;u_k^{(p)} - u_k^{(q)}&#124;^p \leq \varepsilon^p$.

Par continuité, à la limite $p \to \infty$ : $\sum&#95;{k=0}^{n} &#124;u_k - u_k^{(q)}&#124;^p \leq \varepsilon^p$.

C'est une suite croissante (en $n$) majorée, donc CV :

$$
\sum_{k=0}^{+\infty} |u_k - u_k^{(q)}|^p \leq \varepsilon^p \quad (n \to +\infty)
$$

donc $‖u - u^{(q)}‖ \leq \varepsilon$ : $u^{(q)} \to u$ dans $\ell^p$.

</div>

## XIII. Valeur approchée de la somme d'une série

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Majoration du reste d'ordre $n$</span>

$\sum u_n$ CV, $S = \sum&#95;{n=0}^{+\infty} u_n$, $R_n = S - s_n$.

**Objectif** : déterminer une valeur approchée de $S$. On se donne une précision $\varepsilon > 0$ et on cherche $S'$ tel que &#124;S - S'&#124; $\leq \varepsilon$ ; on se donne $\varepsilon$ et $\varepsilon'$ avec $\varepsilon + \varepsilon' \leq \varepsilon$ ; on choisit un entier $n_0$ tel que $‖S - s&#95;{n_0}‖ = ‖R&#95;{n_0}‖ \leq \varepsilon'$ ; alors

$$
‖S - S'‖ \leq ‖S - s_{n_0}‖ + ‖s_{n_0} - S'‖ \leq \varepsilon' + \varepsilon
$$

(erreur de méthode, erreur d'arrondi, ou de troncature).

</div>

### 1) Majoration du reste obtenue à partir du théorème de Leibniz

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$\sum u_n$ où $u_n = (-1)^n a_n$, $a_n \geq 0$ : on a &#124;R_n&#124; $\leq$ &#124;u&#95;{n+1}&#124; $= a&#95;{n+1}$.

Exemple : pour $u_n = \frac{(-1)^n}{n}$, &#124;R_n&#124; $\leq \frac{1}{n+1} \leq 10^{-2}$ ; il faut choisir $n_0$ tel que $\frac{1}{n_0+1} \leq 10^{-3}$, soit $10^3$ termes.

</div>

### 2) Majoration du reste obtenue à partir de la règle de d'Alembert

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$\sum u_n$, $u_n \in \mathbb{R}$ ou $\mathbb{C}$, $u_n \neq 0$ : $\exists k \in ]0,1[\ \exists n_0\ \forall n \geq n_0,\ \frac{‖u&#95;{n+1}‖}{‖u_n‖} \leq k$.

Alors $\forall p \geq 1,\ ‖u&#95;{n+p}‖ \leq k^p ‖u_n‖$ et

$$
‖R_n‖ \leq \sum_{p=1}^{+\infty} ‖u_{n+p}‖ \leq \sum_{p=1}^{+\infty} k^p ‖u_n‖ = \frac{‖u_{n+1}‖}{1-k}
$$

</div>

### 3) Majoration du reste d'une série de Riemann

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Voir le chapitre sur les intégrales impropres.

</div>

## XIV. Réordonnement des séries semi-convergentes

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Pour $\sigma \in S&#95;\infty$ (permutation de $\mathbb{N}$), on note $S&#95;\sigma = u&#95;{\sigma(0)} + u&#95;{\sigma(1)} + \cdots + u&#95;{\sigma(n)} + \cdots$

</div>

## XV. Séries absolument convergentes et convergence commutative

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$\sum u_n$, $u_n$ à valeurs dans un evn $E$. On dit que la série $\sum u_n$ est **commutativement convergente** (« CCV ») si $\forall \sigma \in S&#95;\infty,\ \sum u&#95;{\sigma(n)}$ CV.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$E$ Banach, $\sum u_n$ absolument convergente. Alors $\sum u_n$ est commutativement convergente et

$$
\forall \sigma \in S_\infty,\quad \sum_{n=0}^{+\infty} u_{\sigma(n)} = \sum_{n=0}^{+\infty} u_n
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Sous l'hypothèse $\sum ‖u_n‖$ CV. Soit $\sigma \in S&#95;\infty$ : $\forall n,\ &#92;&#123;\sigma(0),\ldots,\sigma(n)&#92;&#125; \subset [0, \varphi(n)]$, donc

$$
\sum_{k=0}^{n} ‖u_{\sigma(k)}‖ \leq \sum_{k=0}^{\varphi(n)} ‖u_k‖ \leq \sum_{k=0}^{+\infty} ‖u_k‖
$$

donc $\sum u&#95;{\sigma(n)}$ CV. Pour l'égalité des sommes, avec $s_n = \sum&#95;{k=0}^{n} u_k$ et $\sigma^{-1} \in S&#95;\infty$ :

$$
\left\|s_n - \sum_{k=0}^{n} u_{\sigma(k)}\right\| \to 0
$$

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (admis)</span>

$E$ de dimension finie, $\sum u_n$ « CCV » $\Rightarrow$ $\sum u_n$ absolument convergente.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Lemme</span>

$\sum u_n$ série numérique, $\sum u_n$ CV et $\sum &#124;u_n&#124;$ DV. Alors $\forall \lambda \in \mathbb{R},\ \exists \sigma \in S&#95;\infty$ :

$$
\lim_{n \to \infty} \sum_{k=0}^{n} u_{\sigma(k)} = \lambda
$$

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$\sum u_n$ série numérique : $\forall n,\ u_n^+ = \max(0, u_n)$ et $u_n^- = -\min(0, u_n)$, de sorte que $u_n = u_n^+ - u_n^-$ avec $0 \leq u_n^+,\ u_n^- \leq &#124;u_n&#124;$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$(\sum u_n$ absolument convergente $\Rightarrow \sum u_n$ CV$)$ :

$$
0 \leq u_n^+ \leq |u_n| \Rightarrow \sum u_n^+ \text{ CV (TCD)},\qquad 0 \leq u_n^- \leq |u_n| \Rightarrow \sum u_n^- \text{ CV (TCD)}
$$

$$
\sum u_n = \sum u_n^+ - \sum u_n^- \text{ CV}
$$

**En important** : $\forall x \in \mathbb{R},\ e^x = \sum&#95;{n \geq 0} \frac{x^n}{n!}$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) $x = 0$ : $u_n = 0$ ; $x \neq 0$ : $u_n = \frac{x^n}{n!}$, $\left&#124;\frac{u&#95;{n+1}}{u_n}\right&#124; = \frac{&#124;x&#124;}{n+1} \to 0$ (règle de d'Alembert), donc $\sum u_n$ CV.

2) Formule de Taylor-Lagrange : $\left&#124;e^x - \sum&#95;{k=0}^{n} \frac{x^k}{k!}\right&#124; \leq \frac{&#124;x&#124;^{n+1}}{(n+1)!}&#92;&#44; e^{&#124;x&#124;} \to 0$, donc

$$
\forall x \in \mathbb{R},\quad e^x = \sum_{k=0}^{+\infty} \frac{x^k}{k!}
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Attention</span>

À une série divergente, il ne faut pas réarranger les termes.

</div>

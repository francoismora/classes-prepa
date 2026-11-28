---
layout: chapitre
title: "Espaces vectoriels de dimension finie"
numero: 2
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Spé"
niveau_slug: "math-spe"
partie: "Algèbre"
source: "Math/Math Spé/Algèbre/02 Espaces vectoriels de dimension finie"
pages: 28
---

## I. Théorème d'existence des bases

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Thm</span>

Soit $E$ un $K$-ev. On suppose que $E$ possède une partie génératrice finie $\mathcal{G}$. On désigne par $\mathcal{L}$ une partie libre de $E$, et on pose $\mathscr{H} = &#92;&#123;H \in \mathcal{P}(E) &#124; H \subset \mathcal{G},\ \mathcal{L} \subset H&#92;&#125;$. <span class="trnote" data-type="inferé" data-page="001recto">Alors il existe $H \in \mathscr{H}$ tel que $\mathcal{L} \cup H$ soit une base de $E$.</span>

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarques</span>

Structure du théorème : on sait que $\mathscr{H}$ admet un plus grand élément, donc il faut introduire un élément de cardinal maximal. R : un tel $\mathcal{L}$ n'est pas <span class="trnote" data-type="corrigé" data-page="001recto" data-note="lu « unique » sur le scan">unique</span>

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Posons $\mathscr{B} = &#92;&#123;H \subset \mathcal{G} &#124; \mathcal{L} \subset H \text{ et } \mathcal{L} \cup H \text{ libre}&#92;&#125;$. $\mathscr{B} \neq \varnothing$ car $\mathcal{L} \in \mathscr{B}$. On désigne alors par $H$ un élément de cardinal maximal de $\mathscr{B}$.

Soit $x \in \mathcal{G}$. On <span class="trnote" data-type="corrigé" data-page="001recto" data-note="« Soit x ∈ G, on distingue plusieurs cas » lu sur le scan (la transcription supposait par l'absurde un x ∈ G ∖ (L∪H), contradictoire avec le cas 1)">distingue plusieurs cas</span> :

1) $x \in \mathcal{L} \cup H$ : c'est démontré ;

2) $x \notin \mathcal{L} \cup H$ : on va montrer que $\mathcal{L} \cup &#92;&#123;x&#92;&#125; \cup H$ est liée, <span class="trnote" data-type="corrigé" data-page="001recto" data-note="étape lue sur le scan : si L∪{x}∪H était libre, alors H∪{x} ∈ B et Card(H∪{x}) > Card H, absurde">raisonnons par l'absurde</span> : si $\mathcal{L} \cup &#92;&#123;x&#92;&#125; \cup H$ était libre, alors $H \cup &#92;&#123;x&#92;&#125; \in \mathscr{B}$ et $\mathrm{Card}(H \cup &#92;&#123;x&#92;&#125;) > \mathrm{Card}&#92;&#44; H$, absurde. Donc $\mathcal{L} \cup &#92;&#123;x&#92;&#125; \cup H$ est liée : il existe $I$ fini, $(\lambda_i)&#95;{i \in I}$, $\lambda \in K$ non tous nuls tels que $\sum&#95;{i \in I} \lambda_i z_i + \lambda x = 0$ avec $z_i \in \mathcal{L} \cup H$. Si $\lambda = 0$, alors $\sum&#95;{i \in I} \lambda_i z_i = 0$ et comme $\mathcal{L} \cup H$ est libre, $\forall i \in I,\ \lambda_i = 0$, absurde. D'où $\lambda \neq 0$ et $x = -\frac{1}{\lambda}\sum&#95;{i \in I} \lambda_i z_i$, c'est-à-dire que $x$ est combinaison linéaire d'éléments de $\mathcal{L} \cup H$.

b) $x \in \mathcal{G}$ : comme $\mathcal{G}$ est génératrice, il existe $I$ fini, $(\lambda_i)&#95;{i \in I} \in K^I$, $(y_i)&#95;{i \in I} \in \mathcal{G}^I$ tels que $x = \sum&#95;{i \in I} \lambda_i y_i$. Or, d'après <span class="trnote" data-type="corrigé" data-page="001recto" data-note="« d'après (2) » lu sur le scan">2)</span>, chaque $y_i$ est combinaison linéaire d'éléments de $\mathcal{L} \cup H$ : $\forall i,\ \exists J_i$ fini tel que $y_i = \sum&#95;{j \in J_i} \mu&#95;{ij} z&#95;{ij}$ avec $z&#95;{ij} \in \mathcal{L} \cup H$. D'où $x = \sum&#95;{i \in I}\sum&#95;{j \in J_i} \lambda_i \mu&#95;{ij} z&#95;{ij} \in \mathrm{Vect}(\mathcal{L} \cup H)$, contradiction.

Donc $\mathcal{L} \cup H$ est génératrice et libre : c'est une base de $E$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Corollaire</span>

Soit $E$ un $K$-ev, muni d'une partie génératrice finie $\mathcal{G}$ et $E \neq &#92;&#123;0&#92;&#125;$. Alors $E$ possède au moins une base.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Comme $E \neq &#92;&#123;0&#92;&#125;$, il existe $x_0 \in \mathcal{G}$ avec $x_0 \neq 0$. Or $(x_0)$ est une famille libre, donc $\mathcal{L} = &#92;&#123;x_0&#92;&#125;$ est une partie libre, et on applique le théorème précédent avec $H \subset \mathcal{G}$ : ainsi $E \neq &#92;&#123;0&#92;&#125;$ admet au moins une base.

</div>


<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Corollaire 2</span>

Soit $E$ un $K$-ev, $\mathcal{G}$ une partie génératrice finie de $E$, et $\mathcal{L}$ une partie libre de $E$ avec $\mathcal{L} \subset \mathcal{G}$. Alors il existe une base $\mathcal{B}$ de $E$ telle que $\mathcal{L} \subset \mathcal{B} \subset \mathcal{G}$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$\mathcal{L}$ est libre et $\mathcal{L} \subset \mathcal{G}$, donc le théorème précédent donne l'existence de $H \subset \mathcal{G}$ telle que $\mathcal{L} \cup H$ soit une base de $E$ ; on pose $\mathcal{B} = \mathcal{L} \cup H$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Th2</span>

Soit $E$ un $K$-ev, $\mathcal{G}$ une partie génératrice finie de $E$, et $\mathcal{L}$ une partie libre de $E$. Alors $\mathcal{L}$ est finie et $\mathrm{Card}&#92;&#44;\mathcal{L} \leq \mathrm{Card}&#92;&#44;\mathcal{G}$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Idée : écrivons $\mathcal{G} = &#92;&#123;y_1,\dots,y_p&#92;&#125;$. Supposons que $\mathcal{L}$ possède un nombre d'éléments strictement supérieur à $p$. On désigne par $\mathcal{L}'$ une partie de $\mathcal{L}$ à $p+1$ éléments. $\mathcal{L}'$ est libre car toute sous-famille d'une famille libre est libre. Écrivons $\mathcal{L}' = (\ell_1,\dots,\ell&#95;{p+1})$. <span class="trnote" data-type="illisible" data-page="001verso">On montre par récurrence que $\mathrm{Vect}(\ell_1,\dots,\ell_k) = \mathrm{Vect}(y_1,\dots,y&#95;{p-k+1},\ell&#95;{p-k+2},\dots,\ell_p)$ …</span> On écrit $\ell_p = a&#95;{1p}y_1 + a&#95;{2p}y_2 + \dots + a&#95;{pp}y_p$ ; comme $\ell_p \neq 0$, il existe $k$ tel que $a&#95;{kp} \neq 0$ ; quitte à renuméroter, on suppose $a&#95;{pp} \neq 0$, d'où <span class="trnote" data-type="corrigé" data-page="001verso" data-note="lu « y_p ∈ Vect(ℓ_p, y_1,…,y_{p-1}) » sur le scan ; la transcription donnait ℓ_1,…,ℓ_{p-1}">$y_p \in \mathrm{Vect}(\ell_p, y_1,\dots,y&#95;{p-1})$</span> et $\mathrm{Vect}(\ell_p, y_1,\dots,y&#95;{p-1}) = \mathrm{Vect}(y_1,\dots,y_p)$. Au final, $\ell&#95;{p+1} \in \mathrm{Vect}(\ell_1,\dots,\ell_p) = \mathrm{Vect}(\mathcal{G})$, ce qui contredit la liberté de $\mathcal{L}'$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Corollaire</span>

Soit $E \neq &#92;&#123;0&#92;&#125;$ un $K$-ev possédant une partie génératrice finie $\mathcal{G}$. Alors toutes les bases de $E$ sont finies et ont même cardinal.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Soit $\mathcal{B}$ une base de $E$ : $\mathcal{B}$ est libre, donc d'après Th2, $\mathcal{B}$ est finie et $\mathrm{Card}&#92;&#44;\mathcal{B} \leq \mathrm{Card}&#92;&#44;\mathcal{G}$. Soient $\mathcal{B}, \mathcal{B}'$ deux bases de $E$ : $\mathcal{B}$ libre et $\mathcal{B}'$ génératrice donnent $\mathrm{Card}&#92;&#44;\mathcal{B} \leq \mathrm{Card}&#92;&#44;\mathcal{B}'$ ; de même $\mathcal{B}'$ libre et $\mathcal{B}$ génératrice donnent $\mathrm{Card}&#92;&#44;\mathcal{B}' \leq \mathrm{Card}&#92;&#44;\mathcal{B}$. Donc $\mathrm{Card}&#92;&#44;\mathcal{B} = \mathrm{Card}&#92;&#44;\mathcal{B}'$.

</div>


<div class="bloc definition" markdown="1">

<span class="bloc-titre">Déf</span>

Soit $E$ un $K$-ev.

- si $E = &#92;&#123;0&#92;&#125;$, on dit que $E$ est de dimension finie et $\dim E = 0$ ;
- si $E \neq &#92;&#123;0&#92;&#125;$ et si $E$ possède une partie génératrice finie, on appelle dimension de $E$, notée $\dim E$, l'unique entier $n \geq 1$, cardinal commun à toutes les bases de $E$ ($n = \dim E$) ;
- si $E$ ne possède pas de partie génératrice finie, on dit que $E$ est un espace vectoriel de dimension infinie et $\dim E = +\infty$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Corollaire</span>

Soit $E$ un $K$-ev ($E \neq &#92;&#123;0&#92;&#125;$), $\dim E = n$ ($n \geq 1$), et $\mathcal{B} \subset E$. Alors les 2 assertions suivantes entraînent la 3ème : 1) $\mathcal{B}$ est libre ; 2) $\mathcal{B}$ est une partie génératrice ; 3) $\mathrm{Card}&#92;&#44;\mathcal{B} = n$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Corollaire 2</span>

Soit $E$ un $K$-ev, $\dim E = n$, $n \in \mathbb{N}&#42;$, et $\mathcal{B} \subset E$. Alors les trois assertions suivantes sont équivalentes : i) $\mathcal{B}$ est une base ; ii) $\mathcal{B}$ est une partie libre maximale ; iii) $\mathcal{B}$ est une partie génératrice minimale.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Prop (thm de la base incomplète)</span>

Soit $E$ un $K$-ev de dimension $\dim E = n \geq 0$, et $(e_1,\dots,e_p)$ une famille libre de $E$ ($p \leq n$). Alors il existe $(e&#95;{p+1},\dots,e_n)$ telle que $(e_1,\dots,e_n)$ soit une base de $E$.

</div>

## II. Les formules cardinales de dimension

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Prop</span>

Soit $E$ un $K$-ev de dimension finie $\geq 1$, et $F$ un sev de $E$. Alors : 1) $F$ est de dimension finie et $\dim F \leq \dim E$ ; 2) $F = E$ ssi $\dim F = \dim E$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Thm</span>

Soit $E$ un $K$-ev avec $\dim E = n \geq 1$. Alors tout sev $F$ de $E$ possède un supplémentaire.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Il existe $(e_1,\dots,e_p)$ base de $F$ ; on applique le théorème de la base incomplète : il existe $(e&#95;{p+1},\dots,e_n)$ telle que $(e_1,\dots,e_n)$ soit une base de $E$. Posons $F = \mathrm{Vect}(e_1,\dots,e_p)$ et $G = \mathrm{Vect}(e&#95;{p+1},\dots,e_n)$ ; alors $E = F \oplus G$.

</div>


<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Thm</span>

Soient $E$, $F$ deux $K$-ev de dimension finie. Alors $\dim(E \times F) = \dim E + \dim F$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Posons $n = \dim E$, $(e_1,\dots,e_n)$ base de $E$ ; $p = \dim F$, $(f_1,\dots,f_p)$ base de $F$. Posons $\mathcal{B}' = ((e_1,0),\dots,(e_n,0))$ (dim $\mathcal{B}' = n$) et $\mathcal{B}'' = ((0,f_1),\dots,(0,f_p))$ (dim $\mathcal{B}'' = p$) ; alors $\mathcal{B} = \mathcal{B}' \cup \mathcal{B}''$ est une base de $E \times F$, de dimension $n+p$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Thm du rang</span>

Soit $E$ un $K$-ev de dimension finie, $F$ un $K$-ev, et $f \in \mathcal{L}(E,F)$. Alors : 1) $\mathrm{Im}&#92;&#44; f$ est un sev de $F$ de dimension finie ; 2) $\dim E = \dim \ker f + \mathrm{rg}&#92;&#44; f$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

1) Soit $(e_1,\dots,e_n)$ une base de $E$. Montrons que $(f(e_1),\dots,f(e_n))$ engendre $\mathrm{Im}&#92;&#44; f$ : soit $y \in \mathrm{Im}&#92;&#44; f$, alors $y = f(x)$ avec $x = \sum&#95;{i=1}^n \lambda_i e_i$, d'où $y = \sum&#95;{i=1}^n \lambda_i f(e_i)$. Le sev $\ker f$ admet un supplémentaire $S$ dans $E$ : $E = \ker f \oplus S$ ; on a montré que la restriction $S \to \mathrm{Im}&#92;&#44; f$ est un isomorphisme ; donc $\dim S = \dim \mathrm{Im}&#92;&#44; f$ et $\dim E = \dim \ker f + \dim \mathrm{Im}&#92;&#44; f$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Lemme</span>

Soit $E$ un $K$-ev de dimension finie $n \geq 1$, et $F$ un $K$-ev tel que $E \cong F$. Alors $F$ est de dimension finie et $\dim F = \dim E$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Soit $\varphi \in \mathcal{L}(E,F)$ bijectif. Soit $y \in F$ : il existe $x \in E$ tel que $y = \varphi(x)$ ; écrivons $x = \sum&#95;{i=1}^n \lambda_i e_i$, d'où $y = \sum&#95;{i=1}^n \lambda_i \varphi(e_i)$ : $(\varphi(e_1),\dots,\varphi(e_n))$ engendre $F$. De plus, si $\sum&#95;{i=1}^n \lambda_i \varphi(e_i) = 0$, alors $\varphi\big(\sum&#95;{i=1}^n \lambda_i e_i\big) = 0$, donc $\sum&#95;{i=1}^n \lambda_i e_i = 0$ (injectivité de $\varphi$), donc $\lambda_i = 0$ pour tout $i$ car $(e_i)$ est libre : $(\varphi(e_1),\dots,\varphi(e_n))$ est libre. C'est donc une base de $F$, et $\dim F = n = \dim E$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Thm (formule des 4 dimensions)</span>

Soit $E$ un $K$-ev de dimension finie, et $A$, $B$ deux sev de $E$. Alors $\dim(A+B) = \dim A + \dim B - \dim(A \cap B)$.

</div>


<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration (fin)</span>

Considérons $\varphi : A \times B \to E$, $(a,b) \mapsto a+b$, qui est linéaire. D'après le théorème du rang, $\dim(A \times B) = \dim \ker \varphi + \dim \mathrm{Im}&#92;&#44; \varphi$. Or $\varphi(A \times B) = A+B$, et $\ker \varphi = &#92;&#123;(a,b) &#124; a+b = 0&#92;&#125; = &#92;&#123;(a,-a) &#124; a \in A \cap B&#92;&#125; \cong A \cap B$, donc $\dim \ker \varphi = \dim(A \cap B)$. D'où $\dim(A+B) = \dim A + \dim B - \dim(A \cap B)$.

</div>

## III. Applications linéaires (en dimension finie)

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Déf</span>

Soit $f \in \mathcal{L}(E,F)$ avec $E$, $F$ deux $K$-ev. On dit que $f$ est de rang fini si $\mathrm{Im}&#92;&#44; f$ est un sev de dimension finie. Et on pose $\mathrm{rg}&#92;&#44; f := \dim \mathrm{Im}&#92;&#44; f$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

L'idée vient des matrices. <span class="trnote" data-type="corrigé" data-page="003recto" data-note="lu sur le scan">Pour les familles de fonctions, une famille de fonctions linéaires est déterminée et caractérisée par l'image de la base</span>

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Thm</span>

Soient $E$, $F$ deux $K$-ev de dimension finie. Alors $\dim \mathcal{L}(E,F) = (\dim E) \cdot (\dim F)$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Soit $(e_1,\dots,e_n)$ une base de $E$, $n = \dim E$ ; $(f_1,\dots,f_p)$ une base de $F$, $p = \dim F$. On va construire une base de $\mathcal{L}(E,F)$ au moyen d'applications linéaires « élémentaires ».

(Rappel) Théorème : soient $E$, $F$ deux $K$-ev, $(e_i)&#95;{i \in I}$ une base de $E$, $(f_i)&#95;{i \in I}$ une famille de $F$. Alors : 1) il existe un unique $f \in \mathcal{L}(E,F)$ tel que $\forall i \in I$, $f(e_i) = f_i$ ; 2) $f$ est injective ssi $(f_i)&#95;{i \in I}$ est une famille libre ; 3) $f$ est surjective ssi $(f_i)&#95;{i \in I}$ est une famille génératrice. On dit « qu'une application linéaire est entièrement déterminée par la donnée de l'image d'une base ».

On construit $\varphi&#95;{(i,j)} \in \mathcal{L}(E,F)$ pour $i \in [[1,p]]$ et $j \in [[1,n]]$ par : $\forall k \in [[1,n]]$, $\varphi&#95;{(i,j)}(e_k) = \delta&#95;{jk} e_i$ ; il y en a $np$.

La famille $(\varphi&#95;{i,j})$ est libre : si $\sum&#95;{i,j} \lambda&#95;{ij} \varphi&#95;{ij} = 0$, alors $\forall k$, $\sum&#95;{i,j} \lambda&#95;{ij} \varphi&#95;{ij}(e_k) = \sum_i \lambda&#95;{ik} e_i = 0$, donc $\forall j$, $\lambda&#95;{ij} = 0$ car $(e_i)$ est libre.

Elle est génératrice : soit $f \in \mathcal{L}(E,F)$ ; il existe $(a&#95;{ij}) \in K^{np}$ telle que $f = \sum&#95;{i,j} a&#95;{ij} \varphi&#95;{ij}$. Analyse : $f(e_k) = \sum&#95;{i,j} a&#95;{ij} \varphi&#95;{ij}(e_k) = \sum_i a&#95;{ik} e_i$. Synthèse : $\forall x \in E$, $f(x) = \sum&#95;{i,j} a&#95;{ij} \varphi&#95;{ij}(x)$, et c'est une application linéaire, entièrement déterminée par la donnée de l'image d'une base.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

L'égalité de 2 fonctions, c'est l'égalité de l'image de la base de $E$ par les 2 fonctions.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Prop</span>

Soient $E$, $F$ deux $K$-ev de dimension finie, et $f \in \mathcal{L}(E,F)$. Alors on a les équivalences : 1) $f$ bijective ; 2) $f$ injective ; 3) $f$ surjective ; 4) inversible à droite ; 5) inversible à gauche ; 6) inversible.

</div>


## IV. Exercices théoriques

<ol class="enonces">
<li>Inégalité de Frobenius : $E \xrightarrow{\alpha} F \xrightarrow{\beta} G \xrightarrow{\gamma} H$, 4 $K$-ev de dimension finie et $\alpha, \beta, \gamma$ linéaires. Alors $\mathrm{rg}(\beta \circ \alpha) + \mathrm{rg}(\gamma \circ \beta) \leq \mathrm{rg}&#92;&#44;\beta + \mathrm{rg}(\gamma \circ \beta \circ \alpha)$.</li>
<li>Inégalité de Sylvester : $E \xrightarrow{f} F \xrightarrow{g} G$, 3 $K$-ev de dimension finie et $f, g$ linéaires. Alors $\mathrm{rg}(g \circ f) \geq \mathrm{rg}&#92;&#44; f + \mathrm{rg}&#92;&#44; g - \dim F \leq \min(\mathrm{rg}&#92;&#44; f, \mathrm{rg}&#92;&#44; g)$.</li>
</ol>



## V. Dualité en dimension finie

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Prop</span>

Soit $E$ un $K$-ev de dimension $n$. Alors $\dim E^&#42; = n$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Déf</span>

Soit $E$ un $K$-ev (pas forcément de dimension finie), et $(e_i)&#95;{i \in I}$ une base de $E$. Alors on définit, pour tout $i \in I$, $e_i^&#42; \in \mathcal{L}(E,K) = E^&#42;$, l'unique forme linéaire définie par : $\forall j$, $e_i^&#42;(e_j) = \delta&#95;{ij}$. $e_i^&#42;$ est appelée la $i$-ème forme coordonnée associée à $(e_i)&#95;{i \in I}$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Prop</span>

Soit $E$ un $K$-ev (pas forcément de dimension finie), et $(e_i)&#95;{i \in I}$ une base de $E$. Alors $(e_i^&#42;)&#95;&#123;i \in I&#125;$ est une famille libre de $E^&#42;$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Montrons que toute sous-famille de $(e_i^&#42;)&#95;&#123;i \in I&#125;$ est libre. Soit $J \subset I$ et $(\lambda_j)&#95;&#123;j \in J&#125; \in K^J$ tels que $\sum&#95;{j \in J} \lambda_j e_j^&#42; = 0$. Évaluons en $e_l$ (pour $l \in J$) : $0 = \sum&#95;{j \in J} \lambda_j e_j^&#42;(e_l) = \lambda_l$. Donc $\lambda_l = 0$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Corollaire</span>

Soit $E$ un $K$-ev de dimension $n$, $n \in \mathbb{N}&#42;$, et $(e_i)&#95;&#123;i \in [[1,n]]&#125;$ une base de $E$. Alors $(e_i^&#42;)&#95;&#123;i \in [[1,n]]&#125;$ est une base de $E^&#42;$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Cons</span>

Soit $E$ un $K$-ev de dimension $n$, $(e_i)&#95;&#123;i \in [[1,n]]&#125;$ une base de $E$, et $(e_i^&#42;)$ la base de $E^&#42;$ associée. Supposons $x = \sum&#95;{i=1}^n \lambda_i e_i$ avec $x \in E$. Alors $\forall j \in [[1,n]]$, $e_j^&#42;(x) = \lambda_j$. D'où $x = \sum&#95;{j=1}^n \lambda_j e_j = \sum&#95;{j=1}^n e_j^&#42;(x)&#92;&#44; e_j$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Déf</span>

Soit $E$ un $K$-ev de dimension $n$, et $(e_i)&#95;&#123;i \in [[1,n]]&#125;$ une base de $E$. Alors $(e_i^&#42;)&#95;&#123;i \in [[1,n]]&#125;$ est appelée la base duale de la base $(e_i)&#95;&#123;i \in [[1,n]]&#125;$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Prop</span>

Soit $E$ un $K$-ev de dimension $n$, et $(e_i)&#95;&#123;i \in [[1,n]]&#125;$ une base de $E$. Alors il existe une unique famille $(\varphi_i)&#95;&#123;i \in [[1,n]]&#125; \in (E^&#42;)^n$ telle que $\forall (i,j) \in [[1,n]]^2$, $\varphi_i(e_j) = \delta&#95;{ij}$.

</div>


<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Existence : $\forall i$, $\varphi_i := e_i^&#42;$. Unicité : soient $(\varphi_i, \psi_i) \in (E^&#42;)^2$ telles que $\varphi_i(e_j) = \psi_i(e_j) = \delta&#95;{ij}$ ; pour $i$ fixé, $(\varphi_i - \psi_i)(e_j) = 0$ pour tout $j \in I$ ; l'application linéaire $\varphi_i - \psi_i$ est entièrement déterminée par l'image d'une base, d'où $\varphi_i = \psi_i$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Cons</span>

$(e_i^&#42;)&#95;&#123;i \in [[1,n]]&#125;$ est la base duale. $(e_i - e_n)&#95;i$ base de $F$ ; $(e_i^&#42; - e_n^&#42;)$ base duale de $(e_i - e_n)$. <span class="trnote" data-type="corrigé" data-page="004verso" data-note="lu sur le scan">Alors $\forall j \in [[1,n]]$, $\sum&#95;{i=1}^n \lambda_i e_i^&#42;(e_j) = \lambda_j = \langle e_j, \varphi \rangle$ ; $\psi = \sum&#95;{j=1}^n \langle e_j, \varphi \rangle e_j^&#42;$</span>

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Thm (isomorphisme canonique de $E$ vers $E^&#42;&#42;$)</span>

Soit $J : E \to E^&#42;&#42;$, $x \mapsto J(x)$, avec $E$ un $K$-ev de dimension $\dim E = n \geq 0$, et $J(x) : E^&#42; \to K$, $\varphi \mapsto \langle x, \varphi \rangle$. Alors : 1) $J \in \mathcal{L}(E, E^&#42;&#42;)$ ; 2) $J$ est un isomorphisme de $E$ vers $E^&#42;&#42;$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

<span class="trnote" data-type="corrigé" data-page="004verso" data-note="lu sur le scan">L'égalité des dimensions est plus difficile à montrer que l'injectivité pour des applications</span>

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$\dim E = \dim E^&#42;&#42;$ (car $\dim E^&#42; = n$ et $\dim E^&#42;&#42; = n$). Montrons que $J$ est injective : si $x \neq 0$, d'après le théorème de la base incomplète il existe $(e_2,\dots,e_n)$ telle que $(e_1,\dots,e_n)$, avec $e_1 = x$, soit une base de $E$ ; alors $J(e_1)(e_1^&#42;) = \langle e_1, e_1^&#42;\rangle = 1 \neq 0$, donc $J(e_1) \neq 0$. Ainsi $J$ est injective, et comme les dimensions sont finies et égales, $J$ est surjective : c'est un isomorphisme.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Thm</span>

Soit $E$ un $K$-ev de dimension $\dim E = n \geq 1$, et $(\varphi_1,\dots,\varphi_n)$ une base de $E^&#42;$. Alors il existe une base $(e_1,\dots,e_n)$ de $E$ dont $(\varphi_1,\dots,\varphi_n)$ est la base duale.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

Type analyse-synthèse ; idée : « une base duale peut se cacher sous une autre ».

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Lemme : soit $E$ un $K$-ev de dimension $n$, $(e_1,\dots,e_n)$ une base de $E$, $(e_1^&#42;,\dots,e_n^&#42;)$ sa base duale, et $(e_1^&#42;&#42;,\dots,e_n^&#42;&#42;)$ la base duale de $(e_1^&#42;,\dots,e_n^&#42;)$ dans $E^&#42;&#42;$. Alors $\forall i$, $J(e_i)(e_j^&#42;) = \langle e_j^&#42;, e_i \rangle = \delta&#95;{ij} = e_i^&#42;&#42;(e_j^&#42;)$.

Analyse : on veut montrer qu'il existe $(e_i)$ telle que $J(e_i) = e_i^&#42;&#42;$ ; d'après le lemme, en posant $e_i = J^{-1}(e_i^&#42;&#42;)$ (unicité : $\omega_i = \varphi_i^&#42;$) <span class="trnote" data-type="illisible" data-page="004verso">…</span>. Synthèse : posons $\forall i$, $e_i := J^{-1}(\omega_i)$ ; $(e_1,\dots,e_n)$ est une base car image réciproque d'une base. Il reste à vérifier que $\forall (i,j)$, $\varphi_i(e_j) = \delta&#95;{ij}$ : $J(e_i)(\varphi_j) = \varphi_j(e_i) = \omega_j(e_i) = \delta&#95;{ij}$.

</div>


<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Thm</span>

Soit $E$ un $K$-ev de dimension finie, et $H$ un sev de $E$. Alors $\dim H + \dim H^\perp = \dim E$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

<span class="trnote" data-type="corrigé" data-page="005recto" data-note="lu sur le scan">Relation avec des dimensions, en rappel avec $f$ et le th du rang ; partie : $-A \times B$ ; $-A+B$ ; orthogonal-dual</span>

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Posons $p = \dim H$ et soit $(e_1,\dots,e_p)$ une base de $H$, complétée en $(e_1,\dots,e_n)$ base de $E$ (théorème de la base incomplète). On a $H^\perp = &#92;&#123;\varphi \in E^&#42; &#124; \forall x \in H,\ \varphi(x) = 0&#92;&#125;$. Soit $(e_1^&#42;,\dots,e_n^&#42;)$ la base duale de $(e_1,\dots,e_n)$. Prenons $\varphi \in H^\perp$ : $\varphi = \sum&#95;{i=1}^n \varphi(e_i) e_i^&#42;$, et comme $\varphi \in H^\perp$, $\forall i \in [[1,p]]$, $\varphi(e_i) = 0$ ; d'où $\varphi = \sum&#95;{i=p+1}^n \varphi(e_i) e_i^&#42; \in \mathrm{Vect}(e&#95;{p+1}^&#42;,\dots,e_n^&#42;)$. Réciproquement, $\mathrm{Vect}(e&#95;{p+1}^&#42;,\dots,e_n^&#42;) \subset H^\perp$. Donc $H^\perp = \mathrm{Vect}(e&#95;{p+1}^&#42;,\dots,e_n^&#42;)$ et $\dim H^\perp = n - p$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Thm</span>

Soit $E$ un $K$-ev de dimension $n$, et $W$ un sev de $E^&#42;$. Alors $\dim W + \dim W^\circ = \dim E$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

<span class="trnote" data-type="corrigé" data-page="005recto" data-note="lu sur le scan">L'idée vient du fait que si une proposition est vraie pour $E$ et $E^&#42;$, elle est vraie pour $E^&#42;$ et $E^&#42;&#42;$, où les dimensions sont finies</span>

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Posons $W^\perp = &#92;&#123;\psi \in E^&#42;&#42; &#124; \forall \varphi \in W,\ \psi(\varphi) = 0&#92;&#125;$ (orthogonal de $W$ dans le bidual). Montrons que $J(W^\circ) = W^\perp$ : soit $x \in W^\circ$ ; alors $\forall \varphi \in W$, $J(x)(\varphi) = \varphi(x) = 0$, d'où $J(x) \in W^\perp$. Soit $\psi \in W^\perp$ : comme $J$ est bijectif, $\psi = J(x)$ avec $x \in E$, et $J(x)(\varphi) = 0 = \varphi(x)$ pour tout $\varphi \in W$, donc $x \in W^\circ$. D'où $J(W^\circ) = W^\perp$, donc $\dim W^\circ = \dim W^\perp = \dim E - \dim W$ (d'après le théorème précédent).

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Corollaire</span>

Soit $E$ un $K$-ev de dimension $n$. Alors, pour tout sev $H$ de $E$, $H = H^{\perp\circ}$ ; et pour tout sev $W$ de $E^&#42;$, $W = W^{\circ\perp}$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

On a $H \subset H^{\perp\circ}$ ; or $\dim E = \dim H + \dim H^\perp = \dim H^{\perp\circ} + \dim H^\perp$ ; d'où $H = H^{\perp\circ}$.

</div>


<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Prop</span>

Soit $E$ un $K$-ev de dimension $n$, et $p \in [[0,n]]$. Notons $V_p(E)$ l'ensemble des sev de $E$ de dimension $p$. Alors $V_p(E) \to V&#95;{n-p}(E^&#42;)$, $H \mapsto H^\perp$ est une bijection.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Si $H \mapsto H^\perp = G^\perp$ alors $H = G^\perp$, d'où l'injectivité (c'est une involution) ; surjectivité : soit $W \in V&#95;{n-p}(E^&#42;)$, alors $W = (W^\circ)^\perp$.

</div>

## VI. Transposée d'une application linéaire en dimension finie

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

Soient $E$, $F$ deux $K$-ev et $f \in \mathcal{L}(E,F)$. On définit $t_f : F^&#42; \to E^&#42;$, $\varphi \mapsto t_f(\varphi) = \varphi \circ f$ ; on a $\forall x \in E$, $t_f(\varphi)(x) = \varphi(f(x)) = \langle x, t_f(\varphi)\rangle&#95;{E,E^&#42;} = \langle f(x), \varphi\rangle&#95;{F,F^&#42;}$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Prop</span>

Soient $E$, $F$ deux $K$-ev et $f \in \mathcal{L}(E,F)$. Alors il existe un unique $t \in \mathcal{L}(F^&#42;,E^&#42;)$ tel que $\forall (x,\varphi) \in E \times F^&#42;$, $\langle x, t(\varphi)\rangle = \langle f(x), \varphi\rangle$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

1) Il existe $t = t_f$. 2) Unicité : soient $\omega$ et $\omega'$ deux candidats ; alors $\forall (x,\varphi)$, $\langle x, \omega(\varphi)\rangle = \langle x, \omega'(\varphi)\rangle$, donc $\langle x, (\omega-\omega')(\varphi)\rangle = 0$ pour tout $x$, d'où $(\omega-\omega')(\varphi) = 0$ pour tout $\varphi$, donc $\omega = \omega'$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Prop</span>

Soient $E$, $F$ deux $K$-ev de dimension finie. Alors $T : \mathcal{L}(E,F) \to \mathcal{L}(F^&#42;,E^&#42;)$, $f \mapsto T(f) = t_f$ est un isomorphisme.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

1) La linéarité a déjà été faite. 2) $\dim \mathcal{L}(E,F) = \dim \mathcal{L}(F^&#42;,E^&#42;)$, d'où $T$ injective $\Rightarrow$ $T$ bijective (dimension finie). Montrons $\ker T = &#92;&#123;0&#92;&#125;$ : si $T(f) = t_f = 0$, alors $t_f(\varphi) = 0$ pour tout $\varphi \in F^&#42;$, donc $f = 0$ (car $F$ est de dimension finie). Donc $T$ est injective, donc bijective.

</div>


<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Thm</span>

Soient $E$, $F$ deux $K$-ev de dimension finie, et $f \in \mathcal{L}(E,F)$. Alors $\mathrm{rg}&#92;&#44; t_f = \mathrm{rg}&#92;&#44; f$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

D'après le théorème du rang appliqué à $t_f : F^&#42; \to E^&#42;$, $\mathrm{rg}&#92;&#44; t_f = \dim \mathrm{Im}&#92;&#44; t_f = \dim F^&#42; - \dim \ker t_f = \dim F - \dim (\mathrm{Im}&#92;&#44; f)^\perp = \mathrm{rg}&#92;&#44; f$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Prop</span>

Soient $E$, $F$ deux $K$-ev de dimension finie, et $f \in \mathcal{L}(E,F)$. Alors $\mathrm{Im}&#92;&#44; t_f = (\ker f)^\perp$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

1) Soit $x \in \ker f$ : alors $\forall \varphi \in F^&#42;$, $\langle x, t_f(\varphi)\rangle = t_f(\varphi)(x) = \varphi(f(x)) = 0$, donc $x \in (\mathrm{Im}&#92;&#44; t_f)^\perp$. 2) Soit $x \in (\mathrm{Im}&#92;&#44; t_f)^\perp$ : alors $\forall \psi \in F^&#42;$, $t_f(\psi)(x) = 0 = \psi(f(x))$, donc $f(x) = 0$ et $x \in \ker f$. On a montré $\ker f = (\mathrm{Im}&#92;&#44; t_f)^\perp$ ; par les dimensions, $\dim \mathrm{Im}&#92;&#44; t_f = \dim(\ker f)^\perp$ (car $\dim(\ker f)^\perp = \dim E - \dim \ker f = \mathrm{rg}&#92;&#44; f = \dim \mathrm{Im}&#92;&#44; t_f$), donc $\mathrm{Im}&#92;&#44; t_f = (\ker f)^\perp$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarques</span>

Soient $J_E : E \to E^&#42;&#42;$, $J_E(x)(\varphi) = \langle x,\varphi\rangle$ ($x \in E$, $\varphi \in E^&#42;$) et $J_F(y)(\psi) = \langle y,\psi\rangle$ ($y \in F$, $\psi \in F^&#42;$). Le diagramme $E \xrightarrow{f} F$, $F^&#42; \xrightarrow{t_f} E^&#42;$, $E^&#42;&#42; \xrightarrow{t&#95;{t_f}} F^&#42;&#42;$ est commutatif, c'est-à-dire $t&#95;{t_f} \circ J_E = J_F \circ f$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Pour $x \in E$ et $\varphi \in F^&#42;$ : $t&#95;{t_f}(J_E(x))(\varphi) = J_E(x)(t_f(\varphi)) = t_f(\varphi)(x) = \varphi(f(x)) = J_F(f(x))(\varphi)$ ; donc $t&#95;{t_f}(J_E(x)) = J_F(f(x))$.

</div>


<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration (fin)</span>

$t&#95;{t_f}(J_E(x))(\varphi) = J_E(x)(t_f(\varphi)) = t_f(\varphi)(x) = \varphi(f(x)) = (\varphi \circ f)(x)$ ; d'où $t&#95;{t_f} \circ J_E = J_F \circ f$.

</div>

## VII. Le théorème de dualité

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

Dans un DS, il faut écrire l'énoncé.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Thm (théorème de dualité)</span>

Soit $E$ un $K$-ev de dimension finie, de dimension $p$, et $\varphi_1,\dots,\varphi_p$ des formes linéaires sur $E$. Posons $\Phi : E \to K^p$, $x \mapsto (\varphi_1(x),\dots,\varphi_p(x))$. Alors : 1) $\Phi$ est linéaire ; 2) $\Phi$ est injective ssi $(\varphi_i - \varphi_p)$ est libre ; 3) c'est le théorème de caractérisation de l'indépendance linéaire de $p$ formes linéaires.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Lemme 1 (« bonne caractérisation du dual de $K^p$ ») : l'application $h : K^p \to (K^p)^&#42;$, $\lambda = (\lambda_1,\dots,\lambda_p) \mapsto h(\lambda)$ où $h(\lambda) : x \mapsto \sum&#95;{i=1}^p \lambda_i x_i$, est un isomorphisme : pour tout $\psi \in (K^p)^&#42;$, il existe un unique $\lambda \in K^p$ tel que $\psi = h(\lambda)$. $h$ est linéaire ; $h$ injective $\iff$ $h$ surjective ; si $h(\lambda) = 0$, alors $\forall x \in K^p$, $\sum&#95;{i=1}^p \lambda_i x_i = 0$ ; en prenant $x = e_i$ (base canonique de $K^p$), on obtient $\lambda_i = 0$.

Lemme 2 : soit $A$ un sev de $K^p$ avec $A \neq K^p$ ; alors il existe un hyperplan $H$ de $K^p$ contenant $A$ ; $\dim A \leq p-1$ ; $(e_i - e_p)&#95;&#123;i \in [[1,p-1]]&#125;$ base de $A$ (théorème de la base incomplète avec $e_p$) ; d'où $H = \mathrm{Vect}(e_1-e_p,\dots,e&#95;{p-1}-e_p)$.

Démonstration du théorème : 1) $\Phi \in \mathcal{L}(E,K^p)$ ; 2) il existe un hyperplan $H$ contenant $\mathrm{Im}&#92;&#44;\Phi$ (lemme 2) ; 3) pour tout $\psi \in (K^p)^&#42;$, $\psi$ non nulle sur $\mathrm{Im}&#92;&#44;\Phi$ $\iff$ il existe $\lambda = (\lambda_1,\dots,\lambda_p) \neq 0$ tel que … $\iff$ il existe $(\lambda_i - \lambda_p) \in K^p$ tel que $\sum&#95;{i=1}^p \lambda_i \varphi_i = 0$ $\iff$ $(\varphi_i - \varphi_p)$ est liée.

</div>


## VIII. Liste d'équivalents et d'implications en algèbre linéaire

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Cadre</span>

Soit $E$ un $K$-ev avec $\dim E = n$, $n \in \mathbb{N}&#42;$ ; $F$ un $K$-ev avec $\dim F = p$, $p \in \mathbb{N}&#42;$ ; $f \in \mathcal{L}(E,F)$ ; $(e_1,\dots,e_n)$ une base de $E$ ; $(f_1,\dots,f_p)$ une base de $F$. Alors :

- $f = 0 \iff \forall i \in [[1,n]]$, $f(e_i) = 0 \iff$ <span class="trnote" data-type="corrigé" data-page="007recto" data-note="lu « rg f = {0} » sur le scan">$\mathrm{rg}&#92;&#44; f = &#92;&#123;0&#92;&#125;$</span> ;
- $f$ injective $\iff \ker f = &#92;&#123;0&#92;&#125; \iff (x \neq 0 \Rightarrow f(x) \neq 0) \iff (f(e_1),\dots,f(e_n))$ libre ;
- $f$ surjective $\iff \mathrm{rg}&#92;&#44; f = p$ ;
- $((\varphi_i - \varphi_p))$ famille libre de $E^&#42;$ ($E$ $K$-ev quelconque) $\iff \Phi : E \to K^p$, $x \mapsto (\varphi_i(x) - \varphi_p(x))&#95;i$ est surjective ;
- pour $f \in \mathcal{L}(E)$ : $f$ nilpotente, $f^p = 0$ <span class="trnote" data-type="corrigé" data-page="007recto" data-note="« ⇒ » et non « ⇔ » sur le scan">$\Rightarrow$</span> $(x_0, f(x_0),\dots,f^{p-1}(x_0))$ libre ; $\impliedby$ $I - f$ inversible ; (si $f^q \neq 0$ et $p > n$, absurde).

</div>

<div class="trnote-bloc" data-type="illisible" data-page="007verso" data-note="page 007verso illisible ou quasi vierge (transparence du verso) — non transcrite"></div>


## IX. Exercices (TD 14/09/24)

<ol class="enonces">
<li>Soit $E$ un $K$-ev, et $A$, $B$, $C$ trois sev de $E$. A-t-on $A \cap (B+C) = A \cap B + A \cap C$ ?</li>
<li>$E$ $K$-ev de dimension finie, $f, g \in \mathcal{L}(E)$ ; on suppose $E = \mathrm{Im}&#92;&#44; f + \mathrm{Im}&#92;&#44; g = \ker f + \ker g$. Montrer que les sommes sont directes.</li>
<li>$E$ $\mathbb{R}$-ev, $a \in \mathbb{R}$, $u \in E$, $f \in \mathcal{L}(E)$, $f^3 = \mathrm{Id}$. Résoudre l'équation : $x + a f(x) = u$.</li>
<li>Soit $E$ un $\mathbb{R}$-ev de dimension $n$ ; soit $f \in \mathcal{L}(E)$ tel que $f^2 = -I$ ; montrer qu'il existe sur $E$ une structure de $\mathbb{C}$-ev telle que la restriction aux éléments réels redonne la structure initiale de $\mathbb{R}$-ev.</li>
<li>$E$ $K$-ev ; $f \in \mathcal{L}(E)$. Montrer que $\ker f = \ker f^2$ ssi $\mathrm{Im}&#92;&#44; f \cap \ker f = &#92;&#123;0&#92;&#125;$.</li>
<li>**(plus difficile)** (théorème de Helly). $E$ $\mathbb{R}$-ev de dimension finie $n$, et $r$ un entier tel que $r \geq n+2$.
1) Montrer que si $x_1,\dots,x_r$ sont des éléments de $E$, il existe $(\alpha_1,\dots,\alpha_r) \in \mathbb{R}^r$, les $\alpha_i$ étant non tous nuls, tels que $\sum&#95;{i=1}^r \alpha_i = 0$ et $\sum&#95;{i=1}^r \alpha_i x_i = 0$.
2) Soient $C_1,\dots,C_r$ des convexes de $E$ tels que l'intersection de $(r-1)$ quelconques d'entre eux soit non vide. Montrer que $\bigcap&#95;{i=1}^r C_i \neq \varnothing$.</li>
<li>Soit $E$ un $K$-ev de dimension $n$ ; $f \in \mathcal{L}(E)$. On suppose qu'il existe $x_0 \in E$ tel que $(f(x_0), f^2(x_0),\dots,f^n(x_0))$ soit libre.
1) Montrer que $f$ est bijective.
2) Soit $g \in \mathcal{L}(E)$ tel que $gf = fg$ ; montrer qu'il existe $b_0,\dots,b&#95;{n-1}$ tels que $g = \sum&#95;{k=0}^{n-1} b_k f^k$.</li>
<li>$E$ $K$-ev, $E_1$, $E_2$ deux sev de $E$. Montrer que $E_1 \cup E_2$ est un sev ssi l'un des deux espaces est inclus dans l'autre. En déduire que la réunion de deux sev strictement inclus dans $E$ est strictement incluse dans $E$.</li>
</ol>

<div class="trnote-bloc" data-type="illisible" data-page="008verso" data-note="page 008verso illisible ou quasi vierge (transparence du verso) — non transcrite"></div>


## X. Exercices d'algèbre linéaire

<ol class="enonces">
<li>Soit $E$ un $\mathbb{R}$-ev de dimension 2 ; $p \in \mathbb{N}$, $p \geq 2$ ; $f \in \mathcal{L}(E)$. On suppose que $f$ vérifie : il existe $x \in E$ tel que : 1) $f^p(x) = x$ ; 2) $(x, f(x), f^2(x),\dots,f^{p-1}(x))$ engendre $E$, et ces vecteurs sont 2 à 2 distincts.
1) Montrer que $f^p = I$.
2) Montrer que pour tout $q \in \mathbb{N}&#42;$ tel que $f^q = I$, alors $q$ est un multiple de $p$.</li>
<li>$E = \mathbb{C}&#95;n[X]$ ; $(x_1,\dots,x&#95;{n+1})$ des complexes 2 à 2 distincts. Pour tout $i \in [[1,n+1]]$, on pose $f&#95;{x_i} : P \mapsto P(x_i)$. Montrer que $(f&#95;{x_i})&#95;i$ est une base de $E^&#42;$.</li>
<li>$E$ $K$-ev de dimension $n$, $f \in \mathcal{L}(E)$, $f^n = 0$ et $f^{n-1} \neq 0$. $W$ sev de $E$, $W \neq &#92;&#123;0&#92;&#125;$, $W$ stable par $f$. Calculer $\dim(W \cap \ker f)$.</li>
<li>$f, g \in \mathcal{L}(E)$. Montrer que $f(\ker g \circ f) = \ker g \cap \mathrm{Im}&#92;&#44; f$.</li>
<li>$E$ $K$-ev de dimension $n \geq 1$ ; $F$ $K$-ev de dimension $p \geq 1$. Pour tout $(\varphi, x) \in E^&#42; \times F$, on définit $\varphi \otimes x : E \to F$, $z \mapsto (\varphi \otimes x)(z) = \varphi(z) \cdot x$. Soit $\mathcal{B} = (e_1,\dots,e_n)$ une base de $E$ ; $\mathcal{B}^&#42; = (e_1^&#42;,\dots,e_n^&#42;)$ la base duale de $\mathcal{B}$. Soit $\mathcal{C} = (f_1,\dots,f_p)$ une base de $F$. Montrer que $(e_j^&#42; \otimes f_i)&#95;&#123;(j,i) \in [[1,n]] \times [[1,p]]&#125;$ est une base de $\mathcal{L}(E,F)$.</li>
<li>Soient $f_1, f_2, \dots, f_n$ $n$ applications de $\mathbb{R}$ vers $\mathbb{R}$, linéairement indépendantes dans le $\mathbb{R}$-ev $\mathbb{R}^{\mathbb{R}}$. Montrer qu'il existe $(x_1,\dots,x_n) \in \mathbb{R}^n$ tel que $A = (f_i(x_j)) \in \mathrm{GL}&#95;n(\mathbb{R})$.</li>
</ol>

<div class="trnote-bloc" data-type="illisible" data-page="009verso" data-note="page 009verso illisible ou quasi vierge (transparence du verso) — non transcrite"></div>





<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Prop</span>

Soit $E$ un $K$-ev de dimension finie. <span class="trnote" data-type="corrigé" data-page="010verso" data-note="lu sur le scan : « si K' ssc de K avec K de dim finie sur K' »">Si $K'$ est un sous-corps de $K$ tel que $K$ soit de dimension finie sur $K'$</span> alors $E$ est un $K'$-ev de dimension finie et <span class="trnote" data-type="corrigé" data-page="010verso" data-note="formule lue sur le scan"> $\dim&#95;{K'} E = \dim&#95;{K'} K \cdot \dim_K E$</span>.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Lemme</span>

Soit $E$ un $K$-ev de dimension finie $n$. Alors $E \cong K^n$.

</div>







<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">n°13 Théorème fondamental</span>

Soit $E$ un ev, et $f_1,\dots,f_p \in E^&#42;$. <span class="trnote" data-type="inferé" data-page="012recto">Alors $\bigcap&#95;{i} \ker f_i = \big(\mathrm{Vect}(f_i - f_p)\big)^\circ$, $\forall \varphi \in \mathrm{Vect}(f_i - f_p)$.</span>

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

L'idée revient au fait que : $\mathrm{Vect}(\varphi_1,\dots,\varphi_p) = \mathrm{Vect}(\varphi_1 - \varphi_p)$ ($k \leq p$) et $(\varphi_i - \varphi_p)$ est libre.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

On commence par le cas où $(f_i - f_p)$ est libre.

1) Montrons qu'il existe $(c_i)&#95;&#123;i \in [[1,p]]&#125; \in E^p$ telle que $f_i(c_j) = \delta&#95;{ij}$. Considérons $\Phi : E \to K^p$, $x \mapsto (f_1(x),\dots,f_p(x))$ ; d'après le théorème (cas $(f_i - f_p)$ libre), $\forall i \in [[1,p]]$, il existe $c_i \in E$ tel que $\Phi(c_i) = e_i$ ; alors $(f_i(c_i) - f_p(c_i)) = 0$ pour $j \neq i$ et $= 1$ pour $j = i$ ; donc $\forall (i,j) \in [[1,p]]^2$, $f_i(c_j) = \delta&#95;{ij}$.

2) $E = \big(\bigcap&#95;{i<p} \ker(f_i - f_p)\big) \oplus \mathrm{Vect}(c_i - c_p)$. En effet, $\bigcap&#95;{i<p} \ker f_i \cap \mathrm{Vect}(c_i - c_p) = &#92;&#123;0&#92;&#125;$ : prenons $x = \sum \lambda_i (c_i - c_p)$ dans cette intersection ; alors $\forall i$, $f_i(x) = 0 = \sum_j \lambda_j f_i(c_j) = \lambda_i$, donc $x = 0$. De plus, pour $x \in E$ (analyse) : $x = \sum&#95;{i \leq p} \lambda_i c_i - \lambda_p c_p + n$ avec $n \in \bigcap \ker f_i$ ; d'où $f_j(x) = \lambda_j$, donc $x = \sum&#95;{j \leq p-1} f_j(x) c_j + f_p(x) c_p \in \mathrm{Vect}(c_i - c_p) + \bigcap \ker f_i$ (synthèse : soit $x = \sum&#95;{j \leq p-1} f_j(x)(c_j - c_p) + \dots \in \mathrm{Vect}(c_i - c_p) + \bigcap \ker f_i$).

3) Cas général : si $(f_i)&#95;i$ avec $f_i = 0$ pour un $i$ … on extrait une famille libre maximale $(f_j - f_p)&#95;&#123;j \in J&#125;$ ($J \subset I$, $k \leq p$) ; et $\forall j \notin J$, $f_j - f_p \in \mathrm{Vect}(f_i - f_p)&#95;&#123;i \in J&#125;$ ; $\bigcap&#95;{i \in I} \ker f_i = \bigcap&#95;{j \in J} \ker f_j$ ; on applique le résultat précédent à $f_j - f_p$.

</div>


<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration (suite)</span>

$\forall i \in [[1,p]]$, posons $h = f_i - \sum&#95;{j \neq i} f_j(c_j) f_i$ ; alors $h(c_i) = f_i(c_i) - \sum&#95;{j \neq i} f_j(c_j) f_i(c_i) = 0$ ; donc $h$ s'annule sur $\mathrm{Vect}(c_i - c_p)$ ; pour $x \in \bigcap \ker f_i$, $h(x) = \sum f_j(x) f_i(c_j) = 0$ ; pour $y \in E$, on écrit $y \to x + y$ avec $x \in \mathrm{Vect}(c_i - c_p)$, $y \in \bigcap \ker f_j$ <span class="trnote" data-type="illisible" data-page="012verso">…</span>

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">n°14 Application</span>

$E = \mathbb{C}&#95;n[X]$ (polynômes de degré $\leq n$). Pour tout $i \in [[1,n+1]]$ (avec $x_1,\dots,x&#95;{n+1}$ des complexes 2 à 2 distincts), on pose $f&#95;{x_i} : E \to \mathbb{C}$, $P \mapsto P(x_i)$.

La famille $(f&#95;{x_i})&#95;&#123;i \in [[1,n+1]]&#125;$ est libre.

Soit $\Omega = \mathrm{Vect}(f&#95;{x_i} - f&#95;{x&#95;{n+1}})$. Alors $\Omega^\circ = &#92;&#123;P \in \mathbb{C}&#95;n[X] &#124; \forall \varphi \in \Omega,\ \varphi(P) = 0&#92;&#125; = &#92;&#123;P \in E &#124; \forall i \in [[1,n]]$, $f&#95;{x_i}(P) = 0&#92;&#125;$. Si $P \in \Omega^\circ$ est un polynôme non nul de degré $\leq n$, alors $P$ admet $n+1$ racines, donc $P$ est nul : ainsi $\Omega^\circ = &#92;&#123;0&#92;&#125;$, donc $\Omega = E^&#42;$. D'où $(f&#95;{x_i} - f&#95;{x&#95;{n+1}})&#95;&#123;i \in [[1,n]]&#125;$ est une famille génératrice de $E^&#42;$, et $\dim E^&#42; = n+1$, d'où $\dim E = n+1$, et $(f&#95;{x_i} - f&#95;{x&#95;{n+1}})$ est une base de $E^&#42;$.

Matrice de Vandermonde :

$$
V(x_1,\dots,x_{n+1}) = \begin{pmatrix}
1 & x_1 & x_1^2 & \cdots & x_1^n \\
1 & x_2 & x_2^2 & \cdots & x_2^n \\
\vdots & \vdots & \vdots & & \vdots \\
1 & x_{n+1} & x_{n+1}^2 & \cdots & x_{n+1}^n
\end{pmatrix}
$$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

L'idée revient du fait qu'on a $n+1$ complexes $x_i$, 2 à 2 distincts, pour des polynômes de degré égal à $n$.

</div>


<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration (suite de n°14)</span>

Montrons que $V(x_1,\dots,x&#95;{n+1}) \in \mathrm{GL}&#95;{n+1}(\mathbb{C})$. On introduit $\Phi : \mathbb{C}&#95;n[X] \to \mathbb{C}^{n+1}$, $P \mapsto (f&#95;{x_1}(P),\dots,f&#95;{x&#95;{n+1}}(P)) = (P(x_1),\dots,P(x&#95;{n+1}))$. D'après le théorème de dualité, $\Phi$ est injective ; comme $\dim \mathbb{C}&#95;n[X] = \dim \mathbb{C}^{n+1}$, $\Phi$ est bijective : c'est un isomorphisme. Soit $\mathcal{B} = (1, X, \dots, X^n)$ la base monomiale de $\mathbb{C}&#95;n[X]$, et $\mathcal{B}' = (e_1,\dots,e&#95;{n+1})$ la base canonique de $\mathbb{C}^{n+1}$. Alors :

$$
\mathrm{Mat}(\mathcal{B},\mathcal{B}',\Phi) = \begin{pmatrix}
1 & x_1 & x_1^2 & \cdots & x_1^n \\
1 & x_2 & x_2^2 & \cdots & x_2^n \\
\vdots & \vdots & \vdots & & \vdots \\
1 & x_{n+1} & x_{n+1}^2 & \cdots & x_{n+1}^n
\end{pmatrix}
$$

qui est inversible.

</div>

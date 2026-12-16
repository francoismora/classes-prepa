---
layout: chapitre
title: "Polynômes à plusieurs indéterminées"
numero: 19
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Spé"
niveau_slug: "math-spe"
partie: "Analyse"
source: "Math/Math Spé/Analyse/19 Polynômes à plusieurs indéterminées"
pages: 4
---


## I. Généralités

Soit $A$ un anneau commutatif unitaire ; $n \geq 1$ ; pour <span class="trnote" data-type="inferé" data-page="001" data-note="« ℕⁿ » au scan (N à double barre), parfois lu « Aⁿ » ; ℕⁿ seul sens possible (longueur d'un multi-indice)">$\alpha = (\alpha_1,\dots,\alpha_n) \in \mathbb{N}^n$</span>, on définit la longueur de $\alpha$, notée $&#124;\alpha&#124; = \sum&#95;{i=1}^n \alpha_i$.

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Polynôme à n indéterminées</span>

On appelle **polynôme à $n$ indéterminées à coefficients dans $A$** toute famille $P = (a&#95;\alpha)&#95;{\alpha\in\mathbb{N}^n} \in A^{(\mathbb{N}^n)}$ ; on dit que la famille $(a&#95;\alpha)$ est **presque nulle**, c'est-à-dire que $a&#95;\alpha = 0$ sauf pour un nombre fini de $\alpha$.

On note $A[X_1\dots X_n]$ l'ensemble des polynômes à $n$ indéterminées à coefficients dans $A$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Opérations sur les polynômes</span>

Soient $P = (a&#95;\alpha)&#95;{\alpha\in\mathbb{N}^n}$ et $Q = (b&#95;\alpha)&#95;{\alpha\in\mathbb{N}^n}$. On définit :

$P + Q = (a&#95;\alpha + b&#95;\alpha)&#95;{\alpha\in\mathbb{N}^n}$

$P \cdot Q = (c&#95;\gamma)&#95;{\gamma\in\mathbb{N}^n}$ où $c&#95;\gamma = \sum&#95;{\alpha+\beta=\gamma} a&#95;\alpha b&#95;\beta$

et la famille $(c&#95;\gamma)$ est presque nulle.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Anneau des polynômes</span>

$A[X_1\dots X_n]$ est un anneau commutatif unitaire pour les deux lois de composition ; l'élément neutre multiplicatif est $1$ défini par $a_0 = 1$ et $a&#95;\alpha = 0$ pour tout $\alpha \neq 0$ (le neutre additif est $0 = (0&#95;\alpha)$).

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Plongement de A dans A[X_1…X_n]</span>

L'application $j : A \to A[X_1\dots X_n]$, $\lambda \mapsto j(\lambda) = (a&#95;\alpha)&#95;{\alpha\in\mathbb{N}^n}$ avec $a_0 = \lambda$ et $a&#95;\alpha = 0$ pour tout $\alpha \neq 0$, est une injection d'anneaux.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Conséquence</span>

$j(A)$ est un sous-anneau de $A[X_1\dots X_n]$. On dit par abus de langage que $A$ est un sous-anneau de $A[X_1\dots X_n]$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Cas où A est un corps</span>

Lorsque $A = K$ est un corps commutatif, $K[X_1\dots X_n]$ est un $K$-espace vectoriel pour les deux lois $+$ et $\cdot$ : $(\lambda, P) \mapsto \lambda \cdot P = j(\lambda) &#42; P$ ; c'est une $K$-algèbre pour ces lois.

</div>

## II. Écriture canonique d'un polynôme à n indéterminées

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Indéterminées</span>

$A[X_1\dots X_n]$ est l'anneau des polynômes en les indéterminées $X_1,\dots,X_n$. Pour $1 \leq i \leq n$ : $X_i = (a&#95;\alpha)&#95;{\alpha\in\mathbb{N}^n}$ où $a&#95;\alpha = 1$ si $\alpha = (0,\dots,0,1,0,\dots,0)$ (le $1$ en position $i$) et $a&#95;\alpha = 0$ sinon.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Puissance d'une indéterminée</span>

Pour $1 \leq i \leq n$ et $p \geq 1$ : $X_i^p = (a&#95;\alpha)&#95;{\alpha\in\mathbb{N}^n}$ avec $a&#95;\alpha = 1$ si $\alpha = (0,\dots,0,p,0,\dots,0)$ (le $p$ en position $i$) et $a&#95;\alpha = 0$ sinon.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Récurrence sur $p$. Pour $p = 1$ : ok. Hérédité $\Pi(p-1) \Rightarrow \Pi(p)$ : on écrit $X_i^p = X_i^{p-1} \cdot X_i = (c&#95;\gamma)&#95;{\gamma\in\mathbb{N}^n}$, avec $X_i^{p-1} = (a&#95;\alpha)&#95;{\alpha\in\mathbb{N}^n}$ où $a&#95;\alpha = 1$ si $\alpha = (0,\dots,0,p-1,0,\dots,0)$ et $a&#95;\alpha = 0$ sinon, et $X_i = (b&#95;\beta)&#95;{\beta\in\mathbb{N}^n}$ où $b&#95;\beta = 1$ si $\beta = (0,\dots,0,1,0,\dots,0)$ et $b&#95;\beta = 0$ sinon.

Donc $X_i^{p-1} \cdot X_i = (c&#95;\gamma)$ où $c&#95;\gamma = \sum&#95;{\alpha+\beta=\gamma} a&#95;\alpha b&#95;\beta$. Si $\gamma \neq (0,\dots,0,p,0,\dots,0)$, alors pour tout couple $(\alpha,\beta)$ tel que $\alpha+\beta=\gamma$, on a $\alpha \neq (0,\dots,0,p-1,0,\dots,0)$ ou $\beta \neq (0,\dots,0,1,0,\dots,0)$, donc $a&#95;\alpha b&#95;\beta = 0$ : ainsi $a&#95;\alpha b&#95;\beta \neq 0$ seulement si $\alpha = (0,\dots,0,p-1,0,\dots,0)$ et $\beta = (0,\dots,0,1,0,\dots,0)$. Donc la famille $(c&#95;\gamma)$ n'a qu'un seul élément non nul.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Produit de puissances de deux indéterminées</span>

$X_i^p X_j^q = (a&#95;\alpha)&#95;{\alpha\in\mathbb{N}^n}$ avec $a&#95;\alpha = 1$ si $\alpha = (0,\dots,0,p,\dots,0,q,\dots,0)$ (les $p$ et $q$ en positions $i$ et $j$) et $a&#95;\alpha = 0$ sinon.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Écriture canonique</span>

$X_1^{\alpha_1} \cdots X_n^{\alpha_n} = (a&#95;\beta)&#95;{\beta\in\mathbb{N}^n}$ où $a&#95;\beta = 1$ si $\beta = (\alpha_1,\dots,\alpha_n)$ et $a&#95;\beta = 0$ sinon.

On en déduit $P = \sum&#95;{\alpha\in\mathbb{N}^n} a&#95;\alpha \prod&#95;{i=1}^n X_i^{\alpha_i}$. Alors la famille $(X_i)&#95;{1 \leq i \leq n}$ est génératrice de la $K$-algèbre $K[X_1\dots X_n]$.

</div>

## III. Degré partiel, degré total d'un polynôme à n indéterminées

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Degré partiel</span>

Soit $P \in A[X_1\dots X_n]$ (avec $A$ anneau commutatif unitaire), $P = \sum&#95;{\alpha\in\mathbb{N}^n} a&#95;\alpha \prod&#95;{i=1}^n X_i^{\alpha_i} = P(X_1,\dots,X_n)$.

Pour $1 \leq k \leq n$, on appelle **degré partiel** de $P$ par rapport à $X_k$ (noté « / $X_k$ ») le degré de $P$ considéré comme un polynôme en l'indéterminée $X_k$. On note $\deg&#95;{X_k} P$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Degré partiel et opérations</span>

$\deg&#95;{X_k}(P+Q) \leq \max(\deg&#95;{X_k} P ; \deg&#95;{X_k} Q)$

$\deg&#95;{X_k}(P \cdot Q) \leq \deg&#95;{X_k} P + \deg&#95;{X_k} Q$ (égalité si $A$ est intègre)

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Degré total</span>

Soit $P = \sum&#95;{\alpha\in\mathbb{N}^n} a&#95;\alpha X^\alpha$ avec $X^\alpha = X_1^{\alpha_1} \cdots X_n^{\alpha_n}$.

Si $P = 0$ : $\deg P = -\infty$.

Si $P \neq 0$ : $\deg P = \sup&#92;&#123;&#124;\alpha&#124; \mid a&#95;\alpha \neq 0&#92;&#125;$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Degré total et opérations</span>

$\deg(P+Q) \leq \max(\deg P ; \deg Q)$

$\deg(P \cdot Q) \leq \deg P + \deg Q$ (égalité si $A$ est intègre)

</div>

## IV. Ordination d'un polynôme suivant une des indéterminées

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Écriture suivant une indéterminée</span>

Soit $P = \sum&#95;{\alpha\in\mathbb{N}^n} a&#95;\alpha X_1^{\alpha_1} \cdots X_n^{\alpha_n}$. Prenons $X_n$ comme indéterminée : $P = \sum&#95;{k\in J} P_k X_n^k$ avec $J \subset \mathbb{N}$ fini, où $P_k \in A[X_1\dots X&#95;{n-1}]$, c'est-à-dire $P \in (A[X_1\dots X&#95;{n-1}])[X_n]$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Isomorphisme d'anneaux</span>

L'application $\varphi : A[X_1\dots X_n] \to (A[X_1\dots X&#95;{n-1}])[X_n]$, $P = \sum&#95;{\alpha\in\mathbb{N}^n} a&#95;\alpha \prod&#95;{i=1}^n X_i^{\alpha_i} \mapsto \sum&#95;{k\in J} P_k X_n^k$, est un isomorphisme d'anneaux.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Conséquence</span>

Si $A$ est intègre, alors $A[X_1\dots X_n]$ est intègre.

</div>

## V. Fonction polynôme associée à un polynôme formel

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Fonction polynôme associée</span>

Soit $P = \sum&#95;{\alpha\in\mathbb{N}^n} a&#95;\alpha \prod&#95;{i=1}^n X_i^{\alpha_i} \in K[X_1\dots X_n]$, où $K$ est un corps commutatif. On définit $\widetilde{P} : K^n \to K$, $(x_1,\dots,x_n) \mapsto \sum&#95;{\alpha\in\mathbb{N}^n} a&#95;\alpha \prod&#95;{i=1}^n x_i^{\alpha_i}$. $\widetilde{P}$ est la **fonction polynôme associée** au polynôme (formel) $P$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

Si $K$ est un corps commutatif infini, alors $\varphi : K[X_1\dots X_n] \to (K^n)^{K^n}$, $P \mapsto \widetilde{P}$, est un morphisme injectif d'anneaux.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

Cela permet d'identifier un polynôme avec sa fonction polynôme associée.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

1) Si $K$ est un corps commutatif infini, le résultat est vrai pour $n = 1$.

2) $\Pi(n-1) \Rightarrow \Pi(n)$ : soit $P = \sum&#95;{\alpha\in\mathbb{N}^n} a&#95;\alpha \prod&#95;{i=1}^n X_i^{\alpha_i} = \sum&#95;{k\in J} P_k X_n^k$ avec $J \subset \mathbb{N}$ fini. Comme $\varphi$ est un morphisme d'anneaux, $\widetilde{P} \neq 0$ entraîne l'existence de $k_0$ tel que $\widetilde{P}&#95;{k_0} \neq 0$. D'après $\Pi(n-1)$, il existe $(x_1,\dots,x&#95;{n-1})$ tel que $\widetilde{P}&#95;{k_0}(x_1,\dots,x&#95;{n-1}) \neq 0$. Alors $\widetilde{P}(x_1,\dots,x_n) = \sum&#95;{\alpha\in\mathbb{N}^n} a&#95;\alpha \prod&#95;{i=1}^n x_i^{\alpha_i} = \sum&#95;{k\in J} \widetilde{P}&#95;k x_n^k$ avec $\widetilde{P}&#95;{k_0} \neq 0$. Conclusion : $\widetilde{P}(x_1,\dots,x&#95;{n-1},x_n) = \sum&#95;{k\in J} \widetilde{P}&#95;k x_n^k$ avec $\widetilde{P}&#95;{k_0} \neq 0$, donc $\widetilde{P} \neq 0$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Polynôme homogène</span>

Soit $P = (a&#95;\alpha)&#95;{\alpha\in\mathbb{N}^n} \in A[X_1\dots X_n]$ avec $P \neq 0$. On dit que $P$ est **homogène de degré $k$** si, pour tout $\alpha$ tel que $a&#95;\alpha \neq 0$, on a $&#124;\alpha&#124; = k$.

En particulier, si $k = 2$ : forme quadratique.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

<span class="trnote" data-type="illisible" data-page="002" data-note="passage au crayon, presque illisible sur le scan">Décomposition en somme de polynômes homogènes en les mêmes indéterminées ; les monômes forment la base canonique de $K[X_1\dots X_n]$.</span>

</div>

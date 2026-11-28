---
layout: chapitre
title: "Les déterminants"
numero: 4
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Spé"
niveau_slug: "math-spe"
partie: "Algèbre"
source: "Math/Math Spé/Algèbre/04 Les déterminants"
pages: 14
---

## I. Généralités sur les applications et les formes multilinéaires (ou $p$-linéaires)

*Formes $p$-linéaires symétriques, antisymétriques, alternées.*

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

Soient $(E_i)&#95;{1 \le i \le p}$ des $\mathbb{K}$-ev et $F$ un $\mathbb{K}$-ev. On dit que $f : \prod&#95;{i=1}^{p} E_i \to F$ est **multilinéaire** (ou **$p$-linéaire**) si :

$$
\forall i \in [\![1,p]\!],\ \forall (x_j)_{j \neq i} \in \prod_{j \neq i} E_j,\quad f(x_1,\ldots,x_{i-1},\cdot,x_{i+1},\ldots,x_p) \in \mathcal{L}(E_i,F)
$$

est linéaire.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Cas particuliers</span>

- $p = 1$ : $f$ est linéaire ;
- $p = 2$ : $f$ est **bilinéaire** (ou 2-linéaire) ;
- $p = 3$ : $f$ est **trilinéaire** ;
- $p$ quelconque, $F = \mathbb{K}$ et $E_1 = \cdots = E_p = E$ de dimension finie : $f$ est une **forme $p$-linéaire sur $E$**.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Si $f$ est $p$-linéaire sur $\prod&#95;{i=1}^{p} E_i$ à valeurs dans $F$, alors :

$$
\forall i,\ \forall (x_j)_{j \neq i} \in \prod_{j \neq i} E_j,\quad f(x_1,\ldots,x_{i-1},0,x_{i+1},\ldots,x_p) = 0.
$$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Preuve</span>

$f(x_1,\ldots,x&#95;{i-1},0,x&#95;{i+1},\ldots,x_p) = f(x_1,\ldots,x&#95;{i-1},0 \cdot x_i,x&#95;{i+1},\ldots,x_p) = 0 \cdot f(x_1,\ldots,x_p)$, et l'image de $0$ par une application linéaire est $0$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Notations</span>

$\mathcal{L}&#95;p(\prod&#95;{i=1}^{p} E_i, F)$ désigne l'ensemble des applications $p$-linéaires de $\prod&#95;{i=1}^{p} E_i$ dans $F$ ; si $F = \mathbb{K}$, on note $\mathcal{L}&#95;p(E)$ l'ensemble des **formes $p$-linéaires sur $E$**.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$\mathcal{L}&#95;p(\prod&#95;{i=1}^{p} E_i, F)$ est un sous-espace vectoriel de l'ensemble des applications de $\prod&#95;{i=1}^{p} E_i$ dans $F$ : pour $f, g$ $p$-linéaires et $\lambda \in \mathbb{K}$,

$$
(\lambda f + g)(x_1,\ldots,x_p) = \lambda f(x_1,\ldots,x_p) + g(x_1,\ldots,x_p).
$$

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

Soient $(E_i)&#95;{1 \le i \le p}$ des $\mathbb{K}$-ev de dimension finie, et pour tout $i$, $\mathcal{B}&#95;i = (e&#95;{i,j})&#95;j$ une base de $E_i$. Alors $\mathcal{L}&#95;p(\prod&#95;{i=1}^{p} E_i, \mathbb{K})$ est un $\mathbb{K}$-ev de dimension finie, et :

$$
\dim \mathcal{L}_p\Big(\prod_{i=1}^{p} E_i, \mathbb{K}\Big) = \prod_{i=1}^{p} \dim E_i.
$$

</div>


<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration (dimension de $\mathcal{L}&#95;p$)</span>

Soit $\mathcal{B}&#95;i = (e&#95;{i,j})&#95;j$ une base de $E_i$. Objectif : construire $\varphi \in \mathcal{L}&#95;p(\prod&#95;{i=1}^{p} E_i, \mathbb{K})$.

Si $\varphi \in \mathcal{L}&#95;p(\prod&#95;{i=1}^{p} E_i, \mathbb{K})$ et si, pour tout $i$, $x_i = \sum&#95;{j=1}^{n_i} \alpha&#95;{i,j} e&#95;{i,j}$, alors :

$$
\varphi(x_1,\ldots,x_p) = \varphi\Big(\sum_{j_1=1}^{n_1} \alpha_{1,j_1} e_{1,j_1},\ \ldots,\ \sum_{j_p=1}^{n_p} \alpha_{p,j_p} e_{p,j_p}\Big) = \sum_{j_1,\ldots,j_p} \prod_{i=1}^{p} \alpha_{i,j_i}\ \varphi(e_{1,j_1},\ldots,e_{p,j_p}).
$$

Idée : construire un isomorphisme $\Phi : \mathcal{L}&#95;p(\prod&#95;{i=1}^{p} E_i, \mathbb{K}) \to \mathbb{K}^{\prod&#95;{i=1}^{p} n_i}$ :

$$
\Phi(\varphi) = \Big(\varphi(e_{1,j_1},\ldots,e_{p,j_p})\Big)_{(j_1,\ldots,j_p) \in \prod_{i=1}^{p} [\![1,n_i]\!]}.
$$

Montrons que $\Phi$ est un isomorphisme. Linéarité : OK. Injectivité : si $\Phi(\varphi) = 0$, alors $\forall (j_1,\ldots,j_p)$, $\varphi(e&#95;{j_1},\ldots,e&#95;{j_p}) = 0$, donc $\varphi = 0$. Surjectivité : soit $(A_j)&#95;{j \in \prod&#95;{i=1}^{p} [&#92;&#33;[1,n_i]&#92;&#33;]} \in \mathbb{K}^{\prod&#95;{i=1}^{p} n_i}$, cherchons $\varphi$ telle que $\Phi(\varphi) = (A_j)&#95;j$ :

$$
\varphi(x_1,\ldots,x_p) = \sum_{j_1,\ldots,j_p} \prod_{i=1}^{p} \alpha_{i,j_i}\ A_{j_1,\ldots,j_p}.
$$

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

Soit $\varphi \in \mathcal{L}&#95;p(E)$. On dit que :

- $\varphi$ est **symétrique** si $\forall (x_1,\ldots,x_p) \in E^p$ et $\forall \sigma \in S_p$ : $\varphi(x&#95;{\sigma(1)},\ldots,x&#95;{\sigma(p)}) = \varphi(x_1,\ldots,x_p)$ ;
- $\varphi$ est **antisymétrique** si $\forall (x_1,\ldots,x_p) \in E^p$ et $\forall \sigma \in S_p$ : $\varphi(x&#95;{\sigma(1)},\ldots,x&#95;{\sigma(p)}) = \varepsilon(\sigma)&#92;&#44; \varphi(x_1,\ldots,x_p)$, où $\varepsilon(\sigma) = \pm 1$ est la signature de $\sigma$ ;
- $\varphi$ est **alternée** si $\forall (x_1,\ldots,x_p) \in E^p$, dès que $\exists i \neq j$ tel que $x_i = x_j$, alors $\varphi(x_1,\ldots,x_p) = 0$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Notation</span>

On note $\mathcal{A}&#95;p(E)$ l'ensemble des formes $p$-linéaires alternées sur $E$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$\mathcal{A}&#95;p(E)$ est un sous-espace vectoriel de $\mathcal{L}&#95;p(E)$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

**Relation entre les formes $p$-linéaires antisymétriques et alternées.**

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Si <span class="trnote" data-type="corrigé" data-page="2" data-note="scan p. 2 : l'hypothèse est φ ∈ A_p(E) (forme alternée), pas seulement φ ∈ L_p(E)">$\varphi \in \mathcal{A}&#95;p(E)$</span> et si $\sigma$ est une transposition de $S_p$, alors $\forall (x_1,\ldots,x_p) \in E^p$ :

$$
\varphi(x_{\sigma(1)},\ldots,x_{\sigma(p)}) = \varepsilon(\sigma)\, \varphi(x_1,\ldots,x_p).
$$

</div>


<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$\forall (i,j)$, si $x_i = x_j$ :

$$
\varphi(x_1,\ldots,x_i+x_j,\ldots,x_i+x_j,\ldots,x_p) = \varphi(\ldots,x_i,\ldots,x_i,\ldots) + \varphi(\ldots,x_i,\ldots,x_j,\ldots) + \varphi(\ldots,x_j,\ldots,x_i,\ldots) + \varphi(\ldots,x_j,\ldots,x_j,\ldots) = 0,
$$

d'où $\varphi(x_1,\ldots,x_i,\ldots,x_j,\ldots,x_p) = -\varphi(x_1,\ldots,x_j,\ldots,x_i,\ldots,x_p)$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Conséquence</span>

Si $\varphi \in \mathcal{L}&#95;p(E)$ est alternée, alors $\varphi$ est antisymétrique.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Preuve</span>

Soit $\sigma = \tau&#95;{i,j}$ une transposition de $S_p$. Alors :

$$
\varphi(x_1,\ldots,x_i,\ldots,x_j,\ldots,x_p) = \varepsilon(\tau_{i,j})\, \varphi(x_1,\ldots,x_j,\ldots,x_i,\ldots,x_p) = -\varphi(x_1,\ldots,x_j,\ldots,x_i,\ldots,x_p).
$$

Récurrence sur le nombre de transpositions : si $\sigma = \tau_1 \cdots \tau_k$, alors (à l'étape $k \to k+1$) :

$$
\varphi(x_{\sigma(1)},\ldots,x_{\sigma(p)}) = \varepsilon(\sigma)\, \varphi(x_1,\ldots,x_p).
$$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Si $\mathrm{car}(\mathbb{K}) \neq 2$ et $\varphi \in \mathcal{L}&#95;p(E)$, alors :

$$
\varphi \text{ antisymétrique} \iff \varphi \text{ alternée}.
$$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Preuve</span>

Soit $(x_1,\ldots,x_p) \in E^p$ avec $i \neq j$ et $x_i = x_j$. Alors :

$$
\varphi(x_1,\ldots,x,\ldots,x,\ldots,x_p) = -\varphi(x_1,\ldots,x,\ldots,x,\ldots,x_p),
$$

d'où $2&#92;&#44;\varphi(x_1,\ldots,x,\ldots,x,\ldots,x_p) = 0$, et comme $2 \neq 0$ dans $\mathbb{K}$ (car $\mathrm{car}(\mathbb{K}) \neq 2$), on obtient $\varphi(x_1,\ldots,x_p) = 0$.

</div>


<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

Soit $E$ un $\mathbb{K}$-ev de dimension $n$. Alors :

$$
\forall p > n,\quad \mathcal{A}_p(E) = \{0\},
$$

et

$$
\dim \mathcal{A}_n(E) = 1.
$$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Culture générale</span>

$\dim \mathcal{A}&#95;p(E) = \binom{n}{p} = C_n^p$ si $p \le n$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Soit $(e_1,\ldots,e_n)$ une base de $E$ et $(x_1,\ldots,x_p) \in E^p$, avec pour tout $i \in [&#92;&#33;1,p&#92;&#93;]$ : $x_i = \sum&#95;{j=1}^{n} \alpha&#95;{i,j} e_j$.

Rappel : si $\varphi \in \mathcal{A}&#95;p(E)$, alors :

$$
\varphi(x_1,\ldots,x_p) = \sum_{1 \le j_1,\ldots,j_p \le n} \prod_{i=1}^{p} \alpha_{i,j_i}\ \varphi(e_{j_1},\ldots,e_{j_p}).
$$

Dans l'écriture de cette somme ne persistent que les termes dont les $j_i$ sont deux à deux distincts (sinon $\varphi(e&#95;{j_1},\ldots,e&#95;{j_p}) = 0$), c'est-à-dire :

$$
\varphi(x_1,\ldots,x_p) = \sum_{1 \le j_1 < \cdots < j_p \le n} \sum_{\sigma \in S_p} \prod_{i=1}^{p} \alpha_{\sigma(i),j_i}\ \varphi(e_{j_{\sigma(1)}},\ldots,e_{j_{\sigma(p)}}).
$$

- Si $p > n$ : deux des indices $j_1,\ldots,j_p$ sont égaux, donc $\varphi(e&#95;{j_1},\ldots,e&#95;{j_p}) = 0$, d'où $\varphi = 0$.
- Si $p = n$ : pour tout $\sigma \in S_n$, $\varphi(e&#95;{\sigma(1)},\ldots,e&#95;{\sigma(n)}) = \varepsilon(\sigma)&#92;&#44; \varphi(e_1,\ldots,e_n)$, donc :

$$
\varphi(x_1,\ldots,x_n) = \sum_{\sigma \in S_n} \varepsilon(\sigma) \prod_{i=1}^{n} \alpha_{i,\sigma(i)}\ \varphi(e_1,\ldots,e_n) = \Delta(x_1,\ldots,x_n)\ \varphi(e_1,\ldots,e_n).
$$

On définit $\Delta : E^n \to \mathbb{K}$ par :

$$
\Delta(x_1,\ldots,x_n) = \sum_{\sigma \in S_n} \varepsilon(\sigma) \prod_{i=1}^{n} \alpha_{i,\sigma(i)}.
$$

D'où $\dim \mathcal{A}&#95;n(E) \le 1$ ; il reste à montrer que $\Delta \neq 0$, que $\Delta$ est $n$-linéaire et que $\Delta$ est alternée.

1) $\Delta(e_1,\ldots,e_n) = 1$ : comme $e_i = \sum&#95;{j=1}^{n} \delta&#95;{i,j} e_j$,

$$
\Delta(e_1,\ldots,e_n) = \sum_{\sigma \in S_n} \prod_{i=1}^{n} \delta_{i,\sigma(i)} = 1.
$$

2) $\Delta$ est multilinéaire : soient $x = (x_1,\ldots,x_i,\ldots,x_n)$ et $y = (x_1,\ldots,x&#95;{i-1},y_i,x&#95;{i+1},\ldots,x_n)$ ; alors $\Delta(\lambda x + \mu y) = \lambda \Delta(x) + \mu \Delta(y)$ par linéarité en chaque variable.

</div>


<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration (suite : $\Delta$ est alternée)</span>

Soit $(x_1,\ldots,x_n) \in E^n$ avec $i \neq j$ et $x_i = x_j$. Soit $\tau$ la transposition échangeant $i$ et $j$. L'application $\sigma \mapsto \sigma \circ \tau$ est une bijection de $S_n$ dans $S_n$ (c'est une involution), et $\varepsilon(\sigma \circ \tau) = -\varepsilon(\sigma)$. Donc :

$$
\Delta(x_1,\ldots,x_n) = \sum_{\sigma \in S_n} \varepsilon(\sigma \circ \tau) \prod_{k=1}^{n} \alpha_{\sigma \circ \tau(k),k} = -\sum_{\sigma \in S_n} \varepsilon(\sigma) \prod_{k=1}^{n} \alpha_{\sigma(k),k} = -\Delta(x_1,\ldots,x_n),
$$

d'où $\Delta(x_1,\ldots,x_n) = 0$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

<span class="trnote" data-type="illisible" data-page="5">Note de marge : « pour montrer que … si deux vecteurs … »</span>

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Conséquence</span>

Soit $E$ un $\mathbb{K}$-ev de dimension finie $n$ et $(e_1,\ldots,e_n)$ une base de $E$. Alors, pour tout $\alpha \in \mathbb{K}$, il existe une unique $\varphi \in \mathcal{A}&#95;n(E)$ telle que $\varphi(e_1,\ldots,e_n) = \alpha$ ; on a $\varphi = \alpha \Delta$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Soit $E$ un $\mathbb{K}$-ev. Si $(x_1,\ldots,x_n)$ est une famille liée de vecteurs de $E$, alors :

$$
\forall \varphi \in \mathcal{A}_n(E),\quad \varphi(x_1,\ldots,x_n) = 0.
$$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Preuve</span>

Si $x_i = \sum&#95;{j \neq i} \lambda_j x_j$, alors :

$$
\varphi(x_1,\ldots,x_i,\ldots,x_n) = \sum_{j \neq i} \lambda_j\, \varphi(x_1,\ldots,x_j,\ldots,x_j,\ldots,x_n) = 0.
$$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Soit $E$ un $\mathbb{K}$-ev de dimension $n$ et $(e_1,\ldots,e_p)$ une famille libre de $p$ vecteurs de $E$. Alors il existe une unique $\varphi \in \mathcal{A}&#95;p(E)$ telle que $\varphi(e_1,\ldots,e_p) = 1$.

</div>

## II. Déterminant d'un système de vecteurs, d'un endomorphisme

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

Soit $E$ un $\mathbb{K}$-ev de dimension $n$ et $(e_1,\ldots,e_n)$ une base de $E$. On appelle **déterminant** du système de vecteurs $x_1,\ldots,x_n \in E^n$, par rapport à une base $\mathcal{B} = (e_1,\ldots,e_n)$, la quantité $\Delta(x_1,\ldots,x_n)$.

**Notation** : avec $x_i = \sum&#95;{j=1}^{n} \alpha&#95;{i,j} e_j$,

$$
\det\nolimits_{\mathcal{B}}(x_1,\ldots,x_n) = \Delta(x_1,\ldots,x_n) = \sum_{\sigma \in S_n} \varepsilon(\sigma) \prod_{i=1}^{n} \alpha_{i,\sigma(i)}.
$$

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème (changement de base)</span>

Soit $E$ un $\mathbb{K}$-ev de dimension $n$, $\mathcal{B} = (e_1,\ldots,e_n)$ et $\mathcal{B}' = (e'&#95;1,\ldots,e'&#95;n)$ deux bases de $E$, et $(x_1,\ldots,x_n) \in E^n$. Alors <span class="trnote" data-type="inferé" data-page="5" data-note="formule de changement de base ; indices partiellement lisibles">$\det\nolimits&#95;{\mathcal{B}'}(x_1,\ldots,x_n) = \dfrac{\det\nolimits&#95;{\mathcal{B}}(x_1,\ldots,x_n)}{\det\nolimits&#95;{\mathcal{B}}(\mathcal{B}')}$</span>.

</div>


<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Les applications $(x_1,\ldots,x_n) \mapsto \det&#95;{\mathcal{B}}(x_1,\ldots,x_n)$ et $(x_1,\ldots,x_n) \mapsto \det&#95;{\mathcal{B}'}(x_1,\ldots,x_n)$ sont des éléments de $\mathcal{A}&#95;n(E)$ ; comme $\dim \mathcal{A}&#95;n(E) = 1$, il existe $\lambda \in \mathbb{K}$ tel que :

$$
\det\nolimits_{\mathcal{B}'}(x_1,\ldots,x_n) = \lambda\, \det\nolimits_{\mathcal{B}}(x_1,\ldots,x_n),
$$

et, en évaluant sur la base $\mathcal{B}'$ : $\lambda = 1 / \det&#95;{\mathcal{B}}(\mathcal{B}')$ (car $\det\nolimits&#95;{\mathcal{B}'}(e'&#95;1,\ldots,e'&#95;n) = 1$), d'où la formule annoncée. <span class="trnote" data-type="corrigé" data-page="6" data-note="scan p. 6 : les deux formes sont proportionnelles dans A_n(E) (dim 1), avec λ = 1/det_B(B′) ; elles ne coïncident pas sur B">…</span>

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Soit $E$ un $\mathbb{K}$-ev de dimension $n$ et $(x_1,\ldots,x_n) \in E^n$. Alors les trois assertions suivantes sont équivalentes :

1. $(x_1,\ldots,x_n)$ est une base de $E$ ;
2. pour toute base $\mathcal{B}$ de $E$, $\det\nolimits&#95;{\mathcal{B}}(x_1,\ldots,x_n) \neq 0$ ;
3. il existe une base $\mathcal{B}$ de $E$ telle que $\det\nolimits&#95;{\mathcal{B}}(x_1,\ldots,x_n) \neq 0$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

- $1) \Rightarrow 2)$ : soit $\mathcal{B} = (e_1,\ldots,e_n)$ une base de $E$ et $\mathcal{B}' = (x_1,\ldots,x_n)$. Alors <span class="trnote" data-type="corrigé" data-page="6" data-note="scan p. 6 : 1 = det_{B′}(x_1,…,x_n) = det_{B′}(B)·det_B(x_1,…,x_n), donc det_B(x_1,…,x_n) = 1/det_{B′}(B) ≠ 0 (et non « = 1 »)">$\det\nolimits&#95;{\mathcal{B}}(x_1,\ldots,x_n) = \dfrac{\det\nolimits&#95;{\mathcal{B}'}(x_1,\ldots,x_n)}{\det\nolimits&#95;{\mathcal{B}'}(\mathcal{B})} = \dfrac{1}{\det\nolimits&#95;{\mathcal{B}'}(\mathcal{B})} \neq 0$</span>.
- non $1) \Rightarrow$ non $3)$ : si $(x_1,\ldots,x_n)$ n'est pas une base de $E$, la famille est liée, donc pour toute base $\mathcal{B}$ de $E$, $\det\nolimits&#95;{\mathcal{B}}(x_1,\ldots,x_n) = 0$ ; d'où, pour tout $\varphi \in \mathcal{A}&#95;n(E)$, $\varphi(x_1,\ldots,x_n) = 0$.

</div>

### Déterminant d'un endomorphisme

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Soit $E$ un $\mathbb{K}$-ev de dimension $n$ et $f \in \mathcal{L}(E)$. On a $\dim \mathcal{A}&#95;n(E) = 1$ ; soit $\varphi \in \mathcal{A}&#95;n(E)$ non nulle. L'application

$$
\varphi_f : E^n \to \mathbb{K},\quad (x_1,\ldots,x_n) \mapsto \varphi_f(x_1,\ldots,x_n) = \varphi(f(x_1),\ldots,f(x_n))
$$

est un élément de $\mathcal{A}&#95;n(E)$ : il existe $\lambda_f \in \mathbb{K}$ tel que $\varphi_f = \lambda_f \varphi$. Si $\psi$ est une autre forme $n$-linéaire alternée non nulle, alors $\psi = \alpha \varphi$ avec $\alpha \in \mathbb{K}^&#42;$, d'où $\psi_f = (\alpha \varphi)&#95;f = \alpha \varphi_f = \alpha \lambda_f \varphi$ : le scalaire $\lambda_f$ ne dépend donc pas du choix de $\varphi$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition (et propriété)</span>

Soit $E$ un $\mathbb{K}$-ev de dimension $n$ et $f \in \mathcal{L}(E)$. On appelle **déterminant de $f$**, noté $\det f$, l'unique scalaire de $\mathbb{K}$ défini par :

$$
\forall \varphi \in \mathcal{A}_n(E),\ \varphi \neq 0,\ \forall (x_1,\ldots,x_n) \in E^n,\quad \varphi(f(x_1),\ldots,f(x_n)) = (\det f)\ \varphi(x_1,\ldots,x_n).
$$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Rappel</span>

Si $\mathcal{B} = (e_1,\ldots,e_n)$ est une base de $E$, alors $\det f = \det\nolimits&#95;{\mathcal{B}}(f(e_1),\ldots,f(e_n))$ : en prenant $\varphi = \Delta$, on a $\Delta(f(e_1),\ldots,f(e_n)) = (\det f)&#92;&#44; \Delta(e_1,\ldots,e_n) = \det f$.

</div>


<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Rappel</span>

<span class="trnote" data-type="inferé" data-page="7">Pour $f \in \mathcal{L}(E)$ (avec $\dim E = n$) et $\mathcal{B} = (e_1,\ldots,e_n)$ base de $E$ : $\Delta(f(x_1),\ldots,f(x_n)) = (\det f)&#92;&#44;\Delta(x_1,\ldots,x_n) = \Delta(f(e_1),\ldots,f(e_n)) = \det f$.</span>

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

Soit $E$ un $\mathbb{K}$-ev de dimension finie $n$, et $u, v \in \mathcal{L}(E)$. Alors :

1. $\det \mathrm{Id}&#95;E = 1$ ;
2. $\det(\lambda u) = \lambda^n \det u$ (avec $n = \dim E$) ;
3. $\det(u \circ v) = \det u \cdot \det v$ ;
4. $u \in GL(E) \iff \det u \neq 0$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

1) Pour tout $(x_1,\ldots,x_n) \in E^n$ et tout $\varphi \in \mathcal{A}&#95;n(E)$ non nul : $\varphi(\mathrm{Id}(x_1),\ldots,\mathrm{Id}(x_n)) = \det \mathrm{Id} \cdot \varphi(x_1,\ldots,x_n)$.

2) $\varphi(\lambda u(x_1),\ldots,\lambda u(x_n)) = \lambda^n \varphi(u(x_1),\ldots,u(x_n)) = \lambda^n \det u\ \varphi(x_1,\ldots,x_n)$, d'où $\det(\lambda u) = \lambda^n \det u$.

3) De même, $\varphi((u \circ v)(x_1),\ldots,(u \circ v)(x_n)) = \det(u \circ v)\ \varphi(x_1,\ldots,x_n) = \det u \cdot \det v\ \varphi(x_1,\ldots,x_n)$.

4) Si $u$ est inversible, $u \circ u^{-1} = \mathrm{Id}$, donc $\det u \cdot \det u^{-1} = 1$ : ainsi $\det u \neq 0$ et $\det u^{-1} = \dfrac{1}{\det u}$.

Réciproquement, $\Delta(u(e_1),\ldots,u(e_n)) = (\det u)&#92;&#44; \Delta(e_1,\ldots,e_n) = \det u$ ; si $\det u \neq 0$, alors $\Delta(u(e_1),\ldots,u(e_n)) \neq 0$, donc $(u(e_1),\ldots,u(e_n))$ est une famille libre de cardinal $n$, donc une base de $E$ ; or l'image d'une base par $u$ est une base, donc $u \in GL(E)$. <span class="trnote" data-type="corrigé" data-page="7" data-note="scan p. 7 : si det u ≠ 0, alors Δ(u(e_i)) ≠ 0, la famille (u(e_i)) est libre de cardinal n, donc une base de E, d'où u ∈ GL(E) (et non « si det u = 0 … liée … »)">…</span>

</div>

## III. Déterminant d'une matrice

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

Soit $E$ un $\mathbb{K}$-ev de dimension $n$, $\mathcal{B} = (e_1,\ldots,e_n)$ une base de $E$, et $M = (a&#95;{i,j}) \in \mathcal{M}&#95;n(\mathbb{K})$. Il existe un unique $f \in \mathcal{L}(E)$ tel que $M = \mathrm{Mat}&#95;{\mathcal{B},\mathcal{B}}(f)$ ; on pose :

$$
\det M := \det f.
$$

Explicitement, avec $f(e_i) = \sum&#95;{j=1}^{n} a&#95;{j,i} e_j$ :

$$
\det M = \Delta(f(e_1),\ldots,f(e_n)).
$$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Corollaire</span>

Pour $M = (a&#95;{i,j})&#95;{(i,j) \in [&#92;&#33;1,n&#92;&#93;]^2} \in \mathcal{M}&#95;n(\mathbb{K})$ :

$$
\det M = \sum_{\sigma \in S_n} \varepsilon(\sigma) \prod_{i=1}^{n} a_{i,\sigma(i)}.
$$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

Le déterminant de $M$ est égal au déterminant $\det f$ de l'endomorphisme de $E$, de dimension $n$, que $M$ peut représenter.

</div>


<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème (opérations)</span>

1. $\det I_n = 1$ ;
2. $\det(\lambda A) = \lambda^n \det A$ ;
3. $\det(AB) = \det A \cdot \det B$ ;
4. $A \in GL_n(\mathbb{K}) \iff \det A \neq 0$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

$$
\det A = \det {}^t\!A.
$$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Soit $B = {}^tA = (b&#95;{i,j})&#95;{(i,j) \in [&#92;&#33;1,n&#92;&#93;]^2}$ avec $b&#95;{i,j} = a&#95;{j,i}$. Alors :

$$
\det {}^tA = \sum_{\sigma \in S_n} \varepsilon(\sigma) \prod_{i=1}^{n} b_{i,\sigma(i)} = \sum_{\sigma \in S_n} \varepsilon(\sigma) \prod_{i=1}^{n} a_{\sigma(i),i} = \sum_{\sigma \in S_n} \varepsilon(\sigma^{-1}) \prod_{k=1}^{n} a_{\sigma^{-1}(k),k}.
$$

Or $\sigma \mapsto \sigma^{-1} : S_n \to S_n$ est une bijection, d'où :

$$
\det {}^tA = \sum_{\sigma \in S_n} \varepsilon(\sigma) \prod_{i=1}^{n} a_{i,\sigma(i)} = \det A.
$$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Corollaire</span>

$\det {}^tA = \det A$.

</div>

## IV. Méthodes de calcul de déterminant

### 1°) Déterminant d'une matrice triangulaire supérieure

Soit $M = (a&#95;{i,j}) \in \mathcal{M}&#95;n(\mathbb{K})$ ; il existe un unique $f \in \mathcal{L}(\mathbb{K}^n)$ tel que $\mathrm{Mat}(f, \mathcal{B}&#95;{can}, \mathcal{B}&#95;{can}) = M$, c'est-à-dire $\forall i,\ f(e_i) = \sum&#95;{j=1}^{n} a&#95;{j,i} e_j$.

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$$
\det f = \det M = \det(f(e_1),\ldots,f(e_n))
$$

(langage vectoriel : c'est le déterminant d'un système de vecteurs, calculé par rapport à la base canonique de $\mathbb{K}^n$). Comme $M$ est triangulaire supérieure, $f(e_1) = a&#95;{1,1} e_1$, donc :

$$
\det M = a_{1,1} \det(e_1, f(e_2),\ldots,f(e_n)),
$$

puis, avec $f(e_2) = a&#95;{1,2} e_1 + a&#95;{2,2} e_2$ :

$$
\det(e_1, f(e_2),\ldots,f(e_n)) = \det(e_1, a_{2,2} e_2 + a_{1,2} e_1, \ldots) = a_{2,2} \det(e_1, e_2, f(e_3),\ldots,f(e_n)),
$$

et par récurrence :

$$
\det M = \prod_{i=1}^{n} a_{i,i} \det(e_1,\ldots,e_n) = \prod_{i=1}^{n} a_{i,i}.
$$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Corollaire</span>

Si $M \in T_n(\mathbb{K})$ est triangulaire supérieure, alors $\det M = \prod&#95;{i=1}^{n} a&#95;{i,i}$.

</div>


<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

La formule $\det M = \prod&#95;{i=1}^{n} a&#95;{i,i}$ reste valable si $M \in T_n(\mathbb{K})$ est triangulaire inférieure. <span class="trnote" data-type="illisible" data-page="9">(mention en grisé, partiellement lisible)</span>

</div>

### 2°) Déterminants par blocs

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

Soit $M = \begin{pmatrix} A & C \\ 0 & B \end{pmatrix}$ avec $A \in \mathcal{M}&#95;p(\mathbb{K})$, $B \in \mathcal{M}&#95;q(\mathbb{K})$ et $p + q = n$. Alors :

$$
\det M = \det A \cdot \det B.
$$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Pour $X \in \mathcal{M}&#95;p(\mathbb{K})$ et $Y \in \mathcal{M}&#95;q(\mathbb{K})$, posons $\delta(X,Y) = \begin{pmatrix} X & D \\ 0 & Y \end{pmatrix}$. En prenant $Y$ fixée non nulle, l'application $\delta : \mathcal{M}&#95;p(\mathbb{K}) \to \mathbb{K}$, $X \mapsto \delta(X,Y)$ est une forme $p$-linéaire alternée des colonnes de $X$, donc il existe $\alpha_Y \in \mathbb{K}$ tel que :

$$
\forall X \in \mathcal{M}_p(\mathbb{K}),\quad \delta(X,Y) = \alpha_Y \det X,
$$

d'où $\delta(I_p, Y) = \alpha_Y$. De même, $Y \mapsto \delta(I_p, Y)$ est une forme $q$-linéaire alternée des lignes de $Y$, donc il existe $\alpha \in \mathbb{K}$ tel que $\delta(I_p, Y) = \alpha \det Y$. D'où $\delta(I_p, I_q) = \alpha = 1$, et :

$$
\delta(X,Y) = \delta(I_p,I_q) \det X \det Y = \det X \det Y.
$$

Ainsi $\det M = \det A \det B$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Corollaire</span>

Si $M = \begin{pmatrix} A_1 & & 0 \\ & \ddots & \\ 0 & & A_p \end{pmatrix}$ avec $A_i \in \mathcal{M}&#95;{n_i}(\mathbb{K})$ pour $i = 1,\ldots,p$ et $n_1 + \cdots + n_p = n$, alors :

$$
\det M = \prod_{i=1}^{p} \det A_i.
$$

</div>


### 3°) Développement par rapport à une ligne et une colonne

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

Soit $A = (a&#95;{i,j})&#95;{(i,j) \in [&#92;&#33;1,n&#92;&#93;]^2} \in \mathcal{M}&#95;n(\mathbb{K})$. On appelle **mineur** relatif à $a&#95;{i,j}$ le déterminant de la matrice d'ordre $n-1$ obtenue en supprimant la $i$-ème ligne et la $j$-ème colonne de $A$.

1. Le **cofacteur** relatif à $a&#95;{i,j}$ est $(-1)^{i+j} \times$ (mineur relatif à $a&#95;{i,j}$) ;
2. La **comatrice** de $A$ est $\mathrm{com}(A) = (A&#95;{i,j})$, où $A&#95;{i,j}$ est le cofacteur relatif à $a&#95;{i,j}$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème (développement par rapport à une ligne ou une colonne)</span>

Soit $A = (a&#95;{i,j}) \in \mathcal{M}&#95;n(\mathbb{K})$. Alors :

$$
\forall i \in [\!1,n\]],\quad \det A = \sum_{k=1}^{n} a_{i,k} A_{i,k} \quad \text{(développement par rapport à la ligne } i\text{)},
$$

$$
\forall j \in [\!1,n\]],\quad \det A = \sum_{i=1}^{n} a_{i,j} A_{i,j} \quad \text{(développement par rapport à la colonne } j\text{)}.
$$

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

Pour $A \in \mathcal{M}&#95;n(\mathbb{K})$ :

$$
A\, {}^t\mathrm{com}(A) = {}^t\mathrm{com}(A)\, A = (\det A)\, I_n.
$$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Soit $B = \mathrm{com}(A) = (A&#95;{i,j})$ où $A&#95;{i,j}$ est le cofacteur relatif à $a&#95;{i,j}$ ; alors ${}^tB = (A&#95;{j,i}) = (b&#95;{i,j})$ avec $b&#95;{i,j} = A&#95;{j,i}$. Soit $C = {}^tA&#92;&#44; B = (c&#95;{i,j})$ ; pour tout $(i,j) \in [&#92;&#33;1,n&#92;&#93;]^2$ :

$$
c_{i,j} = \sum_{k=1}^{n} a_{k,i} b_{k,j} = \sum_{k=1}^{n} a_{k,i} A_{j,k}.
$$

Lorsque $i = j$ : $c&#95;{i,i} = \sum&#95;{k=1}^{n} a&#95;{k,i} A&#95;{i,k} = \det A$ (développement par rapport à la colonne $i$). Si $i \neq j$ : $c&#95;{i,j} = 0$ (astuce : soit $P$ la matrice obtenue à partir de $A$ en remplaçant la $j$-ème ligne par la $i$-ème ligne ; alors $\det P = 0$, et en développant $\det P$ par rapport à la $j$-ème ligne : $\det P = \sum&#95;{k=1}^{n} a&#95;{i,k} A&#95;{j,k} = 0 = c&#95;{i,j}$). On fait de même pour ${}^t\mathrm{com}(A)&#92;&#44; A$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Corollaire</span>

Lorsque $\det A \neq 0$ :

$$
A^{-1} = \frac{1}{\det A}\, {}^t\mathrm{com}(A).
$$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

<span class="trnote" data-type="illisible" data-page="10" data-note="passage en grisé, partiellement lisible">C'est une formule inutile pour le calcul pratique. Plus généralement, si $A$ est une matrice à coefficients dans un anneau commutatif unitaire, alors $A$ est inversible dans $\mathcal{M}&#95;n(\mathcal{A})$ si et seulement si $\det A$ est un élément inversible de $\mathcal{A}$ ; en particulier $A \in GL_n(\mathbb{Z})$ si et seulement si $\det A = \pm 1$.</span>

</div>


## Exercices

<ol class="enonces">
<li> <span class="trnote" data-type="inferé" data-page="11">Calculer le déterminant</span> $$
\begin{vmatrix}
2 & -1 & 0 \\
-1 & 2 & -1 \\
0 & -1 & 2
\end{vmatrix}
$$ </li>
<li> Soient $A, B \in \mathcal{M}&#95;n(\mathbb{Z})$ telles que $\det A \wedge \det B = 1$. Montrer qu'il existe $U, V \in \mathcal{M}&#95;n(\mathbb{Z})$ telles que $AU + BV = I_n$. </li>
<li> Soit $f : \mathbb{N} \to \mathbb{N}$ telle que :
1) $\forall n \in \mathbb{N},\ f(f(n)) = n$ ;
2) $\forall n \in \mathbb{N},\ f(f(n+2)+2) = n$ ;
3) $f(0) = 1$. <span class="trnote" data-type="inferé" data-page="11">Déterminer $f$.</span> </li>
</ol>


<ol class="enonces" start="4">
<li> Soit $A = (a&#95;{i,j}) \in \mathcal{M}&#95;n(\mathbb{C})$. <span class="trnote" data-type="inferé" data-page="12" data-note="hypothèse partiellement lisible">On suppose que, pour tout $i$, &#124;a&#95;{i,i}&#124; > \sum&#95;{j \neq i} &#124;a&#95;{i,j}&#124;</span> (matrice à diagonale strictement dominante — théorème de la diagonale dominante). Montrer que si $A \notin GL_n(\mathbb{C})$, alors il existe $i$ tel que <span class="trnote" data-type="corrigé" data-page="12" data-note="scan p. 12 : la conclusion est « ∃i, |a_{i,i}| ≤ Σ_{j≠i} |a_{i,j}| » (≤ et non <), cohérent avec la contraposée de la dominance stricte">$&#124;a&#95;{i,i}&#124; \leq \sum&#95;{j \neq i} &#124;a&#95;{i,j}&#124;$</span>.</li>
<li> Soit $E$ un $\mathbb{K}$-ev de dimension $n$, $\sigma \in S_n$ et $(e_1,\ldots,e_n)$ une base de $E$. Soit $f \in \mathcal{L}(E)$ défini par $\forall i,\ f(e_i) = e&#95;{\sigma(i)}$ (automorphisme de permutation). Calculer $\det f$. </li>
</ol>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

Les endomorphismes de permutation, de matrice $\sum&#95;{i=1}^{n} E&#95;{\sigma(i),i}$ avec $\sigma \in S_n$, sont inversibles. <span class="trnote" data-type="illisible" data-page="12">et …</span>

</div>

### Calcul du déterminant de Vandermonde

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

Pour $(a_1,\ldots,a_n) \in \mathbb{K}^n$ :

$$
V(a_1,\ldots,a_n) = \begin{vmatrix}
a_1^0 & \cdots & a_n^0 \\
\vdots & & \vdots \\
a_1^{n-1} & \cdots & a_n^{n-1}
\end{vmatrix}.
$$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Calcul</span>

Soit $X \in \mathbb{K}$. En développant le déterminant par rapport à la dernière ligne :

$$
V(a_1,\ldots,a_n,X) = \sum_{k=0}^{n-1} \alpha_k X^k,
$$

où les $\alpha_k$ sont indépendants de $X$. D'où $\deg V \le n-1$ ; d'où il existe $\lambda \in \mathbb{K}$ tel que :

$$
V(a_1,\ldots,a_n,X) = \lambda (X - a_1) \cdots (X - a_n).
$$

D'où $\lambda = \alpha&#95;{n-1} = V(a_1,\ldots,a&#95;{n-1})$, et :

$$
V(a_1,\ldots,a_n,X) = V(a_1,\ldots,a_{n-1}) (X - a_1) \cdots (X - a_n),
$$

$$
V(a_1,\ldots,a_n) = V(a_1,\ldots,a_{n-1}) \prod_{i=1}^{n-1} (a_n - a_i).
$$

Par récurrence :

$$
V(a_1,\ldots,a_n) = \prod_{1 \le i < j \le n} (a_j - a_i).
$$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$$
V(a_1,\ldots,a_n) = \prod_{1 \le i < j \le n} (a_j - a_i).
$$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

Cette formule est encore valable lorsqu'il existe $(i,j)$ avec $i \neq j$ et $a_i = a_j$.

</div>


<div class="bloc demo" markdown="1">

<span class="bloc-titre">Preuve du cours (rang de la comatrice)</span>

Expression de la comatrice $\tilde A$ de $A$ : on a $A \tilde A = (\det A) I$.

1) si $\mathrm{rg}&#92;&#44; A = n$, alors $\mathrm{rg}&#92;&#44; \tilde A = n$ car $\tilde A$ est inversible ;
2) si $\mathrm{rg}&#92;&#44; A \le n - 2$, alors $\mathrm{rg}&#92;&#44; \tilde A = 0$ ;
3) si $\mathrm{rg}&#92;&#44; A = n - 1$ : $\det A = 0$ ; soient $f \neq 0$ et $g \neq 0$ telles que $f \circ g = 0$ ; alors $\mathrm{Im}&#92;&#44; g \subset \mathrm{Ker}&#92;&#44; f$ ; or $\mathrm{rg}&#92;&#44; f = n-1$ ; d'où $\dim \mathrm{Im}&#92;&#44; g \le 1$ ; or la matrice $A$ est de rang $n-1$, donc il existe <span class="trnote" data-type="inferé" data-page="13">une sous-matrice inversible d'ordre $n-1$</span> ; d'où $\mathrm{rg}&#92;&#44; \tilde A = 1$.

</div>

<ol class="enonces" start="6">
<li> Soient $(a_1,\ldots,a_n) \in \mathbb{R}^n$ avec $n \ge 1$, et $M = (m&#95;{i,j})$ la matrice définie par $m&#95;{i,j} = \sin(a_i + a_j)$. Calculer $\det M$. </li>
</ol>


<ol class="enonces" start="7">
<li> Soit $P \in GL_n(\mathbb{K})$. On définit $f : \mathcal{M}&#95;n(\mathbb{K}) \to \mathcal{M}&#95;n(\mathbb{K})$ par $f(X) = PX + XP$. Calculer $\mathrm{Tr}(f)$. </li>
</ol>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition (et propriété)</span>

Soit $E$ un $\mathbb{K}$-ev de dimension $n$ et $f \in \mathcal{L}(E)$. Alors il existe un unique scalaire, noté $\mathrm{Tr}(f)$ et appelé **trace de $f$**, tel que, pour toute base $\mathcal{B}$ de $E$ :

$$
\mathrm{Tr}(f) = \mathrm{Tr}(\mathrm{Mat}(f, \mathcal{B})).
$$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration (la trace est bien définie)</span>

Soient $\mathcal{B}$ et $\mathcal{B}'$ deux bases de $E$, $M = \mathrm{Mat}(f, \mathcal{B})$, $M' = \mathrm{Mat}(f, \mathcal{B}')$. Il existe $P \in GL_n(\mathbb{K})$ telle que $M' = P M P^{-1}$ ; d'où :

$$
\mathrm{Tr}(M') = \mathrm{Tr}(P M P^{-1}) = \mathrm{Tr}(P P^{-1} M) = \mathrm{Tr}(M).
$$

On note alors $\mathrm{Tr}(f) = \mathrm{Tr}(M)$.

</div>

<ol class="enonces" start="8">
<li> Soit $f : \mathcal{M}&#95;n(\mathbb{K}) \to \mathcal{M}&#95;n(\mathbb{K})$ définie par $f(M) = {}^tM$ (transposition). Calculer $\det f$. </li>
</ol>

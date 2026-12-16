---
layout: chapitre
title: "Systèmes différentiels linéaires"
numero: 16
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Spé"
niveau_slug: "math-spe"
partie: "Analyse"
source: "Math/Math Spé/Analyse/16 Systèmes différentiels linéaires"
pages: 16
---

## I. Généralités — théorème de Cauchy-Lipschitz linéaire

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Système différentiel linéaire du 1er ordre</span>

Soient $A : I \to M_n(\mathbb{K})$ et $B : I \to \mathbb{K}^n$ continues <span class="trnote" data-type="illisible" data-page="001" data-note="complément entre parenthèses, peu lisible sur le scan">(définies avec …)</span>.

On appelle **solution du système différentiel**
$$
\frac{dX}{dt} = A(t)X(t) + B(t)
$$
toute application $\varphi \in \mathcal{D}(I, \mathbb{K}^n)$ telle que $\forall t \in I$, $\varphi'(t) = A(t)\varphi(t) + B(t)$.

</div>

(1) système différentiel, du 1er ordre, linéaire.

**Problème de Cauchy** en $(t_0, X_0) \in I \times \mathbb{K}^n$ : on appelle problème de Cauchy associé à ce système la recherche d'une solution $\varphi$ telle que $\varphi(t_0) = X_0$ ; la relation $\varphi(t_0) = X_0$ est appelée « condition initiale ».

Résumé :
$$
\begin{cases}
\varphi'(t) = A(t)X(t) + B(t) \\
X(t_0) = X_0
\end{cases}
$$

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème de Cauchy-Lipschitz linéaire</span>

$A \in \mathcal{C}(I, M_n(\mathbb{K}))$, $B \in \mathcal{C}(I, \mathbb{K}^n)$ et $(t_0, X_0) \in I \times \mathbb{K}^n$. Alors il existe une application $\varphi \in \mathcal{D}(I, \mathbb{K}^n)$ et une seule telle que :

1) $\forall t \in I$, $\varphi'(t) = A(t)\varphi(t) + B(t)$ ;

2) $\varphi(t_0) = X_0$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration (lemme)</span>

$I = [a;b]$. Soit $X \in \mathcal{D}(I, \mathbb{K}^n)$ : $X$ vérifie 1) $\forall t$, $X'(t) = A(t)X(t) + B(t)$ et $X(t_0) = X_0$ $\iff$ $X(t) = X_0 + \int&#95;{t_0}^{t} (A(u)X(u) + B(u)) du$ $\iff$ $X$ est continue, $\int$ … $\iff$ $t \mapsto \int&#95;{t_0}^{t} (A(u)X(u) + B(u)) du \in \mathcal{C}^1$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration (suite et fin : point fixe)</span>

(dimension du théorème CLL) On se ramène à $I = [a;b]$.

Soit $E = \mathcal{C}([a;b], \mathbb{K}^n)$ muni de la norme uniforme $\lVert X\rVert&#95;\infty = \sup&#95;{t \in [a;b]} \lVert X(t)\rVert$, où $\lVert\cdot\rVert$ est une norme sur $\mathbb{K}^n$ ; $(E, \lVert\cdot\rVert&#95;\infty)$ est complet.

$\varphi : E \to E$, $X \mapsto \varphi(X)$ où $\varphi(X) : [a;b] \to \mathbb{K}^n$, $t \mapsto \varphi(X)(t) = X_0 + \int&#95;{t_0}^{t} (A(u)X(u) + B(u)) du$.

**Rappel** : si une partie est complète et $\varphi$ est contractante ($q \in ]0,1[$), alors $\varphi$ admet un point fixe unique.

Sur $M_n(\mathbb{K})$ : norme d'algèbre $\lVert A\rVert = \sup&#95;{\lVert X\rVert = 1} \lVert AX\rVert$.

Majorons :
$$
\lVert \varphi(X)(t) - \varphi(Y)(t)\rVert = \left\lVert \int_{t_0}^{t} A(u)(X(u)-Y(u)) du \right\rVert \leq \left| \int_{t_0}^{t} \lVert A(u)\rVert \lVert X(u)-Y(u)\rVert du \right|.
$$

Posons $\alpha = \sup&#95;{u \in [a;b]} \lVert A(u)\rVert$. Alors :

- $\lVert\varphi(X)(t) - \varphi(Y)(t)\rVert \leq \alpha \lVert X - Y\rVert&#95;\infty &#124;t - t_0&#124;$ ;

- par récurrence : $\lVert\varphi(X)(t) - \varphi(Y)(t)\rVert \leq \dfrac{\alpha^2}{2!} \lVert X - Y\rVert&#95;\infty &#124;t-t_0&#124;^2$, etc.

- récap : $\forall t \in [a;b]$, $\lVert\varphi(X)(t) - \varphi(Y)(t)\rVert \leq \dfrac{\alpha^n &#124;t-t_0&#124;^n}{n!} \lVert X - Y\rVert&#95;\infty$.

Donc $\exists q$, $\dfrac{(\alpha(b-a))^q}{q!} < 1$ : $\varphi^q$ est contractante.

</div>

## II. Étude des systèmes linéaires — méthode de variation de la constante

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Système homogène</span>

$\dfrac{dX}{dt} = A(t)X(t) + B(t)$ ; lorsque $B = 0$, le système est dit **homogène**.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Dimension de l'espace des solutions homogènes</span>

$A \in \mathcal{C}(I, M_n(\mathbb{K}))$ ; alors $S_H$, l'ensemble des $\varphi \in \mathcal{D}(I, \mathbb{K}^n)$ telles que $\forall t \in I$, $\varphi'(t) = A(t)\varphi(t)$, vérifie :

1) $S_H$ est un sous-espace vectoriel de $\mathcal{D}(I, \mathbb{K}^n)$ ;

2) $\dim S_H = n$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

1) $0 \in S_H$ (trivial).

2) Soit $t_0 \in I$ ; $\Psi&#95;{t_0} : S_H \to \mathbb{K}^n$, $X \mapsto X(t_0) = \Psi&#95;{t_0}(X)$. $\Psi&#95;{t_0}$ est linéaire : $\Psi&#95;{t_0}(\lambda X + \mu Y) = (\lambda X + \mu Y)(t_0) = \lambda X(t_0) + \mu Y(t_0) = \lambda\Psi&#95;{t_0}(X) + \mu\Psi&#95;{t_0}(Y)$.

Prenons $X_0 \in \mathbb{K}^n$ : $\exists! \varphi \in \mathcal{D}(I, \mathbb{K}^n)$ telle que $\forall t$, $\varphi'(t) = A(t)\varphi(t)$ et $\varphi(t_0) = X_0$ (Cauchy). Donc $\Psi&#95;{t_0}(\varphi) = X_0$ : $\Psi&#95;{t_0}$ est bijective.

</div>

## III. Étude des systèmes différentiels linéaires : cas où $A(t) = A$ est constante

1) Rappels sur $e^A$ :

- $e^A = \sum&#95;{k=0}^{+\infty} \frac{A^k}{k!}$ (série absolument convergente car il suffit de prendre $\lVert\cdot\rVert$ algébrique) ;

- $AB = BA \implies e^{A+B} = e^A e^B$.

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Continuité de l'exponentielle</span>

L'application $A \mapsto \exp A$, de $M_n(\mathbb{K})$ dans lui-même, est continue.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$\exp A = \sum&#95;{k \geq 0} \frac{A^k}{k!}$, série de fonctions de $A$. Soit $\lVert\cdot\rVert$ une norme d'algèbre sur $M_n(\mathbb{K})$ : $\lVert \frac{A^k}{k!}\rVert \leq \frac{\lVert A\rVert^k}{k!} \leq \frac{m^k}{k!}$ ; $\exists m \in \mathbb{R}$, $\forall k \in \mathbb{N}$, $\lVert A\rVert \leq m$ sur tout compact. Série de fonctions normalement convergente sur tout compact de $M_n(\mathbb{K})$ — il suffit de voir que $A \mapsto A^k$ est continue. Récurrence : bilinéarité du produit.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Dérivée de $t \mapsto e^{tA}$</span>

$\varphi : \mathbb{R} \to M_n(\mathbb{K})$, $t \mapsto e^{tA}$ est dérivable et $\varphi'(t) = A e^{tA} = e^{tA} A$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$e^{tA} = \sum&#95;{k \geq 0} \frac{t^k A^k}{k!}$, posons $u_k(t) = \frac{t^k A^k}{k!}$.

1) $\forall k$, $t \mapsto u_k(t) = \frac{t^k A^k}{k!}$ est $\mathcal{C}^1$ ;

2) $\exists t_0$, $\exists V$ voisinage de $t_0$ : $\forall t \in V$, $\lvert t\rvert \leq R$ et $\lVert u_k(t)\rVert \leq \frac{R^k \lVert A\rVert^k}{k!}$, série convergente ;

3) $\sum_k \lVert u_k'(t)\rVert$ converge normalement sur tout compact de $\mathbb{R}$ : $\lVert u_k'(t)\rVert = \frac{&#124;t&#124;^{k-1}\lVert A\rVert^k}{(k-1)!} \leq \frac{R^{k-1}\lVert A\rVert^k}{(k-1)!}$.

On peut dériver terme à terme la série :
$$
\varphi'(t) = \sum_{k \geq 1} \frac{k t^{k-1} A^k}{k!} = \sum_{p \geq 0} \frac{t^p A^{p+1}}{p!} = A e^{tA} = e^{tA}A.
$$

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Solutions de $X' = AX$</span>

1) $X' = AX$, $A \in M_n(\mathbb{K})$ : toutes les applications $t \mapsto X(t) = e^{tA}X_0$, où $X_0 \in \mathbb{K}^n$ est quelconque, sont solutions de $X' = AX$. <span class="trnote" data-type="corrigé" data-page="002" data-note="« t₀ ∈ R » et « avec la condition initiale X(t₀)=X₀ » retirés : absents du scan 002verso, et X(t)=e^{tA}X₀ n'a pas X(t₀)=X₀">…</span>

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$X$ solution de (1) $\iff$ $t \mapsto \varphi(t) = e^{-tA}X(t)$ … (analyse).

**Lemme** : $X : I \to \mathbb{K}^n$ dérivable, alors $t \mapsto e^{-tA}X(t)$ est dérivable de dérivée $e^{-tA}X'(t) - A e^{-tA}X(t)$.

Démonstration du lemme : $t \mapsto e^{tA}$ est dérivable, $t \mapsto X(t)$ est dérivable, produit de dérivables.

Démonstration du théorème : $\varphi'(t) = -A e^{-tA}X(t) + e^{-tA}X'(t) = 0$ ; $\varphi = $ cste sur $I$ ; alors $\exists! X_0$ tel que $\varphi(t) = X_0$, c'est-à-dire $\forall t \in I$, $X(t) = e^{tA}X_0$ et $X'(t) = A e^{tA}X_0 = AX(t)$.

Synthèse : $X(t) = e^{tA}X_0$, $X'(t) = Ae^{tA}X_0 = AX(t)$.

</div>

Cas particulier : $A \in M_n(\mathbb{K})$, $P_A$ scindé sur $\mathbb{K}$, $\mathrm{Sp} A = &#92;&#123;\lambda_i&#92;&#125;$ ; alors les solutions de $X' = AX$ sont :
$$
t \mapsto X(t) = e^{\lambda_i t}\sum_{k=0}^{m_i-1} \frac{t^k}{k!}(A - \lambda_i I)^k X_0.
$$

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$(A - \lambda_i I)^{m_i} = 0$. $A = (A - \lambda_i I) + \lambda_i I$ (les deux matrices commutent), donc $e^{tA} = e^{\lambda_i t} e^{t(A-\lambda_i I)}$. D'où $X(t) = e^{\lambda_i t}\sum&#95;{k=0}^{m_i-1} \frac{t^k}{k!}(A-\lambda_i I)^k X_0$.

</div>

Cas où $A$ est diagonalisable dans $M_n(\mathbb{K})$ : $P_A$ scindé, $A$ diagonalisable, $\mathrm{Sp}A = &#92;&#123;\lambda_1,\dots,\lambda_n&#92;&#125;$, $(v_1,\dots,v_n)$ base de vecteurs propres. Alors les applications $\varphi_k : t \mapsto e^{\lambda_k t} v_k$ vérifient <span class="trnote" data-type="corrigé" data-page="002" data-note="« le système se décompose : x_k′=λ_k x_k » supprimé : non écrit sur le scan 002verso (x_k non défini)">…</span> $\varphi_k'(t) = \lambda_k e^{\lambda_k t} v_k = A\varphi_k(t)$ : ce sont des solutions. $(\varphi_1,\dots,\varphi_n)$ est une base de $S_H$ (car $(\varphi_1(t_0),\dots,\varphi_n(t_0)) = (v_1,\dots,v_n)$ est une base de $\mathbb{K}^n$) ; donc toute solution de $X' = AX$ s'écrit $\sum_k c_k \varphi_k$.

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Caractérisation des familles libres de $S_H$</span>

$X'(t) = A(t)X(t)$ (système homogène), $A \in \mathcal{C}(I, M_n(\mathbb{K}))$. Soit $(x_1,\dots,x_p)$ p éléments de $S_H$ ; alors $(x_1,\dots,x_p)$ est libre $\iff$ $\exists t_0 \in I$ tel que $(x_1(t_0),\dots,x_p(t_0))$ soit libre dans $\mathbb{K}^n$. <span class="trnote" data-type="corrigé" data-page="003" data-note="scan 003recto : « (x₁,…,x_p) p éléments de S_H » (p, pas n)">…</span>

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

CN : soit $t_0$ quelconque, alors $(\Psi&#95;{t_0}(x_i))$ est libre dans $\mathbb{K}^n$.

CS : $\Psi&#95;{t_0}$ est un isomorphisme.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Système fondamental de solutions</span>

Toute base de $S_H$ est appelée **système fondamental de solutions** du système $X' = AX$. Si $(x_1,\dots,x_n)$ est une base, il existe $t_0$ tel que $(x_1(t_0),\dots,x_n(t_0))$ soit libre dans $\mathbb{K}^n$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Wronskien</span>

$X' = A(t)X$, $(x_1,\dots,x_n) \in \mathcal{D}(I, \mathbb{K}^n)^n$, $(e_i)$ base canonique de $\mathbb{K}^n$. On appelle **Wronskien** de $(x_1,\dots,x_n)$ l'application $W : I \to \mathbb{K}$, $t \mapsto W(t) = \det(x_1(t),\dots,x_n(t))$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Caractérisation par le Wronskien</span>

$(x_1,\dots,x_n)$ est une base de $S_H$ $\iff$ $W \not\equiv 0$.

</div>

Calcul du Wronskien :
$$
W'(t) = \sum_{i=1}^{n} \det(x_1(t),\dots,x_i'(t),\dots,x_n(t))
$$
(où $x_i'(t) = A(t)x_i(t)$).

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Lemme (trace)</span>

$E$ $\mathbb{K}$-espace vectoriel de dimension $n$, $f \in \mathcal{L}(E)$ ; alors $\forall (x_1,\dots,x_n) \in E^n$ :
$$
\sum_{i=1}^{n} \det(x_1,\dots,x_{i-1},f(x_i),x_{i+1},\dots,x_n) = \mathrm{tr}(f)\det(x_1,\dots,x_n).
$$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration du lemme</span>

$g : E^n \to \mathbb{K}$, $(x_1,\dots,x_n) \mapsto \sum&#95;{i=1}^{n} \det(x_1,\dots,f(x_i),\dots,x_n)$ est une forme $n$-linéaire alternée. Soit $i \neq j$ et $x_i = x_j$ : $g(x_1,\dots,x_n) = 0$ (déterminants à deux colonnes égales). Donc $\exists \lambda \in \mathbb{K}$ tel que $g(x_1,\dots,x_n) = \lambda \det(x_1,\dots,x_n)$. Soit $(e_i)$ une base de $E$, $f(e_i) = \sum_j a&#95;{ji} e_j$ : $g(e_1,\dots,e_n) = \sum_i \det(e_1,\dots,f(e_i),\dots,e_n) = \sum_i a&#95;{ii} = \mathrm{tr} f$. Donc $g = \mathrm{tr} f \cdot \det$.

</div>

Conséquence :
$$
W'(t) = \mathrm{tr}A(t)\,W(t) \quad\Longrightarrow\quad W(t) = \lambda\, e^{\int_{t_0}^{t} \mathrm{tr}A(u)\,du}.
$$

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Structure affine des solutions</span>

L'ensemble des solutions du système $X' = A(t)X(t) + B(t)$ est un sous-espace affine de $\mathcal{D}(I, \mathbb{K}^n)$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Décomposition sur une base mobile</span>

On donne $x_1,\dots,x_n : I \to \mathbb{K}^n$ continues sur $I$ et dérivables sur $I$ ; on suppose que $\forall t \in I$, $(x_1(t),\dots,x_n(t))$ est une base de $\mathbb{K}^n$. On donne $X : I \to \mathbb{K}^n$ continue sur $I$ (resp. dérivable). Alors $\exists! (\lambda_1,\dots,\lambda_n) \in (\mathcal{C}^0(I,\mathbb{K}))^n$ tel que $\forall t \in I$, $X(t) = \sum&#95;{k=1}^{n} \lambda_k(t) x_k(t)$ ; de plus, si $X$ est dérivable, les $\lambda_k$ sont dérivables.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Les $\lambda_i$ sont toutes déterminées de façon unique : pour $i$ de 1 à $n$, soit $(e_1,\dots,e_n)$ la base canonique de $\mathbb{K}^n$, $t \mapsto X(t) = \sum&#95;{i=1}^n \xi_i(t) e_i$ avec les $\xi_i$ continues sur $I$. $X(t) = \sum_k \omega&#95;{ik}(t) x_k(t)$ :
$$
\begin{pmatrix} \xi_1(t) \\ \vdots \\ \xi_n(t) \end{pmatrix}
= \underbrace{\Omega(t)}_{\in GL_n(\mathbb{K})}
\begin{pmatrix} \lambda_1(t) \\ \vdots \\ \lambda_n(t) \end{pmatrix}
$$
où $t \mapsto \Omega(t)$ est continue et $\Omega(t) \in GL_n(\mathbb{K})$. Alors
$$
\begin{pmatrix} \lambda_1(t) \\ \vdots \\ \lambda_n(t) \end{pmatrix}
= \frac{1}{\det\Omega(t)}\,\Omega^*(t)
\begin{pmatrix} \xi_1(t) \\ \vdots \\ \xi_n(t) \end{pmatrix}.
$$

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Variation de la constante</span>

Soit le système $X' = A(t)X(t) + B(t)$ ; soit $(x_1,\dots,x_n)$ un système fondamental de solutions du système homogène associé. Cherchons une solution particulière du système complet de la forme $t \mapsto X(t) = \sum&#95;{i=1}^{n} \lambda_i(t) x_i(t)$, où les $\lambda_i$ sont dérivables et vérifient $\sum&#95;{i} \lambda_i'(t) x_i(t) = B(t)$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Si $X$ est une solution particulière de l'équation complète, alors $\exists! (\lambda_1,\dots,\lambda_n) \in (\mathcal{C}^1(I,\mathbb{K}))^n$ tel que $\forall t \in I$, $X = \sum_i \lambda_i x_i$ ; $X' = \sum_i \lambda_i' x_i + \sum_i \lambda_i x_i' = \dots = AX + \sum_i \lambda_i' x_i$ ; donc c'est bon.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Conséquence</span>

La solution générale de $X' = AX + B$ s'écrit comme la somme de la solution générale du système homogène et d'une solution particulière du système complet.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque pratique (importante pour les exercices)</span>

$A \in M_n(\mathbb{R})$, $P_A$ non scindé sur $\mathbb{R}$, $A$ diagonalisable sur $\mathbb{C}$. Notons $\lambda_1,\dots,\lambda_r$ les $r$ valeurs propres réelles de $A$ et $\mu_j = \alpha_j + i\beta_j$ (pour $j$ de 1 à $s$) les valeurs propres complexes non réelles, avec $r + 2s = n$ ; $\overline{\mu_j} = \alpha_j - i\beta_j$. Notons $v_k$ un vecteur propre pour $\lambda_k$, $w_j$ (resp. $\overline{w_j}$) pour $\mu_j$ (resp. $\overline{\mu_j}$).

La solution générale (complexe) de $X' = AX$ est :
$$
t \mapsto X(t) = \sum_{k=1}^{r} a_k e^{\lambda_k t} v_k + \sum_{j=1}^{s} \left( b_j e^{\mu_j t} w_j + c_j e^{\overline{\mu_j}t} \overline{w_j} \right),
\quad (a_k), (b_j, c_j) \in \mathbb{C}.
$$

</div>

On veut la solution générale **réelle** : $\det&#95;{(e_i)}(v_1,\dots,v_r, w_1,\dots,w_s, \overline{w_1},\dots,\overline{w_s}) \neq 0$, donc $\det&#95;{(e_i)}(v_1,\dots,v_r, \mathrm{Re}&#92;&#44;w_1, \dots, \mathrm{Im}&#92;&#44;w_s) \neq 0$ ; alors
$$
\varphi_k : t \mapsto e^{\lambda_k t} v_k \ (k = 1..r), \qquad \psi_j : t \mapsto \mathrm{Re}(e^{\mu_j t} w_j), \qquad \omega_j : t \mapsto \mathrm{Im}(e^{\mu_j t} w_j)
$$
sont des solutions réelles, et $(\varphi_1,\dots,\varphi_r,\psi_1,\dots,\psi_s,\omega_1,\dots,\omega_s)$ est une base de $S_H$ réelle, car $\det(\varphi_1(t_0),\dots,\omega_s(t_0)) \neq 0$.

$$
X(t) = \sum_{k=1}^{r} a_k e^{\lambda_k t} v_k + \sum_{j=1}^{s} \bigl( b_j \psi_j(t) + c_j \omega_j(t) \bigr),
$$
avec
$$
b_j\psi_j(t) + c_j\omega_j(t) = \frac{b_j}{2}\left(e^{\mu_j t}w_j + e^{\overline{\mu_j}t}\overline{w_j}\right) + \frac{c_j}{2i}\left(e^{\mu_j t}w_j - e^{\overline{\mu_j}t}\overline{w_j}\right) = \frac{b_j - ic_j}{2} e^{\mu_j t} w_j + \frac{b_j + ic_j}{2} e^{\overline{\mu_j}t}\overline{w_j},
$$
d'où
$$
t \mapsto X(t) = \sum_{k=1}^{r} a_k e^{\lambda_k t} v_k + \mathrm{Re}\!\left( \sum_{j=1}^{s} (b_j - ic_j) e^{\mu_j t} w_j \right).
$$

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

$X' = AX$ avec
$$
A = \begin{pmatrix} -1 & 1 & 0 \\ 0 & -1 & 1 \\ 1 & 0 & -1 \end{pmatrix}.
$$

$P_A(\lambda) = (-1-\lambda)\bigl((-1-\lambda)^2\bigr) + 1 = 1 - (1+\lambda)^3 = -\lambda(3 + 3\lambda + \lambda^2) = -\lambda\left(\lambda + \frac{3+i\sqrt3}{2}\right)\left(\lambda + \frac{3-i\sqrt3}{2}\right)$. <span class="trnote" data-type="corrigé" data-page="004" data-note="« +1 » retiré à l'intérieur de la parenthèse : la chaîne doit donner 1−(1+λ)³ (cofacteur (−1−λ)³+1, scan 004recto)">…</span>

Vecteurs propres : pour $\lambda = 0$, $v_1 = (1,1,1)^T$ ; pour $\lambda = \frac{-3 \pm i\sqrt3}{2}$ :
$$
\begin{cases}
-1 + \frac{3+i\sqrt3}{2} x + y = 0 \\
-1 + \frac{3+i\sqrt3}{2} y + z = 0
\end{cases}
\iff
\begin{cases}
(1+i\sqrt3)x + 2y = 0 \\
(1+i\sqrt3)y + 2z = 0
\end{cases}
$$
d'où $v_3 = \left(1, -\frac{1+i\sqrt3}{2}, \frac{-1+i\sqrt3}{2}\right)^T$ et $v_2 = (2, -1+i\sqrt3, -1-i\sqrt3)^T$ <span class="trnote" data-type="corrigé" data-page="004" data-note="appariement v₂/λ₂ et v₃/λ₃ corrigé d'après la dernière ligne du scan 004recto : λ₂=(−3+i√3)/2 ↔ (2,−1+i√3,−1−i√3), λ₃ ↔ (2,−1−i√3,−1+i√3) ; signes ±i√3 du système vérifiés sur le scan">…</span>.

Donc $\lambda_1 = 0$, $\lambda_2 = \frac{-3+i\sqrt3}{2}$, $\lambda_3 = \frac{-3-i\sqrt3}{2}$, avec $v_1 = (1,1,1)^T$, et
$$
X(t) = a\,e^{0\cdot t}\begin{pmatrix}1\\1\\1\end{pmatrix} + b\,e^{\lambda_2 t}v_2 + c\,e^{\lambda_3 t}v_3.
$$

</div>

Solution réelle :
$$
t \mapsto X(t) = a\begin{pmatrix}1\\1\\1\end{pmatrix} + \mathrm{Re}\!\left( u\, e^{\frac{-3+i\sqrt3}{2}t}\begin{pmatrix}2\\-1+i\sqrt3\\1-i\sqrt3\end{pmatrix} \right),
\quad a \in \mathbb{R},\ u \in \mathbb{C}.
$$
<span class="trnote" data-type="corrigé" data-page="004" data-note="2ᵉ coordonnée du vecteur : −1+i√3 sur le scan 004verso (cohérent avec le développement ci-dessous) ; 3ᵉ coordonnée « 1−i√3 » laissée telle quelle">…</span>
En posant $u = u_1 + iv_1$ et $e^{\frac{-3+i\sqrt3}{2}t} = e^{-3t/2}\left(\cos\frac{\sqrt3&#92;&#44;t}{2} + i\sin\frac{\sqrt3&#92;&#44;t}{2}\right)$, on obtient
$$
X(t) = \begin{pmatrix}
a + 2e^{-3t/2}\left(u_1\cos\frac{\sqrt3 t}{2} - v_1\sin\frac{\sqrt3 t}{2}\right) \\
a - e^{-3t/2}\left(u_1\cos\frac{\sqrt3 t}{2} - v_1\sin\frac{\sqrt3 t}{2} + \sqrt3\,v_1\cos\frac{\sqrt3 t}{2} + \sqrt3\,u_1\sin\frac{\sqrt3 t}{2}\right) \\
\vdots
\end{pmatrix}.
$$
<span class="trnote" data-type="illisible" data-page="004" data-note="troisième composante de X(t) peu lisible sur le scan">…</span>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Solution particulière (formule explicite)</span>

$X' = AX + B$, $A \in \mathcal{C}(I, M_n(\mathbb{K}))$, $B \in \mathcal{C}(I, \mathbb{K}^n)$ ; alors une solution particulière du système complet est donnée par
$$
t \mapsto X(t) = e^{tA}\int_{t_0}^{t} e^{-uA}B(u)\,du.
$$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$X'(t) = A e^{tA}\int&#95;{t_0}^{t} e^{-uA}B(u)&#92;&#44;du + e^{tA}e^{-tA}B(t) = AX(t) + B(t)$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Conséquence</span>

La solution générale de $X' = AX + B$ est $t \mapsto e^{tA}X_0 + e^{tA}\int&#95;{t_0}^{t} e^{-uA}B(u)&#92;&#44;du$.

</div>

En particulier (problème de Cauchy) :
$$
X' = AX + B,\quad X(t_0) = X_0 \implies X(t) = e^{(t-t_0)A}\left(X_0 + \int_{t_0}^{t} e^{-(u-t_0)A}B(u)\,du\right).
$$
<span class="trnote" data-type="inferé" data-page="005" data-note="signe confirmé sur le scan 005recto : e^{(t₀−u)A} dans l'intégrale">…</span>

Étude d'un cas particulier : si $B(t) = e^{\alpha t}P(t)$ avec $P \in \mathbb{K}[X]$ scindé à coefficients dans $\mathbb{K}$, alors il existe une solution de la forme $t \mapsto e^{\alpha t}Q(t)$ avec $Q \in \mathbb{K}[X]$ <span class="trnote" data-type="inferé" data-page="005" data-note="scan 005recto : d°Q ≤ d°P + multiplicité de α comme racine de P (confirmé)">(avec une condition sur $\deg Q$ liée à $\deg P$ et à la multiplicité de $\alpha$ comme racine de l'équation caractéristique)</span>.

## IV. Équation linéaire différentielle d'ordre 2

Données : $a, b, c \in \mathcal{C}(I, \mathbb{K})$. On appelle **solution** de l'équation différentielle $y'' + a y' + b y = c$ toute application $y \in \mathcal{D}^2(I, \mathbb{K})$ telle que $\forall x \in I$ : $y''(x) + a(x)y'(x) + b(x)y(x) = c(x)$.

**Problème de Cauchy** en $(x_0, y_0, y_0') \in I \times \mathbb{K}^2$ : on appelle problème de Cauchy associé à cette équation toute solution $y$ de $y'' + ay' + by = c$ telle que
$$
\begin{cases}
y(x_0) = y_0 \\
y'(x_0) = y_0'
\end{cases}
$$
— les conditions initiales.

Système différentiel d'ordre 1 associé : on introduit $Y : x \mapsto \begin{pmatrix} y(x) \\ y'(x) \end{pmatrix}$ ; avec
$$
A(x) = \begin{pmatrix} 0 & 1 \\ -b(x) & -a(x) \end{pmatrix}, \qquad B(x) = \begin{pmatrix} 0 \\ c(x) \end{pmatrix},
$$
alors $Y'(x) = A(x)Y(x) + B(x)$ (2).

Lien entre les deux équations : $y'' + ay' + by = c$ (1) et $Y' = A(x)Y + B(x)$ (2) <span class="trnote" data-type="corrigé" data-page="005" data-note="numérotation corrigée d'après le scan 005recto : l'équation d'ordre 2 est (1), le système d'ordre 1 est (2)">…</span> — si $y \in \mathcal{D}^2(I,\mathbb{K})$ est solution de (1), alors $Y : x \mapsto \begin{pmatrix} y(x) \\ y'(x) \end{pmatrix} \in \mathcal{D}^1(I,\mathbb{K}^2)$ est solution de (2) ; réciproquement, si $Y = \begin{pmatrix} y_1 \\ y_2 \end{pmatrix}$ est solution de (2), alors $y = y_1$ (la 1ère composante de $Y$) est solution de $y'' + ay' + by = c$.

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Cauchy-Lipschitz linéaire pour une équation d'ordre 2</span>

$(a,b,c) \in \mathcal{C}(I,\mathbb{K})^3$, $(x_0, y_0, y_0') \in I \times \mathbb{K}^2$ ; alors il existe une seule application $y \in \mathcal{D}^2(I,\mathbb{K})$ telle que $y''(x) + a(x)y'(x) + b(x)y(x) = c(x)$ et $y(x_0) = y_0$, $y'(x_0) = y_0'$.

</div>

c'est-à-dire : le problème de Cauchy en $(x_0, y_0, y_0')$ associé à l'équation différentielle admet une solution unique sur $I$.

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

1) Unicité : supposons qu'il existe 2 solutions $y$ et $\tilde y$. Posons $Y = \begin{pmatrix} y \\ y' \end{pmatrix}$, $\tilde Y = \begin{pmatrix} \tilde y \\ \tilde y' \end{pmatrix}$. Alors $Y$ et $\tilde Y$ vérifient $Y' = AY + B$ et $Y(x_0) = \tilde Y(x_0) = \begin{pmatrix} y_0 \\ y_0' \end{pmatrix}$. Or, d'après le théorème CLL, $Y = \tilde Y$, donc $y = \tilde y$.

2) Existence : $Y' = AX + B$, $Y(x_0) = \begin{pmatrix} y_0 \\ y_0' \end{pmatrix}$ admet une solution du système ; alors $y$ est solution de l'équation différentielle d'ordre 2.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Dimension de l'espace des solutions homogènes</span>

L'ensemble des solutions de $y'' + ay' + by = 0$ est un $\mathbb{K}$-espace vectoriel de dimension 2.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Rappel</span>

Lorsque $c = 0$, l'ensemble des solutions est un sous-espace vectoriel de dimension 2 ; sinon c'est un sous-espace affine de dimension 2 <span class="trnote" data-type="inferé" data-page="005" data-note="scan 005verso : « lorsque le second membre [est nul], l'ens des sol est un ss-ev de dim 2 » ; la partie « sinon ss-espace affine » reste inférée">…</span>.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

1) stabilité par combinaisons linéaires : ok ;

2) $\forall x_0 \in I$, $\varphi&#95;{S_H} : S_H \to \mathbb{K}^2$, $y \mapsto \varphi(x_0) = \begin{pmatrix} y(x_0) \\ y'(x_0) \end{pmatrix}$ (linéaire) ;

problème de Cauchy associé : $\exists! y \in S_H$ telle que $y(x_0) = y_0$, $y'(x_0) = y_0'$ ;

3) $\dim = 2$ car bijectivité. L'ensemble des solutions de l'équation complète est : 1 solution particulière + les solutions de l'équation homogène.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Liberté et vecteurs de phase</span>

On donne $y_1, y_2$ solutions de cette équation sur $I$ ; posons $Y_1 : x \mapsto \begin{pmatrix} y_1(x) \\ y_1'(x) \end{pmatrix}$, $Y_2 : x \mapsto \begin{pmatrix} y_2(x) \\ y_2'(x) \end{pmatrix}$. Alors $(y_1, y_2)$ est libre dans $\mathcal{C}(I,\mathbb{K})$ $\iff$ $(Y_1, Y_2)$ est libre.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

CN : $\lambda_1 Y_1 + \lambda_2 Y_2 = 0 \implies \lambda_1 y_1 + \lambda_2 y_2 = 0$ et $\lambda_1 y_1' + \lambda_2 y_2' = 0$, alors $\lambda_1 = \lambda_2 = 0$, donc $(Y_1, Y_2)$ est libre.

CS : $\lambda_1 y_1 + \lambda_2 y_2 = 0 \implies \lambda_1 y_1' + \lambda_2 y_2' = 0$ ; on dérive : $\lambda_1 y_1'' + \lambda_2 y_2'' = 0$ ; donc $\lambda_1 = \lambda_2 = 0$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Wronskien de deux solutions</span>

Soit $E$ et $(y_1, y_2)$ deux solutions particulières. On appelle **Wronskien** de $(y_1, y_2)$ l'application $x \mapsto W(x) = \begin{vmatrix} y_1(x) & y_2(x) \\ y_1'(x) & y_2'(x) \end{vmatrix} = \det(Y_1, Y_2)$, où $(e_i)$ est la base canonique.

</div>

On retrouve ce qui a été fait dans le cas général : $Y'(x) = \Omega(x)Y(x)$ avec $\Omega(x) = \begin{pmatrix} 0 & 1 \\ -b(x) & -a(x) \end{pmatrix}$, c'est-à-dire $\Omega = A$.

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Variation de la constante (ordre 2)</span>

Soit $E$ et $(y_1, y_2)$ une base de $S_H$. Alors il existe une solution particulière de l'équation complète de la forme $x \mapsto \lambda_1(x) y_1(x) + \lambda_2(x) y_2(x)$, où
$$
\begin{cases}
\lambda_1' y_1 + \lambda_2' y_2 = 0 \\
\lambda_1' y_1' + \lambda_2' y_2' = c
\end{cases}
$$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$E$ : ok. On introduit le système d'ordre 1 associé. L'équation des solutions est un sous-espace vectoriel de dimension 2. Soit $(y_1, y_2)$ une base de $Y' = AY$. D'après le théorème de la variation de la constante pour $Y$ : cherchons $\lambda_1, \lambda_2 : I \to \mathbb{K}$ telles que $Y(x) = \lambda_1(x)Y_1(x) + \lambda_2(x)Y_2(x)$ où $\lambda_1'Y_1(x) + \lambda_2'Y_2(x) = 0$ (1) et $Y' = AY + B$, c'est-à-dire
$$
\begin{cases}
\lambda_1' y_1 + \lambda_2' y_2 = 0, \\
\lambda_1' y_1' + \lambda_2' y_2' = c.
\end{cases}
$$

</div>

Cas particulier : lorsque $c(x) = e^{\alpha x}P(x)$ avec $P \in \mathbb{K}[X]$, et $a, b$ constantes. Équation caractéristique associée : $P(\lambda) = X^2 + aX + b = 0$.

(1) le trinôme $P$ a 2 racines $\lambda_1 \neq \lambda_2$ dans $\mathbb{K}$ : la solution générale est $x \mapsto y(x) = \alpha e^{\lambda_1 x} + \beta e^{\lambda_2 x}$, $(\alpha, \beta) \in \mathbb{K}^2$ ;

(2) $\mathbb{K} = \mathbb{C}$ : $y(x) = \alpha e^{\lambda_1 x} + \beta e^{\lambda_2 x}$, $(\alpha,\beta) \in \mathbb{C}^2$ ;

(3) $\mathbb{K} = \mathbb{R}$ : si $\lambda_1, \lambda_2$ sont réelles, $y(x) = \alpha e^{\lambda_1 x} + \beta e^{\lambda_2 x}$, $(\alpha,\beta) \in \mathbb{R}^2$ ; si $\lambda_1 = u + iv$, $\lambda_2 = u - iv$ : $y(x) = e^{ux}(\alpha\cos vx + \beta\sin vx)$, $(\alpha,\beta) \in \mathbb{R}^2$ ;

(4) $P(\lambda) = 0$ admet une racine double $\lambda$ : la solution générale est $y(x) = e^{\lambda x}(\alpha x + \beta)$, $(\alpha,\beta) \in \mathbb{K}^2$ ;

(5) recherche d'une solution particulière (quand $c(t) = e^{\alpha t}P(t)$) : on cherche $y$ de la forme $e^{\alpha x}Q(x)$ où $\deg Q = \deg P$ si $\alpha$ n'est pas racine de l'équation caractéristique, $\deg Q = \deg P + 1$ ou $\deg Q = \deg P + 2$ sinon.

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

$y'' - 2y' + y = e^x$. Solution générale homogène : $y&#95;{yo} = e^x(\alpha x + \beta)$. On cherche une solution particulière $y(x) = \alpha x^2 e^x$ ; en reportant : $\alpha = \frac12$. Donc $y(x) = (\alpha x + \beta)e^x + \frac12 x^2 e^x$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Retour sur la solution générale de $y'' + ay' + by = c$</span>

$Y'(x) = AY$ avec $A = \begin{pmatrix} 0 & 1 \\ -b & -a \end{pmatrix}$ ; polynôme caractéristique $P_A(X) = X^2 + aX + b$, équation caractéristique associée à l'équation.

On résout $Y' = AY$ lorsque $A$ est diagonalisable sur $\mathbb{K}$ : $A = P&#92;&#44;\mathrm{diag}(\lambda_1,\lambda_2)&#92;&#44;P^{-1}$ ; alors
$$
Y(x) = \alpha e^{\lambda_1 x}\begin{pmatrix}1\\ \lambda_1\end{pmatrix} + \beta e^{\lambda_2 x}\begin{pmatrix}1\\ \lambda_2\end{pmatrix},
$$
d'où $y_0(x) = \alpha e^{\lambda_1 x} + \beta e^{\lambda_2 x}$.

(1) $\mathbb{K} = \mathbb{C}$, $\lambda_1 \neq \lambda_2$ : $y(x) = \alpha e^{\lambda_1 x} + \beta e^{\lambda_2 x}$, $(\alpha,\beta) \in \mathbb{C}^2$.

(2) $\mathbb{K} = \mathbb{R}$ : si $\lambda_1 \neq \lambda_2$ sont réelles, idem avec $(\alpha,\beta) \in \mathbb{R}^2$ ; si $\lambda_1 = u+iv$, $\lambda_2 = u-iv$ : solution générale $y(x) = \mathrm{Re}\bigl((\alpha + i\beta)e^{ux}e^{ivx}\bigr)$.

(3) $\lambda_1 = \lambda_2 = \lambda$, $A$ non diagonalisable (car sinon $A = P&#92;&#44;\mathrm{diag}(\lambda,\lambda)&#92;&#44;P^{-1} = \lambda I$, absurde). Par contre $A$ est trigonalisable :
$$
A = P\begin{pmatrix} \lambda & 1 \\ 0 & \lambda \end{pmatrix}P^{-1}.
$$
$Av = \lambda v \iff v = \begin{pmatrix}1\\ \lambda\end{pmatrix}$. On cherche $v$ tel que $(A-\lambda I)v = v_0$ avec $v_0 = \begin{pmatrix}1\\0\end{pmatrix}$ : $P = \begin{pmatrix} 1 & 0 \\ \lambda & 1 \end{pmatrix}$. Posons $Z = P^{-1}Y$, $Z = \begin{pmatrix} z_1 \\ z_2 \end{pmatrix}$ ; alors $Z' = \begin{pmatrix} \lambda & 1 \\ 0 & \lambda \end{pmatrix}Z$ et $Y = \begin{pmatrix} 1 & 0 \\ \lambda & 1 \end{pmatrix}Z$. Donc $z_2' = \lambda z_2$ et $z_1' = \lambda z_1 + z_2$ ; solution générale : $z_2(t) = \beta e^{\lambda t}$, $z_1(t) = (\alpha + \beta t)e^{\lambda t}$, d'où $y(t) = e^{\lambda t}(\alpha t + \beta)$.

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

$y'' + 5y = \cos 3x + 2\sin 5x$ — solution générale sur $\mathbb{R}$. Équation caractéristique : $X^2 + 5 = 0 \to \pm i\sqrt5$. Solutions homogènes : $x \mapsto y(x) = \alpha e^{i\sqrt5 x} + \beta e^{-i\sqrt5 x}$, $(\alpha,\beta) \in \mathbb{C}^2$ ; réelles : $y(x) = \alpha\cos\sqrt5 x + \beta\sin\sqrt5 x$.

On cherche une solution particulière $y(x) = A\cos 3x + B\sin 5x$ ; on trouve <span class="trnote" data-type="inferé" data-page="007" data-note="scan 007recto peu lisible ; A=−1/4 et B=−1/10 forcés par le calcul (confirmés)">$A = -\frac{1}{4}$, $B = -\frac{1}{10}$</span>.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Principe de superposition des solutions</span>

$y'' + ay' + by = \sum_i c_i$ ; si, pour tout $i$, $y_i$ est une solution particulière de $y'' + ay' + by = c_i$, alors $\sum_i \lambda_i y_i$ est une solution de $y'' + ay' + by = \sum_i \lambda_i c_i$.

</div>

## V. Quelques notions sur $E_n$ (hors programme)

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Équation linéaire d'ordre $n$</span>

$(a_1,\dots,a_n) \in \mathcal{C}(I,\mathbb{K})^n$, $b \in \mathcal{C}(I,\mathbb{K})$. On appelle solution de $E_n$ : $y^{(n)} + a_1 y^{(n-1)} + \dots + a_n y = b$ toute application $\varphi \in \mathcal{D}(I,\mathbb{K})$ telle que $\forall x \in I$ : $\varphi^{(n)}(x) + a_1(x)\varphi^{(n-1)}(x) + \dots + a_n(x)\varphi(x) = b(x)$.

</div>

Système d'ordre 1 associé à (1) : $x \mapsto Y(x) = \begin{pmatrix} y(x) \\ y'(x) \\ \vdots \\ y^{(n-1)}(x) \end{pmatrix}$, $Y'(x) = \begin{pmatrix} y'(x) \\ \vdots \\ y^{(n)}(x) \end{pmatrix}$, $B(x) = \begin{pmatrix} 0 \\ \vdots \\ 0 \\ b(x) \end{pmatrix}$ :
$$
Y'(x) = A(x)Y(x) + B(x) \quad (2)
$$
avec $A(x)$ matrice compagnon :
$$
A(x) = \begin{pmatrix}
0 & 1 & 0 & \dots & 0 \\
0 & 0 & 1 & \dots & 0 \\
\vdots & & & \ddots & \vdots \\
0 & 0 & \dots & 0 & 1 \\
-a_n(x) & -a_{n-1}(x) & \dots & -a_2(x) & -a_1(x)
\end{pmatrix}.
$$

Lien entre (1) et (2) : si $y$ est solution de (1), alors $Y$ est solution de (2) ; si $Y = (y_0,\dots,y&#95;{n-1})^T$ est solution de (2), alors $y_0$ est solution de (1).

**Problème de Cauchy** en $(x_0, y_0, \dots, y_0^{(n-1)}) \in I \times \mathbb{K}^n$ : toute solution de (1) telle que $y(x_0) = y_0$, …, $y^{(n-1)}(x_0) = y_0^{(n-1)}$.

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Cauchy-Lipschitz d'ordre $n$</span>

$(a_1,\dots,a_n,b) \in \mathcal{C}(I,\mathbb{K})^{n+1}$, $(x_0,y_0,\dots,y_0^{(n-1)}) \in I\times\mathbb{K}^n$ ; alors il existe une unique application $\varphi \in \mathcal{D}^n(I,\mathbb{K})$ telle que $\varphi^{(n)} + a_1\varphi^{(n-1)} + \dots + a_n\varphi = b$ et $\varphi^{(k)}(x_0) = y_0^{(k)}$ pour tout $k$ de 0 à $n-1$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Conséquence</span>

L'ensemble des solutions de $E_n$ avec second membre nul est un $\mathbb{K}$-espace vectoriel de dimension $n$.

</div>

Cas particulier : $b = 0$, $a_1,\dots,a_n$ constantes. On introduit $P(X) = X^n + a_1 X^{n-1} + \dots + a_n$, l'équation caractéristique. On suppose $P$ scindé sur $\mathbb{K}$ : $\lambda_1,\dots,\lambda_p$ racines distinctes de $P$, de multiplicités $\alpha_1,\dots,\alpha_p$. Alors la solution générale de $E_n$ ($\mathbb{K}$) est
$$
x \mapsto y(x) = \sum_{i=1}^{p} e^{\lambda_i x} P_i(x)
$$
où $\forall i$, $P_i \in \mathbb{K}[X]$ avec $\deg P_i \leq \alpha_i - 1$.

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration du théorème (cas particulier)</span>

(1) Rappel du TD : $E$ $\mathbb{K}$-ev, $u \in \mathcal{L}(E)$ (dim $E$ finie) ; $\lambda_1 \neq \dots \neq \lambda_p$ des éléments de $\mathbb{K}$ ; $P(X) = (X-\lambda_1)^{\alpha_1}\dots(X-\lambda_p)^{\alpha_p}$, $P = \prod_i P_i$ ; alors $\ker P(u) = \bigoplus_i \ker P_i(u)$.

(2) Par récurrence, si $y$ est solution de $E$ alors $y \in \mathcal{C}^\infty(I,\mathbb{K})$.

(3) $E = \mathcal{C}^\infty(\mathbb{R},\mathbb{K})$ ; $u : E \to E$, $f \mapsto u(f) = f' - \lambda f$ ; $P(u) = (u-\lambda_i)^{\alpha_i}$.

(4) Si $f$ est solution de (1), alors $\forall i$, $P(u)f = 0$ ; $\ker P(u) \subset \bigoplus_i \ker P_i(u)$ ; $f$ solution de (1) $\iff P(u)f = 0 \iff P_i(u)f = 0$ ; alors $f = \sum_i f_i$ avec $f_i \in \ker P_i(u)$, c'est-à-dire $\forall i$ : $(u-\lambda_i)^{\alpha_i}(f_i) = 0$.

(5) Lemme technique : $(u-\lambda)^m(f) = e^{\lambda x}u^m(e^{-\lambda x}f)$, $\forall f \in E$, $\forall m \in \mathbb{N}&#42;$. Démonstration par récurrence : $m = 1$ : $(u-\lambda)(f) = e^{\lambda x}u(e^{-\lambda x}f)$ …

(6) Conclusion : $f = \sum_i e^{\lambda_i x}Q_i$, avec $(u-\lambda_i)^{\alpha_i}(f_i) = 0$, c'est-à-dire $f_i = e^{\lambda_i x}Q_i$ avec $\deg Q_i \leq \alpha_i - 1$.

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple : équation d'Euler (d'ordre 2)</span>

$x^2 y'' + a x y' + b y = 0$, $(a,b) \in \mathbb{K}^2$, $x \neq 0$ <span class="trnote" data-type="corrigé" data-page="008" data-note="scan 008recto : « x²y″ + a x y′ + b y = 0, (a,b) ∈ K² » (pas de a devant x²y″ ni de a′)">…</span>. Changement de variable $x = \varphi(t) = e^t$ ($t = \ln x$), difféomorphisme de $\mathbb{R}&#42;$ sur $\mathbb{R}$ : $t \mapsto Y(t) = y(\varphi(t)) = y(x)$ ; $Y'(t) = x y'(x)$ ; $Y''(t) = x^2 y''(x) + x y'(x)$. Donc $x^2 y'' + a x y' + b y(x) = Y''(t) + (a-1)Y'(t) + bY(t) = 0$ : équation à coefficients constants.

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple : équation de Bernoulli</span>

$a(x)y' + b(x)y^{\alpha} = c(x)y$, avec $a,b,c \in \mathcal{C}(I,\mathbb{R})$. Recherche d'une solution non nulle : on pose $z = \frac{1}{y^{\alpha-1}}$ ; alors $a(x)\frac{y'}{y^\alpha} + b(x) = \frac{c(x)}{y^{\alpha-1}}$, ce qui ramène à une équation différentielle linéaire d'ordre 1 en $z$.

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple : système $X' = AX$ avec $A$ antisymétrique</span>

$A \in M_3(\mathbb{R})$ antisymétrique, $X$ solution de $X' = AX$. Montrons que l'arc paramétré $t \mapsto X(t)$ est plan. $\det A = 0$ (car $A$ est antisymétrique de taille 3) ; il existe $L \neq 0$ telle que ${}^tL A = 0$ ; alors ${}^tL X' = {}^tL AX = 0$, donc ${}^tL X = $ cste : $l_1 x + l_2 y + l_3 z = $ cste. Donc la courbe est plane.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Méthode : intégration d'une équation différentielle linéaire d'ordre 2 lorsqu'on connaît une solution $y_1$ de l'équation homogène ne s'annulant pas sur $I$</span>

$y'' + a y' + b y = c$ (1) ; $y_1'' + a y_1' + b y_1 = 0$ (2). On pose $y = y_1 z$ ; alors $y' = y_1' z + y_1 z'$ et $y'' = y_1'' z + 2 y_1' z' + y_1 z''$. En reportant dans (1) et en utilisant (2) : $y_1 z'' + (2y_1' + a y_1) z' = c$. On pose $z' = Z$ : équation linéaire d'ordre 1 en $Z$ :
$$
Z' + \left(\frac{2y_1'}{y_1} + a\right) Z = \frac{c}{y_1}.
$$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Zéros d'une solution non nulle</span>

Soit $y$ une solution non nulle sur $I$ de $y'' + ay' + by = 0$, $(a,b) \in \mathcal{C}(I,\mathbb{K})^2$. Alors les zéros de $y$ n'ont pas de point d'accumulation <span class="trnote" data-type="inferé" data-page="008" data-note="scan 008verso : « y⁻¹({0}) n'a pas de point d'accumulation » (formulation confirmée)">…</span> (les zéros de $y$ sont isolés, et ce sont des racines simples).

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Soit $A = &#92;&#123;x \in I : y(x) = 0&#92;&#125;$ ; $A$ est fermé dans $I$. Soit $\omega$ un point d'accumulation de $A$ : $\omega \in A$ car $A$ est fermé, donc $y(\omega) = 0$. Il existe $(\omega_n) \subset A$ avec $\omega_n \to \omega$ et $\omega_n \neq \omega$ ; alors $y'(\omega) = \lim_n \frac{y(\omega_n) - y(\omega)}{\omega_n - \omega} = 0$. D'après le théorème CLL, on en déduit que $y = 0$ sur $I$ — contradiction.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Conséquence</span>

Pour $y'' + ay' + by = 0$ avec $y \neq 0$, on peut séparer les racines (les zéros de $y$ sont simples et isolés).

</div>

## VI. Exercices

<ol class="enonces">
<li>4ème exercice : $A = \begin{pmatrix}1&1&1\\1&-1&-1\\1&1&-1\end{pmatrix}$ (résolution de $X' = AX$)</li>
<li>$\sin x \cdot y' = 2\cos x \cdot y$ : trouver une base des solutions définies sur chaque intervalle $I_k = ]k\pi,(k+1)\pi[$, pour $k$ parmi $-2,-1,0,1$ (raccordement).</li>
<li>$(x^2-1)y' - 4xy = 0$ sur $I_0 = ]-\infty,-1[$, $I_1 = ]-1,1[$, $I_2 = ]1,+\infty[$.</li>
<li>Système linéaire : $x' = 3x + y + z$, $y' = x - 3y + z$, $z' = x + y - 3z$.</li>
</ol>

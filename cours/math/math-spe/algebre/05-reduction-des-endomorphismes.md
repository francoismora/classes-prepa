---
layout: chapitre
title: "Réduction des endomorphismes"
numero: 5
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Spé"
niveau_slug: "math-spe"
partie: "Algèbre"
source: "Math/Math Spé/Algèbre/05 Réduction des endomorphismes"
pages: 40
---

## I. Généralités : valeurs propres, vecteurs propres, exemples

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (valeur propre)</span>

Soit $E$ un $K$-ev, $u \in L(E)$. On dit que $\lambda \in K$ est **valeur propre** de $u$ si $u - \lambda \mathrm{Id}$ est non injectif.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

1) $\lambda$ est valeur propre de $u$ ssi $\exists x \neq 0$ tel que $u(x) = \lambda x$ (i.e. la définition ne dépend pas de la dimension).

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (valeur spectrale)</span>

On dit que $\lambda \in K$ est **valeur spectrale** de $u$ si $u - \lambda \mathrm{Id}$ est non bijectif.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Soit $E$ un $K$-ev de dimension finie, $\lambda \in K$, $u \in L(E)$, alors :

$$
\lambda \text{ valeur spectrale de } u \;\Leftrightarrow\; \lambda \text{ valeur propre de } u
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Cela tient du fait que, pour un endomorphisme en dimension finie : injectif $\Leftrightarrow$ bijectif.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Toute valeur propre est une valeur spectrale.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple (une valeur spectrale n'est pas forcément une valeur propre)</span>

$E = C^0([0,1], \mathbb{R})$, $u : E \to E$, $f \mapsto f'$

$g : E \to E$, $f \mapsto \left(x \mapsto \int_0^x f(t)&#92;&#44;dt\right)$

- on a $u \circ g = \mathrm{Id}$, ce qui montre que $u \in L(E)$ et que $x \mapsto \int_0^x f(t)&#92;&#44;dt \in C^1([0,1], \mathbb{R})$ ;
- $\left(\int_0^x &#124;f(t)&#124;&#92;&#44;dt\right)' = &#124;f(x)&#124;$ ; soit $h \in \mathrm{Ker}&#92;&#44; u$ : $&#124;h&#124; = \left(\int_0^x &#124;h(t)&#124;&#92;&#44;dt\right)' = 0$ pour tout $x \in [0,1]$, d'où $u$ injectif ;
- par contre $0$ est valeur spectrale de $u$ car $u$ non surjectif : $u(f) \in C^0([0,1], \mathbb{R})$, il suffit de prendre $f$ continue mais pas de classe $C^1$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$0$ valeur propre $\Leftrightarrow \mathrm{Ker}&#92;&#44; u \neq &#92;&#123;0&#92;&#125;$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (sous-espace propre)</span>

Soit $E$ un $K$-ev, $u \in L(E)$, $\lambda \in K$. Lorsque $\lambda$ est valeur propre de $u$, on pose :

$$
V(\lambda) = \mathrm{Ker}(u - \lambda \mathrm{Id})
$$

$V(\lambda)$ est un sev et $V(\lambda)$ est le **sous-espace propre** associé à la valeur propre $\lambda$.

(dès qu'il y a ambiguïté, i.e. lorsqu'il y a plusieurs endomorphismes : $V_u(\lambda)$)

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (vecteur propre)</span>

Soit $E$ un $K$-ev, $u \in L(E)$. On dit que $x \in E$ est **vecteur propre** de $u$ si :

1) $x \neq 0$ ;

2) $\exists \lambda \in K$ tel que $u(x) = \lambda x$.

$\lambda$ est la valeur propre associée à $x$. $(\lambda, x)$ est un couple d'éléments propres de $u$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Conséquence</span>

1) Le $\lambda$ défini en 2) est unique : $u(x) = \lambda x = \mu x \Rightarrow (\lambda - \mu)x = 0 \Rightarrow \lambda = \mu$ (car $x \neq 0$). $\lambda$ est la valeur propre associée à $x$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemples</span>

1) $E = C^\infty(\mathbb{R}, \mathbb{R})$, $u : E \to E$, $f \mapsto f'$.

Toutes les valeurs propres de $u$ : on cherche $f \neq 0$, $\lambda \in \mathbb{R}$ :
$u(f) = \lambda f \Leftrightarrow f' = \lambda f \Leftrightarrow \exists a \in \mathbb{R},\ f(x) = a e^{\lambda x}$.

Pour $\lambda \in \mathbb{R}$, $x \mapsto e^{\lambda x}$ est un élément de $V(\lambda)$.

(def : $E$ $K$-ev de dim finie, $u \in L(E)$ : on note $\mathrm{Sp}(u) = &#92;&#123;\lambda \in K \mid \lambda \text{ valeur spectrale de } u&#92;&#125;$ = ensemble des valeurs propres de $u$)

2) $E = K[X]$, $u : E \to E$, $X^k \mapsto u(X^k) = X^{k+1}$ ($(X^k)&#95;k$ base de $E$).

Valeurs propres de $u$. $(\lambda, P)$ couple d'éléments propres de $u$ :
$P \neq 0$, $u(P) = \lambda P$.
Or $P = \sum&#95;{k=0}^{n} a_k X^k$, $a_n \neq 0$, $\deg P \geq 0$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite de l'exemple 2)</span>

<span class="trnote" data-type="inferé" data-page="002recto">$u(P) = \lambda P \Leftrightarrow \sum&#95;{k=0}^{n} a_k X^{k+1} = \lambda \sum&#95;{k=0}^{n} a_k X^k$</span> ;

$\deg u(P) = n+1$ ;

donc on a une contradiction ;

d'où $\mathrm{Sp}(u) = \varnothing$.

</div>

## II. Sous-espaces stables

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (sous-espace stable)</span>

Soit $E$ un $K$-ev, $u \in L(E)$, $F$ un sev de $E$. On dit que $F$ est **$u$-stable** (ou $F$ stable par $u$, ou $u$ stabilise $F$) ssi :

$$
u(F) \subset F
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$u \in L(E)$, $F$ $u$-stable, $\tilde{u} = u&#124;&#95;F$ alors $\tilde{u} \in L(F)$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Soit $E$ un $K$-ev, $u \in L(E)$, $\lambda \in K$ une valeur propre de $u$, alors $V(\lambda)$ est $u$-stable.

(tout sev propre de $u$, associé à une valeur propre, est $u$-stable)

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $x \in F$, $x \neq 0$. $u(x) = \lambda x$, $\lambda \in K$ (on a $u(F) \subset F$ : $\forall x \in u(F) \Rightarrow x \in F$). Or $u(\lambda x) = \lambda u(x) = \lambda(\lambda x)$. D'où $\lambda x \in F = V(\lambda)$. $F$ est $u$-stable.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Soit $E$ un $K$-ev, $u, v \in L(E)$ tels que $uv = vu$, alors :

1) $\mathrm{Ker}&#92;&#44; u$ est $v$-stable ;

2) $\mathrm{Im}&#92;&#44; u$ est $v$-stable ;

3) $\forall \lambda$ valeur propre de $u$, $V_u(\lambda)$ est $v$-stable.

(i.e. lorsque $v$ commute avec $u$, tout sev propre de l'un est stable par l'autre)

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $y \in v(\mathrm{Ker}&#92;&#44; u)$, alors $\exists x \in \mathrm{Ker}&#92;&#44; u$ tel que $y = v(x)$. $u(y) = u(v(x)) = 0$ d'où $y \in \mathrm{Ker}&#92;&#44; u$.

Soit $y \in v(\mathrm{Im}&#92;&#44; u)$ ; $\exists x \in E$, $\exists z \in E$ tels que $y = v(x)$, $x = u(z)$ ; d'où $u(y) = v(u(z)) = u(v(z)) \in \mathrm{Im}&#92;&#44; u$ ; d'où $v(\mathrm{Im}&#92;&#44; u) \subset \mathrm{Im}&#92;&#44; u$.

3) Soit $y \in v(V_u(\lambda))$ ; $\exists x \in V_u(\lambda)$ tel que $y = v(x)$ ; $u(y) = v(u(x)) = \lambda v(x) = \lambda y$ ; d'où $y \in V_u(\lambda)$, ce qui montre que $v(x) \in V_u(\lambda)$ ; d'où $v(V_u(\lambda)) \subset V_u(\lambda)$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Soit $E$ un $K$-ev (euclidien), $u \in L(E)$, $F$ un sev $u$-stable, alors $F^\perp$ est ${}^t u$-stable.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$(u(F) \subset F) \Rightarrow ({}^t u(F^\perp) \subset F^\perp)$

Soit $\varphi \in {}^t u(F^\perp)$, $\exists \psi \in F^\perp$ tel que $\varphi = {}^t u(\psi)$.

Soit $x \in F$ : $\varphi(x) = {}^t u(\psi)(x) = \psi(u(x)) = 0$ (car $u(x) \in F$ et $\psi \in F^\perp$)

d'où $\varphi \in F^\perp$

${}^t u(F^\perp) \subset F^\perp$

$F^\perp$ est ${}^t u$-stable.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Soit $E$ un $K$-ev, $u \in L(E)$, $G$ un sev de $E^&#42;$, $G$ sev ${}^t u$-stable, alors $G^\circ$ est $u$-stable.

$$
({}^t u(G) \subset G) \Rightarrow (u(G^\circ) \subset G^\circ)
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $y \in u(G^\circ)$ ; $\exists x \in G^\circ$ tel que $y = u(x)$.

Soit $\varphi \in G$ : $\varphi(y) = \varphi(u(x)) = {}^t u(\varphi)(x) = 0$ car ${}^t u(\varphi) \in G$ et $x \in G^\circ$

d'où $y \in G^\circ$

$u(G^\circ) \subset G^\circ$

$G^\circ$ est $u$-stable.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire</span>

Soit $E$ un $K$-ev de dim finie, $u \in L(E)$, $F$ un sev de $E$. Alors :

$$
u(F) \subset F \Rightarrow {}^t u(F^\perp) \subset F^\perp
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

En dimension finie, pour $G = F^\perp$ : $G^\circ = (F^\perp)^\circ = F$ (théorème du double orthogonal).

</div>

## III. Polynôme caractéristique d'une matrice, d'un endomorphisme

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (polynôme caractéristique d'une matrice)</span>

$M \in M_n(K)$ : on appelle **polynôme caractéristique** de $M$ l'elt de $K[X]$ noté $P_M(X)$, défini par :

$$
P_M(X) = \det(M - X I) \in K[X]
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

2 matrices semblables de $M_n(K)$ ont même polynôme caractéristique.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$M$ et $M'$ sont semblables : $\exists P \in GL_n(K)$, $M' = P^{-1} M P$.

$$
\det(M' - X I) = \det(P^{-1} M P - X P^{-1} P) = \det(P^{-1}(M - X I)P) = \det(P^{-1}) \det(M - X I) \det(P) = \det(M - X I)
$$

La réciproque est fausse :

$$
A = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}, \quad D = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}, \quad P_A(X) = P_D(X) = X^2
$$

mais $A$ n'est pas semblable à $D$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (polynôme caractéristique d'un endomorphisme)</span>

Soit $E$ un $K$-ev de dim finie, $u \in L(E)$. On appelle **polynôme caractéristique** de $u$, noté $P_u(X)$, l'elt de $K[X]$ défini par :

$$
P_u(X) = P_M(X) \quad \text{où } M = \mathrm{Mat}(u, B, B), \; B \text{ base de } E
$$

$P_u(X)$ est indépendant du choix de la base $B$ choisie.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Rappel (polynôme / fonction polynôme associée)</span>

Sur la distinction entre polynôme (l'elt) et fonction polynôme associée :

$$
P \in K[X],\ P = \sum a_k X^k \mapsto \left(\lambda \mapsto P(\lambda) = \sum a_k \lambda^k\right), \quad \lambda \in K
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

props : $\varphi : K[X] \to K^K$, $P \mapsto \varphi(P) = \widetilde{P}$ (fonction polynomiale associée) est un morphisme d'algèbres.

props : $K$ est un corps infini, $\varphi$ est un morphisme injectif.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

$K = \mathbb{Z}/p\mathbb{Z}$, $p$ premier ; $P(X) = X^p - X = X(X-1)\cdots(X-(p-1)) \in K[X]$, $P \neq 0$ ;

$\widetilde{P}(\lambda) = \lambda(\lambda-1)\cdots(\lambda-(p-1)) = 0$ pour tout $\lambda \in K$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Soit $E$ un $K$-ev, $\dim E = n$, $u \in L(E)$, alors les valeurs propres de $u$ sont les racines de $P_u$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

si $\lambda \in \mathrm{Sp}(u) \Rightarrow \det(u - \lambda \mathrm{Id}) = 0 \Rightarrow P_u(\lambda) = 0 \Rightarrow \lambda$ racine de $P_u$ ;

si $\lambda$ racine de $P_u \Rightarrow P_u(\lambda) = 0 \Rightarrow \det(u - \lambda \mathrm{Id}) = 0 \Rightarrow \lambda \in \mathrm{Sp}(u)$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Soit $E$ un $K$-ev, $\dim E = n$, $u \in L(E)$, alors $\deg P_u = n$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$B$ base de $E$, $B = (e_1, \dots, e_n)$, $M = \mathrm{Mat}(u, B, B) = (m&#95;{ij})$.

$$
P_u(X) = \det D, \quad D = M - X I = (b_{ij}), \quad b_{ii} = m_{ii} - X,\ b_{ij} = m_{ij} \text{ si } i \neq j
$$

$$
P_u(X) = \det D = \sum_{\sigma \in S_n} \varepsilon(\sigma) \prod_{i=1}^{n} b_{\sigma(i), i}
$$

$\prod&#95;{i=1}^{n} b&#95;{\sigma(i), i}$ est un polynôme de degré $\leq n$ ; $\prod&#95;{i=1}^{n} b&#95;{ii}$ est un polynôme de degré $= n$.

D'où $\deg P_u = n$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Conséquence</span>

Soit $E$ un $K$-ev de dim $n$, $u \in L(E)$, alors $u$ a au plus $n$ valeurs propres.

(en un polynôme de degré fini sur un CORPS a au plus $n$ racines)

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (ordre de multiplicité)</span>

Soit $E$ un $K$-ev de dim $n$, $u \in L(E)$, $\lambda$ une valeur propre de $u$. On appelle **ordre de multiplicité** de $\lambda$ l'ordre de multiplicité de $\lambda$ considérée comme racine de $P_u$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Soit $E$ un $K$-ev de dim $n$, $u \in L(E)$, alors :

$$
P_u(X) = (-1)^n X^n + (-1)^{n-1} \mathrm{Tr}(u)\, X^{n-1} + \sum_{k=0}^{n-2} \alpha_k X^k
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$B = (e_1, \dots, e_n)$, $D = M - X I = (b&#95;{ij})$

$$
\det D = \sum_{\sigma \in S_n} \varepsilon(\sigma) \prod_{i=1}^{n} b_{\sigma(i), i} = \prod_{i=1}^{n} (m_{ii} - X) + \sum_{\sigma \neq \mathrm{id}} \varepsilon(\sigma) \prod b_{\sigma(i), i}
$$

mq : $\forall \sigma \in S_n$, $\sigma \neq \mathrm{id} \Rightarrow \exists i,\ \sigma(i) \neq i$, et $b&#95;{\sigma(i), i} \in K$ (constante).

Or $\sigma \neq \mathrm{id}$, $\exists i \in [[1,n]]$ tel que $\sigma(i) \neq i$, donc $b&#95;{\sigma(i), i}$ est une constante, $\deg\left(\prod b&#95;{\sigma(i), i}\right) \leq n-2$.

amende : si $\sigma(i) = i$ pour tout $i$ alors $\sigma = \mathrm{id}$ ; sinon $\sigma$ non injective, absurde. Donc $\exists k \in [[1,n]]$ tel que $\sigma(k) \neq k$ ; d'où $\deg\left(\prod_i b&#95;{\sigma(i), i}\right) \leq n-2$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque (suite)</span>

$$
\prod_{i=1}^{n} (m_{ii} - X) = (-1)^n X^n + (-1)^{n-1} \sum_{i=1}^{n} m_{ii} X^{n-1} + Q
$$

$$
P_u(0) = \det M = \det u
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Conséquence</span>

$E$ $K$-ev, $\dim E = 2$ : $P_u(X) = X^2 - \mathrm{Tr}(u) X + \det u$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

Soit $E$ un $K$-ev de dim finie, $u \in L(E)$, $F$ un sev $u$-stable, $\tilde{u} = u&#124;&#95;F$, alors :

$$
P_{\tilde{u}} \mid P_u
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$p = \dim F$ ; $(e_1, \dots, e_p)$ base de $F$ ; $(e_1, \dots, e_p, e&#95;{p+1}, \dots, e_n)$ base de $E$.

$$
M = \mathrm{Mat}(u, B, B) = \begin{pmatrix} A & P \\ 0 & Q \end{pmatrix}, \quad A = \mathrm{Mat}(\tilde{u}, (e_1, \dots, e_p))
$$

$u(e_i) \in \mathrm{Vect}(e_1, \dots, e_p)$ pour tout $i \in [[1,p]]$.

$$
\det(M - X I_n) = \det(A - X I)\,\det(Q - X I) = P_{\tilde{u}}\, Q
$$

D'où $P&#95;{\tilde{u}} \mid P_u$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Soit $E$ un $K$-ev de dim finie, $u \in L(E)$, $F$, $G$ deux sev de $E$ tels que $E = F \oplus G$, $u_1 = u&#124;&#95;F$, $u_2 = u&#124;&#95;G$ ($F$ et $G$ $u$-stables), alors :

$$
P_u = P_{u_1} \cdot P_{u_2}
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$n = \dim E$ ; $(e_1, \dots, e_p)$ base de $F$ ; $(e&#95;{p+1}, \dots, e_n)$ base de $G$.

$A = \mathrm{Mat}(u_1, (e_1, \dots, e_p))$, $B = \mathrm{Mat}(u_2, (e&#95;{p+1}, \dots, e_n))$.

$$
M = \begin{pmatrix} A & 0 \\ C & D \end{pmatrix}
$$

$$
\det(M - X I) = \det(A - X I)\,\det(D - X I)
$$

$$
P_u = P_{u_1} \times P_{u_2}
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Soit $E$ un $K$-ev de dim finie, $u \in L(E)$, alors $P_u = P&#95;{ {}^t u}$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$B = (e_1, \dots, e_n)$ base de $E$, $M = \mathrm{Mat}(u, B, B)$.

$B^&#42; = (e_1^&#42;, \dots, e_n^&#42;)$ base duale de $E^&#42;$, alors ${}^t M = \mathrm{Mat}({}^t u, B^&#42;, B^&#42;)$.

$$
P_u(X) = \det(M - X I) = \det {}^t(M - X {}^t I) = \det {}^t(M - X I) = \det(M - X I) = P_{ {}^t u}(X)
$$

</div>

## IV. Trigonalisation d'un endomorphisme

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (matrice triangulaire)</span>

$A \in M_n(K)$ est triangulaire ssi $a&#95;{ij} = 0$ pour $i > j$ (supérieure) ; $a&#95;{ij} = 0$ pour $i < j$ (inférieure).

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Notation</span>

$\mathcal{T}&#95;n^+(K)$ : l'ensemble des matrices triangulaires supérieures ;

$\mathcal{T}&#95;n^-(K)$ : l'ensemble des matrices triangulaires inférieures.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$T = (t&#95;{ij})$, $T' = (t'&#95;{ij}) \in \mathcal{T}&#95;n^+(K)$, alors $T T' = (t''&#95;{ij}) \in \mathcal{T}&#95;n^+(K)$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Lemme</span>

Soit $E$ un $K$-ev de dim finie, $B = (e_1, \dots, e_n)$ base de $E$, $u \in L(E)$, $M = \mathrm{Mat}(u, B, B)$, alors $M \in \mathcal{T}&#95;n^+(K)$ ssi $\forall i \in [[1,n]]$, $u(e_i) \in \mathrm{Vect}(e_1, \dots, e_i)$ ;

de même $M \in \mathcal{T}&#95;n^-(K)$ ssi $\forall i \in [[1,n]]$, $u(e_i) \in \mathrm{Vect}(e_i, \dots, e_n)$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$T = (t&#95;{ij}) \in \mathcal{T}&#95;n^+(K) \cap GL_n(K)$, alors $T^{-1} = (c&#95;{ij}) \in \mathcal{T}&#95;n^+(K)$ et $c&#95;{ii} = (t&#95;{ii})^{-1}$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Pour $j > i$ : $c&#95;{ij} = (\det T)^{-1} \times$ (cofacteur) ;

$$
T = \begin{pmatrix} t_{11} & * & x \\ & \ddots & \\ 0 & & t_{nn} \end{pmatrix}, \quad T_{ij} = \begin{pmatrix} t_{11} & * & y \\ & \ddots & \\ 0 & & t_{nn} \end{pmatrix} \text{ (colonne nulle si } i > j\text{)}
$$

d'où $c&#95;{ij} = \dfrac{\prod&#95;{k \neq j} t&#95;{kk}}{\det T} = 0$ si $i > j$, et $c&#95;{ii} = \dfrac{1}{t&#95;{ii}}$ ;

$$
T^{-1} = \begin{pmatrix} t_{11}^{-1} & * & * \\ & \ddots & \\ 0 & & t_{nn}^{-1} \end{pmatrix} \text{ et } \forall i,\ c_{ii} = \frac{1}{t_{ii}}
$$

<span class="trnote" data-type="illisible" data-page="004verso">… le détail du calcul par récurrence Π(k) ⇒ Π(k+1) sur u⁻¹(e_{k+1}) est partiellement illisible …</span>

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque (note de marge, au crayon)</span>

<span class="trnote" data-type="illisible" data-page="004verso">… « Plus 2 la forme de … par récurrence … en un produit de $\mathcal{T}&#95;n(K)$ … matrices de transvection … » …</span>

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque (résolution matricielle)</span>

<span class="trnote" data-type="inferé" data-page="005recto">$TX = b$, $X = T^{-1}b$, $b \in K^n$, $X = \begin{pmatrix} x_1 \\ \vdots \\ x_n \end{pmatrix}$, $x_i = \sum&#95;{k=1}^{n} a&#95;{ki} b_k$</span>

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Toute matrice triangulaire supérieure est semblable à une matrice inférieure.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Lemme</span>

Soit $E$ un $K$-ev de dim $n$, $u \in L(E)$, $B = (e_1, \dots, e_n)$ base de $E$, $M = \mathrm{Mat}(u, B, B)$ ; alors $M \in \mathcal{T}&#95;n^+(K)$ ssi la matrice de $u$ dans la base $(e_n, e&#95;{n-1}, \dots, e_1)$ est triangulaire inférieure.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$B' = (e'&#95;1, \dots, e'&#95;n)$ base de $E$ : $e'&#95;1 = e_n$, $e'&#95;2 = e&#95;{n-1}$, …, $e'&#95;n = e_1$.

hyp : $\forall i \in [[1,n]]$, $u(e_i) \in \mathrm{Vect}(e_1, \dots, e_i)$.

$u(e'&#95;i) = u(e&#95;{n+1-i}) \in \mathrm{Vect}(e_1, \dots, e&#95;{n+1-i}) \subset \mathrm{Vect}(e'&#95;i, \dots, e'&#95;n)$.

$\Pi(k) \Rightarrow \Pi(k-1)$ : $u(e'&#95;k) \in \mathrm{Vect}(e'&#95;k, \dots, e'&#95;n)$ ; $u(e'&#95;{k-1}) = u(e&#95;{n+2-k}) \in \mathrm{Vect}(e_1, \dots, e&#95;{n+2-k}) \subset \mathrm{Vect}(e'&#95;{k-1}, \dots, e'&#95;n)$ ; d'où $\Pi(k-1)$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (endomorphisme trigonalisable)</span>

Soit $u \in L(E)$. $u$ est **trigonalisable supérieurement** (resp. inférieurement) s'il existe une base de $E$ dans laquelle la matrice de $u$ est triangulaire supérieure (resp. inférieure).

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Le lemme précédent montre que : $u$ trigonalisable sup $\Leftrightarrow$ $u$ trigonalisable inf.

(comm : « trigonalisable » = trigonalisable sup)

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (base trigonalisante)</span>

Une base de $E$ dans laquelle la matrice de $u$ est triangulaire (resp. inf) est dite **base trigonalisante**.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

($P \in K[X]$ scindé sur $K$ $\Leftrightarrow$ $P$ est produit de facteurs de degré 1 ;

$K$ algébriquement clos $\Rightarrow$ tout $P \in K[X]$ est scindé sur $K$ ;

théorème d'Alembert : $\mathbb{C}$ algébriquement clos)

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

Soit $E$ un $K$-ev de dim finie, $u \in L(E)$, alors :

$$
u \text{ trigonalisable} \Leftrightarrow P_u \text{ scindé sur } K
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) CN : supposons $u$ trigonalisable sup ; alors $\exists (e_1, \dots, e_n)$ base de $E$ telle que :

$$
M = \mathrm{Mat}(u, B, B) = \begin{pmatrix} \lambda_1 & & * \\ & \ddots & \\ 0 & & \lambda_n \end{pmatrix} \in \mathcal{T}_n^+(K)
$$

$$
P_u(X) = P_M(X) = \prod_{i=1}^{n} (\lambda_i - X)
$$

2) CS par récurrence sur $\dim E$.

$\Pi(1)$ : pour tout $u$, $E$ de dim 1 et $u \in L(E)$, $P_u$ scindé sur $K$.

Comme $P_u = P&#95;{u^&#42;}$ et $P_u$ scindé, d'où $P&#95;{u^&#42;}$ scindé.

Soit $\varphi \neq 0$, $\varphi \in E^&#42;$, vecteur propre de ${}^t u$ associé à $\lambda$ valeur propre de ${}^t u$ : $u(\varphi) = \lambda \varphi$ (en fait ${}^t u(\varphi) = \lambda \varphi$).

$H = \mathrm{Ker}&#92;&#44; \varphi$, hyperplan de $E$, $\dim H = k$.

mq $u(H) \subset H$ : $K\varphi$ est ${}^t u$-stable, d'où $(K\varphi)^\circ = H$ est $u$-stable.

$\tilde{u} = u&#124;&#95;H \in L(H)$.

$P&#95;{\tilde{u}}$ scindé sur $K$ et $P&#95;{\tilde{u}} \mid P_u$ et $P_u$ scindé.

On applique $\Pi(k)$ à $\tilde{u}$ : $\exists (e_1, \dots, e_k)$ base de $H$ telle que $\mathrm{Mat}(\tilde{u}, B, B)$ triangulaire sup.

Alors $\exists e&#95;{k+1} \notin H$, $(e_1, \dots, e_k, e&#95;{k+1})$ base de $E$ : une base trigo sup pour $u$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (2ᵉ rédaction, par récurrence sur dim E)</span>

$\Pi(k)$ : $\forall$ sev de dim $k$, $u \in L(E)$ avec $P_u$ scindé sur $K$, alors $u$ trigonalisable sup.

$\Pi(1)$ : à trouver, on.

$\Pi(k) \Rightarrow \Pi(k+1)$ :

$E$ $K$-ev, $\dim E = k+1$, $u \in L(E)$, $P_u$ scindé sur $K$.

$\exists \lambda \in K$ tel que $P_u(\lambda) = 0$, i.e. $\lambda \in \mathrm{Sp}(u)$ ; soit $x$ vecteur propre de $u$ associé.

$\exists \lambda,\ \exists x \in E,\ x \neq 0$ tel que $u(x) = \lambda x$.

D'après le lemme (base incomplète) : $\exists (e_1, \dots, e&#95;{k+1})$ base de $E$.

La matrice de $u$ dans $(e_1, \dots, e_k, e&#95;{k+1})$ :

$$
M = \begin{pmatrix} \lambda & X \\ 0 & M' \end{pmatrix}
$$

$H = \mathrm{Vect}(e_1, \dots, e_k)$, hyperplan de $E$.

$p_H : E \to E$, $x \mapsto h$ (projection sur $H$) ; $u_H : H \to E$, $h \mapsto u(h)&#124;&#95;H$ ; $\tilde{u} = p \circ u&#124;&#95;H \in L(H)$.

La matrice de $\tilde{u}$ lorsque $H$ est muni de la base $(e_1, \dots, e_k)$ est $M'$ ;

$u(e_i) = a_i e_i + \sum&#95;{p=2}^{i} a&#95;{pi} e_p$ ;

$x = h + \alpha e_1$ ; $u(x) = c e_1 + \tilde{u}(h)$ ;

on a $c = \alpha \lambda + \sum&#95;{p \geq 2} \gamma_p a&#95;{pi}$ ;

$u(x) = \sum&#95;{p=2}^{i} \lambda_p a_p(e_p) + \alpha \lambda e_1 = \tilde{u}(h) + c e_1$ ;

trig : $P_u(X) = (\lambda - X) \det(M' - X I) = (\lambda - X) P&#95;{\tilde{u}}(X)$ ;

comme $P_u$ est scindé sur $K$, idem pour $P&#95;{\tilde{u}}$ scindé sur $K$ ;

donc en appliquant $\Pi(k)$ à $\tilde{u}$ : $\exists (e'&#95;1, \dots, e'&#95;k)$ base trigo sup pour $\tilde{u}$ ;

$u(e'&#95;i) \in \mathrm{Vect}(e_1, \dots, e'&#95;i)$ pour tout $i$.

</div>

## V. Diagonalisabilité d'un endomorphisme

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (somme directe des sous-espaces propres)</span>

Soit $E$ un $K$-ev (pas forcément de dim finie), $u \in L(E)$, $\lambda_1, \dots, \lambda_p$ des scalaires 2 à 2 distincts, alors la somme des $V(\lambda_i) = \mathrm{Ker}(u - \lambda_i \mathrm{Id})$ est directe :

$$
\sum_{i=1}^{p} V(\lambda_i) = \bigoplus_{i=1}^{p} V(\lambda_i)
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Supposons que la somme des $V(\lambda_i)$ ne soit pas directe. Soit $(x_i)$, $x_i \in V(\lambda_i)$, $\sum x_i = 0$, avec $x_i \neq 0$.

Soit $A = &#92;&#123;x \in E \mid \exists (y_i) \in \prod V(\lambda_i),\ x = \sum y_i,\ y_i \neq 0&#92;&#125;$ ; on prend un élément de cardinal minimal :

$y&#95;{i_1} + \dots + y&#95;{i_p} = 0$ et $\forall i,\ y_i \neq 0$.

En appliquant $u$ : $\lambda&#95;{i_1} y&#95;{i_1} + \dots + \lambda&#95;{i_p} y&#95;{i_p} = 0$.

D'où $(\lambda&#95;{i_1} - \lambda&#95;{i_0}) y&#95;{i_1} + \dots + (\lambda&#95;{i_p} - \lambda&#95;{i_0}) y&#95;{i_p} = 0$, d'où $\tilde{p} + 1 \in A$, absurde.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (autre)</span>

th : $E$ $K$-ev, $(E_i)&#95;{i \in [[1,p]]}$ sev, la somme des $E_i$ est directe ssi $\forall i \in [[1,p]]$, $E_i \cap \sum&#95;{j \neq i} E_j = &#92;&#123;0&#92;&#125;$.

1) $V(\lambda_i) \cap \sum&#95;{j \neq i} V(\lambda_j) = &#92;&#123;0&#92;&#125;$.

Soit $x \in V(\lambda_i) \cap \sum&#95;{j \neq i} V(\lambda_j)$ : $x = \sum&#95;{j \neq i} x_j$, $x_j \in V(\lambda_j)$.

$u(x) = \lambda_i x = \sum&#95;{j \neq i} \lambda_j x_j$, d'où $(\lambda_i - \lambda_j) x_j = 0 \Rightarrow x_j = 0 \Rightarrow x = 0$.

2) Soit $x \in E$, $x = \sum&#95;{j=1}^{p} x_j$, $x_j \in V(\lambda_j)$.

$u(x) = \sum \lambda_j x_j$, $\lambda x = \sum \lambda x_j$, d'où $(\lambda_j - \lambda) x_j = 0 \Rightarrow x_j = 0 \Rightarrow x = 0$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque (note de marge, au crayon)</span>

<span class="trnote" data-type="illisible" data-page="006recto">… « on peut résumer par la remarque quand on est en dim finie … les sev propres sont en somme directe » …</span>

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Lorsque les $\lambda_i$ sont des valeurs propres de $u$, alors $\dim V(\lambda_i) \geq 1$ et on a : la somme des sous-espaces propres associés à $\lambda_1, \dots, \lambda_p$ est directe.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Soit $E$ un $K$-ev de dim finie, $u \in L(E)$, $\lambda \in \mathrm{Sp}(u)$ (d'ordre de multiplicité $\alpha$), alors :

$$
1 \leq \dim V(\lambda) \leq \alpha
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\tilde{u} = u&#124;&#95;V(\lambda) = \lambda&#92;&#44; \mathrm{Id}&#95;{V(\lambda)}$ (dans $V(\lambda)$) ;

$P&#95;{\tilde{u}}(X) = (\lambda - X)^{\dim V(\lambda)}$ ;

$P_u(X) = (\lambda - X)^\alpha Q$ et $P&#95;{\tilde{u}} \mid P_u$ ;

d'où $\dim V(\lambda) \leq \alpha$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (endomorphisme diagonalisable)</span>

Soit $E$ un $K$-ev de dim finie, $u \in L(E)$. $u$ est **diagonalisable** ssi $\exists$ une base de $E$ dans laquelle la matrice de $u$ est diagonale. $B$ est une **base diagonalisante**.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Soit $u \in L(E)$, $(\lambda_1, \dots, \lambda_p)$ les valeurs propres 2 à 2 distinctes de $u$, alors :

$$
u \text{ diagonalisable} \Leftrightarrow E = \bigoplus_{i=1}^{p} V(\lambda_i)
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

CS évidente. Soit $B_i = (e&#95;{i1}, \dots, e&#95;{i\alpha_i})$ base de $V(\lambda_i)$, $\alpha_i = \dim V(\lambda_i)$. $(B_1, \dots, B_p) = B$ base de $E$ d'où $\mathrm{Mat}(u, B, B)$ diagonale. CN : à faire.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (caractérisation de la diagonalisabilité)</span>

Soit $E$ un $K$-ev de dim finie, $u \in L(E)$. $u$ est diagonalisable $\Leftrightarrow$ :

1) $P_u$ est scindé ;

2) $\dim V(\lambda) = $ ordre de multiplicité de $\lambda$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

CN : $\exists (e_1, \dots, e_n) = B$ telle que $\mathrm{Mat}(u, B, B) = M$ diagonale :

$$
M = \begin{pmatrix} \lambda_1 & & 0 \\ & \ddots & \\ 0 & & \lambda_n \end{pmatrix}
$$

$$
P_u(X) = \det(M - X I) = \prod_{i=1}^{n} (\lambda_i - X)
$$

d'où $P_u(X)$ scindé. $\lambda_1, \dots, \lambda_p$ 2 à 2 distincts, valeurs propres de $u$ de multiplicité $\alpha_i$.

$$
P_u(X) = \prod_{i=1}^{p} (\lambda_i - X)^{\alpha_i}
$$

Or $\dim V(\lambda_i) = \alpha_i$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque (suite de la page précédente)</span>

$$
E = \bigoplus_{i=1}^{r} V(\lambda_i), \quad n = \sum_{i=1}^{r} \dim V(\lambda_i) \leq \sum \alpha_i = n
$$

donc $V = \bigoplus&#95;{i=1}^{r} V(\lambda_i)$, $\dim V = \sum&#95;{i=1}^{r} \dim V(\lambda_i) = \sum \alpha_i = n$.

1) CS : $V = \bigoplus&#95;{i=1}^{r} V(\lambda_i)$, $\lambda_i \neq \lambda_j$ ($i \neq j$).

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque (traduction matricielle)</span>

- $P_u(X)$ polynôme caractéristique de $u$ : toute racine de $P_u(X)$ est valeur propre de $u$ ;
- $x \in E$, $x \neq 0$, $u(x) = \lambda x$ ;
- $u \in L_n(K)$ et $u$ diagonalisable $\Leftrightarrow \exists P \in GL_n(K)$ telle que $M = P^{-1} D P$ avec $D \in \mathcal{D}&#95;n(K)$ (diagonale) : les éléments de $D$ sont toutes les valeurs propres de $M$ comptées avec leur multiplicité ;
- $M$ triangulaire sup (resp. inf) $\Leftrightarrow \exists T \in \mathcal{T}&#95;n^+(K)$ (resp. $\mathcal{T}&#95;n^-(K)$) et $P \in GL_n(K)$ : $M = P^{-1} T P$ ; les éléments diagonaux de $T$ sont les valeurs propres de $M$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété (condition suffisante de diagonalisabilité)</span>

Soit $E$ un $K$-ev de dim $n$, $u \in L(E)$. On suppose que $u$ a $n$ valeurs propres distinctes, alors $u$ est diagonalisable.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$P_u$, polynôme caractéristique de $u$, a $n$ racines distinctes et est de degré $n$ ; $\lambda_1, \dots, \lambda_n$ valeurs propres de $u$ ;

alors $V = \bigoplus&#95;{i=1}^{n} V(\lambda_i)$ et $\dim V = \sum&#95;{i=1}^{n} \dim V(\lambda_i) = n$ ;

d'où $V = E$ et $\dim V(\lambda_i) = 1$.

</div>

## VI. Polynômes de matrices et d'endomorphismes

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Soit $E$ un $K$-ev, $u \in L(E)$, $P = P_u = \sum a_k X^k$ ($a_k \in K$) ; on définit $\sum a_k u^k = \varphi \in L(E)$. On écrit $\varphi = P(u)$. $\varphi$ est un polynôme d'endomorphisme.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (morphisme d'évaluation)</span>

Soit $E$ un $K$-ev, $u \in L(E)$, alors :

$$
\varphi : K[X] \to L(E), \quad P = \sum a_k X^k \mapsto \varphi(P) = \sum a_k u^k
$$

est un morphisme d'algèbre. On note $\varphi(P) = P(u)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\forall k \in \mathbb{N}$, $\varphi(X^k) = u^k$ ;

$&#42;$ $\varphi(\lambda P + \mu Q)$ : $P = \sum a_k X^k$, $Q = \sum b_k X^k$ ; $\lambda P + \mu Q = \sum (\lambda a_k + \mu b_k) X^k$ ;

$$
\varphi(\lambda P + \mu Q) = \sum (\lambda a_k + \mu b_k) u^k = \lambda \varphi(P) + \mu \varphi(Q)
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite)</span>

$\varphi(1) = \mathrm{Id}$ ; $\varphi(P) \circ \varphi(Q) = \varphi(PQ)$.

$P = \sum a_k X^k$, $Q = \sum b_k X^k$

$$
\varphi(P)\varphi(Q) = \left(\sum a_k u^k\right) \circ \left(\sum b_l u^l\right) = \sum a_k b_l\, u^{k+l} = \sum a_k b_l\, \varphi(X^{k+l}) = \varphi\left(\sum a_k b_l X^{k+l}\right) = \varphi(PQ)
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Soit $E$ un $K$-ev de dim finie ($n \geq 1$), $u \in L(E)$, alors $\varphi$ n'est pas injective.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (renvoi au théorème de Cayley-Hamilton)</span>

$n = \dim E$, $\dim L(E) = n^2$, $(1, u, \dots, u^{n^2})$ liée :

$$
\exists (a_0, \dots, a_{n^2}) \in K^{n^2+1} \setminus \{(0, \dots, 0)\} \text{ tel que } \sum_{k=0}^{n^2} a_k u^k = 0
$$

Posons $P(X) = \sum a_k X^k$ tel que $P(u) = 0$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Notation</span>

$\varphi(K[X]) = &#92;&#123;\varphi(P) \mid P \in K[X]&#92;&#125; = &#92;&#123;P(u) \mid P \in K[X]&#92;&#125;$, noté $K[u]$.

$K[u]$ est l'algèbre des polynômes de $u$ ; c'est un sous-espace vectoriel de $L(E)$ car $K[X]$ est une algèbre commutative et $\varphi$ est un morphisme d'algèbre (commutative) de $L(E)$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (polynôme matriciel)</span>

$$
K[X] \to M_n(K), \quad P = \sum a_k X^k \mapsto \varphi_P(P) = \sum a_k A^k
$$

morphisme d'algèbre (polynôme matriciel).

Diagramme : $K[X] \xrightarrow{\varphi} L(E)$ ; $K[X] \xrightarrow{\varphi_A} M_n(K)$ ; flèche $\varphi_u$ : $P \mapsto P(u) = \mathrm{Mat}(u, B, B)$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Conséquence</span>

$u \in L(E)$, il existe $P \in K[X]$ tel que $P(u) = 0$ ($P \neq 0$), d'où $\varphi$ non injective.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété (stabilité de Ker et Im)</span>

Soit $E$ un $K$-ev, $u \in L(E)$, $P \in K[X]$, alors :

1) $\mathrm{Ker}&#92;&#44; P(u)$ et 2) $\mathrm{Im}&#92;&#44; P(u)$ sont stables par $u$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite de la propriété précédente)</span>

1) $u(\mathrm{Ker}&#92;&#44; P(u)) \subset \mathrm{Ker}&#92;&#44; P(u)$ : prenons $y \in u(\mathrm{Ker}&#92;&#44; P(u))$, alors $\exists x \in \mathrm{Ker}&#92;&#44; P(u)$ tel que $y = u(x)$.

$P(u)(y) = P(u)(u(x)) = P(u) \circ u(x) = u \circ P(u)(x) = u(0) = 0$ (car $K[u]$ est commutative) donc $y \in \mathrm{Ker}&#92;&#44; P(u)$.

2) $u(\mathrm{Im}&#92;&#44; P(u)) \subset \mathrm{Im}&#92;&#44; P(u)$ : soit $y \in u(\mathrm{Im}&#92;&#44; P(u))$, $\exists x \in \mathrm{Im}&#92;&#44; P(u)$ tel que $y = u(x)$ ; $\exists z \in E$ tel que $x = P(u)(z)$ ; alors $y = u(P(u)(z)) = (u \circ P(u))(z) = (P(u) \circ u)(z)$ donc $y \in \mathrm{Im}&#92;&#44; P(u)$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Soit $E$ un $K$-ev, $u \in L(E)$, $(P, Q) \in K[X]^2$ premiers entre eux, alors (avec $R = PQ$) :

1) $\mathrm{Ker}&#92;&#44; R(u) = \mathrm{Ker}&#92;&#44; P(u) \oplus \mathrm{Ker}&#92;&#44; Q(u)$ ;

2) $\mathrm{Im}&#92;&#44; R(u) = \mathrm{Im}&#92;&#44; P(u) + \mathrm{Im}&#92;&#44; Q(u)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

($R \mid P \Leftrightarrow \exists S \in K[X]$ tel que $P = RS$) ;

d'où $\varphi(P) = \varphi(R) \circ \varphi(S)$ ;

$\varphi(P)(E) = \varphi(S)(\varphi(R)(E)) \subset \mathrm{Im}&#92;&#44; \varphi(R)$ ;

(car $\mathrm{Ker}&#92;&#44; g \subset \mathrm{Ker}(f \circ g)$, et $\mathrm{Im}(f \circ g) \subset \mathrm{Im}&#92;&#44; f$).

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (pgcd)</span>

Soit $E$ un $K$-ev, $u \in L(E)$, $(P_i)&#95;{1 \leq i \leq r} \in K[X]$, $D = \mathrm{pgcd}(P_1, \dots, P_r)$, alors :

1) $\mathrm{Ker}&#92;&#44; D(u) = \mathrm{Ker}&#92;&#44; P_1(u) \cap \dots \cap \mathrm{Ker}&#92;&#44; P_r(u)$ ;

2) $\mathrm{Im}&#92;&#44; D(u) = \mathrm{Im}&#92;&#44; P_1(u) + \dots + \mathrm{Im}&#92;&#44; P_r(u)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\exists U_i, V_i \in K[X]$ tels que $U_i P_i + V_i \dots = D$ ;

1) $D \mid P_i \Rightarrow \mathrm{Ker}&#92;&#44; D(u) \subset \mathrm{Ker}&#92;&#44; P_i(u) \Rightarrow \mathrm{Ker}&#92;&#44; D(u) \subset \bigcap \mathrm{Ker}&#92;&#44; P_i(u)$. Soit $x \in \bigcap \mathrm{Ker}&#92;&#44; P_i(u)$, $P_i(u)(x) = 0$.

2) i) $\mathrm{Im}&#92;&#44; D(u) \supset \sum \mathrm{Im}&#92;&#44; P_i(u)$ car $D \mid \dots$ ; ii) $\mathrm{Im}&#92;&#44; D(u) \subset \mathrm{Im}&#92;&#44; P_1(u) + \mathrm{Im}&#92;&#44; P_2(u)$ : soit $x \in \mathrm{Im}&#92;&#44; D(u)$, $x = D(u)(y) = (U_1 P_1(u) + U_2 P_2(u))(y) = P_1(u)[U_1(u)(y)] + P_2(u)[U_2(u)(y)]$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire</span>

Soit $E$ un $K$-ev, $u \in L(E)$, $P_1, \dots, P_r \in K[X]$ premiers entre eux dans leur ensemble ($\mathrm{pgcd} = 1$), alors :

1) $\bigcap_i \mathrm{Ker}&#92;&#44; P_i(u) = \mathrm{Ker}((\prod P_i)(u))$ ;

2) $\sum_i \mathrm{Im}&#92;&#44; P_i(u) = \mathrm{Im}((\prod P_i)(u))$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème de décomposition des noyaux (cf TD)</span>

Soit $E$ un $K$-ev, $u \in L(E)$, $p \in \mathbb{N}$, $S_1, \dots, S_p \in K[X]$ deux à deux premiers entre eux, alors :

$$
\mathrm{Ker}\left(\left(\prod_{i=1}^{p} S_i\right)(u)\right) = \bigoplus_{i=1}^{p} \mathrm{Ker}(S_i(u))
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Récurrence sur le nombre de polynômes.

1) $p = 2$ : $S_1$, $S_2$ premiers entre eux. D'après Bézout $\exists U_1, U_2 \in K[X]$ tels que $U_1 S_1 + U_2 S_2 = 1$ ; en appliquant le morphisme $\varphi$ :

$$
\varphi(U_1) \circ \varphi(S_1) + \varphi(U_2) \circ \varphi(S_2) = \mathrm{Id}
$$

- $\mathrm{Ker}&#92;&#44; S_1(u) \cap \mathrm{Ker}&#92;&#44; S_2(u) = &#92;&#123;0&#92;&#125;$ : soit $x \in \mathrm{Ker}&#92;&#44; S_1(u) \cap \mathrm{Ker}&#92;&#44; S_2(u)$, alors d'après (1) $(\varphi(U_1)\varphi(S_1))(x) + (\varphi(U_2)\varphi(S_2))(x) = x = 0$ (car $\mathrm{Ker}(S_1 S_2)(u) = \mathrm{Ker}&#92;&#44; S_1(u) \cap \mathrm{Ker}&#92;&#44; S_2(u)$, $\mathrm{Ker}&#92;&#44; f \subset \mathrm{Ker}(g \circ f)$).

Soit $x \in \mathrm{Ker}(S_1 S_2)(u)$, d'après (1) $x = (\varphi(U_1)\varphi(S_1))(x) + (\varphi(U_2)\varphi(S_2))(x) \in \mathrm{Ker}&#92;&#44; \varphi(S_2) + \mathrm{Ker}&#92;&#44; \varphi(S_1)$.

Donc $\mathrm{Ker}&#92;&#44; S_1(u)S_2(u) = \mathrm{Ker}&#92;&#44; S_1(u) \oplus \mathrm{Ker}&#92;&#44; S_2(u)$.

2) Hérédité : $S = \prod&#95;{i=1}^{p} S_i$, $S&#95;{p+1}$ premier avec $S$ ; alors $\mathrm{Ker}&#92;&#44; S(u) \cap \mathrm{Ker}&#92;&#44; S&#95;{p+1}(u) = &#92;&#123;0&#92;&#125;$ et $\mathrm{Ker}&#92;&#44; S(u) \oplus \mathrm{Ker}&#92;&#44; S&#95;{p+1}(u) = \mathrm{Ker}&#92;&#44; SS&#95;{p+1}(u)$ (en utilisant l'assertion précédente et la remarque directe $(A \oplus B) \oplus C = A \oplus (B \oplus C)$) ; d'où $\mathrm{Ker}&#92;&#44; S&#95;{p+1}(u) = \bigoplus&#95;{i=1}^{p+1} \mathrm{Ker}&#92;&#44; S_i(u)$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème du polynôme annulateur</span>

Soit $E$ un $K$-ev, $\dim E = n$, $u \in L(E)$. Une condition nécessaire et suffisante pour que $u$ soit diagonalisable est :

$\exists P \in K[X]$ unitaire, scindé sur $K$ à racines simples, tel que $P(u) = 0$.

C'est un **polynôme annulateur** de $u$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Il suffit de le montrer pour $u$ diagonalisable : soit $\lambda_1, \dots, \lambda_p$ les racines simples de $P_u$, i.e. les valeurs propres distinctes. Soit $P(X) = (X - \lambda_1)\cdots(X - \lambda_p)$. On a vu que $P(u) = 0$ : comme $u$ est diagonalisable, $P(u)$ est l'endomorphisme nul $\Leftrightarrow \forall i \in [[1,p]]$, $\forall x \in V(\lambda_i)$, $P(u)(x) = 0$.

Et $P(u)&#124;&#95;{V(\lambda_i)} = \left(\prod&#95;{j \neq i} (u - \lambda_j \mathrm{Id})\right) \circ (u - \lambda_i \mathrm{Id}) = \left(\prod&#95;{j \neq i} (\lambda_i - \lambda_j)\right)(u - \lambda_i \mathrm{Id}) = 0$, d'où $P(u)&#124;&#95;{V(\lambda_i)} = 0$.

// Condition suffisante. Soit $P \in K[X]$ unitaire, scindé sur $K$ à racines simples. Soit $P(X) = \prod&#95;{i=1}^{p} (X - \mu_i)$, les $\mu_i$ racines distinctes. $\forall i, j \in [[1,p]]$, $i \neq j$, $S_i(X) = X - \mu_i$ sont 2 à 2 premiers entre eux. D'après le TD : $\mathrm{Ker}&#92;&#44; P(u) = \bigoplus&#95;{i=1}^{p} \mathrm{Ker}&#92;&#44; S_i(u) = \bigoplus&#95;{i=1}^{p} \mathrm{Ker}(u - \mu_i \mathrm{Id}) = E$ car $P(u) = 0$.

Si $\mu_i \notin \mathrm{Sp}(u)$ pour un certain $i$, alors $\mathrm{Ker}(u - \mu_i \mathrm{Id}) = &#92;&#123;0&#92;&#125;$ pour tout $i$, d'où $\dim E = 0$, $E = &#92;&#123;0&#92;&#125;$.

Soit $i \in [[1,p]]$ tel que $\mu_i \in \mathrm{Sp}(u)$. D'où $E = \bigoplus \mathrm{Ker}(u - \mu_i \mathrm{Id}) = \bigoplus V(\mu_i)$ ; d'où, en prenant des bases des $V(\mu_i)$, $u$ est diagonalisable. Donc $u$ diagonalisable.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemples</span>

1) $u$ projecteur en dim finie est diagonalisable. $P(X) = X^2 - X$ est annulateur : $P(u) = u^2 - u = 0$, $P(X) = X(X-1)$, $P$ scindé à racines simples.

2) dans $\mathbb{C}$, $\dim E \geq 1$, $u, v \in L(E)$, $uv = vu$ : montrer que $u$ et $v$ ont un vecteur propre en commun.

analyse : $\exists x \neq 0$, $u(x) = \lambda x$ ; alors $(u \circ v)(x) = (v \circ u)(x) = v(u(x)) = v(\lambda x) = \lambda v(x) = u(v(x))$ … $\rho x = \beta x = 0$ donc $x = 0$ si … si $\mathrm{Ker}&#92;&#44; u \neq &#92;&#123;0&#92;&#125;$ … mq $u \notin GL(E)$ ; supposons $u \in GL(E)$ : $u \circ v = v \circ u \Rightarrow u \circ v \circ u^{-1} = v$, d'où $\mathrm{Tr}(u \circ v \circ u^{-1}) = \mathrm{Tr}(v) = n = 0$, absurde.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite de l'exemple 2)</span>

d'où $\mathrm{Ker}&#92;&#44; u \neq &#92;&#123;0&#92;&#125;$. mq $\mathrm{Ker}&#92;&#44; u$ est $u$-stable : $v(\mathrm{Ker}&#92;&#44; u) \subset \mathrm{Ker}&#92;&#44; u$ ; $y = v(u(x))$, $x \in \mathrm{Ker}&#92;&#44; u$ ; $u(y) = u(v(u(x))) = (u \circ v \circ u)(x) = 0$ ; donc $y \in \mathrm{Ker}&#92;&#44; u$. $v&#124;&#95;\mathrm{Ker}&#92;&#44; u$, comme c'est un endomorphisme de $\mathrm{Ker}&#92;&#44; u$. Dans $\mathbb{C}$ il a au moins 1 valeur propre $\lambda \in \mathbb{C}$, alors $\exists x \neq 0$ tel que $v(x) = \lambda x$, avec $x \in \mathrm{Ker}&#92;&#44; u$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple (suite, calculs intermédiaires)</span>

<span class="trnote" data-type="illisible" data-page="009verso">… Soit $P(X) = \sum a_i X^i \in \mathbb{R}[X]$ … on suppose $\sum_i \mathrm{Tr}(f^i) \dots = 0$ … $S = &#92;&#123;(a_i, \pi_i)&#95;i \mid \sum a_i \pi_i^2 + \sum&#95;{i<j} a_i a_j (\pi_i \pi_j)&#92;&#125;$ … $\varphi : S \to \mathbb{C}$, $x \mapsto \pi(x)$ bijection … Soit $P(X) = X^2 - \lambda X$. Théorème du polynôme annulateur. $\mathrm{Sp}(S) \subset &#92;&#123;0, \lambda&#92;&#125;$ … $\exists x \neq 0 \mid Sx = \lambda x$. $S^2 x = \lambda^2 x$ ; $\lambda S x = \lambda^2 x$ ; $(S^2 - \lambda S)x = 0$ ; d'où $S^2 - \lambda S = 0$ ; d'où $S = 0$. …</span>

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire</span>

Soit $E$ un $K$-ev de dim finie, $u \in L(E)$, $F \subset E$ $u$-stable, $F \neq &#92;&#123;0&#92;&#125;$, $u$ diagonalisable, alors $u&#124;&#95;F \in L(F)$ est diagonalisable.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Comme $u$ est diagonalisable, $\exists P$ tel que $P(u) = 0$ : $P = \sum a_k X^k$ telle que $P(u) = 0 \Rightarrow \sum a_k u^k&#124;&#95;F = \sum a_k (u&#124;&#95;F)^k = 0$, donc $P(u&#124;&#95;F) = 0$, d'où $u&#124;&#95;F$ diagonalisable.

</div>

## VII. Théorème de Cayley-Hamilton

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème de Cayley-Hamilton</span>

Soit $E$ un $K$-ev de dim finie, $u \in L(E)$, alors :

$$
P_u(u) = 0
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Lemme 1 (version matricielle)</span>

$(e_1, \dots, e_n)$ base de $E$, $A = \mathrm{Mat}(u, B, B)$. On va montrer que $P_u(A) = 0$.

$$
D(X) = A - X I_n : \quad D_{ii} = a_{ii} - x, \quad D_{ij} = a_{ij} \text{ si } i \neq j
$$

$C(X)$ = matrice cofacteur de $D(X)$ : ${}^t C = (C&#95;{ji})$ des cof de $D(X)$ ; chaque coef est un polynôme de degré $\leq n-1$.

$$
{}^t C(X) = \sum_{k=0}^{n-1} D_k X^k \quad \text{avec } D_k \in M_n(K)
$$

$$
\det D(X)\, {}^t C(X) = P_u(X) I_n
$$

lemme : $\sum&#95;{k=0}^{n-1} A^k D_k = 0$.

$\forall k$, $A_k \in M_n(K)$ ; dem : $A_k = (a_k^{(i,j)})&#95;{i,j}$, $\forall (i,j)$, $\sum_k a_k^{(i,j)} X^k = 0$, $\forall k\ a_k^{(i,j)} = 0$.

$P_u(X) = \sum&#95;{k=0}^{n} \alpha_k X^k$.

$$
D(X)\, {}^t C(X) = (A - X I_n)(D_0 + \dots + D_{n-1} X^{n-1})
$$

$$
A D_0 = \alpha_0 I ; \quad A D_1 - D_0 = \alpha_1 I ; \quad \dots ; \quad A D_k - D_{k-1} = \alpha_k I ; \quad \dots ; \quad A D_{n-1} - D_{n-2} = \alpha_{n-1} I ; \quad -D_{n-1} = \alpha_n I
$$

$$
P_u(A) = \sum_{k=0}^{n} \alpha_k A^k = \sum A^k (\alpha_k I) = A D_0 + \sum_{k=1}^{n-1} A^k (A D_k - D_{k-1}) - A^n D_{n-1} = 0
$$

(car $A D_0 + \sum&#95;{k=1}^{n-1} A^{k+1} D_k - \sum&#95;{k=1}^{n-1} A^k D&#95;{k-1} - A^n D&#95;{n-1} = 0$)

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Lemme 2</span>

Valable lorsque $K$ est algébriquement clos. On a vu que tout endomorphisme est trigonalisable. Soit $B$ une base trigonalisante de $f$ resp. : $\mathrm{Mat}(f, B, B) = T$ triangulaire supérieure, les valeurs propres sont les coefs diagonaux $(\lambda_i)$.

$\forall i$, $\pi_i = \prod&#95;{k \neq i} (f - \lambda_k \mathrm{Id})$ ; mq $\forall j \in [[1,n]]$, $g_i(e_j) = 0$.

$\Pi(i)\ g_i(e_1) = (f - \lambda_1 \mathrm{Id})(e_1) = f(e_1) - \lambda_1 e_1 = 0$.

$\forall j \in [[1,i]]$, $g_i(e_j) = g_i \circ (f - \lambda_i \mathrm{Id}) \dots = 0$ ; $g_i(e_i) = 0$ ; $n = \mathrm{Card}(i - c_i)$ ;

$$
\prod (f - \lambda_i \mathrm{Id}) = 0
$$

$P(X) = \prod (X - \lambda_i)$ ; $P_f(X) = \prod (X - \lambda_i) = 0$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (3ᵉ rédaction : matrices compagnon)</span>

On commence par quelques notions sur les matrices compagnon.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (matrice compagnon)</span>

Soit $P(X) = X^n + a&#95;{n-1} X^{n-1} + \dots + a_0$. On appelle **matrice compagnon** de $P$ la matrice :

$$
C_P = \begin{pmatrix} 0 & \cdots & 0 & -a_0 \\ 1 & \ddots & & -a_1 \\ & \ddots & 0 & \vdots \\ 0 & & 1 & -a_{n-1} \end{pmatrix}
$$

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

Le polynôme caractéristique de $C_P$ est :

$$
P_{C_P}(X) = (-1)^n P(X)
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $M_2 = \begin{pmatrix} 0 & -a_0 \\ 1 & -a_1 \end{pmatrix}$, $P_2(X) = X^2 + a_1 X + a_0$.

$M_3 = \begin{pmatrix} 0 & 0 & -a_0 \\ 1 & 0 & -a_1 \\ 0 & 1 & -a_2 \end{pmatrix}$, $P_3(X) = -X(X^2 + a_2 X + a_1) - a_0 = -X^3 - a_2 X^2 - a_1 X - a_0 = (-1)^3(X^3 + a_2 X^2 + a_1 X + a_0)$.

$$
\det(M - X I) = \begin{vmatrix} X & \cdots & -a_0 \\ 1 & -X & \\ & \ddots & \\ 0 & 1 & -a_{n-1} - X \end{vmatrix}
$$

$D \to L_1$ : $\det(P_n - X I) = -X\left(\sum&#95;{k=0}^{n-1} a_k X^k\right)(-1)^{n+1}(-a_0)(-1)^{n+1} + \dots = (-1)^n\left(\sum a_k X^k + a_0\right) = (-1)^n P(X)$. D'où $\Pi(n-1) = \Pi(n)$ …

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (fin)</span>

($E$ $K$-ev, $f \in L(E)$). Prenons $x \neq 0$, montrons qu'il existe $p$ minimal tel que $(x, f(x), \dots, f^{p-1}(x))$ est libre et $f^p(x) \in \mathrm{Vect}(x, f(x), \dots, f^{p-1}(x))$.

$G = \mathrm{Vect}(e_1 = x, \dots, e_p = f^{p-1}(x))$ ; $E = Ex \oplus G$.

La matrice $M = \mathrm{Mat}(f, B, B) = \begin{pmatrix} A & B \\ 0 & C \end{pmatrix}$, $A$ matrice compagnon du polynôme $P(X) = X^p - \sum&#95;{k=0}^{p-1} a_k X^k$.

i) $f^p(x) \in \mathrm{Vect}(x, \dots, f^{p-1}(x))$ donc $f^p = \sum&#95;{k=0}^{p-1} a_k f^k$ sur $Ex$ ; $Ex$ est $f$-stable.

$$
P_f(X) = P_A(X)\, Q(X) = \det(A - X I)\, Q(X)
$$

Or $P_f(f)(x) = (P_A(f) \circ Q(f))(x) = Q(f)(P_A(f)(x)) = \dots = 0$ ; d'où …

</div>


## VIII. Quelques notations sur les nilpotents

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

Soit $E$ un e.v., $f \in \mathcal{L}(E)$. On dit que $f$ est **nilpotent** si $\exists p \in \mathbb{N}^{&#42;} \mid f^p = 0$.
</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

Si $f$ est nilpotent, $\inf&#92;&#123;p \geq 1 \mid f^p = 0&#92;&#125;$ est l'**indice de nilpotence** de $f$.
</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Soit $M = (m&#95;{ij}) \in \mathcal{T}&#95;n^{+}(K)$ (resp. $\mathcal{T}&#95;n^{-}(K)$) avec $\forall i,\ m&#95;{ii} = 0$ ; alors $M$ est nilpotente.
</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$f(e_1) = 0$ ; $f(e_i) \in \mathrm{Vect}(e_1, \ldots, e&#95;{i-1})$ ; on pose $C_0 = 0$ ; la récurrence : $f^p(e_i) \in \mathrm{Vect}(e_1, \ldots, e&#95;{i-p})$, $\forall i \in \llbracket 1, n \rrbracket$, $\forall i \in \mathbb{Z}$, $j \leq 0$ : <span class="trnote" data-type="illisible" data-page="011recto">…</span>
</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$f \in \mathcal{L}(E)$ nilpotent $\Rightarrow f^{\dim E} = 0$, avec $\dim E = n$.
</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Si $f$ est nilpotent, alors $f^{&#42;}$ est nilpotent.
</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\forall X \in \mathbb{N}^{&#42;}$, $f^X = 0 \Rightarrow (f^{&#42;})^X = {}^t(f^X) = 0$.
</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$E$ e.v. de dimension finie, $f \in \mathcal{L}(E)$, $f$ nilpotent $\Rightarrow \chi_f(X) = (-1)^n X^n$.
</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

On suppose qu'il existe $\lambda \in K$, $f(x) = \lambda x$, $x \neq 0$. Si $f^p(x) = \lambda^p x = 0$, alors $\lambda = 0$ : les valeurs propres de $f$ sont les racines de $\chi_f$, d'où $\chi_f(X) = aX^n$.

Si $f = 0$ : $\chi_f(X) = X^n$. Si $f \neq 0$ : $\chi_f(f) = (-1)^n f^n$ ; $X^{n-1} \mid X^n$ ; $f$ nilpotent donc non injectif ; <span class="trnote" data-type="illisible" data-page="011recto">…</span> ; si $\lambda$ est valeur propre de $f$, alors $\lambda = 0$ ; d'où $\chi_f(X) = (-1)^n X^n$.
</div>


<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Conséquence (exemple)</span>

Soit $A \in \mathcal{M}&#95;3(K)$ et $\lambda \in K^{&#42;}$ une valeur propre triple ; alors $A$ est semblable à

$$
\begin{pmatrix} \lambda & 0 & 0 \\ 1 & \lambda & 0 \\ 0 & 1 & \lambda \end{pmatrix}
\quad \text{ou} \quad
\begin{pmatrix} \lambda & 1 & 0 \\ 0 & \lambda & 1 \\ 0 & 0 & \lambda \end{pmatrix}
$$
</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Soit $A \in \mathcal{M}&#95;3(K)$, $\chi_A(X) = (\lambda_1 - X)(X - \lambda_2)^2$, $\lambda_1 \neq \lambda_2$, $(\lambda_1, \lambda_2) \in K^2$, $\dim V(\lambda_2) = 1$ ; alors $A$ est semblable à

$$
\begin{pmatrix} \lambda_1 & 0 & 0 \\ 0 & \lambda_2 & 1 \\ 0 & 0 & \lambda_2 \end{pmatrix}
$$
</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

(Cayley-Hamilton) : $(A - \lambda_1 I)(A - \lambda_2 I)^2 = 0$ ; soit $(e_i)$ une base de $\mathrm{Ker}(A - \lambda_2 I)^2$ ; les $\mathrm{Ker}(A - \lambda_i I)^j$ sont $A$-stables ; <span class="trnote" data-type="illisible" data-page="011verso">…</span> ; on obtient $A \sim \begin{pmatrix} \lambda_1 & &#42; & &#42; \\ 0 & B & \\ 0 & & \end{pmatrix}$ ; or $\mathrm{Ker}(A - \lambda_2 I) = \mathrm{Ker}(A - \lambda_2 I)^2$ ; soit $E_2 \in \mathrm{Ker}(A - \lambda_2 I)^2$ et $E_3$ tel que $(e_1, e_2, E_3)$ soit une base de $\mathrm{Ker}(A - \lambda_2 I)^2$ ; alors $\mathrm{tr}&#92;&#44; A = \lambda_1 + 2\lambda_2$ ; d'où $A \sim \begin{pmatrix} \lambda_1 & 0 & 0 \\ 0 & \lambda_2 & 0 \\ 0 & 0 & \lambda_2 \end{pmatrix}$ ; on modifie $e_3$ : $A E_3 = \lambda_2 E_3 + E_2$.
</div>


## IX. Rappels d'équivalence

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$\lambda$ valeur propre de $u \in \mathcal{L}(E)$ $\iff \exists x \in E,\ x \neq 0 \mid u(x) = \lambda x \iff \mathrm{Ker}(u - \lambda i) \neq &#92;&#123;0&#92;&#125; \iff u - \lambda i$ non injectif.
</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$M$ trigonalisable $\iff \exists H$ sous-ev de $E$, hyperplan, $u$-stable $\iff \chi_M(X)$ est scindé $\iff \exists P \in GL_n(K) \mid M = P^{-1} T P,\ T \in \mathcal{T}&#95;n^{+}(K) \iff \exists B = (e_1, \ldots, e_n) \mid \mathrm{Mat}(u, B) \in \mathcal{T}&#95;n^{+}(K)$.
</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$M$ diagonalisable $\iff E = \bigoplus&#95;{\lambda \in \mathrm{Sp}(M)} V(\lambda) \iff \chi_M$ scindé et $\dim V(\lambda_i) = \alpha_i$, $\alpha_i$ ordre de multiplicité de $\lambda_i$ $\iff \exists B = (e_1, \ldots, e_n) \mid \mathrm{Mat}(u, B) \in \mathcal{D}&#95;n(K) \iff \exists P \in GL_n(K) \mid M = P^{-1} D P,\ D \in \mathcal{D}&#95;n(K) \iff \exists P \in K[X]$ scindé à racines simples $\mid P(M) = 0$.
</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$f$ nilpotent $\Rightarrow (\mathrm{Id}, f, \ldots, f^p)$ libre, $p$ indice de nilpotence $\Rightarrow \mathrm{Id} - f \in GL(E) \Rightarrow p = n$, $\dim \mathrm{Ker} f = 1 \iff \chi_f(X) = (-1)^n X^n$.
</div>

<div class="trnote-bloc" data-type="illisible" data-page="012verso" data-note="page 012verso illisible ou quasi vierge (transparence du verso) — non transcrite"></div>


## X. Problème A — concours commun 1994 (ENTPE, ENSG, ENTM, ENSTIMD)

### Notations et données

- Pour $p$ et $q$ entiers supérieurs ou égaux à 1, on note $\mathcal{M}&#95;{p,q}(K)$ l'ensemble des matrices de $p$ lignes et $q$ colonnes à coefficients dans le corps $K$, qui pourra être $\mathbb{R}$ ou $\mathbb{C}$ ;
- $O&#95;{p,q}$ est la matrice nulle de $p$ lignes et $q$ colonnes ;
- $I_p$ est la matrice « unité » de $\mathcal{M}&#95;{p,p}(K)$ (qu'on pourra noter $\mathcal{M}&#95;p(K)$) ;
- on pourra, sans en justifier le calcul, pratiquer des produits de matrices écrites « par blocs » quand ces produits pourront être effectués (nombre de colonnes et de lignes compatibles) ;
- pour $M \in \mathcal{M}&#95;p(K)$, on note $\det(M)$ le déterminant de $M$ ;
- $K^p$ pourra être identifié selon l'usage à $\mathcal{M}&#95;{p,1}(K)$ ;
- les parties I et II sont indépendantes entre elles mais utilisent la partie préliminaire.

Dans tout le problème, on note :

$$
C = \begin{pmatrix} 8 & 2 & -2 \\ 2 & 5 & 4 \\ -2 & 4 & 5 \end{pmatrix}
$$

### A — Partie préliminaire

<ol class="enonces">
<li>**A1.** a) Justifier que $C$ est diagonalisable dans $\mathcal{M}&#95;3(\mathbb{R})$. Quel est le rang de $C$ ? b) Déterminer les valeurs propres de $C$, ainsi qu'une base de $\mathbb{R}^3$ formée de vecteurs propres pour $C$. c) Calculer $C^2$ et l'exprimer en fonction de $C$.</li>
<li>**A2.** Soit $n \in \mathbb{N}^{&#42;}$ et soit $M \in \mathcal{M}&#95;{3n}(\mathbb{R})$, décomposée par blocs, et « diagonale par blocs » :

$M = \begin{pmatrix} C & O&#95;{3,3} & & O&#95;{3,3} \\ O&#95;{3,3} & C & & \\ & & \ddots & O&#95;{3,3} \\ O&#95;{3,3} & & O&#95;{3,3} & C \end{pmatrix}$

a) Déterminer les valeurs propres de $M$ et leur ordre de multiplicité. b) Justifier que $M$ est diagonalisable, et indiquer une base de $\mathbb{R}^{3n}$ formée de vecteurs propres pour $M$.</li>
</ol>


### A — Première partie

<ol class="enonces">
<li>**A3.** Soient $M_1$ et $M_2$ dans $\mathcal{M}&#95;p(\mathbb{R})$ ; montrer que les deux matrices $M_1 M_2$ et $M_2 M_1$ ont le même polynôme caractéristique. Pour cela, on pourra éventuellement commencer par traiter le cas où $M_1$ est supposée inversible puis étendre le résultat au cas général, en considérant par exemple une suite $(A_k)&#95;{k \in \mathbb{N}}$ de matrices inversibles ayant $M_1$ pour limite (on rappelle que toute matrice $M_1$ est limite d'une suite de matrices inversibles).</li>
<li>**A4.** Justifier l'existence de deux matrices $A \in \mathcal{M}&#95;{3,2}(\mathbb{R})$ et $B \in \mathcal{M}&#95;{2,3}(\mathbb{R})$ telles que $A B = C$ (on pourra utiliser une relation qui existe entre les trois colonnes de la matrice $C$).</li>
<li>**A5.** Soit un couple quelconque de matrices $(A, B)$ telles que $A \in \mathcal{M}&#95;{3,2}(\mathbb{R})$, $B \in \mathcal{M}&#95;{2,3}(\mathbb{R})$ et $A B = C$.

a) Montrer que pour tout $n \in \mathbb{N}^{&#42;}$ et tout $\lambda \in \mathbb{R}$, on a :

$[\det(AB - \lambda I_3)]^n = (-\lambda)^n [\det(BA - \lambda I_2)]^n$

Pour cela on pourra utiliser les matrices $A'$ et $B'$ de $\mathcal{M}&#95;3(\mathbb{R})$ écrites par blocs : $A' = \begin{pmatrix} A & O&#95;{3,1} \end{pmatrix}$ et $B' = \begin{pmatrix} B \\ O&#95;{1,3} \end{pmatrix}$, ou bien utiliser tout autre produit de matrices par blocs.

b) Déterminer les valeurs propres de $BA$ ainsi que leur ordre de multiplicité.

c) En déduire explicitement $BA$ puis $M_0$, où $M_0 \in \mathcal{M}&#95;{2n}(\mathbb{R})$ est la matrice :

$M_0 = \begin{pmatrix} BA & O&#95;{2,2} & & O&#95;{2,2} \\ O&#95;{2,2} & BA & & \\ & & \ddots & O&#95;{2,2} \\ O&#95;{2,2} & & O&#95;{2,2} & BA \end{pmatrix}$
</li>
</ol>

### A — Deuxième partie

Dans cette partie, on note $P = \alpha C + \beta I_3$, où $\alpha$ et $\beta$ sont deux nombres complexes.

<ol class="enonces">
<li>**A6.** Calculer $P^n$, pour tout $n \in \mathbb{N}^{&#42;}$, en fonction de $n$, $\alpha$, $\beta$, $C$ et $I_3$.</li>
<li>**A7.** On considère la suite $(X_k)&#95;{k \in \mathbb{N}^{&#42;}}$ d'éléments de $\mathcal{M}&#95;{3,1}(\mathbb{C})$ (identifié à $\mathbb{C}^3$), définie par la donnée de $X_0$ et la relation valable pour tout $n \in \mathbb{N}$ : $X&#95;{n+1} = P X_n$ (on supposera $X_0$ non nulle).

a) Pour tout $n \in \mathbb{N}^{&#42;}$, calculer $X_n$ en fonction de $\alpha$, $\beta$, $n$, $C$ et $X_0$.

b) On suppose dans cette question $\alpha$ et $\beta$ réels. À quelles conditions la suite $(X_n)&#95;{n \in \mathbb{N}^{&#42;}}$ est-elle convergente ? (On discutera en fonction de $X_0$, $\alpha$ et $\beta$.)</li>
</ol>
<div class="trnote-bloc" data-type="corrigé" data-page="017recto" data-note="résolution du problème A (pages 016verso–017recto) non retranscrite (règle 4)"></div>



## XI. Exercices

<ol class="enonces">
<li>Soit $A = (a&#95;{ij}) \in \mathcal{M}&#95;n(\mathbb{R})$ où $a&#95;{ij} = (-1)^{\max(i,j)}$. Calculer $\det A$.</li>
<li>Tracer $r = \dfrac{\sin 4\theta}{\sin \theta}$.</li>
<li>(oral, posé à une khôlle de 1ʳᵉ de Berthelot) Soit $P \in \mathbb{R}[X]$ tel que : $\forall x \in \mathbb{R}$, $P(x) > 0$. Montrer qu'il existe $A$ et $B \in \mathbb{R}[X]$ tels que $P = A^2 + B^2$.</li>
<li>Au moyen d'opérations élémentaires, déterminer le rang de

$\begin{pmatrix} 1 & 0 & 1 & 2 \\ 1 & 1 & 0 & 1 \\ 1 & 2 & -2 & 0 \\ 1 & -1 & 3 & -1 \end{pmatrix}$

(une triangulation est possible).</li>
<li>$^{&#42;}$ (ens) Soit $R$ une relation d'équivalence sur un ensemble fini $A$ à $n$ éléments, $k$ le nombre de classes d'équivalence et $r$ le nombre de couples $(x, y) \in A^2$ tels que $x R y$. Montrer que $n^2 \leq k r$.</li>
</ol>

<div class="trnote-bloc" data-type="illisible" data-page="014verso" data-note="page 014verso illisible ou quasi vierge (transparence du verso) — non transcrite"></div>


## XII. Réduction d'ordre

<div class="trnote-bloc" data-type="corrigé" data-page="015recto" data-note="résolution d'exercice non retranscrite (règle 4)"></div>

<div class="trnote-bloc" data-type="corrigé" data-page="015recto" data-note="résolution d'exercice non retranscrite (règle 4)"></div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

ex : $(a_1, \ldots, a_n) \in (K^{&#42;})^n$, $(b_1, \ldots, b_n) \in (K^{&#42;})^n$, $M = (a_i b_j)&#95;{1 \leq i,j \leq n}$ ; montrer que $M$ est diagonalisable $\iff \sum&#95;{i=1}^n a_i b_i \neq 0$.
</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

cours : $u \in \mathcal{L}(E)$ : $\forall P \in K[X]$, si $\lambda$ est valeur propre de $u$ alors $P(\lambda)$ est valeur propre de $P(u)$ ; $u$ diagonalisable $\Rightarrow P(u)$ diagonalisable.
</div>


<div class="trnote-bloc" data-type="corrigé" data-page="015verso" data-note="résolution d'exercice non retranscrite (règle 4)"></div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

Toute matrice symétrique réelle a toutes ses valeurs propres réelles et est diagonalisable.
</div>




<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Rappel : si $A \in \mathcal{M}&#95;n(\mathbb{R})$, $\lambda_1, \ldots, \lambda_p$ valeurs propres de $A$ avec $\lambda_i \neq 0$, alors $\forall \lambda \in \mathrm{Sp}(A)$, $A - \lambda I$ est inversible. En posant $A_k = A - \frac{1}{k} I$ : pour $k$ assez grand, $A_k$ est inversible et $&#92;&#124;A_k - A&#92;&#124; = \frac{1}{k}&#92;&#124;I&#92;&#124; \to 0$, d'où $A_k \to A$ avec $A_k$ inversible : toute matrice est limite d'une suite de matrices inversibles.
</div>

<div class="trnote-bloc" data-type="corrigé" data-page="016verso" data-note="résolution d'exercice non retranscrite (règle 4)"></div>

<div class="trnote-bloc" data-type="corrigé" data-page="016verso" data-note="résolution d'exercice non retranscrite (règle 4)"></div>



<div class="trnote-bloc" data-type="corrigé" data-page="017verso" data-note="résolution d'exercice non retranscrite (règle 4)"></div>

<div class="trnote-bloc" data-type="corrigé" data-page="017verso" data-note="résolution d'exercice non retranscrite (règle 4)"></div>


<div class="trnote-bloc" data-type="corrigé" data-page="018recto" data-note="résolution d'exercice non retranscrite (règle 4)"></div>

<div class="trnote-bloc" data-type="corrigé" data-page="018recto" data-note="résolution d'exercice non retranscrite (règle 4)"></div>


<div class="trnote-bloc" data-type="corrigé" data-page="018verso" data-note="résolution d'exercice non retranscrite (règle 4)"></div>

<div class="trnote-bloc" data-type="corrigé" data-page="018verso" data-note="résolution d'exercice non retranscrite (règle 4)"></div>


<div class="trnote-bloc" data-type="corrigé" data-page="019recto" data-note="résolution d'exercice non retranscrite (règle 4)"></div>

<div class="trnote-bloc" data-type="corrigé" data-page="019recto" data-note="résolution d'exercice non retranscrite (règle 4)"></div>

<div class="trnote-bloc" data-type="corrigé" data-page="019recto" data-note="résolution d'exercice non retranscrite (règle 4)"></div>


<div class="trnote-bloc" data-type="corrigé" data-page="019verso" data-note="résolution d'exercice non retranscrite (règle 4)"></div>

<div class="trnote-bloc" data-type="corrigé" data-page="019verso" data-note="résolution d'exercice non retranscrite (règle 4)"></div>


<div class="trnote-bloc" data-type="corrigé" data-page="020recto" data-note="résolution d'exercice non retranscrite (règle 4)"></div>

<div class="trnote-bloc" data-type="corrigé" data-page="020recto" data-note="résolution d'exercice non retranscrite (règle 4)"></div>


<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Acc : — un sous-espace $f$-stable admet des vecteurs propres ; — le polynôme caractéristique s'écrit comme produit des $(X - \lambda)$ (valeurs propres), puis $(X^2 + pX + q)$ avec $\Delta < 0$.

<span class="trnote" data-type="illisible" data-page="020verso">… (reste de la page illisible)</span>
</div>

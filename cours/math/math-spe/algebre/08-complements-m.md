---
layout: chapitre
title: "Compléments M′"
numero: 8
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Spé"
niveau_slug: "math-spe"
partie: "Algèbre"
source: "Math/Math Spé/Algèbre/08 Compléments M'"
pages: 8
---

*d'algèbre linéaire : sous-espaces caractéristiques ; théorème de Dunford (cf. $f=d+v$, $dV=Vd$) ; polynôme minimal d'un endomorphisme.*

## I. Rappels sur les nilpotents

$f\in\mathcal{L}(E)$.

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Rappels sur les nilpotents</span>

1) On dit que $f$ est nilpotent si et seulement si $\exists n\in\mathbb{N}&#42;$ tel que $f^n=0$.

2) Toute matrice triangulaire supérieure dont tous les éléments diagonaux sont nuls est nilpotente.

3) $E$ $\mathbb{K}$-espace vectoriel de dimension $n$, $f$ nilpotente $\Rightarrow$ $f^n=0$.

4) $f$ nilpotente $\Rightarrow$ $\mathrm{Id}-f$ <span class="trnote" data-type="inferé" data-page="001recto">inversible</span>.

5) $E$ de dimension $n$, $f\in\mathcal{L}(E)$ : $f$ nilpotente $\Leftrightarrow$ $P_f(X)=(-1)^nX^n$.

</div>

## II. Sous-espaces caractéristiques

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition (sous-espace caractéristique)</span>

$E$ $\mathbb{K}$-espace vectoriel de dimension finie, $u\in\mathcal{L}(E)$, $\lambda$ valeur propre de $u$ ($\lambda\in\mathbb{K}$), $\alpha$ la multiplicité de $\lambda$.

On appelle **sous-espace caractéristique** de $u$ associé à $\lambda$ :

$$
N(\lambda)=\ker\big((u-\lambda\,\mathrm{Id})^{\alpha}\big)
$$

(le sous-espace propre associé à $\lambda$ est $\ker(u-\lambda&#92;&#44;\mathrm{Id})$).

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

$\forall\lambda\in\mathrm{Sp}(u)$, $V(\lambda)\subset N(\lambda)$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 1</span>

$E$ $\mathbb{K}$-espace vectoriel, $u\in\mathcal{L}(E)$, $P\in\mathbb{K}[X]$ : alors $\ker P(u)$ et $\mathrm{Im}&#92;&#44;P(u)$ sont $u$-stables.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 2</span>

$E$ $\mathbb{K}$-espace vectoriel de dimension $n$, $u\in\mathcal{L}(E)$, $\lambda\in\mathrm{Sp}(u)$ : alors

1) $N(\lambda)$ est $u$-stable ;

2) $N(\lambda)$ est $(u-\lambda\mathrm{Id})$-stable.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$$
u(N(\lambda))\subset N(\lambda)
$$

$y\in u(N(\lambda))$ : alors $\exists x\in N(\lambda)$ tel que $y=u(x)$, et

$$
(u-\lambda\,\mathrm{Id})^{\alpha}(y)=(u-\lambda\,\mathrm{Id})^{\alpha}u(x)=u\big((u-\lambda\,\mathrm{Id})^{\alpha}(x)\big)=0
$$

$$
(u-\lambda\,\mathrm{Id})(N(\lambda))\subset N(\lambda)
$$

$y\in(u-\lambda&#92;&#44;\mathrm{Id})(N(\lambda))$ : $\exists x\in N(\lambda)$ tel que $y=u(x)-\lambda x$, et

$$
(u-\lambda\,\mathrm{Id})^{\alpha}(y)=(u-\lambda\,\mathrm{Id})\big((u-\lambda\,\mathrm{Id})^{\alpha}(x)\big)=0
$$

</div>


<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

$E$ $\mathbb{K}$-espace vectoriel de dimension $n$, $u\in\mathcal{L}(E)$, $\lambda\in\mathrm{Sp}(u)$ : alors $\dim N(\lambda)=\alpha$ (la multiplicité de $\lambda$).

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Lemme</span>

Posons $\chi_u=\prod_i(X-\lambda_i)^{\alpha_i}$ où $\alpha_i=\dim N(\lambda_i)$.

Alors <span class="trnote" data-type="inferé" data-page="001verso">$\omega_u=\prod_i(X-\lambda_i)^{\dim N(\lambda_i)}$ et $P_u(X)=(-1)^n\prod_i(X-\lambda_i)^{\alpha_i}$</span>.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Démonstration du lemme : $d=\dim N(\lambda)$, et

$$
\omega_{u|_{N(\lambda)}}=(X-\lambda)^{\dim N(\lambda)}
$$

Soit $x\in N(\lambda)$ : on a $\omega_u^{\alpha}(x)=0$ ; <span class="trnote" data-type="inferé" data-page="001verso">$P_u(X)=(-1)^n\chi_u(X)$ et $P_u(\lambda)=(-1)^n(\lambda-\lambda)^{\alpha}=0$</span>.

<span class="trnote" data-type="illisible" data-page="001verso">Notes en marge : $\mu_u=\chi_u$ ; …</span>

Démonstration du théorème : $u(N(\lambda))\subset N(\lambda)$, et

$$
P_u(X)=(X-\lambda)^{\alpha}Q(X)\quad\text{et}\quad Q(\lambda)\neq 0
$$

$x\mapsto u&#124;&#95;{N(\lambda)}$, $g=u&#124;&#95;{\ker Q(u)}$.

Alors $E=N(\lambda)\oplus\ker Q(u)$ car on a appliqué le TDN.

<span class="trnote" data-type="illisible" data-page="001verso">$\chi:\varphi\mapsto\chi(\varphi)$, … endomorphisme …</span>

$$
R_i(X)=(X-\lambda)^i
$$

<span class="trnote" data-type="illisible" data-page="001verso">$R_i$ divise …</span>

$$
\ker R_i(u)=\ker\big((u-\lambda\,\mathrm{Id})^iQ(u)\big)=\ker(u-\lambda\,\mathrm{Id})^i\oplus\ker Q(u)
$$

i.e. $E=N(\lambda)\oplus\ker Q(u)$.

$$
P_u(X)=P_d(X)P_g(X)=(-1)^d(X-\lambda)^dP_g(X)
$$

$P_g(u)\neq 0$.

On suppose $P_g(u)=0$ ; alors $\exists x\neq 0$ tel que …

Vérifions : $g^k(x)=\lambda^kx$.

Or $\forall y\in\ker Q(u)$, $Q(u)(y)=0$ ; <span class="trnote" data-type="illisible" data-page="001verso">$(Q(u)-Q(\lambda))(y)=0$ … $=-Q(\lambda)(y)$ …</span>

Donc :

$$
\Phi(x)=\sum_i a_i\,g^i(x)+\Big(\sum_i a_i\lambda^i\Big)x=0
$$

$$
(X-\lambda)^dP_g(X)=(X-\lambda)^dQ(X),\quad P_g(\lambda)\neq 0,\ Q(\lambda)\neq 0
$$

d'où $(-1)^d(X-\lambda)^dP_g(X)=Q(X)$, absurde.

<span class="trnote" data-type="illisible" data-page="001verso">Marge : et $\ker Q(u)$ : $Q(u)(x)=Q(\lambda)x$, donc $Q(\lambda)\neq 0$ …</span>

Donc $d=\alpha$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème (décomposition selon les sous-espaces caractéristiques)</span>

$E$ $\mathbb{K}$-espace vectoriel de dimension finie, $u\in\mathcal{L}(E)$, $P_u$ scindé sur $\mathbb{K}$.

$\lambda_1,\dots,\lambda_p$ les valeurs propres de $u$, de multiplicités $\alpha_i$ : alors $E=\bigoplus&#95;{i=1}^p N(\lambda_i)$.

On a dit que l'on a réduit $u$ selon ses sous-espaces caractéristiques : $\forall i\in[1,p]$, $\dim N(\lambda_i)=\alpha_i$.

$\forall i\in[1,p]$, $S_i=(X-\lambda_i)^{\alpha_i}$ ; pour $i\neq j$, $S_i$ et $S_j$ sont premiers entre eux et $\prod_i S_i=(-1)^nP_u(X)$.

On applique le TDN :

$$
E=\bigoplus_{i=1}^p\ker(u-\lambda_i\,\mathrm{Id})^{\alpha_i}
$$

</div>


<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème (deuxième énoncé du TDN)</span>

$E$ $\mathbb{K}$-espace vectoriel de dimension finie, $u\in\mathcal{L}(E)$.

$S_1,\dots,S_p\in\mathbb{K}[X]$ deux à deux premiers entre eux, $S=\prod S_i$.

Alors $\ker S(u)=\bigoplus&#95;{i=1}^p\ker S_i(u)$.

Et $\forall i\in[1,p]$, $\pi_i\in\mathcal{L}(E)$ est la projection sur $\ker S_i(u)$ parallèlement à $\bigoplus&#95;{j\neq i}\ker S_j(u)$ ; de plus $\pi_i\in\mathbb{K}[u]$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Lemme</span>

On pose <span class="trnote" data-type="inferé" data-page="002recto">$R_i=\dfrac{S}{S_i}$ (produit des $S_j$, $j\neq i$)</span>.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

On applique Bézout : $\exists U_1,\dots,U_p$ tels que $U_1R_1+\dots+U_pR_p=1$.

En composant par $u$ :

$$
U_1(u)R_1(u)+\dots+U_p(u)R_p(u)=\mathrm{Id}_E
$$

(1) Montrons $\ker S(u)\supset\bigoplus&#95;{i=1}^p\ker S_i(u)$.

Soit $x\in\ker S(u)$ : $x=\sum&#95;{i=1}^p U_i(u)R_i(u)(x)$ et, car $S=S_iR_i$ :

$$
S_i(u)\big(U_i(u)R_i(u)(x)\big)=U_i(u)\,S(u)(x)=0
$$

Donc $x=\sum_i U_i(u)R_i(u)(x)\in\sum_i\ker S_i(u)$.

(2) Montrons $\forall i$, $\ker S_i(u)\subset\ker S(u)$.

Comme $x\in\ker S_i(u)$ :

$$
S(u)(x)=\Big(\prod_{j\neq i}S_j(u)\Big)\big(S_i(u)(x)\big)=0
$$

(3) Montrons que la somme est directe.

Soit $x_i\in\ker S_i(u)$ avec $\sum&#95;{i=1}^p x_i=0$ ; montrons $\forall i$, $x_i=0$.

Soit $j\in[1,p]$ : $U_j(u)R_j(u)(x_i)=0$ car $S_i\mid R_j$ pour $i\neq j$ (car $R_j=\prod&#95;{k\neq j}S_k$), donc $U_j(u)R_j(u)(x_i)=0$ puisque $S_i(u)(x_i)=0$.

Ensuite $x_i=\sum_h U_h(u)R_h(u)(x_i)=U_i(u)R_i(u)(x_i)$.

Or $U_i(u)R_i(u)(x_i)=U_i(u)R_i(u)\big(\sum_h x_h\big)=0$.

d'où $\ker S(u)=\bigoplus_i\ker S_i(u)$.

Et $\pi_i=U_i(u)R_i(u)\in\mathbb{K}[u]$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété (somme directe d'endomorphismes)</span>

$E$ $\mathbb{K}$-espace vectoriel, $(E_i)&#95;{i\in[1,p]}$ $p$ sous-espaces vectoriels de $E$ tels que $E=\bigoplus&#95;{i=1}^p E_i$.

$\forall i\in[1,p]$, $u_i\in\mathcal{L}(E_i)$ ; alors $\exists!&#92;&#44;u\in\mathcal{L}(E)$ tel que $\forall i\in[1,p]$, $u&#124;&#95;{E_i}=u_i$.

On dit que $u$ est la somme directe des endomorphismes $u_i$ ($E_i$), et on écrit $u=\bigoplus u_i$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Unicité : supposons $\exists u\neq u'$ tels que $\forall i$, $u&#124;&#95;{E_i}=u'&#124;&#95;{E_i}=u_i$ ;

alors tout $x=\sum x_i$ avec $x_i\in E_i$ vérifie $u(x)=\sum u_i(x_i)=u'(x)$.

Existence : $u:x=\sum x_i\mapsto\sum&#95;{i=1}^p u_i(x_i)$.

</div>


### Interprétation matricielle

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Interprétation matricielle</span>

$E$ de dimension finie $n$ ; $E=\bigoplus&#95;{i=1}^p E_i$, $\forall i$, $u_i\in\mathcal{L}(E_i)$, $u=\bigoplus&#95;{i=1}^p u_i$ ;

alors $\mathcal{B}=(\mathcal{B}&#95;1,\dots,\mathcal{B}&#95;p)$ base de $E$ ($\mathcal{B}&#95;i$ base de $E_i$) :

$$
\mathrm{Mat}(u;\mathcal{B};\mathcal{B})=
\begin{pmatrix}
M_1 & & 0\\
& \ddots & \\
0 & & M_p
\end{pmatrix}
=\bigoplus_{i=1}^p M_i
$$

$\pi_i$ : matrice carrée d'ordre $\dim E_i$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème de Dunford</span>

$E$ $\mathbb{K}$-espace vectoriel de dimension $n$, $u\in\mathcal{L}(E)$, $P_u$ scindé sur $\mathbb{K}$ ;

alors $\exists!&#92;&#44;(d;v)\in\mathcal{L}(E)^2$ tel que $d$ soit diagonalisable, $v$ nilpotent, $u=d+v$ et $dv=vd$.

De plus cette décomposition est unique.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$&#92;&#123;\lambda_1,\dots,\lambda_p&#92;&#125;=\mathrm{Sp}(u)$ (distinctes), $\alpha_i$ multiplicités ; alors $E=\bigoplus&#95;{i=1}^p\ker(u-\lambda_i&#92;&#44;\mathrm{Id})^{\alpha_i}$.

$\forall i\in[1,p]$ : $u_i=u&#124;&#95;{N(\lambda_i)}=\lambda_i&#92;&#44;\mathrm{Id}+\omega_i&#124;&#95;{N(\lambda_i)}$ avec $\omega_i$ nilpotent (car $\chi&#95;{\omega_i}(X)=(X-\lambda_i)^{\alpha_i}$ ; il existe une base de $N(\lambda_i)$ dans laquelle la matrice de $\omega_i$ est triangulaire supérieure stricte).

$T_i=\mathrm{Mat}(\omega_i;\mathcal{B}&#95;i;\mathcal{B}&#95;i)$.

Donc la matrice de $u$ dans $(\mathcal{B}&#95;1,\dots,\mathcal{B}&#95;p)$ est bloc-diagonale : $\Pi_i=\lambda_i I&#95;{d_i}+T_i$ avec $T_i$ nilpotente.

La matrice de $u$ dans $(\mathcal{B}&#95;1,\dots,\mathcal{B}&#95;p)$ est égale à :

$$
\begin{pmatrix}
\Pi_1 & & 0\\
& \ddots & \\
0 & & \Pi_p
\end{pmatrix}
$$

matrice bloc-diagonale, d'où

$$
u=\bigoplus_{i=1}^p\lambda_i I_{N(\lambda_i)}+\omega_i
$$

Posons $d=\bigoplus&#95;{i=1}^p\lambda_i I&#95;{N(\lambda_i)}$ et $v=\bigoplus&#95;{i=1}^p\omega_i$.

Alors on a $u=d+v$ (1) et $vd=dv$ (2).

Pour justifier (1) : il suffit de le montrer sur chaque $N(\lambda_i)$ : $\forall x\in N(\lambda_i)$, $u(x)=u_i(x)=\lambda_i x+\omega_i(x)$.

De même pour (2) : $x\in N(\lambda_i)$, $v(x)=\omega_i(x)$ et $d(v(x))=\lambda_i&#92;&#44;\omega_i(x)=\omega_i(\lambda_i x)=v(d(x))$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

$$
\begin{pmatrix}1&3\\0&2\end{pmatrix}
=
\underbrace{\begin{pmatrix}1&0\\0&2\end{pmatrix}}_{d}
+
\underbrace{\begin{pmatrix}0&3\\0&0\end{pmatrix}}_{v}
$$

mais en général $dV\neq Vd$.

</div>


<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration (unicité de la décomposition de Dunford)</span>

Unicité : supposons $u=d+v=d'+v'$ avec $dv=vd$, $d'v'=v'd'$ ; $&#92;&#123;\lambda_1,\dots,\lambda_p&#92;&#125;=\mathrm{Sp}(u)$, $\alpha_i$ multiplicités.

On a $\pi_i\in\mathbb{K}[u]$ ; alors $d=\sum_i\lambda_i\pi_i\in\mathbb{K}[u]$ ; $S_i(X)=(X-\lambda_i)^{\alpha_i}$ ; $P_u(X)=(-1)^n\prod_i S_i(X)$.

**Attention** : la somme de 2 endomorphismes nilpotents n'est pas en général diagonalisable, sauf si les 2 endomorphismes commutent.

**Attention** : un endomorphisme nilpotent n'est pas diagonalisable, car s'il l'est ses valeurs propres sont toutes nulles ($P_f(X)=(-1)^nX^n$).

Montrons $dd'=d'd$ et $vv'=v'v$.

Comme $d\in\mathbb{K}[u]$, il suffit de montrer que $d'u=ud'$ :

$$
d'u=d'(d+v)=d'd+d'v,\qquad ud'=(d+v)d'=dd'+vd'
$$

Par récurrence : $\forall P\in\mathbb{K}[X]$, $d'P(u)=P(u)d'$ ; en particulier $dd'=d'd$.

$v=u-d$ ; or $dd'=d'd$, d'où $vv'=v'v$ ; $v'=u-d'$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Lemme 1</span>

$E$ de dimension finie, $f,g$ diagonalisables, $f\circ g=g\circ f$ : alors il existe une base diagonalisante commune à $f$ et $g$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Lemme 2</span>

$\varphi,\psi\in\mathcal{L}(E)$, $\varphi$ et $\psi$ nilpotents, $\psi\varphi=\varphi\psi$ : alors $\varphi+\psi$ est nilpotent (formule du binôme).

</div>

### 2 exemples théoriques

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple 1</span>

$M\in\mathcal{M}&#95;n(\mathbb{K})$ : alors $(M^k)&#95;k\to 0$ si et seulement si $\rho(M)<1$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

CN : $(M^k)\to 0$ $\Rightarrow$ $\rho(M)<1$.

$\lambda\in\mathrm{Sp}(M)$, $x\neq 0$ : $M^kx=\lambda^kx$, donc $&#92;&#124;M^kx&#92;&#124;=&#124;\lambda&#124;^k&#92;&#124;x&#92;&#124;\le&#92;&#124;M^k&#92;&#124;&#92;&#44;&#92;&#124;x&#92;&#124;$ ; d'où $&#124;\lambda&#124;^k\to 0$ $\Leftrightarrow$ $&#124;\lambda&#124;<1$ ; d'où $\rho(M)<1$.

CS : $\lambda_1,\dots,\lambda_p$ valeurs propres distinctes ; $M=P&#92;&#44;\mathrm{diag}(\Pi_1,\dots,\Pi_p)&#92;&#44;P^{-1}$ avec $\forall i$, $\Pi_i=\lambda_i I&#95;{d_i}+T_i$, $T_i$ triangulaire supérieure stricte.

$(M^k)\to 0$ $\Leftrightarrow$ $\forall i\in[1,p]$, $\Pi_i^k\to 0$.

$$
\Pi_i^k=(\lambda_i I+T_i)^k=\sum_{j=0}^{k}\binom{k}{j}T_i^j\lambda_i^{k-j}
$$

(avec $T_i^j=0$ pour $j\ge d_i$), d'où

$$
\|\Pi_i^k\|\le\sum_{j=0}^{d_i}\binom{k}{j}|\lambda_i|^{k-j}\|T_i^j\|
=|\lambda_i|^k\sum_{j=0}^{d_i}\binom{k}{j}|\lambda_i|^{-j}\|T_i^j\|
$$

fonction polynôme de $k$ (et $&#124;\lambda_i&#124;^k\to 0$ car $&#124;\lambda_i&#124;<1$).

</div>


### À savoir absolument (2)

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

$E$ $\mathbb{K}$-espace vectoriel de dimension $n$, $f\in\mathcal{L}(E)$ (avec $P_f$ scindé).

On définit $T_f:\mathcal{L}(E)\to\mathcal{L}(E)$, $g\mapsto T_f(g)=f\circ g-g\circ f$.

Alors : $f$ diagonalisable $\Leftrightarrow$ $T_f$ diagonalisable.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

CN : supposons $f$ diagonalisable.

$U_f:g\mapsto f\circ g$, $V_f:g\mapsto g\circ f$ ; $U_f,V_f\in\mathcal{L}(\mathcal{L}(E))$.

Alors $T_f=U_f-V_f$.

Montrons que $U_f$ et $V_f$ sont diagonalisables.

On utilise le fait que $f$ diagonalisable $\Leftrightarrow$ $\exists P\in\mathbb{K}[X]$ scindé sur $\mathbb{K}$ à racines simples.

Donc $\exists P$ tel que $P(f)=0$ : $P=\sum a_kX^k$, et $U_f^k(g)=f^k\circ g$, $V_f^k(g)=g\circ f^k$.

$\sum a_kU_f^k=0$, $\sum a_kV_f^k=0$ pour tout $g\in\mathcal{L}(E)$.

Donc $P(U_f)=0$. De même pour $V_f$ : $P(V_f)=0$.

Montrons $U_fV_f=V_fU_f$ : soit $g\in\mathcal{L}(E)$, $U_f(V_f(g))=f\circ(g\circ f)=(f\circ g)\circ f=V_f(U_f(g))$ → ok.

CS : on a $f=d+v$ avec $dv=vd$.

$$
T_f(g)=f\circ g-g\circ f=(d+v)g-g(d+v)=(dg-gd)+(vg-gv)=T_d(g)+T_v(g)
$$

Donc $T_f=T_d+T_v$.

Or on a montré que si un endomorphisme est diagonalisable, alors son $T$ est diagonalisable ; donc $T_d$ est diagonalisable.

Montrons que $T_v$ est nilpotent :

$$
(T_v^2)(g)=v\circ(v\circ g-g\circ v)-(v\circ g-g\circ v)\circ v=v^2\circ g-v\circ g\circ v-v\circ g\circ v+g\circ v^2
$$

$$
T_v^n=U_v^n-V_v^n
$$

Montrons que $U_v$ et $V_v$ sont nilpotents : $U_v^n(g)=v^n\circ g$, $V_v^n(g)=g\circ v^n$.

Donc $U_v$, $V_v$ nilpotents et commutent ; comme la décomposition $T_v=U_v-V_v$ est à termes nilpotents qui commutent, $T_v$ est nilpotent.

Car $T_dT_v=T_vT_d$ :

$$
d(vg-gv)-(vg-gv)d=T_dT_v\ \text{car } vd=dv
= v(dg-gd)-(dg-gd)v=T_vT_d
$$

À suivre : $T_v^n=0$ ; alors $v\in\mathrm{centre}(\mathcal{L}(E))=\mathbb{K}&#92;&#44;\mathrm{Id}&#95;E$ <span class="trnote" data-type="inferé" data-page="003verso">; donc $v=\lambda&#92;&#44;\mathrm{Id}$</span> ; or $v$ nilpotent, donc $v=0$ ; donc $f=d$ diagonalisable.

</div>


## III. Polynôme minimal d'un endomorphisme

$E$ $\mathbb{K}$-espace vectoriel de dimension $n$, $u\in\mathcal{L}(E)$ ;

$$
\chi:\mathbb{K}[X]\to\mathbb{K}[u]\ (\text{sous-algèbre de }\mathcal{L}(E)),\quad P\mapsto\chi(P)=P(u)
$$

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 1</span>

$\chi$ est non injectif.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

dem 1 :

$$
\ker\chi=\{P\in\mathbb{K}[X]\mid P(u)=0\}
$$

et il existe $P\neq 0$ dans $\ker\chi$.

dem 2 : $(I_u,u,\dots,u^{n^2})$ est liée : $\exists(a_0,\dots,a&#95;{n^2})\neq(0,\dots,0)$ tel que

$$
\sum_{k=0}^{n^2}a_ku^k=0
$$

Pour $Q(X)=\sum&#95;{k=0}^{n^2}a_kX^k$, on a $\chi(Q)=Q(u)=0$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Rappel</span>

$\ker\chi$ est un idéal de $\mathbb{K}[X]$ ; $\mathbb{K}[X]$ est un anneau principal, i.e. tout idéal de $\mathbb{K}[X]$ est engendré par un élément.

$J$ idéal de $\mathbb{K}[X]$, $J\neq&#92;&#123;0&#92;&#125;$ : il existe un polynôme $A\neq 0$ de degré minimal dans $J$ ; pour $B\in J$, la division euclidienne donne $B=AQ+R$ avec $\deg R<\deg A$, absurde donc $R=0$ ; $B=AQ$ ; donc $J=(A)$.

Donc $\exists!&#92;&#44;\omega_u$ tel que $(\omega_u)=\ker\chi$ : $\omega_u$ est le **polynôme minimal** de $u$, et $\omega_u(u)=0$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 2</span>

$\omega_u\mid P_u$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$P_u\in\ker\chi$, d'où $P_u=Q&#92;&#44;\omega_u$.

Conséquence : $\deg\omega_u\le n$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 3</span>

Toute racine du polynôme minimal $\omega_u$ est valeur propre de $u$, et réciproquement.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

CN : $\omega_u(X)=\sum&#95;{k=0}^{n}a_kX^k$ avec $a_n=1$ ; prenons $\lambda\in\mathbb{K}$ tel que $\omega_u(\lambda)=0$ ; alors $P_u(\lambda)=0$ (car $\omega_u\mid P_u$).

CS : $x\neq 0$, $\lambda\in\mathbb{K}$, $u(x)=\lambda x$ ; $\forall k\ge 1$, $u^k(x)=\lambda^kx$ ;

$$
\omega_u(u)(x)=\sum_k a_ku^k(x)=\Big(\sum_k a_k\lambda^k\Big)x=\omega_u(\lambda)x=0
$$

donc $\lambda$ est racine de $\omega_u$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 4</span>

$E$ $\mathbb{K}$-espace vectoriel de dimension $n$, $u\in\mathcal{L}(E)$, $P_u$ scindé sur $\mathbb{K}$ ; $\lambda_1,\dots,\lambda_p$ les valeurs propres de $u$ (distinctes), de multiplicités $\alpha_i$ : alors $\mathrm{Sp}(u)=&#92;&#123;\lambda_1,\dots,\lambda_p&#92;&#125;$ et

$$
E=\bigoplus_{i=1}^p\ker(u-\lambda_i\,\mathrm{Id})^{\alpha_i}
$$

</div>


<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

$E$ $\mathbb{K}$-espace vectoriel de dimension $n$, $u\in\mathcal{L}(E)$, $P_u$ scindé sur $\mathbb{K}$ ;

$u$ diagonalisable si et seulement si $\omega_u$ n'a que des racines simples.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

CN : comme $u$ est diagonalisable, $\exists P$ scindé à racines simples tel que $\omega_u\mid P$ ; donc $\omega_u$ est à racines simples.

CS : $P_u$ scindé, <span class="trnote" data-type="inferé" data-page="004verso">$\omega_u(X)=\prod&#95;{i=1}^p(X-\lambda_i)$</span>, calcul : $\omega_u=\prod(X-\lambda_i)$.

</div>

<div class="bloc contre-exemple" markdown="1">

<span class="bloc-titre">Contre-exemple</span>

**Attention** : pour $A,B$, on a $P&#95;{AB}=P&#95;{BA}$, mais en général $\omega&#95;{AB}\neq\omega&#95;{BA}$.

<span class="trnote" data-type="incertain" data-page="004verso" data-note="AB et BA écrits au scan ne sont pas les produits des matrices A, B données (on attendrait AB=[[1,0],[0,0]] et BA=[[0,0],[0,1]]) ; transcription fidèle au scan, contre-exemple à vérifier">Exemple :</span>

$$
A=\begin{pmatrix}0&1\\0&0\end{pmatrix},\quad
B=\begin{pmatrix}0&0\\1&0\end{pmatrix}
$$

$$
AB=\begin{pmatrix}0&1\\0&0\end{pmatrix},\quad
BA=\begin{pmatrix}0&0\\1&0\end{pmatrix}
$$

$P&#95;{AB}=X^2$, $P&#95;{BA}=X^2$ ;

mais $\omega&#95;{AB}=X^2\neq X=\omega&#95;{BA}$.

</div>

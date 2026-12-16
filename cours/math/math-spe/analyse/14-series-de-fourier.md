---
layout: chapitre
title: "Séries de Fourier"
numero: 14
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Spé"
niveau_slug: "math-spe"
partie: "Analyse"
source: "Math/Math Spé/Analyse/14 Séries de Fourier"
pages: 20
---


## I. Généralités sur les séries trigonométriques


<div class="bloc definition" markdown="1">

<span class="bloc-titre">Série trigonométrique</span>

On appelle **série trigonométrique** toute série de fonctions $\sum u_n$ où $\forall n\in\mathbb{N}$, $x\mapsto u_n(x)=a_n\cos nx+b_n\sin nx$, avec $(a_n)&#95;{n\ge0}$ et $(b_n)&#95;{n\ge0}$ dans $\mathbb{R}^{\mathbb{N}}$ (ou $\mathbb{C}^{\mathbb{N}}$).

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

On ne restreint pas la généralité en supposant que $b_0=0$ : une série trigonométrique s'écrit $a_0+\sum&#95;{n\ge1}(a_n\cos nx+b_n\sin nx)$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Polynôme trigonométrique</span>

On appelle **polynôme trigonométrique** toute application $P:\mathbb{R}\to\mathbb{R}$, $x\mapsto\sum&#95;{k=0}^{n}a_k\cos kx+b_k\sin kx$, où $(a_k)&#95;{0\le k\le n}$ et $(b_k)&#95;{0\le k\le n}$ sont dans $\mathbb{R}^{n+1}$ (ou $\mathbb{C}^{n+1}$).

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

Lorsque $a_0=0$ et $b_0=0$, la suite des sommes partielles associée à une série trigonométrique est une suite de polynômes trigonométriques.

</div>

**Représentation exponentielle d'un polynôme trigonométrique.**

$$
P(x)=a_0+\sum_{k=1}^{n}a_k\cos kx+b_k\sin kx
$$

On pose $c_0=a_0$ et, $\forall k\in\llbracket1,n\rrbracket$, $c_k=\frac{a_k-ib_k}{2}$ et $\bar c_k=\frac{a_k+ib_k}{2}$, d'où $a_k\cos kx+b_k\sin kx=c_ke^{ikx}+\bar c_ke^{-ikx}$. On en déduit

$$
\sum_{k=-n}^{n}c_ke^{ikx}=a_0+\sum_{k=1}^{n}\left(a_k\cos kx+b_k\sin kx\right)
$$

: forme trigonométrique = forme exponentielle $\sum&#95;{k=-n}^{n}c_ke^{ikx}$.

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

$\sum&#95;{n\in\mathbb{Z}}c_ne^{inx}$ CV sur $\mathbb{R}$ ssi $\sum&#95;{n\in\mathbb{Z}}&#124;c_n&#124;$ CV, c'est-à-dire si $\lim&#95;{(p,q)\to+\infty}\sum&#95;{k=p}^{q}&#124;c_k&#124;$ existe ($p<q$) ; analogue avec $\int_a^b f$. D'où l'intérêt des séries de Fourier : on dira que $\sum&#95;{n\in\mathbb{Z}}c_ne^{inx}$ converge si $\sum&#95;{n\in\mathbb{Z}}&#124;c_n&#124;&#124;$ CV, pour se fixer.

</div>

$\sum&#95;{n\in\mathbb{Z}}c_ne^{inx}$ CV sur $\mathbb{R}$ ssi $\sum&#95;{n\in\mathbb{Z}}&#124;c_n&#124;&#124;$ CV. Une fonction est $2\pi$-périodique ssi $\forall x\in\mathbb{R}$, $f(x+2\pi)=f(x)$ ($2\pi$ : plus petite période positive).

**Représentation intégrale des coefficients $(a_n)$ et $(b_n)$** (formules de Fourier, $f$ périodique) : sur $[0;2\pi]$, $f(x)=a_0+\sum&#95;{n\ge1}a_n\cos nx+b_n\sin nx$.

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Lemme 1</span>

$$
\int_{0}^{2\pi}\cos px\cos qx\,dx=
\begin{cases}
0 & \text{si } p\neq q\\
\pi & \text{si } p=q\neq 0\\
2\pi & \text{si } p=q=0
\end{cases}
$$

</div>

Deuxième relation du lemme 1 <span class="trnote" data-type="corrigé" data-page="002" data-note="cas « 2π si p=q=0 » corrigé d'après le scan 002, qui porte « 0 si p≠q et p=q=0 » et « π si p=q≠0 » ; 2ᵉ facteur lu « sin » (cohérent avec ces cas et avec l'usage pour bₙ), le manuscrit ressemble à « cos »">:</span>

$$
\int_{0}^{2\pi}\sin px\sin qx\,dx=
\begin{cases}
0 & \text{si } p\neq q \text{ ou } p=q=0\\
\pi & \text{si } p=q\neq 0
\end{cases}
$$

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Lemme 2</span>

$u:A\subset\mathbb{R}\to\mathbb{R}$ ($C^0$), $\varphi:A\subset\mathbb{R}\to\mathbb{R}$ ($C^0$) bornée. Si $\sum u_n$ CVU sur $A$, alors $\sum u_n\varphi$ CVU sur $A$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Soit $p<q$ : $\left&#124;\sum&#95;{k=p}^{q}(u_k(x)-f(x))\varphi(x)\right&#124;\le\sum&#95;{k=p}^{q}&#124;u_k(x)-f(x)&#124;&#124;\varphi(x)&#124;\le&#124;\varphi&#124;&#95;\infty\sum&#95;{k=p}^{q}&#124;u_k(x)-f(x)&#124;$, et le critère de Cauchy uniforme conclut.

</div>

Soit $p$ fixé : $\int_0^{2\pi}f(x)\cos px&#92;&#44;dx=a_p=\int_0^{2\pi}\cos px\left(\sum&#95;{k\ge0}u_k(x)\cos kx\right)dx$ <span class="trnote" data-type="corrigé" data-page="002" data-note="« = » entre aₚ et l'intégrale ajouté d'après le scan 002 (« ∫ f cos px = aₚ = ∫ cos px Σ uₖ cos kx »)"> (intégration terme à terme, lemme 2)</span>.

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Formules d'Euler-Fourier</span>

$\forall p\ge1$ : $a_p=\frac{1}{\pi}\int_0^{2\pi}f(x)\cos px&#92;&#44;dx$. Donc : pour $p=0$, $a_0=\frac{1}{2\pi}\int_0^{2\pi}f(x)&#92;&#44;dx$ ; $\forall p\ge1$, $b_p=\frac{1}{\pi}\int_0^{2\pi}f(x)\sin px&#92;&#44;dx$ ; $\forall p\in\mathbb{Z}$, $c_p=\frac{1}{2\pi}\int_0^{2\pi}f(x)e^{-ipx}&#92;&#44;dx$.

</div>

## II. Séries de Fourier


**$D$** = ensemble des fonctions définies sur $\mathbb{R}$, <span class="trnote" data-type="corrigé" data-page="002" data-note="« à val ds C » ajouté d'après le scan 002">à valeurs dans $\mathbb{C}$</span>, $2\pi$-périodiques, continues par morceaux sur $]0;2\pi[$, et telles que $\forall x\in\mathbb{R}$, $f(x)=\frac{f(x+0)+f(x-0)}{2}$.

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$D$ est un $\mathbb{C}$-espace vectoriel.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$D$, muni de $(f\mid g)=\frac{1}{2\pi}\int_0^{2\pi}f\bar g$, est un espace préhilbertien (produit scalaire hermitien).

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$(f\mid f)=0\Rightarrow f=0$ : $\int_0^{2\pi}&#124;f&#124;^2&#92;&#44;dt=0$ ; or $f$ est continue par morceaux sur $]0;2\pi[$ et vérifie la condition de raccord en tout point, donc $f=0$ sur $\mathbb{R}$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$\forall n\in\mathbb{Z}$, $e^{in\cdot}:x\mapsto e^{inx}$ ; $(e^{in\cdot})&#95;{n\in\mathbb{Z}}$ est une SON de $D$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$(e^{im\cdot}\mid e^{in\cdot})=\frac{1}{2\pi}\int_0^{2\pi}e^{i(n-m)t}&#92;&#44;dt=\delta_m^n$ (symbole de Kronecker).

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Coefficients de Fourier exponentiels</span>

$f\in D$, $\forall n\in\mathbb{Z}$ : on appelle **coefficient de Fourier « exponentiel »** (ou d'indice $n$) de $f$ le scalaire noté $c_n(f)$ (ou $c_n$) : $c_n(f)=(e^{in\cdot}\mid f)=\frac{1}{2\pi}\int_0^{2\pi}f(t)e^{-int}&#92;&#44;dt$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

Si $f$ est $T$-périodique et continue par morceaux : $\forall a\in\mathbb{R}$, $\int_a^{a+T}f=\int_0^T f$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Série de Fourier exponentielle</span>

$f\in D$ : on appelle **série de Fourier « exponentielle »** de $f$ la série $\sum&#95;{n\in\mathbb{Z}}c_n(f)e^{inx}=:S(f)$.

</div>

Deux problèmes : $S_f$ série CV ? et, en cas de convergence, a-t-on $S_f=f$ ?

**Sommes de Fourier « trigonométriques »** : $\forall n\ge1$ : $a_n(f)=\frac{1}{\pi}\int_0^{2\pi}f(x)\cos nx&#92;&#44;dx=c_n(f)+c&#95;{-n}(f)$ et $b_n(f)=\frac{1}{\pi}\int_0^{2\pi}f(x)\sin nx&#92;&#44;dx$. De plus $c_0+\sum&#95;{k=1}^{n}c_ke^{ikx}+c&#95;{-k}e^{-ikx}=a_0+\sum&#95;{k=1}^{n}\left(a_k(f)\cos kx+b_k(f)\sin kx\right)$, d'où la série de Fourier trigonométrique $S_f(x)=a_0+\sum&#95;{k\ge1}\left(a_k(f)\cos kx+b_k(f)\sin kx\right)$, avec $a_0=\frac{1}{2\pi}\int_0^{2\pi}f$.

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété (parité)</span>

$f:\mathbb{R}\to\mathbb{R}$ : si $f$ est paire, $\forall k\in\mathbb{Z}$, $b_k(f)=0$ et $S_f(x)=\sum&#95;{k\ge0}a_k(f)\cos kx$ ; si $f$ est impaire, $\forall k\ge0$, $a_k(f)=0$ et $S_f(x)=\sum&#95;{k\ge1}b_k(f)\sin kx$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété (dérivation)</span>

$f\in D$ dérivable et $f'\in D$ alors $c_n(f')=in&#92;&#44;c_n(f)$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$c_n(f')=\frac{1}{2\pi}\int_0^{2\pi}f'(t)e^{-int}&#92;&#44;dt=\frac{1}{2\pi}\sum_j\int&#95;{x_j}^{x&#95;{j+1}}f'(t)e^{-int}&#92;&#44;dt$ ($f'$ continue par morceaux) ; par IPP, $=\frac{1}{2\pi}\sum_j\left[f(t)e^{-int}\right]&#95;{x_j}^{x&#95;{j+1}}+\frac{in}{2\pi}\int_0^{2\pi}f(t)e^{-int}&#92;&#44;dt=in&#92;&#44;c_n(f)$ (les termes de bord se compensent par périodicité).

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Lemme de Riemann-Lebesgue</span>

$f\in L^2([0;2\pi],\mathbb{R})$ <span class="trnote" data-type="corrigé" data-page="003" data-note="scan 003 : exposant « L² » confirmé (L¹ corrigé en L²) ; « D ⊂ L¹ » devenu « D ⊂ L² » pour rester cohérent avec l'hypothèse L² du lemme">:</span> $\lim&#95;{n\to+\infty}\int_0^{2\pi}f(x)\cos nx&#92;&#44;dx=\lim&#95;{n\to+\infty}\int_0^{2\pi}f(x)\sin nx&#92;&#44;dx=0$, c'est-à-dire $\lim&#95;{n\to\pm\infty}c_n(f)=0$ (en particulier si $f\in D$, $D\subset L^2$).

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$f\in D$ alors : 1) $\forall k\in\mathbb{Z}$, $f\mapsto c_k(f)$ est linéaire ($D\to\mathbb{C}$) ; 2) $\forall n\ge1$, $f\mapsto a_n(f)$ et $f\mapsto b_n(f)$ sont linéaires ($D\to\mathbb{R}$).

</div>

## III. Les théorèmes de convergence sur les séries de Fourier


<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème 1 (convergence en moyenne quadratique) — énoncé au programme, démonstration hors programme</span>

$f\in D$ : la suite $S_N=\sum&#95;{k=-N}^{N}c_k(f)e^{ik\cdot}$ ($N\ge1$) converge dans $D$ (pour la norme). Il ne s'agit pas d'une convergence ponctuelle, mais d'une **convergence en moyenne** (quadratique).

</div>

Idée de la démonstration :

(1) à connaître pour la colle : $f\in D$, $N\ge1$ : $\mathrm{Vect}(e^{ik\cdot})&#95;{k\in[-N,N]}=F_N$, $\dim F_N=2N+1$ ; $S_N=\sum&#95;{k=-N}^{N}c_k(f)e^{ik\cdot}$ ; $&#92;&#124;f-S_N&#92;&#124;=d(f,F_N)$ ; $\forall\varphi\in F_N$, $&#92;&#124;f-S_N&#92;&#124;\le&#92;&#124;f-\varphi&#92;&#124;$ ($S_N$ est la projection orthogonale de $f$ sur $F_N$).

(2) On utilise le théorème (Weierstrass) : les polynômes trigonométriques sont denses dans l'espace des fonctions continues $2\pi$-périodiques pour la norme uniforme. Conséquence : $\forall\varepsilon>0$, $\exists P$ polynôme trigonométrique tel que $&#92;&#124;f-P&#92;&#124;&#95;\infty<\varepsilon$ ; d'où $&#92;&#124;f-P&#92;&#124;&#95;D^2=\frac{1}{2\pi}\int_0^{2\pi}&#124;f-P&#124;^2&#92;&#44;dt\le&#92;&#124;f-P&#92;&#124;&#95;\infty^2$ ; pour $N$ assez grand (ordre de $P$) : $&#92;&#124;f-S_N&#92;&#124;\le&#92;&#124;f-P&#92;&#124;<\varepsilon$.

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème de Parseval</span>

$f\in D$ alors : 1) $\sum&#95;{n\in\mathbb{Z}}&#124;c_n(f)&#124;^2$ CV ; 2) $\sum&#95;{n\in\mathbb{Z}}&#124;c_n(f)&#124;^2=&#92;&#124;f&#92;&#124;&#95;D^2=&#124;c_0(f)&#124;^2+\frac12\sum&#95;{n\ge1}\left(&#124;a_n(f)&#124;^2+&#124;b_n(f)&#124;^2\right)$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Pythagore ($S_N\perp f-S_N$) : $&#92;&#124;f&#92;&#124;&#95;D^2=&#92;&#124;f-S_N&#92;&#124;^2+&#92;&#124;S_N&#92;&#124;^2$, avec $&#92;&#124;S_N&#92;&#124;^2=\sum&#95;{k=-N}^{N}&#124;c_k(f)&#124;^2$. Quand $N\to+\infty$, $&#92;&#124;f-S_N&#92;&#124;\to0$ (théorème 1), donc $\sum&#95;{k\in\mathbb{Z}}&#124;c_k(f)&#124;^2$ CV et $&#92;&#124;f&#92;&#124;&#95;D^2=\lim&#92;&#124;S_N&#92;&#124;^2=\sum&#95;{k\in\mathbb{Z}}&#124;c_k(f)&#124;^2$. Enfin $\sum&#95;{k=-N}^{N}&#124;c_k(f)&#124;^2=&#124;c_0&#124;^2+\sum&#95;{k=1}^{N}\left(&#124;c_k(f)&#124;^2+&#124;c&#95;{-k}(f)&#124;^2\right)$ et $&#124;c_k(f)&#124;^2+&#124;c&#95;{-k}(f)&#124;^2=\frac12\left(&#124;a_k(f)&#124;^2+&#124;b_k(f)&#124;^2\right)$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque (fin de Parseval)</span>

$&#124;c_k&#124;^2+&#124;c&#95;{-k}&#124;^2=\frac12\left(&#124;a_k&#124;^2+&#124;b_k&#124;^2\right)$ : OK.

</div>

<div class="bloc contre-exemple" markdown="1">

<span class="bloc-titre">Contre-exemple : une série trigonométrique qui n'est pas une série de Fourier</span>

$f(x)=\sum&#95;{n\ge2}\frac{\sin nx}{\ln n}$ (d'après un exercice, cette série converge). Si c'était une série de Fourier, il existerait $g$ telle que $S_g=\sum&#95;{n\ge2}\frac{\sin nx}{\ln n}$ ; d'après Parseval, $&#92;&#124;g&#92;&#124;&#95;D^2=\frac12\sum&#95;{n\ge2}\frac{1}{(\ln n)^2}=+\infty$, absurde. Donc la réponse est non.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème 3 (dit de convergence normale)</span>

$f\in D$, $f$ continue et $f'$ continue par morceaux sur $\mathbb{R}$ alors : 1) $S_f$ CVN sur $\mathbb{R}$ ; 2) $S_f=f$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque (exemple de graphe)</span>

Exemple : fonction $2\pi$-périodique continue, C¹ par morceaux (graphe en arcs de parabole répétés).

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$f$ existe sur $[0;2\pi]$, mais $f'$ n'est pas forcément dans $D$. On pose $x_0=0\sim2\pi$ tel que $f'$ soit continue sur $]x_k;x&#95;{k+1}[$ et on définit

$$
\varphi(x)=
\begin{cases}
f'(x) & \text{si } x\in[0;2\pi]\setminus\{x_0\}\\
\frac{f'(x_0+0)+f'(x_0-0)}{2} & \text{si } x=x_0
\end{cases}
$$

ainsi $\varphi\in D$. Alors $c_n(\varphi)=in&#92;&#44;c_n(f)$ (IPP), donc pour $n\neq0$, $&#124;c_n(f)&#124;=\frac{&#124;c_n(\varphi)&#124;}{&#124;n&#124;}$. Comme $\varphi\in D$, Parseval appliqué à $\varphi$ assure la CV de $\sum&#95;{n\in\mathbb{Z}}&#124;c_n(\varphi)&#124;^2=\sum&#95;{n\neq0}n^2&#124;c_n(f)&#124;^2$. Par Cauchy-Schwarz, $\forall N\ge1$ :

$$
\sum_{|n|\le N}|c_n(f)|\le\left(\sum_{n\neq0,\,|n|\le N}n^2|c_n(f)|^2\right)^{1/2}\left(\sum_{n\neq0,\,|n|\le N}\frac{1}{n^2}\right)^{1/2}\le S\cdot\sqrt{2\sum_{n\ge1}\frac{1}{n^2}}
$$

Par le théorème de la limite monotone, $\sum&#95;{n\in\mathbb{Z}}&#124;c_n(f)&#124;$ CV. Or $&#124;c_n(f)e^{inx}&#124;\le&#124;c_n(f)&#124;$ sur $\mathbb{R}$ : donc CVN sur $\mathbb{R}$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Lemme</span>

$f\in D$ et $S_f$ CVN sur $\mathbb{R}$ alors $S_f=f$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration du lemme</span>

$S_f(x)=a_0+\sum&#95;{n\ge1}(a_n\cos nx+b_n\sin nx)$ (représentation intégrale des coefficients). On a $a_0=\frac{1}{2\pi}\int_0^{2\pi}S_f(x)&#92;&#44;dx$ ; $\forall n\ge1$, $a_n=\frac{1}{\pi}\int_0^{2\pi}S_f(x)\cos nx&#92;&#44;dx$, $b_n=\frac{1}{\pi}\int_0^{2\pi}S_f(x)\sin nx&#92;&#44;dx$. Posons $g=S_f-f$ : $\forall n\in\mathbb{Z}$, $c_n(g)=c_n(S_f)-c_n(f)=0$. D'où, avec Parseval, $&#92;&#124;g&#92;&#124;^2=\sum&#95;{n\in\mathbb{Z}}&#124;c_n(g)&#124;^2=0$. Donc $S_f=f$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème de Jordan-Dirichlet</span>

Si $f\in D$ et si $f$ est C¹ par morceaux sur $\mathbb{R}$ alors : 1) $\forall x\in\mathbb{R}$, $S_f(x)$ est une série CV ; 2) $\forall x\in\mathbb{R}$, $S_f(x)=\frac{f(x+0)+f(x-0)}{2}$ (en particulier $S_f(x)=f(x)$ si $f$ est continue en $x$).

</div>

## IV. Quelques exemples pour manipuler les séries de Fourier


<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple 1 : $f(x)=x^2$ sur $]-\pi;\pi]$, prolongée par $2\pi$-périodicité</span>

1) Développer $f$ en série de Fourier. 2) En déduire $\sum&#95;{n\ge1}\frac{1}{n^2}$ et $\sum&#95;{n\ge1}\frac{1}{n^4}$.

$f\in C^0&#95;{pm}(\mathbb{R};\mathbb{R})$ et $f\in C^1&#95;{pm}$ : d'après le théorème 3, 1) CVN sur $\mathbb{R}$ ; 2) $\forall x$, $S_f(x)=x^2$.

$f$ paire, donc $b_n=0$ et $a_0(f)=\frac{1}{\pi}\int_0^\pi x^2&#92;&#44;dx=\frac{\pi^2}{3}$.

$\forall n\ge1$ : $a_n(f)=\frac{2}{\pi}\int_0^\pi x^2\cos nx&#92;&#44;dx=\frac{2}{\pi}\left(\left[x^2\frac{\sin nx}{n}\right]&#95;0^\pi-\frac{2}{n}\int_0^\pi x\sin nx&#92;&#44;dx\right)=-\frac{4}{n\pi}\left(\left[x\frac{\cos nx}{n}\right]&#95;0^\pi-\frac{1}{n}\int_0^\pi\cos nx&#92;&#44;dx\right)=\frac{4(-1)^n}{n^2}$.

Donc $S_f(x)=\frac{\pi^2}{3}+4\sum&#95;{n=1}^{+\infty}\frac{(-1)^n}{n^2}\cos nx$ ; $\forall x\in]-\pi;\pi[$ : $x^2=\frac{\pi^2}{3}+4\sum&#95;{n\ge1}\frac{(-1)^n}{n^2}\cos nx$. En $x=0$ : $0=\frac{\pi^2}{3}+4\sum&#95;{n\ge1}\frac{(-1)^n}{n^2}$ ; en $x=\pi$ : $\pi^2=\frac{\pi^2}{3}+4\sum&#95;{n\ge1}\frac{1}{n^2}$, d'où $\sum&#95;{n\ge1}\frac{1}{n^2}=\frac{\pi^2}{6}$.

Pour $\sum&#95;{n\ge1}\frac{1}{n^4}$ : par Parseval, $\frac{1}{\pi}\int_0^\pi x^4&#92;&#44;dx=a_0^2+\frac12\sum&#95;{n\ge1}a_n^2=\frac{\pi^4}{9}+\frac12\sum&#95;{n\ge1}\frac{16}{n^4}$, d'où $\sum&#95;{n\ge1}\frac{1}{n^4}=\frac{\pi^4}{90}$.

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple 2 : $f=&#124;\sin x&#124;$</span>

1) Développer $f$ en série de Fourier. 2) Si $f\in C^0([a;b],\mathbb{R})$, montrer que $\lim&#95;{\lambda\to+\infty}\int_a^b f(t)&#124;\sin(\lambda t)&#124;&#92;&#44;dt=\frac{2}{\pi}\int_a^b f(t)&#92;&#44;dt$.

$f$ paire : $a_0=\frac{1}{\pi}\int_0^\pi\sin x&#92;&#44;dx=\frac{2}{\pi}$ ; $\forall n\ge1$, $a_n=\frac{2}{\pi}\int_0^\pi\sin x\cos nx&#92;&#44;dx$, avec $\sin x\cos nx=\frac12(\sin(n+1)x+\sin(1-n)x)$ (formule fausse pour $n=1$). Pour $n\neq1$ <span class="trnote" data-type="corrigé" data-page="007" data-note="formule intermédiaire rétablie d'après le scan 007 : deux termes en 1/(π(n+1)) et 1/(π(1−n)) avec [−cos]₀^π (l'ancienne version en 1/(π(1−n²)) ne redonnait pas a₂ₚ = −4/(π(4p²−1)))">:</span>

$$
a_n=\frac{1}{\pi(n+1)}\left[-\cos(n+1)x\right]_0^\pi+\frac{1}{\pi(1-n)}\left[-\cos(1-n)x\right]_0^\pi
$$

d'où $a&#95;{2p+1}=0$ et $a&#95;{2p}=-\frac{4}{\pi(4p^2-1)}$. Donc, $\forall x\in\mathbb{R}$ :

$$
|\sin x|=\frac{2}{\pi}-\frac{4}{\pi}\sum_{p\ge1}\frac{\cos 2px}{4p^2-1}
$$

2) $\int_a^b f(t)&#124;\sin\lambda t&#124;&#92;&#44;dt=\frac{2}{\pi}\int_a^b f(t)&#92;&#44;dt-\frac{4}{\pi}\int_a^b\varphi&#95;\lambda(t)f(t)&#92;&#44;dt$ où $\varphi&#95;\lambda(t)=\sum&#95;{p\ge1}\frac{\cos(2p\lambda t)}{4p^2-1}$. Or $&#124;\varphi&#95;\lambda(t)&#124;\le\sum&#95;{p\ge1}\frac{1}{4p^2-1}=\frac12$ (série télescopique), donc la série $\sum&#95;{p\ge1}\int_a^b\frac{\cos(2p\lambda t)}{4p^2-1}f(t)&#92;&#44;dt$ est CVN sur $[a;b]$. Pour $p$ fixé, Riemann-Lebesgue donne $\lim&#95;{\lambda\to+\infty}w_p(\lambda)=0$ avec $w_p(\lambda)=\int_a^b\frac{\cos(2p\lambda t)}{4p^2-1}f(t)&#92;&#44;dt$. **Attention** (encadrement) : $&#124;w_p(\lambda)&#124;\le\frac{(b-a)&#92;&#124;f&#92;&#124;&#95;\infty}{4p^2-1}$ ; $\forall\varepsilon>0$, $\exists p_0$ tel que $\sum&#95;{p>p_0}\frac{(b-a)&#92;&#124;f&#92;&#124;&#95;\infty}{4p^2-1}\le\varepsilon$ ; $\sum&#95;{p\ge1}w_p(\lambda)=\sum&#95;{p=1}^{p_0}w_p(\lambda)+\sum&#95;{p>p_0}w_p(\lambda)$ ; $\exists\lambda_0$ tel que $\forall\lambda\ge\lambda_0$, $\left&#124;\sum&#95;{p=1}^{p_0}w_p(\lambda)\right&#124;\le\varepsilon$. Conclusion : $\lim&#95;{\lambda\to+\infty}\int_a^b f(t)&#124;\sin\lambda t&#124;&#92;&#44;dt=\frac{2}{\pi}\int_a^b f(t)&#92;&#44;dt$.

</div>

## V. Cas des fonctions T-périodiques (T > 0)


<div class="bloc definition" markdown="1">

<span class="bloc-titre">$D_T$</span>

$D_T$ = ensemble des fonctions $f:\mathbb{R}\to\mathbb{C}$, $T$-périodiques, continues par morceaux, telles que $\forall x$, $f(x)=\frac{f(x+0)+f(x-0)}{2}$.

</div>

Pour revenir à des fonctions $2\pi$-périodiques : si $f\in D_T$, on introduit $g:\mathbb{R}\to\mathbb{C}$, $x\mapsto f\left(\frac{xT}{2\pi}\right)$.

**On appelle coefficients de Fourier de $f$ les coefficients de Fourier de $g$ :**

$$
a_0=\frac{1}{2\pi}\int_0^{2\pi}g(x)\,dx=\frac{1}{2\pi}\int_0^{2\pi}f\left(\frac{xT}{2\pi}\right)dx
$$

(changement de variable $u=\frac{xT}{2\pi}$) :

$$
a_0=\frac{1}{T}\int_0^T f(u)\,du
$$

$\forall n\ge1$ :

$$
a_n=\frac{1}{\pi}\int_0^{2\pi}f\left(\frac{xT}{2\pi}\right)\cos nx\,dx=\frac{2}{T}\int_0^T f(u)\cos\left(\frac{2\pi n u}{T}\right)du
$$

(coefficients de Fourier de $f$, trigonométriques) ; de même

$$
b_n=\frac{2}{T}\int_0^T f(u)\sin\left(\frac{2\pi n u}{T}\right)du
$$

Coefficients de Fourier « exponentiels » : $\forall n\in\mathbb{Z}$,

$$
c_n=\frac{1}{T}\int_0^T f(u)e^{-\frac{2in\pi u}{T}}du
$$

Série de Fourier de $f$ :

$$
S_f(x)=a_0+\sum_{n\ge1}\left(a_n\cos\frac{2\pi nx}{T}+b_n\sin\frac{2\pi nx}{T}\right)=\sum_{n\in\mathbb{Z}}c_ne^{\frac{2\pi i n x}{T}}
$$

Tous les théorèmes de convergence restent valables.

## VI. Démonstration de Jordan-Dirichlet (à considérer comme un exercice)


**Rappel du théorème** : $f\in D$, $f$ C¹ par morceaux alors : 1) $\forall x\in\mathbb{R}$, $S_f(x)$ CV ; 2) $\forall x\in\mathbb{R}$, $S_f(x)=\frac{f(x+0)+f(x-0)}{2}$.

**Démonstration.** Lemme : $\forall x\in\mathbb{R}\setminus2\pi\mathbb{Z}$,

$$
\frac12+\sum_{k=1}^{n}\cos kx=\frac{\sin\left((n+\frac12)x\right)}{2\sin\frac{x}{2}}
$$

(la formule se prolonge en $0$ et, par $2\pi$-périodicité, en $2k\pi$, avec pour valeur $n+\frac12$).

On a $\sin a\cos b=\frac12(\sin(a+b)+\sin(a-b))$, donc $\sin\frac{x}{2}\cos kx=\frac12\left(\sin((k+\frac12)x)-\sin((k-\frac12)x)\right)$, d'où $2\sin\frac{x}{2}\sum&#95;{k=1}^{n}\cos kx=\sin((n+\frac12)x)+\sin\frac{x}{2}$, ce qui redonne le lemme.

Énoncé repris en haut de page (avec en marge « 2/ théorème de Césaro ») : ex 2 — 1) développer $f=&#124;\sin x&#124;$ en série de Fourier ; 2) si $f\in C^0([a;b],\mathbb{R})$, $\lim&#95;{\lambda\to+\infty}\int_a^b f(t)&#124;\sin\lambda t&#124;&#92;&#44;dt=\frac{2}{\pi}\int_a^b f(t)&#92;&#44;dt$.

Démonstration de Jordan-Dirichlet (suite). Idée : sommes partielles de Fourier, en utilisant la représentation intégrale des coefficients de Fourier.

$$
S_n(x)=\frac{1}{\pi}\int_{-\pi}^{\pi}\left(\frac12+\sum_{k=1}^{n}\left(\cos ku\cos kx+\sin ku\sin kx\right)\right)f(u)\,du
$$

avec $\cos ku\cos kx+\sin ku\sin kx=\cos((u-x)k)$.

Lemme :

$$
S_n(x)=\frac{1}{\pi}\int_{-\pi}^{\pi}\frac{\sin\left((n+\frac12)(u-x)\right)}{2\sin\frac{u-x}{2}}f(u)\,du
$$

On pose $u=x+v$, $dv=du$ :

$$
S_n(x)=\frac{1}{\pi}\int_{-\pi-x}^{\pi-x}\frac{\sin((n+\frac12)v)}{2\sin\frac{v}{2}}f(x+v)\,dv=\frac{1}{\pi}\int_{-\pi}^{\pi}\frac{\sin((n+\frac12)v)}{2\sin\frac{v}{2}}f(x+v)\,dv=\frac{1}{\pi}\left(\int_0^\pi+\int_{-\pi}^0\right)
$$

($2\pi$-périodicité). Dans $\int&#95;{-\pi}^0$, on pose $v=-u$ (sin est impaire) : $\int_0^\pi\frac{\sin((n+\frac12)u)}{2\sin\frac{u}{2}}f(x-u)&#92;&#44;du$. D'où :

$$
S_n(x)=\frac{1}{\pi}\int_0^\pi\frac{\sin((n+\frac12)v)}{2\sin\frac{v}{2}}\left(f(x-v)+f(x+v)\right)dv \quad (1)
$$

Calculons $\frac{1}{\pi}\int_0^\pi\frac{\sin((n+\frac12)v)}{2\sin\frac{v}{2}}dv$ : on prend $f=1$ dans (1), $S_n(x)=1$, donc $1=2\cdot\frac{1}{\pi}\int_0^\pi\frac{\sin((n+\frac12)v)}{2\sin\frac{v}{2}}dv$, d'où $\frac{1}{\pi}\int_0^\pi\frac{\sin((n+\frac12)v)}{2\sin\frac{v}{2}}dv=\frac12$.

On en déduit <span class="trnote" data-type="corrigé" data-page="011" data-note="crochet corrigé d'après le scan 011 : la différence f(x+v)+f(x−v)−(f(x+0)+f(x−0)) est divisée par v (pas de facteurs 1/2), ce qui rend la formule cohérente avec la définition de φ(v) juste après ; le scan écrit v/sin(v/2) alors qu'avec le noyau 1/(2 sin(v/2)) de (1) il faudrait v/(2 sin(v/2)) — facteur 2 laissé tel quel (source inchangée)">:</span>

$$
S_n(x)-\frac{f(x+0)+f(x-0)}{2}=\frac{1}{\pi}\int_0^\pi\frac{f(x+v)+f(x-v)-(f(x+0)+f(x-0))}{v}\cdot\frac{v}{\sin\frac{v}{2}}\sin\left((n+\frac12)v\right)dv
$$

avec

$$
\varphi(v)=\frac{f(x+v)+f(x-v)-(f(x+0)+f(x-0))}{v}\cdot\frac{v}{\sin\frac{v}{2}}
$$

**Attention**, reconnaître un quotient différentiel.

Rappel (Riemann-Lebesgue) : $f$ intégrable sur $[a;b]$ alors $\lim&#95;{\lambda\to+\infty}\int_a^b\varphi(t)\sin\lambda t&#92;&#44;dt=0$.

$f$ C¹ par morceaux sur $[0;\pi]$ : $\lim&#95;{v\to0^+}\frac{f(x+v)-f(x+)}{v}$ existe ($=f_d'(x)$) et $\lim&#95;{v\to0^+}\frac{f(x-v)-f(x-)}{v}$ existe ($=f_g'(x)$) ; ainsi $\varphi$ est C¹ par morceaux sur $[0;\pi]$, prolongeable par continuité en $0$, et on peut appliquer Riemann-Lebesgue.

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple : développement de $f=\frac{1}{2-\cos x}$ (calculs)</span>

$f\in C^1$ : $S_f=f$ et, $f$ paire, $\forall n$, $b_n=0$.

Idée : développer $f/e^{ix}$. Comme $\cos x=\frac{e^{ix}+e^{-ix}}{2}$ :

$$
f(x)=\frac{2}{4-(e^{ix}+e^{-ix})}=\frac{2e^{ix}}{4e^{ix}-(e^{2ix}+1)}=\frac{-2e^{ix}}{e^{2ix}-4e^{ix}+1}
$$

Avec $X=e^{ix}$ : $f(x)=\frac{-2X}{X^2-4X+1}=g(X)$, où $X'=2+\sqrt3>1$ et $X''=2-\sqrt3<1$ sont les racines de $X^2-4X+1$. D'où

$$
g(X)=-\frac{1}{\sqrt3}\left(\frac{X'}{X-X'}-\frac{X''}{X-X''}\right)
$$

et, comme $X'X''=1$ et $\frac{1}{X'^n}=X''^n$ :

$$
f(x)=\frac{1}{\sqrt3}\left(1+2\sum_{n\ge1}(2-\sqrt3)^n\cos nx\right)
$$

La série $\sum(2-\sqrt3)^n\cos nx$ est CVN (donc CVS) sur $\mathbb{R}$ : cette série trigonométrique, égale à $f$, est la série de Fourier de $f$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Lemme</span>

**Attention** : si $f$ est égale à la somme d'une série trigonométrique CVU, alors cette série trigonométrique est la série de Fourier de $f$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Si $f(x)=a_0+\sum&#95;{n\ge1}(a_n\cos nx+b_n\sin nx)$ (CVU), alors, par intégration terme à terme : $a_0=\frac{1}{2\pi}\int_0^{2\pi}f(x)&#92;&#44;dx$, $a_n=\frac{1}{\pi}\int_0^{2\pi}f(x)\cos nx&#92;&#44;dx$, $b_n=\frac{1}{\pi}\int_0^{2\pi}f(x)\sin nx&#92;&#44;dx$.

</div>

Remarque sur les séries de Fourier d'une fonction qui est « propre » dans $D$ (le haut de la page est la fin d'un corrigé, non transcrite).

## VII. Exercices


<ol class="enonces">
<li>Soit $f$ la fonction $2\pi$-périodique définie par $f(x)=x$ sur $]-\pi;\pi[$ : développer $f$ en série de Fourier.</li>
<li>Inégalité de Wirtinger : soit $f\in C^1(\mathbb{R},\mathbb{R})$, $2\pi$-périodique. Comparer $\int_0^{2\pi}f'^2$ et $\int_0^{2\pi}f^2$ ; étudier le cas d'égalité.</li>
<li>Soient $(a_n)$ et $(b_n)$ deux suites réelles, et $f_n(x)=a_n\cos nx+b_n\sin nx$. On suppose $f_n\xrightarrow{CVU}0$. Montrer que $\lim a_n=\lim b_n=0$. (Indication : introduire $c_n=a_n-ib_n$, exprimer $f_n$ en fonction de $c_n$ et $\bar c_n$, et étudier $I_n=\int_0^{2\pi}f_n(x)e^{-inx}&#92;&#44;dx$.)</li>
<li>Soit $f$ $2\pi$-périodique, impaire, définie sur $]0;\pi[$ par $f(x)=\mathrm{ch}&#92;&#44;x$. 1) Calculer $c_n$. 2) Calculer $\int_0^{+\infty}\frac{\cos(xt)}{\mathrm{ch}&#92;&#44;t}&#92;&#44;dt$.</li>
</ol>

## VIII. Concours commun Mines-Ponts-Télécom 1986 (énoncé)


<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque (en-tête du sujet)</span>

Épreuve de mathématiques du concours d'admission 1986 (École nationale des ponts et chaussées, Écoles nationales supérieures de l'aéronautique et de l'espace, de techniques avancées, des télécommunications, des mines de Paris, des mines de Saint-Étienne, des mines de Nancy, des télécommunications de Bretagne, École polytechnique — option T.A.), 1ʳᵉ épreuve, options M, P′ et T.A., durée 4 heures, page 71. Mention manuscrite en marge : « Concours commun Mines-Ponts-Telecom, 1986, <span class="trnote" data-type="corrigé" data-page="017" data-note="marge du scan 017 : « Math I », pas « 1ʳᵉ épreuve » (cohérent avec l'en-tête imprimé de la page 72)">Math I</span>, options M-P′-IA ». Les candidats sont priés de mentionner de façon apparente sur la première page de la copie : MATHÉMATIQUES I. Dans tout l'énoncé, le corps de base est celui des nombres réels ; toutefois, l'usage des nombres complexes sera admis, et pourra, dans beaucoup de questions, être très utile.

</div>

<ol class="enonces">
<li>Pour $n\in\mathbb{N}$, déterminer les valeurs de $x$ réel pour lesquelles l'intégrale $I_n(x)=\int_0^\pi\frac{\cos nt&#92;&#44;dt}{1-x\cos t}$ est convergente. Montrer que la fonction $I_n$ est définie sur un ensemble symétrique par rapport à l'origine ; étudier la parité de $I_n$ selon les valeurs de $n$.</li>
<li>Calculer, pour $&#124;x&#124;<1$, $I_0(x)$ et $I_1(x)$. Lorsque $n\ge1$ et $&#124;x&#124;<1$, trouver une relation simple entre $I&#95;{n+1}(x)+I&#95;{n-1}(x)$ et $I_n(x)$. En déduire, pour $n\ge1$ et $&#124;x&#124;<1$, la valeur de $I_n(x)$.</li>
<li>Pour $t\in\mathbb{R}$, développer en série entière les applications qui, à $x$ réel tel que $&#124;x&#124;<1$, associent $\frac{1}{x^2-2x\cos t+1}$ et $\frac{1-x^2}{x^2-2x\cos t+1}$. En déduire, en posant $x=e^{-\alpha}$ où $\alpha$ est un réel strictement positif, le développement en série de Fourier de l'application qui, à $t$ réel, associe $\frac{1}{\mathrm{ch}&#92;&#44;\alpha-\cos t}$ ($\alpha>0$). Retrouver, à l'aide du développement précédent, la valeur de $I_n(x)$ pour $&#124;x&#124;<1$ et $n\in\mathbb{N}$.</li>
</ol>

Page 72 du même sujet (mention manuscrite : « page 72, 1986, Concours commun Mines-Ponts-Telecom, Math I, options M-P′-IA »).

<ol class="enonces">
<li>Calculer, pour $p\in\mathbb{N}$, $y$ réel tel que $&#124;y&#124;>1$ et $t$ réel tel que $0<t<\pi$, le produit $(y^2-2y\cos t+1)\cdot\sum&#95;{n\ge p+1}\frac{\sin((n+1)t)}{\sin t}y^{p-n}$, dont on devra donner une expression simple. En déduire, pour $p\in\mathbb{N}$ et $t\in\mathbb{R}$, le quotient et le reste de la division euclidienne de $X^{p+2}$ par $(X^2-2X\cos t+1)$ selon les puissances décroissantes de $X$. Calculer, pour $n\ge2$ et $k$ entier tel que $1\le k\le E(\frac{n}{2})$ (en notant $E(u)$ la partie entière du réel $u$), l'intégrale $I_n\left(\frac{1}{\cos[(2k-1)\frac{\pi}{2n}]}\right)$.</li>
<li>Calculer, pour $n$ et $p$ entiers positifs ou nuls, $\int_0^\pi\cos nt\cdot\cos^p t&#92;&#44;dt$. En déduire le développement en série entière de la restriction de $I_n$ à $]-1,1[$. Étudier, pour $0<x<1$ fixé, la monotonie et la convergence de la suite $&#92;&#123;I_n(x)&#92;&#125;&#95;{n\in\mathbb{N}}$ ; déterminer, pour $n$ fixé, $\lim&#95;{x\to1&#92;&#44;&#92;&#44;x<1}[I_n(x)-I&#95;{n+1}(x)]$. Étudier les variations de la restriction de $I_n$ à $]-1,1[$ ; préciser le sens de concavité du graphe correspondant. Tracer, dans un même repère, les graphes obtenus pour $0\le n\le4$.</li>
</ol>

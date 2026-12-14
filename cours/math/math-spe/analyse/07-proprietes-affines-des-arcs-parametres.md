---
layout: chapitre
title: "Propriétés affines des arcs paramétrés"
numero: 7
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Spé"
niveau_slug: "math-spe"
partie: "Analyse"
source: "Math/Math Spé/Analyse/07 Propriétés affines des arcs paramétrés"
pages: 12
---


## I. Généralités

La donnée sera $E$ ccn sur $\mathbb{R}$ ; $\mathcal{E}$ espace affine attaché à $E$.

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (espace affine)</span>

Si $\mathcal{E}$ est un ensemble et $E$ un e.v. sur $\mathbb{R}$, on dit que $\mathcal{E}$ est un **espace affine** attaché à $E$ si :

(i) $\forall a\in\mathcal{E}$, l'application $E\to\mathcal{E}$, $x\mapsto a+x$ (point + vecteur) réalise une bijection ;

(ii) $\forall (x,y)\in E\times E$, $\forall a\in\mathcal{E}$ : $a+(x+y)=(a+x)+y$.

</div>

Notation : pour $a\in\mathcal{E}$, $x\in E$, on note $a+x$ le point ainsi obtenu (on utilise aussi la notation $a\oplus x$, cf. SUP).

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Rappel</span>

$u:\mathcal{E}\to\mathcal{F}$ ($\mathcal{E}$, $\mathcal{F}$ s.e. affines attachés à $E$, $F$) est **affine** $\iff$ elle conserve les barycentres.

Partie linéaire d'une application affine : $L\in\mathcal{L}(E,F)$, caractérisée par :

$$
\forall (a,b)\in\mathcal{E}^2,\quad \overrightarrow{u(a)u(b)}=L(\overrightarrow{ab}).
$$

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Arc paramétré</span>

$E$ ccn, on appelle **arc paramétré** (à valeurs dans $E$) tout couple $(i,f)$ où $i$ est un intervalle de $\mathbb{R}$ (non réduit à un point) et $f\in\mathcal{C}(i,E)$.

De même, on appelle **arc paramétré** à valeurs dans $\mathcal{E}$ (attaché à $E$ ccn) tout couple $(i,f)$ où $f\in\mathcal{C}(i,\mathcal{E})$, $\mathcal{E}$ étant muni de la topologie définie par la distance $\mathcal{E}\times\mathcal{E}\to\mathbb{R}$, $(a,b)\mapsto d(a,b)=&#92;&#124;\overrightarrow{ab}&#92;&#124;$.

</div>

Il s'agit de faire l'étude pure des arcs paramétrés à valeurs dans $E$, car c'est de la géométrie d'un espace affine.

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">N.B.</span>

Tout espace affine est « vectorisable » par choix d'une origine. I.e. si on prend $a\in\mathcal{E}$ (qui va jouer le rôle d'origine), on définit $\mathcal{E}\to E$, $m\mapsto\overrightarrow{am}$ ; $\mathcal{E}$ devient un e.v. « pointé en $a$ ».

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Arc paramétré de classe $C^k$</span>

Arc paramétré de classe $C^k$ ($k\geq 1$) à valeurs dans $E$ : tout arc paramétré $(i,f)$ où $f\in\mathcal{C}^k(i,E)$.

On dit que l'arc paramétré $(i,f):i\to\mathcal{E}$ est de classe $C^k$ si $f:i\to\mathcal{E}$ est de classe $C^k$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Dérivée d'un arc à valeurs dans $\mathcal{E}$</span>

On dit que $f:i\to\mathcal{E}$ est **dérivable** si $i\to E$, $t\mapsto\overrightarrow{Of(t)}$ est dérivable, où $O\in\mathcal{E}$ (fixé) : cette dérivée ne dépend pas du choix de $O$.

$\overrightarrow{Of(t)}=\overrightarrow{OO'}+\overrightarrow{O'f(t)}$ ; $\frac{d}{dt}\overrightarrow{Of(t)}=\frac{d}{dt}\overrightarrow{O'f(t)}$ ; on note $\frac{d}{dt}\overrightarrow{O'f(t)}=f'(t)\in E$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Arc $C^k$ par morceaux</span>

On dit que l'arc paramétré $(i,f):i\to\mathcal{E}$ est <span class="trnote" data-type="corrigé" data-page="001" data-note="déf. « C^k par morceaux » lue sur le scan 001verso ; le bloc « C^1 » précédent n'avait pas de source dans le scan">$C^k$ par morceaux si $f$ est $C^k$ par morceaux</span>.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Arcs $C^k$-équivalents</span>

On dit que 2 arcs paramétrés $(i,f)$ et $(j,g)$ sont **$C^k$-équivalents** ($k\geq 1$) si $\exists\theta$ $C^k$-difféomorphisme de $i$ sur $j$ ($\theta\in\mathcal{C}^k(i,j)$ et $\theta^{-1}\in\mathcal{C}^k(j,i)$) tel que $f=g\circ\theta$, et $\forall t\in i$, $\theta'(t)\neq 0$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Proposition</span>

La relation « être $C^k$-équivalents » est une relation d'équivalence sur l'ensemble des arcs paramétrés à valeurs dans $E$ ou $\mathcal{E}$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Arc géométrique (courbe)</span>

Une classe de $C^k$-équivalence est appelée **arc géométrique** ou **courbe**.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Pratique</span>

$(i,f)\underset{C^k}{\sim}(j,g)$ : $f=g\circ\theta$ ; $f(i)$ = support de l'arc paramétré $(i,f)$ ; si $(i,f)\sim(j,g)$ alors $f(i)=g(j)$ = support.

Par abus de langage, une courbe est un arc paramétré $(i,f)$, $f:i\to\mathcal{E}$, $t\mapsto f(t)\in\mathcal{E}$ ; on identifie en général une classe d'équivalence avec un représentant de cette classe.

</div>

L'étude de la géométrie différentielle, c'est l'étude des propriétés des arcs paramétrés invariantes par $C^k$-équivalence. On dit alors qu'une propriété est « intrinsèque » de la courbe.

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Multiplicité d'un point d'un arc</span>

$(i,f)$ arc paramétré $C^p$ ($p\geq 1$), $i\to\mathcal{E}$, $t\mapsto f(t)$. $t_0\in i$, $M_0=f(t_0)$ ($M_0$ est le point de paramètre $t_0$). On dit que $M_0$ est un point :

— **simple** de $(i,f)$ si $f'(t_0)\neq 0$ (ordre 1) ;

— **double** si $f'(t_0)=0$ et $f''(t_0)\neq 0$ (ordre 2) ;

— **d'ordre $p$** si $f'(t_0)=\dots=f^{(p-1)}(t_0)=0$ et $f^{(p)}(t_0)\neq 0$ (ordre $p$) ;

— **infini** si $\forall k$, $f^{(k)}(t_0)=0$ (ordre $\infty$).

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Proposition</span>

La définition de la multiplicité d'un point $M_0$ de $(i,f)$ est une propriété **intrinsèque** de la courbe (i.e. invariante par changement de paramètre).

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Changement de paramètre</span>

$(i,f)\underset{C^k}{\sim}(j,g)$ : on dit que $(j,g)$ se déduit de $(i,f)$ par **changement de paramètre**.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

$$
f:]0,2\pi[\to\mathbb{R}^2,\quad t\mapsto\begin{cases}x=\cos t\\ y=\sin t\end{cases}
$$

: les points de $f$ sont tous **simples** ;

$$
g:]0,2\pi[\to\mathbb{R}^2,\quad s\mapsto\begin{cases}x=\cos 2s\\ y=\sin 2s\end{cases}
$$

: les points de $g$ sont **doubles** ;

$\mathrm{supp}(f)=\mathrm{supp}(g)$ (le cercle, schéma dessiné) ; donc ces 2 arcs paramétrés ne sont pas $C^\infty$-équivalents.

</div>

Par abus de langage : courbe = tout arc paramétré (et bien sûr tout changement de paramètre conserve les propriétés intrinsèques de l'arc géométrique associé).

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Point régulier, point singulier</span>

$(i,f)$ arc $C^1$ ; $M_0=f(t_0)$. On dit que $M_0$ est un point **régulier** si $f'(t_0)\neq 0$ ; **singulier** (ou stationnaire) si $f'(t_0)=0$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

En SPÉ, les arcs sont supposés posséder des dérivées continues jusqu'à l'ordre nécessaire.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Point d'inflexion analytique, point birégulier</span>

On dit que $M_0=f(t_0)$ (arc $C^k$) est un point d'**inflexion analytique** si $(f'(t_0),f''(t_0))$ est lié ; dans le cas contraire, $M_0$ est dit **birégulier**. Si tout point est régulier (resp. <span class="trnote" data-type="incertain" data-page="002" data-note="le scan 002recto semble écrire « simple » ; « birégulier » est cohérent avec la définition précédente">birégulier</span>), on dit que l'arc est **régulier** (resp. **birégulier**).

</div>

## II. Tangente et plan normal

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Hypothèses</span>

$(i,f)$ arc paramétré (à valeurs dans $\mathcal{E}$) de classe $C^k$, $k\geq 1$, $\forall t\in i$, $f'(t)\neq 0$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Tangente en un point</span>

$(i,f)$ $C^k$ : $\forall t_0\in i$ ; $M_0=f(t_0)$ ; alors $\exists p$ = plus petit entier $\geq 1$ tel que $f^{(p)}(t_0)\neq 0$.

On appelle **tangente** à la courbe $(i,f)$ en $M_0$ : $D&#95;{t_0}=(M_0,f^{(p)}(t_0))$ ; $D&#95;{t_0}=(M_0,f'(t_0))$ si $p=1$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Lecture de cette définition</span>

Exemple : $\mathbb{R}\to\mathbb{R}^2$, <span class="trnote" data-type="inferé" data-page="002" data-note="exemple classique">$t\mapsto(e^{-1/t},e^{-1/t^2})$</span>, avec $f(0)=(0,0)$ ; au sens du programme, on ne peut pas définir de tangente en $t=0$ car $\forall p\in\mathbb{N}$, $f^{(p)}(0)=0$. (Schéma : segment aboutissant à l'origine.)

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Tangente (au sens du programme)</span>

$(i,f)$ ; $M_0=f(t_0)$. On suppose :

1) $\forall t\in]t_0-\alpha,t_0+\alpha[\setminus&#92;&#123;t_0&#92;&#125;\subset i$ ;

2) $u:i'\to E$, $t\mapsto\frac{f(t)-f(t_0)}{&#92;&#124;f(t)-f(t_0)&#92;&#124;}$ ; $\lim&#95;{t\to t_0^+}u(t)=\lambda^+$, $\lim&#95;{t\to t_0^-}u(t)=\lambda^-$, avec $(\lambda^+,\lambda^-)$ lié.

Alors $D&#95;{t_0}=(M_0,\lambda^+)$ est la **tangente** à $(i,f)$ en $M_0$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Application</span>

$f(t)=$ <span class="trnote" data-type="inferé" data-page="002">$(e^{-1/t},e^{-1/t})$</span> ; $f(0)=(0,0)$ ; $t_0=0$ ; norme euclidienne sur $\mathbb{R}^2$ ;

$$
u(t)=\frac{1}{\sqrt{2}}\begin{pmatrix}1\\1\end{pmatrix}.
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Proposition</span>

Un arc $(i,f)$ qui a une tangente en $M_0=f(t_0)$ au sens du programme admet une tangente au sens de la définition précédente, et c'est la même.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\exists p$ = plus petit entier $\geq 1$ tel que $f^{(p)}(t_0)\neq 0$. Développement de Taylor : $f(t)=f(t_0)+\frac{(t-t_0)^p}{p!}(f^{(p)}(t_0)+\varepsilon(t))$ où $\lim&#95;{t\to t_0}\varepsilon(t)=0$.

$\exists\alpha>0$ : $\forall t\in]t_0-\alpha,t_0+\alpha[\setminus&#92;&#123;t_0&#92;&#125;$, $&#92;&#124;\varepsilon(t)&#92;&#124;\leq\frac{1}{2}&#92;&#124;f^{(p)}(t_0)&#92;&#124;$ ; alors $\forall t\in i'$, $&#92;&#124;f(t)-f(t_0)&#92;&#124;>0$ et

$$
u(t)=\frac{f(t)-f(t_0)}{\|f(t)-f(t_0)\|}=\frac{(t-t_0)^p}{|t-t_0|^p}\cdot\frac{f^{(p)}(t_0)+\varepsilon(t)}{\|f^{(p)}(t_0)+\varepsilon(t)\|}.
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite)</span>

$$
\lim_{t\to t_0^+}u(t)=\frac{f^{(p)}(t_0)}{\|f^{(p)}(t_0)\|}\ ;\qquad \lim_{t\to t_0^-}u(t)=\frac{-f^{(p)}(t_0)}{\|f^{(p)}(t_0)\|}.
$$

</div>

Or les 2 définitions sont de même type et invariantes par changement de paramètre : c'est une propriété **intrinsèque**.

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Hypothèses (dimension 3)</span>

$E$ e.v. de dim 3 ($\mathcal{E}$ esp. aff. attaché à $E$) ; $(i,f)\in\mathcal{C}^k$, $k\geq 2$ ; $\forall t\in i$ : $\exists p$ = plus petit entier $\geq 1$ tel que $f^{(p)}(t)\neq 0$, et $\exists q$ = plus petit entier $\geq p+1$ tel que $f^{(q)}(t)\neq 0$, avec $(f^{(p)}(t),f^{(q)}(t))$ libre.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Plan osculateur</span>

$E$ e.v. de dim 3 ($\mathcal{E}$ esp. aff. attaché à $E$, $\dim\mathcal{E}=\dim E=3$). $(i,f)$ ; $M_0=f(t_0)$. $p$ = petit entier $\geq 1$, $q\geq p+1$, $f^{(p)}(t_0)\neq 0$, $f^{(q)}(t_0)\neq 0$, $(f^{(p)}(t_0),f^{(q)}(t_0))$ libre.

Autour de $t_0$ : $\pi&#95;{t_0}=(M_0;f^{(p)}(t_0),f^{(q)}(t_0))$ — **plan osculateur**.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Lemme</span>

$M_0$ point birégulier de $(i,f)$ : $\pi&#95;{t_0}=(M_0;f'(t_0),f''(t_0))$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Application : équation cartésienne du plan osculateur</span>

$\mathcal{E}$ de dim 3, $(O,\vec e_1,\vec e_2,\vec e_3)$ repère affine ; $f:i\to\mathcal{E}$, $t\mapsto f(t)=O+x(t)\vec e_1+y(t)\vec e_2+z(t)\vec e_3\in\mathcal{E}$.

Équation cartésienne du PO :

$$
\begin{vmatrix}x-x(t_0)&x'(t_0)&x''(t_0)\\ y-y(t_0)&y'(t_0)&y''(t_0)\\ z-z(t_0)&z'(t_0)&z''(t_0)\end{vmatrix}=0.
$$

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (caractérisation du plan osculateur)</span>

$E$ e.v. de dim 3 ($\mathcal{E}$ esp. aff. attaché à $E$). $(i,f)$ arc param. ; $t_0\in i$ ; $M_0=f(t_0)$. $\Pi$ hyperplan affine de $\mathcal{E}$ d'équation $\Phi=0$ ($\Phi$ forme affine sur $\mathcal{E}$ : $\Phi(m)=\Phi(O)+\varphi(\overrightarrow{Om})$, $\varphi$ forme linéaire).

On suppose : $p$ = petit entier $\geq 1$, $f^{(p)}(t_0)\neq 0$, $\Phi(M_0)=0$, et $t\mapsto\Phi(f(t))$ admet $t_0$ comme racine d'ordre $\geq p+1$ (i.e. $\Phi(f(t))=o((t-t_0)^p)$ en $t=t_0$). Alors $\Pi=\pi&#95;{t_0}$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Taylor : $f(t)=f(t_0)+(t-t_0)f'(t_0)+\frac{(t-t_0)^2}{2!}f''(t_0)+\dots+\frac{(t-t_0)^p}{p!}(f^{(p)}(t_0)+\varepsilon(t))$.

$(O,\vec e_1,\dots,\vec e_n)$ repère affine de $\mathcal{E}$, $(\vec e_1,\dots,\vec e_n)$ base de $E$. $x\in E$ : $x=\sum&#95;{i}x_i\vec e_i$ ; $m\in\mathcal{E}$ : $m=O+\sum&#95;{i}x_i\vec e_i$ ; $\Phi(m)=\sum&#95;{i}a_ix_i+a_0$ ; $\Phi(b)=\Phi(a)+\varphi(\overrightarrow{ab})$.

$$
\Phi(f(t))=\Phi(f(t_0))+\varphi\Big((t-t_0)f'(t_0)+\dots+\frac{(t-t_0)^p}{p!}(f^{(p)}(t_0)+\varepsilon(t))\Big).
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite)</span>

1) $\Phi(f(t_0))=0$ et $\Phi(f(t))=\frac{(t-t_0)^p}{p!}F(\dots)=o((t-t_0)^p)$ ;

2) soit $q=p$ si $\varphi(f^{(p)}(t_0))\neq 0$ — sinon $\Phi(f(t))\neq o((t-t_0)^p)$, absurde ;

3) ou bien $\exists q>p$ : $\varphi(f^{(q)}(t_0))\neq 0$, et alors $\Phi(f(t))=(t-t_0)^q\left[\frac{1}{q!}\varphi(f^{(q)}(t_0))-\dots\right]$.

</div>

Application à la tangente et au plan osculateur (courbes ci-dessous).

### 1) Tangente à une courbe plane

$E$ e.v. de dim 2 ($\mathcal{E}$ esp. aff. attaché à $E$ ; $(O,\vec e_1,\vec e_2)$ repère affine de $\mathcal{E}$). $i\to\mathcal{E}$, $t\mapsto m=f(t)=O+x(t)\vec e_1+y(t)\vec e_2\in\mathcal{E}$ — ce que l'on écrit $t\mapsto\begin{pmatrix}x(t)\\y(t)\end{pmatrix}$ ; si on identifie $f$ avec $t\mapsto(x(t),y(t))$.

Une droite dans un plan est un hyperplan. $D$ droite d'équation $ux+vy+w=0$, $t_0\in i$, $f^{(p)}(t_0)\neq 0$ ; $D&#95;{t_0}=(M_0;f^{(p)}(t_0))$.

CNS pour que $D=T&#95;{t_0}$ ?

En appliquant le théorème : $ux(t)+vy(t)+w=o((t-t_0)^p)$ ;

$$
x(t)=x(t_0)+(t-t_0)x'(t_0)+\dots+\frac{(t-t_0)^p}{p!}x^{(p)}(t_0)+o((t-t_0)^p)
$$

$$
y(t)=y(t_0)+(t-t_0)y'(t_0)+\dots+\frac{(t-t_0)^p}{p!}y^{(p)}(t_0)+o((t-t_0)^p)
$$

en reportant et en identifiant : $\forall k\leq p$, $u x^{(k)}(t_0)+v y^{(k)}(t_0)=0$.

Lemme : si $\sum&#95;{k=0}^{p}a_k(t-t_0)^k=o((t-t_0)^p)$ alors $\forall k$, $a_k=0$.

### 2) En résumé

$ux+vy+w=0$ tangente à $(i,f)$ en $t_0$ $\iff$ $u x(t_0)+v y(t_0)+w=0$ et $\forall k\leq p$, $u x^{(k)}(t_0)+v y^{(k)}(t_0)=0$ ;

i.e. l'équation $ux(t)+vy(t)+w=0$ admet $t_0$ comme <span class="trnote" data-type="corrigé" data-page="003" data-note="scan 003verso : racine d'ordre ≥ p+1">racine d'ordre $\geq p+1$</span>.

En fait, si $p=1$ : $ux+vy+w=0$ tangente en $M_0=f(t_0)$ $\iff$ l'équation <span class="trnote" data-type="corrigé" data-page="003" data-note="scan 003verso : « ux(t)+vy(t)+w=0 admet t0 comme racine double »">$ux(t)+vy(t)+w=0$ admet $t_0$ comme racine double</span> $\iff$ la courbe et la droite en $M_0$ ont un contact d'ordre $\geq 2$.

### 3) Plan osculateur d'une courbe en dimension 3

$(O,\vec e_1,\vec e_2,\vec e_3)$ repère de $\mathcal{E}$ ; $\pi&#95;{t_0}=(M_0;f'(t_0),f''(t_0))$ ; $f(t)\mapsto\begin{pmatrix}x(t)\\y(t)\\z(t)\end{pmatrix}$.

$\mathcal{P}:ux+vy+wz+h=0$ ($(u,v,w,h)\in\mathbb{R}^4$, $(u,v,w)\neq(0,0,0)$).

$\mathcal{P}=\pi&#95;{t_0}\iff ux(t)+vy(t)+wz(t)+h=o((t-t_0)^2)$ ;

$ux+vy+wz+h=0$ **osculateur** à $(i,f)$ en $t_0$ si l'équation $ux(t)+vy(t)+wz(t)+h=0$ admet $t_0$ comme <span class="trnote" data-type="corrigé" data-page="004" data-note="scan 004recto : racine d'ordre ≥ q+1">racine d'ordre $\geq q+1$</span>.

$M_0$ point birégulier ($p=1$, $q=2$) de $(i,f)$ : $t_0$ racine d'ordre $\geq 3$. On dit que le contact entre $(i,f)$ et $\pi&#95;{t_0}$ est d'ordre $\geq 2$.

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

$$
t\mapsto\vec R(t)=\begin{pmatrix}\frac{1}{t-1}\\ \frac{1}{t-2}\\ \frac{1}{t-3}\end{pmatrix}\ ;\quad \vec R\,'(t)=\begin{pmatrix}\frac{-1}{(t-1)^2}\\ \frac{-1}{(t-2)^2}\\ \frac{-1}{(t-3)^2}\end{pmatrix}\ ;\quad \vec R\,''(t)=\begin{pmatrix}\frac{2}{(t-1)^3}\\ \frac{2}{(t-2)^3}\\ \frac{2}{(t-3)^3}\end{pmatrix}.
$$

Donc tous les points sont biréguliers.

Recherche de l'équation cartésienne du PO en $t_0$ (admettant $t_0$ comme racine d'ordre $\geq 3$) :

$$
\frac{u}{t-1}+\frac{v}{t-2}+\frac{w}{t-3}+h=\frac{h(t-t_0)^3}{(t-1)(t-2)(t-3)}
$$

d'où, pour $t=1$ : $u=\frac{h(1-t_0)^3}{(1-2)(1-3)}=\frac{h(1-t_0)^3}{2}$ ; pour $t=2$ : $v=\frac{h(2-t_0)^3}{(2-1)(2-3)}=-h(2-t_0)^3$ ; pour $t=3$ : $w=\frac{h(3-t_0)^3}{(3-1)(3-2)}=\frac{h(3-t_0)^3}{2}$ ; et $h=1$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Attention</span>

**Source d'erreurs** : les 3 coefficients sont des fonctions du paramètre $t_0$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

$$
x(t)=\frac{t+2}{t^2+t-1}\ ;\quad y(t)=\frac{t^2}{t^2+t-1}\ ;\quad z(t)=\frac{1}{t^4+t-1}.
$$

$M_0=f(t_0)$ point birégulier. $Ax+By+Cz+D=0$ : coordonnées du PO en $t_0$ : on doit avoir une racine d'ordre $\geq 3$ en $t_0$, i.e.

$$
A(t^2+t-1)+Bt^2+C+D(t^4+t-1)=0
$$

admet $t_0$ racine d'ordre $\geq 3$ :

$$
A(t_0+2)+Bt_0^2+C+D(t_0^4+t_0-1)=0\ ;\quad A+2Bt_0+4Dt_0^3+D=0\ ;\quad 2B+12Dt_0^2=0
$$

d'où $D=-1$ ; <span class="trnote" data-type="corrigé" data-page="004" data-note="scan 004recto : A+12t₀³-4t₀³-1=0">$A+12t_0^3-4t_0^3-1=0\Rightarrow A=1-8t_0^3$</span> ; $B=6t_0^2$ ; $C=$ <span class="trnote" data-type="inferé" data-page="004" data-note="valeur inférée du système 3×3, cohérente avec la dernière ligne du scan 004recto">$3t_0^4+16t_0^3-3$</span>.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple : distance d'un point au plan osculateur</span>

$(O,\vec e_1,\vec e_2,\vec e_3)$ repère de $\mathcal{E}$ :

$$
x=a\frac{\cos t}{\mathrm{sh}\,t}\ ;\quad y=a\frac{\sin t}{\mathrm{th}\,t}\ ;\quad z=a\,\mathrm{ch}\,t.
$$

Déterminer la distance du point $M$ au plan osculateur en un point $M$ de paramètre $t$.

— <span class="trnote" data-type="illisible" data-page="004">$\overrightarrow{OM}(t)=\dots$ ; $\frac{d\overrightarrow{OM}}{dt}=\dots$</span> ;

$$
\left(\frac{d\overrightarrow{OM}}{dt},\frac{d^2\overrightarrow{OM}}{dt^2}\right)=-\frac{2a^2}{\mathrm{sh}^3 t}\begin{pmatrix}\mathrm{ch}\,t\\ \mathrm{sh}\,t\\ -1\end{pmatrix}\neq 0
$$

— équation cartésienne du PO en $t$ : $y+x\mathrm{sh}t-a\mathrm{ch}t=0$ (on détermine $\lambda=-a\mathrm{ch}t$) ;

$$
d(O,\mathcal{PO})=\frac{|Ax_O+By_O+Cz_O+D|}{\sqrt{A^2+B^2+C^2}}.
$$

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple : arc dont tout point est un point d'inflexion analytique</span>

$(i,f)$ arc paramétré de classe $C^\infty$, régulier, et tel que tout point soit un point d'inflexion analytique : alors tout le support de l'arc est inclus dans une droite.

« pt d'inflexion analytique » : $\forall t\in i$, $(f'(t),f''(t))$ lié $\iff\exists(a(t),b(t))\neq(0,0)$ tel que <span class="trnote" data-type="corrigé" data-page="004" data-note="scan 004verso : a(t)f''(t)+b(t)f'(t)=0">$a(t)f''(t)+b(t)f'(t)=0$</span>.

Justifions que $a(t)\neq 0$ : <span class="trnote" data-type="corrigé" data-page="004" data-note="scan 004verso : si a(t)=0 alors b(t)f'(t)=0, or f'(t)≠0 donc b(t)=0, absurde">si $a(t)=0$, alors $b(t)f'(t)=0$ ; or $(i,f)$ régulier donc $f'(t)\neq 0$, d'où $b(t)=0$, absurde</span> (car $(a(t),b(t))\neq(0,0)$). Donc $\forall t\in i$, $\exists\lambda(t)$ : $f''(t)=\lambda(t)f'(t)$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple (suite) : point d'inflexion analytique</span>

$f''+\lambda f'=0$, $t_0\in i$ : $\lambda(t)=-\frac{\langle f'(t),f''(t)\rangle}{&#92;&#124;f'(t)&#92;&#124;^2}$ ;

$$
f'(t)=f'(t_0)\exp\left(-\int_{t_0}^{t}\lambda(u)du\right)
$$

(car $(e^u)'=u'e^u$) ;

$$
\forall t\in i,\quad f(t)=f(t_0)+\left(\int_{t_0}^{t}e^{-\int_{t_0}^{s}\lambda(u)du}ds\right)f'(t_0).
$$

$(i,f)$ = la droite $(f(t_0),f'(t_0))$.

Si on supprime la régularité : $\forall t$, $(f'(t),f''(t))$ lié. Exemple : <span class="trnote" data-type="inferé" data-page="005" data-note="spirale">$t\mapsto(e^{-t}\cos t,e^{-t}\sin t)$</span> (spirale tendant vers $(0,0)$).

</div>

## III. Étude locale des courbes planes

$\mathcal{E}&#95;2$ plan affine euclidien, $(O,\vec e_1,\vec e_2)$ repère orthonormé.

$(i,f)$ arc param. à valeurs dans $\mathcal{E}&#95;2$ ; et $\exists p$ = petit entier $\geq 1$, $\exists q$ = petit entier $\geq p+1$ : $(f^{(p)}(t_0),f^{(q)}(t_0))$ libre. La tangente en $M_0$ est donnée.

Dans le repère affine $(M_0;\vec u,\vec v)$ avec $\vec u=\frac{f^{(p)}(t_0)}{&#92;&#124;f^{(p)}(t_0)&#92;&#124;}$ :

$$
f(t)=f(t_0)+(t-t_0)f'(t_0)+\dots+\frac{(t-t_0)^p}{p!}f^{(p)}(t_0)+\dots+\frac{(t-t_0)^q}{q!}f^{(q)}(t_0)+(t-t_0)^q\varepsilon(t)
$$

Coordonnées de $M(t)=f(t)$ dans ce repère : $x(t)=\frac{(t-t_0)^p}{p!}&#92;&#124;f^{(p)}(t_0)&#92;&#124;+o((t-t_0)^p)$ ; <span class="trnote" data-type="inferé" data-page="005">$y(t)=\frac{(t-t_0)^q}{q!}\langle f^{(q)}(t_0),\vec v\rangle+o((t-t_0)^q)$</span>.

Suivant la parité de $p$ et $q$ (schémas dessinés en marge) :

| | $q$ pair | $q$ impair |
|---|---|---|
| **$p$ pair** | rebroussement de 2ème espèce | point ordinaire (inflexion) |
| **$p$ impair** | rebroussement de 1ère espèce | point d'inflexion géométrique |

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple d'étude locale</span>

$$
\begin{cases}x=t+\sqrt{t^2-3t+2}\\ y=t-\sqrt{t^2-3t+2}\end{cases}
$$

$i=]-\infty;1]\cup[2;+\infty[$ ; <span class="trnote" data-type="corrigé" data-page="005" data-note="scan 005verso : y = t − √(t²−3t+2), confirmé par la résolution x+y=2t, xy=3t−2 (scan 006recto)">(y corrigé d'après le scan)</span>

$$
x'(t)=1+\frac{2t-3}{2\sqrt{t^2-3t+2}}=\frac{2\sqrt{t^2-3t+2}+2t-3}{2\sqrt{t^2-3t+2}}=\dots
$$

1) <span class="trnote" data-type="inferé" data-page="005" data-note="valeur de y′ peu lisible sur le scan ; cohérente avec y = t − √(t²−3t+2)">$y'(t)=1-\frac{2t-3}{2\sqrt{t^2-3t+2}}=\frac{2\sqrt{t^2-3t+2}-2t+3}{2\sqrt{t^2-3t+2}}$</span>

2) $x''(t)=\frac{-4}{\sqrt{t^2-3t+2}\left(\sqrt{t^2-3t+2}-(t-\frac{3}{2})\right)}$

3) tableau de variations de $y$ ; 4) tableau de variations de $x$ (signes de $y'$ et $x''$ sur $]-\infty;1]$ et $[2;+\infty[$ ; schémas dessinés).

</div>

Résolution : $\begin{cases}x+y=2t\\ xy=3t-2\end{cases}$ ; d'où $2xy=3(x+y)-4$ : l'arc paramétré a pour support la courbe (conique) d'équation $2xy=3(x+y)-4$.

— Étude de la conique : $2xy-3(x+y)+4=0$ ;

$$
\varphi(x,y)=(x\ y)\begin{pmatrix}0&c\\ c&0\end{pmatrix}\binom{x}{y}+\dots
$$

(partie quadratique ; partie affine). On cherche $\frac{\partial\varphi}{\partial x}(x,y)=0$, $\frac{\partial\varphi}{\partial y}(x,y)=0$, ce qui donne $x=y=\frac{3}{2}$ : conique à centre.

— $u=x-\frac{3}{2}$, $v=y-\frac{3}{2}$ ($x=u+\frac{3}{2}$, $y=v+\frac{3}{2}$) ; $2(u+\frac{3}{2})(v+\frac{3}{2})-3(u+v+3)+4=0$ ; d'où $2uv=\frac{9}{2}-9+4=\frac{1}{2}$.

(schéma de l'hyperbole dessiné)

**Attention** : l'étude des variations permet la réciproque.

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

$$
x=\frac{\mathrm{ch}\,t}{t},\quad y=\frac{\mathrm{sh}\,t}{t},\quad t\neq 0,\quad t\mapsto f(t)=(x(t),y(t)).
$$

$x^2-y^2=\frac{1}{t^2}\Rightarrow t=\pm\frac{1}{\sqrt{x^2-y^2}}$ ; $xy=\frac{\mathrm{ch}&#92;&#44;t&#92;&#44;\mathrm{sh}&#92;&#44;t}{t^2}$ ; $\frac{y}{x}=\mathrm{th}&#92;&#44;t$.

$$
x'(t)=-\frac{\mathrm{ch}\,t}{t^2}+\frac{\mathrm{sh}\,t}{t}=\frac{t\,\mathrm{sh}\,t-\mathrm{ch}\,t}{t^2}\ ;\quad y'(t)=\frac{\mathrm{ch}\,t}{t}-\frac{\mathrm{sh}\,t}{t^2}=\frac{t\,\mathrm{ch}\,t-\mathrm{sh}\,t}{t^2}.
$$

$\varphi(t)=\mathrm{sh}&#92;&#44;t-t\mathrm{ch}&#92;&#44;t$ ; $\varphi'(t)=-t\mathrm{sh}&#92;&#44;t<0$ ; $\varphi(0)=0$ ; d'où $\varphi(t)<0$ pour tout $t>0$.

$\psi(t)=t\mathrm{sh}&#92;&#44;t-\mathrm{ch}&#92;&#44;t$ ; $\psi'(t)=t\mathrm{ch}&#92;&#44;t>0$ ; $\psi(0)<0$ ; il existe un unique $\alpha>0$ tel que $\psi(\alpha)=0$ ($\alpha=\mathrm{coth}&#92;&#44;\alpha$) ; $\psi(t)>0$ pour $t\in]\alpha;+\infty[$, $\psi(t)<0$ pour $t\in]0;\alpha[$.

$\frac{y}{x}\to 1$ : la droite $y=x$ est asymptote (schéma dessiné).

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

$(O,\vec e_1,\vec e_2,\vec e_3)$ repère de $\mathcal{E}&#95;3$ :

$$
t\mapsto\begin{cases}x(t)=\dfrac{4}{t^2+5}\\ y(t)=\dfrac{4t}{t^2+5}\\ z(t)=\dfrac{t^2-3}{t^2+5}\end{cases}\qquad t=\sqrt{5}\tan\theta.
$$

(<span class="trnote" data-type="inferé" data-page="006" data-note="lecture inférée : $z(t)=\frac{t^2-3}{t^2+5}$ et $t=\sqrt{5}\tan\theta$</span>)

$$
\frac{1}{t^2+5}=\frac{1}{5}\cdot\frac{1}{1+\tan^2\theta}=\frac{\cos^2\theta}{5}\ ;\quad x(t)=\frac{4}{5}\cos^2\theta\ ;\quad y(t)=\frac{4}{5}\sin\theta\cos\theta
$$

$$
z(t)=\sin^2\theta-\frac{3}{5}\cos^2\theta=1-\frac{8}{5}\cos^2\theta=1-\frac{4}{5}(1+\cos 2\theta)=\frac{1}{5}(1-4\cos 2\theta).
$$

$$
\theta\mapsto\overrightarrow{OM}(\theta)=\begin{pmatrix}2/5\\0\\1/5\end{pmatrix}+\cos 2\theta\begin{pmatrix}2/5\\0\\-4/5\end{pmatrix}+\sin 2\theta\begin{pmatrix}0\\2/5\\0\end{pmatrix}.
$$

Courbe plane ($\mathbb{R}/2\pi\mathbb{Z}\to\mathbb{R}^2$, dans le repère $(A;\vec u/&#92;&#124;\vec u&#92;&#124;,\vec v/&#92;&#124;\vec v&#92;&#124;)$) :

$$
\theta\mapsto\begin{cases}x=\frac{2}{5}\cos 2\theta\\ y=\frac{2}{5}\sin 2\theta\end{cases}
$$

: c'est un cercle.

</div>

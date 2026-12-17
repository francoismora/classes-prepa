---
layout: chapitre
title: "Courbes paramétrées"
numero: 14
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Sup"
niveau_slug: "math-sup"
partie: "Analyse"
source: "Math/Math Sup/Analyse/14 Courbes paramétrées"
pages: 32
---

## I. Courbes paramétrées

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

$\mathcal E$ désigne l'espace affine euclidien de dimension 2 ou 3.

$\vec F : I \to \mathcal E$, au moins continue, et même $C^1$ (ce que l'on veut) : $t \mapsto \vec F(t)$.

</div>

### I. Préliminaires

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Déf 1</span>

On appelle **arc paramétré** un couple $(I, \vec F)$ avec $\vec F : I \to \mathcal E$, $t \mapsto \vec F(t) = M(t)$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

$\mathcal E$ étant rapporté à un repère $(O, \vec e_1, \vec e_2)$ (dim 2), $(O, \vec e_1, \vec e_2, \vec e_3)$ (dim 3).

Le support de l'arc est $&#92;&#123; M(t), t \in I &#92;&#125;$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Déf 2</span>

Soit $\Delta(t)$ une famille de droites passant par $M_0$. On dit que $\Delta(t)$ admet une **position limite** quand $t \to t_0$ s'il existe une famille $\vec u(t)$ de vecteurs : $\forall t$, $\vec u(t)$ dirige $\Delta(t)$ ($\vec u(t) \neq \vec 0$), $\lim&#95;{t \to t_0} \vec u(t) = \vec u_0$, et la position $M_0 + \mathbb R \vec u_0$ est appelée position limite.

</div>

### II. Étude locale d'une courbe plane

**1) tangente**

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Déf</span>

On dit que $\Gamma$ admet une tangente en $M(t_0)$ si : $\exists V \in \mathcal V(t_0)$, $\forall t \in V \setminus &#92;&#123; t_0 &#92;&#125;$, $M(t) \neq M_0$ — $(M_0, M)$ admet une position limite quand $t \to t_0$. Cette position limite est appelée **tangente** à $\Gamma$ en $M_0$.

</div>

*Schéma : courbe $\Gamma$, point $M_0$, tangente $(T)$, points $M$, $M'$.*

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Prop 1</span>

- si $\vec F'(t_0) \neq \vec 0$ alors $\Gamma$ admet une tangente $(T)$ en $M(t_0)$ : $T = M_0 + \mathbb R \vec F'(t_0)$ ;
- si $\exists p \in \mathbb N$, $p \geq 2$, $\vec F'(t_0) = \cdots = \vec F^{(p-1)}(t_0) = \vec 0$ et $\vec F^{(p)}(t_0) \neq \vec 0$, alors $\Gamma$ admet une tangente en $M_0$ : $T = M_0 + \mathbb R \vec F^{(p)}(t_0)$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démo</span>

Soit $p$ le 1er entier $\geq 1$ tel que $\vec F^{(p)}(t_0) \neq \vec 0$, en supposant que $p$ existe.

Taylor-Young (en supposant $\vec F$ de classe $C^p$) :

$$
\vec F(t) = \vec F(t_0) + (t-t_0)\vec F'(t_0) + \cdots + \frac{(t-t_0)^p}{p!}\vec F^{(p)}(t_0) + (t-t_0)^p\vec\varepsilon(t)
$$

$\vec u(t) = \frac{\overrightarrow{M_0 M(t)}}{(t-t_0)^p}$, non nul pour $t$ assez proche de $t_0$ et dirige $(M_0, M)$ ;

$$
\lim_{t \to t_0} \vec u(t) = \frac{\vec F^{(p)}(t_0)}{p!} \neq \vec 0
$$

donc $(M_0, M)$ admet la position limite $M_0 + \mathbb R \vec F^{(p)}(t_0)$.

</div>

**2) Position de $\Gamma$ par rapport à une sécante en $M_0$**

**a) $\Delta$ sécante = tangente $(T)$**

*Schéma : courbe $(T)$ en $M_0$, vecteurs $\vec I$, $\vec J$.*

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

Soit $\vec I = \vec F^{(p)}(t_0)$ directeur de $\Delta$ ; $(\vec I, \vec J)$ orthonormé, base de $\vec E$ ; dans $(M_0, \vec I, \vec J)$ :

$$
\vec F(t) = \vec F(t_0) + \frac{(t-t_0)^p}{p!}\vec F^{(p)}(t_0) + (t-t_0)^p\vec\varepsilon(t)
$$

$$
M(t)\begin{cases} X(t) = \dfrac{(t-t_0)^p}{p!} + (t-t_0)^p\varepsilon_1(t) \\[2mm] Y(t) = (t-t_0)^p\varepsilon_2(t) \end{cases}
$$

avec $\vec\varepsilon(t) = \varepsilon_1(t)\vec I + \varepsilon_2(t)\vec J$, $\vec\varepsilon(t) \to \vec 0$.

$X(t) \sim \dfrac{(t-t_0)^p}{p!}$.

- si $p$ pair, la courbe reste du même côté de $\Delta$ (ne traverse pas $\Delta$) ;
- si $p$ impair, $\Gamma$ traverse $\Delta$.

</div>

**b) Position par rapport à la tangente**

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

On suppose qu'il existe $q \geq p$ tel que $\vec F^{(p+1)}(t_0), \ldots, \vec F^{(q-1)}(t_0)$ soient colinéaires à $\vec F^{(p)}(t_0)$ et $\vec F^{(q)}(t_0)$ non colinéaire à $\vec F^{(p)}(t_0)$.

$$
\vec F(t) = \vec F(t_0) + \frac{(t-t_0)^p}{p!}\vec F^{(p)}(t_0) + \frac{(t-t_0)^{p+1}}{(p+1)!}\vec F^{(p+1)}(t_0) + \cdots + \frac{(t-t_0)^{q-1}}{(q-1)!}\vec F^{(q-1)}(t_0) + \frac{(t-t_0)^q}{q!}\vec F^{(q)}(t_0) + (t-t_0)^q\vec\varepsilon(t)
$$

$$
= \vec F(t_0) + (t-t_0)^p\lambda(t)\vec F^{(p)}(t_0) + \frac{(t-t_0)^q}{q!}\vec F^{(q)}(t_0) + (t-t_0)^q\vec\varepsilon(t)
$$

avec $\vec F^{(p+k)}(t_0) = \lambda_k \vec F^{(p)}(t_0)$ :

$$
\lambda(t) = 1 + \frac{(t-t_0)}{(p+1)!}\lambda_1 + \cdots + \frac{p!(t-t_0)^{q-p}}{(q-1)!}\lambda_{q-p}, \qquad \lambda(t) \to 1 \text{ quand } t \to t_0
$$

Posons $\vec I = \vec F^{(p)}(t_0)$, $\vec J = \vec F^{(q)}(t_0)$ ; $(M_0, \vec I, \vec J)$ repère de $\mathcal E$ :

$$
M(t)\begin{cases} X(t) = \dfrac{(t-t_0)^p}{p!}\lambda(t) + \varepsilon_1(t)(t-t_0)^p \\[2mm] Y(t) = \dfrac{(t-t_0)^q}{q!} + \varepsilon_2(t)(t-t_0)^q \end{cases}
$$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

$$
\begin{cases} X(t) \sim \dfrac{(t-t_0)^p}{p!} \\[2mm] Y(t) \sim \dfrac{(t-t_0)^q}{q!} \end{cases}
$$

*Schémas : allure de $\Gamma$ au voisinage de $M_0$ dans chaque cas.*

- $p$ impair, $q$ pair : $\Gamma$ traverse la sécante non tangente et $(\Gamma)$ ne traverse pas $(T)$ → **point d'ondulation** ;
- $p$ pair, $q$ impair : $\Gamma$ traverse seulement $(T)$ → **point de rebroussement de 1ère espèce** ;
- $p$ impair, $q$ impair : $\Gamma$ traverse la sécante et $(T)$ → **point d'inflexion** ;
- $p$ pair, $q$ pair : $\Gamma$ ne traverse aucune sécante → **point de rebroussement de 2ème espèce**.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Déf</span>

<span class="trnote" data-type="corrigé" data-page="004" data-note="1re ligne du bloc Déf du scan 004 (« on appelle point régulier … »), omise à la transcription, ajoutée">On appelle **point régulier** un point $M(t_0)$ tel que $\vec F'(t_0) \neq \vec 0$ ($p = 1$) ;</span> on appelle **point singulier** (ou **stationnaire**) un point $M(t_0)$ tel que $\vec F'(t_0) = \vec 0$ ($p \geq 2$).

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Déf</span>

On appelle **point birégulier** un point tel que $(\vec F'(t_0), \vec F''(t_0))$ est libre (i.e. $p = 1$, $q = 2$).

</div>

**3) Concavité**

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Prop</span>

Pour un point birégulier, la concavité est tournée vers $\vec F''(t_0)$, càd au voisinage de $M_0$ la courbe est dans le ½ plan $M_0 + \mathbb R \vec F'(t_0) + \mathbb R^+ \vec F''(t_0)$.

</div>

**4) Exemple**

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

- en $t = 0$ :
$$
\begin{cases} x = \sin t \\ y = \operatorname{sh} t \end{cases}
$$
$$
\vec F'(0) = \begin{pmatrix} 1 \\ 1 \end{pmatrix}, \quad \vec F''(0) = \begin{pmatrix} 0 \\ 0 \end{pmatrix}, \quad \vec F'''(0) = \begin{pmatrix} -1 \\ 1 \end{pmatrix}
$$

*Schéma : courbe en S, tangente en $M(0)$ dirigée par $(1,1)$.*
- en $t = 0$ :
$$
\begin{cases} x = \cos t \\ y = \ln(1+t) - t \end{cases}
$$
$$
\begin{cases} x(t) = 1 - \dfrac{t^2}{2!} + \dfrac{t^4}{4!} + o(t^4) \\[2mm] y(t) = -\dfrac{t^2}{2!} + \dfrac{t^3}{3!} - \dfrac{t^4}{4!} + o(t^4) \end{cases}
$$

$\vec F$ est $C^\infty$ donc, d'après Taylor-Young, admet un DL à l'ordre $p$ (unicité du DL) :

$$
\vec F'(0) = \begin{pmatrix} 0 \\ 0 \end{pmatrix}, \quad \vec F''(0) = \begin{pmatrix} -1 \\ -1 \end{pmatrix}, \quad \vec F'''(0) = \begin{pmatrix} 0 \\ 2 \end{pmatrix}, \qquad p = 2,\ q = 3
$$

*Schéma : point de rebroussement en $M(0)$.*

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

- pour le graphe $y = f(x)$ : $\vec F(t) = \binom{t}{f(t)}$, $\vec F'(t) = \binom{1}{f'(t)} \neq \vec 0$ : d'où pas de rebroussement, pas de point stationnaire ;
- si $M(t_0)$ est un point régulier ($p = 1$), une CN pour que $\Gamma$ admette un point d'inflexion en $M(t_0)$ est $\det(\vec F'(t_0), \vec F''(t_0)) = 0$, i.e. $x'(t_0)y''(t_0) - x''(t_0)y'(t_0) = 0$ ; et si $x'(t_0) \neq 0$ : $\left(\dfrac{y'}{x'}\right)'(t_0) = 0$.

En particulier si $y = f(x)$, une CN pour que $M(x, f(x))$ soit un point d'inflexion est $y''(x) = 0$.

**Attention** : ce n'est pas une CS (il faut vérifier pour chaque point que $q$ est impair).

</div>

### III. Étude d'une courbe plane

**1) Branches infinies**

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Déf</span>

$\Gamma$ admet une **branche infinie** ($t \to t_0$) si $&#92;&#124;\overrightarrow{OM}(t)&#92;&#124; \to +\infty$ quand $t \to t_0$.

</div>

**Étude pratique**

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

- si $x(t) \to x_0$ quand $t \to t_0$ et $y(t) \to \pm\infty$, la droite d'équation $x = x_0$ est asymptote à la courbe ;
- si $y(t) \to y_0$ et $x(t) \to \pm\infty$, la droite d'équation $y = y_0$ est asymptote à la courbe ;
- si $x(t) \to \pm\infty$ et $y(t) \to \pm\infty$ :
  - si $\dfrac{y(t)}{x(t)} \to 0$ (quand $t \to t_0$) : branche parabolique de direction $(Ox)$ ;
  - si $\dfrac{y(t)}{x(t)} \to \pm\infty$ : branche parabolique de direction $(Oy)$ ;
  - si $\dfrac{y(t)}{x(t)} \to a \neq 0$ : direction asymptotique ; si de plus $y(t) - ax(t) \to b$, la droite $(D)$ d'équation $y = ax + b$ est asymptote ; la position par rapport à l'asymptote est donnée par le signe de $y(t) - ax(t) - b$ au voisinage de $t_0$.

</div>

**2) Points d'arrêt**

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Déf</span>

Cas où $x(t) \to x_0$, $y(t) \to y_0$ avec $t_0$ n'appartenant pas au domaine de définition de $\vec F$ (éventuellement $t_0 = +\infty$) : $M(t) \to M_0$ quand $t \to t_0$, on dit que $M_0$ est un **point d'arrêt**. (On prolonge, quand c'est possible, $\vec F$ par continuité et on rajoute un point à $\Gamma$.)

</div>

**3) Plan d'étude**

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

a) Domaine de définition de $\vec F$, régularité ;

b) Champ d'étude : on raisonne sur les symétries. ex :
$$
\begin{cases} x(t+2\pi) = x(t) \\ y(t+2\pi) = -y(t) \end{cases}
$$
$(x, y)$ « $2\pi$-périodiques » → étude sur $[a, a+2\pi]$ ; $M(t+\pi)$ se déduit par symétrie par rapport à $O$ → étude sur $[a, a+\pi]$ ;

c) Étude des variations ($x'$, $y'$) ;

d) Étude des branches infinies ;

e) Étude des points stationnaires (étude locale) ;

f) Tracé de la courbe ;

g) Étude éventuelle des points doubles et des points d'inflexion (point double = point $M$ tel qu'il existe $t_1 \neq t_2$ avec $M(t_1) = M(t_2)$).

</div>

**4) Exemples**

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple 1</span>

$$
\begin{cases} x = \cos^3 t \\ y = \sin^3 t \end{cases} \quad \text{(astéroïde)}
$$

1) Déf : $\mathcal D = \mathbb R$, $C^\infty$.

2) $\vec F$ est $2\pi$-périodique ;
$$
\begin{cases} x(t+\pi) = -x(t) \\ y(t+\pi) = -y(t) \end{cases}
$$
étude sur $[a, a+\pi]$, symétrie par rapport à $O$ ;
$$
\begin{cases} x\left(t+\frac{\pi}{2}\right) = -y(t) \\ y\left(t+\frac{\pi}{2}\right) = x(t) \end{cases}
$$
étude sur $[a, a+\frac{\pi}{2}]$, rotation d'angle $\frac{\pi}{2}$ ;
$$
\begin{cases} x(-t) = x(t) \\ y(-t) = -y(t) \end{cases}
$$
symétrie par rapport à $(Ox)$, d'où $\mathcal D_e = \left[0, \frac{\pi}{2}\right]$.

3)
$$
\begin{cases} x'(t) = -3\sin t\cos^2 t \\ y'(t) = 3\cos t\sin^2 t \end{cases}
$$
sur $\left[0, \frac{\pi}{2}\right]$ : $x'(t) < 0$, $y'(t) > 0$.

| $t$ | $0$ | | $\frac{\pi}{2}$ |
|---|---|---|---|
| $x'(t)$ | $0$ | $-$ | $0$ |
| $x(t)$ | $1$ | $\searrow$ $\left(\frac{1}{2\sqrt2}\right)$ | $0$ |
| $y'(t)$ | $0$ | $+$ | $0$ |
| $y(t)$ | $0$ | $\nearrow$ $\left(\frac{1}{2\sqrt2}\right)$ | $1$ |

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple 1 (suite)</span>

*Schéma : l'astéroïde, inscrite dans le cercle unité.*

$$
\vec F(0) = \begin{pmatrix} 1 \\ 0 \end{pmatrix}, \quad \vec F'(0) = \begin{pmatrix} 0 \\ 0 \end{pmatrix}, \quad \vec F''(0) = \begin{pmatrix} -3 \\ 0 \end{pmatrix}
$$

pour $t < 0$ au voisinage de $0$ : $y(t) < 0$ ; pour $t > 0$ : $y(t) > 0$ ; $\Gamma$ traverse sa tangente ; comme $q$ est impair → **point de rebroussement de 1ère espèce**.

autre méthode :
$$
x(t) = \left(1 - \frac{t^2}{2} + o(t^2)\right)^3 = 1 - \frac{3t^2}{2} + o(t^2)
$$
$$
y(t) = \left(t - \frac{t^3}{6} + o(t^3)\right)^3 = t^3 + o(t^3)
$$
d'où
$$
\vec F'(0) = \begin{pmatrix} 0 \\ 0 \end{pmatrix}, \quad \vec F''(0) = \begin{pmatrix} -3 \\ 0 \end{pmatrix}, \quad \vec F'''(0) = \begin{pmatrix} 0 \\ 6 \end{pmatrix}
$$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple 2</span>

$$
\begin{cases} x = \dfrac{t}{t^2-1} \\[2mm] y = \dfrac{t^2}{t-1} \end{cases}, \qquad \mathcal D_f = \mathbb R \setminus \{-1, 1\}
$$

| <span class="trnote" data-type="corrigé" data-page="007" data-note="tableau réaligné (scan 007) : les lignes x′, x, y′ n'avaient que 10/9/10 cellules sur 11 — d'où x(2)=0 au lieu de x(+∞)=0, ‖ manquant en −1 pour y′, et − manquant sur (2,+∞) pour x′">$t$</span> | $-\infty$ | | $-1$ | | $0$ | | $1$ | | $2$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| $x'(t)$ | | $-$ | ‖ | $-$ | | $-$ | ‖ | $-$ | | $-$ | |
| $x(t)$ | $0$ | $\searrow$ | $-\infty$ ‖ $+\infty$ | $\searrow$ | $0$ | $\searrow$ | $-\infty$ ‖ $+\infty$ | $\searrow$ | | $\searrow$ | $0$ |
| $y'(t)$ | | $+$ | ‖ | $+$ | $0$ | $-$ | ‖ | $-$ | $0$ | $+$ | |
| $y(t)$ | $-\infty$ | $\nearrow$ | $-\frac12$ ‖ $-\frac12$ | $\nearrow$ | $0$ | $\searrow$ | $-\infty$ ‖ $+\infty$ | $\searrow$ | $4$ | $\nearrow$ | $+\infty$ |

$$
\begin{cases} x(t) \to \pm\infty \\ y(t) \to -\frac12 \end{cases}\ (t \to -1) \quad\Rightarrow\quad y = -\frac12 \text{ asymptote horizontale}
$$

$$
\begin{cases} x(t) \to 0 \\ y(t) \to \pm\infty \end{cases}\ (t \to \pm\infty) \quad\Rightarrow\quad x = 0 \text{ asymptote verticale}
$$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple 2 (suite)</span>

$$
\frac{y(t)}{x(t)} = t(t+1) \underset{t \to 1}{\longrightarrow} 2
$$

$$
y(t) - 2x(t) = \frac{t(t+2)}{t+1} \underset{t \to 1}{\longrightarrow} \frac32
$$

d'où $y = 2x + \frac32$ **asymptote** au voisinage de $1$.

- <span class="trnote" data-type="inferé" data-page="008">$y(t) - 2x(t) = \frac32 + \frac54 h + o(h)$ au voisinage de $1$</span> (avec $t = 1 + h$)

*Schéma : allure de la courbe avec ses asymptotes.*

**Point double**

On fait $M(t_1) = M(t_2)$ avec $t_1 \neq t_2$ :

$$
\begin{cases} \dfrac{t_1}{t_1^2-1} = \dfrac{t_2}{t_2^2-1} \\[2mm] \dfrac{t_1^2}{t_1-1} = \dfrac{t_2^2}{t_2-1} \end{cases}
\Leftrightarrow
\begin{cases} t_1^2 t_2 - t_1 = t_1 t_2^2 - t_2 \\ t_1^2 t_2 - t_1^2 = t_2^2 t_1 - t_2^2 \end{cases}
\Leftrightarrow
\begin{cases} (t_2-t_1)(1+t_1 t_2) = 0 \\ (t_2-t_1)(t_1+t_2-t_1 t_2) = 0 \end{cases}
$$

$t_1 \neq t_2 \Leftrightarrow \begin{cases} 1 + t_1 t_2 = 0 \\ t_1 + t_2 - t_1 t_2 = 0 \end{cases} \Leftrightarrow \begin{cases} t_1 t_2 = -1 \\ t_1 + t_2 = -1 \end{cases}$

On résout $t^2 + t - 1 = 0$, $\Delta = 1 + 4 = 5$ : $t_1 = \dfrac{-1+\sqrt5}{2}$, $t_2 = \dfrac{-1-\sqrt5}{2}$ → $\vec F'(t_1) \cdot \vec F'(t_2) = 0$, d'où un **point double** de coordonnées $M(t_1) = M(t_2)$.

</div>

### IV. Étude locale des courbes gauches (i.e. de l'espace)

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

Repère $(O, \vec e_1, \vec e_2, \vec e_3)$ de $\mathcal E$ (dim 3) ; $\vec F$ de classe aussi grande que nécessaire.

</div>

**1) tangente**

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Déf</span>

idem : on introduit $p$ (en supposant qu'il existe), le plus petit entier $> 0$ tel que $\vec F^{(p)}(t_0) \neq \vec 0$ ; si $p$ existe, $\Gamma$ admet une tangente $(T)$ : $T = M_0 + \mathbb R \vec F^{(p)}(t_0)$.

</div>

**2) Plan osculateur**

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

On introduit de même $q$ (lorsqu'il existe), le plus petit entier $> p$ tel que $\vec F^{(q)}(t_0)$ soit non colinéaire à $\vec F^{(p)}(t_0)$, et $r$ (le plus petit entier $> q$) tel que $\vec F^{(r)}(t_0) \notin \mathrm{Vect}\left(\vec F^{(p)}(t_0), \vec F^{(q)}(t_0)\right)$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Déf (vocabulaire)</span>

- Le plan $M_0 + \mathrm{Vect}\left(\vec F^{(p)}(t_0), \vec F^{(q)}(t_0)\right)$ s'appelle le **plan osculateur** de $\Gamma$ en $M_0$ ;
- un plan qui contient $(T)$ (passant par $M_0$) est dit **tangent** à $\Gamma$ en $M_0$ ; en particulier le plan osculateur est un plan tangent ;
- une **normale** à $\Gamma$ en $M_0$ est une droite passant par $M_0$ orthogonale à $(T)$ ;
- on appelle **normale principale** la normale à $\Gamma$ orthogonale au plan osculateur (dirigée par $\vec F^{(p)}(t_0) \wedge \vec F^{(q)}(t_0)$) ;
- on appelle **plan normal** le plan contenant $M_0$, $(T)$ et la normale principale.

</div>

*Schéma : plan $P$, vecteurs $\vec F^{(p)}(t_0)$, $\vec F^{(q)}(t_0)$, $\vec F^{(r)}(t_0)$, axes $\vec I$, $\vec J$, $\vec K$.*

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

- on appelle **point stationnaire** un point $M(t_0)$ tel que $\vec F'(t_0) = \vec 0$ ; sinon on parle de **point régulier** ;
- **point birégulier** : $p = 1$, $q = 2$ ;
- **point trirégulier** : $p = 1$, $q = 2$, $r = 3$.

</div>

**3) Position de $\Gamma$ en un point trirégulier**

**a) position par rapport à un plan non tangent**

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

$\vec I = \vec F'(t_0)$ ; $(\vec J, \vec K)$ base de $P$, $P$ non tangent ; on se place dans le repère $(M_0; \vec I, \vec J, \vec K)$.

*Schéma : repère $(M_0; \vec I, \vec J, \vec K)$.*

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

$$
\vec F(t) = \vec F(t_0) + (t-t_0)\vec F'(t_0) + \frac{(t-t_0)^2}{2}\vec F''(t_0) + \frac{(t-t_0)^3}{6}\vec F'''(t_0) + (t-t_0)^3\vec\varepsilon(t)
$$

$$
X(t) = (t-t_0) + (t-t_0)^3\eta(t), \quad \eta(t) \to 0 \ (t \to t_0)
$$

$\Gamma$ traverse $P$.

**b) Position par rapport à $P$ tangent, $P$ = plan osculateur**

Soit $\vec I = \vec F'(t_0)$ ; soit $\vec K$ tel que $P = M_0 + \mathrm{Vect}(\vec I, \vec K)$ ; $\vec J = \vec F''(t_0)$.

Dans $(M_0; \vec I, \vec J, \vec K)$ :
$$
Y(t) = \frac{(t-t_0)^2}{2} + (t-t_0)^3\eta(t)
$$
$\Gamma$ ne traverse pas $P$.

**c) Position par rapport au plan osculateur**

$\vec I = \vec F'(t_0)$, $\vec J = \vec F''(t_0)$, $\vec K = \vec I \wedge \vec J$.

*Schéma : plan osculateur, vecteurs $\vec F'(t_0)$, $\vec F''(t_0)$, $\vec F'''(t_0)$.*

Dans $(M_0; \vec I, \vec J, \vec K)$ :
$$
Z(t) = \frac{(t-t_0)^3}{6} + (t-t_0)^3\varepsilon_3(t), \quad \varepsilon_3(t) \to 0 \ (t \to t_0)
$$

$\Gamma$ traverse le plan osculateur.

**R°** : en un point trirégulier :
- $\Gamma$ traverse tout plan non tangent ;
- $\Gamma$ ne traverse aucun plan tangent, sauf le plan osculateur.

*Schémas : projection sur le plan osculateur (parabole) ; sur le plan normal (courbe en S) ; sur le plan $M_0 + \mathrm{Vect}(\vec K, \vec J)$ (point de rebroussement).*

</div>

**4) Demi-plan osculateur**

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Déf</span>

On appelle **demi-plan osculateur** le demi-plan de frontière $(T)$ contenant $M_0 + \mathbb R^+ \vec F''(t_0)$.

</div>

*Schéma : plan osculateur, vecteurs $\vec F'(t_0)$, $\vec F''(t_0)$, $\vec F'''(t_0)$.*

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

Au voisinage de $t_0$, la projection de $\Gamma$ sur le plan osculateur est contenue dans le ½ plan osculateur.

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

ex : $\begin{cases} x = t \\ y = t^2 \\ z = t^3 \end{cases}$, plan osculateur en $M_0(x_0, y_0, z_0)$ :

$$
\begin{vmatrix}
x - t_0 & 1 & 0 \\
y - y_0 & 2t_0 & 2 \\
z - z_0 & 3t_0^2 & 6t_0
\end{vmatrix} = 0
$$

$$
= (x-t_0)(12t_0^2 - 6t_0^2) - \big[(y-y_0)\,6t_0 - (z-z_0)\,2\big] = 3t_0^2 x - 3t_0 y + z - t_0^3 = 0
$$

</div>

<div class="trnote-bloc" data-type="illisible" data-page="012" data-note="page 012 illisible ou quasi vierge (transparence du verso) — non transcrite"></div>

## II. Courbes en polaire

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

$\mathcal E$ plan affine euclidien rapporté à $(O; \vec e_1, \vec e_2)$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Déf</span>

On appelle **système de coordonnées polaires** le couple $(r, \theta)$ tel que $\overrightarrow{OM} = r \vec u&#95;\theta$ avec $r \in \mathbb R$.

- si $M = O$, les coordonnées polaires de $M$ sont $(0, \theta)$, $\theta$ quelconque ;
- si $M \neq O$, $M(r, \theta)$ est un couple ; les autres coordonnées de $M$ sont $(r, \theta + 2k\pi)$ et $(-r, \theta + \pi + 2k\pi)$.

</div>

*Schéma : axes polaires, $\vec u&#95;\theta$, $\vec u&#95;{\theta+\pi}$.*

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Notation</span>

$$
\vec u_\theta = \begin{pmatrix} \cos\theta \\ \sin\theta \end{pmatrix}, \quad \vec u'_\theta = \begin{pmatrix} -\sin\theta \\ \cos\theta \end{pmatrix} = \frac{d\vec u_\theta}{d\theta}
$$

$(\vec u&#95;\theta, \vec u'&#95;\theta) = \frac{\pi}{2}$ (angle droit).

</div>

### I. Étude locale

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

On s'intéresse à la courbe d'équation $r = f(\theta)$ avec $f$ de régularité suffisante (en général $C^1$).

</div>

**1) si $M \neq O$**

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

$$
\overrightarrow{OM} = \begin{cases} x = f(\theta)\cos\theta \\ y = f(\theta)\sin\theta \end{cases}
$$

d'où
$$
\frac{d\overrightarrow{OM}}{d\theta} = \frac{d}{d\theta}\big(f(\theta)\vec u_\theta\big) = f'(\theta)\vec u_\theta + f(\theta)\vec u'_\theta
$$

$M \neq O$ donc $f(\theta) \neq 0$, d'où $\dfrac{d\overrightarrow{OM}}{d\theta} \neq \vec 0$.

*Schéma : vecteurs $\vec u&#95;\theta$, $\vec u'&#95;\theta$, $\frac{d\overrightarrow{OM}}{d\theta}$.*

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Prop</span>

En $M \neq O$, $M(r_0, \theta_0)$, la courbe admet une tangente dirigée par

$$
\frac{d\overrightarrow{OM}}{d\theta}\Big|_{\theta_0} = \begin{pmatrix} f'(\theta_0)\cos\theta_0 - f(\theta_0)\sin\theta_0 \\ f'(\theta_0)\sin\theta_0 + f(\theta_0)\cos\theta_0 \end{pmatrix}
$$

c'est donc un point ordinaire ou un point d'inflexion.

</div>

**2) $M_0 = O$, $M_0(0, \theta_0)$**

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

On suppose qu'il existe un voisinage $]\theta_0 - \varepsilon; \theta_0 + \varepsilon[$ tel que $\forall \theta \in ]\theta_0-\varepsilon; \theta_0+\varepsilon[$, $f(\theta) \neq 0$ si $\theta \neq \theta_0$ et $f(\theta_0) = 0$.

$\overrightarrow{OM} = f(\theta)\vec u&#95;\theta$ ; un vecteur directeur de la droite $(OM)$ (bien définie car $M \neq O$ au voisinage de $\theta_0$) est $\vec u&#95;\theta$ ; on a $\vec u&#95;\theta \to \vec u&#95;{\theta_0}$ car $\theta \mapsto \binom{\cos\theta}{\sin\theta}$ est continue quand $\theta \to \theta_0$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Prop</span>

En $M_0(0, \theta_0)$, la courbe admet une tangente dirigée par $\vec u&#95;{\theta_0}$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque (type de point)</span>

- 1er cas : $f$ s'annule en $\theta_0$ **en changeant de signe** (par ex $f > 0$ pour $\theta > \theta_0$ ; $f < 0$ pour $\theta < \theta_0$) : $M$ ne traverse pas sa tangente ; $\Gamma$ traverse ses sécantes ; $M$ est un **point ordinaire** ; (*schéma*)
- 2ème cas : $f$ s'annule en $\theta_0$ **sans changer de signe** : **point de rebroussement de 1ère espèce**. (*schéma*)

(pour se ramener à un problème du cours sur les courbes paramétrées, on se place dans le repère $(O; \vec u&#95;{\theta_0}, \vec v&#95;{\theta_0})$ :)

$$
\overrightarrow{OM}(t)\begin{cases} X(t) = f(t)\cos(t-\theta_0) \\ Y(t) = f(t)\sin(t-\theta_0) \end{cases}
$$

</div>

**3) angle $V$**

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Déf</span>

On appelle $V$ l'angle $\left(\vec u&#95;\theta, \frac{d\overrightarrow{OM}}{d\theta}\right)$ en un point $M \neq O$.

*Schéma : angle $V$ entre $\vec u&#95;\theta$ et $\frac{d\overrightarrow{OM}}{d\theta}$.*

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Prop</span>

Si $f \neq 0$ alors $\tan V = \dfrac{f}{f'}$ ; si $f' = 0$, $V = \dfrac{\pi}{2}$ $[\pi]$.

</div>

**4) Concavité**

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Déf</span>

Sur un point $M \neq O$ birégulier, on dira que $\Gamma$ tourne sa concavité vers $O$ si $\dfrac{d^2\overrightarrow{OM}}{d\theta^2}$ appartient au demi-plan de frontière la tangente contenant $M + \mathbb R \dfrac{d\overrightarrow{OM}}{d\theta} + \mathbb R^+ \dfrac{d^2\overrightarrow{OM}}{d\theta^2}$.

*Schéma.*

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Prop</span>

$\Gamma$ tourne sa concavité vers $O$ en $M(f(\theta_0), \theta_0)$ $\Leftrightarrow$ $2f'^2 - f f'' + f^2 > 0$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démo</span>

$\dfrac{d\overrightarrow{OM}}{d\theta}$ appartient au ½ demi-plan de frontière $(T)$, et $\det\left(\dfrac{d^2\overrightarrow{OM}}{d\theta^2}, \vec u&#95;\theta\right)$ est de même signe.

$$
\frac{d\overrightarrow{OM}}{d\theta} = f'\vec u_\theta + f\vec u'_\theta
$$

$$
\frac{d^2\overrightarrow{OM}}{d\theta^2} = (f''-f)\vec u_\theta + 2f'\vec u'_\theta
$$

$$
\det\left(\frac{d\overrightarrow{OM}}{d\theta}, \frac{d^2\overrightarrow{OM}}{d\theta^2}\right) = \begin{vmatrix} f' & f \\ f''-f & 2f' \end{vmatrix} = 2f'^2 - f f'' + f^2 > 0
$$

$$
\det\left(\frac{d\overrightarrow{OM}}{d\theta}, \vec u_\theta\right) = \begin{vmatrix} f' & f \\ f & 0 \end{vmatrix} = f^2 > 0
$$

rem : $u = \dfrac1f$, $u' = -\dfrac{f'}{f^2}$, $u'' = -\dfrac{f''}{f^2} + \dfrac{2f'^2}{f^3} = \dfrac{2f'^2 - ff''}{f^3}$ ; la condition s'exprime $(u'' + u) r > 0$.

</div>

### II. Plan d'étude

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

1) Domaine de définition de $f$ ;

2) Champ d'étude :
- $f(\theta+\pi) = -f(\theta)$ et $f(\theta+2\pi) = f(\theta)$ : on étudie sur $[\varphi, \varphi+\pi]$ ; la courbe sur $[\varphi+\pi, \varphi+2\pi]$ se déduit de celle sur $[\varphi, \varphi+\pi]$ par rotation de centre $O$ d'angle $\pi$ ;
- $f(\theta+\varphi) = f(\theta)$ : même chose, $[\varphi, 2\varphi]$ se déduit de $[0, \varphi]$ ;
- $f(\varphi-\theta) = f(\theta)$ : symétrie par rapport à la droite d'angle $\frac{\varphi}{2}$ ;
- $f(\theta) = f(-\theta)$ : symétrie par rapport à $(Ox)$ ;
- $f(\theta) = -f(-\theta)$ : symétrie par rapport à $(Oy)$ ;
- $f(\theta) = f\left(\frac{\pi}{2}-\theta\right)$ : symétrie par rapport à $y = x$.

3) Étude de $f$ :
- signe de $f$ ;
- variations de $f$ ;
- quelques valeurs de $\tan V$.

| $\theta$ | signe de $f$ | $f$ | $\tan V$ |
|---|---|---|---|

4) Cercles et points asymptotes — branches infinies :
- si $f(\theta) \to r$ quand $\theta \to +\infty$ (ou $-\infty$) : **cercle asymptote** de rayon $r$ ; (*schémas : spirale $\theta \to +\infty$, $f \to r^+$ ; spirale $\theta \to +\infty$, $f \to r^-$*)
- si $f(\theta) \to 0$ quand $\theta \to +\infty$ : $O$ est un **point asymptote** ; (*schémas : spirales $\theta \to +\infty$, $\theta \to -\infty$*)
- branches infinies : $f(\theta) \to +\infty$ quand $\theta \to \theta_0$ ; $f(\theta) \to \pm\infty$ quand $\theta \to \pm\infty$. (*schéma : spirale*)

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Coordonnées polaires — direction asymptotique</span>

On a $x=\rho\cos\theta$ ; $\dfrac{y}{x}=\tan\theta$ pour $\theta\neq\dfrac{\pi}{2}$ $[\pi]$.

Quand $\theta\to\theta&#95;0$ : $\dfrac{y}{x}\underset{\theta\to\theta&#95;0}{\longrightarrow}\tan\theta&#95;0$ ; si $\theta&#95;0=\dfrac{\pi}{2}\ (\pi)$, $\dfrac{y}{x}\to+\infty$.

On a une direction asymptotique.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Recherche d'une asymptote</span>

Pratiquement, on se place dans le repère $(O;\vec u&#95;\theta,\vec u&#95;\rho)$ :

$$
X=\rho(\theta)\cos\theta\qquad Y=\rho(\theta)\sin\theta
$$

avec $\dfrac{Y}{X}\to 0$ quand $\theta\to\theta&#95;0$.

Pour savoir s'il y a une asymptote, on étudie

$$
Y(h)=\rho(\theta_0+h)\sin h\qquad(h\to 0^+)
$$

si $Y(h)\to l$, la droite d'équation $Y=l$ est asymptote.

(figure : la droite d'équation $Y=l$, faisant l'angle $\theta&#95;0$ avec l'axe $(Ox)$, est asymptote de la courbe)

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Plan d'étude d'une courbe polaire</span>

4°) <span class="trnote" data-type="inferé" data-page="017">Asymptotes —</span> étude des points $\rho=0$

5°) Tracé

6°) Étude éventuelle des points doubles et d'inflexion

</div>

### III. Exemples

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple 1°</span>

$\rho(\theta)=\dfrac{\theta+\frac{\pi}{2}}{\theta-\frac{\pi}{4}}$

$\mathcal{D}&#95;\rho=\mathbb{R}\setminus&#92;&#123;\dfrac{\pi}{4}&#92;&#125;$, $\rho$ est de classe $C^\infty$ sur $\mathcal{D}&#95;\rho$.

| $\theta$ | $-\infty$ | | $-\dfrac{\pi}{2}$ | | $\dfrac{\pi}{4}$ | | | $+\infty$ |
|---|---|---|---|---|---|---|---|---|
| $\rho$ | $1$ | $+$ | $0$ | $-$ | $-\infty$ | $+\infty$ | $+$ | $1$ |
| $\rho'$ | | $-$ | <span class="trnote" data-type="inferé" data-page="017">$-\dfrac{3\pi}{4\left(\theta-\frac{\pi}{4}\right)^2}$</span> | $-$ | | $-$ | | |

Branche infinie : dans le repère $(O;\vec u&#95;{\frac{\pi}{4}},\vec u^\perp&#95;{\frac{\pi}{4}})$,

$$
Y(h)=\rho\left(h+\frac{\pi}{4}\right)\sin h=\frac{h+\frac{3\pi}{4}}{h}\sin h=\frac{3\pi}{4}+h+o(h)
$$

la courbe admet pour asymptote la droite d'équation $Y=\dfrac{3\pi}{4}$ (direction $\theta=\dfrac{\pi}{4}$) : elle est au-dessus pour $\theta>\dfrac{\pi}{4}$ et au-dessous pour $\theta<\dfrac{\pi}{4}$.

$\rho(\theta)\to 1^+$ quand $\theta\to+\infty$ ; $\rho(\theta)\to 1^-$ quand $\theta\to-\infty$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Tracé de l'exemple 1°</span>

(figure : spirale s'enroulant autour de $O$, admettant une branche infinie dans la direction $\theta=\dfrac{\pi}{4}$)

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple 2°</span>

$\rho(\theta)=\dfrac{\cos 2\theta}{2\cos\theta-1}$

$\mathcal{D}&#95;f=\mathbb{R}\setminus&#92;&#123;\dfrac{\pi}{3}+2k\pi,\ -\dfrac{\pi}{3}+2k\pi\ (k\in\mathbb{Z})&#92;&#125;$

$\mathcal{D}&#95;c=[\alpha,\alpha+2\pi]$

<span class="trnote" data-type="inferé" data-page="018">$\mathcal{D}&#95;e=[0,\pi]$</span> : symétrie par rapport à $(Ox)$

$\mathcal{D}&#95;e=[0,2\pi]$

| $\theta$ | $0$ | | $\dfrac{\pi}{4}$ | | $\dfrac{\pi}{3}$ | | | $\dfrac{3\pi}{4}$ | | $\pi$ |
|---|---|---|---|---|---|---|---|---|---|---|
| $\rho$ | $1$ | $+$ | $0$ | $-$ | $-\infty$ | $+\infty$ | $+$ | $0$ | $-$ | $-\dfrac{1}{3}$ |
| $\rho'$ | | | | | | | | | | |
| $\tan V$ | | | | | | | | | | |

$$
Y(h)=\frac{\cos 2\left(h+\frac{\pi}{3}\right)}{2\cos\left(h+\frac{\pi}{3}\right)-1}=\frac{-\frac{1}{2}\cos h-\frac{\sqrt{3}}{2}\sin h}{\cos h-\sqrt{3}\sin h-1}=\frac{-\frac{1}{2}-\frac{\sqrt{3}}{2}h}{-\sqrt{3}\,h}=\frac{1}{2\sqrt{3}}+\frac{11}{12}h+o(h)
$$

(figure : branches infinies dans les directions $\theta=\pm\dfrac{\pi}{3}$, la courbe passant par $O$)

</div>

### IV. Équation en polaire

### 1) Droites

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Équation polaire d'une droite</span>

a) Droite passant par $O$ : $\theta=\theta&#95;0$.

b) Droite ne passant pas par $O$ : $x\cos\varphi+y\sin\varphi-p=0$ (avec $\overrightarrow{OM}=p\vec u&#95;\varphi$).

En polaires :

$$
\begin{cases}
x=\rho\cos\theta\\
y=\rho\sin\theta
\end{cases}
$$

$$
\rho\cos\theta\cos\varphi+\rho\sin\theta\sin\varphi-p=0\quad\Leftrightarrow\quad \rho\cos(\theta-\varphi)=p
$$

La droite ne passe pas par $O$ donc $\rho\neq 0$ et $\cos(\theta-\varphi)\neq 0$ :

$$
\rho=\frac{p}{\cos(\theta-\varphi)}
$$

Si $D:ax+by+c=0$ avec $c\neq 0$ :

$$
\rho=\frac{-c}{a\cos\theta+b\sin\theta}
$$

</div>

### 2) Cercles

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Équation polaire d'un cercle</span>

a) Cercle de centre $O$ : $\rho=R$.

b) Cercle passant par $O$.

En cartésiennes, $\mathcal{C}(a,b,R)$ : $(x-a)^2+(y-b)^2=R^2$, soit

$$
x^2+y^2-2ax-2by+a^2+b^2-R^2=0
$$

$\mathcal{C}$ passe par $O$ $\Leftrightarrow R^2=a^2+b^2$.

Équation polaire :

$$
\rho^2-2a\rho\cos\theta-2b\rho\sin\theta=0
$$

soit $\rho(\rho-2a\cos\theta-2b\sin\theta)=0$, c'est-à-dire :

$$
2a\cos\theta+2b\sin\theta=d\cos(\theta-\varphi)\qquad\text{avec }d=2\sqrt{a^2+b^2}
$$

d'où

$$
\rho=d\cos(\theta-\varphi)
$$

Si $\mathcal{C}$ est la courbe $\rho=d\cos(\theta-\varphi)$, $\mathcal{C}$ contient $O$ (obtenu pour $\theta=\varphi+\dfrac{\pi}{2}$).

Donc le cercle a pour équation $\rho=d\cos(\theta-\varphi)$, et réciproquement ceci est une équation de cercle de centre $\Omega$ :

$$
\begin{cases}
a=\dfrac{d}{2}\cos\varphi\\
b=\dfrac{d}{2}\sin\varphi
\end{cases}
$$

</div>

<!-- page blanche (aucune inscription) -->

## Feuille d'exercices

<div class="trnote-bloc" data-type="incertain" data-page="021" data-note="le scan 021 contient la « feuille d'exercices n°30 » (12 énoncés : x=cos²t+ln|sin t| … ρ=θ/(θ−1)) ; la liste transcrite ici (n°1–8 + 2 polaires) ne figure pas dans les scans — feuille de classe distincte ?"></div>

Exercice 1 : n°1 à 8

**1ère partie : courbes paramétrées**

<ol class="enonces">

<li>

$\begin{cases} x=2t-t^3\\ y=2t^2-t^4 \end{cases} \qquad t\in\mathbb{R}$

</li>

<li>

$\begin{cases} x=t+\dfrac{1}{t}\\ y=t-\dfrac{1}{t} \end{cases} \qquad t\in\mathbb{R}^&#42;$

</li>

<li>

$\begin{cases} x=\dfrac{3t}{1+t^3}\\ y=\dfrac{3t^2}{1+t^3} \end{cases} \qquad t\in&#92;&#44;]-1,+\infty[$

</li>

<li>

$\begin{cases} x=\cos^3 t\\ y=\sin^3 t \end{cases} \qquad t\in[0,2\pi]$

</li>

<li>

$\begin{cases} x=e^t\\ y=e^{-t} \end{cases}$

</li>

<li>

$x=\cos t+t\sin t\qquad y=\sin t-t\cos t$

</li>

<li>

$\begin{cases} x=e^t\cos t\\ y=e^t\sin t \end{cases} \qquad t\in\mathbb{R}$

</li>

<li>

$\begin{cases} x=\cos^3 t\\ y=\sin^3 t\\ z=\cos 2t \end{cases}$

</li>

</ol>

**2ème partie : courbes en polaires**

<ol class="enonces" start="9">

<li>

$\begin{cases} x=\dfrac{1-t^2}{1+t^2}\\ y=\dfrac{2t}{1+t^2} \end{cases}$

puis $\rho=\rho(\theta)$

</li>

<li>

$\rho=3+2\sin\theta$

</li>

</ol>

Pour chacune des courbes suivantes :
1°) Étudier le domaine de définition, la parité, la périodicité.
2°) Établir le tableau de variations.
3°) Étudier les tangentes aux points de paramètre $t=0$ et $t=\dfrac{\pi}{2}$.
4°) Tracer la courbe.
5°) Étude des points doubles.
6°) Étude des points d'inflexion.

<div class="trnote-bloc" data-type="illisible" data-page="022" data-note="page 022 illisible ou quasi vierge (transparence du verso) — non transcrite"></div>

<div class="trnote-bloc" data-type="illisible" data-page="032" data-note="page 032 illisible ou quasi vierge (transparence du verso) — non transcrite"></div>

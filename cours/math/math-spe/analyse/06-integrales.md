---
layout: chapitre
title: "Intégrales"
numero: 6
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Spé"
niveau_slug: "math-spe"
partie: "Analyse"
source: "Math/Math Spé/Analyse/06 Intégrales"
pages: 162
---


## I. Intégration des fonctions en escalier

$(a,b) \in \mathbb{R}^2$, $a < b$. $E$ e.v. complet à partir du II) : la propriété afférente <span class="trnote" data-type="inferé" data-page="001" data-note="lecture inférée">se ramène à l'étude des applications de</span> $[a,b] \to E$ avec $E$ de dimension finie.

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition — subdivision adaptée</span>

Soit $f \in \mathcal{E}sc([a,b],E)$ une fonction en escalier. On dit que
$$
\sigma = (x_0 = a < x_1 < \dots < x_p = b) \in \mathcal{S}_{a,b}
$$
est une subdivision adaptée (ou associée) à $f$ si
$$
\forall k \in [\![0,p-1]\!],\qquad f_{|]x_k, x_{k+1}[} = \mathrm{cte}.
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Si $\sigma$ est une subdivision adaptée à $f \in \mathcal{E}sc([a,b],E)$, alors toute subdivision $\sigma' \supset \sigma$ (plus fine que $\sigma$) est aussi adaptée à $f$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème et définition — intégrale d'une fonction en escalier</span>

Soit $f \in \mathcal{E}sc([a,b],E)$, $\sigma = (x_0 = a < x_1 < \dots < x_p = b)$ une subdivision adaptée à $f$, et $f_k$ la valeur constante de $f$ sur $]x_k, x&#95;{k+1}[$. On pose
$$
I(f,\sigma) = \sum_{k=0}^{p-1} (x_{k+1}-x_k)\, f_k .
$$
Alors $I(f,\sigma)$ est indépendant du choix de la subdivision adaptée à $f$. On note
$$
I(f) = \int_a^b f = \int_{[a,b]} f(x)\,dx
$$
l'intégrale de $f$ sur $[a,b]$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

En effet, si $\sigma'$ est une autre subdivision adaptée à $f$, plus fine que $\sigma$ : chaque intervalle $]x_k, x&#95;{k+1}[$ est subdivisé par des points $x&#95;{k,j}$ ($j = 0,\dots,m_k$) avec $x&#95;{k,0} = x_k$ et $x&#95;{k,m_k} = x&#95;{k+1}$, d'où
$$
I(f,\sigma') = \sum_{k=0}^{p-1}\sum_{j=0}^{m_k-1} (x_{k,j+1}-x_{k,j})\, f_k
= \sum_{k=0}^{p-1} (x_{k+1}-x_k)\, f_k = I(f,\sigma).
$$
En général, si $\sigma'$ est plus fine qu'une subdivision $\sigma$ adaptée à $f$, alors $\sigma' = \sigma \cup \sigma''$ avec $\sigma''$ adaptée à $f$, donc $I(f,\sigma') = I(f,\sigma)$.

</div>

D'où $I(f,\sigma) = I(f,\sigma')$ : c'est l'intégrale de $f$ sur $[a,b]$.

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème — linéarité</span>

L'application
$$
\Phi : \mathcal{E}sc([a,b] \to E) \longrightarrow E,\qquad f \longmapsto \int_a^b f
$$
est linéaire.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Si $f, g \in \mathcal{E}sc([a,b],E)$, $\lambda, \mu \in \mathbb{K}$, et si $\sigma'' = \sigma \cup \sigma'$ est une subdivision adaptée à la fois à $f$ et à $g$ :
$$
\Phi(\lambda f + \mu g) = \sum_{i=0}^{p-1} (x_{i+1}-x_i)(\lambda f_i + \mu g_i)
= \lambda\,\Phi(f) + \mu\,\Phi(g).
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété — relation de Chasles</span>

Soit $f \in \mathcal{E}sc([a,b],E)$ et $c \in ]a,b[$. Alors
$$
\int_a^b f = \int_a^c f + \int_c^b f .
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Prenons $\sigma = (a = x_0 < \dots < x_p = b)$ une subdivision adaptée à $f$ et contenant $c$ :
$$
\int_a^b f = \sum_{k=0}^{p-1} (x_{k+1}-x_k)\, f_k
= \sum_{x_{k+1} \le c} (x_{k+1}-x_k)\, f_k + \sum_{x_k \ge c} (x_{k+1}-x_k)\, f_k
= \int_a^c f + \int_c^b f .
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété — composantes dans une base</span>

Soit $E$ un $\mathbb{K}$-e.v. de dimension finie $p$, $(e_1,\dots,e_p)$ une base de $E$, et $f : [a,b] \to E$. Alors $f$ s'écrit de manière unique
$$
f(x) = \sum_{i=1}^{p} f_i(x)\, e_i,\quad \forall x \in [a,b],
$$
avec $f_i : [a,b] \to \mathbb{K}$. On a
$$
f \in \mathcal{E}sc([a,b],E) \iff \forall i \in [\![1,p]\!],\ f_i \in \mathcal{E}sc([a,b],\mathbb{K}),
$$
et lorsque $f \in \mathcal{E}sc([a,b],E)$ :
$$
\int_a^b f(x)\,dx = \sum_{i=1}^{p} \left( \int_a^b f_i(x)\,dx \right) e_i .
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

CN : si $f \in \mathcal{E}sc([a,b],E)$, soit $\sigma = (a = x_0, \dots, x_n = b)$ une subdivision associée à $f$ ; pour $k \in [&#92;&#33;[0,n-1]&#92;&#33;]$, $f$ est constante sur $]x_k, x&#95;{k+1}[$, de valeur
$$
m_k = \sum_{i=1}^{p} m_{i,k}\, e_i .
$$
Alors
$$
\int_a^b f = \sum_{k=0}^{n-1} (x_{k+1}-x_k)\, m_k
= \sum_{i=1}^{p} \left( \sum_{k=0}^{n-1} (x_{k+1}-x_k)\, m_{i,k} \right) e_i
= \sum_{i=1}^{p} \left( \int_a^b f_i(x)\,dx \right) e_i .
$$

</div>

## II. Intégration sur un segment

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition — fonction intégrable sur un segment</span>

Soit $f \in E^{[a,b]}$, avec $E$ complet (ou de dimension finie). On dit que $f$ est intégrable sur $[a,b]$ si :
$$
\forall \varepsilon > 0,\ \exists\, (\varphi,\alpha) \in \mathcal{E}sc([a,b],E) \times \mathcal{E}sc([a,b],\mathbb{R}_+)
\ /\ 
\begin{cases}
\displaystyle\int_a^b \alpha(x)\,dx \le \varepsilon, \\[2mm]
\forall x \in [a,b],\ \|f(x) - \varphi(x)\| \le \alpha(x).
\end{cases}
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété — indépendance de la norme</span>

Soit $E$ un $\mathbb{K}$-e.v. de dimension finie, muni de deux normes, et $f : [a,b] \to E$. Alors $f$ est intégrable sur $[a,b]$ pour la première norme ssi $f$ est intégrable sur $[a,b]$ pour la seconde (toutes les normes sont équivalentes en dimension finie, et $(E,&#92;&#124;\cdot&#92;&#124;)$ est alors complet).

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

CN : soit $\varepsilon > 0$ et $(\varphi,\alpha)$ telle que $\int_a^b \alpha(x)&#92;&#44;dx \le \varepsilon$ et $\forall x,\ &#92;&#124;f(x)-\varphi(x)&#92;&#124;&#95;1 \le \alpha(x)$. Par équivalence des normes, il existe $C > 0$ tel que $&#92;&#124;\cdot&#92;&#124;&#95;2 \le C&#92;&#124;\cdot&#92;&#124;&#95;1$ ; alors
$$
\forall x,\ \|f(x)-\varphi(x)\|_2 \le C\,\alpha(x)
\quad\text{et}\quad
\int_a^b C\alpha(x)\,dx \le C\varepsilon ,
$$
ce qui prouve l'intégrabilité pour $&#92;&#124;\cdot&#92;&#124;&#95;2$ (avec $\alpha' = C\alpha$ et $\varepsilon' = C\varepsilon$).

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété — caractérisation séquentielle</span>

Soit $f \in E^{[a,b]}$, $&#92;&#124;\cdot&#92;&#124;$ une norme sur $E$ complet. Alors $f$ est intégrable sur $[a,b]$ ssi il existe une suite $(\varphi_n,\alpha_n)&#95;{n \ge 0}$, avec pour tout $n$ : $\varphi_n \in \mathcal{E}sc([a,b],E)$ et $\alpha_n \in \mathcal{E}sc([a,b],\mathbb{R}&#95;+)$, telle que
$$
\text{1) } \lim_{n \to \infty} \int_a^b \alpha_n = 0,
\qquad
\text{2) } \forall x \in [a,b],\ \forall n,\ \|f(x)-\varphi_n(x)\| \le \alpha_n(x).
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

CN : si $f$ est intégrable, pour $\varepsilon_n = 2^{-n}$ par exemple, il existe $(\varphi_n,\alpha_n)$ avec $\int_a^b \alpha_n \le \varepsilon_n$ et $&#92;&#124;f(x)-\varphi_n(x)&#92;&#124; \le \alpha_n(x)$ : les deux conditions sont remplies.
CS : soit $\varepsilon > 0$ ; comme $\int_a^b \alpha_n \to 0$, il existe $n_0$ tel que $\forall n \ge n_0$, $\int_a^b \alpha_n \le \varepsilon$, et $(\varphi&#95;{n_0},\alpha&#95;{n_0})$ répond à la définition de l'intégrabilité.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition — suite associée</span>

Lorsque $f$ est intégrable sur $[a,b]$, toute suite $(\varphi_n,\alpha_n)&#95;{n \ge 0}$ qui remplit les deux conditions précédentes est appelée suite associée à $f$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème fondamental</span>

Soit $f \in E^{[a,b]}$ intégrable sur $[a,b]$, et $(\varphi_n,\alpha_n)$ une suite associée à $f$. Alors :

1) $\left(\int_a^b \varphi_n\right)$ est une suite convergente ;

2) la limite de $\left(\int_a^b \varphi_n\right)$ ne dépend pas du choix de la suite associée à $f$.

Cette limite est appelée intégrale de $f$ sur $[a,b]$ :
$$
\int_a^b f = \int_a^b f(x)\,dx = \lim_{n \to \infty} \int_a^b \varphi_n(x)\,dx .
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1/ Montrons que $\left(\int_a^b \varphi_n&#92;&#44;dx\right)$ est de Cauchy :
$$
\left\| \int_a^b \varphi_n\,dx - \int_a^b \varphi_m(x)\,dx \right\|
= \left\| \int_a^b (\varphi_n-\varphi_m)(x)\,dx \right\|
\le \int_a^b \|\varphi_n(x)-\varphi_m(x)\|\,dx .
$$
Or $&#92;&#124;\varphi_n(x)-\varphi_m(x)&#92;&#124; \le &#92;&#124;\varphi_n(x)-f(x)&#92;&#124; + &#92;&#124;f(x)-\varphi_m(x)&#92;&#124; \le \alpha_n(x)+\alpha_m(x)$, donc finalement
$$
\int_a^b \|\varphi_n(x)-\varphi_m(x)\|\,dx \le \int_a^b \alpha_n + \int_a^b \alpha_m \xrightarrow[n,m \to \infty]{} 0 .
$$
2/ Si $(\varphi_n,\alpha_n)$ et $(\psi_n,\beta_n)$ sont deux suites associées à $f$ :
$$
\|\varphi_n(x)-\psi_n(x)\| \le \alpha_n(x)+\beta_n(x)
\Longrightarrow
\left\| \int_a^b \varphi_n\,dx - \int_a^b \psi_n\,dx \right\|
\le \int_a^b \alpha_n + \int_a^b \beta_n \to 0,
$$
donc $\lim&#95;{n\to\infty}\int_a^b \varphi_n&#92;&#44;dx = \lim&#95;{n\to\infty}\int_a^b \psi_n&#92;&#44;dx$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Toute fonction en escalier est intégrable au sens de la définition du II : si $f \in \mathcal{E}sc([a,b],E)$, la suite constante $(\varphi_n = f,\ \alpha_n = 0)$ convient, puisque $\int_a^b \alpha_n = 0$ et $&#92;&#124;f-\varphi_n&#92;&#124; = 0 \le \alpha_n(x)$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Notation</span>

On note $\mathcal{R}([a,b],E)$ l'ensemble des fonctions intégrables sur $[a,b]$ à valeurs dans $E$ (complet).

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

On a $\mathcal{E}sc([a,b],E) \subset \mathcal{R}([a,b],E)$, et l'application
$$
\Phi : \mathcal{R}([a,b],E) \to E,\qquad f \mapsto \int_a^b f
$$
est linéaire.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1/ Si $f \in \mathcal{R}([a,b],E)$ et $\varepsilon > 0$, il existe $(\varphi,\alpha)$ avec $\int_a^b \alpha \le \varepsilon$ et, pour tout $x$,
$$
\|f(x)\| \le \|\varphi(x)\| + \alpha(x) :
$$
$f$ est donc bornée sur $[a,b]$.

2/ Si $f,g \in \mathcal{R}([a,b],E)$, $\lambda,\mu \in \mathbb{K}$, avec $(\varphi_n,\alpha_n)$ et $(\psi_n,\beta_n)$ des suites associées à $f$ et $g$, alors $(\lambda\varphi_n+\mu\psi_n,\ &#124;\lambda&#124;\alpha_n+&#124;\mu&#124;\beta_n)$ est associée à $\lambda f + \mu g$, d'où
$$
\int_a^b (\lambda f + \mu g) = \lim_{n\to\infty} \int_a^b (\lambda\varphi_n + \mu\psi_n)
= \lambda \int_a^b f + \mu \int_a^b g .
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété — relation de Chasles</span>

Soit $f : [a,b] \to E$ et $c \in ]a,b[$. Si $f \in \mathcal{R}([a,b],E)$, alors les restrictions de $f$ à $[a,c]$ et à $[c,b]$ sont intégrables sur $[a,c]$ et $[c,b]$, et
$$
\int_a^b f = \int_a^c f + \int_c^b f .
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1/ CN : supposons $f \in \mathcal{R}([a,b],E)$. Pour $\varepsilon > 0$, soit $(\varphi,\alpha) \in \mathcal{E}sc([a,b],E) \times \mathcal{E}sc([a,b],\mathbb{R}&#95;+)$ avec $\int_a^b \alpha(x)&#92;&#44;dx \le \varepsilon$ et $\forall x,\ &#92;&#124;f(x)-\varphi(x)&#92;&#124; \le \alpha(x)$. Alors les restrictions de $\varphi$ et $\alpha$ à $[a,c]$ (resp. $[c,b]$) prouvent que $f$ est intégrable sur $[a,c]$ (resp. $[c,b]$).

</div>

(suite de la démonstration)

2/ Soit $(\varphi_n,\alpha_n)$ une suite associée à $f$ sur $[a,b]$. Par Chasles pour les fonctions en escalier :
$$
\int_a^b \varphi_n = \int_a^c \varphi_n + \int_c^b \varphi_n
\underset{n \to \infty}{\longrightarrow} \int_a^c f + \int_c^b f ,
$$
et par définition $\int_a^b \varphi_n \to \int_a^b f$. D'où $\int_a^b f = \int_a^c f + \int_c^b f$.

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème — norme de l'intégrale</span>

Si $f \in \mathcal{R}([a,b],E)$, alors $x \mapsto &#92;&#124;f(x)&#92;&#124;$ est intégrable sur $[a,b]$ et
$$
\left\| \int_a^b f(x)\,dx \right\| \le \int_a^b \|f(x)\|\,dx .
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $(\varphi_n,\alpha_n)$ une suite associée à $f$. On a $\big&#124;&#92;&#44;&#92;&#124;f(x)&#92;&#124;-&#92;&#124;\varphi_n(x)&#92;&#124;&#92;&#44;\big&#124; \le &#92;&#124;f(x)-\varphi_n(x)&#92;&#124; \le \alpha_n(x)$, donc $(&#92;&#124;\varphi_n&#92;&#124;,\alpha_n)$ est une suite associée à $x \mapsto &#92;&#124;f(x)&#92;&#124;$ : cette fonction est intégrable. De plus, pour tout $n$ :
$$
\left\| \int_a^b \varphi_n(x)\,dx \right\| \le \int_a^b \|\varphi_n(x)\|\,dx ,
$$
et par continuité de la norme et passage à la limite quand $n \to \infty$ :
$$
\left\| \int_a^b f(x)\,dx \right\| \le \int_a^b \|f(x)\|\,dx .
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété — continuité de l'application « intégrale »</span>

On munit $\mathcal{R}([a,b] \to E)$ de la norme uniforme (norme infinie). Alors $\Phi$ est une application linéaire continue de $\mathcal{R}([a,b],E)$ dans $E$, et sa norme d'opérateur vaut $b-a$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

On a $&#92;&#124;\Phi(f)&#92;&#124; \le \int_a^b &#92;&#124;f(x)&#92;&#124;&#92;&#44;dx \le (b-a)&#92;&#44;&#92;&#124;f&#92;&#124;&#95;\infty$, donc $\Phi$ est continue et sa norme est $\le b-a$. Réciproquement, si $e \in E$ est de norme 1, la fonction constante $f = e$ vérifie $&#92;&#124;f&#92;&#124;&#95;\infty = 1$ et $\Phi(f) = (b-a)e$, de norme $b-a$ : la norme de $\Phi$ vaut exactement $b-a$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété — positivité</span>

Si $f \in \mathcal{R}([a,b],\mathbb{R}&#95;+)$ (c'est-à-dire $f \ge 0$ sur $[a,b]$), alors
$$
\int_a^b f(x)\,dx \ge 0 .
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $(\varphi_n,\alpha_n)$ une suite associée à $f$. Comme $f \ge 0$ et $&#92;&#124;f-\varphi_n&#92;&#124; \le \alpha_n$, on a $\varphi_n \ge -\alpha_n$, donc $\int_a^b \varphi_n \ge -\int_a^b \alpha_n \to 0$, d'où $\int_a^b f \ge 0$ à la limite.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème — convergence uniforme et intégrales</span>

Soit $(f_n)&#95;{n \ge 0}$ une suite de fonctions de $[a,b]$ dans $E$. On suppose :

1) $\forall n,\ f_n \in \mathcal{R}([a,b],E)$ ;

2) $(f_n)$ converge uniformément sur $[a,b]$ vers $f$.

Alors :

1) $f \in \mathcal{R}([a,b],E)$ ;

2) $\displaystyle\lim&#95;{n \to \infty} \int_a^b f_n(x)&#92;&#44;dx = \int_a^b \left( \lim&#95;{n \to \infty} f_n(x) \right) dx$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Explicitons la convergence uniforme sur $[a,b]$ : $\forall \varepsilon > 0,\ \exists n_0 \in \mathbb{N}$ tel que $\forall n \ge n_0$, la norme infinie de $f - f_n$ est $\le \varepsilon$. Soit $(\varphi_n,\alpha_n)$ une suite associée à $f_n$ : pour tout $x$,
$$
\|f(x)-\varphi_n(x)\| \le \|f(x)-f_n(x)\| + \|f_n(x)-\varphi_n(x)\| \le \varepsilon + \alpha_n(x),
$$
et $\int_a^b (\varepsilon + \alpha_n) \le (b-a)\varepsilon + \varepsilon$ : d'où $f \in \mathcal{R}([a,b],E)$. De plus
$$
\left\| \int_a^b f_n\,dx - \int_a^b f\,dx \right\|
\le \int_a^b \|f_n(x)-f(x)\|\,dx \le (b-a)\varepsilon \xrightarrow[\varepsilon \to 0]{} 0 .
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire — intégration terme à terme d'une série uniformément convergente</span>

Soit $\sum u_n$, avec $\forall n,\ u_n : [a,b] \to E$. On suppose :

1) $\forall n,\ u_n \in \mathcal{R}([a,b],E)$ ;

2) $\sum u_n$ converge uniformément sur $[a,b]$ vers $S$.

Alors $S \in \mathcal{R}([a,b],E)$ et
$$
\int_a^b \sum_{n=0}^{+\infty} u_n(x)\,dx = \sum_{n=0}^{+\infty} \int_a^b u_n(x)\,dx .
$$

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème — composantes dans une base (cas intégrable)</span>

Soit $E$ un $\mathbb{K}$-e.v. de dimension finie $p$, $(e_1,\dots,e_p)$ une base de $E$, et $f : [a,b] \to E$ s'écrivant $f = \sum&#95;{i=1}^p f_i e_i$. Alors :

1) $f \in \mathcal{R}([a,b],E)$ ssi $\forall i \in [&#92;&#33;[1,p]&#92;&#33;],\ f_i \in \mathcal{R}([a,b],\mathbb{K})$ ;

2) lorsque $f \in \mathcal{R}([a,b],E)$ :
$$
\int_a^b f(x)\,dx = \sum_{i=1}^{p} \left( \int_a^b f_i(x)\,dx \right) e_i .
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $(\varphi_n,\alpha_n)$ une suite associée à $f$, et $\varphi_n = \sum&#95;{i=1}^p \varphi&#95;{i,n} e_i$. Toutes les normes étant équivalentes sur $E$ (dimension finie), on prend une norme pour laquelle
$$
\|f-\varphi_n\| = \sup_i |f_i(x)-\varphi_{i,n}(x)| \le \alpha_n(x) .
$$
Donc $\forall i,\ &#124;f_i(x)-\varphi&#95;{i,n}(x)&#124; \le \alpha_n(x)$ et $\int_a^b \alpha_n \le \varepsilon$ : $(\varphi&#95;{i,n},\alpha_n)$ est associée à $f_i$, d'où $f_i \in \mathcal{R}([a,b],\mathbb{K})$ pour tout $i$, et
$$
\int_a^b f = \lim_n \int_a^b \varphi_n = \sum_{i=1}^p \left( \lim_n \int_a^b \varphi_{i,n} \right) e_i
= \sum_{i=1}^p \left( \int_a^b f_i(x)\,dx \right) e_i .
$$
Réciproquement, si chaque $f_i$ est intégrable, avec $(\varphi&#95;{i,n},\alpha&#95;{i,n})$ associée à $f_i$, alors $\Phi_n = \sum&#95;{i=1}^p \varphi&#95;{i,n} e_i$ vérifie
$$
\|f(x)-\Phi_n(x)\| \le \sum_{i=1}^p |f_i(x)-\varphi_{i,n}(x)| \le \sum_{i=1}^p \alpha_{i,n}(x),
$$
et $\int_a^b \sum_i \alpha&#95;{i,n}(x)&#92;&#44;dx = \sum_i \int_a^b \alpha&#95;{i,n} \to 0$ quand $n \to \infty$ : donc $f \in \mathcal{R}([a,b],E)$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

Si $f \in \mathscr{C}([a,b],E)$ (fonction continue sur $[a,b]$), alors $f \in \mathcal{R}([a,b],E)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

On utilise le résultat suivant : pour $f$ continue sur $[a,b]$, $\forall \varepsilon > 0,\ \exists \varphi \in \mathcal{E}sc([a,b],E)$ telle que $\forall x \in [a,b],\ &#92;&#124;f(x)-\varphi(x)&#92;&#124; \le \varepsilon$ (par continuité uniforme). On conclut en prenant $\alpha = \varepsilon$ (fonction constante).

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

Si $f \in \mathscr{C}&#95;m([a,b],E)$ (fonction continue par morceaux sur $[a,b]$), alors $f \in \mathcal{R}([a,b],E)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Même principe : $\forall \varepsilon > 0,\ \exists \varphi \in \mathcal{E}sc([a,b],E)$ telle que $\forall x \in [a,b],\ &#92;&#124;f(x)-\varphi(x)&#92;&#124; \le \varepsilon$, par continuité par morceaux.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (hors programme)</span>

Toute fonction réglée sur $[a,b]$ est dans $\mathcal{R}([a,b],E)$.

</div>

## III. Intégration des fonctions continues

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème — caractérisation des fonctions intégrables à valeurs réelles</span>

Soit $f : [a,b] \to \mathbb{R}$. Alors $f \in \mathcal{R}([a,b],\mathbb{R})$ ssi
$$
\forall \varepsilon > 0,\ \exists (u,v) \in \mathcal{E}sc([a,b],\mathbb{R})^2
\text{ telles que } u \le f \le v \text{ et } \int_a^b (v-u) \le \varepsilon .
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

CN : supposons $f \in \mathcal{R}([a,b],\mathbb{R})$. Pour $\varepsilon > 0$, soit $(\varphi,\alpha)$ avec $\int_a^b \alpha \le \varepsilon$ et $&#124;f(x)-\varphi(x)&#124; \le \alpha(x)$ ; alors $u = \varphi - \alpha$ et $v = \varphi + \alpha$ conviennent, et $\int_a^b (v-u) = 2\int_a^b \alpha \le 2\varepsilon$.

CS : soit $(u,v)$ comme dans l'énoncé. On pose $\varphi = \dfrac{u+v}{2}$ et $\alpha = \dfrac{v-u}{2}$ ; alors
$$
|f(x)-\varphi(x)| \le \frac{v(x)-u(x)}{2} = \alpha(x)
\quad\text{et}\quad
\int_a^b \alpha(x)\,dx = \frac12 \int_a^b (v-u) \le \frac{\varepsilon}{2} \le \varepsilon .
$$

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Lemme de Riemann-Lebesgue (exercice théorique important)</span>

Soit $f \in \mathcal{R}([a,b],\mathbb{R})$. Alors
$$
\lim_{n \to \infty} \int_a^b f(x)\, e^{inx}\,dx = 0
\qquad\left( \text{idem avec } \sin(nx) \text{ et } \cos(nx) \right).
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (esquisse)</span>

Cas particulier : si $f$ est $C^1$, on procède par IPP :
$$
\int_a^b f(x)\, e^{inx}\,dx = \left[ f(x)\frac{e^{inx}}{in} \right]_a^b - \frac1{in}\int_a^b f'(x)\, e^{inx}\,dx \xrightarrow[n\to\infty]{} 0 .
$$
Cas général : 1) si $f$ est constante, le calcul est direct ; 2) si $f$ est en escalier, $f = \sum_k m_k \mathbf{1}&#95;{]x_k,x&#95;{k+1}[}$, et
$$
\left| \int_a^b f(x)\, e^{inx}\,dx \right|
= \left| \frac1{in} \sum_{k=0}^{p-1} m_k \left( e^{in x_{k+1}} - e^{in x_k} \right) \right|
\le \frac2n \sum_{k=0}^{p-1} |m_k| \xrightarrow[n\to\infty]{} 0 ;
$$
3) cas général : $\forall \varepsilon > 0,\ \exists \varphi \in \mathcal{E}sc([a,b],\mathbb{R})$ telle que $\forall x,\ &#124;f(x)-\varphi(x)&#124; \le \varepsilon$, d'où
$$
\left| \int_a^b f(x)\, e^{inx}\,dx \right|
\le \int_a^b |f(x)-\varphi(x)|\,dx + \left| \int_a^b \varphi(x)\, e^{inx}\,dx \right|
\le \varepsilon(b-a) + \frac{\varepsilon}{2} \le \varepsilon \quad (n \ge n_0).
$$

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème de Fejér (cas)</span>

Si $f \in \mathscr{C}([a,b],\mathbb{R})$, alors
$$
\lim_{n \to \infty} \int_a^b f(x)\, |\sin(nx)|\, dx = \frac{2}{\pi} \int_a^b f(x)\,dx .
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (esquisse)</span>

(1) Si $f = c$ constante : on découpe $[a,b]$ en intervalles de longueur $\pi/n$ (avec $k_0 = E&#92;&#33;\left(\frac{n(b-a)}{\pi}\right)$) ; on obtient que $\int_a^b &#124;\sin(nx)&#124;&#92;&#44;dx$ est encadrée par des quantités qui tendent vers $\frac{2}{\pi}(b-a)$.

(2) Si $f$ est en escalier : $f = \sum_k m_k \mathbf{1}&#95;{]x_k,x&#95;{k+1}[}$, et
$$
\lim_{n\to\infty} \int_a^b f(x)|\sin(nx)|\,dx
= \frac{2}{\pi} \sum_k m_k (x_{k+1}-x_k)
= \frac{2}{\pi}\int_a^b f(x)\,dx .
$$
(3) Si $f$ est continue : pour $\varepsilon > 0$, soit $\varphi \in \mathcal{E}sc([a,b],\mathbb{R})$ avec $\forall x,\ &#124;f(x)-\varphi(x)&#124; \le \varepsilon$ ; alors
$$
\left| \int_a^b f(x)|\sin(nx)|\,dx - \frac{2}{\pi}\int_a^b f \right|
\le \varepsilon(b-a) + \left| \int_a^b \varphi(x)|\sin(nx)|\,dx - \frac{2}{\pi}\int_a^b \varphi \right| + \frac{2}{\pi}\int_a^b |f-\varphi| \le \varepsilon
\quad (n \ge n_0).
$$

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

Toute fonction monotone définie sur $[a,b]$ à valeurs dans $\mathbb{R}$ est intégrable.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

L'effort consiste à faire la démonstration pour une fonction croissante (le cas décroissant s'y ramène, et $f$ intégrable $\iff -f$ intégrable). Montrons que $\forall \varepsilon > 0,\ \exists (u,v)$ en escalier avec $u \le f \le v$ et $\int_a^b (v-u) \le \varepsilon$. Soit $\sigma = (a = x_0, \dots, x_n = b)$ la subdivision de pas constant $h = \frac{b-a}{n}$, $x_k = a + kh$. On pose
$$
u(x) = f(x_k) \text{ si } x \in \,]x_k, x_{k+1}],\qquad
v(x) = f(x_{k+1}) \text{ si } x \in [x_k, x_{k+1}[,\qquad
u(b) = v(b) = f(b).
$$
Comme $f$ est croissante, $u \le f \le v$, et
$$
\int_a^b (v-u) = \sum_{k=0}^{n-1} (x_{k+1}-x_k)\big( f(a+(k+1)h) - f(a+kh) \big)
= \frac{b-a}{n}\,(f(b)-f(a)) \le \varepsilon
$$
pour $n$ choisi assez grand.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Inégalité de Cauchy-Schwarz — lemmes préalables</span>

Lemme 1 : si $f \in \mathcal{R}([a,b],\mathbb{R})$, alors $&#124;f&#124; \in \mathcal{R}([a,b],\mathbb{R})$.

Lemme 2 : si $f, g \in \mathcal{R}([a,b],\mathbb{R})$, alors $fg \in \mathcal{R}([a,b],\mathbb{R})$, car $fg = \frac14\big((f+g)^2 - (f-g)^2\big)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration du lemme 1</span>

Soit $M = \sup&#95;{[a,b]} &#124;f&#124;$ (existe car $f$ intégrable donc bornée). À partir de $(u,v)$ en escalier avec $u \le f \le v$ et $\int_a^b (v-u) \le \varepsilon$, on construit
$$
u : x \mapsto \begin{cases} u(x) & \text{si } u(x) \ge 0, \\ 0 & \text{si } u(x) < 0, \end{cases}
\qquad
v : x \mapsto \begin{cases} v(x) & \text{si } v(x) \le M, \\ M & \text{si } v(x) > M. \end{cases}
$$
Alors $0 \le u \le &#124;f&#124; \le v$, et $u$ et $v$ sont encore en escalier (les points où l'on « coupe » sont des points de subdivision ou des intervalles). De plus $u^2, v^2$ sont en escalier, $0 \le u^2 \le f^2 \le v^2$, et
$$
\int_a^b (v^2-u^2) = \int_a^b (v-u)(v+u) \le \int_a^b (v+u)\,\varepsilon \le 2M(b-a)\,\varepsilon .
$$

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Inégalité de Cauchy-Schwarz</span>

Si $f, g \in \mathcal{R}([a,b],\mathbb{R})$, alors
$$
\left| \int_a^b f(x)g(x)\,dx \right|
\le \sqrt{\int_a^b f(x)^2\,dx}\ \sqrt{\int_a^b g(x)^2\,dx} .
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

On a $\big&#124;\int_a^b fg\big&#124; \le \int_a^b &#124;f&#124;&#92;&#44;&#124;g&#124;$. Pour tout $\lambda \in \mathbb{R}$ :
$$
\int_a^b (\lambda|f| + |g|)^2
= \lambda^2 \int_a^b f^2 + 2\lambda \int_a^b |f|\,|g| + \int_a^b g^2 \ge 0 .
$$
Si $\int_a^b f^2 > 0$, ce trinôme en $\lambda$ est de signe constant, donc son discriminant est $\le 0$ :
$$
\left( \int_a^b |f|\,|g| \right)^2 \le \int_a^b f^2 \int_a^b g^2 .
$$
Si $\int_a^b f^2 = 0$, la fonction affine en $\lambda$ ci-dessus est de signe constant, donc constante, d'où $\int_a^b &#124;f&#124;&#92;&#44;&#124;g&#124; = 0$ : l'inégalité est encore vraie.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Cas particulier — structure préhilbertienne</span>

Pour $f, g \in \mathscr{C}([a,b],\mathbb{R})$, $(f \mid g) = \int_a^b f(t)g(t)&#92;&#44;dt$ définit un produit scalaire réel, et $&#92;&#124;f&#92;&#124; = \sqrt{\int_a^b f^2}$ la norme associée.

Lemme : si $\varphi \in \mathscr{C}([a,b],\mathbb{R})$ vérifie $\int_a^b \varphi = 0$, alors $\varphi = 0$. En effet, si $\varphi(x_0) > 0$ pour un $x_0 \in ]a,b[$, par continuité il existe $\delta > 0$ tel que $\varphi \ge \frac{\varphi(x_0)}{2} > 0$ sur $]x_0-\delta, x_0+\delta[ \cap ]a,b[$, d'où $\int_a^b \varphi > 0$, contradiction.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Formule de la moyenne</span>

Soit $f \in \mathcal{R}([a,b],\mathbb{R})$ et $g \in \mathcal{R}([a,b],\mathbb{R}&#95;+)$ ($g$ de signe constant). Posons $m = \inf&#95;{[a,b]} f$ et $M = \sup&#95;{[a,b]} f$. Alors il existe $\mu \in [m,M]$ tel que
$$
\int_a^b f(x)g(x)\,dx = \mu \int_a^b g(x)\,dx .
$$
Lorsque de plus $f$ est continue, il existe $c \in [a,b]$ tel que $\mu = f(c)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Comme $m \le f \le M$ et $g \ge 0$ : $m\int_a^b g \le \int_a^b fg \le M\int_a^b g$, donc $\mu = \dfrac{\int_a^b fg}{\int_a^b g} \in [m,M]$. Si $f$ est continue, $\mu \in f([a,b])$ par le théorème des valeurs intermédiaires, d'où l'existence de $c$.

</div>

## IV. Primitives et intégrales sur un intervalle de ℝ

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Conventions et notations</span>

On note $\int&#95;{[a,b]} f \in E$. Convention pour $a > b$ : on pose $\int_a^b f = -\int_b^a f$. En particulier $\int_a^a f = 0$. On a alors, pour tous $a,b,c$ : $\int_a^b f = \int_a^c f + \int_c^b f$ (indépendamment de l'ordre).

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition — fonction localement intégrable</span>

Soit $f : I \to E$, où $I$ est un intervalle de $\mathbb{R}$ non vide et non réduit à un point. On dit que $f$ est localement intégrable sur $I$ si $f$ est intégrable sur tout segment $[c,d] \subset I$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition — intégrale indéfinie</span>

Soit $f : I \to E$ localement intégrable sur $I$ et $a \in I$. L'application
$$
F : I \to E,\qquad x \mapsto \int_a^x f(t)\,dt
$$
est appelée intégrale indéfinie de $f$ sur $I$ (intégrale de $f$ à borne supérieure variable).

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$F$ est lipschitzienne sur tout segment $[c,d] \subset I$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $j = [x,y] \subset I$. Comme $f$ est intégrable sur $j$, elle y est bornée : soit $M = \sup&#95;{t \in [x,y]} &#92;&#124;f(t)&#92;&#124;$. Alors
$$
\|F(x)-F(y)\| = \left\| \int_y^x f(t)\,dt \right\| \le \int_y^x \|f(t)\|\,dt \le M\,|x-y| .
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire</span>

Si $f$ est localement intégrable sur $I$, alors $F \in \mathscr{C}(I,E)$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition — fonction primitivable</span>

On dit que $f$ est primitivable sur $I$ s'il existe $F$ dérivable sur $I$ telle que $F' = f$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Les primitives d'une fonction définie sur $I$ sont définies à une constante près.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème — lien intégrale/dérivée</span>

Soit $f : I \to E$ localement intégrable sur $I$, $a \in I$, et $F : x \mapsto \int_a^x f(t)&#92;&#44;dt$. Si $x_0 \in I$ est un point où $f$ est continue, alors $F$ est dérivable à droite en $x_0$ et $F'&#95;d(x_0) = f(x_0)$ ; idem à gauche pour $F'&#95;g(x_0)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $\varepsilon > 0$ ; par continuité de $f$ en $x_0$, il existe $\delta > 0$ tel que $\forall t \in ]x_0, x_0+\delta[ \cap I,\ &#92;&#124;f(t)-f(x_0)&#92;&#124; \le \varepsilon$. Pour $x_0 < x$ dans cet intervalle, on intègre cette inégalité sur $]x_0, x[$ :
$$
\left\| \int_{x_0}^x f(t)\,dt - (x-x_0)f(x_0) \right\|
\le \int_{x_0}^x \|f(t)-f(x_0)\|\,dt \le \varepsilon\,(x-x_0),
$$
d'où $\left&#124; \dfrac{F(x)-F(x_0)}{x-x_0} - f(x_0) \right&#124; \le \varepsilon$ pour $x \to x_0^+$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Lemme</span>

Soit $f : [a,b] \to E$ intégrable, et $g = f$ sauf en un nombre fini de points. Alors $\int_a^b f = \int_a^b g$. (En effet $f-g$ est en escalier, nulle sauf en un nombre fini de points, d'intégrale nulle.)

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire</span>

Si $f \in \mathscr{C}(I,E)$ et $a \in I$, alors $F : x \mapsto \int_a^x f(t)&#92;&#44;dt$ est de classe $C^1$ sur $I$ et $F' = f$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Si $f \in \mathscr{C}(I,E)$, alors $F$ est une primitive de $f$, et les autres primitives de $f$ sont les $F + c$, avec $c \in E$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Conséquence</span>

Si $f \in \mathscr{C}^1(I,E)$, alors pour tous $x,y \in I$ :
$$
f(x) - f(y) = \int_y^x f'(t)\,dt .
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire — composée</span>

Soit $f \in \mathscr{C}(I,E)$, $a \in I$, et $u : I \to I$ dérivable. Alors $x \mapsto \int_a^{u(x)} f(t)&#92;&#44;dt$ est dérivable sur $I$, de dérivée $u'(x)&#92;&#44; f(u(x))$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème — changement de variable</span>

Soit $\varphi \in \mathscr{C}^1([a,b],\mathbb{R})$ et $f \in \mathscr{C}(\varphi([a,b]),\mathbb{R})$. Alors
$$
\int_a^b f(\varphi(x))\,\varphi'(x)\,dx = \int_{\varphi(a)}^{\varphi(b)} f(t)\,dt .
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

On pose $g_1 : t \mapsto \int_a^t (f \circ \varphi)(x)&#92;&#44;\varphi'(x)&#92;&#44;dx$ et $g_2 : t \mapsto \int&#95;{\varphi(a)}^{\varphi(t)} f(x)&#92;&#44;dx$. Alors $g_1' = g_2'$ (par le théorème fondamental et la règle de la chaîne) et $g_1(a) = g_2(a) = 0$, donc $g_1 = g_2$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème — intégration par parties</span>

1) Si $f, g \in \mathscr{C}^1([a,b],\mathbb{R})$ :
$$
\int_a^b f'(x)g(x)\,dx = [f(x)g(x)]_a^b - \int_a^b f(x)g'(x)\,dx .
$$
2) Si $f \in \mathscr{C}^1([a,b],\mathbb{R})$ et $g \in \mathscr{C}^1([a,b],E)$ :
$$
\int_a^b f(x)g'(x)\,dx = [f(x)g(x)]_a^b - \int_a^b f'(x)g(x)\,dx .
$$
3) Si $B : E \times E \to E$ est bilinéaire continue et $f, g \in \mathscr{C}^1([a,b],E)$ :
$$
\int_a^b B(f(x), g'(x))\,dx = [B(f(x),g(x))]_a^b - \int_a^b B(f'(x), g(x))\,dx .
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (cas 2)</span>

Soit $F(t) = \int_a^t f'(x)g(x)&#92;&#44;dx$. Alors $F'(t) = (fg)'(t) = f'(t)g(t) + f(t)g'(t)$, donc $F(t) = f(t)g(t) + \mathrm{cte}$ ; comme $F(a) = 0$, on obtient $F(b) = [fg]&#95;a^b$, d'où la formule.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème — inégalité des accroissements finis</span>

Soient $a < b$, $f \in \mathscr{C}^1([a,b],E)$, et $g \in \mathscr{C}^1([a,b],\mathbb{R})$ telle que $\forall x \in [a,b],\ &#92;&#124;f'(x)&#92;&#124; \le g'(x)$. Alors
$$
\|f(b)-f(a)\| \le g(b)-g(a) .
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$$
\|f(b)-f(a)\| = \left\| \int_a^b f'(x)\,dx \right\| \le \int_a^b \|f'(x)\|\,dx \le \int_a^b g'(x)\,dx = g(b)-g(a) .
$$

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Formule de Taylor intégrale</span>

Si $f \in \mathscr{C}^{n+1}([a,b],E)$, alors
$$
f(b) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(b-a)^k
+ \int_a^b \frac{(b-t)^n}{n!}\, f^{(n+1)}(t)\,dt .
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Inégalité de Taylor-Lagrange</span>

Sous les mêmes hypothèses :
$$
\left\| f(b) - \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(b-a)^k \right\|
\le \frac{(b-a)^{n+1}}{(n+1)!}\ \sup_{x \in [a,b]} \|f^{(n+1)}(x)\| .
$$

</div>

## V. Sommes de Riemann

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition — somme de Riemann</span>

Soit $f : [a,b] \to E$, $\sigma = (x_0 = a, \dots, x_n = b) \in \mathcal{S}([a,b])$ une subdivision, et $(\lambda_0, \dots, \lambda&#95;{n-1})$ avec $\lambda_k \in ]x_k, x&#95;{k+1}[$. La somme de Riemann attachée à $\sigma$, relativement à $(\lambda_0,\dots,\lambda&#95;{n-1})$, est
$$
S\big(f, \sigma, (\lambda_0,\dots,\lambda_{n-1})\big)
= \sum_{k=0}^{n-1} (x_{k+1}-x_k)\, f(\lambda_k) .
$$

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

Soit $f \in \mathscr{C}([a,b],E)$. Alors $\forall \varepsilon > 0,\ \exists h_0 > 0$ tel que, pour toute subdivision $\sigma = (x_0,\dots,x_n)$ de pas $\sup_k (x&#95;{k+1}-x_k) \le h_0$ et tout choix de $\lambda_k \in ]x_k, x&#95;{k+1}[$ :
$$
\left\| S\big(f,\sigma,(\lambda_0,\dots,\lambda_{n-1})\big) - \int_a^b f \right\| \le \varepsilon .
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Par continuité uniforme de $f$ (Riemann) : $\forall \varepsilon > 0,\ \exists h_0 > 0$ tel que $&#124;u-v&#124; \le h_0 \Rightarrow &#92;&#124;f(u)-f(v)&#92;&#124; \le \varepsilon$. Alors, pour $\sigma$ de pas $\le h_0$ :
$$
\left\| S(f,\sigma,(\lambda_k)) - \int_a^b f \right\|
= \left\| \sum_{k=0}^{n-1} \int_{x_k}^{x_{k+1}} \big( f(\lambda_k) - f(t) \big)\,dt \right\|
\le \sum_{k=0}^{n-1} \int_{x_k}^{x_{k+1}} \|f(\lambda_k)-f(t)\|\,dt \le \varepsilon(b-a) .
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire — subdivision régulière</span>

Si $f \in \mathscr{C}([a,b],E)$, alors
$$
\int_a^b f(x)\,dx = \lim_{n \to \infty} \frac{b-a}{n} \sum_{k=0}^{n-1} f\!\left( a + k\frac{b-a}{n} \right) .
$$

</div>

## VI. Primitives usuelles et intégrales impropres sur un segment

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

Soient $(a,b) \in \mathbb{R}^2$ avec $a < b$, et $f : [a,b[ \to E$ bornée, localement intégrable sur $]a,b[$. Alors $f \in \mathcal{R}([a,b],E)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (début)</span>

Soit $a < a' < b' < b$. Comme $f$ est intégrable sur $[a',b']$, il existe $(\varphi,\alpha)$ adaptée sur $[a',b']$ ; on prolonge sur $[a,b]$ tout entier en posant $\varphi = 0$ et $\alpha = M$ (où $M = \sup&#95;{[a,b]} &#92;&#124;f&#92;&#124;$) hors de $[a',b']$.

</div>

(suite de la démonstration)

On obtient ainsi $\varphi \in \mathcal{E}sc([a,b],E)$ et $\alpha \in \mathcal{E}sc([a,b],\mathbb{R}&#95;+)$ avec
$$
\forall x \in [a,b],\ \|f(x)-\varphi(x)\| \le \alpha(x),
$$
et
$$
\int_a^b \alpha = \int_a^{a'} \alpha + \int_{a'}^{b'} \alpha + \int_{b'}^b \alpha
\le M(a'-a) + \varepsilon + M(b-b') \le \varepsilon
$$
(en choisissant $a'$ et $b'$ assez proches de $a$ et $b$).

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Application</span>

La fonction $f : [0,1] \to \mathbb{R}$, $f(x) = \sin\frac1x$ si $x \ne 0$, $f(0) = 0$, est dans $\mathcal{R}([0,1],\mathbb{R})$ mais n'est pas réglée (elle n'admet pas de limite en 0).

</div>

## VII. Un complément : formules de la moyenne

<span class="trnote" data-type="inferé" data-page="009" data-note="noms de théorèmes peu lisibles sur le scan">Formules d'Ostrowski, de Bonnet, et 2ème formule de la moyenne (hors programme).</span>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété — 2ème formule de la moyenne</span>

Soit $f \in \mathscr{C}^1([a,b],\mathbb{R})$ monotone et $g \in \mathscr{C}([a,b],\mathbb{R})$. Alors il existe $\xi \in [a,b]$ tel que
$$
\int_a^b f(t)g(t)\,dt = f(a)\int_a^\xi g(t)\,dt + f(b)\int_\xi^b g(t)\,dt .
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $G : x \mapsto \int_a^x g$. Par IPP :
$$
\int_a^b f g = [fG]_a^b - \int_a^b f'G = f(b)G(b) - \int_a^b f'(t)G(t)\,dt .
$$
Par la 1ère formule de la moyenne, il existe $\xi \in [a,b]$ tel que $\int_a^b f'G = G(\xi)\int_a^b f' = (f(b)-f(a))G(\xi)$. Donc
$$
\int_a^b fg = f(b)G(b) - (f(b)-f(a))G(\xi) = f(a)\int_a^\xi g + f(b)\int_\xi^b g .
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire (Bonnet)</span>

Soit $g \in \mathcal{R}([a,b],\mathbb{R})$ et $f \in \mathscr{C}^1([a,b],\mathbb{R}&#95;+)$ décroissante. Alors il existe $c \in [a,b]$ tel que
$$
\int_a^b f(x)g(x)\,dx = f(a)\int_a^c g(t)\,dt .
$$

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème d'Ostrowski-Bonnet (hp, non démontré)</span>

Soient $f, g : [a,b] \to \mathbb{R}$ avec $g \in \mathcal{R}([a,b],\mathbb{R})$ et $f \ge 0$. Alors il existe $c \in [a,b]$ tel que
$$
\int_a^b f(x)g(x)\,dx = f(a^+)\int_a^c g(t)\,dt .
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (fin)</span>

On reprend la démonstration précédente jusqu'à $\int_a^b fg = f(b)G(b) + (f(a)-f(b))G(\xi)$, avec $G$ continue sur $[a,b]$, donc $m \le G \le M$ où $m = \inf G$, $M = \sup G$. Alors
$$
mf(a) \le \int_a^b fg \le M f(a) .
$$
(1) Si $f(a) = 0$, comme $f \ge 0$ et $f$ décroissante, $f = 0$ et le résultat est vrai. (2) Si $f(a) > 0$, alors $\dfrac{\int_a^b fg}{f(a)} \in [m,M]$ ; par le théorème des valeurs intermédiaires appliqué à $G$ continue, il existe $c \in [a,b]$ tel que $G(c) = \dfrac{\int_a^b fg}{f(a)}$, d'où le résultat.

</div>

## VIII. Intégration des relations de comparaison — intégration d'un DL

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété — intégration des comparaisons</span>

Soit $I$ un intervalle, $x_0 \in I$, $f \in \mathscr{C}(I,E)$ et $g \in \mathscr{C}(I,\mathbb{R}&#95;+)$. Alors :

1) si $f = O(g)$ en $x_0$, alors $\int&#95;{x_0}^x f = O&#92;&#33;\left(\int&#95;{x_0}^x g\right)$ en $x_0$ ;

2) si $f = o(g)$ en $x_0$, alors $\int&#95;{x_0}^x f = o&#92;&#33;\left(\int&#95;{x_0}^x g\right)$ en $x_0$ ;

3) si $f \sim \lambda g$ en $x_0$ (avec $\lambda \in \mathbb{R}^&#42;$), alors $\int&#95;{x_0}^x f \sim \lambda \int&#95;{x_0}^x g$ en $x_0$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $V$ un voisinage de $x_0$ ; il existe $U \subset V$ voisinage de $x_0$ tel que $\forall x \in U,\ &#92;&#124;f(x)&#92;&#124; \le \varepsilon&#92;&#44; g(x)$. Alors, pour $x \ge x_0$ :
$$
\left\| \int_{x_0}^x f(t)\,dt \right\| \le \int_{x_0}^x \|f(t)\|\,dt \le \varepsilon \int_{x_0}^x g(t)\,dt ,
$$
et idem pour $x \le x_0$. Le 3) se traite en appliquant le 2) à $f - \lambda g = o(g)$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Application — intégration d'un développement limité</span>

Soit $f : U \to E$ continue sur $U$, $x_0 \in U$, et supposons que $f$ admet un $DL_n(x_0)$ de partie régulière. Alors $\int&#95;{x_0}^x f(t)&#92;&#44;dt$ admet un $DL&#95;{n+1}(x_0)$ obtenu par intégration terme à terme de la partie régulière :
$$
f(x) = \sum_{k=0}^{n} a_k \frac{(x-x_0)^k}{k!} + o\big((x-x_0)^n\big)
\Longrightarrow
\int_{x_0}^x f(t)\,dt = \sum_{k=0}^{n} a_k \frac{(x-x_0)^{k+1}}{(k+1)!} + o\big((x-x_0)^{n+1}\big) .
$$

</div>

## IX. Intégrales impropres


### 1) Généralités, critères de convergence, théorème de Cauchy

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition — intégrale impropre en $b$</span>

Soient $a < b$ dans $\overline{\mathbb{R}}$ (c'est-à-dire $-\infty \le a < b \le +\infty$), et $f \in E^{[a,b[}$ localement intégrable sur $[a,b[$. On dit que l'intégrale impropre de $f$ sur $[a,b[$ converge si l'application
$$
F : [a,b[\ \to E,\qquad x \mapsto \int_a^x f(t)\,dt
$$
admet une limite quand $x$ tend vers $b^-$. Dans le cas contraire, on dit que l'intégrale impropre diverge sur $[a,b[$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Notation</span>

Lorsque l'intégrale impropre de $f$ sur $[a,b[$ converge, on note cette limite
$$
\lim_{x \to b^-} \int_a^x f = \int_a^b f \in E .
$$

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition — intégrale impropre en $a$</span>

Soit $f : ]a,b] \to E$, avec $-\infty \le a < b < +\infty$, localement intégrable sur $]a,b]$. On dit que l'intégrale impropre de $f$ sur $]a,b]$ est convergente si l'application $x \mapsto \int_x^b f$ admet une limite lorsque $x \to a^+$ ; on note alors
$$
\lim_{x \to a^+} \int_x^b f = \int_a^b f .
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

On se ramène à l'étude d'un seul des deux cas précédents, par la convention $\int_a^b f = -\int_b^a f(x)&#92;&#44;dx$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition — intégrale doublement impropre</span>

Soit $f : ]a,b[ \to E$, avec $-\infty \le a < b \le +\infty$, localement intégrable sur $]a,b[$, et $c \in ]a,b[ \cap \mathbb{R}$. On dit que l'intégrale (doublement) impropre de $f$ sur $]a,b[$ converge si $\int_a^c f$ et $\int_c^b f$ convergent.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Conséquence</span>

La définition précédente est indépendante du choix de $c \in ]a,b[ \cap \mathbb{R}$ :
$$
\int_a^b f = \int_a^c f + \int_c^b f .
$$

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition — convergence absolue</span>

Soit $f : ]a,b[ \to E$ localement intégrable sur $]a,b[$. On dit que l'intégrale impropre de $f$ sur $]a,b[$ est absolument convergente si $\int_a^b &#92;&#124;f&#92;&#124;$ converge.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème de Cauchy</span>

Soit $f : [a,b[ \to E$ localement intégrable sur $[a,b[$. Alors $\int_a^b f$ converge ssi
$$
\forall \varepsilon > 0,\ \exists A \in ]a,b[\ \text{ tel que } \forall u,v \in ]A,b[,\ \left\| \int_u^v f \right\| \le \varepsilon .
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

CN : si $F : x \mapsto \int_a^x f$ admet une limite en $b^-$, le critère de Cauchy pour les limites de fonctions donne exactement la condition (avec $F(v)-F(u) = \int_u^v f$).
CS : la condition traduit le fait que $F$ vérifie le théorème de Cauchy ; comme $E$ est complet (Banach), $F$ admet une limite en $b^-$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème — convergence absolue entraîne convergence</span>

Soit $f : [a,b[ \to E$ localement intégrable sur $[a,b[$. Si $\int_a^b &#92;&#124;f&#92;&#124;$ converge, alors $\int_a^b f$ converge.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

On applique le théorème de Cauchy à $&#92;&#124;f&#92;&#124;$ : $\forall \varepsilon > 0,\ \exists A \in ]a,b[$ tel que $\forall (u,v) \in ]A,b[^2$, $\int_u^v &#92;&#124;f&#92;&#124; \le \varepsilon$. Or $\big&#92;&#124;\int_u^v f\big&#92;&#124; \le \int_u^v &#92;&#124;f&#92;&#124; \le \varepsilon$ : le théorème de Cauchy s'applique à $f$, donc $\int_a^b f$ converge.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

Soit $f : ]a,b[ \to E$ localement intégrable sur $]a,b[$, $-\infty \le a < b \le +\infty$. Posons $D = &#92;&#123;(x,y) \in ]a,b[^2 \mid x \le y&#92;&#125;$ et $\varphi : D \to E$, $(x,y) \mapsto \int_x^y f$. Si $\lim&#95;{(x,y) \to (a,b)} \varphi(x,y)$ existe dans $E$, alors
$$
\int_a^b f = \lim_{(x,y) \to (a,b)} \varphi(x,y) .
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Prenons $c \in ]a,b[ \cap \mathbb{R}$, et posons $F : x \mapsto \int_c^x f$, $G : y \mapsto \int_y^c f$. Alors
$$
\varphi(x,y) = \int_x^y f = \int_x^c f + \int_c^y f = F(x) + G(y) .
$$
1) CN : supposons $\int_a^c f$ et $\int_c^b f$ convergentes. Pour $\varepsilon > 0$, il existe $A \in ]a,b[$ tel que pour $x,y \in ]A,b[$, $&#92;&#124;\int_x^c f - \int_a^c f&#92;&#124; \le \varepsilon$ et $&#92;&#124;\int_c^y f - \int_c^b f&#92;&#124; \le \varepsilon$, d'où $&#92;&#124;\varphi(x,y) - \int_a^b f&#92;&#124; \le 2\varepsilon$.
2) CS : si $\lim&#95;{(a,b)} \varphi(x,y) = \Lambda \in E$, alors $\varphi$ vérifie le théorème de Cauchy : $\forall \varepsilon > 0,\ \exists A$ tel que $\forall (x,y),(x',y') \in ]A,b[^2$, $&#92;&#124;\varphi(x,y)-\varphi(x',y')&#92;&#124; \le \varepsilon$. En prenant $y = y'$, on voit que $F$ vérifie Cauchy, donc $\int_a^c f$ converge ; de même $G$ (prendre $x = x'$), donc $\int_c^b f$ converge.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition 5 — points de discontinuité finis</span>

Soit $f : D \to E$ où $D = ]a,b[ \setminus &#92;&#123;c_1,\dots,c_p&#92;&#125; = ]a,c_1[ \cup ]c_1,c_2[ \cup \dots \cup ]c_p,b[$, localement intégrable sur tout segment inclus dans $D$. Alors on dit que $\int_a^b f$ converge si
$$
\int_a^{c_1} f,\ \int_{c_1}^{c_2} f,\ \dots,\ \int_{c_p}^b f
$$
convergent toutes.

</div>

### 2) Étude des fonctions à valeurs dans ℝ₊

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

Soit $f : ]a,b[ \to \mathbb{R}&#95;+$ localement intégrable sur $]a,b[$, et $F : x \mapsto \int_a^x f$. Alors :

1) $F$ est croissante ;

2) $\int_a^b f$ converge ssi $F$ est majorée.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Théorème de la limite monotone, et $\sup&#95;{x \in ]a,b[} \int_a^x f$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire — théorème de comparaison directe</span>

Soient $f, g : ]a,b[ \to \mathbb{R}&#95;+$ localement intégrables sur $]a,b[$, avec $f \le g$. Alors :

1) si $\int_a^b g$ converge, alors $\int_a^b f$ converge ;

2) si $\int_a^b f$ diverge, alors $\int_a^b g$ diverge.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

La réciproque du théorème de comparaison reste vraie si on suppose que $f \le g$ sur un voisinage $V(b)$ de $b$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème — relations de comparaison</span>

Soient $f, g : ]a,b[ \to \mathbb{R}$ localement intégrables sur $]a,b[$, avec $g \ge 0$ et $\int_a^b g$ convergente. Alors :

1) si $f = O(g)$ en $b$, alors $\int_a^b f$ converge ;

2) si $f = o(g)$ en $b$, alors $\int_a^b f$ converge.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème — équivalents</span>

Soient $f : ]a,b[ \to \mathbb{R}$ et $g : ]a,b[ \to \mathbb{R}&#95;+$ de signe constant, localement intégrables sur $]a,b[$. Alors $\int_a^b f$ et $\int_a^b g$ sont de même nature.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Il suffit que $g$ soit de signe constant pour avoir la même conclusion.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

(1) Si $f \ge 0$ sur un voisinage de $b$ : comme $f - g = o(g)$ en $b$, il existe $A \in ]a,b[$ tel que $\forall x \in ]A,b[$, $&#124;f(x)-g(x)&#124; \le \varepsilon&#92;&#44; g(x)$, d'où $(1-\varepsilon)g(x) \le f(x) \le (1+\varepsilon)g(x)$, et $\frac12 g(x) \le &#124;f(x)&#124;$ au voisinage de $b$ : par comparaison directe, $\int_A^b &#124;f&#124;$ converge ssi $\int_A^b g$ converge. (2) Dans le cas général, on applique (1) en remplaçant $f$ par $&#124;f&#124;$ au voisinage de $b$ : $\int_a^b &#124;f&#124;$ et $\int_a^b g$ ont même nature, donc $\int_a^b f$ et $\int_a^b g$ ont même nature (convergence absolue).

</div>

### 3) Cas des fonctions continues

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème — utilisation des relations de comparaison</span>

Soient $f : ]a,b[ \to E$ localement intégrable sur $]a,b[$, et $g : ]a,b[ \to \mathbb{R}$ localement intégrable sur $]a,b[$ avec $\int_a^b g$ convergente. Alors :

1) si $f = O(g)$ en $b$, alors $\int_a^b &#124;f&#124;$ converge ;

2) si $f = o(g)$ en $b$, alors $\int_a^b &#124;f&#124;$ converge.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème — des équivalents</span>

Soient $f : ]a,b[ \to E$ et $g : ]a,b[ \to \mathbb{R}&#95;+$, localement intégrables, et supposons $f \sim g$ en $b$. Alors $\int_a^b f$ et $\int_a^b g$ ont même nature.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (fin du théorème des équivalents)</span>

Supposons $f \sim \lambda g$ en $b$, avec $\lambda \in \mathbb{R}^&#42;$. Pour $\varepsilon > 0$, il existe $A \in ]a,b[$ tel que $\forall x \in ]A,b[$, $&#92;&#124;f(x) - \lambda g(x)&#92;&#124; \le \varepsilon&#92;&#44;&#92;&#124;g(x)&#92;&#124;$. Par le théorème de comparaison directe, $\int_a^b &#92;&#124;f&#92;&#124;$ et $\int_a^b g$ ont même nature. D'où, par le théorème de Cauchy : pour $x,y \in ]A,b[$,
$$
\left\| \int_x^y g \right\| \le \varepsilon
\Longrightarrow
\left\| \int_x^y \|f\|\,dx - |\lambda| \int_x^y g \right\|
\le \varepsilon\,|\lambda| \int_x^y g ,
$$
et $\int_x^y &#92;&#124;f&#92;&#124;&#92;&#44;dx \le &#124;\lambda&#124;(1+\varepsilon)\int_x^y g$ : la convergence de l'une entraîne celle de l'autre.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème — intégration des relations de comparaison</span>

Soient $f : ]a,b[ \to E$ et $g : ]a,b[ \to \mathbb{R}$, localement intégrables sur $]a,b[$. Alors :

1er cas (convergence de $\int_a^b g$) : si $f = O(g)$ en $b$, alors $\int_a^x f = O&#92;&#33;\left(\int_a^x g\right)$ en $b$ ; si $f = o(g)$ en $b$, alors $\int_a^x f = o&#92;&#33;\left(\int_a^x g\right)$ en $b$ ; si $f \sim g$ en $b$, alors $\int_a^x f \sim \int_a^x g$ en $b$ ;

2ème cas (divergence) : les mêmes énoncés avec $&#124;f&#124;$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1er cas : $\forall \varepsilon > 0,\ \exists A \in ]a,b[$ tel que $\forall x \in ]A,b[$, $&#92;&#124;f(x)&#92;&#124; \le \varepsilon&#92;&#44; g(x)$. Alors, pour $x \ge A$ :
$$
\int_a^x \|f(t)\|\,dt \le \int_a^A \|f(t)\|\,dt + \varepsilon \int_A^x g(t)\,dt \le C + \varepsilon \int_a^x g(t)\,dt .
$$
Comme $\int_a^b f$ converge, on obtient $\int_a^x &#92;&#124;f&#92;&#124; \le \varepsilon \int_a^x g$ à la limite, c'est-à-dire $\int_a^x f = o&#92;&#33;\left(\int_a^x g\right)$ en $b$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (2ème cas)</span>

Supposons que $\int_a^x g \to +\infty$ quand $x \to b$, et $&#92;&#124;f(x)&#92;&#124; \le \varepsilon&#92;&#44; g(x)$ pour $x \in ]A,b[$. Alors
$$
\int_a^x \|f(t)\|\,dt = \int_a^A \|f\| + \int_A^x \|f\| \le \int_a^A \|f\| + \varepsilon \int_A^x g
\le \int_a^A \|f\| + \varepsilon \int_a^x g .
$$
Comme $\int_A^x g = \int_a^x g - \int_a^A g$ et $\int_a^x g \to +\infty$, on obtient, pour $x$ assez grand, $\int_a^x &#92;&#124;f&#92;&#124; \le 2\varepsilon \int_a^x g$.

</div>

### 4) Intégrales de Riemann

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème — intégrales de Riemann</span>

1) $\int_a^{+\infty} \dfrac{dx}{x^\alpha}$ converge ssi $\alpha > 1$ ;

2) pour $a < b$, $\int_a^b \dfrac{dx}{(b-x)^\alpha}$ et $\int_a^b \dfrac{dx}{(x-a)^\alpha}$ convergent ssi $\alpha < 1$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème — comparaison à l'infini</span>

Soit $f : ]a,+\infty[ \to E$ (avec $a > 0$). Alors :

a) s'il existe $\lambda > 1$ tel que $x^\lambda f(x)$ soit bornée sur $]a,+\infty[$, alors $\int_a^{+\infty} f$ converge ;

b) si $f$ est à valeurs dans $\mathbb{R}&#95;+$ et si $x^\lambda f(x) \to +\infty$ quand $x \to +\infty$ (avec $\lambda > 0$), alors $\int_a^{+\infty} f$ diverge.

</div>

### 5) Mise en valeur d'intégrales impropres

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">a) Primitivation</span>

Soit $f : ]a,b[ \to E$ localement intégrable sur $]a,b[$ (avec $-\infty \le a < b \le +\infty$). Si $F$ est une primitive de $f$ sur $]a,b[$, alors $\int_a^b f$ converge ssi la limite de $F(x)$ quand $x \to b^-$ existe, et alors
$$
\int_a^b f = \lim_{x \to b^-} F(x) - F(a) .
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">b) Intégration par parties</span>

Soient $f : ]a,b[ \to \mathbb{R}$ et $g : ]a,b[ \to E$, toutes deux $C^1$. Alors, pour tout $x \in ]a,b[$ :
$$
\int_a^x f'(t)g(t)\,dt = [f(t)g(t)]_a^x - \int_a^x f(t)g'(t)\,dt .
$$
Si 2 des 3 termes ont une limite quand $x \to b$, il en est de même pour le 3ème (prendre des précautions lorsqu'on fait une IPP — dans certains cas, lorsqu'il n'y a pas d'ambiguïté, une IPP « brutale » sur $]a,b[$ est tolérée).

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">c) Changement de variable (intégrale impropre)</span>

Soient $a < b$ et $\alpha < \beta$ dans $\overline{\mathbb{R}}$ ($-\infty \le a < b \le +\infty$, $-\infty \le \alpha < \beta \le +\infty$), $\varphi : ]a,b[ \to ]\alpha,\beta[$ un $C^1$-difféomorphisme, et $f \in \mathscr{C}(]\alpha,\beta[, E)$. Alors :

1) $\int&#95;\alpha^\beta (f \circ \varphi)(x)&#92;&#44;\varphi'(x)&#92;&#44;dx$ et $\int&#95;\alpha^\beta f(u)&#92;&#44;du$ sont de même nature ;

2) en cas de convergence de l'une des deux, on a
$$
\int_\alpha^\beta (f\circ\varphi)(x)\,\varphi'(x)\,dx = \int_\alpha^\beta f(u)\,du .
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1/ Si $\varphi$ est un $C^1$-difféomorphisme de $]a,b[$ sur $]\alpha,\beta[$, la stricte monotonie de $\varphi$ assure que $\varphi(]a,b[) = ]\alpha,\beta[$ : on distingue (1) $\varphi$ croissante, avec $\lim&#95;{a^+}\varphi = \alpha$ ; (2) $\varphi$ décroissante, avec $\lim&#95;{a^+}\varphi = \beta$.
2/ On applique le théorème de changement de variable sur $[x,X] \subset ]a,b[$ : avec $F : t \mapsto \int&#95;\alpha^{\varphi(t)} f(u)&#92;&#44;du$, on a $\int_x^X f = F \circ \varphi(X)$. Alors :
i) si $\int&#95;\alpha^\beta f$ converge, $\lim&#95;{x \to b^-} F(\varphi(x)) = \lim&#95;{t \to \beta^-} F(t) = \int&#95;\alpha^\beta f$ ;
ii) si $\int&#95;\alpha^\beta (f\circ\varphi)\varphi'$ converge, alors pour tout $Y \in ]\alpha,\beta[$, $\int_Y^\beta f = \int&#95;{\varphi^{-1}(Y)}^{b^-} (f\circ\varphi)\varphi'$, d'où le résultat par passage à la limite.

</div>

### 6) Lien entre intégrales impropres et séries

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème 1</span>

Soit $E$ un e.v. normé complet, et $f : ]0,+\infty[ \to E$ localement intégrable sur $]0,+\infty[$. On pose $u_n = \int_n^{n+1} f$. Alors $\int_0^{+\infty} f$ et $\sum u_n$ sont de même nature ; en cas de convergence,
$$
\int_0^{+\infty} f = \sum_{n=0}^{+\infty} u_n .
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration du théorème 1</span>

1/ C'est exact dès que la restriction de $f$ à tout segment de $]0,+\infty[$ est intégrable.
2/ On a, pour $n \in \mathbb{N}$ :
$$
\int_0^n f = \int_0^1 f + \int_1^2 f + \dots + \int_{n-1}^n f,
\qquad
\int_0^n f = \sum_{k=0}^{n-1} u_k .
$$
a) Si $\int_0^{+\infty} f$ converge, alors $\lim&#95;{n \to +\infty} \int_0^n f = \sum&#95;{k=0}^{+\infty} u_k$ converge, et
$$
\int_0^{+\infty} f = \lim_{n \to \infty} \int_0^n f = \sum_{n=0}^{+\infty} u_n .
$$
b) Si $\sum u_n$ converge : pour $x \ge 0$, soit $E(x)$ la partie entière. Alors
$$
\int_0^x f = \int_0^{E(x)} f + \int_{E(x)}^x f = \sum_{k=0}^{E(x)-1} u_k + \int_{E(x)}^x f ,
$$
et
$$
\left\| \int_{E(x)}^x f \right\| \le (x - E(x))\, \|u_{E(x)}\| \le \|u_{E(x)}\| .
$$
Comme $\sum u_n$ converge, $\lim&#95;{n \to \infty} u_n = 0$, donc $\lim&#95;{x \to +\infty} u&#95;{E(x)} = 0$, d'où $\int_0^x f \to \sum u_n$ quand $x \to +\infty$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème 2</span>

Soit $f : ]a,+\infty[ \to E$ localement intégrable sur $]a,+\infty[$. Alors $\int_a^{+\infty} f$ converge ssi, pour toute suite $(a_n)$ de $]a,+\infty[$ telle que $\lim&#95;{n \to \infty} a_n = +\infty$, la série $\sum \int&#95;{a_n}^{a&#95;{n+1}} f$ converge.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1/ CN : c'est le cas car la caractérisation par les suites donne l'existence de la limite. Posons $u_k = \int&#95;{a_k}^{a&#95;{k+1}} f$ ; alors
$$
F(a_n) = \int_a^{a_n} f = \int_a^{a_0} f + \sum_{k=0}^{n-1} u_k .
$$
Si $\int_a^{+\infty} f$ converge, alors $(F(a_n))$ converge, donc a une limite.
2/ CS : si pour toute suite $(a_n)$, $\sum \int&#95;{a_n}^{a&#95;{n+1}} f$ converge, alors $(F(a_n))$ converge pour toute suite $(a_n) \to +\infty$, donc $F$ admet une limite en $+\infty$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème — découpage de l'intervalle de départ</span>

Soit $f : ]a,+\infty[ \to E$ localement intégrable sur $]a,+\infty[$. Pour que $\int_a^{+\infty} f$ converge, il suffit qu'il existe une suite $(a_n)&#95;n$ de $]a,+\infty[$ telle que $\lim&#95;{n \to \infty} a_n = +\infty$ et :

1) $\sum \int&#95;{a_n}^{a&#95;{n+1}} f$ converge ;

2) $\lim&#95;{n \to \infty} \int&#95;{a_n}^{a&#95;{n+1}} &#92;&#124;f&#92;&#124; = 0$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (fin)</span>

Pour $x \ge a_0$, posons
$$
A(x) = \{ n \in \mathbb{N} \mid a_n \le x \} :
$$
$A(x) \ne \varnothing$ (car $a_0 \le x$), $A(x)$ est majoré (car $a_n \to +\infty$), et on pose $\varphi(x) = \max A(x)$. Alors $\varphi$ est croissante, $\lim \varphi = +\infty$ (car $\varphi$ non majorée, d'après la limite monotone), et
$$
\forall x \ge a_0,\quad a_{\varphi(x)} \le x \le a_{\varphi(x)+1} .
$$
Pour $x \to +\infty$ :
$$
\int_{a_0}^x f = \int_{a_0}^{a_{\varphi(x)}} f + \int_{a_{\varphi(x)}}^x f
= \sum_{k=0}^{\varphi(x)-1} \int_{a_k}^{a_{k+1}} f + \int_{a_{\varphi(x)}}^x f ,
$$
d'où, $S$ désignant la somme de la série convergente,
$$
\left\| \int_{a_0}^x f - S \right\|
\le \int_{a_{\varphi(x)}}^{a_{\varphi(x)+1}} \|f\| \xrightarrow[x \to +\infty]{} 0
$$
par la condition 2).

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire 1</span>

Soit $f : ]a,+\infty[ \to \mathbb{R}$ localement intégrable sur $]a,+\infty[$. Pour que $\int_a^{+\infty} f$ converge, il suffit qu'il existe une suite $(a_n)$, avec $a_n > a_0$ et $a_n \to +\infty$, telle que $\sum&#95;{n \ge 0} \int&#95;{a_n}^{a&#95;{n+1}} f$ converge.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

La condition 2 du théorème précédent est remplie : $\int&#95;{a_n}^{a&#95;{n+1}} &#124;f&#124; \to 0$ car c'est le terme général d'une série convergente.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire 2</span>

Soit $f : ]a,+\infty[ \to \mathbb{R}$ localement intégrable et de signe constant sur $]a,+\infty[$. Alors on a la même conclusion que dans le corollaire 1.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

On a les inclusions
$$
\mathscr{C}(]a,b[, E) \subset \mathcal{R}([a,b[, E) \subset \mathcal{R}_{loc}([a,b[, E) .
$$

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème 5 — comparaison série/intégrale</span>

Soit $f : ]a,+\infty[ \to \mathbb{R}$ avec $f \ge 0$. Alors
$$
\sum_{n \ge E(a)+1} f(n) \quad\text{et}\quad \int_a^{+\infty} f
$$
sont de même nature.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) Supposons $\int_a^{+\infty} f$ convergente. En utilisant le théorème 2 avec $a_n = n$, la série $\sum&#95;{n \ge E(a)+1} \int_n^{n+1} f$ converge. Or, $f$ étant positive décroissante, $f(n+1) \le \int_n^{n+1} f$, donc $\sum f(n+1)$ converge par théorème de comparaison directe.
2) Supposons $\sum&#95;{n \ge E(a)+1} f(n)$ convergente. Alors d'après 1), $\int_n^{n+1} f \le f(n)$, donc $\sum \int_n^{n+1} f$ converge. Donc $\int_a^{+\infty} f$ converge, d'après le corollaire 1 et le théorème de comparaison directe.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Application 1 — les séries de Riemann</span>

$\sum \dfrac{1}{n^\alpha}$ converge ssi $\alpha > 1$. En effet, si $\alpha \le 0$, $\dfrac{1}{n^\alpha}$ ne tend pas vers 0 (divergence grossière) ; si $\alpha > 0$, la fonction $f : x \mapsto \dfrac{1}{x^\alpha}$ est positive décroissante, donc $\sum \dfrac{1}{n^\alpha}$ et $\int_1^{+\infty} \dfrac{dx}{x^\alpha}$ sont de même nature.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Application 2 — majoration du reste d'une série convergente</span>

Pour $f \ge 0$ décroissante et $\sum f(n)$ convergente : pour $n \le p$,
$$
\sum_{k=n}^{p} f(k) \le \int_{n-1}^{p} f(x)\,dx \le \sum_{k=n-1}^{p-1} f(k),
$$
d'où, en faisant tendre $p \to +\infty$ : $R_n \le \int_n^{+\infty} f \le R&#95;{n-1}$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Application 3 — intégrale de Riemann</span>

Nature de $\int_2^{+\infty} \dfrac{dx}{x^\alpha \ln x}$ :

- si $\alpha > 1$, avec $\gamma = \frac{1+\alpha}{2}$, on a $x^\gamma \cdot \dfrac{1}{x^\alpha \ln x} = \dfrac{x^{\gamma-\alpha}}{\ln x} \to 0$ (car $\gamma < \alpha$), donc convergence ;

- si $\alpha < 1$, avec $\gamma = \frac{1+\alpha}{2} < 1$, on a $\dfrac{1/(x^\alpha \ln x)}{1/x^\gamma} = \dfrac{x^{\gamma-\alpha}}{\ln x} \to +\infty$ (car $\gamma > \alpha$), donc divergence ;

- si $\alpha = 1$ : $\int_2^{+\infty} \dfrac{dx}{x \ln x} = [\ln(\ln x)]&#95;2^{+\infty} = +\infty$, divergence.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque (écrite en rouge sur le scan)</span>

Un changement de variable dans une intégrale impropre ne change pas la nature de cette intégrale :
$$
\int_0^{+\infty} \frac{dt}{t^p} \text{ converge ssi } p > 1 .
$$

</div>

<span class="trnote" data-type="illisible" data-page="015" data-note="notes en haut de page (fin de la page précédente), partiellement lisibles">$\varphi : [a,b] \to \mathcal{C}([a,b])$ adapté aux difféq ; $\varphi : \mathcal{C}([a,b]) \to J([a,b])$ ; $C_0, C_1$ ; $J_0, A, C$</span>

### 7) Exemples et corollaires

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple (1) : limite en $+\infty$ d'une fonction uniformément continue intégrable</span>

Soit $f \in \mathcal{C}(\mathbb{R}&#95;+,\mathbb{R})$, uniformément continue sur $\mathbb{R}&#95;+$, et telle que $\int_0^{+\infty} f(x)&#92;&#44;dx$ converge. Alors :

$$
\lim_{x\to+\infty} f(x) = 0
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Comme $\int_0^{+\infty} f$ converge, elle vérifie le critère de Cauchy, et comme $f$ est uniformément continue :

$$
\forall \varepsilon>0,\ \exists A>0,\ \forall x\ge A,\quad \left|\int_x^{+\infty} f(t)\,dt\right|\le \varepsilon
$$

$$
\forall \varepsilon>0,\ \exists \alpha>0,\ \forall (x,t)\in\mathbb{R}_+^2,\ |x-t|\le\alpha \Rightarrow |f(x)-f(t)|\le\varepsilon
$$

Alors, pour $x\ge A$ :

$$
|\alpha f(x)|=\left|\int_x^{x+\alpha} f(x)\,dt\right|\le \int_x^{x+\alpha}|f(x)-f(t)|\,dt+\left|\int_x^{x+\alpha} f(t)\,dt\right|\le \alpha\varepsilon+\varepsilon
$$

d'où, quitte à renommer $\varepsilon$, $&#124;f(x)&#124;\le 2\varepsilon$ pour $x\ge A$, c'est-à-dire $\lim&#95;{+\infty} f = 0$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple (2) : étude d'une intégrale impropre</span>

On étudie la convergence de l'intégrale (intégrande <span class="trnote" data-type="inferé" data-page="015" data-note="intégrande lu 1/(1+x^α sin^α x)">inféré</span>) :

$$
\int_0^{+\infty} \frac{dx}{1+x^{\alpha}\sin^{\alpha} x},\qquad \alpha\ge 0
$$

On pose $f(x)=\dfrac{1}{1+x^{\alpha}\sin^{\alpha}x}$ et on étudie $\sum_k \int&#95;{k\pi}^{(k+1)\pi} f(x)&#92;&#44;dx$. Sur $[k\pi,(k+1)\pi]$, par parité/périodicité de $\sin$ :

$$
2\int_0^{\pi/2}\frac{(k\pi)^{\alpha}\,dx}{1+((k+1)\pi)^{\alpha}\sin^{\alpha}x}\ \le\ \int_{k\pi}^{(k+1)\pi} f(x)\,dx\ \le\ 2\int_0^{\pi/2}\frac{((k+1)\pi)^{\alpha}\,dx}{1+(k\pi)^{\alpha}\sin^{\alpha}x}
$$

On pose $I&#95;\alpha=\int_0^{\pi/2}\frac{dx}{1+\lambda\sin^{\alpha}x}$ et $\omega(x)=\frac{dx}{1+x\sin^{\alpha}x}$ (vérifier $\omega(x+\pi)=\omega(x)$) ; par le changement $t=\tan x$ :

$$
I=\int_0^{+\infty}\frac{du}{1+u^{\alpha}}
$$

<span class="trnote" data-type="illisible" data-page="015" data-note="détail du calcul peu lisible">comparaison de $\int&#95;{k\pi}^{(k+1)\pi} f$ avec $I&#95;\alpha$ à $((k+1)\pi)^{\alpha/2}$ près, puis conclusion : convergence de $\int_0^{+\infty} f$ pour $\alpha>4$, divergence pour $\alpha\le 4$ ; $f$ n'a pas de limite en $+\infty$ mais $f(k\pi)=\frac{1}{1+(k\pi)^{\alpha}\cdot 0}=1$</span>

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple (3) : intégrale de Fresnel</span>

$$
I=\int_0^{+\infty}\sin(x^2)\,dx
$$

$f(x)=\sin(x^2)$ n'a pas de limite en $+\infty$ : avec $x_n=\sqrt{2n\pi+\pi/2}$, on a $f(x_n)=1$.

Par $x^2=u$ : $I=\int_0^{+\infty}\frac{\sin u}{2\sqrt{u}}&#92;&#44;du$. Étude de $\int_0^x \frac{\sin u}{\sqrt u}&#92;&#44;du$ (intégration par parties) :

$$
\int_0^x \frac{\sin u}{\sqrt u}\,du=\left[\frac{1-\cos u}{\sqrt u}\right]_0^x+\int_0^x \frac{1-\cos u}{2u^{3/2}}\,du
$$

$$
\lim_{x\to+\infty}\frac{1-\cos x}{\sqrt x}=0,\qquad \left|\frac{1-\cos u}{u^{3/2}}\right|\le \frac{2}{u^{3/2}}\ \text{(intégrable en }+\infty\text{), et en }0,\ 1-\cos u\sim u^2/2
$$

donc $\int_0^{+\infty}\frac{1-\cos u}{u^{3/2}}&#92;&#44;du$ converge et $I$ converge.

<span class="trnote" data-type="illisible" data-page="015" data-note="ligne peu lisible">$I=\int_0^{+\infty}\sin(x^2)&#92;&#44;dx = \dots$ (valeur exacte non notée ici)</span>

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple (4) : intégrale de Dirichlet</span>

$\int_0^{+\infty}\frac{\sin x}{x}&#92;&#44;dx$ converge, mais $\int_0^{+\infty}\frac{&#124;\sin x&#124;}{x}&#92;&#44;dx=+\infty$ (convergence non absolue). En effet :

$$
\int_1^x \frac{\sin^2 t}{t}\,dt=\frac12\ln x-\frac12\int_1^x \frac{\cos 2t}{t}\,dt,\qquad \left|\int_1^x\frac{\cos 2t}{t}\,dt\right|\le \frac{2}{x}+2\int_1^x\frac{dt}{t^2}=O(1)
$$

(2 intégrations par parties), d'où $\int_1^{+\infty}\frac{\sin^2 t}{t}&#92;&#44;dt=+\infty$, et comme $\frac{&#124;\sin x&#124;}{x}\ge \frac{\sin^2 x}{x}$, $\int_0^{+\infty}\frac{&#124;\sin x&#124;}{x}&#92;&#44;dx=+\infty$.

</div>

<div class="bloc contre-exemple" markdown="1">
<span class="bloc-titre">Contre-exemple</span>

Pour $f(x)=\frac{\sin x}{\sqrt x}$ et $g(x)=\frac{\sin x}{\sqrt x}+\frac{\sin^2 x}{x}$ : $\int_0^{+\infty} f(x)&#92;&#44;dx$ converge, mais $\int_0^{+\infty} g(x)&#92;&#44;dx$ diverge (<span class="trnote" data-type="incertain" data-page="015" data-note="formulation exacte peu lisible">« n'est pas semi-convergente »</span>).

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (comparaison série / intégrale)</span>

Soit $f:[0,+\infty[\to\mathbb{R}&#95;+$ continue décroissante. On pose, pour tout $n\ge 0$, $u_n=f(n)$ et

$$
\Delta_n=\sum_{k=0}^{n}u_k-\int_0^{n+1}f(t)\,dt
$$

Alors :

1) $(\Delta_n)&#95;{n\ge 0}$ est une suite décroissante ;
2) la série $\sum u_n$ et l'intégrale $\int_0^{+\infty} f(t)&#92;&#44;dt$ sont de même nature.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Pour $x\in[n,n+1]$ : $f(n+1)\le \int_n^{n+1} f(t)&#92;&#44;dt \le f(n)$, donc

$$
\Delta_{n+1}-\Delta_n=u_{n+1}-\int_n^{n+1}f(t)\,dt=f(n+1)-\int_n^{n+1}f\le 0
$$

: $(\Delta_n)$ est décroissante (et minorée par $0$). Si $\sum u_k$ converge, on en déduit que $\int_0^{+\infty} f$ converge, d'où

$$
\sum_{k=0}^{n}u_k=\int_0^{n}f(t)\,dt+\Delta_n+o(1)=\int_0^n f+o\!\left(\int_0^n f\right)
$$

puisque $0\le \int_n^{n+1}f\le f(n)$ et $\sum f(n)$ converge. Donc $\sum&#95;{k=0}^{n}u_k\sim\int_0^n f$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Extension naturelle</span>

$f:[a,+\infty[\to\mathbb{R}&#95;+$ décroissante ; en posant $u_n=f(n)$ pour $n\ge E(a)+1$, on a, lorsque $\sum u_n$ converge (ou diverge) :

$$
\sum_{k=E(a)+1}^{n}u_k\ \sim\ \int_a^n f(t)\,dt
$$

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Applications naturelles</span>

(1) $f(x)=\frac1x$ sur $[1,+\infty[$ : $\displaystyle\sum&#95;{k=1}^{n}\frac1k\sim\int_1^n\frac{dx}{x}=\ln n$.

(2) $f(x)=\frac{1}{x^{\alpha}}$ avec $\alpha<1$ : $\displaystyle\sum&#95;{k=1}^{n}\frac{1}{k^{\alpha}}\sim\int_1^n\frac{dx}{x^{\alpha}}\sim\frac{n^{1-\alpha}}{1-\alpha}$.

</div>

## X. Intégrales dépendant d'un paramètre


<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

« ou fonction définie par une intégrale ».

</div>

### 1) Position du problème

Données :

- $(a,b)\in\mathbb{R}^2$, $a\le b$ ;
- $A\subset G$ ensemble (en général en dimension finie) ;
- $E$ espace vectoriel normé complet ;
- $f:[a,b]\times A\to E$, $(x,\alpha)\mapsto f(x,\alpha)$.

On suppose que, pour tout $\alpha\in A$, $x\mapsto f(x,\alpha)$ est intégrable sur $[a,b]$.

On introduit alors $F:A\to E$, $\alpha\mapsto\int_a^b f(x,\alpha)&#92;&#44;dx$.

$\int_a^b f(x,\alpha)&#92;&#44;dx$ est une intégrale dépendant du paramètre $\alpha\in A$ ; $F$ est une fonction définie par une intégrale. On étudie les propriétés analytiques de $F$.

### 2) Théorème de continuité

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème de continuité</span>

$A\subset G$ avec $\dim G$ finie ; $f:[a,b]\times A\to E$, $(x,\alpha)\mapsto f(x,\alpha)$ continue. Alors :

$$
F:A\to E,\quad \alpha\mapsto \int_a^b f(x,\alpha)\,dx \ \text{est continue sur } A
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $\alpha_0\in A$ ; montrons que $F$ est continue en $\alpha_0$ (la continuité est un concept local). Soit $\rho>0$ tel que $B(\alpha_0,\rho)\subset A$ et posons $K=\overline{B}(\alpha_0,\rho/2)$ compact. Alors $f$ est continue sur le compact $[a,b]\times K$, d'où (Heine) l'uniforme continuité :

$$
\forall\varepsilon>0,\ \exists\eta>0,\ \|(x,\alpha)-(x',\alpha')\|\le\eta \Rightarrow \|f(x,\alpha)-f(x',\alpha')\|\le\varepsilon
$$

(règle : norme produit $&#92;&#124;(x,\alpha)&#92;&#124;=&#92;&#124;x&#92;&#124;+&#92;&#124;\alpha&#92;&#124;$). D'où $\forall\varepsilon>0,\ \exists\gamma>0,\ &#124;\alpha-\alpha_0&#124;\le\gamma \Rightarrow \forall x\in[a,b],\ &#92;&#124;f(x,\alpha)-f(x,\alpha_0)&#92;&#124;\le\varepsilon$.

</div>

(suite de la démonstration) Pour $&#92;&#124;\alpha-\alpha_0&#92;&#124;\le\gamma$ :

$$
\|F(\alpha)-F(\alpha_0)\|=\left\|\int_a^b \bigl(f(x,\alpha)-f(x,\alpha_0)\bigr)\,dx\right\|\le \varepsilon(b-a)
$$

donc $F$ est continue en $\alpha_0$.

### 3) Théorème de dérivabilité

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème de dérivabilité</span>

$A=i$ intervalle de $\mathbb{R}$ ; $f:[a,b]\times i\to E$, $(x,\alpha)\mapsto f(x,\alpha)$. On suppose :

1) $f$ est continue sur $[a,b]\times i$ ;
2) $\frac{\partial f}{\partial\alpha}$ existe sur $[a,b]\times i$ et est continue sur $[a,b]\times i$.

Alors $F:i\to E$, $\alpha\mapsto\int_a^b f(x,\alpha)&#92;&#44;dx$ est dérivable sur $i$ et :

$$
\forall\alpha\in i,\qquad F'(\alpha)=\int_a^b \frac{\partial f}{\partial\alpha}(x,\alpha)\,dx
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

On dit que « l'on peut dériver sous le signe somme » (sous le signe $\int$).

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $\alpha_0\in i$ (la dérivabilité est un concept local). Le taux d'accroissement s'écrit, par les accroissements finis :

$$
\frac{F(\alpha)-F(\alpha_0)}{\alpha-\alpha_0}=\int_a^b \frac{f(x,\alpha)-f(x,\alpha_0)}{\alpha-\alpha_0}\,dx
$$

Posons $\varphi(\alpha)=f(x,\alpha)-(\alpha-\alpha_0)\frac{\partial f}{\partial\alpha}(x,\alpha_0)$ ; par l'inégalité des accroissements finis, pour $&#124;\alpha-\alpha_0&#124;\le\gamma$ :

$$
\|\varphi(\alpha)-\varphi(\alpha_0)\|\le |\alpha-\alpha_0|\,\varepsilon
$$

(l'uniforme continuité de $\frac{\partial f}{\partial\alpha}$ sur $[a,b]\times K$ donne $\forall\varepsilon>0,\ \exists\gamma>0,\ &#124;\alpha-\alpha'&#124;\le\gamma\Rightarrow&#92;&#124;\frac{\partial f}{\partial\alpha}(x,\alpha)-\frac{\partial f}{\partial\alpha}(x,\alpha')&#92;&#124;\le\varepsilon$). D'où :

$$
\left\|\frac{F(\alpha)-F(\alpha_0)}{\alpha-\alpha_0}-\int_a^b \frac{\partial f}{\partial\alpha}(x,\alpha_0)\,dx\right\|\le \varepsilon(b-a)
$$

</div>

### 4) Théorème de Fubini

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème de Fubini</span>

$i=[c,d]$ ; $f:[a,b]\times[c,d]\to E$, $(x,\alpha)\mapsto f(x,\alpha)$ continue. Alors :

$$
\int_a^b\left(\int_c^d f(x,\alpha)\,d\alpha\right)dx=\int_c^d\left(\int_a^b f(x,\alpha)\,dx\right)d\alpha
$$

Cette intégrale s'appelle intégrale double de $f$ sur le pavé $[a,b]\times[c,d]$, notée :

$$
\iint_{[a,b]\times[c,d]} f(x,\alpha)\,dx\,d\alpha
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

« Banalisation » d'une extrémité du segment. On pose :

$$
I_1:t\mapsto\int_a^t\left(\int_c^d f(x,\alpha)\,d\alpha\right)dx,\qquad I_2:t\mapsto\int_c^d\left(\int_a^t f(x,\alpha)\,dx\right)d\alpha
$$

Montrons $I_1$ et $I_2$ dérivables, avec $I_1(a)=I_2(a)$ et $I_1'=I_2'$ (alors $I_1(b)=I_2(b)$).

(1) Étude de $I_1$ : $g(x)=\int_c^d f(x,\alpha)&#92;&#44;d\alpha$ est continue en $x$ (théorème de continuité, intégrale dépendant d'un paramètre) ; donc $t\mapsto\int_a^t g$ est dérivable et $I_1'(t)=g(t)=\int_c^d f(t,\alpha)&#92;&#44;d\alpha$, $I_1(a)=0$.

(2) Étude de $I_2$ : on introduit $\Phi(t,\alpha)=\int_a^t f(x,\alpha)&#92;&#44;dx$ ; montrons 1/ $\Phi$ continue sur $(t,\alpha)$, 2/ $\frac{\partial\Phi}{\partial t}$ existe et est continue :

$$
\Phi(t,\alpha)-\Phi(t_0,\alpha_0)=\int_{t_0}^t f(x,\alpha)\,dx+\int_a^{t_0}\bigl(f(x,\alpha)-f(x,\alpha_0)\bigr)\,dx
$$

$$
\|\Phi(t,\alpha)-\Phi(t_0,\alpha_0)\|\le M|t-t_0|+\int_a^b\|f(x,\alpha)-f(x,\alpha_0)\|\,dx\to 0
$$

($M=\sup&#95;{x\in[a,b]}&#92;&#124;f(x,\alpha_0)&#92;&#124;+1$, $f$ continue sur un compact).

</div>

(suite) 2/ pour tout $\alpha$, $t\mapsto\int_a^t f(x,\alpha)&#92;&#44;dx$ est dérivable et $\frac{\partial\Phi}{\partial t}(t,\alpha)=f(t,\alpha)$ ; par le théorème de dérivabilité des intégrales dépendant d'un paramètre, $I_2'(t)=\int_c^d f(t,\alpha)&#92;&#44;d\alpha=I_1'(t)$, avec $I_2(a)=0$. Donc $I_1=I_2$.

### 5) Applications, exemples d'illustration

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple (1) : calcul de $\int_0^{+\infty} e^{-u^2}&#92;&#44;du$ (intégrale de Gauss)</span>

On pose $F(x)=\int_0^1 \frac{e^{-x^2(1+t^2)}}{1+t^2}&#92;&#44;dt$. Montrons $F$ dérivable sur $\mathbb{R}$ et en déduire la valeur de l'intégrale de Gauss.

$f(x,t)=\frac{e^{-x^2(1+t^2)}}{1+t^2}$ est continue en $(x,t)$, et $\frac{\partial f}{\partial x}(x,t)=-2x&#92;&#44;e^{-x^2(1+t^2)}$ est continue en $(x,t)$. Par le théorème de dérivabilité :

$$
F'(x)=-2x\int_0^1 e^{-x^2(1+t^2)}\,dt=-2x\,e^{-x^2}\int_0^1 e^{-x^2t^2}\,dt
$$

Pour $x\ne 0$, par $u=xt$ : $F'(x)=-2e^{-x^2}\int_0^x e^{-u^2}&#92;&#44;du$. Avec $\varphi(x)=\int_0^x e^{-u^2}&#92;&#44;du$ : $F'(x)=-2\varphi(x)\varphi'(x)$, donc il existe $C\in\mathbb{R}$ telle que $\forall x\in\mathbb{R}$, $F(x)+\varphi(x)^2=C$.

Or $C=F(0)+\varphi(0)^2=\int_0^1\frac{dt}{1+t^2}=\frac{\pi}{4}$, et $0\le F(x)\le e^{-x^2}\frac{\pi}{4}\to 0$ en $+\infty$. Donc, à la limite en $+\infty$ :

$$
\left(\int_0^{+\infty} e^{-u^2}\,du\right)^2=\frac{\pi}{4},\qquad \int_0^{+\infty} e^{-u^2}\,du=\frac{\sqrt{\pi}}{2}
$$

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple (2) : limite de moyennes</span>

$f\in\mathcal{C}([0,1],\mathbb{R}&#95;+^&#42;)$. Posons $g(\alpha,x)=f(x)^{\alpha}=e^{\alpha\ln f(x)}$, continue sur $\mathbb{R}&#95;+^&#42;\times[0,1]$. Donc $F(\alpha)=\int_0^1 f(x)^{\alpha}&#92;&#44;dx$ est dérivable et $F'(\alpha)=\int_0^1 \ln f(x)&#92;&#44;f(x)^{\alpha}&#92;&#44;dx$. Alors :

$$
\left(\int_0^1 f(x)^{\alpha}\,dx\right)^{1/\alpha}=e^{\frac{\ln F(\alpha)}{\alpha}}=e^{\frac{\ln F(\alpha)-\ln F(0)}{\alpha}}\xrightarrow[\alpha\to 0]{}\ e^{F'(0)/F(0)}
$$

avec $F(0)=1$, d'où :

$$
\lim_{\alpha\to 0}\left(\int_0^1 f(x)^{\alpha}\,dx\right)^{1/\alpha}=\exp\left(\int_0^1 \ln f(x)\,dx\right)
$$

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple (3) : développement limité de $f(x)/x$ en $0$</span>

$f\in\mathcal{C}(]0,1[,\mathbb{R})$ avec $f(0)=0$ ; pour tout $k\in\llbracket 0,n\rrbracket$, $\lim&#95;{x\to 0}\left(\frac{f(x)}{x}\right)^{(k)}$ existe. Alors, par récurrence :

$$
f(x)=\int_0^x f'(t)\,dt,\quad t=xu \Rightarrow \frac{f(x)}{x}=\int_0^1 f'(ux)\,du
$$

$$
\pi(k):\quad \left(\frac{f(x)}{x}\right)^{(k)}=\int_0^1 u^k f^{(k+1)}(ux)\,du
$$

et à la limite $x\to 0$ :

$$
\lim_{x\to 0}\left(\frac{f(x)}{x}\right)^{(k)}=f^{(k+1)}(0)\int_0^1 u^k\,du=\frac{f^{(k+1)}(0)}{k+1}
$$

En particulier $\lim&#95;{x\to 0}\left(\frac{f(x)}{x}\right)^{(n)}=\frac{f^{(n+1)}(0)}{n+1}$.

</div>

### 6) Intégrales impropres dépendant d'un paramètre

$-\infty\le a<b\le+\infty$ ; $A\subset G$ avec $\dim G$ finie ; $f:\ ]a,b[\times A\to E$ (evn complet), $(x,\alpha)\mapsto f(x,\alpha)$. On suppose que pour tout $\alpha\in A$, $\int_a^b f(x,\alpha)&#92;&#44;dx$ converge. On se pose les 3 questions : $F:A\to E$, $\alpha\mapsto\int_a^b f(x,\alpha)&#92;&#44;dx$ ; à savoir : $F$ continue ? $F$ dérivable (pour $A=i$) ?

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème de continuité (intégrale impropre)</span>

$f:\ ]a,b[\times A\to E$, $(x,\alpha)\mapsto f(x,\alpha)$, continue par couple de morceaux sur $]a,b[\times A$. On suppose $\forall\alpha\in A$, $\int_a^b f(x,\alpha)&#92;&#44;dx$ converge. Soit $(u_n)&#95;{n\ge 0}$ une suite à valeurs dans $]a,b[$ telle que $u_n\to b$, et $F_n(\alpha)=\int_a^{u_n} f(x,\alpha)&#92;&#44;dx$. Si $(F_n)&#95;{n\ge 0}$ converge uniformément sur $A$ (ou sur tout compact de $A$), alors :

$$
F\in\mathcal{C}(A,E)
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

On a $F_n\in\mathcal{C}(A,E)$ (théorème de continuité sur $[a,u_n]\times A$). 1) $(F_n)$ converge simplement vers $F$ où $F(\alpha)=\int_a^b f(x,\alpha)&#92;&#44;dx$ : en effet, $\int_a^b f(x,\alpha)&#92;&#44;dx$ converge donc $\lim&#95;{n\to\infty}\int_a^{u_n} f(x,\alpha)&#92;&#44;dx=\int_a^b f(x,\alpha)&#92;&#44;dx$. 2) Si $(F_n)$ converge uniformément vers $F$, alors $F$ est limite uniforme de fonctions continues sur $A$, donc $F\in\mathcal{C}(A,E)$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque pratique</span>

Pratique : $f:\ ]a,b[\times A\to E$, $(x,\alpha)\mapsto f(x,\alpha)$ ; on utilise souvent $u_n=n$. Corollaire : si $(F_n)&#95;n$ converge uniformément sur tout compact de $A$, alors idem.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème de dérivabilité (intégrale impropre)</span>

$A=i$ intervalle de $\mathbb{R}$ ; $f:\ ]a,b[\times i\to E$ continue, $\frac{\partial f}{\partial\alpha}$ existe et est continue sur $]a,b[\times i$ ; on suppose que pour tout $\alpha\in i$, $\int_a^b f(x,\alpha)&#92;&#44;dx$ et $\int_a^b \frac{\partial f}{\partial\alpha}(x,\alpha)&#92;&#44;dx$ convergent. Soit $(u_n)&#95;{n\ge0}$ à valeurs dans $]a,b[$ avec $u_n\to b$, et $F_n(\alpha)=\int_a^{u_n} f(x,\alpha)&#92;&#44;dx$. Alors $F_n$ est dérivable et :

$$
F_n'(\alpha)=\int_a^{u_n}\frac{\partial f}{\partial\alpha}(x,\alpha)\,dx
$$

</div>

Si $(F_n')&#95;n$ converge uniformément sur $i$ (ou sur toute partie bornée de $i$), alors $F$ est dérivable sur $i$ et :

$$
\forall\alpha,\qquad F'(\alpha)=\int_a^b \frac{\partial f}{\partial\alpha}(x,\alpha)\,dx
$$

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Lemme : $(f_n)&#95;{n\ge0}$ suite de $i\to E$ ($E$ complet) telle que 1/ $\forall n$, $f_n\in\mathcal{C}^1(i,E)$ ; 2) $(f_n')&#95;n$ converge uniformément vers $\varphi$ sur toute partie bornée de $i$ ; 3) $(f_n)&#95;n$ converge simplement sur $i$. Alors $(f_n)$ converge uniformément sur toute partie bornée vers $S$, $S'=\varphi$.

Application : $F_n'(\alpha)=\int_a^{u_n}\frac{\partial f}{\partial\alpha}(x,\alpha)&#92;&#44;dx$ ; comme $\int_a^b\frac{\partial f}{\partial\alpha}(x,\alpha)&#92;&#44;dx$ converge, $\lim&#95;{n\to\infty}\int_a^{u_n}\frac{\partial f}{\partial\alpha}(x,\alpha)&#92;&#44;dx=\int_a^b\frac{\partial f}{\partial\alpha}(x,\alpha)&#92;&#44;dx=\varphi(\alpha)$ ; $(F_n)$ converge simplement vers $F(\alpha)=\int_a^b f(x,\alpha)&#92;&#44;dx$, donc $F$ est dérivable et $F'=\varphi$.

</div>

### 7) Complément : théorème des intégrales dépendant d'un paramètre à bornes variables

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Lemme</span>

$f:[a,b]\times A\to E$ continue, $(x,\alpha)\mapsto f(x,\alpha)$. Alors :

$$
\Phi:[a,b]\times[a,b]\times A\to E,\quad (u,v,\alpha)\mapsto \int_u^v f(x,\alpha)\,dx
$$

est continue (continue en les 3 variables).

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $(u_0,v_0,\alpha_0)\in[a,b]^2\times A$ :

$$
\Phi(u,v,\alpha)-\Phi(u_0,v_0,\alpha_0)=\int_u^{u_0}f(x,\alpha)\,dx-\int_v^{v_0}f(x,\alpha)\,dx=\int_u^{u_0}\bigl(f(x,\alpha)-f(x,\alpha_0)\bigr)dx+\int_u^{u_0}f(x,\alpha_0)\,dx+\int_{v_0}^{v}f(x,\alpha_0)\,dx
$$

Avec $M=\sup&#95;{a\le x\le b}&#92;&#124;f(x,\alpha_0)&#92;&#124;+1$ ($f$ continue sur un compact) :

$$
\|\Phi(u,v,\alpha)-\Phi(u_0,v_0,\alpha_0)\|\le M(|u-u_0|+|v-v_0|)+\int_a^b\|f(x,\alpha)-f(x,\alpha_0)\|\,dx
$$

$$
\forall\varepsilon>0,\ \exists\gamma>0,\ |u-u_0|<\gamma,\ |v-v_0|<\gamma,\ \|\alpha-\alpha_0\|<\gamma \Rightarrow \|\Phi(u,v,\alpha)-\Phi(u_0,v_0,\alpha_0)\|\le\varepsilon
$$

</div>

(suite) $K$ voisinage compact de $\alpha_0$ ; $[a,b]\times K$ compact ; $f$ uniformément continue sur $[a,b]\times K$ : $\forall\varepsilon>0,\ \exists\gamma'>0,\ &#124;x-x'&#124;\le\gamma'$ et $&#92;&#124;\alpha-\alpha'&#92;&#124;\le\gamma' \Rightarrow &#92;&#124;f(x,\alpha)-f(x,\alpha')&#92;&#124;\le\frac{\varepsilon}{3(b-a)}$ ; on conclut avec $0<\gamma<\min(\frac{\varepsilon}{3M},\gamma')$.

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Cours (bornes variables)</span>

$f:[a,b]\times A\to E$ continue, $(x,\alpha)\mapsto f(x,\alpha)$ ; $u,v:A\to[a,b]$ continues. Alors :

$$
F:A\to E,\quad \alpha\mapsto \int_{u(\alpha)}^{v(\alpha)} f(x,\alpha)\,dx
$$

est continue.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$A\xrightarrow{\Psi}[a,b]^2\times A$, $\alpha\mapsto(u(\alpha),v(\alpha),\alpha)$ continue ; $\Phi:[a,b]^2\times A\to E$, $(u,v,\alpha)\mapsto\int_u^v f(x,\alpha)&#92;&#44;dx$ continue (lemme) ; $F=\Phi\circ\Psi$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème de dérivabilité à bornes variables (admis)</span>

$A=I$ intervalle de $\mathbb{R}$ ; si $u$ et $v$ sont dérivables sur $I$, alors $F$ est dérivable sur $I$ et :

$$
F'(\alpha)=\int_{u(\alpha)}^{v(\alpha)}\frac{\partial f}{\partial\alpha}(x,\alpha)\,dx+f(v(\alpha),\alpha)\,v'(\alpha)-f(u(\alpha),\alpha)\,u'(\alpha)
$$

</div>

### 8) Un exemple classique

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple (1) : calcul de $\int_0^{+\infty}\frac{\sin t}{t}&#92;&#44;dt$</span>

On pose, pour tout $x\ge 0$ :

$$
F(x)=\int_0^{+\infty} e^{-xt}\,\frac{\sin t}{t}\,dt
$$

1) Montrons que $F$ existe pour $x\ge 0$ ;
2) d'où $F\in\mathcal{B}(\mathbb{R}&#95;+,\mathbb{R})$ (bornée) ;
3) montrons $F\in\mathcal{D}(\mathbb{R}&#95;+^&#42;,\mathbb{R})$ et calculons $F'(x)$ pour $x>0$ ;
4) en déduire $\int_0^{+\infty}\frac{\sin t}{t}&#92;&#44;dt=\frac{\pi}{2}$.

</div>

1/ Si $x=0$ : $&#124;\frac{\sin t}{t}&#124;\le 1$ et $\int_0^{+\infty}\frac{\sin t}{t}&#92;&#44;dt$ converge (critère de Cauchy / intégration par parties) ; si $x>0$ : $&#124;e^{-xt}\frac{\sin t}{t}&#124;\le e^{-xt}$, intégrable. Donc $F:\mathbb{R}&#95;+\to\mathbb{R}$.

2/ $F_n:\mathbb{R}&#95;+\to\mathbb{R}$, $x\mapsto F_n(x)=\int_0^n e^{-xt}\frac{\sin t}{t}&#92;&#44;dt$. Comme $\int_0^{+\infty}e^{-xt}\frac{\sin t}{t}&#92;&#44;dt$ converge, pour toute suite $(u_n)\to+\infty$, $\int_0^{u_n}e^{-xt}\frac{\sin t}{t}&#92;&#44;dt\to\int_0^{+\infty}e^{-xt}\frac{\sin t}{t}&#92;&#44;dt$ : $(F_n)$ converge simplement vers $F$ sur $\mathbb{R}&#95;+$.

$\varphi:[0,n]\times\mathbb{R}&#95;+\to\mathbb{R}$, $(t,x)\mapsto\varphi(t,x)=e^{-xt}\frac{\sin t}{t}$ si $t\ne 0$, $1$ si $t=0$ est continue en les 2 variables (produit de fonctions continues : $t\mapsto\frac{\sin t}{t}$, $(x,t)\mapsto xt$, $(x,t)\mapsto e^{-xt}$ ; en $(0,x)$ : $\lim e^{-xt}=1$, $\lim\frac{\sin t}{t}=1$). Donc, d'après le théorème de continuité, $F_n\in\mathcal{C}(\mathbb{R}&#95;+,\mathbb{R})$.

Montrons que $(F_n)$ converge uniformément vers $F$ sur $\mathbb{R}&#95;+$ : pour $m\ge n$,

$$
|F_m(x)-F_n(x)|=\left|\int_n^m \frac{e^{-xt}}{t}\sin t\,dt\right|\le \frac{2}{n}
$$

(2e formule de la moyenne <span class="trnote" data-type="inferé" data-page="021" data-note="« c'est Osbon/Bonnet »">de Bonnet</span>). Autre méthode, par intégration par parties :

$$
F_m(x)-F_n(x)=\left[-\frac{e^{-xt}\cos t}{t}\right]_n^m+\int_n^m \left(\frac{e^{-xt}}{t}\right)'\cos t\,dt,\qquad |F_m(x)-F_n(x)|\le \frac{2}{n}+\frac{1}{m}+\frac{1}{n}\le \frac{4}{n}
$$

3/ $F\in\mathcal{B}(\mathbb{R}&#95;+,\mathbb{R})$. De plus $\frac{\partial\varphi}{\partial x}(t,x)=-e^{-xt}\sin t$ est continue en les 2 variables ; par le théorème de dérivabilité, $F_n$ est dérivable sur $\mathbb{R}&#95;+^&#42;$ et :

$$
\forall x>0,\quad F_n'(x)=-\int_0^n e^{-xt}\sin t\,dt
$$

Or $\int_0^{+\infty}e^{-xt}\sin t&#92;&#44;dt$ converge pour tout $x\ge 0$, donc $(F_n')&#95;n$ converge simplement vers $\varphi(x)=-\int_0^{+\infty}e^{-xt}\sin t&#92;&#44;dt$ sur $\mathbb{R}&#95;+^&#42;$ ; de plus :

$$
|F_n'(x)-\varphi(x)|=\left|\int_n^{+\infty}e^{-xt}\sin t\,dt\right|\le\int_n^{+\infty}e^{-xt}\,dt=\frac{e^{-nx}}{x}
$$

(Convergence uniforme sur les compacts de $\mathbb{R}&#95;+^&#42;$.) Alors, pour tout $x>0$ fixé, $F$ est dérivable et :

$$
F'(x)=-\int_0^{+\infty}e^{-xt}\sin t\,dt=-\frac{1}{x^2+1}
$$

(par intégration par parties, $\int_0^{+\infty}e^{-xt}\sin t&#92;&#44;dt=\frac{1}{1+x^2}$). Donc $\forall x>0$, $F(x)=-\mathrm{Arctan}&#92;&#44;x+C$. Comme $&#124;F(x)&#124;\le\int_0^{+\infty}e^{-xt}&#92;&#44;dt=\frac1x\to 0$ en $+\infty$, on a $0=-\frac{\pi}{2}+C$, d'où :

$$
\forall x>0,\qquad F(x)=\frac{\pi}{2}-\mathrm{Arctan}\,x
$$

$F:\mathbb{R}&#95;+\to\mathbb{R}$ et $x\mapsto\frac{\pi}{2}-\mathrm{Arctan}&#92;&#44;x$ coïncident sur $\mathbb{R}&#95;+^&#42;$ et sont continues sur $\mathbb{R}&#95;+$, donc :

$$
F(0)=\int_0^{+\infty}\frac{\sin t}{t}\,dt=\frac{\pi}{2}
$$

## XI. Espaces préhilbertiens


### 1) Généralités sur les formes sesquilinéaires hermitiennes

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (semi-linéaire)</span>

$E,F$ deux $\mathbb{C}$-ev. On dit que $f:E\to F$ est semi-linéaire (ou conjugué-linéaire) si :

1) $\forall(a,b)\in E^2$, $f(a+b)=f(a)+f(b)$ ;
2) $\forall(\lambda,a)\in\mathbb{C}\times E$, $f(\lambda a)=\overline{\lambda}&#92;&#44;f(a)$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Lorsque $E$ est un $\mathbb{C}$-ev avec les deux lois $+$ et $\cdot$, on peut considérer sur $E$ les deux lois : (1) $+$ inchangée ; (2) $&#42;$ où $\lambda &#42; x=\overline{\lambda}\cdot x$ ; d'où $(\lambda,x)\mapsto \lambda&#42;x=\overline{\lambda}x$, $\mathbb{C}\times E\to E$. Désormais $(E,+,&#42;)$ est un $\mathbb{C}$-ev, noté en général $\overline{E}$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$f:E\to F$ ($E,F$ $\mathbb{C}$-ev) ; alors $f$ est semi-linéaire de $E$ dans $F$ si et seulement si $f$ est linéaire de $E$ dans $\overline{F}$. D'où toutes les notions associées à la linéarité se transmettent à la semi-linéarité ($\ker f$, etc.).

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (forme sesquilinéaire)</span>

$E$ $\mathbb{C}$-ev ; $f:E\times E\to\mathbb{C}$, $(x,y)\mapsto f(x,y)$. On dit que $f$ est une forme sesquilinéaire sur $E$ si :

1) $f$ est linéaire à droite : $f(x,\lambda y+\mu z)=\lambda f(x,y)+\mu f(x,z)$ ;
2) $f$ est semi-linéaire à gauche : $f(\lambda x+\mu y,z)=\overline{\lambda}f(x,z)+\overline{\mu}f(y,z)$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (forme hermitienne)</span>

$E$ $\mathbb{C}$-ev ; $f$ forme sesquilinéaire sur $E$. On dit que $f$ est hermitienne si :

$$
\forall(x,y)\in E^2,\quad f(x,y)=\overline{f(y,x)}
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$E$ $\mathbb{C}$-ev : $f$ sesquilinéaire $\Leftrightarrow$ $f$ bilinéaire (sur $\overline{E}$) ; $f$ hermitienne $\Leftrightarrow$ $f$ symétrique.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définitions</span>

$E$ $\mathbb{C}$-ev ; $f$ forme bilinéaire sur $E$ ; $f$ forme bilinéaire symétrique si $f(x,y)=f(y,x)$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$f$ hermitienne $\Rightarrow$ $\forall x\in E$, $f(x,x)\in\mathbb{R}$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (forme non dégénérée)</span>

$f$ forme hermitienne sur le $\mathbb{C}$-ev $E$. On dit que $f$ est non dégénérée si l'application $y\mapsto f(y,\cdot)$ de $E$ dans $E^&#42;$ est injective ; sinon $f$ est dite dégénérée.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$\varphi$ semi-linéaire de $E$ vers $E^&#42;$ ; $f$ dégénérée ssi $\ker\varphi\ne&#92;&#123;0&#92;&#125;$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (formes positive, définie positive)</span>

$f$ forme hermitienne sur $E$ :

- forme positive si $\forall x\in E$, $f(x,x)\ge 0$ ;
- forme définie positive si $\forall x\in E\setminus&#92;&#123;0&#92;&#125;$, $f(x,x)>0$ (i.e. $f(x,x)=0\Rightarrow x=0$) ;

de même forme négative et définie négative.

$\mathcal{H}(E)=$ ensemble des formes hermitiennes définies positives sur $E$ ; c'est un $\mathbb{R}$-ev.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété (reconstruction sur la diagonale — polarisation)</span>

i) Cas particulier $E=\mathbb{R}$-ev :

$$
f(x+y,x+y)=f(x,x)+2f(x,y)+f(y,y),\quad f(x-y,x-y)=f(x,x)-2f(x,y)+f(y,y)
$$

$$
\text{i.e.}\quad f(x,y)=\frac14\bigl(f(x+y,x+y)-f(x-y,x-y)\bigr)
$$

ii) Cas $E$ $\mathbb{C}$-ev, $f$ hermitienne :

$$
f(x+y,x+y)=f(x,x)+2\,\mathrm{Re}\,f(x,y)+f(y,y)
$$

$$
f(x+iy,x+iy)=f(x,x)-2\,\mathrm{Im}\,f(x,y)+f(y,y)
$$

$$
4f(x,y)=\bigl[f(x+y,x+y)-f(x-y,x-y)\bigr]+i\bigl[f(x-iy,x-iy)-f(x+iy,x+iy)\bigr]
$$

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Inégalité de Cauchy-Schwarz</span>

$E$ $\mathbb{C}$-ev ; $f$ forme hermitienne positive sur $E$. Alors :

$$
\forall(x,y)\in E^2,\qquad |f(x,y)|^2\le f(x,x)\,f(y,y)
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1/ Si $f(x,y)=0$, c'est ok. 2/ Si $f(x,y)\ne 0$ : $\forall\lambda\in\mathbb{C}$, $f(x+\lambda y,x+\lambda y)\ge 0$, soit :

$$
f(x+\lambda y,x+\lambda y)=f(x,x)+2\,\mathrm{Re}(\overline{\lambda}f(x,y))+|\lambda|^2f(y,y)\ge 0
$$

On se ramène à un trinôme à coefficients réels : $\lambda=\alpha\frac{f(x,y)}{f(y,y)}$ avec $\alpha\in\mathbb{R}$ ; le trinôme $f(x,x)+2\alpha&#124;f(x,y)&#124;+\alpha^2f(y,y)\ge 0$ pour tout $\alpha\in\mathbb{R}$ a son discriminant $\Delta=4&#124;f(x,y)&#124;^2-4f(x,x)f(y,y)\le 0$ (si $f(y,y)=0$, l'inégalité donne $&#124;f(x,y)&#124;=0$, absurde).

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire</span>

Lorsque $f$ est hermitienne définie positive, on a égalité dans Cauchy-Schwarz si et seulement si $x$ et $y$ sont colinéaires.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Supposons $x\ne 0$, $y\ne 0$, $f(x,x)>0$, $f(y,y)>0$ ; le trinôme ci-dessus a une racine double $\lambda_0=-\frac{f(x,y)}{f(y,y)}$ ; l'égalité de Cauchy-Schwarz équivaut à $f(x+\lambda_0 y,x+\lambda_0 y)=0$, soit $x=-\lambda_0 y$ (immédiat).

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire 2</span>

$f$ forme hermitienne positive sur $E$ ; posons $A=&#92;&#123;x\mid f(x,x)=0&#92;&#125;$ et $B=&#92;&#123;x\in E\mid \forall y\in E,\ f(x,y)=0&#92;&#125;$. Alors $A=B$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$B\subset A$ est clair ; réciproquement, si $f(x,x)=0$, l'inégalité de Cauchy-Schwarz donne $\forall y$, $&#124;f(x,y)&#124;^2\le 0$, donc $x\in B$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ $\mathbb{C}$-ev ; $f$ forme hermitienne positive sur $E$ : $f$ est non dégénérée si et seulement si $f$ est définie positive.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Si $f(x,x)=0$, alors $\forall y\in E$, $f(x,y)=0$ (Cauchy-Schwarz), donc $x\in\ker\varphi$ où $\varphi:y\mapsto f(y,\cdot)$ ; ainsi $f$ non dégénérée ($\ker\varphi=&#92;&#123;0&#92;&#125;$) entraîne $x=0$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (espace préhilbertien)</span>

$E$ est préhilbertien (complexe, resp. réel) si :

1) $E$ est un $\mathbb{C}$-ev (resp. $\mathbb{R}$-ev) ;
2) $E$ est muni d'une forme hermitienne (resp. bilinéaire) définie positive.

On dit que cette forme est un produit scalaire (PS). De même, un espace hermitien $E$ est un $\mathbb{C}$-ev muni d'une forme hermitienne définie positive.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Quelques exemples d'espaces préhilbertiens (réels ou complexes)</span>

Notations usuelles d'un PS (hermitien) : $\langle f&#92;&#44;&#124;&#92;&#44;g\rangle$, $\langle x&#92;&#44;&#124;&#92;&#44;y\rangle$, $(x&#92;&#44;&#124;&#92;&#44;y)$.

- $E=\mathcal{C}([a,b],\mathbb{C})$ : $\langle f&#92;&#44;&#124;&#92;&#44;g\rangle=\int_a^b \overline{f}&#92;&#44;g$
- $E=\mathcal{C}([a,b],\mathbb{R})$ : $\langle f&#92;&#44;&#124;&#92;&#44;g\rangle=\int_a^b f g$
- $E=\mathcal{M}&#95;n(\mathbb{C})$ : $\langle A&#92;&#44;&#124;&#92;&#44;B\rangle=\mathrm{tr}({}^t\overline{A}&#92;&#44;B)$
- $E=\mathcal{M}&#95;n(\mathbb{R})$ : $\langle A&#92;&#44;&#124;&#92;&#44;B\rangle=\mathrm{tr}({}^tA&#92;&#44;B)$
- $E=\mathbb{C}^n$ : $(x&#92;&#44;&#124;&#92;&#44;y)=\sum&#95;{k=1}^{n}\overline{x_k}&#92;&#44;y_k$ (PS hermitien canonique)
- $E=\mathbb{R}^n$ : $(x&#92;&#44;&#124;&#92;&#44;y)=\sum&#95;{k=1}^{n}x_k y_k$
- $E=\ell^2=&#92;&#123;(u_n)\in\mathbb{C}^{\mathbb{N}} \mid \sum&#95;{n=0}^{+\infty}&#124;u_n&#124;^2<+\infty&#92;&#125;$ : $(u&#92;&#44;&#124;&#92;&#44;v)=\sum&#95;{k=0}^{+\infty}\overline{u_k}&#92;&#44;v_k$

</div>

<div class="bloc contre-exemple" markdown="1">
<span class="bloc-titre">Contre-exemple (vérification pour $\ell^2$)</span>

$\forall(a,b)\in\mathbb{R}^2$, $2&#124;ab&#124;\le &#124;a&#124;^2+&#124;b&#124;^2$ ; donc $&#124;\overline{u_k}v_k&#124;\le \frac12(&#124;u_k&#124;^2+&#124;v_k&#124;^2)$ et par sommation $\ell^2$ est un sev de $\mathbb{C}^{\mathbb{N}}$ ; de plus :

$$
|u_k+v_k|^2\le (|u_k|+|v_k|)^2=|u_k|^2+|v_k|^2+2\,\mathrm{Re}(u_k\overline{v_k})
$$

$$
\sum_k u_k\overline{v_k}\le \|u\|\,\|v\|\le \frac12(\|u\|^2+\|v\|^2)
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ $\mathbb{C}$-ev ; $f$ forme hermitienne définie positive sur $E$. Alors :

$$
\|\cdot\|:E\to\mathbb{R},\quad x\mapsto \sqrt{f(x,x)}
$$

est une norme sur $E$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\sqrt{f(\lambda x,\lambda x)}=&#124;\lambda&#124;\sqrt{f(x,x)}$ ; et, par Cauchy-Schwarz :

$$
f(x+y,x+y)=f(x,x)+2\,\mathrm{Re}\,f(x,y)+f(y,y)\le f(x,x)+2\sqrt{f(x,x)}\sqrt{f(y,y)}+f(y,y)=\bigl(\sqrt{f(x,x)}+\sqrt{f(y,y)}\bigr)^2\to \text{ok}
$$

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (espace de Hilbert)</span>

On appelle espace de Hilbert tout espace préhilbertien complet pour la norme déduite du PS (i.e. $\mathbb{P}^2$, $\ell^2$).

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (vecteurs orthogonaux)</span>

$E$ préhilbertien (réel ou complexe). On dit que 2 vecteurs $x$ et $y$ sont orthogonaux si $\langle x&#92;&#44;&#124;&#92;&#44;y\rangle=0$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (orthogonal d'une partie)</span>

$E$ préhilbertien ; $A\subset E$ ;

$$
A^{\perp}=\{x\in E \mid \forall y\in A,\ \langle x\,|\,y\rangle=0\}
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ préhilbertien :

1) $\forall A\subset E$, $A^{\perp}$ est un sev de $E$ ;
2) $A^{\perp}=(\mathrm{Vect}&#92;&#44;A)^{\perp}$ ;
3) $A\subset B\Rightarrow B^{\perp}\subset A^{\perp}$ ;
4) $A\subset A^{\perp\perp}$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème de Pythagore</span>

1) $E$ préhilbertien réel ; $(x,y)\in E^2$ : $x\perp y \Leftrightarrow &#92;&#124;x+y&#92;&#124;^2=&#92;&#124;x&#92;&#124;^2+&#92;&#124;y&#92;&#124;^2$.
2) $E$ préhilbertien complexe ; $(x,y)\in E^2$ : $x\perp y \Leftrightarrow &#92;&#124;x+y&#92;&#124;^2=&#92;&#124;x&#92;&#124;^2+&#92;&#124;y&#92;&#124;^2$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Règle du parallélogramme</span>

$E$ préhilbertien ; $(x,y)\in E^2$ :

$$
\|x+y\|^2+\|x-y\|^2=2(\|x\|^2+\|y\|^2)
$$

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (familles de vecteurs)</span>

$E$ préhilbertien ; $(a_i)&#95;{i\in I}$ famille de vecteurs de $E$.

1) On dit que $(a_i)&#95;{i\in I}$ est une famille de vecteurs libres si toute sous-famille finie est libre ($\sum&#95;{i}\lambda_i a_i=0\Rightarrow \lambda_i=0$ pour tout $i$) ;
2) $(a_i)&#95;{i\in I}$ est une famille orthonormale si $\forall i,j$, $(a_i&#92;&#44;&#124;&#92;&#44;a_j)=\delta&#95;{ij}$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (parties orthogonales)</span>

$E$ préhilbertien ; $A,B\subset E$. On dit que $A$ et $B$ sont orthogonaux si $A\subset B^{\perp}$ (ce qui équivaut à $B\subset A^{\perp}$, car $\forall b\in B^{\perp\perp}\subset A^{\perp}$).

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème d'orthonormalisation de Schmidt</span>

Soit $E$ un espace préhilbertien (réel ou complexe) ; $(a_n)&#95;{n\ge 0}$ suite de vecteurs de $E$, finie ou infinie, linéairement indépendante. Alors il existe une suite $(e_n)&#95;{n\ge0}$ de vecteurs de $E$ telle que :

1) $\forall n\ge 0$, $\mathrm{Vect}(a_0,\dots,a_n)=\mathrm{Vect}(e_0,\dots,e_n)$ ;
2) $\forall p\ge 0$, $(e_0,\dots,e_p)$ est une suite orthonormale de $E$ ;
3) $\forall p\ge 0$, $(e_p&#92;&#44;&#124;&#92;&#44;a_p)>0$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Idée : récurrence + analyse-synthèse. $n=1$ : $e_0=\lambda a_0$ avec $&#92;&#124;e_0&#92;&#124;=1=&#124;\lambda&#124;&#92;&#44;&#92;&#124;a_0&#92;&#124;$ ; $(a_0&#92;&#44;&#124;&#92;&#44;e_0)=\overline{\lambda}&#92;&#124;a_0&#92;&#124;^2$ ; d'où $\lambda\in\mathbb{R}&#95;+^&#42;$ et $\lambda=\frac{1}{&#92;&#124;a_0&#92;&#124;}$, $e_0=\frac{a_0}{&#92;&#124;a_0&#92;&#124;}$.

Hypothèse de récurrence $\mathcal{H}(n)$ : pour toute famille libre $(a_0,\dots,a_n)$, il existe $(e_0,\dots,e_n)$ vérifiant 1) 2) 3). Analyse : $e&#95;{n+1}=\alpha a&#95;{n+1}+\sum&#95;{k=0}^{n}\alpha_k e_k$ ; en faisant le produit scalaire par $e_k$ ($k\le n$) : $\alpha_k=-\alpha(e_k&#92;&#44;&#124;&#92;&#44;a&#95;{n+1})$, donc :

$$
e_{n+1}=\alpha\left(a_{n+1}-\sum_{k=0}^{n}(e_k\,|\,a_{n+1})e_k\right)\ne 0
$$

et en normalisant : $\alpha=\frac{1}{\left&#92;&#124;a&#95;{n+1}-\sum&#95;{k=0}^{n}(e_k&#92;&#44;&#124;&#92;&#44;a&#95;{n+1})e_k\right&#92;&#124;}$.

</div>

### 2) Projection sur un sous-espace vectoriel de dimension finie

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (existence et unicité du projeté)</span>

$E$ préhilbertien (réel ou complexe) ; $F$ sev de dimension finie de $E$. Alors :

$$
\forall x\in E,\ \exists!\, a\in F \ /\ \|x-a\|=d(x,F)
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Il suit du théorème de Schmidt que $F$, sev de dimension finie de $E$, possède une base orthonormale. $E$ préhilbertien, $F$ de dimension finie, base orthonormale $(e_1,\dots,e_n)$ de $F$. Considérons sur $F$ la structure de préhilbertien induite par $(x,y)\mapsto\langle x&#92;&#44;&#124;&#92;&#44;y\rangle$.

Démonstration 1 (cas réel) : on sait que $F\to\mathbb{R}$, $y\mapsto&#92;&#124;x-y&#92;&#124;$ atteint un minimum en un seul point de $F$. Pour $y=\sum&#95;{k=1}^{n}y_k e_k\in F$ :

$$
\|x-y\|^2=\left\|x-\sum_{k=1}^{n}y_k e_k\right\|^2
$$

</div>

$$
\|x-\sum y_k e_k\|^2=\|x\|^2-2\sum_{k=1}^n y_k\,(x\,|\,e_k)+\left\|\sum y_k e_k\right\|^2=\|x\|^2+\sum_{k=1}^{n}\left|y_k-(x\,|\,e_k)\right|^2-\sum_{k=1}^{n}|(x\,|\,e_k)|^2
$$

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite — cas complexe)</span>

Le minimum est atteint lorsque $\forall k$, $y_k=(x&#92;&#44;&#124;&#92;&#44;e_k)$, c'est-à-dire pour $a=\sum&#95;{k=1}^{n}(x&#92;&#44;&#124;&#92;&#44;e_k)e_k$.

Démonstration 2 (cas complexe) : $(e_1,\dots,e_n)$ bon de $F$ ; $\varphi:\mathbb{C}^n\to\mathbb{R}$, $(y_1,\dots,y_n)\mapsto&#92;&#124;x-\sum y_k e_k&#92;&#124;^2$

$$
=\|x\|^2-\sum y_k(x\,|\,e_k)-\sum\overline{y_k}(e_k\,|\,x)+\sum|y_k|^2=\|x\|^2+\sum_{k=1}^n |y_k-(e_k\,|\,x)|^2-\sum_{k=1}^n|(e_k\,|\,x)|^2
$$

Cette fonction a un minimum atteint en un seul $y=(y_1,\dots,y_n)$ tel que $\forall k$, $y_k=(e_k&#92;&#44;&#124;&#92;&#44;x)=\overline{(x&#92;&#44;&#124;&#92;&#44;e_k)}$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Conséquence</span>

$$
p_F:E\to F,\quad x\mapsto p_F(x)=a=\sum_{k=1}^{n}(e_k\,|\,x)\,e_k
$$

est la projection de $E$ sur $F$ ; $p_F\in\mathcal{L}(E,F)$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (caractérisation de la projection)</span>

$E$ préhilbertien (réel ou complexe) ; $F$ sev de dimension finie. Pour tout $x\in E$ :

$$
x-p_F(x)\perp F,\quad \text{i.e.}\quad x-p_F(x)\in F^{\perp}
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $z+\lambda y\in F$ quelconque. Alors :

$$
\|x-(z+\lambda y)\|^2=\|x-z\|^2-2\,\mathrm{Re}\bigl(\lambda\,(x-z\,|\,y)\bigr)+|\lambda|^2\|y\|^2
$$

Or $\forall z\in F$, $&#92;&#124;x-z&#92;&#124;\le&#92;&#124;x-(z+\lambda y)&#92;&#124;$ (car $p_F(x)$ réalise le minimum), donc $\forall\lambda\in\mathbb{C}$ :

$$
-2\,\mathrm{Re}(\lambda(x-z\,|\,y))+|\lambda|^2\|y\|^2\ge 0
$$

(1) On se restreint à $\lambda\in\mathbb{R}$ : $\lambda&#92;&#124;y&#92;&#124;^2-2\mathrm{Re}(x-z&#92;&#44;&#124;&#92;&#44;y)\ge 0$ pour $\lambda>0$ puis $\lambda<0$, d'où $\mathrm{Re}(x-z&#92;&#44;&#124;&#92;&#44;y)=0$. (2) On utilise $\mathrm{Re}(i\alpha)=-\mathrm{Im}&#92;&#44;\alpha$ avec $\lambda=i\alpha$, $\alpha\in\mathbb{R}$ : d'où $\mathrm{Im}(x-z&#92;&#44;&#124;&#92;&#44;y)=0$. Donc $(x-z&#92;&#44;&#124;&#92;&#44;y)=0$. Si $E$ est préhilbertien réel, on a directement $(x-z&#92;&#44;&#124;&#92;&#44;y)=0$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (unicité)</span>

$E$ préhilbertien ; $F$ sev de dimension finie de $E$. On suppose qu'il existe $x'\in F$ tel que $x-x'\perp F$ ; alors $x'=p_F(x)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

On sait que $p_F(x)$ existe ; $x-p_F(x)\perp F$, $x'\in F$. Par Pythagore :

$$
\|x-x'\|^2=\|x-p_F(x)\|^2+\|p_F(x)-x'\|^2
$$

et $&#92;&#124;x-x'&#92;&#124;\le&#92;&#124;x-z&#92;&#124;$ pour tout $z\in F$ réalise l'unique minimum de $z\mapsto&#92;&#124;x-z&#92;&#124;$.

</div>

### 3) (hors programme) Projection sur un sous-ensemble convexe complet

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$E$ préhilbertien (réel ou complexe) ; $F$ convexe, complet de $E$. Alors :

$$
\forall x\in E,\ \exists!\, z\in F \ /\ \|x-z\|=d(x,F)
$$

$z$ est la projection de $x$ sur $F$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\delta=d(x,F)=\inf&#95;{z\in F}&#92;&#124;x-z&#92;&#124;$ ; $\forall\varepsilon>0$, $\exists z&#95;\varepsilon\in F$, $\delta\le&#92;&#124;x-z&#95;\varepsilon&#92;&#124;\le\delta+\varepsilon$. Prenons $\varepsilon=\frac1n$ : $\exists z_n\in F$, $\delta\le&#92;&#124;x-z_n&#92;&#124;\le\delta+\frac1n$. Par la règle du parallélogramme (appliquée à $x-z_n$ et $x-z_m$) :

$$
4\left\|x-\frac{z_n+z_m}{2}\right\|^2=2(\|x-z_n\|^2+\|x-z_m\|^2)-\|z_n-z_m\|^2
$$

La convexité de $F$ assure $\frac{z_n+z_m}{2}\in F$, donc :

$$
\|z_n-z_m\|^2\le 2\left(\delta^2+\frac{1}{n^2}+\frac{\delta}{n}+\delta^2+\frac{1}{m^2}+\frac{\delta}{m}\right)-4\delta^2\to 0
$$

$(z_n)$ est de Cauchy dans $F$ complet : $z_n\to z\in F$. Par continuité de la norme, $\delta\le&#92;&#124;x-z&#92;&#124;\le\delta$. Unicité : si $x'$ et $x''$ réalisent $d(x,F)$, $&#92;&#124;x-x'&#92;&#124;=&#92;&#124;x-x''&#92;&#124;=\delta$, la règle du parallélogramme donne :

$$
4\left\|x-\frac{x'+x''}{2}\right\|^2=2(\|x-x'\|^2+\|x-x''\|^2)-\|x'-x''\|^2\le 4\delta^2-\|x'-x''\|^2
$$

et comme $\frac{x'+x''}{2}\in F$, $&#92;&#124;x-\frac{x'+x''}{2}&#92;&#124;\ge\delta$, donc $&#92;&#124;x'-x''&#92;&#124;^2\le 4\delta^2-4\delta^2=0$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Conséquence</span>

$p_F:E\to F$, $x\mapsto \bar{x}=p_F(x)$. <span class="trnote" data-type="corrigé" data-page="026" data-note="« Cas où F sev complet » sur le scan">Cas</span> où $F$ sev complet.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$E$ préhilbertien, $F$ sev complet de $E$. Alors $\forall x\in E$, $\overline{x}$ vérifie $x-\overline{x}\perp F$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$E$ préhilbertien ; $F$ sev complet ; $x\in E$. On suppose qu'il existe $x'\in F$ tel que $x-x'\perp F$ ; alors $x'=\overline{x}$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (linéarité et continuité de la projection)</span>

$E$ préhilbertien ; $F$ sev complet. Alors $p_F:x\mapsto\overline{x}$ est linéaire et continue.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$&#42;$ $p_F(\lambda_1 x_1+\lambda_2 x_2)\stackrel{?}{=}\lambda_1 p_F(x_1)+\lambda_2 p_F(x_2)$ : pour tout $y\in F$, $(x_i-p_F(x_i)&#92;&#44;&#124;&#92;&#44;y)=0$, donc $(\lambda_1 x_1-\lambda_1 p_F(x_1)&#92;&#44;&#124;&#92;&#44;y)=0$ et $(\lambda_2 x_2-\lambda_2 p_F(x_2)&#92;&#44;&#124;&#92;&#44;y)=0$ ; on applique le théorème précédent pour $x=\lambda_1x_1+\lambda_2x_2$ et $x'=\lambda_1p_F(x_1)+\lambda_2p_F(x_2)$.

$&#42;$ $x=(x-p_F(x))+p_F(x)$ ; par Pythagore :

$$
\|x\|^2=\|x-p_F(x)\|^2+\|p_F(x)\|^2
$$

Donc $&#92;&#124;p_F(x)&#92;&#124;\le&#92;&#124;x&#92;&#124;$ : $&#92;&#124;p_F&#92;&#124;\le 1$ ; si $F\ne&#92;&#123;0&#92;&#125;$, alors $&#92;&#124;p_F&#92;&#124;=1$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Conséquence</span>

$\forall y\in F$, $p_F(y)=y$.

</div>

### 4) Conséquence du théorème de projection : décomposition orthogonale

On a énoncé 2 théorèmes : (1) $F$ sev de dimension finie ; (2) $F$ convexe complet (sev complet).

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (décomposition orthogonale)</span>

$E$ préhilbertien ; $F$ sev de dimension finie de $E$. Alors :

$$
E=F\oplus F^{\perp}
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$x\in F\cap F^{\perp}=&#92;&#123;0&#92;&#125;$ : si $x\in F\cap F^{\perp}$, alors $\forall y\in F$, $(x&#92;&#44;&#124;&#92;&#44;y)=0$, d'où $(x&#92;&#44;&#124;&#92;&#44;x)=0$, donc $x=0$. Et $x=(x-p_F(x))+p_F(x)$. La somme directe de $F$ et $F^{\perp}$ est orthogonale car $F\subset F^{\perp\perp}$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (hors programme)</span>

$E$ préhilbertien ; $F$ sev complet de $E$. Alors $E=F\oplus F^{\perp}$. (Le théorème précédent est contenu dans celui-ci, car un sev de dimension finie est complet.)

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (double orthogonal)</span>

$E$ préhilbertien, $F$ sev de dimension finie. Alors $F=F^{\perp\perp}$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

On a $F\subset F^{\perp\perp}$. Si $x\in F^{\perp\perp}$, comme $E=F\oplus F^{\perp}$, écrivons $x=x_1+x_2$ avec $x_1\in F$, $x_2\in F^{\perp}$ ; alors $(x&#92;&#44;&#124;&#92;&#44;x_2)=0$ car $x\in F^{\perp\perp}$, et $0=(x_1+x_2&#92;&#44;&#124;&#92;&#44;x_2)=(x_1&#92;&#44;&#124;&#92;&#44;x_2)+(x_2&#92;&#44;&#124;&#92;&#44;x_2)$, d'où $(x_2&#92;&#44;&#124;&#92;&#44;x_2)=0$, soit $x_2=0$.

</div>

### 5) Quelques notions sur les systèmes orthonormés et les polynômes orthogonaux

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (coefficients de Fourier)</span>

$E$ préhilbertien ; $(u_i)&#95;{i\in I}$ famille orthonormale de vecteurs de $E$ ; $x\in E$. On appelle coefficient de Fourier d'indice $i\in I$ de $x$ le scalaire noté $c_i$ ou $c_i(x)$, défini par :

$$
c_i=(u_i\,|\,x)\qquad \forall i\in I
$$

$(c_i)&#95;{i\in I}$ est la famille des coefficients de Fourier du vecteur $x$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (meilleure approximation ; identité de Parseval finie)</span>

$E$ préhilbertien ; $(u_n)&#95;{n\ge 0}$ système orthonormé (SON) de vecteurs de $E$ ; $x\in E$ ; $(c_n)&#95;{n\ge 0}$ = suite des coefficients de Fourier de $x$. Alors, pour $n$ fixé (mais quelconque) :

$$
\forall(a_0,\dots,a_n)\in\mathbb{K}^{n+1},\qquad \left\|x-\sum_{k=0}^{n}c_k u_k\right\|\le\left\|x-\sum_{k=0}^{n}a_k u_k\right\|
$$

et

$$
\|x\|^2=\left\|x-\sum_{k=0}^{n}c_k u_k\right\|^2+\sum_{k=0}^{n}|c_k|^2
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$n$ fixé mais quelconque ; $F=\mathrm{Vect}(u_0,\dots,u_n)$ sev de dimension finie. Lemme : $(u_0,\dots,u_n)$ orthonormale $\Rightarrow$ $(u_0,\dots,u_n)$ libre. On projette $x$ sur $F$ ; d'après le théorème de projection, $\exists!\ z\in F$ tel que $&#92;&#124;x-z&#92;&#124;\le&#92;&#124;x-a&#92;&#124;$ pour tout $a\in F$. Donc $&#92;&#124;x-\sum&#95;{k=0}^n c_k u_k&#92;&#124;\le&#92;&#124;x-\sum&#95;{k=0}^n a_k u_k&#92;&#124;$ ; et $x=x-\sum c_k u_k+\sum c_k u_k$ avec $x-\sum c_k u_k\perp F$, d'où par Pythagore :

$$
\|x\|^2=\left\|x-\sum_{k=0}^{n}c_k u_k\right\|^2+\sum_{k=0}^{n}|c_k|^2
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Conséquence : inégalité de Bessel</span>

$E$ préhilbertien ; $(u_n)&#95;{n\ge 0}$ SON de vecteurs de $E$ ; $x\in E$ ; $(c_n)&#95;{n\ge 0}$ suite des coefficients de Fourier de $x$. Alors $\sum&#95;{n\ge 0}&#124;c_n&#124;^2$ converge et :

$$
\sum_{n=0}^{+\infty}|c_n|^2\le\|x\|^2
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\forall n$, $\sum&#95;{k=0}^{n}&#124;c_k&#124;^2\le&#92;&#124;x&#92;&#124;^2$ (suite croissante majorée).

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ espace de Hilbert ; $x\in E$ ; $(u_n)&#95;{n\ge 0}$ SON ; $(c_n)&#95;{n\ge 0}$ coefficients de Fourier de $x$. Alors $\sum&#95;{n\ge 0} c_n u_n$ converge.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Posons $D_n=\sum&#95;{k=0}^{n}c_k u_k$ ; $&#92;&#124;D&#95;{n+p}-D_n&#92;&#124;^2=\sum&#95;{k=n+1}^{n+p}&#124;c_k&#124;^2$ (Pythagore, car les $u_k$ sont orthonormés) ; comme $\sum&#95;{k=0}^{+\infty}&#124;c_k&#124;^2$ converge (Bessel), $(D_n)$ est de Cauchy, donc converge ($E$ complet).

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Égalité de Parseval</span>

$E$ espace de Hilbert ; $(u_n)&#95;{n\ge 0}$ SON ; $F=\mathrm{Vect}((u_n)&#95;{n\ge 0})$ ; $x\in E$ ; $(c_n)&#95;{n\ge 0}$ coefficients de Fourier de $x$. Si $F=E$ (i.e. la famille est totale), alors :

$$
\forall x\in E,\qquad \|x\|^2=\sum_{n=0}^{+\infty}|c_n|^2
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1/ Supposons $\overline{F}=E$ et montrons que $\forall x\in E$, $&#92;&#124;x&#92;&#124;^2=\sum&#95;{n\ge 0}&#124;c_n&#124;^2$. On a déjà (Bessel) $\sum&#95;{n\ge 0}&#124;c_n&#124;^2\le&#92;&#124;x&#92;&#124;^2$. Soit $\varepsilon>0$ ; il existe $y\in F$ tel que $&#92;&#124;x-y&#92;&#124;\le\varepsilon$, avec $y=\sum&#95;{k=0}^{p}\alpha_k u_k$ et $c_k=(u_k&#92;&#44;&#124;&#92;&#44;x)$. Alors, d'après le théorème de meilleure approximation :

$$
\left\|x-\sum_{k=0}^{p}c_k u_k\right\|\le\|x-y\|\le\varepsilon
$$

Or $&#92;&#124;x-\sum&#95;{k=0}^p c_k u_k&#92;&#124;^2=&#92;&#124;x&#92;&#124;^2-\sum&#95;{k=0}^{p}&#124;c_k&#124;^2$, donc :

$$
\|x\|^2-\varepsilon^2\le\sum_{k=0}^{p}|c_k|^2\le\sum_{n=0}^{+\infty}|c_n|^2\le\|x\|^2
$$

2/ Réciproque : posons $x\in E$ tel que $&#92;&#124;x&#92;&#124;^2=\sum&#95;{n\ge 0}&#124;c_n&#124;^2$. Comme $\sum&#95;{k\ge 0}&#124;c_k&#124;^2$ converge, pour $y=\sum&#95;{k=0}^{m}c_k u_k$ :

$$
\|x-y\|^2=\left\|x-\sum_{k=0}^{m}c_k u_k\right\|^2=\|x\|^2-\sum_{k=0}^{m}|c_k|^2=\sum_{k=m+1}^{+\infty}|c_k|^2\xrightarrow[m\to+\infty]{}0
$$

donc $x\in\overline{F}=E$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Quelques idées sur les polynômes orthogonaux</span>

$i$ intervalle (fini ou non) de $\mathbb{R}$ (borné ou non) ; $\rho:i\to\mathbb{R}&#95;+^&#42;$ continue (une « poids »). On suppose $\forall n\in\mathbb{N}$, $\int_i &#124;x&#124;^n\rho(x)&#92;&#44;dx$ converge.

- $i=\mathbb{R}$, $\rho(x)=e^{-x^2}$ : $\int_0^{+\infty}&#124;x&#124;^n e^{-x^2}&#92;&#44;dx$ CV — **Hermite**
- $i=\mathbb{R}&#95;+$, $\rho(x)=e^{-x}$ : $\int_0^{+\infty}x^n e^{-x}&#92;&#44;dx$ CV — **Laguerre**
- $i=\ ]-1,1[$, $\rho(x)=1$ : $\int&#95;{-1}^{1}&#124;x&#124;^n&#92;&#44;dx$ CV — **Legendre**
- $i=\ ]-1,1[$, $\rho(x)=\frac{1}{\sqrt{1-x^2}}$ : $\int&#95;{-1}^{1}\frac{x^n}{\sqrt{1-x^2}}&#92;&#44;dx$ CV — **Tchebychev**

On pose $\mathbb{K}=\mathbb{R}$ ou $\mathbb{C}$ :

$$
E_\rho=\{f\in\mathcal{C}(i,\mathbb{K}) \mid \int_i |f(x)|^2\rho(x)\,dx \text{ CV}\}
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

L'application $E&#95;\rho\times E&#95;\rho\to\mathbb{K}$, $(f,g)\mapsto (f&#92;&#44;&#124;&#92;&#44;g)=\int_i \overline{f(x)}&#92;&#44;g(x)&#92;&#44;\rho(x)&#92;&#44;dx$ est un produit scalaire hermitien sur $E&#95;\rho$. En effet, si $f,g\in E&#95;\rho$ : $&#124;f+g&#124;^2\le 2(&#124;f&#124;^2+&#124;g&#124;^2)$, donc $f+g\in E&#95;\rho$ ; et l'application est bien à valeurs dans $\mathbb{K}$ par Cauchy-Schwarz.

</div>

(Suite de la section « polynômes orthogonaux » du chapitre précédent.)

$\forall n \ge 0$, <span class="trnote" data-type="inferé" data-page="028">$a_n : t \mapsto t^n$</span> ; $\forall n$, $a_n \in E$ ; la famille $(a_p)&#95;p$ est une famille libre de vecteurs de $E$.

On applique le théorème d'orthonormalisation de Schmidt :

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Proposition</span>

Il existe une unique suite $(\Pi_n)&#95;{n\ge0}$ telle que $(\Pi_n)&#95;{n\ge0}$ soit une suite orthonormale (SON), avec :

1/ $\forall n \ge 0$, $\mathrm{Vect}(\Pi_0,\dots,\Pi_n) = \mathrm{Vect}(a_0,\dots,a_n)$ ;

2/ $\forall n \ge 0$, $(\Pi_n \mid a_n) > 0$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Proposition (polynômes orthogonaux)</span>

1/ $\forall n \ge 0$, $\Pi_n$ est un polynôme de degré $n$, à coefficients réels ;

2/ $\forall n$, $\Pi_n$ admet $n$ racines réelles simples.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

**1/** $\Pi_0 = \dfrac{a_0}{&#92;&#124;a_0&#92;&#124;}$ : ok.

$$
\Pi_n = \frac{a_n - \sum_{i<n}(a_n \mid \Pi_i)\Pi_i}{\left\|a_n - \sum_{i<n}(a_n \mid \Pi_i)\Pi_i\right\|}
$$

polynôme de degré $n$.

$\forall k < n$ : $(\Pi_k \mid \Pi_n) = 0 = (a_n \mid \Pi_k) - \lambda_k$ avec $\lambda_k = (a_n \mid \Pi_k)$, et

$$
(\Pi_n \mid a_n) = \int_I \Pi_n(x)\,a_n(x)\,\rho(x)\,dx \in \mathbb{R}
$$

**2/** Soit $p$ un polynôme de degré $< n$ :

$$
(\Pi_n \mid p) = 0 = \int_I \Pi_n(x)\,p(x)\,\rho(x)\,dx
$$

donc $\Pi_n$ admet au moins une racine en laquelle $\Pi_n$ change de signe ; c'est-à-dire si $x_0 < x_1 < \dots < x_k$ sont les zéros de $\Pi_n$ où $\Pi_n$ change de signe : si $k < n$, posons $R(X) = \prod&#95;{i=0}^{k}(X - x_i)$, $\deg R < n$ ;

$$
(\Pi_n \mid R) \ne 0 \quad\text{et}\quad (\Pi_n \mid R) = \sum_{j=0}^{k} a_j (\Pi_n \mid \Pi_j) = 0
$$

Or

$$
(\Pi_n \mid R) = \int_I \Pi_n(x)R(x)\rho(x)\,dx
$$

avec $\Pi_n(x)R(x)$ de signe constant sur $I$ ($x_i$ racine de multiplicité impaire de $\Pi_n$ ; les autres racines de $\Pi_n$, réelles de multiplicité paire ou complexes conjuguées, ne changent pas le signe) : contradiction, donc $k = n$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemples</span>

- $\mathbb{R}[X]$,

$$
(f \mid g) = \int_{-\infty}^{+\infty} f(x)g(x)e^{-x^2}\,dx \quad\Rightarrow\quad \text{polynômes de Hermite}
$$

- $\mathbb{R}[X]$,

$$
(f \mid g) = \int_{-1}^{1} f(x)g(x)\,dx \quad\Rightarrow\quad \text{polynômes de Legendre}
$$

- $\mathbb{R}[X]$,

$$
(f \mid g) = \int_{-1}^{1} \frac{f(x)g(x)}{\sqrt{1-x^2}}\,dx \quad\Rightarrow\quad \text{polynômes de Tchebychev}
$$

</div>

(Page vierge : seule une faible transparence du recto est visible.)

## XII. Séries entières


### 1) Généralités — Lemme d'Abel — rayon de convergence

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (série entière)</span>

Soit $(a_n)&#95;{n\ge0}$ une suite de réels ou de complexes. On appelle **série entière** de la variable complexe (ou réelle) la série de fonctions

$$
u_n : \mathbb{C} \to \mathbb{C} \ (\text{resp. } \mathbb{R} \to \mathbb{R}), \quad z \mapsto u_n(z) = a_n z^n
$$

La série entière est notée $\sum&#95;{n\ge0} a_n z^n$. Les $a_n$ sont appelés les **coefficients** de la série entière.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Si $(a_n)&#95;{n\ge0}$ est une suite de réels, la série entière correspondante, notée $\sum&#95;{n\ge0} a_n z^n$, est dite **réelle**.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (lemme d'Abel)</span>

Soit $\sum a_n z^n$ une série entière. On suppose qu'il existe $z_0 \in \mathbb{C}$ tel que $(a_n z_0^n)&#95;n$ soit bornée. Alors $\forall z \in \mathbb{C}$ tel que $&#124;z&#124; < &#124;z_0&#124;$, la série $\sum a_n z^n$ converge absolument.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1/ On admet $\forall z \in \varnothing$ (A) vraie.

2/ Si $z_0 \ne 0$ : $D = &#92;&#123;z \in \mathbb{C} \mid &#124;z&#124; < &#124;z_0&#124;&#92;&#125; \ne \varnothing$. Si $z \in D$ :

$$
\forall n,\quad |a_n z^n| = |a_n z_0^n|\left|\frac{z}{z_0}\right|^n \le M\left|\frac{z}{z_0}\right|^n
$$

3/ $&#124;z/z_0&#124; < 1$ donc $\sum &#124;a_n z^n&#124;$ converge (comparaison à une série géométrique). CQFD : $\sum a_n z^n$ converge absolument.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (rayon de convergence)</span>

Soit $\sum a_n z^n$ une série entière. Posons

$$
\Omega = \{z \ge 0 \mid (a_n z^n)_n \text{ bornée}\} = \{z \ge 0 \mid \exists M > 0,\ \forall n,\ |a_n| z^n \le M\}
$$

On appelle **rayon de convergence** de la série entière $\sum a_n z^n$ :

$$
R = \sup \Omega \in \bar{\mathbb{R}}_+
$$

($\Omega \ne \varnothing$ car $0 \in \Omega$). On en déduit que la série entière admet un rayon de convergence $R \in [0, +\infty]$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (disque et cercle de convergence)</span>

Soit $\sum a_n z^n$ une série entière, $R$ son rayon de convergence.

- **Disque ouvert de convergence** : $D(0,R) = &#92;&#123;z \in \mathbb{C} \mid &#124;z&#124; < R&#92;&#125;$ ;
- **Cercle de convergence** : $C(0,R) = &#92;&#123;z \in \mathbb{C} \mid &#124;z&#124; = R&#92;&#125;$ ;
- **Ensemble de convergence** : $\mathcal{E}(0,R) = &#92;&#123;z \in \mathbb{C} \mid \sum a_n z^n \text{ converge}&#92;&#125;$.

On a

$$
D(0,R) \subset \mathcal{E}(0,R) \subset \overline{D}(0,R) = D(0,R) \cup C(0,R)
$$

Si $R = 0$, $D(0,R) = \varnothing$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (caractérisation du rayon de convergence)</span>

1) Soit $\sum a_n z^n$ une série entière de rayon $R$. Alors :

a) $\forall z$, $&#124;z&#124; < R$ : $\sum a_n z^n$ <span class="trnote" data-type="corrigé" data-page="029" data-note="« converge absolument » (|Cvl) sur le scan">converge absolument</span> ;

b) $\forall z$, $&#124;z&#124; > R$ : $\sum a_n z^n$ diverge.

2) Réciproquement : soit $\sum a_n z^n$ et $R' \in \bar{\mathbb{R}}&#95;+$ tel que a) et b) soient vérifiés pour $R'$ ; alors $R' = R$. I.e. $R$ est l'unique élément de $\bar{\mathbb{R}}&#95;+$ qui vérifie a) et b).

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1/ a) cas $R = 0$ ; b) cas $R = +\infty$.

$R \in &#92;&#44;]0,+\infty[$ et on montre que a) et b) sont vérifiés.

i) Justification de a) : soit $z \in \mathbb{C}$, $&#124;z&#124; < R$ ; d'après la définition de $R$, il existe $R' \in &#92;&#44;]&#124;z&#124;, R[$ tel que (lemme d'Abel) $\sum a_n z^n$ converge.

ii) Justification de b) : prenons $z \in \mathbb{C}$, $&#124;z&#124; > R \ge 0$ ; alors $(a_n z^n)&#95;n$ n'est pas bornée, i.e. $a_n z^n \not\to 0$, donc $\sum a_n z^n$ diverge (grossièrement).

2/ Si $R' < R$ : prenons $z$ tel que $R' < &#124;z&#124; < R$ ; par définition de $R$, $\sum a_n z^n$ converge, mais par hypothèse b) elle diverge : contradiction. Si $R' > R$ : $R < &#124;z&#124; < R'$, contradiction analogue. Donc $R' = R$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Proposition</span>

$\sum a_n z^n$ de rayon $R_a$, $\sum b_n z^n$ de rayon $R_b$ ; si <span class="trnote" data-type="corrigé" data-page="030" data-note="énoncé du scan : « si ∀n≥0, |a_n|≤|b_n|, alors R_a ≥ R_b »">$\forall n \ge 0$, $&#124;a_n&#124; \le &#124;b_n&#124;$</span>, alors $R_a \ge R_b$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\mathcal{R}&#95;a = &#92;&#123;x \ge 0 \mid (a_n x^n)&#95;n \text{ bornée}&#92;&#125;$, $\mathcal{R}&#95;b = &#92;&#123;x \ge 0 \mid (b_n x^n)&#95;n \text{ bornée}&#92;&#125;$ ; on a $\mathcal{R}&#95;b \subset \mathcal{R}&#95;a$ : si $x \in \mathcal{R}&#95;b$, il existe $M > 0$ tel que $\forall n$, $&#124;b_n&#124; x^n \le M$, donc $&#124;a_n&#124; x^n \le &#124;b_n&#124; x^n \le M$, d'où $x \in \mathcal{R}&#95;a$. Ainsi $\sup \mathcal{R}&#95;b \le \sup \mathcal{R}&#95;a$, c'est-à-dire $R_b \le R_a$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Proposition</span>

① $(a_n z^n)&#95;n$ bornée $\iff$ $(&#124;a_n&#124; z^n)&#95;n$ bornée.

② $\lambda \in \mathbb{C}^&#42;$ : $R(\sum a_n z^n) = R(\sum \lambda a_n z^n)$ ; $(a_n z^n)&#95;n$ bornée $\iff$ $(\lambda a_n z^n)&#95;n$ bornée.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire</span>

Si $a_n \sim b_n$ (quand $n \to +\infty$), alors $R_a = R_b$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$a_n - b_n = o(b_n)$ ; $\forall \varepsilon > 0\ \exists n_0\ \forall n \ge n_0$, $&#124;a_n - b_n&#124; \le \varepsilon &#124;b_n&#124;$ ; $&#124;a_n&#124; \le (1+\varepsilon)&#124;b_n&#124;$ ; en utilisant ② : $R_a \ge R(\sum (1+\varepsilon)b_n z^n) = R_b$ ; et inversement $R_b \ge R_a$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Proposition (règle de d'Alembert)</span>

$\sum a_n z^n$ ; on suppose 1/ $\exists n_0\ \forall n \ge n_0$, $a_n \ne 0$ ; 2/ $\displaystyle\lim&#95;{n\to+\infty}\left&#124;\frac{a&#95;{n+1}}{a_n}\right&#124; = \lambda \in \bar{\mathbb{R}}$. Alors

$$
R = \frac{1}{\lambda}
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$z \ne 0$, $n \ge n_0$ : $u_n(z) = a_n z^n$ ;

$$
\left|\frac{u_{n+1}(z)}{u_n(z)}\right| = \left|\frac{a_{n+1}}{a_n}\right| |z| \xrightarrow[n\to+\infty]{} \lambda |z|
$$

Si $\lambda = +\infty$ : $\left&#124;\frac{u&#95;{n+1}(z)}{u_n(z)}\right&#124; \to +\infty$ ; la règle de d'Alembert appliquée à $\sum a_n z^n$ conclut que $\sum a_n z^n$ diverge.

</div>

Si $\lambda = +\infty$ : $\forall z \ne 0$, $\sum a_n z^n$ diverge (et pour $z = 0$ elle converge), donc $R = 0$.

① Si $\lambda = 0$ : $\forall z \in \mathbb{C}^&#42;$, $\left&#124;\frac{u&#95;{n+1}(z)}{u_n(z)}\right&#124; \to 0$ ; règle de d'Alembert : $\sum a_n z^n$ converge ; $K$ : $\forall z$, $&#124;z&#124; < +\infty$, $\sum a_n z^n$ converge, d'où $R = +\infty$.

② $z \ne 0$ : $\left&#124;\frac{u&#95;{n+1}(z)}{u_n(z)}\right&#124; \to \lambda&#124;z&#124;$ ; $\forall z$, $&#124;z&#124; < \frac{1}{\lambda}$ : $\sum a_n z^n$ converge ; $\forall z$, $&#124;z&#124; > \frac{1}{\lambda}$ : $\sum a_n z^n$ diverge. Donc $R = \frac{1}{\lambda}$.

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Proposition (pratique)</span>

$\sum a_n z^n$ :

1/ si $\alpha \in \mathbb{C}$ et $\sum a_n \alpha^n$ diverge, alors $R \le &#124;\alpha&#124;$ ;

2/ si $\alpha \in \mathbb{C}$ et $\sum a_n \alpha^n$ converge, alors $R \ge &#124;\alpha&#124;$ ;

3/ si $\alpha \ne \beta$, $&#124;\alpha&#124; = &#124;\beta&#124;$, $\sum a_n \alpha^n$ converge et $\sum a_n \beta^n$ diverge, alors $R = &#124;\alpha&#124;$ (et $&#124;\beta&#124;$).

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque (variable réelle)</span>

$\sum a_n x^n$ série entière de la variable réelle. $I \subset \mathbb{R}$ : intervalle de convergence de $\sum a_n x^n$, $x \in \mathbb{R}$ (le rayon de convergence est le même pour $\sum a_n z^n$, $z \in \mathbb{C}$, ou $x \in \mathbb{R}$).

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemples (applications)</span>

- $\sum z^n$ : $\forall n$, $a_n = 1$, $\sum z^n$ converge $\iff &#124;z&#124; < 1$. $R = 1$.

- $\sum n z^n$ : $a_n = n$, $\frac{a&#95;{n+1}}{a_n} = \frac{n+1}{n} \to 1$, donc $R = 1$.

- <span class="trnote" data-type="inferé" data-page="030">$\displaystyle\sum&#95;{n\ge2} \frac{\ln n}{\ln(n+1)} z^n$</span> : $\ln(n+1) \sim \ln n$, $\frac{\ln(n+1)}{\ln n} \to 1$, $R = 1$.

- $\sum E(\ln n)&#92;&#44; z^n$ : $E(z) \sim z$, $E(\ln n) \sim \ln n$, donc $R = 1$.

- $\sum&#95;{n\ge1} a_n z^n$, $a_n$ = nombre de diviseurs de $n$ : $1 \le a_n \le n$ donc (pour $z \ge 0$) $\sum z^n \le \sum a_n z^n \le \sum n z^n$ ; $R(\sum z^n) = R(\sum n z^n) = 1$.

</div>

(Suite des exemples.)

- $1 = R(\sum \frac{z^n}{n!})$ : $\sum \frac{z^n}{n!}$, $a_n = \frac{1}{n!}$, $\frac{a&#95;{n+1}}{a_n} = \frac{1}{n+1} \to 0$, $R = +\infty$.

- série **lacunaire** (lorsqu'il y a une infinité de coefficients nuls) : <span class="trnote" data-type="inferé" data-page="031">$\displaystyle\sum e^{n^2} z^{2^n}$</span>, i.e. $a&#95;{2^n} = e^{n^2}$ et $a_n = 0$ sinon. On ne peut pas appliquer directement d'Alembert aux coefficients, mais on l'applique à $u_n(z)$ : $\forall z \ne 0$,

$$
\left|\frac{u_{n+1}(z)}{u_n(z)}\right| = e^{2n+1}|z|^{2^n}
$$

$\forall z$, $&#124;z&#124; < \frac{1}{\sqrt e}$ : $\sum a_n z^n$ converge ; $\forall z$, $&#124;z&#124; > \frac{1}{\sqrt e}$ : $\sum a_n z^n$ diverge ; d'où $R = \frac{1}{\sqrt e}$.

- $\sum n z^{n!}$ : $z \ne 0$, $u_n(z) = n z^{n!}$ ;

$$
\left|\frac{u_{n+1}(z)}{u_n(z)}\right| = \frac{n+1}{n}|z|^{(n+1)!-n!} = \frac{n+1}{n}|z|^{n\cdot n!} \xrightarrow[n\to+\infty]{} +\infty \text{ si } |z| \ge 1
$$

- $\sum (\cos n) z^n$ : $\forall &#124;z&#124; < 1$, $&#124;\cos n&#92;&#44; z^n&#124; \le &#124;z&#124;^n$ avec $\sum &#124;z&#124;^n$ convergente, donc $R \ge 1$. Pour $z = 1$ : $\sum \cos n$ diverge car $\cos n \not\to 0$ et $\sin n \not\to 0$ (on a $\cos 2n = \cos^2 n - \sin^2 n$).

- $\displaystyle\sum&#95;{n\ge1}\left(\int_1^{+\infty} e^{-t^n}&#92;&#44;dt\right) z^n$ : par le changement de variable $u = t^n$,

$$
a_n = \int_1^{+\infty} e^{-t^n}\,dt = \frac{1}{n}\int_1^{+\infty} e^{-u} u^{-1+1/n}\,du
$$

avec $a_n \le \frac{1}{n}$ et $a_n \ge \frac{C}{n}$ où $C = \int_1^{+\infty} \frac{e^{-u}}{u}&#92;&#44;du > 0$ ; donc $R \le R(\sum \frac{1}{n}z^n) = 1$ et $R \ge R(\sum \frac{C}{n}z^n) = 1$ ; d'où $R = 1$.

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$\mathcal{E}(0,R)$ = ensemble des $z$ de convergence de la série $\sum a_n z^n$ ; on a $\mathcal{D}(0,R) \subset \mathcal{E}(0,R)$. Exemple : $\sum z^n$, $R = 1$, la série converge sur le disque ouvert (schéma : disque de centre 0, de rayon 1, « cv » à l'intérieur).

</div>

### 2) Opérations sur les séries entières

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (série somme)</span>

Soient $\sum a_n z^n$ (rayon $R_a$) et $\sum b_n z^n$ (rayon $R_b$). On définit la **série somme** $\sum c_n z^n$ où $c_n = a_n + b_n$ ; soit $R$ son rayon de convergence. Alors :

1/ $R \ge \min(R_a, R_b)$ et $\forall z$, $&#124;z&#124; < \min(R_a,R_b)$ :

$$
\sum c_n z^n = \sum a_n z^n + \sum b_n z^n
$$

2/ lorsque $R_a \ne R_b$, on a $R = \min(R_a, R_b)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1/ Soit $z$ tel que $&#124;z&#124; < \min(R_a,R_b)$ : $\sum a_n z^n$ et $\sum b_n z^n$ convergent ; comme la somme de deux séries convergentes est convergente, $\sum a_n z^n + \sum b_n z^n = \sum c_n z^n$ converge. Donc $R \ge \min(R_a,R_b)$.

2/ Si $R_a < R_b$ : $a_n = c_n - b_n$, donc $R_a \ge \min(R_c, R_b)$ ; ceci est impossible si $R_c < R_a < R_b$ ; donc $R_c \ge R_a$, et avec 1/ : $R_c = R_a$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

$\sum z^n$ ($R_a = 1$, $a_n = 1$ pour tout $n$) ; $\sum -z^n$ ($R_b = 1$, $b_n = -1$ pour tout $n$) ; alors $c_n = a_n + b_n = 0$, d'où $R = +\infty = R(\sum c_n z^n)$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (séries entières produit — produit de Cauchy)</span>

$\sum a_n z^n$ (rayon $R_a$) et $\sum b_n z^n$ (rayon $R_b$). On appelle **produit de Cauchy** des deux séries entières la série $\sum c_n z^n$ où

$$
\forall n,\quad c_n = \sum_{k=0}^{n} a_k b_{n-k}
$$

Soit $R$ son rayon de convergence. Alors $R \ge \min(R_a, R_b)$ et $\forall z$, $&#124;z&#124; < \min(R_a,R_b)$ :

$$
\sum c_n z^n = \left(\sum a_n z^n\right)\left(\sum b_n z^n\right)
$$

Mais en général, on n'a pas $R = \min(R_a,R_b)$ si $R_a \ne R_b$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$z \in \mathbb{C}$, $&#124;z&#124; < \min(R_a,R_b)$ : $\sum a_n z^n$ et $\sum b_n z^n$ convergent ; on applique le théorème sur le produit de Cauchy : $(w_n)$ converge, avec $w_n = \sum&#95;{k=0}^n a_k z^k b&#95;{n-k} z^{n-k} = c_n z^n$. Lemme : si $a > 0$ et $\forall z$, $&#124;z&#124; < a$, $\sum c_n z^n$ converge, alors $R \ge a$.

</div>

<div class="bloc contre-exemple" markdown="1">
<span class="bloc-titre">Contre-exemple</span>

Deux séries entières $\sum a_n z^n$, $\sum b_n z^n$ avec $R_a = R_b$ mais $R \ne \min(R_a,R_b)$. Prenons $P \in \mathbb{C}[X]$, $P = \sum a_k x^k$, avec $a_n \ne 0$ seulement pour $n \ge n_0$, d'où $R = +\infty$ pour la série associée à $P$. Et : $\sum a_n z^n$ avec $a_n = 1$ pour tout $n$, $R_a = 1$ ; $\sum b_n z^n$ avec $b_0 = 1$, $b_1 = -1$ (i.e. $P(z) = 1 - z$), $R_b = +\infty$. Alors $c_0 = a_0 b_0 = 1$, $c_1 = a_0 b_1 + a_1 b_0 = 0$, et $\forall n \ge 2$, $c_n = 0$ ; d'où $R = +\infty \ne \min(R_a,R_b)$.

</div>

### 3) Propriétés analytiques de la somme d'une série entière

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (convergence normale)</span>

$\sum a_n z^n$, $R \ne 0$ ; alors la série converge normalement (donc uniformément) sur tout disque $\overline{D}(0,r)$ avec $0 < r < R$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $f : \overline{D}(0,r) \to \mathbb{C}$, $z \mapsto f(z) = \sum&#95;{n\ge0} a_n z^n$. Comme $r \in &#92;&#44;]0,R[$, la série $\sum &#124;a_n&#124; r^n$ converge. $\forall z \in \overline{D}(0,r)$ : $&#124;a_n z^n&#124; \le &#124;a_n&#124; r^n$, terme général d'une série convergente $\Rightarrow$ $\sum a_n z^n$ converge normalement sur $\overline{D}(0,r)$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire</span>

$\sum a_n z^n$, $R \ne 0$ ; alors la série converge uniformément sur tout compact $K \subset D(0,R)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $K \subset D(0,R)$ compact ; $z \mapsto &#124;z&#124;$ est continue sur $K$ compact, donc $\exists z_0 \in K$ tel que $&#124;z_0&#124; = \max&#95;{z\in K}&#124;z&#124; < R$. Comme $K \subset \overline{D}(0,&#124;z_0&#124;)$ et $K \subset D(0,R)$ : $\sum a_n z^n$ converge uniformément sur $\overline{D}(0,&#124;z_0&#124;)$, et a fortiori sur $K$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

**Attention** : il est faux que la série entière converge uniformément sur le disque de convergence $D(0,R)$.

</div>

<div class="bloc contre-exemple" markdown="1">
<span class="bloc-titre">Contre-exemple</span>

$\sum z^n$, $R = 1$ : cette série entière ne converge pas uniformément sur $D(0,1)$. Supposons qu'elle converge uniformément sur $D(0,1)$ ; alors elle vérifie le critère de Cauchy uniforme sur $D(0,1)$ :

$$
\forall \varepsilon > 0\ \exists n_0\ \forall n \ge n_0\ \forall z \in D(0,1),\quad \left|\sum_{k\ge n} z^k\right| \le \varepsilon
$$

</div>

On se restreint à $x \in &#92;&#44;]0,1[$ : $\forall x \in &#92;&#44;]0,1[$,

$$
\sum_{k\ge n} x^k = \frac{x^n}{1-x}
$$

et $\lim&#95;{x\to1^-} \frac{x^n}{1-x} = +\infty \ge \varepsilon$ : absurde.

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Proposition (condition suffisante de convergence uniforme sur le disque fermé)</span>

$\sum a_n z^n$, $R \ne 0$ ; s'il existe $z_0 \in \mathbb{C}$, $&#124;z_0&#124; = R$, tel que $\sum a_n z_0^n$ <span class="trnote" data-type="corrigé" data-page="032" data-note="« converge absolument » (|Cvl) sur le scan">converge absolument</span>, alors $\sum a_n z^n$ converge uniformément sur $\overline{D}(0,R)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\sum &#124;a_n&#124; r^n \le \sum &#124;a_n&#124; R^n$ (théorème de comparaison des séries à termes positifs) ; donc $\sum a_n z^n$ converge uniformément sur $\overline{D}(0,R)$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (continuité de la somme d'une série entière)</span>

$\sum a_n z^n$, $R \ne 0$ ; alors

$$
f : D(0,R) \to \mathbb{C}, \quad z \mapsto f(z) = \sum_{n\ge0} a_n z^n
$$

est continue sur $D(0,R)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

La continuité en $z_0$ est un concept local : soit $&#124;z_0&#124; < r < R$ ; $\sum a_n z^n$ converge uniformément sur $\overline{D}(0,r)$ ; $z \mapsto a_n z^n$ est continue sur $\overline{D}(0,r)$ ; on applique le théorème de continuité de la somme d'une série de fonctions.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (développement limité à l'origine)</span>

$f(z) = \sum&#95;{n\ge0} a_n z^n$, $R \ne 0$, $p \in \mathbb{N}^&#42;$ ; alors

$$
f(z) \underset{z\to0}{=} \sum_{n<p} a_n z^n + o(z^p)
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Lemme : $\sum&#95;{n\ge0} a_n z^n$ et $\sum&#95;{n\ge k} a_n z^n$ ($k \in \mathbb{N}$) ont même rayon de convergence. $\mathcal{R} = &#92;&#123;z \ge 0 \mid (a_n z^n)&#95;n \text{ bornée}&#92;&#125;$, $\mathcal{R}&#95;k = &#92;&#123;z \ge 0 \mid (a_n z^n)&#95;{n\ge k} \text{ bornée}&#92;&#125;$.

$\forall z \in D(0,R)$ :

$$
f(z) - \sum_{n<p} a_n z^n = \sum_{n\ge p} a_n z^n = z^p \sum_{k\ge0} a_{k+p} z^k
$$

$\varphi(z) = \sum&#95;{k\ge0} a&#95;{k+p} z^k$ est continue sur $D(0,R)$ (théorème de continuité) ; $D(0,R)$ voisinage compact de $0$ : $\exists M > 0,\ \forall z \in \overline{D}(0,r),\ &#124;\varphi(z)&#124; \le M$ ; $\forall z \in \overline{D}(0,r)$ : $&#124;f(z) - \sum&#95;{n<p} a_n z^n&#124; \le M&#124;z&#124;^p$, d'où $f(z) - \sum&#95;{n<p} a_n z^n = o(z^p)$.

</div>

**1°) Dérivabilité de la somme d'une série entière de la variable réelle**

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Proposition</span>

La série entière $\sum&#95;{n\ge0} a_n z^n$ a même rayon de convergence que la série dérivée $\sum&#95;{n\ge1} n a_n z^{n-1}$ (dans le cas d'une série entière de la variable réelle, la série et sa série dérivée ont le même rayon de convergence).

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$R$ = rayon de $\sum a_n z^n$ ; $R'$ = rayon de $\sum n a_n z^{n-1}$ ; $\mathcal{R} = &#92;&#123;z\ge0 \mid (a_n z^n)&#95;n \text{ bornée}&#92;&#125;$, $\mathcal{R}' = &#92;&#123;z\ge0 \mid (n a_n z^{n-1})&#95;n \text{ bornée}&#92;&#125;$. $\exists n_0\ \forall n \ge n_0$, $n&#124;a_n&#124;x^n \le M \iff \forall n \ge 1$, $&#124;a_n&#124; x^n \le &#124;a_n&#124; x^{n-1}\cdot x \le Mx$ ; d'où $\mathcal{R}' \subset \mathcal{R}$ donc $R' \le R$.

Prenons $x \in \mathcal{R}$, $x < R$, et montrons que $x \in \mathcal{R}'$ : $(a_n x^n)&#95;n$ bornée ; soit $x' \in &#92;&#44;]x, R[$ : $x' \in \mathcal{R}$, $\exists M > 0\ \forall n$, $&#124;a_n {x'}^n&#124; \le M$.

$$
n a_n x^{n-1} = \underbrace{(a_n {x'}^n)}_{\text{bornée}} \cdot \underbrace{n\left(\frac{x}{x'}\right)^{n-1}\frac{1}{x'}}_{\text{bornée car } x/x' < 1}
$$

donc $x \in \mathcal{R}'$ ; $\forall x < R$, $x \in \mathcal{R}'$, d'où $R \le R'$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (dérivabilité terme à terme)</span>

$f(x) = \sum&#95;{n\ge0} a_n x^n$, $R \ne 0$. Alors $f$ est dérivable sur son intervalle de convergence $&#92;&#44;]-R,+R[&#92;&#44;$ et

$$
\forall x \in \,]-R,+R[,\quad f'(x) = \sum_{n\ge1} n a_n x^{n-1}
$$

De plus $\sum a_n x^n$ et $\sum n a_n x^{n-1}$ ont même rayon de convergence. **On peut dériver terme à terme une série entière sur son intervalle de convergence.**

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

On applique le théorème de dérivabilité terme à terme à $u_n : x \mapsto a_n x^n$ : 1/ $\forall n$, $u_n \in \mathcal{C}^1(&#92;&#44;]-R,R[)$ ; 2/ $\exists x_0 \in &#92;&#44;]-R,R[$ tel que $\sum u_n(x_0)$ converge ; 3/ $\sum u_n'$ converge uniformément sur tout compact inclus dans $&#92;&#44;]-R,R[$. Donc $\sum a_n x^n$ est dérivable sur $&#92;&#44;]-R,R[$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire ($\mathcal{C}^\infty$)</span>

$f(x) = \sum&#95;{n\ge0} a_n x^n$, $x \in &#92;&#44;]-R,+R[$ ; alors $f \in \mathcal{C}^\infty(&#92;&#44;]-R,+R[)$ et

$$
\forall p \in \mathbb{N},\ \forall x \in \,]-R,+R[,\quad f^{(p)}(x) = \sum_{n\ge p} n(n-1)\cdots(n-p+1)\, a_n\, x^{n-p}
$$

d'où $f(x) = \sum&#95;{k\ge0} \frac{f^{(k)}(0)}{k!} x^k$.

</div>

**4°) Intégrabilité de la somme de la série entière**

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (intégration terme à terme)</span>

$f(x) = \sum&#95;{n\ge0} a_n x^n$, $R$ ; alors la série entière est intégrable terme à terme sur tout segment $[a,b] \subset &#92;&#44;]-R,R[$ :

$$
\int_a^b f(x)\,dx = \sum_{n\ge0} \int_a^b a_n x^n\,dx
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\sum a_n x^n$ converge uniformément sur $[a,b]$ (compact inclus dans $&#92;&#44;]-R,R[$), et chaque $x \mapsto a_n x^n$ est continue.

</div>

**5°) Quelques notions sur la $\mathbb{C}$-dérivabilité**

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition ($\mathbb{C}$-dérivabilité)</span>

$U$ ouvert de $\mathbb{C}$, $z_0 \in U$, $f : U \to \mathbb{C}$. On dit que $f$ est **$\mathbb{C}$-dérivable** en $z_0$ si

$$
\lim_{z\to z_0} \frac{f(z)-f(z_0)}{z-z_0}
$$

existe. En ce cas on note $f'(z_0)$ cette limite (dérivée complexe de $f$ en $z_0$) ; on dit aussi que $f$ est holomorphe.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Proposition (règles de calcul)</span>

1/ $f, g$ dérivables en $z_0$ : $(f+g)'(z_0) = f'(z_0)+g'(z_0)$ et $(fg)'(z_0) = f'(z_0)g(z_0) + f(z_0)g'(z_0)$.

3/ $\lambda \in \mathbb{C}$ : $(\lambda f)'(z_0) = \lambda f'(z_0)$.

4/ si de plus $g$ ne s'annule pas sur un voisinage $V(z_0)$ et $g$ est dérivable en $z_0$ :

$$
\left(\frac{f}{g}\right)'(z_0) = \frac{f'(z_0)g(z_0) - f(z_0)g'(z_0)}{g(z_0)^2}
$$

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

$\mathbb{C} \to \mathbb{C}$, $z \mapsto z^n$ est $\mathbb{C}$-dérivable et $(z^n)' = n z^{n-1}$ :

$$
\frac{z^n - z_0^n}{z - z_0} = z^{n-1} + z^{n-2}z_0 + \cdots + z_0^{n-1} \xrightarrow[z\to z_0]{} n z_0^{n-1}
$$

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (composition)</span>

$U, V$ ouverts de $\mathbb{C}$, $z_0 \in U$, $f : U \to \mathbb{C}$, $g : V \to \mathbb{C}$ avec $f(U) \subset V$. Si $f$ est dérivable en $z_0$ et $g$ est dérivable en $f(z_0)$, alors $g \circ f$ est dérivable en $z_0$ et

$$
(g\circ f)'(z_0) = f'(z_0)\, g'(f(z_0))
$$

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (dérivation complexe d'une série entière)</span>

$\sum a_n z^n$ série entière, $R \ne 0$. Alors :

1/ $\sum a_n z^n$ a même rayon de convergence que sa série dérivée ;

2/ $\forall z \in D(0,R)$ :

$$
\left(\sum_{n\ge0} a_n z^n\right)' = \sum_{n\ge1} n a_n z^{n-1}
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\forall z \in D(0,R)$, notons $\delta(z) = \sum a_n z^n$ ; $z_0 \in D(0,R)$. Posons

$$
d(z) = \begin{cases} \dfrac{\delta(z)-\delta(z_0)}{z-z_0} & \text{si } z \ne z_0 \\ \displaystyle\sum n a_n z_0^{n-1} & \text{si } z = z_0 \end{cases}
$$

Montrons que $d$ est continue en $z_0$ : $\lim&#95;{z\to z_0} d(z) = d(z_0) = \sum n a_n z_0^{n-1}$. $d$ est continue sur $D(0,R)\setminus&#92;&#123;z_0&#92;&#125;$. Pour $z \ne z_0$ : $\frac{\delta(z)-\delta(z_0)}{z-z_0} = \sum u_n(z)$ avec $u_n(z) = a_n(z^{n-1} + z^{n-2}z_0 + \cdots + z_0^{n-1})$. Soit $R'$ tel que $&#124;z_0&#124; < R' < R$ ; $d(z) = \sum u_n(z)$ ; $\forall z \in \overline{D}(0,R')$ : $&#124;u_n(z)&#124; \le n &#124;a_n&#124; {R'}^{n-1}$ ; la série $\sum n&#124;a_n&#124;{R'}^{n-1}$ converge (même rayon), donc $\sum u_n(z)$ converge normalement (donc uniformément) sur $\overline{D}(0,R')$ ; les $u_n$ sont continues ; donc $d = \sum u_n$ est continue sur $\overline{D}(0,R')$, et $z_0 \in \overline{D}(0,R')$ : $d$ est continue en $z_0$.

</div>

### 4) Compléments : le théorème d'Abel (étude de $\sum a_n z^n$ sur le cercle de convergence)

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème d'Abel</span>

Soit $\sum a_n z^n$ une série entière de rayon <span class="trnote" data-type="inferé" data-page="034">$R \ge 1$</span> ; on suppose $\sum a_n$ convergente et $\sum a_n x^n$ convergeant uniformément sur $[0,1]$ ; alors

$$
\lim_{x\to1^-} \sum_{n\ge0} a_n x^n = \sum_{n\ge0} a_n
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Majorons $\sum&#95;{k\ge n} a_k x^k$ (Cauchy uniforme sur $[0,1]$). Posons $\delta&#95;{k,n} = \sum&#95;{j=n}^{k} a_j$ ; pour $&#124;x&#124; \le 1$, $a_k = \delta&#95;{k,n} - \delta&#95;{k+1,n}$, d'où

$$
\sum_{k\ge n} a_k x^k = \delta_{n,n}x^n + \sum_{k\ge n+1} \delta_{k,n} x^k (1-x)
$$

Or ($\sum a_n$ converge) : $\forall \varepsilon > 0\ \exists n_0\ \forall n \ge n_0$, $&#124;\sum&#95;{k=n}^{n'} a_k&#124; \le \varepsilon$, donc $&#124;\delta&#95;{k,n}&#124; \le \varepsilon$ pour $k \ge n \ge n_0$ ; d'où $&#124;\sum&#95;{k\ge n} a_k x^k&#124; \le \varepsilon(1 + (1-x)\sum&#95;{k\ge n+1} x^k) = \varepsilon(1 + x^{n+1}) \le 2\varepsilon$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Proposition (extension du théorème d'Abel)</span>

$\sum a_n z^n$, $R \ne 0$, $R \ne +\infty$ ; s'il existe $z_0$ avec $&#124;z_0&#124; = R$ et $\sum a_n z_0^n$ convergente, alors en posant $D&#95;{z_0} = &#92;&#123;z = t z_0 \mid t \in &#92;&#44;]0,1]&#92;&#125;$ : la série $\sum a_n z^n$ converge uniformément sur $D&#95;{z_0}$ et

$$
\lim_{z\to z_0,\ z \in D_{z_0}} \sum_{n\ge0} a_n z^n = \sum_{n\ge0} a_n z_0^n
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire (produit de deux séries convergentes)</span>

$\sum a_n$, $\sum b_n$ deux séries (réelles ou complexes) convergentes ; $\sum c_n$ leur série produit ($\forall n$, $c_n = \sum&#95;{k=0}^n a_k b&#95;{n-k}$). Si $\sum c_n$ converge, alors

$$
\sum_{n\ge0} c_n = \left(\sum_{n\ge0} a_n\right)\left(\sum_{n\ge0} b_n\right)
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

On introduit les séries entières $\sum a_n x^n$, $\sum b_n x^n$. Comme $\sum a_n$ converge, $R_a \ge 1$ ; de même $R_b \ge 1$ ; $\sum c_n$ converge donc $R_c \ge 1$. $\forall x \in [0,1]$ : $\sum c_n x^n = (\sum a_n x^n)(\sum b_n x^n)$ (produit de Cauchy, les deux séries convergent absolument). Le théorème d'Abel nous dit que $\lim&#95;{x\to1^-}\sum a_n x^n = \sum a_n$, $\lim&#95;{x\to1^-}\sum b_n x^n = \sum b_n$, $\lim&#95;{x\to1^-}\sum c_n x^n = \sum c_n$ : d'où le résultat.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème de Tauber</span>

$\sum a_n z^n$, $R \ge 1$ ; posons $f(x) = \sum&#95;{n\ge0} a_n x^n$ et supposons $\lim&#95;{x\to1^-} f(x) = s$ et

$$
a_n = o\left(\frac{1}{n}\right)
$$

Alors $\sum a_n$ converge et $\sum&#95;{n\ge0} a_n = s$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\sum&#95;{n=0}^N a_n - s = \sum a_n - f(x) + f(x) - s$. Montrons que $\forall \varepsilon > 0\ \exists V_0\ \forall N > V_0$, $&#124;\sum&#95;{n=0}^N a_n - s&#124; \le \varepsilon$.

$\forall \varepsilon > 0\ \exists \alpha \in &#92;&#44;]0,1[$ tel que $\forall x \in &#92;&#44;]\alpha,1[$, $&#124;f(x)-s&#124; \le \varepsilon$.

$$
\left|\sum_{n=0}^N a_n - f(x)\right| \le \sum_{n=0}^N (1-x^n)|a_n| + \sum_{n>N} |a_n| x^n
$$

avec $(1-x)(1+x+\cdots+x^{n-1}) \le n(1-x)$ ; on choisit $1-x = \frac{1}{N}$ :

$$
\left|\sum_{n=0}^N (1-x^n)|a_n|\right| \le \frac{1}{N}\sum_{n=0}^N n|a_n|
$$

Comme $a_n = o(1/n)$ : $\exists n_0\ \forall n \ge n_0$, $n&#124;a_n&#124; \le \varepsilon$, d'où pour $N > \max(\frac{1}{\delta}, n_0)$ : $\frac{1}{N}\sum&#95;{n=0}^N n&#124;a_n&#124; \le \varepsilon$ ; et $\sum&#95;{n>N}&#124;a_n&#124;x^n \le \frac{x^N}{N}\sum&#95;{n>N} n&#124;a_n&#124; \le \varepsilon$.

</div>

(fin de la démonstration de Tauber : $n&#124;a_n&#124; \to 0$ ; $\forall n \ge n_0'$, $n&#124;a_n&#124; \le \varepsilon$ ; $N > \max(\frac{1}{\delta}, n_0, n_0')$ ; conclusion $&#124;\sum&#95;{n=0}^N a_n - s&#124; \le 3\varepsilon$.)

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

$\frac{1}{1+x} = \sum&#95;{n\ge0}(-1)^n x^n$ pour $x \in [0,1[$ ; $\lim&#95;{x\to1^-} f(x) = \frac{1}{2}$ et $\sum (-1)^n$ diverge, avec $a_n = (-1)^n \ne o(1/n)$ : la condition de Tauber n'est pas vérifiée.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple (inégalité de Cauchy)</span>

$\sum a_n z^n$, $R \ne 0$ ; pour $z \in &#92;&#44;]0,R[$ : $M(z) = \sup&#95;{&#124;\lambda&#124;=z}&#124;f(\lambda)&#124;$. Alors $\forall n \ge 0$,

$$
|a_n| \le \frac{M(z)}{z^n}
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$z = x e^{i\theta}$, $f(z) = \sum a_n x^n e^{in\theta}$, continue sur $D(0,R)$ ;

$$
\int_0^{2\pi} f(xe^{i\theta})\,d\theta = \int_0^{2\pi} \sum a_n x^n e^{in\theta}\,d\theta
$$

$\forall p$ :

$$
a_p = \frac{1}{2\pi x^p}\int_0^{2\pi} f(xe^{i\theta}) e^{-ip\theta}\,d\theta
$$

d'où $&#124;a_p&#124; \le \frac{1}{2\pi x^p}\cdot 2\pi \sup&#95;{\theta\in[0,2\pi]}&#124;f(xe^{i\theta})&#124; = \frac{M(z)}{z^p}$.

</div>

### 5) Fonctions développables en série entière

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (fonction développable en série entière)</span>

$z_0 \in \mathbb{C}$, $U$ ouvert de $\mathbb{C}$ contenant $z_0$, $f : U \to \mathbb{C}$. On dit que $f$ est **développable en série entière (dseo)** en $z_0$ s'il existe une série entière $\sum a_n z^n$ de rayon $R \ne 0$ et un voisinage $V$ de $z_0$ tel que

$$
\forall z \in U \cap V,\quad f(z) = \sum_{n\ge0} a_n (z-z_0)^n
$$

Cas particulier $z_0 = 0$ : il existe $\sum a_n z^n$, $R \ne 0$, et $V \subset D(0,R)$ tel que $\forall z \in U \cap V$, $f(z) = \sum&#95;{n\ge0} a_n z^n$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

On passe de $z_0$ à $0$ par la translation $z \mapsto z - z_0$, ce qui permet de se ramener au disque en $0$ : $f$ est dseo en $z_0$ ssi $u \mapsto g(u) = f(u+z_0)$ est dseo en $0$ ($g(u) = \sum a_n u^n$).

</div>

(Sous quelles conditions une fonction peut-elle être représentée comme la somme d'une série entière ?)

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (série de Taylor, série de Mac Laurin)</span>

$x_0 \in \mathbb{R}$, $U$ ouvert de $\mathbb{R}$ contenant $x_0$, $f : U \to \mathbb{C}$ (ou $\mathbb{R}$) indéfiniment dérivable en $x_0$. On appelle **série de Taylor** de $f$ en $x_0$ la série entière

$$
Sf(x) = \sum_{n\ge0} \frac{f^{(n)}(x_0)}{n!}(x-x_0)^n
$$

dans le cas $x_0 = 0$ : **série de Mac Laurin** de $f$ :

$$
Sf(x) = \sum_{n\ge0} \frac{f^{(n)}(0)}{n!} x^n
$$

2 questions : 1/ la série de Taylor de $f$ en $x_0$ converge-t-elle ? 2/ en cas de convergence, a-t-on $Sf = f$ sur un voisinage de $x_0$ ?

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Proposition</span>

Si $f$ et $g$ sont dseo en $x_0$, alors $f+g$, $fg$, $\alpha f$ ($\alpha \in \mathbb{C}$ ou $\mathbb{R}$), $f/g$ sont dseo en $x_0$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (variable complexe)</span>

$x_0 \in \mathbb{C}$, $U$ ouvert de $\mathbb{C}$ contenant $x_0$, $f : U \to \mathbb{C}$ : série de Taylor de $f$ en $x_0$ :

$$
Sf(z) = \sum_{n\ge0} \frac{f^{(n)}(x_0)}{n!}(z-x_0)^n
$$

série de Mac Laurin : $Sf(z) = \sum&#95;{n\ge0} \frac{f^{(n)}(0)}{n!} z^n$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

On se limitera à la variable réelle (hors programme).

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Proposition (unicité du dseo)</span>

$U$ ouvert de $\mathbb{R}$ contenant $0$, $f : U \to \mathbb{R}$ dseo et coïncidant avec la somme de sa série de Mac Laurin sur $V(0)$ ; alors cette représentation est **unique**.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Supposons qu'il existe $\sum a_n x^n$, $R \ne 0$, et $V \in \mathcal{V}(0)$ tel que $\forall x \in V \cap &#92;&#44;]-R,R[$, $f(x) = \sum a_n x^n$. Montrons que la somme d'une série entière est $\mathcal{C}^\infty$ sur son intervalle de convergence et que $\forall p \in \mathbb{N}$, $f^{(p)}(0) = p!&#92;&#44; a_p$ ; d'où $\forall x \in U \cap V$,

$$
f(x) = \sum_{n\ge0} \frac{f^{(n)}(0)}{n!} x^n
$$

</div>

(Les coefficients $a_n$ sont obtenus de manière unique.)

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Proposition</span>

Si $f$ est dseo en $0$, alors $f$ est indéfiniment dérivable en $0$ ($f \in \mathcal{C}^\infty$).

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$f(x) = \sum a_n x^n$ et le théorème précédent donne $f \in \mathcal{C}^\infty$ et $a_n = \frac{f^{(n)}(0)}{n!}$.

</div>

<div class="bloc contre-exemple" markdown="1">
<span class="bloc-titre">Contre-exemple (fonction plate en 0)</span>

$$
f : \mathbb{R} \to \mathbb{R}, \quad x \mapsto \begin{cases} e^{-1/x^2} & \text{si } x \ne 0 \\ 0 & \text{si } x = 0 \end{cases}
$$

$f \in \mathcal{C}^\infty(\mathbb{R},\mathbb{R})$ ; $\forall x \ne 0$, $f^{(n)}(x) = P_n\left(\frac{1}{x}\right)e^{-1/x^2}$ avec $P_n \in \mathbb{R}[X]$ (de degré $3n$) ; $\forall n$, $\lim&#95;{x\to0} f^{(n)}(x) = 0$ ; par le théorème de prolongement, $\forall n$, $f^{(n)}(0) = 0$ et $f^{(n)}$ est continue. Série de Mac Laurin : $Sf(x) = 0$. Mais $\forall x \ne 0$, $Sf(x) = 0 \ne f(x) = e^{-1/x^2} \ne 0$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (caractérisation des fonctions dseo en 0)</span>

$U$ ouvert de $\mathbb{R}$ contenant $0$, $f : U \to \mathbb{R}$. $f$ est dseo en $0$ **ssi** :

1/ il existe $a > 0$ tel que $f$ soit indéfiniment dérivable sur $&#92;&#44;]-a,a[$ ;

2/ $\forall x \in &#92;&#44;]-a,a[$,

$$
f(x) = \lim_{n\to+\infty} \sum_{k=0}^{n} \frac{f^{(k)}(0)}{k!} x^k
$$

(CN déjà faite ; CS : cf cours.)

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire (condition suffisante)</span>

$U$ ouvert de $\mathbb{R}$ contenant $0$, $f : U \to \mathbb{R}$ ; pour que $f$ soit dseo en $0$, il suffit qu'il existe $a > 0$ tel que $f$ soit indéfiniment dérivable sur $&#92;&#44;]-a,a[$ et que

$$
\forall x \in \,]-a,a[,\ \forall p \in \mathbb{N},\quad |f^{(p)}(x)| \le M
$$

(les dérivées uniformément bornées).

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration du corollaire</span>

Repose sur Taylor-Lagrange : $\forall x \in &#92;&#44;]-a,a[$,

$$
\left|f(x) - \sum_{k=0}^{n} \frac{f^{(k)}(0)}{k!}x^k\right| \le \frac{M |x|^{n+1}}{(n+1)!} \le \frac{M a^{n+1}}{(n+1)!} \xrightarrow[n\to+\infty]{} 0
$$

</div>

### 6) DSE usuels (développements en série entière usuels)

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemples usuels ①②</span>

① $(1-x)(1+x+\cdots+x^n) = 1 - x^{n+1}$ ; $\forall &#124;x&#124; < 1$ :

$$
\frac{1}{1-x} = \sum_{k\ge0} x^k \ (R=1), \qquad \frac{1}{1+x} = \sum_{k\ge0} (-1)^k x^k \ (R=1)
$$

(ces 2 dse sont valables pour $x \in \mathbb{R}$ ou $x \in \mathbb{C}$).

②

$$
\frac{1}{1+x^2} = \sum_{k\ge0}(-1)^k x^{2k} \ (R=1), \qquad \frac{1}{1-x^4} = \sum_{k\ge0} x^{4k} \ (R=1)
$$

(une série entière et sa dérivée ont le même rayon de convergence.) $\forall &#124;x&#124; < 1$ :

$$
\arctan x = \sum_{k\ge0} \frac{(-1)^k x^{2k+1}}{2k+1}, \qquad \operatorname{argth} x = \sum_{k\ge0} \frac{x^{2k+1}}{2k+1}
$$

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple ③ (extension du dse de $\arctan x$ en $x=1$)</span>

$$
\frac{\pi}{4} = \sum_{k\ge0} \frac{(-1)^k}{2k+1}
$$

On peut utiliser le théorème d'Abel, ou bien une démonstration directe : $\frac{1}{1+t^2} = \sum&#95;{k=0}^n (-1)^k t^{2k} + \frac{(-1)^{n+1}t^{2n+2}}{1+t^2}$ ;

$$
\int_0^1 \frac{dt}{1+t^2} = \sum_{k=0}^n \frac{(-1)^k}{2k+1} + \int_0^1 \frac{(-1)^{n+1}t^{2n+2}}{1+t^2}\,dt
$$

et $\left&#124;\int_0^1 \frac{(-1)^{n+1}t^{2n+2}}{1+t^2}&#92;&#44;dt\right&#124; \le \int_0^1 t^{2n+2}&#92;&#44;dt = \frac{1}{2n+3} \to 0$.

$\forall &#124;x&#124; < 1$ :

$$
\ln(1+x) = \sum_{k\ge0} \frac{(-1)^k x^{k+1}}{k+1} \ (R=1), \qquad \ln(1-x) = -\sum_{k\ge1} \frac{x^k}{k}
$$

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple ④ (la fonction exponentielle et ses conséquences)</span>

$\forall a > 0$, $\forall x \in &#92;&#44;]-a,a[$ :

$$
\left|f(x) - \sum_{k=0}^n \frac{x^k}{k!}\right| \le \frac{e^a\, a^{n+1}}{(n+1)!} \to 0 \quad \text{(Taylor-Lagrange)}, \quad R = +\infty
$$

$\forall x \in \mathbb{R}$ : $e^x = \sum&#95;{k\ge0} \frac{x^k}{k!}$, $R = +\infty$.

</div>

$$
\operatorname{ch} x = \sum_{k\ge0} \frac{x^{2k}}{(2k)!}, \ R = +\infty ; \qquad \operatorname{sh} x = \sum_{k\ge0} \frac{x^{2k+1}}{(2k+1)!}, \ R = +\infty
$$

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">⑤ Fonctions trigonométriques</span>

$$
\sin x = \sum_{n\ge0} \frac{(-1)^n x^{2n+1}}{(2n+1)!}, \ R = +\infty ; \qquad \cos x = \sum_{n\ge0} \frac{(-1)^n x^{2n}}{(2n)!}, \ R = +\infty
$$

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">⑥ La fonction $(1+x)^\alpha$</span>

$f(x) = (1+x)^\alpha$.

i) si $\alpha \in \mathbb{N}$ : $f(x) = (1+x)^\alpha = \sum&#95;{k=0}^{\alpha} \binom{\alpha}{k} x^k$ (formule du binôme de Newton).

ii) $\alpha \in \mathbb{R}\setminus\mathbb{N}$ : $f^{(k)}(x) = \alpha(\alpha-1)\cdots(\alpha-k+1)(1+x)^{\alpha-k}$ ; $\forall k \in \mathbb{N}$, $f^{(k)}(0) = \alpha(\alpha-1)\cdots(\alpha-k+1)$ ;

$$
Sf(x) = \sum_{k\ge0} \frac{\alpha(\alpha-1)\cdots(\alpha-k+1)}{k!} x^k
$$

$\left&#124;\frac{a&#95;{n+1}}{a_n}\right&#124; \to 1$ donc $R = 1$.

Taylor intégral :

$$
f(x) = \sum_{k=0}^n \frac{x^k}{k!} f^{(k)}(0) + \int_0^x \frac{(x-t)^n}{n!} f^{(n+1)}(t)\,dt
$$

Montrons que $\forall &#124;x&#124; < 1$, $R_n(x) \to 0$ :

$$
|R_n(x)| = \frac{|\alpha(\alpha-1)\cdots(\alpha-n)|}{n!}\left|\int_0^x (x-t)^n (1+t)^{\alpha-n-1}\,dt\right| \xrightarrow[n\to+\infty]{} 0, \quad \forall x \in \,]-1,1[
$$

Donc $\forall &#124;x&#124; < 1$ :

$$
f(x) = \sum_{n\ge0} \frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!} x^n, \qquad R = 1
$$

a) $\alpha = -\frac{1}{2}$ : $x \mapsto -x^2$ donne $\frac{1}{\sqrt{1-x^2}}$, puis $\arctan$ ; $x \mapsto x^2$ donne $\frac{1}{\sqrt{1+x^2}}$, puis $\operatorname{argsh}$.

</div>

(D'où le dse de $f(x) = (1+x)^\alpha$, $\alpha \in \mathbb{R}\setminus\mathbb{N}$.)

**Méthode de l'équation différentielle** : pour trouver le dse d'une fonction, on cherche une équation différentielle « simple » (le plus souvent linéaire du 1er ordre) vérifiée par cette fonction.

Rappels : équation différentielle linéaire du 1er ordre : $a \in \mathscr{E}(I,\mathbb{R})$, $x_0 \in I$, $\alpha_0 \in \mathbb{R}$ (ou $\mathbb{C}$).

1/ $y' - ay = 0$, $y(x_0) = \alpha_0$ admet une unique solution $\varphi \in \mathscr{D}(I)$ : $y = k e^A$, $A$ primitive de $a$. En effet $y' - ay = 0 \iff (y e^{-A})' = 0 \iff y = k e^A$.

2/ Idem : $y' - ay = b$, $a, b \in \mathscr{E}(I)$ : admet une unique solution avec condition initiale $\varphi(x_0) = \alpha_0$.

• Application : $f(x) = (1+x)^\alpha$, $\forall x > -1$ ; $f'(x) = \alpha(1+x)^{\alpha-1}$ ;

$$
(1+x)f'(x) - \alpha f(x) = 0, \qquad f(0) = 1
$$

sur $&#92;&#44;]-1,+\infty[$ (solution unique).

Dans un 2e temps, on part de l'équation différentielle avec ses conditions initiales et on cherche si cette équation différentielle admet une solution dseo.

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple — analyse-synthèse par équation différentielle</span>

**Analyse** : supposons qu'il existe une série entière de rayon $R > 0$, $y(x) = \sum a_n x^n$ ; alors $\forall x \in &#92;&#44;]-R,R[$, $y(x) = \sum a_n x^n$ ; $y(0) = a_0 = 1$. On dérive terme à terme (on peut dériver terme à terme une série entière sur $&#92;&#44;]-R,R[$) :

$$
(1+x)\sum_{n\ge1} n a_n x^{n-1} = \alpha \sum_{n\ge0} a_n x^n
$$

Par unicité du dse (identification) : $\forall n \ge 0$, $(n+1)a&#95;{n+1} + n a_n = \alpha a_n$, avec $a_0 = 1$ ; soit

$$
a_{n+1} = \frac{\alpha - n}{n+1}\, a_n \qquad (\star)
$$

d'où $a_n = \frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!}$ ;

$$
y(x) = 1 + \sum_{n\ge1} \frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!} x^n
$$

</div>

**Synthèse** : est-ce que $R > 0$ ? d'où $R = 1$ et tous les coefficients calculés : $\left&#124;\frac{a&#95;{n+1}}{a_n}\right&#124; \to 1$. On déduit :

$$
\forall x \in \,]-1,1[,\quad (1+x)^\alpha = \sum_{n\ge0} \frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!} x^n
$$

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple (méthode de l'équation différentielle)</span>

Dse de $y(x) = \frac{\arcsin x}{\sqrt{1-x^2}}$, $x \in &#92;&#44;]-1,+1[$.

$\sqrt{1-x^2}&#92;&#44; y = \arcsin x$ ; on en déduit $y'\sqrt{1-x^2} - \frac{x}{\sqrt{1-x^2}}y = \frac{1}{\sqrt{1-x^2}}$, soit

$$
(1-x^2)y' - xy = 1 \quad \text{sur } \,]-1,+1[,\qquad y(0) = 0
$$

(c'est une solution unique). Cette équation admet-elle une solution dseo ?

**Analyse** : $y(x) = \sum a_n x^n$, $R > 0$, $a_0 = 0$. $(1-x^2)\sum n a_n x^{n-1} - x\sum a_n x^n = 1$ ; en vertu de l'unicité du dse, on procède à l'identification (une série entière est dérivable terme à terme sur $&#92;&#44;]-R,R[$) :

$$
a_1 = 1 ; \quad 2a_2 - a_0 = 0 ; \quad \forall n \ge 1,\ (n+1)a_{n+1} - (n-1)a_{n-1} - a_{n-1} = 0
$$

soit $a&#95;{n+1} = \frac{n}{n+1} a&#95;{n-1}$.

$n = 2p$ : $a&#95;{2p} = 0$ (car $a_0 = 0$) ; $n = 2p-1$ : $a&#95;{2p+1} = \frac{2p}{2p+1}a&#95;{2p-1}$, avec $a_1 = 1$, d'où

$$
a_{2n+1} = \frac{(2n)(2n-2)\cdots 2}{(2n+1)(2n-1)\cdots 3}
$$

**Synthèse** ($x \ge 0$) : $&#124;a&#95;{2n+1} x^{2n+1}&#124; \le \frac{2n}{2n+1}&#124;a&#95;{2n-1}&#124; x^2 x^{2n-1} = x^2 \cdot \frac{2n}{2n+1} a&#95;{2n-1}x^{2n-1}$ ; $\forall &#124;x&#124; < 1$ convergence, $\forall &#124;x&#124; > 1$ divergence ; d'où $R = 1$.

</div>

### 7) Dse de fonctions rationnelles

**a) Dse de $\frac{1}{(1-z)^n}$, $n \ge 1$, $&#124;z&#124; < 1$**

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Lemme</span>

$\forall z \in D(0,1)$, $\forall n \in \mathbb{N}^&#42;$,

$$
\frac{1}{(1-z)^n} = \sum_{q\ge0} \binom{n+q-1}{n-1} z^q
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $\varphi : t \mapsto \frac{1}{1-t}$, pour $&#124;z&#124; < 1$, $&#124;t&#124; < 1$ : $\frac{1}{1-z} = \sum&#95;{n\ge0} z^n$. $\varphi(t) = \sum&#95;{k\ge0} t^k$ ; $\varphi^{(n)}(t) = \frac{n!}{(1-t)^{n+1}}$ (récurrence). $\forall t \in [0,z]$ :

$$
\varphi(t) = \sum_{p=0}^{n-1} \frac{\varphi^{(p)}(0)}{p!} t^p + \int_0^t \frac{(t-u)^{n-1}}{(n-1)!}\varphi^{(n)}(u)\,du
$$

d'où

$$
\frac{n!\, z^{n+1}}{(1-z)^{n+1}} = \varphi^{(n)}(z) - \cdots
$$

i.e. :

$$
\frac{1}{(1-t)^n} = \sum_{p=n-1}^{\infty} \frac{p(p-1)\cdots(p-n+2)}{(n-1)!} t^{p-(n-1)}
$$

</div>

Si $t = 1$ :

$$
\frac{1}{(1-z)^n} = \sum_{p=n-1}^{\infty} \frac{p(p-1)\cdots(p-n+2)}{(n-1)!} z^{p-n+1} = \sum_{q\ge0} \frac{(q+n-1)(q+n-2)\cdots(q+1)}{(n-1)!} z^q = \sum_{q\ge0} \binom{n+q-1}{n-1} z^q
$$

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire</span>

$a \in \mathbb{C}^&#42;$ : alors $\forall z$, $&#124;z&#124; < &#124;a&#124;$,

$$
\frac{1}{(z-a)^n} = \frac{1}{(-a)^n\left(1-\frac{z}{a}\right)^n} = \frac{1}{(-a)^n}\sum_{q\ge0} \binom{n+q-1}{q}\left(\frac{z}{a}\right)^q, \qquad R = |a|
$$

</div>

**b) Cas général d'une fraction rationnelle**

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

Soit $F$ une fraction rationnelle n'admettant pas $0$ pour pôle ; alors $F$ est dseo en $0$, et $F$ coïncide avec la somme de la série entière sur $D(0,\rho)$ où $\rho$ est le minimum des modules des pôles, et le rayon de convergence de la série entière est égal à $\rho$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Rappel (décomposition en éléments simples sur $\mathbb{C}$)</span>

$F$ fraction rationnelle, pôles $a_1,\dots,a_p$ distincts, de multiplicités $m_k$ : alors

$$
F(z) = E(z) + \sum_{k=1}^{p}\sum_{j=1}^{m_k} \frac{a_{k,j}}{(z-a_k)^j}, \qquad E \in \mathbb{C}[X]
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\forall a \in \mathbb{C}^&#42;$, $\forall z$, $&#124;z&#124; < &#124;a&#124;$ : $\frac{1}{(z-a)^n}$ est dseo en $0$ sur $D(0,&#124;a&#124;)$. D'après le théorème sur les sommes de séries entières, on déduit que $F = S$ (somme de la série entière) sur $D(0,\rho)$, $\rho = \min &#124;a_i&#124;$. On montre que $\rho = R$. On a $\rho \le R$. Si $\rho < R = &#124;a&#95;{i_0}&#124; = \min&#124;a_i&#124;$ : $S$ est continue sur $D(0,R)$ (d'où bornée sur tout compact inclus dans $D(0,R)$), donc $S$ bornée sur $\Delta(a&#95;{i_0},\rho+\varepsilon) \subset D(0,R)$. Or $F$ n'est pas bornée dans tout voisinage de $a&#95;{i_0}$ : $\lim&#95;{z\to a&#95;{i_0}}&#124;F(z)&#124; = +\infty$, et $\lim&#95;{z\to a&#95;{i_0},\ z\in D\cap\Delta}&#124;S(z)&#124; = +\infty$ : absurde. Donc $\rho = R$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple (somme d'une série entière en un point du bord)</span>

$f(x) = 1 - \sqrt{1-x}$. 1/ $f$ est dseo en $0$ : $f(x) = \sum a_n x^n$ ; 2/ montrer que $\sum a_n = 1$.

$$
(1+x)^\alpha = 1 + \sum_{n\ge1} \frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!} x^n, \quad |x|<1
$$

$$
\frac{1}{\sqrt{1-x}} = 1 + \sum_{n\ge1} \frac{1\cdot3\cdot5\cdots(2n-3)}{2^n\, n!} x^n, \quad |x|<1
$$

Or $f(0) = 0$, donc

$$
f(x) = \sum_{n\ge1} \frac{1\cdot3\cdot5\cdots(2n-3)}{2^n\, n!} x^n
$$

Montrons que $\sum a_n$ converge (les $a_n$ sont positifs) : on déduit que $\forall x \in [0,1[$, $&#124;a_n x^n&#124; \le a_n x^n$ avec $\sum a_n$ convergente, d'où la convergence normale (donc uniforme) de $\sum a_n x^n$ sur $[0,1[$. Et alors (théorème d'Abel)

$$
\lim_{x\to1^-} \sum a_n x^n = \sum a_n = \lim_{x\to1^-} f(x) = 1
$$

Équivalent : $\frac{a&#95;{n+1}}{a_n} = \frac{2n-1}{2(n+1)} = \left(1-\frac{1}{2n}\right)\left(1+\frac{1}{n}\right)^{-1} = \left(1-\frac{1}{2n}\right)\left(1-\frac{1}{n}+O\left(\frac{1}{n^2}\right)\right) = 1 - \frac{3}{2n} + O\left(\frac{1}{n^2}\right)$ ; il existe $K > 0$ tel que $a_n \sim \frac{K}{n^{3/2}}$ ; donc $\sum a_n$ converge et $\lim&#95;{x\to1^-} f(x) = \sum a_n = 1$.

</div>

### 8) Exponentielle complexe

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (exponentielle complexe)</span>

On appelle **exponentielle complexe** de $z \in \mathbb{C}$, notée $e^z$, la somme de la série

$$
\sum_{n\ge0} \frac{z^n}{n!}
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (convergence)</span>

$\sum \frac{z^n}{n!}$ converge absolument $\forall z \in \mathbb{C}$ (d'Alembert).

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Proposition</span>

$\exp : \mathbb{C} \to \mathbb{C}$, $z \mapsto \exp(z) = \sum&#95;{n\ge0} \frac{z^n}{n!}$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (propriété fondamentale $e^{a+b} = e^a e^b$)</span>

Résultat « bête » des séries entières : $e^a = \sum \frac{a^n}{n!}$ (cv), $e^b = \sum \frac{b^n}{n!}$ (cv). Produit de Cauchy :

$$
\sum c_n \text{ avec } c_n = \sum_{k=0}^n \frac{a^k}{k!}\frac{b^{n-k}}{(n-k)!} = \frac{(a+b)^n}{n!}
$$

d'où $e^{a+b} = e^a e^b$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Conséquences</span>

1) $\forall z \in \mathbb{C}$, $e^z \ne 0$ et $e^{-z} = \frac{1}{e^z}$ ;

2) $\forall n \in \mathbb{Z}$, $\forall z \in \mathbb{C}$ : $(e^z)^n = e^{nz}$ ;

3) $&#124;e^z&#124; = e^{\operatorname{Re} z}$ ;

4) $&#124;e^z&#124; = 1 \Rightarrow z \in i\mathbb{R}$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$e^z = e^{x+iy} = e^x e^{iy}$ ; $1 = e^z e^{-z} = e^x e^{-x}$, donc $e^x \ne 0$ et $e^{-x} = \frac{1}{e^x}$. $\forall z = x+iy$ : $&#124;e^z&#124; = &#124;e^x&#124;&#92;&#44;&#124;e^{iy}&#124; = e^x = e^{\operatorname{Re} z}$ (car $&#124;e^{iy}&#124; = 1$).

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

L'application $(\mathbb{C},+) \to (\mathbb{C}^&#42;,\times)$, $z \mapsto e^z$, est un **morphisme de groupe**, continu, **surjectif** et **non injectif**.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Lemme (dérivation composée avec une série entière)</span>

$f \in \mathcal{C}^0(I,\mathbb{C})$, $I$ intervalle de $\mathbb{R}$ ; $\sum a_n z^n$, $R > 0$ ; $S : D(0,R) \to \mathbb{C}$, $S(z) = \sum a_n z^n$. On suppose $f(I) \subset D(0,R)$. Alors $t \mapsto S(f(t)) = \sum a_n f(t)^n$ est dérivable, et

$$
\forall t \in I,\quad (S\circ f)'(t) = \sum_{n\ge1} n a_n f(t)^{n-1} f'(t)
$$

On utilise la dérivation en chaîne : $(S\circ f)'(t) = f'(t)&#92;&#44; S'(f(t))$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration du lemme</span>

- $\forall t \in I$, $&#124;f(t)&#124; \le R$, donc $\sum a_n &#124;f(t)&#124;^n$ converge absolument ;

- on va appliquer le théorème de dérivabilité terme à terme à $u_n(t) = a_n f(t)^n$. La dérivée est une notion locale : $\forall t \in I$, on prend un segment $&#92;&#44;]i,j[$ contenant $t$.

1/ $\forall n$, $u_n \in \mathcal{C}^1([i,j],\mathbb{C})$ ;

2/ $\exists t \in &#92;&#44;]i,j[$ tel que $\sum a_n (f(t))^n$ converge (car $\forall t \in I$, $\sum a_n&#124;f(t)&#124;^n$ converge) ;

3/ $\sum u_n'$ : $\sum n a_n (f'(t))(f(t))^{n-1}$ ; $\exists \Pi > 0\ \forall t \in [i,j]$, $&#124;f(t)&#124; < R$ et $&#124;f'(t)&#124; \le \Pi$ ;

$$
\forall t \in [i,j],\quad n|a_n||f'(t)||f(t)|^{n-1} \le \Pi\, n |a_n| R^{n-1}
$$

$\sum u_n'$ converge normalement (donc uniformément) sur $[i,j]$. D'où $\sum u_n$ est dérivable sur $&#92;&#44;]i,j[$ et $\sum u_n'(t) = (\sum u_n(t))'$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Application</span>

$a_n = \frac{1}{n!}$, $e^z = \sum \frac{z^n}{n!}$, $R = +\infty$. Si $f \in \mathcal{C}^1(I,\mathbb{C})$, alors $t \mapsto e^{f(t)}$ est dérivable et $(e^{f(t)})' = f'(t) e^{f(t)}$.

Justification :

$$
(e^{f(t)})' = \sum_{n\ge1} \frac{1}{n!} n f(t)^{n-1} f'(t) = \sum_{n\ge1} \frac{1}{(n-1)!} (f(t))^{n-1} f'(t) = e^{f(t)} f'(t)
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration du théorème (morphisme, continuité, surjectivité, non-injectivité)</span>

1/ $e^{a+b} = e^a e^b$ : morphisme de groupe $(\mathbb{C},+) \to (\mathbb{C}^&#42;,\times)$.

2/ $z \mapsto \sum \frac{z^n}{n!}$ est continue car $R = +\infty$, et la somme d'une série entière est continue sur le disque de convergence.

3/ Surjectivité : montrons que $\forall z_0 \in \mathbb{C}^&#42;$, il existe $z$ tel que $e^z = z_0$. Posons, pour $t \in [0,1]$, <span class="trnote" data-type="inferé" data-page="040">$f(t) = (1-t) + t z_0$</span> ; $\forall t \in [0,1]$, $f(t) \ne 0$ ; posons

$$
\varphi(t) = \int_0^t \frac{f'(u)}{f(u)}\,du
$$

$\varphi \in \mathcal{C}^1([0,1],\mathbb{C})$ ; $\varphi'(t) = \frac{f'(t)}{f(t)}$, i.e. $f'(t) - f(t)\varphi'(t) = 0$ ; $(e^{-\varphi})' = -\varphi' e^{-\varphi}$, donc $(f e^{-\varphi})' = 0$ ; $f(t)e^{-\varphi(t)} = f(0)e^{-\varphi(0)} = 1$ ; d'où $f(1)e^{-\varphi(1)} = 1$, i.e. $z_0 = e^{\varphi(1)}$.

Précisons pour $z_0 < 0$ : il existe $\alpha \in \mathbb{C}$ tel que $e^{\alpha} = i$ ; alors $e^{2\alpha} = -1$. Non-injectivité : $e^z = 1$ admet $z = 0$ et $z = 4\alpha \ne 0$ (car $e^{4\alpha} = (e^{2\alpha})^2 = 1$), donc exp n'est pas injective.

</div>

Alors $\varphi$ (restreinte) est un morphisme de groupe de $(\mathbb{R},+)$ vers $(\mathbb{C}^&#42;,\times)$, continu, surjectif, non injectif. On pose <span class="trnote" data-type="inferé" data-page="040">$\pi = \frac{\alpha}{2}$</span> où $\alpha = \inf(\operatorname{Ker}\varphi \cap \mathbb{R}&#95;+^&#42;)$.

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (propriétés de $z \mapsto e^{iz}$)</span>

- $\forall x \in \mathbb{R}$, $&#124;e^{ix}&#124; = 1$ ; $&#124;e^{iz}&#124; = 1 \iff \operatorname{Re} z = 0 \iff z \in i\mathbb{R}$ ;

- $(z,z') \in \mathbb{C}^2$ : $e^{i(z+z')} = e^{iz} e^{iz'}$ ;

- $\mathbb{C} \to \mathbb{C}^&#42;$, $z \mapsto e^{iz}$ est continue ; idem pour toute restriction ;

- $\forall z_0 \in \mathbb{U}$ ($&#124;z_0&#124; = 1$), $\exists x \in \mathbb{R}$ tel que $z_0 = e^{ix}$ ;

- non injectif : $e^{2i\pi} = 1 = e^{i0}$, avec $2\pi \ne 0$ ;

- $\operatorname{Ker}\varphi$ est un sous-groupe additif de $\mathbb{R}$, donc dense ou discret ; $\operatorname{Ker}\varphi = \varphi^{-1}(&#92;&#123;1&#92;&#125;)$ est fermé discret ; comme $\varphi$ n'est pas injectif, $\operatorname{Ker}\varphi \ne &#92;&#123;0&#92;&#125;$, donc $\alpha = \inf(\operatorname{Ker}\varphi \cap \mathbb{R}&#95;+^&#42;) > 0$ ; on pose $\pi = \frac{\alpha}{2}$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (argument)</span>

$z \in \mathbb{C}^&#42;$ : on appelle **argument** de $z$ tout élément de $\varphi^{-1}\left(\left&#92;&#123;\frac{z}{&#124;z&#124;}\right&#92;&#125;\right)$ (un représentant de cet ensemble).

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\theta \in \varphi^{-1}\left(\frac{z}{&#124;z&#124;}\right)$ : $e^{i\theta} = \frac{z}{&#124;z&#124;}$ ; $z = &#124;z&#124; e^{i\theta}$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Proposition (périodes de l'exponentielle)</span>

$\exp : \mathbb{C} \to \mathbb{C}^&#42;$, $z \mapsto e^z$ ; alors $\operatorname{Ker}\exp = 2i\pi\mathbb{Z}$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) $\forall k \in \mathbb{Z}$, $e^{2ik\pi} = (e^{2i\pi})^k = 1$ ; $e^{2i\pi} = 1$ ; $2i\pi \in \operatorname{Ker}\exp$.

2) $z \in \operatorname{Ker}\exp$ : alors $e^z = 1$ ; i.e. $\exists k \in \mathbb{Z}$ tel que $z = 2ik\pi$ ; donc $\operatorname{Ker}\exp \subset 2i\pi\mathbb{Z}$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Conséquences</span>

**Cons 1** : l'ensemble des périodes de $\varphi$ (exp) est $2\pi i \mathbb{Z}$.

**Cons 2** : $[0,2\pi[ \to \mathbb{C}^&#42;$, $x \mapsto e^{ix}$ est bijective, continue, et $\varphi^{-1}$ n'est pas continue.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration de Cons 2</span>

$e^z = z_0 \ne 0$ : $e^{x+iy} = &#124;z_0&#124;$, $e^x = &#124;z_0&#124;$, $x = \ln&#124;z_0&#124;$ ; $e^{iy} = \frac{z_0}{&#124;z_0&#124;}$, $y = \operatorname{Arg} z_0$ ; $z = \ln&#124;z_0&#124; + i(\theta_0 + 2k\pi)$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Proposition (formule d'Euler $e^{i\pi} = -1$)</span>

$$
e^{i\pi} = -1
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$(e^{i\pi/2})^2 = e^{2i\pi} = 1$, donc $e^{i\pi/2} = \pm i$ ; or $e^{i\pi/2} = \cos\frac{\pi}{2} + i\sin\frac{\pi}{2} \in &#92;&#123;-i,i&#92;&#125;$ ; d'où $e^{i\pi} = -1$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$$
e^{i\theta} = e^{i\theta'} \iff \theta - \theta' \in 2\pi\mathbb{Z}
$$

</div>

### 9) Définition et propriétés des fonctions circulaires

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (cosinus et sinus)</span>

$$
\mathbb{R} \to \mathbb{R}, \quad t \mapsto \operatorname{Re}(e^{it}) \ \text{notée}\ \cos
$$

$$
\mathbb{R} \to \mathbb{R}, \quad t \mapsto \operatorname{Im}(e^{it}) \ \text{notée}\ \sin
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Conséquence (dse de cos et sin)</span>

Comme $e^{it} = \sum&#95;{n\ge0} \frac{i^n t^n}{n!}$, on en déduit

$$
\cos t = \sum_{n\ge0} \frac{(-1)^n t^{2n}}{(2n)!}, \qquad \sin t = \sum_{n\ge0} \frac{(-1)^n t^{2n+1}}{(2n+1)!}, \qquad \forall t \in \mathbb{R} \ (R = +\infty)
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Proposition (propriétés immédiates)</span>

1/ cos est paire, sin est impaire ;

2/ sin et cos sont dans $\mathcal{C}^\infty(\mathbb{R},\mathbb{R})$ et $\forall k \in \mathbb{N}$, $\forall x \in \mathbb{R}$ : $\cos^{(k)} x = \cos\left(x + \frac{k\pi}{2}\right)$ ;

3/ $\forall t \in \mathbb{R}$ : $e^{it} = \cos t + i\sin t$ (définition) ; **formules d'Euler** :

$$
\cos t = \frac{e^{it}+e^{-it}}{2}, \qquad \sin t = \frac{e^{it}-e^{-it}}{2i}
$$

4/ $\cos(t+\pi) = -\cos t$ ; $\cos(\pi - t) = -\cos t$ ; $\sin(t+\pi) = -\sin t$ ; $\sin(\pi - t) = \sin t$ ;

5/ $\cos^2 t + \sin^2 t = 1$, $\forall t \in \mathbb{R}$.

</div>

(3/ $e^{-it} = \cos(-t) + i\sin(-t) = \cos t - i\sin t$. 4/ $e^{i(t+\pi)} = \cos(t+\pi)+i\sin(t+\pi) = e^{it}e^{i\pi} = -\cos t - i\sin t$ ; idem $e^{i(\pi-t)} = \cos(\pi-t)+i\sin(\pi-t) = -\cos t + i\sin t$. 5/ $&#124;e^{it}&#124; = 1 = e^{it}\overline{e^{it}} = (\cos t + i\sin t)(\cos t - i\sin t) = \cos^2 t + \sin^2 t = 1$.)

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (premier zéro positif de cos)</span>

$$
A = \{a \ge 0 \mid \cos a = 0\}
$$

$A$ admet un minimum et $\min A = \frac{\pi}{2}$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) Montrons que $\cos\frac{\pi}{2} = 0$ : $(e^{i\pi/2})^2 = e^{i\pi} = -1$ ; $e^{i\pi/2} = \cos\frac{\pi}{2} + i\sin\frac{\pi}{2} \in &#92;&#123;-i,i&#92;&#125;$ ; $\cos\frac{\pi}{2} = 0$ et $\sin\frac{\pi}{2} \in &#92;&#123;-1,1&#92;&#125;$.

2) Soit $a \ge 0$ tel que $\cos a = 0$ ; donc $\sin^2 a = 1$ et $\sin a \in &#92;&#123;-1,1&#92;&#125;$ ; $e^{ia} = i\sin a = \pm i$ ; $e^{2ia} = -\sin^2 a = -1$ ; $e^{4ia} = 1$. Or $4ia \in \operatorname{Ker}\exp = 2i\pi\mathbb{Z}$ donc $a \in \frac{\pi}{2}\mathbb{N}^&#42;$ ; $\min A = \frac{\pi}{2}$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Proposition ($2\pi$ période commune)</span>

$2\pi$ est une période commune à sin et cos.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$$
e^{i(t+2\pi)} = \cos(t+2\pi) + i\sin(t+2\pi) = e^{it}e^{2i\pi} = e^{it} = \cos t + i\sin t
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Variations de cosinus et de sinus</span>

Comme sin et cos sont $2\pi$-périodiques, il suffit de les étudier sur $[0,2\pi]$. Comme sin est impaire, il suffit de les étudier sur $[0,\pi]$. Comme cos est paire. Comme $\sin(\pi - x) = \sin x$ : symétrie d'axe $x = \frac{\pi}{2}$ sur $[0,\pi]$ ; $\cos(\pi - x) = -\cos x$ : symétrie du point $P\left(\frac{\pi}{2}, 0\right)$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$2\pi$ est la période commune à cos et sin.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Supposons qu'il existe $T\in]0;2\pi[$ période de sinus : $\forall x\in\mathbb{R}$, $\sin(x+T)=\sin x$. Pour $x=0$ : $\sin T=0$, donc $T=k\pi$. Alors $T=\pi$ : $\sin(x+\pi)=\sin x=-\sin x$, donc $\forall x\in\mathbb{R}$, $\sin x=0$, absurde car $\sin\frac{\pi}{2}=1$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

On retrouve ensuite toutes les formules usuelles de trigonométrie circulaire.

</div>

### 10) Fonctions circulaires complexes et hyperboliques complexes

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

Sinus complexe de $z$ :
$$
\sin z=\frac{1}{2i}\left(e^{iz}-e^{-iz}\right)=\sum_{n=0}^{+\infty}\frac{(-1)^n z^{2n+1}}{(2n+1)!}
$$

Cosinus :
$$
\cos z=\frac{1}{2}\left(e^{iz}+e^{-iz}\right)=\sum_{n=0}^{+\infty}\frac{(-1)^n z^{2n}}{(2n)!}
$$

Cosinus hyperbolique :
$$
\operatorname{ch}z=\frac{1}{2}\left(e^{z}+e^{-z}\right)=\sum_{n=0}^{+\infty}\frac{z^{2n}}{(2n)!}
$$

Sinus hyperbolique :
$$
\operatorname{sh}z=\frac{1}{2}\left(e^{z}-e^{-z}\right)=\sum_{n=0}^{+\infty}\frac{z^{2n+1}}{(2n+1)!}
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Les restrictions à $\mathbb{R}$ redonnent les fonctions connues.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

On a : $\operatorname{ch}(iz)=\cos z$, $\operatorname{sh}(iz)=i\sin z$, $\cos(iz)=\operatorname{ch}z$, $\sin(iz)=i\operatorname{sh}z$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$\cos$ et $\sin$ ne sont pas bornées sur $\mathbb{C}$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Lemme</span>

Toutes les formules de trigonométrie circulaire et hyperbolique subsistent avec $z\in\mathbb{C}$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

$$
\cos(z+z')=\frac{1}{2}\left(e^{z+z'}+e^{-z-z'}\right)=\frac{1}{2}\left(e^{z}e^{z'}+e^{-z}e^{-z'}\right)+\frac{1}{2}\left(e^{z}e^{-z'}+e^{-z}e^{z'}-e^{-z}e^{z'}-e^{z}e^{-z'}\right)
$$
$$
=\frac{1}{2}\left(e^{z}(e^{z'}+e^{-z'})+e^{-z}(e^{z'}-e^{-z'})\right)=\frac{1}{2}\left((e^{z}+e^{-z})(e^{z'}+e^{-z'})-(e^{z}-e^{-z})(e^{z'}-e^{-z'})\right)=\cos z\cos z'-\sin z\sin z'
$$

D'où, pour $z=x+iy$ :
$$
\sin z=\sin(x+iy)=\sin x\cos(iy)+\cos x\sin(iy)=\sin x\operatorname{ch}y+i\cos x\operatorname{sh}y
$$

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple — résoudre $\cos z=2$ sur $\mathbb{C}$</span>

Pour $z=x+iy$ : $\cos(x+iy)=\cos x\cos(iy)-\sin x\sin(iy)=\cos x\operatorname{ch}y-i\sin x\operatorname{sh}y$. L'équation $\cos z=2$ donne :
$$
e^{iz}+e^{-iz}=4,\qquad e^{2iz}+1-4e^{iz}=0,\qquad Z^2-4Z+1=0,\qquad \Delta=12,\qquad Z=\frac{4\pm\sqrt{12}}{2}=2\pm\sqrt{3}
$$
Donc $e^{iz}=2\pm\sqrt{3}$ et $e^{-iz}=2\mp\sqrt{3}$, d'où $\operatorname{ch}y=2$, c'est-à-dire $y=\pm\operatorname{Argch}2$, et finalement :
$$
x+iy=2k\pi\pm i\operatorname{Argch}2
$$

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple — résoudre $\sin z=\sin z_0$</span>

$$
e^{iz}-e^{-iz}=2i\sin z_0,\qquad e^{2iz}-1-2ie^{iz}\sin z_0=0
$$
$$
(e^{iz}-i\sin z_0)^2+\sin^2 z_0-1=0,\qquad (e^{iz}-i\sin z_0)^2-\cos^2 z_0=0
$$
$$
e^{iz}=\cos z_0+i\sin z_0=e^{iz_0},\qquad e^{iz}=-\cos z_0+i\sin z_0=-e^{-iz_0}
$$
$$
z=z_0+2k\pi,\qquad z=\pi-z_0+2k\pi
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

On définit $\tan z=\dfrac{\sin z}{\cos z}$ et $\cotan z=\dfrac{\cos z}{\sin z}$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple — résolution de « $\sin z=0$ » et « $\cos z=0$ »</span>

$\sin z=\sin(x+iy)=\sin x\operatorname{ch}y+i\cos x\operatorname{sh}y=0$ équivaut à $\sin x\operatorname{ch}y=0$ et $\cos x\operatorname{sh}y=0$, soit $x=k\pi$ et $y=0$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque — à quoi servent les séries entières</span>

(1) Trouver le rayon d'une série entière. (2) Trouver le développement en série entière des fonctions. (3) Trouver la somme d'une série entière.

Exemple : trouver le développement en série entière de $f:\mathbb{R}\to\mathbb{R}$, $x\mapsto\operatorname{ch}x\cos x$ (par série produit).

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple — développement en série entière de $x\mapsto\operatorname{ch}x\cos x$</span>

$\operatorname{ch}x=\cos(ix)$, donc :
$$
f(x)=\cos x\cos(ix)+\frac{1}{2}\left[\cos(1+i)x+\cos(1-i)x\right]=\frac{1}{2}\sum_{n=0}^{+\infty}(-1)^n\frac{(1+i)^{2n}+(1-i)^{2n}}{(2n)!}x^{2n}
$$

$1+i=\sqrt{2}e^{i\pi/4}$ ; $(1+i)^{2n}=(2e^{i\pi/4})^{2n}=2^ne^{in\pi/2}$ et $(1-i)^{2n}=2^ne^{-in\pi/2}$, d'où :
$$
f(x)=\frac{1}{2}\sum_{n=0}^{+\infty}(-1)^n\frac{2^n}{(2n)!}\cos\frac{n\pi}{2}\,x^{2n}
$$

Pour $n$ impair, $\cos\frac{n\pi}{2}=0$ ; pour $n$ pair :
$$
f(x)=\sum_{p=0}^{+\infty}(-1)^p\frac{2^{2p}}{(4p)!}x^{4p}
$$

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple — équation différentielle</span>

Pour $f(x)=\operatorname{ch}x\cos x$ :
$$
f'(x)=\operatorname{sh}x\cos x-\operatorname{ch}x\sin x
$$
$$
f''(x)=\operatorname{ch}x\cos x-\operatorname{sh}x\sin x-\operatorname{sh}x\sin x-\operatorname{ch}x\cos x=f(x)-2\operatorname{sh}x\sin x-\operatorname{ch}x\cos x
$$
$$
f'''(x)=f'(x)+f(x)-2\operatorname{ch}x\sin x-3\operatorname{sh}x\cos x=-2\operatorname{sh}x\cos x-3\operatorname{ch}x\sin x+\operatorname{ch}x\cos x
$$

puis $f^{(4)}(x)=\ldots$, d'où :
$$
f^{(4)}+4f=0,\qquad f(0)=1,\quad f'(0)=f''(0)=f'''(0)=0
$$
$$
\Rightarrow\text{ solution }(\cos x\operatorname{ch}x)
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque (point de vue analytique)</span>

Supposons $y=\sum&#95;{n=0}^{+\infty}a_nx^n$ solution.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$$
y^{(4)}+a_1y'''+a_2y''+a_3y'+a_4y=b
$$
avec <span class="trnote" data-type="corrigé" data-page="043" data-note="coefficients en escalier ℰ(i,𝕂) sur le scan">$a_1,a_2,a_3,a_4,b \in \mathcal{E}(i,\mathbb{K})$</span>. Pour $x_0\in I$ :
$$
y(x_0)=a_0,\quad y'(x_0)=a_0',\quad y''(x_0)=a_0'',\quad y'''(x_0)=a_0'''
$$
alors il existe une seule solution.

</div>

### 11) Sommes de séries entières

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple — somme de $\sum P(n)x^n/n!$</span>

Soit $P\in\mathbb{K}[X]$, $\deg P=d$, $a_n=\dfrac{P(n)}{n!}$ :
$$
\left|\frac{a_{n+1}}{a_n}\right|=\left|\frac{P(n+1)}{n+1}\cdot\frac{n!}{P(n)}\right|\to0,\qquad R=+\infty
$$

On utilise la base échelonnée $(1,X)$, $X(X-1)$, $X(X-1)(X-2)$, \ldots, $X(X-1)\cdots(X-d+1)$ des polynômes de degré $\le d$ : $P(X)=c_0+c_1X+\cdots+c_dX(X-1)\cdots(X-d+1)$, d'où $P(n)=c_0+c_1n+\cdots+c_dn(n-1)\cdots(n-d+1)$ et :
$$
\frac{P(n)}{n!}x^n=c_0\frac{x^n}{n!}+c_1x\frac{x^{n-1}}{(n-1)!}+\cdots+c_dx^d\frac{x^{n-d}}{(n-d)!}
$$
$$
S(x)=c_0\sum_{n\ge0}\frac{x^n}{n!}+c_1x\sum_{n\ge1}\frac{x^{n-1}}{(n-1)!}+\cdots+c_dx^d\sum_{n\ge d}\frac{x^{n-d}}{(n-d)!}=\left(\sum_{k=0}^{d}c_kx^k\right)e^x
$$

Exemple : $\sum&#95;{n\ge2}\dfrac{n^2}{(n-1)!}=\sum&#95;{n\ge0}\dfrac{(n+1)^2}{n!}=\sum&#95;{n\ge0}\dfrac{n^2+2n+1}{n!}$ ; or $(n+1)^2=n(n-1)+3n+1$, donc :
$$
\sum_{n\ge2}\frac{n^2}{(n-1)!}=\sum_{n\ge2}\frac{1}{(n-2)!}+3\sum_{n\ge1}\frac{1}{(n-1)!}+\sum_{n\ge0}\frac{1}{n!}=e+3e+e=5e
$$

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple — somme de $\sum P(n)x^n$, $R=1$</span>

Base $(1,X+1)$, $(X+1)(X+2)$, \ldots, $(X+1)\cdots(X+d)$ : $P(n)=c_0+c_1\binom{n+1}{1}+\cdots+c_d\binom{n+d}{d}$, d'où pour $x\in]-1,1[$ :
$$
S(x)=c_0\sum_{n\ge0}x^n+c_1\sum_{n\ge0}\binom{n+1}{1}x^n+\cdots+c_d\sum_{n\ge0}\binom{n+d}{d}x^n
$$

Pour $x$ complexe, $&#124;x&#124;<1$ : $\dfrac{1}{1-x}=\sum&#95;{n\ge0}x^n$, et en dérivant terme à terme :
$$
\frac{1}{(1-x)^k}=\sum_{n\ge0}\binom{n+k-1}{k-1}x^n=\left(\frac{1}{1-x}\right)^k
$$
$$
\frac{2}{(1-x)^3}=\sum_{n\ge0}(n+1)(n+2)x^n=\left(\frac{1}{1-x}\right)^3,\qquad
\frac{d!}{(1-x)^{d+1}}=\sum_{n\ge0}(n+1)\cdots(n+d)x^n=\left(\frac{1}{1-x}\right)^{d+1}
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$$
S(x)=\sum_{k=0}^{+\infty}\frac{k!\operatorname{ch}k}{(1-x)^{k+1}}
$$

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple — contrôle</span>

Il n'existe pas de fonction continue $f:\mathbb{C}^{\ast}\to\mathbb{C}$ telle que $\forall z\in\mathbb{C}^{\ast}$, $e^{f(z)}=z$.

Démonstration « ab absurdo » : supposons qu'il existe $f\in\mathcal{C}^0(\mathbb{C}^{\ast},\mathbb{C})$ telle que $\forall z\in\mathbb{C}^{\ast}$, $e^{f(z)}=z$. En se ramenant à une variable réelle : pour $x=e^{it}$, $\forall t\in\mathbb{R}$, $e^{f(e^{it})-it}=1$. Or on connaît $\operatorname{Ker}\exp$ : $f(e^{it})-it\in2\pi i\mathbb{Z}$ (continue en $t$). Posons $\varphi(t)=\dfrac{f(e^{it})-it}{2\pi i}\in\mathbb{Z}$, continue. D'après Darboux et le théorème des valeurs intermédiaires, $\varphi$ est constante. Donc $\forall t$, $f(e^{it})-it=2k\pi i$ ; mais $f(e^{i(t+2\pi)})-i(t+2\pi)=f(e^{it})-it-2\pi i$, d'où $2\pi i=0$, absurde.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple — rayons de convergence</span>

Soit $(a_n)$ avec $\forall n$, $a_n\neq0$ ; $\lim\dfrac{a&#95;{n+1}}{a_n}=\ell\in\overline{\mathbb{R}}^{+}$ (rayon de $\sum a_nz^n$) et $\lim\dfrac{a_n}{a&#95;{n+1}}=\ell$. Alors $\dfrac{a&#95;{2n+2}}{a&#95;{2n+1}}\to\ell$ et $\dfrac{a&#95;{2n+1}}{a&#95;{2n}}\to\ell$, donc $a&#95;{2n+2}\simeq\ell a&#95;{2n+1}$ et $a&#95;{2n+2}\simeq\ell^2a&#95;{2n}$, et :
$$
\left|\frac{a_{2n+2}}{a_{2n}}\right||z|^2=\left|\frac{a_{2n+2}}{a_{2n+1}}\cdot\frac{a_{2n+1}}{a_{2n}}\right||z|^2\to\ell^2|z|^2
$$
d'où $R\left(\sum a&#95;{2n}z^{2n}\right)=\dfrac{1}{\sqrt{\ell^2}}$, et de même $R\left(\sum a&#95;{2n+1}z^{2n+1}\right)=\dfrac{1}{\sqrt{\ell^2}}$, avec :
$$
\sum a_nz^n=\sum a_{2n}z^{2n}+z\sum a_{2n+1}z^{2n}
$$

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition — séries entières disjointes</span>

On dit que deux séries entières $\sum a_nz^n$ et $\sum b_nz^n$ sont **disjointes** si :
1) $\forall p\in\mathbb{N}$, $a_p\neq0\Rightarrow b_p=0$ ;
2) $\forall q\in\mathbb{N}$, $b_q\neq0\Rightarrow a_q=0$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Si $\sum a_nz^n$ et $\sum b_nz^n$ sont deux séries entières disjointes, alors le rayon de $\sum(a_n+b_n)z^n$ est $R$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple (Mines)</span>

$P$ polynôme de degré $p$ ($P\in\mathbb{C}&#95;p[X]$) ; on suppose que $P$ a $p$ racines distinctes. Soit $\sum a_kx^k$ de rayon $R$ ; on suppose que $D(0,R)$ contient les $p$ racines. Pour tout $n$, $R_n$ est le reste de la division euclidienne de $x^n$ par $P$. Quelle est la nature de $R_n$ ?

$$
\sum_{k=0}^{n}a_kx^k=Q_n(x)P(x)+R_n(x)=S_n(x)
$$
$$
\sum_{k=0}^{\infty}a_kx^k-R_n(x)=S_n(x)
$$
<span class="trnote" data-type="inferé" data-page="044">$\sum&#95;{k=n+1}^{\infty}a_kx^k=R_n(x)$</span>

$R_n(x_i)\to\sum&#95;{k=0}^{\infty}a_kx_i^k$ pour tout $i\in\llbracket1,p\rrbracket$ ; quand $n\to+\infty$, $(R_n)$ converge uniformément, alors $R&#95;\infty=0$. On montre Cauchy à partir d'un autre Cauchy : $\forall\varepsilon\ \exists N\ \forall n,m\ge N$, $\forall x\in D(0,R)$ :
$$
\|R_{n+m}-R_n\|+\sum|S_{n+m}(x)-S_n(x)|\le\varepsilon
$$

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple — intégrale de $x^{-x}$</span>

Montrer que <span class="trnote" data-type="inferé" data-page="044" data-note="résultat peu lisible, cohérent avec le calcul ci-dessous">$\int_0^1x^{-x}dx=\sum&#95;{n=0}^{+\infty}\frac{1}{(n+1)^{n+1}}$</span>.

En effet $x^{-x}=e^{-x\ln x}=\sum&#95;{n=0}^{+\infty}\frac{(-x\ln x)^n}{n!}=\sum&#95;{n=0}^{+\infty}\frac{(-1)^nx^n(\ln x)^n}{n!}$, et $\left&#124;\frac{(-x\ln x)^n}{n!}\right&#124;\le\frac{M}{n!}$ car $x\mapsto-x\ln x$ est continue sur $[0,1]$ ; la série $\sum&#95;{n=0}^{+\infty}\frac{(-x\ln x)^n}{n!}$ converge normalement sur $[0,1]$ et ses termes sont continus sur $[0,1]$, donc :
$$
\int_0^1x^{-x}dx=\sum_{n=0}^{\infty}\frac{(-1)^n}{n!}\int_0^1x^n(\ln x)^ndx
$$
avec, par intégrations par parties :
$$
\int_0^1x^n(\ln x)^ndx=\left[\frac{x^{n+1}}{n+1}(\ln x)^n\right]_0^1-\frac{n}{n+1}\int_0^1x^n(\ln x)^{n-1}dx=\cdots=\frac{(-1)^nn!}{(n+1)^{n+1}}
$$

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple — dse de $\ln(1+x+x^2)$ ; justifier $\ln 2=\sum&#95;{n=0}^{+\infty}\frac{(-1)^n}{n+1}$</span>

(1) fraction rationnelle : dérivation ou intégration, ce qui ramène à des fonctions rationnelles ; (2) équation différentielle.

**Attention**

Pour $f(x)=\ln(1+x+x^2)$ :
$$
f'(x)=\frac{2x+1}{1+x+x^2}=\frac{(2x+1)(1-x)}{1-x^3}=\frac{-2x^2+2x+1}{1-x^3}=(-2x^2+2x+1)\sum_{n\ge0}x^{3n}
$$
$$
=\sum_{n\ge0}x^{3n}+\sum_{n\ge0}x^{3n+1}-2\sum_{n\ge0}x^{3n+2}=\sum_{n\ge0}a_nx^n,\qquad\forall x\ |x|<1,\quad a_{3n}=1,\ a_{3n+1}=1,\ a_{3n+2}=-2
$$
puis :
$$
f(x)=\int_0^xf'(t)dt=\sum_{n\ge0}a_n\frac{x^{n+1}}{n+1}=\sum_{n\ge1}a_{n-1}\frac{x^n}{n}
$$

Justification de $\ln 2=\sum&#95;{n\ge0}\frac{(-1)^n}{n+1}$ : pour $u\in[0,1]$,
$$
\frac{1}{1+u}=\sum_{n=0}^{\infty}(-u)^n,\qquad
\int_0^1\frac{du}{1+u}=\int_0^1\sum_{k\ge0}(-u)^kdu+\int_0^1\frac{(-u)^{n+1}}{1+u}du=\sum_{k\ge0}\frac{(-1)^k}{k+1}
$$

</div>

<!-- page vierge (lecture par transparence du recto) -->

## XIII. Fiches de méthodes, tableaux et exercices

### 1) Intégration — plan de méthodes

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Méthodes</span>

- Majoration d'intégrales d'une fonction $\mathcal{C}^1$ : a) $f'(x)\le x\int_a^x f''$ avec $f(a)=0$.
- Limite d'une intégrale : a) par barycentre — utiliser la linéarité de l'intégrale pour mettre en évidence une intégrale qui tend vers 0, en utilisant la continuité et la relation de Chasles ; b) limite sur un paramètre — un changement de variable pour sortir le paramètre, voire peut-être une majoration (ou une minoration) afin de simplifier l'expression, cela peut aboutir à une intégrale impropre ; c) intégration par parties pour sortir une fonction du paramètre, plus majoration.
- Majoration d'intégrales : a) intégration d'inégalité ; b) étude des variations portant sur la variable de la borne supérieure.
- Relations de comparaison : a) <span class="trnote" data-type="inferé" data-page="046" data-note="exposant inféré : O(1/|x|^{n-1})">$\int_x^{+\infty}\frac{1}{t^n}=O\left(\frac{1}{\lvert x\rvert^{n-1}}\right)$</span> ; b) intégration des relations de comparaison ; c) si l'on a $f$ et $g$, montrer que $&#124;f-g&#124;=o(g)$ pour $x$ grand ; d) si l'on a $f_n$, par intégration par parties on essaie de sortir le paramètre.
- Calcul d'intégrale : a) les fonctions trigonométriques peuvent être remplacées par des fonctions rationnelles en utilisant la règle de Bioche.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Méthodes (suite)</span>

- $\int_a^b\frac{\cos u}{u}du$ ; $\int_a^{+\infty}\frac{\cos u}{u}du$ converge ; $\int_a^{+\infty}\frac{\sin u}{u}du$ converge.
- $\int_0^b\frac{\cos u}{u}du=\int_0^b\frac{\cos u-1}{u}du$ (converge) $+\int_0^b\frac{1}{u}du$.
- $\int_a^b f(n\sin x)dx$ ; $\int_a^b f(y)g$ périodique : on pose $u=\pi-x$ et on décompose.

</div>

### 2) Tableau récapitulatif des fonctions usuelles développables en série entière

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Tableau récapitulatif (fascicule 5, p. 134)</span>

- $\forall x\in\mathbb{R}$, $e^x=\sum&#95;{n=0}^{+\infty}\frac{x^n}{n!}$, $R=+\infty$ ;
- $\forall x\in\mathbb{R}$, $e^{-x}=\sum&#95;{n=0}^{+\infty}(-1)^n\frac{x^n}{n!}$, $R=+\infty$ ;
- $\forall x\in\mathbb{R}$, $\operatorname{ch}x=\sum&#95;{n=0}^{+\infty}\frac{x^{2n}}{(2n)!}$, $R=+\infty$ ;
- $\forall x\in\mathbb{R}$, $\operatorname{sh}x=\sum&#95;{n=0}^{+\infty}\frac{x^{2n+1}}{(2n+1)!}$, $R=+\infty$ ;
- $\forall x\in\mathbb{R}$, $\cos x=\sum&#95;{n=0}^{+\infty}(-1)^n\frac{x^{2n}}{(2n)!}$, $R=+\infty$ ;
- $\forall x\in\mathbb{R}$, $\sin x=\sum&#95;{n=0}^{+\infty}(-1)^n\frac{x^{2n+1}}{(2n+1)!}$, $R=+\infty$ ;
- $\forall x\in]-1,1[$, $\frac{1}{1-x}=\sum&#95;{n=0}^{+\infty}x^n$, $R=1$ ;
- $\forall x\in]-1,1[$, $\frac{1}{1+x}=\sum&#95;{n=0}^{+\infty}(-1)^nx^n$, $R=1$ ;
- $\forall x\in]-1,1[$, $\ln(1-x)=-\sum&#95;{n=0}^{+\infty}\frac{x^{n+1}}{n+1}$, $R=1$ ;
- $\forall x\in]-1,1[$, $\ln(1+x)=\sum&#95;{n=0}^{+\infty}(-1)^n\frac{x^{n+1}}{n+1}$, $R=1$ ;
- $\forall x\in]-1,1[$, $(1+x)^{\alpha}=\sum&#95;{n=0}^{+\infty}\frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!}x^n$, $R=1$ ;
- $\forall x\in]-1,1[$, $\arctan x=\sum&#95;{n=0}^{+\infty}(-1)^n\frac{x^{2n+1}}{2n+1}$, $R=1$ ;
- $\forall x\in]-1,1[$, $\operatorname{Argth}x=\sum&#95;{n=0}^{+\infty}\frac{x^{2n+1}}{2n+1}$, $R=1$.

En utilisant le théorème d'Abel, on peut chercher les égalités qui se prolongent pour $x=1$ ou $x=-1$ (on a par exemple : $\ln 2=\sum&#95;{n=0}^{+\infty}\frac{(-1)^n}{n+1}$).

</div>

<!-- page vierge (lecture par transparence du recto) -->

### 3) Exercice — formule d'Euler pour la constante d'Euler

<ol class="enonces">
<li> Soit $\zeta(s)=\sum&#95;{n=1}^{+\infty}\frac{1}{n^s}$ ($s\gt1$) la fonction dzêta de Riemann, et $\gamma=\sum&#95;{n=1}^{+\infty}\left(\frac{1}{n}-\ln\left(1+rac{1}{n}\right)\right)$. Montrer que $\gamma=\sum&#95;{k=2}^{+\infty}\frac{(-1)^k}{k}\zeta(k)$ (Euler).</li>
</ol>

<!-- page vierge (lecture par transparence du recto) -->

<!-- page vierge (lecture par transparence du recto) -->

### 4) Problème — fonctions absolument monotones (sujet imprimé, énoncé série 13, 19-2-2019 E)

<ol class="enonces">
<li> Une fonction réelle $f$ d'une variable réelle $x$, définie sur l'intervalle ouvert $]a,b[$, fini ou non, est dite **absolument monotone (A.M.)** sur $]a,b[$ si elle est indéfiniment dérivable sur $]a,b[$ et si l'on a pour tout $x\in]a,b[$ $f(x)\ge0$ et $f^{(n)}(x)\ge0$, $f^{(n)}(x)$ étant la dérivée $n$-ième de $f(x)$, $n$ entier supérieur ou égal à 1.</li>
<li> **I.1°** Montrer que la somme et le produit de deux fonctions A.M. (définies sur le même intervalle) sont A.M.</li>
<li> **I.2°** Montrer que si la fonction $f(x)$ est A.M. sur $]a,b[$, la fonction $f'(x)$ est A.M. sur $]a,b[$.</li>
<li> **I.3°** Montrer que la fonction $-\operatorname{Log}(-x)$ est A.M. sur $]-1,0[$.</li>
<li> **I.4°** On considère la fonction $y(x)=\frac{1}{\sqrt{1-x^2}}$ pour $x\in]0,1[$. Former l'équation différentielle du premier ordre vérifiée par $y$ et l'utiliser pour démontrer que $y(x)$ est A.M. Montrer que $\operatorname{Arcsin}x$ est A.M. sur $]0,1[$.</li>
<li> **I.5°** Dans le cas où $a$ et $b$ sont finis, montrer qu'une fonction A.M. sur $]a,b[$ peut être prolongée sur $[a,b[$ en une fonction admettant des dérivées à droite de tous les ordres en $a$, toutes ces dérivées étant positives ou nulles. Que peut-on dire au point $b$ ?</li>
<li> **II.** On suppose dorénavant que $a$ est fini et que $a\lt0\lt b$. **II.1°** Soit $g$ une fonction indéfiniment dérivable sur $]a,b[$. Démontrer, par récurrence sur l'entier $n$, la formule suivante : $\forall y\in]a,b[$, $g(y)=g(0)+\frac{y}{1!}g'(0)+\cdots+\frac{y^n}{n!}g^{(n)}(0)+\int_0^y\frac{(y-t)^n}{n!}g^{(n+1)}(t)dt$ (on pourra utiliser une intégration par parties).</li>
<li> **II.2°** $f$ est une fonction définie et A.M. sur $]a,b[$. Soit $R_n(x)=\int_0^x\frac{(x-t)^n}{n!}f^{(n+1)}(t)dt$. a) Montrer que, pour $n$ fixé, le rapport $\frac{R_n(x)}{x^n}$ tend vers une limite quand $x$ tend vers 0 et est une fonction croissante de $x$ sur $]0,b[$. b) En déduire que la série entière $\sum&#95;{n=0}^{+\infty}\frac{f^{(n)}(0)}{n!}x^n$ converge vers $f(x)$ pour $x\in]0,b[$. c) Si $c=\inf(-a,b)$, montrer que la série entière $\sum&#95;{n=0}^{+\infty}\frac{f^{(n)}(0)}{n!}x^n$ converge vers $f(x)$ sur $]-c,+c[$.</li>
<li> **II.3°** D'après I.5°, $f$ peut être prolongée en une fonction $\tilde f$ sur $[a,b[$ indéfiniment dérivable sur $[a,b[$. Montrer que la série $\sum&#95;{n=0}^{+\infty}\frac{\tilde f^{(n)}(a)}{n!}(x-a)^n$ converge vers $\tilde f(x)$ sur $[a,b[$.</li>
<li> **II.4°** Montrer que si $f(x_0)=0$ avec $a\lt x_0\lt b$, on a $f(x)=0$ sur $]a,b[$. On suppose qu'il existe un entier $p$ et un réel $x_0\in]a,b[$ tels que $f^{(p)}(x_0)=0$. Que peut-on dire de $f$ ?</li>
<li> **II.5°** Montrer que si $b=+\infty$, ou bien $f$ est un polynôme, ou bien pour tout entier $K$, $\lim&#95;{x\to+\infty}\frac{f(x)}{x^K}=+\infty$.</li>
<li> **II.6°** Soit une suite &#92;&#123;f_n&#92;&#125; ($n\in\mathbb{N}$) de fonctions A.M. sur $]a,b[$. On suppose que la série $\sum&#95;{n=1}^{+\infty}f_n(x)$ converge pour tout $x\in]a,b[$. Montrer que la série $\sum&#95;{n=1}^{+\infty}f_n'(x)$ converge pour tout $x\in]a,b[$. <span class="trnote" data-type="illisible" data-page="051">(note en marge illisible)</span></li>
</ol>

<!-- fin de l'énoncé série 13 (mention manuscrite en marge de 051recto) -->

<!-- page vierge (lecture par transparence du recto) -->

<!-- page vierge (lecture par transparence du recto) -->

### 5) Transcendance de $e$ (Hermite 1873)

<ol class="enonces">
<li> On dit que $x\in\mathbb{R}$ (ou $\mathbb{C}$) est un **nombre algébrique** s'il est racine d'un polynôme à coefficients entiers. Dans le cas contraire, il est dit **transcendant**.</li>
<li> 1) Soit $P\in\mathbb{Z}[X]$, $m\in\mathbb{N}^{\ast}$, on pose $\Phi(x)=\frac{x^mP(x)}{m!}$. Montrer que $\Phi^{(j)}(0)\in\mathbb{Z}$ pour tout $j\in\mathbb{N}$. Montrer que $\Phi^{(j)}(0)$ est divisible par $m+1$ pour tout $j\in\mathbb{N}\setminus&#92;&#123;m&#92;&#125;$.</li>
<li> 2) On suppose que $e$ vérifie $\sum&#95;{k=0}^{m}a_ke^k=0$ où les $a_i\in\mathbb{Z}$ et $a_0a_m\neq0$. On veut montrer que cela conduit à une absurdité. Posons $f(x)=\frac{x^{p-1}(x-1)^p(x-2)^p\cdots(x-m)^p}{(p-1)!}$ où $p$ est un nombre premier tel que $p\ge\max(3,m+1,&#124;a_0&#124;)$. On introduit $F(x)=\sum&#95;{j=0}^{mp+p-1}f^{(j)}(x)$.
a) Vérifier que, pour $x\in]0,m[$, $&#124;f(x)&#124;\lt\frac{m^{mp+p-1}}{(p-1)!}$.
b) Exprimer $\int_0^je^{-x}f(x)dx$ au moyen de $F(0)$ et de $F(j)$.
c) Montrer que $\sum&#95;{j=0}^{m}a_je^j\int_0^je^{-x}f(x)dx=-\sum&#95;{j=0}^{m}\sum&#95;{i=0}^{mp+p-1}a_jf^{(i)}(j)$ ($\ast$).
d) Montrer que $f^{(i)}(j)$ est un entier divisible par $p$, sauf pour $j=0$ et $i=p-1$. Vérifier que $f^{(p-1)}(0)$ n'est pas divisible par $p$ lorsque $p\gt m$. En déduire que ($\ast$) est un entier non nul.
e) Montrer que $\left&#124;\sum&#95;{j=0}^{m}a_je^j\int_0^je^{-x}f(x)dx\right&#124;\lt1$ lorsque $p$ est bien choisi.
f) Conclure que $e$ est transcendant.</li>
</ol>

<!-- page vierge (lecture par transparence du recto) -->

### 6) Exercices d'analyse

<ol class="enonces">
<li> **Ex 1.** Montrer que $\lim&#95;{m\to+\infty}m\sin(2\pi e&#92;&#44;m!)\neq0$ ; en déduire que $e\notin\mathbb{Q}$.</li>
<li> **Ex 2.** Nature de la série $\sum u_n$ où $u_n=\sum&#95;{k=1}^{M}\frac{k}{n^2}f\left(\frac{k}{n^2}\right)$ et $f\in\mathcal{C}^2([0,1],\mathbb{R})$.</li>
<li> **Ex 3.** $\alpha\gt0$, $u_0\gt0$. On définit la suite $(u_n)&#95;{n\ge0}$ par : $\forall n\ge0$, $u&#95;{n+1}=u_ne^{-u_n^{\alpha}}$. Nature de la série $\sum u_n$.</li>
<li> **Ex 4.** $f\in\mathcal{C}(\mathbb{R}^2,\mathbb{R})$ telle que $\forall(\lambda,x,y)\in\mathbb{R}^3$, $f(\lambda x,\lambda y)=\lambda f(x,y)$. Soient $\sum x_n$ et $\sum y_n$ deux séries semi-convergentes. Montrer que $\sum x_n^2$ et $\sum y_n^2$ convergent. Montrer que $\sum&#95;{n\ge0}f^2(x_n,y_n)$ converge.</li>
<li> **Ex 5.** (Variante du théorème de Dini.) $(f_n)&#95;{n\ge0}$ suite d'applications de $[a,b]$ vers $\mathbb{R}$. On suppose que : 1) $(f_n)$ converge simplement sur $[a,b]$ vers $f$ continue ; 2) $\forall n$, $f_n$ est croissante. Montrer que la convergence de $(f_n)$ vers $f$ est uniforme sur $[a,b]$.</li>
</ol>

<!-- page vierge (lecture par transparence du recto) -->

### 7) Exercices (TD 11/1/95)

<ol class="enonces">
<li> **Ex 1.** Déterminer les fonctions continues $\varphi:[0,1]\to\mathbb{R}$ telles que : $\forall x\in[0,1]$, $\varphi(x)=\int_0^x\varphi(t-t^2)dt$.</li>
<li> **Ex 2.** $I_m=\int_0^{\pi/2}\frac{\sin(mx)}{\sin x}dx$, $K_n=\int_0^{\pi/2}\frac{\sin(nx)}{x}dx$. 1) Montrer que $\lim&#95;{n\to+\infty}(I_n-K_n)=0$. 2) Calculer $I&#95;{2n+1}$. 3) En déduire que $\int_0^{+\infty}\frac{\sin x}{x}dx=\frac{\pi}{2}$.</li>
<li> **Ex 3.** On donne les réels $a_0,\ldots,a_n,b_0,\ldots,b_n$. $f:\mathbb{R}\to\mathbb{R}$, $x\mapsto\sum&#95;{j=0}^{n}(a_j\cos jx+b_j\sin jx)$. On suppose que $f$ s'annule pour $2n+1$ réels distincts de $]0,2\pi[$. Montrer que $f=0$.</li>
<li> **Ex 4.** $f\in\mathcal{C}^2(\mathbb{R},\mathbb{R})$, $f$ bornée et $\lim&#95;{+\infty}f''=0$. Montrer que $\lim&#95;{+\infty}f'=0$ (on pourra introduire $\chi(x)=\sup&#95;{t\ge x}&#124;f''(t)&#124;$).</li>
<li> **Ex 5.** $f\in\mathcal{C}^1([0,+\infty[,\mathbb{R})$, $f(0)=0$ et $f'\le1$. Montrer que $\forall x\ge0$, $\left(\int_0^xf\right)^2\ge\int_0^xf^3$.</li>
<li> **Ex 6.** $f,g\in\mathcal{C}([0,1],\mathbb{R})$. Étudier $\lim&#95;{n\to+\infty}\frac{1}{n}\sum&#95;{k=0}^{n-1}f\left(\frac{k}{n}\right)g\left(\frac{k+1}{n}\right)$.</li>
<li> **Ex 7.** $0\lt a\le b$. Étudier la nature de <span class="trnote" data-type="inferé" data-page="054" data-note="« sin ax » peu lisible, inféré du contexte (0&lt;a≤b)">$\int_0^{+\infty}\frac{\ln\max(\sin ax,\sin bx)}{x}dx$</span> ; en cas de convergence, calculer cette intégrale.</li>
<li> **Ex 8.** $f\in\mathcal{C}^2(\mathbb{R},\mathbb{R})$ telle que <span class="trnote" data-type="inferé" data-page="054" data-note="fin de la formule coupée en bas de page">$\forall(x,y),\ f(x+y)f(x-y)\le f^2(x)+f^2(y)$</span>. Montrer que $\forall x\in\mathbb{R}$, $f(x)f''(x)\le f'^2(x)$.</li>
</ol>

<!-- page vierge (lecture par transparence du recto) -->

### 8) Exercices (TD 18/11/93)

<ol class="enonces">
<li>Calculer $\lim&#95;{m\to+\infty} \sum&#95;{i=1}^{m} \sum&#95;{j=1}^{m} \frac{(-1)^{i+j}}{i+j}$.</li>
<li>Nature de la série $\sum u_n$, où $u_n = \int_0^1 \cos^n t dt$.</li>
<li>Nature de $\int_2^{+\infty} \frac{\sin x}{\sqrt{x-\sin x}} dx$.</li>
<li>Convergence et calcul de <span class="trnote" data-type="corrigé" data-page="055" data-note="borne supérieure lue π sur le scan">$I = \int_0^{\pi} x \ln(\sin x) dx$</span>.</li>
<li>On pose $f(x) = \int_0^{+\infty} \frac{\sin(xt)}{1+t} dt$. 1) Montrer que $f$ est continue sur $\mathbb{R}&#95;+&#42;$. 2) Montrer que $\lim&#95;{x\to 0} f = \int_0^{+\infty} \frac{\sin u}{u} du$. 3) $f(x) \underset{(x\to 0)}{\sim} \frac{1}{x}$.</li>
<li>Soit $f \in \mathcal{C}^2(\mathbb{R}&#95;+,\mathbb{R})$ telle que $\int_0^{+\infty} f^2$ et $\int_0^{+\infty} f'^2$ convergent ; montrer que <span class="trnote" data-type="inferé" data-page="055" data-note="f''² lu f'² sur le scan">$\int_0^{+\infty} f''^2$</span> converge.</li>
<li>(changement de variable) Calculer $I = \int_0^{\pi/2} \ln(\sin t) dt$ et $\int_0^{\pi/2} \ln(\cos t) dt$.</li>
<li>Soit $f : \mathbb{R}&#95;+&#42; \to \mathbb{R}&#95;+&#42;$ continue, strictement croissante, $\lim&#95;{+\infty} f = +\infty$. $(u_n)&#95;{n\ge 0}$, $u_n > 0$, $(v_n)$ suite majorée. 1) Montrer que $\sum \frac{1}{f(n)}$ converge entraîne $\sum \frac{u_n}{f(u_n)}$ converge. On pose $\Delta_n = \sum&#95;{k\le n} u_k$. 2) a) On montre que $\sum \frac{1}{f(u_n)}$ diverge ; montrer que $\sum u_n \left(\frac{1}{f(u&#95;{n+1})} - \frac{1}{f(u_n)}\right)$ converge. b) En déduire la nature de $\sum \frac{u_n}{f(u_n)}$.</li>
</ol>

### 9) Exercices (TD 25/11/93)

<ol class="enonces">
<li>Déterminer les solutions de l'équation différentielle : $x^3 y' + 2y - x^3 = 0$.</li>
<li>On pose $f(x) = \sum&#95;{n=0}^{+\infty} e^{-n} \cos(n^2 x)$. 1) Montrer que $f \in \mathcal{C}^\infty(\mathbb{R},\mathbb{R})$. 2) Montrer que la série de Mac-Laurin de $f$ a un rayon nul.</li>
<li>Montrer que $\forall u \in [0,\frac{\pi}{2}]$, $\cos^2 u \ge 1 - \sin u$. En déduire $\int_0^{\pi/2} (\cos u)^{2n+1} du \ge \frac{1}{n+1}$.</li>
<li>On donne $(a_1,\dots,a_n)$, $(b_1,\dots,b_n)$, 2n réels $> 0$. $A = (m&#95;{ij})$ où $m&#95;{ij} = \frac{1}{a_i+b_j}$. $\Delta_n = \det A_n$. Montrer que $\Delta_n \cdot \prod&#95;{1\le i<j\le n}(a_i+b_j) = \prod&#95;{i<j}(a_j-a_i)\cdot\prod&#95;{i<j}(b_j-b_i)$.</li>
<li>$x \ge 0$, $f(x) = \sum&#95;{n=0}^{+\infty} \frac{1}{2^n+x}$. Chercher un équivalent de $f$ au voisinage de $(+\infty)$.</li>
<li>$z \in \mathbb{C}$, $&#124;z&#124; \ne 1$. Calculer $I = \int_0^{2\pi} \frac{e^{it}+\bar{z}}{e^{it}-z} dt$.</li>
<li>DSE en 0 de $\arctan(x+1)$.</li>
</ol>

### 10) Exercices (TD 8/3/95)

<ol class="enonces">
<li>Tracer la courbe polaire $r = a\left(\cos\frac{\theta}{4}\right)^4$, $a > 0$.</li>
<li>Tracer $r = 2\cos\theta - \cos 2\theta$ (points doubles).</li>
<li>Déterminer l'enveloppe de la famille de droites $D_t : x - y\sin t - a\cos t = 0$.</li>
<li>Soit $(\mathcal{C})$ la courbe d'équations paramétriques $x = at^2$, $y = at^3$ ($a>0$). Soit $D(\theta)$ la droite $x\cos\theta + y\sin\theta - p(\theta) = 0$. Déterminer $p$ pour que $(\mathcal{C})$ soit l'enveloppe de $(D&#95;{\theta})&#95;{\theta\in\mathbb{R}}$.</li>
<li>Soit $\mathcal{E}$ un plan affine euclidien ; $O \in \mathcal{E}$ ; $(D)$ une droite ne contenant pas $O$. Déterminer les courbes $(\mathcal{C})$ dont la projection relative à $O$ est $(D)$.</li>
<li>(exercice <span class="trnote" data-type="incertain" data-page="057">mones</span>) Soit $\mathcal{E}$ un espace affine euclidien de dimension 3 ; $(O,\vec{i},\vec{j},\vec{k})$ un repère orthonormé direct. $a > 0$ ; $\vec{OA} = a\vec{i}$ ; $\vec{OB} = a\vec{j}$ ; $\vec{OC} = a\vec{k}$. Soit $D$ une droite passant par $(C)$ et coupant $(O,\vec{i},\vec{j})$ en $M$ ; lieu des points $M$ lorsque <span class="trnote" data-type="incertain" data-page="057" data-note="plans notés (A,B) et (B,O) sur le scan">les plans $(A,B)$ et $(B,O)$</span> sont perpendiculaires.</li>
<li>Soit $(\mathcal{P})$ une parabole de foyer $F$, de directrice $D$. Montrer que la tangente en tout point $M \in \mathcal{P}$ est la médiatrice du segment $[FH]$, où $H$ est la projection orthogonale de $M$ sur $D$.</li>
<li>Tracer la courbe $x^2 + 2y^2 - 3xy + 2x - 3y + 1 = 0$.</li>
</ol>

### 11) Exercices (à préparer à la maison pour le 13/1/95)

<ol class="enonces">
<li>Existence et calcul de $I = \int_0^{\pi/2} \sin^3 x \cdot \ln(\tan x) dx$.</li>
<li>$f \in \mathcal{C}([0,1],\mathbb{R})$ ; calculer $\lim&#95;{n\to+\infty} n \int_0^1 t^n f(t) dt$.</li>
<li>Déterminer la perpendiculaire commune à $\Delta$ et $\Delta'$, où <span class="trnote" data-type="incertain" data-page="058" data-note="coefficients des systèmes peu lisibles">$\Delta$ est définie par $x+3=8$ et $x+y-3=3$, et $\Delta'$ par $2x+1=0$ et $y+5z=0$</span>.</li>
<li>Tracer $r = \frac{1}{\cos\theta \tan(\frac{\theta}{2}+\frac{\pi}{4})}$.</li>
<li>(*) Montrer qu'il n'existe pas de $f \in \mathcal{C}([0,1],\mathbb{R})$ telle que, $\forall x\in[0,1]$, <span class="trnote" data-type="inferé" data-page="058" data-note="second facteur lu f(2-x)">$f(x) = 1 + \int&#95;{2x}^1 f(y) f(2-x) dy$</span>.</li>
</ol>

### 12) Exercices (à préparer à la maison pour le 27/1/95)

<ol class="enonces">
<li>(ENS) 1) Calculer $\int_0^1 x^k \ln x dx$ ($k \in \mathbb{N}$). 2) Montrer que $\int_0^1 \frac{\ln x}{1+x^2} dx = \sum&#95;{k=0}^{+\infty} \frac{(-1)^{k+1}}{(2k+1)^2}$.</li>
<li>(ENS) Calculer $\int&#95;{-1}^{1} \frac{dx}{(2-x^2)\sqrt{1-x^2}}$.</li>
<li>Existence et calcul de $\int_0^{+\infty} \frac{\sin(\alpha x)\cdot\sin(\beta x)}{x^2} dx$ (on admet $\int_0^{+\infty} \frac{\sin x}{x} dx = \frac{\pi}{2}$).</li>
<li>Calculer $\lim&#95;{\alpha\to 1^+} (\alpha-1)\sum&#95;{n=1}^{+\infty} \frac{1}{n^\alpha}$.</li>
<li>Déterminer le rayon $R$ de $\sum a_n z^n$, où $a_n = \prod&#95;{k=1}^{n}\left(1+\frac{k}{n}\right)$, puis étudier $\sum a_n R^n$.</li>
</ol>

Page de corrigé (non transcrite) ; seuls les énoncés écrits en marge (en vert) sont retranscrits :

<ol class="enonces">
<li>$f \in \mathcal{C}^1([a,b],\mathbb{R})$, $f(a)=f(b)=0$, <span class="trnote" data-type="incertain" data-page="060" data-note="formulation de la norme peu lisible">$\lVert f\rVert&#95;\infty = \sup&#95;{[a,b]}\lVert f'\rVert$</span> ; montrer que $\int&#95;{a}^{b} \lVert f\rVert dx \le \pi\frac{(b-a)^2}{4}$.</li>
<li>$f \in \mathcal{C}^1([0,1],\mathbb{R})$, $f(0)=0$, $\int_0^1 \lVert f\rVert dx = 1$ ; montrer que $\int_0^1 \lVert f f'\rVert dx \ge \frac{2}{e}$.</li>
</ol>

Page de corrigé (non transcrite) ; note de cours écrite en marge (en rouge) :

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Équivalents et logarithmes</span>

<span class="trnote" data-type="illisible" data-page="066">fréq…</span> Si $f(x)>0$, $g(x)>0$ et $\lim&#95;{x\to x_0} \frac{f}{g} = \lambda \in ]0,+\infty]$, alors $\ln f \sim \ln g$ (en $x_0$).

</div>

Page de corrigé (non transcrite) ; énoncé écrit en marge (en bleu) :

<ol class="enonces">
<li><span class="trnote" data-type="inferé" data-page="067" data-note="C¹ (f' est utilisée ; le scan porte C)">$f \in \mathcal{C}^1([0,a],\mathbb{R})$</span>, $f(0)=0$ ; montrer que $\int&#95;{0}^{a} \lVert f(t)f'(t)\rVert dt \le \frac{a}{2}\int&#95;{0}^{a} f'(t)^2 dt$.</li>
</ol>

Page de corrigé (non transcrite) ; énoncé/plan écrit en marge (en vert) :

<ol class="enonces">
<li>Soit $f(\alpha) = \int&#95;{0}^{+\infty} e^{-x^2}\cos(\alpha x) dx$. 1) Étudier la définition de $f$. 2) Trouver une relation entre $f$ et $f'$. 3) En déduire $f(\alpha)$ en utilisant $f(0) = \frac{\sqrt{\pi}}{2}$.</li>
</ol>

### 13) Énoncés d'exercices (en marge des pages de corrigés)

<ol class="enonces">
<li>Soit $T_n : [-1,1] \to \mathbb{R}$, $x \mapsto \frac{1}{2^{n-1}} \cos(n \operatorname{Arccos} x)$.</li>
<li>(1) $T_n = P&#124;&#95;{[-1,1]}$ avec $P \in \mathbb{R}[X]$ polynôme.</li>
<li>(2) Existence et unicité de $T_n$.</li>
<li>(3) $P$ polynôme unitaire à coefficients réels de degré $n$ : montrer que $\sup&#95;{x \in [-1,1]} \lvert P(x)\rvert \geq \frac{1}{2^{n-1}}$.</li>
</ol>

<ol class="enonces">
<li>(2) $U_n = \int_0^{+\infty} e^{-t} \sin^{2n} t dt$.</li>
</ol>

<ol class="enonces">
<li>ex 3 — Nature de $\int_2^{+\infty} \frac{\sin x}{\sqrt{x} - \ln x} dx$.</li>
</ol>

<ol class="enonces">
<li>ex 1 — $E$ préhilbertien réel, $f : E \to E$ avec $f(0) = 0$ et $\forall (x,y) \in E^2$, $\lVert f(x) - f(y)\rVert = \lVert x - y\rVert$ : montrer que $f$ est linéaire.</li>
<li>ex 2 — $E$ préhilbertien : 1/ montrer que $(x &#124; y)$ est continue ; 2/ <span class="trnote" data-type="illisible" data-page="071" data-note="fin de l'énoncé illisible sur le scan">…</span></li>
<li>ex 3 — $E$ hilbertien : 1/ $\forall a \in E$, $\varphi_a : E \to \mathbb{K}$, $x \mapsto (x &#124; a)$ : montrer que $\varphi_a$ est continue et que $\lVert \varphi_a\rVert = \lVert a\rVert$ ; 2/ en déduire que $E$ est égal à son dual topologique : $\varphi : E \to E^{\ast}$, $a \mapsto \varphi_a$, montrer que $\varphi$ est semi-linéaire, continue, surjective, injective, donc bicontinue.</li>
</ol>

<ol class="enonces">
<li>ex 4 — $f \in \mathcal{E}([0,1], \mathbb{R})$ telle que $\int_0^{1} \lvert f\rvert \lt +\infty$ et $\int_0^{1} \lvert f''\rvert \lt +\infty$ : étude de $\lim \int f_n = \int \lim f_n$ <span class="trnote" data-type="incertain" data-page="071" data-note="fin de la question en marge mal lisible">…</span></li>
</ol>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Notes « à savoir » en marge (en rouge)</span>

Raison : critère de Cauchy, représentation d'une fonction comme intégrale de sa dérivée ; et intégration des deux côtés pour $f$ et $f'$.

</div>

<ol class="enonces">
<li>Soit $g \in \mathcal{C}([0,1],[0,1])$ telle que $\forall x \in ]0,1[$, $(g \circ g)(x) = x$. Peut-on dire que $g = \mathrm{id}$ ?</li>
<li>Majoration de $\int_x^{3x} \frac{\cos t}{t} dt$.</li>
</ol>

<ol class="enonces">
<li>$x^n - \sum&#95;{k=0}^{n-1} a_k x^{n-k} = 0$ avec $a_k > 0$ pour tout $k$ : une seule racine $> 0$.</li>
</ol>

<ol class="enonces">
<li>Nature de $\int_0^{+\infty} \lvert \sin x\rvert^n dx$.</li>
</ol>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque en marge (en rouge)</span>

Une fonction oscillante donne une intégrale divergente d'ordre 1.

</div>

<ol class="enonces">
<li>($\lambda_n$) : montrer que $\int_0^{+\infty} \sum&#95;{k=0}^{n-1} (-1)^k e^{-\lambda_k x} dx = \sum&#95;{k=0}^{n-1} \frac{(-1)^k}{\lambda_k}$.</li>
<li>Calculer $\int_0^{+\infty} \left(\frac{1}{x} - \operatorname{Arctan} \frac{1}{x}\right) dx$.</li>
<li>Calculer $\int&#95;{-\infty}^{+\infty} \frac{dx}{5 \operatorname{ch} x + 3 \operatorname{sh} x + 4}$.</li>
</ol>

<ol class="enonces">
<li>Relation entre $R$ et $R'$ de $\sum a_n z^n$ et $\sum a_n z^{n+2}$ ?</li>
<li>CV ? Calcul de $\int_0^{1} \left(\frac{1}{\sqrt{1-x^2}} - \frac{1}{x}\right) dx$.</li>
</ol>

<ol class="enonces">
<li>ex 5 — Soient $(a_n)$, $(b_n)$ deux suites réelles, $\forall n\ b_n > 0$, $\sum b_n x^n$ de rayon $R > 1$ (et $R'$ celui de $\sum a_n x^n$), avec $\lim&#95;{n \to +\infty} \frac{a_n}{b_n} = \lambda \in \mathbb{R}$. Théorème : $\lim&#95;{x \to R^-} \frac{\sum a_n x^n}{\sum b_n x^n} = \lambda$.</li>
</ol>

<ol class="enonces">
<li>Calculer $\sum&#95;{n \geq 1} \left(1 + \frac{1}{2} + \dots + \frac{1}{n}\right) \frac{1}{2^n}$.</li>
</ol>

<ol class="enonces">
<li>$\sum&#95;{n \geq 0} \frac{x^n}{2n+1} = f(x)$ — **Attention** : montrer que $f$ est $\mathcal{C}^\infty$.</li>
</ol>

<ol class="enonces">
<li>Prouver la formule donnant $\sum&#95;{n \geq 0} \frac{x^n \cos n\theta}{n!}$.</li>
<li>$z \in \mathbb{C}$, $\lvert z\rvert \neq 1$ : calculer $I = \int_0^{2\pi} \frac{e^{it} + z}{e^{it} - z} dt$.</li>
<li>Calculer $\sum&#95;{n \geq 0} \frac{j^n x^{3n}}{(3n)!}$ (à l'aide de $e^{jx}$, $e^{j^2 x}$, $e^x$).</li>
</ol>

<ol class="enonces">
<li>Calculer $\sum&#95;{n \geq 0} \frac{x^{4n}}{(4n)!}$.</li>
<li>Soit $c \in \mathbb{R}$ tel que $\forall x \in \mathbb{R}$, $\operatorname{ch} x \leq e^{c x^2}$ : montrer que $c \geq \frac{1}{2}$.</li>
</ol>

<ol class="enonces">
<li>dse de $f(x) = e^{-x^2/2} \int_0^{x} e^{t^2/2} dt$ (indication : $g(x) = e^{\operatorname{Arcsin} x}$).</li>
</ol>

<ol class="enonces">
<li>Calculer $\max&#95;{\lvert z\rvert \leq 1} \lvert \sin z\rvert$.</li>
<li>Montrer que $\frac{1}{2} \int_0^{+\infty} \frac{\cos(xt)}{\operatorname{ch} t} dt = \sum&#95;{n \geq 0} (-1)^n \frac{2n+1}{(2n+1)^2 + x^2}$ (**Attention** : hors de l'intégrale).</li>
</ol>

<ol class="enonces">
<li>Calculer $I_n = \int_0^{2\pi} e^{\cos t} \cos(\sin t - n t) dt$.</li>
<li>Résoudre $3 \cos x - 2 \sin x = 2$.</li>
</ol>

<ol class="enonces">
<li>ex 8 — Nature de $\int_0^{+\infty} \sin(\sin x) dx$.</li>
<li>Soit $\pi$ tel que $((f g)^{(n)})(x) \geq 0$ pour tout $x \in ]a,b[$ <span class="trnote" data-type="incertain" data-page="079" data-note="début de l'énoncé partiellement lisible">…</span> (formule de Leibniz).</li>
</ol>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Énoncés écrits en marge (en vert ou en rouge) des pages de corrigés 061–067, retenus lors de la relecture sémantique.

</div>

<ol class="enonces">
<li>Calculer <span class="trnote" data-type="incertain" data-page="061" data-note="énoncé en marge (vert) de 061recto ; dénominateur lu t^n">$\lim&#95;{n \to +\infty} \int_0^{\pi/2} (\frac{\sin t}{t})^n dt$</span>.</li>
<li>Soit $f:\mathbb{R}\to\mathbb{R}$, $x\mapsto \sin\frac1x$ si $x\ne 0$, $f(0)=0$, et $F(x)=\int_0^x f(t)&#92;&#44;dt$ ; montrer que $F$ est dérivable sur $\mathbb{R}$ et que $F'=f$ <span class="trnote" data-type="incertain" data-page="061" data-note="énoncé en marge (vert) de 061recto">(exercice en marge)</span>.</li>
</ol>

<ol class="enonces">
<li><span class="trnote" data-type="incertain" data-page="062" data-note="énoncé en marge (vert) de 062recto ; indication en rouge : 1/√n ~ 2(√(n+1)−√n)">Soit $U_n=\frac1n\sum&#95;{k=1}^{n}\frac{1}{\sqrt{k}}$ ; trouver un équivalent de $U_n$</span>.</li>
<li><span class="trnote" data-type="incertain" data-page="062" data-note="énoncé en marge (vert) de 062recto">Nature de la série $\sum U_n$, où $U_n=\int_0^1 t^n\sin(\pi t)&#92;&#44;dt$</span>.</li>
<li><span class="trnote" data-type="incertain" data-page="062" data-note="énoncé en marge (vert) de 062verso">Calculer $\int_0^{+\infty} (\int_x^{+\infty} \frac{\sin t}{t}&#92;&#44;dt)&#92;&#44;dx$</span>.</li>
</ol>

<ol class="enonces">
<li><span class="trnote" data-type="incertain" data-page="063" data-note="énoncé en marge (vert) de 063recto">Calculer $\int_0^{+\infty} (\int_x^{+\infty} e^{-t^2}&#92;&#44;dt)&#92;&#44;dx$</span>.</li>
<li><span class="trnote" data-type="incertain" data-page="065" data-note="énoncé en marge (vert) de 065recto">Nature de la série $\sum&#95;{n\ge1} U_n$, où $U_n=\int_1^{+\infty} e^{-x^n}&#92;&#44;dx$</span>.</li>
<li><span class="trnote" data-type="incertain" data-page="065" data-note="énoncé en marge (vert) de 065recto">Nature de $\int_0^{+\infty} e^{-x^2}&#124;\sin x&#124;&#92;&#44;dx$</span>.</li>
<li><span class="trnote" data-type="incertain" data-page="065" data-note="énoncé en marge (vert) de 065recto">$f,g\in\mathcal{E}(\mathbb{R},\mathbb{R})$, $g$ 1-périodique : $\lim&#95;{n\to+\infty}\int_0^1 f(x)&#92;&#44;g(nx)&#92;&#44;dx = (\int_0^1 f&#92;&#44;dx)(\int_0^1 g&#92;&#44;dx)$</span>.</li>
</ol>

<ol class="enonces">
<li><span class="trnote" data-type="incertain" data-page="066" data-note="énoncé en marge (vert) de 066verso">$I_n=\int_0^1 \frac{dx}{1+x^n}$ ; $\lim&#95;{n\to+\infty} I_n=1$ ; trouver un équivalent de $1-I_n$</span>.</li>
<li><span class="trnote" data-type="incertain" data-page="066" data-note="note en marge (rouge) de 066verso">$D,D'$ deux droites non parallèles et non sécantes ; alors il existe un unique couple $(H,H')\in D\times D'$ tel que la droite $(HH')$ soit perpendiculaire à $D$ et à $D'$</span>.</li>
<li><span class="trnote" data-type="incertain" data-page="067" data-note="énoncé en marge (vert) de 067recto">$\varphi\in\mathcal{C}([0,1],\mathbb{R})$ ; calculer $\lim&#95;{h\to0^+}\int_0^1 \frac{h}{h^2+x^2}&#92;&#44;\varphi(x)&#92;&#44;dx$</span>.</li>
<li><span class="trnote" data-type="incertain" data-page="067" data-note="énoncé en marge (vert) de 067recto">Nature de $\int_0^{+\infty} x\sin(x^2-\alpha x)&#92;&#44;dx$, $\alpha\in\mathbb{R}$</span>.</li>
</ol>

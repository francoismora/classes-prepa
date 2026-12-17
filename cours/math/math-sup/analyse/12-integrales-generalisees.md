---
layout: chapitre
title: "Intégrales généralisées"
numero: 12
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Sup"
niveau_slug: "math-sup"
partie: "Analyse"
source: "Math/Math Sup/Analyse/12 Intégrales généralisées"
pages: 18
---

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Si $f$ est continue (intégrable) sur $]a,b[$ (et $f$ bornée sur $]a,b[$), c'est-à-dire intégrable sur tout $[\alpha,x]$ avec $x<b$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $\varepsilon > 0$.
Soit une subdivision $\sigma$ de $[a,b-\varepsilon]$ telle que $\Delta(\sigma) \le \varepsilon$ ($f$ est intégrable sur $[a,b-\varepsilon]$, $f$ est bornée).
On pose $\sigma' = \sigma \cup &#92;&#123;b&#92;&#125;$ :
$$
\Delta\sigma' = \Delta(\sigma) + (b-(b-\varepsilon))(M-m)
$$
avec $M = \sup f$ et $m = \inf f$ sur $[b-\varepsilon,b]$.

$f$ est bornée, d'où $\exists A$ tel que &#124;f(x)&#124; $\le A$ pour tout $x \in [a,b]$ :
$$
\Delta(\sigma') \le \varepsilon + \varepsilon(2A) \le (2A+1)\varepsilon
$$

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

ex : $x \mapsto \sin\frac{1}{x}$ est continue sur $]0,1]$, bornée sur $]0,1]$, donc intégrable sur $]0,1]$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Problème</span>

étudier $\int_a^{+\infty} f$ avec $f$ continue sur $[a,+\infty[$, ou $\int_a^b f$ avec $f$ continue sur $[a,b[$ non bornée sur $[a,b[$.

</div>

## I. Intégrales sur $[a,+\infty[$, <span class="trnote" data-type="incertain" data-page="001" data-note="scan 001 : le titre est « I Intégrales / [a,+∞[ », sans la mention « f localement intégrable »">$f$ localement intégrable</span>

### 1°) Définitions

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition 1</span>

On dit que $f$ est localement intégrable sur $I$ si elle est intégrable sur tout segment inclus dans $I$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition 2</span>

Soit $f$ localement intégrable sur $[a,+\infty[$, et $F(x) = \int_a^x f(t)dt$.
On dira que $\int_a^{+\infty} f(t)dt$ converge si $F(x)$ admet une limite finie en $+\infty$, et on pose :
$$
\int_a^{+\infty} f(t)dt = \lim_{x\to+\infty} F(x)
$$

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition 3</span>

Si $F(x)$ n'admet pas de limite finie en $+\infty$, on dira que $\int_a^{+\infty} f(t)dt$ diverge ; si $\lim&#95;{x\to+\infty} F(x) = +\infty$ (resp. $-\infty$), on écrira $\int_a^{+\infty} f(t)dt = +\infty$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

ex : <span class="trnote" data-type="corrigé" data-page="001" data-note="scan 001 : borne inférieure 1 (∫_1^x dt/t^α), pas 0">$\int_1^x \frac{dt}{t^\alpha}$</span> <span class="trnote" data-type="inferé" data-page="001">$= \frac{x^{1-\alpha}}{1-\alpha} \xrightarrow[x\to+\infty]{} +\infty$</span> et $\int_1^{+\infty} \frac{dt}{t} = +\infty$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$$
\int_1^{+\infty} \frac{1}{x^\alpha}dx \text{ converge ssi } \alpha > 1 \quad (\alpha \in \mathbb{R})
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$$
\int_1^x \frac{1}{t^\alpha}dt = \frac{1}{1-\alpha}\left(\frac{1}{x^{\alpha-1}} - 1\right) \quad \text{si } \alpha \neq 1
$$

$\frac{1}{x^{\alpha-1}}$ admet une limite finie ssi $\alpha > 1$ ; si $\alpha = 1$, ça diverge.

</div>

### 2°) Propriétés générales

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété 1</span>

L'ensemble des fonctions localement intégrables sur $[a,+\infty[$ telles que $\int_a^{+\infty} f(t)dt$ converge est un $\mathbb{R}$-espace vectoriel, et $f \mapsto \int_a^{+\infty} f(t)dt$ est linéaire.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété 2</span>

Si $\lim&#95;{x\to+\infty} f(x) = l$ avec $l \in \mathbb{R}$, alors : $\int_a^{+\infty} f(t)dt$ converge $\Rightarrow l = 0$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Utilisation</span>

Par contraposée : si $f(x) \to l \neq 0$ quand $x \to +\infty$, alors $\int_a^{+\infty} f(t)dt$ diverge.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Supposons $f \ge 0$, par exemple $l > 0$.
Si $l > 0$ : $\exists A \in \mathbb{R}$ tel que, pour $x \ge A$, &#124;f(x)&#124; $\ge l$.
$$
\int_a^x |f(t)|dt = \int_a^A |f(t)|dt + \int_A^x |f(t)|dt \ge \int_A^x l\,dt = l(x-A) \xrightarrow[x\to+\infty]{} +\infty
$$
donc <span class="trnote" data-type="corrigé" data-page="002" data-note="règle 10 : barres | de la formule passées en &#124;">$\int_a^{+\infty} &#124;f(t)&#124;dt$</span> diverge.
Si <span class="trnote" data-type="corrigé" data-page="002" data-note="scan 002 : l ∈ ℝ*₋ (cas l strictement négatif), pas ℝ*">$l \in \mathbb{R}&#42;&#95;{-}$</span> : <span class="trnote" data-type="inferé" data-page="002">alors $\int_a^{+\infty} f(t)dt$ diverge</span>.

</div>

<div class="bloc contre-exemple" markdown="1">
<span class="bloc-titre">Contre-exemple</span>

$\frac{1}{x^\alpha} \xrightarrow[x\to+\infty]{} 0$ mais $\int_a^{+\infty} \frac{dt}{t^\alpha}$ diverge.

Si $f$ n'admet pas de limite en $+\infty$ : <span class="trnote" data-type="inferé" data-page="003">$\int_1^x \frac{2+\ln t}{2} dt = \frac{x}{2} + \frac{1}{2}x\ln x - c \xrightarrow[x\to+\infty]{} +\infty$</span>

</div>

<div class="bloc contre-exemple" markdown="1">
<span class="bloc-titre">Contre-exemple</span>

On construit $f$ positive à l'aide de triangles de hauteur $1$ sur les intervalles $\left[n, n+\frac{1}{n^2}\right]$ (sommet en $n+\frac{1}{2n^2}$) :
$$
\int_1^x f(t)dt = \int_1^n f + \int_n^x f \quad \text{avec } n = E(x)
$$
$$
= \sum_{k=1}^{n-1} \frac{1}{2k^2} + \int_n^x f = \sum_{k=1}^{n-1} \frac{1}{2k^2} \le \frac{\pi^2}{12}
$$

$f$ est positive, $F$ est « croissante », $F$ est majorée donc admet une limite finie en $+\infty$.

$f(x) \not\to 0$ puisque $f\left(n+\frac{1}{2n^2}\right) = 1$ : $f$ n'admet pas de limite en $+\infty$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété 3</span>

Soit $b > a$ : $\int_a^{+\infty} f$ et $\int_b^{+\infty} f$ ont même nature, car
$$
\int_a^{+\infty} f = \int_a^b f + \int_b^{+\infty} f
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété 4</span>

Si $\int_a^{+\infty} f$ converge et si $(x_n)$ est une suite qui tend vers $+\infty$, alors :
$$
\lim_{n\to\infty} \int_a^{x_n} f(t)dt = \int_a^{+\infty} f(t)dt
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Attention</span>

Si $x_n \to +\infty$ et $\int_a^{x_n} f$ converge, cela ne signifie pas que $\int_a^{+\infty} f$ converge.

</div>

<div class="bloc contre-exemple" markdown="1">
<span class="bloc-titre">Contre-exemple</span>

$$
\int_a^{2n\pi} \sin x\,dx = \sum_{k=0}^{n-1} \int_{2k\pi}^{2(k+1)\pi} \sin x\,dx = n\int_0^{2\pi} \sin x\,dx = 0
$$

</div>

### 3°) Propriétés dues au cas d'une fonction positive

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété 1</span>

Soient $f, g$ positives, localement intégrables sur $[a,+\infty[$, telles que $f \le g$. Alors :

1°) si $\int_a^{+\infty} g$ converge, $\int_a^{+\infty} f$ converge ;

2°) si $\int_a^{+\infty} f$ diverge, $\int_a^{+\infty} g$ diverge.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Si $f$ est positive, $F(x) = \int_a^x f(t)dt$ est « croissante », donc $F(x)$ admet une limite finie ou $+\infty$ ; de même $G(x) = \int_a^x g(t)dt$ est « croissante » et admet une limite finie ou $+\infty$ en $+\infty$.

Si de plus, pour tout $x \ge a$, $G(x) \le l$, alors $F(x)$ est « croissante » et majorée par $l$, donc $F(x)$ admet une limite finie en $+\infty$, et on a de plus $\int_a^{+\infty} f \le \int_a^{+\infty} g$.

2°) $F(x) \to +\infty$ (quand $x \to +\infty$) alors $G(x) \to +\infty$ (quand $x \to +\infty$).

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

<span class="trnote" data-type="corrigé" data-page="004" data-note="scan 004 : intégrande 1/(t³+1) ; comparaison 0 ≤ 1/(1+t³) ≤ 1/t³ (pas t^{1+1/2} ni 1/t²)">$\int_1^{+\infty} \frac{dt}{t^3+1}$ : $0 \le \frac{1}{1+t^3} \le \frac{1}{t^3}$ donc converge.</span>

<span class="trnote" data-type="corrigé" data-page="004" data-note="scan 004 : sin t/(t³+1)">$\int_1^{+\infty} \frac{\sin t}{t^3+1}dt$</span> : ici on ne peut pas utiliser le théorème.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété 2</span>

Si $f, g$ sont positives, localement intégrables sur $[a,+\infty[$ et $f \sim g$, alors $\int_a^{+\infty} f(t)dt$ et $\int_a^{+\infty} g(t)dt$ ont même nature.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\frac{f}{g} = \varphi$ avec $\varphi(x) \xrightarrow[x\to+\infty]{} 1$ ; $\exists A > 0$ tel que, pour tout $x \ge A$, $\frac{1}{2} \le \varphi(x) \le \frac{3}{2}$ ; $g \ge 0$ donc $\frac{1}{2}g(x) \le f(x) \le \frac{3}{2}g(x)$ ; d'après la propriété 1, $\int_a^{+\infty} f$ et $\int_a^{+\infty} g$ ont même nature.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

ex : $\int_1^{+\infty} \frac{\sin\frac{1}{x}}{x}dt$ ; $\sin\frac{1}{x} \sim \frac{1}{x}$ quand $x \to +\infty$, positive pour $t$ suffisamment grand (si $t \ge 1$, $\sin\frac{1}{t}$ est positive) et le théorème s'applique : $\int_1^{+\infty} \frac{1}{t}\sin\frac{1}{t}dt$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Le théorème s'applique avec $g$ positive et $f$ de signe quelconque, car $\frac{f}{g} \to 1$ entraîne $f$ positive pour $x$ assez grand.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété 3</span>

Si $f \le g$ et positives, $\int_a^{+\infty} g$ converge et $f = o(g)$, alors $\int_a^{+\infty} f$ converge.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$f = \varepsilon g$ avec $\varepsilon(x) \to 0$ (quand $x \to +\infty$) ; $\exists A > 0$ tel que, pour tout $x \ge A$, $-1 \le \varepsilon(x) \le 1$ ; $g \ge 0$ donc $0 \le f(x) \le g(x)$ ; d'après la propriété 1, $\int_a^{+\infty} f$ converge.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

ex : $\int_1^{+\infty} e^{-x^2}dx$ ; $e^{-x^2} = o(x^{-2})$ donc convergente.

</div>

## II. Intégrales du type $\int_a^b f(t)dt$ ($f$ localement intégrable sur $]a,b[$, non bornée sur $[a,b[$)

### 1°) Définition

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

Si $f$ est localement intégrable sur $[a,b[$, $F(x) = \int_a^x f(t)dt$ est définie sur $[a,b[$.
On dira que $\int_a^b f(t)dt$ converge si $F(x)$ admet une limite finie quand $x \to b^-$ et on pose :
$$
\int_a^b f(t)dt = \lim_{x\to b^-} F(x)
$$

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple 1</span>

ex 1 : $\int_0^1 \ln(1-t)dt$ ; $u = 1-t$, $t = 1-u$, $dt = -du$ :
$$
\int_0^1 \ln(1-t)dt = -\int_1^0 \ln u\,du = \int_0^1 \ln u\,du = \lim_{x\to 0^+}\int_x^1 \ln u\,du
$$
$$
= -1 - (1-x)\ln(1-x) + 1 = -1 - y(\ln y - 1) \longrightarrow -1
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$$
\int_0^b \frac{dt}{(b-t)^\alpha} \text{ converge ssi } \alpha < 1
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

pour $\alpha = 1$ :
$$
\int_a^x \frac{dt}{t-b} = [\ln|t-b|]_a^x \xrightarrow[x\to b]{} -\infty
$$

pour $\alpha \neq 1$ : $F(x) = \int_a^x \frac{dt}{(b-t)^\alpha}$ :
$$
F(x) = \left[\frac{-1}{1-\alpha}(b-t)^{1-\alpha}\right]_a^x = -\frac{1}{1-\alpha}\left((b-x)^{1-\alpha} - (b-a)^{1-\alpha}\right)
$$
$$
F(x) \xrightarrow[x\to b]{} \frac{1}{\alpha-1}(b-a)^{1-\alpha} \text{ si } \alpha < 1, \qquad F(x) \to +\infty \text{ si } \alpha > 1
$$

</div>

### 2°) Propriétés

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Les propriétés 1, 2, 3 se généralisent avec des fonctions positives sur $]a,b[$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

ex : <span class="trnote" data-type="corrigé" data-page="006" data-note="scan 006 : exposant 5/2 (t^{5/2}), pas 3/2 — cohérent avec ch t − cos t ~ t² donc f(t) ~ 1/√t">$\int_0^1 \frac{\operatorname{ch}t - \cos t}{t^{5/2}}dt$</span>, continue donc localement intégrable sur $]0,1]$ ; $f(t) \sim \frac{1}{\sqrt{t}}$ en $0$, sur un voisinage de $0$ : même nature que <span class="trnote" data-type="inferé" data-page="006">$\int_0^1 \frac{dt}{\sqrt{t}}$</span> qui converge.

</div>

### 3°) Intégrales doublement (ou plus) impropres

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

ex : $\int_0^{+\infty} \frac{dt}{t^\alpha}$ diverge car $\int_0^1 \frac{dt}{t^\alpha}$ diverge (même si $\int_1^{+\infty} \frac{dt}{t^\alpha}$ converge).

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

Plus généralement, on étudie chaque « pb » séparément :

- type $\int&#95;{-\infty}^{+\infty} f$ : on dit que $\int&#95;{-\infty}^{+\infty} f$ converge si $\int&#95;{-\infty}^{c} f(t)dt$ converge et $\int_c^{+\infty} f(t)dt$ converge ;
- type $\int_a^{+\infty}$ avec $f$ non bornée sur $]a,+\infty[$ ;
- type $\int_a^b$ avec $f$ <span class="trnote" data-type="inferé" data-page="006">non bornée</span> au voisinage de $a$ et de $b$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

ex : $\int&#95;{-1}^{1} \frac{x^4}{(x^2+1)\sqrt{1-x^2}}dx$ ; en $1$ : $f(x) \sim \frac{1}{2\sqrt{2}\sqrt{1-x}}$ et $\int_0^1 \frac{dx}{\sqrt{1-x}}$ converge ; en $-1$ : idem ($f$ paire).

</div>

## III. Calcul d'intégrales impropres

### 1°) Intégration par parties

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

On intègre (quand les conditions le permettent) par parties sur $[a,X]$ et on regarde si on peut passer à la limite.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

ex : $\int_0^{+\infty} xe^{-x}dx$, car $xe^{-x} = o(1/x^2)$ ;

d'où $\int_0^{+\infty} xe^{-x}dx$ converge :
$$
\int_0^X xe^{-x}dx = [-e^{-x}x]_0^X + \int_0^X e^{-x}dx
$$
$$
\int_0^X xe^{-x}dx \xrightarrow[X\to+\infty]{} \int_0^{+\infty} xe^{-x}dx
$$
avec $-e^{-X}X \to 0$ quand $X \to +\infty$, donc :
$$
\int_0^{+\infty} xe^{-x}dx = \int_0^{+\infty} e^{-x}dx = 1
$$

</div>

### 2°) Changement de variable

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Le théorème s'étend au cas présent : $\varphi : [\alpha,\beta] \to [a,+\infty[$ (éventuellement $\beta = +\infty$), $\varphi(\alpha) = a$ et $\varphi(t) \to +\infty$ quand $t \to \beta$, et $\varphi$ C¹ sur $[\alpha,\beta[$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

ex : $\int_0^{+\infty} \frac{e^{\arctan t}}{(1+t^2)^{3/2}}dt$ ; on pose $t = \tan u$, $u \in [0,\frac{\pi}{2}[$ ($\tan$ C¹, $dt = (1+\tan^2 u)du$) :
$$
\int_0^{+\infty} \frac{e^{\arctan t}}{(1+t^2)^{3/2}}dt = \int_0^{\pi/2} \frac{e^u}{(1+\tan^2 u)^{3/2}}du = \int_0^{\pi/2} e^u\cos^3 u\,du
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Soit $f$ continue sur $]a,b[$ (éventuellement $a = -\infty$, $b = +\infty$).
Soit $\varphi$ C¹, difféomorphe de $]\alpha,\beta[$ sur $]a,b[$ ($\alpha, \beta$ peuvent aussi prendre les valeurs $-\infty, +\infty$), telle que $\lim&#95;{t\to\alpha} \varphi(t) = a$ et $\lim&#95;{t\to\beta} \varphi(t) = b$.
Alors $\int&#95;\alpha^\beta (f\circ\varphi)\varphi'(t)dt$ et $\int_a^b f(x)dx$ sont de même nature, et en cas de convergence il y a égalité des 2 intégrales.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $Y \in ]\alpha,\beta[$, $c = \varphi(Y) \in ]a,b[$ :
$$
\int_Y^T (f\circ\varphi)\varphi'(t)dt = \int_c^X f(u)du \quad \text{avec } X = \varphi(T),\ \forall T \in ]\alpha,\beta[
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite)</span>

quand $T \to \beta$ : si $\int_Y^\beta (f\circ\varphi)\varphi'(t)dt$ admet une limite, alors
$$
\int_c^b f(x)dx = \int_Y^\beta (f\circ\varphi)\varphi'(t)dt
$$
car <span class="trnote" data-type="corrigé" data-page="008" data-note="scan 008 : φ⁻¹(X) → β quand X → b (bijection réciproque, pas la dérivée)">$\varphi^{-1}(X) \to \beta$</span> quand $X \to b$, et réciproquement.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

(refaire <span class="trnote" data-type="inferé" data-page="008">$\int_0^{\pi/2} \tan^{1/3} x dx$</span> avec cette méthode).

</div>

## Feuille d'exercices n° 23 — Intégrales généralisées

<ol class="enonces">
<li>Déterminer la nature des intégrales suivantes :
a) $\int_1^{+\infty} \frac{e^x}{x^2}dx$
b) $\int_1^{+\infty} e^{-x}(1+\ln^2 x)dx$
c) $\int_1^{+\infty} \frac{\sin^2 x}{x^2+x^3}dx$
d) $\int_1^{+\infty} \frac{\ln x}{x}dx$
e) $\int_1^{+\infty} \frac{\sin^2(1/x)}{\ln(1+\sqrt{x})}dx$
f) $\int_1^{+\infty} \frac{x\ln x}{(x^2+1)^2}dx$
g) $\int_0^1 \sqrt{\frac{1-x}{1+x}}dx$
h) $\int_0^{+\infty} \frac{dx}{\sqrt{x}(x-1)}$
i) $\int_0^1 \sqrt{\ln x}dx$
j) $\int_0^{\pi/2} \tan^{1/3} x dx$
</li>
<li>a) Montrer que $\int_0^{+\infty} \frac{\sin x}{x}dx$ converge et que $\int_0^{+\infty} \frac{\sin^2 x}{x}dx$ diverge (on pourra utiliser une intégration par parties). En déduire que $\int_0^{+\infty} \frac{&#124;\sin x&#124;}{x}dx$ diverge.
b) Quelle est la nature de $\int_0^{+\infty} \frac{x\sin x}{(1+x^2)^2}dx$ ?</li>
<li>Intégrales de Bertrand : étudier la nature des intégrales $\int_2^{+\infty} \frac{dx}{x^\alpha \ln^\beta x}$.</li>
<li>a) On note $I_n = \int_2^n \frac{dx}{x\ln x}$ et $S_n = \sum&#95;{k=2}^{n} \frac{1}{n\ln n}$. Encadrer $I_n$ à l'aide des $S_k$.
b) En déduire la nature de la série de terme général $\frac{1}{n\ln n}$.
c) Comment peut-on généraliser ?</li>
<li>On veut calculer $\int_0^{+\infty} \frac{\sin x}{x}dx$.
a) On pose $I_n = \int_0^{\pi/2} \cotan x \sin(2nx)dx$. Calculer $I&#95;{n+1}$ en fonction de $I_n$ et en déduire $I_n$.
b) $J_n = \int_0^{\pi/2} \frac{\sin(2nx)}{x}dx$. Montrer que $J_n$ est convergente.
c) Montrer que l'application $f(x) = \cotan x - \frac{1}{x}$ est de classe C¹ sur $[0,\pi/2]$.
d) En déduire que $I_n - J_n$ converge vers 0.
e) Conclure.</li>
<li>Calculer les intégrales suivantes lorsqu'elles sont convergentes :
a) $\int_0^{\pi} \frac{dx}{a-\cos x}$
b) $\int_0^1 \frac{dx}{\sqrt[3]{1-t^3}}$
c) $\int_1^{+\infty} \frac{dx}{(1+x)\sqrt{x^2-1}}$</li>
</ol>

---
layout: chapitre
title: "Longueur d'un arc paramétré"
numero: 16
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Sup"
niveau_slug: "math-sup"
partie: "Analyse"
source: "Math/Math Sup/Analyse/16 Longueur d'un arc paramétré"
pages: 6
---

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Cadre</span>

Soit $\gamma([a;b], \vec F)$ un arc paramétré $C^0$ de $\mathcal E$. $\mathcal E$ désigne le plan de l'espace affine euclidien orienté.

$$
\vec F : [a;b] \to \mathcal E,\quad t \mapsto \vec F(t) \quad \text{partout}
$$

$\mathcal E$ est rapporté à une base $(O, \vec i, \vec j)$ ou $(O, \vec i, \vec j, \vec k)$.

Support de $\gamma$ :

$$
\Gamma = \{M \mid \exists t \in [a;b],\ \overrightarrow{OM} = \vec F(t)\}
$$

</div>

### I. Arc rectifiable — Longueur

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Subdivisions</span>

$\gamma([a;b])$ : l'ensemble des subdivisions de $[a;b]$.

$\sigma \in \gamma([a;b])$ : $\sigma = (t_0, \dots, t_n)$

$a = t_0 < t_1 < \dots < t_n = b$

On définit $L&#95;\sigma = \sum&#95;{i=0}^{n-1} A_i A&#95;{i+1}$, avec $\overrightarrow{OM_i} = \vec F(t_i)$.

$L&#95;\sigma$ est la longueur de la ligne brisée $A_0, \dots, A_n$ inscrite dans $\Gamma$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

On dit que $\Gamma$ est rectifiable si $&#92;&#123;L&#95;\sigma \mid \sigma \in \gamma([a;b])&#92;&#125;$ est majoré.

La quantité $\ell(\Gamma) = \sup&#92;&#123;L&#95;\sigma \mid \sigma \in \gamma([a;b])&#92;&#125;$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Tout sous-arc d'un arc rectifiable est rectifiable et sa longueur est inférieure à celle de l'arc entier.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$\Gamma$ support de $\gamma([a,b], \vec F)$

$\Gamma'$ sous-arc de support de $\gamma'([c,d], \vec F)$ avec $[c,d] \subset [a,b]$

soit $\sigma'$ subd de $[c,d]$

$\sigma = \sigma' \cup &#92;&#123;a,b&#92;&#125;$ subdivision de $[a,b]$

$L&#95;\sigma = AC + L&#95;{\sigma'} + DB$

$L&#95;{\sigma'} \le L&#95;\sigma \le \ell(\Gamma)$, $\Gamma$ est rectifiable

donc $&#92;&#123;L&#95;{\sigma'} \mid \sigma' \in \gamma([c,d])&#92;&#125;$ est majoré, $\Gamma'$ est rectifiable

et $\ell(\Gamma') = \sup&#92;&#123;L&#95;{\sigma'} \mid \sigma' \in \gamma([c,d])&#92;&#125; \le \ell(\Gamma)$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 2</span>

Soit $\Gamma$ support de $\gamma([a;b], \vec F)$ $C^0$, $c \in [a;b]$

$\Gamma_1$ support de $\gamma_1([a,c], \vec F)$

$\Gamma_2$ support de $\gamma_2([c,b], \vec F)$

<span class="trnote" data-type="corrigé" data-page="002" data-note="Énoncé : « si Γ₁ et Γ₂ rectifiables, alors Γ rectifiable » — c'est une hypothèse, pas une conclusion ; la démo (1) qui suit la suppose (scan 001verso).">Si $\Gamma_1$ et $\Gamma_2$ sont rectifiables, alors $\Gamma$ est rectifiable et $\ell(\Gamma) = \ell(\Gamma_1) + \ell(\Gamma_2)$</span>

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

(1) $\Gamma$ rectifiable

$\sigma \in \gamma([a;b])$, $\sigma = (t_0, \dots, t_n)$

on suppose $t_i < c < t&#95;{i+1}$

$\sigma_1 = (t_0, \dots, t_i, c)$, $\sigma_2 = (c, t&#95;{i+1}, \dots, t_n)$

$\sigma_1 \in \gamma([a,c])$, $\sigma_2 \in \gamma([c,b])$

$$
L_\sigma = \sum_{k=0}^{n-1} A_kA_{k+1} \le \sum_{k=0}^{i-1} A_kA_{k+1} + A_iC + CA_{i+1} + \sum_{k=i+1}^{n-1} A_kA_{k+1} \le L_{\sigma_1} + L_{\sigma_2}
$$

$\Gamma_1$ et $\Gamma_2$ sont rectifiables

$L&#95;\sigma \le \ell(\Gamma_1) + \ell(\Gamma_2)$

$&#92;&#123;L&#95;\sigma \mid \sigma \in \gamma([a,b])&#92;&#125;$ majoré par $\ell(\Gamma_1) + \ell(\Gamma_2)$

donc $\Gamma$ est rectifiable et $\ell(\Gamma) \le \ell(\Gamma_1) + \ell(\Gamma_2)$

(2) $\ell(\Gamma) = \ell(\Gamma_1) + \ell(\Gamma_2)$

Rappel : <span class="trnote" data-type="inferé" data-page="002">$\forall M \in \Gamma,\ \exists t \in [a,b]$ tq $M = \vec F(t)$</span> ; $\ell(\Gamma) = \sup&#92;&#123;L&#95;\sigma \mid \sigma \in \gamma([a,b])&#92;&#125;$

Soit $\varepsilon > 0$

$\exists \sigma_1 \in \gamma([a,c]),\ \exists \sigma_2 \in \gamma([c,b])$ tq $L&#95;{\sigma_1} > \ell(\Gamma_1) - \frac{\varepsilon}{2}$ et $L&#95;{\sigma_2} > \ell(\Gamma_2) - \frac{\varepsilon}{2}$

$\sigma = \sigma_1 \cup \sigma_2$ subd de $[a,b]$

<span class="trnote" data-type="inferé" data-page="002">$L&#95;\sigma = L&#95;{\sigma_1} + L&#95;{\sigma_2} > \ell(\Gamma_1) + \ell(\Gamma_2) - \varepsilon$, d'où $\ell(\Gamma) \ge \ell(\Gamma_1) + \ell(\Gamma_2) - \varepsilon$, donc $\ell(\Gamma) \ge \ell(\Gamma_1) + \ell(\Gamma_2)$</span>

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété 3</span>

Si $\vec F$ est $C^1$ sur $[a,b]$, $a < b$, $\Gamma$ est rectifiable et

$$
\ell(\Gamma) = \int_a^b \lVert \vec F'(t)\rVert\,dt
$$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

Dans le cas où $\vec F$ <span class="trnote" data-type="corrigé" data-page="002" data-note="Scan 001verso : « F⃗ est C¹ » (introduit F' continue puis la continuité de ‖F'(t)‖) ; « n'est pas C¹ : Γ n'est pas rectifiable » était une inférence erronée (un arc non C¹ peut être rectifiable).">est $C^1$ : $\vec F'$ continue ;</span> $\lVert\cdot\rVert$ (norme euclidienne) est continue, <span class="trnote" data-type="corrigé" data-page="002" data-note="Scan 001verso : « t ↦ ‖F⃗'(t)‖ continue sur [a;b] » — norme et prime omises dans la transcription.">$t \mapsto \lVert\vec F'(t)\rVert$ continue sur $[a;b]$</span>, $t \mapsto \int_a^t \lVert\vec F'(t)\rVert&#92;&#44;dt$ est bien définie.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Soit $\sigma \in \gamma([a,b])$, $\sigma = (t_0, \dots, t_n)$

$$
A_iA_{i+1} = \lVert \overrightarrow{A_iA_{i+1}} \rVert = \lVert \vec F(t_{i+1}) - \vec F(t_i)\rVert = \left\lVert \int_{t_i}^{t_{i+1}} \vec F'(t)\,dt \right\rVert \quad (\vec F\ C^1)
$$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration (suite)</span>

$$
\le \sum_{i=0}^{n-1} \int_{t_i}^{t_{i+1}} \lVert \vec F'(t)\rVert\,dt \le \int_a^b \lVert \vec F'(t)\rVert\,dt \qquad (t_i \le t_{i+1})
$$

$$
L_\sigma \le \sum_{i=0}^{n-1} \int_{t_i}^{t_{i+1}} \lVert \vec F'(t)\rVert\,dt \le \int_a^b \lVert \vec F'(t)\rVert\,dt
$$

$\Gamma$ est rectifiable et $\ell(\Gamma) \le \int_a^b \lVert\vec F'(t)\rVert&#92;&#44;dt$

(2) $\ell(\Gamma) = \int_a^b \lVert\vec F'(t)\rVert&#92;&#44;dt$

Soit $\ell(t)$ la fonction qui à $t$ associe la longueur de l'arc $\widehat{A(a)A(t)}$ ; $\ell$ est dérivable de dérivée $\lVert\vec F'(t)\rVert$.

Soit $t \in [a,b]$, $h > 0$, $t+h \in [a,b]$

$\ell(t+h) - \ell(t) = \ell(\widehat{A(t)A(t+h)})$

$\lVert \overrightarrow{A(t)A(t+h)}\rVert \le \ell(t+h) - \ell(t) \le \int_t^{t+h} \lVert\vec F'(t)\rVert&#92;&#44;dt$ (d'après, pour $t \le t+h$)

$\lVert \vec F(t+h) - \vec F(t)\rVert \le \ell(t+h) - \ell(t) \le \int_t^{t+h} \lVert\vec F'(t)\rVert&#92;&#44;dt$

$h \to 0^+$ : $\left\lVert \frac{\vec F(t+h)-\vec F(t)}{h}\right\rVert \le \frac{\ell(t+h)-\ell(t)}{h} \le \frac{1}{h}\int_t^{t+h} \lVert\vec F'(t)\rVert&#92;&#44;dt$

Théorème de la moyenne : $\lVert\vec F'(t)\rVert$ est continue donc $\frac{1}{h}\int_t^{t+h} \lVert\vec F'(t)\rVert&#92;&#44;dt = \lVert\vec F'(\xi)\rVert$, $\xi \in [t, t+h]$

$\vec F$ $C^1$ donc $\left\lVert \frac{\vec F(t+h)-\vec F(t)}{h}\right\rVert \xrightarrow[h \to 0]{} \lVert\vec F'(t)\rVert$

donc $\frac{\ell(t+h)-\ell(t)}{h} \xrightarrow[h \to 0^+]{} \lVert\vec F'(t)\rVert$

On a obtenu pour $h < 0$ le même résultat : $\frac{\ell(t+h)-\ell(t)}{h} \xrightarrow[h \to 0]{} \lVert\vec F'(t)\rVert$

$\ell$ est dérivable et $\ell'(t) = \lVert\vec F'(t)\rVert$

$\ell(t) = \int_a^t \lVert\vec F'(u)\rVert&#92;&#44;du + c$

$\ell(a) = \widehat{AA} = 0$ d'où $c = 0$

$\ell(t) = \int_a^t \lVert\vec F'(t)\rVert&#92;&#44;dt$

et pour $t = b$ : $\ell(\Gamma) = \int_a^b \lVert\vec F'(t)\rVert&#92;&#44;dt$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple : calcul de la longueur d'une ellipse</span>

$\Gamma$ : $\vec F(t) = \begin{pmatrix} a\cos t &#92;&#92; b\sin t\end{pmatrix}$, $t \in [0, 2\pi]$, $C^1$, $a > 0$, $b > 0$

<span class="trnote" data-type="corrigé" data-page="003" data-note="Ligne présente sur le scan 002recto mais omise dans la transcription : F⃗'(t) = (−a sin t ; b cos t).">$\vec F'(t) = \begin{pmatrix} -a\sin t &#92;&#92; b\cos t\end{pmatrix}$</span>

$$
\ell(\Gamma) = \int_0^{2\pi} \sqrt{a^2\sin^2 t + b^2\cos^2 t}\,dt = \int_0^{2\pi} \sqrt{a^2 + (b^2-a^2)\cos^2 t}\,dt
$$

</div>

### II. Abscisse curviligne

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

Soit $\Gamma$ orienté $C^1$ et $A \in \Gamma$. L'abscisse curviligne de $M \in \Gamma$ d'origine $A$ et orientée suivant le sens de $\Gamma$ :

$$
s(M) = +\int_{t_A}^{t_M} \lVert \vec F'(t)\rVert\,dt \quad \text{avec } \overrightarrow{OM} = \vec F(M),\ \overrightarrow{OA} = \vec F(A)
$$

si $t < t_A$ :

$$
s(M) = -\int_{t_M}^{t_A} \lVert \vec F'(t)\rVert\,dt
$$

</div>

Interprétation : $\lvert s(M)\rvert$ est la longueur de l'arc $\widehat{AM}$.

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Si $\Gamma$ est $C^1$, $\varphi : t \mapsto s(t)$ est $C^1$ et l'abscisse curviligne de $M(t)$

$\varphi'(t) = \lVert\vec F'(t)\rVert > 0$

Si $\Gamma$ n'admet pas de point stationnaire, $\varphi$ est un $C^1$ difféomorphisme de $[a,b]$ sur $\varphi([a,b])$

</div>

### Centre de gravité

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Formules</span>

$\delta(x,y,z)$ masse volumique du point $(x,y,z)$

$$
\bar x = \iiint_{\text{objet}} x\,\delta(x,y,z)\,dx\,dy\,dz
$$

$$
\bar y = \iiint_{\text{objet}} y\,\delta(x,y,z)\,dx\,dy\,dz
$$

$$
\bar z = \iiint_{\text{objet}} z\,\delta(x,y,z)\,dx\,dy\,dz
$$

$\Delta$ une droite ou un point : <span class="trnote" data-type="inferé" data-page="004">$I&#95;\Delta = \iiint d(M(x,y,z), \Delta)^2&#92;&#44;\delta(x,y,z)&#92;&#44;dx&#92;&#44;dy&#92;&#44;dz$</span>

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

$\delta(x,y,z) = \frac{M}{\frac{4}{3}\pi R^3} = \delta$ (constante)

$\bar x = \delta\iiint&#95;{\mathcal B} z&#92;&#44;dx&#92;&#44;dy&#92;&#44;dz = 0$ par symétrie

$$
I_z = \delta\iiint_{\mathcal B} \rho^2\sin^2\varphi\,d\rho\,d\varphi\,d\theta = \delta\int_0^R\int_0^\pi\int_0^{2\pi} \rho^2\sin^2\varphi\,d\rho\,d\varphi\,d\theta = \delta\int_0^R \rho^2\,d\rho \int_0^\pi \sin^2\varphi\,d\varphi \int_0^{2\pi} d\theta
$$

$$
= \delta\left(\frac{R^3}{3}\right)(2)(2) = \frac{4}{3}\delta\pi R^5 = \frac{2}{5}MR^2
$$

$I_0 = I_x + I_y + I_z = 3I_z$, $\quad I&#95;{x_0} = \frac{2}{3}I_z = \frac{2}{5}MR^2$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Paramétrage normal</span>

On pose $s(t) = \int_a^t \lVert\vec F'(u)\rVert&#92;&#44;du$ ; $s$ bij de $[a,b]$ sur $[s(a), s(b)]$ car $s'(t) = \lVert\vec F'(t)\rVert > 0$

$\vec F'$ ne s'annule pas (pas de point stationnaire)

donc $s$ est « strictement croissante », continue donc bijective

$\vec G = \vec F \circ s^{-1}$ est un paramétrage de l'arc $\Gamma$ appelé **paramétrage normal**

$s \mapsto \vec G(s)$

<span class="trnote" data-type="inferé" data-page="005">$s(\varphi(s)) = \int_a^{\varphi(s)} \lVert\vec F'(t)\rVert&#92;&#44;dt$, $\vec G = \vec F \circ \varphi^{-1}(s)$</span>

$$
\vec G'(s) = \frac{\vec F'(\varphi(s))}{\lVert\vec F'(\varphi(s))\rVert}\quad \text{unitaire, dirigé dans le sens de parcours}
$$

$\vec G'(s)$ s'appelle le **vecteur tangent**

</div>

### Conique

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Réduction</span>

$$
\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1 \quad \text{avec } a = \sqrt{-\frac{1}{\lambda}},\ b = \sqrt{-\frac{1}{\mu}}
$$

(1) si $\lambda\mu < 0$, $\psi \neq 0$ : $\mathcal C$ est la réunion de deux droites

$$
y = c\sqrt{-\frac{\lambda}{\mu}}\,x,\quad c \in \{-1, 1\}
$$

(2) si $\lambda\mu > 0$, $\psi = 0$ : $a = \frac{1}{\sqrt{-\lambda}}$, $b = \frac{1}{\sqrt{-\mu}}$, $\mathcal C$ est une ellipse

2ème cas : $\lambda > 0$ et $\det A = 0$

Supposons par ex. $\mu = 0$ ($\lambda \neq 0$) car $A \neq 0$

Dans $(O, \vec x, \vec y)$ : <span class="trnote" data-type="inferé" data-page="005">$M'(x',y')$ tq $\lambda x'^2 + 2b'x'y' + c'y'^2 = 0$</span>

- si $c' = 0$ : <span class="trnote" data-type="inferé" data-page="005">$\mathcal C$ est une droite de la forme $x' = \text{cste}$</span>
- si $c' \neq 0$ : <span class="trnote" data-type="inferé" data-page="005">dans $(\Omega, \vec u, \vec v)$, $M'(x',y') \in \mathcal C \iff b'x'^2 + c'y'^2 = 0$, $(\mathcal C)$ parabole</span>

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

si $\varphi(x,y) = ax^2 + 2bxy + cy^2 + dx + ey + f$ et $\det A \neq 0$ avec $A = \begin{pmatrix} a & b &#92;&#92; b & c\end{pmatrix}$ la matrice associée :

- si $\det A > 0$ : $\mathcal C$ ellipse, $\varphi(x,y) = 0$ est dit de type **ellipse**
- si $\det A < 0$ : **hyperbole**
- si $\det A = 0$ : **parabole**

</div>

<ol class="enonces">
<li>Existe $A$</li>
<li>Étude de ses valeurs propres $\Rightarrow$ type de la conique</li>
<li>Étude d'une base de vecteurs propres $(\vec x, \vec y)$</li>
<li>Étude de la nouvelle équation de $(O; \vec x, \vec y)$</li>
<li>$\frac{x'^2}{\lambda} + \frac{y'^2}{\mu} + \dots + f = 0$</li>
<li>Translation, changement d'origine</li>
</ol>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

$5x^2 + 5y^2 + 6xy - 4x + 4y = 0$, $\quad A = \begin{pmatrix} 5 & 3 &#92;&#92; 3 & 5\end{pmatrix}$, valeurs propres $2$ et $8$

type : ellipse

$$
P = \frac{1}{\sqrt2}\begin{pmatrix} 1 & -1 \\ 1 & 1\end{pmatrix},\quad P^{-1}AP = \begin{pmatrix} 2 & 0 \\ 0 & 8\end{pmatrix}
$$

<span class="trnote" data-type="inferé" data-page="006">$\begin{cases} x = \frac{x'-y'}{\sqrt2} \\ y = \frac{x'+y'}{\sqrt2}\end{cases}$
</span>

$\mathcal C$ :

$$
2x'^2 + 8y'^2 - 4(x'+y') + 4(y'-x') = 0
$$

$$
2x'^2 + 8y'^2 - 8x' = 0
$$

$$
2(x'^2 - 4x') + 8y'^2 = 0
$$

$$
2(x'-2)^2 + 8y'^2 = 8
$$

$$
\frac{(x'-2)^2}{4} + y'^2 = 1
$$

</div>

### II. Recherche de centre

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Centre d'une conique</span>

$\mathcal C$ admet un centre $S$ : $\forall M \in \mathcal C$, le symétrique de $M$ par rapport à $S$ appartient à $\mathcal C$. Soit $S(x_0, y_0)$ dans $(O, \vec x, \vec y)$.

$M(x,y) \in \mathcal C \implies$

$$
a(x+x_0)^2 + 2b(x+x_0)(y+y_0) + c(y+y_0)^2 + d(x+x_0) + e(y+y_0) + f = 0
$$

Par unicité des coefficients, $\forall (x,y) \in \mathcal C$ :

$$
\begin{cases} 2ax_0 + 2by_0 + d = 0 \\ 2bx_0 + 2cy_0 + e = 0 \end{cases}
$$

et $(x_0, y_0)$ est donné par la résolution de ce système.

</div>

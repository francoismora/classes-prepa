---
layout: chapitre
title: "Courbes en polaire"
numero: 8
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Spé"
niveau_slug: "math-spe"
partie: "Analyse"
source: "Math/Math Spé/Analyse/08 Courbes en polaire"
pages: 14
---


## I. Rappels sur les coordonnées polaires

$E$ : plan affine euclidien, $\mathcal{R}(O;\vec i,\vec j)$ repère orthonormé direct.

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

$M \in E$, $M = O + x\vec i + y\vec j$ ; on appelle **coordonnées polaires** de $M$ tout couple $(r,\theta) \in \mathbb{R}^2$ tel que

$$
\begin{cases}
x = r\cos\theta \\
y = r\sin\theta
\end{cases}
$$

c'est-à-dire $\overrightarrow{OM} = r\vec u(\theta)$ où $\vec u(\theta) = \cos\theta&#92;&#44;\vec i + \sin\theta&#92;&#44;\vec j$ ; $M$ est alors de coordonnées polaires $(r,\theta)$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

Recherche d'un système de coordonnées polaires à partir d'un point $O$ :

(1) $M \neq O$ : alors tout couple $(r,\theta)$ convient ; c'est un système de coordonnées polaires <span class="trnote" data-type="corrigé" data-page="001" data-note="scan 001recto : « d'un point M(≠O) »">du point $M$ ($M \neq O$)</span>.

(2) $M \neq O$ : $r = &#92;&#124;\overrightarrow{OM}&#92;&#124;$, $\vec u = \frac{\overrightarrow{OM}}{&#92;&#124;\overrightarrow{OM}&#92;&#124;}$ vecteur unitaire de $\overrightarrow{OM}$.

(3) si $M = r\vec u(\theta)$ où $\vec u(\theta) = \cos\theta&#92;&#44;\vec i + \sin\theta&#92;&#44;\vec j$, alors $\vec u&#92;&#44;'(\theta) = -\sin\theta&#92;&#44;\vec i + \cos\theta&#92;&#44;\vec j = \frac{d\vec u}{d\theta}$.

(4) $\forall\theta$, $(\vec u(\theta), \vec u&#92;&#44;'(\theta))$ base mobile ; $(O;\vec u(\theta), \vec u&#92;&#44;'(\theta))$ repère tournant ; $(r,\theta)$ système de coordonnées polaires.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

Relation entre 2 systèmes de coordonnées polaires d'un point $M$ :

$M \neq O$ : $\overrightarrow{OM} = r\vec u(\theta) = r_1\vec u(\theta_1)$ ; $&#124;r&#124; = &#124;r_1&#124;$ ; $r = r_1$ ou $r = -r_1$ ;

si $r = r_1$ : $\vec u(\theta) = \vec u(\theta_1)$ et $\theta \equiv \theta_1\ [2\pi]$ ;

si $r = -r_1$ : $\vec u(\theta) = -\vec u(\theta_1)$ et $\theta \equiv \theta_1 + \pi\ [2\pi]$.

Tout point $M$ de $E$ possède une double infinité de coordonnées polaires : $(r; \theta + 2k\pi)$ ; $(-r; \theta + \pi)$.

</div>

## II. Généralités sur les courbes en polaire

On peut définir de 2 manières une courbe en polaire :

(1) $D \subset \mathbb{R}^2$, $F : D \to \mathbb{R}$ ;

$$
\Gamma = \{ M \in E_2 \text{ de coordonnées polaires } (r,\theta) \mid F(r,\theta) = 0 \}
$$

« $F(r,\theta) = 0$ » est l'équation polaire de $\Gamma$ ; on peut utiliser la forme explicite : a) $r = G(\theta)$ ; b) $\theta = H(r)$.

(2) $r : I \to \mathbb{R}$, $\theta \mapsto r(\theta)$ et on considère l'arc $\theta \mapsto r(\theta)\vec u(\theta)$ ; on dira que $\varphi$ est un paramétrage polaire de $(\mathcal{C}, f)$.

## III. Étude locale

Domaine : $I \to E$ ; $\theta \mapsto \vec f(\theta) = O + r(\theta)\vec u(\theta)$ ;

$$
\vec f\,'(\theta) = \frac{d}{d\theta}\bigl(\overrightarrow{Of(\theta)}\bigr) = r'(\theta)\vec u + r\vec u\,'
$$

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Tout point différent de $O$ (i.e. du pôle) est un point régulier.

</div>

(1) il existe un plus petit entier $q \geq 2$ tel que $(\vec f&#92;&#44;'(\theta_0), \vec f&#92;&#44;''(\theta_0))$ soit libre au voisinage de $\theta_0$ : [schémas : $q$ pair → point aplati ; $q$ impair → point d'inflexion géométrique]

**Étude du pôle** — il existe $\theta_0$ où $r(\theta_0) = 0$ :

(2) soit $p \geq 1$ le plus petit entier tel que $r^{(p)}(\theta_0) \neq 0$ ; alors <span class="trnote" data-type="corrigé" data-page="001" data-note="exposant (p) ajouté : (Of(θ))^(p) d'après le scan 001verso">la droite d'angle polaire $\theta_0$ est tangente à la courbe</span> :

$$
(\overrightarrow{Of})^{(p)}(\theta) \underset{\theta\to\theta_0}{=} \ldots = r^{(p)}(\theta_0)\vec u(\theta_0)
$$

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Conclusion</span>

Si une courbe en polaire passe par $O$ pour la valeur $\theta_0$, alors la droite d'angle polaire $\theta_0$ est tangente à la courbe.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$f^{(p)}(\theta_0) = 0$, $p$ plus petit entier tel que $(\vec f^{(p)}(\theta_0), \vec f^{(p+1)}(\theta_0))$ libre.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

$$
(\overrightarrow{Of})^{(p+1)}(\theta_0) = \sum_{k=0}^{p+1}\binom{p+1}{k} r^{(k)} \vec u^{(p+1-k)} = (p+1)r^{(p)}(\theta_0)\vec u\,' + \dots + r^{(p+1)}(\theta_0)\vec u(\theta_0)
$$

et $\vec f^{(p)}(\theta_0) = r^{(p)}(\theta_0)\vec u(\theta_0)$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Conséquence</span>

[schémas] $p$ pair : rebroussement de première espèce ; <span class="trnote" data-type="corrigé" data-page="002" data-note="scan 002recto : « p impair → méplat »">$p$ impair : méplat</span>.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$V = $ angle de droite entre le rayon vecteur $\overrightarrow{Of(\theta)}$ et la tangente en $f(\theta)$ ; $\tan V = \dfrac{r}{r'}$.

</div>

## IV. Réduction de l'étude et tracé

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

a) **Périodicité de $r$** : $\rho$ = période de $r$ : $\forall\theta$, $r(\theta+\rho) = r(\theta)$.

(1) $\rho = \dfrac{2\pi}{n}$ ($n \in \mathbb{N}^{&#42;}$) : on étudie la courbe sur un intervalle $[\alpha;\alpha+\rho]$ et le tracé complet est obtenu sur $[\alpha;\alpha+\rho[$.

(2) $\rho = \dfrac{2\pi}{n}$ <span class="trnote" data-type="corrigé" data-page="002" data-note="scan 002recto : « n ≠ 1 »">($n \neq 1$)</span> : on étudie la courbe sur $[\alpha;\alpha+\rho]$ et on trace la courbe sur un intervalle. Comment obtenir la courbe toute entière ? $\overrightarrow{Of}(\theta+\rho) = r(\theta+\rho)\vec u(\theta+\frac{2\pi}{n}) = r(\theta)\vec u(\theta+\frac{2\pi}{n})$ ; $\vec f(\theta+\rho)$ se déduit de $\vec f(\theta)$ par $R(O,\frac{2\pi}{n})$ et on complète par $(n-1)$ rotations successives de centre $O$ et d'angle $\frac{2\pi}{n}$.

(3) $\frac{\rho}{\pi} \notin \mathbb{Q}$ : on étudie et on trace la courbe sur $[\alpha;\alpha+\rho]$ ; pour obtenir la courbe complète, il faut faire une infinité de rotations $\rho = R(O;\rho)$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Cas particulier</span>

$r$ vérifie : $\exists p>0$ &#124; $\forall\theta\in\mathbb{R}$, $r(\theta+p) = -r(\theta)$.

Dans ce cas, $p$ est période de $r^2$. On construit la courbe sur $[\alpha;\alpha+p]$, en fait sur $[\alpha;\alpha+\frac{p}{2}]$ :

$$
\overrightarrow{Of}(\theta+\tfrac{p}{2}) = -r(\theta)\vec u(\theta+\tfrac{p}{2}) = r(\theta)\vec u(\theta+\tfrac{p}{2}+\pi)
$$

$\vec f(\theta+\frac{p}{2})$ se complète par $R(O;\pi+\frac{p}{2})$ ; $\frac{p}{2}$ = antipériode ou pseudo-période.

Si $p = 2\pi$ : $R(O;\pi) = \mathrm{Id}$, et toute la courbe est obtenue sur un intervalle de longueur $\pi$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">b) Cas des symétries</span>

(1) $\exists\omega\in\mathbb{R}$ &#124; $\forall\theta$, $r(\omega-\theta) = r(\theta)$ (en particulier $\omega = 0$ → symétrie $(Ox)$, $\omega = \pi$ → symétrie $(Oy)$) : alors on étudie la courbe sur $\left]\frac{\omega}{2};+\infty\right[$ et symétrie / $\Delta$ d'angle polaire $\frac{\omega}{2}$.

(2) $\exists\omega\in\mathbb{R}$ &#124; $\forall\theta$, $r(\omega-\theta) = -r(\theta)$ : on étudie la courbe sur $\left]\frac{\omega}{2};+\infty\right[$ ; symétrie / $\Delta$ d'angle polaire $\frac{\omega}{2}+\frac{\pi}{2}$.

Quand on a tout réduit le domaine d'étude, on recherche si la transformation utilisée conserve globalement $D$.

</div>

## V. Quelques courbes à connaître

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple — Cercle passant par le pôle $O$</span>

$M \in (\mathcal{C}) \Rightarrow \overrightarrow{OM}\cdot\overrightarrow{IM} = 0 \Leftrightarrow Ax + By = x^2+y^2 \Leftrightarrow r^2 = r(A\cos\theta + B\sin\theta)$

$$
\begin{vmatrix}
-x & A-x \\
-y & B-y
\end{vmatrix}
= 0
$$

d'où $r = A\cos\theta + B\sin\theta$. [schéma : cercle de diamètre $[OI]$, $I(A,B)$]

</div>

ex : $r = \cos(\theta+1) + \cos(\theta+2) + \cos(\theta+3)$

2) **Équation polaire d'une conique dont un foyer est au pôle**

Donnée : (1) $F \in E$ ; (2) $D$ droite de $E$ ; (3) $e > 0$.

On cherche $M$ tel que $d(M,F) = e&#92;&#44;d(M,D)$ ; $d^2(M,F) = e^2 d^2(M,D)$ :

$$
r^2 = e^2(d - r\cos\theta)^2
$$

On obtient : $r = e(d - r\cos\theta)$ (1) ; $r = -e(d - r\cos\theta)$ (2).

$$
\mathcal{P}_1 = \{ M(r,\theta) \mid r^2 = e^2(d - r\cos\theta)^2 \}, \quad
\mathcal{P}_2 = \{ M(r,\theta) \mid r = e(d - r\cos\theta) \}, \quad
\mathcal{P}_3 = \{ M(r,\theta) \mid r = -e(d - r\cos\theta) \}
$$

$M(r,\theta) \in \mathcal{P}&#95;1 \Leftrightarrow M(r,\theta+\pi) \in \mathcal{P}&#95;2 \Leftrightarrow -r = e(d - r\cos\theta) \Leftrightarrow M(-r,\theta) \in \mathcal{P}&#95;3$

Donc $\mathcal{P}&#95;1 = \mathcal{P}&#95;3$, et :

$$
r = \frac{p}{1 + e\cos\theta}
$$

où $p$ paramètre de la conique, $p \in \mathbb{R}$.

Avec $t = \tan\frac{\theta}{2}$ :

$$
\begin{aligned}
r = \frac{1}{\cos\theta\tan(\frac{\theta}{2}+\frac{\pi}{4})}
&= \frac{1+\tan^2\frac{\theta}{2}}{(1-\tan^2\frac{\theta}{2})\tan(\frac{\theta}{2}+\frac{\pi}{4})}
= \frac{1}{\cos^2\frac{\theta}{2}}\cdot\frac{1}{\tan\frac{\theta}{2}+1} \\
&= \frac{1}{\sin\frac{\theta}{2}\cos\frac{\theta}{2}+\cos^2\frac{\theta}{2}}
= \frac{2}{1+\cos\theta+\sin\theta}
= \frac{1+t^2}{(1+t)^2} \\
&= \frac{1}{1+\frac{2t}{1+t^2}} = \frac{1}{1+\sin\theta}
\end{aligned}
$$

## VI. Exemple (recherche d'une équation polaire d'une courbe paramétrée)

Représenter $x = \frac{\cos t - \sin t}{e^t}$, $y = \frac{\cos t + \sin t}{e^t}$ ; i.e. $x = \frac{\sqrt{2}\cos(t+\frac{\pi}{4})}{e^t}$, $y = \frac{\sqrt{2}\cos(t-\frac{\pi}{4})}{e^t}$.

Changement de paramètre $u = t + \frac{\pi}{4}$ : <span class="trnote" data-type="corrigé" data-page="003" data-note="facteur e^{π/4} ajouté d'après le scan 003recto">$x = \sqrt{2}e^{\frac{\pi}{4}}e^{-u}\cos u$, $y = \sqrt{2}e^{\frac{\pi}{4}}e^{-u}\sin u$</span> ;

$$
r = \sqrt{2}e^{\frac{\pi}{4}}e^{-\theta}
$$

<span class="trnote" data-type="corrigé" data-page="003" data-note="r = √2·e^{π/4}·e^{−θ} : facteur e^{π/4} ajouté d'après le scan 003recto">spirale logarithmique</span> ; l'angle entre le rayon vecteur et la tangente = cte $= V$.

ex : $r = \frac{1}{\cos\theta - \sin\theta}$

ex : **Folium de Descartes** : $x^3+y^3-3xy = 0$ ; $y = tx \Rightarrow x = \frac{3t}{1+t^3}$, $y = \frac{3t^2}{1+t^3}$ ;

$$
r^3\cos^3\theta + r^3\sin^3\theta = 3r^2\sin\theta\cos\theta
$$

$r \neq 0$ : $r = \frac{3\sin\theta\cos\theta}{\cos^3\theta+\sin^3\theta}$

## VII. Exercice (Contrôle 99)

<ol class="enonces">
<li>$E_2$ plan affine euclidien, $O \in E_2$. Déterminer l'équation polaire des projections de $O$ sur les tangentes à $(\mathcal{C})$, $(\mathcal{C})$ cercle de $E_2$. (Polaire d'une courbe $(\mathcal{C})$ par rapport à un point $O$ : ensemble des projections de $O$ sur les tangentes à cette courbe.)</li>
</ol>

## VIII. Branches infinies

Soit $f : \theta \mapsto \overrightarrow{f(\theta)} = r(\theta)\vec u(\theta)$, $\theta_0 \in I$ ; lorsque $\theta \to \theta_0$, $\lim&#92;&#124;\overrightarrow{f(\theta)}&#92;&#124; = +\infty$ : droite d'angle polaire $\theta_0$ et direction asymptotique à la courbe.

(1) si <span class="trnote" data-type="corrigé" data-page="004" data-note="scan 004recto : lim r(θ)sin(θ−θ₀) = a et droite Y = a (repère tournant)">$\lim&#95;{\theta\to\theta_0} r(\theta)\sin(\theta-\theta_0) = a \in \mathbb{R}$, alors la droite $Y = a$ (dans le repère tournant)</span> est asymptote à la courbe ;

(2) si $r(\theta)\sin(\theta-\theta_0)$ n'a pas de limite, alors on n'a pas de direction asymptotique (D.A.) ;

(3) $\theta_0$ infini : (a) $\lim&#95;{\theta\to+\infty}&#92;&#124;\overrightarrow{f(\theta)}&#92;&#124; = +\infty$, le point s'éloigne de $O$ en tournant indéfiniment autour de $O$ : on dit qu'on a une branche en spirale ; (b) $\lim&#95;{\theta\to+\infty} r(\theta) = a$, alors le cercle de rayon $&#124;a&#124;$ est asymptote à la courbe ; si $a = \pm\infty$, on parle de point asymptote.

ex : $r = a\theta$ : spirale d'Archimède ; $r = \frac{a}{\theta}$ : spirale hyperbolique. [schémas]

## IX. Concavité

$\theta \mapsto \overrightarrow{Of(\theta)} = r(\theta)\vec u(\theta)$. On dit que $f(\theta)$ admet <span class="trnote" data-type="inferé" data-page="004">une inflexion analytique</span> si $(\vec f(\theta), \vec f&#92;&#44;'(\theta))$ est lié.

$$
\vec f\,'(\theta) = r'\vec u + r\vec u\,' \qquad
\vec f\,''(\theta) = r''\vec u + 2r'\vec u\,' - r\vec u = (r''-r)\vec u + 2r'\vec u\,'
$$

$$
[\vec f\,'(\theta), \vec f\,''(\theta)] = \begin{vmatrix} r' & r \\ r''-r & 2r' \end{vmatrix} = 2r'^2 - rr'' + r^2
$$

On introduit $g : \theta \mapsto g(\theta) = 2r'^2(\theta) - r(\theta)r''(\theta) + r^2(\theta)$.

Cas particulier : $r = \frac{1}{a\theta+b}$ (avec $a \neq 0$) ; lorsque $r(\theta) = \frac{1}{\theta}$, alors $g(\theta) =$ <span class="trnote" data-type="illisible" data-page="004">$r^2(\varphi+\varphi'')$</span>.

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

$\theta \mapsto \overrightarrow{Of(\theta)} = r(\theta)\vec u(\theta)$, $\vec u(\theta) = (\cos\theta, \sin\theta)$, $\theta \in I$.

On dit que la courbe tourne localement sa concavité vers $O$ si, dans un voisinage de $M$, la courbe se trouve du 1/2-plan contenant $O$ et bordé par la tangente en $M$. Dans le cas contraire, la courbe tourne sa concavité à l'opposé de $O$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Si en $\theta_0$, $g(\theta_0) > 0$, la courbe tourne sa concavité vers $O$.

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple — étude de $r = a\cos\theta + b$ ($a, b > 0$)</span>

- étude sur $[0;\pi]$ + symétrie par rapport à $(Ox)$ ;
- « $r(\theta) = 0$ » : $\cos t = -\frac{b}{a}$ :
  - 1° $b > a$ : pas de solution ;
  - 2° $b \leq a$ : $t = \mathrm{Arccos}(-\frac{b}{a})$, $t \in [0;\pi]$ ;
- $g(\theta) = 2a^2 + 2ab\cos\theta + b^2$ ;
- équation $g(\theta) = 0$ : $\cos\theta = -\frac{2a^2+b^2}{2ab}$ ; $2a^2+b^2-3ab \geq 0$ ; $(b-a)(b-2a) \leq 0$ ;
- 1) étude pour $0 \leq b < a$ (le cas $b \geq a$ déjà fait) : $\cos\theta = -\frac{b}{a}$ a 1 racine dans $[\frac{\pi}{2};\pi]$ ; table : $\theta$ : $0$, $\hat\theta$, $\pi$ ; $r$ : $a+b$, $+$, $0$, $-$, $b-a$ [schéma : limaçon à boucle] ;
- 2) $a < b < 2a$ : table : $\theta$ : $0$, $\frac{\pi}{2}$, $\hat\theta$, $\pi$ ; $r$ : $+$, $b$, $+$, $0$, $+$, $b-a$ [schéma] ;
- 3) $\hat\theta$ : $g$ change de signe en $\hat\theta$ ;
- 3) si $b = 2a$ : $g$ s'annule sans changer de signe : point d'inflexion analytique & changement de concavité ;
- 4) $b > 2a$ : concavité tournée vers $O$ ; pas de point d'inflexion.

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple — Lemniscate de Bernoulli</span>

$r^2 = \cos 2\theta$. Soit $(\mathcal{P}&#95;1) : r = \sqrt{\cos 2\theta}$ (symétrie par rapport à $O$) ; $(\mathcal{P}&#95;2) : r = -\sqrt{\cos 2\theta}$.

$r$ est $\pi$-périodique ; on trace $(\mathcal{P}&#95;1)$ sur int $]\alpha;\alpha+\pi[$ et on complète (sym/O).

Ce qui donne $r = \sqrt{\cos 2\theta}$ : $-\frac{\pi}{4} \leq 2\theta \leq \frac{\pi}{4}$ ; $\cos 2\theta \geq 0 \Leftrightarrow \theta \in \left]-\frac{\pi}{4}; \frac{\pi}{4}\right[$ ; $r(-\theta) = r(\theta)$.

Équation cartésienne : $(x^2+y^2)^2 = x^2 - y^2$. [schéma]

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple — $r = a\sin 3\theta$</span>

$r = \sin 3\theta$ ; $r$ est $\frac{2\pi}{3}$-périodique et $\frac{\pi}{3}$-antipériodique ;

et alors $D_e = \left]\alpha; \alpha+\frac{2\pi}{3}\right[ = \left]-\frac{\pi}{3}; \frac{\pi}{3}\right[$ ; et $r$ impaire donc $D_e = \left]0; \frac{\pi}{3}\right[$ ;

$\left[0;\frac{\pi}{3}\right] \to$ rotation d'angle $\frac{2\pi}{3}$ ; $\left[0;\frac{\pi}{6}\right] \to$ rotation d'angle $\pi+\frac{\pi}{3}$ ; $\left[0;\frac{\pi}{6}\right] \to$ symétrie $(Ox, Oy)$. [schéma : trèfle]

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

$$
\begin{cases}
x = \mathrm{ch}(t+1) = \mathrm{ch}t\,\mathrm{ch}1 + \mathrm{sh}t\,\mathrm{sh}1 \\
y = \mathrm{ch}(t+2) = \mathrm{ch}t\,\mathrm{ch}2 + \mathrm{sh}t\,\mathrm{sh}2 \\
z = \mathrm{ch}(t+3) = \mathrm{ch}t\,\mathrm{ch}3 + \mathrm{sh}t\,\mathrm{sh}3
\end{cases}
\qquad
\vec f(t) = \mathrm{ch}t \begin{pmatrix} \mathrm{ch}1 \\ \mathrm{ch}2 \\ \mathrm{ch}3 \end{pmatrix} + \mathrm{sh}t \begin{pmatrix} \mathrm{sh}1 \\ \mathrm{sh}2 \\ \mathrm{sh}3 \end{pmatrix}
$$

$X = \mathrm{ch}t$, $Y = \mathrm{sh}t$ : 1 branche hyperbolique.

</div>

## X. Tangente en polaire, sous forme polaire

Dans $(O; \vec e_r, \vec e&#95;\theta)$ ; $f : \theta \mapsto \overrightarrow{OM} = r(\theta)\vec u(\theta)$.

sous-tangente polaire en $M$ : $OX$ ; sous-normale polaire en $M$ : $OY$.

Coordonnées du point $M$ dans $(O; \vec u(\theta), \vec u&#95;\perp(\theta))$ ; éq° tangente en $M$ : $Y = (X - r)\tan V$ ;

éq° normale en $M$ : $Y = -\frac{1}{\tan V}(X - r)$.

Coordonnées du point $I = (0, -r\tan V)$ ; $J = (0, \frac{r}{\tan V})$. [schéma]

<span class="trnote" data-type="corrigé" data-page="005" data-note="scan 005verso : « −r tanV = −r²/r′ »">$-r\tan V = -\dfrac{r^2}{r'}$</span>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

- Courbes à sous-tangente polaire constante : $\frac{r^2}{r'}$ = cte ; ce qui donne $r = \frac{1}{a\theta+b}$ : spirale hyperbolique.
- Courbes à sous-normale constante : $r' = a$ ; d'où $r = a\theta + b$ : spirale d'Archimède.

</div>

## XI. Utilisation sur les conchoïdes d'une courbe

$E_2$ : plan affine euclidien ; $(\Gamma)$ courbe de $E_2$ ; $O \in E_2$ ; $p > 0$.

Pour tout point $P \in (\Gamma)$, $P \neq O$ : <span class="trnote" data-type="corrigé" data-page="005" data-note="scan 005verso : « ‖PM‖ = ‖PM′‖ = p »">$&#92;&#124;\overrightarrow{PM}&#92;&#124; = &#92;&#124;\overrightarrow{PM'}&#92;&#124; = p$</span>.

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

On appelle **conchoïde** de $(\Gamma)$, par rapport au point $O$, relativement à <span class="trnote" data-type="corrigé" data-page="005" data-note="scan 005verso : « relativement à p »">$p$</span>, l'ensemble des points $M$ et $M'$ lorsque $P$ décrit $(\Gamma)$ (sauf le point $O$). [schéma]

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

Les coordonnées polaires sont bien adaptées pour étudier les conchoïdes d'une courbe.

Application : dans le repère polaire, $(\Gamma) : r = g(\theta)$ ; alors $\mathcal{C}&#95;{D,O,P}$ a pour équation polaire : <span class="trnote" data-type="illisible" data-page="005">…</span>

Si $O \in \Gamma$ ($\exists\theta_0 : g(\theta_0) = 0$), on ne peut plus écrire la courbe $\mathcal{C}&#95;{D,O,P}$ ; alors on rajoute à la conchoïde le point situé sur l'asymptote d'équation polaire $\theta_0$ et $r = t&#92;&#44;p$.

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Application — conchoïde d'un cercle (point du cercle $P_0$)</span>

$r = a\cos\theta$ (cercle de centre $C$) ; $d^2 = \frac{p^2}{&#92;&#124;OH&#92;&#124;}$ ;

$r = a\cos\theta + p$ $(\mathcal{P}&#95;1)$ ; $r = -a\cos\theta - p$ $(\mathcal{P}&#95;1')$ ;

d'où $M(-r; \theta+\pi) \in \mathcal{P}&#95;2$ ou $M(-r;\theta+\pi) = M(r;\theta)$.

Conclusion : toute conchoïde d'un cercle (point du cercle) est un limaçon.

</div>

Conchoïde d'une droite : $(\mathcal{C}) : r = \frac{a}{\cos\theta} + p$ et $(\mathcal{C}') : r = \frac{a}{\cos\theta}$ ;

$$
r = \frac{a}{\cos\theta} + p \qquad r' = \frac{a\sin\theta}{\cos^2\theta}
$$

1) $D_e = [0;\pi]$ privé de $\frac{\pi}{2}$ ;

- $Y = r(\theta)\sin(\theta-\frac{\pi}{2}) = \frac{a\sin(\theta-\frac{\pi}{2})}{\cos\theta} + p\sin(\theta-\frac{\pi}{2}) = -a + p\sin(\theta-\frac{\pi}{2})$ ;
- $\cos\theta = -\frac{a}{p}$ : $a < p$ : il y a une solution entre $]\frac{\pi}{2};\pi[$ ; $a = p$ : $\theta = \pi$ ; $a > p$ : il n'y a pas de solution.

[schémas : <span class="trnote" data-type="corrigé" data-page="006" data-note="scan 006recto : « a<p », « a=p », « a>p »">$a<p$ ; $a=p$ ; $a>p$</span>]

## XII. Courbes en polaires (à connaître parfaitement)

1) **Droite** : si la droite passe par $O$, équation de la forme $\theta = \theta_0$ ; si la droite ne passe pas par $O$, alors :

$$
\rho = \frac{1}{a\sin\theta + b\cos\theta} = \frac{d}{\sin(\theta-\theta_0)}
$$

les valeurs $a$ et $\theta_0$ s'interprètent de la manière suivante : [schéma : $d$, $\theta_0$]

2) **Cercle** : centré en $O$ : $\rho = R$ (rayon du cercle) ; passant par $O$ : $\rho = a\cos\theta + b\sin\theta$ (le centre est le point de coordonnées $(\frac{a}{2}, \frac{b}{2})$) ; équation générale :

$$
\rho^2 - 2\rho\rho_0\cos(\theta-\theta_0) + \rho_0^2 - R^2 = 0
$$

(le centre est le point de coordonnées polaires $(\rho_0,\theta_0)$ et le rayon $R$ ; en pratique, cette relation s'obtient à partir de l'équation générale cartésienne d'un cercle)

3) **Conique** (dont un foyer est au pôle) : si l'axe focal est $Ox$, $O$ : foyer, $e$ : excentricité, et $p$ : paramètre, alors $\rho = \frac{p}{1+e\cos\theta}$ ; si l'axe est quelconque, passant par $O$, l'équation générale s'écrit :

$$
\rho = \frac{A}{B + C\cos\theta + D\sin\theta} \quad (B \neq 0)
$$

(pour une parabole : $B^2 = C^2 + D^2$)

4) **Limaçon de Pascal** : $\rho = a\cos\theta + b$ (i.e. conchoïde d'un cercle par rapport à un point du cercle)

5) **Spirales** :

a) spirale logarithmique : $\rho = ae^{m\theta}$ (l'important est que l'angle entre le rayon vecteur et la tangente est constant) ;

b) spirale d'Archimède : $\rho = a\theta + b$ (sous-normale polaire constante) ;

c) spirale hyperbolique : $\rho = \frac{1}{a\theta+b}$ (sous-tangente polaire constante).

Tracé de $\rho = \frac{1}{\theta}$ : [schéma : $y=1$ est asymptote ; $O$ est point asymptote]

Tracé de $\rho = \theta$ : [schéma : symétrique par rapport à $(Oy)$ ; branche en spirale]

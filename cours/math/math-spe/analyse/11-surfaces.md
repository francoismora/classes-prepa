---
layout: chapitre
title: "Surfaces"
numero: 11
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Spé"
niveau_slug: "math-spe"
partie: "Analyse"
source: "Math/Math Spé/Analyse/11 Surfaces"
pages: 20
---


## I. Généralités


Soit $\mathcal{E}$ un espace euclidien de dimension 3, attaché au repère $\mathcal{R}$ de $\mathcal{E}$.

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Nappe paramétrée</span>

On appelle **nappe paramétrée** à valeurs dans $\mathcal{E}$, de classe $C^k$ ($k \geq 1$), tout couple $(D, F)$ où $D$ est un ouvert de $\mathbb{R}^2$ et $F : D \to \mathcal{E}$, avec $F \in C^k(D; \mathcal{E})$ :

$(u, v) \mapsto F(u, v)$.

$F$ est de classe $C^k$ si les dérivées partielles d'ordre $j \leq k$ existent et sont continues sur $D$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Nappes $C^k$-équivalentes</span>

On dit que deux nappes paramétrées $(D, F)$ et $(\Delta, G)$ de classe $C^k$ sont **$C^k$-équivalentes** s'il existe un $C^k$-difféomorphisme $\Phi$ de $\Delta$ sur $D$ tel que $G = F \circ \Phi$.

($D$, $\Delta$ ouverts de $\mathbb{R}^n$ ; $\Phi$ est un $C^p$-difféomorphisme de $D$ sur $\Delta$ si $\Phi$ est une bijection de classe $C^p$ de $D$ sur $\Delta$ telle que $\Phi^{-1}$ soit aussi de classe $C^p$.)

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Schéma (rappel de cours)</span>

Soit $U$ un ouvert de $\mathbb{R}^n$ ($n \geq 2$) et $f : U \to \mathbb{R}^n$. Si $f \in C^1(U; \mathbb{R}^n)$, si 1) $f$ est injective et 2) pour tout $a \in U$, $\det(J_f(a)) \neq 0$, alors $f(U)$ est un ouvert de $\mathbb{R}^n$ et $f$ induit un $C^1$-difféomorphisme de $U$ sur $f(U)$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Matrice jacobienne</span>

Soit $f : U \subset \mathbb{R}^n \to \mathbb{R}^p$, $(a_1, \ldots, a_n) \mapsto f(a_1, \ldots, a_n)$, admettant des dérivées partielles du premier ordre sur $U$. Alors, pour tout $a \in U$, on appelle **matrice jacobienne** de $f$ en $a$ la matrice (à $p$ lignes et $n$ colonnes) :

$$
J_f(a) = \begin{pmatrix}
\frac{\partial f_1}{\partial x_1}(a) & \cdots & \frac{\partial f_1}{\partial x_n}(a) \\
\vdots & & \vdots \\
\frac{\partial f_p}{\partial x_1}(a) & \cdots & \frac{\partial f_p}{\partial x_n}(a)
\end{pmatrix}
$$

Lorsque $p = n$, $\det(J_f(a))$ est appelé le **jacobien** de $f$ en $a$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">La $C^k$-équivalence est une relation d'équivalence</span>

La relation de $C^k$-équivalence sur l'ensemble des nappes paramétrées de classe $C^k$ ($k \geq 0$) est une relation d'équivalence. Une classe d'équivalence est appelée une **nappe géométrique** (« une surface »). Par abus de langage : surface = nappe paramétrée.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Paramétrage d'une surface</span>

Soit $(D, F)$ une nappe de classe $C^k$. Tout représentant de la classe de $(D, F)$ est un paramétrage de la surface $\Sigma$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Support d'une nappe</span>

$F(D) \subset \mathcal{E}$ (noté $\Sigma$) est appelé le **support** de la nappe $(D, F)$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Point régulier — point simple, double, d'ordre $p$</span>

Soit $(D, F)$ une nappe de classe $C^k$ ($k \geq 1$) et $M_0 \in F(D)$, avec $(u_0, v_0) \in D$ tel que $M_0 = F(u_0, v_0)$. On dit que $M_0$ est un **point régulier** de la surface si $\left(\frac{\partial F}{\partial u}(u_0, v_0), \frac{\partial F}{\partial v}(u_0, v_0)\right)$ est libre.

On dit que $M$ est un point **simple** si $\mathrm{card} F^{-1}&#92;&#123;M&#92;&#125; = 1$, **double** si $\mathrm{card} F^{-1}&#92;&#123;M&#92;&#125; = 2$, **d'ordre $p$** si $\mathrm{card} F^{-1}&#92;&#123;M&#92;&#125; = p$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Nappe régulière</span>

Une nappe $(D, F)$ est dite **régulière** si tout point est régulier.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Pratique : écriture dans un repère</span>

Soit $(D, F)$ une nappe et $\mathcal{R}(O; \vec{i}, \vec{j}, \vec{k})$ un repère de $\mathcal{E}$. Alors :

$D \to \mathcal{E}$, $(u, v) \mapsto F(u, v) = O + f(u, v)\vec{i} + g(u, v)\vec{j} + h(u, v)\vec{k}$,

c'est-à-dire :

$$
(u, v) \mapsto \begin{cases} x = f(u, v) \\ y = g(u, v) \\ z = h(u, v) \end{cases}
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Équation cartésienne d'une nappe paramétrée</span>

(2) Dans un concours, quand on demande d'écrire une équation cartésienne d'une nappe paramétrée, cela revient à éliminer $(x, y, z)$ : $x = f(u, v)$, $y = g(u, v)$, $z = h(u, v)$. Si $A = &#92;&#123;(x, y, z) \mid \phi(x, y, z) = 0&#92;&#125;$, alors $F(D) \subset A$.

</div>

## II. Étude d'une équation cartésienne


Soit $\Phi : \mathbb{R}^3 \to \mathbb{R}$, $\mathcal{S} = &#92;&#123;(x, y, z) \in \mathbb{R}^3 \mid \Phi(x, y, z) = 0&#92;&#125;$, $(x, y, z) \mapsto \Phi(x, y, z)$.

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème des fonctions implicites (fonction de 3 variables)</span>

Soit $\Omega$ un ouvert de $\mathbb{R}^3$, $\phi : \Omega \to \mathbb{R}$ de classe $C^1$, et $(x_0, y_0, z_0) \in \Omega$ tel que $\frac{\partial \phi}{\partial z}(x_0, y_0, z_0) \neq 0$ et $\phi(x_0, y_0, z_0) = 0$. Alors il existe $V$ voisinage ouvert de $(x_0, y_0)$, $W$ ouvert contenant $z_0$, et une application $\psi : V \to W$ de classe $C^1$ tels que :

(1) pour tout $(x, y) \in V$ et $(x, y, z) \in V \times W$ : $\phi(x, y, z) = 0 \Leftrightarrow z = \psi(x, y)$ ;

(2) $\frac{\partial \psi}{\partial x}(x, y) = -\frac{\frac{\partial \phi}{\partial x}(x, y, \psi(x, y))}{\frac{\partial \phi}{\partial z}(x, y, \psi(x, y))}$ et $\frac{\partial \psi}{\partial y}(x, y) = -\frac{\frac{\partial \phi}{\partial y}(x, y, \psi(x, y))}{\frac{\partial \phi}{\partial z}(x, y, \psi(x, y))}$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Paramétrage local d'une surface cartésienne</span>

Localement, au voisinage de $(x_0, y_0, z_0)$, l'équation $\phi(x, y, z) = 0$ équivaut à $z = \psi(x, y)$. D'où un paramétrage local de la surface d'équation $\phi(x, y, z) = 0$ :

$$
(x, y) \mapsto \begin{cases} x = x \\ y = y \\ z = \psi(x, y) \end{cases}
$$

La relation « $z = \psi(x, y)$ » est une équation cartésienne d'une surface.

</div>

## III. Courbes tracées sur une surface — Courbes coordonnées — Plan tangent à une surface


<div class="bloc definition" markdown="1">
<span class="bloc-titre">Courbe tracée sur une surface</span>

Soit $(D, F)$ une nappe paramétrée et $(I, f)$ un arc paramétré tel que $f(I) \subset D$. Alors $t \mapsto f(t) = (u(t), v(t)) \mapsto \varphi(t) = F(u(t), v(t)) = F(f(t))$. On appelle $(I; \varphi)$ la **courbe tracée sur la surface** $(D, F)$ (c'est la courbe dont le support est inclus dans le support de la surface).

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Courbes coordonnées</span>

Soit $(D, F)$ une nappe paramétrée et $M_0 = F(u_0, v_0) \in F(D)$. Comme $D$ est ouvert, il existe un intervalle $I$ de $\mathbb{R}$ tel que $u \mapsto (u, v_0) \in D$ ; alors $u \mapsto F(u, v_0)$ définit la **première courbe coordonnée** passant par $M_0$. De même, $v \mapsto (u_0, v) \mapsto F(u_0, v)$ définit la **seconde courbe coordonnée** passant par $M_0$ (de classe $C^k$).

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Les courbes coordonnées sont obtenues en faisant varier un des paramètres, l'autre restant fixé.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Plan tangent à une surface</span>

Soit $(D, F)$ une nappe paramétrée de classe $C^1$ et $M_0 = F(u_0, v_0) \in F(D)$. On considère les courbes tracées sur la surface, passant par $M_0$, de classe $C^1$ et pour lesquelles le point $M_0$ est régulier (pour la courbe). Si les vecteurs tangents à ces courbes (en $M_0$) engendrent un plan, alors ce plan est appelé **plan tangent** à la surface $(D, F)$ en $M_0$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Plan tangent en un point régulier</span>

Soit $(D, F)$ une nappe de classe $C^1$ et $M_0 = F(u_0, v_0)$ un point régulier de la surface. Alors le plan tangent en $M_0$ à la surface est :

$$
(\Pi_{M_0}) = \left(M_0; \frac{\partial F}{\partial u}(u_0, v_0), \frac{\partial F}{\partial v}(u_0, v_0)\right)
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Comme $M_0$ est régulier, $\left(\frac{\partial F}{\partial u}(u_0, v_0), \frac{\partial F}{\partial v}(u_0, v_0)\right)$ est libre.

(1) Soit $(I, f)$ une courbe tracée sur la surface, passant par $M_0$ et régulière en $M_0$ : $f(t) = (u(t), v(t))$ avec $u(t_0) = u_0$, $v(t_0) = v_0$. Alors $t \mapsto f(t) = (u(t), v(t)) \mapsto F(u(t), v(t)) = \varphi(t)$, avec $M_0 = F(u_0, v_0) = F(u(t_0), v(t_0))$, et :

$$
\varphi'(t_0) = \frac{\partial F}{\partial u}(u_0, v_0) u'(t_0) + \frac{\partial F}{\partial v}(u_0, v_0) v'(t_0) \in \Pi_{M_0}
$$

(2) Soit $\Delta$ une droite passant par $M_0$ et située dans $\Pi&#95;{M_0}$. Montrons qu'il existe une courbe tracée sur la surface, passant par $M_0$, régulière en $M_0$ et tangente à $\Delta$ en $M_0$. Pour tout vecteur $\vec{v} \in \Pi&#95;{M_0}$, il existe $(a, b) \in \mathbb{R}^2$ et un intervalle $I$ ouvert contenant 0 tels que $t \mapsto (at + u_0, bt + v_0) \in D$, et $t \mapsto \psi(t) = F(at + u_0, bt + v_0)$ définit une courbe tracée sur la surface, avec $\frac{\partial F}{\partial u}(u_0, v_0) a + \frac{\partial F}{\partial v}(u_0, v_0) b = \psi'(0)$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Équation analytique du plan tangent en un point régulier</span>

Dans le repère $(O; \vec{i}, \vec{j}, \vec{k})$ : $D \to \mathcal{E}$, $(u, v) \mapsto F(u, v) = O + f(u, v)\vec{i} + g(u, v)\vec{j} + h(u, v)\vec{k}$, c'est-à-dire $F(u, v) = (x, y, z)$ avec $x = f(u, v)$, $y = g(u, v)$, $z = h(u, v)$. Une équation cartésienne du plan tangent en $M_0 = F(u_0, v_0)$ (point régulier) est :

$$
\begin{vmatrix}
x - f(u_0, v_0) & \frac{\partial f}{\partial u}(u_0, v_0) & \frac{\partial f}{\partial v}(u_0, v_0) \\
y - g(u_0, v_0) & \frac{\partial g}{\partial u}(u_0, v_0) & \frac{\partial g}{\partial v}(u_0, v_0) \\
z - h(u_0, v_0) & \frac{\partial h}{\partial u}(u_0, v_0) & \frac{\partial h}{\partial v}(u_0, v_0)
\end{vmatrix} = 0
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Cas particulier des surfaces « $z = \varphi(x, y)$ »</span>

Le paramétrage $(u, v) \mapsto (u, v, \varphi(u, v))$ convient ; tout point est régulier. Une équation cartésienne du plan tangent en $(x_0, y_0, z_0)$, avec $z_0 = \varphi(x_0, y_0)$, est :

$$
\begin{vmatrix}
X - x_0 & 1 & 0 \\
Y - y_0 & 0 & 1 \\
Z - z_0 & \frac{\partial \varphi}{\partial x}(x_0, y_0) & \frac{\partial \varphi}{\partial y}(x_0, y_0)
\end{vmatrix} = 0
$$

c'est-à-dire $(X - x_0)\frac{\partial \varphi}{\partial x}(x_0, y_0) + (Y - y_0)\frac{\partial \varphi}{\partial y}(x_0, y_0) - (Z - z_0) = 0$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Application : surface d'équation « $\phi(x, y, z) = 0$ »</span>

Soit $\phi$ de classe $C^1$ et $\mathcal{A}$ la surface d'équation $\phi(x, y, z) = 0$. Soit $(x_0, y_0, z_0) \in \mathcal{A}$ tel que $\frac{\partial \phi}{\partial z}(x_0, y_0, z_0) \neq 0$. Recherche du plan tangent en $(x_0, y_0, z_0)$ : il existe $U$ ouvert contenant $(x_0, y_0)$, $V$ ouvert contenant $z_0$ et une application $\psi : U \to V$ de classe $C^1$ telle que, pour tout $(x, y) \in U$ : $\phi(x, y, \psi(x, y)) = 0$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Équation cartésienne du plan tangent à « $\phi(x, y, z) = 0$ »</span>

On explicite la relation (1) en substituant les relations (2) :

$$
(X - x_0)\frac{\partial \phi}{\partial x}(x_0, y_0, z_0) + (Y - y_0)\frac{\partial \phi}{\partial y}(x_0, y_0, z_0) + (Z - z_0)\frac{\partial \phi}{\partial z}(x_0, y_0, z_0) = 0
$$

(extension naturelle en dimension 3 de la notion de tangente à une courbe plane).

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple : surface $(\mathcal{S}) : xyz = 1$</span>

Trouver une condition nécessaire et suffisante portant sur $a, b, c, d$ pour que $ax + by + cz + d = 0$ soit tangent à $(\mathcal{S})$.

**Analyse** : $ax + by + cz + d = 0$ (1), avec $(a, b, c) \neq (0, 0, 0)$, plan tangent à la surface en $(x_0, y_0, z_0)$. Une équation cartésienne du plan tangent en $(x_0, y_0, z_0)$ à la surface d'équation $xyz = 1$ est :

$$
(X - x_0) y_0 z_0 + (Y - y_0) x_0 z_0 + (Z - z_0) x_0 y_0 = 0 \quad (2)
$$

Les plans (1) et (2) coïncident si : $\frac{a}{1/x_0} = \frac{b}{1/y_0} = \frac{c}{1/z_0} = \frac{d}{-3}$.

D'où : $x_0 y_0 z_0 = 1$ et $27 abc + d^3 = 0$.

**Synthèse** : $ax + by + cz + d = 0$ avec $(a, b, c) \neq (0, 0, 0)$ est tangent à $(\mathcal{S})$ lorsque $x_0 y_0 z_0 = 1$ avec $x_0 = -\frac{d}{3a}$, $y_0 = -\frac{d}{3b}$, $z_0 = -\frac{d}{3c}$, c'est-à-dire lorsque $abc \neq 0$.

</div>

## IV. Quelques notions sur les surfaces réglées


<div class="bloc definition" markdown="1">
<span class="bloc-titre">Surface réglée</span>

On dit qu'une nappe géométrique est **réglée** si elle admet un paramétrage de la forme (de classe $C^k$, $k \geq 1$) :

$$
F : I \times \mathbb{R} \to \mathcal{E}, \quad (u, v) \mapsto F(u, v) = f(u) + v g(u)
$$

où $f : I \to \mathcal{E}$ et $g : I \to \mathcal{E}$ sont de classe $C^k$ et, pour tout $u$, $g(u) \neq \vec{0}$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Interprétation géométrique</span>

Pour $u \in I$ fixé, $\mathbb{R} \to \mathcal{E}$, $v \mapsto f(u) + v g(u)$ est la droite $\Delta_u$. Le support de $F$ est $\bigcup&#95;{u \in I} \Delta_u$ : le support de la nappe géométrique est engendré par une famille de droites dépendant d'un paramètre.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Réciproque (à étudier sur chaque exemple donné)</span>

Est-ce qu'une famille de droites dépendant d'un paramètre engendre une surface réglée ? Pour $(\Delta_u)&#95;{u \in I}$, on peut toujours choisir un point $f(u) \in \Delta_u$ ; si l'application $u \mapsto f(u)$ est de classe $C^k$ et si l'on peut définir $g : I \to \mathcal{E}$ de classe $C^k$ donnant la direction de $\Delta_u$, alors $(u, v) \mapsto f(u) + v g(u)$ paramètre la nappe.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Plan tangent et génératrice d'une surface réglée</span>

Pour une surface réglée, le plan tangent en chaque point de $\Delta_u$ contient $\Delta_u$ (« développement » : le plan tangent en chaque point d'une surface réglée contient la génératrice passant par ce point).

**Question complémentaire** : trouver une condition nécessaire et suffisante pour que les plans tangents aux points d'une même génératrice $\Delta_u$ soient confondus. <span class="trnote" data-type="corrigé" data-page="003" data-note="scan 003verso : ∂F/∂u(u,v) = f'(u) + v g'(u) et ∂F/∂v(u,v) = g(u) (le « , g(u) » dans ∂F/∂u était une erreur de transcription)">On a :</span>

$$
\frac{\partial F}{\partial u}(u, v) = f'(u) + v g'(u), \qquad \frac{\partial F}{\partial v}(u, v) = g(u)
$$

Les plans tangents en deux points de $\Delta_u$ sont confondus si :

$$
[f'(u) + v g'(u), g'(u), g(u)] = 0
$$

$$
[f'(u), g'(u), g(u)] + v [g'(u), g'(u), g(u)] = 0
$$

d'où, comme $[g'(u), g'(u), g(u)] = 0$ :

$$
[f'(u), g'(u), g(u)] = 0
$$

</div>

## V. Position d'une surface à l'égard d'un plan tangent (courbure et signe)


<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Rappel de calcul différentiel</span>

Soit $f : D \subset \mathbb{R}^2 \to \mathbb{R}$, avec $D$ ouvert, admettant des dérivées partielles d'ordre 2 continues, $(x, y) \mapsto f(x, y)$.

(1) **Notation de Monge** : $r = \frac{\partial^2 f}{\partial x^2}(x, y)$, $s = \frac{\partial^2 f}{\partial x \partial y}(x, y)$, $t = \frac{\partial^2 f}{\partial y^2}(x, y)$ (si $\frac{\partial^2 f}{\partial x \partial y}$ et $\frac{\partial^2 f}{\partial y \partial x}$ existent et sont continues, alors $\frac{\partial^2 f}{\partial x \partial y} = \frac{\partial^2 f}{\partial y \partial x}$).

(2) **Formule de Taylor-Young à l'ordre 2** : pour $(x_0, y_0) \in D$ et $(x_0 + h, y_0 + k) \in D$ :

$$
f(x_0 + h, y_0 + k) = f(x_0, y_0) + h \frac{\partial f}{\partial x}(x_0, y_0) + k \frac{\partial f}{\partial y}(x_0, y_0) + \frac{1}{2} (h, k) A \begin{pmatrix} h \\ k \end{pmatrix} + o(\|(h, k)\|^2)
$$

avec, en posant $A = \begin{pmatrix} r & s \\ s & t \end{pmatrix}$ (en $(x_0, y_0)$) :

$$
(h, k) A \begin{pmatrix} h \\ k \end{pmatrix} = h^2 \frac{\partial^2 f}{\partial x^2}(x_0, y_0) + 2 h k \frac{\partial^2 f}{\partial x \partial y}(x_0, y_0) + k^2 \frac{\partial^2 f}{\partial y^2}(x_0, y_0)
$$

</div>

## VI. Position d'une surface d'équation cartésienne $z = g(x, y)$ par rapport à son plan tangent (étude locale)


Soit <span class="trnote" data-type="corrigé" data-page="004" data-note="scan 004recto : la fonction s'appelle g (et non φ)">$g : \Omega \subset \mathbb{R}^2 \to \mathbb{R}$</span> de classe $C^2$ (lorsque $rt - s^2 \neq 0$). On prend un point $M_0 = (x_0, y_0)$, avec $z_0 = g(x_0, y_0)$. Une équation cartésienne du plan tangent en $M_0$ est :

$$
(X - x_0)\frac{\partial g}{\partial x}(x_0, y_0) + (Y - y_0)\frac{\partial g}{\partial y}(x_0, y_0) - (Z - z_0) = 0
$$

avec $r = \frac{\partial^2 g}{\partial x^2}$, $s = \frac{\partial^2 g}{\partial x \partial y}$, $t = \frac{\partial^2 g}{\partial y^2}$.

Pour $F(x, y, z) = g(x, y) - z = 0$ :

$$
(X - x_0)\frac{\partial F}{\partial x}(x_0, y_0, z_0) + (Y - y_0)\frac{\partial F}{\partial y}(x_0, y_0, z_0) + (Z - z_0)\frac{\partial F}{\partial z}(x_0, y_0, z_0) = 0
$$

Soit $M$ un point de la surface : $x = x_0 + h$, $y = y_0 + k$, $z = g(x_0 + h, y_0 + k)$. La droite verticale passant par $M$ coupe le plan tangent en $P$ : $x = x_0 + h$, $y = y_0 + k$, $z = z_P$, avec :

$$
z_P = z_0 + h \frac{\partial g}{\partial x}(x_0, y_0) + k \frac{\partial g}{\partial y}(x_0, y_0)
$$

Par la formule de Taylor-Young :

$$
g(x_0 + h, y_0 + k) = g(x_0, y_0) + h \frac{\partial g}{\partial x}(x_0, y_0) + k \frac{\partial g}{\partial y}(x_0, y_0) + \frac{1}{2} (h, k) A \begin{pmatrix} h \\ k \end{pmatrix} + o(\|(h, k)\|^2)
$$

donc, avec $A = \begin{pmatrix} r & s \\ s & t \end{pmatrix}$ en $(x_0, y_0)$ :

$$
z_M - z_P = \frac{1}{2} (h, k) A \begin{pmatrix} h \\ k \end{pmatrix} + o(\|(h, k)\|^2), \qquad A \in S(2, \mathbb{R})
$$

$\Delta_A = \det A = rt - s^2 \neq 0$ ; soient $\lambda_1, \lambda_2$ les valeurs propres de $A$ :

$$
A = P \begin{pmatrix} \lambda_1 & 0 \\ 0 & \lambda_2 \end{pmatrix} {}^t P, \quad P \in O(2)
$$

Alors :

$$
(h, k) P \begin{pmatrix} \lambda_1 & 0 \\ 0 & \lambda_2 \end{pmatrix} {}^t P \begin{pmatrix} h \\ k \end{pmatrix} = (H, K) \begin{pmatrix} \lambda_1 & 0 \\ 0 & \lambda_2 \end{pmatrix} \begin{pmatrix} H \\ K \end{pmatrix} = \lambda_1 H^2 + \lambda_2 K^2
$$

et $&#92;&#124;(h, k)&#92;&#124;^2 = &#92;&#124;(H, K)&#92;&#124;^2$, d'où :

$$
z_M - z_P = \frac{1}{2} (\lambda_1 H^2 + \lambda_2 K^2) + o(\|(H, K)\|^2)
$$

**Discussion** :
- a) $\lambda_1, \lambda_2 > 0$ : la surface est localement au-dessus du plan tangent en $M_0$ ;
- b) $\lambda_1, \lambda_2 < 0$ : la surface est localement au-dessous du plan tangent en $M_0$ ;
- c) $\lambda_1 \lambda_2 < 0$ : la surface traverse le plan tangent en $M_0$ ($M_0$ est un point « selle »).

## VII. Courbes d'intersection de deux surfaces


<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Courbe d'intersection de deux surfaces</span>

Soit $U$ un ouvert de $\mathbb{R}^3$ et $f, g : U \to \mathbb{R}$ de classe $C^1$. Soit $A = (a, b, c) \in U$ tel que $f(A) = g(A) = 0$ et :

$$
\begin{vmatrix}
\frac{\partial f}{\partial y}(A) & \frac{\partial f}{\partial z}(A) \\
\frac{\partial g}{\partial y}(A) & \frac{\partial g}{\partial z}(A)
\end{vmatrix} \neq 0
$$

Alors il existe $I_a$ intervalle ouvert contenant $a$ et deux fonctions $\psi$ et $\theta$ de classe $C^1$ à valeurs dans $\mathbb{R}$, avec $\psi(a) = b$ et $\theta(a) = c$, tels que, pour tout $t \in I_a$ : $(t, \psi(t), \theta(t)) \in U$, $f(t, \psi(t), \theta(t)) = 0$ et $g(t, \psi(t), \theta(t)) = 0$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

(1) On applique le théorème des fonctions implicites à une fonction de 3 variables. On a $\frac{\partial g}{\partial z}(A) \neq 0$ : il existe $U_a$ intervalle ouvert contenant $a$, $U_b$ ouvert contenant $b$, et une application $\varphi$, définie sur $U_a \times U_b$ à valeurs dans $U_c$, de classe $C^1$, telle que, pour tout $(x, y) \in U_a \times U_b$ : $\varphi(x, y) \in U_c$, $\varphi(a, b) = c$ et $g(x, y, \varphi(x, y)) = 0$, avec :

$$
\frac{\partial \varphi}{\partial y}(a, b) = -\frac{\frac{\partial g}{\partial y}(A)}{\frac{\partial g}{\partial z}(A)}
$$

On introduit ensuite $G : (x, y) \mapsto f(x, y, \varphi(x, y))$. On a $G(a, b) = f(a, b, c) = 0$. En appliquant le théorème des fonctions implicites à $G$ :

$$
\frac{\partial G}{\partial y}(x, y) = \frac{\partial f}{\partial y}(A) + \frac{\partial f}{\partial z}(A) \frac{\partial \varphi}{\partial y}(x, y) = \frac{\frac{\partial f}{\partial y}(A)\frac{\partial g}{\partial z}(A) - \frac{\partial f}{\partial z}(A)\frac{\partial g}{\partial y}(A)}{\frac{\partial g}{\partial z}(A)} \neq 0
$$

(2) On applique le théorème : il existe $I_a$ intervalle ouvert contenant $a$ et $\psi : I_a \to U_b$ de classe $C^1$, avec $\psi(a) = b$ et, pour tout $x \in I_a$ : $G(x, \psi(x)) = 0$, c'est-à-dire :

$$
f(x, \psi(x), \varphi(x, \psi(x))) = 0 \quad \text{et} \quad g(x, \psi(x), \varphi(x, \psi(x))) = 0
$$

avec $\psi(a) = b$ et $\varphi(a) = c$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Conséquence : interprétation géométrique</span>

Soit $U$ ouvert de $\mathbb{R}^3$, $f, g : U \to \mathbb{R}$ de classe $C^1$, avec $f(A) = g(A) = 0$ pour $A \in U$. On suppose :

$$
\mathrm{rg} \begin{pmatrix}
\frac{\partial f}{\partial x}(A) & \frac{\partial f}{\partial y}(A) & \frac{\partial f}{\partial z}(A) \\
\frac{\partial g}{\partial x}(A) & \frac{\partial g}{\partial y}(A) & \frac{\partial g}{\partial z}(A)
\end{pmatrix} = 2
$$

Alors il existe une courbe de classe $C^1$ tracée sur les deux surfaces d'équations $f(x, y, z) = 0$ et $g(x, y, z) = 0$, passant par $A$, et dont la tangente en $A$ est l'intersection des deux plans tangents en $A$ à chacune des deux surfaces.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$\varphi : U \to \mathbb{R}^2$, $(x, y, z) \mapsto (f(x, y, z); g(x, y, z))$ ; $J(A)$ désigne la matrice jacobienne de $\varphi$ en $A$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite)</span>

Comme $\mathrm{rg} J(A) = 2$, il existe une matrice extraite d'ordre 2 inversible. On suppose :

$$
\begin{pmatrix}
\frac{\partial f}{\partial y}(A) & \frac{\partial f}{\partial z}(A) \\
\frac{\partial g}{\partial y}(A) & \frac{\partial g}{\partial z}(A)
\end{pmatrix}
$$

inversible, donc $\frac{\partial g}{\partial z}(A) \neq 0$. Le théorème précédent donne, pour $t \in I_a$, la courbe $\Gamma : x = t$, $y = \psi(t)$, $z = \theta(t)$, tracée sur les surfaces « $f = 0$ » et « $g = 0$ ». Le vecteur tangent $h'(a) = (1, \psi'(a), \theta'(a)) \neq \vec{0}$ : $A$ est un point régulier de $\Gamma$. La tangente à $\Gamma$ en $A$ est située dans chacun des plans tangents à « $f = 0$ » et « $g = 0$ » en $A$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

La variable « manquante » de la matrice extraite inversible est le paramètre de la courbe $\Gamma$.

</div>

## VIII. Étude de trois types de surfaces : cylindres, cônes, surfaces de révolution


### 1) Cylindres (ou nappes cylindriques)

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Cylindre</span>

On se donne $\vec{\delta} \neq \vec{0}$ (vecteur de $\mathcal{E}$, avec $\dim \mathcal{E} = 3$) et $\Gamma$ une courbe de $\mathcal{E}$. On considère alors les droites parallèles à $\vec{\delta}$ s'appuyant sur $\Gamma$ : c'est le **cylindre** (de directrice $\Gamma$). Les droites $\Delta$ s'appuyant sur $\Gamma$ et parallèles à $\vec{\delta}$ sont les **génératrices** du cylindre ; $\vec{\delta}$ est la **direction** du cylindre. Toute courbe $\Gamma'$ recoupant les génératrices du cylindre est appelée une (courbe) **directrice** du cylindre. On appelle **section droite** du cylindre l'intersection de ce cylindre avec un plan orthogonal à une génératrice.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Représentation vectorielle d'un cylindre</span>

Donnée : $\vec{\delta} \neq \vec{0}$ et $\Gamma$ courbe directrice, définie par un paramétrage $(I; f)$, $f : I \to \mathcal{E}$, $u \mapsto f(u)$. Alors :

$m \in$ cylindre $\Leftrightarrow \exists (u, v) \in I \times \mathbb{R},\ \overrightarrow{f(u)m} = v \vec{\delta}$, c'est-à-dire $m = f(u) + v \vec{\delta}$.

D'où :

$$
F : I \times \mathbb{R} \to \mathcal{E}, \quad (u, v) \mapsto F(u, v) = f(u) + v \vec{\delta}
$$

Pour $u$ fixé, $v \mapsto f(u) + v \vec{\delta}$ est la droite $\Delta_u = (f(u); \vec{\delta})$. On constate que le cylindre est engendré par $(\Delta_u)&#95;{u \in I}$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarques</span>

Un cylindre est engendré par une famille de droites à un paramètre, parallèles à une direction fixe.

**Observation** : est-ce qu'une famille de droites $(\Delta_u)&#95;u$ parallèles à une direction fixe $\vec{\delta} \neq \vec{0}$ forme toujours un cylindre ? À vérifier sur chaque exemple proposé. Pour $u$ fixé, on peut construire $f(u) \in \Delta_u$ ; si $u \mapsto f(u)$ est de classe $C^k$, alors le cylindre est représenté par $(u, v) \mapsto f(u) + v \vec{\delta}$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

Dans le repère $(O; \vec{i}, \vec{j}, \vec{k})$, trouver un paramétrage du cylindre dont les génératrices sont parallèles à $\vec{\delta} = (1, 1, 1)$ et s'appuyant sur l'ellipse $\Gamma$ :

$$
\Gamma : \begin{cases} \frac{x^2}{a^2} + \frac{y^2}{b^2} = 1 \\ z = 0 \end{cases} \quad \text{soit} \quad \begin{cases} x = a \cos u \\ y = b \sin u \\ z = 0 \end{cases}
$$

D'où le paramétrage :

$$
(u, v) \mapsto \begin{cases} x = a \cos u + v \\ y = b \sin u + v \\ z = v \end{cases}
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Équation cartésienne d'un cylindre (rappel)</span>

Quand on demande une équation cartésienne entre $x, y, z$ (à partir d'un paramétrage $x = a\cos u + v$, $y = b\sin u + v$, $z = v$) : il s'agit d'éliminer $u$ et $v$.

</div>

### 2) Cônes (nappes coniques)

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Cône</span>

On se donne $S \in \mathcal{E}$ (avec $\dim \mathcal{E} = 3$) et $\Gamma$ une courbe de $\mathcal{E}$ avec $S \notin \Gamma$ ; alors l'ensemble des droites passant par $S$ et s'appuyant sur $\Gamma$ est appelé **cône** de sommet $S$ et de directrice $\Gamma$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Si $\Gamma$ est une courbe plane et si $S$ appartient au plan de $\Gamma$, alors le cône est inclus dans ce plan.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Représentation vectorielle d'un cône</span>

Donnée : $S \in \mathcal{E} \setminus \Gamma$, $\Gamma$ courbe de $\mathcal{E}$ définie par $(I; f)$, $f : I \to \mathcal{E}$, $u \mapsto f(u)$. Alors :

$m \in$ cône $\Leftrightarrow \exists (u, v) \in I \times \mathbb{R},\ \overrightarrow{Sm} = v \overrightarrow{Sf(u)}$, c'est-à-dire $m = S + v \overrightarrow{Sf(u)}$.

D'où :

$$
F : I \times \mathbb{R} \to \mathcal{E}, \quad (u, v) \mapsto S + v \overrightarrow{Sf(u)} \quad (\star)
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Caractérisation</span>

Un cône est une surface engendrée par une famille de droites dépendant d'un paramètre et passant par un point fixé $S$ (le sommet du cône). En effet, pour $u \in I$ fixé, $\Delta_u$ est la droite de paramétrage $v \mapsto S + v \overrightarrow{Sf(u)}$ ; le cône est engendré par $(\Delta_u)&#95;{u \in I}$.

**Réciproque** : une surface engendrée par une famille de droites se coupant en un point fixe est, en général, un cône, sous réserve de vérification d'usage. C'est-à-dire : pour toute famille de droites $\Delta_u$, si l'on peut définir une application $f : I \to \mathcal{E}$ de classe $C^k$ ($k \geq 1$), $u \mapsto f(u)$, alors $(u, v) \mapsto S + v \overrightarrow{Sf(u)}$ est un paramétrage de la nappe géométrique.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

Paramétrage du cône de sommet $O$, dans le repère $(O; \vec{i}, \vec{j}, \vec{k})$, s'appuyant sur la courbe $\Gamma$ :

$$
\Gamma : \begin{cases} x = t \\ y = t^2 \\ z = t^3 \end{cases}
$$

$$
(\lambda, t) \mapsto \begin{cases} x(\lambda, t) = 0 + \lambda t \\ y(\lambda, t) = 0 + \lambda t^2 \\ z(\lambda, t) = 0 + \lambda t^3 \end{cases}
$$

Donc $y^2 = xz$ (équation cartésienne du cône).

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Génératrice et directrice d'un cône</span>

Lorsqu'on a un cône de sommet $S$ et de directrice $\Gamma$, toute droite passant par $S$ et s'appuyant sur $\Gamma$ est appelée **génératrice** du cône ; de même, toute courbe recoupant toutes les génératrices du cône (et tracée sur la surface) est appelée une **directrice** du cône.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Méthode : équation cartésienne d'un cône dont le sommet est l'intersection de trois plans</span>

Lorsque le sommet $S$ est défini par :

$$
\begin{cases} P = 0 \\ Q = 0 \\ R = 0 \end{cases}
$$

où $P, Q, R$ sont trois formes affines indépendantes : prenons une droite $\Delta$ passant par $S$, non contenue dans le plan $R = 0$ :

$$
P = u R, \quad Q = v R
$$

On obtient une droite $D(u, v) = \Delta$. Si l'on dispose d'une relation $\varphi(u, v) = 0$, alors $\varphi(P/R, Q/R) = 0$ est une équation cartésienne du cône engendré (sauf peut-être la droite passant par $S$ et située dans $R = 0$).

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Réciproque (admise, hors programme)</span>

Soit $F : \mathbb{R}^3 \to \mathbb{R}$. Si :

$$
\begin{cases} P = 0 \\ Q = 0 \\ R = 0 \end{cases}
$$

où $P, Q, R$ sont trois formes affines indépendantes, alors $&#92;&#123;\eta \mid F(P(\eta)/R(\eta), Q(\eta)/R(\eta)) = 0&#92;&#125;$ est un **cône de sommet $S$**.

</div>

### 3) Surfaces (ou nappes) de révolution

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Surface de révolution</span>

On se donne $D$ une droite de $\mathcal{E}$ (espace euclidien de dimension 3) et $\Gamma$ une courbe de $\mathcal{E}$ (gauche ou non). Pour tout $\theta \in [0, 2\pi[$, on désigne par $\mathcal{C}&#95;\theta$ la courbe déduite de $\Gamma$ par rotation d'axe $D$ et d'angle $\theta$ autour de $D$. Alors $\mathcal{S} = \bigcup&#95;\theta \mathcal{C}&#95;\theta$ est appelée **surface (ou nappe) de révolution** d'axe $D$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Vocabulaire</span>

Lorsque l'on limite $\theta$ à un intervalle $]a, b[$ d'amplitude $< 2\pi$, on parle de « morceau » de surface de révolution.
- $D$ : axe de révolution ;
- tout plan contenant $D$ est dit **méridien** ;
- tout demi-plan limité par $D$ est appelé **demi-plan méridien** ;
- l'intersection d'un plan méridien avec la surface est appelée **méridienne** (courbe méridienne) ;
- l'intersection de la surface avec un plan orthogonal à $D$ est appelée **parallèle** (c'est un cercle ou un morceau de cercle).

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Caractérisation</span>

Si une surface $\mathcal{S}$ est engendrée par rotation d'une courbe $\Gamma$ autour d'une droite $D$, alors $\mathcal{S}$ est engendrée par une famille de cercles (ou d'arcs de cercle) centrés sur $D$ et dépendant d'un paramètre. Or un cercle $\mathcal{C}$ engendre, en tournant autour de $D$, une surface de révolution si son centre appartient à $D$ et s'il est situé dans un plan orthogonal à $D$.

Si $\Gamma : (I; f)$, $I \to \mathcal{E}$, $u \mapsto f(u)$, alors $\mathcal{C}&#95;u$ est le cercle de centre $\Omega_u$, de rayon $&#92;&#92;&#124;\Omega_u f(u)&#92;&#92;&#124;$, contenu dans le plan passant par $\Omega_u$ et orthogonal à $D$ : la surface est engendrée par $(\mathcal{C}&#95;u)&#95;{u \in I}$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple : hyperboloïde de révolution</span>

$D$ et $D'$ deux droites non coplanaires ; dans le repère $(O; \vec{i}, \vec{j}, \vec{k})$, prenons $D = (Oz)$ et $D' : x = a$, $y = mz$. La surface engendrée par rotation de $D'$ autour de $D$ : pour $M \in D'$, $(X, Y, Z) = R&#95;\alpha (a, mz, z)$ :

$$
\begin{pmatrix} X \\ Y \\ Z \end{pmatrix} = \begin{pmatrix} \cos\alpha & -\sin\alpha & 0 \\ \sin\alpha & \cos\alpha & 0 \\ 0 & 0 & 1 \end{pmatrix} \begin{pmatrix} a \\ mz \\ z \end{pmatrix}
$$

soit $X = a\cos\alpha - mz\sin\alpha$, $Y = a\sin\alpha + mz\cos\alpha$, $Z = z$. Une équation cartésienne :

$$
X^2 + Y^2 = a^2 + m^2 z^2
$$

(hyperboloïde de révolution à une nappe).

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple : rotation d'une astroïde</span>

$(\mathcal{P}) : x = \cos^3 t$, $y = \sin^3 t$, $z = 2mt$ ; dans le repère $(O; \vec{i}, \vec{j}, \vec{k})$, surface engendrée par rotation de $(\mathcal{P})$ autour de $(Oz)$ :

$$
\begin{pmatrix} X \\ Y \\ Z \end{pmatrix} = \begin{pmatrix} \cos\alpha & -\sin\alpha & 0 \\ \sin\alpha & \cos\alpha & 0 \\ 0 & 0 & 1 \end{pmatrix} \begin{pmatrix} \cos^3 t \\ \sin^3 t \\ 2mt \end{pmatrix}
$$

$M \in (\mathcal{S}) \Leftrightarrow \exists \alpha \in [0, 2\pi[$, $\exists t$ tels que $X = \cos\alpha\cos^3 t - \sin\alpha\sin^3 t$, $Y = \sin\alpha\cos^3 t + \cos\alpha\sin^3 t$, $Z = 2mt$. Alors :

$$
X^2 + Y^2 = \cos^6 t + \sin^6 t = (\cos^2 t + \sin^2 t)(\cos^4 t - \cos^2 t \sin^2 t + \sin^4 t) = 1 - 3\cos^2 t \sin^2 t
$$

</div>

## IX. Exercices




<ol class="enonces">
<li>Surfaces : sphère $x^2 + y^2 + z^2 = R^2$ et cylindre $x^2 + y^2 - Rx = 0$, avec $A(0, 0, R)$. Montrer qu'il existe une courbe $\Gamma$ tracée sur les deux surfaces et passant par $A$ ; déterminer la tangente à $\Gamma$ en $A$ et le <span class="trnote" data-type="incertain" data-page="005" data-note="fin de la question peu lisible">développement à l'ordre 2</span> de $\Gamma$ en $A$.</li>
</ol>



<ol class="enonces">
<li>Ex 1 : surface d'équation <span class="trnote" data-type="inferé" data-page="006" data-note="équation inférée du corrigé">$z = e^{x-y}$</span> : montrer que c'est un cylindre ; déterminer une section droite.</li>
<li>Ex 2 : courbe paramétrée par $x = \frac{3t^2 - 2\lambda t + 1}{(t^2 + 1)^2}$, $y = \frac{2t^3 - \lambda(t^2 - 1)}{(t^2 + 1)^3}$, avec $\lambda \in \mathbb{R}$ : étudier le point singulier et les branches infinies.</li>
</ol>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Méthode : équation cartésienne d'un cylindre dont la directrice est l'intersection de deux plans</span>

La direction du cylindre est donnée par :

$$
\begin{cases} P = 0 \\ Q = 0 \end{cases}
$$

où $P, Q$ sont deux formes affines. Toute droite parallèle à cette direction s'écrit :

$$
\begin{cases} P = u \\ Q = v \end{cases}
$$

Si l'on dispose d'une relation $\varphi(u, v) = 0$ sur la directrice, alors l'équation cartésienne du cylindre s'écrit $\varphi(P, Q) = 0$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Réciproque (admise, hors programme)</span>

Soit $F : \mathbb{R}^3 \to \mathbb{R}$. Si :

$$
\begin{cases} P = 0 \\ Q = 0 \end{cases}
$$

où $P, Q$ sont deux formes affines indépendantes, alors $&#92;&#123;\eta \mid F(P(\eta), Q(\eta)) = 0&#92;&#125;$ est un **cylindre** de direction $\begin{cases} P = 0 \\ Q = 0 \end{cases}$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemples</span>

Avec $P = x - y$ et $Q = z - y$ : $\begin{cases} P = 0 \\ Q = 0 \end{cases}$ équivaut à $x = y$, $z = y$ ; la direction est $\vec{d} = (1, 1, 1)$.

(1) $e^z = e^x + e^y$ (soit $e^{z-x} = 1 + e^{y-x}$) : avec $P = z - x$, $Q = y - x$, c'est un cylindre de direction $(1, 1, 1)$.

(2) $\frac{1}{x-y} + \frac{1}{y-z} + \frac{1}{z-x} = 1$ : avec $P = x - y$, $Q = y - z$ (et $z - x = -(P + Q)$), c'est un cylindre de direction $(1, 1, 1)$.

</div>



<ol class="enonces">
<li>Exercice d'illustration : dans le repère $(O; \vec{i}, \vec{j}, \vec{k})$, soit $D$ la droite définie par $P = x + y + z = 0$, $Q = x + 2y + 3z = 0$. Déterminer l'équation cartésienne du cylindre de direction $D$ et de directrice $f = 0$ <span class="trnote" data-type="corrigé" data-page="006" data-note="scan 006verso : directrice « f = 0 », équation lue x³+y³−3xy = 0 (folium, confirmé par le corrigé de la page)">$(x^3 + y^3 - 3xy = 0)$</span>.</li>
</ol>



<ol class="enonces">
<li>On considère la courbe $\mathcal{C} : u \mapsto (a \cos u, a \sin u, a \sin 2u)$, avec $a > 0$. 1) Montrer que la surface engendrée est réglée, engendrée par une famille de droites $(\Delta&#95;\theta)$ (génératrices). 2) <span class="trnote" data-type="incertain" data-page="008" data-note="question 2 peu lisible">Déterminer le lieu des points à partir desquels les génératrices de cette surface sont vues ...</span></li>
</ol>



<ol class="enonces">
<li>Trouver le lieu des points équidistants de deux droites $D$ et $D'$ non coplanaires.</li>
<li>Soit $(ABC)$ un triangle équilatéral : montrer que $PA'^2 + PB'^2 + PC'^2 = \mathrm{cte}$ <span class="trnote" data-type="incertain" data-page="009" data-note="définitions de A', B', C' peu lisibles">(avec $A', B', C'$ les projections ...)</span>.</li>
<li>Soit $(ABC)$ un triangle quelconque ; on admet qu'il existe un unique point $F$ intérieur au triangle tel que les côtés soient vus de $F$ sous un angle de $120°$ : montrer que $&#92;&#92;&#124;FA&#92;&#124; + &#92;&#92;&#124;FB&#92;&#124; + &#92;&#92;&#124;FC&#92;&#124; = \min&#95;{M \in (ABC)} (&#92;&#92;&#124;MA&#92;&#124; + &#92;&#92;&#124;MB&#92;&#124; + &#92;&#92;&#124;MC&#92;&#124;)$.</li>
</ol>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Cylindre et cône circonscrits à une surface</span>

Soit $\Sigma$ une surface et $\vec{\delta} \neq \vec{0}$. On appelle **cylindre circonscrit** à $\Sigma$, de direction $\vec{\delta}$, <span class="trnote" data-type="corrigé" data-page="009" data-note="scan 009recto : « la réunion des tangentes à Σ de direction δ » (et non l'enveloppe des plans tangents)">la réunion des tangentes à $\Sigma$ de direction $\vec{\delta}$</span> (c'est-à-dire : $M \in \Sigma$, $M \in$ « contour apparent » $\Pi_M$, plan tangent en $M$ à $\Sigma$, $\vec{\delta} \in \Pi_M$).

Soit $S$ un point ; on appelle **cône circonscrit** à $\Sigma$ de sommet $S$ la réunion des tangentes à $\Sigma$ passant par $S$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Droite tangente à une surface</span>

On admet qu'exprimer qu'une droite est tangente à la surface $R(x, y, z) = 0$, c'est exprimer que l'on a une racine d'ordre au moins 2 de l'équation $R(x_0 + \lambda a, y_0 + \lambda b, z_0 + \lambda c) = 0$, où $\Delta : x = x_0 + \lambda a$, $y = y_0 + \lambda b$, $z = z_0 + \lambda c$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Méthode : équation cartésienne d'une surface de révolution d'axe $D$</span>

**Idée géométrique** : sphère centrée sur $D$, intersectée avec un plan orthogonal à $D$. Pour la courbe $\mathcal{C}&#95;u$ :

$$
\mathcal{C}_u : \begin{cases} z = u & \text{(équation de la sphère centrée sur $D$)} \\ P = v & \text{($P$ : plan orthogonal à $D$)} \end{cases}
$$

Si l'on dispose de $\varphi(u, v) = 0$, alors $\varphi(z, P) = 0$ (par exemple $\varphi(x^2 + y^2, z) = 0$).

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

Dans le repère $(O; \vec{i}, \vec{j}, \vec{k})$, équation cartésienne de la surface de révolution engendrée par rotation d'une droite $D'$ (définie par $x = 0$, $y = z + 1$) autour de $\Delta : y = 0$, $x = z$ ; on trouve comme équation cartésienne <span class="trnote" data-type="corrigé" data-page="009" data-note="scan 009verso : « (x+z)² + (x+z+1)² = x²+y²+z² » (le terme (x+z)² manquait)">$(x + z)^2 + (x + z + 1)^2 = x^2 + y^2 + z^2$</span>.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Réciproque (admise, hors programme)</span>

Soit $f$ une forme affine non constante sur $\mathcal{E}$, $a \in \mathcal{E}$, et $F : \mathbb{R}^2 \to \mathbb{R}$. Alors :

$$
\Big\{ \eta \mid F\big(f(\eta), \|\overrightarrow{a\eta}\|\big) = 0 \Big\}
$$

est une **surface de révolution**, d'axe la droite passant par $a$ et orthogonale au plan d'équation $f(\eta) = 0$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">En pratique</span>

(2) Dans le plan $(Oxz)$ : toute équation $f(x^2 + y^2, z) = 0$ est une surface de révolution d'axe $(Oz)$. Toute équation « incomplète » $\varphi(x, y) = 0$ est un cylindre (de génératrices parallèles à $(Oz)$).

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Contour apparent d'une surface (de direction $\vec{\delta}$)</span>

Soit $\Sigma$ une surface et $\vec{\delta} \neq \vec{0}$. On appelle **contour apparent** de $\Sigma$ de direction $\vec{\delta}$ l'ensemble des points $M \in \Sigma$ pour lesquels la direction du plan tangent en $M$ contient $\vec{\delta}$ (c'est-à-dire : $M \in \Sigma$, $M \in$ « contour apparent » $\Pi_M$, plan tangent en $M$ à $\Sigma$, $\vec{\delta} \in \Pi_M$).

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Contour apparent vu d'un point</span>

Soit $\Sigma$ une surface et $A \in \mathcal{E}$. On appelle **« contour apparent » de $\Sigma$, du point de vue $A$**, l'ensemble des points $M \in \Sigma$ tels que le plan tangent en $M$ à $\Sigma$ contienne $A$.

</div>



<ol class="enonces">
<li>Soit $(\Sigma)$ la surface d'équation $z = \frac{2xy}{x^2 + y^2}$, dans le repère $(O; \vec{i}, \vec{j}, \vec{k})$. 1) $(\Sigma)$ est-elle régulière ? (on pourra chercher un paramétrage). 2) Déterminer le contour apparent de $\Sigma$ de direction $\vec{i} + \vec{j} + \vec{k}$.</li>
</ol>

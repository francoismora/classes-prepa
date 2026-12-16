---
layout: chapitre
title: "Calcul différentiel"
numero: 17
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Spé"
niveau_slug: "math-spe"
partie: "Analyse"
source: "Math/Math Spé/Analyse/17 Calcul différentiel"
pages: 26
---

Le calcul différentiel se fait en e.v. de dimension finie sur $\mathbb{R}$.

## I. Calcul différentiel à l'ordre 1

## II. Définitions — théorème de composition des fonctions différentiables

Soit $E$, $F$ deux e.v. de dimension finie.

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Différentiabilité en un point</span>

Soit $U$ ouvert de $E$, $a \in U$, $f : U \to F$.

On dit que $f$ est **différentiable en $a$** si :

$$
\exists\, L \in \mathcal{L}(E,F),\quad \lim_{\substack{h \to 0 \\ h \neq 0}} \frac{f(a+h)-f(a)-L(h)}{\|h\|} = 0
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$U$ ouvert de $E$, $a \in U$ donc $\exists r>0,\ B(a,r) \subset U$. On peut remarquer qu'il suffit de considérer $h \in U \setminus&#92;&#123;a&#92;&#125;$, ouvert car translation (homéomorphisme continu).

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Unicité de la différentielle</span>

Si $L$ existe, alors $L$ est unique.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $L_1, L_2$ telles que $\lim&#95;{h\to 0} \frac{f(a+h)-f(a)-L_i(h)}{&#92;&#124;h&#92;&#124;} = 0$.

Donc $\frac{L_1(h)-L_2(h)}{&#92;&#124;h&#92;&#124;}$, par propriété arithmétique de la limite, tend vers $0$.

$\forall \varepsilon>0\ \exists \eta>0\ \forall h\ &#92;&#124;h&#92;&#124; \le \eta$ ; avec $\alpha \in \mathbb{R}$, $\alpha \neq 0$, posons $h' = \alpha\frac{h}{&#92;&#124;h&#92;&#124;}$ :

$$
\|(L_1-L_2)(\alpha h/\|h\|)\| \le \varepsilon\,|\alpha|
$$

$\forall h \neq 0\ &#92;&#124;(L_1-L_2)(h/&#92;&#124;h&#92;&#124;)&#92;&#124; \le \varepsilon$ donc $&#92;&#124;L_1-L_2&#92;&#124; \le \varepsilon$.

Donc $&#92;&#124;L_1-L_2&#92;&#124; = 0$, c'est-à-dire $L_1 = L_2$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Conséquence (notation)</span>

$L$ est appelée la **différentielle** de $f$ en $a$ et se note $df(a)$. On en déduit :

$$
\lim_{\substack{h\to 0\\ h\neq 0}} \frac{f(a+h)-f(a)-df(a)(h)}{\|h\|} = 0
$$

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Différentiabilité sur un ouvert</span>

Lorsque $f$ est diff. en tout point $a \in U$, alors $f$ est dite **différentiable sur $U$**. On définit $df : U \to \mathcal{L}(E,F)$, $a \mapsto df(a)$ ; $df$ est l'application différentielle de $f$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Caractérisations</span>

$f$ dif. en $a \in U$ si et seulement si $f(a+h) = f(a) + df(a)(h) + o(&#92;&#124;h&#92;&#124;)$.

Encore : $f$ dif. en $a \in U$ si et seulement si $\exists L \in \mathcal{L}(E,F)$ et $\exists \varepsilon : V(0) \to F$ telles que $\forall h \in V(0)$, $f(a+h) = f(a) + L(h) + &#92;&#124;h&#92;&#124;&#92;&#44;\varepsilon(h)$, avec $\lim&#95;{&#92;&#124;h&#92;&#124;\to 0} \varepsilon(h) = 0$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Continuité</span>

Si $f$ est dif. en $a$ alors $f$ est continue en $a$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Structure d'e.v. (E e.v. de dim. finie)</span>

$\mathcal{D}(U,F)$ est un $\mathbb{R}$-e.v. et si $f, g \in \mathcal{D}(U,F)$, $\lambda, \mu \in \mathbb{R}$ alors $d(\lambda f + \mu g)(a) = \lambda&#92;&#44; df(a) + \mu&#92;&#44; dg(a)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$f(a+h) = f(a) + df(a)(h) + o(&#92;&#124;h&#92;&#124;)$ ; $g(a+h) = g(a) + dg(a)(h) + o(&#92;&#124;h&#92;&#124;)$ ;

d'où $(\lambda f+\mu g)(a+h) = (\lambda f+\mu g)(a) + (\lambda df(a)+\mu dg(a))(h) + o(&#92;&#124;h&#92;&#124;)$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème de composition des fonctions différentiables</span>

$E$, $F$, $G$ trois e.v. de dim. finie ; $U$ ouvert de $E$, $V$ ouvert de $F$ ; $f : U \to F$, $g : V \to G$ telles que $f(U) \subset V$ ; $a \in U$, $b = f(a) \in V$.

Si $f$ est dif. en $a$ et $g$ est dif. en $b$, alors $g\circ f$ est dif. en $a$ et $d(g\circ f)(a) = dg(b)\circ df(a)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\exists \varepsilon_1 : V(0) \to F$, $\lim_0 \varepsilon_1 = 0$ : $f(a+h) = f(a) + df(a)(h) + &#92;&#124;h&#92;&#124;&#92;&#44;\varepsilon_1(h) = b + \ell(h)$, avec $\lim \frac{&#92;&#124;\ell(h)&#92;&#124;}{&#92;&#124;h&#92;&#124;} = 0$.

$\exists \varepsilon_2 : V(0) \to G$, $\lim_0 \varepsilon_2 = 0$ : $g(b+\ell) = g(b) + dg(b)(\ell) + o(&#92;&#124;\ell&#92;&#124;)$.

$$
\frac{g\circ f(a+h)-g\circ f(a)-dg(b)\circ df(a)(h)}{\|h\|} = dg(b)(\varepsilon_1(h)) + \frac{\|f(a+h)-f(a)\|\,\|\varepsilon_2(\ell(h))\|}{\|h\|} \to 0
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite)</span>

$\lim dg(b)(\varepsilon_1(h)) = 0$ par composition de limites ;

$$
\frac{\varepsilon\|h\|}{\|h\|} \le \big(\|df(a)\| + \|\varepsilon_1(h)\|\big)\,\|\varepsilon_2(\ell(h))\|
$$

bornée sur $V(0)$, donc tend vers $0$ par composition de limites.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple 1 : la norme au carré</span>

$E$ e.v. euclidien ; $f : E \to \mathbb{R}$, $x \mapsto &#92;&#124;x&#92;&#124;^2$.

$f(x+h) = &#92;&#124;x+h&#92;&#124;^2 = &#92;&#124;x&#92;&#124;^2 + 2(x&#124;h) + &#92;&#124;h&#92;&#124;^2$ ;

$$
\frac{f(x+h)-f(x)-L(h)}{\|h\|} = \|h\| \to 0
$$

avec $L : h \mapsto 2(x&#124;h)$. Donc $f$ est dif. et $df(x) : h \mapsto 2(x&#124;h)$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple 2 : restriction d'une application linéaire</span>

$\varphi : E \to F$ linéaire ; $U$ ouvert de $E$ ; $f = \varphi&#95;{&#124;U} : U \to F$, $x \mapsto f(x)$.

Alors $\forall x \in U$, $f$ est diff. en $x$ et $df(x) = \varphi \in \mathcal{L}(E,F)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$f(x+h) - f(x) = \varphi(h)$ ($\varphi$ linéaire) ;

$$
\frac{f(x+h)-f(x)-\varphi(h)}{\|h\|} \to 0
$$

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple 3 : fonction constante</span>

$f : U \to F$, $x \mapsto \text{cte}$. Alors $f$ est diff. sur $U$ et $\forall x \in U$, $df(x) = 0$.

</div>

## III. Différentielle d'une fonction de la variable réelle

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Dérivabilité et différentiabilité</span>

$U$ ouvert de $\mathbb{R}$ ; $f : U \to E$ ; $a \in U$. Alors $f$ est dérivable en $a$ si et seulement si $f$ est dif. en $a$, et alors $f'(a) = df(a)(1)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\varphi : F \to \mathcal{L}(\mathbb{R},F)$, $u \mapsto \varphi(u)$ avec $\varphi(u) : \mathbb{R} \to F$, $h \mapsto \varphi(u)(h) = uh$ ; $\varphi$ isomorphisme de $F$ sur $\mathcal{L}(\mathbb{R},F)$.

1) Condition nécessaire. $\lim&#95;{h\to 0} \frac{f(a+h)-f(a)}{h} - f'(a) = 0$ (unicité) ; $h \mapsto h&#92;&#44;f'(a)$ est linéaire ;
$df(a) : h \mapsto df(a)(h) = h&#92;&#44;f'(a)$ ; $\forall h \in \mathbb{R}$, $\lim&#95;{h\to 0} \frac{f(a+h)-f(a)-h&#92;&#44;f'(a)}{&#92;&#124;h&#92;&#124;} = 0$ ; donc $df$ de $f$ en $a$.

2) Condition suffisante. <span class="trnote" data-type="corrigé" data-page="002" data-note="« h, » superflu lu avant df(a)(h) supprimé : c'est la définition de la différentiabilité en a">$\lim&#95;{h\to 0} \frac{f(a+h)-f(a)-df(a)(h)}{&#92;&#124;h&#92;&#124;} = 0$</span>. Or $df(a) \in \mathcal{L}(\mathbb{R},F)$ ; $\varphi$ isomorphisme de $F$ sur $\mathcal{L}(\mathbb{R},F)$ ; $\exists! e \in F$ tel que $\varphi(e) = df(a)$, c'est-à-dire $df(a)(h) = \varphi(e)(h) = eh$.
D'où $\lim&#95;{h\to 0} \frac{f(a+h)-f(a)}{h} = e$ ; donc $f$ est dérivable en $a$ et $f'(a) = e = df(a)(1)$.

</div>

## IV. Inégalité des accroissements finis

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Inégalité des accroissements finis</span>

$U$ ouvert de $E$ ; $f : U \to F$, $f$ dif. sur $U$. On suppose $\exists k \ge 0\ \forall x \in U,\ &#92;&#124;df(x)&#92;&#124; \le k$.

Alors $\forall (a,b) \in U^2$, $&#92;&#124;f(a)-f(b)&#92;&#124; \le k&#92;&#124;b-a&#92;&#124;$, et si $[a,b] \subset U$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

On a le résultat pour $f \in C^1(U,F)$. On dit que $f$ dif. sur $U$ est $C^1$ sur $U$ si $df$ est continue.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$[a,b] \to [0,1] \to F$, $t \mapsto \varphi(t) = f(ta+(1-t)b)$. On applique la moyenne des accroissements finis sur $\varphi$ :

$$
\|\varphi(1)-\varphi(0)\| \le \sup_{t\in]0,1[} \|\varphi'(t)\|\,(1-0)
$$

$\varphi$ dif. sur $]0,1[$ ; si $f$ dif. sur $U$, $\forall t \in ]0,1[$, $f\circ\varphi$ dif. sur $]0,1[$ ; $\varphi(t) = f\circ\varphi(t) = f(ta+(1-t)b)$ ;
$\varphi'(t) = d(f\circ\varphi)(t) = df(ta+(1-t)b)\circ(b-a)$, d'où $\varphi'(t) = df(ta+(1-t)b)(b-a)$ ;

$$
\|\varphi'(t)\| \le \|df(ta+(1-t)b)\|\,\|b-a\| \le k\|b-a\|
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Cas particulier</span>

$U$ ouvert convexe, alors $\forall (a,b) \in U^2$, $&#92;&#124;f(a)-f(b)&#92;&#124; \le k&#92;&#124;b-a&#92;&#124;$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire 1</span>

Si $U$ ouvert convexe de $E$, $f : U \to F$ dif. et si $\forall x \in U\ df(x) = 0$, alors $f = \text{cte}$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire 2</span>

$f : U \to F$, $U$ ouvert connexe et $df = 0$ alors $f = \text{cte}$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$U$ ouvert connexe donc $U$ connexe par arcs, connexe par lignes polygonales incluses dans $U$. Prenons $a,b \in U$ ; donc $\exists\ a=a_0, a_1, \dots, a_p=b$ tels que $\forall i,\ [a_i,a&#95;{i+1}] \subset U$ ; alors on applique l'IAF à chaque segment $[a_i,a&#95;{i+1}]$ et alors $f(a_0)=f(a_1)=\dots=f(a_p)=f(b)$.

</div>

## V. Cas des fonctions d'un e.v. produit : différentiabilité sur un ouvert d'un e.v. produit

$f : U \subset E \to F = \prod&#95;&#123;i=1&#125;^m F_i$, chaque $F_i$ de dim. finie. $\forall x \in U$, $\forall i \in &#92;&#123;1,\ldots,m&#92;&#125;$ : $\pi_i\circ f : U \to F_i$.

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Lemme</span>

$\forall i$, $\pi_i$ linéaire donc dif. sur $F$, et $\forall x \in F,\ d\pi_i(x) = \pi_i$.

$u_i : F_i \to F$, $x_i \mapsto (0,\dots,0,x_i,0,\dots,0)$ ; $u_i$ est linéaire et $du_i(x) = u_i$.

Lemme : $\sum&#95;&#123;i=1&#125;^m u_i\circ\pi_i = \mathrm{Id}&#95;F$.

</div>

On définit $f : U \to \prod&#95;&#123;i=1&#125;^m F_i$ et alors $\forall i,\ f_i = \pi_i\circ f$ ; $f_i : U \to F_i$, $x \mapsto f_i(x)$, avec $f(x) = (f_1(x),\dots,f_m(x))$.

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Caractérisation composante par composante</span>

$f : U \to \prod&#95;&#123;i=1&#125;^m F_i$, $a \in U$ ; alors $f$ est dif. en $a$ si et seulement si $\forall i,\ f_i$ est dif. en $a$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) Si $f$ est dif. en $a$, alors par le théorème de composition des fonctions dif., les $\pi_i$ étant linéaires, chaque $f_i = \pi_i\circ f$ est dif. en $a$.

2) Réciproquement, $\forall i,\ f_i$ dif. en $a$. En écrivant $f = \sum&#95;&#123;i=1&#125;^m u_i\circ f_i$ : somme et composée de fonctions dif.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Conséquence</span>

En cas de dif. de $f$ en $a$ : $df = \sum&#95;&#123;i=1&#125;^m d(u_i\circ f_i)$ ;

$$
df(a) = \sum_{i=1}^m d(u_i\circ f_i)(a) = \sum_{i=1}^m du_i(f_i(a))\circ df_i(a) = \sum_{i=1}^m u_i\circ df_i(a)
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$df(a) = \sum u_i\circ df_i(a)$ ; $\forall h \in E$, $df(a)(h) = \sum&#95;&#123;i=1&#125;^m u_i(df_i(a)(h))$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Applications partielles</span>

Cas d'une fonction définie sur un ouvert $U \subset E = \prod&#95;&#123;i=1&#125;^n E_i$, $E$ de dim. finie. $a \in U$, $a = (a_1,\dots,a_n)$.

$\forall i \in &#92;&#123;1,\ldots,n&#92;&#125;$ : $\varphi&#95;{a_i} : E_i \to E$, $x_i \mapsto (a_1,\dots,a&#95;{i-1},x_i,a&#95;{i+1},\dots,a_n)$ ;

$U_i = &#92;&#123;x \in E_i \mid (a_1,\dots,x_i,\dots,a_n) \in U&#92;&#125; = \varphi&#95;&#123;a_i&#125;^{-1}(U)$.

On définit alors la $i$-ème **application partielle** de $f$ en $a$, notée $f^{(i)} : U_i \to F$, $x_i \mapsto f(a_1,\dots,a&#95;{i-1},x_i,a&#95;{i+1},\dots,a_n)$.

On constate que $f^{(i)} = f\circ\varphi&#95;{a_i}$.

</div>

On introduit $\forall i \in &#92;&#123;1,\ldots,n&#92;&#125;$ $\mu_i : E_i \to E$ injection canonique, $x \mapsto (0,\dots,0,x_i,0,\dots,0)$ ; et $\pi_i : E \to E_i$, $x \mapsto x_i$.

$$
\sum_{i=1}^n \mu_i\circ\pi_i = \mathrm{Id}_E
$$

On a $\forall x \in E_i$ : $\varphi&#95;{a_i}(x) = a + \mu_i(x-a_i)$. Donc $\varphi&#95;{a_i}$ dif. et $d\varphi&#95;{a_i}(x) = \mu_i$.

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Différentiabilité des applications partielles</span>

$f : U \subset \prod&#95;&#123;i=1&#125;^n E_i \to F$ ; $a \in U$, $f$ dif. en $a$. Alors $\forall i \in &#92;&#123;1,\ldots,n&#92;&#125;$, $f^{(i)}$ est dif. en $a_i$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

On applique le théorème de composition ; $f$ et $\varphi&#95;{a_i}$ dif. donc $f^{(i)} = f\circ\varphi&#95;{a_i}$ dif.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Différentielles partielles</span>

Si $f$ est dif. en $a$, alors $\forall i \in &#92;&#123;1,\ldots,n&#92;&#125;$, la différentielle de $f^{(i)}$ en $a_i$ est appelée la $i$-ème différentielle de $f$ en $a_i$ et on note <span class="trnote" data-type="inferé" data-page="003" data-note="fin de la formule peu lisible sur le scan ; cohérent avec la suite de la page">$df^{[i]}(a_i) = df(a)\circ\mu_i$</span>.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Comment utiliser les $df^{[i]}$ pour exprimer $df(a)$ ?</span>

$\forall i,\ f^{[i]} = f\circ\varphi&#95;{a_i}$ ; $df^{[i]}(a_i) = df(a)\circ d\varphi&#95;&#123;a_i&#125;(a_i) = df(a)\circ\mu_i$ ;

$$
\sum_{i=1}^n df^{[i]}(a_i)\circ\pi_i = \sum_{i=1}^n df(a)\circ\mu_i\circ\pi_i = df(a)\circ\mathrm{Id} = df(a)
$$

Donc $df(a) = \sum&#95;&#123;i=1&#125;^n df^{[i]}(a_i)\circ\pi_i$ ; $df(a) = \sum&#95;&#123;i=1&#125;^n \frac{\partial f}{\partial x_i}\circ\pi_i$.

</div>

## VI. Dérivée en un point selon un vecteur non nul ; dérivées partielles par rapport à une base

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Dérivée selon un vecteur</span>

$f : U \subset E \to F$ ; $a \in U$ (« point ») ; $\omega \in E$, $\omega \neq 0$.

On dit que $f$ a une **dérivée en $a$ selon le vecteur $\omega$** si la fonction $\varphi : \mathbb{R} \to F$, $t \mapsto \varphi(t) = f(a+t\omega)$ a une dérivée en $0$.

Et alors, en cas d'existence : $\varphi'(0) = f'&#95;\omega(a)$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Cette déf. a un sens : $a \in U$, $U$ ouvert donc $\exists \varepsilon>0,\ B(a,\varepsilon) \subset U$. On peut trouver $t$ « assez petit » pour que $a+t\omega \in U$ ; il suffit de prendre $&#124;t&#124; \le \varepsilon/&#92;&#124;\omega&#92;&#124;$ (si $&#92;&#124;\omega&#92;&#124; \neq 0$). $\varphi$ est bien définie sur $V(0)$, et ce $\forall \omega$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Dérivée selon un vecteur et différentielle</span>

Si $f : U \to F$, $U$ ouvert de $E$, est dif. en $a \in U$, alors $f$ a une dérivée en $a$ selon tout vecteur $\omega \neq 0$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$f(a+t\omega) = f(a) + df(a)(t\omega) + o(&#92;&#124;t\omega&#92;&#124;)$ ;

$$
\frac{f(a+t\omega)-f(a)}{t} - df(a)(\omega) = o(|t|) \xrightarrow[t\to 0]{} 0
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Lien entre les deux notions</span>

Si $f$ est dif. en $a$ alors $f'&#95;\omega(a) = df(a)(\omega)\ \forall \omega \in E$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Dérivée partielle par rapport à une base</span>

$f : U \to F$, $E$ de dim. $n$, $B = (e_1,\dots,e_n)$ base de $E$.

On dit que $f$ a une **dérivée partielle d'indice $i \in &#92;&#123;1,\ldots,n&#92;&#125;$ en $a$**, relativement à $B$, si $f$ a une dérivée en $a$ selon $e_i$. On note :

$$
f'_i(a) = \frac{\partial f}{\partial x_i}(a) = \lim_{t\to 0} \frac{f(a+te_i)-f(a)}{t}
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Existence des dérivées partielles</span>

Si $f$ est dif. en $a$ alors $\forall i$, $f$ a une dérivée partielle d'indice $i$ en $a$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Cas particulier : $E = \mathbb{R}^n$</span>

Lorsque $E = \mathbb{R}^n$ et que l'on parle de dérivée partielle d'indice $i \in &#92;&#123;1,\ldots,n&#92;&#125;$ de $f : U \subset \mathbb{R}^n \to F$, il s'agit là-bas de dérivées partielles / base canonique.

Si $f : U \to F$, $U$ ouvert de $\mathbb{R}^n$ ($e_1,\dots,e_n$ base canonique de $\mathbb{R}^n$), $f$ dif. en $a$, alors :

$$
df(a)(h_1,\dots,h_n) = \sum_{i=1}^n \frac{\partial f}{\partial x_i}(a)\,h_i
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Justification</span>

$f^{[i]} : U_i \subset \mathbb{R} \to F$, $x \mapsto f^{[i]}(x) = f(a_1,\dots,a&#95;{i-1},x,a&#95;{i+1},\dots,a_n)$, $U_i$ ouvert de $\mathbb{R}$.

Alors $f^{[i]}$ est dif. en $a_i \in U_i$ ; $f^{[i]}$ est de la variable réelle. $df^{[i]}(a_i)(t) = t&#92;&#44;f'^{[i]}(a_i)$ = dérivée partielle de $f$ selon $e_i$ ;

$$
\lim_{t\to 0} \frac{f(a+te_i)-f(a)}{t} = f'^{[i]}(a_i) = \frac{\partial f}{\partial x_i}(a) = df(a)(e_i)
$$

On applique alors le résultat : $df(a) : U \subset \mathbb{R}^n \to F$,

$$
df(a)(h_1,\dots,h_n) = \sum_{i=1}^n df^{[i]}(a_i)(h_i) = \sum_{i=1}^n df^{[i]}(a_i)(\pi_i(h)) = \sum_{i=1}^n h_i\,\frac{\partial f}{\partial x_i}(a)
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Aspect pratique</span>

$f : U \subset \mathbb{R}^n \to \mathbb{R}$ ; $f$ est-elle dif. en $a$ ?

1) On cherche s'il existe une dérivée partielle d'indice $i \in &#92;&#123;1,\ldots,n&#92;&#125;$ en $a$.

2) Si oui, alors $(h_1,\dots,h_n) \mapsto \sum h_i&#92;&#44;\frac{\partial f}{\partial x_i}(a)$. Et on regarde si $f(a+h)-f(a)-\sum h_i&#92;&#44;\frac{\partial f}{\partial x_i}(a) = o(&#92;&#124;h&#92;&#124;)$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple 1 : une fonction non différentiable en 0</span>

<span class="trnote" data-type="inferé" data-page="004" data-note="numérateur lu x³−y³, cohérent avec les limites = 1 et −1 et le calcul de ε ci-dessous">$f(x,y) = \frac{x^3-y^3}{x^2+y^2}$</span> si $(x,y) \neq (0,0)$ ; $0$ si $(x,y) = (0,0)$. Est-elle dif. en $0$ ?

$$
|f(x,y)| \le \frac{x^2}{x^2+y^2}|x| + \frac{y^2}{x^2+y^2}|y| \le |x|+|y| \le N(x,y)
$$

$f^{[1]} : x \mapsto f^{[1]}(x) = f(x,0) = x$ ; $\lim&#95;{x\to 0} \frac{f^{[1]}(x)}{x} = 1$ ; $\lim&#95;{y\to 0} \frac{f^{[2]}(y)}{y} = -1$.

Si $f$ dif. en $(0,0)$, $(h,k) \mapsto h-k$ serait l'application différentielle de $f$ (écrit en marge).

$$
\varepsilon(h,k) = \frac{f(h,k)-(h-k)}{\|(h,k)\|} \to 0\ ?
$$

$$
= \frac{h^3-k^3-(h-k)(h^2+k^2)}{(h^2+k^2)^{3/2}} = \frac{(h-k)\big[h^2+hk+k^2-(h^2+k^2)\big]}{(h^2+k^2)^{3/2}} = \frac{hk(h-k)}{(h^2+k^2)^{3/2}}
$$

Si $k=-h$ alors <span class="trnote" data-type="corrigé" data-page="004" data-note="valeur lue ±1/√2 au zoom sur le scan (cohérent avec hk(h−k)/(h²+k²)^{3/2} en k=−h)">$\varepsilon = \pm\frac{1}{\sqrt{2}}$</span> ; donc absurde. $f$ n'est pas différentiable en $(0,0)$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple 2 : l'inversion matricielle</span>

$E = \mathcal{M}&#95;p(\mathbb{R})$, $U = GL_p(\mathbb{R})$ ouvert de $E$ ; $f : U \to U$, $A \mapsto A^{-1}$. Montrer que $f$ est dif. sur $U$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Lemme</span>

$B \in \mathcal{M}&#95;p(\mathbb{R})$, $&#92;&#124;&#92;&#124;&#92;&#124;B&#92;&#124;&#92;&#124;&#92;&#124; < 1$ ; alors $(I+B) \in GL_p(\mathbb{R})$ et $(I+B)^{-1} = \sum&#95;{k=0}^{+\infty} (-1)^k B^k$.

$\forall n \ge 0$ : $(I+B)\sum&#95;{k=0}^n (-1)^k B^k = I + (-1)^n B^{n+1}$.

Comme $&#92;&#124;&#92;&#124;&#92;&#124;\cdot&#92;&#124;&#92;&#124;&#92;&#124;$ est une norme d'algèbre, $\forall k \ge 1\ &#92;&#124;&#92;&#124;&#92;&#124;B^k&#92;&#124;&#92;&#124;&#92;&#124; \le &#92;&#124;&#92;&#124;&#92;&#124;B&#92;&#124;&#92;&#124;&#92;&#124;^k$ ; $\sum&#95;{k\ge 0} (-1)^k B^k$ est absolument convergente et convergente (dim. finie).

$\lim&#95;{n\to+\infty} B^{n+1} = 0$.

$(U,V) \mapsto UV$ continue ; $(I+B)\sum&#95;{k=0}^{+\infty} (-1)^k B^k = I$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Exemple 2 (suite) : différentiabilité de $A \mapsto A^{-1}$</span>

Soit $A \in GL_p(\mathbb{R})$ fixé ; $GL_p(\mathbb{R})$ ouvert donc $\exists \varepsilon>0,\ B(A,\varepsilon) \subset GL_p(\mathbb{R})$. Pour $H \in B(0,\varepsilon)$ :

$$
f(A+H) = (A+H)^{-1} = (I+A^{-1}H)^{-1}A^{-1},\quad \|\|\|A^{-1}H\|\|\| \le \|\|\|A^{-1}\|\|\|\,\|\|\|H\|\|\| \le 1
$$

pour $H \in B(0,\min(\varepsilon, 1/&#92;&#124;&#92;&#124;&#92;&#124;A^{-1}&#92;&#124;&#92;&#124;&#92;&#124;))$.

$$
f(A+H)-f(A) = \Big(\sum_{k=0}^{+\infty}(-1)^k(A^{-1}H)^k\Big)A^{-1} - A^{-1} = -A^{-1}HA^{-1} + \sum_{k=2}^{+\infty}(-1)^k(A^{-1}H)^k A^{-1}
$$

$$
\big\{f(A+H)-f(A)\big\} + A^{-1}HA^{-1} = \sum_{k=2}^{+\infty}(-1)^k(A^{-1}H)^k A^{-1}
$$

$$
\|\cdot\| \le \|\|\|A^{-1}\|\|\| \sum_{k\ge 2} \|\|\|A^{-1}\|\|\|^k \|\|\|H\|\|\|^k \le \frac{\|\|\|A^{-1}\|\|\|^2\,\|\|\|H\|\|\|^2}{1-\|\|\|A^{-1}\|\|\|\,\|\|\|H\|\|\|}
$$

donc $&#92;&#124;\cdot&#92;&#124;/&#92;&#124;&#92;&#124;&#92;&#124;H&#92;&#124;&#92;&#124;&#92;&#124; \to 0$.

Conclusion : $df(A) : \mathcal{M}&#95;p(\mathbb{R}) \to \mathcal{M}&#95;p(\mathbb{R})$, $H \mapsto -A^{-1}HA^{-1}$. CQFD : $f : GL_p(\mathbb{R}) \to GL_p(\mathbb{R})$, $A \mapsto A^{-1}$ est dif. sur $U$ et $df(A)(H) = -A^{-1}HA^{-1}$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple 3 : dérivées selon des vecteurs, sans différentiabilité</span>

$f : \mathbb{R}^2 \to \mathbb{R}$, $(x,y) \mapsto \frac{xy^2}{x^2+y^4}$ si $(x,y)\neq(0,0)$ ; $0$ si $(x,y)=(0,0)$.

1) $f$ continue en $(0,0)$ : $&#124;f(x,y)&#124; = \frac{&#124;x&#124;y^2}{x^2+y^4} \le \frac{&#124;y&#124;}{2}\cdot\frac{2&#124;x&#124;&#124;y&#124;}{x^2+y^4} \le \frac{&#124;y&#124;}{2} \le N(x,y) \to 0$. Donc $f$ continue.

2) $f$ a des dérivées partielles en $(0,0)$, d'où $\frac{\partial f}{\partial x}(0,0) = \frac{\partial f}{\partial y}(0,0) = 0$.
$\varepsilon(x,y) = \frac{xy^2}{x^2+y^4}$ ; si $x=y^2$ alors $\varepsilon(x,y) = \frac{1}{2}$ d'où $f$ non différentiable en $(0,0)$.

3) Les dérivées selon les vecteurs existent en $(0,0)$ (ex. selon $(1,0)$ : $\frac{f(t,0)-f(0,0)}{t} = 0 \to 0$) ; pourtant $f$ n'est pas différentiable en $(0,0)$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple 4 : une application bilinéaire</span>

$E$, $F$, $G$ trois e.v. de dim. finie ; $b : E\times F \to G$ bilinéaire. Alors $b$ est dif. sur $E\times F$ et :

$$
db(x,y)(h,k) = b(x,k) + b(h,y)
$$

En effet $b(x+h,y+k)-b(x,y) = b(x,k)+b(h,y)+b(h,k)$ et $&#92;&#124;b(h,k)&#92;&#124; \le C&#92;&#124;h&#92;&#124;&#92;&#124;k&#92;&#124; \le \frac{C}{2}(&#92;&#124;h&#92;&#124;^2+&#92;&#124;k&#92;&#124;^2) \to 0$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple 5 : une forme quadratique</span>

$A \in S_n(\mathbb{R})$ ; $f : \mathbb{R}^n \to \mathbb{R}$, $x \mapsto (Ax&#124;x)$.

$$
f(x+h)-f(x) = (A(x+h)|x+h)-(Ax|x) = 2(Ax|h) + (Ah|h)
$$

$\forall x \in \mathbb{R}^n$, $&#124;(Ax&#124;h)&#124; \le &#92;&#124;Ax&#92;&#124;&#92;&#44;&#92;&#124;h&#92;&#124;$ et $(Ah&#124;h) = o(&#92;&#124;h&#92;&#124;)$.

Donc $f$ est dif. et $df(x)(h) = 2(Ax&#124;h)$. (Avec $\varphi(x) = Ax-b$, $b \in \mathbb{R}^n$ fixé, $A \in S_n(\mathbb{R})$ : $\varphi$ linéaire.)

</div>

## VII. Matrice jacobienne : jacobien

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Matrice jacobienne</span>

$f : U \subset E \to F$, $(e_i)$ base de $E$, $(\varepsilon_j)$ base de $F$. On suppose $f$ dif. en $a$.

On appelle **jacobienne de $f$ en $a$**, lorsque $E$ et $F$ sont de dim. finie et rapportés à $(e_i)$ et $(\varepsilon_j)$, la matrice de l'application linéaire $df(a)$ relativement à $(e_i)$ et $(\varepsilon_j)$. Notation : $J(f,a) = (df(a))&#95;{(e_i),(\varepsilon_j)}$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Cas particulier</span>

$E = \mathbb{R}^n$, $F = \mathbb{R}^m$ : la matrice jacobienne est toujours prise par rapport aux bases canoniques (sauf mention contraire). On appelle alors $\det(J(a))$ le **jacobien** de $f$ en $a$ par rapport aux bases canoniques de $\mathbb{R}^n$ et $\mathbb{R}^m$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">**Attention**</span>

$\frac{\partial f}{\partial x_i}(a)$ est à valeur dans $F$ (et non dans $\mathbb{R}$).

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Coordonnées dans des bases</span>

$(e_i)$ base de $E$, $(\varepsilon_j)$ base de $F$, $f : U \subset E \to F$ ; alors $\exists! (f_i)$ telles que $\forall x \in U$, $f(x) = \sum_i f_i(x)&#92;&#44;\varepsilon_i$.

**Lemme** : $f$ dif. en $a$ si et seulement si $\forall i,\ f_i$ dif. en $a$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (condition nécessaire)</span>

$f(a+th)-f(a) = \sum_i (f_i(a+th)-f_i(a))&#92;&#44;\varepsilon_i$ ; d'où $df(a)(h) = \sum_i df_i(a)(h)&#92;&#44;\varepsilon_i$ ;

$J(f)(a) = (a&#95;{ij})$ avec $a&#95;{ij} = \frac{\partial f_i}{\partial x_j}(a)$ ; $df(a)(e_j) = \sum_i \frac{\partial f_i}{\partial x_j}(a)&#92;&#44;\varepsilon_i$ ; $(f&#95;{i,j})(a) = \frac{\partial f_i}{\partial x_j}(a)$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Cas particulier : $E = \mathbb{R}^n$, $F = \mathbb{R}^m$</span>

$f : U \to \mathbb{R}^m$, $x \mapsto (f_1(x),\dots,f_m(x))$ et $J(f)(a) = \left(\frac{\partial f_i}{\partial x_j}(a)\right)&#95;{\substack{1\le i\le m\\ 1\le j\le n}}$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Composition et jacobiennes</span>

$E$, $F$, $G$ trois e.v. de dim. finie ; $U$ ouvert de $E$ ; $a \in U$ ; $f : U \to F$ ; $V$ ouvert de $F$ ; $g : V \to G$. Si $f$ est dif. en $a$, $g$ dif. en $b = f(a)$, alors $J(g\circ f)(a) = J(g)(b) \times J(f)(a)$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple : changement de variables polaires</span>

$g : \mathbb{R}^2 \to \mathbb{R}^2$, $(r,\theta) \mapsto (r\cos\theta, r\sin\theta)$ ; en posant $\varphi(r,\theta) = (r\cos\theta, r\sin\theta)$ :

$$
\begin{pmatrix}\partial f/\partial r\\ \partial f/\partial\theta\end{pmatrix} = \begin{pmatrix}\partial x/\partial r & \partial x/\partial\theta\\ \partial y/\partial r & \partial y/\partial\theta\end{pmatrix} \begin{pmatrix}\partial g/\partial x\\ \partial g/\partial y\end{pmatrix}
$$

car $\frac{\partial f}{\partial r} = \frac{\partial g}{\partial x}\frac{\partial x}{\partial r} + \frac{\partial g}{\partial y}\frac{\partial y}{\partial r}$.

</div>

## VIII. Gradient d'une fonction numérique

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Gradient</span>

Données : $E$ e.v.e. ; $f : U \subset E \to \mathbb{R}$ ; $a \in U$. Si $f$ est dif. en $a$, alors $df(a) \in E^{&#42;}$ ($\subset \mathcal{L}(E,\mathbb{R})$). $\exists! \omega \in E$ tel que $\forall h \in E$, $df(a)(h) = (\omega&#124;h)$.

Notation : $\omega = \mathrm{grad}&#92;&#44; f(a) = \nabla f(a)$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Expression dans une base</span>

$\forall h \in E$, $df(a)(h) = (\mathrm{grad}&#92;&#44; f(a)&#124;h)$ ;

$\mathrm{grad}&#92;&#44; f(a) = \sum_i (\mathrm{grad}&#92;&#44; f(a)&#124;e_i)&#92;&#44;e_i$ (b.o.n.) ; $\forall i$, $df(a)(e_i) = (\mathrm{grad}&#92;&#44; f(a)&#124;e_i) = f'&#95;{e_i}(a) = \frac{\partial f}{\partial x_i}(a)$.

Donc $\mathrm{grad}&#92;&#44; f(a) = \sum_i \frac{\partial f}{\partial x_i}(a)&#92;&#44;e_i$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Cas particulier : $E = \mathbb{R}^n$</span>

$E = \mathbb{R}^n$, $(e_i)$ base canonique (b.o.) de $\mathbb{R}^n$ (c'est le produit scalaire usuel) ; $f : U \subset \mathbb{R}^n \to \mathbb{R}$ ; alors :

$$
\mathrm{grad}\, f(a) = \left(\frac{\partial f}{\partial x_1}(a),\dots,\frac{\partial f}{\partial x_n}(a)\right)
$$

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

$J(x) = \frac{1}{2}((A&#124;x)&#124;x) - (x&#124;b)$, $b \in \mathbb{R}^n$, $A \in S_n(\mathbb{R})$. $\varphi : x \mapsto \varphi(x) = Ax-b$.

$\nabla J(x) = Ax-b = \mathrm{grad}&#92;&#44; J(x)$ ; $\forall h$, $dJ(x)(h) = (Ax-b&#124;h)$.

</div>

## IX. Étude des fonctions $C^1$

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Fonctions $C^1$</span>

Si $f$ est dif. sur $U$, on dit que $f$ est **$C^1$ sur $U$** (i.e. $f \in C^1(U,F)$) si $df$ est continue.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Schéma de démonstration</span>

$f : U \subset E \to F$ ; $a \in U$. On suppose que les $n$ différentielles partielles de $f$ existent sur un voisinage ouvert de $a$ ($\forall i$) et sont continues en $a$. Alors $f$ est dif. en $a$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\exists\ I = \prod&#95;{i=1}^n B(a_i,\varepsilon) \subset U$ ; $\forall x \in \prod(a_i+B(0,\varepsilon))$ :

$$
f(a+th)-f(a) = \sum_{i=1}^n \Delta_i
$$

avec $\Delta_i := f(a_1,\dots,a_i+th_i,\dots,a_n+th_n) - f(a_1,\dots,a_i,a&#95;{i+1}+th&#95;{i+1},\dots,a_n+th_n)$.

Objectif : $f(a+th)-f(a)-\sum_i \frac{\partial f}{\partial x_i}(a)(h_i) = \sum \Delta_i - \frac{\partial f}{\partial x_i}(a)(h_i) = o(&#92;&#124;h&#92;&#124;)$ ; on utilise le TAF sur chaque $E_i$ : $\forall i$, $g_i : B(0,\varepsilon) \to F$, <span class="trnote" data-type="corrigé" data-page="006" data-note="lu « − ∂f/∂x_i(a)(ω) » sur le scan">$\omega \mapsto g_i(\omega) = f(a_1,\dots,a_i+\omega,\dots,a_n+th_n) - \frac{\partial f}{\partial x_i}(a)(\omega)$</span> ; $h = (h_1,\dots,h_n)$, $&#92;&#124;h&#92;&#124; = \max_i h_i$ (norme sur $E$).

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite)</span>

Exploitation de la continuité de $df$ en $a$ : $\forall \varepsilon>0\ \exists \delta>0$ tel que $\forall t \in [0,1]$, $&#92;&#124;th&#92;&#124; \le \delta$ alors $&#92;&#124;df(a+th)-df(a)&#92;&#124; \le \varepsilon$.

$&#92;&#124;dg_i(th_i)&#92;&#124; \le \varepsilon$ ; $&#92;&#124;\cdot&#92;&#124;&#95;\infty = \max(&#92;&#124;\cdot&#92;&#124;&#95;\infty, &#124;h_i&#124;, &#124;h&#95;{i+1}&#124;,\dots,&#124;h_n&#124;) \le \varepsilon$. TAF : $&#92;&#124;g_i(th_i)-g_i(0)&#92;&#124; \le &#92;&#124;h_i&#92;&#124;&#92;&#44;\varepsilon$.

$$
\Big\|f(a+th)-f(a)-\sum_i \frac{\partial f}{\partial x_i}(a)(h_i)\Big\| \le \varepsilon\, n\,\|h\|
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Conséquence</span>

$f : U \subset E \to F$ ; $a \in U$. On suppose que les $n$ différentielles partielles existent sur un voisinage $V$ de $a$ et sont continues sur $V$. Alors $f$ est dif. sur $V$ et $\forall x \in V$, $df(x) = \sum_i \frac{\partial f}{\partial x_i}(x)\circ\pi_i$ ;

d'où $&#92;&#124;df(x)-df(a)&#92;&#124; \le \sum_i \big&#92;&#124;\frac{\partial f}{\partial x_i}(x)-\frac{\partial f}{\partial x_i}(a)\big&#92;&#124;$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Caractérisation des fonctions $C^1$</span>

$f : U \subset E \to F$, $U$ ouvert de $E$ ; alors $f \in C^1(U,F)$ si et seulement si les $n$ dérivées partielles $\frac{\partial f}{\partial x_i}$ existent sur $U$ et sont continues.

</div>

## X. Extremums d'une fonction numérique

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Extremum local</span>

$f : U \subset E \to \mathbb{R}$ ; $a$ réalise un **max. loc.** si $\exists V(a) \subset U$ tel que $\forall x \in V$, $f(x) \le f(a)$ ; **min. loc.** si $\forall x \in V$, $f(x) \ge f(a)$ ; **extremum loc.** si max. ou min. loc.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Condition nécessaire d'extremum local</span>

$f : U \subset E \to \mathbb{R}$, $a \in U$, $U$ ouvert, $f$ dif. en $a$ ; si $a$ réalise un extremum local, alors $df(a) = 0$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $x \neq 0$. $\varphi : t \mapsto f(a+tx)$, définie sur un voisinage ouvert de $0$ (car $a+tx \in B(a,\varepsilon) \subset U$) ; $\varphi : &#92;&#44;]&#92;&#33;-&#92;&#33;\delta,\delta[&#92;&#44; \to \mathbb{R}$.

$a$ réalise un extremum local donc $\varphi$ réalise un extremum local en $0$ et $\varphi'(0) = df(a)(x) = 0$. Et ce $\forall x$, donc $df(a) = 0$.

</div>

<div class="bloc contre-exemple" markdown="1">
<span class="bloc-titre">La réciproque est fausse</span>

$f(x,y) = x^2-y^2$ ; $df(0) = 0$ mais $f$ n'admet pas d'extremum local en $0$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple : cas convexe</span>

$U$ ouvert convexe de $E$ et $f$ convexe. Montrer que si $df(a) = 0$ alors $a$ réalise un min. loc.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\forall x,y \in U$, $\forall \lambda \in &#92;&#44;]&#92;&#33;0,1[&#92;&#44;$ : $\lambda x+(1-\lambda)y \in U$ et $f(\lambda x+(1-\lambda)y) \le \lambda f(x)+(1-\lambda)f(y)$.

Donc avec $y=a$ : $\frac{f(a+\lambda(x-a))-f(a)}{\lambda} \le f(x)-f(a)$ pour $\lambda>0$ ;

$$
\lim_{\lambda\to 0} \frac{f(a+\lambda(x-a))-f(a)}{\lambda} = f'(a)(x-a) = 0 \le f(x)-f(a)
$$

d'où $f(x) \ge f(a)\ \forall x$ : $a$ réalise un min.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple : minimisation d'une forme quadratique</span>

$J(x) = \frac{1}{2}(Ax&#124;x)-(x&#124;b)$, $J : \mathbb{R}^n \to \mathbb{R}$, $A \in S_n(\mathbb{R})$ définie positive. Montrer que $J$ est convexe.

$J = J_1+J_2$ ; $J_2(x) = -(x&#124;b)$ ; pour $\varphi(x) = (Ax&#124;x)$ :

$$
\varphi(\lambda x+(1-\lambda)y) = \lambda\varphi(x)+(1-\lambda)\varphi(y) - \lambda(1-\lambda)(A(x-y)|x-y) \le \lambda\varphi(x)+(1-\lambda)\varphi(y)
$$

($A$ déf. positive). Donc $J$ convexe.

$\mathrm{grad}&#92;&#44; J(x) = Ax-b$ ; $\exists!\ x$ tel que $Ax = b$, c'est-à-dire $x = A^{-1}b$ ; ce $x$ réalise le min. loc.

</div>

## XI. Difféomorphisme — théorème d'inversion locale

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Difféomorphisme</span>

$E$, $F$ deux e.v. de dim. finie ; $U$ ouvert de $E$, $V$ ouvert de $F$ ; $f : U \to V$ est un **difféomorphisme** de $U$ sur $V$ si :

1) $f$ est bijective,
2) $f$ est différentiable,
3) $f^{-1}$ est différentiable.

(On dit que $f$ est un **$C^1$-difféomorphisme** de $U$ sur $V$ si $f \in C^1$ et $f^{-1} \in C^1$.)

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème d'inversion locale</span>

$E$, $F$ deux e.v. de dim. finie ; $U$ ouvert de $E$ ; $f : U \to F$ de classe $C^1$ <span class="trnote" data-type="corrigé" data-page="007" data-note="hypothèse 2) « ∀x∈U, det J(f,x)≠0 » du scan ajoutée (absente de la transcription)">et $\forall x \in U$, $\det J(f,x) \neq 0$</span>. Alors $\forall a \in U$, $\exists V$ ouvert contenant $a$ tel que $f$ soit un $C^1$-difféomorphisme de $V$ sur $f(V)$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire</span>

$U$ ouvert de $E$ ; $f : U \to F$ ; 1) $f \in C^1$ et 2) $\forall x,\ \det J(f,x) \neq 0$ ; alors $f(U)$ est ouvert de $F$ et $f$ est un $C^1$-difféomorphisme de $U$ sur $f(U)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $b \in f(U)$ ; montrons que $f(U)$ est ouvert en $b$ : $\exists a \in U$ tel que $b = f(a)$ ; d'après le théorème d'inversion locale, $\exists V$ ouvert contenant $a$ tel que $f$ soit $C^1$-difféomorphisme de $V$ sur $f(V)$ ; donc $b = f(a) \in f(V) \subset f(U)$ ; ainsi $f(U)$ est ouvert contenant $b$.

De plus $f$ est dif. en $a$ (car $\det J \neq 0$ donc $df(a)$ inversible), et localement $f$ est $C^1$-difféomorphisme en $b$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple : application fortement monotone</span>

$f : \mathbb{R}^n \to \mathbb{R}^n$ de classe $C^1$ ; $\exists \lambda>0\ \forall x \in \mathbb{R}^n,\ \forall h,\ (df(x)(h)&#124;h) \ge \lambda&#92;&#124;h&#92;&#124;^2$.

1) Montrer que $\forall (x,y) \in \mathbb{R}^n\times\mathbb{R}^n$, $&#92;&#124;f(x)-f(y)&#92;&#124; \ge \lambda&#92;&#124;x-y&#92;&#124;$.

2) $f(\mathbb{R}^n)$ est fermé.

3) $f$ est un $C^1$-difféomorphisme de $\mathbb{R}^n$ sur $\mathbb{R}^n$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) $\varphi(t) = (f(tx+(1-t)y)&#92;&#44;&#124;&#92;&#44;x-y)$, $t \in [0,1]$ ; <span class="trnote" data-type="inferé" data-page="007" data-note="« ⚠ à finir » sur le scan ; développement complété (TAF scalaire)">$\varphi(1)-\varphi(0) = \varphi'(c)$ (TAF) $= (df(c)(x-y)&#92;&#44;&#124;&#92;&#44;x-y) \ge \lambda&#92;&#124;x-y&#92;&#124;^2$</span> ;

d'où $&#92;&#124;f(x)-f(y)&#92;&#124;&#92;&#44;&#92;&#124;x-y&#92;&#124; \ge \lambda&#92;&#124;x-y&#92;&#124;^2$, d'où le résultat.

2) $f(\mathbb{R}^n)$ fermé ? Montrons que $f(\mathbb{R}^n)$ contient la limite de ses suites convergentes : soit $(x_p)$ suite convergente de $f(\mathbb{R}^n)$ ; $\forall p\ \exists u_p\ &#124;\ f(u_p) = x_p$ ;

d'où $&#92;&#124;u_p-u_q&#92;&#124; \le \frac{1}{\lambda}&#92;&#124;f(u_p)-f(u_q)&#92;&#124; = \frac{1}{\lambda}&#92;&#124;x_p-x_q&#92;&#124;$ ; $(x_p)$ convergente donc $(u_p)$ de Cauchy, donc convergente vers $u$ ($\mathbb{R}^n$ complet) ; par continuité $f(u) = x$.

3) D'après le corollaire du théorème d'inversion locale : $f \in C^1(\mathbb{R}^n,\mathbb{R}^n)$ ; $\mathrm{Ker}&#92;&#44; df(x) = &#92;&#123;h \mid df(x)(h) = 0&#92;&#125;$ ; or $(df(x)(h)&#124;h) \ge \lambda&#92;&#124;h&#92;&#124;^2$ donc $h=0$. Donc $df(x)$ injective, donc bijective (dim. finie), d'où $\det J(f,x) \neq 0$. Le corollaire s'applique : $f$ est un $C^1$-difféomorphisme de $\mathbb{R}^n$ sur $\mathbb{R}^n$ (l'injectivité venant du 1)).

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple : $g(x,y) = (x+f(y), y+f(x))$</span>

<span class="trnote" data-type="corrigé" data-page="007" data-note="lu « f∈C¹(R,R) » et « g: R²→R² » sur le scan">$f \in C^1(\mathbb{R},\mathbb{R})$, $\exists k \in &#92;&#44;]&#92;&#33;0,1[\ \forall t,\ &#124;f'(t)&#124; \le k$. $g : \mathbb{R}^2 \to \mathbb{R}^2$, $(x,y) \mapsto (x+f(y), y+f(x))$. $g$ est-elle un $C^1$-difféomorphisme de $\mathbb{R}^2$ sur $\mathbb{R}^2$ ?</span>

Si $g(x',y') = g(x,y)$ : $&#124;x-x'&#124; = &#124;f(y')-f(y)&#124; \le k&#124;y-y'&#124;$ et $&#124;y-y'&#124; = &#124;f(x')-f(x)&#124; \le k&#124;x-x'&#124;$ ; donc $x=x'$, de même $y=y'$ ; d'où $g$ injective.

$(x,y) \mapsto x$ est $C^1$ car linéaire donc $df$ donc déf. continue $\to$ $C^1$ ; $(x,y) \mapsto f(y)$ est $C^1$ car composée de fonctions $C^1$. Donc $g \in C^1$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Stabilité de $C^1$ par composition</span>

$E$, $F$, $G$ trois e.v. de dim. finie ; $U$ ouvert de $E$ et $V$ ouvert de $F$ ; $f : U \to F$, $g : V \to G$. Si $f \in C^1(U,F)$ et $g \in C^1(V,G)$ alors $g\circ f \in C^1(U,G)$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Stabilité de $C^1$ par combinaison linéaire</span>

$E$, $F$ deux e.v. de dim. finie ; $f, g \in C^1(U,F)$ ; alors $\forall \lambda \in \mathbb{R}$, $\lambda f + g \in C^1$ sur $U$.

</div>

## XII. Dérivées partielles d'ordre $k$

### 1) Première partie

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Dérivée partielle d'ordre $q$ en un point</span>

Soit $f : U \subset \mathbb{R}^n \to F$, avec $F$ espace vectoriel de dimension finie, $U$ ouvert de $\mathbb{R}^n$, $a \in U$ et $q \in \mathbb{N}^&#42;$. On dit que $f$ admet une dérivée partielle d'ordre $q$ en $a$ si :

1) <span class="trnote" data-type="inferé" data-page="008">$\forall k \in \llbracket 1;q-1\rrbracket$</span>, $f$ a des dérivées partielles d'ordre $k$ sur un voisinage ouvert de $a$ ;

2) toute dérivée d'ordre $q-1$ (définie sur ce voisinage ouvert de $a$) admet en $a$ une dérivée partielle d'ordre $1$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Classe $C^q$ sur $U$</span>

$f$ est de classe $C^q$ sur $U$ (noté $f \in C^q(U,F)$) si :

1) $\forall k \in \llbracket 1;q-1\rrbracket$, $f$ a des dérivées partielles continues d'ordre $k$ ;

2) <span class="trnote" data-type="inferé" data-page="008">toute dérivée d'ordre $q$ (dérivée d'ordre $1$ d'une dérivée d'ordre $q-1$) est continue sur $U$</span>.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Classe $C^\infty$</span>

$f \in C^\infty(U,F)$ si $\forall q \geq 1$, $f \in C^q(U,F)$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

Lorsqu'on dit que $f : U \to F$, $a \in U$, est de classe $C^2$ en $a$ (et non de classe $C^2$ sur un voisinage de $a$), cela signifie que les dérivées partielles d'ordre $1$ et $2$ existent sur un voisinage de $a$ et sont continues en $a$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème de Schwarz</span>

Soit $f : U \subset \mathbb{R}^n \to \mathbb{R}$, $U$ ouvert de $\mathbb{R}^n$, $a \in U$. On suppose que $(i,j) \in \llbracket 1;n\rrbracket^2$, $i \neq j$, que $\dfrac{\partial f}{\partial x_i}$ et $\dfrac{\partial f}{\partial x_j}$ existent sur un voisinage de $a$, et que $\dfrac{\partial^2 f}{\partial x_j \partial x_i}$ et $\dfrac{\partial^2 f}{\partial x_i \partial x_j}$ existent sur un voisinage de $a$ et sont continues en $a$. Alors :

$$
\frac{\partial^2 f}{\partial x_j \partial x_i}(a) = \frac{\partial^2 f}{\partial x_i \partial x_j}(a)
$$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

(1) Cas $n = 2$ : soit $f : U \to \mathbb{R}$, $U$ ouvert de $\mathbb{R}^2$, $(x,y) \mapsto f(x,y)$. On introduit $\varphi(h_1,h_2) = f(a_1+h_1, a_2+h_2) - f(a_1+h_1, a_2) - f(a_1, a_2+h_2) + f(a_1, a_2)$.

On introduit $g(x) = f(a_1+h_1, x) - f(a_1, x)$. Alors $g(a_2+h_2) - g(a_2) = \varphi(h_1,h_2)$. On applique le théorème des accroissements finis à une fonction numérique de la variable réelle : $\exists \theta \in ]0,1[$ tel que $g(a_2+h_2) - g(a_2) = h_2 g'(a_2+\theta h_2) = h_2\left(\dfrac{\partial f}{\partial y}(a_1+h_1, a_2+\theta h_2) - \dfrac{\partial f}{\partial y}(a_1, a_2)\right) = h_1 h_2 \dfrac{\partial^2 f}{\partial x \partial y}(a_1+\theta_1 h_1, a_2+\theta_2 h_2)$, d'où, quand $(h_1,h_2) \to (0,0)$ avec $h_1 h_2 \neq 0$ : $\dfrac{\varphi(h_1,h_2)}{h_1 h_2} \to \dfrac{\partial^2 f}{\partial x \partial y}(a_1,a_2)$.

On introduit $k(x) = f(x, a_2+h_2) - f(x, a_2)$. Alors $k(a_1+h_1) - k(a_1) = \varphi(h_1,h_2) = h_1 k'(a_1+\theta_1' h_1) = h_1\left(\dfrac{\partial f}{\partial x}(a_1+\theta_1' h_1, a_2+h_2) - \dfrac{\partial f}{\partial x}(a_1, a_2)\right) = h_1 h_2 \dfrac{\partial^2 f}{\partial y \partial x}(a_1+\theta_1' h_1, a_2+\theta_2' h_2)$, d'où, quand $(h_1,h_2) \to (0,0)$ avec $h_1 h_2 \neq 0$ : $\dfrac{\varphi(h_1,h_2)}{h_1 h_2} \to \dfrac{\partial^2 f}{\partial y \partial x}(a_1,a_2)$.

Par unicité de la limite : $\dfrac{\partial^2 f}{\partial x \partial y}(a) = \dfrac{\partial^2 f}{\partial y \partial x}(a)$.

(2) Démonstration pour $n \geq 3$ : on suppose $\dfrac{\partial f}{\partial x_i}$ et $\dfrac{\partial f}{\partial x_j}$ existantes sur un voisinage $V(a)$ de $a$. Soit $\varphi_i : (x,y) \mapsto (a_1, \dots, a&#95;{i-1}, x, a&#95;{i+1}, \dots, a&#95;{j-1}, y, a&#95;{j+1}, \dots, a_n)$ ; alors $V&#95;{ij} := \varphi_i^{-1}(U)$ est un ouvert de $\mathbb{R}^2$ (car $\varphi_i$ est continue) et $f \circ \varphi_i : V&#95;{ij} \to \mathbb{R}$, $(x,y) \mapsto f(\varphi_i(x,y))$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration (suite : $n \geq 3$)</span>

On applique le cas (1) à $f \circ \varphi_i$ (les dérivées partielles $\dfrac{\partial^2 f}{\partial x_i \partial x_j}$ et $\dfrac{\partial^2 f}{\partial x_j \partial x_i}$ existent sur $V(a)$ et sont continues en $a$) : d'où $\dfrac{\partial^2 f}{\partial x_i \partial x_j} = \dfrac{\partial^2 f}{\partial x_j \partial x_i}$, ce qui conclut la démonstration.

</div>

### 2) Formule de Taylor-Young

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Formule de Taylor-Young à l'ordre 2</span>

Soit $f : U \subset \mathbb{R}^n \to \mathbb{R}$, $U$ ouvert de $\mathbb{R}^n$, $a \in U$, $f$ de classe <span class="trnote" data-type="inferé" data-page="009">$C^2$</span> en $a$. Alors :

$$
f(a+u) = f(a) + \sum_{i=1}^{n} u_i \frac{\partial f}{\partial x_i}(a) + \frac{1}{2} \sum_{i,j} u_i u_j \frac{\partial^2 f}{\partial x_i \partial x_j}(a) + o(\lVert u\rVert^2)
$$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque (hessienne)</span>

$H(a)$, hessienne de $f$ en $a$ : $H(a) = \left(\dfrac{\partial^2 f}{\partial x_i \partial x_j}(a)\right)&#95;{i,j} \in S_n(\mathbb{R})$ (matrice symétrique, d'après le théorème de Schwarz).

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Lemme</span>

Soit $V$ un voisinage ouvert de $0$ dans $\mathbb{R}^n$ et $\varphi : V \to \mathbb{R}$. On suppose que :

1) $\varphi(0) = 0$ ;

2) $\forall i \in \llbracket 1;n\rrbracket$, $\dfrac{\partial \varphi}{\partial x_i}(0) = 0$ ;

3) $\forall i,j \in \llbracket 1;n\rrbracket^2$, $\dfrac{\partial^2 \varphi}{\partial x_i \partial x_j}(0) = 0$.

Alors $\varphi(u) = o(\lVert u\rVert^2)$ au voisinage de $0$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Soit $g_i : V \to \mathbb{R}$, $x \mapsto \dfrac{\partial \varphi}{\partial x_i}(x)$. $g_i$ est dérivable en $0$ : $g_i(u) = g_i(0) + \sum&#95;{j} u_j \dfrac{\partial g_i}{\partial x_j}(0) + o(\lVert u\rVert)$. Donc, pour tout $i \in \llbracket 1;n\rrbracket$, $\dfrac{\partial \varphi}{\partial x_i}(u) = o(\lVert u\rVert)$ (car $g_i(0) = 0$ et $\dfrac{\partial g_i}{\partial x_j}(0) = \dfrac{\partial^2 \varphi}{\partial x_j \partial x_i}(0) = 0$).

Soit $\varepsilon > 0$ ; il existe $\alpha > 0$ tel que $\forall u$, $\lVert u\rVert \leq \alpha \Rightarrow \forall i$, $\left&#124;\dfrac{\partial \varphi}{\partial x_i}(u)\right&#124; \leq \varepsilon \lVert u\rVert$ (prendre $\alpha := \min(\alpha_i)$).

Soit $\omega : t \mapsto \omega(t) = \varphi(tu) - \varphi(0) = \varphi(tu)$. Alors $\omega'(t) = \sum&#95;{i} u_i \dfrac{\partial \varphi}{\partial x_i}(tu) = d\varphi(tu)(u)$. Pour tout $t \in [0,1]$ et tout $u$ tel que $\lVert u\rVert \leq \alpha$ : $\left&#124;\omega'(t)\right&#124; \leq \sum&#95;{i} \left&#124;u_i\right&#124; \varepsilon \lVert u\rVert \leq \varepsilon \lVert u\rVert^2$. Par l'inégalité des accroissements finis, $\left&#124;\omega(1) - \omega(0)\right&#124; \leq \varepsilon \lVert u\rVert^2$, c'est-à-dire $\left&#124;\varphi(u)\right&#124; \leq \varepsilon \lVert u\rVert^2$ : ainsi $\varphi(u) = o(\lVert u\rVert^2)$.

Application à Taylor-Young : posons $\varphi(u) = f(a+u) - f(a) - \sum&#95;{i} u_i \dfrac{\partial f}{\partial x_i}(a) - \dfrac{1}{2} {}^t u H(a) u$. Alors $\varphi$ est de classe $C^2$ sur un voisinage de $a$, $\varphi(0) = 0$, $\forall i$, $\dfrac{\partial \varphi}{\partial x_i}(0) = 0$ et $\dfrac{\partial^2 \varphi}{\partial x_i \partial x_j}(0) = \dfrac{\partial^2 f}{\partial x_i \partial x_j}(a) - \dfrac{\partial^2 f}{\partial x_i \partial x_j}(a) = 0$ (de même $\dfrac{\partial^2 \varphi}{\partial x_j \partial x_i}(0) = 0$). D'après le lemme, $\varphi(u) = o(\lVert u\rVert^2)$, d'où la formule de Taylor-Young.

</div>

### 3) Recherche de conditions suffisantes pour un extremum local

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Point critique</span>

Soit $f : U \subset E \to F$, $f$ différentiable en $a$. On dit que $a$ est un point critique de $f$ si $df(a) = 0$.

En particulier, si $f : U \subset \mathbb{R}^n \to \mathbb{R}$ : $a$ est un point critique de $f$ si $\forall i \in \llbracket 1;n\rrbracket$, $\dfrac{\partial f}{\partial x_i}(a) = 0$ (cette notion ne vaut que pour $\mathbb{R}^n$ : chercher les points d'annulation d'un gradient).

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Point non dégénéré</span>

Soit $f : U \subset \mathbb{R}^n \to \mathbb{R}$, $a \in U$, $f$ de classe $C^2$ en $a$. Le point $a$ est un point non dégénéré de $f$ si la forme quadratique $q_a : \mathbb{R}^n \to \mathbb{R}$, $u \mapsto q_a(u) = {}^t u H(a) u$, est non dégénérée.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Extremum local et forme quadratique hessienne</span>

Soit $f : U \subset \mathbb{R}^n \to \mathbb{R}$, $U$ ouvert de $\mathbb{R}^n$, $a \in U$ un point critique de $f$, $f$ de classe $C^2$ en $a$.

1) Si $a$ réalise un minimum local de $f$ (sur $U$), alors $q_a$ est positive.

2) Si $q_a$ est positive et non dégénérée, alors $a$ réalise un minimum local strict de $f$ sur $U$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

(1) Par la formule de Taylor-Young : $f(a+u) = f(a) + \dfrac{1}{2} q_a(u) + o(\lVert u\rVert^2)$. Soit $\varepsilon > 0$ ; il existe $\alpha > 0$ tel que $\forall u$, $\lVert u\rVert \leq \alpha$, $u \neq 0$ : $\left&#124;f(a+u) - f(a) - \dfrac{1}{2} q_a(u)\right&#124; \leq \varepsilon \lVert u\rVert^2$. Si $a$ réalise un minimum local, $f(a+u) - f(a) \geq 0$ pour $u$ assez petit, donc $\dfrac{1}{2} q_a(u) \geq -\varepsilon \lVert u\rVert^2$ pour tout $\varepsilon > 0$, d'où $q_a(u) \geq 0$ : $q_a$ est positive.

Rappel : si $q_a$ est définie positive et $u \neq 0$ : posons $m := \min&#95;{\lVert v\rVert = 1} q_a(v) > 0$ ; alors $q_a(u) = \lVert u\rVert^2 q_a\left(\dfrac{u}{\lVert u\rVert}\right) \geq m \lVert u\rVert^2$, donc $\dfrac{q_a(u)}{\lVert u\rVert^2} \geq m$.

(2) Si $q_a$ est définie positive : $x \mapsto \dfrac{q_a(x)}{\lVert x\rVert}$ définit une norme sur $\mathbb{R}^n$ ; on a $f(a+u) \geq f(a) + \dfrac{1}{2} q_a(u) - \varepsilon \lVert u\rVert^2$ ; il existe $m > 0$ tel que $\forall u$, $q_a(u) \geq m \lVert u\rVert^2$ ; donc $f(a+u) \geq f(a) + \left(\dfrac{m}{2} - \varepsilon\right)\lVert u\rVert^2$ ; en choisissant <span class="trnote" data-type="corrigé" data-page="009" data-note="le scan porte « on choisit ε tel que m/2−ε > 0 » (avec ε:=m/2 le coefficient serait nul)">$\varepsilon > 0$ tel que $\dfrac{m}{2}-\varepsilon > 0$</span>, on obtient $f(a+u) > f(a)$ pour tout $u \neq 0$ assez petit : $a$ réalise un minimum local strict.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Application (cas $n = 2$)</span>

Soit $f : U \subset \mathbb{R}^2 \to \mathbb{R}$, $U$ ouvert, $f$ de classe $C^2$ en $a$, $a = (a_1,a_2) \in U$ un point critique de $f$. Posons $r := \dfrac{\partial^2 f}{\partial x^2}(a)$, $s := \dfrac{\partial^2 f}{\partial x \partial y}(a)$, $t := \dfrac{\partial^2 f}{\partial y^2}(a)$. Alors :

$$
f(a_1+h_1, a_2+h_2) = f(a_1,a_2) + \frac{1}{2} (h_1, h_2) \begin{pmatrix} r & s \\ s & t \end{pmatrix} {}^t(h_1,h_2) + o(\lVert h\rVert^2)
$$

avec $H(a) = \begin{pmatrix} \dfrac{\partial^2 f}{\partial x^2}(a) & \dfrac{\partial^2 f}{\partial x \partial y}(a) \\[2mm] \dfrac{\partial^2 f}{\partial y \partial x}(a) & \dfrac{\partial^2 f}{\partial y^2}(a) \end{pmatrix}$.

On étudie localement en $(a_1,a_2)$ lorsque <span class="trnote" data-type="corrigé" data-page="009" data-note="lu « lorsque rt−s²≠0 » sur le scan">$rt - s^2 \neq 0$</span>.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque (fin de l'étude locale, $n = 2$)</span>

1) Si $rt - s^2 > 0$ : $\lambda_1, \lambda_2$ (valeurs propres de $H(a)$) sont de même signe que $r$. Si $r > 0$ : $f(a+th) - f(a) = \lambda_1 X^2 + \lambda_2 Y^2 + o(\lVert h\rVert^2)$, d'où $f(a+h) \geq f(a)$ au voisinage de $a$ : $a$ réalise un minimum local. Si $r < 0$ : $a$ réalise un maximum local.

2) Si $rt - s^2 < 0$ : $\lambda_1$ et $\lambda_2$ sont de signes contraires : $a$ ne réalise pas d'extremum local (point col).

</div>

## XIII. $C^k$-difféomorphisme — théorème d'inversion locale

<div class="bloc definition" markdown="1">

<span class="bloc-titre">$C^k$-difféomorphisme</span>

Soient $U$ ouvert de $\mathbb{R}^n$ et $V$ ouvert de $\mathbb{R}^p$. On dit que $f$ est un $C^k$-difféomorphisme de $U$ sur $V$ si $f$ est une bijection de $U$ sur $V$, de classe $C^k$, ainsi que $f^{-1}$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème d'inversion locale</span>

Soit $f : U \subset \mathbb{R}^n \to \mathbb{R}^n$, $a \in U$, tel que :

1) $f$ est de classe $C^k$ sur un voisinage $V(a)$ de $a$ ;

2) $\det J(f,a) \neq 0$.

Alors il existe un voisinage ouvert $A$ de $a$, $A \subset U$, et un voisinage ouvert $B$ de $b = f(a)$ tels que $f$ soit un $C^k$-difféomorphisme de $A$ sur $B$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Corollaire</span>

Soit $f : U \subset \mathbb{R}^n \to \mathbb{R}^n$, $U$ ouvert de $\mathbb{R}^n$. On suppose que :

1) $f \in C^k(U,\mathbb{R}^n)$ ;

2) $f$ est injective ;

3) $\forall a \in U$, $\det J(f,a) \neq 0$.

Alors $V = f(U)$ est un ouvert de $\mathbb{R}^n$ et $f$ est un $C^k$-difféomorphisme de $U$ sur $f(U)$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété (composée de fonctions $C^k$)</span>

Soient $U \subset \mathbb{R}^n$ ouvert, $V$ ouvert de $\mathbb{R}^n$ ; $f : U \to \mathbb{R}^n$, $g : V \to \mathbb{R}^n$ avec $f(U) \subset V$ ; $f \in C^k(U,\mathbb{R}^n)$ et $g \in C^k(V,\mathbb{R}^n)$. Alors $g \circ f \in C^k(U,\mathbb{R}^n)$ et :

$$
J(g \circ f)(a) = J(g, f(a)) \times J(f, a)
$$

</div>

## XIV. Théorème des fonctions implicites

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème des fonctions implicites</span>

Soit $\Omega$ ouvert de $\mathbb{R}^{n+p}$, $(a,b) \in \Omega$, $f : \Omega \to \mathbb{R}^p$ avec $f \in C^k(\Omega,\mathbb{R}^p)$. On suppose $f(a,b) = 0$ et $\dfrac{\partial f}{\partial y}(a,b)$ inversible. Alors il existe un ouvert $V_0$, voisinage de $a = (a_1,\dots,a_n)$ dans $\mathbb{R}^n$, <span class="trnote" data-type="inferé" data-page="013">et un voisinage de $b = (b_1,\dots,b_p)$ dans $\mathbb{R}^p$, tels que, pour $x$ voisin de $a$, l'équation $f(x,y) = 0$ admette une unique solution $y = \varphi(x)$, avec $\varphi$ de classe $C^k$</span>.

</div>

## XV. Formes polaires

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Dépendances</span>

- $b$ bilinéaire symétrique dégénérée $\Leftrightarrow \mathrm{rg}(b) = \mathrm{rg}(J_b) = \mathrm{rg}(\Pi) < n$ $\Leftrightarrow \ker b \neq &#92;&#123;0&#92;&#125;$ $\Leftrightarrow$ $b$ non injective ;

- <span class="trnote" data-type="illisible" data-page="013">$\Leftrightarrow \exists x \neq 0$, …</span>

</div>

## XVI. Exercices

<ol class="enonces">
<li>Trouver $f \in C^1(\mathbb{R}^2;\mathbb{R})$ telle que $\forall (x,y) \in \mathbb{R}^2$, $\dfrac{\partial^2 f}{\partial x \partial y}(x,y) - \dfrac{\partial f}{\partial y}(x,y) = 0$.</li>
<li>Minimum de $\sqrt{(x-a)^2+y^2} + \sqrt{x^2+(y-a)^2}$, $(x,y) \in \mathbb{R}^2$.</li>
<li>$\varphi : \mathcal{M}&#95;n(\mathbb{R}) \to \mathbb{R}$, $A \mapsto \det A$ — montrer que $\varphi$ est différentiable et exprimer sa différentielle : montrer que $\forall A \in \mathcal{M}&#95;n(\mathbb{R})$, il existe $\Omega \in \mathcal{M}&#95;n(\mathbb{R})$ tel que $\forall H \in \mathcal{M}&#95;n(\mathbb{R})$, $d\varphi(A)(H) = \mathrm{Tr}({}^t\Omega H)$.</li>
<li>$\forall n \geq 1$ : <span class="trnote" data-type="corrigé" data-page="010" data-note="définition lue au zoom (notée illisible à tort) : u_n(x,y)=(1/n²)e^{−n(x²+y²)}, f=Σu_n">$u_n(x,y) = \frac{1}{n^2} e^{-n(x^2+y^2)}$, $f(x,y) = \sum&#95;{n \ge 1} u_n(x,y)$</span> ; montrer que $f$ est définie sur $\mathbb{R}^2$, de classe $C^\infty$ sur $\mathbb{R}^2$ et que $f(x,y) = f(y,x)$.</li>
<li>$N$ une norme sur $\mathbb{R}^n$. $N$ est-elle différentiable en $0$ ?</li>
<li>Soit $(a,b,c) \in \mathbb{R}^3$ et $f \in C^1(\mathbb{R}^2;\mathbb{R})$ telle que $\forall (x,y) \in \mathbb{R}^2$, $a\dfrac{\partial f}{\partial x}(x,y) + b\dfrac{\partial f}{\partial y}(x,y) + c f(x,y) = 0$ <span class="trnote" data-type="inferé" data-page="010" data-note="terme en c lu « c f(x,y) » ; lecture incertaine (peut se lire c ∂f/∂y)">(terme en $c$ inféré)</span>. Transformer cette relation.</li>
<li>$f : \mathbb{R}^{&#42;2} \to \mathbb{R}$, $(x,y) \mapsto \begin{cases} \dfrac{xy}{(1+x)(1+y)(x+y)} & \text{si } (x,y) \neq (0,0) \\ 0 & \text{si } (x,y) = (0,0) \end{cases}$. 1) Montrer que $f$ est continue. 2) Montrer que $f$ est bornée sur $\mathbb{R}^{&#42;2}$ et déterminer $\max f$ sur $\mathbb{R}^{&#42;2}$. 3) Déterminer les points critiques de $f$ sur $\mathbb{R}^{&#42;2}$.</li>
<li>$f(x,y) = x^2 y^2 - 2xy$. 1) Trouver les points critiques de $f$. 2) Extremum de $f$ ?</li>
<li>$f(x,y) = x e^y + y e^x$. 1) Extremum de $f$ et points critiques ?</li>
<li>(exercice 94) $A$ symétrique réelle, $b \in \mathbb{R}^n$ ; $f : \mathbb{R}^n \to \mathbb{R}$, $x \mapsto \dfrac{1}{2} ({}^t A x &#124; x) - (b &#124; x)$. $f$ est-elle différentiable ? Quels sont ses points critiques ?</li>
<li>Soit $S$ une surface régulière paramétrée par $\mathbb{R}^2 \to \mathbb{R}^3$, $(u,v) \mapsto F(u,v)$. On suppose que toutes les normales à $S$ passent par un point fixe. Que peut-on en déduire sur $S$ ?</li>
<li>Soit $(E)$ une ellipse du plan, de foyers $F, F'$. Montrer que la tangente en $M$ à $(E)$ est la bissectrice extérieure de $(MF, MF')$.</li>
</ol>

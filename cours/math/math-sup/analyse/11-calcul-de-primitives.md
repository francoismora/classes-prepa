---
layout: chapitre
title: "Calcul de primitives"
numero: 11
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Sup"
niveau_slug: "math-sup"
partie: "Analyse"
source: "Math/Math Sup/Analyse/11 Calcul de primitives"
pages: 16
---

## Calcul de primitives

### I. Calcul de primitives

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Convention</span>

Dans tout le chapitre, $f$ désigne une fonction continue sur $I$ : $\int f = F+c$ avec $F$ une primitive sur $I$.

</div>

#### 1°) Primitive par parties

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Intégration par parties</span>

Si $u$ et $v$ sont de classe $C^1$ sur $I$ :

$$
\int u v' = uv - \int v u'
$$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

$$
\int \ln x = x\ln x - x + c
$$

rappel : $\int \frac{1}{x} = \ln&#124;x&#124; + c$

</div>

#### 2°) Changement de variables

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Proposition 1</span>

Soit $f$ continue, de primitive $F$ sur $I$, $\varphi \in C^1$ de $J$ sur $I$. Alors $F\circ\varphi$ est une primitive de $(f\circ\varphi)\varphi'$ sur $J$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Primitives usuelles</span>

$$
\int \tan x\,dx = -\ln|\cos x| + c
$$

$$
\int \operatorname{th} x\,dx = \ln|\operatorname{ch} x| + c
$$

$$
\int \frac{dx}{x^2+a^2} = \frac{1}{a}\int \frac{d\frac{x}{a}}{(\frac{x}{a})^2+1} = \frac{1}{a}\operatorname{Arctan}\frac{x}{a}+c
$$

aussi :

$$
\int \frac{dx}{a^2-x^2} = \begin{cases} \frac{1}{a}\operatorname{Argth}\frac{x}{a}+c & \text{si } |x|<a \\ \frac{1}{a}\operatorname{Argcth}\frac{x}{a}+c & \text{si } |x|>a \end{cases} = \frac{1}{2a}\ln\left|\frac{x+a}{x-a}\right|+c
$$

$$
\int \frac{dx}{\sqrt{a^2-x^2}} = \operatorname{Arcsin}\frac{x}{a}+c
$$

$$
\int \frac{dx}{\sqrt{x^2-a^2}} = \begin{cases} \operatorname{Argch}\frac{x}{a}+c & \text{sur } ]a,+\infty[ \\ -\operatorname{Argch}\left(-\frac{x}{a}\right)+c & \text{sur } ]-\infty,-a] \end{cases}
$$

$$
\int \frac{dx}{\sqrt{a^2+x^2}} = \operatorname{Argsh}\frac{x}{a}+c
$$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Proposition 2</span>

Soit $f$ continue sur $I$, $\varphi \in C^1$ de $J$ sur $I$, bijection de $J$ sur $I$ : alors $f\circ\varphi \in C^0$ de $J$ et

$$
\int (f\circ\varphi)\varphi'(t)\,dt + c,\qquad \int f(u)\,du = G\circ\varphi^{-1}+c
$$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Démonstration</span>

Soit $F$ une primitive de $f$, $G = F\circ\varphi$. $\forall t\in J$ :

$$
G'(t) = (F\circ\varphi)'(t) = F'(\varphi(t))\varphi'(t) = f(\varphi(t))\varphi'(t)
$$

avec

$$
\begin{cases} u=\varphi(t) \\ t\in J \iff u\in I \\ F(u)=G\circ\varphi^{-1}(u) \end{cases}
$$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple : primitive de racine de 2(x+1)</span>

$$
\int \sqrt{2(x+1)}\,dx \quad \text{sur } \mathbb{R}_+
$$

On pose $x = sh^2 u \iff u = \operatorname{Argsh}\sqrt{x}$, $u\ge 0$ ; $dx = 2&#92;&#44;sh&#92;&#44;u&#92;&#44;ch&#92;&#44;u&#92;&#44;du$ ;

<span class="trnote" data-type="incertain" data-page="002" data-note="ligne transcrite telle que lue sur le scan 002 ; l'égalité ½∫sh²u ch u du = ¼∫(ch 4u−1)du n'est pas une identité (il faudrait sh²2u = (ch 4u−1)/2) — incohérence présente dans la source elle-même, la chaîne finale restant cohérente avec ¼∫(ch 4u−1)du">
$$
F = \frac{1}{2}\int sh^2u\,ch\,u\,du = \frac{1}{4}\int (ch\,4u-1)\,du = \frac{1}{16}sh\,4u - \frac{1}{4}u + c
$$
</span>

Identités : $sh&#92;&#44;4u = sh(4\operatorname{Argsh}\sqrt{x})$, $sh&#92;&#44;2u = 2&#92;&#44;ch&#92;&#44;u&#92;&#44;sh&#92;&#44;u = 2\sqrt{x}\sqrt{1+x}$, $sh&#92;&#44;u=\sqrt{x}$, $ch&#92;&#44;2u = 1+2sh^2u$, $ch&#92;&#44;u = \sqrt{1+sh^2u}=\sqrt{1+x}$,

d'où :

$$
F = \frac{1}{4}\sqrt{x}\sqrt{1+x}(1+2x) - \frac{1}{4}\operatorname{Argsh}\sqrt{x} + c
$$

</div>

### II. Calcul type « Bioche »

#### 1) Polynôme en sin et cos

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Polynôme en sin et cos</span>

$R = \sum a&#95;{ij}\sin^i x\cos^j x$ ; étude de $\int R(\sin x,\cos x)&#92;&#44;dx$ :

- si $p$ et $q$ pairs → linéarisation
- étude de $\int \sin^p x\cos^q x&#92;&#44;dx$
  - si $p$ impair : $u=\cos x$ ; $F = -\int (1-u^2)^{p'}u^q&#92;&#44;du$
  - si $q$ impair : $u=\sin x$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque : si p et q impairs</span>

$$
F = \int \sin^p x\cos^q x\,\sin x\cos x\,dx = \int\left(\frac{1-\cos 2x}{2}\right)^{p'}\left(\frac{1+\cos 2x}{2}\right)^{q'}d\left(\frac{\sin 2x}{2}\right)
$$

On pose $u=\cos 2x$.

- si $p$ et $q$ pairs :

$$
F = \int \sin^p x\cos^q x\,dx = \int\left(\frac{1-\cos 2x}{2}\right)^{p'}\left(\frac{1+\cos 2x}{2}\right)^{q'}dx
$$

</div>

#### 2) Polynôme en sh et ch

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

$$
\int sh^2x\,ch^2x\,dx
$$

- 1ère méthode : on revient aux $e^x$

</div>

### III. Fraction type « rationnel »

#### 1°) Fraction rationnelle

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Technique</span>

On décompose en éléments simples sur $\mathbb{R}[X]$.

- a) pôles simples :

$$
\int \frac{1}{X-a}\,dX = \ln|X-a|+c
$$

- b) pôles multiples :

$$
\int \frac{1}{(X-a)^n}\,dX = \frac{1}{1-n}\frac{1}{(X-a)^{n-1}}+c
$$

- c) type $\displaystyle\int \frac{ax+b}{x^2+px+q}&#92;&#44;dx$ avec $\Delta = p^2-4q<0$ :

$$
f(x) = \frac{\frac{a}{2}(2x+p)}{x^2+px+q} + \frac{b-\frac{ap}{2}}{x^2+px+q}
$$

$$
\int f(x)\,dx = \frac{a}{2}\ln|x^2+px+q| + \int\frac{c}{x^2+px+q}\,dx + k \quad \text{avec } c=b-\frac{ap}{2}
$$

ou bien $x^2+px+q = \underbrace{\left(x+\frac{p}{2}\right)^2}&#95;{u} + \underbrace{q-\frac{p^2}{4}}&#95;{a^2}$,

$$
\int\frac{c}{x^2+px+q}\,dx = \frac{c}{a}\operatorname{Arctan}\frac{u}{a}+c = \frac{c}{a}\operatorname{Arctan}\left(\frac{x}{a}+\frac{p}{2a}\right)+c
$$

- d) type $\displaystyle\int \frac{ax+b}{(x^2+px+q)^n}&#92;&#44;dx$ avec $n\ge 2$ :

$$
\int f(x)\,dx = \frac{a}{2}\frac{1}{1-n}\frac{1}{(x^2+px+q)^{n-1}} + \left(b-\frac{ap}{2}\right)\int\frac{1}{(x^2+px+q)^n}\,dx
$$

avec $x^2+px+q = u^2+a^2$, $a>0$ :

$$
\frac{1}{(x^2+px+q)^n} = \frac{1}{(u^2+a^2)^n} = \frac{1}{a^{2n}\left(1+\left(\frac{u}{a}\right)^2\right)^n} = \frac{1}{a^{2n-1}(1+t^2)^n}
$$

Calcul de $I_n = \int \frac{1}{(1+t^2)^n}&#92;&#44;dt$.

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Calcul de I_n — 1ère méthode</span>

On calcule $I_n$ par récurrence en utilisant des primitives par parties :

$$
I_1 = \operatorname{Arctan}t
$$

$$
I_2 = \int\frac{dt}{(1+t^2)^2},\qquad I_3 = \int\frac{dt}{(1+t^2)^3} = \frac{t}{1+t^2}+\int\frac{2t^2}{(1+t^2)^3}\,dt = \frac{2t}{1+t^2}+2I_1-2I_2
$$

d'où :

$$
I_2 = \frac{1}{2}\left(I_1+\frac{t}{1+t^2}\right)
$$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Calcul de I_n — 2ème méthode</span>

ex : $\displaystyle\int \frac{dz}{(z^2+1)^n}$, on fait le changement de variable $x=\tan t$, $t\in]-\frac{\pi}{2},\frac{\pi}{2}[$ :

$$
dx = (1+\tan^2t)\,dt = \frac{1}{\cos^2t}\,dt
$$

d'où :

$$
P = \int\frac{dt}{(\tan^2t+1)^{n-1}} = \int \cos^{2(n-1)}t\,dt
$$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple : décomposition en éléments simples</span>

$$
\int\frac{dx}{(x^2-1)(x^2+1)^2}
$$

$$
\frac{1}{(x^2-1)(x^2+1)^2} = \frac{a}{x-1}+\frac{b}{x+1}+\frac{cx+d}{x^2+1}+\frac{ex+f}{(x^2+1)^2}
$$

$c=e=0$ (parité), $a=\frac{1}{8}$, $b=-\frac{1}{8}$, $d=-\frac{1}{4}$,

$$
\int\frac{dx}{(x^2-1)(x^2+1)^2} = \frac{1}{8}\int\frac{dx}{x-1}-\frac{1}{8}\int\frac{dx}{x+1}-\frac{1}{4}\int\frac{dx}{x^2+1}-\frac{1}{2}\int\frac{dx}{(x^2+1)^2}
$$

$$
= \frac{1}{8}\ln|x-1|-\frac{1}{8}\ln|x+1|-\frac{1}{4}\operatorname{Arctan}x-\frac{1}{2}\int\frac{dx}{(x^2+1)^2}
$$

Pour $\displaystyle\int\frac{dx}{(x^2+1)^2}$ : $x=\tan t$, $t\in]-\frac{\pi}{2},\frac{\pi}{2}[$, $dx=(1+\tan^2t)&#92;&#44;dt=\frac{dt}{\cos^2t}$,

$$
\int\frac{dx}{x^2+1} = \int\frac{dt}{1+\tan^2t} = \int\cos^2t\,dt = \frac{t}{2}-\frac{1}{4}\sin 2t
$$

$\sin(2\operatorname{Arctan}x) = \frac{2\tan(\operatorname{Arctan}x)}{1+\tan^2(\operatorname{Arctan}x)} = \frac{2x}{1+x^2}$, d'où :

$$
\int\frac{dx}{(x^2-1)(x^2+1)^2} = \frac{1}{8}\ln|x-1|-\frac{1}{8}\ln|x+1|-\frac{1}{2}\operatorname{Arctan}x-\frac{1}{4}\frac{x}{1+x^2}
$$

</div>

#### 2°) Fraction en sin et cos, rationnelles

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Forme étudiée</span>

$f = \frac{P(\sin,\cos)}{Q(\sin,\cos)}$ ; ex : $f(x)=\frac{\cos x}{1+\sin x}$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Règle de Bioche</span>

- si $\int f(x)&#92;&#44;dx$ est invariant par changement $x\mapsto -x$ : on pose $u=\cos x$
- si $\int f(x)&#92;&#44;dx$ est invariant par changement $x\mapsto \pi-x$ : on pose $u=\sin x$
- si $\int f(x)&#92;&#44;dx$ est invariant par changement $x\mapsto \pi+x$ : on pose $u=\tan x$
- sinon on pose $u=\tan\frac{x}{2}$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemples</span>

ex : $\displaystyle\int\frac{dx}{\cos x}$, on fait $u=\sin x$ ; $\cos^2x = 1-\sin^2x = 1-u^2$ ; $du=\cos x&#92;&#44;dx$

$$
\int\frac{dx}{\cos x} = \int\frac{du}{1-u^2} = \frac{1}{2}\ln\left|\frac{1+u}{1-u}\right|+c = \frac{1}{2}\ln\left|\frac{1+\sin x}{1-\sin x}\right|+c = \frac{1}{2}\ln\left|\frac{1-\cos(x+\frac{\pi}{2})}{1+\cos(x+\frac{\pi}{2})}\right|+c = \frac{1}{2}\ln\left|\tan\left(\frac{x}{2}+\frac{\pi}{4}\right)\right|+c
$$

ex : $\displaystyle\int\frac{dx}{\sin x}$, $u=\cos x$, $du=-\sin x&#92;&#44;dx$

$$
\int\frac{dx}{\sin x} = -\int\frac{du}{1-u^2} = -\frac{1}{2}\ln\left|\frac{1+u}{1-u}\right|+c = \frac{1}{2}\ln\left|\frac{1-\cos x}{1+\cos x}\right|+c = \ln\left|\tan\frac{x}{2}\right|+c
$$

- ex : $\displaystyle\int\frac{dx}{2\cos x}$

</div>

#### 3°) Fraction en sh et ch, rationnelle

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Règle</span>

On remplace (sh → sin, ch → cos) et on cherche le changement de variable avec la règle du 2°).

Si on trouve un changement : $u=\cos x \to u=ch&#92;&#44;x$ ; $u=\sin x \to u=sh&#92;&#44;x$ ; $u=\tan x \to u=th&#92;&#44;x$ ; $u=\tan\frac{x}{2} \to u=th\frac{x}{2}$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemples</span>

ex : $\displaystyle\int\frac{dx}{ch&#92;&#44;x}$, $u=sh&#92;&#44;x$, $du=ch&#92;&#44;x&#92;&#44;dx$ :

$$
P = \int\frac{du}{1+u^2} = \operatorname{Arctan}u+c = \operatorname{Arctan}(sh\,x)+c
$$

ex : $\displaystyle\int\frac{dx}{sh&#92;&#44;x}$, $u=ch&#92;&#44;x$, $du=sh&#92;&#44;x&#92;&#44;dx$ :

$$
\int\frac{du}{u^2-1} = -\frac{1}{2}\ln\left|\frac{1+u}{1-u}\right|+c = \frac{1}{2}\ln\left(\frac{1-ch\,x}{1+ch\,x}\right)+c = \ln\left|th\frac{x}{2}\right|+c
$$

</div>

#### 4°) Fraction du type $F(x,\sqrt[n]{\frac{ax+b}{cx+d}})$ avec $ad-bc\neq 0$

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple de forme</span>

ex : $f(x)=\frac{1}{x}\sqrt{\frac{x+1}{x-1}}$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Règle</span>

On fait le changement $y=\sqrt[n]{\frac{ax+b}{cx+d}}$ :

$$
y=\sqrt[n]{\frac{ax+b}{cx+d}} \iff \begin{cases} y^n=\frac{ax+b}{cx+d} \\ y\ge 0 \end{cases} \ (n\ pair)
$$

$$
y=\sqrt{\frac{ax+b}{cx+d}} \iff y^2=\frac{ax+b}{cx+d} \iff x=\frac{b-dy^n}{cy^n-a}
$$

$$
dx = \frac{ad-bc}{(cy^n-a)^2}\,n\,y^{n-1}\,dy \quad (n=2)
$$

On retombe sur le calcul d'une primitive d'une fraction rationnelle.

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

$$
\int x\sqrt{\frac{x+1}{x-1}}\,dx \quad ; \quad I=]-\infty,-1[\cup]1,+\infty[\,,\ I_1=]1,+\infty[\,,\ I_2=]-\infty,-1[
$$

$$
y=\sqrt{\frac{x+1}{x-1}} \iff x=\frac{y^2+1}{y^2-1},\ y\ge 0 \qquad dx=\frac{-4y}{(y^2-1)^2}\,dy
$$

$$
P = \int\frac{y^2+1}{y^2-1}\cdot y\cdot\frac{-4y\,dy}{(y^2-1)^2} = -4\int\frac{y^2(y^2+1)}{(y^2-1)^3}\,dy
$$

</div>

#### 5°) Fraction du type $F(x,\sqrt{ax^2+bx+c})$, $a>0$ ($bc\neq 0$)

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Mise en forme</span>

$$
ax^2+bx+c = a\left[\left(x+\frac{b}{2a}\right)^2+\frac{4ac-b^2}{4a^2}\right]
$$

- 1er cas $a>0$, $\Delta<0$ : $u=x+\frac{b}{2a}$, $y=\sqrt{ax^2+bx+c}=\sqrt{a}\sqrt{u^2+\delta^2}$ en posant $\delta=\frac{\sqrt{4ac-b^2}}{2a}$ ; on fait le changement $u=\delta&#92;&#44;sh&#92;&#44;t$, $du=\delta&#92;&#44;ch&#92;&#44;t&#92;&#44;dt$ → on arrive à une fraction en sh et ch
- 2ème cas $\Delta>0$ : on pose $\delta=\frac{\sqrt{b^2-4ac}}{2a}$, $y=\sqrt{a(u^2-\delta^2)}$ ; on fait le changement $u=\delta&#92;&#44;ch&#92;&#44;t$ ($u\ge\delta$, $\epsilon\in&#92;&#123;-1,1&#92;&#125;$ suivant l'intervalle)
- 3ème cas $a<0$ et $\Delta>0$ : $y=\sqrt{-a(\delta^2-u^2)}$ avec $\delta=\frac{\sqrt{b^2-4ac}}{2a}$ ; on fait le changement $u=\delta\sin t$ ($t\in]-\frac{\pi}{2},\frac{\pi}{2}[$) ; on retombe sur une fraction rationnelle

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple : racine de trinôme</span>

$$
\int\frac{x^2}{\sqrt{1-x+x^2}}\,dx \quad \text{sur } \mathbb{R}
$$

$$
P=\int\frac{x^2}{\sqrt{(x-\frac{1}{2})^2+\frac{3}{4}}}\,dx,\quad u=x-\frac{1}{2},\ x=u+\frac{1}{2}
$$

$$
P=\int\frac{(u+\frac{1}{2})^2}{\sqrt{u^2+\frac{3}{4}}}\,du,\quad u=\frac{\sqrt{3}}{2}sh\,t,\ du=\frac{\sqrt{3}}{2}ch\,t\,dt
$$

$$
P=\int\frac{(\frac{\sqrt{3}}{2}sh\,t+\frac{1}{2})^2}{\frac{\sqrt{3}}{2}ch\,t}\cdot\frac{\sqrt{3}}{2}ch\,t\,dt
$$

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple : poursuite du calcul précédent</span>

$$
P=-4\int\frac{y^4+y^2}{(y^2-1)^3}\,dy
$$

$$
\frac{y^4+y^2}{y^2-1}=\frac{y^4+y^2}{(y-1)^3(y+1)^3},\quad Y=y-1
$$

<span class="trnote" data-type="inferé" data-page="007">
$$
y^4+y^2=(Y+1)^4+(Y+1)^2=Y^4+4Y^3+7Y^2+6Y+2
$$
</span>

$$
(y+1)^3=(Y+2)^3=Y^3+6Y^2+12Y+8
$$

<span class="trnote" data-type="inferé" data-page="007">
$$
Q=\frac{y^4+y^2}{(y-1)^3(y+1)^3}=\frac{Y^4+4Y^3+7Y^2+6Y+2}{Y^3(Y^3+6Y^2+12Y+8)}\quad\text{(décomposition suivant les puissances croissantes)}
$$
</span>

<span class="trnote" data-type="corrigé" data-page="007" data-note="dernier terme de la décomposition en éléments simples : -1/(8(y+1)) et non -3/(8(y+1)) — confirmé par le scan 007, par la parité de Q et par la primitive ∫A qui suit (-1/8 ln|y+1|)">
$$
A=\frac{1}{4(y-1)^3}+\frac{3}{8(y-1)^2}+\frac{1}{8(y-1)}-\frac{1}{4(y+1)^3}+\frac{3}{8(y+1)^2}-\frac{1}{8(y+1)}
$$
</span>

<span class="trnote" data-type="inferé" data-page="007">
$$
\int A=-\frac{1}{8(y-1)^2}-\frac{3}{8(y-1)}+\frac{1}{8}\ln|y-1|+\frac{1}{8(y+1)^2}-\frac{3}{8(y+1)}-\frac{1}{8}\ln|y+1|
$$
</span>

</div>

### IV. Primitive de $e^{\alpha x}P$

#### 1) $P\in\mathbb{R}[X]$

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Technique</span>

On cherche une primitive de $e^{\alpha x}P$ sous la forme $e^{\alpha x}Q$ avec $\deg Q=\deg P$.

D'où $Q$ tel que $(e^{\alpha x}Q(x))'=e^{\alpha x}P(x)$, càd $e^{\alpha x}(\alpha Q(x)+Q'(x))=e^{\alpha x}P(x)$,

càd $P=\sum&#95;{k=0}^n a_kX^k$, $Q=\sum&#95;{k=0}^n b_kX^k$, $Q'=\sum&#95;{k=0}^{n-1}kb_kX^{k-1}=\sum&#95;{k=0}^n(k+1)b&#95;{k+1}X^k$ :

$$
\alpha Q+Q'=P \iff \sum_{k=0}^n(\alpha b_k+(k+1)b_{k+1})X^k+\alpha b_n=\sum_{k=0}^n a_kX^k
$$

$$
\iff \begin{cases} \alpha b_n=a_n \\ \alpha b_{n-1}+nb_n=a_{n-1} \\ \vdots \\ \alpha b_0+b_1=a_0 \end{cases}
$$

admet une unique solution si $\alpha\neq 0$.

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple</span>

$$
\int e^{3x}(x^3+x+1)\,dx = \ldots
$$

</div>

#### 2°) $P$ polynôme en sin ou cos

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Méthode</span>

On se ramène à $\int e^{\alpha x}\cos\beta x$ ou $\int e^{\alpha x}\sin\beta x$ :

$$
\int e^{(\alpha+i\beta)x}=\frac{e^{(\alpha+i\beta)x}}{\alpha+i\beta}
$$

$$
\int e^{\alpha x}\cos\beta x = Re\left(\frac{1}{\alpha+i\beta}e^{(\alpha+i\beta)x}\right)
$$

$$
\int e^{\alpha x}\sin\beta x = Im\left(\frac{1}{\alpha+i\beta}e^{(\alpha+i\beta)x}\right)
$$

</div>

## Feuille d'exercices n°22 — Calculs de primitives

<ol class="enonces">

<li>Calculer les primitives suivantes après en avoir précisé le domaine de définition :
<ol type="a">
<li>$\int x\sqrt{x^2+1}&#92;&#44;dx$</li>
<li>$\int \sin^5 x\cos^3 x&#92;&#44;dx$</li>
<li>$\int \frac{dx}{x^3+1}$</li>
<li>$\int \frac{x^4}{(x+1)^2(x^2+1)}&#92;&#44;dx$</li>
<li>$\int \frac{dx}{\cos x\sin^2 x}$</li>
<li>$\int \frac{dx}{\operatorname{ch}x-\operatorname{ch}a}$</li>
<li>$\int \frac{dx}{ch^3x+sh^3x}$</li>
<li>$\int \frac{\sin x}{1+\sin x}&#92;&#44;dx$</li>
<li>$\int \frac{\sqrt{x+1}&#92;&#44;dx}{\sqrt{x^2-3x+2}}$</li>
<li>$\int \frac{dx}{(x-1)\sqrt{x^2+2x-3}}$</li>
<li>$\int \frac{x^6&#92;&#44;dx}{\sqrt{x^2+1}}$</li>
<li>$\int \frac{dx}{\sqrt{1+x^2}-\sqrt{x^2-1}}$</li>
<li>$\int (x^2-x+1)\cos x&#92;&#44;dx$</li>
<li>$\int \frac{\tan x&#92;&#44;dx}{\sqrt{2+\tan^2 x}}$</li>
<li>$\int x&#92;&#44;sh&#92;&#44;x\cos x&#92;&#44;dx$</li>
<li>$\int \frac{dx}{\sqrt[3]{1-x^3}}$</li>
</ol>
</li>

<li>Calculer
<ol type="a">
<li>$\int_0^1 \frac{\ln(1+th^2x)}{ch^2x}&#92;&#44;dx$</li>
<li>$\int_0^{2\pi} \frac{dx}{1+\cos x\cos\alpha}$</li>
</ol>
</li>

<li>Calculer $I=\int_0^{\pi/2}\frac{\cos x}{\sqrt{1+\sin x\cos x}}&#92;&#44;dx$ et $J=\int_0^{\pi/2}\frac{\sin x}{\sqrt{1+\sin x\cos x}}&#92;&#44;dx$</li>

<li>Soit $I&#95;{p,q}(x)=\int_0^x t^p(1-t)^q&#92;&#44;dt$ pour $0<x<1$ et $p>1$.
<ol type="a">
<li>Déterminer $a$, $b$, $c$ pour que : $\forall x\in]0,1[$, $aI&#95;{p,q}(x)+bI&#95;{p-1,q-1}(x)=x^p(1-x)^q(cx-q)$</li>
<li>En déduire : $\int_0^x \sqrt[3]{\frac{t^5}{(1-t)^{11}}}&#92;&#44;dt$</li>
</ol>
</li>

<li>Soit $P$ le polynôme de $\mathbb{C}[X]$ : $P(z)=\sum&#95;{k=0}^n a_kz^k$, $M(r)=\sup&#95;{\theta\in[0,2\pi]}&#124;P(re^{i\theta})&#124;$
<ol type="a">
<li>Justifier l'existence de $M(r)$.</li>
<li>Calculer $I_k=\frac{1}{2\pi}\int_0^{2\pi}P(re^{i\theta})r^{-k}e^{-ik\theta}&#92;&#44;d\theta$ pour $0\le k\le n$</li>
<li>En déduire $&#124;a_k&#124;\le\frac{M(r)}{r^k}$ et que l'on a égalité si et seulement si $P(z)=a_kz^k$</li>
</ol>
</li>

</ol>

<div class="trnote-bloc" data-type="illisible" data-page="010" data-note="page 010 illisible ou quasi vierge (transparence du verso) — non transcrite"></div>

## Intégrale de Riemann

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Somme de Darboux</span>

Si $f$ bornée sur $[a,b]$ :

$$
\sigma(\sigma)=\sum_{i=0}^{n-1}(x_{i+1}-x_i)m_i \quad;\quad m_i:=\inf_{[x_i,x_{i+1}]}f
$$

$$
S(\sigma)=\sum_{i=0}^{n-1}(x_{i+1}-x_i)M_i \quad;\quad M_i:=\sup_{[x_i,x_{i+1}]}f
$$

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Intégrable au sens de Riemann</span>

- si $f$ bornée sur $[a,b]$
- $I=\lim&#95;{\sigma\in\Sigma&#95;{[a,b]}}\sigma(\sigma)=\lim&#95;{\sigma\in\Sigma&#95;{[a,b]}}S(\sigma)$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Propriétés</span>

Déjà si $f$ est intégrable sur $[a,b]$ et $f$ bornée sur $[c,d]$ alors $f$ est intégrable.

- si $f$ est intégrable sur $[x_i,x&#95;{i+1}]$ alors $f$ est intégrable sur leur réunion : $[x_0,x_n]$
- les fonctions en escalier sont intégrables sur $[a,b]$
- les fonctions continues sont intégrables sur $[a,b]$
- les fonctions continues par morceaux sont intégrables sur $[a,b]$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Formule de Taylor</span>

$$
f(b)-\sum_{i=0}^n\frac{(b-a)^i}{i!}f^{(i)}(a)=\int_a^b\frac{(b-t)^n}{n!}f^{(n+1)}(t)\,dt \quad;\quad \forall f\in C^{n+1}
$$

$$
f(b)-\sum_{i=0}^n\frac{(b-a)^i}{i!}f^{(i)}(a)\le\frac{(b-a)^{n+1}}{(n+1)!}\sup_{[a,b]}|f^{(n+1)}| \quad;\quad \forall f\in C^{n+1}
$$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Technique d'intégration</span>

Intégration par partie : — tout particulièrement : produit de fonction rationnelle avec une fonction réciproque hyperbolique ou trigonométrique.

</div>

<div class="trnote-bloc" data-type="illisible" data-page="012" data-note="page 012 illisible ou quasi vierge (transparence du verso) — non transcrite"></div>

---
layout: chapitre
title: "Connexité"
numero: 15
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Spé"
niveau_slug: "math-spe"
partie: "Analyse"
source: "Math/Math Spé/Analyse/15 Connexité"
pages: 17
---


## I. Déf et prop générales


<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (partition)</span>

$A$ eon : on appelle **partition** de $A$ la donnée d'une famille de parties de $A$, $(A_i)&#95;{i\in I}$, vérifiant :

1) $\forall i\in I$, $A_i \neq \emptyset$
2) $\forall (i,j)\in I^2$, $A_i \cap A_j = \emptyset$ (si $i \neq j$)
3) $\bigcup&#95;{i\in I} A_i = A$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

E eon, $A \subset E$ : alors les 3 assertions suivantes sont équivalentes :

i) il existe une partie $F \subset A$, $F \neq \emptyset$, $F \neq A$ (« partie propre de $A$ »)

hyp : $F$ est ouverte et fermée dans $A$

ii) il existe une partition de $A$ en 2 ouverts de $A$

iii) il existe une partition de $A$ en 2 fermés de $A$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) ⇒ 2) $F \neq \emptyset$ ; $F$ ouvert et fermé dans $A$

$F$ fermé ⇒ $\complement_A F$ ouvert de $A$

$\complement_A F \neq A$ car $F \neq \emptyset$

$A = F \cup \complement_A F$ ; $\complement_A F \neq \emptyset$ car $F \neq A$

2) ⇒ 3) $(O_i)&#95;{i\in &#92;&#123;0,2&#92;&#125;}$ partition de $A$ en ouverts de $A$

$A = O_0 \cup O_2$ ; $O_0 \cap O_2 = \emptyset$ ; $O_0 \neq \emptyset$ ; $O_2 \neq \emptyset$ ⇒ $O_0 = \complement_A O_2$

$O_i$ ouvert ⇒ $\complement_A O_i$ fermé

donc $A = \bigcup&#95;{i\in &#92;&#123;0,2&#92;&#125;} O_i$ avec chaque $O_i$ ouvert et fermé de $A$

3) ⇒ 1) $A = F \cup \complement_A F$ ; $\complement_A F$ ouvert de $A$

$F \neq \emptyset$ d'où $F \neq A$ ; $F \cap \complement_A F = \emptyset$

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (connexe / non connexe)</span>

$A \subset E$ eon : on dit que $A$ est **non connexe** de $E$ si $A$ vérifie l'une des 3 assertions de la propriété.

$A$ est **connexe** si $A$ n'est pas non connexe.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$A$ connexe signifie que les seules parties de $A$ ouvertes et fermées de $A$ sont $\emptyset$ et $A$ ; il n'existe pas de partition de $A$ en ouverts ou en fermés de $A$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition générale</span>

$E$ espace topologique : on dit que $E$ est **connexe** si les seules parties ouvertes et fermées de $E$ sont $\emptyset$ et $E$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

$\mathbb{Q}$ partie non connexe de $\mathbb{R}$ :

$V_1 = \mathbb{Q} \cap ]-\infty&#92;&#44; a[$ ; $V_2 = \mathbb{Q} \cap ]a&#92;&#44; +\infty[$ ($a \in \mathbb{R}\setminus\mathbb{Q}$)

2 ouverts non vides de $\mathbb{R}$ ; $(V_1, V_2)$ partition de $\mathbb{Q}$

</div>

## II. Thm de caractérisation de la connexité


<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

E eon, $A \subset E$ alors : $A$ connexe de $E$ ssi toute application continue de $A$ dans $&#92;&#123;0,1&#92;&#125;$ est constante.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Digression</span>

$&#92;&#123;0,1&#92;&#125;$ est muni de la distance induite par $\mathbb{R}$.

$E \neq \emptyset$ (ensemble) alors $d : E\times E \to \mathbb{R}&#95;+$, $(x,y) \mapsto d(x,y) = 1$ si $x \neq y$, $0$ si $x = y$, est une distance sur $E$ (distance discrète sur $E$)

1) $d(x,y) \leq d(x,z) + d(z,y)$

alors tout $&#92;&#123;a&#92;&#125;$ est ouvert et fermé de $E$

$\rho = 1$ : $B(a&#92;&#44;1) = &#92;&#123;x \mid d(a,x) < 1&#92;&#125; = &#92;&#123;a&#92;&#125;$

$A = \bigcup&#95;{a\in A} B(a&#92;&#44;1) = \bigcup&#95;{a\in A} &#92;&#123;a&#92;&#125;$ ; $\mathcal{P}(E)$ topologie discrète sur $E$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration du théorème</span>

**CN** : supposons (contre-exemple) $A$ connexe, $\exists f : A \to &#92;&#123;0,1&#92;&#125;$ continue et non constante

alors $\exists x_0 \in A$ tq $f(x_0) = 0$ ; $x_1 \in A$ tq $f(x_1) = 1$

$f&#95;{-1}(&#92;&#123;0&#92;&#125;) \neq \emptyset$ car $x_0 \in f&#95;{-1}(&#92;&#123;0&#92;&#125;)$ ; $F = f&#95;{-1}(&#92;&#123;0&#92;&#125;)$ ouvert et fermé de $A$

$f&#95;{-1}(&#92;&#123;1&#92;&#125;) \neq \emptyset$

$f&#95;{-1}(&#92;&#123;0&#92;&#125;) \cap f&#95;{-1}(&#92;&#123;1&#92;&#125;) = \emptyset$

$A = f&#95;{-1}(&#92;&#123;0&#92;&#125;) \cup f&#95;{-1}(&#92;&#123;1&#92;&#125;)$

**CS** : supposons $A$ non connexe

mq $\exists f \in \mathcal{E}(A;&#92;&#123;0,1&#92;&#125;)$ non constante

$A = U \cup V$ ; $(U,V)$ partition de $A$ en ouverts de $A$

$f : A \to &#92;&#123;0,1&#92;&#125;$ : $x \mapsto f(x) = 0$ si $x \in U$, $1$ si $x \in V$ ; $f$ non constante

(ou à) 4 ouverts de $&#92;&#123;0,1&#92;&#125;$ : $\emptyset$, $&#92;&#123;0&#92;&#125;$, $&#92;&#123;1&#92;&#125;$, $&#92;&#123;0,1&#92;&#125;$

$f&#95;{-1}(\emptyset) = \emptyset$ ; $f&#95;{-1}(&#92;&#123;0&#92;&#125;) = U$ ; $f&#95;{-1}(&#92;&#123;1&#92;&#125;) = V$ ; $f&#95;{-1}(&#92;&#123;0,1&#92;&#125;) = A$ → ok

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

connexité d'un seul tenant : $D = D_1 \cup D_2$ (deux morceaux disjoints) est non connexe ; un ensemble « d'un seul tenant » est connexe.

</div>

## III. Prop de connexité


<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème « image connexe »</span>

E eon, F eon, $A \subset E$, $f : A \to F$ continue.

Si $B$ est une partie connexe de $A$, alors $f(B)$ est connexe de $F$.

i.e. l'image continue d'un connexe est un connexe.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

mq : $\varphi$ application continue de $B \to &#92;&#123;0,1&#92;&#125;$ est constante

$f&#95;{&#124;B} : B \to f(B)$ continue

$\varphi : B \to f(B) \to &#92;&#123;0,1&#92;&#125;$ ; $\varphi\circ f$ continue du connexe $B$ dans $&#92;&#123;0,1&#92;&#125;$

Donc $\varphi = \varphi\circ f$ constante

Soit $b \in f(B)$, alors $\exists a \in B$ tq $b = f(a)$ ; <span class="trnote" data-type="corrigé" data-page="002" data-note="scan 002recto : « φ(b) = φ(f(a)) = φ∘f(a) = φ(f(a)) cste »">$\varphi(b) = \varphi(f(a)) = \varphi\circ f(a) = \varphi(f(a))$</span> constante

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Conséquence 1</span>

$f : A \subset E \to F$ continue, $A$ connexe ⇒ $f(A)$ connexe de $F$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Conséquence 2</span>

E et F eon, $A \subset E$, $B \subset F$, $A$ et $B$ homéomorphes ($A \simeq B$) alors $A$ connexe de $E$ ssi $B$ connexe de $F$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$A \stackrel{f}{\simeq} B$ homéo ; $f(A) = B$

$A$ connexe ⇒ $f(A)$ connexe

$B$ connexe ⇒ $A = f&#95;{-1}(B)$ connexe car $f&#95;{-1}$ continue

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

E eon, $A \subset E$ : $A$ connexe ssi pour toute partie $B \subset E$ telle que $A \subset B \subset \bar{A}$, $B$ est connexe de $E$.

En particulier ($A$ connexe ⇒ $\bar{A}$ connexe)

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $\varphi : B \to &#92;&#123;0,1&#92;&#125;$ alors $\varphi&#95;{&#124;A}$ continue

$\varphi&#95;{&#124;A} = $ cste $\in &#92;&#123;0,1&#92;&#125;$

Prenons $b \in B$ alors $b \in \bar{A}$ ; $\exists (x_n) \in A^{\mathbb{N}}$ tq $x_n \to b$

$\varphi(x_n) = c$ + continuité ⇒ $\lim \varphi(x_n) = \varphi(b) = c$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

E eon, $(A_i)&#95;{i\in I}$ famille de parties connexes de $E$. On suppose $\exists i_0 \in I$ tel que $\forall i \in I$, $A_i \cap A&#95;{i_0} \neq \emptyset$ alors $\bigcup&#95;{i\in I} A_i$ est connexe.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\varphi : \bigcup&#95;{i\in I} A_i \to &#92;&#123;0,1&#92;&#125;$ ; mq $\varphi = $ cste

$\forall i \in I$, $\varphi&#95;{&#124;A_i} = c_i \in &#92;&#123;0,1&#92;&#125;$

$\varphi&#95;{&#124;A&#95;{i_0}} = c&#95;{i_0}$

$\varphi&#95;{&#124;A_i} = c&#95;{i_0}$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite)</span>

Prenons $i \in I$ ; fixons $a_i \in A_i \cap A&#95;{i_0}$ (pour tout $i \in I$) ; alors $\varphi(a_i) = c_i$ et $\varphi(a_i) = c&#95;{i_0}$ donc $c_i = c&#95;{i_0}$

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (produit)</span>

$E_1, E_2$ eon ; $A_1 \subset E_1$, $A_2 \subset E_2$ ; alors $A_1 \times A_2$ connexe ssi $\forall i \in &#92;&#123;1,2&#92;&#125;$, $A_i$ connexe.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

**CN** : $p_i : A_1\times A_2 \to E_i$ (projection) continue, $(x,y) \mapsto x$

$\forall i \in &#92;&#123;1,2&#92;&#125;$, $p_i(A_1\times A_2) = A_i$ donc $A_i$ connexe

**CS** : mq $\varphi : A_1\times A_2 \to &#92;&#123;0,1&#92;&#125;$ est constante

$\varphi(a_1,a_2) = \varphi(b_1,b_2)$ continue

$\varphi_1 : x \mapsto \varphi(x, a_2)$ ; $\varphi_2 : x \mapsto \varphi(b_1, x)$

$\varphi(a_1,a_2) = \varphi(b_1,a_2)$

$\varphi(b_1,a_2) = \varphi(b_1,b_2)$

$\varphi(a_1,a_2) = \varphi(b_1,a_2) = \varphi(b_1,b_2)$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire</span>

$(E_i)&#95;{i\in I}$ eon, $\forall i$, $A_i \subset E_i$ ; alors $\prod&#95;{i\in I} A_i$ connexe ssi $\forall i \in I$, $A_i$ connexe.

</div>

## IV. Parties connexes de R


<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

Les parties connexes de $\mathbb{R}$ sont les intervalles de $\mathbb{R}$ ($\emptyset$ connexe).

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$A$ connexe ⇒ $A$ intervalle

rappel : $A$ intervalle de $\mathbb{R}$ ⇔ $\forall (a,b) \in A^2$, $a < b \Rightarrow [a,b] \subset A$

1) $A$ connexe ⇒ $A$ intervalle

supposons $A$ non intervalle

alors $\exists a \in A$, $\exists b \in A$, $\exists c \in [a,b]$ tq $c \notin A$

$A_0 = A \cap ]-\infty&#92;&#44; c[$ ; $A_1 = A \cap ]c&#92;&#44; +\infty[$

$A_0 \neq \emptyset$ (car $a \in A_0$) ; $A_1 \neq \emptyset$ (car $b \in A_1$)

$A_0 \cap A_1 = \emptyset$ ; $A_0 \cup A_1 = A$

$(A_0, A_1)$ est une partition de $A$ en 2 ouverts de $A$

2) ($A$ intervalle) ⇒ $A$ connexe

lemme : $I$ intervalle de $\mathbb{R}$ (non $\emptyset$), $A, B$ fermés non vides de $I$, $A \cup B = I$ ; alors $A \cap B \neq \emptyset$

On suppose $\exists a \in A$ et $b \in B$ tq $a < b$

alors 1) $A' = A \cap [a,b] \neq \emptyset$ ; $B' = B \cap [a,b] \neq \emptyset$

2) $A'$ et $B'$ sont fermés de $\mathbb{R}$ et <span class="trnote" data-type="corrigé" data-page="002" data-note="scan 002verso : « A′ et B′ sont 2 fermés de R et A′∪B′ = [a,b] »">$A' \cup B' = [a,b]$</span>

$a = \sup A' \in A'$ et $b \in B'$

**dem** : 1) $\exists X$ fermé de $\mathbb{R}$ tq $A = X \cap I$ ; $\exists Y$ fermé de $\mathbb{R}$ tq $B = Y \cap I$

$A' = X \cap I \cap [a,b] = X \cap [a,b]$

$A' \cup B' = X \cap [a,b] \cup Y \cap [a,b] = (X \cup Y) \cap [a,b] = I \cap [a,b] = [a,b]$

3) $A' \subset [a,b]$ ...

Comme $A'$ fermé, alors $a = \sup A' \in A'$ ! ; $a \in A' \subset A$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite)</span>

On a $a \leq b$ <span class="trnote" data-type="inferé" data-page="003">; si $a = b$ c'est ok ; sinon $a < b$</span>

Prenons $x \in [a,b]$ ; montrons que $x \in B'$

Comme $x \in [a,b] = A' \cup B'$ et $x \notin A'$ <span class="trnote" data-type="inferé" data-page="003">(car $x > a = \sup A'$)</span>, on a $x \in B'$

donc $[a,b] \subset B'$ ; d'où $a \in A' \cap B'$ donc $A' \cap B' \neq \emptyset$

démontrons alors que ($A$ intervalle) ⇒ $A$ connexe

supposons par l'absurde que $A$ non connexe

$\exists U, V$ partition de $A$ en 2 ouverts de $A$ ; $U \cup V = A$ ; alors on permute $U$ et $V$

on applique le lemme : $A$ intervalle ; $U, V$ fermés non vides de $A$ avec $U \cup V = A$ disjoints

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire (Darboux)</span>

$I$ intervalle de $\mathbb{R}$ ; $f \in \mathcal{C}(I&#92;&#44;\mathbb{R})$ alors $f(I)$ est un intervalle de $\mathbb{R}$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Comme $I$ est connexe, $f(I)$ connexe de $\mathbb{R}$ donc intervalle.

</div>

## V. Quelques exemples et exercices de connexité


<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple (1)</span>

mq $GL_n(\mathbb{R})$ non connexe

$\varphi : GL_n(\mathbb{R}) \to \mathbb{R}$, $A \mapsto \det A$ ; $\varphi$ continue

$\forall \lambda \in \mathbb{R}&#42;&#95;+$, $\exists A&#95;\lambda = \mathrm{diag}(\lambda, 1, \ldots, 1)$ tq $\varphi(A&#95;\lambda) = \lambda$

$\varphi(GL_n(\mathbb{R})) = \mathbb{R}&#42;$ ; $\mathbb{R}&#42;$ non intervalle donc $GL_n(\mathbb{R})$ non connexe

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple (2)</span>

$\mathcal{C} = &#92;&#123;z \mid &#124;z&#124; = 1&#92;&#125;$ connexe de $\mathbb{C}$

$\varphi : \mathbb{R} \to \mathbb{C}$, $t \mapsto e^{it}$ ; $\mathcal{C} = \varphi(\mathbb{R})$ image continue d'un connexe

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exercice (3)</span>

E eon, $A \subset E$ ; $A$ vérifie « toute application de $A$ dans $A$ a au moins un point fixe » ⇒ $A$ connexe

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exercice (4)</span>

E eon, $A \neq \emptyset$, $A \subset E$ ; $A$ <span class="trnote" data-type="inferé" data-page="003">connexe, </span>fini ou dénombrable ⇒ $A$ singleton

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exercice (5)</span>

supposons $A$ non connexe, alors $\exists U, V$ 2 ouverts de $A$ ; $(U,V)$ partition de $A$

<span class="trnote" data-type="corrigé" data-page="003" data-note="scan 003recto : « ∃u∈U, ∃v∈V ; φ : A→A, x↦ φ(x) = u si x∈V, v si x∈U »">Soit $u \in U$, $v \in V$ ; $\varphi : A \to A$ : $x \mapsto \varphi(x) = u$ si $x \in V$, $v$ si $x \in U$</span>

<span class="trnote" data-type="corrigé" data-page="003" data-note="scan 003recto : « φ⁻¹({u}) = V ouvert de A »">$\varphi&#95;{-1}(&#92;&#123;u&#92;&#125;) = V$</span> ouvert de $A$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite de l'exercice (5))</span>

$\varphi&#95;{-1}(\emptyset) = \emptyset$ ; $\varphi&#95;{-1}(&#92;&#123;0&#92;&#125;) = U$ ; $\varphi&#95;{-1}(&#92;&#123;1&#92;&#125;) = V$ ; $\varphi&#95;{-1}(&#92;&#123;0,1&#92;&#125;) = A$ } ok

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Résolution de l'exercice (4)</span>

$\exists a \in A$ ; $\varphi : A \to \mathbb{R}$ continue, $x \mapsto &#92;&#124;x-a&#92;&#124;$

$\varphi(A)$ = connexe de $\mathbb{R}$ = intervalle de $\mathbb{R} \neq \emptyset$

et un intervalle non vide non réduit à 1 point est équipotent de $\mathbb{R}$

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exercice (5) — application</span>

$f \in \mathcal{C}([0,1])$ tq tout point est un minimum relatif ⇒ $f = $ cte

On dit que $z$ est un minimum relatif de $f$ si $\exists V \in \mathcal{V}(z)$ tq $\forall x \in V$, $f(x) \geq f(z)$

Prenons $x_0 \in [0,1]$ ; posons $F&#95;{x_0} = &#92;&#123;x \in [0,1] \mid f(x) \leq f(x_0)&#92;&#125;$

$F&#95;{x_0} = f&#95;{-1}(]-\infty&#92;&#44; f(x_0)])$ fermé de $\mathbb{R}$ ; $V \subset F&#95;{x_0}$

Prenons $z \in F&#95;{x_0}$ <span class="trnote" data-type="inferé" data-page="003">; comme $z$ est un min relatif de $f$</span> : $\exists V \in \mathcal{V}(z)$ tq $\forall x \in V$, $f(x) \geq f(z)$ et $f(x) \leq f(z)$

$\forall x \in [0,1]$, $x \in F&#95;{x_0}$ ; $F&#95;{x_0} = [0,1]$

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exercice (6)</span>

E eon <span class="trnote" data-type="inferé" data-page="003">de dimension $\geq 2$, </span>$\rho > 0$ : $S(0&#92;&#44;\rho) = &#92;&#123;x \mid &#92;&#124;x&#92;&#124; = \rho&#92;&#125;$ connexe

</div>

## VI. Connexité par arcs


<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (chemin)</span>

E eon, $A \subset E$ : on appelle **chemin** dans $A$ toute application continue $\varphi : [a,b] \to A$ ($a < b$) ; $(a,b) \in \mathbb{R}^2$.

$\varphi(a)$ = origine du chemin ; $\varphi(b)$ = extrémité du chemin

support du chemin : $\gamma = \varphi([a,b])$ ; lorsqu'un $c \in \gamma$, on dit que le chemin passe par $c$

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (connexe par arcs)</span>

$A \subset E$ est **connexe par arcs** (cpa) si 2 points quelconques peuvent être joints par un chemin de $A$ (i.e. $\forall (a,b) \in A^2$, $\exists \varphi : [a,b] \to A$ tq $\varphi(a) = a$, $\varphi(b) = b$)

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Rappel (de [0,1])</span>

tout chemin $\varphi : [a,b] \to A$ peut être remplacé par un chemin de $[0,1] \to A$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Toute partie $A$ cpa est connexe.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $f : A \to &#92;&#123;0,1&#92;&#125;$ continue ; mq $f = $ cste

$f(a) = f(b)$ pour $(a,b) \in A^2$

Comme $A$ cpa, $\exists \varphi : [a,b] \to A$ continue tq $\varphi(a) = a$, $\varphi(b) = b$

$[a,b]$ connexe et $f\circ\varphi$ continue ⇒ $f\circ\varphi$ constante

$f\circ\varphi$ cste i.e. $f\circ\varphi(a) = f\circ\varphi(b)$ i.e. $f(a) = f(b)$

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (ligne polygonale)</span>

$A \subset E$ : on appelle **ligne polygonale** incluse dans $A$ toute réunion finie de segments où chaque segment est inclus dans $A$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Rappel</span>

$(a,b) \in E^2$, $A \subset E$ : $[a,b] = &#92;&#123;\lambda a + (1-\lambda)b \mid \lambda \in [0,1]&#92;&#125;$

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

On dit que ($A \subset E$, $(a,b) \in E^2$) $a$ et $b$ peuvent être joints par une **ligne polygonale** incluse dans $A$ s'il existe $n \geq 1$, $a_0 = a, \ldots, a_n = b$ tq $\forall k$, $[a_k, a&#95;{k+1}] \subset A$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

E eon, $A \neq \emptyset$, $A \subset E$, $A$ ouvert, connexe de $E$ ⇒ 2 points quelconques de $A$ peuvent être joints par une ligne polygonale incluse dans $A$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $a \in A$ ; notons $\Omega$ l'ensemble des points $x \in A$ qui peuvent être joints à $a$ par une ligne polygonale incluse dans $A$

i) $\Omega$ est ouvert de $A$ : soit $x \in \Omega$ ; comme $A$ ouvert, $\exists \rho > 0$ tq $B(x&#92;&#44;\rho) \subset A$ ; soit $y \in B(x&#92;&#44;\rho)$ alors en rajoutant le segment $[x,y]$ à la ligne polygonale joignant $a$ à $x$, on a une ligne polygonale de $a$ à $y$ incluse dans $A$ ; donc $\Omega$ est ouvert de $A$

ii) $\Omega$ est fermé dans $A$ : prenons un élément de $\overline{\Omega}$ ; soit $x \in A$ ... comme $A$ ouvert, $\exists \rho > 0$ tq $B(x&#92;&#44;\rho) \subset A$ ; $B(x&#92;&#44;\rho) \cap \Omega \neq \emptyset$ ; $\exists y \in B(x&#92;&#44;\rho) \cap \Omega$ ; $a$ et $y$ sont joints par une ligne polygonale, et $x$ et $y$ sont joints par le segment $[x,y]$ ; donc $x \in \Omega$ ; donc $\Omega = \overline{\Omega}$ ; donc $\Omega$ est fermé dans $A$

$\Omega \neq \emptyset$ ($a \in \Omega$) et $\Omega \subset A$ avec $A$ connexe, donc $\Omega = A$ car $A \neq \emptyset$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

E eon, $A \subset E$, $(a,b) \in A^2$ ; on suppose que $a$ et $b$ peuvent être joints par une ligne polygonale incluse dans $A$ ; alors il existe un chemin joignant $a$ et $b$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

construire $\varphi : [0,1] \to A$ tq $\varphi(0) = a$ ; $\varphi(1) = b$

On a $a_0 = a, \ldots, a_n = b$ ; $A \supset \bigcup&#95;{k=0}^{n-1} [a_k, a&#95;{k+1}]$

Or $[0,1] = \bigcup&#95;{k=0}^{n-1} [\frac{k}{n}&#92;&#44; \frac{k+1}{n}]$

Soit $\varphi&#95;k : [\frac{k}{n}&#92;&#44; \frac{k+1}{n}] \to [a_k, a&#95;{k+1}]$, $t \mapsto n(a&#95;{k+1}-a_k)t + a_k - k(a&#95;{k+1}-a_k)$

$\varphi&#95;k(\frac{k}{n}) = a_k$ ; $\varphi&#95;k(\frac{k+1}{n}) = a&#95;{k+1}$

$\varphi : [0,1] \to A$ ; $t \mapsto \varphi&#95;k(t)$ si $t \in [\frac{k}{n}&#92;&#44; \frac{k+1}{n}]$

$\varphi(0) = a_0$ ; $\varphi(1) = b$

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

E eon, $A \neq \emptyset$, $A$ ouvert alors $A$ connexe ⇔ $A$ cpa

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) CS toujours vrai

2) CN : $A$ connexe ⇒ $A$ cpa

Prenons $(a,b) \in A^2$ ; mq $\exists \varphi$ chemin de $A$ tq $\varphi(0) = a$, $\varphi(1) = b$

la propriété précédente assure qu'il suffit de trouver une ligne polygonale incluse dans $A$ joignant $a$ à $b$ ; connexe par arcs ⇒ connexe

</div>

## VII. Composantes connexes


<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

E eon, $A \subset E$, $x \in A$ : on appelle **composante connexe** de $x$ la plus grande partie connexe contenant $x$ et incluse dans $A$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

E eon, $A \subset E$, $x \in A$ : alors il existe une plus grande partie de $A$ contenant $x$ et connexe, notée $C(x)$, et $C(x)$ est fermée de $A$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$&#92;&#123;x&#92;&#125;$ partie connexe

Donc $\exists$ au moins une partie connexe contenant $x$ incluse dans $A$

$(A_i)&#95;{i\in I}$ : la famille des parties connexes $\subset A$ telles que $x \in A_i$

$\Omega = \bigcup&#95;{i\in I} A_i$ ; $\forall i$, $A_i \cap \Omega \supset &#92;&#123;x&#92;&#125;$ ; $\Omega$ partie connexe

$\Omega$ = plus grande partie connexe de $A$ contenant $x$

On a $\Omega \subset \overline{\Omega} \subset A$ ; $\Omega$ connexe, $x \in \Omega$ ⇒ $\overline{\Omega}$ connexe ; par maximalité $\overline{\Omega} = \Omega$

Donc $\Omega = C(x)$ est fermée de $A$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Définition et propriété</span>

E eon, $A \subset E$, $A \neq \emptyset$ ; $x \sim y \Leftrightarrow \exists U$ connexe contenant $x$ et $y$, $U \subset A$ (« est connexe à » $y$)

Cette relation est une relation d'équivalence sur $A$

Donc $A = \bigcup&#95;{x\in A} C(x)$ et $(x,y) \in A^2$ : $x \sim y \Leftrightarrow C(x) = C(y)$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

E eon, $A \subset E$, $x \in A$ alors $C(x) \ni x$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite)</span>

donc : $z \in C(x)$

Prenons $y \in Z$ alors $y \in \mathcal{U}$ connexe $\subset A$

Donc $u \in C(x)$ et $y \in C(x)$ ; $C(x) \ni y$

Soit $y \in C(x)$ alors $C(x)$ connexe contient $y$ d'où $y \in Z$

Donc $C(x) = Z$

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$A \subset E$ : on appelle **composante connexe** de $A$ toute partie connexe incluse dans $A$, et qui est la composante connexe d'un point de $A$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$A \subset E$ : $A$ connexe ⇔ $A$ n'a qu'une seule composante connexe.

</div>

## VIII. Synthèse — exemples — exercices


<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

E eon de dimension finie <span class="trnote" data-type="inferé" data-page="005">$\geq 2$, </span>$a \in E$ alors $E\setminus&#92;&#123;a&#92;&#125;$ cpa ⇒ connexe

$(u,v) \in (E\setminus&#92;&#123;a&#92;&#125;)^2$

1er cas : $a \notin [u,v]$ → $\varphi : [0,1] \to E\setminus&#92;&#123;a&#92;&#125;$, $\lambda \mapsto \lambda u + (1-\lambda)v$

2ème cas : $a \in [u,v]$, soit $w \notin [u,v]$ ; $(u,w,v)$ est une ligne polygonale de chemin, donc cpa

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Retour au n° (6)</span>

$\varphi : E\setminus&#92;&#123;0&#92;&#125; \to S(0&#92;&#44;1)$, $x \mapsto \frac{x}{&#92;&#124;x&#92;&#124;}$ ; $\varphi(E\setminus&#92;&#123;0&#92;&#125;) = S(0&#92;&#44;1)$ donc $S(0&#92;&#44;1)$ connexe

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple (image d'un cpa)</span>

E eon, $A$ cpa, $\varphi : A \to F$ continue alors $\varphi(A)$ cpa

$a_1 \in \varphi(A)$, $a_2 \in \varphi(A)$ : $a_1 = \varphi(a_1)$, $a_2 = \varphi(b_2)$

$\exists \psi : [0,1] \to A$ continue, $\psi(0) = a_1$, $\psi(1) = b_2$

Donc $\varphi\circ\psi$ continue de $[0,1]$ dans $\varphi(A)$, $(\varphi\circ\psi)(0) = a_1$, $(\varphi\circ\psi)(1) = a_2$

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple (produit)</span>

$(E_i)&#95;{i\in &#92;&#123;1,2&#92;&#125;}$ eon, $A_i \subset E_i$ alors $A_1\times A_2$ cpa ⇔ $A_1$, $A_2$ cpa

$(a_1,a_2), (b_1,b_2) \in A_1\times A_2$ ; $\exists \varphi_1, \varphi_2$ continues, $\varphi_1(0)=a_1$, $\varphi_1(1)=b_1$, $\varphi_2(0)=a_2$, $\varphi_2(1)=b_2$

Soit $\varphi : [0,1] \to A_1\times A_2$, $t \mapsto (\varphi_1(t), \varphi_2(t))$ continue ⇒ ok cpa

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

E eon de dimension $\geq 2$ ; $A = &#92;&#123;a_1,\ldots,a_n&#92;&#125;$ fini ; mq $\forall (u,v) \in (E\setminus A)^2$, $\exists$ chemin joignant $u$ à $v$

1) si $\forall i$, $a_i \notin [u,v]$ alors $[u,v]$ est une ligne polygonale

2) si $\exists i$, $a_i \in [u,v]$ : soit $t = \frac{1}{2}\min(&#124;a_i-u&#124;&#92;&#44; &#124;v-a_i&#124;)$ ; <span class="trnote" data-type="illisible" data-page="005">décaler le chemin en un point intermédiaire hors des $a_j$</span> ; $\rho = \frac{1}{2}\min&#95;{i\neq j}&#124;a_i-a_j&#124;$

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple (suite)</span>

<span class="trnote" data-type="illisible" data-page="005">de chaque disque $D(a_k&#92;&#44;\rho)$ il y a 1 seul élément de la famille ;</span> $\ell p_1 = (u, u_j; a_j; \ldots; v)$

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple ($GL_n(\mathbb{C})$ cpa)</span>

$A, B \in GL_n(\mathbb{C})$ ; cherchons un chemin de $A$ à $B$ dans $GL_n(\mathbb{C})$

Soit $f : z \mapsto \det(zA + (1-z)B)$, polynôme de degré $\leq n$

<span class="trnote" data-type="illisible" data-page="005">(coefficients $(a_0,\ldots,a_p)$ ; on choisit $\alpha \in ]a_0-a_p[$ qui n'est pas racine de $f$)</span>

$[0,1] \ni t \mapsto \varphi(t) \to GL_n(\mathbb{C})$, $t \mapsto \varphi(t)A + (1-\varphi(t))B$

$\varphi$ continue, $\varphi(0) = 0$, $\varphi(1) = 1$

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple (projecteurs de rang p)</span>

$\mathcal{Q} = &#92;&#123;P \in M_n(\mathbb{C})&#92;&#125;$ : ensemble des projections de rang $p$

$P = \mathrm{diag}(1,\ldots,1,0,\ldots,0)$ ; $P^2 = P$

$f : GL_n(\mathbb{C}) \to \mathcal{Q}$, <span class="trnote" data-type="inferé" data-page="005">$Q \mapsto QPQ&#95;{-1}$</span> continue

$f(GL_n(\mathbb{C})) = \mathcal{Q}$

Donc $\mathcal{Q}$ connexe (image continue d'un connexe)

</div>

### 1) L'espace peigne

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

$a_0 = (0,1)$, $b_0 = (0,0)$ ; $\forall k \geq 1$, $a_k = (\frac{1}{2k-1}&#92;&#44; 1)$ et $b_k = (\frac{1}{2k-1}&#92;&#44; 0)$

$\mathcal{S} = \bigcup&#95;{k\geq 0} [a_k&#92;&#44; b_k] \cup [b_0&#92;&#44; b_1]$ ; et $\forall k \geq 0$, $[a_k,b_k]$ sont les dents du peigne

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$\mathcal{S}$ est compact et connexe par arcs.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) $\mathcal{S}$ est <span class="trnote" data-type="inferé" data-page="006">compact</span> de $\mathbb{R}^2$ :

$\mathcal{S}$ est borné car $\mathcal{S} \subset [0,1]\times[0,1]$

tout segment $[a,b] \subset \mathbb{R}^2$ est compact, donc le segment $[b_0,b_1]$ est compact ; il suffit de montrer que $\bigcup&#95;{k\geq0}[a_k,b_k]$ est compact

on peut dire que $\bigcup&#95;{k\geq0}[a_k,b_k] = U\times[0,1]$ avec $U = &#92;&#123;0&#92;&#125; \cup &#92;&#123;\frac{1}{2k-1}&#92;&#125;&#95;{k\geq1}$ compact

donc $\bigcup&#95;{k\geq0}[a_k,b_k]$ est compact (produit de compacts) ; $\mathcal{S}$ est compact (réunion de 2 compacts)

2) $\mathcal{S}$ est connexe par arcs :

on admet provisoirement le théorème : soit $(A_i)&#95;{i\in I}$ une famille de parties de $E$, connexes par arcs ; on suppose $\exists i_0 \in I$ tq $\forall i \in I$, $A_i \cap A&#95;{i_0} \neq \emptyset$ ; alors la réunion $\bigcup&#95;{i\in I} A_i$ est connexe par arcs.

ici $A&#95;{i_0}$ = le segment $[b_0,b_1]$ qui est connexe par arcs, et $\forall k \geq 0$, $[a_k,b_k]$ est connexe par arcs.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite)</span>

Tout segment de $\mathbb{R}^2$ est convexe donc connexe par arcs.

Donc $\left(\bigcup&#95;{k\geq0}[a_k,b_k]\right) \cup [b_0,b_1]$ est connexe par arcs ; tout $\mathcal{S}$ est connexe par arcs donc connexe.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$F = \mathcal{S} \setminus ]a_0&#92;&#44; b_0[$ est connexe et non connexe par arcs.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

(1) on enlève tout simplement le segment ouvert $]a_0, b_0[$

On utilise le théorème : si $A \subset B \subset \overline{A}$ avec $A$ connexe alors $B$ connexe

ici on pose $A = \mathcal{S} \setminus ]a_0&#92;&#44; b_0[$ ; $B = A \cup ]a_0&#92;&#44; b_0[ = \mathcal{S}$

on va montrer que $\mathcal{S} = \overline{A}$ et que $A = \mathcal{S}\setminus]a_0&#92;&#44;b_0[$ est connexe.

* Montrons $\overline{A} = \mathcal{S}$ :

on a $A \subset \mathcal{S} \Rightarrow \overline{A} \subset \overline{\mathcal{S}} = \mathcal{S}$ (car $\mathcal{S}$ est compact)

On a aussi $\mathcal{S} \subset \overline{A}$ car :

prenons $(u,v) \in \mathcal{S}$ :

— $(u,v) \in ]b_0&#92;&#44; b_1[ \subset A \subset \overline{A}$ (segment de $\mathbb{R}^2$) OK

— $(u,v) = b_0 = (0,0) = \lim&#95;{k\to\infty}(\frac{1}{2k-1}&#92;&#44; 0) \in \overline{A}$ OK

— $\exists k \geq 1$, $(u,v) \in [a_k,b_k] \subset A \subset \overline{A}$ OK

— $(u,v) \in ]a_0&#92;&#44; b_0[ \Rightarrow (u,v) = (0,y) = \lim&#95;{k\to\infty}(\frac{1}{2k-1}&#92;&#44; y) \in \overline{A}$ <span class="trnote" data-type="inferé" data-page="007">(suite de points de $A$)</span>

* Montrons que $A = \mathcal{S}\setminus]a_0&#92;&#44;b_0[$ est connexe :

$A = \bigcup&#95;{k\geq1}[a_k,b_k] \cup [b_0,b_1]$ ; d'après le théorème sur la réunion d'ensembles connexes (avec ici <span class="trnote" data-type="corrigé" data-page="007" data-note="scan 007recto : « A_{i_0} = [b_0,b_1] »">$A&#95;{i_0} = [b_0,b_1]$</span>) ; donc $A = \mathcal{S}\setminus]a_0&#92;&#44;b_0[$ est connexe.

(2) Montrons que $\mathcal{S}\setminus]a_0&#92;&#44;b_0[$ est **non connexe par arcs**.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite : F non connexe par arcs)</span>

Supposons $F$ connexe par arcs, c'est-à-dire que deux points quelconques peuvent être joints par un chemin.

Prenons les 2 points suivants $a_0 = (0,1)$, $b = (0,0)$ de $F$

alors il existe $f : [0,1] \to F$ continue (arc paramétré), $t \mapsto (x(t), y(t))$

$(x(0), y(0)) = a_0 = (0,1)$ ; $(x(1), y(1)) = b = (0,0)$

chaque application composante est continue

Prenons $y : [0,1] \to \mathbb{R}$, $t \mapsto y(t)$, $y(0) = 1$, $y(1) = 0$

Soit $U = &#92;&#123;t \in [0,1] \mid y(t) = \frac{3}{4}&#92;&#125; \neq \emptyset$ car $\frac{3}{4} \in ]0,1[$ donc, d'après le TVI, $\frac{3}{4}$ admet un antécédent

$U$ <span class="trnote" data-type="corrigé" data-page="008" data-note="scan 008recto : « U est un compact non vide de [0,1] »">compact non vide de $[0,1]$</span> donc admet un minimum ; soit $t_0 = \min U$

Montrons que pour tout $t \leq t_0$, $y(t) \geq \frac{3}{4}$.

Supposons le contraire : $\exists t_1 < t_0$, $y(t_1) < \frac{3}{4}$. D'après Darboux, $\exists t_2 \in ]t_1&#92;&#44; t_0[$ tq $y(t_2) = \frac{3}{4}$, ce qui contredit la minimalité de $t_0$.

Donc sur $[0,t_0]$, $y(t) \geq \frac{3}{4}$.

D'autre part $x$ est aussi une application continue. Étudions l'image de $x([0,t_0])$ :

l'image d'un intervalle est un intervalle inclus dans $\mathbb{R}$ ; mais on a aussi $x([0,t_0]) \subset \bigcup&#95;{k\geq0}&#92;&#123;\frac{1}{2k-1}&#92;&#125; \cup &#92;&#123;0&#92;&#125;$, ensemble dénombrable

or un intervalle non réduit à un point n'est pas dénombrable ; donc $x([0,t_0]) = &#92;&#123;a&#92;&#125;$

on a $x(0) = 0$ donc $a = 0$ ; donc $x(t_0) = 0$ et $y(t_0) = \frac{3}{4}$

Or $t \mapsto (x(t), y(t))$ est une application de $[0,1] \to F$ donc $(0&#92;&#44; \frac{3}{4}) \in F$ ; or $(0&#92;&#44; \frac{3}{4}) \notin F$ : c'est la contradiction.

Donc $F$ n'est pas connexe par arcs.

</div>

---
layout: chapitre
title: "Espaces vectoriels normés"
numero: 7
matiere: "Mathématiques"
matiere_slug: "math"
niveau: "Math Spé"
niveau_slug: "math-spe"
partie: "Algèbre"
source: "Math/Math Spé/Algèbre/07 Espaces vectoriels normés"
pages: 118
---

Soit $\mathbb{K} = \mathbb{R}$ ou $\mathbb{K} = \mathbb{C}$.

## I. Espaces vectoriels normés, normes, distance associée à une norme, norme euclidienne

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (norme)</span>

Soit $E$ un $\mathbb{K}$-espace vectoriel. On appelle **norme** sur $E$, notée $&#92;&#124;\cdot&#92;&#124;$, toute application $E \to \mathbb{R}$, $x \mapsto &#92;&#124;x&#92;&#124;$, telle que :

1) axiome de séparation : $&#92;&#124;x&#92;&#124; = 0 \Rightarrow x = 0$ ($\forall x \in E$) ;

2) axiome d'homogénéité : $&#92;&#124;\lambda x&#92;&#124; = &#124;\lambda&#124;&#92;&#44;&#92;&#124;x&#92;&#124;$ ($\forall \lambda \in \mathbb{K}$, $\forall x \in E$) ;

3) inégalité triangulaire : $&#92;&#124;x+y&#92;&#124; \leq &#92;&#124;x&#92;&#124; + &#92;&#124;y&#92;&#124;$ ($\forall x, y \in E$).

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

1) $&#92;&#124;0_E&#92;&#124; = 0$ ; 2) $&#92;&#124;x&#92;&#124; \geq 0$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

car $&#92;&#124;x - x&#92;&#124; = &#92;&#124;0&#92;&#124; = 0 \leq &#92;&#124;x&#92;&#124; + &#92;&#124;-x&#92;&#124; = &#92;&#124;x&#92;&#124; + &#124;-1&#124;&#92;&#44;&#92;&#124;x&#92;&#124; \leq 2&#92;&#124;x&#92;&#124;$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (espace vectoriel normé)</span>

On appelle **espace vectoriel normé** tout couple constitué par $E$ et une norme $&#92;&#124;\cdot&#92;&#124;$ sur $E$. On identifie $(E, &#92;&#124;\cdot&#92;&#124;)$ à $E$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (distance)</span>

On appelle **distance** sur un ensemble $E$ toute application de <span class="trnote" data-type="inferé" data-page="001recto">$E^2$</span> dans $\mathbb{R}$ telle que :

1) axiome de séparation : $\forall (x,y) \in E^2$, $d(x,y) = 0 \Rightarrow x = y$ ;

2) symétrie : $\forall (x,y) \in E^2$, $d(x,y) = d(y,x)$ ;

3) inégalité triangulaire : $\forall (x,y,z) \in E^3$, $d(x,z) \leq d(x,y) + d(y,z)$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$(E, &#92;&#124;\cdot&#92;&#124;)$ evn, alors $(x,y) \mapsto d(x,y) = &#92;&#124;x-y&#92;&#124;$ est une **distance associée** à $&#92;&#124;\cdot&#92;&#124;$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) $d(x,y) = &#92;&#124;x-y&#92;&#124; = 0 \Rightarrow x-y = 0 \Rightarrow x = y$ ;

2) $d(x,y) = &#92;&#124;x-y&#92;&#124; = &#92;&#124;-(y-x)&#92;&#124; = &#124;-1&#124;&#92;&#44;&#92;&#124;y-x&#92;&#124; = &#92;&#124;y-x&#92;&#124; = d(y,x)$ ;

3) $d(x,z) = &#92;&#124;x-z&#92;&#124; = &#92;&#124;x-y + (y-z)&#92;&#124; \leq &#92;&#124;x-y&#92;&#124; + &#92;&#124;y-z&#92;&#124; \leq d(x,y) + d(y,z)$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (espace métrique)</span>

On appelle **espace métrique** tout couple $(E,d)$ où $E \neq \emptyset$ et $d$ est une distance sur $E$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Bilan</span>

norme $\Rightarrow$ distance et l'on a une distance sur $E$ ($K$-espace vectoriel) ; réciproque fausse.

</div>


<div class="bloc contre-exemple" markdown="1">
<span class="bloc-titre">Contre-exemple</span>

Sur $\mathbb{R}$ : $d(x,y) = &#124;\arctan x - \arctan y&#124;$. Il n'existe pas de norme sur $\mathbb{R}$ dont la distance associée est $d$.

Rappel : $d(x,y) = &#92;&#124;x-y&#92;&#124;$ ; $d(\lambda x, 0) = &#124;\lambda&#124;&#92;&#44;&#92;&#124;x&#92;&#124;$ ; $d(\lambda x, \lambda y) = &#124;\lambda&#124;&#92;&#44; d(x,y)$ ; <span class="trnote" data-type="inferé" data-page="001verso">$&#124;\arctan(\lambda x) - \arctan(\lambda y)&#124; \neq &#124;\lambda&#124;&#92;&#44;&#124;\arctan x - \arctan y&#124;$</span>.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition</span>

On dit qu'une distance $d$ sur un evn $E$ est **invariante par translation** si : $\forall (x,y,z) \in E^3$, $d(x+z, y+z) = d(x,y)$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

La distance associée à une norme est invariante par translation.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple (norme 1)</span>

1) $E = \mathcal{C}([a,b], \mathbb{R})$, $f \mapsto &#92;&#124;f&#92;&#124; = \int_a^b &#124;f(t)&#124;&#92;&#44;dt$ ($&#92;&#124;\cdot&#92;&#124;$ est continue sur le segment $[a,b]$, donc $\int_a^b &#124;f&#124;$ existe).

**Lemme** : si $f \in \mathcal{C}([a,b],\mathbb{R})$ alors $x \mapsto \int_a^x f(t)&#92;&#44;dt \in \mathcal{C}^1([a,b],\mathbb{R})$ et $\left(\int_a^x f\right)' = f$.

On vérifie que c'est une norme :

- $&#92;&#124;\lambda f&#92;&#124; = \int_a^b &#124;\lambda f(t)&#124;&#92;&#44;dt = &#124;\lambda&#124; \int_a^b &#124;f&#124; = &#124;\lambda&#124;&#92;&#44;&#92;&#124;f&#92;&#124;$ ;

- inégalité triangulaire : $&#92;&#124;f+g&#92;&#124; = \int_a^b &#124;f+g&#124; \leq \int_a^b (&#124;f&#124; + &#124;g&#124;) = \int_a^b &#124;f&#124; + \int_a^b &#124;g&#124;$ ($\forall f,g \in \mathcal{C}([a,b],\mathbb{R})$) ;

- $&#92;&#124;f&#92;&#124; \geq 0$ et $&#92;&#124;f&#92;&#124; = 0 \Rightarrow \int_a^b &#124;f&#124; = 0 \Rightarrow f = 0$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple (norme uniforme)</span>

2) $E = \mathcal{C}([a,b], \mathbb{R})$, $f \mapsto &#92;&#124;f&#92;&#124; = \sup&#95;{t \in [a,b]} &#124;f(t)&#124;$ : norme de la **convergence uniforme**.

$&#92;&#124;\cdot&#92;&#124;&#95;\infty$ est continue sur le segment $[a,b]$ et $f$ est continue sur tout segment borné.

Vérifions que c'est une norme :

- d'abord que la norme est bien définie et finie : $\sup f$ est fini si $f$ est bornée ; or $f \in \mathcal{C}([a,b],\mathbb{R})$ donc $f$ est bornée, car un segment est compact et l'image continue d'un compact est bornée ; on a $&#124;f(x)&#124; \leq \sup&#95;{[a,b]} &#124;f&#124;$ pour tout $x \in [a,b]$ ; d'où $&#92;&#124;f&#92;&#124;&#95;\infty \leq \inf B$ pour tout $B$... <span class="trnote" data-type="illisible" data-page="001verso">$&#92;&#124;f&#92;&#124;&#95;\infty$ est finie</span> ;

- $&#92;&#124;\lambda f&#92;&#124;&#95;\infty \leq &#124;\lambda&#124; \sup &#92;&#124;f&#92;&#124;$ ; d'où $&#92;&#124;\lambda f&#92;&#124;&#95;\infty = &#124;\lambda&#124;&#92;&#44;&#92;&#124;f&#92;&#124;&#95;\infty$ ;

- $\int_a^b &#124;f&#124; \leq (b-a)\sup&#95;{[a,b]}&#124;f&#124;$, donc $&#92;&#124;f&#92;&#124;&#95;1 \leq (b-a)&#92;&#124;f&#92;&#124;&#95;\infty$.

</div>


<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite)</span>

Or $&#92;&#124;\frac{1}{\lambda}&#92;&#124; = \frac{1}{&#124;\lambda&#124;}$ ; <span class="trnote" data-type="inferé" data-page="002recto">$&#124;\frac{1}{\lambda} f(x)&#124; \leq \frac{1}{&#124;\lambda&#124;}&#92;&#44;&#92;&#124;f&#92;&#124;&#95;\infty$</span> ; d'où $&#92;&#124;\frac{1}{\lambda} f&#92;&#124;&#95;\infty \leq \frac{1}{&#124;\lambda&#124;}&#92;&#44;&#92;&#124;f&#92;&#124;&#95;\infty$. Donc $&#92;&#124;\lambda f&#92;&#124;&#95;\infty \leq &#124;\lambda&#124;&#92;&#44;&#92;&#124;f&#92;&#124;&#95;\infty$. Bilan : $&#92;&#124;\lambda f&#92;&#124;&#95;\infty = &#124;\lambda&#124;&#92;&#44;&#92;&#124;f&#92;&#124;&#95;\infty$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (normes équivalentes)</span>

Soit $E$ un evn. On dit que deux normes $N_1, N_2$ sur $E$ sont **équivalentes** ssi <span class="trnote" data-type="inferé" data-page="002recto">$\exists (a,b) \in \mathbb{R}&#95;+&#42;^2,\ \forall x \in E,\ a&#92;&#44;N_2(x) \leq N_1(x) \leq b&#92;&#44;N_2(x)$</span> (noté $N_1 \sim N_2$).

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

L'équivalence des normes est une **relation d'équivalence** sur l'ensemble des normes définies sur $E$.

</div>

## II. Distance d'une partie, parties bornées

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (diamètre)</span>

$E$ evn ($&#92;&#124;\cdot&#92;&#124;$), $A \subset E$. On appelle **diamètre** de $A$, noté $\Delta(A)$, la quantité : $\sup&#92;&#123;&#92;&#124;x-y&#92;&#124; ; (x,y) \in A^2&#92;&#125; \in \overline{\mathbb{R}}&#95;+$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (partie bornée)</span>

On dit que $A \subset E$ est **bornée** si $\Delta(A) \in \mathbb{R}&#95;+$ (i.e. $\Delta(A) < +\infty$).

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (boules, sphère)</span>

$(E, &#92;&#124;\cdot&#92;&#124;)$ evn, $a \in E$ et $r > 0$. On appelle :

- **boule ouverte** de centre $a$ et de rayon $r$ : $B(a,r) = &#92;&#123;x \in E \mid &#92;&#124;x-a&#92;&#124; < r&#92;&#125;$ ;

- **boule fermée** : $\bar{B}(a,r) = &#92;&#123;x \in E \mid &#92;&#124;x-a&#92;&#124; \leq r&#92;&#125;$ ;

- **sphère** : $S(a,r) = &#92;&#123;x \in E \mid &#92;&#124;x-a&#92;&#124; = r&#92;&#125;$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Toute boule ouverte, toute boule fermée, toute sphère est bornée.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Rappel</span>

<span class="trnote" data-type="illisible" data-page="002recto">$B(a,r)$ peut être vide ainsi que $S(a,r)$</span>. En fait : $\Delta(B(a,r)) \leq 2r$ ; $\Delta(\bar{B}(a,r)) \leq 2r$ ; $\Delta(S(a,r)) \leq 2r$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$A \subset E$ est bornée ssi $A$ est incluse dans une boule (ouverte ou fermée).

</div>


<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$A \subset B(a,r) \Rightarrow A$ bornée. Si $A \subset B$ alors $A$ bornée (car $\Delta(A) \leq \Delta(B)$). Or $B$ bornée : $(x,y) \in \bar{B}(a,r)^2 \Rightarrow &#92;&#124;x-y&#92;&#124; \leq \Delta(B)$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$\Delta(A)$ est le plus grand des $&#92;&#124;x-y&#92;&#124;$ ; si $a \in A$ alors on a : $A \subset B(a, \Delta(A))$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

$A, D$ bornées $\Rightarrow$ $A \cup D$ bornée.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (distance à une partie)</span>

$E$ evn, $A \subset E$, $x \in E$. On appelle **distance de $x$ à $A$**, notée $d(x,A)$, la quantité : $d(x,A) = \inf&#92;&#123;&#92;&#124;x-y&#92;&#124; ; y \in A&#92;&#125;$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$\forall (x,y) \in E^2$ : $&#124;d(x,A) - d(y,A)&#124; \leq &#92;&#124;x-y&#92;&#124;$.

En effet, $\forall z \in A$, $&#92;&#124;x-z&#92;&#124; \leq &#92;&#124;x-y&#92;&#124; + &#92;&#124;y-z&#92;&#124;$ ; d'où $d(x,A) = \inf&#95;{z \in A} &#92;&#124;x-z&#92;&#124; \leq &#92;&#124;x-y&#92;&#124; + d(y,A)$ ; en permutant $x$ et $y$ : $d(y,A) \leq &#92;&#124;x-y&#92;&#124; + d(x,A)$ ; d'où $&#124;d(x,A) - d(y,A)&#124; \leq &#92;&#124;x-y&#92;&#124;$.

</div>

## III. Topologie d'un evn

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (ouvert)</span>

$(E, &#92;&#124;\cdot&#92;&#124;)$ evn, $A \subset E$. On dit que $A$ est un **ouvert de $E$** si : $\forall x \in A,\ \exists r > 0 \mid B(x,r) \subset A$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

On peut remplacer la droite « $\exists r > 0$ » par « $\forall x \in A,\ \exists r > 0$ ».

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Toute boule ouverte est un ouvert.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Supposons $a \in B(x,r)$ ; montrons qu'il existe $r' > 0$ tel que $B(a,r') \subset B(x,r)$. On a $d(a,x) < r$ ; posons $r' = \frac{r - d(x,a)}{2}$.

</div>


<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite)</span>

Parcours : soit $y \in B(a,r')$ ; alors $&#92;&#124;y-x&#92;&#124; = &#92;&#124;(y-a)+(a-x)&#92;&#124; \leq &#92;&#124;y-a&#92;&#124; + &#92;&#124;a-x&#92;&#124; < r$ ; donc $y \in B(x,r)$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$E$ evn, $(A_i)&#95;{i \in I}$ famille d'ouverts de $E$ : alors $\bigcup&#95;{i \in I} A_i$ est un ouvert de $E$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$A = \bigcup&#95;{i \in I} A_i$ ; si $A \neq \emptyset$, prenons $x \in A$ : $\exists i_0 \mid x \in A&#95;{i_0}$ ; or $A&#95;{i_0}$ est ouvert, donc $\exists r > 0 \mid B(x,r) \subset A&#95;{i_0} \subset A$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$E$ evn, $(A_i)&#95;{i \in I}$ **famille finie** d'ouverts de $E$ : alors $\bigcap&#95;{i \in I} A_i$ est un ouvert de $E$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$A = \bigcap&#95;{i \in I} A_i$ : $x \in A \Leftrightarrow \forall i \in I,\ x \in A_i$ ; si $x \in A$, alors $\forall i \in I,\ \exists r_i > 0 \mid B(x,r_i) \subset A_i$ ; posons $\rho = \min&#95;{i} r_i$ ; alors $B(x,\rho) \subset \bigcap&#95;{i \in I} A_i$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (ouvert)</span>

$E$ evn ; $A \subset E$ est dit **ouvert** si : $\forall x \in A,\ \exists r > 0 \mid B(x,r) \subset A$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ evn, $A \subset E$ : alors $A$ est ouvert ssi $A$ est une réunion de boules ouvertes.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Si $A$ est ouvert : pour tout $x \in A$, $\exists r_x \in \mathbb{R}&#95;+&#42; \mid B(x,r_x) \subset A$ ; d'où $A = \bigcup&#95;{x \in A} B(x,r_x)$, car $&#92;&#123;x&#92;&#125; \subset B(x,r_x) \subset A$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (voisinage)</span>

$E$ evn, $V \subset E$, $x \in E$. On dit que $V$ est un **voisinage de $x$** si $V$ contient un ouvert contenant $x$.

</div>

<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

$A$ ouvert, $x \in A$ : $A$ est un voisinage de $x$.

</div>


<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Notation</span>

$\mathcal{V}(x)$ = ensemble des voisinages de $x$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (système fondamental de voisinages)</span>

$E$ evn, $x \in E$. On dit que $\mathcal{W} \subset \mathcal{V}(x)$ est un **système fondamental de voisinages de $x$** si : $\forall V \in \mathcal{V}(x),\ \exists W \in \mathcal{W} \mid W \subset V$.

($\mathcal{W}$ = « base de voisinages de $x$ ».)

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire</span>

$E$ evn, $a \in E$ : $(B(a, \frac{1}{n}))&#95;{n \in \mathbb{N}&#42;}$ est un système fondamental de voisinages de $a$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\forall n \in \mathbb{N}&#42;$, $B(a,1/n) \in \mathcal{V}(a)$. Prenons $V \in \mathcal{V}(a)$ ; alors $V$ contient un ouvert $A$ contenant $a$ ; or tout ouvert est réunion de boules ouvertes ; donc $\exists \rho > 0 \mid B(a,\rho) \subset A$ ; il existe $n \in \mathbb{N}&#42;$ tel que $\frac{1}{n} \leq \rho$ (Archimède) ; et alors $B(a,1/n) \subset B(a,\rho) \subset A \subset V$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (point intérieur)</span>

$E$ evn, $A \subset E$, $a \in E$. On dit que $a$ est **intérieur à $A$** si $A$ est un voisinage de $a$ (i.e. $A$ contient un ouvert contenant $a$).

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Notation</span>

L'ensemble des points intérieurs à $A$ s'appelle l'**intérieur** de $A$ et se note $\mathring{A}$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (fermé)</span>

$A \subset E$ : on dit que $A$ est un **fermé de $E$** (ou une partie fermée de $E$) si $\complement_E A$ est ouvert.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (point adhérent)</span>

$E$ evn, $A \subset E$, $a \in E$ : on dit que $a$ est **adhérent à $A$** si $\forall V \in \mathcal{V}(a),\ V \cap A \neq \emptyset$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Notation</span>

L'ensemble des points adhérents à $A$ se note $\bar{A}$ et s'appelle l'**adhérence** de $A$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (point d'accumulation)</span>

$E$, $A \subset E$, $a \in E$ : on dit que $a$ est un **point d'accumulation de $A$** si $\forall V \in \mathcal{V}(a),\ (V \setminus &#92;&#123;a&#92;&#125;) \cap A \neq \emptyset$.

</div>


<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Conséquence</span>

Tout point d'accumulation de $A$ est adhérent à $A$ ; la réciproque est fausse.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (point isolé)</span>

$E$, $A \subset E$, $a \in A$ : on dit que $a$ est un **point isolé de $A$** si $\exists V \in \mathcal{V}(a) \mid V \cap A = &#92;&#123;a&#92;&#125;$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (frontière)</span>

$E$, $A \subset E$ : on appelle **frontière de $A$**, notée $\mathrm{Fr}(A) = \bar{A} \cap \overline{\complement_E A}$, l'ensemble des adhérents de $A$ et de $\complement_E A$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (partie dense)</span>

On dit que $A \subset E$ est une **partie dense de $E$** si $\bar{A} = E$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (propriétés des voisinages d'un point)</span>

$E$ evn, $x \in E$ ; alors :

1) $\forall V \in \mathcal{V}(x),\ x \in V$ ;

2) toute intersection finie de voisinages de $x$ est un voisinage de $x$ ;

3) $\forall V \in \mathcal{V}(x),\ \forall U \supset V$, alors $U \in \mathcal{V}(x)$ ;

4) <span class="trnote" data-type="inferé" data-page="004recto">$\forall V \in \mathcal{V}(x),\ \exists U \in \mathcal{V}(x) \mid \forall y \in U,\ V \in \mathcal{V}(y)$</span>.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (topologie)</span>

On appelle **topologie** sur un ensemble $E$ la donnée d'une famille de parties $\mathcal{T} \subset \mathcal{P}(E)$ telle que :

1) $\emptyset \in \mathcal{T}$ ;

2) $E \in \mathcal{T}$ ;

3) toute intersection finie d'éléments de $\mathcal{T}$ est un élément de $\mathcal{T}$ ($\mathcal{T}$ est stable par $\bigcap$ finie) ;

4) toute réunion d'éléments de $\mathcal{T}$ est un élément de $\mathcal{T}$ ($\mathcal{T}$ est stable par $\bigcup$).

Tout élément de $\mathcal{T}$ s'appelle **ouvert**. $F \subset E$ s'appelle **fermé** ssi $\exists A \in \mathcal{T} \mid F = \complement_E A$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Règle générale</span>

En un mot : 1) $\emptyset, E$ sont ouverts ; 2) toute intersection finie d'ouverts est un ouvert ; 3) toute réunion d'ouverts est un ouvert.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Lorsque $V$ est ouvert : $x \in V \subset U$ ; prenons $y \in V$ ; alors <span class="trnote" data-type="inferé" data-page="004recto">$\exists \rho > 0 \mid B(y,\rho) \subset V \subset U$</span>.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ evn, $A \subset E$ : alors $\mathring{A}$ est le plus grand ouvert de $E$ inclus dans $A$.

</div>


<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) $A \subset \bar{A}$ ; soit $x \in \mathring{A}$ ; il existe un ouvert $O$ tel que $x \in O$ et $O \subset A$ ; d'où <span class="trnote" data-type="inferé" data-page="004verso">$\mathring{A}$ est ouvert</span>.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Lemme</span>

$A$ est ouvert ssi $A$ est un voisinage de tous ses points.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

CN : supposons $A$ ouvert ; alors $A$ contient une boule ouverte qui contient $x$ ; d'où $A$ est un voisinage de $x$, $\forall x \in A$.

CS : soit $x \in A$ tel que $A$ soit un voisinage de tous ses points ; soit $x \in A$ : $\exists V \in \mathcal{V}(x)$ avec $V$ ouvert ; on a $\exists B(x,\rho) \mid B(x,\rho) \subset V \subset A$ ; donc $A$ est ouvert.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite)</span>

Si $\bar{A} = \emptyset$ : OK. Si $A \neq \emptyset$ : soit $x \in \complement_E \bar{A}$ ; $\exists V \in \mathcal{V}(x) \mid V \cap A = \emptyset$ ; soit $y \in V$ ; <span class="trnote" data-type="illisible" data-page="004verso">$V \subset \complement_E \bar{A}$</span> ; $x \in V$ ; donc $\complement_E \bar{A}$ est ouvert.

2) Soit $F$ ouvert inclus dans $A$ (ou $F = \emptyset$) ; $\mathcal{O}(A)$ = ensemble des ouverts de $E$ inclus dans $A$ ; montrons que $\forall O \in \mathcal{O}(A),\ O \subset \mathring{A}$ ; soit $x \in O$ ; $\forall V \in \mathcal{V}(x)$ avec $V \subset A$ ; d'où $O \subset \mathring{A}$, donc <span class="trnote" data-type="inferé" data-page="004verso">$\mathring{A} = \bigcup&#95;{O \in \mathcal{O}(A)} O \subset F$</span>.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque (marge)</span>

<span class="trnote" data-type="illisible" data-page="004verso">méthode de rédaction : récurrence des voisinages — à la fois ... les ouverts qui sont des voisinages ...</span>

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

1) $A \subset B \Rightarrow \bar{A} \subset \bar{B}$ ;

2) <span class="trnote" data-type="inferé" data-page="004verso">$\overline{A \cap B} \subset \bar{A} \cap \bar{B}$</span>.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) Soit $x \in \bar{A}$ ; comme $A \subset B$, on a $\forall V \in \mathcal{V}(x),\ V \cap A \neq \emptyset \Rightarrow V \cap B \neq \emptyset$ ; donc $x \in \bar{B}$.

2) $A \cap B \subset A$ et $A \cap B \subset B$ ; soit $z \in \overline{A \cap B}$ ; $\forall V \in \mathcal{V}(z)$ ouvert, $V \cap A \neq \emptyset$ et $V \cap B \neq \emptyset$ ; donc $z \in \bar{A} \cap \bar{B}$.

</div>


<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite)</span>

$A \subset \bar{A}$ et $B \subset \bar{B}$ ; d'où <span class="trnote" data-type="inferé" data-page="005recto">$A \cap B \subset \bar{A} \cap \bar{B}$</span>.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Règle de langage</span>

<span class="trnote" data-type="illisible" data-page="005recto">on ne peut pas nier une propriété double ... synonyme par le contraire</span> ; toute propriété sur les ouverts se dit aussi sur les fermés (par passage au complémentaire).

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

1) $\overline{\bar{A}} = \bar{A}$ ;

2) $\overline{\complement_E A} = \complement_E \mathring{A}$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) <span class="trnote" data-type="inferé" data-page="005recto">$x \in \overline{\bar{A}} \Leftrightarrow \exists V \in \mathcal{V}(x) \mid V \cap A = \emptyset \Leftrightarrow \exists V \subset \complement_E A$</span> ;

2) on a $\overline{\complement_E A} = \overline{\complement_E \bar{A}}$ ; soit $D = \complement_E \mathring{A}$ ; $\overline{\bar{A}} = \bar{A}$ ; d'où $\overline{\complement_E A} = \complement_E \mathring{A}$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$E$ evn, $A \subset E$ : alors $\bar{A}$ est le plus petit fermé de $E$ contenant $A$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) $A \subset \bar{A}$ et $\overline{\bar{A}} = \bar{A}$ ; de plus $\complement_E \bar{A} = \overline{\complement_E A} \subset \complement_E A$ ; d'où $\bar{A}$ est fermé.

2) soit $F$ fermé tel que $F \supset A$ ; alors $\complement_E F \subset \complement_E A$ ; or $\complement_E F$ est ouvert, donc $\complement_E F \subset \mathring{A}$ ; d'où <span class="trnote" data-type="inferé" data-page="005recto">$\bar{A} \subset F$</span>.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

1) $A \subset B \Rightarrow \bar{A} \subset \bar{B}$ ;

2) $\overline{A \cup B} = \bar{A} \cup \bar{B}$.

</div>


<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$E$ evn ; alors :

1) $A$ ouvert $\Leftrightarrow A = \mathring{A}$ ;

2) $A$ fermé $\Leftrightarrow A = \bar{A}$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

CN $\Rightarrow$ : si $A = \mathring{A}$ alors $\mathring{A}$ est ouvert. CN $\Leftarrow$ : $A$ ouvert, $A$ est un voisinage de tous ses éléments : $\forall x \in A,\ A \in \mathcal{V}(x)$ ; $A = \mathring{A}$ ; on a $\mathring{A} \subset A$ et $A$ ouvert contenant $A$ ; d'où $A \subset \mathring{A}$ ; d'où $A = \mathring{A}$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Conséquence</span>

<span class="trnote" data-type="inferé" data-page="005verso">$\mathring{A} = \bigcup&#95;{O \in \mathcal{O}(A)} O$ ; $\bar{A} = \bigcap&#95;{F \in \mathcal{F}(A)} F$</span>.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E, \emptyset$ sont fermés ; toute réunion **finie** de fermés est fermée ; toute intersection de fermés est fermée.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) $\complement_E E = \emptyset$, $\complement_E \emptyset = E$ ;

2) $(F_i)&#95;{i \in I}$ famille de fermés : $\bigcap&#95;{i \in I} F_i = \complement_E \bigcup&#95;{i \in I} \complement_E F_i = \complement_E \bigcup&#95;{i \in I} O_i$ avec $O_i$ ouverts, donc $\bigcap&#95;{i \in I} F_i$ est fermé ;

3) $(F_i)&#95;{i \in I}$ famille **finie** de fermés : $F = \bigcup&#95;{i \in I} F_i = \complement_E \bigcap&#95;{i \in I} \complement_E F_i = \complement_E \bigcap&#95;{i \in I} O_i$ avec $\bigcap&#95;{i \in I} O_i$ ouvert (intersection finie), donc $F$ est fermé.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ evn, $A \subset E$ : alors $A$ est dense dans $E$ (i.e. $\bar{A} = E$) ssi tout ouvert non vide de $E$ rencontre $A$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

CN $\Rightarrow$ : $\bar{A} = E$ ; soit $O$ un ouvert non vide de $E$ ; $\exists x \in O$ ; car $O$ est ouvert ; d'où $\forall V \in \mathcal{V}(x),\ V \cap A \neq \emptyset$ ; d'où $O \cap A \neq \emptyset$.

CS : soit $z \in E$ ; soit $V \in \mathcal{V}(z)$ ; il existe $O$ ouvert avec $x \in O \subset V$ ; or $O \cap A \neq \emptyset$ ; donc $V \cap A \neq \emptyset$ ; d'où $z \in \bar{A}$ ; $\bar{A} = E$.

</div>


<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite)</span>

<span class="trnote" data-type="illisible" data-page="006recto">3) $x \in A \Rightarrow W \in \mathcal{V}(x)$, $V \cap A \neq \emptyset$ ; 4) $\forall V \subset W$, $W \in \mathcal{V}(x)$</span>

</div>

## IV. Topologie induite sur une partie : ouverts et fermés relatifs à cette partie, adhérence / intérieur relatifs

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Problème</span>

$E$ evn, $A \subset E$, $A \neq \emptyset$. On a $B \subset A \Rightarrow B \subset E$ : peut-on donner un sens à « ouvert de $A$ » ?

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Rappel</span>

$(E, &#92;&#124;\cdot&#92;&#124;)$ evn, $d$ distance associée à la norme $&#92;&#124;\cdot&#92;&#124;$ : $d : E \times E \to \mathbb{R}$, $(x,y) \mapsto d(x,y) = &#92;&#124;x-y&#92;&#124;$.

$B(a,\rho) = &#92;&#123;y \in E \mid d(a,y) < \rho&#92;&#125;$ : boule ouverte de centre $a$ et de rayon $\rho$ ; $\bar{B}(a,\rho)$ : boule fermée ; $S(a,\rho)$ : sphère.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Rappel</span>

$(E,d)$ un espace métrique ; $A \subset E$ : « ouvert de $E$ », $A \neq \emptyset$. Soit, sans aucune restriction, ce qui a été fait s'applique aussi aux espaces métriques.

$d_A = d&#124;&#95;{A \times A} : A \times A \to \mathbb{R}$, $(x,y) \mapsto d_A(x,y) = d(x,y)$ : $d_A$ est une distance sur $A$ (distance induite par une norme $&#92;&#124;\cdot&#92;&#124;$ sur $A$).

Boule ouverte de $A$ de centre $a$ et de rayon $\rho > 0$ : $B_A(a,\rho) = &#92;&#123;x \in A \mid d(x,a) = &#92;&#124;x-a&#92;&#124; < \rho&#92;&#125; = B(a,\rho) \cap A$ ; idem pour $\bar{B}&#95;A$ et $S_A$.

Toute partie d'un evn est un espace métrique.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (ouvert relatif)</span>

$E$, $A \subset E$, $B \subset A$. On dit que $B$ est un **ouvert de $A$** si $\exists O$ ouvert de $E \mid B = O \cap A$, i.e. $\forall x \in B,\ \exists \rho > 0 \mid B_A(x,\rho) \subset B$.

$B$ ouvert pour la topologie induite par $E$ sur $A$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Ouverture générale</span>

On se donne un espace topologique $(E, \mathcal{T})$ ; on appelle $\mathcal{T}&#95;A = &#92;&#123;O \cap A \mid O \in \mathcal{T}&#92;&#125;$ **topologie induite** ; alors $(A, \mathcal{T}&#95;A)$ devient un espace topologique (sous-espace topologique de $(E, \mathcal{T})$).

norme $\Rightarrow$ distance $\Rightarrow$ topologie $\Rightarrow$ produit sur la topologie. <span class="trnote" data-type="illisible" data-page="006recto">Tout métrisable d'un evn ... la topologie $\mathcal{T}$ définit et est consistante avec $\mathcal{T}$</span>

</div>


<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$E$ evn, $A \subset E$, $B \subset A$ : alors $B$ est ouvert relatif à $A$ ssi il existe $U$ ouvert de $E$ tel que $B = U \cap A$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

c.v. : supposons $B$ ouvert relatif à $A$ et de la forme d'un ouvert de $E$ via $A$. Si $B = \emptyset$, $B = \emptyset \cap A$. Sinon, $B = \bigcup&#95;{x \in B} &#92;&#123;x&#92;&#125; = \bigcup&#95;{x \in B} B_A(x,\rho_x) = \bigcup&#95;{x \in B} (B(x,\rho_x) \cap A) = \left(\bigcup&#95;{x \in B} B(x,\rho_x)\right) \cap A$.

2) soit $U$ ouvert de $E$ tel que $B = U \cap A$ ; si $B \neq \emptyset$, prenons $x \in B$ ; alors $x \in U$ ouvert, donc $\exists \rho > 0 \mid B(x,\rho) \subset U$ ; d'où $B_A(x,\rho) = B(x,\rho) \cap A \subset U \cap A = B$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire</span>

$E$ evn, $A \subset E$ : alors $F$ est fermé relatif à $A$ ssi $F$ est la trace sur $A$ d'un fermé de $E$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (fermé relatif)</span>

$F \subset A$ : $F$ est **fermé de $A$** ssi $\complement_A F$ est ouvert de $A$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $F$ fermé de $A$ ; $\complement_A F$ est ouvert de $A$ ; $\complement_A F = O \cap A$ avec $O$ ouvert de $E$ ; alors <span class="trnote" data-type="inferé" data-page="006verso">$F = \complement_A(O \cap A) = A \cap \complement_E O = (\complement_E O) \cap A$</span>, trace sur $A$ du fermé $\complement_E O$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (voisinage relatif)</span>

$E$ evn, $A \subset E$, $x \in A$. On dit que $W$ est un **voisinage de $x$ relatif à $A$** si $W$ contient un ouvert relatif à $A$ contenant $x$.

$\mathcal{V}&#95;A(x)$ = ensemble des voisinages relatifs à $A$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$E$ evn, $A \subset E$, $x \in A$ : alors $W \in \mathcal{V}&#95;A(x)$ ssi $\exists V \in \mathcal{V}(x) \mid W = V \cap A$.

</div>


<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$E$ evn, $x \in A$, $A \subset E$, $W \subset A$ : alors $W \in \mathcal{V}&#95;A(x)$ ssi $\exists V \in \mathcal{V}&#95;E(x) \mid W = V \cap A$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) CS : supposons $\exists V \in \mathcal{V}&#95;E(x)$ tel que $W = V \cap A$ ; alors $V$ contient un ouvert $U$ de $E$ contenant $x$ ; $&#92;&#123;x&#92;&#125; \subset U \cap A \subset V \cap A = W$ ; donc $W \in \mathcal{V}&#95;A(x)$.

2) CN : soit $O$ ouvert de $A$ contenant $x$ et $O \subset W$ ; $O = U \cap A$ ; posons $V = U \cup W \in \mathcal{V}&#95;E(x)$ (car $U$ ouvert de $E$) ; alors <span class="trnote" data-type="inferé" data-page="007recto">$V \cap A = (U \cap A) \cup (W \cap A) = O \cup W = W$</span>.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Rappel</span>

<span class="trnote" data-type="illisible" data-page="007recto">E = ... alors D = ... ouvert de A mieux pris de E</span>

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (adhérent relatif)</span>

$E$ evn, $A \subset E$, $B \subset A$, $x \in A$. On dit que $x$ est **adhérent à $B$ relativement à $A$** si $\forall V \in \mathcal{V}&#95;A(x),\ V \cap B \neq \emptyset$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Notation</span>

$\bar{B}^A$ = adhérence de $B$ relativement à $A$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$\bar{B}^A$ est le plus petit fermé de $A$ contenant $B$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$\bar{B}^A = \bar{B} \cap A$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

On a $B \subset \bar{B}^A$ ; d'où $\bar{B}^A \subset \bar{B} \cap A$ (car $\bar{B}^A \subset A$ et $\bar{B}^A$ fermé de $A$... ). Soit $x \in \bar{B} \cap A$ ; montrons que $\forall V \in \mathcal{V}(x),\ V \cap B \neq \emptyset$ ; or $x \in A$, donc <span class="trnote" data-type="inferé" data-page="007recto">$V \cap A \in \mathcal{V}&#95;A(x)$ et $(V \cap A) \cap B = V \cap B \neq \emptyset$</span> ; d'où $x \in \bar{B}^A$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (intérieur relatif)</span>

$E$ evn, $A \subset E$, $B \subset A$, $x \in A$. On dit que $x$ est **intérieur à $B$ relativement à $A$** si $B \in \mathcal{V}&#95;A(x)$.

L'ensemble des points intérieurs à $B$ relativement à $A$...

</div>


<div class="bloc exemple" markdown="1">
<span class="bloc-titre">Exemple</span>

<span class="trnote" data-type="inferé" data-page="007verso">$E = \mathbb{R}$ ; $A = B = ]0,1[$ ; $\bar{B} = [0,1]$ ; $\bar{B} \cap A = ]0,1[$</span>.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Rappel</span>

$E$ evn ; en particulier si $B$ aussi : alors $B$ ... un ouvert de $E$ ; <span class="trnote" data-type="illisible" data-page="007verso">$]0,1[$ n'est pas un ouvert de $E$ mais est un ouvert relatif à $A$ qui n'est pas un ouvert de $E$ ; par contre celui relatif à $A$ qui est ouvert de $E$...</span>

</div>

## V. Suites et continuité

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (limite)</span>

$A \subset E$ evn ($&#92;&#124;\cdot&#92;&#124;&#95;E$), $E'$ evn ($&#92;&#124;\cdot&#92;&#124;'$), $f : A \to E'$. On dit que $f$ admet une **limite en $a$**, $a \in \bar{A}$, si $\exists \ell \in E'$ tel que $\forall V \in \mathcal{V}(\ell),\ \exists O \in \mathcal{O}(a) \mid f(O \cap A) \subset V$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

L'élément $\ell$, s'il existe, est unique : $\ell = \lim\limits&#95;{x \to a} f(x)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (lemme)</span>

**Lemme** : $E$ evn, $a \neq b$, $(a,b) \in E^2$ ; alors $\exists V_a, V_b \in \mathcal{V}(a),\mathcal{V}(b) \mid V_a \cap V_b = \emptyset$. Posons $\rho = \frac{1}{2} d(a,b) = \frac{1}{2} &#92;&#124;a-b&#92;&#124; > 0$ ; supposons $\exists y \in B(a,\rho) \cap B(b,\rho)$ ; alors $&#92;&#124;a-b&#92;&#124; \leq &#92;&#124;a-y&#92;&#124; + &#92;&#124;y-b&#92;&#124; < \rho + \rho = &#92;&#124;a-b&#92;&#124;$, absurde. Donc $B(a,\rho) \cap B(b,\rho) = \emptyset$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (unicité)</span>

Supposons deux limites $\ell, \ell'$ avec $V \cap V' = \emptyset$ (lemme). $\forall V \in \mathcal{V}(\ell),\ \exists U \in \mathcal{V}(a) \mid f(U \cap A) \subset V$ ; $\forall V' \in \mathcal{V}(\ell'),\ \exists U' \in \mathcal{V}(a) \mid f(U' \cap A) \subset V'$ ; d'où $f(U \cap U' \cap A) \subset f(U \cap A) \cap f(U' \cap A) \subset V \cap V' = \emptyset$, absurde.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$f : A \to E'$, $a \in A$, $\mathcal{V}(a)$ = SFV de $A$ : alors $f$ admet une limite en $a$ ssi $\forall V \in \mathcal{V}(\ell),\ \exists U \in \mathcal{O}(a) \mid f(U \cap A) \subset V$.

</div>


### <span class="trnote" data-type="inferé" data-page="008recto">Introduction</span> avec des $E$

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Système fondamental de voisinages de $a$</span>

$SFV$ de $a$ : $(B(a,\varepsilon))&#95;{\varepsilon > 0}$ ; $l_a f = \lambda$ ; $\forall V \in \mathcal{V}(\lambda),\ \exists U \subset (B(a,\varepsilon))&#95;{\varepsilon>0} \mid f(U \cap A) \subset V$ ; $\forall V \in \mathcal{V}(\lambda),\ \exists \varepsilon > 0 \mid f(B(a,\varepsilon) \cap A) \subset V$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Cas particulier</span>

$f : A \subset E \to E'$ (avec $A^\circ \subset E'$) ; $a \in A$ ; alors $\lambda = \lim\limits&#95;{x \to a} f(x)$.

Admis : $a \in A$, on suppose $\lambda = \lim\limits&#95;{x \to a} f(x)$ ; alors $\exists V \in \mathcal{V}(\lambda) \mid V^\circ \subset U(f(a))$ ; par déf. $\exists U \in \mathcal{O}(a) \mid f(U \cap A) \subset V$ ; donc $a \in U$ et <span class="trnote" data-type="inferé" data-page="008recto">$f(a) \in f(U \cap A) \subset V$</span>.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (continuité en un point)</span>

$f : A \subset E \to E'$ (ou $A' \subset E'$), $a \in A$. On dit que $f$ est **continue en $a$** si :

$\forall V \in \mathcal{V}(f(a)),\ \exists U \in \mathcal{O}(a) \mid f(U \cap A) \subset V$

$\Leftrightarrow \forall V \in \mathcal{V}(f(a)),\ \exists U' \in \mathcal{V}(a) \mid f(U') \subset V$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (composition des limites)</span>

$E, F, G$ evn ; $A \subset E$, $B \subset G$ ; $f : A \to E$, $g : B \to G$ ; $a \in \bar{A}$ ; $\lim\limits_a f = b$ et $\lim\limits_b g = \lambda$ ; alors $\lim\limits_a g \circ f = \lambda$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

**Lemme** : $f : A \subset E \to E'$ et $\lim\limits_a f$ existe et vaut $b$ ($a \in \bar{A}$) ; alors $b \in \overline{f(A)}$.

Démonstration du lemme : on veut montrer $\forall V \in \mathcal{V}(b),\ V \cap f(A) \neq \emptyset$ ; on prend $V \in \mathcal{V}(b)$ ; il existe $U \in \mathcal{O}(a)$ tel que $f(U \cap A) \subset V$ ; or $\emptyset \neq f(U \cap A) \subset V \cap f(A)$.

Démonstration du théorème : comme $\lim\limits_a f$ existe et vaut $b$, on a (lemme) $b \in \overline{f(A)}$ ; or $f(A) \subset B \Rightarrow \overline{f(A)} \subset \bar{B}$ ; et $b \in \bar{B}$ ; et $\lim\limits_b g = \lambda$. Montrons que $\forall V \in \mathcal{V}(\lambda),\ \exists U \in \mathcal{V}(a) \mid g(f(U \cap A)) \subset V$ : prenons $V \in \mathcal{V}(\lambda)$ ; il existe $U \in \mathcal{V}(b)$ tel que $g(U \cap B) \subset V$ ; il existe $U' \in \mathcal{V}(a)$ tel que $f(U' \cap A) \subset U$ ; soit $W \in \mathcal{V}(a)$ tel que $f(W \cap A) \subset U$ ; or $f(A) \subset B$, donc <span class="trnote" data-type="inferé" data-page="008recto">$f(W \cap A) \subset U \cap B$ et $g(f(W \cap A)) \subset V$</span>.

</div>


<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite)</span>

$f(A) \subset B \Rightarrow f(U \cap A) \subset U \cap B$ ; donc <span class="trnote" data-type="inferé" data-page="008verso">$g(f(U \cap A)) \subset g(U \cap B) \subset V$</span>.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété (lien entre limite et continuité)</span>

$f : A \to E'$ (ou $A' \subset E'$), $a \in A$ : alors $\lim\limits&#95;{x \to a} f(x) = f(a)$ ssi $f$ est continue en $a$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Cas particulier</span>

$X \subset A$, $a \in \bar{X}$ ($\subset A'$) : si $\lim\limits&#95;{x \to a,\ x \in X} f(x)$ existe et vaut $\lambda$, alors $\lambda = \lim\limits&#95;{x \to a} f(x)$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Notations</span>

$\lim\limits&#95;{x \to a,\ x \in X} f(x)$ : limite de $f$ suivant $X$ ;

$\lim\limits&#95;{x \to a,\ x \neq a} f(x)$ : limite de $f$ en $a$ privé de $a$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Application</span>

$a \in \bar{A}$, $X = A \setminus &#92;&#123;a&#92;&#125;$ : $\lim\limits&#95;{x \to a,\ x \neq a} f(x)$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (continuité sur une partie)</span>

$f : A \to E'$ : on dit que $f$ est **continue sur $A$** si $f$ est continue en tout point de $A$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (caractérisation de la continuité au moyen des images réciproques d'ouverts)</span>

$f : A \subset E \to A' \subset E'$ : alors $f$ est continue sur $A$ ssi la préimage de tout ouvert de $A'$ est un ouvert de $A$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) CN : supposons $f$ continue sur $A$ ; prenons $V$ ouvert de $A'$ ; montrons que $f^{-1}(V)$ est un ouvert de $A$, i.e. que $f^{-1}(V)$ est un voisinage de chacun de ses points. Si $f^{-1}(V) = \emptyset$ : OK. Soit $a \in f^{-1}(V)$ ; comme $f$ est continue en $a$, $\exists V' \in \mathcal{V}(a) \mid f(V') \subset V$, donc $V' \subset f^{-1}(V)$ ; $f^{-1}(V)$ contient un voisinage de $a$.

2) CS : supposons $\forall V$ ouvert de $A'$, $f^{-1}(V)$ ouvert de $A$ ; soit $a \in A$ ; montrons que $f$ est continue en $a$. Soit $V \in \mathcal{V}(f(a))$ ; alors $V$ contient un ouvert $O$ avec $f(a) \in O \subset V$ ; posons $U = f^{-1}(O) \in \mathcal{O}&#95;A(a)$ ; alors <span class="trnote" data-type="inferé" data-page="008verso">$f(U) = f(f^{-1}(O)) \subset O \subset V$ et $U \subset f^{-1}(V)$</span>.

</div>


<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire</span>

$f : A \subset E \to A' \subset E'$ : alors $f$ est continue sur $A$ ssi la préimage de tout fermé de $A'$ est un fermé de $A$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Lemme</span>

Soient $A$ et $B$ deux ensembles non vides, $f : A \to B$, $U \subset B$ ; alors $f^{-1}(\complement_B U) = \complement_A f^{-1}(U)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$x \in f^{-1}(\complement_B U) \Leftrightarrow f(x) \in \complement_B U \Leftrightarrow f(x) \notin U \Leftrightarrow x \notin f^{-1}(U) \Leftrightarrow x \in \complement_A f^{-1}(U)$ ; d'où $f^{-1}(\complement_B U) = \complement_A f^{-1}(U)$.

Démonstration du corollaire : $f$ continue sur $A$ ; soit $F$ fermé de $A'$ ; <span class="trnote" data-type="inferé" data-page="009recto">$f^{-1}(F) = f^{-1}(\complement&#95;{A'} \complement&#95;{A'} F) = \complement_A f^{-1}(\complement&#95;{A'} F) = \complement_A F'$</span> avec $F'$ fermé de $A$ ; donc $f^{-1}(F)$ est un fermé de $A$. Réciproquement, si la préimage de tout fermé de $A'$ est un fermé de $A$, alors l'image réciproque de tout ouvert de $A'$ est un ouvert de $A$ ; donc $f$ est continue.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété (composition)</span>

$f : A \subset E \to F$, $g : B \subset F \to G$, $f(A) \subset B$ : si $f$ est continue sur $A$ et $g$ continue sur $B$, alors $g \circ f$ est continue sur $A$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $O$ ouvert de $G$ ; $g^{-1}(O) = O'$ ouvert de $F$ ; $(g \circ f)^{-1}(O) = f^{-1}(g^{-1}(O)) = f^{-1}(O')$ ouvert de $A$ ; donc $g \circ f$ est continue.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété (composition, cas ponctuel)</span>

$f : A \to F$, $g : B \subset F$, $f(a) = b \in B$ : si $f$ est continue en $a$ et $g$ continue en $b$, alors $g \circ f$ est continue en $a$.

</div>


### Caractérisation locale de l'existence d'une limite en un point et de la continuité en un point

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Rappel</span>

$f : A \to A'$, $A \subset E$, $A' \subset E'$, $a \in A$ : $f$ admet une limite en $a$ : $\forall V \in \mathcal{V}(f(a)),\ \exists U \in \mathcal{O}(a) \mid f(U \cap A) \subset V$ ; $U$ ouvert non vide contenant $a$ ; alors $f$ est continue en $a$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Si $f$ est continue : $\forall V \in \mathcal{V}(f(a)),\ \exists U \in \mathcal{O}(a) \mid f(U \cap A) \subset V$. Prenons $V \in \mathcal{V}(f(a))$ ; <span class="trnote" data-type="inferé" data-page="009verso">$f(U \cap A) \subset V$</span>.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (homéomorphisme)</span>

$A \subset E$, $A' \subset E'$ : on dit que $f : A \to A'$ est un **homéomorphisme de $A$ sur $A'$** si $f$ est bijective, continue ainsi que son inverse ($f$ « bicontinue »).

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Règle</span>

Lorsque $f$ est continue, $A \to A'$ : l'image directe d'un ouvert (d'un fermé) de $A$ n'est pas en général un ouvert (ou un fermé). Par contre, lorsque $f$ est un homéomorphisme, alors l'image de tout ouvert de $A$ est un ouvert de $A'$ (et la réciproque $A' \to A$ vaut aussi).

</div>

## VI. Utilisation des suites : suites convergentes, suites extraites et caractérisation de l'adhérence et de la continuité en un point (un moyen des suites)

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (suite)</span>

On appelle **suite à valeurs dans un evn $E$** toute application de $\mathbb{N}$ dans $E$ : $u : \mathbb{N} \to E$, $n \mapsto u_n$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

<span class="trnote" data-type="illisible" data-page="009verso">si P infini, P = {n_0 < n_1 < ...} alors on identifie ... l'application ... avec l'écriture (u_{n_i})_i ... lorsque P infini ... on ne restreint pas la généralité, on définit x : N → E, n ↦ x_n</span> ; $x = (x_n)&#95;{n \in \mathbb{N}}$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (convergence d'une suite)</span>

$(x_n)&#95;{n \in \mathbb{N}} \in E^\mathbb{N}$ : on dit que la suite $(x_n)$ **converge vers $\ell$** si $\exists \ell \in E,\ \forall V \in \mathcal{V}(\ell),\ \exists n_0 \in \mathbb{N} \mid \forall n \geq n_0,\ x_n \in V$.

</div>


<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Conséquence</span>

Si $\ell$ existe, alors $\ell$ est unique. Lorsque $(x_n)$ n'est pas convergente, on dit qu'elle est **divergente**.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (suite extraite)</span>

$(x_n)&#95;n$ suite à valeurs de $E$ : on appelle **suite extraite de $(x_n)$** (ou sous-suite de $(x_n)$) toute suite $(y_m)&#95;m$ telle que $\exists \varphi$ injection strictement croissante de $\mathbb{N}$ dans $\mathbb{N}$, $\forall n,\ y_n = x&#95;{\varphi(n)}$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (valeur d'adhérence)</span>

$(x_n)&#95;n \in E^\mathbb{N}$ : on dit que $\lambda$ est **valeur d'adhérence** de la suite $(x_n)$ si $\forall V \in \mathcal{V}(\lambda),\ \forall N \in \mathbb{N},\ \exists n \geq N \mid u_n \in V$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (suite de Cauchy)</span>

$(x_n)&#95;n \in E^\mathbb{N}$ : on dit que $(x_n)$ est **de Cauchy** si $\forall \varepsilon > 0,\ \exists n_0 \mid \forall p,q \geq n_0,\ d(x_p, x_q) \leq \varepsilon$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$(x_n)&#95;n \in E^\mathbb{N}$ telle que $\forall n,\ x_n \in A \subset E$ ; si $\lim x_n = \lambda$ alors $\lambda \in \bar{A}$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $V \in \mathcal{V}(\lambda)$ ; $\exists n_0 \mid \forall n \geq n_0,\ u_n \in V$ ; or $u_n \in A$ ; d'où $\forall n \geq n_0,\ u_n \in V \cap A \neq \emptyset$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Soit $(x_n)&#95;n \in E^\mathbb{N}$ une suite convergente vers $\lambda$ : alors toute suite extraite de $(x_n)$ converge vers $\lambda$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $\varphi : \mathbb{N} \to \mathbb{N}$ strictement croissante, $y_n = x&#95;{\varphi(n)}$ ; soit $V \in \mathcal{V}(\lambda)$ ; $\exists n_0 \mid \forall n \geq n_0,\ x_n \in V$ ; on prend $V \in \mathcal{V}(\lambda)$, $n_0$ ; et on remarque que $\forall n,\ \varphi(n) \geq n$ ; d'où $\forall n \geq n_0,\ \varphi(n) \geq n_0$ ; d'où <span class="trnote" data-type="inferé" data-page="010recto">$y_n = u&#95;{\varphi(n)} \in V$</span>.

</div>


<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété (caractérisation des valeurs d'adhérence)</span>

$(u_n)&#95;n \in E^\mathbb{N}$ ; alors : $a$ est une valeur d'adhérence de $(u_n)$ ssi

$(\forall N \in \mathbb{N},\ \forall V \in \mathcal{V}(a),\ \exists n \geq N \mid u_n \in V)$

ssi $(\forall N \in \mathbb{N},\ \forall V \in \mathcal{V}(a),\ V \cap &#92;&#123;u_n&#92;&#125;&#95;{n \geq N} \neq \emptyset)$

ssi <span class="trnote" data-type="inferé" data-page="010recto">$a \in \bigcap&#95;{N \geq 0} \overline{&#92;&#123;u_n&#92;&#125;&#95;{n \geq N}}$</span>.

Caractérisation séquentielle : $(u_n)&#95;n \in E^\mathbb{N}$ ; alors $\lim u_n = \lambda$ ssi <span class="trnote" data-type="inferé" data-page="010recto">on définit $(u_n)&#95;n$ et on étudie $\overline{&#92;&#123;u_n&#92;&#125;&#95;{n \geq N}}$</span>.

</div>


<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$a$ v.a. de $(u_n)$ : $\forall V \in \mathcal{V}(a),\ \forall N \in \mathbb{N},\ \exists n \geq N \mid u_n \in V$ ;

$\exists V \in \mathcal{O}(a),\ \forall N \in \mathbb{N},\ \exists n \geq N \mid u_n \in V$ ;

d'où <span class="trnote" data-type="inferé" data-page="010verso">$\forall V \in \mathcal{V}(a),\ &#92;&#123;n \in \mathbb{N} \mid u_n \in V&#92;&#125;$ est infini</span> ;

2) supposons $\exists V \in \mathcal{V}(a)$ tel que $&#92;&#123;n \in \mathbb{N} \mid u_n \in V&#92;&#125; \subset &#92;&#123;0, \dots, N&#92;&#125;$ fini ; alors <span class="trnote" data-type="inferé" data-page="010verso">$\exists V' \in \mathcal{V}(a),\ \exists N \in \mathbb{N} \mid \forall n \geq N,\ u_n \notin V'$</span> ; et enfin $\exists V \in \mathcal{V}(a),\ \exists N \in \mathbb{N} \mid \forall n \geq N,\ u_n \notin V$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$a$ est une valeur d'adhérence de $(u_n)$ ssi

$(\forall N \in \mathbb{N},\ \forall V \in \mathcal{V}(a),\ \exists n \geq N \mid u_n \in V)$

ssi $(\forall N \in \mathbb{N},\ \forall V \in \mathcal{V}(a),\ V \cap &#92;&#123;u_n&#92;&#125;&#95;{n \geq N} \neq \emptyset)$

ssi <span class="trnote" data-type="inferé" data-page="010verso">$a \in \bigcap&#95;{N \geq 0} \overline{&#92;&#123;u_n&#92;&#125;&#95;{n \geq N}}$</span>.

Caractérisation séquentielle : $(u_n)&#95;n \in E^\mathbb{N}$ ; alors $\lim u_n = \lambda$ ssi <span class="trnote" data-type="inferé" data-page="010verso">on étudie $\overline{&#92;&#123;u_n&#92;&#125;&#95;{n \geq N}}$</span>.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$(u_n)&#95;n \in E^\mathbb{N}$ : si $(u_n)$ converge, alors $(u_n)$ est une suite de Cauchy, c'est-à-dire $d(u_n, u_p)$ converge vers 0.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

CS : soit $\varphi : \mathbb{N} \to \mathbb{N}$ strictement croissante ; $\forall V \in \mathcal{V}(\lambda),\ \exists n_0 \mid \forall n \geq n_0,\ u&#95;{\varphi(n)} \in V$ ; on prend $V \in \mathcal{V}(\lambda)$, $n_0$ ; on pose $n_1 = \max(N, n_0)$ ; $n&#95;{i+1} = \varphi(n_i) \geq n_i$ ; d'où <span class="trnote" data-type="inferé" data-page="010verso">$u&#95;{n_i} \in V$</span>.

Écriture : $(u_n)$ converge vers $\lambda$ : $\forall V \in \mathcal{V}(\lambda),\ \exists n_0 \mid \forall n \geq n_0,\ u_n \in V$ ;

cas particulier $(B(a, \frac{1}{n+1}))&#95;{n \geq 0}$ SFV de $a$ :

$\forall \varepsilon > 0,\ \exists n_0 \mid \forall n \geq n_0,\ u_n \in B(\lambda, \varepsilon)$ ;

$\forall \varepsilon > 0,\ \exists n_0 \mid \forall n \geq n_0,\ &#92;&#124;u_n - \lambda&#92;&#124; < \varepsilon$.

<span class="trnote" data-type="illisible" data-page="010verso">Construction de $\varphi$ : on prend $B(\lambda, 1)$ ; $y = \varphi(0)$ tel que $u&#95;{\varphi(0)} \in B(\lambda, 1)$ ; $\exists \varphi \geq \varphi(0)+1$ tel que $u&#95;{\varphi(1)} \in B(\lambda, 1/2)$ ; $\varphi(1) = \min&#92;&#123;\varphi \geq \varphi(0)+1 \mid u&#95;\varphi \in B(\lambda, 1/2)&#92;&#125;$ ; $\varphi(1) > \varphi(0)$ ; $&#92;&#124;u&#95;{\varphi(1)} - \lambda&#92;&#124; \leq 1/2$ ; ... $\Pi(n)$ strictement croissante ; avec $\Pi(n) \in B(\lambda, 1/n)$ ; $&#92;&#124;u&#95;{\Pi(n)} - \lambda&#92;&#124; \to 1/n$ ; $N = \varphi(n+1) = \dots$</span>

</div>


<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo (fin)</span>

Soit $a$ une valeur d'adhérence de la suite $(u_n)$. $\forall n \in \mathbb{N}$, $\exists p \in \mathbb{N}$ tel que $\varphi(n-1)+1 \leq p$ et :

$$
\|u_p - a\| \leq \frac{1}{n}
$$

Comme $\varphi(n) \geq \varphi(n-1)$ :

$$
\|u_{\varphi(n)} - a\| \leq \frac{1}{n}
$$

d'où $(u&#95;{\varphi(n)}) \to a$ : on prend $\varepsilon > 0$ et $n_0$ tel que $\frac{1}{n_0} \leq \varepsilon$ ; alors $\forall n \geq n_0$, $\frac{1}{n} \leq \varepsilon$, donc :

$$
\forall n \geq n_0,\quad \|u_{\varphi(n)} - a\| \leq \frac{1}{n} \leq \frac{1}{n_0} \leq \varepsilon
$$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Si $(u_n)$ converge vers $a \in E$, alors $a$ est valeur d'adhérence de cette suite.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

Soit $\varphi = \mathrm{id}&#95;{\mathbb{N}}$ : $u&#95;{\varphi(n)} = u_n \to a$.

<span class="trnote" data-type="illisible" data-page="011recto">Supposons qu'il existe $b \in E$, $b \neq a$, valeur d'adhérence de la suite ; alors il existerait $\psi : \mathbb{N} \to \mathbb{N}$ strictement croissante telle que $u&#95;{\psi(n)} \to b$.</span>

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Soit $(u_n) \in A^{\mathbb{N}}$ avec $A \subset E$ (i.e. $\forall n$, $u_n \in A$). Alors toute valeur d'adhérence de $(u_n)$ est dans $\bar{A}$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

Soit $\lim&#95;{n \to +\infty} u_n = a \in \bar{A}$. Alors :

$$
\forall \varepsilon > 0,\quad B(a, \varepsilon) \cap A \neq \emptyset
$$

et $\forall n \in \mathbb{N}$, $\exists u_n \in A$ tel que $u_n \in B(a, \frac{1}{n+1}) \cap A$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème (caractérisation séquentielle de l'adhérence)</span>

Soit $E$ un evn, $A \subset E$, $a \in E$. Alors :

$$
a \in \bar{A} \iff \exists\, (u_n) \in A^{\mathbb{N}},\quad u_n \to a
$$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

CS : $(u_n) \in A^{\mathbb{N}}$, $(u_n) \to a$. $\forall \varepsilon > 0$, $\exists n_0 \in \mathbb{N}$, $\forall n \geq n_0$, $&#92;&#124;u_n - a&#92;&#124; \leq \varepsilon$ (où $W(\varepsilon)$ désigne un tel rang), donc $B(a, \varepsilon) \cap A \neq \emptyset$.

CN : $\forall n \in \mathbb{N}$, $A \cap B(a, \frac{1}{n+1}) \neq \emptyset$ ; donc $\exists u_n \in A \cap B(a, \frac{1}{n+1})$ ; alors :

$$
\lim_{n \to +\infty} u_n = a \quad \text{car} \quad \|u_n - a\| \leq \frac{1}{n+1} \xrightarrow[n \to +\infty]{} 0
$$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

<span class="trnote" data-type="illisible" data-page="011recto">ex de chose : $E, F$ deux ev, $\varphi : E \to F$ (application linéaire) $x \mapsto \varphi(x) \in F$ ; alors $\exists&#92;&#44; x : \mathbb{N} \to A$, $n \mapsto x_n \in A \cap B(a, \frac{1}{n+1})$</span>

</div>


<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème (caractérisation séquentielle des limites)</span>

Soit $f : A \subset E \to E'$, $a \in \bar{A}$, $\ell \in E'$. Alors $\lim&#95;{x \to a} f = \ell$ ssi pour toute suite $(u_n) \in A^{\mathbb{N}}$ telle que $u_n \to a$, la suite $(f(u_n))$ converge vers $\ell$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

Supposons $\lim f = \ell$ et prenons $(u_n) \in A^{\mathbb{N}}$ convergeant vers $a$. On veut montrer que $f(u_n) \to \ell$.

$\forall V \in \mathcal{V}(\ell)$, $\exists \varepsilon > 0$ tel que $B(\ell, \varepsilon) \subset V$. Comme $\lim f = \ell$, $\exists U \in \mathcal{V}(a)$ tel que $f(U \cap A) \subset V$. Comme $u_n \to a$, $\exists n_0 \in \mathbb{N}$, $\forall n \geq n_0$, $u_n \in U$, donc $f(u_n) \in V$.

Réciproquement (contraposée) : $\exists V \in \mathcal{V}(\ell)$ tel que $\forall U \in \mathcal{V}(a)$, $f(u_n) \notin V$. Pour $U = B(a, \frac{1}{n_0+1}) \cap A \neq \emptyset$, $\exists n \geq n_0$ tel que $u_n \in B(a, \frac{1}{n_0+1}) \cap A$ et $f(u_n) \notin V$ (car sinon on définirait ainsi une suite $(u_n) \in A^{\mathbb{N}}$ telle que $\lim u_n = a$ et $\lim f(u_n)$ ne converge pas vers $\ell$).

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Corollaire</span>

$E$ evn, $a \in \bar{A}$, $f : A \to E'$ : $f$ admet une limite en $a$ ssi pour toute suite $(u_n) \in A^{\mathbb{N}}$ qui converge, $(f(u_n))&#95;n$ converge.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

CN évidente. Pour l'unicité de la limite : si $(u_n) \to a$ et $(v_n) \to a$, on pose $w&#95;{2p} = u&#95;{2p}$ et $w&#95;{2p+1} = v&#95;{2p+1}$ ; car $(w&#95;{2n})$ et $(w&#95;{2n+1})$ convergent, la suite $(w_n)$ converge, et $(w&#95;{2n})$ a pour limite $\ell$, $(w&#95;{2n+1})$ a pour limite $\ell' = \ell$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

Soit $A \subset E$ et $a \in A$. $f : A \to E'$ est continue en $a$ ssi pour toute suite $(u_n) \in A^{\mathbb{N}}$ telle que $u_n \to a$, on a $f(u_n) \to f(a)$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

Limite de $f$ utilisée : caractérisation par les suites convergentes : $\lim&#95;{x \to a} f(x) = f(a)$.

</div>


<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Soit $f : A \subset E \to E'$, $a \in A$, $f$ continue en $a$. Si $(u_n) \in A^{\mathbb{N}}$ telle que $u_n \to a$, alors la suite $(f(u_n))$ converge vers $f(a)$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

<span class="trnote" data-type="inferé" data-page="012recto">Soit $\varepsilon > 0$. $f$ continue en $a$ : $\exists \delta > 0$, $\forall x \in A$, $&#92;&#124;x - a&#92;&#124; \leq \delta \Rightarrow &#92;&#124;f(x) - f(a)&#92;&#124; \leq \varepsilon$. Or $u_n \to a$ : $\exists n_0$, $\forall n \geq n_0$, $&#92;&#124;u_n - a&#92;&#124; \leq \delta$. On en déduit la convergence de $(f(u_n))$ vers $f(a)$.</span>

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Soit $(u_n) \in E^{\mathbb{N}}$. Si $a$ est valeur d'adhérence de $(u_n)$, alors il existe une sous-suite de $(u_n)$ qui converge vers $a$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

Soit $\varphi : \mathbb{N} \to \mathbb{N}$ strictement croissante telle que $u&#95;{\varphi(n)} \to a$. Soit $(v_n)$ une sous-suite ; $\exists \psi$ strictement croissante telle que $\varphi(\psi(n)) \to a$, donc $(u&#95;{\varphi(\psi(n))})$ est une suite extraite de $(u_n)$ qui converge vers $a$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$E$ evn, $(u_n)$ suite à valeurs dans $E$ : si $a$ est valeur d'adhérence de $(u_n)$, alors $a \in \overline{u(\mathbb{N})}$.

</div>

<div class="bloc contre-exemple" markdown="1">

<span class="bloc-titre">Contre-exemple</span>

$u_0 = 1$, $u_n = 2$ si $n \geq 1$ : alors $1 \in \overline{u(\mathbb{N})}$, mais $1$ n'est pas valeur d'adhérence de $(u_n)$. Soit $V = B(1, \frac{1}{2})$ : $\forall n \geq 1$, $u_n \notin V$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$E$ evn, $(u_n)$ suite à valeurs dans $E$ : $(u_n)$ est une suite de Cauchy ssi 1) $(u_n)$ est bornée et 2) $\Delta(u_n) \to 0$, où :

$$
\Delta(A) = \sup\{\|x - y\| \mid (x,y) \in A^2\} \quad (\text{si } A \text{ borné})
$$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

Soit $\varepsilon \in \mathbb{R}&#95;+^&#42;$, $\exists n_0 \in \mathbb{N}$, $\forall p, q \in \mathbb{N}$, $p \geq n_0$ : $&#92;&#124;u_p - u_q&#92;&#124; \leq \varepsilon$. $\forall n \geq n_0$, $\Delta(&#92;&#123;u_k&#92;&#125;&#95;{k \geq n})$ est borné. A partie finie de $\mathbb{R}$ donc A borné. $\forall K \in &#92;&#123;0, \ldots, n_0&#92;&#125;$, $\Delta_K$ fini. $\forall n \geq n_0$, $\Delta(u_n) \leq \varepsilon$. Majoration : $\Delta(u&#95;{n_0}) \leq \varepsilon$ donc :

$$
\sup\{\|u_p - u_q\|\} \leq \varepsilon
$$

</div>


## VII. Algèbres normées

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition ($\mathbb{K}$-algèbre)</span>

Soit $\mathbb{K} \subset \mathbb{C}$. On appelle **algèbre** sur le corps $\mathbb{K}$ (ou $\mathbb{K}$-algèbre) tout triplet $(\mathcal{A}, +, \times, \cdot)$ muni d'une application bilinéaire. Compatibilité de $(\mathcal{A}, +, \times, \cdot)$ :

$$
a \times (b + d) = a \times b + a \times d, \quad \forall \lambda \in \mathbb{K},\ \lambda \cdot d = \lambda d
$$

- $(x,y) \mapsto x \times y$ et $(\lambda, x) \mapsto \lambda \cdot x$
- $\times$ est associative et commutative
- $\times$ et $\cdot$ sont compatibles
- $1&#95;{\mathcal{A}} \in \mathcal{A}$ : $1 \times x = x \times 1 = x$, donc $1&#95;{\mathcal{A}}$ est neutre.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition (algèbre normée)</span>

Soit $\mathbb{K}$ une algèbre. On dit que $\mathcal{A}$ est une **algèbre normée** si $&#92;&#124;\cdot&#92;&#124; : \mathcal{A} \to \mathbb{R}&#95;+$ est une norme d'algèbre, i.e. :

$$
\forall x, y \in \mathcal{A},\quad \|x \times y\| \leq \|x\|\, \|y\|
$$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque (culture générale)</span>

<span class="trnote" data-type="illisible" data-page="012verso">On appelle sous-algèbre (ou sous-algèbre normée) de $\mathcal{A}$ toute partie $\mathcal{B} \subset \mathcal{A}$ telle que : 1) … 2) $\forall (x,y) \in \mathcal{B}^2$, $&#92;&#124;x \times y&#92;&#124; \leq &#92;&#124;x&#92;&#124; &#92;&#124;y&#92;&#124;$ ; 3) $\forall (x,y)$, $&#92;&#124;\cdot&#92;&#124;(x \times y) \leq &#92;&#124;x&#92;&#124; + &#92;&#124;y&#92;&#124;$</span>

</div>

<div class="trnote-bloc" data-type="corrigé" data-page="012verso" data-note="bloc « ex : d(x,y)=|x−y|/(1+|x−y|), inégalité triangulaire » supprimé : le scan 012verso contient la résolution rédigée de cet exercice (corrigé) — jamais publié (règle du dépôt : seules les parties cours et les énoncés d'exercices sont publiés)"></div>

## VIII. Applications uniformément continues et lipschitziennes

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition (uniformément continue, evn)</span>

Soit $f : A \subset E \to E'$ (avec $(E, &#92;&#124;\cdot&#92;&#124;&#95;E)$, $(E', &#92;&#124;\cdot&#92;&#124;&#95;{E'})$ evn). On dit que $f$ est **uniformément continue** sur $A$ si :

$$
\forall \varepsilon > 0,\ \exists \delta > 0,\ \forall (x,y) \in A^2,\quad \|x-y\|_E \leq \delta \Rightarrow \|f(x) - f(y)\|_{E'} \leq \varepsilon
$$

(concept métrique). $(E,d)$, $(E',d')$ espaces métriques, $f : E \to E'$ uniformément continue sur $E$ si :

$$
\forall \varepsilon > 0,\ \exists \delta > 0,\ \forall (x,y) \in E^2,\quad d(x,y) \leq \delta \Rightarrow d'(f(x), f(y)) \leq \varepsilon
$$

</div>


<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété (formulation avec le diamètre)</span>

$f : A \subset E \to E'$ est uniformément continue sur $A$ ssi :

$$
\forall \varepsilon > 0,\ \exists \delta > 0,\ \forall X \subset A,\quad \Delta(X) \leq \delta \Rightarrow \Delta(f(X)) \leq \varepsilon
$$

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème (caractérisation de la continuité uniforme au moyen des suites)</span>

$f : A \subset E \to E'$ : $f$ est uniformément continue sur $A$ ssi pour tout couple $((u_n), (v_n)) \in (A^{\mathbb{N}})^2$ tel que $u_n - v_n \to 0$, on a $f(u_n) - f(v_n) \to 0$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

Si $f$ est uniformément continue et $(u_n, v_n) \in A^{\mathbb{N}}$ avec $d(u_n, v_n) \to 0$, alors $d'(f(u_n), f(v_n)) \to 0$ : $\forall \varepsilon > 0$, $\exists \delta$, $\exists n_0$, $\forall n \geq n_0$, $&#92;&#124;u_n - v_n&#92;&#124;&#95;E \leq \delta$, donc $&#92;&#124;f(u_n) - f(v_n)&#92;&#124;&#95;{E'} \leq \varepsilon$.

Réciproquement : $\forall \varepsilon > 0$, supposons par l'absurde $\exists (x_0, y_0) \in A^2$ avec $&#92;&#124;x_0 - y_0&#92;&#124;&#95;E \leq \delta$ et $&#92;&#124;f(x_0) - f(y_0)&#92;&#124;&#95;{E'} \geq \varepsilon$. Pour $\delta = \frac{1}{n}$, on construit $u_n, v_n \in A$ tels que $&#92;&#124;u_n - v_n&#92;&#124;&#95;E \leq \frac{1}{n}$ et $&#92;&#124;f(u_n) - f(v_n)&#92;&#124;&#95;{E'} \geq \varepsilon$ ; alors $\forall n$, $&#92;&#124;f(u_n) - f(v_n)&#92;&#124; \geq \varepsilon$, avec $(f(u_n) - f(v_n)) \not\to 0$.

</div>

<div class="trnote-bloc" data-type="corrigé" data-page="013recto" data-note="bloc « ex : x↦x² non UC sur R, x↦sin x UC » supprimé : le scan 013recto contient la résolution rédigée (suites x_n, y_n) — jamais publié (règle du dépôt)"></div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$f : A \subset E \to E'$, $A' \subset E'$, $g : A' \to E''$ : si $f$ UC sur $A$ et $g$ UC sur $A'$, alors $g \circ f$ est UC sur $A$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

Soit $\varepsilon > 0$. $g$ UC sur $A'$ : $\exists \delta' > 0$, $\forall (x,y) \in A'^2$, $d'(x,y) \leq \delta' \Rightarrow d(g(x), g(y)) \leq \varepsilon$. $f$ UC sur $A$ : $\exists \delta > 0$, $\forall (x,y) \in A^2$, $&#92;&#124;x-y&#92;&#124;&#95;E \leq \delta \Rightarrow d'(f(x), f(y)) \leq \delta'$, donc $d(g(f(x)), g(f(y))) \leq \varepsilon$. Donc $\forall \varepsilon > 0$, $\exists \delta > 0$, $\forall (x,y) \in A^2$, $d(x,y) \leq \delta \Rightarrow d(g(f(x)), g(f(y))) \leq \varepsilon$.

</div>


<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque (rappels)</span>

Si $f$ admet un module de continuité, alors $f$ est continue uniformément (CU = module de continuité).

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$f : A \subset E \to E'$ uniformément continue sur $A$ alors $f$ est continue sur $A$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition (lipschitzienne, contractante)</span>

Soit $f : A \subset E \to E'$. On dit que $f$ est **lipschitzienne** sur $A$ si :

$$
\exists k \geq 0,\ \forall (x,y) \in A^2,\quad \|f(x) - f(y)\|_{E'} \leq k\, \|x-y\|_E
$$

On dit que $f$ est $k$-lipschitzienne, avec $k \in [0, +\infty[$. On dit que $f$ est **contractante** si $k \in [0, 1[$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque (conséquence)</span>

$f$ lipschitzienne sur $A$ $\Rightarrow$ $f$ UC sur $A$ $\Rightarrow$ $f$ continue sur $A$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque (rappel du théorème de Heine)</span>

$f : [a,b] \to \mathbb{R}$ continue alors $f$ est uniformément continue sur $[a,b]$. Exemple : $f : [0,1] \to \mathbb{R}$, $x \mapsto x^2 \sin\frac{1}{x}$ ($x \neq 0$), $f(0) = 0$ : $f \in \mathcal{C}([0,1], \mathbb{R})$ donc UC sur $[0,1]$.

<span class="trnote" data-type="corrigé" data-page="013verso">la question « Lipschitzienne ? » et sa résolution rédigées sur le scan 013verso (majoration de |f(x)−f(y)|/|x−y|, suite x_n = 1/((n+1/2)π)) ont été supprimées — jamais de résolution publiée (règle du dépôt)</span>

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$f : A \to E'$, $g : A' \subset E' \to E''$ avec $f(A) \subset A'$ : si $f$ est $k$-lipschitzienne et $g$ est $k'$-lipschitzienne, alors $g \circ f$ est $kk'$-lipschitzienne. Si $f$ lip et $g$ lip, alors $g \circ f$ lip.

</div>


## IX. Produit fini d'evn, topologie produit

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème (normes sur un produit fini)</span>

$(E_i, N_i)$ pour $i \in [1,p]$, $p$ evn. $E = \prod&#95;{i=1}^p E_i$ muni de sa structure d'ev produit. Alors :

$$
N(x) = \max_{i \in [1,p]} N_i(x_i),\quad N'(x) = \sum_{i=1}^p N_i(x_i),\quad N''(x) = \sqrt{\sum_{i=1}^p N_i(x_i)^2}
$$

sont des normes sur $E$, et :

$$
N \leq N'' \leq N' \leq pN
$$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo (inégalité triangulaire pour $N''$)</span>

$\forall i \in [1,p]$, $N_i(x_i + y_i) \leq N_i(x_i) + N_i(y_i)$. Par Cauchy-Schwarz :

$$
N''(x+y)^2 = \sum_{i=1}^p N_i(x_i+y_i)^2 \leq \sum_{i=1}^p N_i(x_i)^2 + \sum_{i=1}^p N_i(y_i)^2 + 2\sum_{i=1}^p N_i(x_i) N_i(y_i) \leq \left(\sqrt{\sum N_i(x_i)^2} + \sqrt{\sum N_i(y_i)^2}\right)^2
$$

d'où $N''(x+y) \leq N''(x) + N''(y)$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque (terminologie)</span>

Lorsque $E$ est muni de $N, N', N''$ (ou $N$), on dit que $E$ est le produit du $p$-uplet $(E_i, N_i)$. Le choix de $N, N', N''$ ou $N$ n'a aucune importance théorique car ce sont des normes équivalentes.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

$E$ ev, $N, N'$ deux normes équivalentes sur $E$. Soit $A \subset E$. Alors $A$ est ouvert pour $(E, N')$ ssi $A$ est ouvert pour $(E, N)$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

Soit $a, b \in \mathbb{R}&#95;+^&#42;$ tels que $aN \leq N' \leq bN$. Montrons que $A$ ouvert pour $(E, N')$ implique $A$ ouvert pour $(E, N)$. On a montré que $\forall x \in A$, $\exists r > 0$, $B&#95;{N'}(x, r) \subset A$. $\forall y \in B_N(x, \frac{r}{b})$ : $N'(x, y) \leq b&#92;&#44; N(x,y) \leq r$, donc $y \in B&#95;{N'}(x, r) \subset A$. Ainsi $\forall x \in A$, $\exists \frac{r}{b} > 0$ tel que $B_N(x, \frac{r}{b}) \subset A$, donc $y \in A$.

</div>


<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition</span>

$(E_i, N_i)$ pour $i \in [1,p]$, $E = \prod&#95;{i=1}^p E_i$ produit des evn. $A \subset E$ est ouvert si $A = \emptyset$ ou si $\forall x \in A$, $\exists r > 0$, $B_N(x, r) \subset A$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque (marge)</span>

<span class="trnote" data-type="illisible" data-page="014verso">l'unicité de la norme $N$ : $D(u(x,y)) = D&#95;{\mathrm{prod}}(x,y)$</span>

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition (ouvert élémentaire)</span>

$(E_i, N_i)$ pour $i \in [1,p]$, $E = \prod&#95;{i=1}^p E_i$. On appelle **ouvert élémentaire** de $E$ toute boîte de la forme $\prod&#95;{i=1}^p A_i$ où $\forall i$, $A_i$ est ouvert de $N_i$. Les $\prod A_i$ sont ouverts pour la topologie produit.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

Tout ouvert élémentaire de $E$ est un ouvert de $E$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

Soit $A = \prod&#95;{i=1}^p A_i$ un ouvert élémentaire. Forme topologique : $B_N(x, r) = &#92;&#123;y \in E : N(x,y) < r&#92;&#125; = \prod&#95;{i=1}^p B&#95;{N_i}(x_i, r)$. Si $A = \emptyset$, c'est fini. Sinon $\forall x = (x_i) \in A$, $\forall i \in [1,p]$, $\exists r_i > 0$ tel que $B&#95;{N_i}(x_i, r_i) \subset A_i$. Soit $r = \min&#95;{i \in [1,p]} r_i > 0$ ; alors :

$$
B_N(x, r) = \prod_{i=1}^p B_{N_i}(x_i, r) \subset \prod_{i=1}^p A_i = A
$$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$(E_i, N_i)$ pour $i \in [1,p]$, $E = \prod E_i$, $A \subset E$ : $A$ est ouvert ssi $A$ est réunion d'ouverts élémentaires.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

CS : un ouvert élémentaire est un ouvert. CN : $A$ ouvert, $\forall x \in A$, $\exists r_x > 0$ tel que $B_N(x, r_x) \subset A$ ; donc :

$$
A = \bigcup_{x \in A} B_N(x, r_x)
$$

est une réunion d'ouverts élémentaires.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque (topologie produit)</span>

$(E_i, \mathcal{T}&#95;i)$ $p$ espaces topologiques, $E = \prod E_i$. On appelle **topologie produit** de $E$ la topologie $\mathcal{T} = \mathcal{T}&#95;1 \times \cdots \times \mathcal{T}&#95;p$ (vérifiant les axiomes d'une topologie, engendrée par les ouverts élémentaires $\prod A_i$).

</div>


<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$E_1, E_2$ deux evn : $A_1 \times A_2$ est ouvert de $E_1 \times E_2$ ssi $\forall i \in &#92;&#123;1,2&#92;&#125;$, $A_i$ est ouvert de $E_i$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

1) CS : $A_i$ ouvert $\Rightarrow$ $A_1 \times A_2$ ouvert de $E$. Soit $(x,y) \in A_1 \times A_2$. $\exists r_1, r_2 > 0$ tels que $B_1(x, r_1) \subset A_1$, $B_2(y, r_2) \subset A_2$. Soit $r = \min(r_1, r_2)$ ; alors :

$$
B((x,y), r) = B_1(x, r) \times B_2(y, r) \subset A_1 \times A_2
$$

2) CN : les projections $p_i : E_1 \times E_2 \to E_i$ sont continues et $A_1 \times A_2 = (A_1 \times E_2) \cap (E_1 \times A_2) = p_1^{-1}(A_1) \cap p_2^{-1}(A_2)$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Corollaire</span>

$(E_i, N_i)$ pour $i \in [1,p]$, $p$ evn, $\forall i$, $A_i \subset E_i$ : $\prod&#95;{i=1}^p A_i$ est ouvert de $E$ ssi $\forall i$, $A_i$ est ouvert de $E_i$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition (voisinage dans un produit)</span>

$(E_i, N_i)$ pour $i \in [1,p]$, $E = \prod&#95;{i=1}^p E_i$. Soit $u = (u_1, \ldots, u_p) \in E$. On appelle **voisinage** de $u$ tout produit $\prod&#95;{i=1}^p V_i$ où $V_i \subset E_i$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Tout ouvert élémentaire d'un point est un voisinage de ce point.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

Soit $O = \prod O_i$ ouvert élémentaire contenant $u = (u_i)$ ; chaque $O_i$ est ouvert et contient $u_i$, donc $O$ est un voisinage de $u$ : $\prod O_i \subset V$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Tout voisinage de $u \in \prod E_i$ admet un ouvert élémentaire comme sous-ensemble ; l'ensemble des ouverts élémentaires d'un point est un **système fondamental de voisinages** (SFV) de ce point.

</div>


<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$(E_i, N_i)$ pour $i \in [1,p]$, $p$ evn, $A \subset E = \prod&#95;{i=1}^p E_i$. Alors $A$ est ouvert ssi :

$$
\forall a = (a_1, \ldots, a_p) \in A,\ \exists r_1, \ldots, r_p > 0,\quad \prod_{i=1}^p B_{N_i}(a_i, r_i) \subset A
$$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

1) CN : $A$ ouvert. $\forall a \in A$, $\exists r > 0$ tel que $B_N(a, r) \subset A$. Or $B_N(a, r) = \prod&#95;{i=1}^p B&#95;{N_i}(a_i, r)$, qui est un ouvert élémentaire. 2) CS : si pour tout $a \in A$ il existe $\prod O_i \subset A$ avec $O_i$ ouvert, alors $A$ est réunion d'ouverts, donc ouvert.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$E_1, E_2$ deux evn, $F_i \subset E_i$ fermés de $E_i$ : alors $F_1 \times F_2$ est fermé de $E_1 \times E_2$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

$F_1 \times F_2 = (F_1 \times E_2) \cap (E_1 \times F_2)$, intersection finie de fermés (images réciproques des fermés $F_i$ par les projections continues).

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Corollaire</span>

$(E_i, N_i)$ pour $i \in [1,p]$, $p$ evn, $\forall i$, $F_i \subset E_i$ fermé de $E_i$ : alors $\prod&#95;{i=1}^p F_i$ est fermé de $E$.

</div>

<div class="bloc exemple" markdown="1">

<span class="bloc-titre">Exemple (adhérence d'un produit)</span>

$\overline{A \times B} = \bar{A} \times \bar{B}$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

$A \times B \subset \bar{A} \times \bar{B}$ donc $\overline{A \times B} \subset \bar{A} \times \bar{B}$ car $\bar{A} \times \bar{B}$ est fermé. Réciproquement, soit $(x,y) \in \bar{A} \times \bar{B}$ ; montrons que $\forall W \in \mathcal{V}((x,y))$, $W \cap (A \times B) \neq \emptyset$. $\forall V_x \in \mathcal{V}(x)$, $V_x \cap A \neq \emptyset$ ; $\forall V_y \in \mathcal{V}(y)$, $V_y \cap B \neq \emptyset$. Tout voisinage $W$ de $(x,y)$ contient un ouvert élémentaire $V_x \times V_y \subset W$, et :

$$
(V_x \times V_y) \cap (A \times B) = (V_x \cap A) \times (V_y \cap B) \neq \emptyset
$$

donc $\forall W$, $W \cap (A \times B) \neq \emptyset$, d'où $(x,y) \in \overline{A \times B}$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème (limite dans un produit)</span>

$f : A \subset E \to F = \prod&#95;{i=1}^p F_i$ ($p$ evn). Alors :

$$
\lim_{x \to a} f = \ell \iff \forall i \in [1,p],\ \lim_{x \to a} f_i = \ell_i
$$

où $f(x) = (f_i(x))$ et $\ell = (\ell_i)$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque (rappel)</span>

$\pi_i : F \to F_i$ est linéaire, donc continue.

</div>


<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo (fin du théorème précédent)</span>

1) CS : $\pi_i$ continue et $\lim_a f = \ell$, donc par le théorème de composition des limites, $\lim_a f_i = \pi_i(\ell) = \ell_i$. 2) Réciproque : supposons $\forall i \in [1,p]$, $\lim_a f_i = \ell_i$. Posons $\lambda = (\ell_1, \ldots, \ell_p)$ ; montrons que $\lim_a f = \lambda$, i.e. $\forall V \in \mathcal{V}(\lambda)$, $\exists U \in \mathcal{V}(a)$ tel que $f(U \cap A) \subset V$. Prenons $\prod_i V_i$ (SFV de $\lambda$) ; $\forall i$, $\exists U_i$, $\exists U \in \mathcal{V}(a)$ tel que $f_i(U \cap A) \subset V_i$ ; soit $U = \bigcap_i U_i$ ; alors $f(U \cap A) \subset \prod V_i \subset V$. Donc $\lim_a f = \lambda$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Corollaire</span>

On en déduit le théorème en dimension finie : $f : A \subset E \to \prod&#95;{i=1}^p F_i$, $a \in A$ : $f$ est continue en $a$ ssi $\forall i$, $f_i$ est continue en $a$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

$\lim_a f = f(a)$ ssi $\forall i$, $\lim_a f_i = f_i(a)$, ssi $f$ continue en $a$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Soit $f : A \subset E \to F = \prod&#95;{i=1}^p F_i$. Si $\forall i$, $f_i$ est uniformément continue sur $A$, alors $f$ est uniformément continue sur $A$ (pour $N, N', N''$ sur $F$).

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

Lemme : $f : A \subset E \to F$ (normes équivalentes, cf. supra) est UC pour $(F, N_i)$ ssi $f$ est UC pour $(F, N&#95;\infty)$. Montrons que $f$ UC pour $(F, N&#95;\infty)$ : $\forall \varepsilon > 0$, $\exists \delta > 0$, $\forall (x,y) \in A^2$, $&#92;&#124;x-y&#92;&#124;&#95;E \leq \delta \Rightarrow &#92;&#124;f(x)-f(y)&#92;&#124;&#95;\infty \leq \varepsilon$, donc $&#92;&#124;f(x)-f(y)&#92;&#124; \leq \frac{\varepsilon}{b}$ (changement de norme).

Lemme : $\pi_i : \prod F_i \to F_i$ est 1-lipschitzienne, $\pi_i(x) = x_i$ :

$$
N_i(\pi_i(x) - \pi_i(y)) = N_i(x_i - y_i) \leq \max_{1 \leq k \leq p} N_k(x_k - y_k) = N(x-y)
$$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

La contractance dépend de la norme choisie : elle n'a de sens qu'en dimension finie, où les normes sont équivalentes.

</div>


<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque (rappels, marge)</span>

<span class="trnote" data-type="illisible" data-page="016verso">Rappels : … les projections $\pi_i$ … dans $\prod E_i$ … les ouverts … dimension … bornée … $\pi_i$</span>

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo (fin de la propriété précédente)</span>

1) CN : $f_i = \pi_i \circ f$ ; or la composée de deux fonctions UC est UC. 2) $\mu_i : F_i \to F$, $x \mapsto (0, \ldots, 0, x, 0, \ldots, 0)$ vérifie $N(\mu_i(x_i) - \mu_i(y_i)) = N_i(x_i - y_i)$, $\pi_i \circ \mu_i = \mathrm{id}$, et $f = \sum&#95;{i=1}^p \mu_i \circ f_i$ ; comme $f$ et $g$, $A \subset E \to E'$ UC, alors $f + g$ est UC sur $A$, donc $f$ est UC.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème (convergence dans un produit)</span>

$(E_i, N_i)$ pour $i \in [1,p]$, $p$ evn, $E = \prod&#95;{i=1}^p E_i$. $(u^{(n)}) \in E^{\mathbb{N}}$, $u^{(n)} = (u_i^{(n)})$. Alors :

$$
u^{(n)} \to a = (a_1, \ldots, a_p) \iff \forall i \in [1,p],\ u_i^{(n)} \to a_i
$$

(pour $N, N', N''$ sur $E$).

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

Lemme : $N_a \sim N&#95;\infty$ ; $(u_n) \in E^{\mathbb{N}}$ est $N_a$-Cauchy ssi elle est $N&#95;\infty$-Cauchy. $\forall \varepsilon > 0$, $\exists n_0$, $\forall n \geq n_0$ :

$$
N(u^{(n)} - a) \leq \varepsilon
$$

Or $N(u^{(n)} - a) = \max&#95;{1 \leq k \leq p} N_k(u_k^{(n)} - a_k)$, d'où $\forall n \geq n_0$, $\forall k \in [1,p]$, $N_k(u_k^{(n)} - a_k) \leq \varepsilon$ ; et $\forall n \geq \max(n_1, \ldots, n_p)$, $N(u^{(n)} - a) \leq \varepsilon$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$E = \prod&#95;{i=1}^p E_i$ : $(u^{(n)})$ suite de Cauchy de $E$ (pour $N, N', N''$) ssi $\forall i$, $(u_i^{(n)})$ est suite de Cauchy de $E_i$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$(u^{(n)}) \in (\prod&#95;{i=1}^p E_i)^{\mathbb{N}}$ bornée dans $E$ alors $\forall i \in [1,p]$, $(u_i^{(n)})$ est bornée dans $E_i$.

</div>


<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo (fin)</span>

$$
|a_i - u_i^{(n)}| \text{ borné, donc } \exists \varphi : \mathbb{N} \to \mathbb{N},\ u_{\varphi(n)}^{(n)} \to a_i
$$

</div>

<div class="bloc contre-exemple" markdown="1">

<span class="bloc-titre">Contre-exemple</span>

<span class="trnote" data-type="illisible" data-page="017recto">$u^{(n)} = \big((-1)^n, (-1)^{n+1}\big)$ : $u_1^{(n)}$ et $u_2^{(n)}$ admettent $(1,1)$ comme … mais $(u^{(n)})$ …</span>

</div>

### Quelques exemples de fonctions continues

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$x \mapsto &#92;&#124;x&#92;&#124;$ est 1-lipschitzienne.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

$$
|\|x\| - \|y\|| \leq \|x - y\|
$$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$\varphi : E \times E \to E$, $(x,y) \mapsto x + y$ est 1-lipschitzienne pour $N'$ et 2-lipschitzienne pour $N$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

$$
\|\varphi(x,y) - \varphi(x',y')\| = \|x - x' + y - y'\| \leq \|x-x'\| + \|y-y'\| = N'(x-x', y-y')
$$

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$\psi : \mathbb{K} \times E \to E$, $(\lambda, x) \mapsto \lambda x$ est continue.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

$$
\psi(\lambda, x) - \psi(\lambda_0, x_0) = \lambda x - \lambda_0 x_0 = (\lambda - \lambda_0)x + \lambda_0(x - x_0)
$$

$$
\|\psi(\lambda,x) - \psi(\lambda_0, x_0)\| \leq |\lambda - \lambda_0|\, \|x\| + |\lambda_0|\, \|x - x_0\|
$$

Sur $B((\lambda_0, x_0), r)$ : $&#124;\lambda - \lambda_0&#124; \leq r$ et $&#92;&#124;x - x_0&#92;&#124; \leq r$, donc :

$$
\|\psi(\lambda,x) - \psi(\lambda_0,x_0)\| \leq \max(k, |\lambda_0|)\big(|\lambda - \lambda_0| + \|x - x_0\|\big)
$$

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque (applications partielles)</span>

Soit $A \subset \prod&#95;{i=1}^p E_i = E$ à valeurs dans $F$. On prend $a = (a_1, \ldots, a_p) \in A$. $\forall i \in [1,p]$, on pose :

$$
A_i = \{x_i \in E_i \mid (a_1, \ldots, a_{i-1}, x_i, a_{i+1}, \ldots, a_p) \in A\}
$$

On pose $\varphi&#95;{a_i} : A_i \to F$, $x_i \mapsto f(a_1, \ldots, a&#95;{i-1}, x_i, a&#95;{i+1}, \ldots, a_p)$, application partielle de $f$. On pose $A_i \to A$, $x_i \mapsto (a_1, \ldots, x_i, \ldots, a_p)$.

</div>


<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème (continuité globale et continuité partielle)</span>

« **Continuité globale** » entraîne la « **continuité partielle** » (chaque variable) : $f : A \subset \prod&#95;{i=1}^p E_i \to F$, $a \in A$. Si $f$ est continue en $a$, alors $\forall i \in [1,p]$, $\varphi&#95;{a_i}$ est continue en $a_i$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

Il suffit de vérifier que, pour tout $\varepsilon > 0$ … Comme $f$ continue en $a$ : $\exists \delta$, $\forall x \in A$, $N(x-a) \leq \delta \Rightarrow &#92;&#124;f(x) - f(a)&#92;&#124; \leq \varepsilon$. $\mu_i$ et le théorème de composition des fonctions continues.

</div>

<div class="bloc contre-exemple" markdown="1">

<span class="bloc-titre">Contre-exemple (classique)</span>

$f(x,y) = \frac{xy}{x^2+y^2}$ si $(x,y) \neq (0,0)$, $f(0,0) = 0$ : $f$ n'est pas continue en $(0,0)$ et pourtant chaque application partielle est continue (car $f(x,0) = f(0,y) = 0$).

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$A \subset E$ evn : $d(x, A) = 0 \Leftrightarrow x \in \bar{A}$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

$$
d(y, A) = \inf\{\|x - y\| \mid x \in A\}
$$

1) $\forall y \in A$, $d(y, A) \leq &#92;&#124;x-y&#92;&#124;$ ; 2) $\forall y \in A$, $d(y,A) \leq &#92;&#124;x-y&#92;&#124;$ ; 3) $\forall \varepsilon > 0$, $\exists y \in A$ tel que $d(x,A) \leq &#92;&#124;x-y&#92;&#124; \leq d(x,A) + \varepsilon$.

Montrons $d(x, A) = 0 \Rightarrow x \in \bar{A}$ : $\exists (y_n) \in A^{\mathbb{N}}$ telle que $&#92;&#124;x - y_n&#92;&#124; \to 0$, d'où $x \in \bar{A}$. Or $x \mapsto d(x, A)$ est 1-lipschitzienne ; si $x \in \bar{A}$, $\exists (x_n) \in A^{\mathbb{N}}$, $x_n \to x$, alors $d(x_n, A) = 0$ et par continuité $d(\lim x_n, A) = 0$.

</div>

## X. Parties complètes d'un evn — espaces vectoriels normés complets (les espaces de Banach)

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque (rappel)</span>

Si $(u_n)$ suite de Cauchy dans $A \subset E$ ssi $\forall \varepsilon > 0$, $\exists n_0$, $\forall p \geq n_0$, $&#92;&#124;u&#95;{p+q} - u_p&#92;&#124; \leq \varepsilon$. 2) $(u_n)$ de Cauchy $\Rightarrow$ $\forall n$, $(u_n)$ bornée ; $\Delta \to 0$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition (partie complète)</span>

$A \subset E$ est une **partie complète** de $E$ (sous-ensemble complet) si toute suite de Cauchy d'éléments de $A$ converge dans $A$. C'est un concept lié à la norme de $E$ (espace de Banach).

</div>


<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque</span>

En particulier $A = E$ : on dit que $E$ est **complet** ssi toute suite de Cauchy d'éléments de $E$ converge dans $E$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition (espace de Banach)</span>

On dit que $E$ est un **espace de Banach** si $E$ est un evn complet.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$E$ evn, $A \subset E$, $A$ complète alors $A$ est bornée ($\Delta(\bar{A}) = \Delta(A)$).

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

Prenons $a \in A$. $\forall \varepsilon > 0$, $\exists n_0$, $\forall p \geq n_0$, $\forall q$, $&#92;&#124;u&#95;{p+q} - u_p&#92;&#124; \leq \varepsilon$. $\forall (a,b) \in A^2$, $&#92;&#124;a - b&#92;&#124; \leq &#92;&#124;a - u_n&#92;&#124; + &#92;&#124;u_n - b&#92;&#124; \leq \varepsilon + \Delta(A)$ et $&#92;&#124;b-a&#92;&#124; \leq \varepsilon$. $\forall \varepsilon > 0$, $\Delta(A) \leq \varepsilon + \Delta(A)$ ; A bornée : $\forall a \in A$, $\forall \varepsilon > 0$, … donc $\Delta(\bar{A}) \leq \Delta(A)$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

1) Toute suite convergente est de Cauchy. 2) Toute suite de Cauchy est bornée.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

1) $\lim u_n = a$ : $&#92;&#124;u_n - u_m&#92;&#124; \leq &#92;&#124;u_n - a&#92;&#124; + &#92;&#124;a - u_m&#92;&#124;$. 2) $(u_n)$ de Cauchy : pour $\varepsilon = 1$, $\exists n_0$, $\forall p \geq n_0$, $&#92;&#124;u_p - u&#95;{n_0}&#92;&#124; \leq 1$ ; $\forall p \geq n_0$, $&#92;&#124;u_p&#92;&#124; \leq &#92;&#124;u_p - u&#95;{n_0}&#92;&#124; + &#92;&#124;u&#95;{n_0}&#92;&#124;$, donc :

$$
\|u_n\| \leq \max(\|u_0\|, \ldots, \|u_{n_0-1}\|, \|u_{n_0}\| + 1)
$$

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

$(u_p)$ suite de Cauchy d'éléments de $A \subset E$ admettant une valeur d'adhérence $a$ : alors $(u_n)$ converge vers $a$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

$\Delta(&#92;&#123;u_n&#92;&#125;) \to 0$. $\forall \varepsilon > 0$, $\exists n_0$, $\forall n \geq n_0$, $\Delta(\overline{U_n}) \leq \varepsilon$. Or $u_n \in \overline{U_n}$ et $a \in \bigcap&#95;{p \geq 0} \overline{U_p}$ :

$$
\|u_n - a\| \leq \Delta(\overline{U_n}) = \Delta(\{u_n\}) \leq \varepsilon
$$

</div>


<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$E$ evn, $A \subset E$ partie complète de $E$ alors $A$ est une partie fermée de $E$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

On veut montrer que $A$ contient les limites de ses suites convergentes. Prenons $(x_n)$ suite convergente d'éléments de $A$, dans $E$ ($A \subset E$) : alors $(x_n)$ est une suite de Cauchy d'éléments de $A$ ; or $A$ est complète, donc $x_n \to y \in A$ ; en vertu de l'unicité de la limite, $x = y \in A$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Soit $(A_i)&#95;i$ une famille de parties complètes de $E$ : alors $\bigcap_i A_i$ est une partie complète de $E$ (si non vide).

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

Soit $A = \bigcap_i A_i$. Soit $(x_p)$ suite de Cauchy d'éléments de $A_i$ : de $\forall i$, $(x_p)$ suite de Cauchy d'éléments de $A_i$ donc $(x_n) \to a_i \in A_i$ (car $E$ complet) ; mais par unicité de la limite, $a_i = a_j = a \in \bigcap_i A_i$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$E$ evn, $A$ complète de $E$, $B \subset A$, $B$ fermée de $E$ : alors $B$ est une partie complète de $E$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

Prenons $(y_n) \in B^{\mathbb{N}}$ suite de Cauchy d'éléments de $B$. $B \subset A$, $A$ complète d'éléments de $A$ : $(y_n)$ converge vers $y \in A$ sinon $(y_n)$ serait de Cauchy d'éléments de $B$ ; or $B = \bar{B}$, donc $y \in \bar{B} = B$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque (classique)</span>

$E$ espace de Banach : $A \subset E$ fermée de $E$ ssi $A$ est une partie complète de $E$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème (fermés emboîtés)</span>

Soit $E$ un espace de Banach, $(F_n)$ famille de fermés de $E$ tels que $\forall n$, $F_n \neq \emptyset$, $F&#95;{n+1} \subset F_n$ et $\Delta(F_n) \to 0$ ($F_n$ bornée) : alors $\bigcap_n F_n$ est réduit à un singleton.

</div>


<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

$\forall n$, $F_n \neq \emptyset$ donc $\exists x_n \in F_n$. On construit $(x_k)&#95;{k \in \mathbb{N}}$ telle que $\forall n$, $x_n \in F_n$. Soit $\Omega_n = &#92;&#123;x_k \mid k \geq n&#92;&#125;$ : $\forall n$, $\bar{\Omega}&#95;n \subset F_n$. $x_n \in F_n$ et $x&#95;{n+p} \in F&#95;{n+p} \subset F_n$ $\forall p$. D'où $\Delta(&#92;&#123;x_n&#92;&#125;) \leq \Delta(F_n) \to 0$ : la suite $(x_n)$ est une suite de Cauchy d'éléments de $E$ complet, donc $(x_n)$ converge vers $\ell \in E$. $\forall n$, $x&#95;{n+p} \in F_n$ $\forall p \in \mathbb{N}$, $F_n$ fermée, donc $\ell = \lim(x&#95;{n+p}) = \lim(x_n) \in F_n$. Donc $\forall n \in \mathbb{N}$, $x \in F_n$, i.e. $x \in \bigcap&#95;{n \geq 0} F_n$.

Unicité : $x, y \in \bigcap&#95;{n \geq 0} F_n \Rightarrow x = y$. Montrons $&#92;&#124;x - y&#92;&#124; = 0$ : or $&#92;&#124;x - y&#92;&#124; \leq \Delta(F_n)$ ; or $\Delta(F_n) \to 0$ donc $&#92;&#124;x - y&#92;&#124; = 0$. Donc $x = y$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème du point fixe (théorème contractif)</span>

$E$ evn, $A$ partie complète de $E$, $f : A \to A$ **contractante** (i.e. $\exists k \in [0,1[$, $\forall (x,y) \in A^2$, $&#92;&#124;f(x) - f(y)&#92;&#124; \leq k&#92;&#124;x - y&#92;&#124;$). Alors, pour tout $u_0 \in A$, la suite définie par :

$$
\begin{cases} u_{n+1} = f(u_n) \\ u_0 \in A \end{cases}
$$

converge vers l'unique point fixe de $f$.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

1) Unicité : $f(a) = a$, $f(b) = b$ $\Rightarrow$ $&#92;&#124;a - b&#92;&#124; = &#92;&#124;f(a) - f(b)&#92;&#124; \leq k&#92;&#124;a - b&#92;&#124;$ $\Rightarrow$ $a = b$. 2) Existence : par récurrence triviale $&#92;&#124;u&#95;{n+1} - u_n&#92;&#124; \leq k^n &#92;&#124;u_1 - u_0&#92;&#124;$ ;

$$
\|u_{n+p} - u_n\| \leq \sum_{j=n}^{n+p-1} \|u_{j+1} - u_j\| \leq \left(\sum_{j=n}^{+\infty} k^j\right) \|u_1 - u_0\| \leq k^n \frac{\|u_1 - u_0\|}{1-k}
$$

$\forall \varepsilon > 0$, $\exists n_0$, $\forall n \geq n_0$, $k^n \frac{&#92;&#124;u_1-u_0&#92;&#124;}{1-k} \leq \varepsilon$. Donc $\forall \varepsilon > 0$, $\exists n_0$, $\forall p \geq 0$, $\forall n \geq n_0$, $&#92;&#124;u&#95;{n+p} - u_n&#92;&#124; \leq \varepsilon$ : $(u_n)$ est de Cauchy, d'éléments de $A$ complète, donc $u_n \to x \in A$ ; $u&#95;{n+1} = f(u_n)$ $\Rightarrow$ $x = f(x)$ par continuité de $f$.

</div>


<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque (rappels)</span>

1) <span class="trnote" data-type="illisible" data-page="019verso">$&#92;&#124;\cdot&#92;&#124; : \mathbb{R}&#95;2[X] \to \mathbb{R}$ … $f$ continue … mieux dit … peut avoir un point fixe. On admet $\mathbb{R}$ complet.</span> 2) $f : \mathbb{R} \to \mathbb{R}$, $x \mapsto \sqrt{x+1}$ : $\forall x \geq y$,

$$
|f(x) - f(y)| = \frac{|x-y|}{\sqrt{x+1} + \sqrt{y+1}}
$$

mais il n'existe pas de $k \in [0,1[$ tel que $\forall x, y$, $&#124;f(x) - f(y)&#124; \leq k&#124;x - y&#124;$ (pas de « point fixe » contractant).

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème (théorème contractif)</span>

$E$ evn, $A$ partie complète de $E$, $f : A \to A$ contractante (i.e. $\exists k \in [0,1[$, $\forall (x,y) \in A^2$, $&#92;&#124;f(x) - f(y)&#92;&#124; \leq k&#92;&#124;x-y&#92;&#124;$). Alors : 1) $f$ admet un unique point fixe $\lambda \in A$ ; 2) le point fixe s'obtient par la méthode des approximations successives.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

Unicité : $\begin{cases} f(a) = a \\ f(b) = b \end{cases}$ ; or $f$ contractante, donc $&#92;&#124;a - b&#92;&#124; = &#92;&#124;f(a) - f(b)&#92;&#124; \leq k&#92;&#124;a-b&#92;&#124;$, d'où $a = b$.

Existence : $\exists !&#92;&#44; \lambda \in E$ tel que $f(\lambda) = \lambda$. Or $f$ contractante $\Rightarrow$ $\forall y_0 \in A$, $y&#95;{n+1} = f(y_n)$, $(y_n)$ converge vers $\lambda$ ; $y&#95;{n+1} = f^{n+1}(y_0) \to \lambda$ ; par continuité, $(u_n) \in A^{\mathbb{N}}$, $(u&#95;{n+p})&#95;n$ converge vers $\lambda$, donc $(u_n) \to \lambda$.

</div>


<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

$f : A \subset E \to E'$ uniformément continue sur $A$. Si $(u_n)$ est une suite de Cauchy de $A$, alors $(f(u_n))$ est une suite de Cauchy.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

$\forall \varepsilon > 0$, $\exists n_0$, $\forall p \geq n_0$, $&#92;&#124;u_p - u_q&#92;&#124; \leq \varepsilon$. Soit $\Omega_n = &#92;&#123;x_p \mid p \geq n&#92;&#125;$. Or $f$ est uniformément continue sur $A$ : $\forall \varepsilon > 0$, $\exists \delta > 0$, $\forall X \subset A$, $\Delta(\Omega) \leq \delta \Rightarrow \Delta(f(X)) \leq \varepsilon$. Alors $\exists n_0$, $\forall p \geq n_0$, $&#92;&#124;u_p - u_q&#92;&#124; \leq \delta$ (car $(u_n)$ de Cauchy), i.e. :

$$
\|f(u_p) - f(u_q)\| \leq \varepsilon
$$

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème (critère de Cauchy d'existence d'une limite)</span>

$f : A \subset E \to E'$, $E'$ complet (muni de sa norme), $a \in \bar{A}$. Alors $\lim&#95;{x \to a} f$ existe ssi :

$$
\forall \varepsilon > 0,\ \exists U \in \mathcal{V}(a),\ \forall (x,y) \in (U \cap A)^2,\quad \|f(x) - f(y)\| \leq \varepsilon
$$

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

1) $\lim_a f = a$ : $\forall \varepsilon > 0$, $\exists x \in A$, $&#92;&#124;f(x) - a&#92;&#124; \leq \varepsilon$. 2) $\Rightarrow \forall x, y \in A$, $&#92;&#124;f(x) - f(y)&#92;&#124; = &#92;&#124;f(x) - a + a - f(y)&#92;&#124; \leq 2\varepsilon$. Montrons, si $\forall \varepsilon > 0$, $\exists \eta \in \mathcal{V}(a) \cap A$ convergeant dans $E'$ complet, qu'il suffit de montrer que $(f(u_n))&#95;n$ est de Cauchy. Soit l'hypothèse : $\forall \varepsilon > 0$, $\exists U \in \mathcal{V}(a)$, $\forall (x,y) \in (U \cap A)^2$, $&#92;&#124;f(x) - f(y)&#92;&#124; \leq \varepsilon$. Soit $U$ voisinage tel que $(u_n) \to a$ : $\exists n_0$, $\forall n \geq n_0$, $u_n \in U \cap A$, donc $&#92;&#124;f(u_n) - f(u_p)&#92;&#124; \leq \varepsilon$.

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème (produit fini de complets)</span>

$(E_i, N_i)$ pour $i \in [1,p]$, $p$ evn complets : alors $E = \prod&#95;{i=1}^p E_i$ muni de $N, N', N''$ est complet.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

Lemme : $E$ evn, $N_1, N_2$ deux normes équivalentes sur $E$ : $(E, N_1)$ complet $\Rightarrow$ $(E, N_2)$ complet. Soit $(u_n) \in E^{\mathbb{N}}$ $N_1$-Cauchy : $\forall \varepsilon > 0$, $\exists n_0$, $\forall p \geq n_0$, $N_1(u_p - u_q) \leq \varepsilon$ ; $\forall p \geq n_0$, $N_2(u_p - u_q) \leq b&#92;&#44; N_1(u_p - u_q) \leq b\varepsilon$ : $(u_n)$ est $N_2$-Cauchy et $(E, N_1)$ complet, donc $\exists \lambda \in E$, $u_n \to \lambda$ ; il reste à montrer que $u_n \to \lambda$ pour $N_2$ : $N_2(u_n - \lambda) \leq b&#92;&#44; N_1(u_n - \lambda) \leq b\varepsilon$ pour $n \geq n_0$. Donc thm.

Soit $(u^{(n)}) \in E^{\mathbb{N}} = (\prod E_i)^{\mathbb{N}}$ $N$-Cauchy : $\forall i$, $(u_i^{(n)})$ est $N_i$-Cauchy de $E_i$ complet, car :

$$
N_i(u_i^{(n)} - u_i^{(m)}) \leq \max_i N_i(u_i^{(n)} - u_i^{(m)}) = N(u^{(n)} - u^{(m)}) \leq \varepsilon
$$

</div>


<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo (fin)</span>

Et $\exists \lambda_i \in E_i$ tel que $u_i^{(n)} \to \lambda_i$. Posons $\lambda = (\lambda_1, \ldots, \lambda_p) \in E$ et montrons que $(u^{(n)}) \to \lambda$. $\forall \varepsilon > 0$, $\forall i \in [1,p]$, $\exists n_i$, $\forall n \geq n_i$, $N_i(u_i^{(n)} - \lambda_i) \leq \varepsilon$. Soit $n = \max n_i$ ; $\forall n \geq n$ :

$$
N(u^{(n)} - \lambda) = \max_i N_i(u_i^{(n)} - \lambda_i) \leq \varepsilon
$$

i.e. $u^{(n)} \to \lambda$.

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque (discutons)</span>

$(E_i, N_i)$ pour $i \in [1,p]$, $p$ evn, $A_i \subset E_i$, $A_i$ partie complète de $E_i$ : alors $A = \prod A_i$ est une partie complète de $E$ (muni de $N, N', N''$). (On dit qu'un espace métrique $(E, d)$ est complet si toute suite de Cauchy d'éléments de $E$ converge dans $E$.)

</div>

<div class="bloc remarque" markdown="1">

<span class="bloc-titre">Remarque (énoncé généralisé : distances produit)</span>

$E = \prod&#95;{i=1}^p E_i$, et on définit $\forall (x,y) \in E^2$ :

$$
D(x,y) = \max_i D_i(x_i, y_i),\quad D'(x,y) = \sum_{i=1}^p D_i(x_i, y_i),\quad D''(x,y) = \sqrt{\sum_{i=1}^p D_i(x_i, y_i)^2}
$$

$D, D', D''$ sont 3 distances équivalentes sur $E$ $\Leftrightarrow$ 3 topologies équivalentes sur $E$.

</div>

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition (distances équivalentes)</span>

$d_1$ et $d_2$, 2 distances sur $E$, sont **équivalentes** ssi :

$$
\exists b > 0,\ \forall (x,y) \in E^2,\quad d_1(x,y) \leq b\, d_2(x,y)
$$

<span class="trnote" data-type="inferé" data-page="020verso">(et symétriquement $d_2 \leq b&#92;&#44; d_1$)</span>

</div>

<div class="bloc theoreme" markdown="1">

<span class="bloc-titre">Théorème</span>

$(E_i, d_i)$ pour $i \in [1,p]$, $p$ espaces métriques complets : alors $E = \prod&#95;{i=1}^p E_i$ est un espace métrique complet muni de $d, d', d''$.

</div>

## XI. Parties compactes d'un evn

<div class="bloc definition" markdown="1">

<span class="bloc-titre">Définition (compact)</span>

$E$ evn, $A \subset E$ : $A$ est un **compact** de $E$ (une partie compacte de $E$) si toute suite d'éléments de $A$ admet une valeur d'adhérence dans $A$.

</div>

<div class="bloc propriete" markdown="1">

<span class="bloc-titre">Propriété</span>

Toute partie compacte d'un evn est une partie fermée.

</div>

<div class="bloc demo" markdown="1">

<span class="bloc-titre">Demo</span>

$A \subset E$, $A$ compact ; on veut montrer que $A$ contient les limites de ses suites. Soit $(u_n) \in A^{\mathbb{N}}$ avec $u_n \to a \in E$ : montrons $a \in A$. Comme $A$ est compacte, $\exists \varphi : \mathbb{N} \to \mathbb{N}$, $u&#95;{\varphi(n)} \to b \in A$ et toute suite extraite d'une suite convergente converge vers la même valeur ; or $u&#95;{\varphi(n)} \to a$, donc $a = b \in A$.

</div>


<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Toute partie compacte d'un evn est bornée.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$A$ compacte de $E$ :

$$
\exists M > 0,\quad \forall x \in A,\ \|x\| \leq M .
$$

Or $A$ borné $\Leftrightarrow$ $\exists K > 0$, $\forall x \in A$, $&#92;&#124;x&#92;&#124; \leq K$.

Supposons $A$ non borné de $E$ : alors $\forall n \in \mathbb{N}$, $\exists x_n \in A$ tel que $&#92;&#124;x_n&#92;&#124; \geq n$ (on construit $(x_n)&#95;n$). Comme $A$ est compact, il existe $\varphi$ inj : $\mathbb{N} \to \mathbb{N}$ telle que $x&#95;{\varphi(n)} \to a$.

Or $&#92;&#124;\cdot&#92;&#124;$ est continue, et $&#92;&#124;x&#95;{\varphi(n)}&#92;&#124; \to +\infty$ : contradiction. Donc $A$ est borné.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Schéma</span>

Toute partie compacte et fermée est bornée. Exemple : $&#92;&#123;0&#92;&#125;$ est borné ; et même $2x_0$, $x \in A$ non borné : $&#92;&#124;\lambda x&#92;&#124; = &#124;\lambda&#124;&#92;&#44;&#92;&#124;x&#92;&#124; \to +\infty$ quand $\lambda \to +\infty$.

**Un evn $\neq &#92;&#123;0&#92;&#125;$ n'est jamais compact.**

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ evn, $B \subset A \subset E$, $A$ compact de $E$, $B$ fermé de $E$ : alors $B$ est compact.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Prenons $(y_n)$ une suite d'éléments de $B$ ; montrons que $(y_n)$ admet une valeur d'adhérence dans $B$. Par hypothèse, $(y_n) \in A^{\mathbb{N}}$ et $A$ est compact : donc il existe $\varphi$ inj : $\mathbb{N} \to \mathbb{N}$ telle que $y&#95;{\varphi(n)} \to \ell \in A$.

Or $B$ est fermé de l'evn $E$, donc $\ell \in B$. D'où $B$ est compact.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (image continue d'un compact)</span>

$f : A \to E'$ continue (avec valeurs dans $E'$), $A \subset E$, $B$ compact : i.e. **l'image continue d'un compact est un compact**.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$(y_n) \in f(B)^{\mathbb{N}}$ : $\forall n$, $\exists x_n \in B$ tel que $y_n = f(x_n)$.

Or suite à valeurs dans $B$ compact : il existe $\varphi$ inj : $\mathbb{N} \to \mathbb{N}$ telle que $x&#95;{\varphi(n)} \to a \in B$.

Alors $(x&#95;{\varphi(n)}) \to a$ et $(y&#95;{\varphi(n)}) \to f(a)$ ; comme $f$ est continue en $a$, $&#92;&#124;f(x&#95;{\varphi(n)}) - f(a)&#92;&#124; \to 0$ dans $E'$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (Heine)</span>

$f : A \subset E \to E'$, $A$ compact, $f$ continue sur $A$ : alors $f$ est uniformément continue sur $A$.

</div>


<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (Heine, début)</span>

$\forall \varepsilon > 0$, $\exists \alpha > 0$ tel que $\forall (x,y) \in A^2$, $&#92;&#124;x - y&#92;&#124; \leq \alpha \Rightarrow &#92;&#124;f(x) - f(y)&#92;&#124; \leq \varepsilon$.

$\exists \varepsilon > 0$, $\forall y \in A$, $\exists \alpha_y > 0$ tel que $\forall x$, $&#92;&#124;x - y&#92;&#124; \leq \alpha_y \Rightarrow &#92;&#124;f(x) - f(y)&#92;&#124; \leq \varepsilon$.

Soit $(x_n)&#95;n$ suite de $A$ avec $x_n \to a$, et $A$ compact : on a $x_n \to a$, donc il existe $n_0 \in \mathbb{N}$ tel que $\forall n \geq n_0$, $x&#95;{\varphi(n)} \to a$, d'où $(x&#95;{\varphi(n)}) \to a$ et $(y&#95;{\varphi(n)}) \to f(a)$.

Alors il existe $a \in A$ tel que $&#92;&#124;f(x&#95;{\varphi(n)}) - f(y&#95;{\varphi(n)})&#92;&#124; \leq \varepsilon$ dans $E'$, car $f$ est continue ($\to 0$).

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$A \subset E$, $A$ compact de $E$, $f : A \to B \subset E^&#42;$ bijective et continue : alors $f$ est un **homéomorphisme**.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $f^{-1} : B \subset E^&#42; \to A \subset E$. Soit $(f^{-1}(y_n))$ suite avec $f^{-1}(y_n) \to a \in A$.

$F$ fermé de $A$, $F$ compact de $A$ : donc $(f^{-1}(y_n)) \in A^{\mathbb{N}}$ avec $A$ compact, il existe $\varphi$ inj telle que $f^{-1}(y&#95;{\varphi(n)}) \to a$, et $f^{-1}(F)$ est fermé ; $(F)$ compact donc fermé.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (produit de compacts)</span>

$(E_i, &#92;&#124;\cdot&#92;&#124;&#95;i)&#95;{i \in I}$ evn, $\forall i \in I$, $A_i$ compact de $E_i$ : alors $\prod&#95;{i \in I} A_i$ est compact de $\prod E_i$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Lemme et démonstration</span>

**Lemme** : $E$ evn muni de $N_1$, $N&#95;\infty$ : $A$ compact de $(E, N_1)$ ssi $A$ compact de $(E, N&#95;\infty)$.

Démonstration : $(u_n)&#95;{n \in \mathbb{N}} \subset A$ avec $u_n \to a \in A$ ; il existe $\varphi : \mathbb{N} \to \mathbb{N}$ telle que $u&#95;{\varphi(n)} \to a$ ; $\forall n \geq n_0$, $&#92;&#124;u_n - a&#92;&#124; \leq \varepsilon$.

Or $u_n \to a \in A$, donc $&#92;&#124;u_n - a&#92;&#124;&#95;{N&#95;\infty} \to 0$ et $&#92;&#124;u_n - a&#92;&#124;&#95;{N_1} \to 0$ ; ainsi $u_n \in V$, $u_n \to a$.

$A$ compact $\Leftrightarrow$ $\forall i$, $A_i$ compact.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (familles emboîtées dans un compact)</span>

Soit $E$ evn, $A \neq \emptyset$ compact de $E$, $(F_n)$ suite de fermés de $A$.

Hyp :

1) $\forall n$, $F_n \neq \emptyset$ ;
2) $(F_n)$ décroissante (i.e. $F&#95;{n+1} \subset F_n$).

Conclusion : $\bigcap_n F_n \neq \emptyset$.

</div>


<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (familles emboîtées)</span>

$\forall n$, $F_n \neq \emptyset$ donc $\exists x_n \in F_n$ ; on construit ainsi une suite $(x_n)&#95;n \in A^{\mathbb{N}}$. Comme $A$ est compact de $E$, il existe $\varphi$ inj : $\mathbb{N} \to \mathbb{N}$ telle que $x&#95;{\varphi(n)} \to a$.

Alors il existe $\varphi$ inj, strictement croissante, telle que $x&#95;{\varphi(p)} \in F&#95;{\varphi(p)} \subset F&#95;{\varphi(q)} \subset F&#95;{\min(p,q)} = F_n$ pour $p \leq q$.

$(x&#95;{\varphi(p)})&#95;{p \geq 0}$ est une suite extraite de $(x&#95;{\varphi(n)})$, donc $x&#95;{\varphi(p)} \to \lim x&#95;{\varphi(n)} \in F_n$ pour tout $n$.

$\forall n$, $a \in F_n$ donc $a \in \bigcap_n F_n$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (valeurs d'adhérence dans un compact)</span>

$E$ evn, $A$ compact de $E$ ; $(u_n)&#95;n \in A^{\mathbb{N}}$ : alors $(u_n)$ admet une valeur d'adhérence (une suite extraite convergente vers $a \in A$).

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration n°1 (fondée sur les théorèmes emboîtés)</span>

On veut montrer : $\forall V \in \mathcal{V}(a)$, $\exists n_0 \in \mathbb{N}$ tel que $\forall n \geq n_0$, $u_n \in V$.

Soit $V$ ouvert contenant $a$ ; $V^c$ est fermé. Soit $\varepsilon > 0$ tel que $B(a,\varepsilon) \subset V$. On va démontrer par l'absurde : supposons $\exists \varepsilon > 0$ tel que $\forall n$, $u_n \notin B(a,\varepsilon)$.

Posons $F_n = \bigcup&#95;{p \geq n} \overline{&#92;&#123;u_p&#92;&#125;}$, fermé. Si $\forall n$, $F_n \neq \emptyset$, d'après le théorème des familles emboîtées, il existe $x \in \bigcap_n F_n$, contradiction avec $F_n \subset V^c$.

Donc $\exists n_0$ tel que $F&#95;{n_0} = \emptyset \cap V$ : contradiction. D'où $\forall n \geq n_0$, $u_n \in V$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration n°2 (extraction de suites)</span>

Raisonnons par l'absurde : $(u_n)$ ne converge pas vers $a$.

$\exists \varepsilon > 0$, $\forall n_0 \in \mathbb{N}$, $\exists n \geq n_0$ tel que $&#92;&#124;u_n - a&#92;&#124; > \varepsilon$.

On construit $\varphi : \mathbb{N}^&#42; \to \mathbb{N}$ telle que $\forall k$, $&#92;&#124;u&#95;{\varphi(k)} - a&#92;&#124; \geq \varepsilon$, avec $\varphi$ strictement croissante : $n_0 = \varphi(n+1)$, il existe $\varphi(n+1) \geq n_0$ et $&#92;&#124;u&#95;{\varphi(n+1)} - a&#92;&#124; \geq \varepsilon$.

On a $(u&#95;{\varphi(n)}) \in A^{\mathbb{N}}$ ; comme $A$ est compact, il existe $\psi$ inj : $\mathbb{N} \to \mathbb{N}$ telle que $(u&#95;{\varphi(\psi(n))}) \to b$.

Or $&#92;&#124;u&#95;{\varphi(\psi(n))} - a&#92;&#124; \geq \varepsilon$ : **ainsi on aboutit à une contradiction** (symbole ⚠ barré).

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (borne atteinte)</span>

$E$ evn, $A \subset E$ compact de $E$, $f : A \to \mathbb{R}$ continue : alors $f$ est bornée et atteint un minimum sur $A$.

</div>


<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Rappel</span>

$K \subset \mathbb{R}$ borné et fermé : soit $M = \sup K$. Alors

1) $\forall x \in K$, $x \leq M$ ;
2) $\forall \varepsilon > 0$, $\exists x \in K$ tel que $M - \varepsilon \leq x \leq M$ ;

on en déduit $(x_n) \in K^{\mathbb{N}}$ avec $x_n \to M$. Or $K$ est fermé de $\mathbb{R}$, donc $M \in K$. Et $M = \sup(K)$ (de même $\inf K \in K$).

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration du théorème (borne atteinte)</span>

Comme $f$ est continue et $A$ compact, alors $f(A)$ est compact de $\mathbb{R}$.

1) borné $\Leftrightarrow$ $\exists M > 0$ tel que $\forall x \in A$, $&#124;f(x)&#124; \leq M$ $\Leftrightarrow$ $\exists M$ tel que $\forall x \in A$, $-M \leq f(x) \leq M$ ;

2) borné sur $A$ $\Leftrightarrow$ $f(A)$ est bornée de $\mathbb{R}$ :

$$
\inf(f(A)) = \inf_{x \in A} f(x),\qquad \sup(f(A)) = \sup_{x \in A} f(x) .
$$

D'après le lemme : $\inf(f(A)) \in f(A)$ et $\sup(f(A)) \in f(A)$.

$\exists x_0 \in A$ tel que $f(x_0) = \inf f(A) = \min f(A)$ ; $\exists x_1 \in A$ tel que $f(x_1) = \sup f(A) = \max f(A)$.

**Toute fonction continue sur un compact a un max et un min.**

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Autre démonstration du théorème de Heine</span>

Soit $f : A \subset E \to E'$ avec $f$ continue, $A$ compact, donc $f$ UC. On veut montrer $\forall \varepsilon > 0$, $\exists \delta > 0$ tel que $\forall (x,y) \in A^2$, $&#92;&#124;x-y&#92;&#124; \leq \delta \Rightarrow &#92;&#124;f(x)-f(y)&#92;&#124; \leq \varepsilon$.

**Attention** : il ne suffit pas d'écrire la continuité de $f$ en chaque point de $A$.

Soit $T&#95;\varepsilon = &#92;&#123; (x,y) \in A^2 \mid &#92;&#124;f(x) - f(y)&#92;&#124; \geq \varepsilon &#92;&#125;$.

Soit $(x,y) \mapsto &#92;&#124;f(x)&#92;&#124; - &#92;&#124;f(y)&#92;&#124;$, continue car $&#92;&#124;\cdot&#92;&#124;$ est continue ; soit $(x,y) \mapsto (&#92;&#124;f(x)&#92;&#124;,&#92;&#124;f(y)&#92;&#124;)$ puis différence, continue car $(x,y) \mapsto f(x)$ et $(x,y) \mapsto f(y)$ sont continues ; or $(x,y) \mapsto f(x)$ est continue. Donc $\varphi$ est continue :

$$
\varphi^{-1}([\varepsilon, +\infty[) = \{ (x,y) \in A^2 \mid \varphi(x,y) \geq \varepsilon \} = T_\varepsilon .
$$

Donc $T&#95;\varepsilon$ est fermé dans le compact $A^2$ : $T&#95;\varepsilon$ est compact de $A^2$.

Soit $\psi : T&#95;\varepsilon \to \mathbb{R}$, $(x,y) \mapsto &#92;&#124;x - y&#92;&#124;$. Il existe $\alpha > 0$ :

$$
\alpha = \min_{(x,y) \in T_\varepsilon} \|x - y\| = \|x_0 - y_0\| > 0 ,
$$

et $\forall (x,y) \in T&#95;\varepsilon$, $&#92;&#124;x-y&#92;&#124; \geq \alpha$ ; d'où $&#92;&#124;f(x) - f(y)&#92;&#124; \leq \varepsilon$ dès que $&#92;&#124;x-y&#92;&#124; < \alpha$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Toute partie compacte d'un evn est une partie **complète**.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$A$ compact de $E$ ; soit $(u_n)$ suite de Cauchy d'éléments de $A$. Alors il existe $n_0 \in \mathbb{N}$ tel que $\forall p \geq n_0$, $u_p \in A$ (compacité de $A$) : comme $A$ est compact, $(u_n)$ admet une valeur d'adhérence $a \in A$ ; or $(u_n)$ est de Cauchy, donc $u_n \to a \in A$ : $A$ est complète.

</div>


## XII. Quelques propriétés des boules d'un evn

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ evn, $a \in E$, $r > 0$ (la même pour des espaces métriques). Alors

1) $\mathcal{B}(a,r)$ (boule ouverte) est **ouverte** ;
2) $\mathcal{B}(a,r)$, $\bar{\mathcal{B}}(a,r)$ sont **convexes** ;
3) $A$ convexe de $E$ $\Rightarrow$ $\forall (x,y) \in A^2$, $]x,y[ \subset A$ ;
4) $\mathcal{S}(a,r) = \partial(\mathcal{B}(a,r))$ (la sphère est la frontière de la boule ouverte) ;
5) $\Delta(\mathcal{S}(a,r)) = \Delta(\mathcal{B}(a,r)) = 2r$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) $\mathcal{B}(a,r) = &#92;&#123; x \mid &#92;&#124;x - a&#92;&#124; < r &#92;&#125; = \varphi^{-1}(]-\infty, r[)$ avec $\varphi : E \to \mathbb{R}$, $x \mapsto &#92;&#124;x - a&#92;&#124;$, $\varphi$ continue ; $]-\infty, r[$ est un ouvert de $\mathbb{R}$.

2) Soient $x, y \in \mathcal{B}(a,r)$, $\lambda \in ]0,1[$ ; posons $u = \lambda x + (1-\lambda) y = \lambda(x-a) + (1-\lambda)(y-a)$ :

$$
\|\lambda x + (1-\lambda)y - a\| \leq \lambda \|x-a\| + (1-\lambda)\|y-a\| \leq r .
$$

3) On a $\mathcal{B}(a,r) \subset \bar{\mathcal{B}}(a,r)$. Soit $x \in \bar{\mathcal{B}}(a,r)$ avec $&#92;&#124;x - a&#92;&#124; \leq r$ ; on veut montrer que $x \in \overline{\mathcal{B}(a,r)}$, i.e. il existe $(x_n) \in \mathcal{B}(a,r)^{\mathbb{N}}$ telle que $x_n \to x$. Soit $x_n = (1 - \frac{1}{n}) x + \frac{1}{n} a$ ; on a $&#92;&#124;x_n - a&#92;&#124; \to 0$ et $x_n \to x$.

4) On a $\mathcal{B}(a,r) \subset \bar{\mathcal{B}}(a,r) \subset \mathcal{S}(a,r)$. Soit $x \in \bar{\mathcal{B}}(a,r)$ ; montrons que $\forall \varepsilon > 0$, $\exists y \in \mathcal{B}(x,\varepsilon)$ tel que $y \notin \bar{\mathcal{B}}(a,r)$.

On va construire un élément $y \in \mathcal{B}(x,\varepsilon)$ avec $y \notin \bar{\mathcal{B}}(a,r)$ : soit $y = (1 + \frac{\varepsilon}{2r}) x - \frac{\varepsilon}{2r} a$ ; alors $y \notin \bar{\mathcal{B}}(a,r)$ et

$$
\|y - a\| = \left(1 + \frac{\varepsilon}{2r}\right) \|x - a\| ,
$$

d'où $y \in \mathcal{B}(x,\varepsilon)$.

5) On a $\mathcal{B}(a,r) \subset \mathcal{S}(a,r) \subset \bar{\mathcal{B}}(a,r)$. $\forall x, y \in \mathcal{B}(a,r)$ :

$$
\|x - y\| \leq \|x - a\| + \|a - y\| \leq 2r ,
$$

(schéma : les $2r$ encadrés). $\Delta(\mathcal{B}(a,r)) = \sup&#95;{x,y} &#92;&#124;x - y&#92;&#124; \leq 2r$ ; $\Delta(\bar{\mathcal{B}}(a,r)) = \sup &#92;&#124;x-y&#92;&#124; \leq 2r$.

Prenons $\varepsilon > 0$ : $y = (r - \varepsilon)\frac{a}{&#92;&#124;a&#92;&#124;}$ ; $z_1 = a + r y \in \mathcal{B}(a,r)$ ; $z_2 = a - r y$ ;

$$
\|z_1 - z_2\| = 2r\|y\| = 2(r - \varepsilon) \leq \Delta(\mathcal{B}(a,r)) \leq 2r ,
$$

$\forall \varepsilon \in ]0,r[$, $2r - 2\varepsilon \leq \Delta(\mathcal{S}(a,r)) \leq 2r$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$\mathcal{B}^{(1)}(a,r) = &#92;&#123;a&#92;&#125; + \mathcal{B}^{(0)}(0,r)$.

</div>


<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (caractérisations de la continuité pour une application linéaire)</span>

$E$, $F$ evn, $f \in \mathcal{L}(E,F)$ : les propriétés suivantes sont équivalentes :

1) $f$ continue (sur $E$) ;
2) $f$ continue en $0$ ;
3) $f$ bornée sur la boule unité (i.e. $\mathcal{B}^\circ(0,1)$) ;
4) $f$ bornée sur la sphère unité (i.e. $\mathcal{S}(0,1)$) ;
5) $\exists M > 0$, $\forall x \in E$, $&#92;&#124;f(x)&#92;&#124;&#95;F \leq M &#92;&#124;x&#92;&#124;&#95;E$ ;
6) $f$ lipschitzienne ;
7) $f$ uniformément continue.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

2 $\Rightarrow$ 3 (1) : la continuité de $f$ en $0$ : $\forall \varepsilon > 0$, $\exists \alpha > 0$ tel que $\forall x \in \mathcal{B}^\circ(0,\alpha)$, $&#92;&#124;f(x)&#92;&#124;&#95;F \leq \varepsilon$.

Prenons $x \neq 0$ ; soit $y = \alpha \frac{x}{&#92;&#124;x&#92;&#124;&#95;E} \in \mathcal{B}^\circ(0,\alpha)$, d'où $&#92;&#124;y&#92;&#124;&#95;E = \alpha$ et $&#92;&#124;f(y)&#92;&#124;&#95;F \leq \varepsilon$ ; or $f(y) = \frac{\alpha}{&#92;&#124;x&#92;&#124;&#95;E} f(x)$, donc

$$
\|f(x)\|_F = \frac{\|x\|_E}{\alpha} \|f(y)\|_F \leq \frac{\varepsilon}{\alpha} \|x\|_E
$$

car $x \in \mathcal{B}^\circ(0,1)$.

3 $\Rightarrow$ 4 ; 4 $\Rightarrow$ 5 : $\exists M > 0$ tel que $\forall x \in \mathcal{S}(0,1)$, $&#92;&#124;f(x)&#92;&#124;&#95;F \leq M$ ; $\forall x \neq 0$, $\frac{x}{&#92;&#124;x&#92;&#124;&#95;E} \in \mathcal{S}(0,1)$ donc

$$
\|f(x)\|_F = \|x\|_E \left\|f\left(\frac{x}{\|x\|_E}\right)\right\|_F \leq M \|x\|_E .
$$

5 $\Rightarrow$ 6 : $&#92;&#124;f(x) - f(y)&#92;&#124;&#95;F = &#92;&#124;f(x-y)&#92;&#124;&#95;F \leq M &#92;&#124;x - y&#92;&#124;&#95;E$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Notation - définition</span>

$\mathcal{L}&#95;c(E,F)$ est ce qu'on appelle les **applications linéaires de $E$ vers $F$** continues.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$\mathcal{L}&#95;c(E,F)$ est un evn.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$0 \in \mathcal{L}&#95;c(E,F)$ ; $\mathcal{L}(E,F)$ est un sous-espace de $\mathcal{L}(E,F)$ ; $\lambda&#92;&#44; f$, $\mu&#92;&#44; g$ continues.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (dual)</span>

$E' = \mathcal{L}&#95;c(E, \mathbb{K})$, **dual topologique** de $E$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (norme d'opérateur)</span>

$E$, $F$ evn : $\mathcal{L}&#95;c(E,F) \to \mathbb{R}$, $f \mapsto &#92;&#124;f&#92;&#124; = \sup&#95;{x \in \mathcal{B}(0,1)} &#92;&#124;f(x)&#92;&#124;&#95;F$ est une norme sur $\mathcal{L}(E,F)$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Rappel (théorème de la borne sup)</span>

L'ensemble est défini car : $\exists M > 0$, $\forall x \in \mathcal{B}^\circ(0,1)$, $&#92;&#124;f(x)&#92;&#124;&#95;F \leq M$ ; et toute partie non vide majorée de $\mathbb{R}$ admet une borne sup :

$$
\|f\| = \sup_{x \in \mathcal{B}(0,1)} \|f(x)\|_F \in \mathbb{R}_+ .
$$

Si $f \neq 0$ : soit $x_0$ tel que $f(x_0) \neq 0$ ; alors $\frac{\alpha x_0}{&#92;&#124;f(x_0)&#92;&#124;} \in \mathcal{B}^\circ(0,1)$ et $&#92;&#124;f&#92;&#124; \neq 0$.

</div>


<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (suite : norme)</span>

1) $&#92;&#124;f(x)&#92;&#124; = 0$ ;

2) $\sup &#92;&#124;\lambda f(x)&#92;&#124; = &#124;\lambda&#124; \sup &#92;&#124;f(x)&#92;&#124;$ (cf. comportement de la borne sup) ;

3) $x \in \mathcal{B}^\circ(0,1)$ :

$$
\|f(x) + g(x)\|_F \leq \|f(x)\|_F + \|g(x)\|_F \leq \|f\|_F + \|g\|_F ,
$$

et $&#92;&#124;f + g&#92;&#124; = \sup&#95;{\mathcal{B}^\circ(0,1)} &#92;&#124;f(x) + g(x)&#92;&#124;&#95;F \leq &#92;&#124;f&#92;&#124; + &#92;&#124;g&#92;&#124;$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque topologique</span>

$&#92;&#124;\cdot&#92;&#124;$ sur $\mathcal{L}&#95;c(E,F)$ = **norme d'opérateur** associée aux normes de $E$ et $F$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Conséquence</span>

Soit $f \in \mathcal{L}&#95;c(E,F)$. On définira usuellement $&#92;&#124;f&#92;&#124; = \sup&#95;{&#92;&#124;x&#92;&#124; \leq 1} &#92;&#124;f(x)&#92;&#124;&#95;F$ pour $f \in \mathcal{L}&#95;c(E,F)$ ; d'où, pour $x \neq 0$ :

$$
\frac{\|f(x)\|_F}{\|x\|_E} = \left\|f\left(\frac{x}{\|x\|_E}\right)\right\|_F \leq \|f\| ,
$$

$\forall x \neq 0$, $&#92;&#124;f(x)&#92;&#124; \leq &#92;&#124;f&#92;&#124;&#92;&#44;&#92;&#124;x&#92;&#124;$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

Pour $f \in \mathcal{L}&#95;c(E,F)$ :

$$
\sup_{\|x\| = 1} \|f(x)\| = \|f\| = \sup_{\|x\| \leq 1} \|f(x)\| .
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Comme $\mathcal{S}(0,1) \subset \mathcal{B}(0,1)$ : $\sup&#95;{\mathcal{S}(0,1)} &#92;&#124;f(x)&#92;&#124; \leq \sup&#95;{\mathcal{B}(0,1)} &#92;&#124;f(x)&#92;&#124; = &#92;&#124;f&#92;&#124;$.

$\forall x \neq 0$, $\frac{&#92;&#124;f(x)&#92;&#124;&#95;F}{&#92;&#124;x&#92;&#124;&#95;E} = &#92;&#124;f(\frac{x}{&#92;&#124;x&#92;&#124;&#95;E})&#92;&#124;&#95;F \leq &#92;&#124;f&#92;&#124;$, d'où, par continuité de $f$ :

$$
\sup_{\mathcal{B}(0,1)} \|f(x)\| \leq \sup_{\mathcal{S}(0,1)} \|f(x)\| \leq \|f\| .
$$

$\forall \varepsilon > 0$, il existe $x \in \mathcal{S}(0,1)$ tel que $&#92;&#124;f(x)&#92;&#124; \geq &#92;&#124;f&#92;&#124; - \varepsilon$, donc

$$
\sup_{\mathcal{S}(0,1)} \|f(x)\| = \sup_{\mathcal{B}(0,1)} \|f(x)\| = \|f\| ,
$$

car $\varphi : E \setminus &#92;&#123;0&#92;&#125; \to \mathcal{S}(0,1)$, $x \mapsto \frac{x}{&#92;&#124;x&#92;&#124;&#95;E}$ est surjective, et

$$
\sup \|f(x)\| = \sup_{x \neq 0} \frac{\|f(x)\|}{\|x\|_E} = \sup_{\|x\| = 1} \|f(x)\| .
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Conséquence</span>

Pour $f \in \mathcal{L}&#95;c(E,F)$ : $&#92;&#124;f&#92;&#124; = \sup&#95;{&#92;&#124;x&#92;&#124;=1} &#92;&#124;f(x)&#92;&#124; = &#92;&#124;f&#92;&#124;&#95;{op}$.

</div>


<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (composition)</span>

$E$, $F$, $G$ evn, $f \in \mathcal{L}&#95;c(E,F)$, $g \in \mathcal{L}&#95;c(F,G)$ : alors $g \circ f \in \mathcal{L}&#95;c(E,G)$ et

$$
\|g \circ f\| \leq \|g\|\,\|f\| .
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\forall x \in E$, $&#92;&#124;g(f(x))&#92;&#124; \leq &#92;&#124;g&#92;&#124;&#92;&#44;&#92;&#124;f(x)&#92;&#124; \leq &#92;&#124;g&#92;&#124;&#92;&#44;&#92;&#124;f&#92;&#124;&#92;&#44;&#92;&#124;x&#92;&#124;$ ;

$\forall x \neq 0$, $\left&#92;&#124;\frac{g(f(x))}{&#92;&#124;x&#92;&#124;}\right&#92;&#124; \leq &#92;&#124;g&#92;&#124;&#92;&#44;&#92;&#124;f&#92;&#124;$.

La borne sup est un majorant, d'où $&#92;&#124;g \circ f&#92;&#124; \leq &#92;&#124;g&#92;&#124;&#92;&#44;&#92;&#124;f&#92;&#124;$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (complétude)</span>

$F$ evn complet : alors $\mathcal{L}&#95;c(E,F)$ est un **Banach**.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $(f_n)$ une suite de Cauchy d'éléments de $\mathcal{L}&#95;c(E,F)$, et montrons qu'elle converge vers un élément de $\mathcal{L}&#95;c(E,F)$.

Soit $(f_n) \subset \mathcal{L}&#95;c(E,F)$, i.e. $\forall \varepsilon > 0$, $\exists n_0 \in \mathbb{N}$ tel que $\forall p, q \geq n_0$, $&#92;&#124;f_p - f_q&#92;&#124; \leq \varepsilon$.

$\forall x \in E$, $&#92;&#124;f_p(x) - f_q(x)&#92;&#124; \leq \varepsilon &#92;&#124;x&#92;&#124;$ : cela traduit que la suite $(f_n(x)) \in F^{\mathbb{N}}$ est de Cauchy dans $F$, complet, donc $(f_n(x))&#95;n$ converge dans $F$ ; notons $f(x) = \lim f_n(x)$. On construit ainsi $f : E \to F$.

On doit montrer que $f \in \mathcal{L}&#95;c(E,F)$ et que $(f_n) \to f$ pour $&#92;&#124;\cdot&#92;&#124;$.

Linéarité : $\forall n \in \mathbb{N}$, $\forall (x,y) \in E^2$, $\exists \lambda \in \mathbb{K}$ tel que $f_n(\lambda x + y) = \lambda f_n(x) + f_n(y)$ ; par hypothèse et passage à la limite, $f(\lambda x + y) = \lambda f(x) + f(y)$ : $f$ est linéaire. D'après le théorème de limite de linéaires continues (Heine), $f \in \mathcal{L}&#95;c(E,F)$.

Continuité de $f$ pour $&#92;&#124;\cdot&#92;&#124;$ : $\forall \varepsilon > 0$, $\exists n_0$ tel que $\forall p \geq n_0$, $&#92;&#124;f_p - f&#92;&#124; \leq \varepsilon$. En particulier, il existe $p \geq n_0$ tel que $&#92;&#124;f_p(x)&#92;&#124; \leq \varepsilon + &#92;&#124;f(x)&#92;&#124;$. Or $&#92;&#124;f_p&#92;&#124; \to &#92;&#124;f&#92;&#124;$ ;

$$
\|f_p(x) - f(x)\| \leq \varepsilon \|x\| .
$$

Soit $\varepsilon > 0$ ; comme $f_p$ est continue, il existe $\rho > 0$ tel que $\forall x \in \mathcal{B}(0,1)$, $&#92;&#124;f_p(x)&#92;&#124; \leq \varepsilon$, d'où $&#92;&#124;f&#92;&#124; \leq 2\varepsilon$. Et alors $\forall \varepsilon > 0$, $\exists n_0$ tel que $\forall p \geq n_0$, $&#92;&#124;f_p - f&#92;&#124; \leq \varepsilon$ :

$$
f_p \to f \text{ dans } \mathcal{L}_c(E,F) .
$$

</div>


## XIII. Espace de dimension finie

### Parties compactes de $\mathbb{K}^n$ (pour $N_1, N_2, N&#95;\infty$)

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

Le segment $[a,b]$ est compact.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire</span>

Les parties fermées et bornées de $\mathbb{R}^n$ sont les compacts de $\mathbb{R}^n$ (pour $N_1, N_2, N&#95;\infty$).

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) Tout compact de $\mathbb{K}^n$ est fermé et borné (pour $N, N', N''$).

$\forall x_0 = \max_i &#124;x_i&#124;$ ; $a = (a_1, \ldots, a_n) \in \mathbb{K}^n$ ; $r > 0$ :

$$
\mathcal{B}_\infty(a,r) = \prod_{i=1}^n \,]a_i - r,\, a_i + r[ .
$$

Comme $\mathbb{K}^n$ est borné, il existe $r > 0$ tel que $\mathbb{K}^n \subset \mathcal{B}&#95;\infty(a,r) = \prod_i &#92;&#44;]a_i - r, a_i + r[$. De plus, un produit fini de compacts est compact, d'où $\prod_i [a_i - r, a_i + r]$ de $\mathbb{K}^n$ est un compact.

Rappel : si $\forall i$, $A_i \subset E_i$, alors $(\prod A_i, \mathcal{N})$ est compact si $(E_i, \mathcal{N}&#95;i)$ est compact.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque (marge)</span>

Pour passer de la compacité d'un $K$ de $\mathbb{R}^n$ à la boule unité de la norme $N$ : $\mathcal{B}(a,r) = a + r&#92;&#44;\mathcal{B}^\circ(0,1)$ ; $\mathcal{B}(a,r) = &#92;&#123; x \mid d(a,x) < r &#92;&#125;$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$\varphi : \mathbb{R}^2 \to \mathbb{C}$ bijective ; $\mathbb{R}^2$ muni de $N^2(x,y) = \sqrt{x^2 + y^2}$ (norme euclidienne) ; $\mathbb{C}$ muni de $&#124;z&#124;$ (module) : alors $\varphi$ est une **isométrie** de $(\mathbb{R}^2, N^2)$ sur $(\mathbb{C}, &#124;\cdot&#124;)$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition (isométrie)</span>

$(E,d)$, $(F,d')$ deux espaces métriques : on dit que $f : E \to F$ est une **isométrie** si

$$
\forall (x,y) \in E^2,\quad d(f(x), f(y)) = d'(x,y) .
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

Une isométrie est injective, mais pas forcément sur : d'où la mention d'un contre-exemple.

Application sur ce cours : $(E, &#92;&#124;\cdot&#92;&#124;&#95;1)$, $(E_2, &#92;&#124;\cdot&#92;&#124;&#95;2)$, $A \subset E$, $B \subset E_2$ ; on dit que $f$ est une isométrie de $A$ vers $B$ si $\forall x, y$, $&#92;&#124;f(x) - f(y)&#92;&#124;&#95;2 = &#92;&#124;x - y&#92;&#124;&#95;1$.

Application à la propriété :

$$
|\varphi(x,y) - \varphi(x',y')| = \sqrt{(x-x')^2 + (y-y')^2} = \|(x-x'), (y-y')\| .
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Les fermés bornés de $\mathbb{C}$ sont les compacts de $\mathbb{C}$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $A$ un fermé borné de $\mathbb{C}$ ; $\varphi^{-1}(A)$ est fermé (car $\varphi^{-1}$ est continue ; cas $\varphi^{-1}$ isométrique, car $\varphi$ isométrique $\Rightarrow$ $\varphi^{-1}$ isométrique). D'où $\varphi$ est continue, $\varphi^{-1}(A)$ fermé.

$A = \varphi(\varphi^{-1}(A))$ : image continue d'un compact, donc $A$ est compact.

</div>


<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire</span>

Les fermés bornés de $\mathbb{C}^n$ sont les compacts de $\mathbb{C}^n$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration directe</span>

$K$ fermé de $\mathbb{C}^n$, borné : $\exists r > 0$ tel que $K \subset \mathcal{B}^\circ(a, r) = \prod_i \mathcal{B}^\circ(a_i, r)$, produit de compacts de $\mathbb{C}$ ; d'où $K$ est fermé d'un compact. Donc $K$ est compact.

Autrement : homéomorphisme de $\mathbb{R}^{2n}$ dans $\mathbb{C}^n$ à partir de $\varphi$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Soit $E$ un evn : alors l'équivalence de normes est une relation d'équivalence sur l'ensemble des normes de $E$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

Toutes les normes sur $\mathbb{K}^n$ sont équivalentes ($n \geq 1$).

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Fixons $N : \mathbb{K}^n \to \mathbb{R}$, $(x_1, \ldots, x_n) \mapsto \max_i &#124;x_i&#124;$, et soit $&#92;&#124;\cdot&#92;&#124;$ une norme quelconque sur $\mathbb{K}^n$ ; montrons que $&#92;&#124;\cdot&#92;&#124;$ est équivalente à $N$.

$\forall x \in \mathbb{K}^n$ : $x = \sum&#95;{i=1}^n x_i e_i$, d'où

$$
\|x\| = \left\|\sum_{i=1}^n x_i e_i\right\| \leq \sum_{i=1}^n |x_i|\,\|e_i\| \leq \max_i |x_i| \sum_{i=1}^n \|e_i\| = C\, N(x) ,
$$

avec $C > 0$ : $\exists C > 0$, $\forall x \in \mathbb{K}^n$, $&#92;&#124;x&#92;&#124; \leq C&#92;&#44; N(x)$.

L'application $x \mapsto x$ de $(\mathbb{K}^n, N)$ dans $(\mathbb{K}^n, &#92;&#124;\cdot&#92;&#124;)$ est linéaire et continue, car $&#92;&#124;x&#92;&#124; - &#92;&#124;y&#92;&#124; \leq &#92;&#124;x - y&#92;&#124; \leq C&#92;&#44; N(x-y)$ : ceci assure la continuité (uniforme) sur $(\mathbb{K}^n, N)$.

Soit $S = &#92;&#123; x \in \mathbb{K}^n \mid N(x) = 1 &#92;&#125;$ la sphère unité pour $N$ ; $S$ est borné, $S \subset N^{-1}([0,C])$ ; $S$ est fermé, $S = N^{-1}(&#92;&#123;1&#92;&#125;)$ préimage d'un fermé par une application continue ; $S$ est compact de $(\mathbb{K}^n, N)$ : $&#92;&#124;\cdot&#92;&#124;$ atteint un minimum sur $S$.

Il existe $z \in S$ tel que $\forall y \in S$, $&#92;&#124;z&#92;&#124; \leq &#92;&#124;y&#92;&#124;$. De plus $z \neq 0$ et $&#92;&#124;z&#92;&#124; = b > 0$.

$\forall y \in \mathbb{K}^n$, $y \neq 0$ : $\frac{y}{N(y)} \in S$, d'où $\left&#92;&#124;\frac{y}{N(y)}\right&#92;&#124; \geq b$. Donc $&#92;&#124;y&#92;&#124; \geq b&#92;&#44; N(y)$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque (marge)</span>

<span class="trnote" data-type="illisible" data-page="025verso">je n'ai pas traité le cas ...</span>

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire</span>

Soit $E$ un evn de dimension finie ($\geq 1$) : alors toutes les normes sur $E$ sont équivalentes.

</div>


<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque (marge)</span>

Si $\varphi : (E, \cdot) \to (F, N)$ alors on peut construire une norme sur $E$ : $N&#95;\varphi = N \circ \varphi$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Lemme</span>

$E$ evn de dimension $n$, $N$ norme sur $E$, $\varphi$ isomorphisme de $\mathbb{K}^n$ sur $E$ : alors $N&#95;\varphi = N \circ \varphi$ est une norme sur $\mathbb{K}^n$.

Démonstration du lemme : $N&#95;\varphi(x) = 0 \Rightarrow N(\varphi(x)) = 0 \Rightarrow \varphi(x) = 0 \Rightarrow x = 0$ ; et $N&#95;\varphi(\lambda x) = N(\lambda \varphi(x)) = &#124;\lambda&#124;&#92;&#44; N(\varphi(x)) = &#124;\lambda&#124;&#92;&#44; N&#95;\varphi(x)$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration du corollaire</span>

$N$ et $N'$ deux normes sur $E$ ; on veut montrer $N \sim N'$. D'après le lemme, $N \circ \varphi$ et $N' \circ \varphi$ sont des normes sur $\mathbb{K}^n$ ; d'après le théorème précédent (toutes les normes sur $\mathbb{K}^n$ équivalentes), il existe $a, b > 0$ tels que $\forall x \in \mathbb{K}^n$ :

$$
a\, N(\varphi(x)) \leq N'(\varphi(x)) \leq b\, N(\varphi(x)) .
$$

Or, pour tout $y \in E$, il existe un unique $x \in \mathbb{K}^n$ tel que $y = \varphi(x)$, d'où

$$
a\, N(y) \leq N'(y) \leq b\, N(y) .
$$

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Soit $E$ un evn de dimension finie : alors les parties fermées bornées de $E$ sont les parties compactes de $E$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $N$ une norme sur $E$ (toute norme est $\sim$ à $N$) ; il suffit de le montrer pour $N$. Soit $\varphi$ un isomorphisme de $\mathbb{K}^n$ sur $E$ : alors $\varphi : (\mathbb{K}^n, N&#95;\varphi) \to (E, N)$ est une isométrie.

Soit $A$ un fermé borné de $(E, N)$ : alors $\varphi^{-1}(A)$ est borné, et $\Delta(\varphi^{-1}(A)) = \Delta(A)$ car $\varphi$ est isométrique ; $\varphi^{-1}(A)$ est compact de $\mathbb{K}^n$, donc $A = \varphi(\varphi^{-1}(A))$ est compact, car image continue d'un compact.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

Soit $E$ un evn de dimension finie : alors $E$ est complet (pour toute norme $N$).

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Lemme 1</span>

$E$ evn, $N_1, N_2$ deux normes, $A \subset E$ : $(A, N_2)$ complet ssi $(A, N_1)$ complet.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Lemme 2</span>

Si $f$ est une isométrie de $A \subset E$ (avec $A \neq \emptyset$, $E$ evn) sur $B$, et $A$ est complet, alors $B$ est complet.

Démonstration : $f : A \to B$, $\forall (x,y) \in A^2$, $&#92;&#124;f(x) - f(y)&#92;&#124;&#95;2 = &#92;&#124;x - y&#92;&#124;&#95;1$. Soit $(y_p)$ une suite de Cauchy d'éléments de $B$ : $\forall p$, $\exists x_p \in A$ tel que $y_p = f(x_p)$ ;

$$
\|x_p - x_q\|_1 = \|f(x_p) - f(x_q)\|_2 = \|y_p - y_q\|_2 ,
$$

d'où $(x_p)$ est de Cauchy dans $A$ ; il existe $z \in A$ tel que $x_p \to z$, d'où $f(x_p) \to f(z)$ car $f$ est isométrique et continue. Alors $y_p \to f(z) \in B$ : donc $B$ est complet.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration de la propriété (complétude)</span>

Soit $N$ une norme sur $E$ (toute norme est $\sim$ à $N$) ; on utilise $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$, complet. Une suite de Cauchy de $\mathbb{K}^n$ est convergente : $\forall \varepsilon > 0$, $\exists n_0$ tel que $\forall p \geq n_0$, $&#124;x_p - y&#124; \leq \varepsilon$ ; $\mathbb{K}$ complet.

$\varphi$ isométrie bijective de $\mathbb{K}^n$ vers $E$ ; produit fini de complets est complet, appliqué à $E$ : $\mathbb{K}^n \to E$, $\dim E = n$ ; $(E, N)$ avec $N \circ \varphi$ norme sur $\mathbb{K}^n$ ; et $\varphi$ isométrie de $\mathbb{K}^n$ sur $E$, donc $E$ est complet (lemme 2).

</div>


<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire 1</span>

$E$ evn (de dimension quelconque), $F$ sev de $E$, $\dim F < +\infty$ : alors $F$ est complet.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

On munit $F$ de la norme induite de $E$ munie de $N$ ; d'après le théorème précédent, $F$ est complet.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Corollaire 2</span>

$E$ evn, $F$ sev de $E$ de dimension finie : alors $F$ est fermé.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

D'après le corollaire 1, $F$ est complet, et toute partie complète est fermée.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (Bolzano-Weierstrass)</span>

$E$ evn complet, $(u_n)&#95;n \in E^{\mathbb{N}}$ bornée (i.e. $\exists M$ tel que $\forall n$, $&#92;&#124;u_n&#92;&#124; \leq M$) : alors $(u_n)&#95;n$ admet une valeur d'adhérence.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$&#92;&#124;\cdot&#92;&#124;$ norme sur $E$ : $\exists M > 0$ tel que $\forall n$, $&#92;&#124;u_n&#92;&#124; \leq M$. Soit $K = \bar{\mathcal{B}}(0, M)$ compact de $E$ ; $\forall n \in \mathbb{N}$, $u_n \in K$ ; donc $(u_n)&#95;n$ admet une valeur d'adhérence.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$E$ evn de dimension finie : alors $\forall f \in \mathcal{L}(E,F)$, $f$ est continue.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\dim E = n$ ; $(e_1, \ldots, e_n)$ base de $E$. Pour $x = \sum&#95;{i=1}^n x_i e_i \in E$ :

$$
\|f(x)\|_F = \left\|\sum_{i=1}^n x_i f(e_i)\right\|_F \leq \sum_{i=1}^n |x_i|\,\|f(e_i)\|_F \leq C \max_i |x_i| \sum_{i=1}^n \|f(e_i)\|_F ,
$$

Or $\forall x \in E$, $x \mapsto \sum_i x_i e_i$, et $x \mapsto \frac{x}{&#92;&#124;x&#92;&#124;}$ ; on a $N(x) = 0 \Rightarrow \forall k$, $x_k = 0$ ; $N(\lambda x) = &#124;\lambda&#124; N(x)$ ;

$$
N(x+y) = N\left(\sum_i (x_i + y_i) e_i\right) \leq N(x) + N(y) .
$$

On a $N = &#92;&#124;\cdot&#92;&#124;&#95;2$ (norme euclidienne sur $E$), d'où $N \leq C&#92;&#44;&#92;&#124;x&#92;&#124;&#95;2$, donc $N$ est continue.

</div>


## XIV. Applications multilinéaires (dimension finie)

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème 1</span>

$(E_i, &#92;&#124;\cdot&#92;&#124;&#95;i)&#95;{1 \leq i \leq n}$ evn ; $F$ evn ; $f : \prod&#95;{i=1}^n E_i \to F$ ($n$-linéaire ou multilinéaire).

Alors $f$ est continue sur $\prod E_i$ (muni de $N_1, N_2, N&#95;\infty$) si et seulement si

$$
\exists k \geq 0,\quad \forall (x_1,\ldots,x_n) \in \prod_{i=1}^n E_i,\quad \| f(x_1,\ldots,x_n) \| \leq k \prod_{i=1}^n \| x_i \|_i .
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

1) Supposons $f$ continue sur $\prod E_i$ : donc $f$ continue en $0$.

$\forall \varepsilon > 0,\ \exists \alpha > 0$ tel que $&#92;&#124;(x_i)&#95;i&#92;&#124; \leq \alpha \Rightarrow &#92;&#124; f(x_1,\ldots,x_n) &#92;&#124; \leq \varepsilon$.

Prenons $(y_1,\ldots,y_n) \in \prod E_i$ tel que pour tout $i$, $y_i \neq 0$ ; on vérifie $&#92;&#124;\alpha \frac{y_i}{&#92;&#124;y_i&#92;&#124;}&#92;&#124; = \alpha \frac{&#92;&#124;y_i&#92;&#124;}{&#92;&#124;y_i&#92;&#124;} = \alpha$.

Alors

$$
f\Big(\alpha \frac{y_1}{\|y_1\|},\ldots,\alpha \frac{y_n}{\|y_n\|}\Big) = \frac{\alpha^n}{\|y_1\| \cdots \|y_n\|} f(y_1,\ldots,y_n),
$$

et $&#92;&#124; f(\alpha \frac{y_1}{&#92;&#124;y_1&#92;&#124;},\ldots) &#92;&#124; \leq \varepsilon$, d'où

$$
\| f(y_1,\ldots,y_n) \| \leq \frac{\varepsilon}{\alpha^n} \prod_{i=1}^n \| y_i \|_i .
$$

C'est-à-dire $&#92;&#124; f(y_1,\ldots,y_n) &#92;&#124; \leq \frac{\varepsilon}{\alpha^n} \prod&#95;{i=1}^n &#92;&#124; y_i &#92;&#124;&#95;i$ si $\prod &#92;&#124; y_i &#92;&#124; \neq 0$, et c'est trivial si $\prod \alpha = 0$ : alors (1) est vrai.

2) Réciproque : montrons que $f$ est continue en $a = (a_1,\ldots,a_n) \in \prod E_i$ :

$$
f(x_1,\ldots,x_n) - f(a_1,\ldots,a_n) = \sum_{i=1}^n \Delta_i
$$

avec $\Delta_i = f(u_1,\ldots,u&#95;{i-1}, x_i, a&#95;{i+1},\ldots,a_n)$ (avec convention écrite), c'est-à-dire $\Delta_i = f(x_1,\ldots,x&#95;{i-1},a_i,x&#95;{i+1},\ldots,x_n) - f(a_1,\ldots,a_i,x&#95;{i+1},\ldots,x_n)$,

$$
\| f(x_1\ldots x_n) - f(a_1\ldots a_n) \| \leq \sum_{i=1}^n k \| x_i - a_i \| \prod \| a_j \| \leq k \sup \| a_j \|^{n-1} \sum \| x_i - a_i \| ,
$$

($u$ continue en tout point et $\to 0$ quand $x \to a$), donc $f$ est continue en $a$.

On nomme norme sur $\prod&#95;{i=1}^n E_i$ la norme produit ; les normes $N_1, N_2, N&#95;\infty$ y sont équivalentes.

$\forall f \in \mathcal{L}(\prod E_i)$, $&#92;&#124; f(x) &#92;&#124; \leq k&#92;&#124;a&#92;&#124;^{n-1} \sum&#95;{i=1}^n &#92;&#124;x_i - a_i&#92;&#124;$,

$\forall x \in \mathcal{B}(a,\delta)$, $&#92;&#124; f(x) - f(a) &#92;&#124; \leq k' &#92;&#124; x - a&#92;&#124;$ ,

et $f$ est $k$, $n^{n-1}$-lipschitzienne, donc continue. Conclusion.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème 2</span>

Cas de la dimension finie ($F$ evn) : si $f : \prod&#95;{i=1}^n E_i \to F$ est $n$-linéaire, alors $f$ est continue sur $\prod E_i$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\forall i \in \llbracket 1,n \rrbracket$, $\dim E_i < +\infty$ : soit $(e&#95;{i,1},\ldots,e&#95;{i,n_i})$ une base de $E_i$.

$\forall i$, $\forall x_i \in E_i$ : $x_i = \sum&#95;{j=1}^{n_i} \lambda&#95;{i,j} e&#95;{i,j}$ (et de même $x^0_i = \sum_j \mu&#95;{i,j} e&#95;{i,j}$),

$$
f(x - x^0) = f\Big(\sum_{i=1}^n \sum_{j=1}^{n_i} \lambda_{i,j} e_{i,j} \Big) .
$$

D'où

$$
\| f \| \leq \max_{i,j} \| f(e_{i_1,j_1},\ldots) \| \cdot \sum_{i=1}^n \sum_{j=1}^{n_i} \| \lambda_{i,j} \| \leq k \| x \|_1 ,
$$

avec $1 \leq k < +\infty$.

</div>


<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque (fin de la démonstration)</span>

$$
\| f(x) \| \leq M \sum_j \| \lambda_j b_j \| \leq M N_1(x) \leq M \| x \| ,
$$

toutes les normes sur $\prod E_i$ (dim finie) sont équivalentes : $&#92;&#124;\cdot&#92;&#124;&#95;1, &#92;&#124;\cdot&#92;&#124;&#95;\infty$ équivalentes.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Application (important)</span>

$L_a(&#92;&#124;M&#92;&#124;) \to \mathbb{R}$, $A \mapsto \det(A)$ est continue ;

$\mathcal{L}(M) \to (\mathbb{R}^n)^&#42;$ : $A \mapsto (e_1,\ldots,e_n) \mapsto y(e_1,\ldots,e_n) = \det(e_1,\ldots,e_n)$ ;

$\varphi \in \mathcal{L}(E)$ continue et $n$-linéaire $\Rightarrow$ $\det(\varphi)$ continue.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Conséquence</span>

$\mathrm{GL}&#95;n(\mathbb{R})$ est un ouvert de $\mathcal{L}&#95;n(\mathbb{R})$.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Corollaire</span>

$\mathrm{GL}&#95;n(\mathbb{R}) = \det^{-1}(\mathbb{R}^&#42;)$ : préimage d'un ouvert par une application continue.

</div>

## XV. Projection sur un sev de dimension finie (E evn)

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$E$ evn, $F$ sev de dimension finie : alors

$$
\forall x \in E,\quad \exists y \in F \ \text{ tel que } \| x - y \| = d(x,F) .
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

$y$ n'est en général pas unique : on parle de **projection** de $x$ sur $F$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$d(x,F) = \inf \big&#92;&#123; &#92;&#124; x - y &#92;&#124; : y \in F \big&#92;&#125; = m$ (borne inférieure).

Alors $\forall \varepsilon > 0$, $\exists y \in F$ tel que $&#92;&#124; x - y &#92;&#124; \leq m + \varepsilon$.

Or $&#92;&#124; y &#92;&#124; \leq &#92;&#124; y - x &#92;&#124; + &#92;&#124; x &#92;&#124; \leq m + \varepsilon + &#92;&#124; x &#92;&#124;$, donc la suite $(y_n)$ est bornée.

(3) Il existe une suite $(y_n)$ bornée minimisant $d$ ; comme $F$ est de dimension finie, $F$ est complet, donc il existe $y_0 \in F$ tel que $y_n \to y_0$.

Donc $\forall n \geq 1$ : $m \leq &#92;&#124; y_n - x &#92;&#124; \leq m + \frac{1}{n}$.

(4) Par continuité de la norme, $&#92;&#124; y_0 - x &#92;&#124; = \lim &#92;&#124; y_n - x &#92;&#124; \leq m$, et $m \leq &#92;&#124; y_0 - x &#92;&#124;$, d'où $&#92;&#124; x - y_0 &#92;&#124; = m$.

</div>

<div class="trnote-bloc" data-type="corrigé" data-page="027verso" data-note="bloc « ex : non-unicité de la projection » (E=R², norme ∞, F=R×{0}, y=(0,1)) supprimé : énoncé sur le scan 027verso, résolution rédigée sur le scan 028recto (||y−z|| = max(|z|,1), minimum pour z∈[−1,1]) — jamais de résolution publiée (règle du dépôt)"></div>
<div class="bloc contre-exemple" markdown="1">
<span class="bloc-titre">Contre-exemple</span>

$E = \mathcal{C}([0,1],\mathbb{R})$, $F$ sev de $E$ constitué des fonctions polynômes, avec $&#92;&#124; f &#92;&#124;&#95;\infty = \sup&#95;{0 \leq x \leq 1} &#124;f(x)&#124;$.

Soit $f : x \mapsto \frac{1}{1-x}$ et $p \in F$ :

$$
\| f - p \|_\infty = \sup_{0 \leq x \leq 1} \Big| \frac{1}{1-x} - p(x) \Big| .
$$

Supposons qu'il existe $p \in F$ tel que $&#92;&#124; f - p &#92;&#124; = d(f,F) > 0$.

Or

$$
\frac{1}{1-x} = 1 + x + \cdots + x^n + \frac{x^{n+1}}{1-x},
$$

et $\forall x \in [0,\frac{1}{2}]$, $0 \leq \frac{x^{n+1}}{1-x} \leq \frac{1}{2^n}$.

Donc $\forall n \geq 0$, $\frac{1}{2^n} \leq &#92;&#124; f - p &#92;&#124;$, d'où

$$
0 \leq \frac{1}{1-x} - \sum_{k=0}^n x^k \leq \| f - p \| ,
$$

absurde car $&#92;&#124; f - p &#92;&#124;$ atteint son minimum.

</div>

## XVI. Parties compactes d'un evn

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition 1</span>

Soit un evn $E$, $A \subset E$. On appelle **recouvrement** de $A$ la donnée d'une famille de parties $(\Omega_i)&#95;{i \in I}$ ($\Omega_i \subset E$) telle que

$$
A \subset \bigcup_{i \in I} \Omega_i .
$$

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque</span>

En particulier, lorsque $A = E$, on parlera de recouvrement de $E$ : donnée de $(\Omega_i)&#95;{i\in I}$ telle que $E = \bigcup&#95;{i \in I} \Omega_i$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition 2</span>

Soit un evn $E$, $(F_i)&#95;{i \in I}$ une famille de parties de $E$. On dit que $(F_i)&#95;i$ vérifie la **propriété de l'intersection finie** si pour tout $J \subset I$ fini, $J \neq \emptyset$,

$$
\bigcap_{j \in J} F_j \neq \emptyset .
$$

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Définition 3 (Borel-Lebesgue)</span>

$E$ evn, $A \subset E$ : on dit que $A$ vérifie la **propriété de Borel-Lebesgue** si de tout recouvrement de $A$ par des ouverts de $E$, on peut extraire un recouvrement fini :

$\forall (U_i)&#95;{i \in I}$ famille d'ouverts de $E$ telle que $A \subset \bigcup&#95;{i \in I} U_i$, il existe $I_0 \subset I$ fini tel que

$$
A \subset \bigcup_{i_0 \in I_0} U_{i_0} .
$$

</div>


<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Remarque (discussion de topologie générale)</span>

Soit $E$, $\mathcal{C} \subset \mathcal{P}(E)$ ; on dit que $(E,\mathcal{C})$ est **compact** si

1) $E$ se sépare : $\forall (x,y) \in E^2$, $\exists U_x \in \mathcal{C}(x)$, $\exists V_y \in \mathcal{C}(y)$ tels que $U_x \cap V_y = \emptyset$ ;

2) de tout recouvrement ouvert de $E$, on peut extraire un R.O.F.

On dit que $E$ est **séquentiellement compact** : toute suite d'éléments de cet espace topologique admet une valeur d'adhérence.

On a : compact $\Rightarrow$ séquentiellement compact ; la réciproque est difficile et fausse en général.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ evn, $A \subset E$ : alors $A$ vérifie BL $\Leftrightarrow$ de tout recouvrement de $A$ par des ouverts de $A$, on peut extraire un recouvrement fini.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

On suppose $A$ BL. Soit $(\Omega_i)&#95;{i \in I}$ un R.O. de $A$ par des ouverts de $A$ :

$$
A = \bigcup_{i \in I} \Omega_i = \bigcup_{i \in I} \Omega_i \cap A = \Big(\bigcup_{i \in I} \Omega_i\Big) \cap A \subset \bigcup_{i \in I} \Omega_i^\circ .
$$

D'après l'hypothèse, il existe $J \subset I$, $J$ fini, $J \neq \emptyset$, tel que $A \subset \bigcup&#95;{j \in J} \Omega_j^\circ \subset \bigcup&#95;{j \in J} \Omega_j$.

Réciproquement (CS) : soit $(U_i)&#95;{i \in I}$ un R.O. de $A$ par des ouverts de $E$ ; alors $(U_i \cap A)&#95;{i\in I}$ est un R.O. de $A$, donc il existe $J \subset I$, $J$ fini, tel que $A \subset \bigcup&#95;{j \in J} (U_j \cap A) \subset \bigcup&#95;{j \in J} U_j$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ evn, $A \subset E$ : alors $A$ vérifie BL $\Leftrightarrow$ pour toute famille $(F_i)&#95;{i \in I}$ de fermés de $A$ telle que $\bigcap&#95;{i \in I} F_i = \emptyset$, il existe $J \subset I$ fini tel que $\bigcap&#95;{j \in J} F_j = \emptyset$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

CN : soit $(F_i)&#95;{i \in I}$ une famille de fermés de $A$ avec $\bigcap&#95;{i \in I} F_i = \emptyset$ ; alors

$$
\Big(\bigcap_{i \in I} F_i\Big)^c = \bigcup_{i \in I} F_i^c \supset A
$$

est un recouvrement ouvert de $A$ ; d'après la propriété précédente, il existe $J \subset I$, $J$ fini, tel que $A \subset \bigcup&#95;{j \in J} F_j^c$, c'est-à-dire $\bigcap&#95;{j \in J} F_j = \emptyset$.

CS : soit $\bigcup&#95;{i \in I} \Omega_i \supset A$ un recouvrement de $A$ par des ouverts ; les $F_i = A \setminus \Omega_i$ sont des fermés de $A$ et $\bigcap&#95;{i \in I} F_i = \emptyset$ ; d'après la propriété précédente, il existe $J \subset I$, $J$ fini, tel que $\bigcap&#95;{j \in J} F_j = \emptyset$, d'où $A \subset \bigcup&#95;{j \in J} \Omega_j$ : $A$ vérifie BL.

</div>


<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ evn, $A \subset E$ : $A$ vérifie BL $\Leftrightarrow$ pour toute famille $(F_i)&#95;{i \in I}$ de fermés de $A$ vérifiant la propriété d'intersection finie, $\bigcap&#95;{i \in I} F_i \neq \emptyset$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

CN : soit $(F_i)&#95;{i\in I}$ une famille de fermés de $A$ telle que $\forall J \subset I$ fini, $\bigcap&#95;{j \in J} F_j \neq \emptyset$ ; si $\bigcap&#95;{i \in I} F_i = \emptyset$, alors par contraposée il existe $J \subset I$ fini tel que $\bigcap&#95;{j \in J} F_j = \emptyset$, contradiction.

CS : c'est la contraposée de la propriété précédente : $A$ vérifie BL.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Rappel</span>

Pour $A \subset E$ vérifiant BL :

1) $A$ vérifie BL ;
2) $\forall (U_i)&#95;{i\in I}$ recouvrement d'ouverts de $A$ : $\exists J \subset I$, $J$ fini, $J \neq \emptyset$, tel que $\bigcup&#95;{j \in J} U_j \supset A$ ;
3) $\forall (F_i)&#95;{i \in I}$ famille de fermés de $A$ : si $\bigcap&#95;{i \in I} F_i = \emptyset$, alors $\exists J \subset I$, $J$ fini, $J \neq \emptyset$, tel que $\bigcap&#95;{j \in J} F_j = \emptyset$.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ evn, $A \subset E$ : si $A$ vérifie BL, alors $A$ est compact de $E$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

CN : soit $(u_n)&#95;{n \in \mathbb{N}} \in A^{\mathbb{N}}$ ; il existe $\varphi : \mathbb{N} \to \mathbb{N}$ telle que $(u&#95;{\varphi(n)}) \to a \in A$.

Montrons que $\bigcap&#95;{n \geq 0} \overline{A \setminus U_n} \neq \emptyset$ : on a $\bigcap&#95;{n\geq 0} \overline{A \setminus U_n} = \overline{\bigcap&#95;{n \geq 0} A \setminus U_n}$, famille de fermés de $A$.

Montrons que $(\overline{A \setminus U_n})&#95;n$ vérifie la propriété de l'intersection finie : soit $\bigcap&#95;{j=1}^p \overline{A \setminus U&#95;{\varphi(j)}} = \overline{A \setminus U&#95;{\varphi(p)}} \neq \emptyset$.

Donc $\bigcap&#95;{n \in \mathbb{N}} \overline{A \setminus U_n} \neq \emptyset$, c'est-à-dire $\bigcap&#95;{n \in \mathbb{N}} U_n \neq \emptyset$ (avec $A$ compact).

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ evn, $A \subset E$ : si $A$ est compact, alors $A$ vérifie BL.

</div>


<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

**Lemme 1** : $E$ evn, $A \subset E$, $A$ compact de $E$ : alors $\forall \varepsilon > 0$, il existe $(U_i)&#95;{i \in I}$ fini de $A$, les $U_i$ étant des boules ouvertes de rayon $\varepsilon$ (schéma : $A$ recouvert de boules).

Si $(U_i)&#95;{i \in I}$ n'existe pas : $\forall i \in I$, $\exists x \in A$ tel que $A \not\subset \bigcup B(x_i,\varepsilon)$ ; on construit $(x_n)$ suite de $A$ telle que $&#92;&#124; x_p - x_n &#92;&#124; \geq \varepsilon$ pour $p \neq n$.

D'après l'hypothèse (compacité, extraction), il existe $\varphi : \mathbb{N} \to \mathbb{N}$ avec $\varphi(p) \to +\infty$ et $(x&#95;{\varphi(n)}) \to a \in A$ ; alors $\exists n_0$ tel que $\forall p \geq n_0$, $x&#95;{\varphi(p)} \in B(a,\varepsilon)$, et $B(a,\varepsilon) \subset \bigcup B(x_i,\varepsilon)$, contradiction.

**Lemme 2** : $E$ evn, $A \subset E$, $A$ compact, $(U_i)&#95;{i \in I}$ famille d'ouverts de $E$ telle que $A \subset \bigcup&#95;{i \in I} U_i$ : alors il existe $I_0 \subset I$ fini tel que $A \subset \bigcup&#95;{i \in I_0} U_i$.

Soit $(u_n)&#95;{n\geq 0} \in A^{\mathbb{N}}$ ; $A$ compact donc il existe $\varphi : \mathbb{N} \to \mathbb{N}$, $\varphi(p) \to +\infty$, avec $(u&#95;{\varphi(p)}) \to a \in A$.

Comme $a \in A \subset \bigcup U_i$, il existe $i \in I$ et $\varepsilon > 0$ tels que $B(a,\varepsilon) \subset U_i$.

Soit $\varepsilon > 0$ ; il existe $n_0$ tel que $\forall n \geq n_0$, $&#92;&#124; u&#95;{\varphi(n)} - a &#92;&#124; \leq \frac{\varepsilon}{2}$, donc $B(u&#95;{\varphi(n)}, \frac{\varepsilon}{2}) \subset B(a,\varepsilon) \subset U_i$.

Pour $y \in B(u&#95;{\varphi(n)}, \frac{\varepsilon}{2})$ : $&#92;&#124; y - a &#92;&#124; \leq &#92;&#124; y - u&#95;{\varphi(n)} &#92;&#124; + &#92;&#124; u&#95;{\varphi(n)} - a &#92;&#124; \leq \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon$.

Soit $n \geq \max(n_0, \frac{2}{\varepsilon})$ : $&#92;&#124; y - a &#92;&#124; \leq \varepsilon$, d'où $B(a,\varepsilon) \subset U_i$ et $A \subset \bigcup B(x_i,\varepsilon) \subset \bigcup&#95;{i\in I_0} U_i$.

</div>


<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ evn, $A \subset E$, $A$ compact de $E$ : alors $A$ est une partie **fermée** de $E$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Montrons que $\complement A$ est ouvert. Soient $x \in \complement A$ et $y \in A$ dans un evn : il existe $U_x \ni x$ ouvert contenant $x$ et $U_y \ni y$ tels que $U_x \cap U_y = \emptyset$.

$\forall y \in A$, $(V&#95;{x,y})&#95;{y \in A}$ constitue un R.O. de $A$ ; comme $A$ est compact, il existe $y_1,\ldots,y_p \in A$ tels que $A \subset \bigcup&#95;{j=1}^p V&#95;{x,y_j}$.

Posons $U_x = \bigcap&#95;{j=1}^p U&#95;{x,y_j}$ : ouvert contenant $x$, et $U_x \cap V&#95;{x,y} = \emptyset$ pour tout $y$, donc $U_x \cap A = \emptyset$, i.e. $U_x \subset \complement A$.

D'où $\complement A$ est ouvert : $A$ est fermé.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété</span>

$E$ evn, $A$ compact de $E$, $B \subset A$, $B$ fermé de $E$ : alors $B$ est une partie **compacte**.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Prenons $(F_i)&#95;{i \in I}$ une famille de fermés de $A$ telle que $\bigcap&#95;{i \in I} F_i = \emptyset$ ; comme $A$ est compact, il existe $J \subset I$, $J$ fini, tel que $\bigcap&#95;{j \in J} F_j = \emptyset$ : $B$ est compact.

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Propriété (familles emboîtées dans un compact)</span>

$E$ evn, $A \subset E$, $A$ compact de $E$. Soit $(F_n)&#95;{n \in \mathbb{N}}$ telle que $\forall n$, $F_n \neq \emptyset$ et $F&#95;{n+1} \subset F_n$ : alors

$$
\bigcap_{n \geq 0} F_n \neq \emptyset .
$$

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

On utilise la propriété de l'intersection finie. Montrons que $\forall J \subset \mathbb{N}$ fini, $\bigcap&#95;{j \in J} F_j \neq \emptyset$ : soit $p = \max J$ ; comme les $F_n$ sont emboîtés, $\bigcap&#95;{j \in J} F_j = F_p \neq \emptyset$.

Donc $\bigcap&#95;{n \in \mathbb{N}} F_n \neq \emptyset$ avec $A$ compact.

</div>


<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (image continue d'un compact)</span>

$E$, $F$ evn, $A \subset E$ compact de $E$, $f : A \to B$ ($B \subset F$) continue : alors $f(A)$ est compact de $F$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Soit $(U_i)&#95;{i \in I}$ un R.O. de $f(A)$ : $\bigcup&#95;{i \in I} U_i \supset f(A)$,

d'où $f^{-1}(\bigcup&#95;{i \in I} U_i) \supset A$, c'est-à-dire $A \subset \bigcup&#95;{i \in I} f^{-1}(U_i)$.

Les $f^{-1}(U_i)$ sont des R.O. de $A$, et $A$ est compact : il existe $J \subset I$, $J$ fini, tel que $A \subset \bigcup&#95;{j \in J} f^{-1}(U_j)$,

d'où

$$
f(A) \subset f\Big(\bigcup_{j \in J} f^{-1}(U_j)\Big) = \bigcup_{j \in J} f(f^{-1}(U_j)) \subset \bigcup_{j \in J} U_j .
$$

Donc $f(A)$ est compact de $F$.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème (Heine)</span>

$E$ evn, $A$ compact de $E$, $f : A \to B$ ($B$ dans $F$, $F$ evn) continue : alors $f$ est **uniformément continue**.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Reprenons la continuité de $f$ en tout $x \in A$ : $\forall x \in A$, $\forall \varepsilon > 0$, $\exists \alpha > 0$ tel que $\forall y$, $&#92;&#124; x - y &#92;&#124; \leq \alpha \Rightarrow &#92;&#124; f(x) - f(y) &#92;&#124; \leq \varepsilon$.

Soit $\varepsilon > 0$ ; $(B(x,\frac{\alpha_x}{2}))&#95;{x \in A}$ est un R.O. de $A$ : il existe $(x_i)&#95;{i \in I}$ fini tel que $A = \bigcup&#95;{i \in I} B(x_i,\frac{\alpha&#95;{x_i}}{2})$ (R.O. fini de $A$).

Posons $\delta = \min&#95;{i \in I} \frac{\alpha(x_i)}{2}$.

Soient $x, y \in A^2$ avec $&#92;&#124; x - y &#92;&#124; \leq \delta$ : il existe $i$ tel que $x \in B(x_i, \frac{\alpha_i}{2})$, donc $&#92;&#124; x - x_i &#92;&#124; \leq \frac{\alpha_i}{2}$ ;

alors $&#92;&#124; y - x_i &#92;&#124; \leq &#92;&#124; y - x &#92;&#124; + &#92;&#124; x - x_i &#92;&#124; \leq \delta + \frac{\alpha_i}{2} \leq \alpha_i$,

d'où $&#92;&#124; f(x) - f(y) &#92;&#124; \leq &#92;&#124; f(x) - f(x_i) &#92;&#124; + &#92;&#124; f(x_i) - f(y) &#92;&#124; \leq 2\varepsilon$.

Donc $\forall x,y \in A$, $&#92;&#124; x - y &#92;&#124; \leq \delta \Rightarrow &#92;&#124; f(x) - f(y) &#92;&#124; \leq 2\varepsilon$ : $f$ est uniformément continue.

</div>

<div class="bloc theoreme" markdown="1">
<span class="bloc-titre">Théorème</span>

$(a,b) \in \mathbb{R}^2$, $a \leq b$ : $[a,b]$ est compact de $\mathbb{R}$.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

Avec les recouvrements : soit $(U_i)&#95;{i \in I}$ un R.O. de $[a,b]$. Posons

$$
R = \big\{ x \in [a,b] \mid [a,x] \text{ admet un recouvrement fini par les } U_i \big\} .
$$

$a \in R$ ; $R$ admet une borne supérieure. Soit $m = \sup R$. Montrons que $m = b$.

</div>


<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration (fin) — compacité de $[a,b]$ dans $\mathbb{R}$</span>

Par déf. $(U_i)&#95;{i \in I}$ : il existe $i_0 \in I$ tel que $m \in U&#95;{i_0}$, $U&#95;{i_0}$ étant un ouvert contenant $m$.

$\forall \varepsilon > 0$, $\exists n \in \mathbb{N}$, $m - \varepsilon \in U&#95;{i_0} \cap \Omega$.

On a $m = \sup \Omega$, donc $\exists \ell \in \mathbb{R}$ tel que $m - \ell \in \Omega$.

Donc $\exists J$ finie tel que $[a, m] \subset \bigcup&#95;{i \in J} U_i$.

Et alors $[a, m] \subset \bigcup&#95;{i \in J \cup \lbrace i_0 \rbrace} U_i$, avec $m \in U&#95;{i_0}$.

Si $m \neq b$, on a $m < b$ ; soit $\varepsilon > 0$ tel que $]m - \varepsilon, m + \varepsilon[ \subset U&#95;{i_0}$.

Et $m + \varepsilon < b$.

Et alors $m + \varepsilon \in \Omega$ et $[a, m + \varepsilon] \subset \bigcup&#95;{i \in J \cup \lbrace i_0 \rbrace} U_i$ : absurde.

Donc $m = b$.

Donc $\exists J$ finie tel que $[a, b] \subset \bigcup&#95;{i \in J} U_i$.

$[a, b]$ est compact.

</div>

<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Fin — Rappel (hypothèse)</span>

Rappel (h.p.) : $E$ evn, $F$ voisinage de $0$ compact (par une norme donnée), alors $E$ est de dimension finie.

</div>

<div class="bloc demo" markdown="1">
<span class="bloc-titre">Démonstration</span>

$\forall x \in B'(0,1)$ : $(B(x, \varepsilon))&#95;{x \in B'(0,1)}$ recouvre $B'(0,1)$.

$B'(0,1)$ compacte : on en extrait un sous-recouvrement fini.

$\exists a_1, \dots, a_p \in B(0,1)$ tels que $B'(0,1) \subset \bigcup&#95;{i=1}^{p} B(a_i, \varepsilon)$.

Soit $F = \mathrm{Vect}(a_1, \dots, a_p)$ ; $F$ s.e.v. de dimension finie.

Comme $F \subsetneq E$, il existe $x \in E$ tel que $x \notin F$.

$a = d(x, F) > 0$ (car $d(x, F) = 0 \Leftrightarrow x \in F$).

$\forall \varepsilon > 0$, $\exists y \in F$ tel que $\lVert x - y \rVert \leq a + \varepsilon$.

$z = x - y$ ; $\frac{z}{\lVert z \rVert} \in B'(0,1)$.

Donc $\exists i \in \llbracket 1, p \rrbracket$ tel que $\frac{z}{\lVert z \rVert} \in B(a_i, \varepsilon)$.

$x = y + z$, avec $\lVert x - y \rVert \geq a$ et $\lVert x - y \rVert \leq a + \varepsilon$.

D'où $F = E$, donc $E = \mathrm{Vect}(a_1, \dots, a_p)$.

$E$ est de dimension finie.

Fin.

</div>


<div class="trnote-bloc" data-type="illisible" data-page="031verso" data-note="page 031verso illisible ou quasi vierge (transparence du verso) — non transcrite"></div>


## XVII. Liste d'équivalences

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">A bornée</span>

$A \subset E$, $E$ evn, $A \neq \varnothing$ : $A$ bornée

\[
\Longleftrightarrow \exists M \in \mathbb{R}\ \mid\ \sup_{(x,y) \in A^2} \lVert x - y \rVert \leq M
\]

\[
\Longleftrightarrow \exists p \in \mathbb{R}\ \mid\ \forall a \in A,\ A \subset B(a, p).
\]

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">A ouverte de E</span>

$A \subset E$, $E$ evn (ou $E$ métrique, $d(x,y) = \lVert x - y \rVert$) : $A$ ouverte de $E$

\[
\begin{aligned}
\Longleftrightarrow\ & A = \varnothing \text{ ou } \forall x \in A,\ \exists \rho > 0,\ B(x, \rho) \subset A \\
\Longleftrightarrow\ & A \text{ réunion de boules ouvertes} \\
\Longleftrightarrow\ & A \text{ voisinage de tous ses points} \\
\Longleftrightarrow\ & A = \overset{\circ}{A} \\
\Longleftrightarrow\ & A \text{ est la préimage d'un ouvert par une application continue.}
\end{aligned}
\]

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">V voisinage de a dans E</span>

$a \in E$, $V \subset E$, $E$ evn (ou $E$ métrique, $d(x,y) = \lVert x - y \rVert$) : $V$ voisinage de $a$ dans $E$

\[
\Longleftrightarrow V \text{ contient un ouvert contenant } a.
\]

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">F fermé de E</span>

$F \subset E$, $E$ evn (ou $E$ métrique, fonction topologique) : $F$ fermé de $E$

\[
\begin{aligned}
\Longleftrightarrow\ & \text{toute suite de termes de } F \text{ qui converge a sa limite dans } F \\
\Longleftrightarrow\ & F = \overline{F} \\
\Longleftrightarrow\ & F \text{ est la préimage d'un fermé par une application continue.}
\end{aligned}
\]

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">A dense dans E</span>

$A \subset E$, $E$ evn (ou $E$ métrique d'une topologie) : $A$ dense dans $E$

\[
\begin{aligned}
\Longleftrightarrow\ & \overline{A} = E \\
\Longleftrightarrow\ & \text{tout ouvert non vide de } E \text{ coupe } A \\
\Longleftrightarrow\ & \forall x \in E,\ \exists (x_n)_n \in A^{\mathbb{N}}\ \mid\ (x_n)_n \to x.
\end{aligned}
\]

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">B ouvert relativement à A</span>

$A \subset E$, $B \subset A$, $E$ evn (ou $E$ métrique) : $B$ ouvert relatif à $A$

\[
\begin{aligned}
\Longleftrightarrow\ & B \text{ ouvert de } A \text{ selon la topologie de } E \text{ induite sur } A \\
\Longleftrightarrow\ & \text{il existe un ouvert } O \text{ de } E \text{ tel que } B = O \cap A.
\end{aligned}
\]

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">F fermé relatif à A</span>

$A \subset E$, $F \subset A$, $E$ evn (ou $E$ métrique) : $F$ fermé relatif à $A$

\[
\begin{aligned}
\Longleftrightarrow\ & F \text{ fermé de } A \text{ pour la topologie de } E \text{ induite sur } A \\
\Longleftrightarrow\ & \text{il existe un fermé } G \text{ de } E \text{ tel que } F = G \cap A.
\end{aligned}
\]

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">V voisinage relatif de a</span>

$A \subset E$, $V \subset A$, $a \in A$, $E$ evn (ou $E$ métrique) : $V$ voisinage relatif de $a$

\[
\begin{aligned}
\Longleftrightarrow\ & V \text{ voisinage de } a \text{ pour la topologie de } E \text{ induite sur } A \\
\Longleftrightarrow\ & \exists W \in \mathcal{V}_E(a)\ \mid\ V = W \cap A.
\end{aligned}
\]

</div>


<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Limite en un point</span>

$E, F$ evn (ou cm), $A \subset E$, $B \subset F$, $f : E \to F$, $a \in \overline{A}$ : $\lim\limits&#95;{a} f = a$

\[
\begin{aligned}
\Longleftrightarrow\ & \forall V \in \mathcal{V}_F(a),\ \exists U \in \mathcal{V}_E(a)\ \mid\ f(U) \subset V \\
\Longleftrightarrow\ & \forall \varepsilon > 0,\ \exists \alpha > 0,\ \forall x \in A,\ \lVert x - a \rVert \leq \alpha \Rightarrow \lVert f(x) - a \rVert \leq \varepsilon \\
\Longleftrightarrow\ & \forall (x_n) \in A^{\mathbb{N}}\ \mid\ \lim x_n = a \text{ alors } \lim f(x_n) = a \\
\Longleftrightarrow\ & \forall (x_n)_n \in A^{\mathbb{N}}\ \mid\ \lim x_n = a \text{ alors } (f(x_n))_n \to a \\
\Longleftrightarrow\ & \forall \varepsilon > 0,\ \exists U \in \mathcal{V}_E(a),\ \forall x \in U \cap A,\ \lVert f(x) - a \rVert \leq \varepsilon \\
\Longleftrightarrow\ & \lim\limits_{x \to a,\ x \in A} f(x) = a.
\end{aligned}
\]

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Continuité en un point</span>

$E, F$ evn (ou cm), $A \subset E$, $B \subset F$, $f : E \to F$, $a \in A$ : $f$ continue en $a$

\[
\begin{aligned}
\Longleftrightarrow\ & \lim\limits_{x \to a} f(x) = f(a) \\
\Longleftrightarrow\ & \forall (u_n)_n \in A^{\mathbb{N}}\ \mid\ \lim u_n = a \text{ alors } \lim f(u_n) = f(a).
\end{aligned}
\]

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Continuité sur A</span>

$E, F$ evn (ou cm), $A \subset E$, $D \subset F$, $f : E \to F$ : $f$ continue sur $A$

\[
\begin{aligned}
\Longleftrightarrow\ & f \text{ continue en } a,\ \forall a \in A \\
\Longleftrightarrow\ & \text{la continuité est un concept local} \\
\Longleftrightarrow\ & \text{la préimage de tout ouvert relatif à } B \text{ est un ouvert relatif à } A \\
\Longleftrightarrow\ & \forall (u_n)_n \in A^{\mathbb{N}},\ \lim u_n = a \in A \text{ alors } \lim f(u_n) = f(a).
\end{aligned}
\]

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Continuité uniforme sur A</span>

$E, F$ evn (ou cm), $A \subset E$, $D \subset F$, $f : E \to F$ : $f$ uniformément continue sur $A$

\[
\begin{aligned}
\Longleftrightarrow\ & \forall \varepsilon > 0,\ \exists \alpha > 0,\ \forall (x, y) \in A^2,\ \lVert x - y \rVert < \alpha \Rightarrow \lVert f(x) - f(y) \rVert \leq \varepsilon \\
\Longleftrightarrow\ & \forall \varepsilon > 0,\ \exists \alpha > 0,\ \forall x \in A,\ \forall y \in A,\ \lVert x - y \rVert < \alpha \Rightarrow \lVert f(x) - f(y) \rVert < \varepsilon \\
\Longleftrightarrow\ & \forall (u_n)_n, (v_n)_n \in A^{\mathbb{N}}\ \mid\ (u_n - v_n)_n \to 0 \text{ alors } \lim \lVert f(u_n) - f(v_n) \rVert = 0.
\end{aligned}
\]

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Valeur d'adhérence</span>

$E$ evn cm et $(u_n) \in E^{\mathbb{N}}$, $a \in E$ : $a$ valeur d'adhérence de $(u_n)&#95;n$

\[
\begin{aligned}
\Longleftrightarrow\ & \forall V \in \mathcal{V}_E(a),\ \forall N \in \mathbb{N},\ \exists n \geq N\ \mid\ u_n \in V \\
\Longleftrightarrow\ & a \in \bigcap_{n} \overline{S_n},\quad S_n = \lbrace u_k \mid k \geq n \rbrace \\
\Longleftrightarrow\ & \exists \varphi \in \mathbb{N}^{\mathbb{N}} \text{ strictement croissante } \mid\ u_{\varphi(n)} \to a \\
\Longleftrightarrow\ & \lbrace n \in \mathbb{N} \mid u_n \in V \rbrace \text{ infini } \forall V \in \mathcal{V}(a).
\end{aligned}
\]

</div>

<div class="bloc propriete" markdown="1">
<span class="bloc-titre">Suite de Cauchy</span>

$E$ evn cm, $(u_n) \in E^{\mathbb{N}}$ : $(u_n)$ suite de Cauchy

\[
\begin{aligned}
\Longleftrightarrow\ & \forall \varepsilon > 0,\ \exists N \in \mathbb{N}\ \mid\ \forall (p, q) \in \mathbb{N}^2,\ p, q \geq N \Rightarrow \lVert u_p - u_q \rVert \leq \varepsilon \\
\Longleftrightarrow\ & \forall \varepsilon > 0,\ \exists N \in \mathbb{N},\ S_N \text{ borné et } \mathrm{diam}(S_N) \leq \varepsilon.
\end{aligned}
\]

</div>


<div class="bloc remarque" markdown="1">
<span class="bloc-titre">A Metric for the Symmetric Group</span>

Article imprimé (American Mathematical Monthly, problème 6486 [1985, 62], proposé par Liviu I. Nicolaescu, University Ai Cuza Iasi, Romania). La solution imprimée qui figure sur la page n'est pas reproduite.

</div>

<ol class="enonces">
<li>Soit $S_n$ l'ensemble des permutations de $1, 2, \dots, n$. Pour $\sigma, \tau \in S_n$, on définit $d(\sigma, \tau)$ comme le nombre d'inversions de la permutation $\sigma \cdot \tau^{-1}$. Montrer que $d$ est une métrique sur $S_n$.</li>
</ol>

<div class="trnote-bloc" data-type="illisible" data-page="033verso" data-note="page 033verso illisible ou quasi vierge (transparence du verso) — non transcrite"></div>


## XVIII. Exercices (TD 19/10/94)

<ol class="enonces">
<li>Soit $A \in S_n(\mathbb{R})$, de valeurs propres $d_1, \dots, d_n$. Montrer que $\sum&#95;{i=1}^{n} d_i^2 = \sum&#95;{i,j} a&#95;{ij}^2.$
</li>
<li>On donne $n$ réels $x_1, \dots, x_n$ tous $> 0$ ($n \geq 1$). On pose $Z = \lbrace z = (z_1, \dots, z_n) \mid \forall i,\ z_i \geq 0 \text{ et } \prod z_i = 1 \rbrace.$ 1) Déterminer $\inf&#95;{z \in Z} \sum&#95;{i=1}^{n} \frac{x_i z_i}{n}.$
</li>
<li><ol>
<li>$B \in S_n(\mathbb{R})$, définie positive, montrer que : $\sqrt[n]{\det(I + B)} \geq 1 + \sqrt[n]{\det B}.$
</li>
<li>$A$ et $B \in S_n(\mathbb{R})$, définies positives ; montrer que : $\sqrt[n]{\det(A + B)} \geq \sqrt[n]{\det A} + \sqrt[n]{\det B}.$
</li>
</ol></li>
<li>$E$ evn ; $U$ ouvert de $E$. Mq. $F_2(U) = F_2(\overline{U}) \Leftrightarrow \overset{\circ}{\overline{U}} = U.$
</li>
<li>$E$ evn, $F$ sev de $E$ tel que $F \neq \varnothing$. Mq. $F = E$.</li>
<li>Sur $\mathbb{R}^2$, on définit $N : \mathbb{R}^2 \to \mathbb{R}$, $(x, y) \mapsto \sup\limits&#95;{\substack{(s,t) \in \mathbb{R}^2 \\ s^2 + t^2 = 1}} \lvert sx + ty \rvert$. Mq. $N$ est une norme et représenter $B(0,1)$.</li>
</ol>

<div class="trnote-bloc" data-type="illisible" data-page="034verso" data-note="page 034verso illisible ou quasi vierge (transparence du verso) — non transcrite"></div>


<div class="bloc remarque" markdown="1">
<span class="bloc-titre">Concours d'admission 1990 — Mathématiques I (M, P', T.A.)</span>

École Nationale des Ponts et Chaussées, Écoles Nationales Supérieures de l'Aéronautique et de l'Espace, de Techniques Avancées, des Télécommunications, des Mines de Paris, des Mines de Saint-Étienne, des Mines de Nancy, des Télécommunications de Bretagne, École Polytechnique (Option T.A.). Première épreuve, options M, P', T.A. (Durée de l'épreuve : 4 heures). L'énoncé de cette épreuve, commune aux candidats des options M, P' et T.A., comporte 4 pages.

</div>

### Partie I — Étude d'un endomorphisme de l'espace des polynômes réels

Soit $\varphi$ l'application qui, à un polynôme réel $P$, fait correspondre le polynôme $\varphi(P)$ défini par la relation :
$$
\varphi(P)(X) = P(X+1) + P(X).
$$

<ol class="enonces">
<li>Vérifier brièvement que $\varphi$ est un endomorphisme de l'espace des polynômes réels $\mathbb{R}[X]$ et déterminer la seule valeur propre de $\varphi$. Déterminer le sous-espace propre associé $E$.</li>
<li><ol>
<li>Déterminer le noyau de l'application $\varphi$. Peut-on en conclure que $\varphi$ est un automorphisme de $\mathbb{R}[X]$ ?</li>
<li>Démontrer que l'espace vectoriel $\mathbb{R}&#95;n[X]$ des polynômes réels de degré inférieur ou égal à $n$ est stable par $\varphi$. Montrer que la restriction $\varphi_n$ de $\varphi$ à $\mathbb{R}&#95;n[X]$ est un automorphisme.</li>
<li>Démontrer que $\varphi$ est un automorphisme de $\mathbb{R}[X]$.</li>
</ol></li>
<li><ol>
<li>Démontrer que $\mathbb{R}[X]$ est égal à la somme directe du sous-espace vectoriel $E$ et du sous-espace vectoriel $\mathrm{Im}&#92;&#44;\varphi$, ensemble des polynômes égaux aux produits du polynôme $X$ et d'un polynôme quelconque de $\mathbb{R}[X]$.</li>
<li>Démontrer que la restriction de $\varphi - 2&#92;&#44;\mathrm{Id}$ à $X\mathbb{R}[X]$ est une application injective. En déduire que la restriction de $\varphi - 2&#92;&#44;\mathrm{Id}$ à $X\mathbb{R}&#95;{n-1}[X]$ est une application bijective à valeurs dans $\mathbb{R}&#95;{n-1}[X]$. Donner une inégalité entre le degré du polynôme $P$ et celui du polynôme $(\varphi - 2&#92;&#44;\mathrm{Id})(P)$.</li>
<li>En déduire qu'il existe une suite de polynômes $(U_n)&#95;{n=0,1,\dots}$ vérifiant les relations : $U_0 = 1$ ; pour tout $n$ entier, $n \geq 1$ : $U_n(0) = 0,\qquad U_n(X+1) = U_n(X) + U&#95;{n-1}(X).$ Préciser le degré de $U_n$ et le terme dominant.</li>
</ol></li>
</ol>

<div class="trnote-bloc" data-type="illisible" data-page="035verso" data-note="page 035verso illisible ou quasi vierge (transparence du verso) — non transcrite"></div>


<ol class="enonces">
<li>Soient $n$ et $p$ deux entiers naturels tels que $p+1 \leq n$. Calculer $U_n(p)$. En déduire l'expression du polynôme $U_n$. Vérifier que la suite $(U_n)&#95;{n=0,1,2,\dots}$ est une base de $\mathbb{R}[X]$.</li>
<li>Déterminer la matrice de la restriction de l'application $\varphi$ à $\mathbb{R}&#95;n[X]$, muni de la base $(U_k)&#95;{k=0,1,\dots,n}$.</li>
</ol>

### Partie II — Définition et propriétés d'une série de polynômes $P_n$

<ol class="enonces">
<li>En utilisant par exemple des résultats établis dans la première partie, prouver l'existence et l'unicité d'une suite de polynômes $(P_n)&#95;{n=0,1,2,\dots}$ de $\mathbb{R}[X]$ telle que l'image par $\varphi$ de $P_n$ est le polynôme $2X^n$. Préciser le degré de $P_n$ et son terme dominant. Calculer $P_0$, $P_1$, $P_2$. Comparer $P_n(0)$ et $P_n(1)$.</li>
<li><ol>
<li>Démontrer : pour tout entier naturel $n$ et tout réel $x$, $P_n(1-x) = (-1)^n P_n(x)$. En déduire les valeurs de $P&#95;{2n}(0)$, $P&#95;{2n}(1)$ et $P&#95;{2n+1}\left(\frac{1}{2}\right)$.</li>
<li>Démontrer : pour tout entier $n$, $n \geq 1$, $P'&#95;n = n P&#95;{n-1}$. Calculer $P_3$, $P_4$, $P_5$.</li>
<li>Dresser le tableau des variations des restrictions des fonctions polynômes $P_n$ à l'intervalle $[0,1]$ (on pourra utiliser une récurrence sur $n$).</li>
</ol></li>
<li>Démontrer que pour tout entier naturel $n$ et pour tout couple de réels $(x,y)$, on a la relation : $P_n(x+y) = \sum&#95;{k=0}^{n} C_n^k&#92;&#44; P&#95;{n-k}(x)&#92;&#44; y^k.$ $C_n^k$ est le coefficient binomial ; on pose $p_n = P&#95;{2n+1}(1)$ ; établir la relation de récurrence : $p_n = \frac{1}{2}\left(1 - \sum&#95;{k=0}^{n-1} C&#95;{2n+1}^{2k+1}&#92;&#44; p_k\right).$
</li>
<li>Développement en série trigonométrique des fonctions polynômes $P_n$ sur l'intervalle $[0,1]$.<ol>
<li>Soit $g$ la fonction périodique de période égale à 2, paire, prenant mêmes valeurs que $P_1$ sur l'intervalle $[0,1]$. Développer $g$ en série de Fourier, en déduire les valeurs des sommes des séries $S_1$ et $S_2$ : $S_1 = \sum&#95;{n=0}^{\infty} \frac{1}{(2n+1)^2},\qquad S_2 = \sum&#95;{n=1}^{\infty} \frac{1}{n^2}.$
</li>
<li>Établir, pour tout $x$ de l'intervalle $[0,1]$, et tout entier $k$, $k \geq 1$, les relations : $P&#95;{2k-1}(x) = (-1)^k&#92;&#44; \frac{4}{\pi^{2k}}&#92;&#44; (2k-1)!\ \sum&#95;{n=0}^{\infty} \frac{\cos((2n+1)\pi x)}{(2n+1)^{2k}}.$
</li>
</ol></li>
</ol>

<div class="trnote-bloc" data-type="illisible" data-page="036verso" data-note="page 036verso illisible ou quasi vierge (transparence du verso) — non transcrite"></div>


## XIX. Quelques propriétés des applications SCI et SCS et une application à l'existence d'un point fixe

### I

On désigne par $V$ un $\mathbb{R}$-evn.

Soit $E$ une partie de $V$ ; $f : E \to \mathbb{R}$, $x_0 \in E$.

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Semi-continuité inférieure en un point (SCI)</span>

On dit que $f$ est **semi-continue inférieurement** en $x_0$ (on abrège : SCI en $x_0$) si :
$$
\forall \varepsilon > 0,\ \exists V \in \mathcal{V}(x_0)\ \mid\ \forall x \in V \Rightarrow f(x) > f(x_0) - \varepsilon
$$
où $\mathcal{V}(x_0)$ désigne l'ensemble des voisinages de $x_0$.

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">Semi-continuité supérieure en un point (SCS)</span>

On dit que $f$ est **semi-continue supérieurement** (en abrégé : SCS) en $x_0$ si :
$$
\forall \varepsilon > 0,\ \exists V \in \mathcal{V}(x_0)\ \mid\ \forall x \in V \Rightarrow f(x) < f(x_0) + \varepsilon
$$

</div>

<div class="bloc definition" markdown="1">
<span class="bloc-titre">SCI (resp. SCS) sur E</span>

On dit que $f$ est SCI (resp. SCS) sur $E$ si $f$ est SCI (resp. SCS) en tout point de $E$.

</div>

<ol class="enonces">
<li>Montrer que $f$ est SCI en $x_0 \in E$ si et seulement si $(-f)$ est SCS en $x_0$.</li>
<li>Montrer que $f$ est continue sur $E$ si et seulement si $f$ est SCI et SCS sur $E$.</li>
<li>Montrer qu'une condition nécessaire et suffisante pour que $f$ soit SCI sur $E$ est que, pour tout $\lambda \in \mathbb{R}$, $\lbrace x \in E \mid f(x) > \lambda \rbrace$ soit un ouvert de $E$.</li>
<li>Montrer que si $f$ et $g$ sont SCI sur $I$, alors il en est de même de $f+g$, et de $\lambda f$ pour $\lambda > 0$.</li>
<li>Montrer que si $E$ est compact, et $f$ SCI sur $E$, alors $f$ atteint son minimum.</li>
<li>Soit $I$ un ensemble non vide, $(f_i)&#95;{i \in I}$ une famille d'applications de $E$ dans $\mathbb{R}$, telle que, pour tout $x \in E$, $\sup\limits&#95;{i \in I} f_i(x) \in \mathbb{R}$, et telle que, pour tout $i \in I$, $f_i$ soit SCI sur $E$, alors $x \mapsto \sup\limits&#95;{i \in I} f_i(x)$ est SCI.</li>
<li><ol>
<li>Soit $n \in \mathbb{N}^{&#42;}$, $f : \mathbb{R} \to \mathbb{R}$ définie par $f(x) = \begin{cases} 0 & \text{si } x = 0 \\ \frac{1}{x^n} & \text{si } x \neq 0 \end{cases}$. $f$ est-elle SCI en zéro ?</li>
<li>$g : \mathbb{R} \to \mathbb{R}$ définie par $g(x) = \begin{cases} 0 & \text{si } x \in \mathbb{Q} \\ 1 & \text{si } x \notin \mathbb{Q} \end{cases}$. Montrer que $g$ est SCI en $x_0 \in \mathbb{Q}$ et SCS en $x_0 \in \mathbb{R} \setminus \mathbb{Q}$.</li>
</ol></li>
</ol>

### II

On suppose toujours que $V$ est un $\mathbb{R}$-evn et $E$ une partie complète de $V$. On donne $f : E \to E$ vérifiant les 3 conditions :

<ol class="enonces">
<li>$F : E \to \mathbb{R}$, $x \mapsto \lVert x - f(x) \rVert$ est SCI</li>
<li>$\inf\limits&#95;{x \in E} \lVert x - f(x) \rVert = 0$</li>
<li>$\forall \varepsilon > 0,\ \exists \eta > 0,\ \forall (x,y) \in E^2$, $\max(\lVert x - f(x) \rVert, \lVert y - f(y) \rVert) \leq \eta \Rightarrow \lVert f(x) - f(y) \rVert \leq \varepsilon$</li>
</ol>

Pour tout $\alpha > 0$, on pose : $G&#95;\alpha = \lbrace x \in E \mid \lVert x - f(x) \rVert \leq \tfrac{1}{\alpha} \rbrace$

<div class="trnote-bloc" data-type="illisible" data-page="037verso" data-note="page 037verso illisible ou quasi vierge (transparence du verso) — non transcrite"></div>


<ol class="enonces">
<li>Montrer que pour tout $n \in \mathbb{N}^{&#42;}$, $G_n$ est non vide et fermé.</li>
<li>Montrer que $\bigcap\limits&#95;{n \geq 1} \overline{f(G_n)}$ se réduit à un élément $\omega$. (on pourra justifier l'existence de $\varphi$ injection croissante de $\mathbb{N}^{&#42;}$ vers $\mathbb{N}^{&#42;}$ telle que $\Delta\left(\overline{f(G&#95;{\varphi(n)})}\right) \leq \frac{1}{n}$ et $\bigcap\limits&#95;{n \geq 1} \overline{f(G&#95;{\varphi(n)})} = \bigcap\limits&#95;{n \geq 1} \overline{f(G_n)}$). ($\Delta(A) =$ diamètre de $A$)</li>
<li>Montrer que $\omega$ est point fixe de $f$ (on montrera l'existence d'une suite $(x_n)&#95;{n \geq 1}$, telle que pour tout $n \geq 1$, $x_n \in G_n$, et qui converge vers $\omega$, puis on montrera que $\omega \in \bigcap\limits&#95;{n \geq 1} G_n$)</li>
<li>Montrer que $f$ a au plus un point fixe.</li>
</ol>

<div class="trnote-bloc" data-type="illisible" data-page="038verso" data-note="page 038verso illisible ou quasi vierge (transparence du verso) — non transcrite"></div>


## XX. Exercices sur les evn

<ol class="enonces">
<li>$E$ eve (euclidien). Mq. $O(E)$ compact.</li>
<li>$A \in \mathcal{M}&#95;n(\mathbb{C})$. Mq. $\lim\limits&#95;{k \to +\infty} A^k = 0$ ssi $\rho(A) < 1$ (i.e. rayon spectral).</li>
<li>Mq. l'ensemble des matrices diagonalisables de $\mathcal{M}&#95;n(\mathbb{C})$ est dense dans $\mathcal{M}&#95;n(\mathbb{C})$.</li>
<li>$E$ evn ; $f \in E^{&#42;}$, $f \neq 0$. Mq. $f$ continue ssi $\ker f$ fermé.</li>
<li>Mq. $GL_n(\mathbb{C})$ dense dans $\mathcal{M}&#95;n(\mathbb{C})$. En déduire qu'il existe une base de $\mathcal{M}&#95;n(\mathbb{C})$ constituée de matrices inversibles.</li>
<li>$E$ $\mathbb{R}$-ev de dim finie ; $\lVert\cdot\rVert$ norme sur $E$ et $\lVert\cdot\rVert$ norme sur $\mathcal{L}(E)$ ; on suppose $f \in \mathcal{L}(E)$ tq $\lVert f\rVert \leq 1$. Mq. $E = \ker(f - I) \oplus \mathrm{Im}(f - I)$.</li>
<li>$\mathbb{R}^n$ muni du produit scalaire $(x \mid y) = \sum x_i y_i$ et de la norme $\lVert x\rVert = \sqrt{\sum x_i^2}$. On suppose $A$ telle que $\lVert A\rVert \leq 1$ ; mq. $S = I + \frac{1}{2}(A + {}^tA)$ est symétrique positive.</li>
<li>$E = \mathcal{M}&#95;n(\mathbb{C})$, $0 < p \leq n$ ; l'ens. des matrices de rang égal à $p$ est-il fermé ?</li>
</ol>

<div class="trnote-bloc" data-type="illisible" data-page="039verso" data-note="page 039verso illisible ou quasi vierge (transparence du verso) — non transcrite"></div>


Soit $E$ un $\mathbb{R}$-evn complet ; $B$ un convexe, fermé, borné de $E$ ; $f : B \to B$ vérifiant :
$$
\forall (x,y) \in B^2,\quad \lVert f(x) - f(y) \rVert \leq \lVert x - y \rVert \qquad (*)
$$

<ol class="enonces">
<li>Montrer que : $\forall \varepsilon > 0,\ \exists x&#95;\varepsilon \in B\ \mid\ \lVert f(x&#95;\varepsilon) - x&#95;\varepsilon \rVert \leq \varepsilon$ (on dit alors que $x&#95;\varepsilon$ est un $\varepsilon$-point fixe de $f$)</li>
<li><ol>
<li>$E$ désigne un $\mathbb{R}$-ev de dimension finie ; on suppose toujours que $f$ vérifie $(&#42;)$ ; montrer, avec la question précédente, que $f$ a un point fixe ; a-t-on, en général, unicité du point fixe ?</li>
<li>On prend $E = c_0$ evn des suites réelles convergeant vers zéro, (muni de la norme $\lVert x\rVert = \sup\limits&#95;{n \geq 0} \lvert x_n \rvert$) ; montrer que $E$ est complet ; on prend $B$ boule unité fermée de $c_0$ et $f$, l'application $f : B \to B$, $(x_n)&#95;{n \geq 0} \mapsto (y_n)&#95;{n \geq 0}$ où, pour tout $n \geq 0$, $y&#95;{n+1} = x_n$, et $y_0 = 1$. $f$ a-t-elle des points fixes ?</li>
</ol></li>
<li>Application. Pour tout $X = \begin{pmatrix} x_1 \\ \vdots \\ x_n \end{pmatrix} \in \mathbb{R}^n$, on dit que $X$ est positif ou nul, ce que l'on écrit $X \geq 0$, si : $\forall i \in \llbracket 1, n \rrbracket$, $x_i \geq 0$ (il est clair que c'est une relation d'ordre).

Soit $A = (a&#95;{ij}) \in \mathcal{M}&#95;n(\mathbb{R})$ telle que :
\[
\begin{cases}
1)\ \forall (i,j) \in \llbracket 1, n \rrbracket^2,\ a_{ij} \geq 0 \\
2)\ \forall j \in \llbracket 1, n \rrbracket,\ \displaystyle\sum_{i=1}^{n} a_{ij} = 1
\end{cases}
\]
Montrer qu'il existe $X = \begin{pmatrix} x_1 \\ \vdots \\ x_n \end{pmatrix} \in \mathbb{R}^n$ tel que $X \geq 0$, $\displaystyle\sum&#95;{i=1}^{n} x_i = 1$, et $AX = X$.</li>
</ol>

<div class="trnote-bloc" data-type="illisible" data-page="040verso" data-note="page 040verso illisible ou quasi vierge (transparence du verso) — non transcrite"></div>


## XXI. Quelques exercices simples sur les evn

<ol class="enonces">
<li>**Ex 1.** Soit $E = \mathcal{C}([0,1], \mathbb{R})$ ; $p$ un entier $\geq 2$ ; $f_1, f_2, \ldots, f_p$, $p$ éléments de $E$. On munit $E$ de la norme de la convergence uniforme $&#92;&#124;\cdot&#92;&#124;&#95;\infty$.

Soit $N : \mathbb{R}^p \longrightarrow \mathbb{R}$, $X = (x_1, \ldots, x_p) \longmapsto N(X) = \left&#92;&#124; \sum&#95;{k=1}^{p} x_k f_k \right&#92;&#124;&#95;\infty$.

Trouver une CNS pour que $N$ soit une norme sur $\mathbb{R}^p$.</li>
<li>**Ex 2.** Soit $E = \mathcal{C}^2([0,1], \mathbb{R})$.

On considère les 3 normes (sur $E$) (inutile de le vérifier, c'est facile) :
$N_1 : f \longmapsto N_1(f) = \sup&#95;{0 \leq x \leq 1} &#124;f(x)&#124;$
$N_2 : f \longmapsto N_2(f) = &#124;f(0)&#124; + \sup&#95;{0 \leq x \leq 1} &#124;f'(x)&#124;$
$N_3 : f \longmapsto N_3(f) = &#124;f(0)&#124; + &#124;f'(0)&#124; + \sup&#95;{0 \leq x \leq 1} &#124;f''(x)&#124;$

Montrer que $N_1 \leq N_2 \leq N_3$. Sont-elles deux à deux équivalentes ?</li>
<li>**Ex 3.** $E = &#92;&#123; f \in \mathcal{C}^1([0,1],\mathbb{R}) \mid f(0) = 0 &#92;&#125;$.

Montrer que $f \longmapsto N(f) = \sup&#95;{0 \leq t \leq 1} &#124;f(t) + f'(t)&#124;$ est une norme.</li>
<li>**Ex 4.** Soit $E$ un evn ; montrer que :
$\forall (x,y,z,t) \in E^4$, $&#92;&#124;x-y&#92;&#124; + &#92;&#124;z-t&#92;&#124; + &#92;&#124;x-z&#92;&#124; + &#92;&#124;y-t&#92;&#124; $\geq$ &#92;&#124;x-t&#92;&#124; + &#92;&#124;y-z&#92;&#124;$</li>
<li>**Ex 5.** Soit $E$ evn ; m.q. :
$\forall (x,y,z) \in E^3$, $(x+y+z=0) \Rightarrow$ &#92;&#124;x-y&#92;&#124; + &#92;&#124;y-z&#92;&#124; + &#92;&#124;z-x&#92;&#124; $\geq \frac{3}{2}($&#92;&#124;x&#92;&#124; + &#92;&#124;y&#92;&#124; + &#92;&#124;z&#92;&#124;$)$</li>
</ol>



## XXII. Toujours des exercices sur les evn

<ol class="enonces">
<li>**Ex 1.** $E$ evn.
$E \to B(0,1)$, $x \mapsto \frac{x}{1+&#92;&#124;x&#92;&#124;}$ — Montrer que c'est un homéomorphisme.</li>
<li>**Ex 2.** Montrer que toute boule fermée est un fermé.</li>
<li>**Ex 3.**
<ol>
<li>Montrer que la somme de deux compacts est une partie compacte.</li>
<li>Montrer que la somme d'un compact et d'un fermé est une partie fermée.</li>
<li>Donner un exemple de 2 fermés dont la somme n'est pas fermée.</li>
</ol></li>
<li>**Ex 4.** Soit $E$ evn ; $A$ et $B$ deux parties de $E$, $A$ ouvert. Montrer que $A \cap \bar{B} \subset \overline{A \cap B}$.</li>
<li>**Ex 5.** Soit $E$ evn complet ; $\alpha \in ]0, \frac{1}{2}[$ ; $f : E \to E$ telle que : $\forall (x,y) \in E^2$, &#92;&#124;f(x)-f(y)&#92;&#124; $\leq \alpha($&#92;&#124;x-f(x)&#92;&#124; + &#92;&#124;y-f(y)&#92;&#124;$)$. Montrer que $f$ a un point fixe unique.</li>
<li>**Ex 6.** $E$ evn, $A$ un compact de $E$. $f : A \to A$ telle que : $\forall (x,y) \in A^2$ / $x \neq y$, &#92;&#124;f(x)-f(y)&#92;&#124; $< &#92;&#124;x-y&#92;&#124;$. Montrer que $f$ a un point fixe unique.</li>
<li>**Ex 7.** $f : E \to E$ continue ; montrer que <span class="trnote" data-type="illisible" data-page="042recto">…</span> est une boule fermée de $E \times E$.</li>
</ol>



## XXIII. Exercices

<ol class="enonces">
<li>**Ex 1.** (Algorithme de <span class="trnote" data-type="inferé" data-page="043recto">Cimmino</span>)
$(e_1 \ldots e_n)$ base canonique de $\mathbb{R}^n$ ; $b \in \mathbb{R}^n$ ; $A \in \mathcal{M}&#95;n(\mathbb{R})$, $A \in GL_n(\mathbb{R})$ ; $&#92;&#124;\cdot&#92;&#124;$ = norme euclidienne.
$\forall i \in [&#92;&#33;1,n&#92;&#33;]$, $A&#95;{\cdot i}$ : i-ème colonne de $A$.
On définit la méthode itérative : $X^{(0)} \in \mathbb{R}^n$

$X^{(p+1)} = X^{(p)} - \frac{2}{n} \sum&#95;{i=1}^{n} {}^t e_i (A X^{(p)} - b) \frac{({}^t A)&#95;{\cdot i}}{&#92;&#124;({}^t A)&#95;{\cdot i}&#92;&#124;^2}$

<ol>
<li>Montrer que (1) s'écrit : $X^{(p+1)} = \left( I - \frac{2}{n} S \right) X^{(p)} + K$ où $S \in S_n(\mathbb{R})$ et $K \in \mathbb{R}^n$.</li>
<li>a) Montrer que $\mathrm{Sp}&#92;&#44; S \subset \mathbb{R}&#95;+&#42;$ ;
b) Montrer que les valeurs propres de $\left( I - \frac{2}{n} S \right)$ sont dans $]-1,1[$.
c) Conclure que (1) est une suite convergente.</li>
</ol></li>
<li>**Ex 2.** $E$ $\mathbb{R}$-ev dim finie ; $q(E)$ ev des formes quadratiques ; $q^+(E)$ = les formes quadratiques définies positives.
<ol>
<li>mq. $q \in q^+(E)$ ssi $\inf_S q > 0$ où $S = S(0,1)$</li>
<li>Vérifier $&#92;&#124;q&#92;&#124;&#95;\infty = \sup&#95;{x \in S} &#124;q(x)&#124;$ est une norme sur $q(E)$</li>
<li>mq. $\phi : q(E) \to \mathbb{R}$, $q \mapsto \inf_S q$ est continue. En déduire que $q^+(E)$ est un ouvert de $q(E)$.</li>
</ol></li>
<li>**Ex 3.** $E$ banach ; $\alpha \in ]0, \frac{1}{2}[$ ; $f : E \to E$, $x \mapsto f(x)$ où $\forall (x,y) \in E^2$, &#92;&#124;f(x)-f(y)&#92;&#124; $\leq \alpha($&#92;&#124;x-f(x)&#92;&#124; + &#92;&#124;y-f(y)&#92;&#124;$)$. Mq. $f$ a un p. fixe unique.</li>
<li>**Ex 4.** $E$ evn, $\mathbb{R}$ ; $\varphi \in E&#42;$, $\varphi \neq 0$ et continue ; $H = \ker \varphi$. Mq. $d(x, H) = \frac{&#124;\varphi(x)&#124;}{&#92;&#124;\varphi&#92;&#124;}$.</li>
<li>**Ex 5** (énoncé 34). $(E,d)$ esp. métrique, $A$ compact non vide de $E$, $B$ fermé, $A \cap B = \emptyset$. Mq. $\inf&#95;{(x,y) \in A \times B} d(x,y) > 0$ ; mq. c'est faux si $A$ fermé.</li>
</ol>

<div class="trnote-bloc" data-type="illisible" data-page="043verso" data-note="page 043verso illisible ou quasi vierge (transparence du verso) — non transcrite"></div>


<span class="trnote" data-type="inferé" data-page="044recto">Le</span> but de cet exercice est de donner une démonstration topologique d'une inégalité classique (moyenne géométrique $\leq$ moyenne arithmétique).

On donne $n \in \mathbb{N}&#42;$ et $S > 0$.
$K = &#92;&#123;(x_1, \ldots, x_n) \in \mathbb{R}^n \mid \forall i, x_i \geq 0 \text{ et } \sum&#95;{i=1}^n x_i = S&#92;&#125;$

On désigne par $f : K \longrightarrow \mathbb{R}$, $(x_1, \ldots, x_n) \longmapsto f(x_1, \ldots, x_n) = \prod&#95;{i=1}^n x_i$

<ol class="enonces">
<li>Vérifier que $K$ est fermé borné, et justifier la continuité de $f$, puis l'existence d'un maximum.</li>
<li>Montrer que ce maximum ne peut être obtenu que pour un point de $K$ dont toutes les coordonnées sont égales.</li>
<li>En utilisant ce <span class="trnote" data-type="inferé" data-page="044recto">point</span> précis, montrer que si $x_1, \ldots, x_n$ sont $n$ réels positifs ou nuls, alors :

$\sqrt[n]{\prod&#95;{i=1}^n x_i} \leq \frac{1}{n} \sum&#95;{i=1}^n x_i$

</li>
</ol>

<div class="trnote-bloc" data-type="illisible" data-page="044verso" data-note="page 044verso illisible ou quasi vierge (transparence du verso) — non transcrite"></div>


## XXIV. Exercices (à préparer à la maison) pour le 18/11/93

<ol class="enonces">
<li>**Ex 1.** (mines – oral 94) Soit la courbe $y^2 = x^3$ ; loin des points du plan d'où l'on peut mener deux tangentes à la courbe,</li>
<li>**Ex 2.** Calculer $I = \int_a^b \sqrt{(x-a)(b-x)}&#92;&#44; dx$ où $a < b$</li>
<li>**Ex 3.** Calculer $I = \int_1^\infty \frac{dx}{e^{x+1} + e^{3-x}}$</li>
<li>**Ex 4.** Calculer $\lim&#95;{x \to 0} \frac{1 + 8\cos^3 x - 3\sqrt{\cos x}}{\sin^4 x}$</li>
<li>**Ex 5.** $A \in E$ ; A.P. : <span class="trnote" data-type="illisible" data-page="045recto">…</span></li>
</ol>

<div class="trnote-bloc" data-type="illisible" data-page="045verso" data-note="page 045verso illisible ou quasi vierge (transparence du verso) — non transcrite"></div>

<div class="trnote-bloc" data-type="corrigé" data-page="046" data-note="scans 046 à 060 : feuilles manuscrites de corrigés (résolutions d'exercices — TD, oraux, concours) — non publiées (règle absolue du dépôt : jamais de résolutions ; les énoncés figurent aux sections XVIII–XXIV, scans 033–045)"></div>

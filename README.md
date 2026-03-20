### 🔍 Processus de débogage React

Dans ce projet, j’ai utilisé React Developer Tools pour analyser les composants de mon application.

### 1. Inspection des composants

J’ai ouvert l’outil React Developer Tools et inspecté l’arbre des composants. J’ai identifié les composants `App`, `User` et `Counter`.

### 2. Problème de props

Dans le composant `User`, j’ai remarqué que la prop envoyée était `username`, mais dans le composant, j’utilisais `props.name`. Cela causait un affichage vide.

✅ Solution :
J’ai corrigé en utilisant la bonne prop `username`.

### 3. Problème d’état (state)

Dans le composant `Counter`, le compteur ne se mettait pas à jour. J’ai constaté que l’état était modifié directement avec `count = count + 1`, ce qui est incorrect en React.

✅ Solution :
J’ai utilisé la fonction `setCount` pour mettre à jour l’état.

### 4. Vérification finale

Après correction, j’ai vérifié que :

* Le nom s’affiche correctement
* Le compteur fonctionne

L’application fonctionne maintenant sans erreur.

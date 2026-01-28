# Rocket : faites décoller la fusée !
## Enoncé
La fusée est prête à décoller pour partir à la conquête de l'univers Javascript !
Mais il reste du travail aux ingénieurs : le compte à rebours ne fonctionne pas encore et le processus d'allumage et de décollage de la fusée ne sont pas encore opérationnels.
### Fonctionnement attendu
Au clic sur le bouton de mise à feu, le compte à rebours s'affiche immédiatement sur le panneau d'affichage et démarre à 10.  Puis chaque seconde, le compte à rebours diminue de 1. Lorsque "0" est affiché, la fusée devra décoller !
### Remarques

 - Une fois le bouton de mise à feu enclenché, celui-ci n'est plus opérationnel, on ne peut plus cliquer dessus. On pourra utiliser la classe ***disabled*** définie dans le fichier CSS pour gérer l'apparence du bouton.
 - Au début du compte à rebours, l'image de la fusée doit changer (rocket2.gif)
 - A la fin du compte à rebours, l'image de la fusée doit changer (rocket3.gif)

### Conseils et astuces

 - Pour gérer le ***temps*** en Javascript, il va falloir utiliser les ***chronomètres*** !
 - S'il est possible *d'ajouter* un gestionnaire d'événement, il doit sans doute être possible de le *supprimer*...
 - Organisez votre code pour vous y retrouver : déclaration des constantes et variables globales en premier, puis définition des fonctions, puis code principal tout en bas.
 - Jetez un oeil au fichier rocket.css, observer les classes qui pourront servir : disabled, tookOff, tiny, normal, big.

## Fonctions utiles
setInterval: https://www.w3schools.com/jsref/met_win_setinterval.asp

clearInterval: https://www.w3schools.com/jsref/met_win_clearinterval.asp

setTimeout: https://www.w3schools.com/jsref/met_win_settimeout.asp

clearTimeout: https://www.w3schools.com/jsref/met_win_cleartimeout.asp

Methodes Classlist: https://www.alsacreations.com/article/lire/1498-lapi-classlist.html

Utiliser la propriété src pour modifier l'image sélectionné

## Allons plus loin
 1. Le décor n'est pas terminé ! Vous devez ajouter 150 étoiles de taille aléatoire (classes tiny, normal, big dans le fichier CSS)
 et à des endroits aléatoires de la page.
 2. Ajouter un bouton pour annuler la mise à feu
    Ce bouton est visible dès le début mais ne sera actif qu'une fois la mise à feu déclenchée et jusqu'au décollage.
    Une fois le compte à rebours terminé, il n'est plus possible de l'arrêter, le bouton est désactivé (classe CSS disabled)
 3. Ajouter un bouton pour remettre à zéro le décollage



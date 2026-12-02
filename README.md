# Démo du site de mobilisation

Ce dépôt contient une **démonstration** du site de mobilisation locale : un site où les membres d'un collectif proposent des actions (tractage, affichage, rassemblement, réunion…) et s'y inscrivent.

La démo sert à **montrer le site** et à **tester ses écrans** sans rien installer et sans toucher aux vraies données. Tout y est fictif : collectif, lieux, établissements et personnes. Rien n'est enregistré : il suffit de recharger la page pour revenir à l'état de départ.

> Le site réel se trouve dans un autre dépôt, `site-mobilisation`. Cette démo en est une copie simplifiée, mise à jour chaque semaine.

---

## Sommaire

1. [Essayer la démo](#1-essayer-la-démo)
2. [Ce que fait le site](#2-ce-que-fait-le-site)
3. [Les rôles](#3-les-rôles)
4. [Les réglages des administrateurs](#4-les-réglages-des-administrateurs)
5. [Protection des données](#5-protection-des-données)
6. [Ce qui diffère entre la démo et le site réel](#6-ce-qui-diffère-entre-la-démo-et-le-site-réel)
7. [Partie technique](#7-partie-technique)

---

## 1. Essayer la démo

Ouvrez le fichier `site-mobilisation/index.html` dans un navigateur (double-clic sur le fichier une fois le dépôt téléchargé), ou passez par la version en ligne si elle est publiée (voir [Mise en ligne](#mise-en-ligne)).

Sur la page d'accueil, des boutons permettent d'entrer directement avec un compte fictif :

| Compte | Rôle | Pour voir… |
|---|---|---|
| Camille | membre | ce que voit un membre ordinaire |
| Nadia | modératrice | la validation des comptes, le kit, les récapitulatifs |
| Alex | administrateur | en plus, la page **Paramètres** |

Vous pouvez aussi :

- **vous connecter avec une adresse e-mail** : `camille.demo@gmail.com`, `nadia.demo@gmail.com` ou `admin.demo@gmail.com`. Toute autre adresse crée un nouveau compte. Le code à 6 chiffres, qui serait normalement envoyé par e-mail, s'affiche directement à l'écran ;
- **arriver par le lien d'invitation du secteur Sud**, pour voir le parcours d'une personne invitée.

Le bouton **« E-mails envoyés »**, en haut de la page, montre les e-mails que le site réel enverrait (nouvel inscrit, action modifiée ou annulée, compte à valider…).

---

## 2. Ce que fait le site

### Se connecter sans mot de passe

On saisit son adresse e-mail, on reçoit un **code à 6 chiffres** valable 10 minutes, et on le recopie. À la première connexion, on indique son prénom et son nom. Les autres membres ne voient que le prénom et l'initiale du nom (« Camille D. »).

Un nouveau compte doit être **validé par un modérateur** avant de voir les actions, sauf si la personne arrive par le **lien d'invitation** de son secteur.

### Les actions

- **Actions à venir** et **actions passées**, filtrables par secteur et par type.
- **Proposer une action** : titre, type, lieu, secteur, date, horaires, nombre de personnes souhaitées, description. Le numéro de téléphone du responsable n'est affiché que s'il l'accepte.
- **« Je suis disponible »** : on s'inscrit, avec un petit message facultatif pour le responsable. Le responsable est prévenu par e-mail.
- Le responsable peut **modifier**, **annuler** (avec un message), **dupliquer** ou **confier l'action à un autre membre**. Les inscrits sont prévenus des changements.
- Chaque action peut être **partagée sur WhatsApp** (message tout prêt, avec émoticônes) et **ajoutée à son agenda**.
- **Mes actions** regroupe ses inscriptions et les actions dont on est responsable.

### Les établissements

Une page liste les établissements, regroupés par secteur. Chacun a une fiche avec un **référent** (un membre du site), un **point de dépôt du matériel**, des notes et les prochaines actions du secteur. Le numéro du référent n'est affiché qu'avec son accord.

Les mots « établissement » et « secteur » peuvent être remplacés (voir [Vocabulaire](#vocabulaire)).

### Le kit de mobilisation

Affiches et flyers prêts à imprimer, déposés par les modérateurs et classés par secteur. Seuls les membres connectés y ont accès.

### Mon compte

Chacun peut modifier son nom, son établissement et son téléphone, choisir les e-mails qu'il reçoit (nouvel inscrit, changements, rappel) et **supprimer son compte**.

---

## 3. Les rôles

| Rôle | Ce qu'il peut faire |
|---|---|
| **En attente** | Rien d'autre qu'indiquer son établissement, en attendant d'être validé. |
| **Membre** | Voir et proposer des actions, s'inscrire, consulter les établissements et le kit. |
| **Modérateur** (responsable de secteur) | En plus : valider les nouveaux comptes, gérer les membres, déposer des documents dans le kit, préparer le message WhatsApp des 7 prochains jours et le récapitulatif des actions. |
| **Administrateur** | En plus : accès à la page **Paramètres**. |

---

## 4. Les réglages des administrateurs

La page **Paramètres** permet de régler, sans toucher au code :

### Nom du site et logo

Le nom apparaît en haut de chaque page, dans l'onglet du navigateur et au bas des e-mails. Le logo (PNG, JPEG ou WebP, 2 Mo au plus) sert aussi d'icône d'onglet ; une image carrée rend mieux.

### Vocabulaire

Le site parle par défaut d'**établissements** regroupés en **secteurs**. Si ces mots ne conviennent pas à votre collectif, vous pouvez les remplacer, par exemple par « école » et « quartier », ou « entreprise » et « zone ».

Pour chacun des deux mots, on indique :

- le **singulier** et le **pluriel** ;
- s'il est **féminin** (une école, une zone…), pour que le site écrive « la », « une », « cette » au lieu de « le », « un », « ce ».

Un aperçu montre le résultat avant d'enregistrer. Laisser les champs vides revient à « établissement » et « secteur ». Les adresses des pages, elles, ne changent pas.

### Liens d'invitation

Chaque secteur a son lien d'invitation. **Toute personne qui l'ouvre obtient un compte validé sans contrôle.** Il ne doit donc circuler que dans le groupe WhatsApp du secteur, jamais sur un tract, une affiche ou un réseau social. S'il circule trop, le bouton **Réinitialiser** crée un nouveau lien et l'ancien cesse aussitôt de fonctionner.

### Secteurs, établissements et types d'action

- Ajouter ou supprimer un secteur (il faut d'abord en retirer les établissements).
- Ajouter, renommer, changer de secteur ou supprimer un établissement. Le renommer conserve les comptes, le référent et la fiche.
- Ajouter ou retirer des types d'action. Les actions existantes gardent leur type.

---

## 5. Protection des données

- Données collectées : nom, adresse e-mail, établissement, téléphone (facultatif), actions proposées et inscriptions.
- Aucun mot de passe n'est enregistré.
- Les numéros de téléphone ne sont affichés qu'avec l'accord de la personne.
- Les actions passées sont supprimées automatiquement au bout de **90 jours**.
- Chacun peut supprimer son compte à tout moment.

La page **« Confidentialité et mentions légales »** (lien en bas de chaque page) reprend ces points. Le nom du responsable de la publication et de l'hébergeur y sont à compléter pour le site réel.

---

## 6. Ce qui diffère entre la démo et le site réel

| Dans la démo | Sur le site réel |
|---|---|
| Données fictives, rien n'est enregistré | Les données sont conservées sur le serveur |
| Les e-mails s'affichent dans « E-mails envoyés » | Les e-mails partent vraiment |
| Le code de connexion s'affiche à l'écran | Il est envoyé par e-mail |
| Le récapitulatif CSV ne se télécharge pas | Il se télécharge (ouvrable dans Excel) |
| Le logo et les documents du kit ne sont pas enregistrés | Ils sont enregistrés |
| Un filigrane « DÉMO » est affiché | Pas de filigrane |

---

## 7. Partie technique

*Cette partie s'adresse aux personnes qui modifient le code.*

### Structure

La démo tient dans **un seul fichier** : `site-mobilisation/index.html`. Il contient tout :

- le **style** (balise `<style>`), avec un affichage adapté au téléphone : les tableaux deviennent des fiches sous 640 px de large ;
- le **code JavaScript** (balise `<script>`), sans bibliothèque ni outil de compilation ;
- les **données fictives** (membres, établissements, actions, inscriptions, documents du kit), déclarées en tête du script.

Seule ressource externe : les polices Source Sans 3 et Source Serif 4, chargées depuis Google Fonts.

### Repères dans le script

| Section (commentaire `// ----------`) | Contenu |
|---|---|
| paramètres modifiables par les admins | secteurs (`SECTORS`), types d'action (`TYPES`), établissements (`schools`), liens d'invitation |
| données fictives | comptes (`users`), actions (`actions`), inscriptions (`avail`) |
| état | utilisateur connecté (`me`), page affichée (`view`), filtres ; fonctions de rôle `isMember`, `isMod`, `isAdmin` |
| e-mails simulés | `sendMail` et les notifications (inscription, modification, annulation, transfert) |
| vocabulaire modifiable | mots par défaut (`VOC_DEF`) et fonctions d'accord (`W`, `va`, `vc`, `vw`…) |
| connexion, actions… | une fonction par page dans l'objet `V` (`V.login`, `V.list`, `V.settings`, `V.kit`, `V.privacy`…) |
| rendu | `render()` affiche la page courante ; `go(page)` change de page ; les clics sont gérés par un seul écouteur selon l'attribut `data-act` ou `data-go` |

L'adresse fictive du site réel est définie par la constante `SITE` (`https://actions.exemple.fr`), utilisée dans les liens partagés et les liens d'invitation.

### Lancer en local

Aucune installation n'est nécessaire : ouvrez `site-mobilisation/index.html` dans un navigateur. Pour servir le fichier comme sur un hébergeur :

```sh
python3 -m http.server 8000
# puis ouvrir http://localhost:8000/site-mobilisation/
```

### Mise en ligne

Le dépôt est public et GitHub Pages y est activé. Avec la configuration habituelle (branche `main`, dossier racine), la démo est accessible à l'adresse :

https://ecoles-75014.github.io/demo/site-mobilisation/

Toute modification poussée sur `main` est publiée automatiquement en quelques minutes.

### Mise à jour depuis le site réel

La démo est une copie du dépôt `site-mobilisation`, synchronisée chaque semaine. Une fonctionnalité ajoutée au site réel doit donc aussi être reportée ici, en version simulée (sans serveur ni envoi d'e-mail). Les messages de commit commencent par « Démo : ».

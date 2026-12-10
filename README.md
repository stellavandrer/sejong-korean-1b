# Sejong Korean 1A à 3B : révisions 한국어

Application web de révision des manuels **Sejong Korean 1A** (leçons 1 à 10), **Sejong Korean 1B** (leçons 1 à 12), **Sejong Korean 2A**, **2B**, **3A** et **3B** (leçons 1 à 12 chacun), en français.

On choisit le manuel dans le panneau « Je révise » en haut de l'écran. Chaque manuel garde **sa propre progression** (série, XP, mots acquis, examens) : passer de l'un à l'autre n'efface rien.
Projet d'élèves, **non officiel** : il n'est pas affilié aux éditeurs du manuel.

## Droit d'auteur

© 2026 [Design by Stelva](https://designbystelva.com). Tous droits réservés : l'application (code, conception, explications, exercices, phrases d'exemple) ne peut pas être copiée ni réutilisée sans autorisation. Les manuels Sejong Korean et leurs audios appartiennent à leurs auteurs et éditeurs ; seul l'audio du cahier d'exercices 1B est hébergé ici, tel que publié par l'éditeur (licence KOGL type 4). Images : photos créées pour Korean Stories (Design by Stelva) ; illustrations Noto Emoji © Google, licence Apache 2.0 (`img/w/NOTICE.txt`).

## Navigation

Cinq onglets en bas de l'écran, comme dans une application. Chaque écran a sa propre adresse (`#quiz`, `#dict`…) : le bouton « retour » du navigateur ou du téléphone ramène à l'écran précédent.

- **Accueil** : objectif du jour, série, XP, compte à rebours avant l'examen (date à saisir), **mot du jour** avec une phrase d'exemple, astuce du jour et bouton « Continuer ». Sous le bouton principal, **« Tes exercices »** : les 4 exercices que tu ouvres le plus sur cet appareil (`S.uc`, un compteur par exercice), complétés au début par Cartes, Quiz, Écoute et Écrire un texte, puis un lien vers tous les exercices.
- **Exercices** : en haut, le bloc **« Pour toi aujourd'hui »** propose la révision du jour, la leçon la plus faible (d'après le dernier examen blanc ou tes erreurs) et ton dernier exercice ; en dessous, **« Préparer l'examen »** (examen blanc, oral blanc, examinateur IA), puis toutes les activités rangées par catégorie (Apprendre, S'entraîner, Écoute et prononciation, Écrire, Grammaire, Parler, Outils), dont une partie **Grammaire** (quiz de grammaire, mots en ordre, conjuguer, conjugaison) qui suit la sélection « Je révise » : on peut donc réviser la grammaire de plusieurs leçons à la fois.
- **Recherche** (loupe en haut à droite, sur tous les écrans à onglets) : cherche dans **tout le manuel**, pas seulement dans la sélection. Elle ignore les accents (« desole » trouve « désolé »), reconnaît les formes conjuguées (주문했어요 → passé poli de 주문하다), y compris celles des verbes vus dans un autre manuel (공부했어요 depuis le 1B → 공부하다, 1A), retire une particule collée au mot (학교에서 → 학교), trouve les points de grammaire (« -고 싶다 », « 못 ») et les phrases d'exemple qui contiennent le mot sous toutes ses formes ; les mots et la grammaire des autres manuels Sejong apparaissent à la fin. Un point de grammaire s'ouvre dans un panneau, sans quitter la recherche. Le champ de la Fiche cherche aussi sans accents et propose « Chercher dans tout le manuel ».
- **« Revoir ce point »** : après chaque réponse au quiz de grammaire, dans les corrections de l'examen blanc et dans le bilan des cours, une ligne rappelle la règle testée (titre et sens du point) avec un bouton qui ouvre le point complet. Chaque question est reliée à son point (`gxPt`) ; les 362 questions des 6 manuels ont été vérifiées une à une (361 reliées, la dernière est une question de vocabulaire), les exceptions sont écrites à la main dans `GXP`.
- **Fin d'exercice** : score, XP gagnés, mots acquis, série, objectif du jour, et un bouton vers l'exercice suivant.
- **Cours** : la grammaire du manuel choisi, une leçon à la fois, présentée comme un parcours. En haut, le plan **« Dans cette leçon »** liste les points puis le bilan : on voit un point à la fois, et le bouton **« Suivant »** mène au point suivant, puis au **« Bilan de la leçon »** (conseil, piège à éviter, **« Vérifie que tu as compris »** avec 3 questions tirées du quiz de la leçon, entraînement, audios du cahier pour le 1B, leçon suivante). L'appli retient le point ouvert dans chaque leçon (`S.cpt`, « livre|leçon|point »). Chaque point suit toujours le même ordre : son sens en une phrase, puis **« Comment la former »**, un tableau sur fond teinté qui part de la forme du dictionnaire (보다, 먹다, 놀다, 듣다…) et montre la forme obtenue, la partie ajoutée en couleur et la règle appliquée à chaque ligne (voyelle, consonne, ㄹ, irréguliers), avec l'audio ; les particules montrent les noms qui finissent par une voyelle ou une consonne, et le menu **« Essaie avec un mot de ton manuel »** applique la forme à n'importe quel verbe, adjectif ou nom du manuel. Viennent ensuite **« À savoir »** (règles d’emploi, variantes, formes orales et contractées), les **exemples** (une ligne par phrase, la traduction dessous, l'audio à droite, la forme étudiée soulignée en couleur), l'**« Erreur fréquente »** (la phrase fautive, la phrase juste avec l’audio, et pourquoi) et, quand deux formes se ressemblent, **« Ne pas confondre »** avec deux exemples à comparer. Ces compléments sont dans `GE` (clé = titre du point, ou « livre|leçon|titre » pour les points de prononciation répétés) ; les nuances délicates ont été vérifiées dans le dictionnaire officiel 한국어기초사전 (la source du dictionnaire Naver), sans en reprendre les définitions. Le moteur (`GF`) s'appuie sur le conjugueur (`CJ`) ; la forme de chaque point est décrite dans `GS` (clé = titre du point) : y ajouter une entrée pour tout nouveau point.
- **Audio du cahier d'exercices dans les cours (1B)** : en bas de chaque leçon du cours 1B, les 5 pistes officielles du 익힘책 de cette leçon (`cahier/1B/`, fichiers identiques au .zip officiel, non modifiés, licence KOGL type 4) s'écoutent directement. Pour un autre niveau, ajouter son entrée dans `WB` et ses fichiers dans `cahier/<niveau>/`.
- **Livres officiels** (carte « Tes livres » sur l'accueil, lien en haut du Cours, page « Livres officiels ») : pour le manuel choisi, chaque livre officiel (manuel en coréen et en anglais, cahier d'exercices 익힘책, activités 더하기 활동, vocabulaire et grammaire 어휘·표현과 문법) avec un bouton **« Lire le livre »** qui ouvre directement le livre en ligne sur le portail officiel Nuri Sejong Hakdang (gratuit, sans compte) et un lien vers sa page officielle (audios à télécharger, librairies). Le portail ne diffuse pas ces livres en PDF ; leurs pages de droits interdisent la reproduction sans autorisation : aucun livre n'est hébergé dans l'appli (`BOOKS` : page `csCmsMastrSeq` et livre en ligne `Dir`, vérifiés le 2026-12-06).
- **Écriture et dictée sur téléphone** : le champ de réponse ne reçoit plus le focus automatiquement sur écran tactile (sinon le clavier ne s'ouvre pas, surtout sur iPhone) : on touche le champ pour ouvrir le clavier. Une aide « Le clavier ne s'ouvre pas, ou pas en coréen ? » explique comment ajouter le clavier coréen. La touche Entrée / « OK » du clavier valide (formulaire), la saisie en cours est attendue avant la vérification, les jamo isolés (ㅈㅏㅂ) sont recomposés (잡) et une réponse vide ne compte plus comme fausse.
- **Clavier coréen intégré** (Écriture, Phrases entières, Dictée) : un clavier 두벌식 dans l'appli (consonnes et voyelles, ⇧ pour ㅃ ㅉ ㄸ ㄲ ㅆ ㅒ ㅖ, chiffres et ponctuation, lettres latines, espace, effacer), qui recompose les syllabes (`hg`). Il est **activé par défaut dans l'appli installée sur écran tactile** (le clavier du téléphone ne s'ouvrait pas dans l'appli installée sur iPhone) et proposé ailleurs via « Essayer le clavier coréen de l'appli » ; on peut revenir au clavier du téléphone d'un bouton. Choix gardé dans `localStorage.sk_kb`.
- **Mises à jour de l'appli installée** : à l'ouverture et au retour sur l'appli, elle compare sa version (`BUILD` dans `index.html`) avec `version.json` ; si elles diffèrent, elle se recharge toute seule (une fois, jamais pendant une saisie ou un examen) ou affiche « Une nouvelle version est disponible ». Le numéro de version est visible dans Réglages > À propos. **À chaque publication, changer `BUILD` et `version.json` ensemble.** `sw.js` revalide la page à chaque ouverture, sans mise en cache.
- **Un mot, une image** : environ 300 mots concrets (nourriture, objets, lieux, vêtements, pays…) ont une image : au dos des cartes, à côté du mot dans la fiche (masquée avec « Cacher les traductions »), et dans l'exercice **Images** (on voit l'image, on retrouve le mot coréen). Les manuels 1A et 1B en ont le plus ; 2B, 3A et 3B surtout des expressions, donc moins. Photos créées pour Korean Stories (Design by Stelva) et illustrations Noto Emoji (© Google, Apache 2.0).
- **Conjugaison** (onglet Cours, et Exercices) : une fiche qui explique comment passer de 보다 à 봐요 (la dernière voyelle ㅏ ou ㅗ appelle 아요, les autres 어요, puis les fusions ㅗ + 아 → ㅘ, ㅜ + 어 → ㅝ, ㅣ + 어 → ㅕ…), 하다 → 해요, le passé, le style formel -습니다 / -ㅂ니다, **les autres terminaisons utiles** (-(으)세요, -(으)ㄹ 거예요, -고 있어요, -(으)면, -지만, -아/어서) et les irréguliers (ㅡ, ㅂ, ㄷ, 르, ㅅ, ㅎ) avec des astuces pour les retenir et les « faux amis » réguliers. Un **conjugueur** donne les 9 formes de n'importe quel verbe avec la règle appliquée, et l'exercice **Conjuguer** fait conjuguer les verbes du manuel choisi (choix pièges : mauvaise voyelle, irrégulier oublié ou appliqué à tort, ㅇ intercalé à tort, mauvaise terminaison), avec l'explication après chaque réponse et l'audio.
- **Progrès** : mots acquis, badges (un par leçon), records, liste des mots difficiles.
- **Application installable** (téléphone, tablette, ordinateur) : l'appli s'installe depuis le navigateur, sans boutique d'applications. iPhone : Safari > Partager > « Sur l'écran d'accueil » ; Android : Chrome > ⋮ > « Installer l'application » ; ordinateur : icône Installer de Chrome ou Edge (Mac Safari : Fichier > Ajouter au Dock). Une carte l'explique selon l'appareil sur l'accueil et dans les Réglages, et la page **Installer l'appli** (Réglages) donne toutes les marches à suivre, un bouton Partager et un **QR code** à faire scanner. Elle s'ouvre dans sa propre fenêtre avec son icône, des raccourcis (Révision du jour, Examen blanc, Conjuguer) et exige une connexion (`sw.js` ne met rien en cache : pas de mode hors connexion voulu).
- **Réglages** : confort de lecture, export et import de la progression, effacement des données.

Le bouton « Je révise » en haut ouvre un panneau pour choisir le manuel (1A, 1B, 2A, 2B, 3A ou 3B) et les leçons (une moitié du manuel, tout, une leçon, ou « Mots difficiles »). C'est **la seule sélection de l'appli** (`S.scope`). Dans le 1B, la sélection par défaut est **« Tout (1–12) »**, car l'examen de mi-décembre porte sur tout le livre ; à l'arrivée de cette version, celles et ceux qui avaient « Leçons 1–7 » sont passés une seule fois à « Tout (1–12) », avec un message sur l'accueil (`S.m12`). Les raccourcis (« S'entraîner sur la leçon » dans le Cours, « Leçon à renforcer », « Les réviser » dans Progrès, « Réviser mes mots ratés » après l'examen) lancent une **séance ponctuelle** sur une leçon ou sur les mots difficiles, sans changer cette sélection : le titre de l'écran l'indique (« Quiz · Leçon 9 »), et la séance s'arrête dès qu'on quitte l'écran (`TMP`, `once()`).

## Exercices

- **Apprendre** : cartes (glisser à droite = je savais), fiche surlignable avec l'audio de chaque mot, la recherche dans tout le manuel et les livres officiels.
- **Grammaire** : quiz de grammaire (avec la règle et « Revoir ce point » après chaque réponse), mots en ordre, conjuguer, fiche de conjugaison. Dans le 1B, chaque leçon a **10 questions de grammaire** (dont une ou deux de prononciation dans les 7 leçons qui ont un point de prononciation) et **8 phrases à compléter**, pour préparer l'examen de mi-décembre (leçons 1 à 12). Chaque mauvaise réponse proposée donne une phrase fausse : forme incorrecte, ou sens contraire à la traduction affichée.
- **S'entraîner** : quiz, **expressions** (retrouver le mot qui manque dans une expression comme 이삿짐을 ___ : surtout utile en 3A et 3B), phrases à compléter, intrus, syllabes, paires.
- **Écrire** : l'écriture de mots et de phrases, et l'**atelier d'écriture** : pour chaque leçon des 6 manuels, un sujet (consigne, trois idées, nombre de phrases visé) et les points de grammaire de la leçon à placer. Les points s'allument quand ils sont repérés dans le texte (`txHit` : expressions et vérifications de `TXR`, testées sur 486 phrases ; repérage indicatif), les mots de la leçon s'ajoutent d'une touche, le texte est gardé sur l'appareil (`S.tx`). Le bouton **« Copier la demande »** prépare une demande de correction (sujet, texte, grammaire à vérifier, réponse en français et au niveau du manuel) à coller dans une IA gratuite (ChatGPT, Claude, Gemini, Le Chat) ; la réponse se colle sous le texte pour la garder. Un **sujet libre** repère la grammaire de tout le livre. On y accède aussi depuis chaque leçon du cours.
- **Parler** (1B, pour l'examen oral) : **Questions orales** (48 questions de l'examinateur, 4 par leçon : on écoute, on répond à voix haute, on s'enregistre, puis on compare avec un exemple de réponse et on se note ; ce qui est à revoir revient en premier, `S.or`), **Jeux de rôle** (12 scènes réplique par réplique, consigne en français), **30 secondes** (12 sujets avec idées, chrono et exemple de réponse) et, dans Défis, l'**Oral blanc** (6 questions, 1 scène, 1 sujet, sans texte à l'écran ; on se réécoute et on se note à la fin). Données `ORAL` (rédigées pour le site, le format officiel de l'oral n'étant pas public), audio : l'examinateur avec SunHi, les réponses avec InJoon. Lien depuis chaque leçon du cours.
- **Fiches de révision 1B à télécharger** (`FICHES`, `ficheHTML`) : la fiche de grammaire d'une page et « La grammaire du 1B en version facile » (38 pages), dans `downloads/`, proposées sur la page Livres officiels et en haut des Conseils pour l'écrit. Fiches non officielles faites pour la classe.
- **Conseils pour l'écrit** (1B, Exercices › Préparer l'examen, et bouton sur la carte « Prochain examen ») : méthode du jour J, 13 fautes fréquentes du niveau (faux / juste avec audio, explication, lien « Revoir » vers le point du cours), comment construire un petit texte (questions, connecteurs, texte modèle d'une phrase par point de grammaire), liste à cocher « Avant de rendre ta copie » et plan pour la semaine. Données `CF` (rédigées pour le site ; le format de l'examen dépend de l'institut, la page le dit).
- **Relecture automatique** dans « Écrire un texte » (`rlCheck`, tous les livres) : repère sous le texte les fautes fréquentes d'orthographe (거에요, 되요, 됬, 했써요, -읍니다, 할께요, 몃, 그런대), d'espaces (할 수 있어요, 가기 전에, 먹은 후에, 먹고 싶어요/있어요, 가지 않아요), de particules (을/를, 와/과, (으)로 selon la dernière syllabe), -아서/어서 au passé, 맛있은, et le mélange -습니다 / -아요. Testée sans aucune fausse alerte sur les 9 477 textes coréens du site ; toute nouvelle règle doit repasser ce test.
- **Correction par une IA** (gratuite, 1B) : dans Questions orales et 30 secondes, on dicte sa réponse avec le micro du clavier du téléphone (ou on l'écrit), puis « Copier la demande » prépare un message (question, leçon, grammaire, réponse) à coller dans ChatGPT, Claude, Gemini ou Le Chat. Dans Défis, l'**Examinateur IA** copie une consigne qui fait passer l'oral à voix haute dans le mode vocal d'une IA (8 questions, une scène, un sujet de 30 secondes, puis un bilan en français), limitée aux leçons choisies.
- **Écoute et prononciation** :
  - **Écoute** : entendre un mot, trouver son sens ; les autres choix sont des mots qui se prononcent presque pareil (넓다 / 넣다 / 짧다), il faut donc bien écouter ;
  - **Dictée** : entendre un mot ou une phrase et l'écrire en coréen ;
  - **Compréhension** : entendre une phrase sans la voir et choisir sa traduction (phrases des exercices, des exemples des cours et de leurs compléments « À savoir ») ; les autres choix reprennent les mêmes mots, et 97 phrases ont une traduction piège au sens inversé (« Séoul est plus chaud que Jeju » au lieu de « Jeju est plus chaud que Séoul ») : il faut comprendre le sens, pas seulement reconnaître un mot. Même chose dans la partie Écoute et Lecture de l'examen blanc ;
  - **Prononciation** : 40 mots pour s'entraîner aux règles (liaison, aspiration, nasalisation, consonnes tendues, finales doubles…), avec l'explication de la règle ;
  - **Répète et compare** : s'enregistrer avec le micro, puis réécouter le modèle et sa propre voix. L'enregistrement reste sur l'appareil, il n'est ni envoyé ni gardé.
- **Défis** : chrono de 60 secondes et **examen blanc** (niveau difficile) :
  - 40 questions en 5 parties : vocabulaire (10), mots en contexte (6, phrase à compléter), grammaire (10, dont 4 où il faut choisir la phrase entière correcte), écoute (8, chaque son s'écoute 2 fois au maximum), lecture (6, dans les deux sens : coréen → français et français → coréen) ;
  - 25 minutes, soit 37 secondes et demie par question, ou sans chrono si l'option « Masquer le mode Chrono » est cochée ;
  - toutes les mauvaises réponses sont des pièges (mots qui se ressemblent, phrases au sens inversé, phrases coréennes presque identiques) ;
  - on peut revenir en arrière, changer une réponse, marquer une question et voir la vue d'ensemble ;
  - le bilan donne la note sur 20, le score par partie, les leçons à revoir en priorité, les corrections avec l'audio, la comparaison avec l'examen précédent, et un bouton **« Refaire mes erreurs »** (sans chrono, ne compte pas dans l'historique).

  Ce n'est pas le format officiel de l'examen, seulement un entraînement.
- **Révision du jour** : répétition espacée. Chaque mot revient le lendemain, puis 2, 4, 8 et 16 jours après tant qu'il est réussi.

En 3A et 3B, les leçons faites surtout d'expressions ont des phrases à compléter avec la forme conjuguée (승진했어요, 셔요…).

## Des pièges partout

Les mauvaises réponses ne sont jamais tirées au hasard :
- **Quiz, Chrono, Révision du jour, examen (vocabulaire)** : des mots qui s'écrivent presque pareil (병원 / 병 / 변명), jamais le même mot coréen avec un autre sens ;
- **Écoute** : des mots qui se prononcent presque pareil (넓다 / 넣다 / 짧다) ;
- **Compréhension, examen (écoute et lecture)** : des phrases qui partagent les mêmes mots, et des traductions pièges au sens inversé (« Séoul est plus chaud que Jeju ») ;
- **Phrases à compléter** : uniquement des mots qui vont avec la particule après le trou (를 → mot qui finit par une voyelle, 을 → par une consonne), pour qu'elle ne trahisse pas la réponse ;
- **Intrus** : l'intrus ressemble aux mots du groupe ;
- **Quiz de grammaire, Prononciation, Expressions** : erreurs typiques écrites à la main, et jamais une deuxième bonne réponse.

Après chaque réponse (Quiz, Chrono, Révision du jour, Écoute, Phrases à compléter, Expressions), **la traduction s'affiche sous chacun des 4 choix**, bonne ou mauvaise réponse : on apprend aussi les mots qu'on ne connaissait pas.

## Audio

Chaque mot (1A et 1B), chaque phrase d'exemple, chaque exemple de grammaire et chaque mot de l'exercice de prononciation a son fichier audio : 2 228 fichiers MP3 dans le dossier `audio/` (36 Mo).

- Un bouton d'écoute apparaît à côté du coréen : cartes, quiz, fiche (à côté de chaque mot), phrases, cours, mot du jour, corrections.
- Dans les exercices d'écoute, un bouton « Plus lentement » rejoue le son à 70 % de la vitesse.
- Le coréen est lu automatiquement après chaque réponse. On peut couper la lecture automatique dans **Réglages** ; les boutons restent disponibles.
- Pendant l'examen blanc, rien n'est lu (pour ne pas souffler la réponse) ; le son revient sur la page de résultats.

Ce sont des **voix de synthèse neuronales** (Microsoft Edge TTS : SunHi pour les mots, InJoon pour les phrases), pas des enregistrements de personnes. La prononciation est soignée mais peut parfois différer de celle du professeur : en cas de doute, fie-toi à ton cours.

## Accessibilité

Pensé d'abord pour le téléphone : zones à toucher d'au moins 44 px, contrastes d'au moins 4,5:1 en clair, sombre et contraste élevé. Tout le texte coréen est marqué `lang="ko"` (automatiquement, `koTag`), pour que les lecteurs d'écran le lisent avec une voix coréenne. Les mots coréens ne sont jamais coupés en fin de ligne (`word-break: keep-all`). Le panneau d'un point de grammaire se ferme avec Échap ou « Fermer » et rend la main au bouton qui l'a ouvert.


Polices Atkinson Hyperlegible et Lexend, taille du texte, interligne, espacement des lettres, thème clair / sombre / contraste élevé, option pour masquer le Chrono.

## Publication sur GitHub Pages

1. Dépose `index.html` et le dossier `audio/` à la racine du dépôt (le code tient dans `index.html`, les sons sont dans `audio/`).
2. Dans **Settings → Pages**, choisis la branche `main` et le dossier `/ (root)`.
3. Le site est en ligne après une ou deux minutes.
4. Avant chaque mise en ligne : `node outils/verifier.mjs` (syntaxe, fonctions ou vues déclarées deux fois, `BUILD` = `version.json`, tiret cadratin). Une fonction déclarée deux fois remplace l'autre sans message d'erreur.

Seules les polices de lecture se chargent depuis Internet ; sans connexion, la police standard est utilisée. L'audio est servi par le site lui-même.

## Données et vie privée

- Aucun compte, aucun serveur : la progression est enregistrée **dans le navigateur de chacun**.
- Elle n'est pas synchronisée automatiquement. Pour la changer d'appareil, utilise **Réglages → Exporter / Importer**.
- Rien n'est envoyé ni collecté.
- Les enregistrements de l'oral restent dans la mémoire du navigateur le temps de l'exercice : rien n'est envoyé ni gardé, et ils sont effacés quand on quitte l'écran.
- La correction par une IA passe uniquement par le presse-papiers : la réponse n'arrive à une IA que si on la colle soi-même. La dictée du clavier passe par Apple ou Google, au choix de l'utilisateur ; le site n'utilise pas de reconnaissance vocale.
- L'atelier d'écriture n'envoie rien : la demande de correction est copiée dans le presse-papiers, et c'est l'utilisateur qui la colle, s'il le veut, dans l'IA de son choix.

## Contenu

- **1B** : le vocabulaire vient de la fiche distribuée en cours.
- **1A** : le vocabulaire (390 mots) suit la liste du dictionnaire officiel du manuel 1A de l'Institut Roi Sejong, traduite en français. Pour les jours du mois, seule une sélection est reprise (le 1er, le 2, le 3, le 5, le 15, le 20, le 30, le 31).
- **2A** : le vocabulaire (223 mots) suit la liste du dictionnaire officiel du manuel 2A, traduite en français ; les 24 points de grammaire sont expliqués en français avec nos propres exemples.
- **3B** : le vocabulaire (263 mots et expressions) suit la liste du dictionnaire officiel du manuel 3B (édition ouzbek : les mots coréens ont été traduits en français par nos soins) ; la liste des 24 points de grammaire vient du sommaire du manuel 3B, avec des explications et des exemples rédigés par nous.
- **3A** : le vocabulaire (218 mots et expressions) suit la liste du dictionnaire officiel du manuel 3A, traduite en français ; les 24 points de grammaire sont expliqués en français avec nos propres exemples.
- **2B** : le vocabulaire (240 mots) suit la liste du dictionnaire officiel du manuel 2B, traduite en français ; les 24 points de grammaire sont expliqués en français avec nos propres exemples.
- Les cours, conseils, exercices et phrases d'exemple sont rédigés par des élèves d'après le plan du manuel (King Sejong Institute) : ils ne reprennent pas le texte du livre et peuvent contenir des erreurs. En cas de doute, le livre et le professeur font foi.

export const RAW_MYSQL = {
  "chapters": [
    {
      "title": "Découverte de MySQL",
      "summary": "Comprendre ce qu'est une base de données, comment elle range l'information en tables, et lire un premier résultat avec SELECT.",
      "lessons": [
        {
          "title": "Qu'est-ce qu'une base de données ?",
          "summary": "Une base range l'information dans des tables faites de lignes et de colonnes.",
          "estMinutes": 15,
          "steps": [
            {
              "kind": "prose",
              "title": "Ranger l'information",
              "body": "<p>Une <strong>base de données</strong> est un grand classeur numérique qui range des informations de façon organisée : des comptes, des articles, des notes d'élèves… Pour la consulter ou la modifier, on utilise un logiciel appelé <strong>SGBD</strong> (système de gestion de base de données). <strong>MySQL</strong> est l'un des plus connus.</p><p>L'idée centrale : au lieu d'écrire les données en vrac, on les classe dans des <strong>tables</strong>. Chaque table ressemble à un tableau bien rangé.</p>"
            },
            {
              "kind": "prose",
              "title": "Tables, lignes et colonnes",
              "body": "<p>Une <strong>table</strong> a un nom (par exemple <code>eleves</code>). Elle est faite de :</p><ul><li>des <strong>colonnes</strong> : ce sont les informations que l'on stocke (le prénom, l'âge…). Chaque colonne porte un nom ;</li><li>des <strong>lignes</strong> (aussi appelées <em>enregistrements</em>) : chaque ligne est une fiche complète, par exemple un élève précis avec son prénom et son âge.</li></ul>"
            },
            {
              "kind": "diagram",
              "title": "Une table : eleves",
              "svg": "<svg viewBox=\"0 0 360 150\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Une table eleves avec colonnes et lignes\"><style>text{font-family:'JetBrains Mono',monospace;font-size:13px;fill:#34322c}.h{font-weight:700;fill:#1a1916}.cap{font-family:'Inter',sans-serif;font-size:11px;fill:#0f5150;letter-spacing:.12em}.cell{fill:#fbfaf6;stroke:rgba(26,25,22,0.25)}.head{fill:#f1ede4;stroke:rgba(26,25,22,0.25)}</style><text x=\"10\" y=\"20\" class=\"cap\">TABLE ELEVES</text><rect class=\"head\" x=\"10\" y=\"32\" width=\"70\" height=\"30\"/><rect class=\"head\" x=\"80\" y=\"32\" width=\"180\" height=\"30\"/><rect class=\"head\" x=\"260\" y=\"32\" width=\"90\" height=\"30\"/><text class=\"h\" x=\"18\" y=\"52\">id</text><text class=\"h\" x=\"88\" y=\"52\">prenom</text><text class=\"h\" x=\"268\" y=\"52\">age</text><rect class=\"cell\" x=\"10\" y=\"62\" width=\"70\" height=\"30\"/><rect class=\"cell\" x=\"80\" y=\"62\" width=\"180\" height=\"30\"/><rect class=\"cell\" x=\"260\" y=\"62\" width=\"90\" height=\"30\"/><text x=\"18\" y=\"82\">1</text><text x=\"88\" y=\"82\">Lea</text><text x=\"268\" y=\"82\">17</text><rect class=\"cell\" x=\"10\" y=\"92\" width=\"70\" height=\"30\"/><rect class=\"cell\" x=\"80\" y=\"92\" width=\"180\" height=\"30\"/><rect class=\"cell\" x=\"260\" y=\"92\" width=\"90\" height=\"30\"/><text x=\"18\" y=\"112\">2</text><text x=\"88\" y=\"112\">Tom</text><text x=\"268\" y=\"112\">16</text></svg>",
              "caption": "Trois colonnes (id, prenom, age) et deux lignes : une ligne = un élève."
            },
            {
              "kind": "prose",
              "title": "Parler à MySQL : le langage SQL",
              "body": "<p>Pour demander des informations à MySQL, on écrit des <strong>requêtes</strong> dans un langage appelé <strong>SQL</strong>. La requête la plus courante est <code>SELECT</code> : elle <em>lit</em> des données.</p><p>Pour tout afficher d'une table, on écrit <code>SELECT * FROM nom_de_la_table;</code>. L'étoile <code>*</code> veut dire « toutes les colonnes ». Chaque requête se termine par un point-virgule <code>;</code>.</p>"
            },
            {
              "kind": "prose",
              "title": "Comment on écrit un résultat",
              "body": "<p>Dans ce cours, on représente le <strong>résultat</strong> d'une requête en texte, toujours de la même façon :</p><ul><li>la <strong>première ligne</strong> donne les noms des colonnes affichées, séparés par <code> | </code> (espace, barre verticale, espace) ;</li><li>ensuite, <strong>une ligne par enregistrement</strong> renvoyé, avec les valeurs dans le même ordre, séparées elles aussi par <code> | </code> ;</li><li>le texte s'affiche <strong>sans guillemets</strong>.</li></ul><p>Garde bien cette convention en tête : c'est elle que tu devras reproduire pour réussir les exercices.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Une requête et son résultat",
              "code": "-- Table eleves :\n-- id | prenom | age\n-- 1  | Lea    | 17\n-- 2  | Tom    | 16\n\nSELECT * FROM eleves;\n\n-- Resultat :\n-- id | prenom | age\n-- 1 | Lea | 17\n-- 2 | Tom | 16"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Voici la table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th></tr><tr><td>1</td><td>Lea</td><td>17</td></tr><tr><td>2</td><td>Tom</td><td>16</td></tr><tr><td>3</td><td>Sara</td><td>18</td></tr></table><p>Prédis EXACTEMENT le résultat de cette requête.</p>",
              "starterCode": "SELECT * FROM eleves;",
              "expectedOutput": "id | prenom | age\n1 | Lea | 17\n2 | Tom | 16\n3 | Sara | 18",
              "hints": [
                "<code>*</code> affiche toutes les colonnes, dans l'ordre de la table.",
                "N'oublie pas la première ligne avec les noms de colonnes : <code>id | prenom | age</code>."
              ],
              "variants": [
                {
                  "prompt": "<p>Voici la table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th></tr><tr><td>1</td><td>Lea</td><td>17</td></tr><tr><td>2</td><td>Tom</td><td>16</td></tr><tr><td>3</td><td>Sara</td><td>18</td></tr></table><p>Prédis EXACTEMENT le résultat de cette requête.</p>",
                  "starterCode": "SELECT * FROM eleves;",
                  "expectedOutput": "id | prenom | age\n1 | Lea | 17\n2 | Tom | 16\n3 | Sara | 18"
                },
                {
                  "prompt": "<p>Voici la table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th></tr><tr><td>1</td><td>Manu</td><td>16</td></tr><tr><td>2</td><td>Kelly</td><td>17</td></tr><tr><td>3</td><td>Wanir</td><td>18</td></tr></table><p>Prédis EXACTEMENT le résultat de cette requête.</p>",
                  "starterCode": "SELECT * FROM eleves;",
                  "expectedOutput": "id | prenom | age\n1 | Manu | 16\n2 | Kelly | 17\n3 | Wanir | 18"
                },
                {
                  "prompt": "<p>Voici la table <code>joueurs</code> :</p><table class='sqltable'><caption>joueurs</caption><tr><th>id</th><th>pseudo</th><th>niveau</th></tr><tr><td>1</td><td>Drago</td><td>5</td></tr><tr><td>2</td><td>Nova</td><td>8</td></tr></table><p>Que renvoie cette requête ?</p>",
                  "starterCode": "SELECT * FROM joueurs;",
                  "expectedOutput": "id | pseudo | niveau\n1 | Drago | 5\n2 | Nova | 8"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Voici la table <code>animaux</code> :</p><table class='sqltable'><caption>animaux</caption><tr><th>id</th><th>nom</th><th>pattes</th></tr><tr><td>1</td><td>Chat</td><td>4</td></tr><tr><td>2</td><td>Poule</td><td>2</td></tr></table><p>Que renvoie cette requête ?</p>",
              "starterCode": "SELECT * FROM animaux;",
              "expectedOutput": "id | nom | pattes\n1 | Chat | 4\n2 | Poule | 2",
              "hints": [
                "Toutes les colonnes : id, nom, pattes.",
                "Une ligne par animal, valeurs séparées par <code> | </code>."
              ],
              "variants": [
                {
                  "prompt": "<p>Voici la table <code>animaux</code> :</p><table class='sqltable'><caption>animaux</caption><tr><th>id</th><th>nom</th><th>pattes</th></tr><tr><td>1</td><td>Chat</td><td>4</td></tr><tr><td>2</td><td>Poule</td><td>2</td></tr></table><p>Que renvoie cette requête ?</p>",
                  "starterCode": "SELECT * FROM animaux;",
                  "expectedOutput": "id | nom | pattes\n1 | Chat | 4\n2 | Poule | 2"
                },
                {
                  "prompt": "<p>Voici la table <code>fruits</code> :</p><table class='sqltable'><caption>fruits</caption><tr><th>id</th><th>nom</th><th>couleur</th></tr><tr><td>1</td><td>Banane</td><td>Jaune</td></tr><tr><td>2</td><td>Litchi</td><td>Rouge</td></tr></table><p>Que renvoie cette requête ?</p>",
                  "starterCode": "SELECT * FROM fruits;",
                  "expectedOutput": "id | nom | couleur\n1 | Banane | Jaune\n2 | Litchi | Rouge"
                },
                {
                  "prompt": "<p>Voici la table <code>villes</code> :</p><table class='sqltable'><caption>villes</caption><tr><th>id</th><th>nom</th><th>habitants</th></tr><tr><td>1</td><td>Noumea</td><td>94000</td></tr><tr><td>2</td><td>Mont-Dore</td><td>43000</td></tr><tr><td>3</td><td>Paita</td><td>24000</td></tr></table><p>Prédis EXACTEMENT le résultat de cette requête.</p>",
                  "starterCode": "SELECT * FROM villes;",
                  "expectedOutput": "id | nom | habitants\n1 | Noumea | 94000\n2 | Mont-Dore | 43000\n3 | Paita | 24000"
                }
              ]
            }
          ]
        },
        {
          "title": "Choisir des colonnes",
          "summary": "Demander seulement certaines colonnes, dans l'ordre que l'on veut.",
          "estMinutes": 12,
          "steps": [
            {
              "kind": "prose",
              "title": "Sélectionner des colonnes précises",
              "body": "<p>Plutôt que de tout afficher avec <code>*</code>, on peut nommer les colonnes voulues, séparées par des virgules : <code>SELECT prenom, age FROM eleves;</code>.</p><p>Le résultat ne contient alors que ces colonnes, <strong>dans l'ordre où tu les écris</strong>. Si tu demandes <code>SELECT age, prenom</code>, la colonne <code>age</code> apparaîtra en premier.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Deux colonnes choisies",
              "code": "SELECT prenom, ville FROM eleves;\n\n-- Resultat :\n-- prenom | ville\n-- Lea | Noumea\n-- Tom | Dumbea"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Voici la table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th><th>ville</th></tr><tr><td>1</td><td>Lea</td><td>17</td><td>Noumea</td></tr><tr><td>2</td><td>Tom</td><td>16</td><td>Dumbea</td></tr><tr><td>3</td><td>Sara</td><td>18</td><td>Noumea</td></tr></table><p>Prédis le résultat de cette requête.</p>",
              "starterCode": "SELECT prenom FROM eleves;",
              "expectedOutput": "prenom\nLea\nTom\nSara",
              "hints": [
                "Une seule colonne demandée : <code>prenom</code>.",
                "La première ligne du résultat est le nom de la colonne."
              ],
              "variants": [
                {
                  "prompt": "<p>Voici la table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th><th>ville</th></tr><tr><td>1</td><td>Lea</td><td>17</td><td>Noumea</td></tr><tr><td>2</td><td>Tom</td><td>16</td><td>Dumbea</td></tr><tr><td>3</td><td>Sara</td><td>18</td><td>Noumea</td></tr></table><p>Prédis le résultat de cette requête.</p>",
                  "starterCode": "SELECT prenom FROM eleves;",
                  "expectedOutput": "prenom\nLea\nTom\nSara"
                },
                {
                  "prompt": "<p>Voici la table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th><th>ville</th></tr><tr><td>1</td><td>Manu</td><td>16</td><td>Paita</td></tr><tr><td>2</td><td>Kelly</td><td>17</td><td>Noumea</td></tr><tr><td>3</td><td>Wanir</td><td>18</td><td>Bourail</td></tr></table><p>Prédis le résultat de cette requête.</p>",
                  "starterCode": "SELECT prenom FROM eleves;",
                  "expectedOutput": "prenom\nManu\nKelly\nWanir"
                },
                {
                  "prompt": "<p>Voici la table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th><th>ville</th></tr><tr><td>1</td><td>Inaya</td><td>15</td><td>Kone</td></tr><tr><td>2</td><td>Teva</td><td>16</td><td>Lifou</td></tr><tr><td>3</td><td>Maelys</td><td>17</td><td>Kone</td></tr></table><p>Une seule colonne est demandée. Que renvoie cette requête ?</p>",
                  "starterCode": "SELECT age FROM eleves;",
                  "expectedOutput": "age\n15\n16\n17"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Toujours la table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th><th>ville</th></tr><tr><td>1</td><td>Lea</td><td>17</td><td>Noumea</td></tr><tr><td>2</td><td>Tom</td><td>16</td><td>Dumbea</td></tr><tr><td>3</td><td>Sara</td><td>18</td><td>Noumea</td></tr></table><p>Que renvoie cette requête ?</p>",
              "starterCode": "SELECT prenom, ville FROM eleves;",
              "expectedOutput": "prenom | ville\nLea | Noumea\nTom | Dumbea\nSara | Noumea",
              "hints": [
                "Deux colonnes : prenom puis ville.",
                "Sépare les valeurs de chaque ligne par <code> | </code>."
              ],
              "variants": [
                {
                  "prompt": "<p>Toujours la table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th><th>ville</th></tr><tr><td>1</td><td>Lea</td><td>17</td><td>Noumea</td></tr><tr><td>2</td><td>Tom</td><td>16</td><td>Dumbea</td></tr><tr><td>3</td><td>Sara</td><td>18</td><td>Noumea</td></tr></table><p>Que renvoie cette requête ?</p>",
                  "starterCode": "SELECT prenom, ville FROM eleves;",
                  "expectedOutput": "prenom | ville\nLea | Noumea\nTom | Dumbea\nSara | Noumea"
                },
                {
                  "prompt": "<p>Toujours la table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th><th>ville</th></tr><tr><td>1</td><td>Manu</td><td>16</td><td>Paita</td></tr><tr><td>2</td><td>Kelly</td><td>17</td><td>Noumea</td></tr><tr><td>3</td><td>Wanir</td><td>18</td><td>Bourail</td></tr></table><p>Que renvoie cette requête ?</p>",
                  "starterCode": "SELECT prenom, age FROM eleves;",
                  "expectedOutput": "prenom | age\nManu | 16\nKelly | 17\nWanir | 18"
                },
                {
                  "prompt": "<p>Toujours la table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th><th>ville</th></tr><tr><td>1</td><td>Inaya</td><td>15</td><td>Kone</td></tr><tr><td>2</td><td>Teva</td><td>16</td><td>Lifou</td></tr><tr><td>3</td><td>Maelys</td><td>17</td><td>Kone</td></tr></table><p>Que renvoie cette requête ?</p>",
                  "starterCode": "SELECT prenom, ville FROM eleves;",
                  "expectedOutput": "prenom | ville\nInaya | Kone\nTeva | Lifou\nMaelys | Kone"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Attention à l'ordre demandé. Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th><th>ville</th></tr><tr><td>1</td><td>Lea</td><td>17</td><td>Noumea</td></tr><tr><td>2</td><td>Tom</td><td>16</td><td>Dumbea</td></tr><tr><td>3</td><td>Sara</td><td>18</td><td>Noumea</td></tr></table><p>Prédis le résultat.</p>",
              "starterCode": "SELECT ville, prenom FROM eleves;",
              "expectedOutput": "ville | prenom\nNoumea | Lea\nDumbea | Tom\nNoumea | Sara",
              "hints": [
                "Ici <code>ville</code> est demandée en premier.",
                "Les colonnes apparaissent dans l'ordre du SELECT, pas celui de la table."
              ],
              "variants": [
                {
                  "prompt": "<p>Attention à l'ordre demandé. Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th><th>ville</th></tr><tr><td>1</td><td>Lea</td><td>17</td><td>Noumea</td></tr><tr><td>2</td><td>Tom</td><td>16</td><td>Dumbea</td></tr><tr><td>3</td><td>Sara</td><td>18</td><td>Noumea</td></tr></table><p>Prédis le résultat.</p>",
                  "starterCode": "SELECT ville, prenom FROM eleves;",
                  "expectedOutput": "ville | prenom\nNoumea | Lea\nDumbea | Tom\nNoumea | Sara"
                },
                {
                  "prompt": "<p>Attention à l'ordre demandé. Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th><th>ville</th></tr><tr><td>1</td><td>Manu</td><td>16</td><td>Paita</td></tr><tr><td>2</td><td>Kelly</td><td>17</td><td>Noumea</td></tr><tr><td>3</td><td>Wanir</td><td>18</td><td>Bourail</td></tr></table><p>Prédis le résultat.</p>",
                  "starterCode": "SELECT age, prenom FROM eleves;",
                  "expectedOutput": "age | prenom\n16 | Manu\n17 | Kelly\n18 | Wanir"
                },
                {
                  "prompt": "<p>Attention à l'ordre demandé. Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th><th>ville</th></tr><tr><td>1</td><td>Inaya</td><td>15</td><td>Kone</td></tr><tr><td>2</td><td>Teva</td><td>16</td><td>Lifou</td></tr><tr><td>3</td><td>Maelys</td><td>17</td><td>Kone</td></tr></table><p>Prédis le résultat.</p>",
                  "starterCode": "SELECT ville, prenom FROM eleves;",
                  "expectedOutput": "ville | prenom\nKone | Inaya\nLifou | Teva\nKone | Maelys"
                }
              ]
            }
          ]
        },
        {
          "title": "DISTINCT et les alias",
          "summary": "Supprimer les doublons avec DISTINCT, renommer une colonne avec AS.",
          "estMinutes": 12,
          "steps": [
            {
              "kind": "prose",
              "title": "Éliminer les doublons : DISTINCT",
              "body": "<p>Quand une colonne contient plusieurs fois la même valeur, on peut ne garder qu'<strong>une seule fois chaque valeur</strong> avec le mot-clé <code>DISTINCT</code> : <code>SELECT DISTINCT ville FROM eleves;</code>.</p><p>Les valeurs uniques apparaissent dans l'ordre où elles sont rencontrées pour la première fois.</p>"
            },
            {
              "kind": "prose",
              "title": "Renommer une colonne : AS",
              "body": "<p>Le mot-clé <code>AS</code> donne un <strong>nouveau nom</strong> à une colonne dans le résultat : <code>SELECT prenom AS eleve FROM eleves;</code>. La donnée ne change pas, seul le titre de la colonne affichée change (ici <code>eleve</code> au lieu de <code>prenom</code>).</p>"
            },
            {
              "kind": "code-sample",
              "title": "DISTINCT et AS",
              "code": "SELECT DISTINCT ville FROM eleves;\n-- Resultat :\n-- ville\n-- Noumea\n-- Dumbea\n\nSELECT prenom AS eleve FROM eleves;\n-- Resultat :\n-- eleve\n-- Lea"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>ville</th></tr><tr><td>1</td><td>Lea</td><td>Noumea</td></tr><tr><td>2</td><td>Tom</td><td>Dumbea</td></tr><tr><td>3</td><td>Sara</td><td>Noumea</td></tr></table><p>Que renvoie cette requête ?</p>",
              "starterCode": "SELECT DISTINCT ville FROM eleves;",
              "expectedOutput": "ville\nNoumea\nDumbea",
              "hints": [
                "DISTINCT garde chaque ville une seule fois.",
                "Noumea apparaît en premier, puis Dumbea ; le second Noumea est supprimé."
              ],
              "variants": [
                {
                  "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>ville</th></tr><tr><td>1</td><td>Lea</td><td>Noumea</td></tr><tr><td>2</td><td>Tom</td><td>Dumbea</td></tr><tr><td>3</td><td>Sara</td><td>Noumea</td></tr></table><p>Que renvoie cette requête ?</p>",
                  "starterCode": "SELECT DISTINCT ville FROM eleves;",
                  "expectedOutput": "ville\nNoumea\nDumbea"
                },
                {
                  "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>ville</th></tr><tr><td>1</td><td>Manu</td><td>Paita</td></tr><tr><td>2</td><td>Kelly</td><td>Noumea</td></tr><tr><td>3</td><td>Wanir</td><td>Paita</td></tr></table><p>Que renvoie cette requête ?</p>",
                  "starterCode": "SELECT DISTINCT ville FROM eleves;",
                  "expectedOutput": "ville\nPaita\nNoumea"
                },
                {
                  "prompt": "<p>Table <code>animaux</code> :</p><table class='sqltable'><caption>animaux</caption><tr><th>id</th><th>nom</th><th>espece</th></tr><tr><td>1</td><td>Rex</td><td>Chien</td></tr><tr><td>2</td><td>Felix</td><td>Chat</td></tr><tr><td>3</td><td>Bobby</td><td>Chien</td></tr><tr><td>4</td><td>Mia</td><td>Chat</td></tr></table><p>Que renvoie cette requête ?</p>",
                  "starterCode": "SELECT DISTINCT espece FROM animaux;",
                  "expectedOutput": "espece\nChien\nChat"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>ville</th></tr><tr><td>1</td><td>Lea</td><td>Noumea</td></tr><tr><td>2</td><td>Tom</td><td>Dumbea</td></tr><tr><td>3</td><td>Sara</td><td>Noumea</td></tr></table><p>Le titre de colonne change. Prédis le résultat.</p>",
              "starterCode": "SELECT prenom AS eleve FROM eleves;",
              "expectedOutput": "eleve\nLea\nTom\nSara",
              "hints": [
                "AS change seulement le nom affiché de la colonne.",
                "La première ligne du résultat est donc <code>eleve</code>."
              ],
              "variants": [
                {
                  "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>ville</th></tr><tr><td>1</td><td>Lea</td><td>Noumea</td></tr><tr><td>2</td><td>Tom</td><td>Dumbea</td></tr><tr><td>3</td><td>Sara</td><td>Noumea</td></tr></table><p>Le titre de colonne change. Prédis le résultat.</p>",
                  "starterCode": "SELECT prenom AS eleve FROM eleves;",
                  "expectedOutput": "eleve\nLea\nTom\nSara"
                },
                {
                  "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>ville</th></tr><tr><td>1</td><td>Manu</td><td>Paita</td></tr><tr><td>2</td><td>Kelly</td><td>Noumea</td></tr><tr><td>3</td><td>Wanir</td><td>Bourail</td></tr></table><p>Le titre de colonne change. Prédis le résultat.</p>",
                  "starterCode": "SELECT prenom AS nom FROM eleves;",
                  "expectedOutput": "nom\nManu\nKelly\nWanir"
                },
                {
                  "prompt": "<p>Table <code>villes</code> :</p><table class='sqltable'><caption>villes</caption><tr><th>id</th><th>nom</th><th>habitants</th></tr><tr><td>1</td><td>Noumea</td><td>94000</td></tr><tr><td>2</td><td>Dumbea</td><td>35000</td></tr></table><p>Le titre de colonne change. Que renvoie cette requête ?</p>",
                  "starterCode": "SELECT nom AS commune FROM villes;",
                  "expectedOutput": "commune\nNoumea\nDumbea"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Table <code>produits</code> :</p><table class='sqltable'><caption>produits</caption><tr><th>id</th><th>nom</th><th>prix</th></tr><tr><td>1</td><td>Stylo</td><td>2</td></tr><tr><td>2</td><td>Cahier</td><td>3</td></tr></table><p>Deux colonnes renommées. Que renvoie la requête ?</p>",
              "starterCode": "SELECT nom AS produit, prix AS euros FROM produits;",
              "expectedOutput": "produit | euros\nStylo | 2\nCahier | 3",
              "hints": [
                "<code>nom</code> devient <code>produit</code>, <code>prix</code> devient <code>euros</code>.",
                "Les valeurs, elles, ne changent pas."
              ],
              "variants": [
                {
                  "prompt": "<p>Table <code>produits</code> :</p><table class='sqltable'><caption>produits</caption><tr><th>id</th><th>nom</th><th>prix</th></tr><tr><td>1</td><td>Stylo</td><td>2</td></tr><tr><td>2</td><td>Cahier</td><td>3</td></tr></table><p>Deux colonnes renommées. Que renvoie la requête ?</p>",
                  "starterCode": "SELECT nom AS produit, prix AS euros FROM produits;",
                  "expectedOutput": "produit | euros\nStylo | 2\nCahier | 3"
                },
                {
                  "prompt": "<p>Table <code>produits</code> :</p><table class='sqltable'><caption>produits</caption><tr><th>id</th><th>nom</th><th>prix</th></tr><tr><td>1</td><td>Gomme</td><td>1</td></tr><tr><td>2</td><td>Regle</td><td>4</td></tr></table><p>Deux colonnes renommées. Que renvoie la requête ?</p>",
                  "starterCode": "SELECT nom AS article, prix AS cout FROM produits;",
                  "expectedOutput": "article | cout\nGomme | 1\nRegle | 4"
                },
                {
                  "prompt": "<p>Table <code>plats</code> :</p><table class='sqltable'><caption>plats</caption><tr><th>id</th><th>nom</th><th>prix</th></tr><tr><td>1</td><td>Bougna</td><td>15</td></tr><tr><td>2</td><td>Sandwich</td><td>5</td></tr></table><p>Deux colonnes renommées. Prédis le résultat.</p>",
                  "starterCode": "SELECT nom AS plat, prix AS tarif FROM plats;",
                  "expectedOutput": "plat | tarif\nBougna | 15\nSandwich | 5"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "title": "Filtrer avec WHERE",
      "summary": "Ne garder que les lignes qui respectent une condition, et combiner plusieurs critères.",
      "lessons": [
        {
          "title": "La clause WHERE",
          "summary": "Filtrer les lignes avec une condition de comparaison.",
          "estMinutes": 15,
          "steps": [
            {
              "kind": "prose",
              "title": "Garder seulement certaines lignes",
              "body": "<p>La clause <code>WHERE</code> place une <strong>condition</strong> : seules les lignes qui la respectent sont renvoyées. Elle se met après le nom de la table : <code>SELECT prenom FROM eleves WHERE age &gt;= 17;</code>.</p>"
            },
            {
              "kind": "prose",
              "title": "Les opérateurs de comparaison",
              "body": "<p>On dispose de plusieurs comparaisons : <code>=</code> (égal), <code>&lt;</code> (inférieur), <code>&gt;</code> (supérieur), <code>&lt;=</code> (inférieur ou égal), <code>&gt;=</code> (supérieur ou égal) et <code>&lt;&gt;</code> (différent de).</p><p>Pour comparer du texte, on entoure la valeur de guillemets simples : <code>WHERE ville = 'Noumea'</code>.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Filtrer par âge",
              "code": "SELECT prenom, age FROM eleves WHERE age >= 17;\n\n-- Ne garde que les eleves dont l'age est 17 ou plus."
            },
            {
              "kind": "exercise",
              "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th><th>ville</th></tr><tr><td>1</td><td>Lea</td><td>17</td><td>Noumea</td></tr><tr><td>2</td><td>Tom</td><td>16</td><td>Dumbea</td></tr><tr><td>3</td><td>Sara</td><td>18</td><td>Noumea</td></tr><tr><td>4</td><td>Hugo</td><td>15</td><td>Dumbea</td></tr></table><p>Prédis le résultat.</p>",
              "starterCode": "SELECT prenom, age FROM eleves WHERE age >= 17;",
              "expectedOutput": "prenom | age\nLea | 17\nSara | 18",
              "hints": [
                "On garde les âges supérieurs ou égaux à 17.",
                "Tom (16) et Hugo (15) sont écartés."
              ],
              "variants": [
                {
                  "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th><th>ville</th></tr><tr><td>1</td><td>Lea</td><td>17</td><td>Noumea</td></tr><tr><td>2</td><td>Tom</td><td>16</td><td>Dumbea</td></tr><tr><td>3</td><td>Sara</td><td>18</td><td>Noumea</td></tr><tr><td>4</td><td>Hugo</td><td>15</td><td>Dumbea</td></tr></table><p>Prédis le résultat.</p>",
                  "starterCode": "SELECT prenom, age FROM eleves WHERE age >= 17;",
                  "expectedOutput": "prenom | age\nLea | 17\nSara | 18"
                },
                {
                  "prompt": "<p>Voici la table <code>joueurs</code> :</p><table class='sqltable'><caption>joueurs</caption><tr><th>id</th><th>pseudo</th><th>niveau</th></tr><tr><td>1</td><td>Manu</td><td>12</td></tr><tr><td>2</td><td>Kylia</td><td>8</td></tr><tr><td>3</td><td>Teva</td><td>15</td></tr><tr><td>4</td><td>Anais</td><td>10</td></tr></table><p>Prédis le résultat.</p>",
                  "starterCode": "SELECT pseudo, niveau FROM joueurs WHERE niveau >= 12;",
                  "expectedOutput": "pseudo | niveau\nManu | 12\nTeva | 15"
                },
                {
                  "prompt": "<p>Voici la table <code>livres</code> :</p><table class='sqltable'><caption>livres</caption><tr><th>id</th><th>titre</th><th>pages</th></tr><tr><td>1</td><td>Tipi</td><td>120</td></tr><tr><td>2</td><td>Cagou</td><td>300</td></tr><tr><td>3</td><td>Lagon</td><td>95</td></tr><tr><td>4</td><td>Niaouli</td><td>210</td></tr></table><p>Que renvoie cette requête ?</p>",
                  "starterCode": "SELECT titre, pages FROM livres WHERE pages > 150;",
                  "expectedOutput": "titre | pages\nCagou | 300\nNiaouli | 210"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th><th>ville</th></tr><tr><td>1</td><td>Lea</td><td>17</td><td>Noumea</td></tr><tr><td>2</td><td>Tom</td><td>16</td><td>Dumbea</td></tr><tr><td>3</td><td>Sara</td><td>18</td><td>Noumea</td></tr><tr><td>4</td><td>Hugo</td><td>15</td><td>Dumbea</td></tr></table><p>Comparaison de texte. Que renvoie la requête ?</p>",
              "starterCode": "SELECT prenom FROM eleves WHERE ville = 'Noumea';",
              "expectedOutput": "prenom\nLea\nSara",
              "hints": [
                "On garde les lignes où la ville vaut exactement Noumea.",
                "Lea et Sara habitent Noumea."
              ],
              "variants": [
                {
                  "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th><th>ville</th></tr><tr><td>1</td><td>Lea</td><td>17</td><td>Noumea</td></tr><tr><td>2</td><td>Tom</td><td>16</td><td>Dumbea</td></tr><tr><td>3</td><td>Sara</td><td>18</td><td>Noumea</td></tr><tr><td>4</td><td>Hugo</td><td>15</td><td>Dumbea</td></tr></table><p>Comparaison de texte. Que renvoie la requête ?</p>",
                  "starterCode": "SELECT prenom FROM eleves WHERE ville = 'Noumea';",
                  "expectedOutput": "prenom\nLea\nSara"
                },
                {
                  "prompt": "<p>Voici la table <code>employes</code> :</p><table class='sqltable'><caption>employes</caption><tr><th>id</th><th>nom</th><th>service</th></tr><tr><td>1</td><td>Manu</td><td>Cuisine</td></tr><tr><td>2</td><td>Kylia</td><td>Accueil</td></tr><tr><td>3</td><td>Teva</td><td>Cuisine</td></tr><tr><td>4</td><td>Anais</td><td>Salle</td></tr></table><p>Comparaison de texte. Que renvoie la requête ?</p>",
                  "starterCode": "SELECT nom FROM employes WHERE service = 'Cuisine';",
                  "expectedOutput": "nom\nManu\nTeva"
                },
                {
                  "prompt": "<p>Voici la table <code>chiens</code> :</p><table class='sqltable'><caption>chiens</caption><tr><th>id</th><th>nom</th><th>race</th></tr><tr><td>1</td><td>Rex</td><td>Berger</td></tr><tr><td>2</td><td>Bella</td><td>Labrador</td></tr><tr><td>3</td><td>Maki</td><td>Berger</td></tr><tr><td>4</td><td>Nala</td><td>Caniche</td></tr></table><p>Prédis le résultat.</p>",
                  "starterCode": "SELECT nom FROM chiens WHERE race = 'Berger';",
                  "expectedOutput": "nom\nRex\nMaki"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th><th>ville</th></tr><tr><td>1</td><td>Lea</td><td>17</td><td>Noumea</td></tr><tr><td>2</td><td>Tom</td><td>16</td><td>Dumbea</td></tr><tr><td>3</td><td>Sara</td><td>18</td><td>Noumea</td></tr><tr><td>4</td><td>Hugo</td><td>15</td><td>Dumbea</td></tr></table><p>L'opérateur <code>&lt;&gt;</code> signifie « différent de ». Prédis le résultat.</p>",
              "starterCode": "SELECT prenom, age FROM eleves WHERE age <> 16;",
              "expectedOutput": "prenom | age\nLea | 17\nSara | 18\nHugo | 15",
              "hints": [
                "<code>&lt;&gt;</code> garde tout SAUF l'âge 16.",
                "Seul Tom (16) est écarté."
              ],
              "variants": [
                {
                  "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th><th>ville</th></tr><tr><td>1</td><td>Lea</td><td>17</td><td>Noumea</td></tr><tr><td>2</td><td>Tom</td><td>16</td><td>Dumbea</td></tr><tr><td>3</td><td>Sara</td><td>18</td><td>Noumea</td></tr><tr><td>4</td><td>Hugo</td><td>15</td><td>Dumbea</td></tr></table><p>L'opérateur <code>&lt;&gt;</code> signifie « différent de ». Prédis le résultat.</p>",
                  "starterCode": "SELECT prenom, age FROM eleves WHERE age <> 16;",
                  "expectedOutput": "prenom | age\nLea | 17\nSara | 18\nHugo | 15"
                },
                {
                  "prompt": "<p>Voici la table <code>plats</code> :</p><table class='sqltable'><caption>plats</caption><tr><th>id</th><th>plat</th><th>prix</th></tr><tr><td>1</td><td>Bougna</td><td>12</td></tr><tr><td>2</td><td>Sandwich</td><td>5</td></tr><tr><td>3</td><td>Salade</td><td>12</td></tr><tr><td>4</td><td>Frites</td><td>4</td></tr></table><p>L'opérateur <code>&lt;&gt;</code> signifie « différent de ». Prédis le résultat.</p>",
                  "starterCode": "SELECT plat, prix FROM plats WHERE prix <> 12;",
                  "expectedOutput": "plat | prix\nSandwich | 5\nFrites | 4"
                },
                {
                  "prompt": "<p>Voici la table <code>voitures</code> :</p><table class='sqltable'><caption>voitures</caption><tr><th>id</th><th>modele</th><th>places</th></tr><tr><td>1</td><td>Clio</td><td>5</td></tr><tr><td>2</td><td>Combi</td><td>9</td></tr><tr><td>3</td><td>Twingo</td><td>5</td></tr><tr><td>4</td><td>Scooter</td><td>2</td></tr></table><p>L'opérateur <code>&lt;&gt;</code> signifie « différent de ». Que renvoie la requête ?</p>",
                  "starterCode": "SELECT modele, places FROM voitures WHERE places <> 5;",
                  "expectedOutput": "modele | places\nCombi | 9\nScooter | 2"
                }
              ]
            }
          ]
        },
        {
          "title": "Combiner les conditions",
          "summary": "Relier plusieurs critères avec AND, OR et NOT.",
          "estMinutes": 15,
          "steps": [
            {
              "kind": "prose",
              "title": "AND, OR, NOT",
              "body": "<p>On peut combiner plusieurs conditions :</p><ul><li><code>AND</code> : les deux conditions doivent être vraies ;</li><li><code>OR</code> : au moins une des deux doit être vraie ;</li><li><code>NOT</code> : inverse une condition (vraie devient fausse).</li></ul>"
            },
            {
              "kind": "code-sample",
              "title": "Deux conditions à la fois",
              "code": "SELECT prenom FROM eleves\nWHERE age >= 16 AND ville = 'Dumbea';\n\n-- Garde les eleves d'au moins 16 ans QUI habitent Dumbea."
            },
            {
              "kind": "exercise",
              "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th><th>ville</th></tr><tr><td>1</td><td>Lea</td><td>17</td><td>Noumea</td></tr><tr><td>2</td><td>Tom</td><td>16</td><td>Dumbea</td></tr><tr><td>3</td><td>Sara</td><td>18</td><td>Noumea</td></tr><tr><td>4</td><td>Hugo</td><td>15</td><td>Dumbea</td></tr></table><p>Les DEUX conditions doivent être vraies. Prédis le résultat.</p>",
              "starterCode": "SELECT prenom, age FROM eleves\nWHERE age >= 16 AND ville = 'Dumbea';",
              "expectedOutput": "prenom | age\nTom | 16",
              "hints": [
                "Il faut être à Dumbea ET avoir au moins 16 ans.",
                "Hugo est à Dumbea mais n'a que 15 ans : écarté."
              ],
              "variants": [
                {
                  "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th><th>ville</th></tr><tr><td>1</td><td>Lea</td><td>17</td><td>Noumea</td></tr><tr><td>2</td><td>Tom</td><td>16</td><td>Dumbea</td></tr><tr><td>3</td><td>Sara</td><td>18</td><td>Noumea</td></tr><tr><td>4</td><td>Hugo</td><td>15</td><td>Dumbea</td></tr></table><p>Les DEUX conditions doivent être vraies. Prédis le résultat.</p>",
                  "starterCode": "SELECT prenom, age FROM eleves\nWHERE age >= 16 AND ville = 'Dumbea';",
                  "expectedOutput": "prenom | age\nTom | 16"
                },
                {
                  "prompt": "<p>Voici la table <code>joueurs</code> :</p><table class='sqltable'><caption>joueurs</caption><tr><th>id</th><th>pseudo</th><th>niveau</th><th>equipe</th></tr><tr><td>1</td><td>Manu</td><td>12</td><td>Rouge</td></tr><tr><td>2</td><td>Kylia</td><td>8</td><td>Bleu</td></tr><tr><td>3</td><td>Teva</td><td>15</td><td>Rouge</td></tr><tr><td>4</td><td>Anais</td><td>10</td><td>Rouge</td></tr></table><p>Les DEUX conditions doivent être vraies. Prédis le résultat.</p>",
                  "starterCode": "SELECT pseudo, niveau FROM joueurs\nWHERE niveau >= 12 AND equipe = 'Rouge';",
                  "expectedOutput": "pseudo | niveau\nManu | 12\nTeva | 15"
                },
                {
                  "prompt": "<p>Voici la table <code>fruits</code> :</p><table class='sqltable'><caption>fruits</caption><tr><th>id</th><th>nom</th><th>prix</th><th>origine</th></tr><tr><td>1</td><td>Mangue</td><td>3</td><td>Locale</td></tr><tr><td>2</td><td>Pomme</td><td>2</td><td>Import</td></tr><tr><td>3</td><td>Banane</td><td>1</td><td>Locale</td></tr><tr><td>4</td><td>Litchi</td><td>5</td><td>Locale</td></tr></table><p>Les DEUX conditions doivent être vraies. Que renvoie la requête ?</p>",
                  "starterCode": "SELECT nom, prix FROM fruits\nWHERE prix >= 3 AND origine = 'Locale';",
                  "expectedOutput": "nom | prix\nMangue | 3\nLitchi | 5"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th><th>ville</th></tr><tr><td>1</td><td>Lea</td><td>17</td><td>Noumea</td></tr><tr><td>2</td><td>Tom</td><td>16</td><td>Dumbea</td></tr><tr><td>3</td><td>Sara</td><td>18</td><td>Noumea</td></tr><tr><td>4</td><td>Hugo</td><td>15</td><td>Dumbea</td></tr></table><p>Avec <code>OR</code>, une seule condition suffit. Que renvoie la requête ?</p>",
              "starterCode": "SELECT prenom FROM eleves\nWHERE ville = 'Noumea' OR age = 15;",
              "expectedOutput": "prenom\nLea\nSara\nHugo",
              "hints": [
                "On garde ceux de Noumea OU ceux qui ont 15 ans.",
                "Lea et Sara (Noumea), Hugo (15 ans)."
              ],
              "variants": [
                {
                  "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th><th>ville</th></tr><tr><td>1</td><td>Lea</td><td>17</td><td>Noumea</td></tr><tr><td>2</td><td>Tom</td><td>16</td><td>Dumbea</td></tr><tr><td>3</td><td>Sara</td><td>18</td><td>Noumea</td></tr><tr><td>4</td><td>Hugo</td><td>15</td><td>Dumbea</td></tr></table><p>Avec <code>OR</code>, une seule condition suffit. Que renvoie la requête ?</p>",
                  "starterCode": "SELECT prenom FROM eleves\nWHERE ville = 'Noumea' OR age = 15;",
                  "expectedOutput": "prenom\nLea\nSara\nHugo"
                },
                {
                  "prompt": "<p>Voici la table <code>employes</code> :</p><table class='sqltable'><caption>employes</caption><tr><th>id</th><th>nom</th><th>service</th><th>anciennete</th></tr><tr><td>1</td><td>Manu</td><td>Cuisine</td><td>3</td></tr><tr><td>2</td><td>Kylia</td><td>Accueil</td><td>1</td></tr><tr><td>3</td><td>Teva</td><td>Cuisine</td><td>5</td></tr><tr><td>4</td><td>Anais</td><td>Salle</td><td>2</td></tr></table><p>Avec <code>OR</code>, une seule condition suffit. Prédis le résultat.</p>",
                  "starterCode": "SELECT nom FROM employes\nWHERE service = 'Cuisine' OR anciennete = 1;",
                  "expectedOutput": "nom\nManu\nKylia\nTeva"
                },
                {
                  "prompt": "<p>Voici la table <code>animaux</code> :</p><table class='sqltable'><caption>animaux</caption><tr><th>id</th><th>nom</th><th>type</th><th>pattes</th></tr><tr><td>1</td><td>Chat</td><td>Mammifere</td><td>4</td></tr><tr><td>2</td><td>Cagou</td><td>Oiseau</td><td>2</td></tr><tr><td>3</td><td>Roussette</td><td>Mammifere</td><td>2</td></tr><tr><td>4</td><td>Gecko</td><td>Reptile</td><td>4</td></tr></table><p>Avec <code>OR</code>, une seule condition suffit. Que renvoie la requête ?</p>",
                  "starterCode": "SELECT nom FROM animaux\nWHERE type = 'Mammifere' OR pattes = 2;",
                  "expectedOutput": "nom\nChat\nCagou\nRoussette"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th><th>ville</th></tr><tr><td>1</td><td>Lea</td><td>17</td><td>Noumea</td></tr><tr><td>2</td><td>Tom</td><td>16</td><td>Dumbea</td></tr><tr><td>3</td><td>Sara</td><td>18</td><td>Noumea</td></tr><tr><td>4</td><td>Hugo</td><td>15</td><td>Dumbea</td></tr></table><p><code>NOT</code> inverse la condition. Prédis le résultat.</p>",
              "starterCode": "SELECT prenom, ville FROM eleves\nWHERE NOT ville = 'Noumea';",
              "expectedOutput": "prenom | ville\nTom | Dumbea\nHugo | Dumbea",
              "hints": [
                "On garde tous ceux qui ne sont PAS à Noumea.",
                "Il reste les élèves de Dumbea : Tom et Hugo."
              ],
              "variants": [
                {
                  "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th><th>ville</th></tr><tr><td>1</td><td>Lea</td><td>17</td><td>Noumea</td></tr><tr><td>2</td><td>Tom</td><td>16</td><td>Dumbea</td></tr><tr><td>3</td><td>Sara</td><td>18</td><td>Noumea</td></tr><tr><td>4</td><td>Hugo</td><td>15</td><td>Dumbea</td></tr></table><p><code>NOT</code> inverse la condition. Prédis le résultat.</p>",
                  "starterCode": "SELECT prenom, ville FROM eleves\nWHERE NOT ville = 'Noumea';",
                  "expectedOutput": "prenom | ville\nTom | Dumbea\nHugo | Dumbea"
                },
                {
                  "prompt": "<p>Voici la table <code>plats</code> :</p><table class='sqltable'><caption>plats</caption><tr><th>id</th><th>plat</th><th>categorie</th></tr><tr><td>1</td><td>Bougna</td><td>Chaud</td></tr><tr><td>2</td><td>Salade</td><td>Froid</td></tr><tr><td>3</td><td>Soupe</td><td>Chaud</td></tr><tr><td>4</td><td>Glace</td><td>Froid</td></tr></table><p><code>NOT</code> inverse la condition. Prédis le résultat.</p>",
                  "starterCode": "SELECT plat, categorie FROM plats\nWHERE NOT categorie = 'Chaud';",
                  "expectedOutput": "plat | categorie\nSalade | Froid\nGlace | Froid"
                },
                {
                  "prompt": "<p>Voici la table <code>chiens</code> :</p><table class='sqltable'><caption>chiens</caption><tr><th>id</th><th>nom</th><th>taille</th></tr><tr><td>1</td><td>Rex</td><td>Grand</td></tr><tr><td>2</td><td>Bella</td><td>Petit</td></tr><tr><td>3</td><td>Maki</td><td>Grand</td></tr><tr><td>4</td><td>Nala</td><td>Petit</td></tr></table><p><code>NOT</code> inverse la condition. Que renvoie la requête ?</p>",
                  "starterCode": "SELECT nom, taille FROM chiens\nWHERE NOT taille = 'Grand';",
                  "expectedOutput": "nom | taille\nBella | Petit\nNala | Petit"
                }
              ]
            }
          ]
        },
        {
          "title": "BETWEEN, IN et LIKE",
          "summary": "Trois filtres pratiques : un intervalle, une liste de valeurs, un motif de texte.",
          "estMinutes": 15,
          "steps": [
            {
              "kind": "prose",
              "title": "Trois filtres utiles",
              "body": "<p><code>BETWEEN a AND b</code> garde les valeurs <strong>comprises entre a et b, bornes incluses</strong>.</p><p><code>IN (…)</code> garde les valeurs présentes dans une <strong>liste</strong> : <code>WHERE ville IN ('Noumea', 'Paita')</code>.</p><p><code>LIKE</code> compare du texte à un <strong>motif</strong>. Le symbole <code>%</code> remplace n'importe quelle suite de caractères : <code>'L%'</code> = commence par L, <code>'%a'</code> = finit par a.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Un intervalle d'âge",
              "code": "SELECT prenom, age FROM eleves\nWHERE age BETWEEN 16 AND 17;\n\n-- Garde les ages de 16 a 17 inclus."
            },
            {
              "kind": "exercise",
              "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th></tr><tr><td>1</td><td>Lea</td><td>17</td></tr><tr><td>2</td><td>Tom</td><td>16</td></tr><tr><td>3</td><td>Sara</td><td>18</td></tr><tr><td>4</td><td>Hugo</td><td>15</td></tr></table><p>Bornes incluses. Prédis le résultat.</p>",
              "starterCode": "SELECT prenom, age FROM eleves\nWHERE age BETWEEN 16 AND 17;",
              "expectedOutput": "prenom | age\nLea | 17\nTom | 16",
              "hints": [
                "BETWEEN 16 AND 17 garde 16 et 17 (inclus).",
                "Sara (18) et Hugo (15) sont hors de l'intervalle."
              ],
              "variants": [
                {
                  "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th></tr><tr><td>1</td><td>Lea</td><td>17</td></tr><tr><td>2</td><td>Tom</td><td>16</td></tr><tr><td>3</td><td>Sara</td><td>18</td></tr><tr><td>4</td><td>Hugo</td><td>15</td></tr></table><p>Bornes incluses. Prédis le résultat.</p>",
                  "starterCode": "SELECT prenom, age FROM eleves\nWHERE age BETWEEN 16 AND 17;",
                  "expectedOutput": "prenom | age\nLea | 17\nTom | 16"
                },
                {
                  "prompt": "<p>Voici la table <code>livres</code> :</p><table class='sqltable'><caption>livres</caption><tr><th>id</th><th>titre</th><th>pages</th></tr><tr><td>1</td><td>Tipi</td><td>120</td></tr><tr><td>2</td><td>Cagou</td><td>300</td></tr><tr><td>3</td><td>Lagon</td><td>95</td></tr><tr><td>4</td><td>Niaouli</td><td>210</td></tr></table><p>Bornes incluses. Prédis le résultat.</p>",
                  "starterCode": "SELECT titre, pages FROM livres\nWHERE pages BETWEEN 100 AND 250;",
                  "expectedOutput": "titre | pages\nTipi | 120\nNiaouli | 210"
                },
                {
                  "prompt": "<p>Voici la table <code>joueurs</code> :</p><table class='sqltable'><caption>joueurs</caption><tr><th>id</th><th>pseudo</th><th>score</th></tr><tr><td>1</td><td>Manu</td><td>45</td></tr><tr><td>2</td><td>Kylia</td><td>80</td></tr><tr><td>3</td><td>Teva</td><td>60</td></tr><tr><td>4</td><td>Anais</td><td>20</td></tr></table><p>Bornes incluses. Que renvoie la requête ?</p>",
                  "starterCode": "SELECT pseudo, score FROM joueurs\nWHERE score BETWEEN 40 AND 65;",
                  "expectedOutput": "pseudo | score\nManu | 45\nTeva | 60"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>ville</th></tr><tr><td>1</td><td>Lea</td><td>Noumea</td></tr><tr><td>2</td><td>Tom</td><td>Dumbea</td></tr><tr><td>3</td><td>Sara</td><td>Noumea</td></tr><tr><td>4</td><td>Hugo</td><td>Paita</td></tr></table><p>La valeur doit figurer dans la liste. Que renvoie la requête ?</p>",
              "starterCode": "SELECT prenom, ville FROM eleves\nWHERE ville IN ('Noumea', 'Paita');",
              "expectedOutput": "prenom | ville\nLea | Noumea\nSara | Noumea\nHugo | Paita",
              "hints": [
                "IN garde les villes Noumea ou Paita.",
                "Tom (Dumbea) n'est pas dans la liste."
              ],
              "variants": [
                {
                  "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>ville</th></tr><tr><td>1</td><td>Lea</td><td>Noumea</td></tr><tr><td>2</td><td>Tom</td><td>Dumbea</td></tr><tr><td>3</td><td>Sara</td><td>Noumea</td></tr><tr><td>4</td><td>Hugo</td><td>Paita</td></tr></table><p>La valeur doit figurer dans la liste. Que renvoie la requête ?</p>",
                  "starterCode": "SELECT prenom, ville FROM eleves\nWHERE ville IN ('Noumea', 'Paita');",
                  "expectedOutput": "prenom | ville\nLea | Noumea\nSara | Noumea\nHugo | Paita"
                },
                {
                  "prompt": "<p>Voici la table <code>plats</code> :</p><table class='sqltable'><caption>plats</caption><tr><th>id</th><th>plat</th><th>categorie</th></tr><tr><td>1</td><td>Bougna</td><td>Plat</td></tr><tr><td>2</td><td>Glace</td><td>Dessert</td></tr><tr><td>3</td><td>Soupe</td><td>Entree</td></tr><tr><td>4</td><td>Tarte</td><td>Dessert</td></tr></table><p>La valeur doit figurer dans la liste. Prédis le résultat.</p>",
                  "starterCode": "SELECT plat, categorie FROM plats\nWHERE categorie IN ('Entree', 'Dessert');",
                  "expectedOutput": "plat | categorie\nGlace | Dessert\nSoupe | Entree\nTarte | Dessert"
                },
                {
                  "prompt": "<p>Voici la table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>ville</th></tr><tr><td>1</td><td>Manu</td><td>Bourail</td></tr><tr><td>2</td><td>Kylia</td><td>Kone</td></tr><tr><td>3</td><td>Teva</td><td>Bourail</td></tr><tr><td>4</td><td>Anais</td><td>Voh</td></tr></table><p>La valeur doit figurer dans la liste. Que renvoie la requête ?</p>",
                  "starterCode": "SELECT prenom, ville FROM eleves\nWHERE ville IN ('Bourail', 'Voh');",
                  "expectedOutput": "prenom | ville\nManu | Bourail\nTeva | Bourail\nAnais | Voh"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th></tr><tr><td>1</td><td>Lea</td></tr><tr><td>2</td><td>Tom</td></tr><tr><td>3</td><td>Sara</td></tr><tr><td>4</td><td>Hugo</td></tr></table><p>Le motif <code>'%a'</code> signifie « se termine par a ». Prédis le résultat.</p>",
              "starterCode": "SELECT prenom FROM eleves\nWHERE prenom LIKE '%a';",
              "expectedOutput": "prenom\nLea\nSara",
              "hints": [
                "<code>%a</code> = n'importe quoi, suivi de la lettre a finale.",
                "Lea et Sara finissent par a ; Tom et Hugo non."
              ],
              "variants": [
                {
                  "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th></tr><tr><td>1</td><td>Lea</td></tr><tr><td>2</td><td>Tom</td></tr><tr><td>3</td><td>Sara</td></tr><tr><td>4</td><td>Hugo</td></tr></table><p>Le motif <code>'%a'</code> signifie « se termine par a ». Prédis le résultat.</p>",
                  "starterCode": "SELECT prenom FROM eleves\nWHERE prenom LIKE '%a';",
                  "expectedOutput": "prenom\nLea\nSara"
                },
                {
                  "prompt": "<p>Voici la table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th></tr><tr><td>1</td><td>Manu</td></tr><tr><td>2</td><td>Maeva</td></tr><tr><td>3</td><td>Marc</td></tr><tr><td>4</td><td>Teva</td></tr></table><p>Le motif <code>'Ma%'</code> signifie « commence par Ma ». Prédis le résultat.</p>",
                  "starterCode": "SELECT prenom FROM eleves\nWHERE prenom LIKE 'Ma%';",
                  "expectedOutput": "prenom\nManu\nMaeva\nMarc"
                },
                {
                  "prompt": "<p>Voici la table <code>fruits</code> :</p><table class='sqltable'><caption>fruits</caption><tr><th>id</th><th>nom</th></tr><tr><td>1</td><td>Mangue</td></tr><tr><td>2</td><td>Banane</td></tr><tr><td>3</td><td>Litchi</td></tr><tr><td>4</td><td>Goyave</td></tr></table><p>Le motif <code>'%e'</code> signifie « se termine par e ». Que renvoie la requête ?</p>",
                  "starterCode": "SELECT nom FROM fruits\nWHERE nom LIKE '%e';",
                  "expectedOutput": "nom\nMangue\nBanane\nGoyave"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "title": "Trier et limiter",
      "summary": "Mettre les résultats dans l'ordre voulu et n'en garder qu'une partie.",
      "lessons": [
        {
          "title": "Trier avec ORDER BY",
          "summary": "Classer les lignes du résultat par ordre croissant ou décroissant.",
          "estMinutes": 13,
          "steps": [
            {
              "kind": "prose",
              "title": "Classer les résultats",
              "body": "<p><code>ORDER BY</code> trie les lignes du résultat selon une colonne. Par défaut le tri est <strong>croissant</strong> (<code>ASC</code> : du plus petit au plus grand, ou de A à Z). Pour l'inverse, on ajoute <code>DESC</code> (décroissant).</p><p>Exemple : <code>SELECT nom, prix FROM produits ORDER BY prix DESC;</code> classe du plus cher au moins cher.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Tri croissant et décroissant",
              "code": "SELECT nom, prix FROM produits ORDER BY prix ASC;\n-- du moins cher au plus cher\n\nSELECT nom, prix FROM produits ORDER BY prix DESC;\n-- du plus cher au moins cher"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Table <code>produits</code> :</p><table class='sqltable'><caption>produits</caption><tr><th>id</th><th>nom</th><th>prix</th></tr><tr><td>1</td><td>Stylo</td><td>2</td></tr><tr><td>2</td><td>Cahier</td><td>3</td></tr><tr><td>3</td><td>Gomme</td><td>1</td></tr><tr><td>4</td><td>Regle</td><td>4</td></tr></table><p>Tri croissant. Prédis le résultat.</p>",
              "starterCode": "SELECT nom, prix FROM produits ORDER BY prix ASC;",
              "expectedOutput": "nom | prix\nGomme | 1\nStylo | 2\nCahier | 3\nRegle | 4",
              "hints": [
                "ASC = du plus petit prix au plus grand.",
                "L'ordre des prix est 1, 2, 3, 4."
              ],
              "variants": [
                {
                  "prompt": "<p>Table <code>produits</code> :</p><table class='sqltable'><caption>produits</caption><tr><th>id</th><th>nom</th><th>prix</th></tr><tr><td>1</td><td>Stylo</td><td>2</td></tr><tr><td>2</td><td>Cahier</td><td>3</td></tr><tr><td>3</td><td>Gomme</td><td>1</td></tr><tr><td>4</td><td>Regle</td><td>4</td></tr></table><p>Tri croissant. Prédis le résultat.</p>",
                  "starterCode": "SELECT nom, prix FROM produits ORDER BY prix ASC;",
                  "expectedOutput": "nom | prix\nGomme | 1\nStylo | 2\nCahier | 3\nRegle | 4"
                },
                {
                  "prompt": "<p>Table <code>livres</code> :</p><table class='sqltable'><caption>livres</caption><tr><th>id</th><th>titre</th><th>pages</th></tr><tr><td>1</td><td>Atlas</td><td>120</td></tr><tr><td>2</td><td>Recettes</td><td>80</td></tr><tr><td>3</td><td>Contes</td><td>200</td></tr><tr><td>4</td><td>Poesie</td><td>60</td></tr></table><p>Tri croissant. Prédis le résultat.</p>",
                  "starterCode": "SELECT titre, pages FROM livres ORDER BY pages ASC;",
                  "expectedOutput": "titre | pages\nPoesie | 60\nRecettes | 80\nAtlas | 120\nContes | 200"
                },
                {
                  "prompt": "<p>Table <code>plats</code> :</p><table class='sqltable'><caption>plats</caption><tr><th>id</th><th>nom</th><th>calories</th></tr><tr><td>1</td><td>Bougna</td><td>650</td></tr><tr><td>2</td><td>Salade</td><td>180</td></tr><tr><td>3</td><td>Sandwich</td><td>420</td></tr><tr><td>4</td><td>Glace</td><td>250</td></tr></table><p>Tri croissant des calories. Que renvoie la requête ?</p>",
                  "starterCode": "SELECT nom, calories FROM plats ORDER BY calories ASC;",
                  "expectedOutput": "nom | calories\nSalade | 180\nGlace | 250\nSandwich | 420\nBougna | 650"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Table <code>produits</code> :</p><table class='sqltable'><caption>produits</caption><tr><th>id</th><th>nom</th><th>prix</th></tr><tr><td>1</td><td>Stylo</td><td>2</td></tr><tr><td>2</td><td>Cahier</td><td>3</td></tr><tr><td>3</td><td>Gomme</td><td>1</td></tr><tr><td>4</td><td>Regle</td><td>4</td></tr></table><p>Tri décroissant. Que renvoie la requête ?</p>",
              "starterCode": "SELECT nom, prix FROM produits ORDER BY prix DESC;",
              "expectedOutput": "nom | prix\nRegle | 4\nCahier | 3\nStylo | 2\nGomme | 1",
              "hints": [
                "DESC = du plus grand prix au plus petit.",
                "On commence par Regle (4) et on finit par Gomme (1)."
              ],
              "variants": [
                {
                  "prompt": "<p>Table <code>produits</code> :</p><table class='sqltable'><caption>produits</caption><tr><th>id</th><th>nom</th><th>prix</th></tr><tr><td>1</td><td>Stylo</td><td>2</td></tr><tr><td>2</td><td>Cahier</td><td>3</td></tr><tr><td>3</td><td>Gomme</td><td>1</td></tr><tr><td>4</td><td>Regle</td><td>4</td></tr></table><p>Tri décroissant. Que renvoie la requête ?</p>",
                  "starterCode": "SELECT nom, prix FROM produits ORDER BY prix DESC;",
                  "expectedOutput": "nom | prix\nRegle | 4\nCahier | 3\nStylo | 2\nGomme | 1"
                },
                {
                  "prompt": "<p>Table <code>joueurs</code> :</p><table class='sqltable'><caption>joueurs</caption><tr><th>id</th><th>pseudo</th><th>score</th></tr><tr><td>1</td><td>Kai</td><td>150</td></tr><tr><td>2</td><td>Mara</td><td>310</td></tr><tr><td>3</td><td>Teva</td><td>90</td></tr><tr><td>4</td><td>Lina</td><td>270</td></tr></table><p>Tri décroissant des scores. Prédis le résultat.</p>",
                  "starterCode": "SELECT pseudo, score FROM joueurs ORDER BY score DESC;",
                  "expectedOutput": "pseudo | score\nMara | 310\nLina | 270\nKai | 150\nTeva | 90"
                },
                {
                  "prompt": "<p>Table <code>montagnes</code> :</p><table class='sqltable'><caption>montagnes</caption><tr><th>id</th><th>nom</th><th>altitude</th></tr><tr><td>1</td><td>Panie</td><td>1628</td></tr><tr><td>2</td><td>Humboldt</td><td>1618</td></tr><tr><td>3</td><td>Dzumac</td><td>1219</td></tr><tr><td>4</td><td>Koghi</td><td>1058</td></tr></table><p>Tri décroissant des altitudes. Que renvoie la requête ?</p>",
                  "starterCode": "SELECT nom, altitude FROM montagnes ORDER BY altitude DESC;",
                  "expectedOutput": "nom | altitude\nPanie | 1628\nHumboldt | 1618\nDzumac | 1219\nKoghi | 1058"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Table <code>produits</code> :</p><table class='sqltable'><caption>produits</caption><tr><th>id</th><th>nom</th><th>prix</th></tr><tr><td>1</td><td>Stylo</td><td>2</td></tr><tr><td>2</td><td>Cahier</td><td>3</td></tr><tr><td>3</td><td>Gomme</td><td>1</td></tr><tr><td>4</td><td>Regle</td><td>4</td></tr></table><p>On peut aussi trier du texte. Prédis le résultat.</p>",
              "starterCode": "SELECT nom FROM produits ORDER BY nom ASC;",
              "expectedOutput": "nom\nCahier\nGomme\nRegle\nStylo",
              "hints": [
                "Pour du texte, ASC trie de A à Z.",
                "Ordre alphabétique : Cahier, Gomme, Regle, Stylo."
              ],
              "variants": [
                {
                  "prompt": "<p>Table <code>produits</code> :</p><table class='sqltable'><caption>produits</caption><tr><th>id</th><th>nom</th><th>prix</th></tr><tr><td>1</td><td>Stylo</td><td>2</td></tr><tr><td>2</td><td>Cahier</td><td>3</td></tr><tr><td>3</td><td>Gomme</td><td>1</td></tr><tr><td>4</td><td>Regle</td><td>4</td></tr></table><p>On peut aussi trier du texte. Prédis le résultat.</p>",
                  "starterCode": "SELECT nom FROM produits ORDER BY nom ASC;",
                  "expectedOutput": "nom\nCahier\nGomme\nRegle\nStylo"
                },
                {
                  "prompt": "<p>Table <code>fruits</code> :</p><table class='sqltable'><caption>fruits</caption><tr><th>id</th><th>nom</th><th>prix</th></tr><tr><td>1</td><td>Mangue</td><td>3</td></tr><tr><td>2</td><td>Banane</td><td>2</td></tr><tr><td>3</td><td>Litchi</td><td>5</td></tr><tr><td>4</td><td>Ananas</td><td>4</td></tr></table><p>On trie le texte de A à Z. Prédis le résultat.</p>",
                  "starterCode": "SELECT nom FROM fruits ORDER BY nom ASC;",
                  "expectedOutput": "nom\nAnanas\nBanane\nLitchi\nMangue"
                },
                {
                  "prompt": "<p>Table <code>villes</code> :</p><table class='sqltable'><caption>villes</caption><tr><th>id</th><th>nom</th><th>habitants</th></tr><tr><td>1</td><td>Noumea</td><td>94000</td></tr><tr><td>2</td><td>Dumbea</td><td>35000</td></tr><tr><td>3</td><td>Paita</td><td>23000</td></tr><tr><td>4</td><td>Bourail</td><td>5500</td></tr></table><p>Tri alphabétique des villes. Que renvoie la requête ?</p>",
                  "starterCode": "SELECT nom FROM villes ORDER BY nom ASC;",
                  "expectedOutput": "nom\nBourail\nDumbea\nNoumea\nPaita"
                }
              ]
            }
          ]
        },
        {
          "title": "Limiter avec LIMIT",
          "summary": "Ne garder qu'un nombre choisi de lignes, souvent les premières d'un classement.",
          "estMinutes": 12,
          "steps": [
            {
              "kind": "prose",
              "title": "Garder les premières lignes",
              "body": "<p><code>LIMIT n</code> ne conserve que les <strong>n premières lignes</strong> du résultat. Associé à <code>ORDER BY</code>, c'est l'outil parfait pour obtenir un « top » : les plus chers, les meilleurs, les plus récents…</p><p>Exemple : <code>… ORDER BY prix DESC LIMIT 2;</code> donne les 2 produits les plus chers.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Le top 2 des prix",
              "code": "SELECT nom, prix FROM produits\nORDER BY prix DESC\nLIMIT 2;\n\n-- Les 2 produits les plus chers."
            },
            {
              "kind": "exercise",
              "prompt": "<p>Table <code>produits</code> :</p><table class='sqltable'><caption>produits</caption><tr><th>id</th><th>nom</th><th>prix</th><th>stock</th></tr><tr><td>1</td><td>Stylo</td><td>2</td><td>50</td></tr><tr><td>2</td><td>Cahier</td><td>3</td><td>20</td></tr><tr><td>3</td><td>Gomme</td><td>1</td><td>0</td></tr><tr><td>4</td><td>Regle</td><td>4</td><td>12</td></tr></table><p>Les 2 plus chers. Prédis le résultat.</p>",
              "starterCode": "SELECT nom, prix FROM produits\nORDER BY prix DESC\nLIMIT 2;",
              "expectedOutput": "nom | prix\nRegle | 4\nCahier | 3",
              "hints": [
                "On trie d'abord du plus cher au moins cher.",
                "LIMIT 2 ne garde que les deux premiers : Regle puis Cahier."
              ],
              "variants": [
                {
                  "prompt": "<p>Table <code>produits</code> :</p><table class='sqltable'><caption>produits</caption><tr><th>id</th><th>nom</th><th>prix</th><th>stock</th></tr><tr><td>1</td><td>Stylo</td><td>2</td><td>50</td></tr><tr><td>2</td><td>Cahier</td><td>3</td><td>20</td></tr><tr><td>3</td><td>Gomme</td><td>1</td><td>0</td></tr><tr><td>4</td><td>Regle</td><td>4</td><td>12</td></tr></table><p>Les 2 plus chers. Prédis le résultat.</p>",
                  "starterCode": "SELECT nom, prix FROM produits\nORDER BY prix DESC\nLIMIT 2;",
                  "expectedOutput": "nom | prix\nRegle | 4\nCahier | 3"
                },
                {
                  "prompt": "<p>Table <code>telephones</code> :</p><table class='sqltable'><caption>telephones</caption><tr><th>id</th><th>modele</th><th>prix</th><th>stock</th></tr><tr><td>1</td><td>Galaxy</td><td>900</td><td>5</td></tr><tr><td>2</td><td>Pixel</td><td>750</td><td>8</td></tr><tr><td>3</td><td>Nova</td><td>300</td><td>20</td></tr><tr><td>4</td><td>Edge</td><td>1100</td><td>3</td></tr></table><p>Les 2 plus chers. Prédis le résultat.</p>",
                  "starterCode": "SELECT modele, prix FROM telephones\nORDER BY prix DESC\nLIMIT 2;",
                  "expectedOutput": "modele | prix\nEdge | 1100\nGalaxy | 900"
                },
                {
                  "prompt": "<p>Table <code>plages</code> :</p><table class='sqltable'><caption>plages</caption><tr><th>id</th><th>nom</th><th>longueur</th><th>visiteurs</th></tr><tr><td>1</td><td>Anse Vata</td><td>1500</td><td>800</td></tr><tr><td>2</td><td>Citron</td><td>600</td><td>400</td></tr><tr><td>3</td><td>Kuendu</td><td>900</td><td>250</td></tr><tr><td>4</td><td>Magenta</td><td>1200</td><td>600</td></tr></table><p>Les 2 plages les plus longues. Que renvoie la requête ?</p>",
                  "starterCode": "SELECT nom, longueur FROM plages\nORDER BY longueur DESC\nLIMIT 2;",
                  "expectedOutput": "nom | longueur\nAnse Vata | 1500\nMagenta | 1200"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Table <code>produits</code> :</p><table class='sqltable'><caption>produits</caption><tr><th>id</th><th>nom</th><th>prix</th><th>stock</th></tr><tr><td>1</td><td>Stylo</td><td>2</td><td>50</td></tr><tr><td>2</td><td>Cahier</td><td>3</td><td>20</td></tr><tr><td>3</td><td>Gomme</td><td>1</td><td>0</td></tr><tr><td>4</td><td>Regle</td><td>4</td><td>12</td></tr></table><p>Le moins cher. Que renvoie la requête ?</p>",
              "starterCode": "SELECT nom FROM produits\nORDER BY prix ASC\nLIMIT 1;",
              "expectedOutput": "nom\nGomme",
              "hints": [
                "Tri croissant : le moins cher arrive en premier.",
                "LIMIT 1 ne garde que cette première ligne : Gomme (prix 1)."
              ],
              "variants": [
                {
                  "prompt": "<p>Table <code>produits</code> :</p><table class='sqltable'><caption>produits</caption><tr><th>id</th><th>nom</th><th>prix</th><th>stock</th></tr><tr><td>1</td><td>Stylo</td><td>2</td><td>50</td></tr><tr><td>2</td><td>Cahier</td><td>3</td><td>20</td></tr><tr><td>3</td><td>Gomme</td><td>1</td><td>0</td></tr><tr><td>4</td><td>Regle</td><td>4</td><td>12</td></tr></table><p>Le moins cher. Que renvoie la requête ?</p>",
                  "starterCode": "SELECT nom FROM produits\nORDER BY prix ASC\nLIMIT 1;",
                  "expectedOutput": "nom\nGomme"
                },
                {
                  "prompt": "<p>Table <code>boissons</code> :</p><table class='sqltable'><caption>boissons</caption><tr><th>id</th><th>nom</th><th>prix</th><th>stock</th></tr><tr><td>1</td><td>Cafe</td><td>3</td><td>40</td></tr><tr><td>2</td><td>The</td><td>2</td><td>30</td></tr><tr><td>3</td><td>Jus</td><td>4</td><td>15</td></tr><tr><td>4</td><td>Eau</td><td>1</td><td>100</td></tr></table><p>La moins chère. Prédis le résultat.</p>",
                  "starterCode": "SELECT nom FROM boissons\nORDER BY prix ASC\nLIMIT 1;",
                  "expectedOutput": "nom\nEau"
                },
                {
                  "prompt": "<p>Table <code>vols</code> :</p><table class='sqltable'><caption>vols</caption><tr><th>id</th><th>destination</th><th>duree</th><th>places</th></tr><tr><td>1</td><td>Sydney</td><td>3</td><td>180</td></tr><tr><td>2</td><td>Tokyo</td><td>9</td><td>250</td></tr><tr><td>3</td><td>Wallis</td><td>2</td><td>60</td></tr><tr><td>4</td><td>Paris</td><td>24</td><td>300</td></tr></table><p>Le vol le plus court. Que renvoie la requête ?</p>",
                  "starterCode": "SELECT destination FROM vols\nORDER BY duree ASC\nLIMIT 1;",
                  "expectedOutput": "destination\nWallis"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Table <code>produits</code> :</p><table class='sqltable'><caption>produits</caption><tr><th>id</th><th>nom</th><th>prix</th><th>stock</th></tr><tr><td>1</td><td>Stylo</td><td>2</td><td>50</td></tr><tr><td>2</td><td>Cahier</td><td>3</td><td>20</td></tr><tr><td>3</td><td>Gomme</td><td>1</td><td>0</td></tr><tr><td>4</td><td>Regle</td><td>4</td><td>12</td></tr></table><p>Les 3 meilleurs stocks. Prédis le résultat.</p>",
              "starterCode": "SELECT nom, stock FROM produits\nORDER BY stock DESC\nLIMIT 3;",
              "expectedOutput": "nom | stock\nStylo | 50\nCahier | 20\nRegle | 12",
              "hints": [
                "Tri décroissant sur le stock : 50, 20, 12, 0.",
                "LIMIT 3 garde les trois premiers ; Gomme (0) est laissée de côté."
              ],
              "variants": [
                {
                  "prompt": "<p>Table <code>produits</code> :</p><table class='sqltable'><caption>produits</caption><tr><th>id</th><th>nom</th><th>prix</th><th>stock</th></tr><tr><td>1</td><td>Stylo</td><td>2</td><td>50</td></tr><tr><td>2</td><td>Cahier</td><td>3</td><td>20</td></tr><tr><td>3</td><td>Gomme</td><td>1</td><td>0</td></tr><tr><td>4</td><td>Regle</td><td>4</td><td>12</td></tr></table><p>Les 3 meilleurs stocks. Prédis le résultat.</p>",
                  "starterCode": "SELECT nom, stock FROM produits\nORDER BY stock DESC\nLIMIT 3;",
                  "expectedOutput": "nom | stock\nStylo | 50\nCahier | 20\nRegle | 12"
                },
                {
                  "prompt": "<p>Table <code>entrepot</code> :</p><table class='sqltable'><caption>entrepot</caption><tr><th>id</th><th>article</th><th>prix</th><th>quantite</th></tr><tr><td>1</td><td>Vis</td><td>1</td><td>500</td></tr><tr><td>2</td><td>Clou</td><td>1</td><td>800</td></tr><tr><td>3</td><td>Boulon</td><td>2</td><td>150</td></tr><tr><td>4</td><td>Ecrou</td><td>1</td><td>60</td></tr></table><p>Les 3 plus grosses quantités. Prédis le résultat.</p>",
                  "starterCode": "SELECT article, quantite FROM entrepot\nORDER BY quantite DESC\nLIMIT 3;",
                  "expectedOutput": "article | quantite\nClou | 800\nVis | 500\nBoulon | 150"
                },
                {
                  "prompt": "<p>Table <code>rayons</code> :</p><table class='sqltable'><caption>rayons</caption><tr><th>id</th><th>produit</th><th>prix</th><th>stock</th></tr><tr><td>1</td><td>Riz</td><td>2</td><td>300</td></tr><tr><td>2</td><td>Farine</td><td>1</td><td>120</td></tr><tr><td>3</td><td>Sucre</td><td>2</td><td>45</td></tr><tr><td>4</td><td>Sel</td><td>1</td><td>210</td></tr></table><p>Les 3 meilleurs stocks. Que renvoie la requête ?</p>",
                  "starterCode": "SELECT produit, stock FROM rayons\nORDER BY stock DESC\nLIMIT 3;",
                  "expectedOutput": "produit | stock\nRiz | 300\nSel | 210\nFarine | 120"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "title": "Compter et regrouper",
      "summary": "Calculer des totaux et des moyennes, puis les obtenir groupe par groupe.",
      "lessons": [
        {
          "title": "Les fonctions d'agrégat",
          "summary": "Résumer plusieurs lignes en un seul nombre : COUNT, SUM, MIN, MAX, AVG.",
          "estMinutes": 15,
          "steps": [
            {
              "kind": "prose",
              "title": "Résumer une colonne",
              "body": "<p>Une <strong>fonction d'agrégat</strong> calcule un seul résultat à partir de plusieurs lignes :</p><ul><li><code>COUNT(*)</code> : compte le nombre de lignes ;</li><li><code>SUM(col)</code> : additionne ;</li><li><code>MIN(col)</code> / <code>MAX(col)</code> : plus petite / plus grande valeur ;</li><li><code>AVG(col)</code> : moyenne.</li></ul><p>Le nom de la colonne du résultat est l'expression elle-même, par exemple <code>COUNT(*)</code> ou <code>SUM(quantite)</code> (sauf si on ajoute un <code>AS</code>).</p>"
            },
            {
              "kind": "prose",
              "title": "Arrondir une moyenne",
              "body": "<p><code>AVG</code> donne souvent un nombre à virgule. Pour rester sur un entier dans ce cours, on l'entoure de <code>ROUND(…)</code> : <code>SELECT ROUND(AVG(prix)) FROM ventes;</code>. Le nom de la colonne devient alors <code>ROUND(AVG(prix))</code>.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Compter et additionner",
              "code": "SELECT COUNT(*) FROM ventes;   -- nombre de lignes\nSELECT SUM(quantite) FROM ventes;  -- total des quantites\nSELECT MIN(prix), MAX(prix) FROM ventes;  -- prix mini et maxi"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Table <code>ventes</code> :</p><table class='sqltable'><caption>ventes</caption><tr><th>id</th><th>produit</th><th>quantite</th><th>prix</th></tr><tr><td>1</td><td>Stylo</td><td>3</td><td>2</td></tr><tr><td>2</td><td>Cahier</td><td>1</td><td>3</td></tr><tr><td>3</td><td>Stylo</td><td>2</td><td>2</td></tr><tr><td>4</td><td>Gomme</td><td>5</td><td>1</td></tr></table><p>Combien de lignes ? Prédis le résultat.</p>",
              "starterCode": "SELECT COUNT(*) FROM ventes;",
              "expectedOutput": "COUNT(*)\n4",
              "hints": [
                "COUNT(*) compte simplement les lignes de la table.",
                "Le nom de la colonne du résultat est <code>COUNT(*)</code>."
              ],
              "variants": [
                {
                  "prompt": "<p>Table <code>ventes</code> :</p><table class='sqltable'><caption>ventes</caption><tr><th>id</th><th>produit</th><th>quantite</th><th>prix</th></tr><tr><td>1</td><td>Stylo</td><td>3</td><td>2</td></tr><tr><td>2</td><td>Cahier</td><td>1</td><td>3</td></tr><tr><td>3</td><td>Stylo</td><td>2</td><td>2</td></tr><tr><td>4</td><td>Gomme</td><td>5</td><td>1</td></tr></table><p>Combien de lignes ? Prédis le résultat.</p>",
                  "starterCode": "SELECT COUNT(*) FROM ventes;",
                  "expectedOutput": "COUNT(*)\n4"
                },
                {
                  "prompt": "<p>Table <code>recoltes</code> :</p><table class='sqltable'><caption>recoltes</caption><tr><th>id</th><th>fruit</th><th>kilos</th></tr><tr><td>1</td><td>Mangue</td><td>12</td></tr><tr><td>2</td><td>Banane</td><td>8</td></tr><tr><td>3</td><td>Mangue</td><td>5</td></tr><tr><td>4</td><td>Letchi</td><td>20</td></tr><tr><td>5</td><td>Banane</td><td>6</td></tr></table><p>Combien de lignes ? Prédis le résultat.</p>",
                  "starterCode": "SELECT COUNT(*) FROM recoltes;",
                  "expectedOutput": "COUNT(*)\n5"
                },
                {
                  "prompt": "<p>Table <code>trajets</code> :</p><table class='sqltable'><caption>trajets</caption><tr><th>id</th><th>depart</th><th>km</th></tr><tr><td>1</td><td>Noumea</td><td>18</td></tr><tr><td>2</td><td>Paita</td><td>22</td></tr><tr><td>3</td><td>Bourail</td><td>150</td></tr></table><p>Que renvoie cette requête ?</p>",
                  "starterCode": "SELECT COUNT(*) FROM trajets;",
                  "expectedOutput": "COUNT(*)\n3"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Table <code>ventes</code> :</p><table class='sqltable'><caption>ventes</caption><tr><th>id</th><th>produit</th><th>quantite</th><th>prix</th></tr><tr><td>1</td><td>Stylo</td><td>3</td><td>2</td></tr><tr><td>2</td><td>Cahier</td><td>1</td><td>3</td></tr><tr><td>3</td><td>Stylo</td><td>2</td><td>2</td></tr><tr><td>4</td><td>Gomme</td><td>5</td><td>1</td></tr></table><p>Total des quantités. Que renvoie la requête ?</p>",
              "starterCode": "SELECT SUM(quantite) FROM ventes;",
              "expectedOutput": "SUM(quantite)\n11",
              "hints": [
                "On additionne 3 + 1 + 2 + 5.",
                "Le total vaut 11."
              ],
              "variants": [
                {
                  "prompt": "<p>Table <code>ventes</code> :</p><table class='sqltable'><caption>ventes</caption><tr><th>id</th><th>produit</th><th>quantite</th><th>prix</th></tr><tr><td>1</td><td>Stylo</td><td>3</td><td>2</td></tr><tr><td>2</td><td>Cahier</td><td>1</td><td>3</td></tr><tr><td>3</td><td>Stylo</td><td>2</td><td>2</td></tr><tr><td>4</td><td>Gomme</td><td>5</td><td>1</td></tr></table><p>Total des quantités. Que renvoie la requête ?</p>",
                  "starterCode": "SELECT SUM(quantite) FROM ventes;",
                  "expectedOutput": "SUM(quantite)\n11"
                },
                {
                  "prompt": "<p>Table <code>recoltes</code> :</p><table class='sqltable'><caption>recoltes</caption><tr><th>id</th><th>fruit</th><th>kilos</th></tr><tr><td>1</td><td>Mangue</td><td>12</td></tr><tr><td>2</td><td>Banane</td><td>8</td></tr><tr><td>3</td><td>Letchi</td><td>20</td></tr></table><p>Total des kilos récoltés. Prédis le résultat.</p>",
                  "starterCode": "SELECT SUM(kilos) FROM recoltes;",
                  "expectedOutput": "SUM(kilos)\n40"
                },
                {
                  "prompt": "<p>Table <code>matchs</code> :</p><table class='sqltable'><caption>matchs</caption><tr><th>id</th><th>equipe</th><th>buts</th></tr><tr><td>1</td><td>Hienghene</td><td>3</td></tr><tr><td>2</td><td>Mont-Dore</td><td>2</td></tr><tr><td>3</td><td>Magenta</td><td>4</td></tr><tr><td>4</td><td>Lossi</td><td>1</td></tr></table><p>Total des buts marqués. Que renvoie la requête ?</p>",
                  "starterCode": "SELECT SUM(buts) FROM matchs;",
                  "expectedOutput": "SUM(buts)\n10"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Table <code>ventes</code> :</p><table class='sqltable'><caption>ventes</caption><tr><th>id</th><th>produit</th><th>quantite</th><th>prix</th></tr><tr><td>1</td><td>Stylo</td><td>3</td><td>2</td></tr><tr><td>2</td><td>Cahier</td><td>1</td><td>3</td></tr><tr><td>3</td><td>Stylo</td><td>2</td><td>2</td></tr><tr><td>4</td><td>Gomme</td><td>5</td><td>1</td></tr></table><p>Moyenne des prix, arrondie. Prédis le résultat.</p>",
              "starterCode": "SELECT ROUND(AVG(prix)) FROM ventes;",
              "expectedOutput": "ROUND(AVG(prix))\n2",
              "hints": [
                "Moyenne des prix : (2 + 3 + 2 + 1) ÷ 4 = 2.",
                "Le nom de la colonne est l'expression complète <code>ROUND(AVG(prix))</code>."
              ],
              "variants": [
                {
                  "prompt": "<p>Table <code>ventes</code> :</p><table class='sqltable'><caption>ventes</caption><tr><th>id</th><th>produit</th><th>quantite</th><th>prix</th></tr><tr><td>1</td><td>Stylo</td><td>3</td><td>2</td></tr><tr><td>2</td><td>Cahier</td><td>1</td><td>3</td></tr><tr><td>3</td><td>Stylo</td><td>2</td><td>2</td></tr><tr><td>4</td><td>Gomme</td><td>5</td><td>1</td></tr></table><p>Moyenne des prix, arrondie. Prédis le résultat.</p>",
                  "starterCode": "SELECT ROUND(AVG(prix)) FROM ventes;",
                  "expectedOutput": "ROUND(AVG(prix))\n2"
                },
                {
                  "prompt": "<p>Table <code>devoirs</code> :</p><table class='sqltable'><caption>devoirs</caption><tr><th>id</th><th>eleve</th><th>note</th></tr><tr><td>1</td><td>Manu</td><td>14</td></tr><tr><td>2</td><td>Wai</td><td>11</td></tr><tr><td>3</td><td>Teva</td><td>16</td></tr><tr><td>4</td><td>Lina</td><td>7</td></tr></table><p>Moyenne des notes, arrondie. Prédis le résultat.</p>",
                  "starterCode": "SELECT ROUND(AVG(note)) FROM devoirs;",
                  "expectedOutput": "ROUND(AVG(note))\n12"
                },
                {
                  "prompt": "<p>Table <code>releves</code> :</p><table class='sqltable'><caption>releves</caption><tr><th>id</th><th>jour</th><th>temperature</th></tr><tr><td>1</td><td>Lundi</td><td>28</td></tr><tr><td>2</td><td>Mardi</td><td>31</td></tr><tr><td>3</td><td>Mercredi</td><td>26</td></tr><tr><td>4</td><td>Jeudi</td><td>27</td></tr></table><p>Température moyenne, arrondie. Que renvoie la requête ?</p>",
                  "starterCode": "SELECT ROUND(AVG(temperature)) FROM releves;",
                  "expectedOutput": "ROUND(AVG(temperature))\n28"
                }
              ]
            }
          ]
        },
        {
          "title": "Regrouper avec GROUP BY",
          "summary": "Appliquer une fonction d'agrégat séparément à chaque groupe de lignes.",
          "estMinutes": 15,
          "steps": [
            {
              "kind": "prose",
              "title": "Un calcul par groupe",
              "body": "<p><code>GROUP BY</code> rassemble les lignes qui partagent une même valeur, puis applique la fonction d'agrégat <strong>à chaque groupe</strong>. Par exemple, compter les ventes <em>par produit</em>.</p><p>On ajoute souvent <code>ORDER BY</code> pour fixer l'ordre des groupes affichés.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Compter par produit",
              "code": "SELECT produit, COUNT(*) FROM ventes\nGROUP BY produit\nORDER BY produit;\n\n-- Une ligne par produit, avec son nombre de ventes."
            },
            {
              "kind": "exercise",
              "prompt": "<p>Table <code>ventes</code> :</p><table class='sqltable'><caption>ventes</caption><tr><th>id</th><th>produit</th><th>quantite</th></tr><tr><td>1</td><td>Stylo</td><td>3</td></tr><tr><td>2</td><td>Cahier</td><td>1</td></tr><tr><td>3</td><td>Stylo</td><td>2</td></tr><tr><td>4</td><td>Gomme</td><td>5</td></tr></table><p>Nombre de ventes par produit, triées par nom. Prédis le résultat.</p>",
              "starterCode": "SELECT produit, COUNT(*) FROM ventes\nGROUP BY produit\nORDER BY produit;",
              "expectedOutput": "produit | COUNT(*)\nCahier | 1\nGomme | 1\nStylo | 2",
              "hints": [
                "Stylo apparaît 2 fois, Cahier 1 fois, Gomme 1 fois.",
                "ORDER BY produit classe les groupes par ordre alphabétique."
              ],
              "variants": [
                {
                  "prompt": "<p>Table <code>ventes</code> :</p><table class='sqltable'><caption>ventes</caption><tr><th>id</th><th>produit</th><th>quantite</th></tr><tr><td>1</td><td>Stylo</td><td>3</td></tr><tr><td>2</td><td>Cahier</td><td>1</td></tr><tr><td>3</td><td>Stylo</td><td>2</td></tr><tr><td>4</td><td>Gomme</td><td>5</td></tr></table><p>Nombre de ventes par produit, triées par nom. Prédis le résultat.</p>",
                  "starterCode": "SELECT produit, COUNT(*) FROM ventes\nGROUP BY produit\nORDER BY produit;",
                  "expectedOutput": "produit | COUNT(*)\nCahier | 1\nGomme | 1\nStylo | 2"
                },
                {
                  "prompt": "<p>Table <code>prises</code> :</p><table class='sqltable'><caption>prises</caption><tr><th>id</th><th>poisson</th><th>taille</th></tr><tr><td>1</td><td>Bec de cane</td><td>40</td></tr><tr><td>2</td><td>Picot</td><td>25</td></tr><tr><td>3</td><td>Bec de cane</td><td>38</td></tr><tr><td>4</td><td>Loche</td><td>60</td></tr><tr><td>5</td><td>Picot</td><td>22</td></tr></table><p>Nombre de prises par poisson, triées par nom. Prédis le résultat.</p>",
                  "starterCode": "SELECT poisson, COUNT(*) FROM prises\nGROUP BY poisson\nORDER BY poisson;",
                  "expectedOutput": "poisson | COUNT(*)\nBec de cane | 2\nLoche | 1\nPicot | 2"
                },
                {
                  "prompt": "<p>Table <code>emprunts</code> :</p><table class='sqltable'><caption>emprunts</caption><tr><th>id</th><th>genre</th><th>jours</th></tr><tr><td>1</td><td>BD</td><td>7</td></tr><tr><td>2</td><td>Roman</td><td>14</td></tr><tr><td>3</td><td>BD</td><td>5</td></tr><tr><td>4</td><td>Manga</td><td>10</td></tr><tr><td>5</td><td>BD</td><td>3</td></tr></table><p>Nombre d'emprunts par genre, triés par nom. Que renvoie la requête ?</p>",
                  "starterCode": "SELECT genre, COUNT(*) FROM emprunts\nGROUP BY genre\nORDER BY genre;",
                  "expectedOutput": "genre | COUNT(*)\nBD | 3\nManga | 1\nRoman | 1"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Table <code>ventes</code> :</p><table class='sqltable'><caption>ventes</caption><tr><th>id</th><th>produit</th><th>quantite</th></tr><tr><td>1</td><td>Stylo</td><td>3</td></tr><tr><td>2</td><td>Cahier</td><td>1</td></tr><tr><td>3</td><td>Stylo</td><td>2</td></tr><tr><td>4</td><td>Gomme</td><td>5</td></tr></table><p>Quantité totale par produit. Que renvoie la requête ?</p>",
              "starterCode": "SELECT produit, SUM(quantite) FROM ventes\nGROUP BY produit\nORDER BY produit;",
              "expectedOutput": "produit | SUM(quantite)\nCahier | 1\nGomme | 5\nStylo | 5",
              "hints": [
                "Stylo : 3 + 2 = 5 ; Cahier : 1 ; Gomme : 5.",
                "Les groupes sont triés par nom de produit."
              ],
              "variants": [
                {
                  "prompt": "<p>Table <code>ventes</code> :</p><table class='sqltable'><caption>ventes</caption><tr><th>id</th><th>produit</th><th>quantite</th></tr><tr><td>1</td><td>Stylo</td><td>3</td></tr><tr><td>2</td><td>Cahier</td><td>1</td></tr><tr><td>3</td><td>Stylo</td><td>2</td></tr><tr><td>4</td><td>Gomme</td><td>5</td></tr></table><p>Quantité totale par produit. Que renvoie la requête ?</p>",
                  "starterCode": "SELECT produit, SUM(quantite) FROM ventes\nGROUP BY produit\nORDER BY produit;",
                  "expectedOutput": "produit | SUM(quantite)\nCahier | 1\nGomme | 5\nStylo | 5"
                },
                {
                  "prompt": "<p>Table <code>commandes</code> :</p><table class='sqltable'><caption>commandes</caption><tr><th>id</th><th>plat</th><th>parts</th></tr><tr><td>1</td><td>Bougna</td><td>2</td></tr><tr><td>2</td><td>Poulet</td><td>3</td></tr><tr><td>3</td><td>Bougna</td><td>4</td></tr><tr><td>4</td><td>Poisson</td><td>1</td></tr></table><p>Nombre total de parts par plat, triées par nom. Prédis le résultat.</p>",
                  "starterCode": "SELECT plat, SUM(parts) FROM commandes\nGROUP BY plat\nORDER BY plat;",
                  "expectedOutput": "plat | SUM(parts)\nBougna | 6\nPoisson | 1\nPoulet | 3"
                },
                {
                  "prompt": "<p>Table <code>dons</code> :</p><table class='sqltable'><caption>dons</caption><tr><th>id</th><th>tribu</th><th>kilos</th></tr><tr><td>1</td><td>Saint-Louis</td><td>10</td></tr><tr><td>2</td><td>Touho</td><td>5</td></tr><tr><td>3</td><td>Saint-Louis</td><td>8</td></tr><tr><td>4</td><td>Touho</td><td>7</td></tr><tr><td>5</td><td>Yate</td><td>12</td></tr></table><p>Total des kilos donnés par tribu, triées par nom. Que renvoie la requête ?</p>",
                  "starterCode": "SELECT tribu, SUM(kilos) FROM dons\nGROUP BY tribu\nORDER BY tribu;",
                  "expectedOutput": "tribu | SUM(kilos)\nSaint-Louis | 18\nTouho | 12\nYate | 12"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>ville</th></tr><tr><td>1</td><td>Lea</td><td>Noumea</td></tr><tr><td>2</td><td>Tom</td><td>Dumbea</td></tr><tr><td>3</td><td>Sara</td><td>Noumea</td></tr><tr><td>4</td><td>Hugo</td><td>Dumbea</td></tr></table><p>Nombre d'élèves par ville, triées par ville. Prédis le résultat.</p>",
              "starterCode": "SELECT ville, COUNT(*) FROM eleves\nGROUP BY ville\nORDER BY ville;",
              "expectedOutput": "ville | COUNT(*)\nDumbea | 2\nNoumea | 2",
              "hints": [
                "Dumbea : Tom et Hugo (2) ; Noumea : Lea et Sara (2).",
                "ORDER BY ville classe Dumbea avant Noumea."
              ],
              "variants": [
                {
                  "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>ville</th></tr><tr><td>1</td><td>Lea</td><td>Noumea</td></tr><tr><td>2</td><td>Tom</td><td>Dumbea</td></tr><tr><td>3</td><td>Sara</td><td>Noumea</td></tr><tr><td>4</td><td>Hugo</td><td>Dumbea</td></tr></table><p>Nombre d'élèves par ville, triées par ville. Prédis le résultat.</p>",
                  "starterCode": "SELECT ville, COUNT(*) FROM eleves\nGROUP BY ville\nORDER BY ville;",
                  "expectedOutput": "ville | COUNT(*)\nDumbea | 2\nNoumea | 2"
                },
                {
                  "prompt": "<p>Table <code>joueurs</code> :</p><table class='sqltable'><caption>joueurs</caption><tr><th>id</th><th>prenom</th><th>club</th></tr><tr><td>1</td><td>Wai</td><td>Magenta</td></tr><tr><td>2</td><td>Teva</td><td>Lifou</td></tr><tr><td>3</td><td>Manu</td><td>Magenta</td></tr><tr><td>4</td><td>Lina</td><td>Lifou</td></tr></table><p>Nombre de joueurs par club, triés par nom de club. Prédis le résultat.</p>",
                  "starterCode": "SELECT club, COUNT(*) FROM joueurs\nGROUP BY club\nORDER BY club;",
                  "expectedOutput": "club | COUNT(*)\nLifou | 2\nMagenta | 2"
                },
                {
                  "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>atelier</th></tr><tr><td>1</td><td>Hugo</td><td>Musique</td></tr><tr><td>2</td><td>Sara</td><td>Sport</td></tr><tr><td>3</td><td>Tom</td><td>Sport</td></tr><tr><td>4</td><td>Ina</td><td>Musique</td></tr></table><p>Nombre d'élèves par atelier, triés par nom d'atelier. Que renvoie la requête ?</p>",
                  "starterCode": "SELECT atelier, COUNT(*) FROM eleves\nGROUP BY atelier\nORDER BY atelier;",
                  "expectedOutput": "atelier | COUNT(*)\nMusique | 2\nSport | 2"
                }
              ]
            }
          ]
        },
        {
          "title": "Filtrer les groupes avec HAVING",
          "summary": "Garder seulement certains groupes selon le résultat de l'agrégat.",
          "estMinutes": 13,
          "steps": [
            {
              "kind": "prose",
              "title": "WHERE filtre les lignes, HAVING filtre les groupes",
              "body": "<p><code>WHERE</code> s'applique aux lignes <em>avant</em> le regroupement. Pour filtrer <strong>après</strong> calcul, sur le résultat d'un agrégat, on utilise <code>HAVING</code>.</p><p>Exemple : ne garder que les produits dont la quantité totale dépasse un seuil : <code>… GROUP BY produit HAVING SUM(quantite) &gt;= 5</code>.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Garder les gros groupes",
              "code": "SELECT produit, SUM(quantite) FROM ventes\nGROUP BY produit\nHAVING SUM(quantite) >= 5\nORDER BY produit;"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Table <code>ventes</code> :</p><table class='sqltable'><caption>ventes</caption><tr><th>id</th><th>produit</th><th>quantite</th></tr><tr><td>1</td><td>Stylo</td><td>3</td></tr><tr><td>2</td><td>Cahier</td><td>1</td></tr><tr><td>3</td><td>Stylo</td><td>2</td></tr><tr><td>4</td><td>Gomme</td><td>5</td></tr></table><p>On ne garde que les groupes dont le total atteint 5. Prédis le résultat.</p>",
              "starterCode": "SELECT produit, SUM(quantite) FROM ventes\nGROUP BY produit\nHAVING SUM(quantite) >= 5\nORDER BY produit;",
              "expectedOutput": "produit | SUM(quantite)\nGomme | 5\nStylo | 5",
              "hints": [
                "Totaux par produit : Cahier 1, Gomme 5, Stylo 5.",
                "HAVING garde seulement Gomme et Stylo (>= 5)."
              ],
              "variants": [
                {
                  "prompt": "<p>Table <code>ventes</code> :</p><table class='sqltable'><caption>ventes</caption><tr><th>id</th><th>produit</th><th>quantite</th></tr><tr><td>1</td><td>Stylo</td><td>3</td></tr><tr><td>2</td><td>Cahier</td><td>1</td></tr><tr><td>3</td><td>Stylo</td><td>2</td></tr><tr><td>4</td><td>Gomme</td><td>5</td></tr></table><p>On ne garde que les groupes dont le total atteint 5. Prédis le résultat.</p>",
                  "starterCode": "SELECT produit, SUM(quantite) FROM ventes\nGROUP BY produit\nHAVING SUM(quantite) >= 5\nORDER BY produit;",
                  "expectedOutput": "produit | SUM(quantite)\nGomme | 5\nStylo | 5"
                },
                {
                  "prompt": "<p>Table <code>recoltes</code> :</p><table class='sqltable'><caption>recoltes</caption><tr><th>id</th><th>fruit</th><th>kilos</th></tr><tr><td>1</td><td>Mangue</td><td>6</td></tr><tr><td>2</td><td>Banane</td><td>3</td></tr><tr><td>3</td><td>Mangue</td><td>5</td></tr><tr><td>4</td><td>Letchi</td><td>12</td></tr><tr><td>5</td><td>Banane</td><td>2</td></tr></table><p>On ne garde que les fruits dont le total atteint 10 kilos. Prédis le résultat.</p>",
                  "starterCode": "SELECT fruit, SUM(kilos) FROM recoltes\nGROUP BY fruit\nHAVING SUM(kilos) >= 10\nORDER BY fruit;",
                  "expectedOutput": "fruit | SUM(kilos)\nLetchi | 12\nMangue | 11"
                },
                {
                  "prompt": "<p>Table <code>dons</code> :</p><table class='sqltable'><caption>dons</caption><tr><th>id</th><th>tribu</th><th>kilos</th></tr><tr><td>1</td><td>Touho</td><td>5</td></tr><tr><td>2</td><td>Yate</td><td>3</td></tr><tr><td>3</td><td>Touho</td><td>4</td></tr><tr><td>4</td><td>Yate</td><td>2</td></tr><tr><td>5</td><td>Poindimie</td><td>9</td></tr></table><p>On garde les tribus dont le total atteint 8 kilos. Que renvoie la requête ?</p>",
                  "starterCode": "SELECT tribu, SUM(kilos) FROM dons\nGROUP BY tribu\nHAVING SUM(kilos) >= 8\nORDER BY tribu;",
                  "expectedOutput": "tribu | SUM(kilos)\nPoindimie | 9\nTouho | 9"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Table <code>ventes</code> :</p><table class='sqltable'><caption>ventes</caption><tr><th>id</th><th>produit</th><th>quantite</th></tr><tr><td>1</td><td>Stylo</td><td>3</td></tr><tr><td>2</td><td>Cahier</td><td>1</td></tr><tr><td>3</td><td>Stylo</td><td>2</td></tr><tr><td>4</td><td>Gomme</td><td>5</td></tr></table><p>On garde les produits vendus plus d'une fois. Que renvoie la requête ?</p>",
              "starterCode": "SELECT produit, COUNT(*) FROM ventes\nGROUP BY produit\nHAVING COUNT(*) > 1\nORDER BY produit;",
              "expectedOutput": "produit | COUNT(*)\nStylo | 2",
              "hints": [
                "Nombre de ventes : Cahier 1, Gomme 1, Stylo 2.",
                "Seul Stylo a un COUNT(*) strictement supérieur à 1."
              ],
              "variants": [
                {
                  "prompt": "<p>Table <code>ventes</code> :</p><table class='sqltable'><caption>ventes</caption><tr><th>id</th><th>produit</th><th>quantite</th></tr><tr><td>1</td><td>Stylo</td><td>3</td></tr><tr><td>2</td><td>Cahier</td><td>1</td></tr><tr><td>3</td><td>Stylo</td><td>2</td></tr><tr><td>4</td><td>Gomme</td><td>5</td></tr></table><p>On garde les produits vendus plus d'une fois. Que renvoie la requête ?</p>",
                  "starterCode": "SELECT produit, COUNT(*) FROM ventes\nGROUP BY produit\nHAVING COUNT(*) > 1\nORDER BY produit;",
                  "expectedOutput": "produit | COUNT(*)\nStylo | 2"
                },
                {
                  "prompt": "<p>Table <code>prises</code> :</p><table class='sqltable'><caption>prises</caption><tr><th>id</th><th>poisson</th><th>taille</th></tr><tr><td>1</td><td>Picot</td><td>25</td></tr><tr><td>2</td><td>Loche</td><td>60</td></tr><tr><td>3</td><td>Picot</td><td>22</td></tr><tr><td>4</td><td>Bec de cane</td><td>40</td></tr><tr><td>5</td><td>Loche</td><td>55</td></tr></table><p>On garde les poissons pêchés plus d'une fois. Prédis le résultat.</p>",
                  "starterCode": "SELECT poisson, COUNT(*) FROM prises\nGROUP BY poisson\nHAVING COUNT(*) > 1\nORDER BY poisson;",
                  "expectedOutput": "poisson | COUNT(*)\nLoche | 2\nPicot | 2"
                },
                {
                  "prompt": "<p>Table <code>emprunts</code> :</p><table class='sqltable'><caption>emprunts</caption><tr><th>id</th><th>genre</th><th>jours</th></tr><tr><td>1</td><td>BD</td><td>7</td></tr><tr><td>2</td><td>Roman</td><td>14</td></tr><tr><td>3</td><td>BD</td><td>5</td></tr><tr><td>4</td><td>Manga</td><td>10</td></tr><tr><td>5</td><td>Manga</td><td>3</td></tr></table><p>On garde les genres empruntés au moins 2 fois. Que renvoie la requête ?</p>",
                  "starterCode": "SELECT genre, COUNT(*) FROM emprunts\nGROUP BY genre\nHAVING COUNT(*) >= 2\nORDER BY genre;",
                  "expectedOutput": "genre | COUNT(*)\nBD | 2\nManga | 2"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>ville</th></tr><tr><td>1</td><td>Lea</td><td>Noumea</td></tr><tr><td>2</td><td>Tom</td><td>Dumbea</td></tr><tr><td>3</td><td>Sara</td><td>Noumea</td></tr><tr><td>4</td><td>Hugo</td><td>Dumbea</td></tr><tr><td>5</td><td>Ina</td><td>Noumea</td></tr></table><p>On garde les villes comptant au moins 3 élèves. Prédis le résultat.</p>",
              "starterCode": "SELECT ville, COUNT(*) FROM eleves\nGROUP BY ville\nHAVING COUNT(*) >= 3\nORDER BY ville;",
              "expectedOutput": "ville | COUNT(*)\nNoumea | 3",
              "hints": [
                "Noumea : Lea, Sara, Ina (3) ; Dumbea : Tom, Hugo (2).",
                "Seule Noumea atteint le seuil de 3."
              ],
              "variants": [
                {
                  "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>ville</th></tr><tr><td>1</td><td>Lea</td><td>Noumea</td></tr><tr><td>2</td><td>Tom</td><td>Dumbea</td></tr><tr><td>3</td><td>Sara</td><td>Noumea</td></tr><tr><td>4</td><td>Hugo</td><td>Dumbea</td></tr><tr><td>5</td><td>Ina</td><td>Noumea</td></tr></table><p>On garde les villes comptant au moins 3 élèves. Prédis le résultat.</p>",
                  "starterCode": "SELECT ville, COUNT(*) FROM eleves\nGROUP BY ville\nHAVING COUNT(*) >= 3\nORDER BY ville;",
                  "expectedOutput": "ville | COUNT(*)\nNoumea | 3"
                },
                {
                  "prompt": "<p>Table <code>joueurs</code> :</p><table class='sqltable'><caption>joueurs</caption><tr><th>id</th><th>prenom</th><th>club</th></tr><tr><td>1</td><td>Wai</td><td>Magenta</td></tr><tr><td>2</td><td>Teva</td><td>Lifou</td></tr><tr><td>3</td><td>Manu</td><td>Magenta</td></tr><tr><td>4</td><td>Lina</td><td>Magenta</td></tr><tr><td>5</td><td>Tom</td><td>Lifou</td></tr></table><p>On garde les clubs comptant au moins 3 joueurs. Prédis le résultat.</p>",
                  "starterCode": "SELECT club, COUNT(*) FROM joueurs\nGROUP BY club\nHAVING COUNT(*) >= 3\nORDER BY club;",
                  "expectedOutput": "club | COUNT(*)\nMagenta | 3"
                },
                {
                  "prompt": "<p>Table <code>inscrits</code> :</p><table class='sqltable'><caption>inscrits</caption><tr><th>id</th><th>prenom</th><th>atelier</th></tr><tr><td>1</td><td>Sara</td><td>Theatre</td></tr><tr><td>2</td><td>Hugo</td><td>Danse</td></tr><tr><td>3</td><td>Ina</td><td>Theatre</td></tr><tr><td>4</td><td>Tom</td><td>Dessin</td></tr><tr><td>5</td><td>Lea</td><td>Theatre</td></tr></table><p>On garde les ateliers comptant au moins 2 inscrits. Que renvoie la requête ?</p>",
                  "starterCode": "SELECT atelier, COUNT(*) FROM inscrits\nGROUP BY atelier\nHAVING COUNT(*) >= 2\nORDER BY atelier;",
                  "expectedOutput": "atelier | COUNT(*)\nTheatre | 3"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "title": "Plusieurs tables et modification des données",
      "summary": "Relier deux tables avec une jointure, puis ajouter, modifier et supprimer des lignes.",
      "lessons": [
        {
          "title": "Les jointures (INNER JOIN)",
          "summary": "Combiner deux tables reliées par une colonne commune.",
          "estMinutes": 16,
          "steps": [
            {
              "kind": "prose",
              "title": "Des tables reliées entre elles",
              "body": "<p>Souvent, l'information est répartie dans plusieurs tables reliées. Par exemple, la table <code>eleves</code> contient une colonne <code>classe_id</code> qui renvoie à la table <code>classes</code> (sa colonne <code>id</code>). Cette colonne de liaison s'appelle une <strong>clé étrangère</strong>.</p>"
            },
            {
              "kind": "prose",
              "title": "Recoller avec INNER JOIN",
              "body": "<p><code>INNER JOIN</code> rapproche les lignes de deux tables quand une condition <code>ON</code> est vraie. On précise les colonnes avec <code>table.colonne</code> pour lever toute ambiguïté :</p><p><code>SELECT eleves.prenom, classes.nom FROM eleves INNER JOIN classes ON eleves.classe_id = classes.id;</code></p>"
            },
            {
              "kind": "code-sample",
              "title": "Relier élèves et classes",
              "code": "SELECT eleves.prenom, classes.nom\nFROM eleves\nINNER JOIN classes ON eleves.classe_id = classes.id\nORDER BY eleves.prenom;"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Tables <code>eleves</code> et <code>classes</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>classe_id</th></tr><tr><td>1</td><td>Lea</td><td>1</td></tr><tr><td>2</td><td>Tom</td><td>2</td></tr><tr><td>3</td><td>Sara</td><td>1</td></tr></table><table class='sqltable'><caption>classes</caption><tr><th>id</th><th>nom</th></tr><tr><td>1</td><td>Seconde A</td></tr><tr><td>2</td><td>Seconde B</td></tr></table><p>Prédis le résultat (trié par prénom).</p>",
              "starterCode": "SELECT eleves.prenom, classes.nom\nFROM eleves\nINNER JOIN classes ON eleves.classe_id = classes.id\nORDER BY eleves.prenom;",
              "expectedOutput": "prenom | nom\nLea | Seconde A\nSara | Seconde A\nTom | Seconde B",
              "hints": [
                "Lea et Sara ont classe_id 1 (Seconde A), Tom a classe_id 2 (Seconde B).",
                "ORDER BY prenom : Lea, Sara, Tom."
              ],
              "variants": [
                {
                  "prompt": "<p>Tables <code>eleves</code> et <code>classes</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>classe_id</th></tr><tr><td>1</td><td>Lea</td><td>1</td></tr><tr><td>2</td><td>Tom</td><td>2</td></tr><tr><td>3</td><td>Sara</td><td>1</td></tr></table><table class='sqltable'><caption>classes</caption><tr><th>id</th><th>nom</th></tr><tr><td>1</td><td>Seconde A</td></tr><tr><td>2</td><td>Seconde B</td></tr></table><p>Prédis le résultat (trié par prénom).</p>",
                  "starterCode": "SELECT eleves.prenom, classes.nom\nFROM eleves\nINNER JOIN classes ON eleves.classe_id = classes.id\nORDER BY eleves.prenom;",
                  "expectedOutput": "prenom | nom\nLea | Seconde A\nSara | Seconde A\nTom | Seconde B"
                },
                {
                  "prompt": "<p>Tables <code>profs</code> et <code>matieres</code> :</p><table class='sqltable'><caption>profs</caption><tr><th>id</th><th>prenom</th><th>matiere_id</th></tr><tr><td>1</td><td>Sophie</td><td>1</td></tr><tr><td>2</td><td>Marc</td><td>2</td></tr><tr><td>3</td><td>Awa</td><td>1</td></tr></table><table class='sqltable'><caption>matieres</caption><tr><th>id</th><th>nom</th></tr><tr><td>1</td><td>Maths</td></tr><tr><td>2</td><td>Histoire</td></tr></table><p>Prédis le résultat (trié par prénom).</p>",
                  "starterCode": "SELECT profs.prenom, matieres.nom\nFROM profs\nINNER JOIN matieres ON profs.matiere_id = matieres.id\nORDER BY profs.prenom;",
                  "expectedOutput": "prenom | nom\nAwa | Maths\nMarc | Histoire\nSophie | Maths"
                },
                {
                  "prompt": "<p>Tables <code>joueurs</code> et <code>equipes</code> :</p><table class='sqltable'><caption>joueurs</caption><tr><th>id</th><th>pseudo</th><th>equipe_id</th></tr><tr><td>1</td><td>Tia</td><td>2</td></tr><tr><td>2</td><td>Kev</td><td>1</td></tr><tr><td>3</td><td>Manu</td><td>2</td></tr></table><table class='sqltable'><caption>equipes</caption><tr><th>id</th><th>nom</th></tr><tr><td>1</td><td>Les Cagous</td></tr><tr><td>2</td><td>Les Notous</td></tr></table><p>Que renvoie la requête (triée par pseudo) ?</p>",
                  "starterCode": "SELECT joueurs.pseudo, equipes.nom\nFROM joueurs\nINNER JOIN equipes ON joueurs.equipe_id = equipes.id\nORDER BY joueurs.pseudo;",
                  "expectedOutput": "pseudo | nom\nKev | Les Cagous\nManu | Les Notous\nTia | Les Notous"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Tables <code>clients</code> et <code>commandes</code> :</p><table class='sqltable'><caption>clients</caption><tr><th>id</th><th>nom</th></tr><tr><td>1</td><td>Alice</td></tr><tr><td>2</td><td>Bob</td></tr></table><table class='sqltable'><caption>commandes</caption><tr><th>id</th><th>client_id</th><th>montant</th></tr><tr><td>1</td><td>1</td><td>20</td></tr><tr><td>2</td><td>2</td><td>35</td></tr><tr><td>3</td><td>1</td><td>15</td></tr></table><p>Que renvoie la requête (triée par id de commande) ?</p>",
              "starterCode": "SELECT clients.nom, commandes.montant\nFROM clients\nINNER JOIN commandes ON clients.id = commandes.client_id\nORDER BY commandes.id;",
              "expectedOutput": "nom | montant\nAlice | 20\nBob | 35\nAlice | 15",
              "hints": [
                "Commande 1 → Alice (20), commande 2 → Bob (35), commande 3 → Alice (15).",
                "Un même client peut apparaître plusieurs fois."
              ],
              "variants": [
                {
                  "prompt": "<p>Tables <code>clients</code> et <code>commandes</code> :</p><table class='sqltable'><caption>clients</caption><tr><th>id</th><th>nom</th></tr><tr><td>1</td><td>Alice</td></tr><tr><td>2</td><td>Bob</td></tr></table><table class='sqltable'><caption>commandes</caption><tr><th>id</th><th>client_id</th><th>montant</th></tr><tr><td>1</td><td>1</td><td>20</td></tr><tr><td>2</td><td>2</td><td>35</td></tr><tr><td>3</td><td>1</td><td>15</td></tr></table><p>Que renvoie la requête (triée par id de commande) ?</p>",
                  "starterCode": "SELECT clients.nom, commandes.montant\nFROM clients\nINNER JOIN commandes ON clients.id = commandes.client_id\nORDER BY commandes.id;",
                  "expectedOutput": "nom | montant\nAlice | 20\nBob | 35\nAlice | 15"
                },
                {
                  "prompt": "<p>Tables <code>eleves</code> et <code>notes</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th></tr><tr><td>1</td><td>Manu</td></tr><tr><td>2</td><td>Wina</td></tr></table><table class='sqltable'><caption>notes</caption><tr><th>id</th><th>eleve_id</th><th>valeur</th></tr><tr><td>1</td><td>1</td><td>14</td></tr><tr><td>2</td><td>2</td><td>11</td></tr><tr><td>3</td><td>1</td><td>16</td></tr></table><p>Prédis le résultat (trié par id de note).</p>",
                  "starterCode": "SELECT eleves.prenom, notes.valeur\nFROM eleves\nINNER JOIN notes ON eleves.id = notes.eleve_id\nORDER BY notes.id;",
                  "expectedOutput": "prenom | valeur\nManu | 14\nWina | 11\nManu | 16"
                },
                {
                  "prompt": "<p>Tables <code>chauffeurs</code> et <code>trajets</code> :</p><table class='sqltable'><caption>chauffeurs</caption><tr><th>id</th><th>nom</th></tr><tr><td>1</td><td>Pita</td></tr><tr><td>2</td><td>Lena</td></tr></table><table class='sqltable'><caption>trajets</caption><tr><th>id</th><th>chauffeur_id</th><th>km</th></tr><tr><td>1</td><td>2</td><td>30</td></tr><tr><td>2</td><td>1</td><td>12</td></tr><tr><td>3</td><td>2</td><td>45</td></tr></table><p>Que renvoie la requête (triée par id de trajet) ?</p>",
                  "starterCode": "SELECT chauffeurs.nom, trajets.km\nFROM chauffeurs\nINNER JOIN trajets ON chauffeurs.id = trajets.chauffeur_id\nORDER BY trajets.id;",
                  "expectedOutput": "nom | km\nLena | 30\nPita | 12\nLena | 45"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Tables <code>clients</code> et <code>commandes</code> :</p><table class='sqltable'><caption>clients</caption><tr><th>id</th><th>nom</th></tr><tr><td>1</td><td>Alice</td></tr><tr><td>2</td><td>Bob</td></tr></table><table class='sqltable'><caption>commandes</caption><tr><th>id</th><th>client_id</th><th>montant</th></tr><tr><td>1</td><td>1</td><td>20</td></tr><tr><td>2</td><td>2</td><td>35</td></tr><tr><td>3</td><td>1</td><td>15</td></tr></table><p>Jointure puis total par client. Prédis le résultat.</p>",
              "starterCode": "SELECT clients.nom, SUM(commandes.montant)\nFROM clients\nINNER JOIN commandes ON clients.id = commandes.client_id\nGROUP BY clients.nom\nORDER BY clients.nom;",
              "expectedOutput": "nom | SUM(commandes.montant)\nAlice | 35\nBob | 35",
              "hints": [
                "Alice : 20 + 15 = 35 ; Bob : 35.",
                "Le nom de la colonne calculée est <code>SUM(commandes.montant)</code>."
              ],
              "variants": [
                {
                  "prompt": "<p>Tables <code>clients</code> et <code>commandes</code> :</p><table class='sqltable'><caption>clients</caption><tr><th>id</th><th>nom</th></tr><tr><td>1</td><td>Alice</td></tr><tr><td>2</td><td>Bob</td></tr></table><table class='sqltable'><caption>commandes</caption><tr><th>id</th><th>client_id</th><th>montant</th></tr><tr><td>1</td><td>1</td><td>20</td></tr><tr><td>2</td><td>2</td><td>35</td></tr><tr><td>3</td><td>1</td><td>15</td></tr></table><p>Jointure puis total par client. Prédis le résultat.</p>",
                  "starterCode": "SELECT clients.nom, SUM(commandes.montant)\nFROM clients\nINNER JOIN commandes ON clients.id = commandes.client_id\nGROUP BY clients.nom\nORDER BY clients.nom;",
                  "expectedOutput": "nom | SUM(commandes.montant)\nAlice | 35\nBob | 35"
                },
                {
                  "prompt": "<p>Tables <code>vendeurs</code> et <code>ventes</code> :</p><table class='sqltable'><caption>vendeurs</caption><tr><th>id</th><th>nom</th></tr><tr><td>1</td><td>Maeva</td></tr><tr><td>2</td><td>Joel</td></tr></table><table class='sqltable'><caption>ventes</caption><tr><th>id</th><th>vendeur_id</th><th>montant</th></tr><tr><td>1</td><td>1</td><td>40</td></tr><tr><td>2</td><td>2</td><td>25</td></tr><tr><td>3</td><td>1</td><td>10</td></tr></table><p>Jointure puis total par vendeur. Prédis le résultat.</p>",
                  "starterCode": "SELECT vendeurs.nom, SUM(ventes.montant)\nFROM vendeurs\nINNER JOIN ventes ON vendeurs.id = ventes.vendeur_id\nGROUP BY vendeurs.nom\nORDER BY vendeurs.nom;",
                  "expectedOutput": "nom | SUM(ventes.montant)\nJoel | 25\nMaeva | 50"
                },
                {
                  "prompt": "<p>Tables <code>tribus</code> et <code>recoltes</code> :</p><table class='sqltable'><caption>tribus</caption><tr><th>id</th><th>nom</th></tr><tr><td>1</td><td>Touho</td></tr><tr><td>2</td><td>Hienghene</td></tr></table><table class='sqltable'><caption>recoltes</caption><tr><th>id</th><th>tribu_id</th><th>kilos</th></tr><tr><td>1</td><td>1</td><td>12</td></tr><tr><td>2</td><td>2</td><td>8</td></tr><tr><td>3</td><td>1</td><td>18</td></tr></table><p>Jointure puis total par tribu. Que renvoie la requête ?</p>",
                  "starterCode": "SELECT tribus.nom, SUM(recoltes.kilos)\nFROM tribus\nINNER JOIN recoltes ON tribus.id = recoltes.tribu_id\nGROUP BY tribus.nom\nORDER BY tribus.nom;",
                  "expectedOutput": "nom | SUM(recoltes.kilos)\nHienghene | 8\nTouho | 30"
                }
              ]
            }
          ]
        },
        {
          "title": "Insérer, modifier, supprimer",
          "summary": "Ajouter (INSERT), changer (UPDATE) et retirer (DELETE) des lignes.",
          "estMinutes": 16,
          "steps": [
            {
              "kind": "prose",
              "title": "Modifier le contenu d'une table",
              "body": "<p>Jusqu'ici on lisait les données. Trois requêtes les modifient :</p><ul><li><code>INSERT INTO table (colonnes) VALUES (valeurs);</code> ajoute une ligne ;</li><li><code>UPDATE table SET colonne = valeur WHERE …;</code> modifie les lignes choisies ;</li><li><code>DELETE FROM table WHERE …;</code> supprime les lignes choisies.</li></ul><p>Ces requêtes n'affichent rien : pour voir leur effet, on relance un <code>SELECT</code> ensuite.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Ajouter puis relire",
              "code": "INSERT INTO panier (id, article, qte) VALUES (3, 'Lait', 1);\nSELECT article FROM panier ORDER BY id;\n\n-- Le SELECT montre la table apres l'ajout."
            },
            {
              "kind": "exercise",
              "prompt": "<p>État de départ de la table <code>panier</code> :</p><table class='sqltable'><caption>panier (avant)</caption><tr><th>id</th><th>article</th><th>qte</th></tr><tr><td>1</td><td>Pomme</td><td>2</td></tr><tr><td>2</td><td>Pain</td><td>1</td></tr></table><p>On exécute les deux requêtes ci-dessous. Prédis ce qu'affiche le SELECT final.</p>",
              "starterCode": "INSERT INTO panier (id, article, qte) VALUES (3, 'Lait', 1);\nSELECT article FROM panier ORDER BY id;",
              "expectedOutput": "article\nPomme\nPain\nLait",
              "hints": [
                "INSERT ajoute une ligne id 3 : Lait.",
                "Le SELECT, trié par id, affiche Pomme, Pain, puis Lait."
              ],
              "variants": [
                {
                  "prompt": "<p>État de départ de la table <code>panier</code> :</p><table class='sqltable'><caption>panier (avant)</caption><tr><th>id</th><th>article</th><th>qte</th></tr><tr><td>1</td><td>Pomme</td><td>2</td></tr><tr><td>2</td><td>Pain</td><td>1</td></tr></table><p>On exécute les deux requêtes ci-dessous. Prédis ce qu'affiche le SELECT final.</p>",
                  "starterCode": "INSERT INTO panier (id, article, qte) VALUES (3, 'Lait', 1);\nSELECT article FROM panier ORDER BY id;",
                  "expectedOutput": "article\nPomme\nPain\nLait"
                },
                {
                  "prompt": "<p>État de départ de la table <code>stock</code> :</p><table class='sqltable'><caption>stock (avant)</caption><tr><th>id</th><th>fruit</th><th>qte</th></tr><tr><td>1</td><td>Banane</td><td>6</td></tr><tr><td>2</td><td>Litchi</td><td>4</td></tr></table><p>On exécute les deux requêtes ci-dessous. Prédis ce qu'affiche le SELECT final.</p>",
                  "starterCode": "INSERT INTO stock (id, fruit, qte) VALUES (3, 'Mangue', 9);\nSELECT fruit FROM stock ORDER BY id;",
                  "expectedOutput": "fruit\nBanane\nLitchi\nMangue"
                },
                {
                  "prompt": "<p>État de départ de la table <code>bibliotheque</code> :</p><table class='sqltable'><caption>bibliotheque (avant)</caption><tr><th>id</th><th>titre</th><th>dispo</th></tr><tr><td>1</td><td>Atlas</td><td>1</td></tr><tr><td>2</td><td>Contes</td><td>3</td></tr></table><p>On exécute ces requêtes. Que montre le SELECT final ?</p>",
                  "starterCode": "INSERT INTO bibliotheque (id, titre, dispo) VALUES (3, 'Poemes', 2);\nSELECT titre FROM bibliotheque ORDER BY id;",
                  "expectedOutput": "titre\nAtlas\nContes\nPoemes"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>État de départ de la table <code>panier</code> :</p><table class='sqltable'><caption>panier (avant)</caption><tr><th>id</th><th>article</th><th>qte</th></tr><tr><td>1</td><td>Pomme</td><td>2</td></tr><tr><td>2</td><td>Pain</td><td>1</td></tr></table><p>On exécute ces requêtes. Que montre le SELECT final ?</p>",
              "starterCode": "UPDATE panier SET qte = 5 WHERE article = 'Pomme';\nSELECT article, qte FROM panier ORDER BY id;",
              "expectedOutput": "article | qte\nPomme | 5\nPain | 1",
              "hints": [
                "UPDATE change la quantité de Pomme : 2 devient 5.",
                "Pain n'est pas concerné par le WHERE."
              ],
              "variants": [
                {
                  "prompt": "<p>État de départ de la table <code>panier</code> :</p><table class='sqltable'><caption>panier (avant)</caption><tr><th>id</th><th>article</th><th>qte</th></tr><tr><td>1</td><td>Pomme</td><td>2</td></tr><tr><td>2</td><td>Pain</td><td>1</td></tr></table><p>On exécute ces requêtes. Que montre le SELECT final ?</p>",
                  "starterCode": "UPDATE panier SET qte = 5 WHERE article = 'Pomme';\nSELECT article, qte FROM panier ORDER BY id;",
                  "expectedOutput": "article | qte\nPomme | 5\nPain | 1"
                },
                {
                  "prompt": "<p>État de départ de la table <code>menu</code> :</p><table class='sqltable'><caption>menu (avant)</caption><tr><th>id</th><th>plat</th><th>prix</th></tr><tr><td>1</td><td>Bougna</td><td>12</td></tr><tr><td>2</td><td>Poisson cru</td><td>9</td></tr></table><p>On exécute ces requêtes. Prédis ce qu'affiche le SELECT final.</p>",
                  "starterCode": "UPDATE menu SET prix = 15 WHERE plat = 'Bougna';\nSELECT plat, prix FROM menu ORDER BY id;",
                  "expectedOutput": "plat | prix\nBougna | 15\nPoisson cru | 9"
                },
                {
                  "prompt": "<p>État de départ de la table <code>equipe</code> :</p><table class='sqltable'><caption>equipe (avant)</caption><tr><th>id</th><th>joueur</th><th>buts</th></tr><tr><td>1</td><td>Wael</td><td>3</td></tr><tr><td>2</td><td>Soane</td><td>1</td></tr></table><p>On exécute ces requêtes. Que montre le SELECT final ?</p>",
                  "starterCode": "UPDATE equipe SET buts = 7 WHERE joueur = 'Wael';\nSELECT joueur, buts FROM equipe ORDER BY id;",
                  "expectedOutput": "joueur | buts\nWael | 7\nSoane | 1"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>État de départ de la table <code>panier</code> :</p><table class='sqltable'><caption>panier (avant)</caption><tr><th>id</th><th>article</th><th>qte</th></tr><tr><td>1</td><td>Pomme</td><td>2</td></tr><tr><td>2</td><td>Pain</td><td>1</td></tr></table><p>On exécute ces requêtes. Prédis ce qu'affiche le SELECT final.</p>",
              "starterCode": "DELETE FROM panier WHERE article = 'Pain';\nSELECT article FROM panier ORDER BY id;",
              "expectedOutput": "article\nPomme",
              "hints": [
                "DELETE retire la ligne Pain.",
                "Il ne reste que Pomme."
              ],
              "variants": [
                {
                  "prompt": "<p>État de départ de la table <code>panier</code> :</p><table class='sqltable'><caption>panier (avant)</caption><tr><th>id</th><th>article</th><th>qte</th></tr><tr><td>1</td><td>Pomme</td><td>2</td></tr><tr><td>2</td><td>Pain</td><td>1</td></tr></table><p>On exécute ces requêtes. Prédis ce qu'affiche le SELECT final.</p>",
                  "starterCode": "DELETE FROM panier WHERE article = 'Pain';\nSELECT article FROM panier ORDER BY id;",
                  "expectedOutput": "article\nPomme"
                },
                {
                  "prompt": "<p>État de départ de la table <code>inscriptions</code> :</p><table class='sqltable'><caption>inscriptions (avant)</caption><tr><th>id</th><th>nom</th><th>paye</th></tr><tr><td>1</td><td>Tania</td><td>1</td></tr><tr><td>2</td><td>Yann</td><td>0</td></tr></table><p>On exécute ces requêtes. Prédis ce qu'affiche le SELECT final.</p>",
                  "starterCode": "DELETE FROM inscriptions WHERE nom = 'Yann';\nSELECT nom FROM inscriptions ORDER BY id;",
                  "expectedOutput": "nom\nTania"
                },
                {
                  "prompt": "<p>État de départ de la table <code>garage</code> :</p><table class='sqltable'><caption>garage (avant)</caption><tr><th>id</th><th>voiture</th><th>places</th></tr><tr><td>1</td><td>Hilux</td><td>5</td></tr><tr><td>2</td><td>Twingo</td><td>4</td></tr></table><p>On exécute ces requêtes. Que montre le SELECT final ?</p>",
                  "starterCode": "DELETE FROM garage WHERE voiture = 'Twingo';\nSELECT voiture FROM garage ORDER BY id;",
                  "expectedOutput": "voiture\nHilux"
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};

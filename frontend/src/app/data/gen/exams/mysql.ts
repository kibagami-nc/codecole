export const EXAM_MYSQL = {
  "chapters": [
    {
      "exercises": [
        {
          "variants": [
            {
              "prompt": "<p>Table <code>fruits</code> :</p><table class='sqltable'><caption>fruits</caption><tr><th>id</th><th>nom</th><th>prix</th></tr><tr><td>1</td><td>Pomme</td><td>2</td></tr><tr><td>2</td><td>Kiwi</td><td>4</td></tr></table><p>Prédis EXACTEMENT le résultat.</p>",
              "starterCode": "SELECT * FROM fruits;",
              "expectedOutput": "id | nom | prix\n1 | Pomme | 2\n2 | Kiwi | 4"
            },
            {
              "prompt": "<p>Table <code>villes</code> :</p><table class='sqltable'><caption>villes</caption><tr><th>id</th><th>nom</th></tr><tr><td>1</td><td>Noumea</td></tr><tr><td>2</td><td>Paita</td></tr></table><p>Que renvoie cette requête ?</p>",
              "starterCode": "SELECT * FROM villes;",
              "expectedOutput": "id | nom\n1 | Noumea\n2 | Paita"
            },
            {
              "prompt": "<p>Table <code>jours</code> :</p><table class='sqltable'><caption>jours</caption><tr><th>num</th><th>nom</th></tr><tr><td>1</td><td>Lundi</td></tr><tr><td>2</td><td>Mardi</td></tr><tr><td>3</td><td>Mercredi</td></tr></table><p>Prédis le résultat.</p>",
              "starterCode": "SELECT * FROM jours;",
              "expectedOutput": "num | nom\n1 | Lundi\n2 | Mardi\n3 | Mercredi"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th></tr><tr><td>1</td><td>Max</td><td>17</td></tr><tr><td>2</td><td>Ana</td><td>16</td></tr></table><p>Prédis le résultat.</p>",
              "starterCode": "SELECT prenom, age FROM eleves;",
              "expectedOutput": "prenom | age\nMax | 17\nAna | 16"
            },
            {
              "prompt": "<p>Table <code>joueurs</code> :</p><table class='sqltable'><caption>joueurs</caption><tr><th>id</th><th>pseudo</th><th>score</th></tr><tr><td>1</td><td>Zed</td><td>10</td></tr><tr><td>2</td><td>Mia</td><td>20</td></tr></table><p>Que renvoie cette requête ?</p>",
              "starterCode": "SELECT pseudo FROM joueurs;",
              "expectedOutput": "pseudo\nZed\nMia"
            },
            {
              "prompt": "<p>Table <code>joueurs</code> :</p><table class='sqltable'><caption>joueurs</caption><tr><th>id</th><th>pseudo</th><th>score</th></tr><tr><td>1</td><td>Zed</td><td>10</td></tr><tr><td>2</td><td>Mia</td><td>20</td></tr></table><p>Attention à l'ordre des colonnes. Prédis le résultat.</p>",
              "starterCode": "SELECT score, pseudo FROM joueurs;",
              "expectedOutput": "score | pseudo\n10 | Zed\n20 | Mia"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Table <code>commandes</code> :</p><table class='sqltable'><caption>commandes</caption><tr><th>id</th><th>ville</th></tr><tr><td>1</td><td>Noumea</td></tr><tr><td>2</td><td>Paita</td></tr><tr><td>3</td><td>Noumea</td></tr></table><p>Prédis le résultat.</p>",
              "starterCode": "SELECT DISTINCT ville FROM commandes;",
              "expectedOutput": "ville\nNoumea\nPaita"
            },
            {
              "prompt": "<p>Table <code>notes</code> :</p><table class='sqltable'><caption>notes</caption><tr><th>id</th><th>mention</th></tr><tr><td>1</td><td>Bien</td></tr><tr><td>2</td><td>Bien</td></tr><tr><td>3</td><td>Passable</td></tr></table><p>Que renvoie cette requête ?</p>",
              "starterCode": "SELECT DISTINCT mention FROM notes;",
              "expectedOutput": "mention\nBien\nPassable"
            },
            {
              "prompt": "<p>Table <code>animaux</code> :</p><table class='sqltable'><caption>animaux</caption><tr><th>id</th><th>type</th></tr><tr><td>1</td><td>Chat</td></tr><tr><td>2</td><td>Chien</td></tr><tr><td>3</td><td>Chat</td></tr><tr><td>4</td><td>Chien</td></tr></table><p>Prédis le résultat.</p>",
              "starterCode": "SELECT DISTINCT type FROM animaux;",
              "expectedOutput": "type\nChat\nChien"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th></tr><tr><td>1</td><td>Max</td></tr><tr><td>2</td><td>Ana</td></tr></table><p>Le titre de colonne change. Prédis le résultat.</p>",
              "starterCode": "SELECT prenom AS nom FROM eleves;",
              "expectedOutput": "nom\nMax\nAna"
            },
            {
              "prompt": "<p>Table <code>produits</code> :</p><table class='sqltable'><caption>produits</caption><tr><th>id</th><th>prix</th></tr><tr><td>1</td><td>5</td></tr><tr><td>2</td><td>8</td></tr></table><p>Que renvoie cette requête ?</p>",
              "starterCode": "SELECT prix AS euros FROM produits;",
              "expectedOutput": "euros\n5\n8"
            },
            {
              "prompt": "<p>Table <code>villes</code> :</p><table class='sqltable'><caption>villes</caption><tr><th>id</th><th>nom</th><th>hab</th></tr><tr><td>1</td><td>Noumea</td><td>90000</td></tr></table><p>Deux colonnes renommées. Prédis le résultat.</p>",
              "starterCode": "SELECT nom AS ville, hab AS habitants FROM villes;",
              "expectedOutput": "ville | habitants\nNoumea | 90000"
            }
          ]
        }
      ]
    },
    {
      "exercises": [
        {
          "variants": [
            {
              "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th><th>ville</th></tr><tr><td>1</td><td>Max</td><td>18</td><td>Noumea</td></tr><tr><td>2</td><td>Ana</td><td>15</td><td>Paita</td></tr><tr><td>3</td><td>Leo</td><td>16</td><td>Noumea</td></tr></table><p>Prédis le résultat.</p>",
              "starterCode": "SELECT prenom FROM eleves WHERE age > 15;",
              "expectedOutput": "prenom\nMax\nLeo"
            },
            {
              "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th><th>ville</th></tr><tr><td>1</td><td>Max</td><td>18</td><td>Noumea</td></tr><tr><td>2</td><td>Ana</td><td>15</td><td>Paita</td></tr><tr><td>3</td><td>Leo</td><td>16</td><td>Noumea</td></tr></table><p>Que renvoie cette requête ?</p>",
              "starterCode": "SELECT prenom, age FROM eleves WHERE age <= 16;",
              "expectedOutput": "prenom | age\nAna | 15\nLeo | 16"
            },
            {
              "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th><th>ville</th></tr><tr><td>1</td><td>Max</td><td>18</td><td>Noumea</td></tr><tr><td>2</td><td>Ana</td><td>15</td><td>Paita</td></tr><tr><td>3</td><td>Leo</td><td>16</td><td>Noumea</td></tr></table><p>Prédis le résultat.</p>",
              "starterCode": "SELECT prenom FROM eleves WHERE ville = 'Noumea';",
              "expectedOutput": "prenom\nMax\nLeo"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th><th>ville</th></tr><tr><td>1</td><td>Max</td><td>18</td><td>Noumea</td></tr><tr><td>2</td><td>Ana</td><td>15</td><td>Paita</td></tr><tr><td>3</td><td>Leo</td><td>16</td><td>Noumea</td></tr></table><p>Les deux conditions doivent être vraies. Prédis le résultat.</p>",
              "starterCode": "SELECT prenom FROM eleves\nWHERE age >= 16 AND ville = 'Noumea';",
              "expectedOutput": "prenom\nMax\nLeo"
            },
            {
              "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th><th>ville</th></tr><tr><td>1</td><td>Max</td><td>18</td><td>Noumea</td></tr><tr><td>2</td><td>Ana</td><td>15</td><td>Paita</td></tr><tr><td>3</td><td>Leo</td><td>16</td><td>Noumea</td></tr></table><p>Une seule condition suffit. Que renvoie la requête ?</p>",
              "starterCode": "SELECT prenom FROM eleves\nWHERE ville = 'Paita' OR age = 18;",
              "expectedOutput": "prenom\nMax\nAna"
            },
            {
              "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th><th>ville</th></tr><tr><td>1</td><td>Max</td><td>18</td><td>Noumea</td></tr><tr><td>2</td><td>Ana</td><td>15</td><td>Paita</td></tr><tr><td>3</td><td>Leo</td><td>16</td><td>Noumea</td></tr></table><p><code>NOT</code> inverse la condition. Prédis le résultat.</p>",
              "starterCode": "SELECT prenom, ville FROM eleves\nWHERE NOT ville = 'Noumea';",
              "expectedOutput": "prenom | ville\nAna | Paita"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Table <code>produits</code> :</p><table class='sqltable'><caption>produits</caption><tr><th>id</th><th>nom</th><th>prix</th></tr><tr><td>1</td><td>Stylo</td><td>2</td></tr><tr><td>2</td><td>Cahier</td><td>5</td></tr><tr><td>3</td><td>Sac</td><td>12</td></tr><tr><td>4</td><td>Gomme</td><td>1</td></tr></table><p>Bornes incluses. Prédis le résultat.</p>",
              "starterCode": "SELECT nom FROM produits WHERE prix BETWEEN 2 AND 5;",
              "expectedOutput": "nom\nStylo\nCahier"
            },
            {
              "prompt": "<p>Table <code>produits</code> :</p><table class='sqltable'><caption>produits</caption><tr><th>id</th><th>nom</th><th>prix</th></tr><tr><td>1</td><td>Stylo</td><td>2</td></tr><tr><td>2</td><td>Cahier</td><td>5</td></tr><tr><td>3</td><td>Sac</td><td>12</td></tr><tr><td>4</td><td>Gomme</td><td>1</td></tr></table><p>La valeur doit figurer dans la liste. Que renvoie la requête ?</p>",
              "starterCode": "SELECT nom, prix FROM produits WHERE prix IN (1, 12);",
              "expectedOutput": "nom | prix\nSac | 12\nGomme | 1"
            },
            {
              "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th></tr><tr><td>1</td><td>Max</td><td>18</td></tr><tr><td>2</td><td>Ana</td><td>15</td></tr><tr><td>3</td><td>Leo</td><td>16</td></tr><tr><td>4</td><td>Zoe</td><td>17</td></tr></table><p>Bornes incluses. Prédis le résultat.</p>",
              "starterCode": "SELECT prenom FROM eleves WHERE age BETWEEN 16 AND 18;",
              "expectedOutput": "prenom\nMax\nLeo\nZoe"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th></tr><tr><td>1</td><td>Marc</td></tr><tr><td>2</td><td>Marie</td></tr><tr><td>3</td><td>Tom</td></tr><tr><td>4</td><td>Lea</td></tr></table><p>Le motif <code>'Ma%'</code> signifie « commence par Ma ». Prédis le résultat.</p>",
              "starterCode": "SELECT prenom FROM eleves WHERE prenom LIKE 'Ma%';",
              "expectedOutput": "prenom\nMarc\nMarie"
            },
            {
              "prompt": "<p>Table <code>mots</code> :</p><table class='sqltable'><caption>mots</caption><tr><th>id</th><th>texte</th></tr><tr><td>1</td><td>Chat</td></tr><tr><td>2</td><td>Chien</td></tr><tr><td>3</td><td>Loup</td></tr><tr><td>4</td><td>Chamois</td></tr></table><p>Que renvoie cette requête ?</p>",
              "starterCode": "SELECT texte FROM mots WHERE texte LIKE 'Ch%';",
              "expectedOutput": "texte\nChat\nChien\nChamois"
            },
            {
              "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th></tr><tr><td>1</td><td>Lea</td></tr><tr><td>2</td><td>Noa</td></tr><tr><td>3</td><td>Tom</td></tr><tr><td>4</td><td>Eva</td></tr></table><p>Le motif <code>'%a'</code> signifie « finit par a ». Prédis le résultat.</p>",
              "starterCode": "SELECT prenom FROM eleves WHERE prenom LIKE '%a';",
              "expectedOutput": "prenom\nLea\nNoa\nEva"
            }
          ]
        }
      ]
    },
    {
      "exercises": [
        {
          "variants": [
            {
              "prompt": "<p>Table <code>scores</code> :</p><table class='sqltable'><caption>scores</caption><tr><th>id</th><th>joueur</th><th>points</th></tr><tr><td>1</td><td>Zed</td><td>30</td></tr><tr><td>2</td><td>Mia</td><td>10</td></tr><tr><td>3</td><td>Leo</td><td>20</td></tr></table><p>Tri croissant. Prédis le résultat.</p>",
              "starterCode": "SELECT joueur, points FROM scores ORDER BY points ASC;",
              "expectedOutput": "joueur | points\nMia | 10\nLeo | 20\nZed | 30"
            },
            {
              "prompt": "<p>Table <code>produits</code> :</p><table class='sqltable'><caption>produits</caption><tr><th>id</th><th>nom</th><th>prix</th></tr><tr><td>1</td><td>Stylo</td><td>2</td></tr><tr><td>2</td><td>Cahier</td><td>3</td></tr><tr><td>3</td><td>Gomme</td><td>1</td></tr></table><p>Tri croissant sur le prix. Que renvoie la requête ?</p>",
              "starterCode": "SELECT nom FROM produits ORDER BY prix ASC;",
              "expectedOutput": "nom\nGomme\nStylo\nCahier"
            },
            {
              "prompt": "<p>Table <code>villes</code> :</p><table class='sqltable'><caption>villes</caption><tr><th>id</th><th>nom</th></tr><tr><td>1</td><td>Paita</td></tr><tr><td>2</td><td>Noumea</td></tr><tr><td>3</td><td>Dumbea</td></tr></table><p>Tri alphabétique. Prédis le résultat.</p>",
              "starterCode": "SELECT nom FROM villes ORDER BY nom ASC;",
              "expectedOutput": "nom\nDumbea\nNoumea\nPaita"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Table <code>scores</code> :</p><table class='sqltable'><caption>scores</caption><tr><th>id</th><th>joueur</th><th>points</th></tr><tr><td>1</td><td>Zed</td><td>30</td></tr><tr><td>2</td><td>Mia</td><td>10</td></tr><tr><td>3</td><td>Leo</td><td>20</td></tr></table><p>Tri décroissant. Prédis le résultat.</p>",
              "starterCode": "SELECT joueur, points FROM scores ORDER BY points DESC;",
              "expectedOutput": "joueur | points\nZed | 30\nLeo | 20\nMia | 10"
            },
            {
              "prompt": "<p>Table <code>produits</code> :</p><table class='sqltable'><caption>produits</caption><tr><th>id</th><th>nom</th><th>prix</th></tr><tr><td>1</td><td>Stylo</td><td>2</td></tr><tr><td>2</td><td>Cahier</td><td>3</td></tr><tr><td>3</td><td>Gomme</td><td>1</td></tr></table><p>Tri décroissant. Que renvoie la requête ?</p>",
              "starterCode": "SELECT nom, prix FROM produits ORDER BY prix DESC;",
              "expectedOutput": "nom | prix\nCahier | 3\nStylo | 2\nGomme | 1"
            },
            {
              "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th></tr><tr><td>1</td><td>Max</td><td>18</td></tr><tr><td>2</td><td>Ana</td><td>15</td></tr><tr><td>3</td><td>Leo</td><td>16</td></tr></table><p>Tri décroissant sur l'âge. Prédis le résultat.</p>",
              "starterCode": "SELECT prenom, age FROM eleves ORDER BY age DESC;",
              "expectedOutput": "prenom | age\nMax | 18\nLeo | 16\nAna | 15"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Table <code>scores</code> :</p><table class='sqltable'><caption>scores</caption><tr><th>id</th><th>joueur</th><th>points</th></tr><tr><td>1</td><td>Zed</td><td>30</td></tr><tr><td>2</td><td>Mia</td><td>10</td></tr><tr><td>3</td><td>Leo</td><td>20</td></tr></table><p>Le meilleur score. Prédis le résultat.</p>",
              "starterCode": "SELECT joueur FROM scores ORDER BY points DESC LIMIT 1;",
              "expectedOutput": "joueur\nZed"
            },
            {
              "prompt": "<p>Table <code>produits</code> :</p><table class='sqltable'><caption>produits</caption><tr><th>id</th><th>nom</th><th>prix</th></tr><tr><td>1</td><td>Stylo</td><td>2</td></tr><tr><td>2</td><td>Cahier</td><td>3</td></tr><tr><td>3</td><td>Gomme</td><td>1</td></tr><tr><td>4</td><td>Regle</td><td>4</td></tr></table><p>Les 2 plus chers. Que renvoie la requête ?</p>",
              "starterCode": "SELECT nom, prix FROM produits ORDER BY prix DESC LIMIT 2;",
              "expectedOutput": "nom | prix\nRegle | 4\nCahier | 3"
            },
            {
              "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>age</th></tr><tr><td>1</td><td>Max</td><td>18</td></tr><tr><td>2</td><td>Ana</td><td>15</td></tr><tr><td>3</td><td>Leo</td><td>16</td></tr><tr><td>4</td><td>Zoe</td><td>17</td></tr></table><p>Les 2 plus jeunes. Prédis le résultat.</p>",
              "starterCode": "SELECT prenom FROM eleves ORDER BY age ASC LIMIT 2;",
              "expectedOutput": "prenom\nAna\nLeo"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Table <code>fruits</code> :</p><table class='sqltable'><caption>fruits</caption><tr><th>id</th><th>nom</th><th>stock</th></tr><tr><td>1</td><td>Pomme</td><td>5</td></tr><tr><td>2</td><td>Kiwi</td><td>8</td></tr><tr><td>3</td><td>Banane</td><td>2</td></tr><tr><td>4</td><td>Cerise</td><td>9</td></tr></table><p>Les 3 meilleurs stocks. Prédis le résultat.</p>",
              "starterCode": "SELECT nom, stock FROM fruits ORDER BY stock DESC LIMIT 3;",
              "expectedOutput": "nom | stock\nCerise | 9\nKiwi | 8\nPomme | 5"
            },
            {
              "prompt": "<p>Table <code>mots</code> :</p><table class='sqltable'><caption>mots</caption><tr><th>id</th><th>texte</th></tr><tr><td>1</td><td>bb</td></tr><tr><td>2</td><td>aa</td></tr><tr><td>3</td><td>cc</td></tr></table><p>Les 2 premiers par ordre alphabétique. Que renvoie la requête ?</p>",
              "starterCode": "SELECT texte FROM mots ORDER BY texte ASC LIMIT 2;",
              "expectedOutput": "texte\naa\nbb"
            },
            {
              "prompt": "<p>Table <code>scores</code> :</p><table class='sqltable'><caption>scores</caption><tr><th>id</th><th>joueur</th><th>points</th></tr><tr><td>1</td><td>Zed</td><td>30</td></tr><tr><td>2</td><td>Mia</td><td>10</td></tr><tr><td>3</td><td>Leo</td><td>20</td></tr><tr><td>4</td><td>Ana</td><td>25</td></tr></table><p>Les 2 plus petits scores. Prédis le résultat.</p>",
              "starterCode": "SELECT joueur, points FROM scores ORDER BY points ASC LIMIT 2;",
              "expectedOutput": "joueur | points\nMia | 10\nLeo | 20"
            }
          ]
        }
      ]
    },
    {
      "exercises": [
        {
          "variants": [
            {
              "prompt": "<p>Table <code>ventes</code> :</p><table class='sqltable'><caption>ventes</caption><tr><th>id</th><th>produit</th><th>quantite</th><th>prix</th></tr><tr><td>1</td><td>Pomme</td><td>2</td><td>4</td></tr><tr><td>2</td><td>Pain</td><td>1</td><td>2</td></tr><tr><td>3</td><td>Pomme</td><td>3</td><td>4</td></tr><tr><td>4</td><td>Lait</td><td>2</td><td>2</td></tr></table><p>Combien de lignes ? Prédis le résultat.</p>",
              "starterCode": "SELECT COUNT(*) FROM ventes;",
              "expectedOutput": "COUNT(*)\n4"
            },
            {
              "prompt": "<p>Table <code>ventes</code> :</p><table class='sqltable'><caption>ventes</caption><tr><th>id</th><th>produit</th><th>quantite</th><th>prix</th></tr><tr><td>1</td><td>Pomme</td><td>2</td><td>4</td></tr><tr><td>2</td><td>Pain</td><td>1</td><td>2</td></tr><tr><td>3</td><td>Pomme</td><td>3</td><td>4</td></tr><tr><td>4</td><td>Lait</td><td>2</td><td>2</td></tr></table><p>Total des quantités. Que renvoie la requête ?</p>",
              "starterCode": "SELECT SUM(quantite) FROM ventes;",
              "expectedOutput": "SUM(quantite)\n8"
            },
            {
              "prompt": "<p>Table <code>ventes</code> :</p><table class='sqltable'><caption>ventes</caption><tr><th>id</th><th>produit</th><th>quantite</th><th>prix</th></tr><tr><td>1</td><td>Pomme</td><td>2</td><td>4</td></tr><tr><td>2</td><td>Pain</td><td>1</td><td>2</td></tr><tr><td>3</td><td>Pomme</td><td>3</td><td>4</td></tr><tr><td>4</td><td>Lait</td><td>2</td><td>2</td></tr></table><p>Le prix le plus élevé. Prédis le résultat.</p>",
              "starterCode": "SELECT MAX(prix) FROM ventes;",
              "expectedOutput": "MAX(prix)\n4"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Table <code>ventes</code> :</p><table class='sqltable'><caption>ventes</caption><tr><th>id</th><th>produit</th><th>prix</th></tr><tr><td>1</td><td>Pomme</td><td>4</td></tr><tr><td>2</td><td>Pain</td><td>2</td></tr><tr><td>3</td><td>Pomme</td><td>4</td></tr><tr><td>4</td><td>Lait</td><td>2</td></tr></table><p>Le prix le plus bas. Prédis le résultat.</p>",
              "starterCode": "SELECT MIN(prix) FROM ventes;",
              "expectedOutput": "MIN(prix)\n2"
            },
            {
              "prompt": "<p>Table <code>ventes</code> :</p><table class='sqltable'><caption>ventes</caption><tr><th>id</th><th>produit</th><th>prix</th></tr><tr><td>1</td><td>Pomme</td><td>4</td></tr><tr><td>2</td><td>Pain</td><td>2</td></tr><tr><td>3</td><td>Pomme</td><td>4</td></tr><tr><td>4</td><td>Lait</td><td>2</td></tr></table><p>Moyenne des prix, arrondie. Que renvoie la requête ?</p>",
              "starterCode": "SELECT ROUND(AVG(prix)) FROM ventes;",
              "expectedOutput": "ROUND(AVG(prix))\n3"
            },
            {
              "prompt": "<p>Table <code>notes</code> :</p><table class='sqltable'><caption>notes</caption><tr><th>id</th><th>note</th></tr><tr><td>1</td><td>12</td></tr><tr><td>2</td><td>14</td></tr><tr><td>3</td><td>16</td></tr><tr><td>4</td><td>18</td></tr></table><p>Moyenne des notes, arrondie. Prédis le résultat.</p>",
              "starterCode": "SELECT ROUND(AVG(note)) FROM notes;",
              "expectedOutput": "ROUND(AVG(note))\n15"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Table <code>ventes</code> :</p><table class='sqltable'><caption>ventes</caption><tr><th>id</th><th>produit</th><th>quantite</th></tr><tr><td>1</td><td>Pomme</td><td>2</td></tr><tr><td>2</td><td>Pain</td><td>1</td></tr><tr><td>3</td><td>Pomme</td><td>3</td></tr><tr><td>4</td><td>Lait</td><td>2</td></tr></table><p>Quantité totale par produit, triée par nom. Prédis le résultat.</p>",
              "starterCode": "SELECT produit, SUM(quantite) FROM ventes\nGROUP BY produit\nORDER BY produit;",
              "expectedOutput": "produit | SUM(quantite)\nLait | 2\nPain | 1\nPomme | 5"
            },
            {
              "prompt": "<p>Table <code>ventes</code> :</p><table class='sqltable'><caption>ventes</caption><tr><th>id</th><th>produit</th><th>quantite</th></tr><tr><td>1</td><td>Pomme</td><td>2</td></tr><tr><td>2</td><td>Pain</td><td>1</td></tr><tr><td>3</td><td>Pomme</td><td>3</td></tr><tr><td>4</td><td>Lait</td><td>2</td></tr></table><p>Nombre de ventes par produit, trié par nom. Que renvoie la requête ?</p>",
              "starterCode": "SELECT produit, COUNT(*) FROM ventes\nGROUP BY produit\nORDER BY produit;",
              "expectedOutput": "produit | COUNT(*)\nLait | 1\nPain | 1\nPomme | 2"
            },
            {
              "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>ville</th></tr><tr><td>1</td><td>Lea</td><td>Noumea</td></tr><tr><td>2</td><td>Tom</td><td>Paita</td></tr><tr><td>3</td><td>Sara</td><td>Noumea</td></tr><tr><td>4</td><td>Hugo</td><td>Paita</td></tr><tr><td>5</td><td>Ina</td><td>Paita</td></tr></table><p>Nombre d'élèves par ville, trié par ville. Prédis le résultat.</p>",
              "starterCode": "SELECT ville, COUNT(*) FROM eleves\nGROUP BY ville\nORDER BY ville;",
              "expectedOutput": "ville | COUNT(*)\nNoumea | 2\nPaita | 3"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Table <code>ventes</code> :</p><table class='sqltable'><caption>ventes</caption><tr><th>id</th><th>produit</th><th>quantite</th></tr><tr><td>1</td><td>Pomme</td><td>2</td></tr><tr><td>2</td><td>Pain</td><td>1</td></tr><tr><td>3</td><td>Pomme</td><td>3</td></tr><tr><td>4</td><td>Lait</td><td>2</td></tr></table><p>On garde les groupes dont le total atteint 2. Prédis le résultat.</p>",
              "starterCode": "SELECT produit, SUM(quantite) FROM ventes\nGROUP BY produit\nHAVING SUM(quantite) >= 2\nORDER BY produit;",
              "expectedOutput": "produit | SUM(quantite)\nLait | 2\nPomme | 5"
            },
            {
              "prompt": "<p>Table <code>ventes</code> :</p><table class='sqltable'><caption>ventes</caption><tr><th>id</th><th>produit</th><th>quantite</th></tr><tr><td>1</td><td>Pomme</td><td>2</td></tr><tr><td>2</td><td>Pain</td><td>1</td></tr><tr><td>3</td><td>Pomme</td><td>3</td></tr><tr><td>4</td><td>Lait</td><td>2</td></tr></table><p>On garde les produits vendus plus d'une fois. Que renvoie la requête ?</p>",
              "starterCode": "SELECT produit, COUNT(*) FROM ventes\nGROUP BY produit\nHAVING COUNT(*) >= 2\nORDER BY produit;",
              "expectedOutput": "produit | COUNT(*)\nPomme | 2"
            },
            {
              "prompt": "<p>Table <code>eleves</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>ville</th></tr><tr><td>1</td><td>Lea</td><td>Noumea</td></tr><tr><td>2</td><td>Tom</td><td>Paita</td></tr><tr><td>3</td><td>Sara</td><td>Noumea</td></tr><tr><td>4</td><td>Hugo</td><td>Paita</td></tr><tr><td>5</td><td>Ina</td><td>Paita</td></tr></table><p>On garde les villes de plus de 2 élèves. Prédis le résultat.</p>",
              "starterCode": "SELECT ville, COUNT(*) FROM eleves\nGROUP BY ville\nHAVING COUNT(*) > 2\nORDER BY ville;",
              "expectedOutput": "ville | COUNT(*)\nPaita | 3"
            }
          ]
        }
      ]
    },
    {
      "exercises": [
        {
          "variants": [
            {
              "prompt": "<p>Tables <code>eleves</code> et <code>classes</code> :</p><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>classe_id</th></tr><tr><td>1</td><td>Max</td><td>1</td></tr><tr><td>2</td><td>Ana</td><td>2</td></tr><tr><td>3</td><td>Leo</td><td>1</td></tr></table><table class='sqltable'><caption>classes</caption><tr><th>id</th><th>nom</th></tr><tr><td>1</td><td>A</td></tr><tr><td>2</td><td>B</td></tr></table><p>Prédis le résultat (trié par prénom).</p>",
              "starterCode": "SELECT eleves.prenom, classes.nom\nFROM eleves\nINNER JOIN classes ON eleves.classe_id = classes.id\nORDER BY eleves.prenom;",
              "expectedOutput": "prenom | nom\nAna | B\nLeo | A\nMax | A"
            },
            {
              "prompt": "<p>Tables <code>produits</code> et <code>categories</code> :</p><table class='sqltable'><caption>produits</caption><tr><th>id</th><th>nom</th><th>cat_id</th></tr><tr><td>1</td><td>Stylo</td><td>1</td></tr><tr><td>2</td><td>Pomme</td><td>2</td></tr></table><table class='sqltable'><caption>categories</caption><tr><th>id</th><th>libelle</th></tr><tr><td>1</td><td>Bureau</td></tr><tr><td>2</td><td>Fruit</td></tr></table><p>Que renvoie cette requête (triée par nom) ?</p>",
              "starterCode": "SELECT produits.nom, categories.libelle\nFROM produits\nINNER JOIN categories ON produits.cat_id = categories.id\nORDER BY produits.nom;",
              "expectedOutput": "nom | libelle\nPomme | Fruit\nStylo | Bureau"
            },
            {
              "prompt": "<p>Tables <code>clients</code> et <code>commandes</code> :</p><table class='sqltable'><caption>clients</caption><tr><th>id</th><th>nom</th></tr><tr><td>1</td><td>Zoe</td></tr><tr><td>2</td><td>Tom</td></tr></table><table class='sqltable'><caption>commandes</caption><tr><th>id</th><th>client_id</th><th>total</th></tr><tr><td>1</td><td>1</td><td>50</td></tr><tr><td>2</td><td>2</td><td>30</td></tr></table><p>Prédis le résultat (trié par id de commande).</p>",
              "starterCode": "SELECT clients.nom, commandes.total\nFROM clients\nINNER JOIN commandes ON clients.id = commandes.client_id\nORDER BY commandes.id;",
              "expectedOutput": "nom | total\nZoe | 50\nTom | 30"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Tables <code>clients</code> et <code>commandes</code> :</p><table class='sqltable'><caption>clients</caption><tr><th>id</th><th>nom</th></tr><tr><td>1</td><td>Zoe</td></tr><tr><td>2</td><td>Tom</td></tr></table><table class='sqltable'><caption>commandes</caption><tr><th>id</th><th>client_id</th><th>total</th></tr><tr><td>1</td><td>1</td><td>50</td></tr><tr><td>2</td><td>2</td><td>30</td></tr><tr><td>3</td><td>1</td><td>20</td></tr></table><p>Total dépensé par client, trié par nom. Prédis le résultat.</p>",
              "starterCode": "SELECT clients.nom, SUM(commandes.total)\nFROM clients\nINNER JOIN commandes ON clients.id = commandes.client_id\nGROUP BY clients.nom\nORDER BY clients.nom;",
              "expectedOutput": "nom | SUM(commandes.total)\nTom | 30\nZoe | 70"
            },
            {
              "prompt": "<p>Tables <code>clients</code> et <code>commandes</code> :</p><table class='sqltable'><caption>clients</caption><tr><th>id</th><th>nom</th></tr><tr><td>1</td><td>Zoe</td></tr><tr><td>2</td><td>Tom</td></tr></table><table class='sqltable'><caption>commandes</caption><tr><th>id</th><th>client_id</th><th>total</th></tr><tr><td>1</td><td>1</td><td>50</td></tr><tr><td>2</td><td>2</td><td>30</td></tr><tr><td>3</td><td>1</td><td>20</td></tr></table><p>Nombre de commandes par client, trié par nom. Que renvoie la requête ?</p>",
              "starterCode": "SELECT clients.nom, COUNT(*)\nFROM clients\nINNER JOIN commandes ON clients.id = commandes.client_id\nGROUP BY clients.nom\nORDER BY clients.nom;",
              "expectedOutput": "nom | COUNT(*)\nTom | 1\nZoe | 2"
            },
            {
              "prompt": "<p>Tables <code>classes</code> et <code>eleves</code> :</p><table class='sqltable'><caption>classes</caption><tr><th>id</th><th>nom</th></tr><tr><td>1</td><td>A</td></tr><tr><td>2</td><td>B</td></tr></table><table class='sqltable'><caption>eleves</caption><tr><th>id</th><th>prenom</th><th>classe_id</th></tr><tr><td>1</td><td>Max</td><td>1</td></tr><tr><td>2</td><td>Ana</td><td>2</td></tr><tr><td>3</td><td>Leo</td><td>1</td></tr></table><p>Nombre d'élèves par classe, trié par nom de classe. Prédis le résultat.</p>",
              "starterCode": "SELECT classes.nom, COUNT(*)\nFROM classes\nINNER JOIN eleves ON classes.id = eleves.classe_id\nGROUP BY classes.nom\nORDER BY classes.nom;",
              "expectedOutput": "nom | COUNT(*)\nA | 2\nB | 1"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>État de départ de la table <code>panier</code> :</p><table class='sqltable'><caption>panier (avant)</caption><tr><th>id</th><th>article</th><th>qte</th></tr><tr><td>1</td><td>Eau</td><td>1</td></tr><tr><td>2</td><td>Jus</td><td>2</td></tr></table><p>On exécute les requêtes. Prédis ce qu'affiche le SELECT final.</p>",
              "starterCode": "INSERT INTO panier (id, article, qte) VALUES (3, 'Cola', 1);\nSELECT article FROM panier ORDER BY id;",
              "expectedOutput": "article\nEau\nJus\nCola"
            },
            {
              "prompt": "<p>État de départ de la table <code>stock</code> :</p><table class='sqltable'><caption>stock (avant)</caption><tr><th>id</th><th>article</th><th>qte</th></tr><tr><td>1</td><td>Stylo</td><td>10</td></tr><tr><td>2</td><td>Gomme</td><td>4</td></tr></table><p>On exécute les requêtes. Que montre le SELECT final ?</p>",
              "starterCode": "UPDATE stock SET qte = 20 WHERE article = 'Gomme';\nSELECT article, qte FROM stock ORDER BY id;",
              "expectedOutput": "article | qte\nStylo | 10\nGomme | 20"
            },
            {
              "prompt": "<p>État de départ de la table <code>notes</code> :</p><table class='sqltable'><caption>notes (avant)</caption><tr><th>id</th><th>matiere</th><th>valeur</th></tr><tr><td>1</td><td>Maths</td><td>12</td></tr><tr><td>2</td><td>Histoire</td><td>9</td></tr></table><p>On exécute les requêtes. Prédis ce qu'affiche le SELECT final.</p>",
              "starterCode": "UPDATE notes SET valeur = 15 WHERE matiere = 'Histoire';\nSELECT matiere, valeur FROM notes ORDER BY id;",
              "expectedOutput": "matiere | valeur\nMaths | 12\nHistoire | 15"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>État de départ de la table <code>panier</code> :</p><table class='sqltable'><caption>panier (avant)</caption><tr><th>id</th><th>article</th><th>qte</th></tr><tr><td>1</td><td>Eau</td><td>1</td></tr><tr><td>2</td><td>Jus</td><td>2</td></tr><tr><td>3</td><td>Cola</td><td>1</td></tr></table><p>On exécute les requêtes. Prédis ce qu'affiche le SELECT final.</p>",
              "starterCode": "DELETE FROM panier WHERE article = 'Jus';\nSELECT article FROM panier ORDER BY id;",
              "expectedOutput": "article\nEau\nCola"
            },
            {
              "prompt": "<p>État de départ de la table <code>stock</code> :</p><table class='sqltable'><caption>stock (avant)</caption><tr><th>id</th><th>article</th><th>qte</th></tr><tr><td>1</td><td>Stylo</td><td>10</td></tr><tr><td>2</td><td>Gomme</td><td>0</td></tr><tr><td>3</td><td>Regle</td><td>5</td></tr></table><p>On exécute les requêtes. Que montre le SELECT final ?</p>",
              "starterCode": "DELETE FROM stock WHERE qte = 0;\nSELECT article, qte FROM stock ORDER BY id;",
              "expectedOutput": "article | qte\nStylo | 10\nRegle | 5"
            },
            {
              "prompt": "<p>État de départ de la table <code>eleves</code> :</p><table class='sqltable'><caption>eleves (avant)</caption><tr><th>id</th><th>prenom</th><th>ville</th></tr><tr><td>1</td><td>Max</td><td>Noumea</td></tr><tr><td>2</td><td>Ana</td><td>Paita</td></tr><tr><td>3</td><td>Leo</td><td>Noumea</td></tr></table><p>On exécute les requêtes. Prédis ce qu'affiche le SELECT final.</p>",
              "starterCode": "DELETE FROM eleves WHERE ville = 'Paita';\nSELECT prenom FROM eleves ORDER BY id;",
              "expectedOutput": "prenom\nMax\nLeo"
            }
          ]
        }
      ]
    }
  ]
};

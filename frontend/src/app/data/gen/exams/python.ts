export const EXAM_PYTHON = {
  "chapters": [
    {
      "exercises": [
        {
          "variants": [
            {
              "prompt": "<p>Affichez exactement le texte <code>Bienvenue en cours</code>.</p>",
              "starterCode": "",
              "solution": "print(\"Bienvenue en cours\")",
              "expectedOutput": "Bienvenue en cours"
            },
            {
              "prompt": "<p>Affichez exactement le texte <code>Vive Python</code>.</p>",
              "starterCode": "",
              "solution": "print(\"Vive Python\")",
              "expectedOutput": "Vive Python"
            },
            {
              "prompt": "<p>Affichez exactement le texte <code>Pret a coder</code>.</p>",
              "starterCode": "",
              "solution": "print(\"Pret a coder\")",
              "expectedOutput": "Pret a coder"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Affichez le nom d'une matiere, par exemple <code>Mathematiques</code> (respectez la sortie attendue).</p>",
              "starterCode": "",
              "solution": "print(\"Mathematiques\")",
              "expectedOutput": "Mathematiques"
            },
            {
              "prompt": "<p>Affichez le nom d'une ville, par exemple <code>Tokyo</code> (respectez la sortie attendue).</p>",
              "starterCode": "",
              "solution": "print(\"Tokyo\")",
              "expectedOutput": "Tokyo"
            },
            {
              "prompt": "<p>Affichez le nom d'un animal, par exemple <code>Renard</code> (respectez la sortie attendue).</p>",
              "starterCode": "",
              "solution": "print(\"Renard\")",
              "expectedOutput": "Renard"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Le code contient un commentaire. Ajoutez une instruction qui affiche <code>Salut</code>. Le commentaire ne doit rien afficher.</p>",
              "starterCode": "# Ce texte est invisible\n",
              "solution": "# Ce texte est invisible\nprint(\"Salut\")",
              "expectedOutput": "Salut"
            },
            {
              "prompt": "<p>Le code contient un commentaire. Ajoutez une instruction qui affiche <code>Coucou</code>. Le commentaire ne doit rien afficher.</p>",
              "starterCode": "# Note pour plus tard\n",
              "solution": "# Note pour plus tard\nprint(\"Coucou\")",
              "expectedOutput": "Coucou"
            },
            {
              "prompt": "<p>Le code contient un commentaire. Ajoutez une instruction qui affiche <code>Demarrage</code>. Le commentaire ne doit rien afficher.</p>",
              "starterCode": "# Rien ici\n",
              "solution": "# Rien ici\nprint(\"Demarrage\")",
              "expectedOutput": "Demarrage"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Affichez ces deux lignes, dans cet ordre :</p><ol><li><code>Jour 1</code></li><li><code>Jour 2</code></li></ol>",
              "starterCode": "",
              "solution": "print(\"Jour 1\")\nprint(\"Jour 2\")",
              "expectedOutput": "Jour 1\nJour 2"
            },
            {
              "prompt": "<p>Affichez ces deux lignes, dans cet ordre :</p><ol><li><code>Etape A</code></li><li><code>Etape B</code></li></ol>",
              "starterCode": "",
              "solution": "print(\"Etape A\")\nprint(\"Etape B\")",
              "expectedOutput": "Etape A\nEtape B"
            },
            {
              "prompt": "<p>Affichez ces trois lignes, dans cet ordre :</p><ol><li><code>Un</code></li><li><code>Deux</code></li><li><code>Trois</code></li></ol>",
              "starterCode": "",
              "solution": "print(\"Un\")\nprint(\"Deux\")\nprint(\"Trois\")",
              "expectedOutput": "Un\nDeux\nTrois"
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
              "prompt": "<p>Creez une variable <code>pays</code> contenant le texte <code>Japon</code>, puis affichez-la.</p>",
              "starterCode": "pays = \nprint(pays)",
              "solution": "pays = \"Japon\"\nprint(pays)",
              "expectedOutput": "Japon"
            },
            {
              "prompt": "<p>Creez une variable <code>fruit</code> contenant le texte <code>Mangue</code>, puis affichez-la.</p>",
              "starterCode": "fruit = \nprint(fruit)",
              "solution": "fruit = \"Mangue\"\nprint(fruit)",
              "expectedOutput": "Mangue"
            },
            {
              "prompt": "<p>Creez une variable <code>couleur</code> contenant le texte <code>Bleu</code>, puis affichez-la.</p>",
              "starterCode": "couleur = \nprint(couleur)",
              "solution": "couleur = \"Bleu\"\nprint(couleur)",
              "expectedOutput": "Bleu"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Affichez le <strong>type</strong> de la valeur <code>42</code>.</p>",
              "starterCode": "",
              "solution": "print(type(42))",
              "expectedOutput": "<class 'int'>"
            },
            {
              "prompt": "<p>Affichez le <strong>type</strong> de la valeur <code>\"bonjour\"</code>.</p>",
              "starterCode": "",
              "solution": "print(type(\"bonjour\"))",
              "expectedOutput": "<class 'str'>"
            },
            {
              "prompt": "<p>Affichez le <strong>type</strong> de la valeur <code>True</code>.</p>",
              "starterCode": "",
              "solution": "print(type(True))",
              "expectedOutput": "<class 'bool'>"
            },
            {
              "prompt": "<p>Affichez le <strong>type</strong> de la valeur <code>2.5</code>.</p>",
              "starterCode": "",
              "solution": "print(type(2.5))",
              "expectedOutput": "<class 'float'>"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Affichez le resultat de <code>9 + 6</code>.</p>",
              "starterCode": "",
              "solution": "print(9 + 6)",
              "expectedOutput": "15"
            },
            {
              "prompt": "<p>Affichez le resultat de la division entiere de <code>20</code> par <code>6</code> (operateur <code>//</code>).</p>",
              "starterCode": "",
              "solution": "print(20 // 6)",
              "expectedOutput": "3"
            },
            {
              "prompt": "<p>Affichez le <strong>reste</strong> de la division de <code>23</code> par <code>4</code>.</p>",
              "starterCode": "",
              "solution": "print(23 % 4)",
              "expectedOutput": "3"
            },
            {
              "prompt": "<p>Affichez le produit de <code>8</code> par <code>9</code>.</p>",
              "starterCode": "",
              "solution": "print(8 * 9)",
              "expectedOutput": "72"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>On a <code>prenom = \"Tom\"</code> et <code>age = 14</code>. Affichez exactement : <code>Tom a 14 ans</code> a l'aide d'une f-string.</p>",
              "starterCode": "prenom = \"Tom\"\nage = 14\n",
              "solution": "prenom = \"Tom\"\nage = 14\nprint(f\"{prenom} a {age} ans\")",
              "expectedOutput": "Tom a 14 ans"
            },
            {
              "prompt": "<p>On a <code>ville = \"Lyon\"</code> et <code>habitants = 500</code>. Affichez exactement : <code>Lyon compte 500 habitants</code> a l'aide d'une f-string.</p>",
              "starterCode": "ville = \"Lyon\"\nhabitants = 500\n",
              "solution": "ville = \"Lyon\"\nhabitants = 500\nprint(f\"{ville} compte {habitants} habitants\")",
              "expectedOutput": "Lyon compte 500 habitants"
            },
            {
              "prompt": "<p>Affichez le nombre de caracteres du mot <code>ordinateur</code>.</p>",
              "starterCode": "",
              "solution": "print(len(\"ordinateur\"))",
              "expectedOutput": "10"
            },
            {
              "prompt": "<p>On a <code>debut = \"Bon\"</code> et <code>fin = \"soir\"</code>. Collez les deux chaines avec <code>+</code> et affichez le resultat.</p>",
              "starterCode": "debut = \"Bon\"\nfin = \"soir\"\n",
              "solution": "debut = \"Bon\"\nfin = \"soir\"\nprint(debut + fin)",
              "expectedOutput": "Bonsoir"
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
              "prompt": "<p>On a <code>temperature = 25</code>. Affichez <code>Chaud</code> si <code>temperature &gt;= 20</code>, sinon <code>Froid</code>.</p>",
              "starterCode": "temperature = 25\n",
              "solution": "temperature = 25\nif temperature >= 20:\n    print(\"Chaud\")\nelse:\n    print(\"Froid\")",
              "expectedOutput": "Chaud"
            },
            {
              "prompt": "<p>On a <code>solde = 5</code>. Affichez <code>Positif</code> si <code>solde &gt; 0</code>, sinon <code>Negatif ou nul</code>.</p>",
              "starterCode": "solde = 5\n",
              "solution": "solde = 5\nif solde > 0:\n    print(\"Positif\")\nelse:\n    print(\"Negatif ou nul\")",
              "expectedOutput": "Positif"
            },
            {
              "prompt": "<p>On a <code>n = 9</code>. Affichez <code>Pair</code> si le nombre est pair, sinon <code>Impair</code>.</p>",
              "starterCode": "n = 9\n",
              "solution": "n = 9\nif n % 2 == 0:\n    print(\"Pair\")\nelse:\n    print(\"Impair\")",
              "expectedOutput": "Impair"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>On a <code>note = 16</code>. Affichez <code>Excellent</code> si <code>note &gt;= 16</code>, <code>Moyen</code> si <code>note &gt;= 10</code>, sinon <code>Faible</code>.</p>",
              "starterCode": "note = 16\n",
              "solution": "note = 16\nif note >= 16:\n    print(\"Excellent\")\nelif note >= 10:\n    print(\"Moyen\")\nelse:\n    print(\"Faible\")",
              "expectedOutput": "Excellent"
            },
            {
              "prompt": "<p>On a <code>age = 12</code>. Affichez <code>Adulte</code> si <code>age &gt;= 18</code>, <code>Ado</code> si <code>age &gt;= 12</code>, sinon <code>Enfant</code>.</p>",
              "starterCode": "age = 12\n",
              "solution": "age = 12\nif age >= 18:\n    print(\"Adulte\")\nelif age >= 12:\n    print(\"Ado\")\nelse:\n    print(\"Enfant\")",
              "expectedOutput": "Ado"
            },
            {
              "prompt": "<p>On a <code>vitesse = 30</code>. Affichez <code>Trop vite</code> si <code>vitesse &gt; 90</code>, <code>Correct</code> si <code>vitesse &gt;= 50</code>, sinon <code>Trop lent</code>.</p>",
              "starterCode": "vitesse = 30\n",
              "solution": "vitesse = 30\nif vitesse > 90:\n    print(\"Trop vite\")\nelif vitesse >= 50:\n    print(\"Correct\")\nelse:\n    print(\"Trop lent\")",
              "expectedOutput": "Trop lent"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Affichez les nombres de <code>1</code> a <code>4</code>, un par ligne, avec une boucle <code>for</code>.</p>",
              "starterCode": "",
              "solution": "for i in range(1, 5):\n    print(i)",
              "expectedOutput": "1\n2\n3\n4"
            },
            {
              "prompt": "<p>Affichez <code>Ok</code> exactement <code>4</code> fois (une fois par ligne) avec une boucle <code>for</code>.</p>",
              "starterCode": "",
              "solution": "for i in range(4):\n    print(\"Ok\")",
              "expectedOutput": "Ok\nOk\nOk\nOk"
            },
            {
              "prompt": "<p>Calculez et affichez la <strong>somme</strong> des nombres de <code>1</code> a <code>5</code>.</p>",
              "starterCode": "total = 0\n",
              "solution": "total = 0\nfor i in range(1, 6):\n    total += i\nprint(total)",
              "expectedOutput": "15"
            },
            {
              "prompt": "<p>Affichez la table de multiplication de <code>4</code>, de <code>4 x 1</code> a <code>4 x 4</code>, sous la forme <code>4 x 1 = 4</code> (une ligne par produit).</p>",
              "starterCode": "",
              "solution": "for i in range(1, 5):\n    print(f\"4 x {i} = {4 * i}\")",
              "expectedOutput": "4 x 1 = 4\n4 x 2 = 8\n4 x 3 = 12\n4 x 4 = 16"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Avec une boucle <code>while</code>, affichez les nombres de <code>1</code> a <code>4</code> (un par ligne).</p>",
              "starterCode": "n = 1\n",
              "solution": "n = 1\nwhile n <= 4:\n    print(n)\n    n += 1",
              "expectedOutput": "1\n2\n3\n4"
            },
            {
              "prompt": "<p>Avec une boucle <code>while</code>, faites un compte a rebours de <code>5</code> a <code>1</code> (un nombre par ligne).</p>",
              "starterCode": "n = 5\n",
              "solution": "n = 5\nwhile n >= 1:\n    print(n)\n    n -= 1",
              "expectedOutput": "5\n4\n3\n2\n1"
            },
            {
              "prompt": "<p>Partez de <code>stock = 12</code>. Tant que le stock est strictement positif, affichez-le puis retirez <code>4</code>. Affichez chaque valeur sur sa ligne.</p>",
              "starterCode": "stock = 12\n",
              "solution": "stock = 12\nwhile stock > 0:\n    print(stock)\n    stock -= 4",
              "expectedOutput": "12\n8\n4"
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
              "prompt": "<p>Creez la liste <code>animaux = [\"chat\", \"chien\", \"lapin\"]</code> et affichez le <strong>deuxieme</strong> element.</p>",
              "starterCode": "animaux = [\"chat\", \"chien\", \"lapin\"]\n",
              "solution": "animaux = [\"chat\", \"chien\", \"lapin\"]\nprint(animaux[1])",
              "expectedOutput": "chien"
            },
            {
              "prompt": "<p>Creez la liste <code>jours = [\"lundi\", \"mardi\", \"mercredi\"]</code> et affichez le <strong>premier</strong> element.</p>",
              "starterCode": "jours = [\"lundi\", \"mardi\", \"mercredi\"]\n",
              "solution": "jours = [\"lundi\", \"mardi\", \"mercredi\"]\nprint(jours[0])",
              "expectedOutput": "lundi"
            },
            {
              "prompt": "<p>Creez la liste <code>prix = [10, 20, 30, 40]</code> et affichez le <strong>nombre</strong> d'elements de la liste.</p>",
              "starterCode": "prix = [10, 20, 30, 40]\n",
              "solution": "prix = [10, 20, 30, 40]\nprint(len(prix))",
              "expectedOutput": "4"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Avec la liste <code>villes = [\"Paris\", \"Rome\", \"Madrid\"]</code>, affichez chaque element sur sa propre ligne.</p>",
              "starterCode": "villes = [\"Paris\", \"Rome\", \"Madrid\"]\n",
              "solution": "villes = [\"Paris\", \"Rome\", \"Madrid\"]\nfor x in villes:\n    print(x)",
              "expectedOutput": "Paris\nRome\nMadrid"
            },
            {
              "prompt": "<p>Avec la liste <code>couleurs = [\"rouge\", \"vert\", \"bleu\"]</code>, affichez chaque element sur sa propre ligne.</p>",
              "starterCode": "couleurs = [\"rouge\", \"vert\", \"bleu\"]\n",
              "solution": "couleurs = [\"rouge\", \"vert\", \"bleu\"]\nfor x in couleurs:\n    print(x)",
              "expectedOutput": "rouge\nvert\nbleu"
            },
            {
              "prompt": "<p>Avec la liste <code>scores = [7, 8, 9]</code>, affichez chaque element sur sa propre ligne.</p>",
              "starterCode": "scores = [7, 8, 9]\n",
              "solution": "scores = [7, 8, 9]\nfor x in scores:\n    print(x)",
              "expectedOutput": "7\n8\n9"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Creez <code>produit = {\"nom\": \"Stylo\", \"prix\": 2}</code> et affichez son <code>nom</code>.</p>",
              "starterCode": "produit = {\"nom\": \"Stylo\", \"prix\": 2}\n",
              "solution": "produit = {\"nom\": \"Stylo\", \"prix\": 2}\nprint(produit[\"nom\"])",
              "expectedOutput": "Stylo"
            },
            {
              "prompt": "<p>Creez <code>ville = {\"nom\": \"Berlin\", \"pays\": \"Allemagne\"}</code> et affichez son <code>pays</code>.</p>",
              "starterCode": "ville = {\"nom\": \"Berlin\", \"pays\": \"Allemagne\"}\n",
              "solution": "ville = {\"nom\": \"Berlin\", \"pays\": \"Allemagne\"}\nprint(ville[\"pays\"])",
              "expectedOutput": "Allemagne"
            },
            {
              "prompt": "<p>On a <code>stock = {\"pomme\": 5, \"kiwi\": 8, \"poire\": 2}</code>. Affichez exactement : <code>kiwi en stock: 8</code>.</p>",
              "starterCode": "stock = {\"pomme\": 5, \"kiwi\": 8, \"poire\": 2}\n",
              "solution": "stock = {\"pomme\": 5, \"kiwi\": 8, \"poire\": 2}\nprint(f\"kiwi en stock: {stock['kiwi']}\")",
              "expectedOutput": "kiwi en stock: 8"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Avec <code>valeurs = [4, 9, 2, 7]</code>, affichez la <strong>somme</strong> des valeurs.</p>",
              "starterCode": "valeurs = [4, 9, 2, 7]\n",
              "solution": "valeurs = [4, 9, 2, 7]\nprint(sum(valeurs))",
              "expectedOutput": "22"
            },
            {
              "prompt": "<p>Avec <code>valeurs = [4, 9, 2, 7]</code>, affichez la <strong>plus petite</strong> valeur.</p>",
              "starterCode": "valeurs = [4, 9, 2, 7]\n",
              "solution": "valeurs = [4, 9, 2, 7]\nprint(min(valeurs))",
              "expectedOutput": "2"
            },
            {
              "prompt": "<p>Affichez la liste <code>valeurs = [4, 9, 2, 7]</code> <strong>triee</strong> du plus petit au plus grand.</p>",
              "starterCode": "valeurs = [4, 9, 2, 7]\n",
              "solution": "valeurs = [4, 9, 2, 7]\nprint(sorted(valeurs))",
              "expectedOutput": "[2, 4, 7, 9]"
            },
            {
              "prompt": "<p>Avec <code>ages = [8, 15, 20, 11, 17]</code>, comptez et affichez combien d'ages sont strictement superieurs a <code>12</code>.</p>",
              "starterCode": "ages = [8, 15, 20, 11, 17]\ncompteur = 0\n",
              "solution": "ages = [8, 15, 20, 11, 17]\ncompteur = 0\nfor age in ages:\n    if age > 12:\n        compteur += 1\nprint(compteur)",
              "expectedOutput": "3"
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
              "prompt": "<p>Ecrivez une fonction <code>triple(x)</code> qui renvoie <code>x * 3</code>, puis affichez <code>triple(6)</code>.</p>",
              "starterCode": "def triple(x):\n    return \n\nprint(triple(6))",
              "solution": "def triple(x):\n    return x * 3\n\nprint(triple(6))",
              "expectedOutput": "18"
            },
            {
              "prompt": "<p>Ecrivez une fonction <code>difference(a, b)</code> qui renvoie <code>a - b</code>, puis affichez <code>difference(10, 4)</code>.</p>",
              "starterCode": "def difference(a, b):\n    return \n\nprint(difference(10, 4))",
              "solution": "def difference(a, b):\n    return a - b\n\nprint(difference(10, 4))",
              "expectedOutput": "6"
            },
            {
              "prompt": "<p>Ecrivez une fonction <code>est_positif(n)</code> qui renvoie <code>True</code> si <code>n &gt; 0</code>, sinon <code>False</code>. Affichez <code>est_positif(5)</code> puis <code>est_positif(-3)</code>.</p>",
              "starterCode": "def est_positif(n):\n    return \n\nprint(est_positif(5))\nprint(est_positif(-3))",
              "solution": "def est_positif(n):\n    return n > 0\n\nprint(est_positif(5))\nprint(est_positif(-3))",
              "expectedOutput": "True\nFalse"
            },
            {
              "prompt": "<p>Ecrivez une fonction <code>bonjour(nom)</code> qui affiche <code>Hello &lt;nom&gt;</code>, puis appelez <code>bonjour(\"Sam\")</code>.</p>",
              "starterCode": "def bonjour(nom):\n    \n\nbonjour(\"Sam\")",
              "solution": "def bonjour(nom):\n    print(f\"Hello {nom}\")\n\nbonjour(\"Sam\")",
              "expectedOutput": "Hello Sam"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Definissez une classe <code>Chat</code> avec un attribut <code>nom</code> (initialise dans <code>__init__</code>). Creez <code>c = Chat(\"Felix\")</code> et affichez <code>c.nom</code>.</p>",
              "starterCode": "class Chat:\n    def __init__(self, nom):\n        self.nom = \n\nc = Chat(\"Felix\")\nprint(c.nom)",
              "solution": "class Chat:\n    def __init__(self, nom):\n        self.nom = nom\n\nc = Chat(\"Felix\")\nprint(c.nom)",
              "expectedOutput": "Felix"
            },
            {
              "prompt": "<p>Definissez une classe <code>Livre</code> avec deux attributs <code>titre</code> et <code>pages</code>. Creez <code>l = Livre(\"Python\", 200)</code> et affichez exactement : <code>Python 200</code>.</p>",
              "starterCode": "class Livre:\n    def __init__(self, titre, pages):\n        self.titre = \n        self.pages = \n\nl = Livre(\"Python\", 200)\nprint(l.titre, l.pages)",
              "solution": "class Livre:\n    def __init__(self, titre, pages):\n        self.titre = titre\n        self.pages = pages\n\nl = Livre(\"Python\", 200)\nprint(l.titre, l.pages)",
              "expectedOutput": "Python 200"
            },
            {
              "prompt": "<p>Definissez une classe <code>Joueur</code> avec les attributs <code>pseudo</code> et <code>score</code>. Creez <code>j = Joueur(\"Zoe\", 42)</code> et affichez exactement : <code>Zoe a 42 points</code>.</p>",
              "starterCode": "class Joueur:\n    def __init__(self, pseudo, score):\n        self.pseudo = pseudo\n        self.score = score\n\nj = Joueur(\"Zoe\", 42)\n",
              "solution": "class Joueur:\n    def __init__(self, pseudo, score):\n        self.pseudo = pseudo\n        self.score = score\n\nj = Joueur(\"Zoe\", 42)\nprint(f\"{j.pseudo} a {j.score} points\")",
              "expectedOutput": "Zoe a 42 points"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Reprenez la classe <code>Chat</code> (attribut <code>nom</code>) et ajoutez une methode <code>miauler()</code> qui affiche <code>&lt;nom&gt; fait Miaou</code>. Creez <code>c = Chat(\"Felix\")</code> et appelez <code>c.miauler()</code>.</p>",
              "starterCode": "class Chat:\n    def __init__(self, nom):\n        self.nom = nom\n    def miauler(self):\n        \n\nc = Chat(\"Felix\")\nc.miauler()",
              "solution": "class Chat:\n    def __init__(self, nom):\n        self.nom = nom\n    def miauler(self):\n        print(f\"{self.nom} fait Miaou\")\n\nc = Chat(\"Felix\")\nc.miauler()",
              "expectedOutput": "Felix fait Miaou"
            },
            {
              "prompt": "<p>Creez une classe <code>Panier</code> avec un attribut <code>total</code> (initialise a la creation). Ajoutez une methode <code>ajouter(montant)</code> qui augmente le total, puis une methode <code>afficher()</code> qui affiche <code>Total: &lt;total&gt;</code>. Creez <code>p = Panier(20)</code>, ajoutez <code>15</code>, puis appelez <code>afficher()</code>.</p>",
              "starterCode": "class Panier:\n    def __init__(self, total):\n        self.total = total\n    def ajouter(self, montant):\n        \n    def afficher(self):\n        print(f\"Total: {self.total}\")\n\np = Panier(20)\np.ajouter(15)\np.afficher()",
              "solution": "class Panier:\n    def __init__(self, total):\n        self.total = total\n    def ajouter(self, montant):\n        self.total += montant\n    def afficher(self):\n        print(f\"Total: {self.total}\")\n\np = Panier(20)\np.ajouter(15)\np.afficher()",
              "expectedOutput": "Total: 35"
            },
            {
              "prompt": "<p>Definissez une classe <code>Vehicule</code> avec un attribut <code>nom</code> et une methode <code>rouler()</code> qui affiche <code>&lt;nom&gt; roule</code>. Puis une classe <code>Voiture</code> qui <strong>herite</strong> de <code>Vehicule</code> et redefinit <code>rouler()</code> pour afficher <code>&lt;nom&gt; vroum vroum</code>. Creez un <code>Vehicule(\"Engin\")</code> et une <code>Voiture(\"Clio\")</code> et appelez <code>rouler()</code> sur chacun.</p>",
              "starterCode": "class Vehicule:\n    def __init__(self, nom):\n        self.nom = nom\n    def rouler(self):\n        print(f\"{self.nom} roule\")\n\nclass Voiture(Vehicule):\n    def rouler(self):\n        \n\nv = Vehicule(\"Engin\")\nc = Voiture(\"Clio\")\nv.rouler()\nc.rouler()",
              "solution": "class Vehicule:\n    def __init__(self, nom):\n        self.nom = nom\n    def rouler(self):\n        print(f\"{self.nom} roule\")\n\nclass Voiture(Vehicule):\n    def rouler(self):\n        print(f\"{self.nom} vroum vroum\")\n\nv = Vehicule(\"Engin\")\nc = Voiture(\"Clio\")\nv.rouler()\nc.rouler()",
              "expectedOutput": "Engin roule\nClio vroum vroum"
            }
          ]
        }
      ]
    }
  ]
};

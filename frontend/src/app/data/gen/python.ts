export const RAW_PYTHON = {
  "chapters": [
    {
      "title": "Découverte",
      "summary": "Comprendre à quoi sert Python, écrire ses premières lignes et afficher du texte à l'écran.",
      "lessons": [
        {
          "title": "Qu'est-ce que Python ?",
          "summary": "Un premier regard sur le langage : à quoi il sert et pourquoi on l'apprend.",
          "estMinutes": 8,
          "steps": [
            {
              "kind": "prose",
              "title": "Pourquoi Python ?",
              "body": "<p><strong>Python</strong> est un langage de programmation, c'est-à-dire une façon d'écrire des instructions que l'ordinateur va exécuter. On le choisit souvent pour débuter parce que sa syntaxe ressemble à de l'anglais simple.</p><p>On l'utilise dans énormément de domaines :</p><ul><li><strong>Scripts et automatisation</strong> : renommer 1000 fichiers, trier des e-mails, faire des tâches répétitives à votre place.</li><li><strong>Data et science</strong> : analyser des tableaux de chiffres, faire des statistiques, de l'intelligence artificielle.</li><li><strong>Web</strong> : faire fonctionner des sites et des applications côté serveur.</li><li><strong>Jeux et petits programmes</strong> pour apprendre.</li></ul><p>Dans ce cours, vous allez écrire du vrai code Python et le <em>voir s'exécuter</em>.</p>"
            },
            {
              "kind": "prose",
              "title": "Comment Python lit votre code",
              "body": "<p>Python lit votre programme <strong>de haut en bas</strong>, une ligne après l'autre. Chaque ligne est une <em>instruction</em>. Tant qu'il n'y a pas d'erreur, il fait exactement ce que vous lui demandez, dans l'ordre.</p><p>La toute première instruction que l'on apprend est <code>print(...)</code> : elle <strong>affiche</strong> quelque chose à l'écran. C'est notre fenêtre pour voir ce que fait le programme.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Le tout premier programme",
              "code": "# Une ligne qui commence par # est un COMMENTAIRE.\n# Python l'ignore : c'est une note pour les humains.\nprint(\"Bonjour le monde !\")"
            },
            {
              "kind": "exercise",
              "prompt": "<p>À votre tour. Affichez exactement le texte <code>Bonjour le monde !</code></p>",
              "starterCode": "# Écris ton code ici\n",
              "solution": "print(\"Bonjour le monde !\")",
              "expectedOutput": "Bonjour le monde !",
              "hints": [
                "Utilise la fonction <code>print(...)</code>.",
                "Le texte se met entre guillemets : <code>print(\"...\")</code>."
              ],
              "variants": [
                {
                  "prompt": "<p>À votre tour. Affichez exactement le texte <code>Bonjour le monde !</code></p>",
                  "starterCode": "# Écris ton code ici\n",
                  "expectedOutput": "Bonjour le monde !",
                  "solution": "print(\"Bonjour le monde !\")"
                },
                {
                  "prompt": "<p>À votre tour. Affichez exactement le texte <code>pomme</code></p>",
                  "expectedOutput": "pomme",
                  "solution": "print(\"pomme\")"
                },
                {
                  "prompt": "<p>À votre tour. Affichez exactement le texte <code>chat</code></p>",
                  "expectedOutput": "chat",
                  "solution": "print(\"chat\")"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Affichez votre prénom préféré, par exemple <code>Ada</code> (vous pouvez mettre le texte de votre choix, mais respectez la sortie attendue).</p>",
              "starterCode": "",
              "solution": "print(\"Ada\")",
              "expectedOutput": "Ada",
              "hints": [
                "Mets le texte entre guillemets à l'intérieur des parenthèses."
              ],
              "variants": [
                {
                  "prompt": "<p>Affichez votre prénom préféré, par exemple <code>Ada</code> (vous pouvez mettre le texte de votre choix, mais respectez la sortie attendue).</p>",
                  "starterCode": "",
                  "expectedOutput": "Ada",
                  "solution": "print(\"Ada\")"
                },
                {
                  "prompt": "<p>Affichez votre prénom préféré, par exemple <code>pomme</code> (vous pouvez mettre le texte de votre choix, mais respectez la sortie attendue).</p>",
                  "expectedOutput": "pomme",
                  "solution": "print(\"pomme\")"
                },
                {
                  "prompt": "<p>Affichez votre prénom préféré, par exemple <code>chat</code> (vous pouvez mettre le texte de votre choix, mais respectez la sortie attendue).</p>",
                  "expectedOutput": "chat",
                  "solution": "print(\"chat\")"
                }
              ]
            }
          ]
        },
        {
          "title": "Afficher et commenter",
          "summary": "Maîtriser print() sur plusieurs lignes et annoter son code avec des commentaires.",
          "estMinutes": 9,
          "steps": [
            {
              "kind": "prose",
              "title": "Plusieurs print, plusieurs lignes",
              "body": "<p>Chaque appel à <code>print(...)</code> écrit son texte puis <strong>passe à la ligne suivante</strong>. Donc deux <code>print</code> produisent deux lignes à l'écran.</p><p>C'est ainsi que l'on construit un affichage : une instruction par information à montrer.</p>"
            },
            {
              "kind": "prose",
              "title": "Les commentaires, pour s'y retrouver",
              "body": "<p>Un <strong>commentaire</strong> commence par <code>#</code>. Tout ce qui suit sur la ligne est <em>ignoré</em> par Python. Les commentaires servent à expliquer le code à un humain (vous, plus tard, ou un collègue).</p><p>Bien commenter, c'est écrire du code que l'on comprend même des mois après.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Exemple commenté",
              "code": "# On affiche deux informations, une par ligne :\nprint(\"Python\")   # première ligne\nprint(\"c'est parti\")  # deuxième ligne"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Affichez ces deux lignes, dans cet ordre :</p><ol><li><code>Python</code></li><li><code>c'est parti</code></li></ol>",
              "starterCode": "",
              "solution": "print(\"Python\")\nprint(\"c'est parti\")",
              "expectedOutput": "Python\nc'est parti",
              "hints": [
                "Il faut deux appels à <code>print(...)</code>.",
                "Pour afficher une apostrophe, mets le texte entre guillemets doubles : <code>\"c'est parti\"</code>."
              ],
              "variants": [
                {
                  "prompt": "<p>Affichez ces deux lignes, dans cet ordre :</p><ol><li><code>Python</code></li><li><code>c'est parti</code></li></ol>",
                  "starterCode": "",
                  "expectedOutput": "Python\nc'est parti",
                  "solution": "print(\"Python\")\nprint(\"c'est parti\")"
                },
                {
                  "prompt": "<p>Affichez ces deux lignes, dans cet ordre :</p><ol><li><code>pomme</code></li><li><code>c'est parti</code></li></ol>",
                  "expectedOutput": "pomme\nc'est parti",
                  "solution": "print(\"pomme\")\nprint(\"c'est parti\")"
                },
                {
                  "prompt": "<p>Affichez ces deux lignes, dans cet ordre :</p><ol><li><code>chat</code></li><li><code>c'est parti</code></li></ol>",
                  "expectedOutput": "chat\nc'est parti",
                  "solution": "print(\"chat\")\nprint(\"c'est parti\")"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Affichez les trois lignes suivantes :</p><ol><li><code>Ligne 1</code></li><li><code>Ligne 2</code></li><li><code>Ligne 3</code></li></ol>",
              "starterCode": "",
              "solution": "print(\"Ligne 1\")\nprint(\"Ligne 2\")\nprint(\"Ligne 3\")",
              "expectedOutput": "Ligne 1\nLigne 2\nLigne 3",
              "hints": [
                "Trois <code>print(...)</code>, un par ligne à afficher."
              ],
              "variants": [
                {
                  "prompt": "<p>Affichez les trois lignes suivantes :</p><ol><li><code>Ligne 1</code></li><li><code>Ligne 2</code></li><li><code>Ligne 3</code></li></ol>",
                  "starterCode": "",
                  "expectedOutput": "Ligne 1\nLigne 2\nLigne 3",
                  "solution": "print(\"Ligne 1\")\nprint(\"Ligne 2\")\nprint(\"Ligne 3\")"
                },
                {
                  "prompt": "<p>Affichez les trois lignes suivantes :</p><ol><li><code>pomme</code></li><li><code>Ligne 2</code></li><li><code>Ligne 3</code></li></ol>",
                  "expectedOutput": "pomme\nLigne 2\nLigne 3",
                  "solution": "print(\"pomme\")\nprint(\"Ligne 2\")\nprint(\"Ligne 3\")"
                },
                {
                  "prompt": "<p>Affichez les trois lignes suivantes :</p><ol><li><code>chat</code></li><li><code>Ligne 2</code></li><li><code>Ligne 3</code></li></ol>",
                  "expectedOutput": "chat\nLigne 2\nLigne 3",
                  "solution": "print(\"chat\")\nprint(\"Ligne 2\")\nprint(\"Ligne 3\")"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Le code ci-dessous contient un commentaire. Ajoutez une instruction qui affiche <code>Bonjour</code>. Le commentaire ne doit rien afficher.</p>",
              "starterCode": "# Ce commentaire ne s'affiche pas\n",
              "solution": "# Ce commentaire ne s'affiche pas\nprint(\"Bonjour\")",
              "expectedOutput": "Bonjour",
              "hints": [
                "Le <code>#</code> est ignoré par Python ; ajoute un <code>print(...)</code> en dessous."
              ],
              "variants": [
                {
                  "prompt": "<p>Le code ci-dessous contient un commentaire. Ajoutez une instruction qui affiche <code>Bonjour</code>. Le commentaire ne doit rien afficher.</p>",
                  "starterCode": "# Ce commentaire ne s'affiche pas\n",
                  "expectedOutput": "Bonjour",
                  "solution": "# Ce commentaire ne s'affiche pas\nprint(\"Bonjour\")"
                },
                {
                  "prompt": "<p>Le code ci-dessous contient un commentaire. Ajoutez une instruction qui affiche <code>Salut</code>. Le commentaire ne doit rien afficher.</p>",
                  "expectedOutput": "Salut",
                  "solution": "# Ce commentaire ne s'affiche pas\nprint(\"Salut\")"
                },
                {
                  "prompt": "<p>Le code ci-dessous contient un commentaire. Ajoutez une instruction qui affiche <code>Coucou</code>. Le commentaire ne doit rien afficher.</p>",
                  "expectedOutput": "Coucou",
                  "solution": "# Ce commentaire ne s'affiche pas\nprint(\"Coucou\")"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "title": "Bases",
      "summary": "Stocker des données dans des variables, distinguer les types et assembler du texte.",
      "lessons": [
        {
          "title": "Variables et types",
          "summary": "Donner un nom à une valeur et comprendre int, float, str et bool.",
          "estMinutes": 11,
          "steps": [
            {
              "kind": "prose",
              "title": "Une variable, c'est une étiquette",
              "body": "<p>Une <strong>variable</strong> est un nom auquel on associe une valeur, pour la réutiliser plus tard. On l'écrit avec le signe <code>=</code> (qui se lit « reçoit ») :</p><ol><li><code>age</code> — le nom que vous choisissez.</li><li><code>=</code> — associe la valeur de droite au nom de gauche.</li><li><code>17</code> — la valeur stockée.</li></ol><p>Ensuite, écrire <code>age</code> dans votre code, c'est comme écrire <code>17</code>.</p>"
            },
            {
              "kind": "prose",
              "title": "Chaque valeur a un type",
              "body": "<p>Python distingue plusieurs <strong>types</strong> de valeurs :</p><ul><li><code>int</code> : un nombre entier, comme <code>17</code>.</li><li><code>float</code> : un nombre à virgule, comme <code>3.14</code>.</li><li><code>str</code> : du texte (entre guillemets), comme <code>\"Ada\"</code>.</li><li><code>bool</code> : vrai ou faux, <code>True</code> ou <code>False</code>.</li></ul><p>La fonction <code>type(x)</code> permet de connaître le type d'une valeur.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Exemple",
              "code": "age = 17\nprenom = \"Camille\"\nprint(prenom)\nprint(type(age))"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Créez une variable <code>ville</code> contenant le texte <code>Noumea</code>, puis affichez-la.</p>",
              "starterCode": "ville = \nprint(ville)",
              "solution": "ville = \"Noumea\"\nprint(ville)",
              "expectedOutput": "Noumea",
              "hints": [
                "Le texte va entre guillemets : <code>ville = \"Noumea\"</code>.",
                "Affiche ensuite la variable avec <code>print(ville)</code>."
              ],
              "variants": [
                {
                  "prompt": "<p>Créez une variable <code>ville</code> contenant le texte <code>Noumea</code>, puis affichez-la.</p>",
                  "starterCode": "ville = \nprint(ville)",
                  "expectedOutput": "Noumea",
                  "solution": "ville = \"Noumea\"\nprint(ville)"
                },
                {
                  "prompt": "<p>Créez une variable <code>ville</code> contenant le texte <code>Paita</code>, puis affichez-la.</p>",
                  "expectedOutput": "Paita",
                  "solution": "ville = \"Paita\"\nprint(ville)"
                },
                {
                  "prompt": "<p>Créez une variable <code>ville</code> contenant le texte <code>Dumbea</code>, puis affichez-la.</p>",
                  "expectedOutput": "Dumbea",
                  "solution": "ville = \"Dumbea\"\nprint(ville)"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Créez une variable <code>age</code> valant <code>20</code>, puis affichez sa valeur.</p>",
              "starterCode": "age = \n",
              "solution": "age = 20\nprint(age)",
              "expectedOutput": "20",
              "hints": [
                "Un nombre entier s'écrit sans guillemets : <code>age = 20</code>."
              ],
              "variants": [
                {
                  "prompt": "<p>Créez une variable <code>age</code> valant <code>20</code>, puis affichez sa valeur.</p>",
                  "starterCode": "age = \n",
                  "expectedOutput": "20",
                  "solution": "age = 20\nprint(age)"
                },
                {
                  "prompt": "<p>Créez une variable <code>age</code> valant <code>21</code>, puis affichez sa valeur.</p>",
                  "expectedOutput": "21",
                  "solution": "age = 21\nprint(age)"
                },
                {
                  "prompt": "<p>Créez une variable <code>age</code> valant <code>22</code>, puis affichez sa valeur.</p>",
                  "expectedOutput": "22",
                  "solution": "age = 22\nprint(age)"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Affichez le <strong>type</strong> de la valeur <code>3.14</code>.</p>",
              "starterCode": "",
              "solution": "print(type(3.14))",
              "expectedOutput": "<class 'float'>",
              "hints": [
                "Utilise <code>type(3.14)</code> à l'intérieur de <code>print(...)</code>.",
                "Un nombre à virgule est de type <code>float</code>."
              ]
            }
          ]
        },
        {
          "title": "Nombres et calculs",
          "summary": "Faire des opérations arithmétiques : + - * / // et le modulo %.",
          "estMinutes": 11,
          "steps": [
            {
              "kind": "prose",
              "title": "Python est une calculatrice",
              "body": "<p>Python calcule comme une calculatrice. Voici les opérateurs, du plus simple au plus subtil :</p><ul><li><code>+</code> addition, <code>-</code> soustraction, <code>*</code> multiplication ;</li><li><code>/</code> division — donne toujours un décimal (<code>10 / 4</code> vaut <code>2.5</code>) ;</li><li><code>//</code> division <strong>entière</strong> (<code>10 // 4</code> vaut <code>2</code>) ;</li><li><code>%</code> le <strong>reste</strong> de la division, dit « modulo » (<code>10 % 4</code> vaut <code>2</code>).</li></ul><p>Astuce : <code>%</code> sert souvent à savoir si un nombre est pair : <code>n % 2 == 0</code> est vrai pour les nombres pairs.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Les opérateurs en action",
              "code": "print(10 + 3)\nprint(10 / 3)\nprint(10 // 3)\nprint(10 % 3)"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Affichez le résultat de <code>7 + 5</code>.</p>",
              "starterCode": "",
              "solution": "print(7 + 5)",
              "expectedOutput": "12",
              "hints": [
                "Mets le calcul directement dans <code>print(...)</code>."
              ],
              "variants": [
                {
                  "prompt": "<p>Affichez le résultat de <code>7 + 5</code>.</p>",
                  "starterCode": "",
                  "expectedOutput": "12",
                  "solution": "print(7 + 5)"
                },
                {
                  "prompt": "<p>Affichez le résultat de <code>8 + 5</code>.</p>",
                  "expectedOutput": "13",
                  "solution": "print(8 + 5)"
                },
                {
                  "prompt": "<p>Affichez le résultat de <code>9 + 5</code>.</p>",
                  "expectedOutput": "14",
                  "solution": "print(9 + 5)"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Affichez le produit de <code>6</code> par <code>7</code>.</p>",
              "starterCode": "",
              "solution": "print(6 * 7)",
              "expectedOutput": "42",
              "hints": [
                "La multiplication s'écrit avec <code>*</code>."
              ],
              "variants": [
                {
                  "prompt": "<p>Affichez le produit de <code>6</code> par <code>7</code>.</p>",
                  "starterCode": "",
                  "expectedOutput": "42",
                  "solution": "print(6 * 7)"
                },
                {
                  "prompt": "<p>Affichez le produit de <code>7</code> par <code>7</code>.</p>",
                  "expectedOutput": "49",
                  "solution": "print(7 * 7)"
                },
                {
                  "prompt": "<p>Affichez le produit de <code>8</code> par <code>7</code>.</p>",
                  "expectedOutput": "56",
                  "solution": "print(8 * 7)"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Affichez le <strong>reste</strong> de la division de <code>17</code> par <code>5</code>.</p>",
              "starterCode": "",
              "solution": "print(17 % 5)",
              "expectedOutput": "2",
              "hints": [
                "L'opérateur de reste (modulo) est <code>%</code>."
              ],
              "variants": [
                {
                  "prompt": "<p>Affichez le <strong>reste</strong> de la division de <code>17</code> par <code>5</code>.</p>",
                  "starterCode": "",
                  "expectedOutput": "2",
                  "solution": "print(17 % 5)"
                },
                {
                  "prompt": "<p>Affichez le <strong>reste</strong> de la division de <code>18</code> par <code>5</code>.</p>",
                  "expectedOutput": "3",
                  "solution": "print(18 % 5)"
                },
                {
                  "prompt": "<p>Affichez le <strong>reste</strong> de la division de <code>19</code> par <code>5</code>.</p>",
                  "expectedOutput": "4",
                  "solution": "print(19 % 5)"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>On achète <code>3</code> articles à <code>4</code> euros chacun. Stockez le prix unitaire dans <code>prix</code>, la quantité dans <code>quantite</code>, puis affichez le total.</p>",
              "starterCode": "prix = 4\nquantite = 3\n",
              "solution": "prix = 4\nquantite = 3\nprint(prix * quantite)",
              "expectedOutput": "12",
              "hints": [
                "Le total est <code>prix * quantite</code>."
              ],
              "variants": [
                {
                  "prompt": "<p>On achète <code>3</code> articles à <code>4</code> euros chacun. Stockez le prix unitaire dans <code>prix</code>, la quantité dans <code>quantite</code>, puis affichez le total.</p>",
                  "starterCode": "prix = 4\nquantite = 3\n",
                  "expectedOutput": "12",
                  "solution": "prix = 4\nquantite = 3\nprint(prix * quantite)"
                },
                {
                  "prompt": "<p>On achète <code>3</code> articles à <code>5</code> euros chacun. Stockez le prix unitaire dans <code>prix</code>, la quantité dans <code>quantite</code>, puis affichez le total.</p>",
                  "expectedOutput": "15",
                  "solution": "prix = 5\nquantite = 3\nprint(prix * quantite)"
                },
                {
                  "prompt": "<p>On achète <code>3</code> articles à <code>6</code> euros chacun. Stockez le prix unitaire dans <code>prix</code>, la quantité dans <code>quantite</code>, puis affichez le total.</p>",
                  "expectedOutput": "18",
                  "solution": "prix = 6\nquantite = 3\nprint(prix * quantite)"
                }
              ]
            }
          ]
        },
        {
          "title": "Chaînes de caractères et f-strings",
          "summary": "Assembler du texte, connaître sa longueur et y insérer des variables.",
          "estMinutes": 12,
          "steps": [
            {
              "kind": "prose",
              "title": "Travailler le texte",
              "body": "<p>Une <strong>chaîne de caractères</strong> (type <code>str</code>) est du texte entre guillemets. Deux outils reviennent tout le temps :</p><ol><li><code>len(\"python\")</code> donne sa <strong>longueur</strong> — ici <code>6</code>.</li><li>l'opérateur <code>+</code> <strong>colle</strong> deux chaînes : <code>\"Bon\" + \"jour\"</code> donne <code>Bonjour</code>.</li></ol>"
            },
            {
              "kind": "prose",
              "title": "Les f-strings",
              "body": "<p>Les <strong>f-strings</strong> permettent d'insérer une variable directement dans du texte. Avec <code>nom = \"Ada\"</code>, écrire <code>f\"Bonjour {nom}\"</code> produit <code>Bonjour Ada</code>.</p><p>Deux règles : un <code>f</code> juste avant le guillemet ouvrant, et la variable entre <code>{ }</code>. C'est la manière la plus propre de mélanger texte et valeurs.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Exemple",
              "code": "nom = \"Ada\"\nprint(f\"Bonjour {nom}\")\nprint(len(\"python\"))"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Affichez le nombre de caractères du mot <code>python</code>.</p>",
              "starterCode": "",
              "solution": "print(len(\"python\"))",
              "expectedOutput": "6",
              "hints": [
                "Utilise <code>len(\"python\")</code> dans un <code>print(...)</code>."
              ],
              "variants": [
                {
                  "prompt": "<p>Affichez le nombre de caractères du mot <code>python</code>.</p>",
                  "starterCode": "",
                  "expectedOutput": "6",
                  "solution": "print(len(\"python\"))"
                },
                {
                  "prompt": "<p>Affichez le nombre de caractères du mot <code>pomme</code>.</p>",
                  "expectedOutput": "5",
                  "solution": "print(len(\"pomme\"))"
                },
                {
                  "prompt": "<p>Affichez le nombre de caractères du mot <code>chat</code>.</p>",
                  "expectedOutput": "4",
                  "solution": "print(len(\"chat\"))"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Créez <code>nom = \"Ada\"</code>, puis affichez <code>Bonjour Ada</code> à l'aide d'une f-string.</p>",
              "starterCode": "nom = \"Ada\"\n",
              "solution": "nom = \"Ada\"\nprint(f\"Bonjour {nom}\")",
              "expectedOutput": "Bonjour Ada",
              "hints": [
                "N'oublie pas le <code>f</code> avant le guillemet.",
                "La variable se place entre accolades : <code>f\"Bonjour {nom}\"</code>."
              ],
              "variants": [
                {
                  "prompt": "<p>Créez <code>nom = \"Ada\"</code>, puis affichez <code>Bonjour Ada</code> à l'aide d'une f-string.</p>",
                  "starterCode": "nom = \"Ada\"\n",
                  "expectedOutput": "Bonjour Ada",
                  "solution": "nom = \"Ada\"\nprint(f\"Bonjour {nom}\")"
                },
                {
                  "prompt": "<p>Créez <code>nom = \"pomme\"</code>, puis affichez <code>Bonjour pomme</code> à l'aide d'une f-string.</p>",
                  "expectedOutput": "Bonjour pomme",
                  "solution": "nom = \"pomme\"\nprint(f\"Bonjour {nom}\")"
                },
                {
                  "prompt": "<p>Créez <code>nom = \"chat\"</code>, puis affichez <code>Bonjour chat</code> à l'aide d'une f-string.</p>",
                  "expectedOutput": "Bonjour chat",
                  "solution": "nom = \"chat\"\nprint(f\"Bonjour {nom}\")"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>On a <code>prenom = \"Lea\"</code> et <code>age = 16</code>. Affichez exactement : <code>Lea a 16 ans</code>.</p>",
              "starterCode": "prenom = \"Lea\"\nage = 16\n",
              "solution": "prenom = \"Lea\"\nage = 16\nprint(f\"{prenom} a {age} ans\")",
              "expectedOutput": "Lea a 16 ans",
              "hints": [
                "Tu peux mettre plusieurs variables dans une même f-string.",
                "<code>f\"{prenom} a {age} ans\"</code>."
              ],
              "variants": [
                {
                  "prompt": "<p>On a <code>prenom = \"Lea\"</code> et <code>age = 16</code>. Affichez exactement : <code>Lea a 16 ans</code>.</p>",
                  "starterCode": "prenom = \"Lea\"\nage = 16\n",
                  "expectedOutput": "Lea a 16 ans",
                  "solution": "prenom = \"Lea\"\nage = 16\nprint(f\"{prenom} a {age} ans\")"
                },
                {
                  "prompt": "<p>On a <code>prenom = \"Tom\"</code> et <code>age = 16</code>. Affichez exactement : <code>Tom a 16 ans</code>.</p>",
                  "expectedOutput": "Tom a 16 ans",
                  "solution": "prenom = \"Tom\"\nage = 16\nprint(f\"{prenom} a {age} ans\")"
                },
                {
                  "prompt": "<p>On a <code>prenom = \"Sara\"</code> et <code>age = 16</code>. Affichez exactement : <code>Sara a 16 ans</code>.</p>",
                  "expectedOutput": "Sara a 16 ans",
                  "solution": "prenom = \"Sara\"\nage = 16\nprint(f\"{prenom} a {age} ans\")"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "title": "Logique & boucles",
      "summary": "Prendre des décisions avec des conditions et répéter des actions avec des boucles.",
      "lessons": [
        {
          "title": "Conditions if / elif / else",
          "summary": "Exécuter du code seulement quand un test est vrai.",
          "estMinutes": 13,
          "steps": [
            {
              "kind": "prose",
              "title": "Si... sinon...",
              "body": "<p>Une <strong>condition</strong> exécute du code <em>seulement si</em> un test est vrai. La structure est :</p><ol><li><code>if test:</code> — si le test est vrai, on fait le bloc en dessous ;</li><li><code>elif autre_test:</code> — sinon, si cet autre test est vrai (facultatif, on peut en mettre plusieurs) ;</li><li><code>else:</code> — dans tous les autres cas (facultatif).</li></ol><p>Très important : le code à l'intérieur d'un <code>if</code> est <strong>indenté</strong> de 4 espaces. C'est cette indentation qui dit à Python ce qui appartient au bloc.</p>"
            },
            {
              "kind": "prose",
              "title": "Les comparaisons",
              "body": "<p>Pour écrire un test, on compare des valeurs avec :</p><ul><li><code>==</code> égal, <code>!=</code> différent ;</li><li><code>&lt;</code> inférieur, <code>&gt;</code> supérieur ;</li><li><code>&lt;=</code> inférieur ou égal, <code>&gt;=</code> supérieur ou égal.</li></ul><p>Le résultat d'une comparaison est un booléen : <code>True</code> ou <code>False</code>. Attention à ne pas confondre <code>=</code> (affecter une variable) et <code>==</code> (comparer).</p>"
            },
            {
              "kind": "code-sample",
              "title": "Reçu ou recalé",
              "code": "note = 14\nif note >= 10:\n    print(\"Recu\")\nelse:\n    print(\"Recale\")"
            },
            {
              "kind": "exercise",
              "prompt": "<p>On a <code>note = 12</code>. Affichez <code>Recu</code> si <code>note &gt;= 10</code>, sinon <code>Recale</code>.</p>",
              "starterCode": "note = 12\n",
              "solution": "note = 12\nif note >= 10:\n    print(\"Recu\")\nelse:\n    print(\"Recale\")",
              "expectedOutput": "Recu",
              "hints": [
                "N'oublie pas les deux-points après le test.",
                "Indente le <code>print</code> de 4 espaces."
              ],
              "variants": [
                {
                  "prompt": "<p>On a <code>note = 12</code>. Affichez <code>Recu</code> si <code>note &gt;= 10</code>, sinon <code>Recale</code>.</p>",
                  "starterCode": "note = 12\n",
                  "expectedOutput": "Recu",
                  "solution": "note = 12\nif note >= 10:\n    print(\"Recu\")\nelse:\n    print(\"Recale\")"
                },
                {
                  "prompt": "<p>On a <code>note = 12</code>. Affichez <code>pomme</code> si <code>note &gt;= 10</code>, sinon <code>Recale</code>.</p>",
                  "expectedOutput": "pomme",
                  "solution": "note = 12\nif note >= 10:\n    print(\"pomme\")\nelse:\n    print(\"Recale\")"
                },
                {
                  "prompt": "<p>On a <code>note = 12</code>. Affichez <code>chat</code> si <code>note &gt;= 10</code>, sinon <code>Recale</code>.</p>",
                  "expectedOutput": "chat",
                  "solution": "note = 12\nif note >= 10:\n    print(\"chat\")\nelse:\n    print(\"Recale\")"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>On a <code>age = 20</code>. Affichez <code>Entree autorisee</code> si <code>age &gt;= 18</code>, sinon <code>Acces refuse</code>.</p>",
              "starterCode": "age = 20\n",
              "solution": "age = 20\nif age >= 18:\n    print(\"Entree autorisee\")\nelse:\n    print(\"Acces refuse\")",
              "expectedOutput": "Entree autorisee",
              "hints": [
                "Même structure que l'exercice précédent : <code>if age &gt;= 18:</code> ... <code>else:</code> ..."
              ],
              "variants": [
                {
                  "prompt": "<p>On a <code>age = 20</code>. Affichez <code>Entree autorisee</code> si <code>age &gt;= 18</code>, sinon <code>Acces refuse</code>.</p>",
                  "starterCode": "age = 20\n",
                  "expectedOutput": "Entree autorisee",
                  "solution": "age = 20\nif age >= 18:\n    print(\"Entree autorisee\")\nelse:\n    print(\"Acces refuse\")"
                },
                {
                  "prompt": "<p>On a <code>age = 20</code>. Affichez <code>pomme</code> si <code>age &gt;= 18</code>, sinon <code>Acces refuse</code>.</p>",
                  "expectedOutput": "pomme",
                  "solution": "age = 20\nif age >= 18:\n    print(\"pomme\")\nelse:\n    print(\"Acces refuse\")"
                },
                {
                  "prompt": "<p>On a <code>age = 20</code>. Affichez <code>chat</code> si <code>age &gt;= 18</code>, sinon <code>Acces refuse</code>.</p>",
                  "expectedOutput": "chat",
                  "solution": "age = 20\nif age >= 18:\n    print(\"chat\")\nelse:\n    print(\"Acces refuse\")"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>On a <code>note = 7</code>. Affichez <code>Bien</code> si <code>note &gt;= 14</code>, <code>Passable</code> si <code>note &gt;= 10</code>, sinon <code>Insuffisant</code>.</p>",
              "starterCode": "note = 7\n",
              "solution": "note = 7\nif note >= 14:\n    print(\"Bien\")\nelif note >= 10:\n    print(\"Passable\")\nelse:\n    print(\"Insuffisant\")",
              "expectedOutput": "Insuffisant",
              "hints": [
                "Utilise <code>elif</code> pour le cas du milieu.",
                "Python teste les conditions dans l'ordre, de haut en bas."
              ],
              "variants": [
                {
                  "prompt": "<p>On a <code>note = 7</code>. Affichez <code>Bien</code> si <code>note &gt;= 14</code>, <code>Passable</code> si <code>note &gt;= 10</code>, sinon <code>Insuffisant</code>.</p>",
                  "starterCode": "note = 7\n",
                  "expectedOutput": "Insuffisant",
                  "solution": "note = 7\nif note >= 14:\n    print(\"Bien\")\nelif note >= 10:\n    print(\"Passable\")\nelse:\n    print(\"Insuffisant\")"
                },
                {
                  "prompt": "<p>On a <code>note = 7</code>. Affichez <code>Bien</code> si <code>note &gt;= 14</code>, <code>Passable</code> si <code>note &gt;= 10</code>, sinon <code>pomme</code>.</p>",
                  "expectedOutput": "pomme",
                  "solution": "note = 7\nif note >= 14:\n    print(\"Bien\")\nelif note >= 10:\n    print(\"Passable\")\nelse:\n    print(\"pomme\")"
                },
                {
                  "prompt": "<p>On a <code>note = 7</code>. Affichez <code>Bien</code> si <code>note &gt;= 14</code>, <code>Passable</code> si <code>note &gt;= 10</code>, sinon <code>chat</code>.</p>",
                  "expectedOutput": "chat",
                  "solution": "note = 7\nif note >= 14:\n    print(\"Bien\")\nelif note >= 10:\n    print(\"Passable\")\nelse:\n    print(\"chat\")"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>On a <code>n = 8</code>. Affichez <code>Pair</code> si le nombre est pair, sinon <code>Impair</code>.</p>",
              "starterCode": "n = 8\n",
              "solution": "n = 8\nif n % 2 == 0:\n    print(\"Pair\")\nelse:\n    print(\"Impair\")",
              "expectedOutput": "Pair",
              "hints": [
                "Un nombre est pair si <code>n % 2 == 0</code>."
              ],
              "variants": [
                {
                  "prompt": "<p>On a <code>n = 8</code>. Affichez <code>Pair</code> si le nombre est pair, sinon <code>Impair</code>.</p>",
                  "starterCode": "n = 8\n",
                  "expectedOutput": "Pair",
                  "solution": "n = 8\nif n % 2 == 0:\n    print(\"Pair\")\nelse:\n    print(\"Impair\")"
                },
                {
                  "prompt": "<p>On a <code>n = 8</code>. Affichez <code>pomme</code> si le nombre est pair, sinon <code>Impair</code>.</p>",
                  "expectedOutput": "pomme",
                  "solution": "n = 8\nif n % 2 == 0:\n    print(\"pomme\")\nelse:\n    print(\"Impair\")"
                },
                {
                  "prompt": "<p>On a <code>n = 8</code>. Affichez <code>chat</code> si le nombre est pair, sinon <code>Impair</code>.</p>",
                  "expectedOutput": "chat",
                  "solution": "n = 8\nif n % 2 == 0:\n    print(\"chat\")\nelse:\n    print(\"Impair\")"
                }
              ]
            }
          ]
        },
        {
          "title": "Boucle for et range",
          "summary": "Répéter une action un nombre de fois connu, sans copier-coller.",
          "estMinutes": 13,
          "steps": [
            {
              "kind": "prose",
              "title": "Répéter sans se répéter",
              "body": "<p>La boucle <code>for</code> répète un bloc de code pour chaque élément d'une séquence. Très souvent on l'utilise avec <code>range(...)</code> qui produit une suite de nombres :</p><ul><li><code>range(5)</code> produit <code>0, 1, 2, 3, 4</code> (5 nombres à partir de 0) ;</li><li><code>range(1, 6)</code> produit <code>1, 2, 3, 4, 5</code> — la borne de fin est <strong>exclue</strong>.</li></ul><p>Comme pour le <code>if</code>, le corps de la boucle est <strong>indenté</strong>.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Compter de 1 à 3",
              "code": "for i in range(1, 4):\n    print(i)"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Affichez les nombres de <code>1</code> à <code>5</code>, un par ligne.</p>",
              "starterCode": "",
              "solution": "for i in range(1, 6):\n    print(i)",
              "expectedOutput": "1\n2\n3\n4\n5",
              "hints": [
                "<code>range(1, 6)</code> s'arrête à 5.",
                "Affiche <code>i</code> dans la boucle."
              ],
              "variants": [
                {
                  "prompt": "<p>Affichez les nombres de <code>1</code> à <code>5</code>, un par ligne.</p>",
                  "starterCode": "",
                  "expectedOutput": "1\n2\n3\n4\n5",
                  "solution": "for i in range(1, 6):\n    print(i)"
                },
                {
                  "prompt": "<p>Affichez les nombres de <code>2</code> à <code>5</code>, un par ligne.</p>",
                  "expectedOutput": "2\n3\n4\n5",
                  "solution": "for i in range(2, 6):\n    print(i)"
                },
                {
                  "prompt": "<p>Affichez les nombres de <code>3</code> à <code>5</code>, un par ligne.</p>",
                  "expectedOutput": "3\n4\n5",
                  "solution": "for i in range(3, 6):\n    print(i)"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Affichez <code>Bonjour</code> exactement <code>3</code> fois (une fois par ligne).</p>",
              "starterCode": "",
              "solution": "for i in range(3):\n    print(\"Bonjour\")",
              "expectedOutput": "Bonjour\nBonjour\nBonjour",
              "hints": [
                "<code>range(3)</code> répète 3 fois.",
                "Affiche toujours le même texte."
              ],
              "variants": [
                {
                  "prompt": "<p>Affichez <code>Bonjour</code> exactement <code>3</code> fois (une fois par ligne).</p>",
                  "starterCode": "",
                  "expectedOutput": "Bonjour\nBonjour\nBonjour",
                  "solution": "for i in range(3):\n    print(\"Bonjour\")"
                },
                {
                  "prompt": "<p>Affichez <code>Salut</code> exactement <code>3</code> fois (une fois par ligne).</p>",
                  "expectedOutput": "Salut\nSalut\nSalut",
                  "solution": "for i in range(3):\n    print(\"Salut\")"
                },
                {
                  "prompt": "<p>Affichez <code>Coucou</code> exactement <code>3</code> fois (une fois par ligne).</p>",
                  "expectedOutput": "Coucou\nCoucou\nCoucou",
                  "solution": "for i in range(3):\n    print(\"Coucou\")"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Calculez et affichez la <strong>somme</strong> des nombres de <code>1</code> à <code>10</code>.</p>",
              "starterCode": "total = 0\n",
              "solution": "total = 0\nfor i in range(1, 11):\n    total += i\nprint(total)",
              "expectedOutput": "55",
              "hints": [
                "Pars de <code>total = 0</code>.",
                "Ajoute chaque <code>i</code> avec <code>total += i</code>, puis affiche <code>total</code> après la boucle."
              ],
              "variants": [
                {
                  "prompt": "<p>Calculez et affichez la <strong>somme</strong> des nombres de <code>1</code> à <code>10</code>.</p>",
                  "starterCode": "total = 0\n",
                  "expectedOutput": "55",
                  "solution": "total = 0\nfor i in range(1, 11):\n    total += i\nprint(total)"
                },
                {
                  "prompt": "<p>Calculez et affichez la <strong>somme</strong> des nombres de <code>1</code> à <code>10</code>.</p>",
                  "expectedOutput": "56",
                  "solution": "total = 1\nfor i in range(1, 11):\n    total += i\nprint(total)"
                },
                {
                  "prompt": "<p>Calculez et affichez la <strong>somme</strong> des nombres de <code>1</code> à <code>10</code>.</p>",
                  "expectedOutput": "57",
                  "solution": "total = 2\nfor i in range(1, 11):\n    total += i\nprint(total)"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Affichez la table de multiplication de <code>3</code>, de <code>3 x 1</code> à <code>3 x 5</code>, sous la forme <code>3 x 1 = 3</code> (une ligne par produit).</p>",
              "starterCode": "",
              "solution": "for i in range(1, 6):\n    print(f\"3 x {i} = {3 * i}\")",
              "expectedOutput": "3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15",
              "hints": [
                "Utilise une f-string : <code>f\"3 x {i} = {3 * i}\"</code>.",
                "<code>range(1, 6)</code> donne 1 à 5."
              ],
              "variants": [
                {
                  "prompt": "<p>Affichez la table de multiplication de <code>3</code>, de <code>3 x 1</code> à <code>3 x 5</code>, sous la forme <code>3 x 1 = 3</code> (une ligne par produit).</p>",
                  "starterCode": "",
                  "expectedOutput": "3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15",
                  "solution": "for i in range(1, 6):\n    print(f\"3 x {i} = {3 * i}\")"
                },
                {
                  "prompt": "<p>Affichez la table de multiplication de <code>3</code>, de <code>3 x 2</code> à <code>3 x 5</code>, sous la forme <code>3 x 2 = 3</code> (une ligne par produit).</p>",
                  "expectedOutput": "3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15",
                  "solution": "for i in range(2, 6):\n    print(f\"3 x {i} = {3 * i}\")"
                },
                {
                  "prompt": "<p>Affichez la table de multiplication de <code>3</code>, de <code>3 x 3</code> à <code>3 x 5</code>, sous la forme <code>3 x 3 = 3</code> (une ligne par produit).</p>",
                  "expectedOutput": "3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15",
                  "solution": "for i in range(3, 6):\n    print(f\"3 x {i} = {3 * i}\")"
                }
              ]
            }
          ]
        },
        {
          "title": "Boucle while",
          "summary": "Répéter tant qu'une condition reste vraie.",
          "estMinutes": 11,
          "steps": [
            {
              "kind": "prose",
              "title": "Tant que c'est vrai",
              "body": "<p>La boucle <code>while</code> répète un bloc <strong>tant qu'</strong>une condition reste vraie. On l'utilise quand on ne sait pas à l'avance combien de fois répéter.</p><p>Attention : il faut que la condition finisse par devenir fausse, sinon la boucle ne s'arrête jamais (boucle infinie). On modifie donc presque toujours une variable à l'intérieur, par exemple avec <code>n -= 1</code>.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Un compte à rebours",
              "code": "n = 3\nwhile n >= 1:\n    print(n)\n    n -= 1"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Avec une boucle <code>while</code>, faites un compte à rebours de <code>3</code> à <code>1</code> (un nombre par ligne).</p>",
              "starterCode": "n = 3\n",
              "solution": "n = 3\nwhile n >= 1:\n    print(n)\n    n -= 1",
              "expectedOutput": "3\n2\n1",
              "hints": [
                "Affiche <code>n</code> puis fais <code>n -= 1</code> à chaque tour.",
                "La condition est <code>n &gt;= 1</code>."
              ],
              "variants": [
                {
                  "prompt": "<p>Avec une boucle <code>while</code>, faites un compte à rebours de <code>3</code> à <code>1</code> (un nombre par ligne).</p>",
                  "starterCode": "n = 3\n",
                  "expectedOutput": "3\n2\n1",
                  "solution": "n = 3\nwhile n >= 1:\n    print(n)\n    n -= 1"
                },
                {
                  "prompt": "<p>Avec une boucle <code>while</code>, faites un compte à rebours de <code>4</code> à <code>1</code> (un nombre par ligne).</p>",
                  "expectedOutput": "4\n3\n2\n1",
                  "solution": "n = 4\nwhile n >= 1:\n    print(n)\n    n -= 1"
                },
                {
                  "prompt": "<p>Avec une boucle <code>while</code>, faites un compte à rebours de <code>5</code> à <code>1</code> (un nombre par ligne).</p>",
                  "expectedOutput": "5\n4\n3\n2\n1",
                  "solution": "n = 5\nwhile n >= 1:\n    print(n)\n    n -= 1"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Avec une boucle <code>while</code>, affichez les nombres de <code>1</code> à <code>5</code> (un par ligne).</p>",
              "starterCode": "n = 1\n",
              "solution": "n = 1\nwhile n <= 5:\n    print(n)\n    n += 1",
              "expectedOutput": "1\n2\n3\n4\n5",
              "hints": [
                "Commence à <code>n = 1</code> et continue tant que <code>n &lt;= 5</code>.",
                "Augmente <code>n</code> avec <code>n += 1</code>."
              ],
              "variants": [
                {
                  "prompt": "<p>Avec une boucle <code>while</code>, affichez les nombres de <code>1</code> à <code>5</code> (un par ligne).</p>",
                  "starterCode": "n = 1\n",
                  "expectedOutput": "1\n2\n3\n4\n5",
                  "solution": "n = 1\nwhile n <= 5:\n    print(n)\n    n += 1"
                },
                {
                  "prompt": "<p>Avec une boucle <code>while</code>, affichez les nombres de <code>2</code> à <code>5</code> (un par ligne).</p>",
                  "expectedOutput": "2\n4",
                  "solution": "n = 2\nwhile n <= 5:\n    print(n)\n    n += 2"
                },
                {
                  "prompt": "<p>Avec une boucle <code>while</code>, affichez les nombres de <code>3</code> à <code>5</code> (un par ligne).</p>",
                  "expectedOutput": "3",
                  "solution": "n = 3\nwhile n <= 5:\n    print(n)\n    n += 3"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Partez de <code>solde = 10</code>. Tant que le solde est strictement positif, affichez-le puis retirez <code>3</code>. Affichez chaque valeur sur sa ligne.</p>",
              "starterCode": "solde = 10\n",
              "solution": "solde = 10\nwhile solde > 0:\n    print(solde)\n    solde -= 3",
              "expectedOutput": "10\n7\n4\n1",
              "hints": [
                "La condition est <code>solde &gt; 0</code>.",
                "Retire 3 à chaque tour avec <code>solde -= 3</code> ; la boucle s'arrête quand le solde n'est plus positif."
              ],
              "variants": [
                {
                  "prompt": "<p>Partez de <code>solde = 10</code>. Tant que le solde est strictement positif, affichez-le puis retirez <code>3</code>. Affichez chaque valeur sur sa ligne.</p>",
                  "starterCode": "solde = 10\n",
                  "expectedOutput": "10\n7\n4\n1",
                  "solution": "solde = 10\nwhile solde > 0:\n    print(solde)\n    solde -= 3"
                },
                {
                  "prompt": "<p>Partez de <code>solde = 11</code>. Tant que le solde est strictement positif, affichez-le puis retirez <code>3</code>. Affichez chaque valeur sur sa ligne.</p>",
                  "expectedOutput": "11\n8\n5\n2",
                  "solution": "solde = 11\nwhile solde > 0:\n    print(solde)\n    solde -= 3"
                },
                {
                  "prompt": "<p>Partez de <code>solde = 12</code>. Tant que le solde est strictement positif, affichez-le puis retirez <code>3</code>. Affichez chaque valeur sur sa ligne.</p>",
                  "expectedOutput": "12\n9\n6\n3",
                  "solution": "solde = 12\nwhile solde > 0:\n    print(solde)\n    solde -= 3"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "title": "Données & algorithmique",
      "summary": "Manipuler des collections de données : listes, dictionnaires, parcours, recherche et tri.",
      "lessons": [
        {
          "title": "Les listes",
          "summary": "Stocker plusieurs valeurs dans une seule variable et les parcourir.",
          "estMinutes": 13,
          "steps": [
            {
              "kind": "prose",
              "title": "Une collection ordonnée",
              "body": "<p>Une <strong>liste</strong> regroupe plusieurs valeurs entre crochets : <code>[\"pomme\", \"kiwi\", \"banane\"]</code>. Les éléments sont <strong>ordonnés</strong> et numérotés à partir de <code>0</code> :</p><ul><li><code>items[0]</code> est le premier élément ;</li><li><code>items[1]</code> le deuxième, etc.</li></ul><p><code>len(items)</code> donne le nombre d'éléments. On peut parcourir une liste avec une boucle <code>for x in items:</code>.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Créer et parcourir",
              "code": "items = [\"pomme\", \"kiwi\", \"banane\"]\nprint(items[0])\nfor x in items:\n    print(x)"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Créez la liste <code>items = [\"pomme\", \"kiwi\", \"banane\"]</code> et affichez le <strong>premier</strong> élément.</p>",
              "starterCode": "items = [\"pomme\", \"kiwi\", \"banane\"]\n",
              "solution": "items = [\"pomme\", \"kiwi\", \"banane\"]\nprint(items[0])",
              "expectedOutput": "pomme",
              "hints": [
                "Le premier élément a l'indice 0 : <code>items[0]</code>."
              ],
              "variants": [
                {
                  "prompt": "<p>Créez la liste <code>items = [\"pomme\", \"kiwi\", \"banane\"]</code> et affichez le <strong>premier</strong> élément.</p>",
                  "starterCode": "items = [\"pomme\", \"kiwi\", \"banane\"]\n",
                  "expectedOutput": "pomme",
                  "solution": "items = [\"pomme\", \"kiwi\", \"banane\"]\nprint(items[0])"
                },
                {
                  "prompt": "<p>Créez la liste <code>items = [\"chat\", \"kiwi\", \"banane\"]</code> et affichez le <strong>premier</strong> élément.</p>",
                  "expectedOutput": "chat",
                  "solution": "items = [\"chat\", \"kiwi\", \"banane\"]\nprint(items[0])"
                },
                {
                  "prompt": "<p>Créez la liste <code>items = [\"soleil\", \"kiwi\", \"banane\"]</code> et affichez le <strong>premier</strong> élément.</p>",
                  "expectedOutput": "soleil",
                  "solution": "items = [\"soleil\", \"kiwi\", \"banane\"]\nprint(items[0])"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Avec la même liste, affichez chaque élément sur sa propre ligne.</p>",
              "starterCode": "items = [\"pomme\", \"kiwi\", \"banane\"]\n",
              "solution": "items = [\"pomme\", \"kiwi\", \"banane\"]\nfor x in items:\n    print(x)",
              "expectedOutput": "pomme\nkiwi\nbanane",
              "hints": [
                "Utilise <code>for x in items:</code> puis <code>print(x)</code>."
              ],
              "variants": [
                {
                  "prompt": "<p>Avec la même liste, affichez chaque élément sur sa propre ligne.</p>",
                  "starterCode": "items = [\"pomme\", \"kiwi\", \"banane\"]\n",
                  "expectedOutput": "pomme\nkiwi\nbanane",
                  "solution": "items = [\"pomme\", \"kiwi\", \"banane\"]\nfor x in items:\n    print(x)"
                },
                {
                  "prompt": "<p>Avec la même liste, affichez chaque élément sur sa propre ligne.</p>",
                  "expectedOutput": "chat\nkiwi\nbanane",
                  "solution": "items = [\"chat\", \"kiwi\", \"banane\"]\nfor x in items:\n    print(x)"
                },
                {
                  "prompt": "<p>Avec la même liste, affichez chaque élément sur sa propre ligne.</p>",
                  "expectedOutput": "soleil\nkiwi\nbanane",
                  "solution": "items = [\"soleil\", \"kiwi\", \"banane\"]\nfor x in items:\n    print(x)"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Créez <code>notes = [12, 15, 9, 18]</code> et affichez le <strong>nombre</strong> d'éléments de la liste.</p>",
              "starterCode": "notes = [12, 15, 9, 18]\n",
              "solution": "notes = [12, 15, 9, 18]\nprint(len(notes))",
              "expectedOutput": "4",
              "hints": [
                "<code>len(notes)</code> donne la taille de la liste."
              ]
            }
          ]
        },
        {
          "title": "Les dictionnaires",
          "summary": "Associer des clés à des valeurs pour retrouver une information par son nom.",
          "estMinutes": 12,
          "steps": [
            {
              "kind": "prose",
              "title": "Clé vers valeur",
              "body": "<p>Un <strong>dictionnaire</strong> associe des <em>clés</em> à des <em>valeurs</em>, entre accolades : <code>{\"nom\": \"Martin\", \"age\": 17}</code>.</p><p>Contrairement à une liste où l'on accède par numéro, ici on accède par la clé : <code>eleve[\"nom\"]</code> renvoie <code>Martin</code>. C'est très pratique pour représenter un objet du monde réel (un élève, un produit) avec ses caractéristiques nommées.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Lire une valeur",
              "code": "eleve = {\"nom\": \"Martin\", \"age\": 17}\nprint(eleve[\"nom\"])\nprint(eleve[\"age\"])"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Créez <code>eleve = {\"nom\": \"Martin\", \"age\": 17}</code> et affichez son <code>nom</code>.</p>",
              "starterCode": "eleve = {\"nom\": \"Martin\", \"age\": 17}\n",
              "solution": "eleve = {\"nom\": \"Martin\", \"age\": 17}\nprint(eleve[\"nom\"])",
              "expectedOutput": "Martin",
              "hints": [
                "On accède à une valeur par sa clé : <code>eleve[\"nom\"]</code>."
              ],
              "variants": [
                {
                  "prompt": "<p>Créez <code>eleve = {\"nom\": \"Martin\", \"age\": 17}</code> et affichez son <code>nom</code>.</p>",
                  "starterCode": "eleve = {\"nom\": \"Martin\", \"age\": 17}\n",
                  "expectedOutput": "Martin",
                  "solution": "eleve = {\"nom\": \"Martin\", \"age\": 17}\nprint(eleve[\"nom\"])"
                },
                {
                  "prompt": "<p>Créez <code>eleve = {\"nom\": \"pomme\", \"age\": 17}</code> et affichez son <code>nom</code>.</p>",
                  "expectedOutput": "pomme",
                  "solution": "eleve = {\"nom\": \"pomme\", \"age\": 17}\nprint(eleve[\"nom\"])"
                },
                {
                  "prompt": "<p>Créez <code>eleve = {\"nom\": \"chat\", \"age\": 17}</code> et affichez son <code>nom</code>.</p>",
                  "expectedOutput": "chat",
                  "solution": "eleve = {\"nom\": \"chat\", \"age\": 17}\nprint(eleve[\"nom\"])"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Avec le même dictionnaire, affichez l'<code>age</code> de l'élève.</p>",
              "starterCode": "eleve = {\"nom\": \"Martin\", \"age\": 17}\n",
              "solution": "eleve = {\"nom\": \"Martin\", \"age\": 17}\nprint(eleve[\"age\"])",
              "expectedOutput": "17",
              "hints": [
                "La clé à utiliser est <code>\"age\"</code>."
              ],
              "variants": [
                {
                  "prompt": "<p>Avec le même dictionnaire, affichez l'<code>age</code> de l'élève.</p>",
                  "starterCode": "eleve = {\"nom\": \"Martin\", \"age\": 17}\n",
                  "expectedOutput": "17",
                  "solution": "eleve = {\"nom\": \"Martin\", \"age\": 17}\nprint(eleve[\"age\"])"
                },
                {
                  "prompt": "<p>Avec le même dictionnaire, affichez l'<code>age</code> de l'élève.</p>",
                  "expectedOutput": "18",
                  "solution": "eleve = {\"nom\": \"Martin\", \"age\": 18}\nprint(eleve[\"age\"])"
                },
                {
                  "prompt": "<p>Avec le même dictionnaire, affichez l'<code>age</code> de l'élève.</p>",
                  "expectedOutput": "19",
                  "solution": "eleve = {\"nom\": \"Martin\", \"age\": 19}\nprint(eleve[\"age\"])"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>On a <code>prix = {\"pomme\": 2, \"kiwi\": 3, \"banane\": 1}</code>. Affichez exactement : <code>kiwi coute 3 euros</code>.</p>",
              "starterCode": "prix = {\"pomme\": 2, \"kiwi\": 3, \"banane\": 1}\n",
              "solution": "prix = {\"pomme\": 2, \"kiwi\": 3, \"banane\": 1}\nprint(f\"kiwi coute {prix['kiwi']} euros\")",
              "expectedOutput": "kiwi coute 3 euros",
              "hints": [
                "Récupère le prix avec <code>prix[\"kiwi\"]</code>.",
                "Tu peux l'insérer dans une f-string ; à l'intérieur des accolades, utilise des apostrophes : <code>{prix['kiwi']}</code>."
              ],
              "variants": [
                {
                  "prompt": "<p>On a <code>prix = {\"pomme\": 2, \"kiwi\": 3, \"banane\": 1}</code>. Affichez exactement : <code>kiwi coute 3 euros</code>.</p>",
                  "starterCode": "prix = {\"pomme\": 2, \"kiwi\": 3, \"banane\": 1}\n",
                  "expectedOutput": "kiwi coute 3 euros",
                  "solution": "prix = {\"pomme\": 2, \"kiwi\": 3, \"banane\": 1}\nprint(f\"kiwi coute {prix['kiwi']} euros\")"
                },
                {
                  "prompt": "<p>On a <code>prix = {\"pomme\": 2, \"kiwi\": 4, \"banane\": 1}</code>. Affichez exactement : <code>kiwi coute 4 euros</code>.</p>",
                  "expectedOutput": "kiwi coute 4 euros",
                  "solution": "prix = {\"pomme\": 2, \"kiwi\": 4, \"banane\": 1}\nprint(f\"kiwi coute {prix['kiwi']} euros\")"
                },
                {
                  "prompt": "<p>On a <code>prix = {\"pomme\": 2, \"kiwi\": 5, \"banane\": 1}</code>. Affichez exactement : <code>kiwi coute 5 euros</code>.</p>",
                  "expectedOutput": "kiwi coute 5 euros",
                  "solution": "prix = {\"pomme\": 2, \"kiwi\": 5, \"banane\": 1}\nprint(f\"kiwi coute {prix['kiwi']} euros\")"
                }
              ]
            }
          ]
        },
        {
          "title": "Parcourir, chercher, trier",
          "summary": "Calculer somme, max, min, compter, rechercher et trier une liste.",
          "estMinutes": 15,
          "steps": [
            {
              "kind": "prose",
              "title": "Des outils tout prêts",
              "body": "<p>Sur une liste de nombres, Python fournit des fonctions très utiles :</p><ul><li><code>sum(notes)</code> : la somme ;</li><li><code>max(notes)</code> : la plus grande valeur ;</li><li><code>min(notes)</code> : la plus petite ;</li><li><code>len(notes)</code> : le nombre d'éléments ;</li><li><code>sorted(notes)</code> : une <strong>nouvelle</strong> liste triée du plus petit au plus grand.</li></ul><p>Ces fonctions évitent d'écrire une boucle à la main pour des opérations courantes.</p>"
            },
            {
              "kind": "prose",
              "title": "Rechercher avec un test",
              "body": "<p>Pour <strong>chercher</strong> ou <strong>compter</strong> selon une condition, on combine une boucle et un <code>if</code>. Par exemple, compter les notes supérieures ou égales à 10 : on parcourt la liste et on incrémente un compteur quand le test est vrai.</p><p>On peut aussi vérifier la présence d'un élément avec le mot-clé <code>in</code> : <code>\"kiwi\" in items</code> vaut <code>True</code> ou <code>False</code>.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Statistiques rapides",
              "code": "notes = [12, 15, 9, 18]\nprint(sum(notes))\nprint(max(notes))\nprint(sorted(notes))"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Avec <code>notes = [12, 15, 9, 18]</code>, affichez la <strong>somme</strong> des notes.</p>",
              "starterCode": "notes = [12, 15, 9, 18]\n",
              "solution": "notes = [12, 15, 9, 18]\nprint(sum(notes))",
              "expectedOutput": "54",
              "hints": [
                "Utilise <code>sum(notes)</code>."
              ],
              "variants": [
                {
                  "prompt": "<p>Avec <code>notes = [12, 15, 9, 18]</code>, affichez la <strong>somme</strong> des notes.</p>",
                  "starterCode": "notes = [12, 15, 9, 18]\n",
                  "expectedOutput": "54",
                  "solution": "notes = [12, 15, 9, 18]\nprint(sum(notes))"
                },
                {
                  "prompt": "<p>Avec <code>notes = [13, 15, 9, 18]</code>, affichez la <strong>somme</strong> des notes.</p>",
                  "expectedOutput": "55",
                  "solution": "notes = [13, 15, 9, 18]\nprint(sum(notes))"
                },
                {
                  "prompt": "<p>Avec <code>notes = [14, 15, 9, 18]</code>, affichez la <strong>somme</strong> des notes.</p>",
                  "expectedOutput": "56",
                  "solution": "notes = [14, 15, 9, 18]\nprint(sum(notes))"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Avec la même liste, affichez la <strong>note la plus haute</strong>.</p>",
              "starterCode": "notes = [12, 15, 9, 18]\n",
              "solution": "notes = [12, 15, 9, 18]\nprint(max(notes))",
              "expectedOutput": "18",
              "hints": [
                "<code>max(notes)</code> renvoie la plus grande valeur."
              ],
              "variants": [
                {
                  "prompt": "<p>Avec la même liste, affichez la <strong>note la plus haute</strong>.</p>",
                  "starterCode": "notes = [12, 15, 9, 18]\n",
                  "expectedOutput": "18",
                  "solution": "notes = [12, 15, 9, 18]\nprint(max(notes))"
                },
                {
                  "prompt": "<p>Avec la même liste, affichez la <strong>note la plus haute</strong>.</p>",
                  "expectedOutput": "19",
                  "solution": "notes = [12, 15, 9, 19]\nprint(max(notes))"
                },
                {
                  "prompt": "<p>Avec la même liste, affichez la <strong>note la plus haute</strong>.</p>",
                  "expectedOutput": "20",
                  "solution": "notes = [12, 15, 9, 20]\nprint(max(notes))"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Affichez la liste <code>notes = [12, 15, 9, 18]</code> <strong>triée</strong> du plus petit au plus grand.</p>",
              "starterCode": "notes = [12, 15, 9, 18]\n",
              "solution": "notes = [12, 15, 9, 18]\nprint(sorted(notes))",
              "expectedOutput": "[9, 12, 15, 18]",
              "hints": [
                "<code>sorted(notes)</code> renvoie une nouvelle liste triée."
              ],
              "variants": [
                {
                  "prompt": "<p>Affichez la liste <code>notes = [12, 15, 9, 18]</code> <strong>triée</strong> du plus petit au plus grand.</p>",
                  "starterCode": "notes = [12, 15, 9, 18]\n",
                  "expectedOutput": "[9, 12, 15, 18]",
                  "solution": "notes = [12, 15, 9, 18]\nprint(sorted(notes))"
                },
                {
                  "prompt": "<p>Affichez la liste <code>notes = [13, 15, 9, 18]</code> <strong>triée</strong> du plus petit au plus grand.</p>",
                  "expectedOutput": "[9, 13, 15, 18]",
                  "solution": "notes = [13, 15, 9, 18]\nprint(sorted(notes))"
                },
                {
                  "prompt": "<p>Affichez la liste <code>notes = [14, 15, 9, 18]</code> <strong>triée</strong> du plus petit au plus grand.</p>",
                  "expectedOutput": "[9, 14, 15, 18]",
                  "solution": "notes = [14, 15, 9, 18]\nprint(sorted(notes))"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Avec <code>notes = [12, 15, 9, 18]</code>, comptez et affichez combien de notes sont supérieures ou égales à <code>10</code>.</p>",
              "starterCode": "notes = [12, 15, 9, 18]\ncompteur = 0\n",
              "solution": "notes = [12, 15, 9, 18]\ncompteur = 0\nfor note in notes:\n    if note >= 10:\n        compteur += 1\nprint(compteur)",
              "expectedOutput": "3",
              "hints": [
                "Parcours la liste avec une boucle.",
                "Incrémente <code>compteur</code> quand <code>note &gt;= 10</code>, puis affiche-le à la fin."
              ],
              "variants": [
                {
                  "prompt": "<p>Avec <code>notes = [12, 15, 9, 18]</code>, comptez et affichez combien de notes sont supérieures ou égales à <code>10</code>.</p>",
                  "starterCode": "notes = [12, 15, 9, 18]\ncompteur = 0\n",
                  "expectedOutput": "3",
                  "solution": "notes = [12, 15, 9, 18]\ncompteur = 0\nfor note in notes:\n    if note >= 10:\n        compteur += 1\nprint(compteur)"
                },
                {
                  "prompt": "<p>Avec <code>notes = [12, 15, 10, 18]</code>, comptez et affichez combien de notes sont supérieures ou égales à <code>10</code>.</p>",
                  "expectedOutput": "4",
                  "solution": "notes = [12, 15, 10, 18]\ncompteur = 0\nfor note in notes:\n    if note >= 10:\n        compteur += 1\nprint(compteur)"
                },
                {
                  "prompt": "<p>Avec <code>notes = [12, 15, 9, 18]</code>, comptez et affichez combien de notes sont supérieures ou égales à <code>10</code>.</p>",
                  "expectedOutput": "5",
                  "solution": "notes = [12, 15, 9, 18]\ncompteur = 2\nfor note in notes:\n    if note >= 10:\n        compteur += 1\nprint(compteur)"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "title": "Fonctions & POO",
      "summary": "Organiser son code en fonctions réutilisables, puis modéliser des objets avec des classes.",
      "lessons": [
        {
          "title": "Définir des fonctions",
          "summary": "Regrouper des instructions sous un nom avec def et renvoyer un résultat avec return.",
          "estMinutes": 14,
          "steps": [
            {
              "kind": "prose",
              "title": "Emballer un traitement",
              "body": "<p>Une <strong>fonction</strong> regroupe des instructions sous un nom, pour les réutiliser sans copier-coller. On la définit avec <code>def</code> :</p><ol><li><code>def carre(x):</code> — on déclare la fonction <code>carre</code> avec un <em>paramètre</em> <code>x</code> ;</li><li>le corps est indenté ;</li><li><code>return resultat</code> renvoie une valeur à l'appelant.</li></ol><p>Ensuite on <em>appelle</em> la fonction : <code>carre(5)</code> exécute le corps avec <code>x = 5</code> et renvoie le résultat.</p>"
            },
            {
              "kind": "prose",
              "title": "Afficher ou renvoyer ?",
              "body": "<p>Attention à la différence :</p><ul><li><code>print(...)</code> <strong>affiche</strong> à l'écran mais ne renvoie rien d'utilisable ;</li><li><code>return ...</code> <strong>renvoie</strong> une valeur que l'on peut stocker dans une variable ou réutiliser dans un calcul.</li></ul><p>Une fonction qui calcule devrait <code>return</code> son résultat ; on l'affiche ensuite avec <code>print</code> si besoin.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Une fonction qui double",
              "code": "def double(x):\n    return x * 2\n\nprint(double(8))"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Écrivez une fonction <code>carre(x)</code> qui renvoie <code>x * x</code>, puis affichez <code>carre(5)</code>.</p>",
              "starterCode": "def carre(x):\n    return \n\nprint(carre(5))",
              "solution": "def carre(x):\n    return x * x\n\nprint(carre(5))",
              "expectedOutput": "25",
              "hints": [
                "Le corps de la fonction renvoie <code>x * x</code>.",
                "On appelle ensuite la fonction dans <code>print(...)</code>."
              ],
              "variants": [
                {
                  "prompt": "<p>Écrivez une fonction <code>carre(x)</code> qui renvoie <code>x * x</code>, puis affichez <code>carre(5)</code>.</p>",
                  "starterCode": "def carre(x):\n    return \n\nprint(carre(5))",
                  "expectedOutput": "25",
                  "solution": "def carre(x):\n    return x * x\n\nprint(carre(5))"
                },
                {
                  "prompt": "<p>Écrivez une fonction <code>carre(x)</code> qui renvoie <code>x * x</code>, puis affichez <code>carre(6)</code>.</p>",
                  "expectedOutput": "36",
                  "solution": "def carre(x):\n    return x * x\n\nprint(carre(6))"
                },
                {
                  "prompt": "<p>Écrivez une fonction <code>carre(x)</code> qui renvoie <code>x * x</code>, puis affichez <code>carre(7)</code>.</p>",
                  "expectedOutput": "49",
                  "solution": "def carre(x):\n    return x * x\n\nprint(carre(7))"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Écrivez une fonction <code>somme(a, b)</code> qui renvoie <code>a + b</code>, puis affichez <code>somme(4, 5)</code>.</p>",
              "starterCode": "def somme(a, b):\n    return \n\nprint(somme(4, 5))",
              "solution": "def somme(a, b):\n    return a + b\n\nprint(somme(4, 5))",
              "expectedOutput": "9",
              "hints": [
                "Une fonction peut avoir plusieurs paramètres séparés par une virgule.",
                "<code>return a + b</code>."
              ],
              "variants": [
                {
                  "prompt": "<p>Écrivez une fonction <code>somme(a, b)</code> qui renvoie <code>a + b</code>, puis affichez <code>somme(4, 5)</code>.</p>",
                  "starterCode": "def somme(a, b):\n    return \n\nprint(somme(4, 5))",
                  "expectedOutput": "9",
                  "solution": "def somme(a, b):\n    return a + b\n\nprint(somme(4, 5))"
                },
                {
                  "prompt": "<p>Écrivez une fonction <code>somme(a, b)</code> qui renvoie <code>a + b</code>, puis affichez <code>somme(5, 5)</code>.</p>",
                  "expectedOutput": "10",
                  "solution": "def somme(a, b):\n    return a + b\n\nprint(somme(5, 5))"
                },
                {
                  "prompt": "<p>Écrivez une fonction <code>somme(a, b)</code> qui renvoie <code>a + b</code>, puis affichez <code>somme(6, 5)</code>.</p>",
                  "expectedOutput": "11",
                  "solution": "def somme(a, b):\n    return a + b\n\nprint(somme(6, 5))"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Écrivez une fonction <code>saluer(nom)</code> qui affiche <code>Salut &lt;nom&gt;</code>, puis appelez <code>saluer(\"Lea\")</code>.</p>",
              "starterCode": "def saluer(nom):\n    \n\nsaluer(\"Lea\")",
              "solution": "def saluer(nom):\n    print(f\"Salut {nom}\")\n\nsaluer(\"Lea\")",
              "expectedOutput": "Salut Lea",
              "hints": [
                "Ici la fonction affiche directement, avec une f-string.",
                "<code>print(f\"Salut {nom}\")</code> à l'intérieur de la fonction."
              ],
              "variants": [
                {
                  "prompt": "<p>Écrivez une fonction <code>saluer(nom)</code> qui affiche <code>Salut &lt;nom&gt;</code>, puis appelez <code>saluer(\"Lea\")</code>.</p>",
                  "starterCode": "def saluer(nom):\n    \n\nsaluer(\"Lea\")",
                  "expectedOutput": "Salut Lea",
                  "solution": "def saluer(nom):\n    print(f\"Salut {nom}\")\n\nsaluer(\"Lea\")"
                },
                {
                  "prompt": "<p>Écrivez une fonction <code>saluer(nom)</code> qui affiche <code>Salut &lt;nom&gt;</code>, puis appelez <code>saluer(\"Tom\")</code>.</p>",
                  "expectedOutput": "Salut Tom",
                  "solution": "def saluer(nom):\n    print(f\"Salut {nom}\")\n\nsaluer(\"Tom\")"
                },
                {
                  "prompt": "<p>Écrivez une fonction <code>saluer(nom)</code> qui affiche <code>Salut &lt;nom&gt;</code>, puis appelez <code>saluer(\"Sara\")</code>.</p>",
                  "expectedOutput": "Salut Sara",
                  "solution": "def saluer(nom):\n    print(f\"Salut {nom}\")\n\nsaluer(\"Sara\")"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Écrivez une fonction <code>est_pair(n)</code> qui renvoie <code>True</code> si <code>n</code> est pair, sinon <code>False</code>. Affichez ensuite <code>est_pair(4)</code> puis <code>est_pair(7)</code>.</p>",
              "starterCode": "def est_pair(n):\n    return \n\nprint(est_pair(4))\nprint(est_pair(7))",
              "solution": "def est_pair(n):\n    return n % 2 == 0\n\nprint(est_pair(4))\nprint(est_pair(7))",
              "expectedOutput": "True\nFalse",
              "hints": [
                "<code>n % 2 == 0</code> est déjà un booléen : tu peux le renvoyer directement.",
                "Pas besoin de <code>if</code> : <code>return n % 2 == 0</code>."
              ],
              "variants": [
                {
                  "prompt": "<p>Écrivez une fonction <code>est_pair(n)</code> qui renvoie <code>True</code> si <code>n</code> est pair, sinon <code>False</code>. Affichez ensuite <code>est_pair(4)</code> puis <code>est_pair(7)</code>.</p>",
                  "starterCode": "def est_pair(n):\n    return \n\nprint(est_pair(4))\nprint(est_pair(7))",
                  "expectedOutput": "True\nFalse",
                  "solution": "def est_pair(n):\n    return n % 2 == 0\n\nprint(est_pair(4))\nprint(est_pair(7))"
                },
                {
                  "prompt": "<p>Écrivez une fonction <code>est_pair(n)</code> qui renvoie <code>True</code> si <code>n</code> est pair, sinon <code>False</code>. Affichez ensuite <code>est_pair(4)</code> puis <code>est_pair(7)</code>.</p>",
                  "expectedOutput": "False\nFalse",
                  "solution": "def est_pair(n):\n    return n % 3 == 0\n\nprint(est_pair(4))\nprint(est_pair(7))"
                },
                {
                  "prompt": "<p>Écrivez une fonction <code>est_pair(n)</code> qui renvoie <code>True</code> si <code>n</code> est pair, sinon <code>False</code>. Affichez ensuite <code>est_pair(4)</code> puis <code>est_pair(7)</code>.</p>",
                  "expectedOutput": "False\nTrue",
                  "solution": "def est_pair(n):\n    return n % 2 == 1\n\nprint(est_pair(4))\nprint(est_pair(7))"
                }
              ]
            }
          ]
        },
        {
          "title": "Premiers objets : class et __init__",
          "summary": "Créer son propre type de données avec une classe, des attributs et un constructeur.",
          "estMinutes": 16,
          "steps": [
            {
              "kind": "prose",
              "title": "Pourquoi la programmation orientée objet ?",
              "body": "<p>Jusqu'ici, un élève était un dictionnaire et ses actions des fonctions séparées. La <strong>programmation orientée objet</strong> (POO) range ensemble les <em>données</em> et les <em>actions</em> qui vont avec, dans une <strong>classe</strong>.</p><p>Une classe est un <em>moule</em> : elle décrit à quoi ressemble un objet. À partir du moule, on fabrique des <strong>instances</strong> (des objets concrets). Exemple : la classe <code>Chien</code> décrit ce qu'est un chien ; <code>Rex</code> et <code>Medor</code> sont deux instances.</p>"
            },
            {
              "kind": "prose",
              "title": "__init__, self et les attributs",
              "body": "<p>On définit une classe avec <code>class</code>. La méthode spéciale <code>__init__</code> est le <strong>constructeur</strong> : elle s'exécute automatiquement à la création d'une instance et sert à initialiser les <strong>attributs</strong> (les données de l'objet).</p><ul><li><code>self</code> représente l'objet en train d'être créé ou utilisé ;</li><li><code>self.nom = nom</code> range la valeur reçue dans un attribut <code>nom</code> de l'objet.</li></ul><p>On crée ensuite une instance en appelant la classe comme une fonction : <code>c = Chien(\"Rex\")</code>. On lit un attribut avec <code>c.nom</code>.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Une classe Chien",
              "code": "class Chien:\n    def __init__(self, nom):\n        self.nom = nom\n\nc = Chien(\"Rex\")\nprint(c.nom)"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Définissez une classe <code>Chien</code> avec un attribut <code>nom</code> (initialisé dans <code>__init__</code>). Créez <code>c = Chien(\"Rex\")</code> et affichez <code>c.nom</code>.</p>",
              "starterCode": "class Chien:\n    def __init__(self, nom):\n        self.nom = \n\nc = Chien(\"Rex\")\nprint(c.nom)",
              "solution": "class Chien:\n    def __init__(self, nom):\n        self.nom = nom\n\nc = Chien(\"Rex\")\nprint(c.nom)",
              "expectedOutput": "Rex",
              "hints": [
                "Dans le constructeur : <code>self.nom = nom</code>.",
                "On lit l'attribut avec <code>c.nom</code>."
              ],
              "variants": [
                {
                  "prompt": "<p>Définissez une classe <code>Chien</code> avec un attribut <code>nom</code> (initialisé dans <code>__init__</code>). Créez <code>c = Chien(\"Rex\")</code> et affichez <code>c.nom</code>.</p>",
                  "starterCode": "class Chien:\n    def __init__(self, nom):\n        self.nom = \n\nc = Chien(\"Rex\")\nprint(c.nom)",
                  "expectedOutput": "Rex",
                  "solution": "class Chien:\n    def __init__(self, nom):\n        self.nom = nom\n\nc = Chien(\"Rex\")\nprint(c.nom)"
                },
                {
                  "prompt": "<p>Définissez une classe <code>Chien</code> avec un attribut <code>nom</code> (initialisé dans <code>__init__</code>). Créez <code>c = Chien(\"pomme\")</code> et affichez <code>c.nom</code>.</p>",
                  "expectedOutput": "pomme",
                  "solution": "class Chien:\n    def __init__(self, nom):\n        self.nom = nom\n\nc = Chien(\"pomme\")\nprint(c.nom)"
                },
                {
                  "prompt": "<p>Définissez une classe <code>Chien</code> avec un attribut <code>nom</code> (initialisé dans <code>__init__</code>). Créez <code>c = Chien(\"chat\")</code> et affichez <code>c.nom</code>.</p>",
                  "expectedOutput": "chat",
                  "solution": "class Chien:\n    def __init__(self, nom):\n        self.nom = nom\n\nc = Chien(\"chat\")\nprint(c.nom)"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Définissez une classe <code>Point</code> avec deux attributs <code>x</code> et <code>y</code>. Créez <code>p = Point(2, 5)</code> et affichez exactement : <code>2 5</code>.</p>",
              "starterCode": "class Point:\n    def __init__(self, x, y):\n        self.x = \n        self.y = \n\np = Point(2, 5)\nprint(p.x, p.y)",
              "solution": "class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\np = Point(2, 5)\nprint(p.x, p.y)",
              "expectedOutput": "2 5",
              "hints": [
                "Le constructeur reçoit <code>x</code> et <code>y</code> et les range : <code>self.x = x</code> et <code>self.y = y</code>.",
                "<code>print(p.x, p.y)</code> affiche les deux séparés par une espace."
              ],
              "variants": [
                {
                  "prompt": "<p>Définissez une classe <code>Point</code> avec deux attributs <code>x</code> et <code>y</code>. Créez <code>p = Point(2, 5)</code> et affichez exactement : <code>2 5</code>.</p>",
                  "starterCode": "class Point:\n    def __init__(self, x, y):\n        self.x = \n        self.y = \n\np = Point(2, 5)\nprint(p.x, p.y)",
                  "expectedOutput": "2 5",
                  "solution": "class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\np = Point(2, 5)\nprint(p.x, p.y)"
                },
                {
                  "prompt": "<p>Définissez une classe <code>Point</code> avec deux attributs <code>x</code> et <code>y</code>. Créez <code>p = Point(3, 5)</code> et affichez exactement : <code>3 5</code>.</p>",
                  "expectedOutput": "3 5",
                  "solution": "class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\np = Point(3, 5)\nprint(p.x, p.y)"
                },
                {
                  "prompt": "<p>Définissez une classe <code>Point</code> avec deux attributs <code>x</code> et <code>y</code>. Créez <code>p = Point(4, 5)</code> et affichez exactement : <code>4 5</code>.</p>",
                  "expectedOutput": "4 5",
                  "solution": "class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\np = Point(4, 5)\nprint(p.x, p.y)"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Définissez une classe <code>Eleve</code> avec les attributs <code>nom</code> et <code>age</code>. Créez <code>e = Eleve(\"Lea\", 16)</code> et affichez exactement : <code>Lea a 16 ans</code>.</p>",
              "starterCode": "class Eleve:\n    def __init__(self, nom, age):\n        self.nom = nom\n        self.age = age\n\ne = Eleve(\"Lea\", 16)\n",
              "solution": "class Eleve:\n    def __init__(self, nom, age):\n        self.nom = nom\n        self.age = age\n\ne = Eleve(\"Lea\", 16)\nprint(f\"{e.nom} a {e.age} ans\")",
              "expectedOutput": "Lea a 16 ans",
              "hints": [
                "Accède aux attributs avec <code>e.nom</code> et <code>e.age</code>.",
                "Assemble avec une f-string : <code>f\"{e.nom} a {e.age} ans\"</code>."
              ],
              "variants": [
                {
                  "prompt": "<p>Définissez une classe <code>Eleve</code> avec les attributs <code>nom</code> et <code>age</code>. Créez <code>e = Eleve(\"Lea\", 16)</code> et affichez exactement : <code>Lea a 16 ans</code>.</p>",
                  "starterCode": "class Eleve:\n    def __init__(self, nom, age):\n        self.nom = nom\n        self.age = age\n\ne = Eleve(\"Lea\", 16)\n",
                  "expectedOutput": "Lea a 16 ans",
                  "solution": "class Eleve:\n    def __init__(self, nom, age):\n        self.nom = nom\n        self.age = age\n\ne = Eleve(\"Lea\", 16)\nprint(f\"{e.nom} a {e.age} ans\")"
                },
                {
                  "prompt": "<p>Définissez une classe <code>Eleve</code> avec les attributs <code>nom</code> et <code>age</code>. Créez <code>e = Eleve(\"Tom\", 16)</code> et affichez exactement : <code>Tom a 16 ans</code>.</p>",
                  "expectedOutput": "Tom a 16 ans",
                  "solution": "class Eleve:\n    def __init__(self, nom, age):\n        self.nom = nom\n        self.age = age\n\ne = Eleve(\"Tom\", 16)\nprint(f\"{e.nom} a {e.age} ans\")"
                },
                {
                  "prompt": "<p>Définissez une classe <code>Eleve</code> avec les attributs <code>nom</code> et <code>age</code>. Créez <code>e = Eleve(\"Sara\", 16)</code> et affichez exactement : <code>Sara a 16 ans</code>.</p>",
                  "expectedOutput": "Sara a 16 ans",
                  "solution": "class Eleve:\n    def __init__(self, nom, age):\n        self.nom = nom\n        self.age = age\n\ne = Eleve(\"Sara\", 16)\nprint(f\"{e.nom} a {e.age} ans\")"
                }
              ]
            }
          ]
        },
        {
          "title": "Méthodes et héritage",
          "summary": "Ajouter des actions aux objets, puis spécialiser une classe par héritage.",
          "estMinutes": 17,
          "steps": [
            {
              "kind": "prose",
              "title": "Les méthodes : les actions de l'objet",
              "body": "<p>Une <strong>méthode</strong> est une fonction définie <em>dans</em> une classe : c'est une action que l'objet sait faire. Son premier paramètre est toujours <code>self</code>, ce qui lui donne accès aux attributs de l'objet.</p><p>Par exemple, une classe <code>Chien</code> peut avoir une méthode <code>aboyer()</code> qui utilise <code>self.nom</code>. On l'appelle avec <code>c.aboyer()</code>.</p>"
            },
            {
              "kind": "prose",
              "title": "L'héritage : réutiliser une classe",
              "body": "<p>L'<strong>héritage</strong> permet de créer une classe à partir d'une autre. La nouvelle classe (la <em>fille</em>) récupère automatiquement les attributs et méthodes de la classe <em>parente</em>, et peut en ajouter ou en redéfinir.</p><p>On écrit <code>class Chat(Animal):</code> pour dire que <code>Chat</code> hérite de <code>Animal</code>. Cela évite de réécrire le code commun et exprime une relation « est un » : un chat <em>est un</em> animal. Redéfinir une méthode du parent dans la fille s'appelle la <strong>surcharge</strong>.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Méthode et héritage",
              "code": "class Animal:\n    def __init__(self, nom):\n        self.nom = nom\n    def crier(self):\n        print(f\"{self.nom} fait un bruit\")\n\nclass Chat(Animal):\n    def crier(self):\n        print(f\"{self.nom} fait Miaou\")\n\na = Animal(\"Bestiole\")\nc = Chat(\"Felix\")\na.crier()\nc.crier()"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Reprenez la classe <code>Chien</code> (attribut <code>nom</code>) et ajoutez une méthode <code>aboyer()</code> qui affiche <code>&lt;nom&gt; fait Wouf</code>. Créez <code>c = Chien(\"Rex\")</code> et appelez <code>c.aboyer()</code>.</p>",
              "starterCode": "class Chien:\n    def __init__(self, nom):\n        self.nom = nom\n    def aboyer(self):\n        \n\nc = Chien(\"Rex\")\nc.aboyer()",
              "solution": "class Chien:\n    def __init__(self, nom):\n        self.nom = nom\n    def aboyer(self):\n        print(f\"{self.nom} fait Wouf\")\n\nc = Chien(\"Rex\")\nc.aboyer()",
              "expectedOutput": "Rex fait Wouf",
              "hints": [
                "Une méthode prend <code>self</code> en premier paramètre.",
                "Utilise <code>self.nom</code> dans la f-string."
              ],
              "variants": [
                {
                  "prompt": "<p>Reprenez la classe <code>Chien</code> (attribut <code>nom</code>) et ajoutez une méthode <code>aboyer()</code> qui affiche <code>&lt;nom&gt; fait Wouf</code>. Créez <code>c = Chien(\"Rex\")</code> et appelez <code>c.aboyer()</code>.</p>",
                  "starterCode": "class Chien:\n    def __init__(self, nom):\n        self.nom = nom\n    def aboyer(self):\n        \n\nc = Chien(\"Rex\")\nc.aboyer()",
                  "expectedOutput": "Rex fait Wouf",
                  "solution": "class Chien:\n    def __init__(self, nom):\n        self.nom = nom\n    def aboyer(self):\n        print(f\"{self.nom} fait Wouf\")\n\nc = Chien(\"Rex\")\nc.aboyer()"
                },
                {
                  "prompt": "<p>Reprenez la classe <code>Chien</code> (attribut <code>nom</code>) et ajoutez une méthode <code>aboyer()</code> qui affiche <code>&lt;nom&gt; fait Wouf</code>. Créez <code>c = Chien(\"pomme\")</code> et appelez <code>c.aboyer()</code>.</p>",
                  "expectedOutput": "pomme fait Wouf",
                  "solution": "class Chien:\n    def __init__(self, nom):\n        self.nom = nom\n    def aboyer(self):\n        print(f\"{self.nom} fait Wouf\")\n\nc = Chien(\"pomme\")\nc.aboyer()"
                },
                {
                  "prompt": "<p>Reprenez la classe <code>Chien</code> (attribut <code>nom</code>) et ajoutez une méthode <code>aboyer()</code> qui affiche <code>&lt;nom&gt; fait Wouf</code>. Créez <code>c = Chien(\"chat\")</code> et appelez <code>c.aboyer()</code>.</p>",
                  "expectedOutput": "chat fait Wouf",
                  "solution": "class Chien:\n    def __init__(self, nom):\n        self.nom = nom\n    def aboyer(self):\n        print(f\"{self.nom} fait Wouf\")\n\nc = Chien(\"chat\")\nc.aboyer()"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Créez une classe <code>CompteBancaire</code> avec un attribut <code>solde</code> (initialisé à la création). Ajoutez une méthode <code>deposer(montant)</code> qui augmente le solde, puis une méthode <code>afficher()</code> qui affiche <code>Solde: &lt;solde&gt;</code>. Créez <code>c = CompteBancaire(100)</code>, déposez <code>50</code>, puis appelez <code>afficher()</code>.</p>",
              "starterCode": "class CompteBancaire:\n    def __init__(self, solde):\n        self.solde = solde\n    def deposer(self, montant):\n        \n    def afficher(self):\n        print(f\"Solde: {self.solde}\")\n\nc = CompteBancaire(100)\nc.deposer(50)\nc.afficher()",
              "solution": "class CompteBancaire:\n    def __init__(self, solde):\n        self.solde = solde\n    def deposer(self, montant):\n        self.solde += montant\n    def afficher(self):\n        print(f\"Solde: {self.solde}\")\n\nc = CompteBancaire(100)\nc.deposer(50)\nc.afficher()",
              "expectedOutput": "Solde: 150",
              "hints": [
                "Pour modifier un attribut : <code>self.solde += montant</code>.",
                "Les méthodes agissent sur l'objet via <code>self</code>."
              ],
              "variants": [
                {
                  "prompt": "<p>Créez une classe <code>CompteBancaire</code> avec un attribut <code>solde</code> (initialisé à la création). Ajoutez une méthode <code>deposer(montant)</code> qui augmente le solde, puis une méthode <code>afficher()</code> qui affiche <code>Solde: &lt;solde&gt;</code>. Créez <code>c = CompteBancaire(100)</code>, déposez <code>50</code>, puis appelez <code>afficher()</code>.</p>",
                  "starterCode": "class CompteBancaire:\n    def __init__(self, solde):\n        self.solde = solde\n    def deposer(self, montant):\n        \n    def afficher(self):\n        print(f\"Solde: {self.solde}\")\n\nc = CompteBancaire(100)\nc.deposer(50)\nc.afficher()",
                  "expectedOutput": "Solde: 150",
                  "solution": "class CompteBancaire:\n    def __init__(self, solde):\n        self.solde = solde\n    def deposer(self, montant):\n        self.solde += montant\n    def afficher(self):\n        print(f\"Solde: {self.solde}\")\n\nc = CompteBancaire(100)\nc.deposer(50)\nc.afficher()"
                },
                {
                  "prompt": "<p>Créez une classe <code>CompteBancaire</code> avec un attribut <code>solde</code> (initialisé à la création). Ajoutez une méthode <code>deposer(montant)</code> qui augmente le solde, puis une méthode <code>afficher()</code> qui affiche <code>Solde: &lt;solde&gt;</code>. Créez <code>c = CompteBancaire(101)</code>, déposez <code>50</code>, puis appelez <code>afficher()</code>.</p>",
                  "expectedOutput": "Solde: 151",
                  "solution": "class CompteBancaire:\n    def __init__(self, solde):\n        self.solde = solde\n    def deposer(self, montant):\n        self.solde += montant\n    def afficher(self):\n        print(f\"Solde: {self.solde}\")\n\nc = CompteBancaire(101)\nc.deposer(50)\nc.afficher()"
                },
                {
                  "prompt": "<p>Créez une classe <code>CompteBancaire</code> avec un attribut <code>solde</code> (initialisé à la création). Ajoutez une méthode <code>deposer(montant)</code> qui augmente le solde, puis une méthode <code>afficher()</code> qui affiche <code>Solde: &lt;solde&gt;</code>. Créez <code>c = CompteBancaire(102)</code>, déposez <code>50</code>, puis appelez <code>afficher()</code>.</p>",
                  "expectedOutput": "Solde: 152",
                  "solution": "class CompteBancaire:\n    def __init__(self, solde):\n        self.solde = solde\n    def deposer(self, montant):\n        self.solde += montant\n    def afficher(self):\n        print(f\"Solde: {self.solde}\")\n\nc = CompteBancaire(102)\nc.deposer(50)\nc.afficher()"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Définissez une classe <code>Animal</code> avec un attribut <code>nom</code> et une méthode <code>crier()</code> qui affiche <code>&lt;nom&gt; fait un bruit</code>. Puis une classe <code>Chat</code> qui <strong>hérite</strong> de <code>Animal</code> et redéfinit <code>crier()</code> pour afficher <code>&lt;nom&gt; fait Miaou</code>. Créez un <code>Animal(\"Bestiole\")</code> et un <code>Chat(\"Felix\")</code> et appelez <code>crier()</code> sur chacun.</p>",
              "starterCode": "class Animal:\n    def __init__(self, nom):\n        self.nom = nom\n    def crier(self):\n        print(f\"{self.nom} fait un bruit\")\n\nclass Chat(Animal):\n    def crier(self):\n        \n\na = Animal(\"Bestiole\")\nc = Chat(\"Felix\")\na.crier()\nc.crier()",
              "solution": "class Animal:\n    def __init__(self, nom):\n        self.nom = nom\n    def crier(self):\n        print(f\"{self.nom} fait un bruit\")\n\nclass Chat(Animal):\n    def crier(self):\n        print(f\"{self.nom} fait Miaou\")\n\na = Animal(\"Bestiole\")\nc = Chat(\"Felix\")\na.crier()\nc.crier()",
              "expectedOutput": "Bestiole fait un bruit\nFelix fait Miaou",
              "hints": [
                "<code>Chat</code> hérite de l'attribut <code>nom</code> et du constructeur d'<code>Animal</code> : pas besoin de réécrire <code>__init__</code>.",
                "Redéfinir <code>crier()</code> dans <code>Chat</code> remplace la version du parent (surcharge)."
              ],
              "variants": [
                {
                  "prompt": "<p>Définissez une classe <code>Animal</code> avec un attribut <code>nom</code> et une méthode <code>crier()</code> qui affiche <code>&lt;nom&gt; fait un bruit</code>. Puis une classe <code>Chat</code> qui <strong>hérite</strong> de <code>Animal</code> et redéfinit <code>crier()</code> pour afficher <code>&lt;nom&gt; fait Miaou</code>. Créez un <code>Animal(\"Bestiole\")</code> et un <code>Chat(\"Felix\")</code> et appelez <code>crier()</code> sur chacun.</p>",
                  "starterCode": "class Animal:\n    def __init__(self, nom):\n        self.nom = nom\n    def crier(self):\n        print(f\"{self.nom} fait un bruit\")\n\nclass Chat(Animal):\n    def crier(self):\n        \n\na = Animal(\"Bestiole\")\nc = Chat(\"Felix\")\na.crier()\nc.crier()",
                  "expectedOutput": "Bestiole fait un bruit\nFelix fait Miaou",
                  "solution": "class Animal:\n    def __init__(self, nom):\n        self.nom = nom\n    def crier(self):\n        print(f\"{self.nom} fait un bruit\")\n\nclass Chat(Animal):\n    def crier(self):\n        print(f\"{self.nom} fait Miaou\")\n\na = Animal(\"Bestiole\")\nc = Chat(\"Felix\")\na.crier()\nc.crier()"
                },
                {
                  "prompt": "<p>Définissez une classe <code>Animal</code> avec un attribut <code>nom</code> et une méthode <code>crier()</code> qui affiche <code>&lt;nom&gt; fait un bruit</code>. Puis une classe <code>Chat</code> qui <strong>hérite</strong> de <code>Animal</code> et redéfinit <code>crier()</code> pour afficher <code>&lt;nom&gt; fait Miaou</code>. Créez un <code>Animal(\"pomme\")</code> et un <code>Chat(\"Felix\")</code> et appelez <code>crier()</code> sur chacun.</p>",
                  "expectedOutput": "pomme fait un bruit\nFelix fait Miaou",
                  "solution": "class Animal:\n    def __init__(self, nom):\n        self.nom = nom\n    def crier(self):\n        print(f\"{self.nom} fait un bruit\")\n\nclass Chat(Animal):\n    def crier(self):\n        print(f\"{self.nom} fait Miaou\")\n\na = Animal(\"pomme\")\nc = Chat(\"Felix\")\na.crier()\nc.crier()"
                },
                {
                  "prompt": "<p>Définissez une classe <code>Animal</code> avec un attribut <code>nom</code> et une méthode <code>crier()</code> qui affiche <code>&lt;nom&gt; fait un bruit</code>. Puis une classe <code>Chat</code> qui <strong>hérite</strong> de <code>Animal</code> et redéfinit <code>crier()</code> pour afficher <code>&lt;nom&gt; fait Miaou</code>. Créez un <code>Animal(\"chat\")</code> et un <code>Chat(\"Felix\")</code> et appelez <code>crier()</code> sur chacun.</p>",
                  "expectedOutput": "chat fait un bruit\nFelix fait Miaou",
                  "solution": "class Animal:\n    def __init__(self, nom):\n        self.nom = nom\n    def crier(self):\n        print(f\"{self.nom} fait un bruit\")\n\nclass Chat(Animal):\n    def crier(self):\n        print(f\"{self.nom} fait Miaou\")\n\na = Animal(\"chat\")\nc = Chat(\"Felix\")\na.crier()\nc.crier()"
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};

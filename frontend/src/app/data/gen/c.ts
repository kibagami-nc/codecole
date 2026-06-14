export const RAW_C = {
  "chapters": [
    {
      "title": "Découverte du C",
      "summary": "Comprendre ce qu'est le langage C, à quoi il sert, et écrire son tout premier programme qui affiche du texte.",
      "lessons": [
        {
          "title": "Qu'est-ce que le C ?",
          "summary": "Découvrir le rôle du langage C : un langage proche de la machine, rapide, utilisé partout autour de nous.",
          "estMinutes": 12,
          "steps": [
            {
              "kind": "prose",
              "title": "Un langage proche de la machine",
              "body": "<p>Le <strong>C</strong> est un langage de programmation créé dans les années 1970. C'est un langage dit <em>bas niveau</em> : cela ne veut pas dire qu'il est de mauvaise qualité, mais qu'il est <strong>proche de la machine</strong>. Quand tu écris du C, tu contrôles assez finement ce que fait l'ordinateur.</p><p>On dit que le C est un langage <strong>système</strong> et <strong>performant</strong> : il est très rapide à l'exécution. C'est pour cela qu'on l'utilise dans des endroits où la vitesse et la maîtrise des ressources comptent beaucoup.</p>"
            },
            {
              "kind": "prose",
              "title": "Où trouve-t-on du C ?",
              "body": "<p>Le C est partout, même si on ne le voit pas :</p><ul><li>Dans les <strong>systèmes d'exploitation</strong> (le cœur de Windows, de Linux, de macOS est écrit en grande partie en C).</li><li>Dans l'<strong>embarqué</strong> : les puces de ta machine à laver, de ta voiture, d'un thermostat, d'une carte électronique.</li><li>Dans les programmes où la <strong>performance</strong> est critique : jeux vidéo, bases de données, outils réseau.</li></ul><p>Apprendre le C, c'est comprendre comment les ordinateurs fonctionnent vraiment en profondeur.</p>"
            },
            {
              "kind": "prose",
              "title": "Un programme doit être compilé",
              "body": "<p>Contrairement à certains langages, le C n'est pas lu directement par l'ordinateur. Il faut d'abord le <strong>compiler</strong> : un programme appelé <em>compilateur</em> traduit ton texte en C en un fichier que la machine peut exécuter.</p><p>Dans cette formation, tu n'auras pas à compiler toi-même. Tu vas surtout <strong>lire</strong> des programmes courts et <strong>prédire</strong> ce qu'ils affichent. C'est une excellente façon d'apprendre à raisonner comme un ordinateur.</p>"
            }
          ]
        },
        {
          "title": "Le premier programme",
          "summary": "Écrire et comprendre le squelette d'un programme C : #include, la fonction main et l'affichage avec printf.",
          "estMinutes": 18,
          "steps": [
            {
              "kind": "prose",
              "title": "La structure de base",
              "body": "<p>Tout programme C a une structure de départ qui revient toujours. Voyons les trois éléments importants :</p><ul><li><code>#include &lt;stdio.h&gt;</code> : cette ligne dit au programme d'aller chercher des outils tout prêts, ici ceux qui servent à afficher du texte (<em>stdio</em> = <em>standard input/output</em>, entrée/sortie standard).</li><li><code>int main(void)</code> : c'est la <strong>fonction principale</strong>. L'exécution du programme commence toujours ici. Tout ce qui est entre les accolades <code>{ }</code> sera exécuté dans l'ordre.</li><li><code>return 0;</code> : à la fin, le programme renvoie 0 pour dire « tout s'est bien passé ».</li></ul>"
            },
            {
              "kind": "prose",
              "title": "Afficher avec printf",
              "body": "<p>Pour afficher du texte à l'écran, on utilise <code>printf</code>. Le texte à afficher se met entre guillemets : <code>printf(\"Bonjour\");</code>.</p><p>Le symbole <code>\\n</code> dans le texte signifie <strong>retour à la ligne</strong> (on saute une ligne). Il ne s'affiche pas comme deux caractères : il déplace le curseur sur la ligne suivante.</p><p>Attention : en C, chaque instruction se termine par un point-virgule <code>;</code>. C'est très important, on l'oublie souvent au début !</p>"
            },
            {
              "kind": "code-sample",
              "title": "Mon premier programme",
              "code": "#include <stdio.h>\n\nint main(void) {\n    // printf affiche le texte entre guillemets\n    printf(\"Bonjour le monde !\\n\");\n    return 0;\n}\n\n// Sortie affichee :\n// Bonjour le monde !"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Lis ce programme et prédis EXACTEMENT ce qu'il affiche à l'écran.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    printf(\"Salut !\\n\");\n    return 0;\n}",
              "expectedOutput": "Salut !",
              "hints": [
                "printf affiche le texte entre guillemets, sans les guillemets.",
                "\\n veut dire « passer à la ligne », il ne s'affiche pas."
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Ce programme contient deux appels à <code>printf</code>. Prédis la sortie complète (sur deux lignes).</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    printf(\"Ligne un\\n\");\n    printf(\"Ligne deux\\n\");\n    return 0;\n}",
              "expectedOutput": "Ligne un\nLigne deux",
              "hints": [
                "Les instructions s'exécutent dans l'ordre, de haut en bas.",
                "Chaque \\n fait passer à la ligne suivante."
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Ici, le premier <code>printf</code> n'a PAS de <code>\\n</code>. Que va afficher le programme ? Fais bien attention à savoir si les deux mots seront collés ou non.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    printf(\"Code\");\n    printf(\"cole\\n\");\n    return 0;\n}",
              "expectedOutput": "Codecole",
              "hints": [
                "Sans \\n, l'affichage continue sur la même ligne, juste après.",
                "« Code » puis « cole » donnent « Codecole »."
              ],
              "variants": [
                {
                  "prompt": "<p>Ici, le premier <code>printf</code> n'a PAS de <code>\\n</code>. Que va afficher le programme ? Fais bien attention à savoir si les deux mots seront collés ou non.</p>",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    printf(\"Code\");\n    printf(\"cole\\n\");\n    return 0;\n}",
                  "expectedOutput": "Codecole"
                },
                {
                  "prompt": "<p>Ici, le premier <code>printf</code> n'a PAS de <code>\\n</code>. Que va afficher le programme ? Fais bien attention à savoir si les deux mots seront collés ou non.</p>",
                  "expectedOutput": "pommecole\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    printf(\"pomme\");\n    printf(\"cole\\n\");\n    return 0;\n}"
                },
                {
                  "prompt": "<p>Ici, le premier <code>printf</code> n'a PAS de <code>\\n</code>. Que va afficher le programme ? Fais bien attention à savoir si les deux mots seront collés ou non.</p>",
                  "expectedOutput": "chatcole\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    printf(\"chat\");\n    printf(\"cole\\n\");\n    return 0;\n}"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "title": "Les bases : variables et calculs",
      "summary": "Stocker des informations dans des variables, choisir le bon type (int, float, char) et faire des opérations.",
      "lessons": [
        {
          "title": "Les variables et les types",
          "summary": "Comprendre ce qu'est une variable, pourquoi on choisit un type, et comment afficher sa valeur avec printf.",
          "estMinutes": 18,
          "steps": [
            {
              "kind": "prose",
              "title": "À quoi sert une variable ?",
              "body": "<p>Une <strong>variable</strong> est une petite boîte dans la mémoire de l'ordinateur, avec un nom, dans laquelle on range une valeur. Cela permet de <em>garder</em> une information pour la réutiliser plus tard.</p><p>En C, on doit toujours <strong>déclarer</strong> une variable avant de l'utiliser, en précisant son <strong>type</strong> (la nature de ce qu'elle contient). Le type aide l'ordinateur à savoir combien de place réserver et comment traiter la valeur.</p>"
            },
            {
              "kind": "prose",
              "title": "Les trois types de base",
              "body": "<ul><li><code>int</code> : un nombre <strong>entier</strong> (sans virgule), comme 5, 0, -12.</li><li><code>float</code> : un nombre <strong>à virgule</strong> (décimal), comme 3.14 ou 1.5.</li><li><code>char</code> : un <strong>seul caractère</strong>, écrit entre apostrophes, comme <code>'A'</code> ou <code>'z'</code>.</li></ul><p>Exemple de déclaration : <code>int age = 25;</code> crée une variable nommée <code>age</code> de type entier qui vaut 25.</p>"
            },
            {
              "kind": "prose",
              "title": "Afficher une variable avec printf",
              "body": "<p>Pour afficher la valeur d'une variable, on met un <strong>symbole de format</strong> dans le texte, et on donne la variable après la virgule :</p><ul><li><code>%d</code> pour un <code>int</code> (nombre entier).</li><li><code>%f</code> pour un <code>float</code> (nombre à virgule). Par défaut, il s'affiche avec 6 chiffres après la virgule.</li><li><code>%c</code> pour un <code>char</code> (un caractère).</li></ul><p>Exemple : <code>printf(\"J'ai %d ans\\n\", age);</code> remplace <code>%d</code> par la valeur de <code>age</code>.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Déclarer et afficher",
              "code": "#include <stdio.h>\n\nint main(void) {\n    int age = 25;\n    char initiale = 'K';\n    printf(\"Age : %d\\n\", age);\n    printf(\"Initiale : %c\\n\", initiale);\n    return 0;\n}\n\n// Sortie :\n// Age : 25\n// Initiale : K"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Prédis la sortie de ce programme qui affiche un entier.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int x = 7;\n    printf(\"x vaut %d\\n\", x);\n    return 0;\n}",
              "expectedOutput": "x vaut 7",
              "hints": [
                "%d est remplacé par la valeur de la variable donnée après la virgule.",
                "Ici x vaut 7."
              ],
              "variants": [
                {
                  "prompt": "<p>Prédis la sortie de ce programme qui affiche un entier.</p>",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int x = 7;\n    printf(\"x vaut %d\\n\", x);\n    return 0;\n}",
                  "expectedOutput": "x vaut 7"
                },
                {
                  "prompt": "<p>Prédis la sortie de ce programme qui affiche un entier.</p>",
                  "expectedOutput": "x vaut 8\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int x = 8;\n    printf(\"x vaut %d\\n\", x);\n    return 0;\n}"
                },
                {
                  "prompt": "<p>Prédis la sortie de ce programme qui affiche un entier.</p>",
                  "expectedOutput": "x vaut 9\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int x = 9;\n    printf(\"x vaut %d\\n\", x);\n    return 0;\n}"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Ce programme affiche deux variables dans le même <code>printf</code>. Les valeurs remplacent les <code>%d</code> dans l'ordre. Prédis la sortie.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int a = 3;\n    int b = 8;\n    printf(\"a = %d et b = %d\\n\", a, b);\n    return 0;\n}",
              "expectedOutput": "a = 3 et b = 8",
              "hints": [
                "Le premier %d prend la première variable (a), le second prend b.",
                "a vaut 3, b vaut 8."
              ],
              "variants": [
                {
                  "prompt": "<p>Ce programme affiche deux variables dans le même <code>printf</code>. Les valeurs remplacent les <code>%d</code> dans l'ordre. Prédis la sortie.</p>",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int a = 3;\n    int b = 8;\n    printf(\"a = %d et b = %d\\n\", a, b);\n    return 0;\n}",
                  "expectedOutput": "a = 3 et b = 8"
                },
                {
                  "prompt": "<p>Ce programme affiche deux variables dans le même <code>printf</code>. Les valeurs remplacent les <code>%d</code> dans l'ordre. Prédis la sortie.</p>",
                  "expectedOutput": "a = 4 et b = 8\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int a = 4;\n    int b = 8;\n    printf(\"a = %d et b = %d\\n\", a, b);\n    return 0;\n}"
                },
                {
                  "prompt": "<p>Ce programme affiche deux variables dans le même <code>printf</code>. Les valeurs remplacent les <code>%d</code> dans l'ordre. Prédis la sortie.</p>",
                  "expectedOutput": "a = 5 et b = 8\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int a = 5;\n    int b = 8;\n    printf(\"a = %d et b = %d\\n\", a, b);\n    return 0;\n}"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Un caractère se range dans un <code>char</code> et s'affiche avec <code>%c</code>. Que va afficher ce programme ?</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    char lettre = 'B';\n    printf(\"Note : %c\\n\", lettre);\n    return 0;\n}",
              "expectedOutput": "Note : B",
              "hints": [
                "%c affiche le caractère stocké, ici 'B'.",
                "Les apostrophes ne s'affichent pas."
              ]
            }
          ]
        },
        {
          "title": "Les opérations",
          "summary": "Faire des calculs en C : addition, soustraction, multiplication, et la division entière qui réserve des surprises.",
          "estMinutes": 18,
          "steps": [
            {
              "kind": "prose",
              "title": "Les opérateurs arithmétiques",
              "body": "<p>Le C connaît les opérations classiques :</p><ul><li><code>+</code> addition, <code>-</code> soustraction, <code>*</code> multiplication.</li><li><code>/</code> division.</li><li><code>%</code> le <strong>modulo</strong> : le <em>reste</em> d'une division entière. Par exemple <code>7 % 3</code> vaut 1 (car 7 = 2×3 + 1).</li></ul><p>On peut ranger le résultat d'un calcul dans une variable : <code>int somme = a + b;</code>.</p>"
            },
            {
              "kind": "prose",
              "title": "Attention à la division entre entiers",
              "body": "<p>Un piège classique du C : quand on divise deux <strong>entiers</strong> avec <code>/</code>, le résultat est aussi un entier. La partie après la virgule est <strong>supprimée</strong> (pas arrondie).</p><p>Ainsi <code>7 / 2</code> vaut <strong>3</strong> et non 3.5, parce que 7 et 2 sont des entiers. C'est très important à retenir pour bien prédire la sortie.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Quelques calculs",
              "code": "#include <stdio.h>\n\nint main(void) {\n    int a = 10;\n    int b = 3;\n    printf(\"Somme : %d\\n\", a + b);\n    printf(\"Division : %d\\n\", a / b);\n    printf(\"Reste : %d\\n\", a % b);\n    return 0;\n}\n\n// Sortie :\n// Somme : 13\n// Division : 3\n// Reste : 1"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Prédis le résultat de cette addition.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int a = 6;\n    int b = 9;\n    printf(\"%d\\n\", a + b);\n    return 0;\n}",
              "expectedOutput": "15",
              "hints": [
                "On affiche directement le résultat de a + b.",
                "6 + 9 = 15."
              ],
              "variants": [
                {
                  "prompt": "<p>Prédis le résultat de cette addition.</p>",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int a = 6;\n    int b = 9;\n    printf(\"%d\\n\", a + b);\n    return 0;\n}",
                  "expectedOutput": "15"
                },
                {
                  "prompt": "<p>Prédis le résultat de cette addition.</p>",
                  "expectedOutput": "16\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int a = 7;\n    int b = 9;\n    printf(\"%d\\n\", a + b);\n    return 0;\n}"
                },
                {
                  "prompt": "<p>Prédis le résultat de cette addition.</p>",
                  "expectedOutput": "17\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int a = 8;\n    int b = 9;\n    printf(\"%d\\n\", a + b);\n    return 0;\n}"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Ici on multiplie. Que va afficher le programme ?</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int x = 4;\n    int y = 5;\n    int p = x * y;\n    printf(\"Produit = %d\\n\", p);\n    return 0;\n}",
              "expectedOutput": "Produit = 20",
              "hints": [
                "p reçoit le résultat de x * y.",
                "4 × 5 = 20."
              ],
              "variants": [
                {
                  "prompt": "<p>Ici on multiplie. Que va afficher le programme ?</p>",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int x = 4;\n    int y = 5;\n    int p = x * y;\n    printf(\"Produit = %d\\n\", p);\n    return 0;\n}",
                  "expectedOutput": "Produit = 20"
                },
                {
                  "prompt": "<p>Ici on multiplie. Que va afficher le programme ?</p>",
                  "expectedOutput": "Produit = 25\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int x = 5;\n    int y = 5;\n    int p = x * y;\n    printf(\"Produit = %d\\n\", p);\n    return 0;\n}"
                },
                {
                  "prompt": "<p>Ici on multiplie. Que va afficher le programme ?</p>",
                  "expectedOutput": "Produit = 30\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int x = 6;\n    int y = 5;\n    int p = x * y;\n    printf(\"Produit = %d\\n\", p);\n    return 0;\n}"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Attention au piège ! C'est une division entre deux entiers. Prédis la sortie.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int a = 7;\n    int b = 2;\n    printf(\"%d\\n\", a / b);\n    return 0;\n}",
              "expectedOutput": "3",
              "hints": [
                "Entre deux entiers, la division supprime la partie après la virgule.",
                "7 / 2 donne 3 (et non 3.5)."
              ],
              "variants": [
                {
                  "prompt": "<p>Attention au piège ! C'est une division entre deux entiers. Prédis la sortie.</p>",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int a = 7;\n    int b = 2;\n    printf(\"%d\\n\", a / b);\n    return 0;\n}",
                  "expectedOutput": "3"
                },
                {
                  "prompt": "<p>Attention au piège ! C'est une division entre deux entiers. Prédis la sortie.</p>",
                  "expectedOutput": "4\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int a = 8;\n    int b = 2;\n    printf(\"%d\\n\", a / b);\n    return 0;\n}"
                },
                {
                  "prompt": "<p>Attention au piège ! C'est une division entre deux entiers. Prédis la sortie.</p>",
                  "expectedOutput": "5\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int a = 10;\n    int b = 2;\n    printf(\"%d\\n\", a / b);\n    return 0;\n}"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Combine plusieurs notions : division entière et modulo. Prédis les deux lignes affichées.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int total = 17;\n    printf(\"Quotient : %d\\n\", total / 5);\n    printf(\"Reste : %d\\n\", total % 5);\n    return 0;\n}",
              "expectedOutput": "Quotient : 3\nReste : 2",
              "hints": [
                "17 / 5 = 3 (division entière).",
                "17 % 5 = 2 car 17 = 3×5 + 2."
              ],
              "variants": [
                {
                  "prompt": "<p>Combine plusieurs notions : division entière et modulo. Prédis les deux lignes affichées.</p>",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int total = 17;\n    printf(\"Quotient : %d\\n\", total / 5);\n    printf(\"Reste : %d\\n\", total % 5);\n    return 0;\n}",
                  "expectedOutput": "Quotient : 3\nReste : 2"
                },
                {
                  "prompt": "<p>Combine plusieurs notions : division entière et modulo. Prédis les deux lignes affichées.</p>",
                  "expectedOutput": "Quotient : 3\nReste : 3\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int total = 18;\n    printf(\"Quotient : %d\\n\", total / 5);\n    printf(\"Reste : %d\\n\", total % 5);\n    return 0;\n}"
                },
                {
                  "prompt": "<p>Combine plusieurs notions : division entière et modulo. Prédis les deux lignes affichées.</p>",
                  "expectedOutput": "Quotient : 3\nReste : 4\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int total = 19;\n    printf(\"Quotient : %d\\n\", total / 5);\n    printf(\"Reste : %d\\n\", total % 5);\n    return 0;\n}"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "title": "Logique et boucles",
      "summary": "Faire des choix avec if/else et répéter des actions avec les boucles for et while.",
      "lessons": [
        {
          "title": "Les conditions if / else",
          "summary": "Permettre au programme de prendre des décisions selon que quelque chose est vrai ou faux.",
          "estMinutes": 18,
          "steps": [
            {
              "kind": "prose",
              "title": "Prendre une décision",
              "body": "<p>Souvent, un programme doit <strong>choisir</strong> quoi faire selon une situation. C'est le rôle de <code>if</code> (« si ») et <code>else</code> (« sinon »).</p><p>On écrit une <strong>condition</strong> entre parenthèses. Si elle est vraie, le bloc du <code>if</code> s'exécute ; sinon, c'est le bloc du <code>else</code>.</p><p>Exemple : <code>if (age &gt;= 18) { ... } else { ... }</code>.</p>"
            },
            {
              "kind": "prose",
              "title": "Les opérateurs de comparaison",
              "body": "<ul><li><code>==</code> égal à (attention : deux signes égal, pas un seul !).</li><li><code>!=</code> différent de.</li><li><code>&lt;</code> plus petit que, <code>&gt;</code> plus grand que.</li><li><code>&lt;=</code> plus petit ou égal, <code>&gt;=</code> plus grand ou égal.</li></ul><p>Une erreur fréquente : écrire <code>=</code> (qui sert à ranger une valeur) au lieu de <code>==</code> (qui compare). Sois vigilant !</p>"
            },
            {
              "kind": "code-sample",
              "title": "Majeur ou mineur ?",
              "code": "#include <stdio.h>\n\nint main(void) {\n    int age = 20;\n    if (age >= 18) {\n        printf(\"Majeur\\n\");\n    } else {\n        printf(\"Mineur\\n\");\n    }\n    return 0;\n}\n\n// age vaut 20, donc 20 >= 18 est vrai\n// Sortie :\n// Majeur"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Lis bien la valeur de la variable, puis prédis quelle branche s'exécute.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int note = 12;\n    if (note >= 10) {\n        printf(\"Admis\\n\");\n    } else {\n        printf(\"Recale\\n\");\n    }\n    return 0;\n}",
              "expectedOutput": "Admis",
              "hints": [
                "note vaut 12. Est-ce que 12 >= 10 est vrai ?",
                "Oui, donc on entre dans le bloc du if."
              ],
              "variants": [
                {
                  "prompt": "<p>Lis bien la valeur de la variable, puis prédis quelle branche s'exécute.</p>",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int note = 12;\n    if (note >= 10) {\n        printf(\"Admis\\n\");\n    } else {\n        printf(\"Recale\\n\");\n    }\n    return 0;\n}",
                  "expectedOutput": "Admis"
                },
                {
                  "prompt": "<p>Lis bien la valeur de la variable, puis prédis quelle branche s'exécute.</p>",
                  "expectedOutput": "Recale\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int note = 12;\n    if (note >= 13) {\n        printf(\"Admis\\n\");\n    } else {\n        printf(\"Recale\\n\");\n    }\n    return 0;\n}"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Ici la condition utilise <code>==</code> (égalité). Prédis la sortie.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int x = 5;\n    if (x == 3) {\n        printf(\"Trois\\n\");\n    } else {\n        printf(\"Pas trois\\n\");\n    }\n    return 0;\n}",
              "expectedOutput": "Pas trois",
              "hints": [
                "x vaut 5, donc x == 3 est faux.",
                "Quand le if est faux, c'est le else qui s'exécute."
              ],
              "variants": [
                {
                  "prompt": "<p>Ici la condition utilise <code>==</code> (égalité). Prédis la sortie.</p>",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int x = 5;\n    if (x == 3) {\n        printf(\"Trois\\n\");\n    } else {\n        printf(\"Pas trois\\n\");\n    }\n    return 0;\n}",
                  "expectedOutput": "Pas trois"
                },
                {
                  "prompt": "<p>Ici la condition utilise <code>==</code> (égalité). Prédis la sortie.</p>",
                  "expectedOutput": "Trois\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int x = 5;\n    if (x == 5) {\n        printf(\"Trois\\n\");\n    } else {\n        printf(\"Pas trois\\n\");\n    }\n    return 0;\n}"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Plusieurs cas avec <code>else if</code>. Suis le programme pas à pas et prédis ce qui s'affiche.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int temp = 25;\n    if (temp < 0) {\n        printf(\"Gele\\n\");\n    } else if (temp < 20) {\n        printf(\"Frais\\n\");\n    } else {\n        printf(\"Chaud\\n\");\n    }\n    return 0;\n}",
              "expectedOutput": "Chaud",
              "hints": [
                "temp vaut 25. 25 < 0 est faux, 25 < 20 est faux aussi.",
                "On tombe donc dans le else final."
              ]
            }
          ]
        },
        {
          "title": "La boucle for",
          "summary": "Répéter une action un nombre connu de fois grâce à la boucle for.",
          "estMinutes": 18,
          "steps": [
            {
              "kind": "prose",
              "title": "Pourquoi une boucle ?",
              "body": "<p>Imagine devoir afficher les nombres de 1 à 100. Écrire 100 <code>printf</code> serait pénible. Une <strong>boucle</strong> permet de répéter automatiquement une action.</p><p>La boucle <code>for</code> est idéale quand on sait <strong>combien de fois</strong> répéter. Elle s'écrit en trois parties séparées par des points-virgules :</p><p><code>for (initialisation ; condition ; mise à jour)</code></p>"
            },
            {
              "kind": "prose",
              "title": "Comment lire un for",
              "body": "<p>Prenons <code>for (int i = 0; i &lt; 3; i++)</code> :</p><ol><li><strong>Initialisation</strong> : <code>int i = 0</code>, exécutée une seule fois au début.</li><li><strong>Condition</strong> : <code>i &lt; 3</code>, vérifiée avant chaque tour. Si elle est vraie, on entre dans la boucle.</li><li><strong>Mise à jour</strong> : <code>i++</code> (ajoute 1 à i), exécutée à la fin de chaque tour.</li></ol><p>Ici, i prend les valeurs 0, 1, 2 : la boucle tourne <strong>3 fois</strong>. (<code>i++</code> est un raccourci pour <code>i = i + 1</code>.)</p>"
            },
            {
              "kind": "code-sample",
              "title": "Compter de 1 à 3",
              "code": "#include <stdio.h>\n\nint main(void) {\n    for (int i = 1; i <= 3; i++) {\n        printf(\"Tour %d\\n\", i);\n    }\n    return 0;\n}\n\n// i prend 1, puis 2, puis 3\n// Sortie :\n// Tour 1\n// Tour 2\n// Tour 3"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Cette boucle commence à 0. Prédis toutes les lignes affichées.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    for (int i = 0; i < 3; i++) {\n        printf(\"%d\\n\", i);\n    }\n    return 0;\n}",
              "expectedOutput": "0\n1\n2",
              "hints": [
                "i démarre à 0 et continue tant que i < 3.",
                "i prend donc 0, 1, 2 (et s'arrête avant 3)."
              ],
              "variants": [
                {
                  "prompt": "<p>Cette boucle commence à 0. Prédis toutes les lignes affichées.</p>",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    for (int i = 0; i < 3; i++) {\n        printf(\"%d\\n\", i);\n    }\n    return 0;\n}",
                  "expectedOutput": "0\n1\n2"
                },
                {
                  "prompt": "<p>Cette boucle commence à 0. Prédis toutes les lignes affichées.</p>",
                  "expectedOutput": "1\n2\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    for (int i = 1; i < 3; i++) {\n        printf(\"%d\\n\", i);\n    }\n    return 1;\n}"
                },
                {
                  "prompt": "<p>Cette boucle commence à 0. Prédis toutes les lignes affichées.</p>",
                  "expectedOutput": "2\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    for (int i = 2; i < 3; i++) {\n        printf(\"%d\\n\", i);\n    }\n    return 2;\n}"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Ici on additionne dans une variable <code>somme</code> à chaque tour. Quelle est la sortie finale ?</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int somme = 0;\n    for (int i = 1; i <= 4; i++) {\n        somme = somme + i;\n    }\n    printf(\"Total : %d\\n\", somme);\n    return 0;\n}",
              "expectedOutput": "Total : 10",
              "hints": [
                "On ajoute i à somme à chaque tour : 1, puis 2, puis 3, puis 4.",
                "1 + 2 + 3 + 4 = 10."
              ],
              "variants": [
                {
                  "prompt": "<p>Ici on additionne dans une variable <code>somme</code> à chaque tour. Quelle est la sortie finale ?</p>",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int somme = 0;\n    for (int i = 1; i <= 4; i++) {\n        somme = somme + i;\n    }\n    printf(\"Total : %d\\n\", somme);\n    return 0;\n}",
                  "expectedOutput": "Total : 10"
                },
                {
                  "prompt": "<p>Ici on additionne dans une variable <code>somme</code> à chaque tour. Quelle est la sortie finale ?</p>",
                  "expectedOutput": "Total : 11\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int somme = 1;\n    for (int i = 1; i <= 4; i++) {\n        somme = somme + i;\n    }\n    printf(\"Total : %d\\n\", somme);\n    return 1;\n}"
                },
                {
                  "prompt": "<p>Ici on additionne dans une variable <code>somme</code> à chaque tour. Quelle est la sortie finale ?</p>",
                  "expectedOutput": "Total : 12\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int somme = 2;\n    for (int i = 1; i <= 4; i++) {\n        somme = somme + i;\n    }\n    printf(\"Total : %d\\n\", somme);\n    return 2;\n}"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>La mise à jour est <code>i = i + 2</code> : i avance de 2 en 2. Prédis la sortie.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    for (int i = 0; i <= 6; i = i + 2) {\n        printf(\"%d\\n\", i);\n    }\n    return 0;\n}",
              "expectedOutput": "0\n2\n4\n6",
              "hints": [
                "i part de 0 et augmente de 2 à chaque tour.",
                "i prend 0, 2, 4, 6 et s'arrête (8 > 6)."
              ],
              "variants": [
                {
                  "prompt": "<p>La mise à jour est <code>i = i + 2</code> : i avance de 2 en 2. Prédis la sortie.</p>",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    for (int i = 0; i <= 6; i = i + 2) {\n        printf(\"%d\\n\", i);\n    }\n    return 0;\n}",
                  "expectedOutput": "0\n2\n4\n6"
                },
                {
                  "prompt": "<p>La mise à jour est <code>i = i + 2</code> : i avance de 2 en 2. Prédis la sortie.</p>",
                  "expectedOutput": "1\n3\n5\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    for (int i = 1; i <= 6; i = i + 2) {\n        printf(\"%d\\n\", i);\n    }\n    return 1;\n}"
                },
                {
                  "prompt": "<p>La mise à jour est <code>i = i + 2</code> : i avance de 2 en 2. Prédis la sortie.</p>",
                  "expectedOutput": "2\n4\n6\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    for (int i = 2; i <= 6; i = i + 2) {\n        printf(\"%d\\n\", i);\n    }\n    return 2;\n}"
                }
              ]
            }
          ]
        },
        {
          "title": "La boucle while",
          "summary": "Répéter tant qu'une condition reste vraie, sans forcément connaître le nombre de tours à l'avance.",
          "estMinutes": 15,
          "steps": [
            {
              "kind": "prose",
              "title": "Répéter tant que…",
              "body": "<p>La boucle <code>while</code> (« tant que ») répète un bloc <strong>tant qu'une condition est vraie</strong>. On l'utilise quand on ne sait pas forcément à l'avance combien de tours il faudra.</p><p>Elle s'écrit : <code>while (condition) { ... }</code>. La condition est testée avant chaque tour. Dès qu'elle devient fausse, la boucle s'arrête.</p>"
            },
            {
              "kind": "prose",
              "title": "Attention à la boucle infinie",
              "body": "<p>Il faut absolument que quelque chose change à l'intérieur de la boucle pour que la condition finisse par devenir fausse. Sinon, le programme tourne <strong>à l'infini</strong> et ne s'arrête jamais !</p><p>En général, on modifie une variable de comptage à chaque tour (par exemple <code>i++</code> ou <code>n = n - 1</code>).</p>"
            },
            {
              "kind": "code-sample",
              "title": "Compte à rebours",
              "code": "#include <stdio.h>\n\nint main(void) {\n    int n = 3;\n    while (n > 0) {\n        printf(\"%d\\n\", n);\n        n = n - 1;\n    }\n    printf(\"Partez !\\n\");\n    return 0;\n}\n\n// Sortie :\n// 3\n// 2\n// 1\n// Partez !"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Suis la variable <code>i</code> tour après tour, et prédis la sortie complète.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int i = 1;\n    while (i <= 3) {\n        printf(\"%d\\n\", i);\n        i++;\n    }\n    return 0;\n}",
              "expectedOutput": "1\n2\n3",
              "hints": [
                "i démarre à 1 et augmente de 1 à chaque tour.",
                "La boucle s'arrête quand i dépasse 3."
              ],
              "variants": [
                {
                  "prompt": "<p>Suis la variable <code>i</code> tour après tour, et prédis la sortie complète.</p>",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int i = 1;\n    while (i <= 3) {\n        printf(\"%d\\n\", i);\n        i++;\n    }\n    return 0;\n}",
                  "expectedOutput": "1\n2\n3"
                },
                {
                  "prompt": "<p>Suis la variable <code>i</code> tour après tour, et prédis la sortie complète.</p>",
                  "expectedOutput": "2\n3\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int i = 2;\n    while (i <= 3) {\n        printf(\"%d\\n\", i);\n        i++;\n    }\n    return 0;\n}"
                },
                {
                  "prompt": "<p>Suis la variable <code>i</code> tour après tour, et prédis la sortie complète.</p>",
                  "expectedOutput": "3\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int i = 3;\n    while (i <= 3) {\n        printf(\"%d\\n\", i);\n        i++;\n    }\n    return 0;\n}"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Ici on retire 3 à chaque tour. Combien de lignes seront affichées et lesquelles ?</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n = 10;\n    while (n > 0) {\n        printf(\"%d\\n\", n);\n        n = n - 3;\n    }\n    return 0;\n}",
              "expectedOutput": "10\n7\n4\n1",
              "hints": [
                "n part de 10 et perd 3 à chaque tour : 10, 7, 4, 1.",
                "Après 1, n vaut -2 : la condition n > 0 devient fausse, on s'arrête."
              ],
              "variants": [
                {
                  "prompt": "<p>Ici on retire 3 à chaque tour. Combien de lignes seront affichées et lesquelles ?</p>",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n = 10;\n    while (n > 0) {\n        printf(\"%d\\n\", n);\n        n = n - 3;\n    }\n    return 0;\n}",
                  "expectedOutput": "10\n7\n4\n1"
                },
                {
                  "prompt": "<p>Ici on retire 3 à chaque tour. Combien de lignes seront affichées et lesquelles ?</p>",
                  "expectedOutput": "11\n8\n5\n2\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n = 11;\n    while (n > 0) {\n        printf(\"%d\\n\", n);\n        n = n - 3;\n    }\n    return 0;\n}"
                },
                {
                  "prompt": "<p>Ici on retire 3 à chaque tour. Combien de lignes seront affichées et lesquelles ?</p>",
                  "expectedOutput": "12\n9\n6\n3\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n = 12;\n    while (n > 0) {\n        printf(\"%d\\n\", n);\n        n = n - 3;\n    }\n    return 0;\n}"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>La condition est fausse dès le départ. Que va afficher le programme ?</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int x = 5;\n    while (x < 3) {\n        printf(\"Dedans\\n\");\n        x++;\n    }\n    printf(\"Fin\\n\");\n    return 0;\n}",
              "expectedOutput": "Fin",
              "hints": [
                "x vaut 5, donc x < 3 est faux immédiatement.",
                "On n'entre jamais dans la boucle : seul « Fin » s'affiche."
              ],
              "variants": [
                {
                  "prompt": "<p>La condition est fausse dès le départ. Que va afficher le programme ?</p>",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int x = 5;\n    while (x < 3) {\n        printf(\"Dedans\\n\");\n        x++;\n    }\n    printf(\"Fin\\n\");\n    return 0;\n}",
                  "expectedOutput": "Fin"
                },
                {
                  "prompt": "<p>La condition est fausse dès le départ. Que va afficher le programme ?</p>",
                  "expectedOutput": "Dedans\nFin\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int x = 5;\n    while (x < 6) {\n        printf(\"Dedans\\n\");\n        x++;\n    }\n    printf(\"Fin\\n\");\n    return 0;\n}"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "title": "Tableaux et algorithmique",
      "summary": "Stocker plusieurs valeurs dans un tableau et écrire de petits algorithmes : parcours, somme, maximum.",
      "lessons": [
        {
          "title": "Découvrir les tableaux",
          "summary": "Ranger plusieurs valeurs du même type dans une seule structure et accéder à chacune par son indice.",
          "estMinutes": 18,
          "steps": [
            {
              "kind": "prose",
              "title": "Un tableau, c'est plusieurs cases",
              "body": "<p>Jusqu'ici, une variable contenait une seule valeur. Un <strong>tableau</strong> permet de ranger <em>plusieurs</em> valeurs du même type, à la suite, sous un seul nom.</p><p>On le déclare ainsi : <code>int notes[3] = {12, 15, 8};</code>. Ce tableau a 3 cases contenant 12, 15 et 8.</p>"
            },
            {
              "kind": "prose",
              "title": "Les indices commencent à 0",
              "body": "<p>Pour accéder à une case, on utilise un <strong>indice</strong> entre crochets. Point essentiel : en C, <strong>on compte à partir de 0</strong> !</p><ul><li><code>notes[0]</code> est la 1re case (vaut 12).</li><li><code>notes[1]</code> est la 2e case (vaut 15).</li><li><code>notes[2]</code> est la 3e et dernière case (vaut 8).</li></ul><p>Un tableau de taille 3 a donc des indices valides de 0 à 2. C'est une source d'erreurs très fréquente : pense bien à décaler de 1.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Lire des cases",
              "code": "#include <stdio.h>\n\nint main(void) {\n    int t[3] = {12, 15, 8};\n    printf(\"Premiere : %d\\n\", t[0]);\n    printf(\"Derniere : %d\\n\", t[2]);\n    return 0;\n}\n\n// Sortie :\n// Premiere : 12\n// Derniere : 8"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Rappelle-toi que les indices commencent à 0. Prédis la sortie.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[4] = {5, 10, 15, 20};\n    printf(\"%d\\n\", t[1]);\n    return 0;\n}",
              "expectedOutput": "10",
              "hints": [
                "t[0] = 5, t[1] = 10, t[2] = 15, t[3] = 20.",
                "On demande t[1], soit la deuxième case."
              ],
              "variants": [
                {
                  "prompt": "<p>Rappelle-toi que les indices commencent à 0. Prédis la sortie.</p>",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[4] = {5, 10, 15, 20};\n    printf(\"%d\\n\", t[1]);\n    return 0;\n}",
                  "expectedOutput": "10"
                },
                {
                  "prompt": "<p>Rappelle-toi que les indices commencent à 0. Prédis la sortie.</p>",
                  "expectedOutput": "11\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[4] = {5, 11, 15, 20};\n    printf(\"%d\\n\", t[1]);\n    return 0;\n}"
                },
                {
                  "prompt": "<p>Rappelle-toi que les indices commencent à 0. Prédis la sortie.</p>",
                  "expectedOutput": "12\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[4] = {5, 12, 15, 20};\n    printf(\"%d\\n\", t[1]);\n    return 0;\n}"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Le programme affiche deux cases puis modifie une valeur. Prédis les deux lignes.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[3] = {1, 2, 3};\n    t[0] = 9;\n    printf(\"%d\\n\", t[0]);\n    printf(\"%d\\n\", t[2]);\n    return 0;\n}",
              "expectedOutput": "9\n3",
              "hints": [
                "On change t[0] : il vaut maintenant 9.",
                "t[2] n'a pas changé, il vaut toujours 3."
              ],
              "variants": [
                {
                  "prompt": "<p>Le programme affiche deux cases puis modifie une valeur. Prédis les deux lignes.</p>",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[3] = {1, 2, 3};\n    t[0] = 9;\n    printf(\"%d\\n\", t[0]);\n    printf(\"%d\\n\", t[2]);\n    return 0;\n}",
                  "expectedOutput": "9\n3"
                },
                {
                  "prompt": "<p>Le programme affiche deux cases puis modifie une valeur. Prédis les deux lignes.</p>",
                  "expectedOutput": "9\n4\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[4] = {1, 2, 4};\n    t[0] = 9;\n    printf(\"%d\\n\", t[0]);\n    printf(\"%d\\n\", t[2]);\n    return 0;\n}"
                },
                {
                  "prompt": "<p>Le programme affiche deux cases puis modifie une valeur. Prédis les deux lignes.</p>",
                  "expectedOutput": "9\n5\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[5] = {1, 2, 5};\n    t[0] = 9;\n    printf(\"%d\\n\", t[0]);\n    printf(\"%d\\n\", t[2]);\n    return 0;\n}"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>On additionne deux cases du tableau. Que va afficher le programme ?</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[3] = {4, 7, 2};\n    int s = t[0] + t[2];\n    printf(\"Somme : %d\\n\", s);\n    return 0;\n}",
              "expectedOutput": "Somme : 6",
              "hints": [
                "t[0] vaut 4 et t[2] vaut 2.",
                "4 + 2 = 6."
              ],
              "variants": [
                {
                  "prompt": "<p>On additionne deux cases du tableau. Que va afficher le programme ?</p>",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[3] = {4, 7, 2};\n    int s = t[0] + t[2];\n    printf(\"Somme : %d\\n\", s);\n    return 0;\n}",
                  "expectedOutput": "Somme : 6"
                },
                {
                  "prompt": "<p>On additionne deux cases du tableau. Que va afficher le programme ?</p>",
                  "expectedOutput": "Somme : 7\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[3] = {5, 7, 2};\n    int s = t[0] + t[2];\n    printf(\"Somme : %d\\n\", s);\n    return 0;\n}"
                },
                {
                  "prompt": "<p>On additionne deux cases du tableau. Que va afficher le programme ?</p>",
                  "expectedOutput": "Somme : 8\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[3] = {6, 7, 2};\n    int s = t[0] + t[2];\n    printf(\"Somme : %d\\n\", s);\n    return 0;\n}"
                }
              ]
            }
          ]
        },
        {
          "title": "Parcourir un tableau",
          "summary": "Combiner tableau et boucle for pour traiter toutes les cases : afficher, additionner, compter.",
          "estMinutes": 18,
          "steps": [
            {
              "kind": "prose",
              "title": "Tableau + boucle = parcours",
              "body": "<p>La vraie puissance des tableaux apparaît avec les boucles. En faisant varier l'indice <code>i</code> de 0 jusqu'à la taille moins 1, on peut <strong>parcourir</strong> chaque case automatiquement.</p><p>C'est la base de l'<strong>algorithmique</strong> : appliquer un même traitement à toutes les valeurs (les afficher, les additionner, en chercher une, etc.).</p>"
            },
            {
              "kind": "prose",
              "title": "Calculer une somme",
              "body": "<p>Un grand classique : faire la <strong>somme</strong> des valeurs d'un tableau. La méthode :</p><ol><li>On part d'un total à 0 : <code>int somme = 0;</code>.</li><li>On parcourt le tableau avec une boucle.</li><li>À chaque case, on ajoute sa valeur au total : <code>somme = somme + t[i];</code>.</li></ol><p>À la fin de la boucle, <code>somme</code> contient le total de toutes les cases.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Somme des éléments",
              "code": "#include <stdio.h>\n\nint main(void) {\n    int t[4] = {2, 4, 6, 8};\n    int somme = 0;\n    for (int i = 0; i < 4; i++) {\n        somme = somme + t[i];\n    }\n    printf(\"Somme : %d\\n\", somme);\n    return 0;\n}\n\n// 2 + 4 + 6 + 8 = 20\n// Sortie :\n// Somme : 20"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Le programme affiche chaque case une par une. Prédis toutes les lignes.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[3] = {11, 22, 33};\n    for (int i = 0; i < 3; i++) {\n        printf(\"%d\\n\", t[i]);\n    }\n    return 0;\n}",
              "expectedOutput": "11\n22\n33",
              "hints": [
                "i prend 0, 1, 2 et on affiche t[i] à chaque tour.",
                "On affiche donc 11, puis 22, puis 33."
              ],
              "variants": [
                {
                  "prompt": "<p>Le programme affiche chaque case une par une. Prédis toutes les lignes.</p>",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[3] = {11, 22, 33};\n    for (int i = 0; i < 3; i++) {\n        printf(\"%d\\n\", t[i]);\n    }\n    return 0;\n}",
                  "expectedOutput": "11\n22\n33"
                },
                {
                  "prompt": "<p>Le programme affiche chaque case une par une. Prédis toutes les lignes.</p>",
                  "expectedOutput": "12\n22\n33\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[3] = {12, 22, 33};\n    for (int i = 0; i < 3; i++) {\n        printf(\"%d\\n\", t[i]);\n    }\n    return 0;\n}"
                },
                {
                  "prompt": "<p>Le programme affiche chaque case une par une. Prédis toutes les lignes.</p>",
                  "expectedOutput": "13\n22\n33\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[3] = {13, 22, 33};\n    for (int i = 0; i < 3; i++) {\n        printf(\"%d\\n\", t[i]);\n    }\n    return 0;\n}"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Calcule mentalement la somme des cases du tableau. Quelle est la sortie ?</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[5] = {1, 3, 5, 7, 9};\n    int somme = 0;\n    for (int i = 0; i < 5; i++) {\n        somme = somme + t[i];\n    }\n    printf(\"%d\\n\", somme);\n    return 0;\n}",
              "expectedOutput": "25",
              "hints": [
                "On additionne toutes les cases : 1 + 3 + 5 + 7 + 9.",
                "Le total est 25."
              ],
              "variants": [
                {
                  "prompt": "<p>Calcule mentalement la somme des cases du tableau. Quelle est la sortie ?</p>",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[5] = {1, 3, 5, 7, 9};\n    int somme = 0;\n    for (int i = 0; i < 5; i++) {\n        somme = somme + t[i];\n    }\n    printf(\"%d\\n\", somme);\n    return 0;\n}",
                  "expectedOutput": "25"
                },
                {
                  "prompt": "<p>Calcule mentalement la somme des cases du tableau. Quelle est la sortie ?</p>",
                  "expectedOutput": "26\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[5] = {2, 3, 5, 7, 9};\n    int somme = 0;\n    for (int i = 0; i < 5; i++) {\n        somme = somme + t[i];\n    }\n    printf(\"%d\\n\", somme);\n    return 0;\n}"
                },
                {
                  "prompt": "<p>Calcule mentalement la somme des cases du tableau. Quelle est la sortie ?</p>",
                  "expectedOutput": "27\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[5] = {3, 3, 5, 7, 9};\n    int somme = 0;\n    for (int i = 0; i < 5; i++) {\n        somme = somme + t[i];\n    }\n    printf(\"%d\\n\", somme);\n    return 0;\n}"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Ce programme compte combien de valeurs sont plus grandes que 5. Suis la boucle et prédis la sortie.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[5] = {3, 8, 5, 10, 1};\n    int compte = 0;\n    for (int i = 0; i < 5; i++) {\n        if (t[i] > 5) {\n            compte++;\n        }\n    }\n    printf(\"Combien : %d\\n\", compte);\n    return 0;\n}",
              "expectedOutput": "Combien : 2",
              "hints": [
                "On ne compte que les cases strictement supérieures à 5.",
                "8 et 10 dépassent 5 (mais pas 5 lui-même) : cela fait 2."
              ],
              "variants": [
                {
                  "prompt": "<p>Ce programme compte combien de valeurs sont plus grandes que 5. Suis la boucle et prédis la sortie.</p>",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[5] = {3, 8, 5, 10, 1};\n    int compte = 0;\n    for (int i = 0; i < 5; i++) {\n        if (t[i] > 5) {\n            compte++;\n        }\n    }\n    printf(\"Combien : %d\\n\", compte);\n    return 0;\n}",
                  "expectedOutput": "Combien : 2"
                },
                {
                  "prompt": "<p>Ce programme compte combien de valeurs sont plus grandes que 5. Suis la boucle et prédis la sortie.</p>",
                  "expectedOutput": "Combien : 1\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[8] = {3, 8, 8, 10, 1};\n    int compte = 0;\n    for (int i = 0; i < 8; i++) {\n        if (t[i] > 8) {\n            compte++;\n        }\n    }\n    printf(\"Combien : %d\\n\", compte);\n    return 0;\n}"
                },
                {
                  "prompt": "<p>Ce programme compte combien de valeurs sont plus grandes que 5. Suis la boucle et prédis la sortie.</p>",
                  "expectedOutput": "Combien : 3\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[5] = {6, 8, 5, 10, 1};\n    int compte = 0;\n    for (int i = 0; i < 5; i++) {\n        if (t[i] > 5) {\n            compte++;\n        }\n    }\n    printf(\"Combien : %d\\n\", compte);\n    return 0;\n}"
                }
              ]
            }
          ]
        },
        {
          "title": "Trouver le maximum",
          "summary": "Écrire un algorithme classique : chercher la plus grande valeur d'un tableau.",
          "estMinutes": 15,
          "steps": [
            {
              "kind": "prose",
              "title": "L'idée de l'algorithme du maximum",
              "body": "<p>Pour trouver la <strong>plus grande valeur</strong> d'un tableau, on utilise une technique très utilisée :</p><ol><li>On suppose que le maximum est la première case : <code>int max = t[0];</code>.</li><li>On parcourt les autres cases.</li><li>Si une case est plus grande que <code>max</code>, elle devient le nouveau <code>max</code>.</li></ol><p>À la fin, <code>max</code> contient bien la plus grande valeur. La même idée, en cherchant le plus petit, donne le <strong>minimum</strong>.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Le plus grand élément",
              "code": "#include <stdio.h>\n\nint main(void) {\n    int t[4] = {3, 9, 5, 7};\n    int max = t[0];\n    for (int i = 1; i < 4; i++) {\n        if (t[i] > max) {\n            max = t[i];\n        }\n    }\n    printf(\"Max : %d\\n\", max);\n    return 0;\n}\n\n// max devient 9 au deuxieme tour\n// Sortie :\n// Max : 9"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Applique l'algorithme du maximum dans ta tête. Quelle est la sortie ?</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[5] = {4, 2, 8, 6, 1};\n    int max = t[0];\n    for (int i = 1; i < 5; i++) {\n        if (t[i] > max) {\n            max = t[i];\n        }\n    }\n    printf(\"%d\\n\", max);\n    return 0;\n}",
              "expectedOutput": "8",
              "hints": [
                "On garde la plus grande valeur rencontrée.",
                "La plus grande valeur du tableau est 8."
              ],
              "variants": [
                {
                  "prompt": "<p>Applique l'algorithme du maximum dans ta tête. Quelle est la sortie ?</p>",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[5] = {4, 2, 8, 6, 1};\n    int max = t[0];\n    for (int i = 1; i < 5; i++) {\n        if (t[i] > max) {\n            max = t[i];\n        }\n    }\n    printf(\"%d\\n\", max);\n    return 0;\n}",
                  "expectedOutput": "8"
                },
                {
                  "prompt": "<p>Applique l'algorithme du maximum dans ta tête. Quelle est la sortie ?</p>",
                  "expectedOutput": "9\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[5] = {4, 2, 9, 6, 1};\n    int max = t[0];\n    for (int i = 1; i < 5; i++) {\n        if (t[i] > max) {\n            max = t[i];\n        }\n    }\n    printf(\"%d\\n\", max);\n    return 0;\n}"
                },
                {
                  "prompt": "<p>Applique l'algorithme du maximum dans ta tête. Quelle est la sortie ?</p>",
                  "expectedOutput": "10\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[5] = {4, 2, 10, 6, 1};\n    int max = t[0];\n    for (int i = 1; i < 5; i++) {\n        if (t[i] > max) {\n            max = t[i];\n        }\n    }\n    printf(\"%d\\n\", max);\n    return 0;\n}"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Ici l'algorithme cherche le <strong>minimum</strong> (on a remplacé le test par <code>&lt;</code>). Prédis la sortie.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[4] = {7, 3, 9, 2};\n    int min = t[0];\n    for (int i = 1; i < 4; i++) {\n        if (t[i] < min) {\n            min = t[i];\n        }\n    }\n    printf(\"Min : %d\\n\", min);\n    return 0;\n}",
              "expectedOutput": "Min : 2",
              "hints": [
                "Cette fois on garde la plus petite valeur.",
                "La plus petite valeur du tableau est 2."
              ],
              "variants": [
                {
                  "prompt": "<p>Ici l'algorithme cherche le <strong>minimum</strong> (on a remplacé le test par <code>&lt;</code>). Prédis la sortie.</p>",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[4] = {7, 3, 9, 2};\n    int min = t[0];\n    for (int i = 1; i < 4; i++) {\n        if (t[i] < min) {\n            min = t[i];\n        }\n    }\n    printf(\"Min : %d\\n\", min);\n    return 0;\n}",
                  "expectedOutput": "Min : 2"
                },
                {
                  "prompt": "<p>Ici l'algorithme cherche le <strong>minimum</strong> (on a remplacé le test par <code>&lt;</code>). Prédis la sortie.</p>",
                  "expectedOutput": "Min : 3\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[4] = {7, 3, 9, 3};\n    int min = t[0];\n    for (int i = 1; i < 4; i++) {\n        if (t[i] < min) {\n            min = t[i];\n        }\n    }\n    printf(\"Min : %d\\n\", min);\n    return 0;\n}"
                },
                {
                  "prompt": "<p>Ici l'algorithme cherche le <strong>minimum</strong> (on a remplacé le test par <code>&lt;</code>). Prédis la sortie.</p>",
                  "expectedOutput": "Min : 7\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[4] = {7, 3, 9, 2};\n    int min = t[0];\n    for (int i = 4; i < 4; i++) {\n        if (t[i] < min) {\n            min = t[i];\n        }\n    }\n    printf(\"Min : %d\\n\", min);\n    return 0;\n}"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Le maximum est la toute première case : aucune autre ne le dépasse. Que s'affiche-t-il ?</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[4] = {50, 12, 30, 9};\n    int max = t[0];\n    for (int i = 1; i < 4; i++) {\n        if (t[i] > max) {\n            max = t[i];\n        }\n    }\n    printf(\"Max : %d\\n\", max);\n    return 0;\n}",
              "expectedOutput": "Max : 50",
              "hints": [
                "max démarre à t[0] = 50.",
                "Aucune autre case n'est plus grande que 50, donc max reste 50."
              ],
              "variants": [
                {
                  "prompt": "<p>Le maximum est la toute première case : aucune autre ne le dépasse. Que s'affiche-t-il ?</p>",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[4] = {50, 12, 30, 9};\n    int max = t[0];\n    for (int i = 1; i < 4; i++) {\n        if (t[i] > max) {\n            max = t[i];\n        }\n    }\n    printf(\"Max : %d\\n\", max);\n    return 0;\n}",
                  "expectedOutput": "Max : 50"
                },
                {
                  "prompt": "<p>Le maximum est la toute première case : aucune autre ne le dépasse. Que s'affiche-t-il ?</p>",
                  "expectedOutput": "Max : 51\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[4] = {51, 12, 30, 9};\n    int max = t[0];\n    for (int i = 1; i < 4; i++) {\n        if (t[i] > max) {\n            max = t[i];\n        }\n    }\n    printf(\"Max : %d\\n\", max);\n    return 0;\n}"
                },
                {
                  "prompt": "<p>Le maximum est la toute première case : aucune autre ne le dépasse. Que s'affiche-t-il ?</p>",
                  "expectedOutput": "Max : 52\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[4] = {52, 12, 30, 9};\n    int max = t[0];\n    for (int i = 1; i < 4; i++) {\n        if (t[i] > max) {\n            max = t[i];\n        }\n    }\n    printf(\"Max : %d\\n\", max);\n    return 0;\n}"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "title": "Introduction aux pointeurs",
      "summary": "Découvrir en douceur la notion d'adresse mémoire, le symbole & et les pointeurs avec *.",
      "lessons": [
        {
          "title": "Adresses et pointeurs",
          "summary": "Comprendre qu'une variable a une adresse en mémoire, et qu'un pointeur sert à mémoriser cette adresse.",
          "estMinutes": 18,
          "steps": [
            {
              "kind": "prose",
              "title": "Chaque variable a une adresse",
              "body": "<p>Une variable est rangée quelque part dans la mémoire de l'ordinateur. Cet emplacement a une <strong>adresse</strong>, comme une maison dans une rue. On y accède avec le symbole <code>&amp;</code> (« l'adresse de »).</p><p>Ainsi <code>&amp;age</code> signifie « l'adresse où est rangée la variable <code>age</code> ». C'est un concept central du C, qui explique pourquoi le langage est si proche de la machine.</p>"
            },
            {
              "kind": "prose",
              "title": "Qu'est-ce qu'un pointeur ?",
              "body": "<p>Un <strong>pointeur</strong> est une variable spéciale qui ne contient pas une valeur ordinaire, mais une <strong>adresse</strong>. On le déclare avec une étoile <code>*</code> : <code>int *p;</code> signifie « p est un pointeur vers un entier ».</p><p>On peut faire pointer <code>p</code> vers <code>age</code> ainsi : <code>p = &amp;age;</code>. Maintenant <code>p</code> « connaît » l'emplacement de <code>age</code>.</p>"
            },
            {
              "kind": "prose",
              "title": "Lire la valeur pointée avec *",
              "body": "<p>Une fois qu'un pointeur connaît une adresse, l'étoile <code>*</code> permet d'aller voir la valeur qui s'y trouve. C'est ce qu'on appelle <em>déréférencer</em>.</p><p>Si <code>p</code> pointe vers <code>age</code> (qui vaut 25), alors <code>*p</code> vaut aussi 25. Et si on écrit <code>*p = 30;</code>, on change la valeur de <code>age</code> à travers le pointeur ! Le pointeur donne donc un accès <strong>indirect</strong> à la variable.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Un pointeur en action",
              "code": "#include <stdio.h>\n\nint main(void) {\n    int age = 25;\n    int *p = &age;   // p contient l'adresse de age\n    printf(\"%d\\n\", *p);  // *p lit la valeur de age\n    *p = 30;             // on modifie age via le pointeur\n    printf(\"%d\\n\", age);\n    return 0;\n}\n\n// Sortie :\n// 25\n// 30"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Le pointeur <code>p</code> pointe vers <code>x</code>. Que vaut <code>*p</code> ? Prédis la sortie.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int x = 42;\n    int *p = &x;\n    printf(\"%d\\n\", *p);\n    return 0;\n}",
              "expectedOutput": "42",
              "hints": [
                "p contient l'adresse de x.",
                "*p va lire la valeur rangée à cette adresse, soit 42."
              ],
              "variants": [
                {
                  "prompt": "<p>Le pointeur <code>p</code> pointe vers <code>x</code>. Que vaut <code>*p</code> ? Prédis la sortie.</p>",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int x = 42;\n    int *p = &x;\n    printf(\"%d\\n\", *p);\n    return 0;\n}",
                  "expectedOutput": "42"
                },
                {
                  "prompt": "<p>Le pointeur <code>p</code> pointe vers <code>x</code>. Que vaut <code>*p</code> ? Prédis la sortie.</p>",
                  "expectedOutput": "43\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int x = 43;\n    int *p = &x;\n    printf(\"%d\\n\", *p);\n    return 0;\n}"
                },
                {
                  "prompt": "<p>Le pointeur <code>p</code> pointe vers <code>x</code>. Que vaut <code>*p</code> ? Prédis la sortie.</p>",
                  "expectedOutput": "44\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int x = 44;\n    int *p = &x;\n    printf(\"%d\\n\", *p);\n    return 0;\n}"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>On modifie la valeur à travers le pointeur. Prédis ce qu'affiche le programme.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n = 10;\n    int *p = &n;\n    *p = 99;\n    printf(\"%d\\n\", n);\n    return 0;\n}",
              "expectedOutput": "99",
              "hints": [
                "*p = 99 change la valeur rangée à l'adresse de n.",
                "Donc n vaut désormais 99."
              ],
              "variants": [
                {
                  "prompt": "<p>On modifie la valeur à travers le pointeur. Prédis ce qu'affiche le programme.</p>",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n = 10;\n    int *p = &n;\n    *p = 99;\n    printf(\"%d\\n\", n);\n    return 0;\n}",
                  "expectedOutput": "99"
                },
                {
                  "prompt": "<p>On modifie la valeur à travers le pointeur. Prédis ce qu'affiche le programme.</p>",
                  "expectedOutput": "100\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n = 10;\n    int *p = &n;\n    *p = 100;\n    printf(\"%d\\n\", n);\n    return 0;\n}"
                },
                {
                  "prompt": "<p>On modifie la valeur à travers le pointeur. Prédis ce qu'affiche le programme.</p>",
                  "expectedOutput": "101\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n = 10;\n    int *p = &n;\n    *p = 101;\n    printf(\"%d\\n\", n);\n    return 0;\n}"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Le programme affiche d'abord la valeur via le pointeur, puis modifie la variable directement. Prédis les deux lignes.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int v = 5;\n    int *p = &v;\n    printf(\"%d\\n\", *p);\n    v = 8;\n    printf(\"%d\\n\", *p);\n    return 0;\n}",
              "expectedOutput": "5\n8",
              "hints": [
                "Au début v vaut 5, donc *p vaut 5.",
                "Comme p pointe toujours vers v, après v = 8, *p reflète la nouvelle valeur 8."
              ],
              "variants": [
                {
                  "prompt": "<p>Le programme affiche d'abord la valeur via le pointeur, puis modifie la variable directement. Prédis les deux lignes.</p>",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int v = 5;\n    int *p = &v;\n    printf(\"%d\\n\", *p);\n    v = 8;\n    printf(\"%d\\n\", *p);\n    return 0;\n}",
                  "expectedOutput": "5\n8"
                },
                {
                  "prompt": "<p>Le programme affiche d'abord la valeur via le pointeur, puis modifie la variable directement. Prédis les deux lignes.</p>",
                  "expectedOutput": "6\n8\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int v = 6;\n    int *p = &v;\n    printf(\"%d\\n\", *p);\n    v = 8;\n    printf(\"%d\\n\", *p);\n    return 0;\n}"
                },
                {
                  "prompt": "<p>Le programme affiche d'abord la valeur via le pointeur, puis modifie la variable directement. Prédis les deux lignes.</p>",
                  "expectedOutput": "7\n8\n",
                  "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int v = 7;\n    int *p = &v;\n    printf(\"%d\\n\", *p);\n    v = 8;\n    printf(\"%d\\n\", *p);\n    return 0;\n}"
                }
              ]
            }
          ]
        },
        {
          "title": "Pourquoi les pointeurs ?",
          "summary": "Voir un usage concret : modifier une variable depuis une fonction grâce aux pointeurs.",
          "estMinutes": 15,
          "steps": [
            {
              "kind": "prose",
              "title": "Un problème courant",
              "body": "<p>En C, quand on passe une variable à une fonction, la fonction reçoit une <strong>copie</strong> de sa valeur. Si la fonction modifie cette copie, la variable d'origine ne change pas. C'est parfois un problème.</p><p>Les <strong>pointeurs</strong> résolvent ça : en passant l'<em>adresse</em> de la variable, la fonction peut agir directement sur l'originale.</p>"
            },
            {
              "kind": "prose",
              "title": "Passer une adresse à une fonction",
              "body": "<p>Pour qu'une fonction puisse modifier une variable, on lui donne son adresse avec <code>&amp;</code>, et la fonction la reçoit dans un pointeur. À l'intérieur, elle utilise <code>*</code> pour modifier la valeur visée.</p><p>C'est exactement ce que fait <code>scanf</code> que tu croiseras plus tard : on écrit <code>scanf(\"%d\", &amp;x);</code> pour qu'il range la saisie directement dans <code>x</code>.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Doubler une variable via un pointeur",
              "code": "#include <stdio.h>\n\nvoid doubler(int *p) {\n    *p = *p * 2;   // modifie la variable d'origine\n}\n\nint main(void) {\n    int x = 6;\n    doubler(&x);   // on passe l'adresse de x\n    printf(\"%d\\n\", x);\n    return 0;\n}\n\n// La fonction a double x via son adresse\n// Sortie :\n// 12"
            },
            {
              "kind": "exercise",
              "prompt": "<p>La fonction <code>ajouterDix</code> reçoit l'adresse de <code>n</code> et modifie sa valeur. Prédis la sortie.</p>",
              "starterCode": "#include <stdio.h>\n\nvoid ajouterDix(int *p) {\n    *p = *p + 10;\n}\n\nint main(void) {\n    int n = 5;\n    ajouterDix(&n);\n    printf(\"%d\\n\", n);\n    return 0;\n}",
              "expectedOutput": "15",
              "hints": [
                "La fonction ajoute 10 à la valeur pointée, c'est-à-dire à n.",
                "5 + 10 = 15."
              ],
              "variants": [
                {
                  "prompt": "<p>La fonction <code>ajouterDix</code> reçoit l'adresse de <code>n</code> et modifie sa valeur. Prédis la sortie.</p>",
                  "starterCode": "#include <stdio.h>\n\nvoid ajouterDix(int *p) {\n    *p = *p + 10;\n}\n\nint main(void) {\n    int n = 5;\n    ajouterDix(&n);\n    printf(\"%d\\n\", n);\n    return 0;\n}",
                  "expectedOutput": "15"
                },
                {
                  "prompt": "<p>La fonction <code>ajouterDix</code> reçoit l'adresse de <code>n</code> et modifie sa valeur. Prédis la sortie.</p>",
                  "expectedOutput": "16\n",
                  "starterCode": "#include <stdio.h>\n\nvoid ajouterDix(int *p) {\n    *p = *p + 11;\n}\n\nint main(void) {\n    int n = 5;\n    ajouterDix(&n);\n    printf(\"%d\\n\", n);\n    return 0;\n}"
                },
                {
                  "prompt": "<p>La fonction <code>ajouterDix</code> reçoit l'adresse de <code>n</code> et modifie sa valeur. Prédis la sortie.</p>",
                  "expectedOutput": "17\n",
                  "starterCode": "#include <stdio.h>\n\nvoid ajouterDix(int *p) {\n    *p = *p + 12;\n}\n\nint main(void) {\n    int n = 5;\n    ajouterDix(&n);\n    printf(\"%d\\n\", n);\n    return 0;\n}"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Sans pointeur cette fois : la fonction reçoit une simple copie. Réfléchis bien à ce qui est modifié, puis prédis la sortie.</p>",
              "starterCode": "#include <stdio.h>\n\nvoid changer(int a) {\n    a = 100;\n}\n\nint main(void) {\n    int x = 7;\n    changer(x);\n    printf(\"%d\\n\", x);\n    return 0;\n}",
              "expectedOutput": "7",
              "hints": [
                "La fonction modifie seulement sa copie locale a, pas x.",
                "Sans pointeur, la variable d'origine x reste à 7."
              ],
              "variants": [
                {
                  "prompt": "<p>Sans pointeur cette fois : la fonction reçoit une simple copie. Réfléchis bien à ce qui est modifié, puis prédis la sortie.</p>",
                  "starterCode": "#include <stdio.h>\n\nvoid changer(int a) {\n    a = 100;\n}\n\nint main(void) {\n    int x = 7;\n    changer(x);\n    printf(\"%d\\n\", x);\n    return 0;\n}",
                  "expectedOutput": "7"
                },
                {
                  "prompt": "<p>Sans pointeur cette fois : la fonction reçoit une simple copie. Réfléchis bien à ce qui est modifié, puis prédis la sortie.</p>",
                  "expectedOutput": "8\n",
                  "starterCode": "#include <stdio.h>\n\nvoid changer(int a) {\n    a = 100;\n}\n\nint main(void) {\n    int x = 8;\n    changer(x);\n    printf(\"%d\\n\", x);\n    return 0;\n}"
                },
                {
                  "prompt": "<p>Sans pointeur cette fois : la fonction reçoit une simple copie. Réfléchis bien à ce qui est modifié, puis prédis la sortie.</p>",
                  "expectedOutput": "9\n",
                  "starterCode": "#include <stdio.h>\n\nvoid changer(int a) {\n    a = 100;\n}\n\nint main(void) {\n    int x = 9;\n    changer(x);\n    printf(\"%d\\n\", x);\n    return 0;\n}"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Cette fonction met une variable à zéro via son adresse. Prédis les deux lignes affichées.</p>",
              "starterCode": "#include <stdio.h>\n\nvoid remiseAZero(int *p) {\n    *p = 0;\n}\n\nint main(void) {\n    int score = 42;\n    printf(\"%d\\n\", score);\n    remiseAZero(&score);\n    printf(\"%d\\n\", score);\n    return 0;\n}",
              "expectedOutput": "42\n0",
              "hints": [
                "Avant l'appel, score vaut 42.",
                "La fonction met à 0 la valeur pointée, donc score devient 0."
              ],
              "variants": [
                {
                  "prompt": "<p>Cette fonction met une variable à zéro via son adresse. Prédis les deux lignes affichées.</p>",
                  "starterCode": "#include <stdio.h>\n\nvoid remiseAZero(int *p) {\n    *p = 0;\n}\n\nint main(void) {\n    int score = 42;\n    printf(\"%d\\n\", score);\n    remiseAZero(&score);\n    printf(\"%d\\n\", score);\n    return 0;\n}",
                  "expectedOutput": "42\n0"
                },
                {
                  "prompt": "<p>Cette fonction met une variable à zéro via son adresse. Prédis les deux lignes affichées.</p>",
                  "expectedOutput": "42\n1\n",
                  "starterCode": "#include <stdio.h>\n\nvoid remiseAZero(int *p) {\n    *p = 1;\n}\n\nint main(void) {\n    int score = 42;\n    printf(\"%d\\n\", score);\n    remiseAZero(&score);\n    printf(\"%d\\n\", score);\n    return 1;\n}"
                },
                {
                  "prompt": "<p>Cette fonction met une variable à zéro via son adresse. Prédis les deux lignes affichées.</p>",
                  "expectedOutput": "42\n2\n",
                  "starterCode": "#include <stdio.h>\n\nvoid remiseAZero(int *p) {\n    *p = 2;\n}\n\nint main(void) {\n    int score = 42;\n    printf(\"%d\\n\", score);\n    remiseAZero(&score);\n    printf(\"%d\\n\", score);\n    return 2;\n}"
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};

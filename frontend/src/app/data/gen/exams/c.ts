export const EXAM_C = {
  "chapters": [
    {
      "exercises": [
        {
          "variants": [
            {
              "prompt": "<p>Lis ce programme et prédis EXACTEMENT ce qu'il affiche.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    printf(\"Bonne journee\\n\");\n    return 0;\n}",
              "expectedOutput": "Bonne journee"
            },
            {
              "prompt": "<p>Lis ce programme et prédis EXACTEMENT ce qu'il affiche.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    printf(\"A bientot\\n\");\n    return 0;\n}",
              "expectedOutput": "A bientot"
            },
            {
              "prompt": "<p>Lis ce programme et prédis EXACTEMENT ce qu'il affiche.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    printf(\"Programme C\\n\");\n    return 0;\n}",
              "expectedOutput": "Programme C"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Ce programme contient trois appels à <code>printf</code>. Prédis la sortie complète.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    printf(\"Un\\n\");\n    printf(\"Deux\\n\");\n    printf(\"Trois\\n\");\n    return 0;\n}",
              "expectedOutput": "Un\nDeux\nTrois"
            },
            {
              "prompt": "<p>Ce programme contient trois appels à <code>printf</code>. Prédis la sortie complète.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    printf(\"Nord\\n\");\n    printf(\"Sud\\n\");\n    printf(\"Est\\n\");\n    return 0;\n}",
              "expectedOutput": "Nord\nSud\nEst"
            },
            {
              "prompt": "<p>Ce programme contient trois appels à <code>printf</code>. Prédis la sortie complète.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    printf(\"Lundi\\n\");\n    printf(\"Mardi\\n\");\n    printf(\"Mercredi\\n\");\n    return 0;\n}",
              "expectedOutput": "Lundi\nMardi\nMercredi"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Attention aux <code>\\n</code> : certains <code>printf</code> n'en ont pas. Les mots seront-ils collés ou non ? Prédis la sortie.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    printf(\"Soleil\");\n    printf(\"Lune\\n\");\n    printf(\"Etoile\\n\");\n    return 0;\n}",
              "expectedOutput": "SoleilLune\nEtoile"
            },
            {
              "prompt": "<p>Attention aux <code>\\n</code> : certains <code>printf</code> n'en ont pas. Les mots seront-ils collés ou non ? Prédis la sortie.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    printf(\"Bon\");\n    printf(\"jour\\n\");\n    printf(\"Salut\\n\");\n    return 0;\n}",
              "expectedOutput": "Bonjour\nSalut"
            },
            {
              "prompt": "<p>Attention aux <code>\\n</code> : certains <code>printf</code> n'en ont pas. Les mots seront-ils collés ou non ? Prédis la sortie.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    printf(\"abc\");\n    printf(\"def\");\n    printf(\"ghi\\n\");\n    return 0;\n}",
              "expectedOutput": "abcdefghi"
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
              "prompt": "<p>Prédis la sortie de ce programme qui affiche un entier.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n = 14;\n    printf(\"Valeur : %d\\n\", n);\n    return 0;\n}",
              "expectedOutput": "Valeur : 14"
            },
            {
              "prompt": "<p>Prédis la sortie de ce programme qui affiche un entier.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int score = 100;\n    printf(\"Score : %d\\n\", score);\n    return 0;\n}",
              "expectedOutput": "Score : 100"
            },
            {
              "prompt": "<p>Prédis la sortie de ce programme qui affiche un caractère avec <code>%c</code>.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    char c = 'Z';\n    printf(\"Lettre : %c\\n\", c);\n    return 0;\n}",
              "expectedOutput": "Lettre : Z"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Ce programme affiche deux variables dans le même <code>printf</code>. Prédis la sortie.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int x = 6;\n    int y = 11;\n    printf(\"x = %d, y = %d\\n\", x, y);\n    return 0;\n}",
              "expectedOutput": "x = 6, y = 11"
            },
            {
              "prompt": "<p>Ce programme affiche deux variables dans le même <code>printf</code>. Prédis la sortie.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int jour = 13;\n    int mois = 6;\n    printf(\"%d/%d\\n\", jour, mois);\n    return 0;\n}",
              "expectedOutput": "13/6"
            },
            {
              "prompt": "<p>Ce programme mélange un entier et un caractère. Prédis la sortie.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    char rang = 'A';\n    int place = 7;\n    printf(\"Rangee %c, place %d\\n\", rang, place);\n    return 0;\n}",
              "expectedOutput": "Rangee A, place 7"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Prédis le résultat de cette soustraction.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int a = 20;\n    int b = 7;\n    printf(\"%d\\n\", a - b);\n    return 0;\n}",
              "expectedOutput": "13"
            },
            {
              "prompt": "<p>Prédis le résultat de cette multiplication.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int a = 6;\n    int b = 7;\n    printf(\"%d\\n\", a * b);\n    return 0;\n}",
              "expectedOutput": "42"
            },
            {
              "prompt": "<p>Prédis le résultat de cette addition rangée dans une variable.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int a = 18;\n    int b = 24;\n    int s = a + b;\n    printf(\"Total = %d\\n\", s);\n    return 0;\n}",
              "expectedOutput": "Total = 42"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Attention au piège ! C'est une division entre deux entiers, puis un modulo. Prédis les deux lignes.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n = 23;\n    printf(\"Quotient : %d\\n\", n / 4);\n    printf(\"Reste : %d\\n\", n % 4);\n    return 0;\n}",
              "expectedOutput": "Quotient : 5\nReste : 3"
            },
            {
              "prompt": "<p>Attention au piège ! C'est une division entre deux entiers, puis un modulo. Prédis les deux lignes.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n = 30;\n    printf(\"Quotient : %d\\n\", n / 7);\n    printf(\"Reste : %d\\n\", n % 7);\n    return 0;\n}",
              "expectedOutput": "Quotient : 4\nReste : 2"
            },
            {
              "prompt": "<p>Attention au piège de la division entière. Prédis la sortie.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int a = 9;\n    int b = 4;\n    printf(\"%d\\n\", a / b);\n    return 0;\n}",
              "expectedOutput": "2"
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
              "prompt": "<p>Lis la valeur de la variable, puis prédis quelle branche s'exécute.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int age = 16;\n    if (age >= 18) {\n        printf(\"Majeur\\n\");\n    } else {\n        printf(\"Mineur\\n\");\n    }\n    return 0;\n}",
              "expectedOutput": "Mineur"
            },
            {
              "prompt": "<p>Lis la valeur de la variable, puis prédis quelle branche s'exécute.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int solde = 50;\n    if (solde > 0) {\n        printf(\"Positif\\n\");\n    } else {\n        printf(\"Negatif\\n\");\n    }\n    return 0;\n}",
              "expectedOutput": "Positif"
            },
            {
              "prompt": "<p>La condition utilise <code>==</code> (égalité). Prédis la sortie.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int code = 7;\n    if (code == 7) {\n        printf(\"Ouvert\\n\");\n    } else {\n        printf(\"Ferme\\n\");\n    }\n    return 0;\n}",
              "expectedOutput": "Ouvert"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Plusieurs cas avec <code>else if</code>. Suis le programme pas à pas et prédis la sortie.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int note = 14;\n    if (note >= 16) {\n        printf(\"Tres bien\\n\");\n    } else if (note >= 12) {\n        printf(\"Bien\\n\");\n    } else {\n        printf(\"Passable\\n\");\n    }\n    return 0;\n}",
              "expectedOutput": "Bien"
            },
            {
              "prompt": "<p>Plusieurs cas avec <code>else if</code>. Suis le programme pas à pas et prédis la sortie.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int temp = -5;\n    if (temp < 0) {\n        printf(\"Gele\\n\");\n    } else if (temp < 20) {\n        printf(\"Frais\\n\");\n    } else {\n        printf(\"Chaud\\n\");\n    }\n    return 0;\n}",
              "expectedOutput": "Gele"
            },
            {
              "prompt": "<p>Plusieurs cas avec <code>else if</code>. Suis le programme pas à pas et prédis la sortie.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int x = 0;\n    if (x > 0) {\n        printf(\"Plus\\n\");\n    } else if (x < 0) {\n        printf(\"Moins\\n\");\n    } else {\n        printf(\"Zero\\n\");\n    }\n    return 0;\n}",
              "expectedOutput": "Zero"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Cette boucle <code>for</code> commence à 1. Prédis toutes les lignes affichées.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    for (int i = 1; i <= 4; i++) {\n        printf(\"%d\\n\", i);\n    }\n    return 0;\n}",
              "expectedOutput": "1\n2\n3\n4"
            },
            {
              "prompt": "<p>La mise à jour est <code>i = i + 3</code> : i avance de 3 en 3. Prédis la sortie.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    for (int i = 0; i <= 9; i = i + 3) {\n        printf(\"%d\\n\", i);\n    }\n    return 0;\n}",
              "expectedOutput": "0\n3\n6\n9"
            },
            {
              "prompt": "<p>On accumule dans une variable <code>somme</code> à chaque tour. Quelle est la sortie finale ?</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int somme = 0;\n    for (int i = 1; i <= 5; i++) {\n        somme = somme + i;\n    }\n    printf(\"Total : %d\\n\", somme);\n    return 0;\n}",
              "expectedOutput": "Total : 15"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Suis la variable <code>n</code> tour après tour dans cette boucle <code>while</code>, et prédis la sortie complète.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n = 4;\n    while (n > 0) {\n        printf(\"%d\\n\", n);\n        n = n - 1;\n    }\n    printf(\"Fini\\n\");\n    return 0;\n}",
              "expectedOutput": "4\n3\n2\n1\nFini"
            },
            {
              "prompt": "<p>Ici on retire 4 à chaque tour. Quelles lignes seront affichées ?</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n = 14;\n    while (n > 0) {\n        printf(\"%d\\n\", n);\n        n = n - 4;\n    }\n    return 0;\n}",
              "expectedOutput": "14\n10\n6\n2"
            },
            {
              "prompt": "<p>La condition est fausse dès le départ. Que va afficher le programme ?</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int x = 2;\n    while (x > 10) {\n        printf(\"Dedans\\n\");\n        x++;\n    }\n    printf(\"Sortie\\n\");\n    return 0;\n}",
              "expectedOutput": "Sortie"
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
              "prompt": "<p>Rappelle-toi que les indices commencent à 0. Prédis la sortie.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[4] = {2, 4, 6, 8};\n    printf(\"%d\\n\", t[2]);\n    return 0;\n}",
              "expectedOutput": "6"
            },
            {
              "prompt": "<p>Rappelle-toi que les indices commencent à 0. Prédis la sortie.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[5] = {10, 20, 30, 40, 50};\n    printf(\"%d\\n\", t[4]);\n    return 0;\n}",
              "expectedOutput": "50"
            },
            {
              "prompt": "<p>Le programme modifie une case puis l'affiche. Prédis les deux lignes.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[3] = {7, 8, 9};\n    t[1] = 50;\n    printf(\"%d\\n\", t[1]);\n    printf(\"%d\\n\", t[0]);\n    return 0;\n}",
              "expectedOutput": "50\n7"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>On additionne deux cases du tableau. Prédis la sortie.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[4] = {5, 3, 8, 1};\n    int s = t[0] + t[3];\n    printf(\"Somme : %d\\n\", s);\n    return 0;\n}",
              "expectedOutput": "Somme : 6"
            },
            {
              "prompt": "<p>On additionne deux cases du tableau. Prédis la sortie.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[5] = {9, 2, 4, 6, 1};\n    int s = t[1] + t[3];\n    printf(\"%d\\n\", s);\n    return 0;\n}",
              "expectedOutput": "8"
            },
            {
              "prompt": "<p>On multiplie deux cases du tableau. Prédis la sortie.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[3] = {3, 5, 2};\n    int p = t[0] * t[1];\n    printf(\"Produit : %d\\n\", p);\n    return 0;\n}",
              "expectedOutput": "Produit : 15"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Calcule mentalement la somme de toutes les cases. Quelle est la sortie ?</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[4] = {2, 4, 6, 8};\n    int somme = 0;\n    for (int i = 0; i < 4; i++) {\n        somme = somme + t[i];\n    }\n    printf(\"%d\\n\", somme);\n    return 0;\n}",
              "expectedOutput": "20"
            },
            {
              "prompt": "<p>Ce programme compte combien de valeurs sont plus petites que 5. Prédis la sortie.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[5] = {3, 8, 1, 6, 4};\n    int compte = 0;\n    for (int i = 0; i < 5; i++) {\n        if (t[i] < 5) {\n            compte++;\n        }\n    }\n    printf(\"Combien : %d\\n\", compte);\n    return 0;\n}",
              "expectedOutput": "Combien : 3"
            },
            {
              "prompt": "<p>Ce programme affiche chaque case multipliée par 2. Prédis toutes les lignes.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[3] = {1, 5, 10};\n    for (int i = 0; i < 3; i++) {\n        printf(\"%d\\n\", t[i] * 2);\n    }\n    return 0;\n}",
              "expectedOutput": "2\n10\n20"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Applique l'algorithme du maximum dans ta tête. Quelle est la sortie ?</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[5] = {6, 1, 9, 4, 7};\n    int max = t[0];\n    for (int i = 1; i < 5; i++) {\n        if (t[i] > max) {\n            max = t[i];\n        }\n    }\n    printf(\"Max : %d\\n\", max);\n    return 0;\n}",
              "expectedOutput": "Max : 9"
            },
            {
              "prompt": "<p>Ici l'algorithme cherche le <strong>minimum</strong>. Prédis la sortie.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[5] = {8, 3, 6, 1, 5};\n    int min = t[0];\n    for (int i = 1; i < 5; i++) {\n        if (t[i] < min) {\n            min = t[i];\n        }\n    }\n    printf(\"Min : %d\\n\", min);\n    return 0;\n}",
              "expectedOutput": "Min : 1"
            },
            {
              "prompt": "<p>Le maximum est la toute première case : aucune autre ne le dépasse. Que s'affiche-t-il ?</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int t[4] = {88, 20, 45, 12};\n    int max = t[0];\n    for (int i = 1; i < 4; i++) {\n        if (t[i] > max) {\n            max = t[i];\n        }\n    }\n    printf(\"Max : %d\\n\", max);\n    return 0;\n}",
              "expectedOutput": "Max : 88"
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
              "prompt": "<p>Le pointeur <code>p</code> pointe vers <code>x</code>. Que vaut <code>*p</code> ? Prédis la sortie.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int x = 73;\n    int *p = &x;\n    printf(\"%d\\n\", *p);\n    return 0;\n}",
              "expectedOutput": "73"
            },
            {
              "prompt": "<p>Le pointeur <code>p</code> pointe vers <code>val</code>. Que vaut <code>*p</code> ? Prédis la sortie.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int val = 8;\n    int *p = &val;\n    printf(\"%d\\n\", *p);\n    return 0;\n}",
              "expectedOutput": "8"
            },
            {
              "prompt": "<p>On modifie la valeur à travers le pointeur. Prédis ce qu'affiche le programme.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n = 4;\n    int *p = &n;\n    *p = 20;\n    printf(\"%d\\n\", n);\n    return 0;\n}",
              "expectedOutput": "20"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Le programme affiche la valeur via le pointeur, modifie la variable directement, puis réaffiche via le pointeur. Prédis les deux lignes.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int v = 12;\n    int *p = &v;\n    printf(\"%d\\n\", *p);\n    v = 30;\n    printf(\"%d\\n\", *p);\n    return 0;\n}",
              "expectedOutput": "12\n30"
            },
            {
              "prompt": "<p>On ajoute une valeur à travers le pointeur. Prédis la sortie.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int x = 15;\n    int *p = &x;\n    *p = *p + 5;\n    printf(\"%d\\n\", x);\n    return 0;\n}",
              "expectedOutput": "20"
            },
            {
              "prompt": "<p>On double la valeur à travers le pointeur. Prédis la sortie.</p>",
              "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int a = 7;\n    int *p = &a;\n    *p = *p * 3;\n    printf(\"%d\\n\", a);\n    return 0;\n}",
              "expectedOutput": "21"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>La fonction <code>tripler</code> reçoit l'adresse de <code>n</code> et modifie sa valeur. Prédis la sortie.</p>",
              "starterCode": "#include <stdio.h>\n\nvoid tripler(int *p) {\n    *p = *p * 3;\n}\n\nint main(void) {\n    int n = 5;\n    tripler(&n);\n    printf(\"%d\\n\", n);\n    return 0;\n}",
              "expectedOutput": "15"
            },
            {
              "prompt": "<p>Sans pointeur cette fois : la fonction reçoit une simple copie. Réfléchis à ce qui est réellement modifié, puis prédis la sortie.</p>",
              "starterCode": "#include <stdio.h>\n\nvoid modifier(int a) {\n    a = a + 50;\n}\n\nint main(void) {\n    int x = 9;\n    modifier(x);\n    printf(\"%d\\n\", x);\n    return 0;\n}",
              "expectedOutput": "9"
            },
            {
              "prompt": "<p>Cette fonction enlève 1 à une variable via son adresse. Prédis les deux lignes affichées.</p>",
              "starterCode": "#include <stdio.h>\n\nvoid decrementer(int *p) {\n    *p = *p - 1;\n}\n\nint main(void) {\n    int vies = 3;\n    printf(\"%d\\n\", vies);\n    decrementer(&vies);\n    printf(\"%d\\n\", vies);\n    return 0;\n}",
              "expectedOutput": "3\n2"
            }
          ]
        }
      ]
    }
  ]
};

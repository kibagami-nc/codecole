export const RAW_PHP = {
  "chapters": [
    {
      "title": "Découverte de PHP",
      "summary": "Comprendre ce qu'est PHP, où il s'exécute, et afficher ses premiers messages avec echo.",
      "lessons": [
        {
          "title": "Qu'est-ce que PHP ?",
          "summary": "Un langage qui s'exécute sur le serveur pour fabriquer des pages web.",
          "estMinutes": 15,
          "steps": [
            {
              "kind": "prose",
              "title": "PHP, le langage du serveur",
              "body": "<p><strong>PHP</strong> est un langage de programmation qui s'exécute <em>côté serveur</em>. Cela veut dire que le code PHP ne tourne pas dans le navigateur de l'internaute, mais sur l'ordinateur distant qui héberge le site (le <em>serveur</em>).</p><p>Le rôle de PHP est de <strong>générer des pages</strong> : quand un visiteur demande une page, le serveur exécute le code PHP, et celui-ci produit du texte (souvent du HTML) qui est ensuite envoyé au navigateur. Le visiteur ne voit jamais le code PHP, seulement son résultat.</p><p>PHP est très utilisé pour les sites <strong>dynamiques</strong> : un blog, une boutique, un réseau social. Il sait aussi <strong>parler à une base de données</strong> pour lire ou enregistrer des informations (comptes, articles, commandes...).</p>"
            },
            {
              "kind": "prose",
              "title": "Les balises <?php ?>",
              "body": "<p>Un fichier PHP peut contenir du texte normal et des morceaux de code. Pour indiquer où commence et où finit le code PHP, on utilise des <strong>balises</strong> : on ouvre avec <code>&lt;?php</code> et on ferme avec <code>?&gt;</code>.</p><p>Tout ce qui se trouve <em>entre</em> ces deux balises est du code exécuté par le serveur. Tout ce qui est en dehors est renvoyé tel quel.</p><p>Chaque <strong>instruction</strong> PHP se termine par un point-virgule <code>;</code>. C'est une règle importante : l'oublier provoque une erreur.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Premier code PHP",
              "code": "<?php\n// Ceci est un commentaire : le serveur l'ignore\n// echo sert a afficher du texte\necho \"Bonjour le monde\";\n?>"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Lis ce programme et prédis EXACTEMENT ce qu'il affiche.</p>",
              "starterCode": "<?php\necho \"Salut\";\n?>",
              "expectedOutput": "Salut",
              "hints": [
                "echo affiche le texte placé entre guillemets.",
                "Les guillemets eux-mêmes ne s'affichent pas."
              ],
              "variants": [
                {
                  "prompt": "<p>Lis ce programme et prédis EXACTEMENT ce qu'il affiche.</p>",
                  "starterCode": "<?php\necho \"Salut\";\n?>",
                  "expectedOutput": "Salut"
                },
                {
                  "prompt": "<p>Lis ce programme et prédis EXACTEMENT ce qu'il affiche.</p>",
                  "expectedOutput": "Bonjour",
                  "starterCode": "<?php\necho \"Bonjour\";\n?>"
                },
                {
                  "prompt": "<p>Lis ce programme et prédis EXACTEMENT ce qu'il affiche.</p>",
                  "expectedOutput": "Coucou",
                  "starterCode": "<?php\necho \"Coucou\";\n?>"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Que va afficher ce programme ?</p>",
              "starterCode": "<?php\necho \"PHP\";\necho \" est\";\necho \" pratique\";\n?>",
              "expectedOutput": "PHP est pratique",
              "hints": [
                "Plusieurs echo s'affichent l'un après l'autre, sans saut de ligne automatique.",
                "Attention aux espaces à l'intérieur des guillemets."
              ],
              "variants": [
                {
                  "prompt": "<p>Que va afficher ce programme ?</p>",
                  "starterCode": "<?php\necho \"PHP\";\necho \" est\";\necho \" pratique\";\n?>",
                  "expectedOutput": "PHP est pratique"
                },
                {
                  "prompt": "<p>Que va afficher ce programme ?</p>",
                  "expectedOutput": "pomme est pratique",
                  "starterCode": "<?php\necho \"pomme\";\necho \" est\";\necho \" pratique\";\n?>"
                },
                {
                  "prompt": "<p>Que va afficher ce programme ?</p>",
                  "expectedOutput": "chat est pratique",
                  "starterCode": "<?php\necho \"chat\";\necho \" est\";\necho \" pratique\";\n?>"
                }
              ]
            }
          ]
        },
        {
          "title": "Afficher et commenter",
          "summary": "Maîtriser echo, les sauts de ligne et les commentaires.",
          "estMinutes": 15,
          "steps": [
            {
              "kind": "prose",
              "title": "echo et le retour à la ligne",
              "body": "<p>La commande <code>echo</code> sert à <strong>afficher</strong> du contenu. Par défaut, deux <code>echo</code> mis à la suite collent leur texte sans espace ni saut de ligne.</p><p>Pour aller à la ligne dans la sortie de texte, on utilise le caractère spécial <code>\\n</code> à l'intérieur de guillemets doubles. Ce <code>\\n</code> ne s'affiche pas : il provoque un passage à la ligne.</p>"
            },
            {
              "kind": "prose",
              "title": "Les commentaires",
              "body": "<p>Un <strong>commentaire</strong> est une note pour le développeur. Il est totalement ignoré par PHP. Il sert à expliquer le code.</p><p>On écrit un commentaire sur une ligne avec <code>//</code> ou avec <code>#</code>. Tout ce qui suit jusqu'à la fin de la ligne est ignoré. Pour un commentaire sur plusieurs lignes, on l'entoure de <code>/*</code> et <code>*/</code>.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Sauts de ligne et commentaires",
              "code": "<?php\necho \"Ligne 1\\n\"; // \\n provoque un saut de ligne\necho \"Ligne 2\";\n# Ceci aussi est un commentaire\n?>"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Prédis la sortie EXACTE (le \\n crée un retour à la ligne).</p>",
              "starterCode": "<?php\necho \"A\\n\";\necho \"B\\n\";\necho \"C\";\n?>",
              "expectedOutput": "A\nB\nC",
              "hints": [
                "Chaque \\n descend d'une ligne.",
                "La dernière ligne n'a pas de \\n, donc rien après C."
              ],
              "variants": [
                {
                  "prompt": "<p>Prédis la sortie EXACTE (le \\n crée un retour à la ligne).</p>",
                  "starterCode": "<?php\necho \"A\\n\";\necho \"B\\n\";\necho \"C\";\n?>",
                  "expectedOutput": "A\nB\nC"
                },
                {
                  "prompt": "<p>Prédis la sortie EXACTE (le \\n crée un retour à la ligne).</p>",
                  "expectedOutput": "A\nB\npomme",
                  "starterCode": "<?php\necho \"A\\n\";\necho \"B\\n\";\necho \"pomme\";\n?>"
                },
                {
                  "prompt": "<p>Prédis la sortie EXACTE (le \\n crée un retour à la ligne).</p>",
                  "expectedOutput": "A\nB\nchat",
                  "starterCode": "<?php\necho \"A\\n\";\necho \"B\\n\";\necho \"chat\";\n?>"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Attention aux commentaires : que reste-t-il affiché ?</p>",
              "starterCode": "<?php\necho \"Visible\\n\";\n// echo \"Cache\";\necho \"Fin\";\n?>",
              "expectedOutput": "Visible\nFin",
              "hints": [
                "La ligne commençant par // est ignorée.",
                "Seuls les deux echo non commentés s'exécutent."
              ],
              "variants": [
                {
                  "prompt": "<p>Attention aux commentaires : que reste-t-il affiché ?</p>",
                  "starterCode": "<?php\necho \"Visible\\n\";\n// echo \"Cache\";\necho \"Fin\";\n?>",
                  "expectedOutput": "Visible\nFin"
                },
                {
                  "prompt": "<p>Attention aux commentaires : que reste-t-il affiché ?</p>",
                  "expectedOutput": "Visible\npomme",
                  "starterCode": "<?php\necho \"Visible\\n\";\n// echo \"Cache\";\necho \"pomme\";\n?>"
                },
                {
                  "prompt": "<p>Attention aux commentaires : que reste-t-il affiché ?</p>",
                  "expectedOutput": "Visible\nchat",
                  "starterCode": "<?php\necho \"Visible\\n\";\n// echo \"Cache\";\necho \"chat\";\n?>"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Que va afficher ce programme ?</p>",
              "starterCode": "<?php\necho \"1\";\necho \"2\\n\";\necho \"3\";\n?>",
              "expectedOutput": "12\n3",
              "hints": [
                "1 et 2 se collent car il n'y a pas de \\n entre eux.",
                "Le \\n est après le 2, donc 3 part à la ligne suivante."
              ],
              "variants": [
                {
                  "prompt": "<p>Que va afficher ce programme ?</p>",
                  "starterCode": "<?php\necho \"1\";\necho \"2\\n\";\necho \"3\";\n?>",
                  "expectedOutput": "12\n3"
                },
                {
                  "prompt": "<p>Que va afficher ce programme ?</p>",
                  "expectedOutput": "pomme2\n3",
                  "starterCode": "<?php\necho \"pomme\";\necho \"2\\n\";\necho \"3\";\n?>"
                },
                {
                  "prompt": "<p>Que va afficher ce programme ?</p>",
                  "expectedOutput": "chat2\n3",
                  "starterCode": "<?php\necho \"chat\";\necho \"2\\n\";\necho \"3\";\n?>"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "title": "Les bases : variables et textes",
      "summary": "Stocker des valeurs dans des variables, connaître les types, assembler des textes.",
      "lessons": [
        {
          "title": "Les variables",
          "summary": "Ranger une valeur dans une boîte nommée avec le symbole $.",
          "estMinutes": 15,
          "steps": [
            {
              "kind": "prose",
              "title": "À quoi sert une variable",
              "body": "<p>Une <strong>variable</strong> est une boîte dans laquelle on range une valeur pour la réutiliser plus tard. Cela évite de répéter la même information et permet de la modifier facilement.</p><p>En PHP, le nom d'une variable commence toujours par un <strong>dollar</strong> <code>$</code>, suivi du nom. Par exemple <code>$age</code> ou <code>$prenom</code>. On affecte une valeur avec le signe <code>=</code>.</p><p>On peut ensuite afficher le contenu d'une variable avec <code>echo</code>, ou la réutiliser dans des calculs.</p>"
            },
            {
              "kind": "prose",
              "title": "Les types de valeurs",
              "body": "<p>Une variable peut contenir différents <strong>types</strong> de valeurs :</p><ul><li>un <strong>entier</strong> (nombre sans virgule), ex. <code>42</code> ;</li><li>un <strong>nombre décimal</strong>, ex. <code>3.5</code> ;</li><li>une <strong>chaîne de caractères</strong> (du texte entre guillemets), ex. <code>\"Marie\"</code> ;</li><li>un <strong>booléen</strong> : <code>true</code> (vrai) ou <code>false</code> (faux).</li></ul><p>PHP devine le type tout seul d'après la valeur que vous lui donnez.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Déclarer et afficher des variables",
              "code": "<?php\n$prenom = \"Lea\";   // une chaine de caracteres\n$age = 17;          // un entier\necho $prenom;\necho \"\\n\";\necho $age;\n?>"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Prédis la sortie de ce programme.</p>",
              "starterCode": "<?php\n$ville = \"Noumea\";\necho $ville;\n?>",
              "expectedOutput": "Noumea",
              "hints": [
                "echo affiche le contenu de la variable, pas son nom.",
                "La valeur rangée dans $ville est Noumea."
              ],
              "variants": [
                {
                  "prompt": "<p>Prédis la sortie de ce programme.</p>",
                  "starterCode": "<?php\n$ville = \"Noumea\";\necho $ville;\n?>",
                  "expectedOutput": "Noumea"
                },
                {
                  "prompt": "<p>Prédis la sortie de ce programme.</p>",
                  "expectedOutput": "Paita",
                  "starterCode": "<?php\n$ville = \"Paita\";\necho $ville;\n?>"
                },
                {
                  "prompt": "<p>Prédis la sortie de ce programme.</p>",
                  "expectedOutput": "Dumbea",
                  "starterCode": "<?php\n$ville = \"Dumbea\";\necho $ville;\n?>"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Une variable peut changer de valeur. Que s'affiche-t-il ?</p>",
              "starterCode": "<?php\n$x = 5;\n$x = 10;\necho $x;\n?>",
              "expectedOutput": "10",
              "hints": [
                "La deuxième affectation remplace la première.",
                "Au moment du echo, $x vaut 10."
              ],
              "variants": [
                {
                  "prompt": "<p>Une variable peut changer de valeur. Que s'affiche-t-il ?</p>",
                  "starterCode": "<?php\n$x = 5;\n$x = 10;\necho $x;\n?>",
                  "expectedOutput": "10"
                },
                {
                  "prompt": "<p>Une variable peut changer de valeur. Que s'affiche-t-il ?</p>",
                  "expectedOutput": "11",
                  "starterCode": "<?php\n$x = 5;\n$x = 11;\necho $x;\n?>"
                },
                {
                  "prompt": "<p>Une variable peut changer de valeur. Que s'affiche-t-il ?</p>",
                  "expectedOutput": "12",
                  "starterCode": "<?php\n$x = 5;\n$x = 12;\necho $x;\n?>"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Que va afficher ce programme ?</p>",
              "starterCode": "<?php\n$a = 3;\n$b = 4;\n$c = $a + $b;\necho $c;\n?>",
              "expectedOutput": "7",
              "hints": [
                "$c reçoit la somme de $a et $b.",
                "3 + 4 = 7."
              ],
              "variants": [
                {
                  "prompt": "<p>Que va afficher ce programme ?</p>",
                  "starterCode": "<?php\n$a = 3;\n$b = 4;\n$c = $a + $b;\necho $c;\n?>",
                  "expectedOutput": "7"
                },
                {
                  "prompt": "<p>Que va afficher ce programme ?</p>",
                  "expectedOutput": "8",
                  "starterCode": "<?php\n$a = 4;\n$b = 4;\n$c = $a + $b;\necho $c;\n?>"
                },
                {
                  "prompt": "<p>Que va afficher ce programme ?</p>",
                  "expectedOutput": "9",
                  "starterCode": "<?php\n$a = 5;\n$b = 4;\n$c = $a + $b;\necho $c;\n?>"
                }
              ]
            }
          ]
        },
        {
          "title": "Concaténation et interpolation",
          "summary": "Assembler des textes avec le point, ou insérer des variables dans une chaîne.",
          "estMinutes": 18,
          "steps": [
            {
              "kind": "prose",
              "title": "Concaténer avec le point",
              "body": "<p><strong>Concaténer</strong>, c'est coller bout à bout plusieurs morceaux de texte. En PHP, l'opérateur de concaténation est le <strong>point</strong> <code>.</code> (et non le <code>+</code>, qui sert aux additions).</p><p>Par exemple <code>\"Bon\" . \"jour\"</code> produit <code>Bonjour</code>. On peut aussi coller des variables : <code>$a . $b</code>.</p>"
            },
            {
              "kind": "prose",
              "title": "Interpolation dans les guillemets doubles",
              "body": "<p>PHP offre un raccourci : si vous mettez une variable <strong>directement à l'intérieur de guillemets doubles</strong>, sa valeur est insérée automatiquement. On appelle cela l'<strong>interpolation</strong>.</p><p>Ainsi <code>\"Bonjour $prenom\"</code> affichera le contenu de <code>$prenom</code>. Attention : cela ne fonctionne <em>pas</em> avec les guillemets simples <code>'...'</code>, qui affichent le texte exactement tel quel, y compris le nom de la variable.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Deux façons d'assembler",
              "code": "<?php\n$prenom = \"Tom\";\n// 1. Concatenation avec le point\necho \"Bonjour \" . $prenom . \" !\";\necho \"\\n\";\n// 2. Interpolation dans des guillemets doubles\necho \"Bonjour $prenom !\";\n?>"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Prédis la sortie (concaténation avec le point).</p>",
              "starterCode": "<?php\n$nom = \"Dupont\";\necho \"M. \" . $nom;\n?>",
              "expectedOutput": "M. Dupont",
              "hints": [
                "Le point colle \"M. \" et la valeur de $nom.",
                "Attention à l'espace après le point dans \"M. \"."
              ],
              "variants": [
                {
                  "prompt": "<p>Prédis la sortie (concaténation avec le point).</p>",
                  "starterCode": "<?php\n$nom = \"Dupont\";\necho \"M. \" . $nom;\n?>",
                  "expectedOutput": "M. Dupont"
                },
                {
                  "prompt": "<p>Prédis la sortie (concaténation avec le point).</p>",
                  "expectedOutput": "M. pomme",
                  "starterCode": "<?php\n$nom = \"pomme\";\necho \"M. \" . $nom;\n?>"
                },
                {
                  "prompt": "<p>Prédis la sortie (concaténation avec le point).</p>",
                  "expectedOutput": "M. chat",
                  "starterCode": "<?php\n$nom = \"chat\";\necho \"M. \" . $nom;\n?>"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Avec l'interpolation, que s'affiche-t-il ?</p>",
              "starterCode": "<?php\n$animal = \"chat\";\necho \"J'ai un $animal\";\n?>",
              "expectedOutput": "J'ai un chat",
              "hints": [
                "Dans des guillemets doubles, $animal est remplacé par sa valeur.",
                "Le résultat est J'ai un chat."
              ],
              "variants": [
                {
                  "prompt": "<p>Avec l'interpolation, que s'affiche-t-il ?</p>",
                  "starterCode": "<?php\n$animal = \"chat\";\necho \"J'ai un $animal\";\n?>",
                  "expectedOutput": "J'ai un chat"
                },
                {
                  "prompt": "<p>Avec l'interpolation, que s'affiche-t-il ?</p>",
                  "expectedOutput": "J'ai un pomme",
                  "starterCode": "<?php\n$animal = \"pomme\";\necho \"J'ai un $animal\";\n?>"
                },
                {
                  "prompt": "<p>Avec l'interpolation, que s'affiche-t-il ?</p>",
                  "expectedOutput": "J'ai un soleil",
                  "starterCode": "<?php\n$animal = \"soleil\";\necho \"J'ai un $animal\";\n?>"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Piège : les guillemets SIMPLES n'interprètent pas les variables.</p>",
              "starterCode": "<?php\n$x = 5;\necho 'Valeur : $x';\n?>",
              "expectedOutput": "Valeur : $x",
              "hints": [
                "Les guillemets simples affichent le texte tel quel.",
                "$x n'est pas remplacé ici, il s'affiche littéralement."
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Que va afficher ce programme ?</p>",
              "starterCode": "<?php\n$a = \"Ko\";\n$b = \"de\";\necho $a . $b . \"cole\";\n?>",
              "expectedOutput": "Kodecole",
              "hints": [
                "On colle $a, puis $b, puis le texte \"cole\".",
                "Ko + de + cole donne Kodecole."
              ],
              "variants": [
                {
                  "prompt": "<p>Que va afficher ce programme ?</p>",
                  "starterCode": "<?php\n$a = \"Ko\";\n$b = \"de\";\necho $a . $b . \"cole\";\n?>",
                  "expectedOutput": "Kodecole"
                },
                {
                  "prompt": "<p>Que va afficher ce programme ?</p>",
                  "expectedOutput": "pommedecole",
                  "starterCode": "<?php\n$a = \"pomme\";\n$b = \"de\";\necho $a . $b . \"cole\";\n?>"
                },
                {
                  "prompt": "<p>Que va afficher ce programme ?</p>",
                  "expectedOutput": "chatdecole",
                  "starterCode": "<?php\n$a = \"chat\";\n$b = \"de\";\necho $a . $b . \"cole\";\n?>"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "title": "Logique et boucles",
      "summary": "Prendre des décisions avec if/else et répéter des actions avec for, while et foreach.",
      "lessons": [
        {
          "title": "Les conditions if / else",
          "summary": "Exécuter du code seulement si une condition est vraie.",
          "estMinutes": 18,
          "steps": [
            {
              "kind": "prose",
              "title": "Pourquoi des conditions",
              "body": "<p>Un programme doit souvent <strong>réagir différemment selon les situations</strong> : afficher un message si l'utilisateur est majeur, refuser un accès si le mot de passe est faux, etc.</p><p>La structure <code>if</code> (si) exécute un bloc de code <strong>seulement si</strong> une condition est vraie. On peut ajouter <code>else</code> (sinon) pour le cas contraire, et <code>elseif</code> pour tester d'autres possibilités.</p>"
            },
            {
              "kind": "prose",
              "title": "Les comparaisons",
              "body": "<p>Une condition est un test qui vaut <code>true</code> ou <code>false</code>. Les opérateurs de comparaison courants sont :</p><ul><li><code>==</code> égal à, <code>!=</code> différent de ;</li><li><code>&lt;</code> plus petit, <code>&gt;</code> plus grand ;</li><li><code>&lt;=</code> plus petit ou égal, <code>&gt;=</code> plus grand ou égal.</li></ul><p>Attention à ne pas confondre <code>=</code> (qui affecte une valeur) et <code>==</code> (qui compare).</p>"
            },
            {
              "kind": "code-sample",
              "title": "Tester l'âge",
              "code": "<?php\n$age = 20;\nif ($age >= 18) {\n  echo \"Majeur\";\n} else {\n  echo \"Mineur\";\n}\n?>"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Prédis la sortie selon la valeur donnée.</p>",
              "starterCode": "<?php\n$note = 12;\nif ($note >= 10) {\n  echo \"Recu\";\n} else {\n  echo \"Recale\";\n}\n?>",
              "expectedOutput": "Recu",
              "hints": [
                "12 est-il supérieur ou égal à 10 ?",
                "Oui, donc le bloc du if s'exécute."
              ],
              "variants": [
                {
                  "prompt": "<p>Prédis la sortie selon la valeur donnée.</p>",
                  "starterCode": "<?php\n$note = 12;\nif ($note >= 10) {\n  echo \"Recu\";\n} else {\n  echo \"Recale\";\n}\n?>",
                  "expectedOutput": "Recu"
                },
                {
                  "prompt": "<p>Prédis la sortie selon la valeur donnée.</p>",
                  "expectedOutput": "pomme",
                  "starterCode": "<?php\n$note = 12;\nif ($note >= 10) {\n  echo \"pomme\";\n} else {\n  echo \"Recale\";\n}\n?>"
                },
                {
                  "prompt": "<p>Prédis la sortie selon la valeur donnée.</p>",
                  "expectedOutput": "chat",
                  "starterCode": "<?php\n$note = 12;\nif ($note >= 10) {\n  echo \"chat\";\n} else {\n  echo \"Recale\";\n}\n?>"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Quelle branche s'exécute ici ?</p>",
              "starterCode": "<?php\n$x = 3;\nif ($x == 5) {\n  echo \"cinq\";\n} else {\n  echo \"pas cinq\";\n}\n?>",
              "expectedOutput": "pas cinq",
              "hints": [
                "$x vaut 3, pas 5.",
                "La condition est fausse, donc on passe au else."
              ],
              "variants": [
                {
                  "prompt": "<p>Quelle branche s'exécute ici ?</p>",
                  "starterCode": "<?php\n$x = 3;\nif ($x == 5) {\n  echo \"cinq\";\n} else {\n  echo \"pas cinq\";\n}\n?>",
                  "expectedOutput": "pas cinq"
                },
                {
                  "prompt": "<p>Quelle branche s'exécute ici ?</p>",
                  "expectedOutput": "pomme",
                  "starterCode": "<?php\n$x = 3;\nif ($x == 5) {\n  echo \"cinq\";\n} else {\n  echo \"pomme\";\n}\n?>"
                },
                {
                  "prompt": "<p>Quelle branche s'exécute ici ?</p>",
                  "expectedOutput": "chat",
                  "starterCode": "<?php\n$x = 3;\nif ($x == 5) {\n  echo \"cinq\";\n} else {\n  echo \"chat\";\n}\n?>"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Avec elseif, que s'affiche-t-il ?</p>",
              "starterCode": "<?php\n$n = 0;\nif ($n > 0) {\n  echo \"positif\";\n} elseif ($n < 0) {\n  echo \"negatif\";\n} else {\n  echo \"zero\";\n}\n?>",
              "expectedOutput": "zero",
              "hints": [
                "0 n'est ni > 0 ni < 0.",
                "On tombe donc dans le else final."
              ],
              "variants": [
                {
                  "prompt": "<p>Avec elseif, que s'affiche-t-il ?</p>",
                  "starterCode": "<?php\n$n = 0;\nif ($n > 0) {\n  echo \"positif\";\n} elseif ($n < 0) {\n  echo \"negatif\";\n} else {\n  echo \"zero\";\n}\n?>",
                  "expectedOutput": "zero"
                },
                {
                  "prompt": "<p>Avec elseif, que s'affiche-t-il ?</p>",
                  "expectedOutput": "pomme",
                  "starterCode": "<?php\n$n = 0;\nif ($n > 0) {\n  echo \"positif\";\n} elseif ($n < 0) {\n  echo \"negatif\";\n} else {\n  echo \"pomme\";\n}\n?>"
                },
                {
                  "prompt": "<p>Avec elseif, que s'affiche-t-il ?</p>",
                  "expectedOutput": "chat",
                  "starterCode": "<?php\n$n = 0;\nif ($n > 0) {\n  echo \"positif\";\n} elseif ($n < 0) {\n  echo \"negatif\";\n} else {\n  echo \"chat\";\n}\n?>"
                }
              ]
            }
          ]
        },
        {
          "title": "Les boucles for et while",
          "summary": "Répéter une action un certain nombre de fois.",
          "estMinutes": 20,
          "steps": [
            {
              "kind": "prose",
              "title": "Pourquoi des boucles",
              "body": "<p>Une <strong>boucle</strong> permet de répéter automatiquement un bloc de code, au lieu de le copier des dizaines de fois. C'est utile pour parcourir une liste, compter, ou répéter un traitement.</p><p>La boucle <code>for</code> est idéale quand on sait combien de fois répéter. Elle comporte trois parties : l'<em>initialisation</em> (point de départ), la <em>condition</em> (tant qu'elle est vraie on continue), et l'<em>incrément</em> (ce qu'on fait à chaque tour, souvent <code>$i++</code> qui ajoute 1).</p>"
            },
            {
              "kind": "prose",
              "title": "La boucle while",
              "body": "<p>La boucle <code>while</code> (tant que) répète un bloc <strong>tant qu'une condition reste vraie</strong>. On l'utilise quand on ne connaît pas à l'avance le nombre exact de répétitions.</p><p>Il faut veiller à ce que la condition finisse par devenir fausse, sinon la boucle tourne à l'infini. On modifie donc généralement une variable à l'intérieur de la boucle.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Compter de 1 à 3",
              "code": "<?php\n// boucle for : i part de 1, tant que i <= 3, +1 a chaque tour\nfor ($i = 1; $i <= 3; $i++) {\n  echo $i;\n}\n?>"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Prédis la sortie de cette boucle for.</p>",
              "starterCode": "<?php\nfor ($i = 1; $i <= 4; $i++) {\n  echo $i;\n}\n?>",
              "expectedOutput": "1234",
              "hints": [
                "i prend les valeurs 1, 2, 3, 4.",
                "Chaque echo colle le chiffre au précédent."
              ],
              "variants": [
                {
                  "prompt": "<p>Prédis la sortie de cette boucle for.</p>",
                  "starterCode": "<?php\nfor ($i = 1; $i <= 4; $i++) {\n  echo $i;\n}\n?>",
                  "expectedOutput": "1234"
                },
                {
                  "prompt": "<p>Prédis la sortie de cette boucle for.</p>",
                  "expectedOutput": "234",
                  "starterCode": "<?php\nfor ($i = 2; $i <= 4; $i++) {\n  echo $i;\n}\n?>"
                },
                {
                  "prompt": "<p>Prédis la sortie de cette boucle for.</p>",
                  "expectedOutput": "34",
                  "starterCode": "<?php\nfor ($i = 3; $i <= 4; $i++) {\n  echo $i;\n}\n?>"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Que va afficher cette boucle while ?</p>",
              "starterCode": "<?php\n$n = 3;\nwhile ($n > 0) {\n  echo $n;\n  $n = $n - 1;\n}\n?>",
              "expectedOutput": "321",
              "hints": [
                "n part de 3 et diminue de 1 à chaque tour.",
                "On affiche 3, puis 2, puis 1, puis n vaut 0 et on s'arrête."
              ],
              "variants": [
                {
                  "prompt": "<p>Que va afficher cette boucle while ?</p>",
                  "starterCode": "<?php\n$n = 3;\nwhile ($n > 0) {\n  echo $n;\n  $n = $n - 1;\n}\n?>",
                  "expectedOutput": "321"
                },
                {
                  "prompt": "<p>Que va afficher cette boucle while ?</p>",
                  "expectedOutput": "4321",
                  "starterCode": "<?php\n$n = 4;\nwhile ($n > 0) {\n  echo $n;\n  $n = $n - 1;\n}\n?>"
                },
                {
                  "prompt": "<p>Que va afficher cette boucle while ?</p>",
                  "expectedOutput": "54321",
                  "starterCode": "<?php\n$n = 5;\nwhile ($n > 0) {\n  echo $n;\n  $n = $n - 1;\n}\n?>"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Une boucle qui calcule. Que vaut le résultat affiché ?</p>",
              "starterCode": "<?php\n$somme = 0;\nfor ($i = 1; $i <= 3; $i++) {\n  $somme = $somme + $i;\n}\necho $somme;\n?>",
              "expectedOutput": "6",
              "hints": [
                "On additionne 1, puis 2, puis 3 dans $somme.",
                "1 + 2 + 3 = 6."
              ],
              "variants": [
                {
                  "prompt": "<p>Une boucle qui calcule. Que vaut le résultat affiché ?</p>",
                  "starterCode": "<?php\n$somme = 0;\nfor ($i = 1; $i <= 3; $i++) {\n  $somme = $somme + $i;\n}\necho $somme;\n?>",
                  "expectedOutput": "6"
                },
                {
                  "prompt": "<p>Une boucle qui calcule. Que vaut le résultat affiché ?</p>",
                  "expectedOutput": "7",
                  "starterCode": "<?php\n$somme = 1;\nfor ($i = 1; $i <= 3; $i++) {\n  $somme = $somme + $i;\n}\necho $somme;\n?>"
                },
                {
                  "prompt": "<p>Une boucle qui calcule. Que vaut le résultat affiché ?</p>",
                  "expectedOutput": "8",
                  "starterCode": "<?php\n$somme = 2;\nfor ($i = 1; $i <= 3; $i++) {\n  $somme = $somme + $i;\n}\necho $somme;\n?>"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Attention au saut de ligne. Prédis la sortie.</p>",
              "starterCode": "<?php\nfor ($i = 1; $i <= 3; $i++) {\n  echo \"Tour $i\\n\";\n}\n?>",
              "expectedOutput": "Tour 1\nTour 2\nTour 3",
              "hints": [
                "$i est interpolé dans la chaîne à chaque tour.",
                "Le \\n fait passer chaque tour à la ligne."
              ],
              "variants": [
                {
                  "prompt": "<p>Attention au saut de ligne. Prédis la sortie.</p>",
                  "starterCode": "<?php\nfor ($i = 1; $i <= 3; $i++) {\n  echo \"Tour $i\\n\";\n}\n?>",
                  "expectedOutput": "Tour 1\nTour 2\nTour 3"
                },
                {
                  "prompt": "<p>Attention au saut de ligne. Prédis la sortie.</p>",
                  "expectedOutput": "Tour 2\nTour 3\n",
                  "starterCode": "<?php\nfor ($i = 2; $i <= 3; $i++) {\n  echo \"Tour $i\\n\";\n}\n?>"
                },
                {
                  "prompt": "<p>Attention au saut de ligne. Prédis la sortie.</p>",
                  "expectedOutput": "Tour 3\n",
                  "starterCode": "<?php\nfor ($i = 3; $i <= 3; $i++) {\n  echo \"Tour $i\\n\";\n}\n?>"
                }
              ]
            }
          ]
        },
        {
          "title": "Parcourir avec foreach",
          "summary": "Traverser tous les éléments d'une liste sans gérer de compteur.",
          "estMinutes": 16,
          "steps": [
            {
              "kind": "prose",
              "title": "foreach, la boucle des listes",
              "body": "<p>La boucle <code>foreach</code> (pour chaque) est faite pour <strong>parcourir une liste</strong> (un tableau) élément par élément, sans avoir à gérer un compteur soi-même.</p><p>À chaque tour, une variable reçoit la valeur de l'élément courant. On écrit <code>foreach ($liste as $element)</code> : à chaque passage, <code>$element</code> prend la valeur suivante du tableau.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Afficher chaque fruit",
              "code": "<?php\n$fruits = [\"pomme\", \"poire\", \"kiwi\"];\nforeach ($fruits as $fruit) {\n  echo $fruit . \"\\n\";\n}\n?>"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Prédis la sortie EXACTE.</p>",
              "starterCode": "<?php\n$nombres = [10, 20, 30];\nforeach ($nombres as $n) {\n  echo $n . \"\\n\";\n}\n?>",
              "expectedOutput": "10\n20\n30",
              "hints": [
                "On affiche chaque nombre du tableau dans l'ordre.",
                "Chaque \\n descend d'une ligne."
              ],
              "variants": [
                {
                  "prompt": "<p>Prédis la sortie EXACTE.</p>",
                  "starterCode": "<?php\n$nombres = [10, 20, 30];\nforeach ($nombres as $n) {\n  echo $n . \"\\n\";\n}\n?>",
                  "expectedOutput": "10\n20\n30"
                },
                {
                  "prompt": "<p>Prédis la sortie EXACTE.</p>",
                  "expectedOutput": "11\n20\n30\n",
                  "starterCode": "<?php\n$nombres = [11, 20, 30];\nforeach ($nombres as $n) {\n  echo $n . \"\\n\";\n}\n?>"
                },
                {
                  "prompt": "<p>Prédis la sortie EXACTE.</p>",
                  "expectedOutput": "12\n20\n30\n",
                  "starterCode": "<?php\n$nombres = [12, 20, 30];\nforeach ($nombres as $n) {\n  echo $n . \"\\n\";\n}\n?>"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Une somme cumulée. Que vaut le total ?</p>",
              "starterCode": "<?php\n$prix = [2, 5, 3];\n$total = 0;\nforeach ($prix as $p) {\n  $total = $total + $p;\n}\necho $total;\n?>",
              "expectedOutput": "10",
              "hints": [
                "On ajoute chaque prix au total.",
                "2 + 5 + 3 = 10."
              ],
              "variants": [
                {
                  "prompt": "<p>Une somme cumulée. Que vaut le total ?</p>",
                  "starterCode": "<?php\n$prix = [2, 5, 3];\n$total = 0;\nforeach ($prix as $p) {\n  $total = $total + $p;\n}\necho $total;\n?>",
                  "expectedOutput": "10"
                },
                {
                  "prompt": "<p>Une somme cumulée. Que vaut le total ?</p>",
                  "expectedOutput": "11",
                  "starterCode": "<?php\n$prix = [3, 5, 3];\n$total = 0;\nforeach ($prix as $p) {\n  $total = $total + $p;\n}\necho $total;\n?>"
                },
                {
                  "prompt": "<p>Une somme cumulée. Que vaut le total ?</p>",
                  "expectedOutput": "12",
                  "starterCode": "<?php\n$prix = [4, 5, 3];\n$total = 0;\nforeach ($prix as $p) {\n  $total = $total + $p;\n}\necho $total;\n?>"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Concaténation dans une boucle. Prédis la sortie.</p>",
              "starterCode": "<?php\n$lettres = [\"P\", \"H\", \"P\"];\n$mot = \"\";\nforeach ($lettres as $l) {\n  $mot = $mot . $l;\n}\necho $mot;\n?>",
              "expectedOutput": "PHP",
              "hints": [
                "On colle chaque lettre à la suite dans $mot.",
                "P puis H puis P donne PHP."
              ],
              "variants": [
                {
                  "prompt": "<p>Concaténation dans une boucle. Prédis la sortie.</p>",
                  "starterCode": "<?php\n$lettres = [\"P\", \"H\", \"P\"];\n$mot = \"\";\nforeach ($lettres as $l) {\n  $mot = $mot . $l;\n}\necho $mot;\n?>",
                  "expectedOutput": "PHP"
                },
                {
                  "prompt": "<p>Concaténation dans une boucle. Prédis la sortie.</p>",
                  "expectedOutput": "pommeHpomme",
                  "starterCode": "<?php\n$lettres = [\"pomme\", \"H\", \"pomme\"];\n$mot = \"\";\nforeach ($lettres as $l) {\n  $mot = $mot . $l;\n}\necho $mot;\n?>"
                },
                {
                  "prompt": "<p>Concaténation dans une boucle. Prédis la sortie.</p>",
                  "expectedOutput": "chatHchat",
                  "starterCode": "<?php\n$lettres = [\"chat\", \"H\", \"chat\"];\n$mot = \"\";\nforeach ($lettres as $l) {\n  $mot = $mot . $l;\n}\necho $mot;\n?>"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "title": "Tableaux et fonctions",
      "summary": "Stocker plusieurs valeurs dans des tableaux et factoriser le code avec des fonctions.",
      "lessons": [
        {
          "title": "Les tableaux indexés et associatifs",
          "summary": "Regrouper plusieurs valeurs dans une seule variable.",
          "estMinutes": 18,
          "steps": [
            {
              "kind": "prose",
              "title": "Le tableau indexé",
              "body": "<p>Un <strong>tableau</strong> (array) permet de ranger plusieurs valeurs dans une seule variable. C'est très utile pour une liste : des produits, des notes, des prénoms...</p><p>Dans un <strong>tableau indexé</strong>, chaque valeur a une position numérotée appelée <em>index</em>, qui commence à <strong>0</strong>. On crée un tableau avec des crochets <code>[ ]</code> et on accède à un élément par son index, ex. <code>$t[0]</code> pour le premier.</p>"
            },
            {
              "kind": "prose",
              "title": "Le tableau associatif",
              "body": "<p>Dans un <strong>tableau associatif</strong>, on remplace les index numériques par des <strong>clés</strong> de notre choix (du texte). Chaque clé pointe vers une valeur, comme une fiche.</p><p>On écrit <code>[\"cle\" =&gt; valeur]</code> et on accède à la valeur par sa clé, ex. <code>$personne[\"nom\"]</code>. C'est pratique pour décrire un objet avec des champs nommés.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Deux sortes de tableaux",
              "code": "<?php\n// tableau indexe (index 0, 1, 2)\n$couleurs = [\"rouge\", \"vert\", \"bleu\"];\necho $couleurs[0];\necho \"\\n\";\n// tableau associatif (cles texte)\n$user = [\"nom\" => \"Sami\", \"age\" => 25];\necho $user[\"nom\"];\n?>"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Rappel : l'index commence à 0. Prédis la sortie.</p>",
              "starterCode": "<?php\n$jours = [\"lundi\", \"mardi\", \"mercredi\"];\necho $jours[1];\n?>",
              "expectedOutput": "mardi",
              "hints": [
                "Index 0 = lundi, index 1 = mardi.",
                "On demande l'index 1."
              ],
              "variants": [
                {
                  "prompt": "<p>Rappel : l'index commence à 0. Prédis la sortie.</p>",
                  "starterCode": "<?php\n$jours = [\"lundi\", \"mardi\", \"mercredi\"];\necho $jours[1];\n?>",
                  "expectedOutput": "mardi"
                },
                {
                  "prompt": "<p>Rappel : l'index commence à 0. Prédis la sortie.</p>",
                  "expectedOutput": "pomme",
                  "starterCode": "<?php\n$jours = [\"lundi\", \"pomme\", \"mercredi\"];\necho $jours[1];\n?>"
                },
                {
                  "prompt": "<p>Rappel : l'index commence à 0. Prédis la sortie.</p>",
                  "expectedOutput": "chat",
                  "starterCode": "<?php\n$jours = [\"lundi\", \"chat\", \"mercredi\"];\necho $jours[1];\n?>"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Accès par clé dans un tableau associatif.</p>",
              "starterCode": "<?php\n$produit = [\"nom\" => \"Stylo\", \"prix\" => 2];\necho $produit[\"prix\"];\n?>",
              "expectedOutput": "2",
              "hints": [
                "On accède à la valeur reliée à la clé \"prix\".",
                "Cette valeur est 2."
              ],
              "variants": [
                {
                  "prompt": "<p>Accès par clé dans un tableau associatif.</p>",
                  "starterCode": "<?php\n$produit = [\"nom\" => \"Stylo\", \"prix\" => 2];\necho $produit[\"prix\"];\n?>",
                  "expectedOutput": "2"
                },
                {
                  "prompt": "<p>Accès par clé dans un tableau associatif.</p>",
                  "expectedOutput": "3",
                  "starterCode": "<?php\n$produit = [\"nom\" => \"Stylo\", \"prix\" => 3];\necho $produit[\"prix\"];\n?>"
                },
                {
                  "prompt": "<p>Accès par clé dans un tableau associatif.</p>",
                  "expectedOutput": "4",
                  "starterCode": "<?php\n$produit = [\"nom\" => \"Stylo\", \"prix\" => 4];\necho $produit[\"prix\"];\n?>"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Combien d'éléments ? La fonction count compte les éléments.</p>",
              "starterCode": "<?php\n$liste = [5, 8, 1, 9];\necho count($liste);\n?>",
              "expectedOutput": "4",
              "hints": [
                "count renvoie le nombre d'éléments du tableau.",
                "Il y a 4 valeurs dans le tableau."
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>On combine accès et concaténation. Prédis la sortie.</p>",
              "starterCode": "<?php\n$user = [\"prenom\" => \"Eva\", \"ville\" => \"Lyon\"];\necho $user[\"prenom\"] . \" de \" . $user[\"ville\"];\n?>",
              "expectedOutput": "Eva de Lyon",
              "hints": [
                "On lit deux valeurs par leurs clés.",
                "On les colle avec le texte \" de \"."
              ],
              "variants": [
                {
                  "prompt": "<p>On combine accès et concaténation. Prédis la sortie.</p>",
                  "starterCode": "<?php\n$user = [\"prenom\" => \"Eva\", \"ville\" => \"Lyon\"];\necho $user[\"prenom\"] . \" de \" . $user[\"ville\"];\n?>",
                  "expectedOutput": "Eva de Lyon"
                },
                {
                  "prompt": "<p>On combine accès et concaténation. Prédis la sortie.</p>",
                  "expectedOutput": "Lyon de Lyon",
                  "starterCode": "<?php\n$user = [\"ville\" => \"Eva\", \"ville\" => \"Lyon\"];\necho $user[\"ville\"] . \" de \" . $user[\"ville\"];\n?>"
                },
                {
                  "prompt": "<p>On combine accès et concaténation. Prédis la sortie.</p>",
                  "expectedOutput": "Lea de Lyon",
                  "starterCode": "<?php\n$user = [\"prenom\" => \"Lea\", \"ville\" => \"Lyon\"];\necho $user[\"prenom\"] . \" de \" . $user[\"ville\"];\n?>"
                }
              ]
            }
          ]
        },
        {
          "title": "Écrire des fonctions",
          "summary": "Créer ses propres commandes réutilisables avec function.",
          "estMinutes": 20,
          "steps": [
            {
              "kind": "prose",
              "title": "À quoi sert une fonction",
              "body": "<p>Une <strong>fonction</strong> est un bloc de code nommé que l'on peut réutiliser autant de fois qu'on veut. Cela évite de répéter le même code et rend le programme plus clair.</p><p>On déclare une fonction avec le mot-clé <code>function</code>, suivi d'un nom et de parenthèses. À l'intérieur des parenthèses, on peut mettre des <strong>paramètres</strong> : des valeurs qu'on fournit à la fonction pour qu'elle travaille avec.</p>"
            },
            {
              "kind": "prose",
              "title": "Renvoyer une valeur avec return",
              "body": "<p>Une fonction peut <strong>renvoyer un résultat</strong> grâce au mot-clé <code>return</code>. La valeur renvoyée remplace l'appel de la fonction là où on l'a écrit.</p><p>Par exemple, si une fonction <code>somme(2, 3)</code> fait <code>return 5</code>, alors <code>echo somme(2, 3)</code> affichera <code>5</code>. <code>return</code> met aussi fin à la fonction immédiatement.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Une fonction qui additionne",
              "code": "<?php\nfunction additionner($a, $b) {\n  return $a + $b;\n}\n// on appelle la fonction avec deux valeurs\necho additionner(4, 6);\n?>"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Prédis ce qu'affiche l'appel de cette fonction.</p>",
              "starterCode": "<?php\nfunction doubler($n) {\n  return $n * 2;\n}\necho doubler(7);\n?>",
              "expectedOutput": "14",
              "hints": [
                "La fonction renvoie son paramètre multiplié par 2.",
                "7 * 2 = 14."
              ],
              "variants": [
                {
                  "prompt": "<p>Prédis ce qu'affiche l'appel de cette fonction.</p>",
                  "starterCode": "<?php\nfunction doubler($n) {\n  return $n * 2;\n}\necho doubler(7);\n?>",
                  "expectedOutput": "14"
                },
                {
                  "prompt": "<p>Prédis ce qu'affiche l'appel de cette fonction.</p>",
                  "expectedOutput": "21",
                  "starterCode": "<?php\nfunction doubler($n) {\n  return $n * 3;\n}\necho doubler(7);\n?>"
                },
                {
                  "prompt": "<p>Prédis ce qu'affiche l'appel de cette fonction.</p>",
                  "expectedOutput": "28",
                  "starterCode": "<?php\nfunction doubler($n) {\n  return $n * 4;\n}\necho doubler(7);\n?>"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Une fonction qui construit du texte. Que s'affiche-t-il ?</p>",
              "starterCode": "<?php\nfunction saluer($nom) {\n  return \"Bonjour \" . $nom;\n}\necho saluer(\"Zoe\");\n?>",
              "expectedOutput": "Bonjour Zoe",
              "hints": [
                "Le paramètre $nom vaut \"Zoe\".",
                "On colle \"Bonjour \" et le nom."
              ],
              "variants": [
                {
                  "prompt": "<p>Une fonction qui construit du texte. Que s'affiche-t-il ?</p>",
                  "starterCode": "<?php\nfunction saluer($nom) {\n  return \"Bonjour \" . $nom;\n}\necho saluer(\"Zoe\");\n?>",
                  "expectedOutput": "Bonjour Zoe"
                },
                {
                  "prompt": "<p>Une fonction qui construit du texte. Que s'affiche-t-il ?</p>",
                  "expectedOutput": "pommeZoe",
                  "starterCode": "<?php\nfunction saluer($nom) {\n  return \"pomme\" . $nom;\n}\necho saluer(\"Zoe\");\n?>"
                },
                {
                  "prompt": "<p>Une fonction qui construit du texte. Que s'affiche-t-il ?</p>",
                  "expectedOutput": "chatZoe",
                  "starterCode": "<?php\nfunction saluer($nom) {\n  return \"chat\" . $nom;\n}\necho saluer(\"Zoe\");\n?>"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>On peut appeler une fonction plusieurs fois. Prédis la sortie.</p>",
              "starterCode": "<?php\nfunction carre($x) {\n  return $x * $x;\n}\necho carre(3);\necho \"\\n\";\necho carre(4);\n?>",
              "expectedOutput": "9\n16",
              "hints": [
                "carre(3) = 3*3 = 9.",
                "carre(4) = 4*4 = 16, sur une nouvelle ligne."
              ],
              "variants": [
                {
                  "prompt": "<p>On peut appeler une fonction plusieurs fois. Prédis la sortie.</p>",
                  "starterCode": "<?php\nfunction carre($x) {\n  return $x * $x;\n}\necho carre(3);\necho \"\\n\";\necho carre(4);\n?>",
                  "expectedOutput": "9\n16"
                },
                {
                  "prompt": "<p>On peut appeler une fonction plusieurs fois. Prédis la sortie.</p>",
                  "expectedOutput": "16\n16",
                  "starterCode": "<?php\nfunction carre($x) {\n  return $x * $x;\n}\necho carre(4);\necho \"\\n\";\necho carre(4);\n?>"
                },
                {
                  "prompt": "<p>On peut appeler une fonction plusieurs fois. Prédis la sortie.</p>",
                  "expectedOutput": "25\n16",
                  "starterCode": "<?php\nfunction carre($x) {\n  return $x * $x;\n}\necho carre(5);\necho \"\\n\";\necho carre(4);\n?>"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Une fonction avec une condition. Que va-t-elle renvoyer ?</p>",
              "starterCode": "<?php\nfunction estPair($n) {\n  if ($n % 2 == 0) {\n    return \"pair\";\n  }\n  return \"impair\";\n}\necho estPair(5);\n?>",
              "expectedOutput": "impair",
              "hints": [
                "% donne le reste de la division. 5 % 2 vaut 1.",
                "Le reste n'est pas 0, donc on renvoie \"impair\"."
              ],
              "variants": [
                {
                  "prompt": "<p>Une fonction avec une condition. Que va-t-elle renvoyer ?</p>",
                  "starterCode": "<?php\nfunction estPair($n) {\n  if ($n % 2 == 0) {\n    return \"pair\";\n  }\n  return \"impair\";\n}\necho estPair(5);\n?>",
                  "expectedOutput": "impair"
                },
                {
                  "prompt": "<p>Une fonction avec une condition. Que va-t-elle renvoyer ?</p>",
                  "expectedOutput": "pomme",
                  "starterCode": "<?php\nfunction estPair($n) {\n  if ($n % 2 == 0) {\n    return \"pair\";\n  }\n  return \"pomme\";\n}\necho estPair(5);\n?>"
                },
                {
                  "prompt": "<p>Une fonction avec une condition. Que va-t-elle renvoyer ?</p>",
                  "expectedOutput": "chat",
                  "starterCode": "<?php\nfunction estPair($n) {\n  if ($n % 2 == 0) {\n    return \"pair\";\n  }\n  return \"chat\";\n}\necho estPair(5);\n?>"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "title": "Programmation orientée objet",
      "summary": "Modéliser des objets avec des classes, des propriétés, des méthodes et l'héritage.",
      "lessons": [
        {
          "title": "Classes et objets",
          "summary": "Définir un modèle avec class et créer des objets avec new.",
          "estMinutes": 20,
          "steps": [
            {
              "kind": "prose",
              "title": "Pourquoi la POO",
              "body": "<p>La <strong>programmation orientée objet</strong> (POO) consiste à regrouper des données et les actions qui les concernent dans un même ensemble appelé <strong>objet</strong>. C'est une façon d'organiser le code qui le rend plus clair et réutilisable, surtout dans les gros projets.</p><p>Une <strong>classe</strong> est le <em>plan</em> qui décrit un type d'objet : ses <strong>propriétés</strong> (les données) et ses <strong>méthodes</strong> (les fonctions de l'objet). À partir de ce plan, on fabrique des objets concrets avec le mot-clé <code>new</code>.</p>"
            },
            {
              "kind": "prose",
              "title": "Propriétés, $this et méthodes",
              "body": "<p>À l'intérieur d'une classe, on déclare des <strong>propriétés</strong> (des variables attachées à l'objet) et des <strong>méthodes</strong> (des fonctions attachées à l'objet).</p><p>Le mot-clé spécial <code>$this</code> désigne <strong>l'objet courant</strong>, celui sur lequel la méthode travaille. On accède à une propriété avec la flèche <code>-&gt;</code>, par exemple <code>$this-&gt;nom</code>. De l'extérieur, on écrit <code>$objet-&gt;nom</code> ou <code>$objet-&gt;methode()</code>.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Une classe simple",
              "code": "<?php\nclass Chien {\n  public $nom = \"Rex\";\n  public function aboyer() {\n    return $this->nom . \" fait Wouf\";\n  }\n}\n$c = new Chien();   // on cree un objet\necho $c->aboyer();\n?>"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Prédis la sortie de ce programme orienté objet.</p>",
              "starterCode": "<?php\nclass Voiture {\n  public $marque = \"Peugeot\";\n}\n$v = new Voiture();\necho $v->marque;\n?>",
              "expectedOutput": "Peugeot",
              "hints": [
                "On lit la propriété marque de l'objet $v.",
                "Sa valeur par défaut est Peugeot."
              ],
              "variants": [
                {
                  "prompt": "<p>Prédis la sortie de ce programme orienté objet.</p>",
                  "starterCode": "<?php\nclass Voiture {\n  public $marque = \"Peugeot\";\n}\n$v = new Voiture();\necho $v->marque;\n?>",
                  "expectedOutput": "Peugeot"
                },
                {
                  "prompt": "<p>Prédis la sortie de ce programme orienté objet.</p>",
                  "expectedOutput": "pomme",
                  "starterCode": "<?php\nclass Voiture {\n  public $marque = \"pomme\";\n}\n$v = new Voiture();\necho $v->marque;\n?>"
                },
                {
                  "prompt": "<p>Prédis la sortie de ce programme orienté objet.</p>",
                  "expectedOutput": "chat",
                  "starterCode": "<?php\nclass Voiture {\n  public $marque = \"chat\";\n}\n$v = new Voiture();\necho $v->marque;\n?>"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Une méthode utilise $this. Que s'affiche-t-il ?</p>",
              "starterCode": "<?php\nclass Compteur {\n  public $valeur = 10;\n  public function afficher() {\n    return $this->valeur;\n  }\n}\n$cpt = new Compteur();\necho $cpt->afficher();\n?>",
              "expectedOutput": "10",
              "hints": [
                "$this->valeur vaut la propriété valeur de l'objet.",
                "Elle vaut 10 par défaut."
              ],
              "variants": [
                {
                  "prompt": "<p>Une méthode utilise $this. Que s'affiche-t-il ?</p>",
                  "starterCode": "<?php\nclass Compteur {\n  public $valeur = 10;\n  public function afficher() {\n    return $this->valeur;\n  }\n}\n$cpt = new Compteur();\necho $cpt->afficher();\n?>",
                  "expectedOutput": "10"
                },
                {
                  "prompt": "<p>Une méthode utilise $this. Que s'affiche-t-il ?</p>",
                  "expectedOutput": "11",
                  "starterCode": "<?php\nclass Compteur {\n  public $valeur = 11;\n  public function afficher() {\n    return $this->valeur;\n  }\n}\n$cpt = new Compteur();\necho $cpt->afficher();\n?>"
                },
                {
                  "prompt": "<p>Une méthode utilise $this. Que s'affiche-t-il ?</p>",
                  "expectedOutput": "12",
                  "starterCode": "<?php\nclass Compteur {\n  public $valeur = 12;\n  public function afficher() {\n    return $this->valeur;\n  }\n}\n$cpt = new Compteur();\necho $cpt->afficher();\n?>"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>On peut modifier une propriété de l'extérieur. Prédis la sortie.</p>",
              "starterCode": "<?php\nclass Joueur {\n  public $score = 0;\n}\n$j = new Joueur();\n$j->score = 50;\necho $j->score;\n?>",
              "expectedOutput": "50",
              "hints": [
                "On change la propriété score à 50.",
                "Le echo affiche la nouvelle valeur."
              ],
              "variants": [
                {
                  "prompt": "<p>On peut modifier une propriété de l'extérieur. Prédis la sortie.</p>",
                  "starterCode": "<?php\nclass Joueur {\n  public $score = 0;\n}\n$j = new Joueur();\n$j->score = 50;\necho $j->score;\n?>",
                  "expectedOutput": "50"
                },
                {
                  "prompt": "<p>On peut modifier une propriété de l'extérieur. Prédis la sortie.</p>",
                  "expectedOutput": "51",
                  "starterCode": "<?php\nclass Joueur {\n  public $score = 0;\n}\n$j = new Joueur();\n$j->score = 51;\necho $j->score;\n?>"
                },
                {
                  "prompt": "<p>On peut modifier une propriété de l'extérieur. Prédis la sortie.</p>",
                  "expectedOutput": "52",
                  "starterCode": "<?php\nclass Joueur {\n  public $score = 0;\n}\n$j = new Joueur();\n$j->score = 52;\necho $j->score;\n?>"
                }
              ]
            }
          ]
        },
        {
          "title": "Le constructeur __construct",
          "summary": "Initialiser un objet dès sa création avec des valeurs choisies.",
          "estMinutes": 20,
          "steps": [
            {
              "kind": "prose",
              "title": "À quoi sert le constructeur",
              "body": "<p>Le <strong>constructeur</strong> est une méthode spéciale nommée <code>__construct</code> (deux soulignés devant). PHP l'appelle <strong>automatiquement</strong> au moment où l'on crée l'objet avec <code>new</code>.</p><p>Il sert à <strong>initialiser</strong> l'objet, c'est-à-dire à donner des valeurs de départ à ses propriétés. On peut lui passer des arguments entre les parenthèses de <code>new</code>, par exemple <code>new Personne(\"Ali\")</code>.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Initialiser avec un constructeur",
              "code": "<?php\nclass Personne {\n  public $nom;\n  public function __construct($nom) {\n    $this->nom = $nom; // on range l'argument dans la propriete\n  }\n  public function presenter() {\n    return \"Je suis \" . $this->nom;\n  }\n}\n$p = new Personne(\"Ali\");\necho $p->presenter();\n?>"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Prédis la sortie. Le constructeur reçoit une valeur.</p>",
              "starterCode": "<?php\nclass Animal {\n  public $type;\n  public function __construct($type) {\n    $this->type = $type;\n  }\n}\n$a = new Animal(\"chat\");\necho $a->type;\n?>",
              "expectedOutput": "chat",
              "hints": [
                "L'argument \"chat\" est rangé dans la propriété type.",
                "On affiche ensuite cette propriété."
              ],
              "variants": [
                {
                  "prompt": "<p>Prédis la sortie. Le constructeur reçoit une valeur.</p>",
                  "starterCode": "<?php\nclass Animal {\n  public $type;\n  public function __construct($type) {\n    $this->type = $type;\n  }\n}\n$a = new Animal(\"chat\");\necho $a->type;\n?>",
                  "expectedOutput": "chat"
                },
                {
                  "prompt": "<p>Prédis la sortie. Le constructeur reçoit une valeur.</p>",
                  "expectedOutput": "pomme",
                  "starterCode": "<?php\nclass Animal {\n  public $type;\n  public function __construct($type) {\n    $this->type = $type;\n  }\n}\n$a = new Animal(\"pomme\");\necho $a->type;\n?>"
                },
                {
                  "prompt": "<p>Prédis la sortie. Le constructeur reçoit une valeur.</p>",
                  "expectedOutput": "soleil",
                  "starterCode": "<?php\nclass Animal {\n  public $type;\n  public function __construct($type) {\n    $this->type = $type;\n  }\n}\n$a = new Animal(\"soleil\");\necho $a->type;\n?>"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Deux objets différents à partir d'une même classe. Que s'affiche-t-il ?</p>",
              "starterCode": "<?php\nclass Produit {\n  public $prix;\n  public function __construct($prix) {\n    $this->prix = $prix;\n  }\n  public function avecTaxe() {\n    return $this->prix + 2;\n  }\n}\n$p = new Produit(10);\necho $p->avecTaxe();\n?>",
              "expectedOutput": "12",
              "hints": [
                "Le prix est initialisé à 10.",
                "La méthode renvoie le prix + 2 = 12."
              ],
              "variants": [
                {
                  "prompt": "<p>Deux objets différents à partir d'une même classe. Que s'affiche-t-il ?</p>",
                  "starterCode": "<?php\nclass Produit {\n  public $prix;\n  public function __construct($prix) {\n    $this->prix = $prix;\n  }\n  public function avecTaxe() {\n    return $this->prix + 2;\n  }\n}\n$p = new Produit(10);\necho $p->avecTaxe();\n?>",
                  "expectedOutput": "12"
                },
                {
                  "prompt": "<p>Deux objets différents à partir d'une même classe. Que s'affiche-t-il ?</p>",
                  "expectedOutput": "13",
                  "starterCode": "<?php\nclass Produit {\n  public $prix;\n  public function __construct($prix) {\n    $this->prix = $prix;\n  }\n  public function avecTaxe() {\n    return $this->prix + 3;\n  }\n}\n$p = new Produit(10);\necho $p->avecTaxe();\n?>"
                },
                {
                  "prompt": "<p>Deux objets différents à partir d'une même classe. Que s'affiche-t-il ?</p>",
                  "expectedOutput": "14",
                  "starterCode": "<?php\nclass Produit {\n  public $prix;\n  public function __construct($prix) {\n    $this->prix = $prix;\n  }\n  public function avecTaxe() {\n    return $this->prix + 4;\n  }\n}\n$p = new Produit(10);\necho $p->avecTaxe();\n?>"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Un constructeur avec deux paramètres. Prédis la sortie exacte.</p>",
              "starterCode": "<?php\nclass Point {\n  public $x;\n  public $y;\n  public function __construct($x, $y) {\n    $this->x = $x;\n    $this->y = $y;\n  }\n  public function afficher() {\n    return $this->x . \",\" . $this->y;\n  }\n}\n$pt = new Point(3, 7);\necho $pt->afficher();\n?>",
              "expectedOutput": "3,7",
              "hints": [
                "x vaut 3 et y vaut 7.",
                "On les colle avec une virgule entre les deux."
              ],
              "variants": [
                {
                  "prompt": "<p>Un constructeur avec deux paramètres. Prédis la sortie exacte.</p>",
                  "starterCode": "<?php\nclass Point {\n  public $x;\n  public $y;\n  public function __construct($x, $y) {\n    $this->x = $x;\n    $this->y = $y;\n  }\n  public function afficher() {\n    return $this->x . \",\" . $this->y;\n  }\n}\n$pt = new Point(3, 7);\necho $pt->afficher();\n?>",
                  "expectedOutput": "3,7"
                },
                {
                  "prompt": "<p>Un constructeur avec deux paramètres. Prédis la sortie exacte.</p>",
                  "expectedOutput": "3pomme7",
                  "starterCode": "<?php\nclass Point {\n  public $x;\n  public $y;\n  public function __construct($x, $y) {\n    $this->x = $x;\n    $this->y = $y;\n  }\n  public function afficher() {\n    return $this->x . \"pomme\" . $this->y;\n  }\n}\n$pt = new Point(3, 7);\necho $pt->afficher();\n?>"
                },
                {
                  "prompt": "<p>Un constructeur avec deux paramètres. Prédis la sortie exacte.</p>",
                  "expectedOutput": "3chat7",
                  "starterCode": "<?php\nclass Point {\n  public $x;\n  public $y;\n  public function __construct($x, $y) {\n    $this->x = $x;\n    $this->y = $y;\n  }\n  public function afficher() {\n    return $this->x . \"chat\" . $this->y;\n  }\n}\n$pt = new Point(3, 7);\necho $pt->afficher();\n?>"
                }
              ]
            }
          ]
        },
        {
          "title": "L'héritage avec extends",
          "summary": "Créer une classe spécialisée qui réutilise une classe existante.",
          "estMinutes": 20,
          "steps": [
            {
              "kind": "prose",
              "title": "Réutiliser grâce à l'héritage",
              "body": "<p>L'<strong>héritage</strong> permet de créer une nouvelle classe à partir d'une classe existante, en réutilisant ses propriétés et méthodes. On utilise le mot-clé <code>extends</code>.</p><p>La classe <em>fille</em> hérite de tout ce que possède la classe <em>parente</em>, et peut ajouter ses propres méthodes ou en redéfinir. Cela évite de réécrire le code commun. Exemple : une classe <code>Chat</code> qui <code>extends Animal</code> profite de tout ce qu'Animal sait faire.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Une classe fille",
              "code": "<?php\nclass Animal {\n  public function manger() {\n    return \"Je mange\";\n  }\n}\nclass Chat extends Animal {\n  public function miauler() {\n    return \"Miaou\";\n  }\n}\n$minou = new Chat();\necho $minou->manger();  // herite d'Animal\necho \"\\n\";\necho $minou->miauler(); // propre au Chat\n?>"
            },
            {
              "kind": "exercise",
              "prompt": "<p>La classe fille utilise une méthode héritée. Prédis la sortie.</p>",
              "starterCode": "<?php\nclass Vehicule {\n  public function rouler() {\n    return \"Je roule\";\n  }\n}\nclass Moto extends Vehicule {\n}\n$m = new Moto();\necho $m->rouler();\n?>",
              "expectedOutput": "Je roule",
              "hints": [
                "Moto n'a pas de méthode rouler, mais elle l'hérite de Vehicule.",
                "L'appel renvoie donc \"Je roule\"."
              ],
              "variants": [
                {
                  "prompt": "<p>La classe fille utilise une méthode héritée. Prédis la sortie.</p>",
                  "starterCode": "<?php\nclass Vehicule {\n  public function rouler() {\n    return \"Je roule\";\n  }\n}\nclass Moto extends Vehicule {\n}\n$m = new Moto();\necho $m->rouler();\n?>",
                  "expectedOutput": "Je roule"
                },
                {
                  "prompt": "<p>La classe fille utilise une méthode héritée. Prédis la sortie.</p>",
                  "expectedOutput": "pomme",
                  "starterCode": "<?php\nclass Vehicule {\n  public function rouler() {\n    return \"pomme\";\n  }\n}\nclass Moto extends Vehicule {\n}\n$m = new Moto();\necho $m->rouler();\n?>"
                },
                {
                  "prompt": "<p>La classe fille utilise une méthode héritée. Prédis la sortie.</p>",
                  "expectedOutput": "chat",
                  "starterCode": "<?php\nclass Vehicule {\n  public function rouler() {\n    return \"chat\";\n  }\n}\nclass Moto extends Vehicule {\n}\n$m = new Moto();\necho $m->rouler();\n?>"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>L'héritage transmet aussi les propriétés. Que s'affiche-t-il ?</p>",
              "starterCode": "<?php\nclass Base {\n  public $nom = \"objet\";\n}\nclass Special extends Base {\n}\n$s = new Special();\necho $s->nom;\n?>",
              "expectedOutput": "objet",
              "hints": [
                "Special hérite de la propriété nom de Base.",
                "Sa valeur par défaut est \"objet\"."
              ],
              "variants": [
                {
                  "prompt": "<p>L'héritage transmet aussi les propriétés. Que s'affiche-t-il ?</p>",
                  "starterCode": "<?php\nclass Base {\n  public $nom = \"objet\";\n}\nclass Special extends Base {\n}\n$s = new Special();\necho $s->nom;\n?>",
                  "expectedOutput": "objet"
                },
                {
                  "prompt": "<p>L'héritage transmet aussi les propriétés. Que s'affiche-t-il ?</p>",
                  "expectedOutput": "pomme",
                  "starterCode": "<?php\nclass Base {\n  public $nom = \"pomme\";\n}\nclass Special extends Base {\n}\n$s = new Special();\necho $s->nom;\n?>"
                },
                {
                  "prompt": "<p>L'héritage transmet aussi les propriétés. Que s'affiche-t-il ?</p>",
                  "expectedOutput": "chat",
                  "starterCode": "<?php\nclass Base {\n  public $nom = \"chat\";\n}\nclass Special extends Base {\n}\n$s = new Special();\necho $s->nom;\n?>"
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>La fille ajoute son constructeur et combine héritage + méthode propre. Prédis la sortie exacte.</p>",
              "starterCode": "<?php\nclass Personne {\n  public $nom;\n  public function __construct($nom) {\n    $this->nom = $nom;\n  }\n  public function direNom() {\n    return \"Nom : \" . $this->nom;\n  }\n}\nclass Etudiant extends Personne {\n  public function etudier() {\n    return $this->nom . \" etudie\";\n  }\n}\n$e = new Etudiant(\"Lina\");\necho $e->direNom();\necho \"\\n\";\necho $e->etudier();\n?>",
              "expectedOutput": "Nom : Lina\nLina etudie",
              "hints": [
                "Le constructeur hérité range \"Lina\" dans nom.",
                "direNom vient du parent, etudier est propre à Etudiant."
              ],
              "variants": [
                {
                  "prompt": "<p>La fille ajoute son constructeur et combine héritage + méthode propre. Prédis la sortie exacte.</p>",
                  "starterCode": "<?php\nclass Personne {\n  public $nom;\n  public function __construct($nom) {\n    $this->nom = $nom;\n  }\n  public function direNom() {\n    return \"Nom : \" . $this->nom;\n  }\n}\nclass Etudiant extends Personne {\n  public function etudier() {\n    return $this->nom . \" etudie\";\n  }\n}\n$e = new Etudiant(\"Lina\");\necho $e->direNom();\necho \"\\n\";\necho $e->etudier();\n?>",
                  "expectedOutput": "Nom : Lina\nLina etudie"
                },
                {
                  "prompt": "<p>La fille ajoute son constructeur et combine héritage + méthode propre. Prédis la sortie exacte.</p>",
                  "expectedOutput": "pommeLina\nLina etudie",
                  "starterCode": "<?php\nclass Personne {\n  public $nom;\n  public function __construct($nom) {\n    $this->nom = $nom;\n  }\n  public function direNom() {\n    return \"pomme\" . $this->nom;\n  }\n}\nclass Etudiant extends Personne {\n  public function etudier() {\n    return $this->nom . \" etudie\";\n  }\n}\n$e = new Etudiant(\"Lina\");\necho $e->direNom();\necho \"\\n\";\necho $e->etudier();\n?>"
                },
                {
                  "prompt": "<p>La fille ajoute son constructeur et combine héritage + méthode propre. Prédis la sortie exacte.</p>",
                  "expectedOutput": "chatLina\nLina etudie",
                  "starterCode": "<?php\nclass Personne {\n  public $nom;\n  public function __construct($nom) {\n    $this->nom = $nom;\n  }\n  public function direNom() {\n    return \"chat\" . $this->nom;\n  }\n}\nclass Etudiant extends Personne {\n  public function etudier() {\n    return $this->nom . \" etudie\";\n  }\n}\n$e = new Etudiant(\"Lina\");\necho $e->direNom();\necho \"\\n\";\necho $e->etudier();\n?>"
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};

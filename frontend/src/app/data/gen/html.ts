export const RAW_HTML = {
  "chapters": [
    {
      "title": "Découverte",
      "summary": "Comprendre ce qu'est le HTML, comment une page est structurée, et écrire ses premiers titres et paragraphes.",
      "lessons": [
        {
          "title": "Qu'est-ce que le HTML ?",
          "summary": "Le rôle du HTML : donner une structure et un contenu à une page web grâce aux balises.",
          "estMinutes": 12,
          "steps": [
            {
              "kind": "prose",
              "title": "Le langage des pages web",
              "body": "<p>Le <strong>HTML</strong> (HyperText Markup Language) est le langage qui sert à <strong>construire le contenu</strong> d'une page web : les titres, les paragraphes, les images, les liens, etc.</p><p>Quand tu ouvres un site dans ton navigateur, celui-ci lit du HTML et l'affiche à l'écran. Sans HTML, il n'y aurait pas de page : c'est la <em>structure de base</em> de tout le web.</p><p>Le HTML ne s'occupe <strong>pas</strong> de la couleur ou de la mise en page (ça, c'est le rôle du CSS), ni de l'interactivité (le JavaScript). Son seul travail : dire <em>« voici un titre »</em>, <em>« voici un paragraphe »</em>, <em>« voici une image »</em>.</p>"
            },
            {
              "kind": "prose",
              "title": "Les balises",
              "body": "<p>Le HTML est fait de <strong>balises</strong>. Une balise est un mot entouré de chevrons, par exemple <code>&lt;p&gt;</code>.</p><p>La plupart des balises vont par paire : une balise <em>ouvrante</em> et une balise <em>fermante</em>. La fermante a une barre oblique : <code>&lt;/p&gt;</code>. Le contenu se place entre les deux :</p><ul><li><code>&lt;p&gt;</code> j'écris ici <code>&lt;/p&gt;</code></li></ul><p>L'ensemble « balise ouvrante + contenu + balise fermante » s'appelle un <strong>élément</strong>.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Une première balise",
              "code": "<!-- Un paragraphe : du texte entre une balise ouvrante et une balise fermante -->\n<p>Bonjour le monde !</p>\n\n<!-- Le navigateur affichera simplement : Bonjour le monde ! -->"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Écris un paragraphe contenant le texte <code>Salut</code>. Utilise une balise <code>&lt;p&gt;</code> ouvrante et fermante.</p>",
              "starterHtml": "",
              "expectedContains": [
                "<p>",
                "salut",
                "</p>"
              ],
              "hints": [
                "Une balise ouvrante ressemble à <p>.",
                "La balise fermante a une barre oblique : </p>.",
                "Place le mot Salut entre les deux balises."
              ],
              "variants": [
                {
                  "prompt": "<p>Écris un paragraphe contenant le texte <code>Salut</code>. Utilise une balise <code>&lt;p&gt;</code> ouvrante et fermante.</p>",
                  "starterHtml": "",
                  "expectedContains": [
                    "<p>",
                    "salut",
                    "</p>"
                  ]
                },
                {
                  "prompt": "<p>Écris un paragraphe contenant le texte <code>Bonjour</code>. Utilise une balise <code>&lt;p&gt;</code> ouvrante et fermante.</p>",
                  "starterHtml": "",
                  "expectedContains": [
                    "<p>",
                    "bonjour",
                    "</p>"
                  ]
                },
                {
                  "prompt": "<p>Écris un paragraphe contenant le texte <code>Bienvenue</code>. Utilise une balise <code>&lt;p&gt;</code> ouvrante et fermante.</p>",
                  "starterHtml": "",
                  "expectedContains": [
                    "<p>",
                    "bienvenue",
                    "</p>"
                  ]
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Crée deux paragraphes l'un après l'autre : le premier contient <code>Première ligne</code>, le second <code>Deuxième ligne</code>.</p>",
              "starterHtml": "<p>Première ligne</p>\n",
              "expectedContains": [
                "<p>",
                "première ligne",
                "</p>",
                "deuxième ligne"
              ],
              "hints": [
                "Garde le premier paragraphe déjà écrit.",
                "Ajoute en dessous un second <p>...</p>.",
                "Chaque paragraphe a sa propre paire de balises."
              ],
              "variants": [
                {
                  "prompt": "<p>Crée deux paragraphes l'un après l'autre : le premier contient <code>Première ligne</code>, le second <code>Deuxième ligne</code>.</p>",
                  "starterHtml": "<p>Première ligne</p>\n",
                  "expectedContains": [
                    "<p>",
                    "première ligne",
                    "</p>",
                    "deuxième ligne"
                  ]
                },
                {
                  "prompt": "<p>Crée deux paragraphes l'un après l'autre : le premier contient <code>Salut</code>, le second <code>Deuxième ligne</code>.</p>",
                  "starterHtml": "<p>Salut</p>\n",
                  "expectedContains": [
                    "<p>",
                    "salut",
                    "</p>",
                    "deuxième ligne"
                  ]
                },
                {
                  "prompt": "<p>Crée deux paragraphes l'un après l'autre : le premier contient <code>Bonjour</code>, le second <code>Deuxième ligne</code>.</p>",
                  "starterHtml": "<p>Bonjour</p>\n",
                  "expectedContains": [
                    "<p>",
                    "bonjour",
                    "</p>",
                    "deuxième ligne"
                  ]
                }
              ]
            }
          ]
        },
        {
          "title": "Les titres",
          "summary": "Utiliser les balises h1 à h6 pour hiérarchiser le contenu d'une page.",
          "estMinutes": 12,
          "steps": [
            {
              "kind": "prose",
              "title": "Pourquoi des titres ?",
              "body": "<p>Une page web s'organise comme un document : un grand titre, des sous-titres, des sections. En HTML, on utilise les balises <strong>de titre</strong> qui vont de <code>&lt;h1&gt;</code> à <code>&lt;h6&gt;</code>.</p><p><code>&lt;h1&gt;</code> est le <strong>titre le plus important</strong> (souvent le titre principal de la page). <code>&lt;h6&gt;</code> est le moins important. Plus le chiffre est grand, plus le titre est « petit » dans la hiérarchie.</p><p>Les titres aident le lecteur à se repérer, mais aussi Google et les outils pour personnes malvoyantes à comprendre l'organisation de la page. On n'utilise donc pas un titre juste « pour faire gros » : on l'utilise pour sa <em>signification</em>.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Une hiérarchie de titres",
              "code": "<h1>Mon blog de cuisine</h1>\n\n<h2>Les desserts</h2>\n<p>Voici mes recettes sucrées préférées.</p>\n\n<h2>Les plats</h2>\n<h3>Les pâtes</h3>\n<p>Rapides et faciles.</p>"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Écris un titre principal de niveau 1 contenant le texte <code>Mon site</code>.</p>",
              "starterHtml": "",
              "expectedContains": [
                "<h1>",
                "mon site",
                "</h1>"
              ],
              "hints": [
                "Le titre le plus important utilise la balise <h1>.",
                "N'oublie pas la balise fermante </h1>.",
                "Place le texte entre les deux balises."
              ],
              "variants": [
                {
                  "prompt": "<p>Écris un titre principal de niveau 1 contenant le texte <code>Mon site</code>.</p>",
                  "starterHtml": "",
                  "expectedContains": [
                    "<h1>",
                    "mon site",
                    "</h1>"
                  ]
                },
                {
                  "prompt": "<p>Écris un titre principal de niveau 1 contenant le texte <code>Salut</code>.</p>",
                  "starterHtml": "",
                  "expectedContains": [
                    "<h1>",
                    "salut",
                    "</h1>"
                  ]
                },
                {
                  "prompt": "<p>Écris un titre principal de niveau 1 contenant le texte <code>Bonjour</code>.</p>",
                  "starterHtml": "",
                  "expectedContains": [
                    "<h1>",
                    "bonjour",
                    "</h1>"
                  ]
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Crée un titre de niveau 1 <code>Recettes</code> suivi d'un sous-titre de niveau 2 <code>Desserts</code>.</p>",
              "starterHtml": "<h1>Recettes</h1>\n",
              "expectedContains": [
                "<h1>",
                "recettes",
                "</h1>",
                "<h2>",
                "desserts",
                "</h2>"
              ],
              "hints": [
                "Le sous-titre utilise <h2>.",
                "Place le <h2> en dessous du <h1>.",
                "Chaque titre a sa balise fermante."
              ],
              "variants": [
                {
                  "prompt": "<p>Crée un titre de niveau 1 <code>Recettes</code> suivi d'un sous-titre de niveau 2 <code>Desserts</code>.</p>",
                  "starterHtml": "<h1>Recettes</h1>\n",
                  "expectedContains": [
                    "<h1>",
                    "recettes",
                    "</h1>",
                    "<h2>",
                    "desserts",
                    "</h2>"
                  ]
                },
                {
                  "prompt": "<p>Crée un titre de niveau 1 <code>Salut</code> suivi d'un sous-titre de niveau 2 <code>Desserts</code>.</p>",
                  "starterHtml": "<h1>Salut</h1>\n",
                  "expectedContains": [
                    "<h1>",
                    "salut",
                    "</h1>",
                    "<h2>",
                    "desserts",
                    "</h2>"
                  ]
                },
                {
                  "prompt": "<p>Crée un titre de niveau 1 <code>Bonjour</code> suivi d'un sous-titre de niveau 2 <code>Desserts</code>.</p>",
                  "starterHtml": "<h1>Bonjour</h1>\n",
                  "expectedContains": [
                    "<h1>",
                    "bonjour",
                    "</h1>",
                    "<h2>",
                    "desserts",
                    "</h2>"
                  ]
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Construis un petit plan : un titre <code>&lt;h1&gt;</code> <code>Cours</code>, un sous-titre <code>&lt;h2&gt;</code> <code>Chapitre 1</code>, puis un paragraphe <code>&lt;p&gt;</code> <code>Introduction au cours.</code></p>",
              "starterHtml": "<h1>Cours</h1>\n",
              "expectedContains": [
                "<h1>",
                "cours",
                "</h1>",
                "<h2>",
                "chapitre 1",
                "</h2>",
                "<p>",
                "introduction",
                "</p>"
              ],
              "hints": [
                "Empile les éléments dans l'ordre : titre, sous-titre, paragraphe.",
                "Le paragraphe utilise <p>...</p>.",
                "Chaque élément est sur sa propre ligne pour plus de clarté."
              ],
              "variants": [
                {
                  "prompt": "<p>Construis un petit plan : un titre <code>&lt;h1&gt;</code> <code>Cours</code>, un sous-titre <code>&lt;h2&gt;</code> <code>Chapitre 1</code>, puis un paragraphe <code>&lt;p&gt;</code> <code>Introduction au cours.</code></p>",
                  "starterHtml": "<h1>Cours</h1>\n",
                  "expectedContains": [
                    "<h1>",
                    "cours",
                    "</h1>",
                    "<h2>",
                    "chapitre 1",
                    "</h2>",
                    "<p>",
                    "introduction",
                    "</p>"
                  ]
                },
                {
                  "prompt": "<p>Construis un petit plan : un titre <code>&lt;h1&gt;</code> <code>Salut</code>, un sous-titre <code>&lt;h2&gt;</code> <code>Chapitre 1</code>, puis un paragraphe <code>&lt;p&gt;</code> <code>Introduction au Salut.</code></p>",
                  "starterHtml": "<h1>Salut</h1>\n",
                  "expectedContains": [
                    "<h1>",
                    "salut",
                    "</h1>",
                    "<h2>",
                    "chapitre 1",
                    "</h2>",
                    "<p>",
                    "introduction",
                    "</p>"
                  ]
                },
                {
                  "prompt": "<p>Construis un petit plan : un titre <code>&lt;h1&gt;</code> <code>Bonjour</code>, un sous-titre <code>&lt;h2&gt;</code> <code>Chapitre 1</code>, puis un paragraphe <code>&lt;p&gt;</code> <code>Introduction au Bonjour.</code></p>",
                  "starterHtml": "<h1>Bonjour</h1>\n",
                  "expectedContains": [
                    "<h1>",
                    "bonjour",
                    "</h1>",
                    "<h2>",
                    "chapitre 1",
                    "</h2>",
                    "<p>",
                    "introduction",
                    "</p>"
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "title": "Texte & liens",
      "summary": "Mettre du texte en valeur, créer des liens vers d'autres pages et afficher des images.",
      "lessons": [
        {
          "title": "Mettre le texte en valeur",
          "summary": "Utiliser strong et em pour donner de l'importance ou de l'emphase à certains mots.",
          "estMinutes": 10,
          "steps": [
            {
              "kind": "prose",
              "title": "Gras et italique, mais avec du sens",
              "body": "<p>Dans un texte, on veut parfois insister sur un mot. Le HTML propose deux balises principales :</p><ul><li><code>&lt;strong&gt;</code> : indique un mot <strong>important</strong>. Le navigateur l'affiche en gras.</li><li><code>&lt;em&gt;</code> : indique une <em>emphase</em>, une nuance de ton. Le navigateur l'affiche en italique.</li></ul><p>On place ces balises <strong>à l'intérieur</strong> d'un texte, par exemple dans un paragraphe. Elles ne servent pas qu'à « faire joli » : elles donnent du sens, ce qui aide notamment les lecteurs d'écran.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Gras et italique dans un paragraphe",
              "code": "<p>\n  Attention : ceci est <strong>très important</strong>.\n  Et là, je le dis avec <em>insistance</em>.\n</p>"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Dans un paragraphe, mets le mot <code>important</code> en gras avec <code>&lt;strong&gt;</code>. Le paragraphe doit contenir : <code>Ceci est important</code>.</p>",
              "starterHtml": "<p>Ceci est important</p>\n",
              "expectedContains": [
                "<p>",
                "<strong>",
                "important",
                "</strong>",
                "</p>"
              ],
              "hints": [
                "Entoure seulement le mot important avec <strong> et </strong>.",
                "Les balises <strong> restent à l'intérieur du <p>.",
                "Le reste du texte ne change pas."
              ],
              "variants": [
                {
                  "prompt": "<p>Dans un paragraphe, mets le mot <code>important</code> en gras avec <code>&lt;strong&gt;</code>. Le paragraphe doit contenir : <code>Ceci est important</code>.</p>",
                  "starterHtml": "<p>Ceci est important</p>\n",
                  "expectedContains": [
                    "<p>",
                    "<strong>",
                    "important",
                    "</strong>",
                    "</p>"
                  ]
                },
                {
                  "prompt": "<p>Dans un paragraphe, mets le mot <code>Salut</code> en gras avec <code>&lt;strong&gt;</code>. Le paragraphe doit contenir : <code>Ceci est Salut</code>.</p>",
                  "starterHtml": "<p>Ceci est Salut</p>\n",
                  "expectedContains": [
                    "<p>",
                    "<strong>",
                    "salut",
                    "</strong>",
                    "</p>"
                  ]
                },
                {
                  "prompt": "<p>Dans un paragraphe, mets le mot <code>Bonjour</code> en gras avec <code>&lt;strong&gt;</code>. Le paragraphe doit contenir : <code>Ceci est Bonjour</code>.</p>",
                  "starterHtml": "<p>Ceci est Bonjour</p>\n",
                  "expectedContains": [
                    "<p>",
                    "<strong>",
                    "bonjour",
                    "</strong>",
                    "</p>"
                  ]
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Crée un paragraphe avec un mot en gras et un mot en italique : <code>Le HTML est facile</code> où <code>facile</code> est en italique (<code>&lt;em&gt;</code>) et <code>HTML</code> est en gras (<code>&lt;strong&gt;</code>).</p>",
              "starterHtml": "<p>Le HTML est facile</p>\n",
              "expectedContains": [
                "<p>",
                "<strong>",
                "html",
                "</strong>",
                "<em>",
                "facile",
                "</em>",
                "</p>"
              ],
              "hints": [
                "Entoure HTML avec <strong>...</strong>.",
                "Entoure facile avec <em>...</em>.",
                "Les deux balises sont à l'intérieur du même paragraphe."
              ],
              "variants": [
                {
                  "prompt": "<p>Crée un paragraphe avec un mot en gras et un mot en italique : <code>Le HTML est facile</code> où <code>facile</code> est en italique (<code>&lt;em&gt;</code>) et <code>HTML</code> est en gras (<code>&lt;strong&gt;</code>).</p>",
                  "starterHtml": "<p>Le HTML est facile</p>\n",
                  "expectedContains": [
                    "<p>",
                    "<strong>",
                    "html",
                    "</strong>",
                    "<em>",
                    "facile",
                    "</em>",
                    "</p>"
                  ]
                },
                {
                  "prompt": "<p>Crée un paragraphe avec un mot en gras et un mot en italique : <code>Le Salut est facile</code> où <code>facile</code> est en italique (<code>&lt;em&gt;</code>) et <code>Salut</code> est en gras (<code>&lt;strong&gt;</code>).</p>",
                  "starterHtml": "<p>Le Salut est facile</p>\n",
                  "expectedContains": [
                    "<p>",
                    "<strong>",
                    "salut",
                    "</strong>",
                    "<em>",
                    "facile",
                    "</em>",
                    "</p>"
                  ]
                },
                {
                  "prompt": "<p>Crée un paragraphe avec un mot en gras et un mot en italique : <code>Le Bonjour est facile</code> où <code>facile</code> est en italique (<code>&lt;em&gt;</code>) et <code>Bonjour</code> est en gras (<code>&lt;strong&gt;</code>).</p>",
                  "starterHtml": "<p>Le Bonjour est facile</p>\n",
                  "expectedContains": [
                    "<p>",
                    "<strong>",
                    "bonjour",
                    "</strong>",
                    "<em>",
                    "facile",
                    "</em>",
                    "</p>"
                  ]
                }
              ]
            }
          ]
        },
        {
          "title": "Les liens",
          "summary": "Créer des liens hypertextes avec la balise a et son attribut href.",
          "estMinutes": 12,
          "steps": [
            {
              "kind": "prose",
              "title": "La balise <a> et les attributs",
              "body": "<p>Ce qui fait la magie du web, ce sont les <strong>liens</strong> : on clique, et on est emmené ailleurs. En HTML, on les crée avec la balise <code>&lt;a&gt;</code> (pour <em>anchor</em>, ancre).</p><p>Mais une balise toute seule ne sait pas où aller. On lui ajoute un <strong>attribut</strong> : une information supplémentaire écrite dans la balise ouvrante. Pour un lien, l'attribut s'appelle <code>href</code> et contient l'adresse de destination :</p><ul><li><code>&lt;a href=\"https://exemple.fr\"&gt;Mon lien&lt;/a&gt;</code></li></ul><p>Le texte entre <code>&lt;a&gt;</code> et <code>&lt;/a&gt;</code> est ce qui sera cliquable à l'écran.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Un lien cliquable",
              "code": "<!-- href contient l'adresse ; le texte entre les balises est cliquable -->\n<p>\n  Visite le site de\n  <a href=\"https://wikipedia.org\">Wikipédia</a>\n  pour en savoir plus.\n</p>"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Crée un lien vers <code>https://exemple.fr</code> dont le texte cliquable est <code>Cliquez ici</code>.</p>",
              "starterHtml": "",
              "expectedContains": [
                "<a",
                "href=",
                "https://exemple.fr",
                "cliquez ici",
                "</a>"
              ],
              "hints": [
                "Commence par <a href=\"...\">.",
                "Mets l'adresse https://exemple.fr entre les guillemets de href.",
                "Le texte Cliquez ici va entre <a> et </a>."
              ],
              "variants": [
                {
                  "prompt": "<p>Crée un lien vers <code>https://exemple.fr</code> dont le texte cliquable est <code>Cliquez ici</code>.</p>",
                  "starterHtml": "",
                  "expectedContains": [
                    "<a",
                    "href=",
                    "https://exemple.fr",
                    "cliquez ici",
                    "</a>"
                  ]
                },
                {
                  "prompt": "<p>Crée un lien vers <code>https://exemple.fr</code> dont le texte cliquable est <code>Cliquez ici</code>.</p>",
                  "starterHtml": "",
                  "expectedContains": [
                    "<a",
                    "salut",
                    "https://exemple.fr",
                    "cliquez ici",
                    "</a>"
                  ]
                },
                {
                  "prompt": "<p>Crée un lien vers <code>https://exemple.fr</code> dont le texte cliquable est <code>Cliquez ici</code>.</p>",
                  "starterHtml": "",
                  "expectedContains": [
                    "<a",
                    "bonjour",
                    "https://exemple.fr",
                    "cliquez ici",
                    "</a>"
                  ]
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Écris un paragraphe contenant un lien : <code>Mon moteur préféré est Google</code> où le mot <code>Google</code> est un lien vers <code>https://google.com</code>.</p>",
              "starterHtml": "<p>Mon moteur préféré est Google</p>\n",
              "expectedContains": [
                "<p>",
                "<a",
                "href=",
                "https://google.com",
                "google",
                "</a>",
                "</p>"
              ],
              "hints": [
                "Le lien remplace seulement le mot Google.",
                "Entoure Google avec <a href=\"https://google.com\">...</a>.",
                "Le lien reste à l'intérieur du paragraphe."
              ],
              "variants": [
                {
                  "prompt": "<p>Écris un paragraphe contenant un lien : <code>Mon moteur préféré est Google</code> où le mot <code>Google</code> est un lien vers <code>https://google.com</code>.</p>",
                  "starterHtml": "<p>Mon moteur préféré est Google</p>\n",
                  "expectedContains": [
                    "<p>",
                    "<a",
                    "href=",
                    "https://google.com",
                    "google",
                    "</a>",
                    "</p>"
                  ]
                },
                {
                  "prompt": "<p>Écris un paragraphe contenant un lien : <code>Mon moteur préféré est Google</code> où le mot <code>Google</code> est un lien vers <code>https://google.com</code>.</p>",
                  "starterHtml": "<p>Mon moteur préféré est Google</p>\n",
                  "expectedContains": [
                    "<p>",
                    "<a",
                    "salut",
                    "https://google.com",
                    "google",
                    "</a>",
                    "</p>"
                  ]
                },
                {
                  "prompt": "<p>Écris un paragraphe contenant un lien : <code>Mon moteur préféré est Google</code> où le mot <code>Google</code> est un lien vers <code>https://google.com</code>.</p>",
                  "starterHtml": "<p>Mon moteur préféré est Google</p>\n",
                  "expectedContains": [
                    "<p>",
                    "<a",
                    "bonjour",
                    "https://google.com",
                    "google",
                    "</a>",
                    "</p>"
                  ]
                }
              ]
            }
          ]
        },
        {
          "title": "Les images",
          "summary": "Afficher une image avec la balise img, ses attributs src et alt.",
          "estMinutes": 11,
          "steps": [
            {
              "kind": "prose",
              "title": "La balise <img>",
              "body": "<p>Pour afficher une image, on utilise la balise <code>&lt;img&gt;</code>. C'est une balise <strong>auto-fermante</strong> : elle n'a pas de balise fermante séparée, car elle n'entoure aucun texte.</p><p>Elle a besoin de deux attributs importants :</p><ul><li><code>src</code> : l'adresse (la <em>source</em>) du fichier image à afficher.</li><li><code>alt</code> : un texte de remplacement qui décrit l'image. Il s'affiche si l'image ne charge pas, et il est lu par les lecteurs d'écran. C'est essentiel pour l'accessibilité.</li></ul><p>Exemple : <code>&lt;img src=\"chat.jpg\" alt=\"Un chat roux endormi\"&gt;</code></p>"
            },
            {
              "kind": "code-sample",
              "title": "Une image avec description",
              "code": "<!-- src = adresse de l'image, alt = description si l'image ne s'affiche pas -->\n<img src=\"https://placekitten.com/200/200\" alt=\"Un chaton mignon\">"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Affiche une image dont la source (<code>src</code>) est <code>photo.jpg</code> et le texte alternatif (<code>alt</code>) est <code>Ma photo</code>.</p>",
              "starterHtml": "",
              "expectedContains": [
                "<img",
                "src=",
                "photo.jpg",
                "alt=",
                "ma photo"
              ],
              "hints": [
                "La balise commence par <img.",
                "Ajoute src=\"photo.jpg\".",
                "Ajoute alt=\"Ma photo\" dans la même balise."
              ],
              "variants": [
                {
                  "prompt": "<p>Affiche une image dont la source (<code>src</code>) est <code>photo.jpg</code> et le texte alternatif (<code>alt</code>) est <code>Ma photo</code>.</p>",
                  "starterHtml": "",
                  "expectedContains": [
                    "<img",
                    "src=",
                    "photo.jpg",
                    "alt=",
                    "ma photo"
                  ]
                },
                {
                  "prompt": "<p>Affiche une image dont la source (<code>src</code>) est <code>photo.jpg</code> et le texte alternatif (<code>alt</code>) est <code>Ma photo</code>.</p>",
                  "starterHtml": "",
                  "expectedContains": [
                    "<img",
                    "salut",
                    "photo.jpg",
                    "alt=",
                    "ma photo"
                  ]
                },
                {
                  "prompt": "<p>Affiche une image dont la source (<code>src</code>) est <code>photo.jpg</code> et le texte alternatif (<code>alt</code>) est <code>Ma photo</code>.</p>",
                  "starterHtml": "",
                  "expectedContains": [
                    "<img",
                    "bonjour",
                    "photo.jpg",
                    "alt=",
                    "ma photo"
                  ]
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Crée un titre <code>&lt;h2&gt;</code> <code>Galerie</code> suivi d'une image de source <code>paysage.png</code> avec un alt <code>Un beau paysage</code>.</p>",
              "starterHtml": "<h2>Galerie</h2>\n",
              "expectedContains": [
                "<h2>",
                "galerie",
                "</h2>",
                "<img",
                "src=",
                "paysage.png",
                "alt=",
                "un beau paysage"
              ],
              "hints": [
                "Garde le titre <h2> déjà présent.",
                "Ajoute en dessous une balise <img>.",
                "N'oublie pas src et alt dans la balise image."
              ],
              "variants": [
                {
                  "prompt": "<p>Crée un titre <code>&lt;h2&gt;</code> <code>Galerie</code> suivi d'une image de source <code>paysage.png</code> avec un alt <code>Un beau paysage</code>.</p>",
                  "starterHtml": "<h2>Galerie</h2>\n",
                  "expectedContains": [
                    "<h2>",
                    "galerie",
                    "</h2>",
                    "<img",
                    "src=",
                    "paysage.png",
                    "alt=",
                    "un beau paysage"
                  ]
                },
                {
                  "prompt": "<p>Crée un titre <code>&lt;h2&gt;</code> <code>Salut</code> suivi d'une image de source <code>paysage.png</code> avec un alt <code>Un beau paysage</code>.</p>",
                  "starterHtml": "<h2>Salut</h2>\n",
                  "expectedContains": [
                    "<h2>",
                    "salut",
                    "</h2>",
                    "<img",
                    "src=",
                    "paysage.png",
                    "alt=",
                    "un beau paysage"
                  ]
                },
                {
                  "prompt": "<p>Crée un titre <code>&lt;h2&gt;</code> <code>Bonjour</code> suivi d'une image de source <code>paysage.png</code> avec un alt <code>Un beau paysage</code>.</p>",
                  "starterHtml": "<h2>Bonjour</h2>\n",
                  "expectedContains": [
                    "<h2>",
                    "bonjour",
                    "</h2>",
                    "<img",
                    "src=",
                    "paysage.png",
                    "alt=",
                    "un beau paysage"
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "title": "Listes & tableaux",
      "summary": "Organiser l'information sous forme de listes à puces, de listes numérotées et de tableaux.",
      "lessons": [
        {
          "title": "Les listes",
          "summary": "Créer des listes à puces (ul) et numérotées (ol) avec leurs éléments li.",
          "estMinutes": 12,
          "steps": [
            {
              "kind": "prose",
              "title": "Listes à puces et listes numérotées",
              "body": "<p>Quand on veut énumérer plusieurs choses, on utilise une <strong>liste</strong>. Il en existe deux types :</p><ul><li><code>&lt;ul&gt;</code> : une liste <strong>non ordonnée</strong> (unordered). Chaque élément a une puce. À utiliser quand l'ordre n'a pas d'importance (une liste de courses, par exemple).</li><li><code>&lt;ol&gt;</code> : une liste <strong>ordonnée</strong> (ordered). Les éléments sont numérotés automatiquement. À utiliser quand l'ordre compte (les étapes d'une recette).</li></ul><p>Dans les deux cas, chaque ligne de la liste est un élément <code>&lt;li&gt;</code> (list item). Les <code>&lt;li&gt;</code> se placent <strong>à l'intérieur</strong> du <code>&lt;ul&gt;</code> ou du <code>&lt;ol&gt;</code>.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Une liste à puces et une liste numérotée",
              "code": "<!-- Liste non ordonnée : des puces -->\n<ul>\n  <li>Pommes</li>\n  <li>Bananes</li>\n  <li>Oranges</li>\n</ul>\n\n<!-- Liste ordonnée : des numéros -->\n<ol>\n  <li>Casser les oeufs</li>\n  <li>Battre le tout</li>\n  <li>Faire cuire</li>\n</ol>"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Crée une liste à puces (<code>&lt;ul&gt;</code>) contenant deux éléments : <code>Chien</code> et <code>Chat</code>.</p>",
              "starterHtml": "",
              "expectedContains": [
                "<ul>",
                "<li>",
                "chien",
                "</li>",
                "chat",
                "</ul>"
              ],
              "hints": [
                "Commence par <ul> et termine par </ul>.",
                "Chaque animal est dans un <li>...</li>.",
                "Les <li> sont entre <ul> et </ul>."
              ],
              "variants": [
                {
                  "prompt": "<p>Crée une liste à puces (<code>&lt;ul&gt;</code>) contenant deux éléments : <code>Chien</code> et <code>Chat</code>.</p>",
                  "starterHtml": "",
                  "expectedContains": [
                    "<ul>",
                    "<li>",
                    "chien",
                    "</li>",
                    "chat",
                    "</ul>"
                  ]
                },
                {
                  "prompt": "<p>Crée une liste à puces (<code>&lt;ul&gt;</code>) contenant deux éléments : <code>Salut</code> et <code>Chat</code>.</p>",
                  "starterHtml": "",
                  "expectedContains": [
                    "<ul>",
                    "<li>",
                    "salut",
                    "</li>",
                    "chat",
                    "</ul>"
                  ]
                },
                {
                  "prompt": "<p>Crée une liste à puces (<code>&lt;ul&gt;</code>) contenant deux éléments : <code>Bonjour</code> et <code>Chat</code>.</p>",
                  "starterHtml": "",
                  "expectedContains": [
                    "<ul>",
                    "<li>",
                    "bonjour",
                    "</li>",
                    "chat",
                    "</ul>"
                  ]
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Crée une liste numérotée (<code>&lt;ol&gt;</code>) avec trois étapes : <code>Préparer</code>, <code>Cuire</code>, <code>Servir</code>.</p>",
              "starterHtml": "<ol>\n  \n</ol>\n",
              "expectedContains": [
                "<ol>",
                "<li>",
                "préparer",
                "</li>",
                "cuire",
                "servir",
                "</ol>"
              ],
              "hints": [
                "Place trois <li> à l'intérieur du <ol>.",
                "Un <li> par étape.",
                "L'ordre des <li> détermine la numérotation."
              ],
              "variants": [
                {
                  "prompt": "<p>Crée une liste numérotée (<code>&lt;ol&gt;</code>) avec trois étapes : <code>Préparer</code>, <code>Cuire</code>, <code>Servir</code>.</p>",
                  "starterHtml": "<ol>\n  \n</ol>\n",
                  "expectedContains": [
                    "<ol>",
                    "<li>",
                    "préparer",
                    "</li>",
                    "cuire",
                    "servir",
                    "</ol>"
                  ]
                },
                {
                  "prompt": "<p>Crée une liste numérotée (<code>&lt;ol&gt;</code>) avec trois étapes : <code>Salut</code>, <code>Cuire</code>, <code>Servir</code>.</p>",
                  "starterHtml": "<ol>\n  \n</ol>\n",
                  "expectedContains": [
                    "<ol>",
                    "<li>",
                    "salut",
                    "</li>",
                    "cuire",
                    "servir",
                    "</ol>"
                  ]
                },
                {
                  "prompt": "<p>Crée une liste numérotée (<code>&lt;ol&gt;</code>) avec trois étapes : <code>Bonjour</code>, <code>Cuire</code>, <code>Servir</code>.</p>",
                  "starterHtml": "<ol>\n  \n</ol>\n",
                  "expectedContains": [
                    "<ol>",
                    "<li>",
                    "bonjour",
                    "</li>",
                    "cuire",
                    "servir",
                    "</ol>"
                  ]
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Crée un titre <code>&lt;h2&gt;</code> <code>Ma liste de courses</code> suivi d'une liste à puces de trois articles : <code>Pain</code>, <code>Lait</code>, <code>Oeufs</code>.</p>",
              "starterHtml": "<h2>Ma liste de courses</h2>\n",
              "expectedContains": [
                "<h2>",
                "ma liste de courses",
                "</h2>",
                "<ul>",
                "<li>",
                "pain",
                "lait",
                "oeufs",
                "</ul>"
              ],
              "hints": [
                "Garde le titre, puis ajoute un <ul>.",
                "Chaque article est un <li>.",
                "Trois articles donc trois <li>."
              ],
              "variants": [
                {
                  "prompt": "<p>Crée un titre <code>&lt;h2&gt;</code> <code>Ma liste de courses</code> suivi d'une liste à puces de trois articles : <code>Pain</code>, <code>Lait</code>, <code>Oeufs</code>.</p>",
                  "starterHtml": "<h2>Ma liste de courses</h2>\n",
                  "expectedContains": [
                    "<h2>",
                    "ma liste de courses",
                    "</h2>",
                    "<ul>",
                    "<li>",
                    "pain",
                    "lait",
                    "oeufs",
                    "</ul>"
                  ]
                },
                {
                  "prompt": "<p>Crée un titre <code>&lt;h2&gt;</code> <code>Salut</code> suivi d'une liste à puces de trois articles : <code>Pain</code>, <code>Lait</code>, <code>Oeufs</code>.</p>",
                  "starterHtml": "<h2>Salut</h2>\n",
                  "expectedContains": [
                    "<h2>",
                    "salut",
                    "</h2>",
                    "<ul>",
                    "<li>",
                    "pain",
                    "lait",
                    "oeufs",
                    "</ul>"
                  ]
                },
                {
                  "prompt": "<p>Crée un titre <code>&lt;h2&gt;</code> <code>Bonjour</code> suivi d'une liste à puces de trois articles : <code>Pain</code>, <code>Lait</code>, <code>Oeufs</code>.</p>",
                  "starterHtml": "<h2>Bonjour</h2>\n",
                  "expectedContains": [
                    "<h2>",
                    "bonjour",
                    "</h2>",
                    "<ul>",
                    "<li>",
                    "pain",
                    "lait",
                    "oeufs",
                    "</ul>"
                  ]
                }
              ]
            }
          ]
        },
        {
          "title": "Les tableaux",
          "summary": "Présenter des données en lignes et colonnes avec table, tr et td.",
          "estMinutes": 14,
          "steps": [
            {
              "kind": "prose",
              "title": "Lignes et cellules",
              "body": "<p>Un <strong>tableau</strong> sert à présenter des données organisées en lignes et colonnes (un emploi du temps, des résultats, un tarif). En HTML, on l'écrit avec trois balises imbriquées :</p><ul><li><code>&lt;table&gt;</code> : entoure tout le tableau.</li><li><code>&lt;tr&gt;</code> : une <strong>ligne</strong> du tableau (table row).</li><li><code>&lt;td&gt;</code> : une <strong>cellule</strong> de données dans une ligne (table data).</li></ul><p>On construit donc un tableau <em>ligne par ligne</em> : chaque <code>&lt;tr&gt;</code> contient plusieurs <code>&lt;td&gt;</code>, une par colonne. Important : un tableau sert à présenter des <strong>données</strong>, pas à mettre en page un site (ça, c'est le rôle du CSS).</p>"
            },
            {
              "kind": "code-sample",
              "title": "Un tableau de deux lignes",
              "code": "<table>\n  <tr>\n    <td>Pomme</td>\n    <td>1,50 €</td>\n  </tr>\n  <tr>\n    <td>Banane</td>\n    <td>0,90 €</td>\n  </tr>\n</table>"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Crée un tableau d'une seule ligne avec deux cellules : <code>Nom</code> et <code>Âge</code>.</p>",
              "starterHtml": "<table>\n  \n</table>\n",
              "expectedContains": [
                "<table>",
                "<tr>",
                "<td>",
                "nom",
                "</td>",
                "âge",
                "</tr>",
                "</table>"
              ],
              "hints": [
                "Une ligne se crée avec <tr>...</tr>.",
                "Place deux <td> à l'intérieur de ce <tr>.",
                "Le <tr> est à l'intérieur du <table>."
              ],
              "variants": [
                {
                  "prompt": "<p>Crée un tableau d'une seule ligne avec deux cellules : <code>Nom</code> et <code>Âge</code>.</p>",
                  "starterHtml": "<table>\n  \n</table>\n",
                  "expectedContains": [
                    "<table>",
                    "<tr>",
                    "<td>",
                    "nom",
                    "</td>",
                    "âge",
                    "</tr>",
                    "</table>"
                  ]
                },
                {
                  "prompt": "<p>Crée un tableau d'une seule ligne avec deux cellules : <code>Salut</code> et <code>Âge</code>.</p>",
                  "starterHtml": "<table>\n  \n</table>\n",
                  "expectedContains": [
                    "<table>",
                    "<tr>",
                    "<td>",
                    "salut",
                    "</td>",
                    "âge",
                    "</tr>",
                    "</table>"
                  ]
                },
                {
                  "prompt": "<p>Crée un tableau d'une seule ligne avec deux cellules : <code>Bonjour</code> et <code>Âge</code>.</p>",
                  "starterHtml": "<table>\n  \n</table>\n",
                  "expectedContains": [
                    "<table>",
                    "<tr>",
                    "<td>",
                    "bonjour",
                    "</td>",
                    "âge",
                    "</tr>",
                    "</table>"
                  ]
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Crée un tableau de deux lignes. Ligne 1 : <code>Alice</code> et <code>30</code>. Ligne 2 : <code>Bob</code> et <code>25</code>.</p>",
              "starterHtml": "<table>\n  <tr>\n    <td>Alice</td>\n    <td>30</td>\n  </tr>\n  \n</table>\n",
              "expectedContains": [
                "<table>",
                "<tr>",
                "<td>",
                "alice",
                "30",
                "</tr>",
                "bob",
                "25",
                "</table>"
              ],
              "hints": [
                "La première ligne est déjà écrite.",
                "Ajoute un second <tr> avec deux <td>.",
                "Bob et 25 vont dans la deuxième ligne."
              ],
              "variants": [
                {
                  "prompt": "<p>Crée un tableau de deux lignes. Ligne 1 : <code>Alice</code> et <code>30</code>. Ligne 2 : <code>Bob</code> et <code>25</code>.</p>",
                  "starterHtml": "<table>\n  <tr>\n    <td>Alice</td>\n    <td>30</td>\n  </tr>\n  \n</table>\n",
                  "expectedContains": [
                    "<table>",
                    "<tr>",
                    "<td>",
                    "alice",
                    "30",
                    "</tr>",
                    "bob",
                    "25",
                    "</table>"
                  ]
                },
                {
                  "prompt": "<p>Crée un tableau de deux lignes. Ligne 1 : <code>Salut</code> et <code>30</code>. Ligne 2 : <code>Bob</code> et <code>25</code>.</p>",
                  "starterHtml": "<table>\n  <tr>\n    <td>Salut</td>\n    <td>30</td>\n  </tr>\n  \n</table>\n",
                  "expectedContains": [
                    "<table>",
                    "<tr>",
                    "<td>",
                    "salut",
                    "30",
                    "</tr>",
                    "bob",
                    "25",
                    "</table>"
                  ]
                },
                {
                  "prompt": "<p>Crée un tableau de deux lignes. Ligne 1 : <code>Bonjour</code> et <code>30</code>. Ligne 2 : <code>Bob</code> et <code>25</code>.</p>",
                  "starterHtml": "<table>\n  <tr>\n    <td>Bonjour</td>\n    <td>30</td>\n  </tr>\n  \n</table>\n",
                  "expectedContains": [
                    "<table>",
                    "<tr>",
                    "<td>",
                    "bonjour",
                    "30",
                    "</tr>",
                    "bob",
                    "25",
                    "</table>"
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "title": "Formulaires & sémantique",
      "summary": "Recueillir des informations avec des formulaires et structurer la page avec les balises sémantiques.",
      "lessons": [
        {
          "title": "Les champs de formulaire",
          "summary": "Créer un formulaire avec form, des champs input et un bouton.",
          "estMinutes": 14,
          "steps": [
            {
              "kind": "prose",
              "title": "À quoi sert un formulaire ?",
              "body": "<p>Un <strong>formulaire</strong> permet à l'utilisateur de <em>saisir des informations</em> : son nom, son email, un mot de passe, un message... C'est ce qu'on trouve sur une page de connexion ou de contact.</p><p>Tout le formulaire est entouré de la balise <code>&lt;form&gt;</code>. À l'intérieur, on place :</p><ul><li><code>&lt;input&gt;</code> : un champ de saisie. C'est une balise auto-fermante. Son attribut <code>type</code> précise le genre de champ (<code>text</code>, <code>email</code>, <code>password</code>...) et <code>placeholder</code> affiche un texte d'aide en gris.</li><li><code>&lt;button&gt;</code> : un bouton sur lequel on clique, par exemple pour envoyer le formulaire.</li></ul>"
            },
            {
              "kind": "code-sample",
              "title": "Un mini formulaire",
              "code": "<form>\n  <!-- type=\"text\" : un champ texte ; placeholder : texte d'aide -->\n  <input type=\"text\" placeholder=\"Votre nom\">\n\n  <!-- type=\"email\" : adapté à une adresse email -->\n  <input type=\"email\" placeholder=\"Votre email\">\n\n  <!-- Un bouton pour valider -->\n  <button>Envoyer</button>\n</form>"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Crée un champ de saisie de texte : une balise <code>&lt;input&gt;</code> avec <code>type=\"text\"</code>.</p>",
              "starterHtml": "",
              "expectedContains": [
                "<input",
                "type=",
                "text"
              ],
              "hints": [
                "La balise commence par <input.",
                "Ajoute l'attribut type=\"text\".",
                "<input> est auto-fermante, pas besoin de </input>."
              ],
              "variants": [
                {
                  "prompt": "<p>Crée un champ de saisie de texte : une balise <code>&lt;input&gt;</code> avec <code>type=\"text\"</code>.</p>",
                  "starterHtml": "",
                  "expectedContains": [
                    "<input",
                    "type=",
                    "text"
                  ]
                },
                {
                  "prompt": "<p>Crée un champ de saisie de texte : une balise <code>&lt;input&gt;</code> avec <code>Salut\"text\"</code>.</p>",
                  "starterHtml": "",
                  "expectedContains": [
                    "<input",
                    "salut",
                    "text"
                  ]
                },
                {
                  "prompt": "<p>Crée un champ de saisie de texte : une balise <code>&lt;input&gt;</code> avec <code>Bonjour\"text\"</code>.</p>",
                  "starterHtml": "",
                  "expectedContains": [
                    "<input",
                    "bonjour",
                    "text"
                  ]
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Crée un bouton portant le texte <code>Valider</code>.</p>",
              "starterHtml": "",
              "expectedContains": [
                "<button>",
                "valider",
                "</button>"
              ],
              "hints": [
                "Utilise <button> et </button>.",
                "Le texte Valider va entre les deux balises.",
                "Contrairement à input, le bouton a une balise fermante."
              ],
              "variants": [
                {
                  "prompt": "<p>Crée un bouton portant le texte <code>Valider</code>.</p>",
                  "starterHtml": "",
                  "expectedContains": [
                    "<button>",
                    "valider",
                    "</button>"
                  ]
                },
                {
                  "prompt": "<p>Crée un bouton portant le texte <code>Salut</code>.</p>",
                  "starterHtml": "",
                  "expectedContains": [
                    "<button>",
                    "salut",
                    "</button>"
                  ]
                },
                {
                  "prompt": "<p>Crée un bouton portant le texte <code>Bonjour</code>.</p>",
                  "starterHtml": "",
                  "expectedContains": [
                    "<button>",
                    "bonjour",
                    "</button>"
                  ]
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Crée un formulaire complet : une balise <code>&lt;form&gt;</code> contenant un champ <code>&lt;input&gt;</code> de <code>type=\"text\"</code> avec un <code>placeholder=\"Nom\"</code> et un <code>&lt;button&gt;</code> avec le texte <code>Envoyer</code>.</p>",
              "starterHtml": "<form>\n  \n</form>\n",
              "expectedContains": [
                "<form>",
                "<input",
                "type=",
                "text",
                "placeholder=",
                "nom",
                "<button>",
                "envoyer",
                "</button>",
                "</form>"
              ],
              "hints": [
                "Place l'input et le button à l'intérieur du <form>.",
                "L'input a type=\"text\" et placeholder=\"Nom\".",
                "Le button contient le texte Envoyer."
              ],
              "variants": [
                {
                  "prompt": "<p>Crée un formulaire complet : une balise <code>&lt;form&gt;</code> contenant un champ <code>&lt;input&gt;</code> de <code>type=\"text\"</code> avec un <code>placeholder=\"Nom\"</code> et un <code>&lt;button&gt;</code> avec le texte <code>Envoyer</code>.</p>",
                  "starterHtml": "<form>\n  \n</form>\n",
                  "expectedContains": [
                    "<form>",
                    "<input",
                    "type=",
                    "text",
                    "placeholder=",
                    "nom",
                    "<button>",
                    "envoyer",
                    "</button>",
                    "</form>"
                  ]
                },
                {
                  "prompt": "<p>Crée un formulaire complet : une balise <code>&lt;form&gt;</code> contenant un champ <code>&lt;input&gt;</code> de <code>Salut\"text\"</code> avec un <code>placeholder=\"Nom\"</code> et un <code>&lt;button&gt;</code> avec le texte <code>Envoyer</code>.</p>",
                  "starterHtml": "<form>\n  \n</form>\n",
                  "expectedContains": [
                    "<form>",
                    "<input",
                    "salut",
                    "text",
                    "placeholder=",
                    "nom",
                    "<button>",
                    "envoyer",
                    "</button>",
                    "</form>"
                  ]
                },
                {
                  "prompt": "<p>Crée un formulaire complet : une balise <code>&lt;form&gt;</code> contenant un champ <code>&lt;input&gt;</code> de <code>Bonjour\"text\"</code> avec un <code>placeholder=\"Nom\"</code> et un <code>&lt;button&gt;</code> avec le texte <code>Envoyer</code>.</p>",
                  "starterHtml": "<form>\n  \n</form>\n",
                  "expectedContains": [
                    "<form>",
                    "<input",
                    "bonjour",
                    "text",
                    "placeholder=",
                    "nom",
                    "<button>",
                    "envoyer",
                    "</button>",
                    "</form>"
                  ]
                }
              ]
            }
          ]
        },
        {
          "title": "Étiquettes et types de champs",
          "summary": "Associer une étiquette label à un champ et utiliser différents types d'input.",
          "estMinutes": 12,
          "steps": [
            {
              "kind": "prose",
              "title": "Des champs clairs et accessibles",
              "body": "<p>Un champ de saisie est plus clair quand il est accompagné d'une <strong>étiquette</strong> : la balise <code>&lt;label&gt;</code>. Elle décrit ce qu'on attend, par exemple « Email ».</p><p>On peut aussi choisir le bon <code>type</code> d'<code>&lt;input&gt;</code> selon le besoin :</p><ul><li><code>type=\"text\"</code> : du texte libre.</li><li><code>type=\"email\"</code> : une adresse email (le navigateur peut vérifier le format).</li><li><code>type=\"password\"</code> : un mot de passe (les caractères sont masqués).</li><li><code>type=\"number\"</code> : un nombre.</li></ul><p>Bien choisir le type améliore l'expérience, surtout sur mobile où le clavier s'adapte.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Étiquette et champ email",
              "code": "<form>\n  <label>Adresse email</label>\n  <input type=\"email\" placeholder=\"nom@exemple.fr\">\n\n  <label>Mot de passe</label>\n  <input type=\"password\">\n</form>"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Crée une étiquette <code>&lt;label&gt;</code> avec le texte <code>Email</code> suivie d'un champ <code>&lt;input&gt;</code> de <code>type=\"email\"</code>.</p>",
              "starterHtml": "",
              "expectedContains": [
                "<label>",
                "email",
                "</label>",
                "<input",
                "type=",
                "email"
              ],
              "hints": [
                "Le label entoure le texte Email.",
                "L'input se place juste après le label.",
                "L'input a l'attribut type=\"email\"."
              ],
              "variants": [
                {
                  "prompt": "<p>Crée une étiquette <code>&lt;label&gt;</code> avec le texte <code>Email</code> suivie d'un champ <code>&lt;input&gt;</code> de <code>type=\"email\"</code>.</p>",
                  "starterHtml": "",
                  "expectedContains": [
                    "<label>",
                    "email",
                    "</label>",
                    "<input",
                    "type=",
                    "email"
                  ]
                },
                {
                  "prompt": "<p>Crée une étiquette <code>&lt;label&gt;</code> avec le texte <code>Salut</code> suivie d'un champ <code>&lt;input&gt;</code> de <code>type=\"Salut\"</code>.</p>",
                  "starterHtml": "",
                  "expectedContains": [
                    "<label>",
                    "salut",
                    "</label>",
                    "<input",
                    "type=",
                    "email"
                  ]
                },
                {
                  "prompt": "<p>Crée une étiquette <code>&lt;label&gt;</code> avec le texte <code>Bonjour</code> suivie d'un champ <code>&lt;input&gt;</code> de <code>type=\"Bonjour\"</code>.</p>",
                  "starterHtml": "",
                  "expectedContains": [
                    "<label>",
                    "bonjour",
                    "</label>",
                    "<input",
                    "type=",
                    "email"
                  ]
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Crée un champ de mot de passe : un <code>&lt;label&gt;</code> <code>Mot de passe</code> et un <code>&lt;input&gt;</code> de <code>type=\"password\"</code>.</p>",
              "starterHtml": "<label>Mot de passe</label>\n",
              "expectedContains": [
                "<label>",
                "mot de passe",
                "</label>",
                "<input",
                "type=",
                "password"
              ],
              "hints": [
                "Le label est déjà écrit.",
                "Ajoute un <input> en dessous.",
                "Son type doit être \"password\"."
              ],
              "variants": [
                {
                  "prompt": "<p>Crée un champ de mot de passe : un <code>&lt;label&gt;</code> <code>Mot de passe</code> et un <code>&lt;input&gt;</code> de <code>type=\"password\"</code>.</p>",
                  "starterHtml": "<label>Mot de passe</label>\n",
                  "expectedContains": [
                    "<label>",
                    "mot de passe",
                    "</label>",
                    "<input",
                    "type=",
                    "password"
                  ]
                },
                {
                  "prompt": "<p>Crée un champ de Salut : un <code>&lt;label&gt;</code> <code>Salut</code> et un <code>&lt;input&gt;</code> de <code>type=\"password\"</code>.</p>",
                  "starterHtml": "<label>Salut</label>\n",
                  "expectedContains": [
                    "<label>",
                    "salut",
                    "</label>",
                    "<input",
                    "type=",
                    "password"
                  ]
                },
                {
                  "prompt": "<p>Crée un champ de Bonjour : un <code>&lt;label&gt;</code> <code>Bonjour</code> et un <code>&lt;input&gt;</code> de <code>type=\"password\"</code>.</p>",
                  "starterHtml": "<label>Bonjour</label>\n",
                  "expectedContains": [
                    "<label>",
                    "bonjour",
                    "</label>",
                    "<input",
                    "type=",
                    "password"
                  ]
                }
              ]
            }
          ]
        },
        {
          "title": "Les balises sémantiques",
          "summary": "Structurer une page avec header, main, section et footer.",
          "estMinutes": 13,
          "steps": [
            {
              "kind": "prose",
              "title": "Donner du sens à la structure",
              "body": "<p>On pourrait tout construire avec des boîtes neutres, mais le HTML offre des balises <strong>sémantiques</strong> : leur nom décrit leur rôle. Elles rendent la page plus claire pour le navigateur, Google et les lecteurs d'écran.</p><ul><li><code>&lt;header&gt;</code> : l'en-tête de la page (logo, titre, menu).</li><li><code>&lt;main&gt;</code> : le contenu principal, unique sur la page.</li><li><code>&lt;section&gt;</code> : une section thématique du contenu.</li><li><code>&lt;footer&gt;</code> : le pied de page (mentions, contact, copyright).</li></ul><p>Ces balises s'utilisent comme des conteneurs : on place du contenu (titres, paragraphes...) à l'intérieur. Elles ne changent pas l'apparence, mais donnent une <em>structure</em> compréhensible.</p>"
            },
            {
              "kind": "code-sample",
              "title": "La structure d'une page",
              "code": "<header>\n  <h1>Mon site</h1>\n</header>\n\n<main>\n  <section>\n    <h2>Bienvenue</h2>\n    <p>Contenu principal de la page.</p>\n  </section>\n</main>\n\n<footer>\n  <p>© 2026 Mon site</p>\n</footer>"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Crée un en-tête de page : une balise <code>&lt;header&gt;</code> contenant un titre <code>&lt;h1&gt;</code> avec le texte <code>Mon site</code>.</p>",
              "starterHtml": "",
              "expectedContains": [
                "<header>",
                "<h1>",
                "mon site",
                "</h1>",
                "</header>"
              ],
              "hints": [
                "Le header entoure le titre.",
                "Place le <h1> à l'intérieur du <header>.",
                "N'oublie pas la balise fermante </header>."
              ],
              "variants": [
                {
                  "prompt": "<p>Crée un en-tête de page : une balise <code>&lt;header&gt;</code> contenant un titre <code>&lt;h1&gt;</code> avec le texte <code>Mon site</code>.</p>",
                  "starterHtml": "",
                  "expectedContains": [
                    "<header>",
                    "<h1>",
                    "mon site",
                    "</h1>",
                    "</header>"
                  ]
                },
                {
                  "prompt": "<p>Crée un en-tête de page : une balise <code>&lt;header&gt;</code> contenant un titre <code>&lt;h1&gt;</code> avec le texte <code>Salut</code>.</p>",
                  "starterHtml": "",
                  "expectedContains": [
                    "<header>",
                    "<h1>",
                    "salut",
                    "</h1>",
                    "</header>"
                  ]
                },
                {
                  "prompt": "<p>Crée un en-tête de page : une balise <code>&lt;header&gt;</code> contenant un titre <code>&lt;h1&gt;</code> avec le texte <code>Bonjour</code>.</p>",
                  "starterHtml": "",
                  "expectedContains": [
                    "<header>",
                    "<h1>",
                    "bonjour",
                    "</h1>",
                    "</header>"
                  ]
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Crée un pied de page : une balise <code>&lt;footer&gt;</code> contenant un paragraphe <code>&lt;p&gt;</code> avec le texte <code>Contact : info@site.fr</code>.</p>",
              "starterHtml": "<footer>\n  \n</footer>\n",
              "expectedContains": [
                "<footer>",
                "<p>",
                "contact",
                "</p>",
                "</footer>"
              ],
              "hints": [
                "Place le paragraphe à l'intérieur du <footer>.",
                "Le texte va entre <p> et </p>.",
                "Le footer reste fermé par </footer>."
              ],
              "variants": [
                {
                  "prompt": "<p>Crée un pied de page : une balise <code>&lt;footer&gt;</code> contenant un paragraphe <code>&lt;p&gt;</code> avec le texte <code>Contact : info@site.fr</code>.</p>",
                  "starterHtml": "<footer>\n  \n</footer>\n",
                  "expectedContains": [
                    "<footer>",
                    "<p>",
                    "contact",
                    "</p>",
                    "</footer>"
                  ]
                },
                {
                  "prompt": "<p>Crée un pied de page : une balise <code>&lt;footer&gt;</code> contenant un paragraphe <code>&lt;p&gt;</code> avec le texte <code>Salut : info@site.fr</code>.</p>",
                  "starterHtml": "<footer>\n  \n</footer>\n",
                  "expectedContains": [
                    "<footer>",
                    "<p>",
                    "salut",
                    "</p>",
                    "</footer>"
                  ]
                },
                {
                  "prompt": "<p>Crée un pied de page : une balise <code>&lt;footer&gt;</code> contenant un paragraphe <code>&lt;p&gt;</code> avec le texte <code>Bonjour : info@site.fr</code>.</p>",
                  "starterHtml": "<footer>\n  \n</footer>\n",
                  "expectedContains": [
                    "<footer>",
                    "<p>",
                    "bonjour",
                    "</p>",
                    "</footer>"
                  ]
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Construis une page structurée : un <code>&lt;header&gt;</code> avec un <code>&lt;h1&gt;</code> <code>Blog</code>, puis un <code>&lt;main&gt;</code> contenant une <code>&lt;section&gt;</code> avec un paragraphe <code>&lt;p&gt;</code> <code>Bienvenue sur mon blog.</code></p>",
              "starterHtml": "<header>\n  <h1>Blog</h1>\n</header>\n",
              "expectedContains": [
                "<header>",
                "<h1>",
                "blog",
                "</h1>",
                "</header>",
                "<main>",
                "<section>",
                "<p>",
                "bienvenue",
                "</p>",
                "</section>",
                "</main>"
              ],
              "hints": [
                "Le header est déjà écrit, ajoute le <main> en dessous.",
                "À l'intérieur du <main>, place une <section>.",
                "Le paragraphe va à l'intérieur de la section."
              ],
              "variants": [
                {
                  "prompt": "<p>Construis une page structurée : un <code>&lt;header&gt;</code> avec un <code>&lt;h1&gt;</code> <code>Blog</code>, puis un <code>&lt;main&gt;</code> contenant une <code>&lt;section&gt;</code> avec un paragraphe <code>&lt;p&gt;</code> <code>Bienvenue sur mon blog.</code></p>",
                  "starterHtml": "<header>\n  <h1>Blog</h1>\n</header>\n",
                  "expectedContains": [
                    "<header>",
                    "<h1>",
                    "blog",
                    "</h1>",
                    "</header>",
                    "<main>",
                    "<section>",
                    "<p>",
                    "bienvenue",
                    "</p>",
                    "</section>",
                    "</main>"
                  ]
                },
                {
                  "prompt": "<p>Construis une page structurée : un <code>&lt;header&gt;</code> avec un <code>&lt;h1&gt;</code> <code>Salut</code>, puis un <code>&lt;main&gt;</code> contenant une <code>&lt;section&gt;</code> avec un paragraphe <code>&lt;p&gt;</code> <code>Bienvenue sur mon Salut.</code></p>",
                  "starterHtml": "<header>\n  <h1>Salut</h1>\n</header>\n",
                  "expectedContains": [
                    "<header>",
                    "<h1>",
                    "salut",
                    "</h1>",
                    "</header>",
                    "<main>",
                    "<section>",
                    "<p>",
                    "bienvenue",
                    "</p>",
                    "</section>",
                    "</main>"
                  ]
                },
                {
                  "prompt": "<p>Construis une page structurée : un <code>&lt;header&gt;</code> avec un <code>&lt;h1&gt;</code> <code>Bonjour</code>, puis un <code>&lt;main&gt;</code> contenant une <code>&lt;section&gt;</code> avec un paragraphe <code>&lt;p&gt;</code> <code>Bienvenue sur mon Bonjour.</code></p>",
                  "starterHtml": "<header>\n  <h1>Bonjour</h1>\n</header>\n",
                  "expectedContains": [
                    "<header>",
                    "<h1>",
                    "bonjour",
                    "</h1>",
                    "</header>",
                    "<main>",
                    "<section>",
                    "<p>",
                    "bienvenue",
                    "</p>",
                    "</section>",
                    "</main>"
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};

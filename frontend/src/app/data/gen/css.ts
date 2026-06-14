export const RAW_CSS = {
  "chapters": [
    {
      "title": "Découverte",
      "summary": "Comprendre à quoi sert le CSS, comment l'attacher au HTML, écrire ses premières règles avec les sélecteurs, et donner des couleurs et un alignement à une page.",
      "lessons": [
        {
          "title": "Qu'est-ce que le CSS ?",
          "summary": "Le rôle du CSS par rapport au HTML et la forme d'une règle.",
          "estMinutes": 12,
          "steps": [
            {
              "kind": "prose",
              "title": "Le CSS habille le HTML",
              "body": "<p>Le <strong>HTML</strong> décrit le <em>contenu</em> d'une page : des titres, des paragraphes, des images. Mais par défaut, tout est noir, sans couleur et aligné à gauche. C'est triste.</p><p>Le <strong>CSS</strong> (pour <em>Cascading Style Sheets</em>, ou « feuilles de style en cascade ») sert à <strong>mettre en forme</strong> ce contenu : choisir les couleurs, la taille du texte, les espaces, la disposition des éléments.</p><p>Une bonne image : le HTML, c'est le squelette et les organes ; le CSS, ce sont les vêtements et le maquillage. On peut changer les vêtements sans changer le corps.</p>"
            },
            {
              "kind": "prose",
              "title": "La forme d'une règle CSS",
              "body": "<p>Une règle CSS répond toujours à la question : <em>« quel élément, et quel style ? »</em>. Elle s'écrit en trois parties :</p><ul><li>un <strong>sélecteur</strong> : il dit <em>quels</em> éléments on vise (par exemple tous les <code>&lt;p&gt;</code>) ;</li><li>une <strong>propriété</strong> : <em>ce</em> qu'on change (par exemple <code>color</code>, la couleur du texte) ;</li><li>une <strong>valeur</strong> : <em>comment</em> on le change (par exemple <code>red</code>).</li></ul><p>La propriété et la valeur sont séparées par <code>:</code> et chaque déclaration se termine par <code>;</code>. L'ensemble des déclarations se met entre accolades <code>{ }</code>.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Une première règle",
              "code": "/* Sélecteur : tous les paragraphes <p> */\np {\n  color: blue;        /* propriété : color, valeur : blue */\n  text-align: center; /* on centre le texte */\n}\n\n/* On peut viser un autre élément, ici les titres <h1> */\nh1 {\n  color: green;\n}"
            },
            {
              "kind": "prose",
              "title": "Où écrit-on le CSS ?",
              "body": "<p>Dans nos exercices, le CSS s'écrit dans une zone à part (la « feuille de style »), et il s'applique automatiquement au HTML affiché à côté. Dans un vrai site, on relie souvent un fichier <code>style.css</code> à la page, mais le principe reste le même : on écrit des règles, elles habillent le HTML.</p><p>À toi de jouer : dans les exercices suivants, complète le CSS pour obtenir le rendu demandé.</p>"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Rends le titre <code>&lt;h1&gt;</code> de couleur <strong>rouge</strong>. Complète la règle CSS pour ajouter la couleur <code>red</code>.</p>",
              "starterHtml": "<h1>Bonjour le monde</h1>",
              "starterCss": "h1 {\n  /* écris ta déclaration ici */\n}",
              "expectedContains": [
                "color",
                "red"
              ],
              "hints": [
                "La propriété qui change la couleur du texte est color.",
                "Écris color: red; entre les accolades."
              ],
              "variants": [
                {
                  "prompt": "<p>Rends le titre <code>&lt;h1&gt;</code> de couleur <strong>rouge</strong>. Complète la règle CSS pour ajouter la couleur <code>red</code>.</p>",
                  "starterHtml": "<h1>Bonjour le monde</h1>",
                  "starterCss": "h1 {\n  /* écris ta déclaration ici */\n}",
                  "expectedContains": [
                    "color",
                    "red"
                  ]
                },
                {
                  "prompt": "<p>Rends le titre <code>&lt;h1&gt;</code> de couleur <strong>bleu</strong>. Complète la règle CSS pour ajouter la couleur <code>blue</code>.</p>",
                  "starterHtml": "<h1>Bonjour le monde</h1>",
                  "starterCss": "h1 {\n  /* écris ta déclaration ici */\n}",
                  "expectedContains": [
                    "color",
                    "blue"
                  ]
                },
                {
                  "prompt": "<p>Rends le titre <code>&lt;h1&gt;</code> de couleur <strong>vert</strong>. Complète la règle CSS pour ajouter la couleur <code>green</code>.</p>",
                  "starterHtml": "<h1>Bonjour le monde</h1>",
                  "starterCss": "h1 {\n  /* écris ta déclaration ici */\n}",
                  "expectedContains": [
                    "color",
                    "green"
                  ]
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Donne aux paragraphes <code>&lt;p&gt;</code> la couleur <strong>bleue</strong> (<code>blue</code>).</p>",
              "starterHtml": "<p>Voici un paragraphe à colorer.</p>",
              "starterCss": "p {\n\n}",
              "expectedContains": [
                "color",
                "blue"
              ],
              "hints": [
                "Vise le sélecteur p.",
                "Ajoute color: blue; entre les accolades."
              ],
              "variants": [
                {
                  "prompt": "<p>Donne aux paragraphes <code>&lt;p&gt;</code> la couleur <strong>bleue</strong> (<code>blue</code>).</p>",
                  "starterHtml": "<p>Voici un paragraphe à colorer.</p>",
                  "starterCss": "p {\n\n}",
                  "expectedContains": [
                    "color",
                    "blue"
                  ]
                },
                {
                  "prompt": "<p>Donne aux paragraphes <code>&lt;p&gt;</code> la couleur <strong>rougee</strong> (<code>red</code>).</p>",
                  "starterHtml": "<p>Voici un paragraphe à colorer.</p>",
                  "starterCss": "p {\n\n}",
                  "expectedContains": [
                    "color",
                    "red"
                  ]
                },
                {
                  "prompt": "<p>Donne aux paragraphes <code>&lt;p&gt;</code> la couleur <strong>verte</strong> (<code>green</code>).</p>",
                  "starterHtml": "<p>Voici un paragraphe à colorer.</p>",
                  "starterCss": "p {\n\n}",
                  "expectedContains": [
                    "color",
                    "green"
                  ]
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Le titre doit être rouge <strong>et</strong> centré. Ajoute deux déclarations : la couleur <code>red</code> et l'alignement <code>center</code>.</p>",
              "starterHtml": "<h1>Mon site</h1>",
              "starterCss": "h1 {\n\n}",
              "expectedContains": [
                "color",
                "red",
                "text-align",
                "center"
              ],
              "hints": [
                "Une déclaration par ligne, chacune finit par un point-virgule.",
                "La propriété pour aligner le texte est text-align.",
                "color: red; puis text-align: center;"
              ],
              "variants": [
                {
                  "prompt": "<p>Le titre doit être rouge <strong>et</strong> centré. Ajoute deux déclarations : la couleur <code>red</code> et l'alignement <code>center</code>.</p>",
                  "starterHtml": "<h1>Mon site</h1>",
                  "starterCss": "h1 {\n\n}",
                  "expectedContains": [
                    "color",
                    "red",
                    "text-align",
                    "center"
                  ]
                },
                {
                  "prompt": "<p>Le titre doit être bleu <strong>et</strong> centré. Ajoute deux déclarations : la couleur <code>blue</code> et l'alignement <code>center</code>.</p>",
                  "starterHtml": "<h1>Mon site</h1>",
                  "starterCss": "h1 {\n\n}",
                  "expectedContains": [
                    "color",
                    "blue",
                    "text-align",
                    "center"
                  ]
                },
                {
                  "prompt": "<p>Le titre doit être vert <strong>et</strong> centré. Ajoute deux déclarations : la couleur <code>green</code> et l'alignement <code>center</code>.</p>",
                  "starterHtml": "<h1>Mon site</h1>",
                  "starterCss": "h1 {\n\n}",
                  "expectedContains": [
                    "color",
                    "green",
                    "text-align",
                    "center"
                  ]
                }
              ]
            }
          ]
        },
        {
          "title": "Les sélecteurs",
          "summary": "Viser un élément par son type, par sa classe ou par son identifiant.",
          "estMinutes": 14,
          "steps": [
            {
              "kind": "prose",
              "title": "Pourquoi plusieurs sortes de sélecteurs ?",
              "body": "<p>Viser <em>tous</em> les paragraphes, c'est pratique, mais parfois on veut styler <strong>seulement certains</strong> éléments. Par exemple : un seul bouton important, ou tous les blocs « alerte ».</p><p>Pour ça, CSS propose plusieurs façons de cibler :</p><ul><li>par <strong>type</strong> : <code>p</code> vise tous les <code>&lt;p&gt;</code> ;</li><li>par <strong>classe</strong> : <code>.important</code> vise tous les éléments qui ont <code>class=\"important\"</code> ;</li><li>par <strong>identifiant</strong> : <code>#menu</code> vise l'élément unique <code>id=\"menu\"</code>.</li></ul>"
            },
            {
              "kind": "prose",
              "title": "Classe ou identifiant ?",
              "body": "<p>Une <strong>classe</strong> (le <code>.</code> en CSS) peut être réutilisée sur plusieurs éléments : c'est l'outil de tous les jours. Un <strong>identifiant</strong> (le <code>#</code> en CSS) doit être <em>unique</em> dans la page : on s'en sert pour un élément précis et seul de son genre.</p><p>Dans le HTML, on écrit <code>class=\"nom\"</code> ou <code>id=\"nom\"</code>. Dans le CSS, on rappelle ce nom avec un point ou un dièse devant.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Type, classe et identifiant",
              "code": "/* Par type : tous les <p> */\np {\n  color: gray;\n}\n\n/* Par classe : éléments avec class=\"alerte\" */\n.alerte {\n  color: red;\n}\n\n/* Par identifiant : l'élément avec id=\"titre-principal\" */\n#titre-principal {\n  color: darkblue;\n}"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Le paragraphe a déjà la classe <code>alerte</code> dans le HTML. Écris une règle CSS qui vise la <strong>classe</strong> <code>alerte</code> et met le texte en <code>orange</code>.</p>",
              "starterHtml": "<p class=\"alerte\">Attention !</p>",
              "starterCss": "/* écris un sélecteur de classe ici */\n",
              "expectedContains": [
                ".alerte",
                "color",
                "orange"
              ],
              "hints": [
                "Un sélecteur de classe commence par un point.",
                "Écris .alerte { color: orange; }"
              ],
              "variants": [
                {
                  "prompt": "<p>Le paragraphe a déjà la classe <code>alerte</code> dans le HTML. Écris une règle CSS qui vise la <strong>classe</strong> <code>alerte</code> et met le texte en <code>orange</code>.</p>",
                  "starterHtml": "<p class=\"alerte\">Attention !</p>",
                  "starterCss": "/* écris un sélecteur de classe ici */\n",
                  "expectedContains": [
                    ".alerte",
                    "color",
                    "orange"
                  ]
                },
                {
                  "prompt": "<p>Le paragraphe a déjà la classe <code>alerte</code> dans le HTML. Écris une règle CSS qui vise la <strong>classe</strong> <code>alerte</code> et met le texte en <code>rouge</code>.</p>",
                  "starterHtml": "<p class=\"alerte\">Attention !</p>",
                  "starterCss": "/* écris un sélecteur de classe ici */\n",
                  "expectedContains": [
                    ".alerte",
                    "color",
                    "red"
                  ]
                },
                {
                  "prompt": "<p>Le paragraphe a déjà la classe <code>alerte</code> dans le HTML. Écris une règle CSS qui vise la <strong>classe</strong> <code>alerte</code> et met le texte en <code>bleu</code>.</p>",
                  "starterHtml": "<p class=\"alerte\">Attention !</p>",
                  "starterCss": "/* écris un sélecteur de classe ici */\n",
                  "expectedContains": [
                    ".alerte",
                    "color",
                    "blue"
                  ]
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Vise l'élément qui a l'identifiant <code>menu</code> et donne-lui la couleur de texte <code>white</code>.</p>",
              "starterHtml": "<div id=\"menu\">Accueil - Contact</div>",
              "starterCss": "/* sélecteur d'identifiant ici */\n",
              "expectedContains": [
                "#menu",
                "color",
                "white"
              ],
              "hints": [
                "Un sélecteur d'identifiant commence par un dièse #.",
                "Écris #menu { color: white; }"
              ],
              "variants": [
                {
                  "prompt": "<p>Vise l'élément qui a l'identifiant <code>menu</code> et donne-lui la couleur de texte <code>white</code>.</p>",
                  "starterHtml": "<div id=\"menu\">Accueil - Contact</div>",
                  "starterCss": "/* sélecteur d'identifiant ici */\n",
                  "expectedContains": [
                    "#menu",
                    "color",
                    "white"
                  ]
                },
                {
                  "prompt": "<p>Vise l'élément qui a l'identifiant <code>menu</code> et donne-lui la couleur de texte <code>red</code>.</p>",
                  "starterHtml": "<div id=\"menu\">Accueil - Contact</div>",
                  "starterCss": "/* sélecteur d'identifiant ici */\n",
                  "expectedContains": [
                    "#menu",
                    "color",
                    "red"
                  ]
                },
                {
                  "prompt": "<p>Vise l'élément qui a l'identifiant <code>menu</code> et donne-lui la couleur de texte <code>blue</code>.</p>",
                  "starterHtml": "<div id=\"menu\">Accueil - Contact</div>",
                  "starterCss": "/* sélecteur d'identifiant ici */\n",
                  "expectedContains": [
                    "#menu",
                    "color",
                    "blue"
                  ]
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Deux paragraphes partagent la classe <code>note</code>. Écris une seule règle de <strong>classe</strong> qui les centre tous les deux (<code>text-align: center</code>).</p>",
              "starterHtml": "<p class=\"note\">Première note</p>\n<p class=\"note\">Deuxième note</p>",
              "starterCss": "\n",
              "expectedContains": [
                ".note",
                "text-align",
                "center"
              ],
              "hints": [
                "Une classe peut être réutilisée sur plusieurs éléments.",
                "Une seule règle .note suffit pour les deux.",
                ".note { text-align: center; }"
              ]
            }
          ]
        },
        {
          "title": "Couleurs et fonds",
          "summary": "Différence entre la couleur du texte et la couleur de fond, et les façons d'écrire une couleur.",
          "estMinutes": 12,
          "steps": [
            {
              "kind": "prose",
              "title": "Texte vs fond",
              "body": "<p>Deux propriétés à ne pas confondre :</p><ul><li><code>color</code> change la couleur du <strong>texte</strong> ;</li><li><code>background-color</code> change la couleur du <strong>fond</strong> (l'arrière-plan) de l'élément.</li></ul><p>On les combine souvent : par exemple un fond foncé avec un texte clair pour un bandeau, ou un fond clair avec un texte foncé pour un encadré.</p>"
            },
            {
              "kind": "prose",
              "title": "Comment écrire une couleur",
              "body": "<p>Il existe plusieurs notations pour une même couleur :</p><ul><li>par <strong>nom</strong> : <code>red</code>, <code>blue</code>, <code>tomato</code>, <code>white</code>… (simple pour débuter) ;</li><li>en <strong>hexadécimal</strong> : <code>#ff0000</code> (rouge), <code>#ffffff</code> (blanc) ; les chiffres dosent rouge/vert/bleu ;</li><li>en <strong>rgb</strong> : <code>rgb(255, 0, 0)</code> pour le rouge.</li></ul><p>Pour commencer, les noms suffisent largement. Les codes <code>#...</code> deviennent utiles quand on veut une teinte précise.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Un bandeau coloré",
              "code": ".bandeau {\n  background-color: navy; /* fond bleu foncé */\n  color: white;           /* texte blanc pour rester lisible */\n  text-align: center;\n}"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Donne au paragraphe un <strong>fond jaune</strong> (<code>yellow</code>) grâce à <code>background-color</code>.</p>",
              "starterHtml": "<p>Surligné !</p>",
              "starterCss": "p {\n\n}",
              "expectedContains": [
                "background-color",
                "yellow"
              ],
              "hints": [
                "La propriété du fond est background-color (et non color).",
                "background-color: yellow;"
              ],
              "variants": [
                {
                  "prompt": "<p>Donne au paragraphe un <strong>fond jaune</strong> (<code>yellow</code>) grâce à <code>background-color</code>.</p>",
                  "starterHtml": "<p>Surligné !</p>",
                  "starterCss": "p {\n\n}",
                  "expectedContains": [
                    "background-color",
                    "yellow"
                  ]
                },
                {
                  "prompt": "<p>Donne au paragraphe un <strong>fond rouge</strong> (<code>red</code>) grâce à <code>background-color</code>.</p>",
                  "starterHtml": "<p>Surligné !</p>",
                  "starterCss": "p {\n\n}",
                  "expectedContains": [
                    "background-color",
                    "red"
                  ]
                },
                {
                  "prompt": "<p>Donne au paragraphe un <strong>fond bleu</strong> (<code>blue</code>) grâce à <code>background-color</code>.</p>",
                  "starterHtml": "<p>Surligné !</p>",
                  "starterCss": "p {\n\n}",
                  "expectedContains": [
                    "background-color",
                    "blue"
                  ]
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Fais un bandeau : le <code>&lt;div&gt;</code> doit avoir un <strong>fond</strong> <code>black</code> et un <strong>texte</strong> <code>white</code>.</p>",
              "starterHtml": "<div class=\"bandeau\">Bienvenue</div>",
              "starterCss": ".bandeau {\n\n}",
              "expectedContains": [
                "background-color",
                "black",
                "color",
                "white"
              ],
              "hints": [
                "Deux déclarations : une pour le fond, une pour le texte.",
                "background-color: black; et color: white;"
              ],
              "variants": [
                {
                  "prompt": "<p>Fais un bandeau : le <code>&lt;div&gt;</code> doit avoir un <strong>fond</strong> <code>black</code> et un <strong>texte</strong> <code>white</code>.</p>",
                  "starterHtml": "<div class=\"bandeau\">Bienvenue</div>",
                  "starterCss": ".bandeau {\n\n}",
                  "expectedContains": [
                    "background-color",
                    "black",
                    "color",
                    "white"
                  ]
                },
                {
                  "prompt": "<p>Fais un bandeau : le <code>&lt;div&gt;</code> doit avoir un <strong>fond</strong> <code>red</code> et un <strong>texte</strong> <code>white</code>.</p>",
                  "starterHtml": "<div class=\"bandeau\">Bienvenue</div>",
                  "starterCss": ".bandeau {\n\n}",
                  "expectedContains": [
                    "background-color",
                    "red",
                    "color",
                    "white"
                  ]
                },
                {
                  "prompt": "<p>Fais un bandeau : le <code>&lt;div&gt;</code> doit avoir un <strong>fond</strong> <code>blue</code> et un <strong>texte</strong> <code>white</code>.</p>",
                  "starterHtml": "<div class=\"bandeau\">Bienvenue</div>",
                  "starterCss": ".bandeau {\n\n}",
                  "expectedContains": [
                    "background-color",
                    "blue",
                    "color",
                    "white"
                  ]
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Utilise un code hexadécimal : donne au titre un <strong>fond</strong> <code>#3366ff</code> et un <strong>texte</strong> <code>white</code>, centré.</p>",
              "starterHtml": "<h1 class=\"hero\">Mon portfolio</h1>",
              "starterCss": ".hero {\n\n}",
              "expectedContains": [
                "background-color",
                "#3366ff",
                "color",
                "white",
                "text-align",
                "center"
              ],
              "hints": [
                "Un code hexadécimal commence par # suivi de 6 caractères.",
                "background-color: #3366ff; color: white; text-align: center;"
              ],
              "variants": [
                {
                  "prompt": "<p>Utilise un code hexadécimal : donne au titre un <strong>fond</strong> <code>#3366ff</code> et un <strong>texte</strong> <code>white</code>, centré.</p>",
                  "starterHtml": "<h1 class=\"hero\">Mon portfolio</h1>",
                  "starterCss": ".hero {\n\n}",
                  "expectedContains": [
                    "background-color",
                    "#3366ff",
                    "color",
                    "white",
                    "text-align",
                    "center"
                  ]
                },
                {
                  "prompt": "<p>Utilise un code hexadécimal : donne au titre un <strong>fond</strong> <code>#3366ff</code> et un <strong>texte</strong> <code>red</code>, centré.</p>",
                  "starterHtml": "<h1 class=\"hero\">Mon portfolio</h1>",
                  "starterCss": ".hero {\n\n}",
                  "expectedContains": [
                    "background-color",
                    "#3366ff",
                    "color",
                    "red",
                    "text-align",
                    "center"
                  ]
                },
                {
                  "prompt": "<p>Utilise un code hexadécimal : donne au titre un <strong>fond</strong> <code>#3366ff</code> et un <strong>texte</strong> <code>blue</code>, centré.</p>",
                  "starterHtml": "<h1 class=\"hero\">Mon portfolio</h1>",
                  "starterCss": ".hero {\n\n}",
                  "expectedContains": [
                    "background-color",
                    "#3366ff",
                    "color",
                    "blue",
                    "text-align",
                    "center"
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "title": "Texte & couleurs",
      "summary": "Maîtriser la mise en forme du texte : taille, graisse, police, alignement, décorations et espacements, pour rendre une page lisible et agréable.",
      "lessons": [
        {
          "title": "Taille et graisse du texte",
          "summary": "Régler la taille avec font-size et le gras avec font-weight.",
          "estMinutes": 13,
          "steps": [
            {
              "kind": "prose",
              "title": "Pourquoi changer la taille du texte",
              "body": "<p>La <strong>hiérarchie visuelle</strong> aide le lecteur : un grand titre attire l'œil, un petit texte secondaire passe en retrait. On règle la taille avec <code>font-size</code>.</p><p>La valeur s'exprime souvent en <strong>pixels</strong> (<code>px</code>), par exemple <code>font-size: 24px;</code>. Plus le nombre est grand, plus le texte est gros.</p>"
            },
            {
              "kind": "prose",
              "title": "Mettre en gras",
              "body": "<p>Le <strong>gras</strong> sert à donner du poids à un mot ou un titre. En CSS, on utilise <code>font-weight</code> :</p><ul><li><code>font-weight: normal;</code> : épaisseur normale ;</li><li><code>font-weight: bold;</code> : gras ;</li><li>ou un nombre : <code>400</code> (normal), <code>700</code> (gras).</li></ul><p>À utiliser avec mesure : si <em>tout</em> est en gras, plus rien ne ressort.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Un titre et un sous-titre",
              "code": "h1 {\n  font-size: 32px;   /* grand titre */\n  font-weight: bold; /* en gras */\n}\n\n.sous-titre {\n  font-size: 18px;     /* plus petit */\n  font-weight: normal; /* pas en gras */\n}"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Agrandis le titre : donne-lui une <code>font-size</code> de <strong>40px</strong>.</p>",
              "starterHtml": "<h1>Géant</h1>",
              "starterCss": "h1 {\n\n}",
              "expectedContains": [
                "font-size",
                "40px"
              ],
              "hints": [
                "La propriété de la taille est font-size.",
                "N'oublie pas l'unité : 40px.",
                "font-size: 40px;"
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Mets le paragraphe en <strong>gras</strong> avec <code>font-weight</code>.</p>",
              "starterHtml": "<p>Important</p>",
              "starterCss": "p {\n\n}",
              "expectedContains": [
                "font-weight",
                "bold"
              ],
              "hints": [
                "La propriété du gras est font-weight.",
                "font-weight: bold;"
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Le titre doit faire <strong>28px</strong> et être en <strong>gras</strong>.</p>",
              "starterHtml": "<h2>Section</h2>",
              "starterCss": "h2 {\n\n}",
              "expectedContains": [
                "font-size",
                "28px",
                "font-weight",
                "bold"
              ],
              "hints": [
                "Deux déclarations à écrire.",
                "font-size: 28px; et font-weight: bold;"
              ]
            }
          ]
        },
        {
          "title": "Police et alignement",
          "summary": "Choisir une famille de police et aligner le texte.",
          "estMinutes": 13,
          "steps": [
            {
              "kind": "prose",
              "title": "La famille de police",
              "body": "<p>La <strong>police</strong> (ou <em>font</em>) donne le caractère visuel du texte. On la choisit avec <code>font-family</code>.</p><p>On donne souvent <strong>plusieurs noms</strong>, séparés par des virgules : le navigateur essaie le premier, puis le suivant s'il ne l'a pas. On finit par une famille générique comme <code>sans-serif</code> (sans empattements) ou <code>serif</code> (avec empattements). Exemple : <code>font-family: Arial, sans-serif;</code>.</p>"
            },
            {
              "kind": "prose",
              "title": "Aligner le texte",
              "body": "<p><code>text-align</code> règle l'alignement horizontal du texte dans son bloc :</p><ul><li><code>left</code> : à gauche (par défaut) ;</li><li><code>center</code> : centré ;</li><li><code>right</code> : à droite ;</li><li><code>justify</code> : étiré pour aligner les deux bords.</li></ul>"
            },
            {
              "kind": "code-sample",
              "title": "Texte propre et centré",
              "code": "body {\n  font-family: Arial, sans-serif; /* police lisible, sans empattements */\n}\n\nh1 {\n  text-align: center; /* titre centré */\n}\n\n.article {\n  text-align: justify; /* paragraphe aligné des deux côtés */\n}"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Donne au paragraphe la police <code>Arial</code> avec la solution de secours <code>sans-serif</code>.</p>",
              "starterHtml": "<p>Texte en Arial</p>",
              "starterCss": "p {\n\n}",
              "expectedContains": [
                "font-family",
                "arial",
                "sans-serif"
              ],
              "hints": [
                "La propriété de la police est font-family.",
                "Sépare les noms par une virgule.",
                "font-family: Arial, sans-serif;"
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Aligne le titre à <strong>droite</strong>.</p>",
              "starterHtml": "<h1>À droite</h1>",
              "starterCss": "h1 {\n\n}",
              "expectedContains": [
                "text-align",
                "right"
              ],
              "hints": [
                "La propriété est text-align.",
                "text-align: right;"
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Le titre doit être en police <code>Georgia, serif</code> <strong>et</strong> centré.</p>",
              "starterHtml": "<h1>Élégant</h1>",
              "starterCss": "h1 {\n\n}",
              "expectedContains": [
                "font-family",
                "georgia",
                "serif",
                "text-align",
                "center"
              ],
              "hints": [
                "Deux déclarations : la police puis l'alignement.",
                "font-family: Georgia, serif; et text-align: center;"
              ]
            }
          ]
        },
        {
          "title": "Décoration et espacement du texte",
          "summary": "Souligner, mettre en majuscules, et aérer le texte avec l'interligne.",
          "estMinutes": 14,
          "steps": [
            {
              "kind": "prose",
              "title": "Décorer le texte",
              "body": "<p>Quelques propriétés pour habiller le texte :</p><ul><li><code>text-decoration</code> : <code>underline</code> pour souligner, <code>none</code> pour enlever le soulignement (utile sur les liens) ;</li><li><code>text-transform</code> : <code>uppercase</code> pour tout en majuscules, <code>lowercase</code> en minuscules, <code>capitalize</code> pour une majuscule à chaque mot ;</li><li><code>font-style</code> : <code>italic</code> pour l'italique.</li></ul>"
            },
            {
              "kind": "prose",
              "title": "Aérer le texte",
              "body": "<p>Un texte trop serré fatigue. <code>line-height</code> règle la <strong>hauteur de ligne</strong> (l'interligne) : <code>line-height: 1.5;</code> laisse une demi-ligne d'air entre chaque ligne, ce qui améliore beaucoup la lecture.</p><p><code>letter-spacing</code> ajuste l'espace entre les <em>lettres</em>, utile pour aérer un titre en majuscules.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Un lien et un titre soignés",
              "code": "a {\n  text-decoration: none; /* on enlève le soulignement du lien */\n  color: teal;\n}\n\n.titre-maj {\n  text-transform: uppercase; /* tout en majuscules */\n  letter-spacing: 2px;       /* lettres un peu espacées */\n}\n\np {\n  line-height: 1.6; /* texte aéré */\n}"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Souligne le paragraphe avec <code>text-decoration</code>.</p>",
              "starterHtml": "<p>Souligné</p>",
              "starterCss": "p {\n\n}",
              "expectedContains": [
                "text-decoration",
                "underline"
              ],
              "hints": [
                "La propriété est text-decoration.",
                "text-decoration: underline;"
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Mets le titre <strong>tout en majuscules</strong> grâce à <code>text-transform</code>.</p>",
              "starterHtml": "<h1>mon titre</h1>",
              "starterCss": "h1 {\n\n}",
              "expectedContains": [
                "text-transform",
                "uppercase"
              ],
              "hints": [
                "La propriété est text-transform.",
                "text-transform: uppercase;"
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Enlève le soulignement du lien (<code>text-decoration: none</code>) et donne-lui la couleur <code>tomato</code>.</p>",
              "starterHtml": "<a href=\"#\">Cliquez ici</a>",
              "starterCss": "a {\n\n}",
              "expectedContains": [
                "text-decoration",
                "none",
                "color",
                "tomato"
              ],
              "hints": [
                "Pour retirer le soulignement, la valeur est none.",
                "text-decoration: none; et color: tomato;"
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Rends le paragraphe plus lisible : interligne <code>line-height</code> de <strong>1.8</strong> et alignement <code>justify</code>.</p>",
              "starterHtml": "<p>Un long paragraphe qui mérite d'être bien aéré pour la lecture.</p>",
              "starterCss": "p {\n\n}",
              "expectedContains": [
                "line-height",
                "1.8",
                "text-align",
                "justify"
              ],
              "hints": [
                "line-height prend un nombre, ici 1.8, sans unité.",
                "line-height: 1.8; et text-align: justify;"
              ]
            }
          ]
        }
      ]
    },
    {
      "title": "Boîte & espacement",
      "summary": "Comprendre que chaque élément est une boîte, et la maîtriser : contenu, marge intérieure (padding), bordure (border) et marge extérieure (margin). C'est le modèle de boîte.",
      "lessons": [
        {
          "title": "Le modèle de boîte",
          "summary": "Contenu, padding, border, margin : les quatre couches d'une boîte.",
          "estMinutes": 13,
          "steps": [
            {
              "kind": "prose",
              "title": "Tout est une boîte",
              "body": "<p>En CSS, <strong>chaque élément est une boîte rectangulaire</strong>. Cette boîte a quatre couches, de l'intérieur vers l'extérieur :</p><ol><li>le <strong>contenu</strong> (le texte, l'image) ;</li><li>le <strong>padding</strong> : l'espace <em>intérieur</em>, entre le contenu et la bordure ;</li><li>la <strong>border</strong> : la bordure qui entoure la boîte ;</li><li>le <strong>margin</strong> : l'espace <em>extérieur</em>, qui éloigne la boîte de ses voisines.</li></ol><p>Comprendre ces couches, c'est comprendre tout l'espacement d'une page.</p>"
            },
            {
              "kind": "prose",
              "title": "Padding vs margin : ne pas confondre",
              "body": "<p>Petit moyen mnémotechnique : le <strong>padding</strong> est <em>dans</em> la boîte (il pousse le contenu vers l'intérieur, et la couleur de fond le recouvre). Le <strong>margin</strong> est <em>autour</em> de la boîte (il crée du vide entre cette boîte et les autres, sans couleur).</p><p>Si deux éléments se touchent et que tu veux de l'air <em>entre eux</em> : c'est le <code>margin</code>. Si le texte est collé au bord intérieur de son cadre : c'est le <code>padding</code>.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Une carte avec de l'espace",
              "code": ".carte {\n  padding: 16px;          /* de l'air entre le texte et le bord */\n  border: 2px solid gray; /* une bordure grise */\n  margin: 20px;           /* de l'air autour de la carte */\n}"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Donne à la boîte un <strong>padding</strong> de <code>20px</code> pour décoller le texte du bord.</p>",
              "starterHtml": "<div class=\"boite\">Du contenu</div>",
              "starterCss": ".boite {\n  background-color: lightblue;\n\n}",
              "expectedContains": [
                "padding",
                "20px"
              ],
              "hints": [
                "Le padding est l'espace intérieur.",
                "padding: 20px;"
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Éloigne la boîte de ce qui l'entoure avec un <strong>margin</strong> de <code>30px</code>.</p>",
              "starterHtml": "<div class=\"boite\">Espacée</div>",
              "starterCss": ".boite {\n\n}",
              "expectedContains": [
                "margin",
                "30px"
              ],
              "hints": [
                "Le margin est l'espace extérieur.",
                "margin: 30px;"
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Crée une carte : <strong>padding</strong> de <code>16px</code> <strong>et</strong> <strong>margin</strong> de <code>24px</code>.</p>",
              "starterHtml": "<div class=\"carte\">Carte</div>",
              "starterCss": ".carte {\n\n}",
              "expectedContains": [
                "padding",
                "16px",
                "margin",
                "24px"
              ],
              "hints": [
                "Padding = intérieur, margin = extérieur.",
                "padding: 16px; et margin: 24px;"
              ]
            }
          ]
        },
        {
          "title": "Bordures",
          "summary": "Dessiner des bordures et arrondir les coins.",
          "estMinutes": 13,
          "steps": [
            {
              "kind": "prose",
              "title": "La propriété border",
              "body": "<p>Une bordure se définit avec trois informations regroupées dans <code>border</code> : l'<strong>épaisseur</strong>, le <strong>style</strong> et la <strong>couleur</strong>. Exemple : <code>border: 2px solid black;</code> = 2 pixels, trait plein, noir.</p><p>Styles courants : <code>solid</code> (plein), <code>dashed</code> (tirets), <code>dotted</code> (pointillés).</p>"
            },
            {
              "kind": "prose",
              "title": "Arrondir les coins",
              "body": "<p><code>border-radius</code> arrondit les coins d'une boîte. <code>border-radius: 8px;</code> donne des coins légèrement arrondis ; une grande valeur (ou <code>50%</code> sur un carré) crée un cercle.</p><p>C'est très utilisé pour les boutons, les cartes et les avatars ronds.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Un bouton arrondi",
              "code": ".bouton {\n  border: 2px solid royalblue; /* contour bleu */\n  border-radius: 8px;          /* coins arrondis */\n  padding: 10px 20px;          /* 10px haut/bas, 20px gauche/droite */\n  background-color: royalblue;\n  color: white;\n}"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Ajoute à la boîte une bordure : <code>border</code> de <code>2px solid black</code>.</p>",
              "starterHtml": "<div class=\"boite\">Encadrée</div>",
              "starterCss": ".boite {\n  padding: 12px;\n\n}",
              "expectedContains": [
                "border",
                "2px",
                "solid",
                "black"
              ],
              "hints": [
                "Trois valeurs : épaisseur, style, couleur.",
                "border: 2px solid black;"
              ],
              "variants": [
                {
                  "prompt": "<p>Ajoute à la boîte une bordure : <code>border</code> de <code>2px solid black</code>.</p>",
                  "starterHtml": "<div class=\"boite\">Encadrée</div>",
                  "starterCss": ".boite {\n  padding: 12px;\n\n}",
                  "expectedContains": [
                    "border",
                    "2px",
                    "solid",
                    "black"
                  ]
                },
                {
                  "prompt": "<p>Ajoute à la boîte une bordure : <code>border</code> de <code>2px solid red</code>.</p>",
                  "starterHtml": "<div class=\"boite\">Encadrée</div>",
                  "starterCss": ".boite {\n  padding: 12px;\n\n}",
                  "expectedContains": [
                    "border",
                    "2px",
                    "solid",
                    "red"
                  ]
                },
                {
                  "prompt": "<p>Ajoute à la boîte une bordure : <code>border</code> de <code>2px solid blue</code>.</p>",
                  "starterHtml": "<div class=\"boite\">Encadrée</div>",
                  "starterCss": ".boite {\n  padding: 12px;\n\n}",
                  "expectedContains": [
                    "border",
                    "2px",
                    "solid",
                    "blue"
                  ]
                }
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Arrondis les coins de la boîte avec un <code>border-radius</code> de <code>12px</code>.</p>",
              "starterHtml": "<div class=\"boite\">Coins doux</div>",
              "starterCss": ".boite {\n  border: 2px solid gray;\n  padding: 12px;\n\n}",
              "expectedContains": [
                "border-radius",
                "12px"
              ],
              "hints": [
                "La propriété est border-radius.",
                "border-radius: 12px;"
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Fabrique un bouton : bordure <code>2px solid green</code>, coins <code>border-radius: 6px</code>, et <code>padding: 8px 16px</code>.</p>",
              "starterHtml": "<button class=\"btn\">Valider</button>",
              "starterCss": ".btn {\n\n}",
              "expectedContains": [
                "border",
                "2px",
                "solid",
                "green",
                "border-radius",
                "6px",
                "padding",
                "8px 16px"
              ],
              "hints": [
                "padding: 8px 16px; signifie 8px en haut/bas et 16px à gauche/droite.",
                "border: 2px solid green; border-radius: 6px; padding: 8px 16px;"
              ],
              "variants": [
                {
                  "prompt": "<p>Fabrique un bouton : bordure <code>2px solid green</code>, coins <code>border-radius: 6px</code>, et <code>padding: 8px 16px</code>.</p>",
                  "starterHtml": "<button class=\"btn\">Valider</button>",
                  "starterCss": ".btn {\n\n}",
                  "expectedContains": [
                    "border",
                    "2px",
                    "solid",
                    "green",
                    "border-radius",
                    "6px",
                    "padding",
                    "8px 16px"
                  ]
                },
                {
                  "prompt": "<p>Fabrique un bouton : bordure <code>2px solid red</code>, coins <code>border-radius: 6px</code>, et <code>padding: 8px 16px</code>.</p>",
                  "starterHtml": "<button class=\"btn\">Valider</button>",
                  "starterCss": ".btn {\n\n}",
                  "expectedContains": [
                    "border",
                    "2px",
                    "solid",
                    "red",
                    "border-radius",
                    "6px",
                    "padding",
                    "8px 16px"
                  ]
                },
                {
                  "prompt": "<p>Fabrique un bouton : bordure <code>2px solid blue</code>, coins <code>border-radius: 6px</code>, et <code>padding: 8px 16px</code>.</p>",
                  "starterHtml": "<button class=\"btn\">Valider</button>",
                  "starterCss": ".btn {\n\n}",
                  "expectedContains": [
                    "border",
                    "2px",
                    "solid",
                    "blue",
                    "border-radius",
                    "6px",
                    "padding",
                    "8px 16px"
                  ]
                }
              ]
            }
          ]
        },
        {
          "title": "Tailles et centrage",
          "summary": "Régler largeur et hauteur, et centrer une boîte avec margin auto.",
          "estMinutes": 14,
          "steps": [
            {
              "kind": "prose",
              "title": "Largeur et hauteur",
              "body": "<p><code>width</code> fixe la <strong>largeur</strong> d'une boîte et <code>height</code> sa <strong>hauteur</strong>. On peut les donner en pixels (<code>width: 300px;</code>) ou en pourcentage de l'espace disponible (<code>width: 50%;</code>).</p><p>Le pourcentage est pratique pour s'adapter : <code>50%</code> veut dire « la moitié de la largeur du parent ».</p>"
            },
            {
              "kind": "prose",
              "title": "Centrer une boîte horizontalement",
              "body": "<p>Pour centrer une boîte (qui a une <code>width</code>) horizontalement dans son parent, l'astuce classique est <code>margin: 0 auto;</code> : <code>0</code> en haut/bas, et <code>auto</code> à gauche/droite répartit l'espace restant également des deux côtés, ce qui centre la boîte.</p><p>Attention : cela centre la <em>boîte</em>, pas le texte. Pour le texte, c'est <code>text-align: center;</code>.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Un conteneur centré",
              "code": ".conteneur {\n  width: 600px;     /* largeur fixe */\n  margin: 0 auto;   /* centré horizontalement */\n  padding: 20px;\n  background-color: whitesmoke;\n}"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Donne à la boîte une <strong>largeur</strong> de <code>200px</code>.</p>",
              "starterHtml": "<div class=\"boite\">Étroite</div>",
              "starterCss": ".boite {\n  background-color: khaki;\n\n}",
              "expectedContains": [
                "width",
                "200px"
              ],
              "hints": [
                "La propriété de la largeur est width.",
                "width: 200px;"
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>La boîte doit prendre la <strong>moitié</strong> de la largeur disponible : <code>width: 50%</code>.</p>",
              "starterHtml": "<div class=\"boite\">Moitié</div>",
              "starterCss": ".boite {\n  background-color: lightgreen;\n\n}",
              "expectedContains": [
                "width",
                "50%"
              ],
              "hints": [
                "Un pourcentage s'écrit avec le signe %.",
                "width: 50%;"
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Centre la boîte horizontalement : donne-lui <code>width: 300px</code> puis <code>margin: 0 auto</code>.</p>",
              "starterHtml": "<div class=\"boite\">Au centre</div>",
              "starterCss": ".boite {\n  background-color: lightcoral;\n\n}",
              "expectedContains": [
                "width",
                "300px",
                "margin",
                "0 auto"
              ],
              "hints": [
                "Pour centrer une boîte, il faut d'abord lui donner une largeur.",
                "width: 300px; puis margin: 0 auto;"
              ]
            }
          ]
        }
      ]
    },
    {
      "title": "Mise en page",
      "summary": "Disposer plusieurs éléments côte à côte ou empilés grâce à Flexbox : direction, alignement, espacement, et premiers pas vers le responsive.",
      "lessons": [
        {
          "title": "Découvrir Flexbox",
          "summary": "Transformer un conteneur en flex pour aligner ses enfants.",
          "estMinutes": 14,
          "steps": [
            {
              "kind": "prose",
              "title": "Le problème de la disposition",
              "body": "<p>Par défaut, les boîtes (<code>&lt;div&gt;</code>) s'empilent les unes <strong>sous</strong> les autres. Mais on veut souvent les mettre <strong>côte à côte</strong> : une barre de navigation, des cartes alignées, une galerie…</p><p><strong>Flexbox</strong> est l'outil moderne pour ça. Le principe : on désigne un <strong>conteneur</strong>, et CSS arrange automatiquement ses <strong>enfants</strong> directs (les éléments à l'intérieur).</p>"
            },
            {
              "kind": "prose",
              "title": "Activer le mode flex",
              "body": "<p>On active Flexbox en écrivant <code>display: flex;</code> sur le <strong>conteneur</strong> (le parent). Aussitôt, ses enfants directs se placent <strong>en ligne</strong>, de gauche à droite.</p><p>On peut changer le sens avec <code>flex-direction</code> : <code>row</code> (en ligne, par défaut) ou <code>column</code> (en colonne, empilés).</p>"
            },
            {
              "kind": "code-sample",
              "title": "Trois boîtes en ligne",
              "code": ".rangee {\n  display: flex; /* les enfants se mettent côte à côte */\n}\n\n/* HTML correspondant :\n<div class=\"rangee\">\n  <div>A</div>\n  <div>B</div>\n  <div>C</div>\n</div> */"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Place les trois boîtes <strong>côte à côte</strong> : ajoute <code>display: flex</code> au conteneur.</p>",
              "starterHtml": "<div class=\"rangee\">\n  <div>A</div>\n  <div>B</div>\n  <div>C</div>\n</div>",
              "starterCss": ".rangee {\n\n}",
              "expectedContains": [
                "display",
                "flex"
              ],
              "hints": [
                "C'est le conteneur (le parent) qui reçoit display: flex.",
                "display: flex;"
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Empile les éléments <strong>en colonne</strong> : active le flex puis mets <code>flex-direction: column</code>.</p>",
              "starterHtml": "<div class=\"liste\">\n  <div>Un</div>\n  <div>Deux</div>\n  <div>Trois</div>\n</div>",
              "starterCss": ".liste {\n\n}",
              "expectedContains": [
                "display",
                "flex",
                "flex-direction",
                "column"
              ],
              "hints": [
                "Il faut d'abord display: flex, puis flex-direction.",
                "display: flex; flex-direction: column;"
              ]
            }
          ]
        },
        {
          "title": "Aligner et espacer",
          "summary": "justify-content, align-items et gap pour positionner les enfants.",
          "estMinutes": 16,
          "steps": [
            {
              "kind": "prose",
              "title": "Répartir sur l'axe principal",
              "body": "<p>Une fois en <code>display: flex</code>, <code>justify-content</code> répartit les enfants le long de l'<strong>axe principal</strong> (horizontal en mode row) :</p><ul><li><code>flex-start</code> : groupés à gauche (par défaut) ;</li><li><code>center</code> : groupés au centre ;</li><li><code>flex-end</code> : groupés à droite ;</li><li><code>space-between</code> : espace égal <em>entre</em> les éléments, collés aux bords ;</li><li><code>space-around</code> : espace autour de chaque élément.</li></ul>"
            },
            {
              "kind": "prose",
              "title": "Aligner sur l'axe secondaire et espacer",
              "body": "<p><code>align-items</code> aligne les enfants sur l'<strong>axe secondaire</strong> (vertical en mode row) : <code>center</code> les centre verticalement, <code>flex-start</code> en haut, <code>flex-end</code> en bas.</p><p><strong>Astuce vedette :</strong> <code>justify-content: center;</code> + <code>align-items: center;</code> centre parfaitement un élément au milieu de son conteneur, horizontalement et verticalement.</p><p>Enfin, <code>gap</code> ajoute un espace régulier <em>entre</em> les enfants : <code>gap: 16px;</code>.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Une barre de navigation espacée",
              "code": ".navbar {\n  display: flex;\n  justify-content: space-between; /* logo à gauche, liens à droite */\n  align-items: center;           /* tout aligné verticalement */\n  gap: 12px;                     /* un peu d'air entre les liens */\n  padding: 12px;\n}"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Centre les boîtes horizontalement : sur le conteneur flex, ajoute <code>justify-content: center</code>.</p>",
              "starterHtml": "<div class=\"barre\">\n  <div>A</div>\n  <div>B</div>\n</div>",
              "starterCss": ".barre {\n  display: flex;\n\n}",
              "expectedContains": [
                "justify-content",
                "center"
              ],
              "hints": [
                "justify-content agit sur l'axe horizontal en mode row.",
                "justify-content: center;"
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Ajoute un espace régulier entre les boîtes : <code>gap: 20px</code>.</p>",
              "starterHtml": "<div class=\"barre\">\n  <div>A</div>\n  <div>B</div>\n  <div>C</div>\n</div>",
              "starterCss": ".barre {\n  display: flex;\n\n}",
              "expectedContains": [
                "gap",
                "20px"
              ],
              "hints": [
                "La propriété qui espace les enfants flex est gap.",
                "gap: 20px;"
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Réalise une navbar : <code>display: flex</code>, <code>justify-content: space-between</code> et <code>align-items: center</code>.</p>",
              "starterHtml": "<div class=\"navbar\">\n  <div>Logo</div>\n  <div>Menu</div>\n</div>",
              "starterCss": ".navbar {\n\n}",
              "expectedContains": [
                "display",
                "flex",
                "justify-content",
                "space-between",
                "align-items",
                "center"
              ],
              "hints": [
                "Trois déclarations à écrire.",
                "space-between colle le premier à gauche et le dernier à droite.",
                "display: flex; justify-content: space-between; align-items: center;"
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Centre parfaitement la boîte au milieu du conteneur : <code>display: flex</code>, <code>justify-content: center</code> et <code>align-items: center</code>.</p>",
              "starterHtml": "<div class=\"centre\">\n  <div>Pile au milieu</div>\n</div>",
              "starterCss": ".centre {\n  height: 200px;\n\n}",
              "expectedContains": [
                "display",
                "flex",
                "justify-content",
                "center",
                "align-items",
                "center"
              ],
              "hints": [
                "Le duo justify-content: center + align-items: center centre dans les deux sens.",
                "display: flex; justify-content: center; align-items: center;"
              ]
            }
          ]
        },
        {
          "title": "Vers le responsive",
          "summary": "Laisser les éléments passer à la ligne et adapter la page à la taille de l'écran.",
          "estMinutes": 16,
          "steps": [
            {
              "kind": "prose",
              "title": "Pourquoi le responsive",
              "body": "<p>Une page est vue sur des écrans très différents : grand ordinateur, tablette, petit téléphone. Le <strong>responsive design</strong>, c'est faire en sorte que la mise en page <strong>s'adapte</strong> à la largeur disponible, au lieu de déborder ou d'être minuscule.</p><p>Flexbox aide déjà beaucoup, surtout avec une règle clé pour les petits écrans : le retour à la ligne.</p>"
            },
            {
              "kind": "prose",
              "title": "flex-wrap : passer à la ligne",
              "body": "<p>Par défaut, les enfants flex restent sur <strong>une seule ligne</strong>, quitte à se serrer. <code>flex-wrap: wrap;</code> les autorise à <strong>passer à la ligne</strong> quand il n'y a plus de place. C'est idéal pour une galerie de cartes qui se réorganise selon l'écran.</p>"
            },
            {
              "kind": "prose",
              "title": "Les media queries",
              "body": "<p>Pour appliquer des styles <strong>seulement</strong> sous une certaine largeur d'écran, on utilise une <strong>media query</strong> :</p><p><code>@media (max-width: 600px) { ... }</code> : les règles à l'intérieur ne s'appliquent que si l'écran fait <strong>600px de large ou moins</strong> (typiquement un téléphone). On y met par exemple le passage en colonne du menu.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Une galerie qui s'adapte",
              "code": ".galerie {\n  display: flex;\n  flex-wrap: wrap; /* les cartes passent à la ligne si besoin */\n  gap: 16px;\n}\n\n/* Sur petit écran, on empile en colonne */\n@media (max-width: 600px) {\n  .galerie {\n    flex-direction: column;\n  }\n}"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Autorise les cartes à passer à la ligne : ajoute <code>flex-wrap: wrap</code> au conteneur flex.</p>",
              "starterHtml": "<div class=\"galerie\">\n  <div>1</div>\n  <div>2</div>\n  <div>3</div>\n  <div>4</div>\n</div>",
              "starterCss": ".galerie {\n  display: flex;\n  gap: 12px;\n\n}",
              "expectedContains": [
                "flex-wrap",
                "wrap"
              ],
              "hints": [
                "La propriété qui autorise le retour à la ligne est flex-wrap.",
                "flex-wrap: wrap;"
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Crée une galerie complète : <code>display: flex</code>, <code>flex-wrap: wrap</code> et <code>gap: 16px</code>.</p>",
              "starterHtml": "<div class=\"galerie\">\n  <div>A</div>\n  <div>B</div>\n  <div>C</div>\n</div>",
              "starterCss": ".galerie {\n\n}",
              "expectedContains": [
                "display",
                "flex",
                "flex-wrap",
                "wrap",
                "gap",
                "16px"
              ],
              "hints": [
                "Active d'abord le flex, puis le wrap, puis le gap.",
                "display: flex; flex-wrap: wrap; gap: 16px;"
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Écris une <strong>media query</strong> pour les petits écrans : sous <code>600px</code>, le conteneur <code>.menu</code> doit passer en <code>flex-direction: column</code>. Complète la règle dans le <code>@media</code>.</p>",
              "starterHtml": "<div class=\"menu\">\n  <div>Accueil</div>\n  <div>Profil</div>\n  <div>Contact</div>\n</div>",
              "starterCss": ".menu {\n  display: flex;\n  gap: 12px;\n}\n\n@media (max-width: 600px) {\n  .menu {\n\n  }\n}",
              "expectedContains": [
                "@media",
                "max-width",
                "600px",
                "flex-direction",
                "column"
              ],
              "hints": [
                "À l'intérieur du @media, on remet un sélecteur .menu.",
                "Dans la media query : .menu { flex-direction: column; }"
              ]
            }
          ]
        }
      ]
    }
  ]
};

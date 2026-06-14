export const EXAM_CSS = {
  "chapters": [
    {
      "exercises": [
        {
          "variants": [
            {
              "prompt": "<p>Colore tous les titres <code>&lt;h2&gt;</code> en <strong>vert</strong> (<code>green</code>).</p>",
              "starterHtml": "<h2>Section verte</h2>",
              "starterCss": "h2 {\n\n}",
              "expectedContains": ["color", "green"]
            },
            {
              "prompt": "<p>Colore tous les liens <code>&lt;a&gt;</code> en <strong>violet</strong> (<code>purple</code>).</p>",
              "starterHtml": "<a href=\"#\">Un lien</a>",
              "starterCss": "a {\n\n}",
              "expectedContains": ["color", "purple"]
            },
            {
              "prompt": "<p>Colore les paragraphes <code>&lt;p&gt;</code> en <strong>marron</strong> (<code>brown</code>).</p>",
              "starterHtml": "<p>Texte marron.</p>",
              "starterCss": "p {\n\n}",
              "expectedContains": ["color", "brown"]
            },
            {
              "prompt": "<p>Colore les titres <code>&lt;h3&gt;</code> en <strong>gris</strong> (<code>gray</code>).</p>",
              "starterHtml": "<h3>Petit titre</h3>",
              "starterCss": "h3 {\n\n}",
              "expectedContains": ["color", "gray"]
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Le HTML contient un élément avec <code>class=\"erreur\"</code>. Écris une règle de <strong>classe</strong> qui le met en <code>red</code>.</p>",
              "starterHtml": "<p class=\"erreur\">Champ invalide</p>",
              "starterCss": "/* sélecteur de classe ici */\n",
              "expectedContains": [".erreur", "color", "red"]
            },
            {
              "prompt": "<p>Vise l'élément qui a <code>id=\"logo\"</code> et donne-lui la couleur <code>navy</code>.</p>",
              "starterHtml": "<div id=\"logo\">CodeCole</div>",
              "starterCss": "/* sélecteur d'identifiant ici */\n",
              "expectedContains": ["#logo", "color", "navy"]
            },
            {
              "prompt": "<p>Trois éléments partagent <code>class=\"tag\"</code>. Écris une seule règle de <strong>classe</strong> qui les met tous en <code>teal</code>.</p>",
              "starterHtml": "<span class=\"tag\">html</span>\n<span class=\"tag\">css</span>\n<span class=\"tag\">js</span>",
              "starterCss": "\n",
              "expectedContains": [".tag", "color", "teal"]
            },
            {
              "prompt": "<p>Vise l'élément <code>id=\"entete\"</code> et centre son texte avec <code>text-align: center</code>.</p>",
              "starterHtml": "<header id=\"entete\">Mon site</header>",
              "starterCss": "\n",
              "expectedContains": ["#entete", "text-align", "center"]
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Donne au paragraphe un <strong>fond vert clair</strong> (<code>lightgreen</code>).</p>",
              "starterHtml": "<p>Validé !</p>",
              "starterCss": "p {\n\n}",
              "expectedContains": ["background-color", "lightgreen"]
            },
            {
              "prompt": "<p>Fais un bandeau d'alerte : le <code>&lt;div&gt;</code> doit avoir un <strong>fond</strong> <code>crimson</code> et un <strong>texte</strong> <code>white</code>.</p>",
              "starterHtml": "<div class=\"alerte\">Erreur critique</div>",
              "starterCss": ".alerte {\n\n}",
              "expectedContains": ["background-color", "crimson", "color", "white"]
            },
            {
              "prompt": "<p>Utilise un code hexadécimal : donne à l'encadré un <strong>fond</strong> <code>#22aa55</code> et un <strong>texte</strong> <code>white</code>, centré.</p>",
              "starterHtml": "<div class=\"badge\">Nouveau</div>",
              "starterCss": ".badge {\n\n}",
              "expectedContains": ["background-color", "#22aa55", "color", "white", "text-align", "center"]
            },
            {
              "prompt": "<p>Donne au titre <code>id=\"hero\"</code> un <strong>fond</strong> <code>black</code> et un <strong>texte</strong> <code>gold</code>.</p>",
              "starterHtml": "<h1 id=\"hero\">Bienvenue</h1>",
              "starterCss": "#hero {\n\n}",
              "expectedContains": ["background-color", "black", "color", "gold"]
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
              "prompt": "<p>Donne au titre une <code>font-size</code> de <strong>48px</strong>.</p>",
              "starterHtml": "<h1>Énorme</h1>",
              "starterCss": "h1 {\n\n}",
              "expectedContains": ["font-size", "48px"]
            },
            {
              "prompt": "<p>Réduis le paragraphe à une <code>font-size</code> de <strong>14px</strong>.</p>",
              "starterHtml": "<p>Petit texte secondaire.</p>",
              "starterCss": "p {\n\n}",
              "expectedContains": ["font-size", "14px"]
            },
            {
              "prompt": "<p>Mets le titre <code>&lt;h2&gt;</code> en <strong>gras</strong> avec <code>font-weight</code>.</p>",
              "starterHtml": "<h2>Important</h2>",
              "starterCss": "h2 {\n\n}",
              "expectedContains": ["font-weight", "bold"]
            },
            {
              "prompt": "<p>Le titre doit faire <strong>36px</strong> et être en <strong>gras</strong>.</p>",
              "starterHtml": "<h1>Grand titre</h1>",
              "starterCss": "h1 {\n\n}",
              "expectedContains": ["font-size", "36px", "font-weight", "bold"]
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Donne au paragraphe la police <code>Verdana</code> avec la solution de secours <code>sans-serif</code>.</p>",
              "starterHtml": "<p>Texte en Verdana</p>",
              "starterCss": "p {\n\n}",
              "expectedContains": ["font-family", "verdana", "sans-serif"]
            },
            {
              "prompt": "<p>Aligne le titre à <strong>gauche</strong> (au cas où il aurait hérité d'un autre alignement).</p>",
              "starterHtml": "<h1>À gauche</h1>",
              "starterCss": "h1 {\n\n}",
              "expectedContains": ["text-align", "left"]
            },
            {
              "prompt": "<p>Justifie le texte du paragraphe avec <code>text-align: justify</code>.</p>",
              "starterHtml": "<p>Un paragraphe assez long pour que la justification se voie sur plusieurs lignes.</p>",
              "starterCss": "p {\n\n}",
              "expectedContains": ["text-align", "justify"]
            },
            {
              "prompt": "<p>Le titre doit être en police <code>Times New Roman, serif</code> <strong>et</strong> aligné à <strong>droite</strong>.</p>",
              "starterHtml": "<h1>Classique</h1>",
              "starterCss": "h1 {\n\n}",
              "expectedContains": ["font-family", "times new roman", "serif", "text-align", "right"]
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Mets le titre <strong>en italique</strong> grâce à <code>font-style</code>.</p>",
              "starterHtml": "<h2>Citation</h2>",
              "starterCss": "h2 {\n\n}",
              "expectedContains": ["font-style", "italic"]
            },
            {
              "prompt": "<p>Mets le titre <strong>en minuscules</strong> avec <code>text-transform</code>.</p>",
              "starterHtml": "<h1>MON TITRE</h1>",
              "starterCss": "h1 {\n\n}",
              "expectedContains": ["text-transform", "lowercase"]
            },
            {
              "prompt": "<p>Enlève le soulignement du lien (<code>text-decoration: none</code>) et donne-lui la couleur <code>royalblue</code>.</p>",
              "starterHtml": "<a href=\"#\">En savoir plus</a>",
              "starterCss": "a {\n\n}",
              "expectedContains": ["text-decoration", "none", "color", "royalblue"]
            },
            {
              "prompt": "<p>Aère le paragraphe : interligne <code>line-height</code> de <strong>2</strong> et un <code>letter-spacing</code> de <strong>1px</strong>.</p>",
              "starterHtml": "<p>Texte à aérer un maximum pour la lecture confortable.</p>",
              "starterCss": "p {\n\n}",
              "expectedContains": ["line-height", "2", "letter-spacing", "1px"]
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
              "prompt": "<p>Donne à la boîte un <strong>padding</strong> de <code>24px</code>.</p>",
              "starterHtml": "<div class=\"boite\">Du contenu</div>",
              "starterCss": ".boite {\n  background-color: lightyellow;\n\n}",
              "expectedContains": ["padding", "24px"]
            },
            {
              "prompt": "<p>Éloigne la boîte des autres avec un <strong>margin</strong> de <code>40px</code>.</p>",
              "starterHtml": "<div class=\"boite\">Espacée</div>",
              "starterCss": ".boite {\n\n}",
              "expectedContains": ["margin", "40px"]
            },
            {
              "prompt": "<p>Crée une carte : <strong>padding</strong> de <code>12px</code> <strong>et</strong> <strong>margin</strong> de <code>32px</code>.</p>",
              "starterHtml": "<div class=\"carte\">Carte produit</div>",
              "starterCss": ".carte {\n\n}",
              "expectedContains": ["padding", "12px", "margin", "32px"]
            },
            {
              "prompt": "<p>La boîte doit avoir un <strong>padding</strong> de <code>8px</code> et un <strong>fond</strong> <code>lavender</code>.</p>",
              "starterHtml": "<div class=\"boite\">Encart</div>",
              "starterCss": ".boite {\n\n}",
              "expectedContains": ["padding", "8px", "background-color", "lavender"]
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Ajoute à la boîte une bordure : <code>border</code> de <code>3px solid red</code>.</p>",
              "starterHtml": "<div class=\"boite\">Encadrée</div>",
              "starterCss": ".boite {\n  padding: 10px;\n\n}",
              "expectedContains": ["border", "3px", "solid", "red"]
            },
            {
              "prompt": "<p>Mets une bordure en <strong>pointillés</strong> : <code>border</code> de <code>2px dotted gray</code>.</p>",
              "starterHtml": "<div class=\"boite\">Pointillés</div>",
              "starterCss": ".boite {\n  padding: 10px;\n\n}",
              "expectedContains": ["border", "2px", "dotted", "gray"]
            },
            {
              "prompt": "<p>Arrondis les coins de la boîte avec un <code>border-radius</code> de <code>20px</code>.</p>",
              "starterHtml": "<div class=\"boite\">Coins doux</div>",
              "starterCss": ".boite {\n  border: 2px solid black;\n  padding: 12px;\n\n}",
              "expectedContains": ["border-radius", "20px"]
            },
            {
              "prompt": "<p>Fabrique un bouton : bordure <code>1px solid navy</code>, coins <code>border-radius: 4px</code>, et <code>padding: 6px 12px</code>.</p>",
              "starterHtml": "<button class=\"btn\">Envoyer</button>",
              "starterCss": ".btn {\n\n}",
              "expectedContains": ["border", "1px", "solid", "navy", "border-radius", "4px", "padding", "6px 12px"]
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Donne à la boîte une <strong>largeur</strong> de <code>250px</code>.</p>",
              "starterHtml": "<div class=\"boite\">Étroite</div>",
              "starterCss": ".boite {\n  background-color: khaki;\n\n}",
              "expectedContains": ["width", "250px"]
            },
            {
              "prompt": "<p>La boîte doit prendre <strong>75%</strong> de la largeur disponible : <code>width: 75%</code>.</p>",
              "starterHtml": "<div class=\"boite\">Trois quarts</div>",
              "starterCss": ".boite {\n  background-color: lightgreen;\n\n}",
              "expectedContains": ["width", "75%"]
            },
            {
              "prompt": "<p>Donne à la boîte une <strong>hauteur</strong> de <code>150px</code> et une <strong>largeur</strong> de <code>150px</code> (un carré).</p>",
              "starterHtml": "<div class=\"boite\">Carré</div>",
              "starterCss": ".boite {\n  background-color: salmon;\n\n}",
              "expectedContains": ["width", "150px", "height", "150px"]
            },
            {
              "prompt": "<p>Centre la boîte horizontalement : donne-lui <code>width: 400px</code> puis <code>margin: 0 auto</code>.</p>",
              "starterHtml": "<div class=\"boite\">Au centre</div>",
              "starterCss": ".boite {\n  background-color: lightcoral;\n\n}",
              "expectedContains": ["width", "400px", "margin", "0 auto"]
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
              "prompt": "<p>Place les boîtes <strong>côte à côte</strong> : ajoute <code>display: flex</code> au conteneur.</p>",
              "starterHtml": "<div class=\"ligne\">\n  <div>1</div>\n  <div>2</div>\n  <div>3</div>\n</div>",
              "starterCss": ".ligne {\n\n}",
              "expectedContains": ["display", "flex"]
            },
            {
              "prompt": "<p>Empile les éléments <strong>en colonne</strong> : active le flex puis mets <code>flex-direction: column</code>.</p>",
              "starterHtml": "<div class=\"pile\">\n  <div>Haut</div>\n  <div>Milieu</div>\n  <div>Bas</div>\n</div>",
              "starterCss": ".pile {\n\n}",
              "expectedContains": ["display", "flex", "flex-direction", "column"]
            },
            {
              "prompt": "<p>Active le mode flex sur la barre <code>&lt;nav&gt;</code> pour aligner ses liens.</p>",
              "starterHtml": "<nav class=\"menu\">\n  <a href=\"#\">Accueil</a>\n  <a href=\"#\">Blog</a>\n</nav>",
              "starterCss": ".menu {\n\n}",
              "expectedContains": ["display", "flex"]
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Groupe les boîtes <strong>à droite</strong> : sur le conteneur flex, ajoute <code>justify-content: flex-end</code>.</p>",
              "starterHtml": "<div class=\"barre\">\n  <div>A</div>\n  <div>B</div>\n</div>",
              "starterCss": ".barre {\n  display: flex;\n\n}",
              "expectedContains": ["justify-content", "flex-end"]
            },
            {
              "prompt": "<p>Ajoute un espace régulier entre les boîtes : <code>gap: 30px</code>.</p>",
              "starterHtml": "<div class=\"barre\">\n  <div>A</div>\n  <div>B</div>\n  <div>C</div>\n</div>",
              "starterCss": ".barre {\n  display: flex;\n\n}",
              "expectedContains": ["gap", "30px"]
            },
            {
              "prompt": "<p>Répartis les boîtes avec un espace égal entre elles : <code>justify-content: space-between</code>.</p>",
              "starterHtml": "<div class=\"barre\">\n  <div>Logo</div>\n  <div>Liens</div>\n  <div>Profil</div>\n</div>",
              "starterCss": ".barre {\n  display: flex;\n\n}",
              "expectedContains": ["justify-content", "space-between"]
            },
            {
              "prompt": "<p>Centre parfaitement la boîte au milieu du conteneur : <code>display: flex</code>, <code>justify-content: center</code> et <code>align-items: center</code>.</p>",
              "starterHtml": "<div class=\"centre\">\n  <div>Au milieu</div>\n</div>",
              "starterCss": ".centre {\n  height: 250px;\n\n}",
              "expectedContains": ["display", "flex", "justify-content", "center", "align-items", "center"]
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Autorise les cartes à passer à la ligne : ajoute <code>flex-wrap: wrap</code> au conteneur flex.</p>",
              "starterHtml": "<div class=\"galerie\">\n  <div>1</div>\n  <div>2</div>\n  <div>3</div>\n  <div>4</div>\n</div>",
              "starterCss": ".galerie {\n  display: flex;\n  gap: 10px;\n\n}",
              "expectedContains": ["flex-wrap", "wrap"]
            },
            {
              "prompt": "<p>Crée une galerie complète : <code>display: flex</code>, <code>flex-wrap: wrap</code> et <code>gap: 24px</code>.</p>",
              "starterHtml": "<div class=\"galerie\">\n  <div>A</div>\n  <div>B</div>\n  <div>C</div>\n</div>",
              "starterCss": ".galerie {\n\n}",
              "expectedContains": ["display", "flex", "flex-wrap", "wrap", "gap", "24px"]
            },
            {
              "prompt": "<p>Écris une <strong>media query</strong> pour les petits écrans : sous <code>480px</code>, le conteneur <code>.cartes</code> doit passer en <code>flex-direction: column</code>. Complète la règle dans le <code>@media</code>.</p>",
              "starterHtml": "<div class=\"cartes\">\n  <div>Carte 1</div>\n  <div>Carte 2</div>\n  <div>Carte 3</div>\n</div>",
              "starterCss": ".cartes {\n  display: flex;\n  gap: 16px;\n}\n\n@media (max-width: 480px) {\n  .cartes {\n\n  }\n}",
              "expectedContains": ["@media", "max-width", "480px", "flex-direction", "column"]
            },
            {
              "prompt": "<p>Écris une <strong>media query</strong> : sur les écrans larges, à partir de <code>768px</code>, le conteneur <code>.contenu</code> doit passer en <code>flex-direction: row</code>. Complète la règle dans le <code>@media</code>.</p>",
              "starterHtml": "<div class=\"contenu\">\n  <div>Barre latérale</div>\n  <div>Article</div>\n</div>",
              "starterCss": ".contenu {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n\n@media (min-width: 768px) {\n  .contenu {\n\n  }\n}",
              "expectedContains": ["@media", "min-width", "768px", "flex-direction", "row"]
            }
          ]
        }
      ]
    }
  ]
};

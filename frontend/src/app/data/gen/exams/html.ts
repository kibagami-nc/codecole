export const EXAM_HTML = {
  "chapters": [
    {
      "exercises": [
        {
          "variants": [
            {
              "prompt": "<p>Écris un paragraphe contenant le texte <code>Bonjour</code>. Utilise une balise <code>&lt;p&gt;</code> ouvrante et fermante.</p>",
              "starterHtml": "",
              "expectedContains": ["<p>", "bonjour", "</p>"]
            },
            {
              "prompt": "<p>Écris un paragraphe contenant le texte <code>Bienvenue</code>. Utilise une balise <code>&lt;p&gt;</code> ouvrante et fermante.</p>",
              "starterHtml": "",
              "expectedContains": ["<p>", "bienvenue", "</p>"]
            },
            {
              "prompt": "<p>Écris un paragraphe contenant le texte <code>Coucou</code>. Utilise une balise <code>&lt;p&gt;</code> ouvrante et fermante.</p>",
              "starterHtml": "",
              "expectedContains": ["<p>", "coucou", "</p>"]
            },
            {
              "prompt": "<p>Écris un paragraphe contenant le texte <code>Hello</code>. Utilise une balise <code>&lt;p&gt;</code> ouvrante et fermante.</p>",
              "starterHtml": "",
              "expectedContains": ["<p>", "hello", "</p>"]
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Crée trois paragraphes l'un après l'autre contenant respectivement <code>Lundi</code>, <code>Mardi</code> et <code>Mercredi</code>.</p>",
              "starterHtml": "<p>Lundi</p>\n",
              "expectedContains": ["<p>", "lundi", "</p>", "mardi", "mercredi"]
            },
            {
              "prompt": "<p>Crée trois paragraphes l'un après l'autre contenant respectivement <code>Rouge</code>, <code>Vert</code> et <code>Bleu</code>.</p>",
              "starterHtml": "<p>Rouge</p>\n",
              "expectedContains": ["<p>", "rouge", "</p>", "vert", "bleu"]
            },
            {
              "prompt": "<p>Crée trois paragraphes l'un après l'autre contenant respectivement <code>Nord</code>, <code>Sud</code> et <code>Est</code>.</p>",
              "starterHtml": "<p>Nord</p>\n",
              "expectedContains": ["<p>", "nord", "</p>", "sud", "est"]
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Crée un titre principal de niveau 1 (<code>&lt;h1&gt;</code>) contenant le texte <code>Ma boutique</code>.</p>",
              "starterHtml": "",
              "expectedContains": ["<h1>", "ma boutique", "</h1>"]
            },
            {
              "prompt": "<p>Crée un titre principal de niveau 1 (<code>&lt;h1&gt;</code>) contenant le texte <code>Mon journal</code>.</p>",
              "starterHtml": "",
              "expectedContains": ["<h1>", "mon journal", "</h1>"]
            },
            {
              "prompt": "<p>Crée un titre principal de niveau 1 (<code>&lt;h1&gt;</code>) contenant le texte <code>Accueil</code>.</p>",
              "starterHtml": "",
              "expectedContains": ["<h1>", "accueil", "</h1>"]
            },
            {
              "prompt": "<p>Crée un titre principal de niveau 1 (<code>&lt;h1&gt;</code>) contenant le texte <code>Portfolio</code>.</p>",
              "starterHtml": "",
              "expectedContains": ["<h1>", "portfolio", "</h1>"]
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Construis un plan : un titre <code>&lt;h1&gt;</code> <code>Voyage</code>, un sous-titre <code>&lt;h2&gt;</code> <code>Italie</code>, puis un paragraphe <code>&lt;p&gt;</code> <code>Mon carnet de route.</code></p>",
              "starterHtml": "<h1>Voyage</h1>\n",
              "expectedContains": ["<h1>", "voyage", "</h1>", "<h2>", "italie", "</h2>", "<p>", "carnet", "</p>"]
            },
            {
              "prompt": "<p>Construis un plan : un titre <code>&lt;h1&gt;</code> <code>Sport</code>, un sous-titre <code>&lt;h2&gt;</code> <code>Football</code>, puis un paragraphe <code>&lt;p&gt;</code> <code>Les règles du jeu.</code></p>",
              "starterHtml": "<h1>Sport</h1>\n",
              "expectedContains": ["<h1>", "sport", "</h1>", "<h2>", "football", "</h2>", "<p>", "règles", "</p>"]
            },
            {
              "prompt": "<p>Construis un plan : un titre <code>&lt;h1&gt;</code> <code>Musique</code>, un sous-titre <code>&lt;h2&gt;</code> <code>Le piano</code>, puis un paragraphe <code>&lt;p&gt;</code> <code>Apprendre les notes.</code></p>",
              "starterHtml": "<h1>Musique</h1>\n",
              "expectedContains": ["<h1>", "musique", "</h1>", "<h2>", "le piano", "</h2>", "<p>", "notes", "</p>"]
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
              "prompt": "<p>Dans un paragraphe, mets le mot <code>essentiel</code> en gras avec <code>&lt;strong&gt;</code>. Le paragraphe doit contenir : <code>C'est essentiel</code>.</p>",
              "starterHtml": "<p>C'est essentiel</p>\n",
              "expectedContains": ["<p>", "<strong>", "essentiel", "</strong>", "</p>"]
            },
            {
              "prompt": "<p>Dans un paragraphe, mets le mot <code>urgent</code> en gras avec <code>&lt;strong&gt;</code>. Le paragraphe doit contenir : <code>Message urgent</code>.</p>",
              "starterHtml": "<p>Message urgent</p>\n",
              "expectedContains": ["<p>", "<strong>", "urgent", "</strong>", "</p>"]
            },
            {
              "prompt": "<p>Dans un paragraphe, mets le mot <code>gratuit</code> en gras avec <code>&lt;strong&gt;</code>. Le paragraphe doit contenir : <code>Accès gratuit</code>.</p>",
              "starterHtml": "<p>Accès gratuit</p>\n",
              "expectedContains": ["<p>", "<strong>", "gratuit", "</strong>", "</p>"]
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Crée un paragraphe avec un mot en gras et un mot en italique : <code>Le code est amusant</code> où <code>code</code> est en gras (<code>&lt;strong&gt;</code>) et <code>amusant</code> est en italique (<code>&lt;em&gt;</code>).</p>",
              "starterHtml": "<p>Le code est amusant</p>\n",
              "expectedContains": ["<p>", "<strong>", "code", "</strong>", "<em>", "amusant", "</em>", "</p>"]
            },
            {
              "prompt": "<p>Crée un paragraphe avec un mot en gras et un mot en italique : <code>La lecture est passionnante</code> où <code>lecture</code> est en gras (<code>&lt;strong&gt;</code>) et <code>passionnante</code> est en italique (<code>&lt;em&gt;</code>).</p>",
              "starterHtml": "<p>La lecture est passionnante</p>\n",
              "expectedContains": ["<p>", "<strong>", "lecture", "</strong>", "<em>", "passionnante", "</em>", "</p>"]
            },
            {
              "prompt": "<p>Crée un paragraphe avec un mot en gras et un mot en italique : <code>Le voyage est inoubliable</code> où <code>voyage</code> est en gras (<code>&lt;strong&gt;</code>) et <code>inoubliable</code> est en italique (<code>&lt;em&gt;</code>).</p>",
              "starterHtml": "<p>Le voyage est inoubliable</p>\n",
              "expectedContains": ["<p>", "<strong>", "voyage", "</strong>", "<em>", "inoubliable", "</em>", "</p>"]
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Crée un lien vers <code>https://github.com</code> dont le texte cliquable est <code>Voir le code</code>.</p>",
              "starterHtml": "",
              "expectedContains": ["<a", "href=", "https://github.com", "voir le code", "</a>"]
            },
            {
              "prompt": "<p>Crée un lien vers <code>https://youtube.com</code> dont le texte cliquable est <code>Regarder la vidéo</code>.</p>",
              "starterHtml": "",
              "expectedContains": ["<a", "href=", "https://youtube.com", "regarder la vidéo", "</a>"]
            },
            {
              "prompt": "<p>Crée un lien vers <code>https://wikipedia.org</code> dont le texte cliquable est <code>En savoir plus</code>.</p>",
              "starterHtml": "",
              "expectedContains": ["<a", "href=", "https://wikipedia.org", "en savoir plus", "</a>"]
            },
            {
              "prompt": "<p>Crée un lien vers <code>https://mozilla.org</code> dont le texte cliquable est <code>Documentation</code>.</p>",
              "starterHtml": "",
              "expectedContains": ["<a", "href=", "https://mozilla.org", "documentation", "</a>"]
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Écris un paragraphe contenant un lien : <code>Mon réseau préféré est LinkedIn</code> où le mot <code>LinkedIn</code> est un lien vers <code>https://linkedin.com</code>.</p>",
              "starterHtml": "<p>Mon réseau préféré est LinkedIn</p>\n",
              "expectedContains": ["<p>", "<a", "href=", "https://linkedin.com", "linkedin", "</a>", "</p>"]
            },
            {
              "prompt": "<p>Écris un paragraphe contenant un lien : <code>Mon encyclopédie préférée est Wikipédia</code> où le mot <code>Wikipédia</code> est un lien vers <code>https://wikipedia.org</code>.</p>",
              "starterHtml": "<p>Mon encyclopédie préférée est Wikipédia</p>\n",
              "expectedContains": ["<p>", "<a", "href=", "https://wikipedia.org", "wikipédia", "</a>", "</p>"]
            },
            {
              "prompt": "<p>Écris un paragraphe contenant un lien : <code>Ma plateforme préférée est Twitch</code> où le mot <code>Twitch</code> est un lien vers <code>https://twitch.tv</code>.</p>",
              "starterHtml": "<p>Ma plateforme préférée est Twitch</p>\n",
              "expectedContains": ["<p>", "<a", "href=", "https://twitch.tv", "twitch", "</a>", "</p>"]
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Affiche une image dont la source (<code>src</code>) est <code>logo.png</code> et le texte alternatif (<code>alt</code>) est <code>Le logo</code>.</p>",
              "starterHtml": "",
              "expectedContains": ["<img", "src=", "logo.png", "alt=", "le logo"]
            },
            {
              "prompt": "<p>Affiche une image dont la source (<code>src</code>) est <code>chien.jpg</code> et le texte alternatif (<code>alt</code>) est <code>Un chien</code>.</p>",
              "starterHtml": "",
              "expectedContains": ["<img", "src=", "chien.jpg", "alt=", "un chien"]
            },
            {
              "prompt": "<p>Affiche une image dont la source (<code>src</code>) est <code>avatar.gif</code> et le texte alternatif (<code>alt</code>) est <code>Mon avatar</code>.</p>",
              "starterHtml": "",
              "expectedContains": ["<img", "src=", "avatar.gif", "alt=", "mon avatar"]
            },
            {
              "prompt": "<p>Affiche une image dont la source (<code>src</code>) est <code>banniere.webp</code> et le texte alternatif (<code>alt</code>) est <code>Une bannière</code>.</p>",
              "starterHtml": "",
              "expectedContains": ["<img", "src=", "banniere.webp", "alt=", "une bannière"]
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Crée un titre <code>&lt;h2&gt;</code> <code>Mes animaux</code> suivi d'une image de source <code>chat.jpg</code> avec un alt <code>Un chat tigré</code>.</p>",
              "starterHtml": "<h2>Mes animaux</h2>\n",
              "expectedContains": ["<h2>", "mes animaux", "</h2>", "<img", "src=", "chat.jpg", "alt=", "un chat tigré"]
            },
            {
              "prompt": "<p>Crée un titre <code>&lt;h2&gt;</code> <code>Mes voyages</code> suivi d'une image de source <code>plage.jpg</code> avec un alt <code>Une plage de sable</code>.</p>",
              "starterHtml": "<h2>Mes voyages</h2>\n",
              "expectedContains": ["<h2>", "mes voyages", "</h2>", "<img", "src=", "plage.jpg", "alt=", "une plage de sable"]
            },
            {
              "prompt": "<p>Crée un titre <code>&lt;h2&gt;</code> <code>Mes plats</code> suivi d'une image de source <code>pizza.png</code> avec un alt <code>Une pizza chaude</code>.</p>",
              "starterHtml": "<h2>Mes plats</h2>\n",
              "expectedContains": ["<h2>", "mes plats", "</h2>", "<img", "src=", "pizza.png", "alt=", "une pizza chaude"]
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
              "prompt": "<p>Crée une liste à puces (<code>&lt;ul&gt;</code>) contenant deux éléments : <code>Café</code> et <code>Thé</code>.</p>",
              "starterHtml": "",
              "expectedContains": ["<ul>", "<li>", "café", "</li>", "thé", "</ul>"]
            },
            {
              "prompt": "<p>Crée une liste à puces (<code>&lt;ul&gt;</code>) contenant deux éléments : <code>Été</code> et <code>Hiver</code>.</p>",
              "starterHtml": "",
              "expectedContains": ["<ul>", "<li>", "été", "</li>", "hiver", "</ul>"]
            },
            {
              "prompt": "<p>Crée une liste à puces (<code>&lt;ul&gt;</code>) contenant deux éléments : <code>Guitare</code> et <code>Batterie</code>.</p>",
              "starterHtml": "",
              "expectedContains": ["<ul>", "<li>", "guitare", "</li>", "batterie", "</ul>"]
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Crée une liste numérotée (<code>&lt;ol&gt;</code>) avec trois étapes : <code>Mélanger</code>, <code>Verser</code>, <code>Déguster</code>.</p>",
              "starterHtml": "<ol>\n  \n</ol>\n",
              "expectedContains": ["<ol>", "<li>", "mélanger", "</li>", "verser", "déguster", "</ol>"]
            },
            {
              "prompt": "<p>Crée une liste numérotée (<code>&lt;ol&gt;</code>) avec trois étapes : <code>Allumer</code>, <code>Configurer</code>, <code>Lancer</code>.</p>",
              "starterHtml": "<ol>\n  \n</ol>\n",
              "expectedContains": ["<ol>", "<li>", "allumer", "</li>", "configurer", "lancer", "</ol>"]
            },
            {
              "prompt": "<p>Crée une liste numérotée (<code>&lt;ol&gt;</code>) avec trois étapes : <code>Inscrire</code>, <code>Payer</code>, <code>Confirmer</code>.</p>",
              "starterHtml": "<ol>\n  \n</ol>\n",
              "expectedContains": ["<ol>", "<li>", "inscrire", "</li>", "payer", "confirmer", "</ol>"]
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Crée un titre <code>&lt;h2&gt;</code> <code>Mes outils</code> suivi d'une liste à puces de trois éléments : <code>Marteau</code>, <code>Tournevis</code>, <code>Pince</code>.</p>",
              "starterHtml": "<h2>Mes outils</h2>\n",
              "expectedContains": ["<h2>", "mes outils", "</h2>", "<ul>", "<li>", "marteau", "tournevis", "pince", "</ul>"]
            },
            {
              "prompt": "<p>Crée un titre <code>&lt;h2&gt;</code> <code>Mes matières</code> suivi d'une liste à puces de trois éléments : <code>Maths</code>, <code>Histoire</code>, <code>Anglais</code>.</p>",
              "starterHtml": "<h2>Mes matières</h2>\n",
              "expectedContains": ["<h2>", "mes matières", "</h2>", "<ul>", "<li>", "maths", "histoire", "anglais", "</ul>"]
            },
            {
              "prompt": "<p>Crée un titre <code>&lt;h2&gt;</code> <code>Mes fruits</code> suivi d'une liste à puces de trois éléments : <code>Fraise</code>, <code>Cerise</code>, <code>Raisin</code>.</p>",
              "starterHtml": "<h2>Mes fruits</h2>\n",
              "expectedContains": ["<h2>", "mes fruits", "</h2>", "<ul>", "<li>", "fraise", "cerise", "raisin", "</ul>"]
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Crée un tableau d'une seule ligne avec deux cellules : <code>Ville</code> et <code>Pays</code>.</p>",
              "starterHtml": "<table>\n  \n</table>\n",
              "expectedContains": ["<table>", "<tr>", "<td>", "ville", "</td>", "pays", "</tr>", "</table>"]
            },
            {
              "prompt": "<p>Crée un tableau d'une seule ligne avec deux cellules : <code>Produit</code> et <code>Prix</code>.</p>",
              "starterHtml": "<table>\n  \n</table>\n",
              "expectedContains": ["<table>", "<tr>", "<td>", "produit", "</td>", "prix", "</tr>", "</table>"]
            },
            {
              "prompt": "<p>Crée un tableau d'une seule ligne avec deux cellules : <code>Jour</code> et <code>Météo</code>.</p>",
              "starterHtml": "<table>\n  \n</table>\n",
              "expectedContains": ["<table>", "<tr>", "<td>", "jour", "</td>", "météo", "</tr>", "</table>"]
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Crée un tableau de deux lignes. Ligne 1 : <code>Paris</code> et <code>France</code>. Ligne 2 : <code>Rome</code> et <code>Italie</code>.</p>",
              "starterHtml": "<table>\n  <tr>\n    <td>Paris</td>\n    <td>France</td>\n  </tr>\n  \n</table>\n",
              "expectedContains": ["<table>", "<tr>", "<td>", "paris", "france", "</tr>", "rome", "italie", "</table>"]
            },
            {
              "prompt": "<p>Crée un tableau de deux lignes. Ligne 1 : <code>Pomme</code> et <code>2 €</code>. Ligne 2 : <code>Poire</code> et <code>3 €</code>.</p>",
              "starterHtml": "<table>\n  <tr>\n    <td>Pomme</td>\n    <td>2 €</td>\n  </tr>\n  \n</table>\n",
              "expectedContains": ["<table>", "<tr>", "<td>", "pomme", "poire", "</tr>", "3 €", "</table>"]
            },
            {
              "prompt": "<p>Crée un tableau de deux lignes. Ligne 1 : <code>Lundi</code> et <code>Soleil</code>. Ligne 2 : <code>Mardi</code> et <code>Pluie</code>.</p>",
              "starterHtml": "<table>\n  <tr>\n    <td>Lundi</td>\n    <td>Soleil</td>\n  </tr>\n  \n</table>\n",
              "expectedContains": ["<table>", "<tr>", "<td>", "lundi", "soleil", "</tr>", "mardi", "pluie", "</table>"]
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
              "prompt": "<p>Crée un champ de saisie de nombre : une balise <code>&lt;input&gt;</code> avec <code>type=\"number\"</code>.</p>",
              "starterHtml": "",
              "expectedContains": ["<input", "type=", "number"]
            },
            {
              "prompt": "<p>Crée un champ de saisie de texte : une balise <code>&lt;input&gt;</code> avec <code>type=\"text\"</code>.</p>",
              "starterHtml": "",
              "expectedContains": ["<input", "type=", "text"]
            },
            {
              "prompt": "<p>Crée un champ de saisie d'email : une balise <code>&lt;input&gt;</code> avec <code>type=\"email\"</code>.</p>",
              "starterHtml": "",
              "expectedContains": ["<input", "type=", "email"]
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Crée un bouton portant le texte <code>Connexion</code>.</p>",
              "starterHtml": "",
              "expectedContains": ["<button>", "connexion", "</button>"]
            },
            {
              "prompt": "<p>Crée un bouton portant le texte <code>S'inscrire</code>.</p>",
              "starterHtml": "",
              "expectedContains": ["<button>", "s'inscrire", "</button>"]
            },
            {
              "prompt": "<p>Crée un bouton portant le texte <code>Rechercher</code>.</p>",
              "starterHtml": "",
              "expectedContains": ["<button>", "rechercher", "</button>"]
            },
            {
              "prompt": "<p>Crée un bouton portant le texte <code>Annuler</code>.</p>",
              "starterHtml": "",
              "expectedContains": ["<button>", "annuler", "</button>"]
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Crée une étiquette <code>&lt;label&gt;</code> avec le texte <code>Téléphone</code> suivie d'un champ <code>&lt;input&gt;</code> de <code>type=\"number\"</code>.</p>",
              "starterHtml": "",
              "expectedContains": ["<label>", "téléphone", "</label>", "<input", "type=", "number"]
            },
            {
              "prompt": "<p>Crée une étiquette <code>&lt;label&gt;</code> avec le texte <code>Pseudo</code> suivie d'un champ <code>&lt;input&gt;</code> de <code>type=\"text\"</code>.</p>",
              "starterHtml": "",
              "expectedContains": ["<label>", "pseudo", "</label>", "<input", "type=", "text"]
            },
            {
              "prompt": "<p>Crée une étiquette <code>&lt;label&gt;</code> avec le texte <code>Adresse email</code> suivie d'un champ <code>&lt;input&gt;</code> de <code>type=\"email\"</code>.</p>",
              "starterHtml": "",
              "expectedContains": ["<label>", "adresse email", "</label>", "<input", "type=", "email"]
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Crée un formulaire complet : une balise <code>&lt;form&gt;</code> contenant un champ <code>&lt;input&gt;</code> de <code>type=\"email\"</code> avec un <code>placeholder=\"Email\"</code> et un <code>&lt;button&gt;</code> avec le texte <code>Envoyer</code>.</p>",
              "starterHtml": "<form>\n  \n</form>\n",
              "expectedContains": ["<form>", "<input", "type=", "email", "placeholder=", "email", "<button>", "envoyer", "</button>", "</form>"]
            },
            {
              "prompt": "<p>Crée un formulaire complet : une balise <code>&lt;form&gt;</code> contenant un champ <code>&lt;input&gt;</code> de <code>type=\"text\"</code> avec un <code>placeholder=\"Pseudo\"</code> et un <code>&lt;button&gt;</code> avec le texte <code>Valider</code>.</p>",
              "starterHtml": "<form>\n  \n</form>\n",
              "expectedContains": ["<form>", "<input", "type=", "text", "placeholder=", "pseudo", "<button>", "valider", "</button>", "</form>"]
            },
            {
              "prompt": "<p>Crée un formulaire complet : une balise <code>&lt;form&gt;</code> contenant un champ <code>&lt;input&gt;</code> de <code>type=\"password\"</code> avec un <code>placeholder=\"Mot de passe\"</code> et un <code>&lt;button&gt;</code> avec le texte <code>Connexion</code>.</p>",
              "starterHtml": "<form>\n  \n</form>\n",
              "expectedContains": ["<form>", "<input", "type=", "password", "placeholder=", "mot de passe", "<button>", "connexion", "</button>", "</form>"]
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Crée un en-tête de page : une balise <code>&lt;header&gt;</code> contenant un titre <code>&lt;h1&gt;</code> avec le texte <code>Ma boutique</code>.</p>",
              "starterHtml": "",
              "expectedContains": ["<header>", "<h1>", "ma boutique", "</h1>", "</header>"]
            },
            {
              "prompt": "<p>Crée un en-tête de page : une balise <code>&lt;header&gt;</code> contenant un titre <code>&lt;h1&gt;</code> avec le texte <code>Mon blog</code>.</p>",
              "starterHtml": "",
              "expectedContains": ["<header>", "<h1>", "mon blog", "</h1>", "</header>"]
            },
            {
              "prompt": "<p>Crée un en-tête de page : une balise <code>&lt;header&gt;</code> contenant un titre <code>&lt;h1&gt;</code> avec le texte <code>Association</code>.</p>",
              "starterHtml": "",
              "expectedContains": ["<header>", "<h1>", "association", "</h1>", "</header>"]
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Construis une page structurée : un <code>&lt;header&gt;</code> avec un <code>&lt;h1&gt;</code> <code>Recettes</code>, puis un <code>&lt;main&gt;</code> contenant une <code>&lt;section&gt;</code> avec un paragraphe <code>&lt;p&gt;</code> <code>Découvrez mes plats.</code></p>",
              "starterHtml": "<header>\n  <h1>Recettes</h1>\n</header>\n",
              "expectedContains": ["<header>", "<h1>", "recettes", "</h1>", "</header>", "<main>", "<section>", "<p>", "découvrez", "</p>", "</section>", "</main>"]
            },
            {
              "prompt": "<p>Construis une page structurée : un <code>&lt;header&gt;</code> avec un <code>&lt;h1&gt;</code> <code>Club photo</code>, puis un <code>&lt;main&gt;</code> contenant une <code>&lt;section&gt;</code> avec un paragraphe <code>&lt;p&gt;</code> <code>Nos sorties du mois.</code></p>",
              "starterHtml": "<header>\n  <h1>Club photo</h1>\n</header>\n",
              "expectedContains": ["<header>", "<h1>", "club photo", "</h1>", "</header>", "<main>", "<section>", "<p>", "sorties", "</p>", "</section>", "</main>"]
            },
            {
              "prompt": "<p>Construis une page structurée : un <code>&lt;header&gt;</code> avec un <code>&lt;h1&gt;</code> <code>Mon CV</code>, puis un <code>&lt;main&gt;</code> contenant une <code>&lt;section&gt;</code> avec un paragraphe <code>&lt;p&gt;</code> <code>Mon parcours professionnel.</code></p>",
              "starterHtml": "<header>\n  <h1>Mon CV</h1>\n</header>\n",
              "expectedContains": ["<header>", "<h1>", "mon cv", "</h1>", "</header>", "<main>", "<section>", "<p>", "parcours", "</p>", "</section>", "</main>"]
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Crée un pied de page : une balise <code>&lt;footer&gt;</code> contenant un paragraphe <code>&lt;p&gt;</code> avec le texte <code>© 2026 Tous droits réservés</code>.</p>",
              "starterHtml": "<footer>\n  \n</footer>\n",
              "expectedContains": ["<footer>", "<p>", "2026", "</p>", "</footer>"]
            },
            {
              "prompt": "<p>Crée un pied de page : une balise <code>&lt;footer&gt;</code> contenant un paragraphe <code>&lt;p&gt;</code> avec le texte <code>Suivez-nous sur les réseaux</code>.</p>",
              "starterHtml": "<footer>\n  \n</footer>\n",
              "expectedContains": ["<footer>", "<p>", "suivez-nous", "</p>", "</footer>"]
            },
            {
              "prompt": "<p>Crée un pied de page : une balise <code>&lt;footer&gt;</code> contenant un paragraphe <code>&lt;p&gt;</code> avec le texte <code>Mentions légales</code>.</p>",
              "starterHtml": "<footer>\n  \n</footer>\n",
              "expectedContains": ["<footer>", "<p>", "mentions légales", "</p>", "</footer>"]
            }
          ]
        }
      ]
    }
  ]
};

export const EXAM_JAVA = {
  "chapters": [
    {
      "exercises": [
        {
          "variants": [
            {
              "prompt": "<p>Lis ce programme et écris <strong>exactement</strong> ce qu'il affiche.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Bienvenue\");\n    }\n}",
              "expectedOutput": "Bienvenue"
            },
            {
              "prompt": "<p>Lis ce programme et écris <strong>exactement</strong> ce qu'il affiche.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Au revoir\");\n    }\n}",
              "expectedOutput": "Au revoir"
            },
            {
              "prompt": "<p>Lis ce programme et écris <strong>exactement</strong> ce qu'il affiche.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"42\");\n    }\n}",
              "expectedOutput": "42"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Ce programme affiche plusieurs lignes avec <code>println</code>. Prédis la sortie <strong>complète</strong>.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Lundi\");\n        System.out.println(\"Mardi\");\n        System.out.println(\"Mercredi\");\n    }\n}",
              "expectedOutput": "Lundi\nMardi\nMercredi"
            },
            {
              "prompt": "<p>Ce programme affiche plusieurs lignes avec <code>println</code>. Prédis la sortie <strong>complète</strong>.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Rouge\");\n        System.out.println(\"Vert\");\n        System.out.println(\"Bleu\");\n    }\n}",
              "expectedOutput": "Rouge\nVert\nBleu"
            },
            {
              "prompt": "<p>Ce programme affiche plusieurs lignes avec <code>println</code>. Prédis la sortie <strong>complète</strong>.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"1\");\n        System.out.println(\"2\");\n        System.out.println(\"3\");\n        System.out.println(\"4\");\n    }\n}",
              "expectedOutput": "1\n2\n3\n4"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Attention à <code>print</code> (sans saut de ligne) et <code>println</code> (avec saut de ligne). Prédis la sortie.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        System.out.print(\"Soleil\");\n        System.out.println(\"Lune\");\n    }\n}",
              "expectedOutput": "SoleilLune"
            },
            {
              "prompt": "<p>Mélange de <code>print</code> et <code>println</code>. Donne la sortie sur plusieurs lignes.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        System.out.print(\"A\");\n        System.out.print(\"B\");\n        System.out.println(\"C\");\n        System.out.print(\"D\");\n        System.out.println(\"E\");\n    }\n}",
              "expectedOutput": "ABC\nDE"
            },
            {
              "prompt": "<p>On peut afficher une ligne vide avec <code>System.out.println()</code> sans texte. Prédis la sortie.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Debut\");\n        System.out.println();\n        System.out.println(\"Fin\");\n    }\n}",
              "expectedOutput": "Debut\n\nFin"
            },
            {
              "prompt": "<p>Combinaison de <code>print</code> et <code>println</code>. Prédis la sortie exacte.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        System.out.print(\"Mot\");\n        System.out.print(\"de\");\n        System.out.print(\"passe\");\n        System.out.println();\n        System.out.println(\"OK\");\n    }\n}",
              "expectedOutput": "Motdepasse\nOK"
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
              "prompt": "<p>Prédis la sortie de ce programme qui affiche une variable texte collée à du texte.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        String animal = \"Chat\";\n        System.out.println(\"Animal : \" + animal);\n    }\n}",
              "expectedOutput": "Animal : Chat"
            },
            {
              "prompt": "<p>Une variable peut changer de valeur. Quelle est la sortie ?</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int vies = 3;\n        vies = 1;\n        System.out.println(\"Vies : \" + vies);\n    }\n}",
              "expectedOutput": "Vies : 1"
            },
            {
              "prompt": "<p>Plusieurs variables affichées les unes après les autres. Donne la sortie complète.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        String nom = \"Eva\";\n        int age = 15;\n        boolean inscrit = false;\n        System.out.println(nom);\n        System.out.println(age);\n        System.out.println(inscrit);\n    }\n}",
              "expectedOutput": "Eva\n15\nfalse"
            },
            {
              "prompt": "<p>Un nombre à virgule (<code>double</code>) collé à du texte. Prédis la sortie.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        double prix = 4.5;\n        System.out.println(\"Prix : \" + prix);\n    }\n}",
              "expectedOutput": "Prix : 4.5"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Un calcul simple entre deux variables. Prédis la sortie.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int a = 9;\n        int b = 3;\n        System.out.println(a * b);\n    }\n}",
              "expectedOutput": "27"
            },
            {
              "prompt": "<p>Attention à la division entre entiers et au reste. Quelle est la sortie ?</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int bonbons = 23;\n        int enfants = 4;\n        System.out.println(bonbons / enfants);\n        System.out.println(bonbons % enfants);\n    }\n}",
              "expectedOutput": "5\n3"
            },
            {
              "prompt": "<p>Une soustraction puis une division entière. Prédis la sortie.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int a = 20;\n        int b = 6;\n        System.out.println(a - b);\n        System.out.println(a / b);\n    }\n}",
              "expectedOutput": "14\n3"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Le <code>+</code> entre un texte et un calcul entre parenthèses. Prédis la sortie.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int chats = 4;\n        int chiens = 3;\n        System.out.println(\"Animaux : \" + (chats + chiens));\n    }\n}",
              "expectedOutput": "Animaux : 7"
            },
            {
              "prompt": "<p>Piège classique : sans parenthèses, le <code>+</code> avec un texte colle au lieu d'additionner. Prédis la sortie.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int a = 5;\n        int b = 4;\n        System.out.println(\"Score : \" + a + b);\n    }\n}",
              "expectedOutput": "Score : 54"
            },
            {
              "prompt": "<p>Ici l'addition se fait <strong>avant</strong> le texte (à gauche du <code>+</code> texte). Prédis la sortie.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int a = 6;\n        int b = 2;\n        System.out.println(a + b + \" points\");\n    }\n}",
              "expectedOutput": "8 points"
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
              "prompt": "<p>Suis la condition. Quelle ligne s'affiche ?</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int solde = 50;\n        if (solde >= 100) {\n            System.out.println(\"Riche\");\n        } else {\n            System.out.println(\"Pauvre\");\n        }\n    }\n}",
              "expectedOutput": "Pauvre"
            },
            {
              "prompt": "<p>Une chaîne if / else if / else. Prédis la sortie.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int note = 12;\n        if (note >= 16) {\n            System.out.println(\"Excellent\");\n        } else if (note >= 10) {\n            System.out.println(\"Passable\");\n        } else {\n            System.out.println(\"Insuffisant\");\n        }\n    }\n}",
              "expectedOutput": "Passable"
            },
            {
              "prompt": "<p>Une condition d'égalité avec <code>==</code>. Quelle ligne s'affiche ?</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int code = 7;\n        if (code == 7) {\n            System.out.println(\"Acces autorise\");\n        } else {\n            System.out.println(\"Acces refuse\");\n        }\n    }\n}",
              "expectedOutput": "Acces autorise"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Un switch avec break. Quelle est la sortie ?</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int niveau = 2;\n        switch (niveau) {\n            case 1:\n                System.out.println(\"Debutant\");\n                break;\n            case 2:\n                System.out.println(\"Intermediaire\");\n                break;\n            default:\n                System.out.println(\"Expert\");\n        }\n    }\n}",
              "expectedOutput": "Intermediaire"
            },
            {
              "prompt": "<p>Un switch dont aucune valeur ne correspond. Prédis la sortie.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        String couleur = \"vert\";\n        switch (couleur) {\n            case \"rouge\":\n                System.out.println(\"Stop\");\n                break;\n            case \"orange\":\n                System.out.println(\"Attention\");\n                break;\n            default:\n                System.out.println(\"Passe\");\n        }\n    }\n}",
              "expectedOutput": "Passe"
            },
            {
              "prompt": "<p>Un switch sur un nombre qui tombe sur un cas précis. Prédis la sortie.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int mois = 12;\n        switch (mois) {\n            case 1:\n                System.out.println(\"Janvier\");\n                break;\n            case 12:\n                System.out.println(\"Decembre\");\n                break;\n            default:\n                System.out.println(\"Autre mois\");\n        }\n    }\n}",
              "expectedOutput": "Decembre"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Une boucle for qui compte. Donne la sortie complète.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 4; i++) {\n            System.out.println(i);\n        }\n    }\n}",
              "expectedOutput": "1\n2\n3\n4"
            },
            {
              "prompt": "<p>Une boucle while qui décompte. Prédis la sortie.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int n = 4;\n        while (n > 1) {\n            System.out.println(n);\n            n = n - 1;\n        }\n        System.out.println(\"Stop\");\n    }\n}",
              "expectedOutput": "4\n3\n2\nStop"
            },
            {
              "prompt": "<p>Une boucle for qui additionne dans un accumulateur. Quelle est la sortie ?</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int somme = 0;\n        for (int i = 1; i <= 5; i++) {\n            somme = somme + i;\n        }\n        System.out.println(somme);\n    }\n}",
              "expectedOutput": "15"
            },
            {
              "prompt": "<p>Une boucle avec une condition à l'intérieur (afficher les impairs). Prédis la sortie.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 5; i++) {\n            if (i % 2 == 1) {\n                System.out.println(i + \" est impair\");\n            }\n        }\n    }\n}",
              "expectedOutput": "1 est impair\n3 est impair\n5 est impair"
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
              "prompt": "<p>On accède à des cases précises du tableau. Prédis la sortie.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int[] t = {100, 200, 300, 400};\n        System.out.println(t[1]);\n        System.out.println(t[3]);\n    }\n}",
              "expectedOutput": "200\n400"
            },
            {
              "prompt": "<p>On parcourt tout un tableau de textes avec une boucle. Donne la sortie complète.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        String[] fruits = {\"Pomme\", \"Kiwi\", \"Fraise\"};\n        for (int i = 0; i < fruits.length; i++) {\n            System.out.println(fruits[i]);\n        }\n    }\n}",
              "expectedOutput": "Pomme\nKiwi\nFraise"
            },
            {
              "prompt": "<p>On affiche la taille puis chaque valeur. Prédis la sortie.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int[] t = {8, 6, 4};\n        System.out.println(\"Taille : \" + t.length);\n        for (int i = 0; i < t.length; i++) {\n            System.out.println(t[i]);\n        }\n    }\n}",
              "expectedOutput": "Taille : 3\n8\n6\n4"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Calcul d'une somme avec accumulateur. Prédis la sortie.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int[] t = {5, 10, 15, 20};\n        int somme = 0;\n        for (int i = 0; i < t.length; i++) {\n            somme = somme + t[i];\n        }\n        System.out.println(somme);\n    }\n}",
              "expectedOutput": "50"
            },
            {
              "prompt": "<p>Recherche du maximum. Quelle est la sortie ?</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int[] t = {3, 17, 9, 17, 6};\n        int max = t[0];\n        for (int i = 1; i < t.length; i++) {\n            if (t[i] > max) {\n                max = t[i];\n            }\n        }\n        System.out.println(\"Max = \" + max);\n    }\n}",
              "expectedOutput": "Max = 17"
            },
            {
              "prompt": "<p>Recherche du minimum (même principe avec <code>&lt;</code>). Prédis la sortie.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int[] t = {14, 6, 9, 2, 11};\n        int min = t[0];\n        for (int i = 1; i < t.length; i++) {\n            if (t[i] < min) {\n                min = t[i];\n            }\n        }\n        System.out.println(\"Min = \" + min);\n    }\n}",
              "expectedOutput": "Min = 2"
            },
            {
              "prompt": "<p>On calcule une moyenne entière (rappelle-toi de la division entière). Prédis la sortie.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int[] t = {4, 7, 10, 3};\n        int somme = 0;\n        for (int i = 0; i < t.length; i++) {\n            somme = somme + t[i];\n        }\n        int moyenne = somme / t.length;\n        System.out.println(\"Moyenne : \" + moyenne);\n    }\n}",
              "expectedOutput": "Moyenne : 6"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Recherche d'une valeur absente avec un drapeau booléen. Prédis la sortie.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int[] t = {2, 4, 6, 8};\n        int cible = 5;\n        boolean trouve = false;\n        for (int i = 0; i < t.length; i++) {\n            if (t[i] == cible) {\n                trouve = true;\n            }\n        }\n        System.out.println(trouve);\n    }\n}",
              "expectedOutput": "false"
            },
            {
              "prompt": "<p>On compte combien de valeurs sont en dessous d'un seuil. Quelle est la sortie ?</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int[] t = {9, 2, 15, 4, 1, 30};\n        int compteur = 0;\n        for (int i = 0; i < t.length; i++) {\n            if (t[i] < 10) {\n                compteur = compteur + 1;\n            }\n        }\n        System.out.println(\"En dessous de 10 : \" + compteur);\n    }\n}",
              "expectedOutput": "En dessous de 10 : 4"
            },
            {
              "prompt": "<p>Un échange de deux cases avec une variable temporaire. Prédis la sortie.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int[] t = {7, 9, 3};\n        int temp = t[0];\n        t[0] = t[2];\n        t[2] = temp;\n        System.out.println(t[0]);\n        System.out.println(t[1]);\n        System.out.println(t[2]);\n    }\n}",
              "expectedOutput": "3\n9\n7"
            },
            {
              "prompt": "<p>Un tri à bulles complet sur cinq valeurs. Donne la sortie complète.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int[] t = {5, 3, 8, 1, 4};\n        for (int i = 0; i < t.length - 1; i++) {\n            for (int j = 0; j < t.length - 1 - i; j++) {\n                if (t[j] > t[j + 1]) {\n                    int temp = t[j];\n                    t[j] = t[j + 1];\n                    t[j + 1] = temp;\n                }\n            }\n        }\n        for (int i = 0; i < t.length; i++) {\n            System.out.print(t[i]);\n        }\n        System.out.println();\n    }\n}",
              "expectedOutput": "13458"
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
              "prompt": "<p>On crée un objet et on lit ses attributs. Prédis la sortie.</p>",
              "starterCode": "class Livre {\n    String titre;\n    int pages;\n    Livre(String titre, int pages) {\n        this.titre = titre;\n        this.pages = pages;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Livre l = new Livre(\"Java\", 250);\n        System.out.println(l.titre);\n        System.out.println(l.pages);\n    }\n}",
              "expectedOutput": "Java\n250"
            },
            {
              "prompt": "<p>On crée deux objets indépendants à partir de la même classe. Donne la sortie.</p>",
              "starterCode": "class Joueur {\n    String pseudo;\n    int score;\n    Joueur(String pseudo, int score) {\n        this.pseudo = pseudo;\n        this.score = score;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Joueur a = new Joueur(\"Neo\", 90);\n        Joueur b = new Joueur(\"Rio\", 45);\n        System.out.println(a.pseudo + \" = \" + a.score);\n        System.out.println(b.pseudo + \" = \" + b.score);\n    }\n}",
              "expectedOutput": "Neo = 90\nRio = 45"
            },
            {
              "prompt": "<p>On modifie un attribut après la création de l'objet. Quelle est la sortie ?</p>",
              "starterCode": "class Panier {\n    int articles;\n    Panier(int articles) {\n        this.articles = articles;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Panier p = new Panier(2);\n        p.articles = p.articles + 3;\n        p.articles = p.articles + 1;\n        System.out.println(p.articles);\n    }\n}",
              "expectedOutput": "6"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>On appelle une méthode qui renvoie une valeur. Prédis la sortie.</p>",
              "starterCode": "class Cercle {\n    int rayon;\n    Cercle(int rayon) {\n        this.rayon = rayon;\n    }\n    int diametre() {\n        return rayon * 2;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Cercle c = new Cercle(7);\n        System.out.println(c.diametre());\n    }\n}",
              "expectedOutput": "14"
            },
            {
              "prompt": "<p>Une méthode void qui affiche du texte, appelée plusieurs fois. Quelle est la sortie ?</p>",
              "starterCode": "class Chat {\n    String nom;\n    Chat(String nom) {\n        this.nom = nom;\n    }\n    void miauler() {\n        System.out.println(nom + \" fait Miaou\");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Chat felix = new Chat(\"Felix\");\n        felix.miauler();\n        felix.miauler();\n        felix.miauler();\n    }\n}",
              "expectedOutput": "Felix fait Miaou\nFelix fait Miaou\nFelix fait Miaou"
            },
            {
              "prompt": "<p>On affiche directement un objet : c'est <code>toString</code> qui décide. Prédis la sortie.</p>",
              "starterCode": "class Produit {\n    String nom;\n    double prix;\n    Produit(String nom, double prix) {\n        this.nom = nom;\n        this.prix = prix;\n    }\n    public String toString() {\n        return nom + \" coute \" + prix + \" euros\";\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Produit p = new Produit(\"Stylo\", 1.5);\n        System.out.println(p);\n    }\n}",
              "expectedOutput": "Stylo coute 1.5 euros"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>La classe fille utilise une méthode héritée de la mère. Prédis la sortie.</p>",
              "starterCode": "class Forme {\n    String couleur;\n    Forme(String couleur) {\n        this.couleur = couleur;\n    }\n    void afficher() {\n        System.out.println(\"Couleur : \" + couleur);\n    }\n}\n\nclass Triangle extends Forme {\n    Triangle() {\n        super(\"rouge\");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Triangle t = new Triangle();\n        t.afficher();\n    }\n}",
              "expectedOutput": "Couleur : rouge"
            },
            {
              "prompt": "<p>La fille ajoute sa propre méthode en plus de celle héritée. Donne la sortie.</p>",
              "starterCode": "class Animal {\n    String nom;\n    Animal(String nom) {\n        this.nom = nom;\n    }\n    void direNom() {\n        System.out.println(\"Nom : \" + nom);\n    }\n}\n\nclass Oiseau extends Animal {\n    String chant;\n    Oiseau(String nom, String chant) {\n        super(nom);\n        this.chant = chant;\n    }\n    void chanter() {\n        System.out.println(\"Chant : \" + chant);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Oiseau o = new Oiseau(\"Merle\", \"Cui\");\n        o.direNom();\n        o.chanter();\n    }\n}",
              "expectedOutput": "Nom : Merle\nChant : Cui"
            },
            {
              "prompt": "<p>La fille <strong>redéfinit</strong> une méthode de la mère. Quelle version s'exécute pour chaque objet ? Prédis la sortie.</p>",
              "starterCode": "class Vehicule {\n    void rouler() {\n        System.out.println(\"Je roule\");\n    }\n}\n\nclass Moto extends Vehicule {\n    void rouler() {\n        System.out.println(\"Vroom\");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Vehicule v = new Vehicule();\n        Moto m = new Moto();\n        v.rouler();\n        m.rouler();\n    }\n}",
              "expectedOutput": "Je roule\nVroom"
            }
          ]
        }
      ]
    }
  ]
};

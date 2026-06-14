export const RAW_JAVA = {
  "chapters": [
    {
      "title": "Découverte",
      "summary": "Comprendre ce qu'est Java, à quoi il sert, et écrire ton tout premier programme qui affiche du texte.",
      "lessons": [
        {
          "title": "Qu'est-ce que Java ?",
          "summary": "Découvrir le langage Java, ses usages et la machine virtuelle qui l'exécute.",
          "estMinutes": 15,
          "steps": [
            {
              "kind": "prose",
              "title": "Un langage typé et compilé",
              "body": "<p>Java est un <strong>langage de programmation</strong> créé en 1995. Il est utilisé partout : pour les <strong>serveurs (backend)</strong> de grandes entreprises, pour les applications <strong>Android</strong>, pour des logiciels de banque, etc.</p><p>On dit que Java est un langage <strong>typé</strong> : chaque donnée a un <em>type</em> bien défini (un nombre entier, un texte, etc.) et tu dois le préciser. C'est plus strict, mais cela évite beaucoup d'erreurs.</p><p>Java est aussi un langage <strong>compilé</strong> : avant d'être exécuté, ton code est traduit en un format intermédiaire compris par la <strong>JVM</strong> (<em>Java Virtual Machine</em>, la « machine virtuelle Java »). C'est cette JVM qui fait tourner ton programme. Grâce à elle, le même code Java peut fonctionner sur Windows, Mac ou Linux : on dit « écrire une fois, exécuter partout ».</p>"
            },
            {
              "kind": "prose",
              "title": "À quoi ça sert d'apprendre Java ?",
              "body": "<p>Apprendre Java t'apprend à <strong>réfléchir comme un ordinateur</strong> : décomposer un problème en petites étapes précises. Comme Java est strict, il t'oblige à bien comprendre ce que tu écris.</p><p>De plus, Java est l'un des langages les plus <strong>demandés sur le marché du travail</strong>. Beaucoup d'autres langages (comme C# ou Kotlin) lui ressemblent : ce que tu apprends ici te servira ailleurs.</p>"
            },
            {
              "kind": "prose",
              "title": "La structure d'un programme Java",
              "body": "<p>Tout programme Java vit à l'intérieur d'une <strong>classe</strong> (le mot-clé <code>class</code>). Le point de départ du programme est une méthode spéciale appelée <code>main</code> : c'est <em>toujours</em> par là que l'exécution commence.</p><p>Pour afficher du texte à l'écran, on utilise <code>System.out.println(...)</code>. Le mot <code>println</code> signifie « <em>print line</em> » : afficher une ligne, puis passer à la ligne suivante. Chaque instruction se termine par un <strong>point-virgule</strong> <code>;</code>.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Le programme « Bonjour »",
              "code": "// Une classe nommée Main\npublic class Main {\n    // Le point d'entrée du programme\n    public static void main(String[] args) {\n        // Affiche une ligne de texte\n        System.out.println(\"Bonjour\");\n        System.out.println(\"Java\");\n    }\n}\n// Sortie :\n// Bonjour\n// Java"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Lis ce programme et écris <strong>exactement</strong> ce qu'il affiche à l'écran.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Salut\");\n    }\n}",
              "expectedOutput": "Salut",
              "hints": [
                "println affiche le texte entre guillemets, sans les guillemets.",
                "Il n'y a qu'une seule ligne affichée."
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Ce programme affiche plusieurs lignes. Prédis la sortie <strong>complète</strong>.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Ligne 1\");\n        System.out.println(\"Ligne 2\");\n        System.out.println(\"Ligne 3\");\n    }\n}",
              "expectedOutput": "Ligne 1\nLigne 2\nLigne 3",
              "hints": [
                "Chaque println écrit son texte puis passe à la ligne.",
                "Les lignes s'affichent dans l'ordre où elles sont écrites."
              ]
            }
          ]
        },
        {
          "title": "Afficher du texte",
          "summary": "Maîtriser print et println, et comprendre la différence entre les deux.",
          "estMinutes": 12,
          "steps": [
            {
              "kind": "prose",
              "title": "print contre println",
              "body": "<p>Il existe deux façons d'afficher du texte :</p><ul><li><code>System.out.println(...)</code> affiche le texte <strong>puis passe à la ligne</strong>.</li><li><code>System.out.print(...)</code> affiche le texte <strong>sans passer à la ligne</strong> : l'affichage suivant continuera juste après.</li></ul><p>Comprendre cette différence est important pour prédire exactement comment le texte se place à l'écran.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Comparaison print / println",
              "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.print(\"A\");\n        System.out.print(\"B\");\n        System.out.println(\"C\");\n        System.out.println(\"D\");\n    }\n}\n// Sortie :\n// ABC\n// D"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Attention à <code>print</code> (sans saut de ligne) et <code>println</code> (avec saut de ligne). Prédis la sortie.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        System.out.print(\"Bon\");\n        System.out.println(\"jour\");\n    }\n}",
              "expectedOutput": "Bonjour",
              "hints": [
                "print n'ajoute pas de saut de ligne après « Bon ».",
                "« jour » se colle donc juste après « Bon »."
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Mélange de <code>print</code> et <code>println</code>. Donne la sortie sur deux lignes.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        System.out.print(\"1\");\n        System.out.print(\"2\");\n        System.out.println(\"3\");\n        System.out.print(\"4\");\n        System.out.println(\"5\");\n    }\n}",
              "expectedOutput": "123\n45",
              "hints": [
                "Les print collent les caractères les uns aux autres.",
                "Le saut de ligne n'arrive qu'après chaque println."
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>On peut afficher une ligne vide avec <code>System.out.println()</code> sans texte. Prédis la sortie.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Haut\");\n        System.out.println();\n        System.out.println(\"Bas\");\n    }\n}",
              "expectedOutput": "Haut\n\nBas",
              "hints": [
                "println() sans argument affiche simplement une ligne vide.",
                "Il y a donc une ligne vide entre « Haut » et « Bas »."
              ]
            }
          ]
        }
      ]
    },
    {
      "title": "Bases",
      "summary": "Stocker des données dans des variables typées et faire des calculs avec elles.",
      "lessons": [
        {
          "title": "Les variables typées",
          "summary": "Apprendre à créer des variables int, double, String et boolean.",
          "estMinutes": 18,
          "steps": [
            {
              "kind": "prose",
              "title": "Qu'est-ce qu'une variable ?",
              "body": "<p>Une <strong>variable</strong> est une boîte qui porte un nom et qui contient une valeur. Elle permet de <em>mémoriser</em> une donnée pour la réutiliser plus tard.</p><p>En Java, comme le langage est typé, tu dois indiquer le <strong>type</strong> de la boîte. Les types de base les plus courants sont :</p><ul><li><code>int</code> : un nombre <strong>entier</strong> (ex. <code>5</code>, <code>-12</code>).</li><li><code>double</code> : un nombre <strong>à virgule</strong> (ex. <code>3.14</code>). En Java on écrit un point, pas une virgule.</li><li><code>String</code> : un <strong>texte</strong> (entre guillemets doubles).</li><li><code>boolean</code> : une valeur <strong>vrai/faux</strong> (<code>true</code> ou <code>false</code>).</li></ul>"
            },
            {
              "kind": "prose",
              "title": "Déclarer et utiliser une variable",
              "body": "<p>Pour créer une variable, on écrit son <strong>type</strong>, son <strong>nom</strong>, le signe <code>=</code> puis sa <strong>valeur</strong>. Par exemple <code>int age = 20;</code>.</p><p>On peut ensuite afficher une variable, et même la <strong>coller</strong> à du texte grâce au <code>+</code> : <code>System.out.println(\"Age : \" + age);</code>. Quand un <code>+</code> a un texte d'un côté, Java colle les deux : c'est la <em>concaténation</em>.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Des variables de chaque type",
              "code": "public class Main {\n    public static void main(String[] args) {\n        int age = 20;\n        double prix = 9.5;\n        String nom = \"Lea\";\n        boolean majeur = true;\n\n        System.out.println(\"Nom : \" + nom);\n        System.out.println(\"Age : \" + age);\n        System.out.println(\"Prix : \" + prix);\n        System.out.println(\"Majeur : \" + majeur);\n    }\n}\n// Sortie :\n// Nom : Lea\n// Age : 20\n// Prix : 9.5\n// Majeur : true"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Prédis la sortie de ce programme qui affiche une variable texte.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        String ville = \"Paris\";\n        System.out.println(\"Ville : \" + ville);\n    }\n}",
              "expectedOutput": "Ville : Paris",
              "hints": [
                "Le texte avant le + reste tel quel.",
                "La valeur de ville (Paris) est collée après « Ville : »."
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Une variable peut changer de valeur. Quelle est la sortie ?</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int score = 10;\n        score = 25;\n        System.out.println(\"Score : \" + score);\n    }\n}",
              "expectedOutput": "Score : 25",
              "hints": [
                "La deuxième ligne remplace l'ancienne valeur.",
                "Au moment de l'affichage, score vaut 25."
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Plusieurs variables affichées les unes après les autres. Donne la sortie complète.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        String nom = \"Tom\";\n        int age = 8;\n        boolean ecole = true;\n        System.out.println(nom);\n        System.out.println(age);\n        System.out.println(ecole);\n    }\n}",
              "expectedOutput": "Tom\n8\ntrue",
              "hints": [
                "Chaque println affiche la valeur de la variable.",
                "Un boolean s'affiche true ou false en minuscules."
              ]
            }
          ]
        },
        {
          "title": "Les opérations",
          "summary": "Faire des calculs : addition, soustraction, multiplication, division entière et reste.",
          "estMinutes": 18,
          "steps": [
            {
              "kind": "prose",
              "title": "Les opérateurs de calcul",
              "body": "<p>Java sait calculer comme une calculatrice :</p><ul><li><code>+</code> addition, <code>-</code> soustraction, <code>*</code> multiplication.</li><li><code>/</code> division.</li><li><code>%</code> le <strong>reste</strong> d'une division (le « modulo »).</li></ul><p>Attention à un piège : si tu divises deux <code>int</code> (entiers), Java fait une <strong>division entière</strong> et garde seulement la partie entière. Ainsi <code>7 / 2</code> donne <code>3</code> (et non 3.5), et <code>7 % 2</code> donne <code>1</code> (le reste).</p>"
            },
            {
              "kind": "prose",
              "title": "Pourquoi le modulo est utile",
              "body": "<p>Le reste <code>%</code> sert souvent à savoir si un nombre est <strong>pair ou impair</strong> : si <code>n % 2</code> vaut <code>0</code>, le nombre est pair. Il sert aussi à « tourner en boucle » (par exemple revenir à 0 après un certain nombre). Avec <code>double</code>, la division donne bien un résultat à virgule : <code>7.0 / 2</code> vaut <code>3.5</code>.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Calculs entiers et reste",
              "code": "public class Main {\n    public static void main(String[] args) {\n        int a = 7;\n        int b = 2;\n        System.out.println(a + b);   // 9\n        System.out.println(a - b);   // 5\n        System.out.println(a * b);   // 14\n        System.out.println(a / b);   // 3 (division entiere)\n        System.out.println(a % b);   // 1 (reste)\n    }\n}\n// Sortie :\n// 9\n// 5\n// 14\n// 3\n// 1"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Un calcul simple entre deux variables. Prédis la sortie.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int x = 4;\n        int y = 6;\n        System.out.println(x + y);\n    }\n}",
              "expectedOutput": "10",
              "hints": [
                "x vaut 4 et y vaut 6.",
                "4 + 6 fait 10."
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Attention à la division entre entiers. Quelle est la sortie ?</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int total = 17;\n        int parts = 5;\n        System.out.println(total / parts);\n        System.out.println(total % parts);\n    }\n}",
              "expectedOutput": "3\n2",
              "hints": [
                "17 / 5 garde seulement la partie entière : 3.",
                "17 % 5 est le reste : 17 - 15 = 2."
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Le <code>+</code> entre un texte et un nombre fait une concaténation. Prédis la sortie.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int pommes = 3;\n        int poires = 2;\n        System.out.println(\"Total : \" + (pommes + poires));\n    }\n}",
              "expectedOutput": "Total : 5",
              "hints": [
                "Les parenthèses font d'abord le calcul 3 + 2 = 5.",
                "Ensuite le 5 est collé après « Total : »."
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Piège classique : sans parenthèses, le <code>+</code> avec un texte colle au lieu d'additionner. Prédis la sortie.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int a = 3;\n        int b = 2;\n        System.out.println(\"Resultat : \" + a + b);\n    }\n}",
              "expectedOutput": "Resultat : 32",
              "hints": [
                "Java lit de gauche à droite : « Resultat : » + 3 donne « Resultat : 3 ».",
                "Puis « Resultat : 3 » + 2 colle le 2 : on obtient « Resultat : 32 »."
              ]
            }
          ]
        }
      ]
    },
    {
      "title": "Logique & boucles",
      "summary": "Prendre des décisions avec if/else et switch, et répéter des actions avec for et while.",
      "lessons": [
        {
          "title": "Les conditions",
          "summary": "Utiliser if, else et switch pour exécuter du code seulement dans certains cas.",
          "estMinutes": 20,
          "steps": [
            {
              "kind": "prose",
              "title": "Pourquoi des conditions ?",
              "body": "<p>Un programme doit souvent <strong>réagir différemment selon la situation</strong> : afficher « majeur » si l'âge dépasse 18, sinon « mineur ». C'est le rôle de <code>if</code> (« si »).</p><p>On écrit une <strong>condition</strong> entre parenthèses. Si elle est vraie, le bloc entre accolades <code>{ }</code> s'exécute. Sinon, on peut prévoir un bloc <code>else</code> (« sinon »).</p><p>Pour comparer, on utilise : <code>==</code> (égal), <code>!=</code> (différent), <code>&lt;</code> (inférieur), <code>&gt;</code> (supérieur), <code>&lt;=</code>, <code>&gt;=</code>. Attention : pour <em>tester</em> l'égalité on écrit deux signes <code>==</code>, alors qu'un seul <code>=</code> sert à <em>donner</em> une valeur.</p>"
            },
            {
              "kind": "prose",
              "title": "Le switch",
              "body": "<p>Quand on doit comparer une même variable à plusieurs valeurs possibles, <code>switch</code> est plus lisible qu'une longue suite de <code>if</code>. On liste des <code>case</code> (« cas »). Le mot-clé <code>break</code> arrête le switch une fois le bon cas trouvé, et <code>default</code> gère « tous les autres cas ».</p>"
            },
            {
              "kind": "code-sample",
              "title": "if / else if / else",
              "code": "public class Main {\n    public static void main(String[] args) {\n        int note = 14;\n        if (note >= 16) {\n            System.out.println(\"Tres bien\");\n        } else if (note >= 10) {\n            System.out.println(\"Recu\");\n        } else {\n            System.out.println(\"Echoue\");\n        }\n    }\n}\n// note vaut 14 : 14 >= 16 est faux, 14 >= 10 est vrai\n// Sortie :\n// Recu"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Suis la condition. Quelle ligne s'affiche ?</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int age = 20;\n        if (age >= 18) {\n            System.out.println(\"Majeur\");\n        } else {\n            System.out.println(\"Mineur\");\n        }\n    }\n}",
              "expectedOutput": "Majeur",
              "hints": [
                "age vaut 20, et 20 >= 18 est vrai.",
                "Le bloc du if s'exécute, pas le else."
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Une chaîne if / else if / else. Prédis la sortie.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int temp = 5;\n        if (temp > 30) {\n            System.out.println(\"Chaud\");\n        } else if (temp > 15) {\n            System.out.println(\"Doux\");\n        } else {\n            System.out.println(\"Froid\");\n        }\n    }\n}",
              "expectedOutput": "Froid",
              "hints": [
                "5 > 30 est faux, 5 > 15 est faux aussi.",
                "On tombe donc dans le else final."
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Un switch avec break. Quelle est la sortie ?</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int jour = 3;\n        switch (jour) {\n            case 1:\n                System.out.println(\"Lundi\");\n                break;\n            case 3:\n                System.out.println(\"Mercredi\");\n                break;\n            default:\n                System.out.println(\"Autre\");\n        }\n    }\n}",
              "expectedOutput": "Mercredi",
              "hints": [
                "jour vaut 3, donc le case 3 est choisi.",
                "break arrête le switch après avoir affiché « Mercredi »."
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Un switch dont aucune valeur ne correspond. Prédis la sortie.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        String fruit = \"kiwi\";\n        switch (fruit) {\n            case \"pomme\":\n                System.out.println(\"Rouge\");\n                break;\n            case \"banane\":\n                System.out.println(\"Jaune\");\n                break;\n            default:\n                System.out.println(\"Inconnu\");\n        }\n    }\n}",
              "expectedOutput": "Inconnu",
              "hints": [
                "« kiwi » n'est ni « pomme » ni « banane ».",
                "On exécute donc le bloc default."
              ]
            }
          ]
        },
        {
          "title": "Les boucles",
          "summary": "Répéter des actions automatiquement avec for et while.",
          "estMinutes": 22,
          "steps": [
            {
              "kind": "prose",
              "title": "Pourquoi des boucles ?",
              "body": "<p>Imagine afficher les nombres de 1 à 100. Écrire 100 lignes serait absurde. Une <strong>boucle</strong> répète automatiquement un bloc de code tant qu'on en a besoin.</p><p>La boucle <code>for</code> est idéale quand on connaît le <strong>nombre de répétitions</strong>. Elle comporte trois parties : le <em>départ</em> (ex. <code>int i = 0</code>), la <em>condition</em> de continuation (ex. <code>i &lt; 3</code>), et l'<em>évolution</em> (ex. <code>i++</code>, qui ajoute 1 à i).</p>"
            },
            {
              "kind": "prose",
              "title": "La boucle while",
              "body": "<p>La boucle <code>while</code> (« tant que ») répète tant qu'une condition reste vraie. Elle est utile quand on ne sait pas d'avance combien de fois on va répéter. Il faut penser à faire <strong>évoluer</strong> la condition à l'intérieur, sinon la boucle ne s'arrête jamais (boucle infinie).</p><p>Le symbole <code>i++</code> est un raccourci pour <code>i = i + 1</code> : il augmente <code>i</code> de 1.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Une boucle for",
              "code": "public class Main {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 3; i++) {\n            System.out.println(\"Tour \" + i);\n        }\n        System.out.println(\"Fini\");\n    }\n}\n// i prend les valeurs 1, 2, 3\n// Sortie :\n// Tour 1\n// Tour 2\n// Tour 3\n// Fini"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Une boucle for qui compte. Donne la sortie complète.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        for (int i = 0; i < 3; i++) {\n            System.out.println(i);\n        }\n    }\n}",
              "expectedOutput": "0\n1\n2",
              "hints": [
                "i commence à 0 et la boucle continue tant que i < 3.",
                "Les valeurs affichées sont 0, 1 et 2 (pas 3)."
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Une boucle while. Prédis la sortie.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int n = 3;\n        while (n > 0) {\n            System.out.println(n);\n            n = n - 1;\n        }\n        System.out.println(\"Decollage\");\n    }\n}",
              "expectedOutput": "3\n2\n1\nDecollage",
              "hints": [
                "n part de 3 et diminue de 1 à chaque tour.",
                "La boucle s'arrête quand n vaut 0, puis on affiche « Decollage »."
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Une boucle for qui additionne dans une variable. Quelle est la sortie ?</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int somme = 0;\n        for (int i = 1; i <= 4; i++) {\n            somme = somme + i;\n        }\n        System.out.println(somme);\n    }\n}",
              "expectedOutput": "10",
              "hints": [
                "On ajoute successivement 1, 2, 3 puis 4.",
                "1 + 2 + 3 + 4 = 10."
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Une boucle avec une condition à l'intérieur (compter les pairs). Prédis la sortie.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 6; i++) {\n            if (i % 2 == 0) {\n                System.out.println(i + \" est pair\");\n            }\n        }\n    }\n}",
              "expectedOutput": "2 est pair\n4 est pair\n6 est pair",
              "hints": [
                "i % 2 == 0 est vrai seulement pour les nombres pairs.",
                "Parmi 1 à 6, les pairs sont 2, 4 et 6."
              ]
            }
          ]
        }
      ]
    },
    {
      "title": "Algorithmique",
      "summary": "Travailler avec des tableaux : parcourir, additionner, trouver le maximum, rechercher et trier.",
      "lessons": [
        {
          "title": "Les tableaux",
          "summary": "Stocker plusieurs valeurs dans un tableau et les parcourir avec une boucle.",
          "estMinutes": 20,
          "steps": [
            {
              "kind": "prose",
              "title": "À quoi sert un tableau ?",
              "body": "<p>Un <strong>tableau</strong> (<em>array</em>) permet de ranger <strong>plusieurs valeurs du même type</strong> dans une seule variable. Au lieu de créer <code>note1</code>, <code>note2</code>, <code>note3</code>, on crée un tableau <code>notes</code>.</p><p>On déclare un tableau d'entiers avec des accolades : <code>int[] notes = {12, 8, 15};</code>. Chaque case porte un <strong>indice</strong> (un numéro de position) qui commence à <strong>0</strong>. Donc <code>notes[0]</code> vaut 12, <code>notes[1]</code> vaut 8, <code>notes[2]</code> vaut 15.</p><p>La taille du tableau s'obtient avec <code>notes.length</code> (ici 3).</p>"
            },
            {
              "kind": "prose",
              "title": "Parcourir un tableau",
              "body": "<p>Pour visiter chaque case, on combine un tableau et une boucle <code>for</code> : la variable <code>i</code> sert d'indice, de <code>0</code> jusqu'à <code>length - 1</code>. C'est la base de presque tous les algorithmes : on <em>parcourt</em> les données pour faire un traitement (compter, additionner, chercher...).</p>"
            },
            {
              "kind": "code-sample",
              "title": "Déclarer et parcourir un tableau",
              "code": "public class Main {\n    public static void main(String[] args) {\n        int[] notes = {12, 8, 15};\n        System.out.println(\"Taille : \" + notes.length);\n        for (int i = 0; i < notes.length; i++) {\n            System.out.println(notes[i]);\n        }\n    }\n}\n// Sortie :\n// Taille : 3\n// 12\n// 8\n// 15"
            },
            {
              "kind": "exercise",
              "prompt": "<p>On accède à des cases précises du tableau. Prédis la sortie.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int[] t = {10, 20, 30, 40};\n        System.out.println(t[0]);\n        System.out.println(t[2]);\n    }\n}",
              "expectedOutput": "10\n30",
              "hints": [
                "Les indices commencent à 0.",
                "t[0] vaut 10 et t[2] vaut 30 (la troisième case)."
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>On parcourt tout un tableau avec une boucle. Donne la sortie complète.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        String[] noms = {\"Ana\", \"Bob\", \"Cleo\"};\n        for (int i = 0; i < noms.length; i++) {\n            System.out.println(noms[i]);\n        }\n    }\n}",
              "expectedOutput": "Ana\nBob\nCleo",
              "hints": [
                "length vaut 3, donc i va de 0 à 2.",
                "On affiche les trois noms dans l'ordre."
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>On affiche l'indice et la valeur. Prédis la sortie.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int[] t = {5, 7, 9};\n        for (int i = 0; i < t.length; i++) {\n            System.out.println(i + \" -> \" + t[i]);\n        }\n    }\n}",
              "expectedOutput": "0 -> 5\n1 -> 7\n2 -> 9",
              "hints": [
                "i est l'indice (0, 1, 2) et t[i] la valeur de la case.",
                "On colle l'indice, la flèche, puis la valeur."
              ]
            }
          ]
        },
        {
          "title": "Somme et maximum",
          "summary": "Calculer la somme des éléments et trouver la plus grande valeur d'un tableau.",
          "estMinutes": 22,
          "steps": [
            {
              "kind": "prose",
              "title": "Le motif de l'accumulateur",
              "body": "<p>Pour <strong>additionner tous les éléments</strong> d'un tableau, on utilise un <em>accumulateur</em> : une variable (souvent appelée <code>somme</code>) qu'on met d'abord à <code>0</code>, puis à laquelle on ajoute chaque case pendant le parcours. À la fin, elle contient le total.</p><p>C'est un schéma extrêmement courant en programmation : initialiser, parcourir, accumuler, afficher.</p>"
            },
            {
              "kind": "prose",
              "title": "Chercher le maximum",
              "body": "<p>Pour trouver la <strong>plus grande valeur</strong>, on suppose au départ que le maximum est le premier élément. Puis on parcourt le tableau : chaque fois qu'on rencontre une valeur <strong>plus grande</strong> que le maximum actuel, on met à jour le maximum. À la fin, on a la plus grande valeur. Le même principe (avec <code>&lt;</code>) permet de trouver le minimum.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Somme puis maximum",
              "code": "public class Main {\n    public static void main(String[] args) {\n        int[] t = {3, 9, 4};\n        int somme = 0;\n        for (int i = 0; i < t.length; i++) {\n            somme = somme + t[i];\n        }\n        int max = t[0];\n        for (int i = 1; i < t.length; i++) {\n            if (t[i] > max) {\n                max = t[i];\n            }\n        }\n        System.out.println(\"Somme : \" + somme);\n        System.out.println(\"Max : \" + max);\n    }\n}\n// Somme = 3+9+4 = 16 ; Max = 9\n// Sortie :\n// Somme : 16\n// Max : 9"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Calcul d'une somme avec accumulateur. Prédis la sortie.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int[] t = {2, 4, 6};\n        int somme = 0;\n        for (int i = 0; i < t.length; i++) {\n            somme = somme + t[i];\n        }\n        System.out.println(somme);\n    }\n}",
              "expectedOutput": "12",
              "hints": [
                "On part de 0 puis on ajoute 2, 4 et 6.",
                "2 + 4 + 6 = 12."
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Recherche du maximum. Quelle est la sortie ?</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int[] t = {7, 2, 11, 5};\n        int max = t[0];\n        for (int i = 1; i < t.length; i++) {\n            if (t[i] > max) {\n                max = t[i];\n            }\n        }\n        System.out.println(\"Max = \" + max);\n    }\n}",
              "expectedOutput": "Max = 11",
              "hints": [
                "max commence à 7, puis on garde la plus grande valeur rencontrée.",
                "La plus grande valeur du tableau est 11."
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>On calcule une moyenne entière (rappelle-toi de la division entière). Prédis la sortie.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int[] t = {10, 20, 30};\n        int somme = 0;\n        for (int i = 0; i < t.length; i++) {\n            somme = somme + t[i];\n        }\n        int moyenne = somme / t.length;\n        System.out.println(\"Moyenne : \" + moyenne);\n    }\n}",
              "expectedOutput": "Moyenne : 20",
              "hints": [
                "La somme vaut 60 et length vaut 3.",
                "60 / 3 = 20."
              ]
            }
          ]
        },
        {
          "title": "Recherche et tri",
          "summary": "Rechercher une valeur dans un tableau et comprendre le tri à bulles.",
          "estMinutes": 25,
          "steps": [
            {
              "kind": "prose",
              "title": "La recherche d'une valeur",
              "body": "<p>Pour savoir si une valeur est <strong>présente</strong> dans un tableau, on le parcourt et on compare chaque case à la valeur cherchée. On peut utiliser un drapeau <code>boolean trouve</code> qui passe à <code>true</code> dès qu'on la rencontre. C'est la <em>recherche séquentielle</em> : simple et efficace sur de petits tableaux.</p>"
            },
            {
              "kind": "prose",
              "title": "Le tri à bulles",
              "body": "<p><strong>Trier</strong>, c'est ranger les valeurs dans l'ordre (croissant par exemple). Le <strong>tri à bulles</strong> est l'algorithme le plus simple à comprendre : on compare deux cases voisines et, si elles sont dans le mauvais ordre, on les <strong>échange</strong>. En répétant ces passages, les grandes valeurs « remontent » comme des bulles vers la fin du tableau.</p><p>Pour échanger deux cases, on utilise une variable temporaire : on garde la première valeur de côté, on copie la deuxième dans la première, puis on remet la valeur gardée dans la deuxième.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Tri à bulles complet",
              "code": "public class Main {\n    public static void main(String[] args) {\n        int[] t = {3, 1, 2};\n        for (int i = 0; i < t.length - 1; i++) {\n            for (int j = 0; j < t.length - 1 - i; j++) {\n                if (t[j] > t[j + 1]) {\n                    int temp = t[j];\n                    t[j] = t[j + 1];\n                    t[j + 1] = temp;\n                }\n            }\n        }\n        for (int i = 0; i < t.length; i++) {\n            System.out.println(t[i]);\n        }\n    }\n}\n// Le tableau {3,1,2} devient {1,2,3}\n// Sortie :\n// 1\n// 2\n// 3"
            },
            {
              "kind": "exercise",
              "prompt": "<p>Recherche avec un drapeau booléen. Prédis la sortie.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int[] t = {4, 8, 15, 16};\n        int cible = 15;\n        boolean trouve = false;\n        for (int i = 0; i < t.length; i++) {\n            if (t[i] == cible) {\n                trouve = true;\n            }\n        }\n        System.out.println(trouve);\n    }\n}",
              "expectedOutput": "true",
              "hints": [
                "La cible 15 est bien présente dans le tableau.",
                "Le drapeau passe à true, donc on affiche true."
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>On compte combien de valeurs dépassent un seuil. Quelle est la sortie ?</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int[] t = {5, 12, 3, 20, 8};\n        int compteur = 0;\n        for (int i = 0; i < t.length; i++) {\n            if (t[i] > 10) {\n                compteur = compteur + 1;\n            }\n        }\n        System.out.println(\"Au dessus de 10 : \" + compteur);\n    }\n}",
              "expectedOutput": "Au dessus de 10 : 2",
              "hints": [
                "On regarde les valeurs strictement supérieures à 10.",
                "Ce sont 12 et 20, soit 2 valeurs."
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Un échange de deux cases avec une variable temporaire. Prédis la sortie.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int[] t = {1, 2};\n        int temp = t[0];\n        t[0] = t[1];\n        t[1] = temp;\n        System.out.println(t[0]);\n        System.out.println(t[1]);\n    }\n}",
              "expectedOutput": "2\n1",
              "hints": [
                "temp garde l'ancienne valeur de t[0] (1).",
                "Après l'échange, t[0] vaut 2 et t[1] vaut 1."
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Un tri à bulles complet sur quatre valeurs. Donne la sortie complète.</p>",
              "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int[] t = {4, 2, 5, 1};\n        for (int i = 0; i < t.length - 1; i++) {\n            for (int j = 0; j < t.length - 1 - i; j++) {\n                if (t[j] > t[j + 1]) {\n                    int temp = t[j];\n                    t[j] = t[j + 1];\n                    t[j + 1] = temp;\n                }\n            }\n        }\n        for (int i = 0; i < t.length; i++) {\n            System.out.print(t[i]);\n        }\n        System.out.println();\n    }\n}",
              "expectedOutput": "1245",
              "hints": [
                "Le tri à bulles range les valeurs dans l'ordre croissant.",
                "{4,2,5,1} trié donne 1, 2, 4, 5, affichés collés : 1245."
              ]
            }
          ]
        }
      ]
    },
    {
      "title": "Programmation orientée objet",
      "summary": "Créer tes propres types avec des classes : attributs, constructeurs, méthodes, objets et héritage.",
      "lessons": [
        {
          "title": "Classes et objets",
          "summary": "Définir une classe avec des attributs et un constructeur, puis créer des objets avec new.",
          "estMinutes": 25,
          "steps": [
            {
              "kind": "prose",
              "title": "Qu'est-ce que la POO ?",
              "body": "<p>Java est avant tout un langage <strong>orienté objet</strong>. L'idée : représenter les choses du monde réel par des <strong>objets</strong>. Un objet « Chien » a des <em>caractéristiques</em> (un nom, un âge) et peut <em>faire</em> des actions (aboyer).</p><p>Une <strong>classe</strong> est le <em>plan</em> (le moule) qui décrit à quoi ressemblent ces objets. Les caractéristiques s'appellent des <strong>attributs</strong> et les actions des <strong>méthodes</strong>.</p>"
            },
            {
              "kind": "prose",
              "title": "Le constructeur et new",
              "body": "<p>Le <strong>constructeur</strong> est une méthode spéciale qui porte le <strong>même nom que la classe</strong>. Il sert à <em>construire</em> un objet en remplissant ses attributs au départ. Le mot-clé <code>this</code> désigne « l'objet en cours de création » : <code>this.nom = nom;</code> range la valeur reçue dans l'attribut.</p><p>Pour créer un objet à partir de la classe, on utilise le mot-clé <code>new</code> : <code>Chien rex = new Chien(\"Rex\", 3);</code>. On peut ensuite lire ses attributs avec un point : <code>rex.nom</code>.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Une classe Chien avec un constructeur",
              "code": "class Chien {\n    String nom;\n    int age;\n\n    Chien(String nom, int age) {\n        this.nom = nom;\n        this.age = age;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Chien rex = new Chien(\"Rex\", 3);\n        System.out.println(rex.nom);\n        System.out.println(rex.age);\n    }\n}\n// Sortie :\n// Rex\n// 3"
            },
            {
              "kind": "exercise",
              "prompt": "<p>On crée un objet et on lit ses attributs. Prédis la sortie.</p>",
              "starterCode": "class Point {\n    int x;\n    int y;\n    Point(int x, int y) {\n        this.x = x;\n        this.y = y;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Point p = new Point(2, 5);\n        System.out.println(p.x);\n        System.out.println(p.y);\n    }\n}",
              "expectedOutput": "2\n5",
              "hints": [
                "Le constructeur range 2 dans x et 5 dans y.",
                "On affiche d'abord p.x puis p.y."
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>On crée deux objets indépendants à partir de la même classe. Donne la sortie.</p>",
              "starterCode": "class Eleve {\n    String nom;\n    int note;\n    Eleve(String nom, int note) {\n        this.nom = nom;\n        this.note = note;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Eleve a = new Eleve(\"Zoe\", 18);\n        Eleve b = new Eleve(\"Max\", 12);\n        System.out.println(a.nom + \" : \" + a.note);\n        System.out.println(b.nom + \" : \" + b.note);\n    }\n}",
              "expectedOutput": "Zoe : 18\nMax : 12",
              "hints": [
                "a et b sont deux objets distincts avec leurs propres valeurs.",
                "On affiche le nom, « : », puis la note de chacun."
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>On modifie un attribut après la création de l'objet. Quelle est la sortie ?</p>",
              "starterCode": "class Compteur {\n    int valeur;\n    Compteur(int valeur) {\n        this.valeur = valeur;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Compteur c = new Compteur(0);\n        c.valeur = c.valeur + 5;\n        c.valeur = c.valeur + 5;\n        System.out.println(c.valeur);\n    }\n}",
              "expectedOutput": "10",
              "hints": [
                "valeur part de 0, puis on ajoute 5 deux fois.",
                "0 + 5 + 5 = 10."
              ]
            }
          ]
        },
        {
          "title": "Les méthodes et toString",
          "summary": "Ajouter des comportements à une classe avec des méthodes, et personnaliser l'affichage avec toString.",
          "estMinutes": 22,
          "steps": [
            {
              "kind": "prose",
              "title": "Les méthodes d'un objet",
              "body": "<p>Une <strong>méthode</strong> est une action que l'objet sait faire. Elle peut utiliser les attributs de l'objet. Une méthode peut <em>renvoyer</em> une valeur avec le mot-clé <code>return</code>, ou ne rien renvoyer (type <code>void</code>) et simplement faire quelque chose comme afficher du texte.</p><p>On appelle une méthode sur un objet avec un point : <code>rex.aboyer();</code>. Regrouper les données (attributs) et les actions (méthodes) dans la même classe, c'est tout l'intérêt de la POO : le code est mieux organisé.</p>"
            },
            {
              "kind": "prose",
              "title": "La méthode toString",
              "body": "<p>Quand on affiche un objet, Java cherche une méthode spéciale nommée <code>toString()</code> qui doit renvoyer un texte décrivant l'objet. Si tu l'écris toi-même, tu décides comment ton objet apparaît à l'écran. C'est pratique pour afficher un objet de façon lisible avec un simple <code>System.out.println(monObjet);</code>.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Méthodes et toString",
              "code": "class Rectangle {\n    int largeur;\n    int hauteur;\n    Rectangle(int largeur, int hauteur) {\n        this.largeur = largeur;\n        this.hauteur = hauteur;\n    }\n    int aire() {\n        return largeur * hauteur;\n    }\n    public String toString() {\n        return \"Rectangle \" + largeur + \"x\" + hauteur;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Rectangle r = new Rectangle(4, 3);\n        System.out.println(r);\n        System.out.println(\"Aire : \" + r.aire());\n    }\n}\n// Sortie :\n// Rectangle 4x3\n// Aire : 12"
            },
            {
              "kind": "exercise",
              "prompt": "<p>On appelle une méthode qui renvoie une valeur. Prédis la sortie.</p>",
              "starterCode": "class Carre {\n    int cote;\n    Carre(int cote) {\n        this.cote = cote;\n    }\n    int aire() {\n        return cote * cote;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Carre c = new Carre(5);\n        System.out.println(c.aire());\n    }\n}",
              "expectedOutput": "25",
              "hints": [
                "La méthode aire renvoie cote * cote.",
                "5 * 5 = 25."
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>Une méthode void qui affiche du texte. Quelle est la sortie ?</p>",
              "starterCode": "class Chien {\n    String nom;\n    Chien(String nom) {\n        this.nom = nom;\n    }\n    void aboyer() {\n        System.out.println(nom + \" fait Wouf\");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Chien rex = new Chien(\"Rex\");\n        rex.aboyer();\n        rex.aboyer();\n    }\n}",
              "expectedOutput": "Rex fait Wouf\nRex fait Wouf",
              "hints": [
                "La méthode aboyer affiche le nom suivi de « fait Wouf ».",
                "On l'appelle deux fois, donc deux lignes identiques."
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>On affiche directement un objet : c'est toString qui décide. Prédis la sortie.</p>",
              "starterCode": "class Personne {\n    String nom;\n    int age;\n    Personne(String nom, int age) {\n        this.nom = nom;\n        this.age = age;\n    }\n    public String toString() {\n        return nom + \" (\" + age + \" ans)\";\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Personne p = new Personne(\"Lina\", 30);\n        System.out.println(p);\n    }\n}",
              "expectedOutput": "Lina (30 ans)",
              "hints": [
                "toString renvoie le nom, puis l'âge entre parenthèses.",
                "On obtient « Lina (30 ans) »."
              ]
            }
          ]
        },
        {
          "title": "L'héritage",
          "summary": "Réutiliser et étendre une classe existante avec extends et super.",
          "estMinutes": 24,
          "steps": [
            {
              "kind": "prose",
              "title": "Pourquoi l'héritage ?",
              "body": "<p>L'<strong>héritage</strong> permet de créer une nouvelle classe à partir d'une classe existante, pour <strong>réutiliser</strong> son code sans le recopier. La classe de départ s'appelle la <em>classe mère</em> (ou parente), la nouvelle la <em>classe fille</em>.</p><p>On écrit <code>class Chat extends Animal</code> : <code>Chat</code> hérite alors de tous les attributs et méthodes d'<code>Animal</code>, et peut en ajouter de nouveaux. C'est très utile quand plusieurs classes partagent des points communs : on met le commun dans la mère.</p>"
            },
            {
              "kind": "prose",
              "title": "super et la redéfinition",
              "body": "<p>Dans le constructeur de la fille, le mot-clé <code>super(...)</code> appelle le constructeur de la mère pour initialiser la partie héritée. La fille peut aussi <strong>redéfinir</strong> une méthode de la mère (lui donner un nouveau comportement) : c'est le cas typique de <code>toString()</code> redéfini dans chaque classe.</p>"
            },
            {
              "kind": "code-sample",
              "title": "Animal et Chat",
              "code": "class Animal {\n    String nom;\n    Animal(String nom) {\n        this.nom = nom;\n    }\n    void presenter() {\n        System.out.println(\"Je suis \" + nom);\n    }\n}\n\nclass Chat extends Animal {\n    Chat(String nom) {\n        super(nom);\n    }\n    void miauler() {\n        System.out.println(nom + \" fait Miaou\");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Chat felix = new Chat(\"Felix\");\n        felix.presenter();\n        felix.miauler();\n    }\n}\n// presenter est herite d'Animal ; miauler appartient a Chat\n// Sortie :\n// Je suis Felix\n// Felix fait Miaou"
            },
            {
              "kind": "exercise",
              "prompt": "<p>La classe fille utilise une méthode héritée de la mère. Prédis la sortie.</p>",
              "starterCode": "class Vehicule {\n    int roues;\n    Vehicule(int roues) {\n        this.roues = roues;\n    }\n    void afficher() {\n        System.out.println(\"Roues : \" + roues);\n    }\n}\n\nclass Voiture extends Vehicule {\n    Voiture() {\n        super(4);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Voiture v = new Voiture();\n        v.afficher();\n    }\n}",
              "expectedOutput": "Roues : 4",
              "hints": [
                "super(4) range 4 dans l'attribut roues hérité.",
                "afficher (héritée) montre « Roues : 4 »."
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>La fille ajoute sa propre méthode en plus de celle héritée. Donne la sortie.</p>",
              "starterCode": "class Personne {\n    String nom;\n    Personne(String nom) {\n        this.nom = nom;\n    }\n    void direNom() {\n        System.out.println(\"Nom : \" + nom);\n    }\n}\n\nclass Etudiant extends Personne {\n    String ecole;\n    Etudiant(String nom, String ecole) {\n        super(nom);\n        this.ecole = ecole;\n    }\n    void direEcole() {\n        System.out.println(\"Ecole : \" + ecole);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Etudiant e = new Etudiant(\"Sam\", \"BTS\");\n        e.direNom();\n        e.direEcole();\n    }\n}",
              "expectedOutput": "Nom : Sam\nEcole : BTS",
              "hints": [
                "direNom vient de la classe mère Personne.",
                "direEcole est ajoutée par la classe fille Etudiant."
              ]
            },
            {
              "kind": "exercise",
              "prompt": "<p>La fille <strong>redéfinit</strong> une méthode de la mère. Quelle version s'exécute ? Prédis la sortie.</p>",
              "starterCode": "class Animal {\n    void crier() {\n        System.out.println(\"Cri generique\");\n    }\n}\n\nclass Chien extends Animal {\n    void crier() {\n        System.out.println(\"Wouf\");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Animal a = new Animal();\n        Chien c = new Chien();\n        a.crier();\n        c.crier();\n    }\n}",
              "expectedOutput": "Cri generique\nWouf",
              "hints": [
                "a est un Animal : il utilise la méthode de base.",
                "c est un Chien : sa version redéfinie de crier affiche « Wouf »."
              ]
            }
          ]
        }
      ]
    }
  ]
};

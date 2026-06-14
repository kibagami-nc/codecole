export const EXAM_PHP = {
  "chapters": [
    {
      "exercises": [
        {
          "variants": [
            {
              "prompt": "<p>Lis ce programme et prédis EXACTEMENT ce qu'il affiche.</p>",
              "starterCode": "<?php\necho \"Bienvenue\";\n?>",
              "expectedOutput": "Bienvenue"
            },
            {
              "prompt": "<p>Que va afficher ce programme ?</p>",
              "starterCode": "<?php\necho \"Coucou\";\n?>",
              "expectedOutput": "Coucou"
            },
            {
              "prompt": "<p>Prédis la sortie EXACTE de ce programme.</p>",
              "starterCode": "<?php\necho \"Hello\";\n?>",
              "expectedOutput": "Hello"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Plusieurs <code>echo</code> se suivent. Que s'affiche-t-il ?</p>",
              "starterCode": "<?php\necho \"Je\";\necho \" code\";\necho \" bien\";\n?>",
              "expectedOutput": "Je code bien"
            },
            {
              "prompt": "<p>Attention aux espaces. Prédis la sortie.</p>",
              "starterCode": "<?php\necho \"Site\";\necho \" web\";\n?>",
              "expectedOutput": "Site web"
            },
            {
              "prompt": "<p>Que va afficher ce programme ?</p>",
              "starterCode": "<?php\necho \"Bonne\";\necho \" \";\necho \"journee\";\n?>",
              "expectedOutput": "Bonne journee"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Le caractère <code>\\n</code> crée un retour à la ligne. Prédis la sortie EXACTE.</p>",
              "starterCode": "<?php\necho \"Haut\\n\";\necho \"Bas\";\n?>",
              "expectedOutput": "Haut\nBas"
            },
            {
              "prompt": "<p>Prédis la sortie EXACTE (attention aux \\n).</p>",
              "starterCode": "<?php\necho \"X\\n\";\necho \"Y\\n\";\necho \"Z\";\n?>",
              "expectedOutput": "X\nY\nZ"
            },
            {
              "prompt": "<p>Où se place le saut de ligne ? Prédis la sortie.</p>",
              "starterCode": "<?php\necho \"a\";\necho \"b\\n\";\necho \"c\";\n?>",
              "expectedOutput": "ab\nc"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Attention aux commentaires : que reste-t-il affiché ?</p>",
              "starterCode": "<?php\necho \"Debut\\n\";\n// echo \"Milieu\";\necho \"Fin\";\n?>",
              "expectedOutput": "Debut\nFin"
            },
            {
              "prompt": "<p>Un commentaire <code>#</code> est aussi ignoré. Prédis la sortie.</p>",
              "starterCode": "<?php\necho \"Oui\\n\";\n# echo \"Non\";\necho \"Encore\";\n?>",
              "expectedOutput": "Oui\nEncore"
            },
            {
              "prompt": "<p>Que va afficher ce programme commenté ?</p>",
              "starterCode": "<?php\n// echo \"cache 1\";\necho \"montre\";\n# echo \"cache 2\";\n?>",
              "expectedOutput": "montre"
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
              "prompt": "<p>Prédis la sortie de ce programme.</p>",
              "starterCode": "<?php\n$pays = \"France\";\necho $pays;\n?>",
              "expectedOutput": "France"
            },
            {
              "prompt": "<p>Que s'affiche-t-il ?</p>",
              "starterCode": "<?php\n$couleur = \"bleu\";\necho $couleur;\n?>",
              "expectedOutput": "bleu"
            },
            {
              "prompt": "<p>Prédis le contenu affiché de la variable.</p>",
              "starterCode": "<?php\n$message = \"Salut tout le monde\";\necho $message;\n?>",
              "expectedOutput": "Salut tout le monde"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Une variable peut changer de valeur. Que s'affiche-t-il ?</p>",
              "starterCode": "<?php\n$n = 2;\n$n = 9;\necho $n;\n?>",
              "expectedOutput": "9"
            },
            {
              "prompt": "<p>La dernière affectation l'emporte. Prédis la sortie.</p>",
              "starterCode": "<?php\n$val = 100;\n$val = 7;\necho $val;\n?>",
              "expectedOutput": "7"
            },
            {
              "prompt": "<p>Que va afficher ce programme ?</p>",
              "starterCode": "<?php\n$t = \"matin\";\n$t = \"soir\";\necho $t;\n?>",
              "expectedOutput": "soir"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Un calcul rangé dans une variable. Que vaut le résultat ?</p>",
              "starterCode": "<?php\n$a = 6;\n$b = 9;\n$c = $a + $b;\necho $c;\n?>",
              "expectedOutput": "15"
            },
            {
              "prompt": "<p>Une multiplication. Prédis la sortie.</p>",
              "starterCode": "<?php\n$x = 4;\n$y = 5;\necho $x * $y;\n?>",
              "expectedOutput": "20"
            },
            {
              "prompt": "<p>Une soustraction entre variables. Que s'affiche-t-il ?</p>",
              "starterCode": "<?php\n$prix = 50;\n$remise = 12;\necho $prix - $remise;\n?>",
              "expectedOutput": "38"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Concaténation avec le point. Prédis la sortie.</p>",
              "starterCode": "<?php\n$nom = \"Martin\";\necho \"Mme \" . $nom;\n?>",
              "expectedOutput": "Mme Martin"
            },
            {
              "prompt": "<p>Avec l'interpolation dans les guillemets doubles, que s'affiche-t-il ?</p>",
              "starterCode": "<?php\n$fruit = \"banane\";\necho \"Je mange une $fruit\";\n?>",
              "expectedOutput": "Je mange une banane"
            },
            {
              "prompt": "<p>Piège : les guillemets SIMPLES n'interprètent pas les variables.</p>",
              "starterCode": "<?php\n$n = 8;\necho 'Total : $n';\n?>",
              "expectedOutput": "Total : $n"
            },
            {
              "prompt": "<p>On colle plusieurs morceaux. Que va afficher ce programme ?</p>",
              "starterCode": "<?php\n$a = \"Web\";\n$b = \"Dev\";\necho $a . $b . \"42\";\n?>",
              "expectedOutput": "WebDev42"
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
              "prompt": "<p>Prédis la branche exécutée selon la valeur donnée.</p>",
              "starterCode": "<?php\n$temp = 30;\nif ($temp > 25) {\n  echo \"Chaud\";\n} else {\n  echo \"Frais\";\n}\n?>",
              "expectedOutput": "Chaud"
            },
            {
              "prompt": "<p>Quelle branche s'exécute ici ?</p>",
              "starterCode": "<?php\n$age = 15;\nif ($age >= 18) {\n  echo \"Adulte\";\n} else {\n  echo \"Jeune\";\n}\n?>",
              "expectedOutput": "Jeune"
            },
            {
              "prompt": "<p>Attention : <code>==</code> compare. Que s'affiche-t-il ?</p>",
              "starterCode": "<?php\n$code = 7;\nif ($code == 7) {\n  echo \"ok\";\n} else {\n  echo \"non\";\n}\n?>",
              "expectedOutput": "ok"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Avec <code>elseif</code>, que s'affiche-t-il ?</p>",
              "starterCode": "<?php\n$note = 8;\nif ($note >= 16) {\n  echo \"Tres bien\";\n} elseif ($note >= 10) {\n  echo \"Passable\";\n} else {\n  echo \"Insuffisant\";\n}\n?>",
              "expectedOutput": "Insuffisant"
            },
            {
              "prompt": "<p>Trois branches possibles. Prédis la sortie.</p>",
              "starterCode": "<?php\n$x = -4;\nif ($x > 0) {\n  echo \"positif\";\n} elseif ($x < 0) {\n  echo \"negatif\";\n} else {\n  echo \"nul\";\n}\n?>",
              "expectedOutput": "negatif"
            },
            {
              "prompt": "<p>La première condition vraie gagne. Que s'affiche-t-il ?</p>",
              "starterCode": "<?php\n$h = 12;\nif ($h < 12) {\n  echo \"matin\";\n} elseif ($h < 18) {\n  echo \"apres-midi\";\n} else {\n  echo \"soir\";\n}\n?>",
              "expectedOutput": "apres-midi"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Prédis la sortie de cette boucle for.</p>",
              "starterCode": "<?php\nfor ($i = 1; $i <= 5; $i++) {\n  echo $i;\n}\n?>",
              "expectedOutput": "12345"
            },
            {
              "prompt": "<p>Une boucle while qui décompte. Que va-t-elle afficher ?</p>",
              "starterCode": "<?php\n$n = 4;\nwhile ($n > 0) {\n  echo $n;\n  $n = $n - 1;\n}\n?>",
              "expectedOutput": "4321"
            },
            {
              "prompt": "<p>Une boucle qui additionne. Que vaut le résultat affiché ?</p>",
              "starterCode": "<?php\n$somme = 0;\nfor ($i = 1; $i <= 4; $i++) {\n  $somme = $somme + $i;\n}\necho $somme;\n?>",
              "expectedOutput": "10"
            },
            {
              "prompt": "<p>Attention au saut de ligne. Prédis la sortie EXACTE.</p>",
              "starterCode": "<?php\nfor ($i = 1; $i <= 3; $i++) {\n  echo \"Etape $i\\n\";\n}\n?>",
              "expectedOutput": "Etape 1\nEtape 2\nEtape 3"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Prédis la sortie EXACTE de ce foreach.</p>",
              "starterCode": "<?php\n$valeurs = [5, 15, 25];\nforeach ($valeurs as $v) {\n  echo $v . \"\\n\";\n}\n?>",
              "expectedOutput": "5\n15\n25"
            },
            {
              "prompt": "<p>Une somme cumulée avec foreach. Que vaut le total ?</p>",
              "starterCode": "<?php\n$points = [4, 4, 2];\n$total = 0;\nforeach ($points as $p) {\n  $total = $total + $p;\n}\necho $total;\n?>",
              "expectedOutput": "10"
            },
            {
              "prompt": "<p>Concaténation dans une boucle. Prédis la sortie.</p>",
              "starterCode": "<?php\n$lettres = [\"O\", \"K\", \"!\"];\n$mot = \"\";\nforeach ($lettres as $l) {\n  $mot = $mot . $l;\n}\necho $mot;\n?>",
              "expectedOutput": "OK!"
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
              "prompt": "<p>Rappel : l'index commence à 0. Prédis la sortie.</p>",
              "starterCode": "<?php\n$mois = [\"janvier\", \"fevrier\", \"mars\"];\necho $mois[2];\n?>",
              "expectedOutput": "mars"
            },
            {
              "prompt": "<p>Quel élément est affiché ?</p>",
              "starterCode": "<?php\n$animaux = [\"chien\", \"chat\", \"lapin\"];\necho $animaux[0];\n?>",
              "expectedOutput": "chien"
            },
            {
              "prompt": "<p>Prédis l'élément à l'index demandé.</p>",
              "starterCode": "<?php\n$notes = [12, 8, 15, 19];\necho $notes[3];\n?>",
              "expectedOutput": "19"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Accès par clé dans un tableau associatif.</p>",
              "starterCode": "<?php\n$livre = [\"titre\" => \"PHP facile\", \"pages\" => 200];\necho $livre[\"titre\"];\n?>",
              "expectedOutput": "PHP facile"
            },
            {
              "prompt": "<p>Lis la valeur reliée à la clé. Que s'affiche-t-il ?</p>",
              "starterCode": "<?php\n$user = [\"nom\" => \"Lola\", \"age\" => 22];\necho $user[\"age\"];\n?>",
              "expectedOutput": "22"
            },
            {
              "prompt": "<p>On combine accès et concaténation. Prédis la sortie.</p>",
              "starterCode": "<?php\n$ville = [\"nom\" => \"Nice\", \"region\" => \"PACA\"];\necho $ville[\"nom\"] . \" en \" . $ville[\"region\"];\n?>",
              "expectedOutput": "Nice en PACA"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>La fonction <code>count</code> compte les éléments. Que s'affiche-t-il ?</p>",
              "starterCode": "<?php\n$panier = [3, 7, 1, 4, 9];\necho count($panier);\n?>",
              "expectedOutput": "5"
            },
            {
              "prompt": "<p>Prédis la sortie de count.</p>",
              "starterCode": "<?php\n$invites = [\"Tom\", \"Sara\", \"Ali\"];\necho count($invites);\n?>",
              "expectedOutput": "3"
            },
            {
              "prompt": "<p>Combien d'éléments dans ce tableau ?</p>",
              "starterCode": "<?php\n$vide = [42];\necho count($vide);\n?>",
              "expectedOutput": "1"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Prédis ce qu'affiche l'appel de cette fonction.</p>",
              "starterCode": "<?php\nfunction tripler($n) {\n  return $n * 3;\n}\necho tripler(6);\n?>",
              "expectedOutput": "18"
            },
            {
              "prompt": "<p>Une fonction qui construit du texte. Que s'affiche-t-il ?</p>",
              "starterCode": "<?php\nfunction bienvenue($nom) {\n  return \"Salut \" . $nom;\n}\necho bienvenue(\"Max\");\n?>",
              "expectedOutput": "Salut Max"
            },
            {
              "prompt": "<p>On appelle la fonction deux fois. Prédis la sortie EXACTE.</p>",
              "starterCode": "<?php\nfunction cube($x) {\n  return $x * $x * $x;\n}\necho cube(2);\necho \"\\n\";\necho cube(3);\n?>",
              "expectedOutput": "8\n27"
            },
            {
              "prompt": "<p>Une fonction avec une condition. Que va-t-elle renvoyer ?</p>",
              "starterCode": "<?php\nfunction signe($n) {\n  if ($n >= 0) {\n    return \"positif\";\n  }\n  return \"negatif\";\n}\necho signe(-3);\n?>",
              "expectedOutput": "negatif"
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
              "prompt": "<p>Prédis la sortie de ce programme orienté objet.</p>",
              "starterCode": "<?php\nclass Telephone {\n  public $marque = \"Nokia\";\n}\n$t = new Telephone();\necho $t->marque;\n?>",
              "expectedOutput": "Nokia"
            },
            {
              "prompt": "<p>Une méthode utilise <code>$this</code>. Que s'affiche-t-il ?</p>",
              "starterCode": "<?php\nclass Reservoir {\n  public $niveau = 75;\n  public function lire() {\n    return $this->niveau;\n  }\n}\n$r = new Reservoir();\necho $r->lire();\n?>",
              "expectedOutput": "75"
            },
            {
              "prompt": "<p>On modifie une propriété de l'extérieur. Prédis la sortie.</p>",
              "starterCode": "<?php\nclass Score {\n  public $points = 0;\n}\n$s = new Score();\n$s->points = 120;\necho $s->points;\n?>",
              "expectedOutput": "120"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>Le constructeur reçoit une valeur. Prédis la sortie.</p>",
              "starterCode": "<?php\nclass Fleur {\n  public $couleur;\n  public function __construct($couleur) {\n    $this->couleur = $couleur;\n  }\n}\n$f = new Fleur(\"rouge\");\necho $f->couleur;\n?>",
              "expectedOutput": "rouge"
            },
            {
              "prompt": "<p>Le constructeur initialise, la méthode calcule. Que s'affiche-t-il ?</p>",
              "starterCode": "<?php\nclass Compte {\n  public $solde;\n  public function __construct($solde) {\n    $this->solde = $solde;\n  }\n  public function apresDepot() {\n    return $this->solde + 50;\n  }\n}\n$c = new Compte(100);\necho $c->apresDepot();\n?>",
              "expectedOutput": "150"
            },
            {
              "prompt": "<p>Un constructeur avec deux paramètres. Prédis la sortie EXACTE.</p>",
              "starterCode": "<?php\nclass Date {\n  public $jour;\n  public $mois;\n  public function __construct($jour, $mois) {\n    $this->jour = $jour;\n    $this->mois = $mois;\n  }\n  public function afficher() {\n    return $this->jour . \"/\" . $this->mois;\n  }\n}\n$d = new Date(14, 7);\necho $d->afficher();\n?>",
              "expectedOutput": "14/7"
            }
          ]
        },
        {
          "variants": [
            {
              "prompt": "<p>La classe fille utilise une méthode héritée. Prédis la sortie.</p>",
              "starterCode": "<?php\nclass Oiseau {\n  public function voler() {\n    return \"Je vole\";\n  }\n}\nclass Aigle extends Oiseau {\n}\n$a = new Aigle();\necho $a->voler();\n?>",
              "expectedOutput": "Je vole"
            },
            {
              "prompt": "<p>L'héritage transmet aussi les propriétés. Que s'affiche-t-il ?</p>",
              "starterCode": "<?php\nclass Forme {\n  public $cote = \"carre\";\n}\nclass Rectangle extends Forme {\n}\n$r = new Rectangle();\necho $r->cote;\n?>",
              "expectedOutput": "carre"
            },
            {
              "prompt": "<p>La fille combine constructeur hérité et méthode propre. Prédis la sortie EXACTE.</p>",
              "starterCode": "<?php\nclass Employe {\n  public $nom;\n  public function __construct($nom) {\n    $this->nom = $nom;\n  }\n  public function presenter() {\n    return \"Employe : \" . $this->nom;\n  }\n}\nclass Manager extends Employe {\n  public function diriger() {\n    return $this->nom . \" dirige\";\n  }\n}\n$m = new Manager(\"Paul\");\necho $m->presenter();\necho \"\\n\";\necho $m->diriger();\n?>",
              "expectedOutput": "Employe : Paul\nPaul dirige"
            }
          ]
        }
      ]
    }
  ]
};

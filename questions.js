// ============================================================
//  CONTENU DU PARCOURS  —  c'est le seul fichier à modifier
//  pour ajouter ou changer des questions.
//
//  Un thème = un ensemble d'affiches (1 affiche = 1 question).
//  Chaque bonne réponse débloque une lettre du "mot mystère".
//
//  Champs d'une question :
//   id          numéro de l'affiche (1, 2, 3...) sans trou
//   lettre      lettre débloquée si bonne réponse
//   enonce      la question
//   options     les réponses proposées (2 à 5)
//   bonne       position de la bonne réponse (0 = la première)
//   explication affichée après la réponse
//   indice      où trouver l'affiche suivante (facultatif)
//   variantes   question différente selon le statut (AS / IDE), facultatif
//
//  ⚠ Contenu d'exemple à faire valider par l'équipe pédagogique
//  (référentiels et protocoles de l'établissement).
// ============================================================

window.PARCOURS = {

  hygiene: {
    titre: "Hygiène des mains",
    emoji: "🧼",
    mot: "MAINS",
    questions: [
      {
        id: 1, lettre: "M",
        enonce: "Tes mains sont visiblement propres. Quel est le geste de référence avant un soin ?",
        options: [
          "Un lavage simple au savon et à l'eau",
          "Une friction avec une solution hydro-alcoolique (SHA)",
          "Un rinçage à l'eau seule",
          "Enfiler directement des gants"
        ],
        bonne: 1,
        explication: "La friction hydro-alcoolique est plus rapide, plus efficace et mieux tolérée par la peau. Le lavage au savon est réservé aux mains visiblement souillées.",
        indice: "Cherche l'affiche n°2 près du distributeur de SHA le plus proche de la salle de cours."
      },
      {
        id: 2, lettre: "A",
        enonce: "Combien de temps dure une friction hydro-alcoolique bien faite ?",
        options: [
          "Environ 5 secondes",
          "Environ 10 secondes",
          "Environ 30 secondes, jusqu'à séchage complet",
          "Au moins 2 minutes"
        ],
        bonne: 2,
        explication: "Il faut frictionner environ 30 secondes, jusqu'à ce que les mains soient sèches : paumes, dos des mains, espaces entre les doigts, dos des doigts, pouces et bouts des doigts.",
        indice: "L'affiche n°3 t'attend là où on range les tenues propres… ou presque."
      },
      {
        id: 3, lettre: "I",
        enonce: "Lequel de ces éléments est compatible avec un soin ?",
        options: [
          "Une alliance simple",
          "Une montre à bracelet",
          "Des ongles courts, sans vernis ni faux ongles",
          "Un vernis transparent"
        ],
        bonne: 2,
        explication: "En soins : avant-bras dégagés, aucun bijou (alliance, montre et bracelets compris), ongles courts, propres, sans vernis ni faux ongles. Les bijoux et les ongles abritent des micro-organismes.",
        indice: "L'affiche n°4 est près d'un lavabo. Ouvre l'œil !"
      },
      {
        id: 4, lettre: "N",
        enonce: "Parmi ces moments, lequel ne fait PAS partie des 5 indications de l'OMS pour l'hygiène des mains ?",
        options: [
          "Avant un contact avec le patient",
          "Avant un geste aseptique",
          "Après un risque d'exposition à un liquide biologique",
          "Avant de quitter le service en fin de poste"
        ],
        bonne: 3,
        explication: "Les 5 moments : avant le contact avec le patient, avant un geste aseptique, après un risque d'exposition à un liquide biologique, après le contact avec le patient, après le contact avec son environnement.",
        indice: "La dernière affiche est dans la salle de pratique, près des lits."
      },
      {
        id: 5, lettre: "S",
        enonce: "Tu termines la toilette d'un patient et tu sors de la chambre pour passer au suivant. Que fais-tu ?",
        options: [
          "Rien : je n'ai touché aucun produit à risque",
          "Je retire mes gants et je fais une friction avant de passer au patient suivant",
          "Je fais une friction seulement à la fin de ma journée",
          "Je change de gants et c'est suffisant"
        ],
        bonne: 1,
        explication: "Les gants ne remplacent jamais l'hygiène des mains : on les retire, puis on fait une friction après le contact avec le patient et son environnement.",
        variantes: {
          IDE: {
            enonce: "Tu vas poser un cathéter veineux périphérique. À quel moment fais-tu ta friction hydro-alcoolique ?",
            options: [
              "Seulement après avoir posé le cathéter",
              "Avant le geste aseptique, puis je mets les gants selon le protocole",
              "Jamais, puisque je porte des gants",
              "Seulement si mes mains sont visiblement sales"
            ],
            bonne: 1,
            explication: "C'est une indication « avant un geste aseptique » : friction avant le geste, puis port de gants selon le protocole. Les gants ne remplacent pas la friction."
          }
        }
      }
    ]
  },

  identito: {
    titre: "Identitovigilance",
    emoji: "🪪",
    mot: "ID",
    questions: [
      {
        id: 1, lettre: "I",
        enonce: "Un patient conscient arrive pour un soin. Comment vérifier son identité de façon fiable ?",
        options: [
          "Lui demander : « Vous êtes bien Monsieur Martin ? »",
          "Lui demander de dire lui-même son nom, son prénom et sa date de naissance",
          "Regarder le nom écrit sur la porte de la chambre",
          "Se fier à ce que t'a dit une collègue à la relève"
        ],
        bonne: 1,
        explication: "On pose une question ouverte : le patient donne lui-même son identité. Avec une question fermée, un patient fatigué ou confus répondra « oui » à tout.",
        indice: "L'affiche n°2 est tout près d'un bracelet… d'identification."
      },
      {
        id: 2, lettre: "D",
        enonce: "Le patient porte un bracelet d'identification. Que fais-tu ?",
        options: [
          "Rien de plus : le bracelet suffit",
          "Je compare le bracelet avec le dossier ou la prescription et avec ce que dit le patient",
          "Je n'en tiens pas compte si le patient parle",
          "Je demande confirmation à sa famille uniquement"
        ],
        bonne: 1,
        explication: "On croise les sources : ce que dit le patient, le bracelet et le dossier ou la prescription. Une seule source ne suffit pas à écarter une erreur d'identité."
      }
    ]
  }

};

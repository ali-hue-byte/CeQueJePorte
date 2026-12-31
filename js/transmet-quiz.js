/* Fichier : transmet-quiz.js
 * Rôle : Redirige vers la page de passage du quiz choisi dans la liste
 */

/**
 * Redirige vers "page" en passant le quiz choisi dans l'URL
 * 'logique-quiz.js' lit ce paramètre pour savoir quel quiz charger
 * @param {String} quizName Nom du quiz à transmettre
 * @param {String} page Nom de la page vers laquelle rediriger l'utilisateur
 * @param {Event} event Événement déclenché 
 */
function transmetQuizJson(quizName, page, event) {
    event.preventDefault();
    window.location.href = `${page}?quiz=${quizName}`;
}

/**
 * Charge et affiche les cartes des quiz disponibles
 */
async function chargerEtAfficherQuiz() {
  const nomsQuiz = await listerQuiz();
  const conteneur = document.querySelector(".liste-quiz");


  for(const nom of nomsQuiz){
    const quiz = await fetch(`json/quiz/${nom}`);
    if (!quiz.ok) throw new Error("Erreur de chargement : " + nom);

    const quizJSON = await quiz.json();

    const carte = document.createElement("li");
    const titreQuiz = document.createElement("h3");
    titreQuiz.textContent = quizJSON.nom;

    carte.append(titreQuiz);

    const bouton = document.createElement("a");
    bouton.classList.add("bouton-navigation");
    bouton.id = nom.replace(".json", "");
    bouton.textContent = "Commencer le quiz";
    bouton.addEventListener("click", (event) => {
        transmetQuizJson(bouton.id, "passer-quiz.html", event);
    });
    carte.append(bouton);

    if(quizJSON.couleur == "vert"){
        carte.classList.add("partager");
    }else if (quizJSON.couleur == "bleu"){
        carte.classList.add("clarifier");
    }else if (quizJSON.couleur == "peche"){
        carte.classList.add("respirer");
    }else{
        carte.classList.add("decharger");
    }
    conteneur.append(carte);
  }
}

/**
 * Liste les noms des quiz.
 * Cherche dans le dossier `json/quiz/` le sfichiers sous la forme `quiz-[NB]`, avec NB un entier,
 * en autorisant l'absence de 5 nombres consécutifs
 * 
 * @returns {Array} tableau contenant les noms des quiz
 */
async function listerQuiz() {
    const noms = [];
    const MAX_ABSENTS_DE_SUITE = 5;
    let absentsDeSuite = 0;

    for (let numero = 1; absentsDeSuite < MAX_ABSENTS_DE_SUITE; numero++) {
        const nom = `quiz-${numero}.json`;
        const reponse = await fetch(`json/quiz/${nom}`, { method: "HEAD" });

        if (!reponse.ok) {
            absentsDeSuite++;
            continue;
        }

        absentsDeSuite = 0;
        noms.push(nom);
    }

    return noms;
}

chargerEtAfficherQuiz();
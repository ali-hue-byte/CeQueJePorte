/**
 * Fichier : ressources.js
 * Rôle : Afficher les infos d'une ressource gratuite ou un produit
 */

// ---------- Récupération de l'ID visée ----------
const id = new URLSearchParams(document.location.search).get("id");

const lienRetour = document.getElementById("lien-retour");

/**
 * Récupère les infos de la ressource à partir du JSON `boutique-ressource.json`
 */
async function recup_R_Et_P() {
    var RP = await fetch('json/boutique-ressources.json');
    if (!RP.ok) throw new Error("Une erreur de chargement est apparu.");
    var data = await RP.json();
    affichage_R_Et_P(data[id]);
}


/**
 * Ajoute les informations de la ressource dans le HTML
 * 
 * @param {Object} dict Object contenant les informations d'une ressource ou produit
 */
async function affichage_R_Et_P(dict) {
    document.title = `Ce Que Je Porte : ${dict.titre}`;

    const meta = document.querySelector('meta[name="description"]');
    meta.setAttribute('content', dict.description);

    const vise = document.querySelector("#main");


    // ---------- Titre ----------
    var titre = document.createElement("h2");
    titre.textContent = dict.titre;

    var contenuHaut = document.createElement("div");
    contenuHaut.classList.add("bloc");


    // ---------- Image ----------
    var img = document.createElement("img");
    img.src = dict["sourceImg"];
    img.classList.add("image-Produit");
    img.classList.add("img-ombre");

    var contenu = document.createElement("div");
    contenu.classList.add("contenu");


    // ---------- Liste de caractéristiques ----------

    var liste = document.createElement("ul");
    var renseignement1 = document.createElement("li");

    renseignement1.textContent = dict.description;
    renseignement1.classList.add("renseignementProduit");


    var renseignement2 = document.createElement("li");
    renseignement2.textContent = "pages : " + dict.pages;
    renseignement2.classList.add("renseignementProduit");



    // ---------- Bouton Télécharger & lien Retour ----------
    var btnTelecharger = document.createElement("a");
    if (dict.prix != 0) {
        btnTelecharger.href = `paiement-boutique.html?produit=${encodeURIComponent(id)}`;
        lienRetour.textContent += "Retour à la boutique";
        lienRetour.href = "boutique.html";
        btnTelecharger.textContent = "Acheter";
    } else {
        btnTelecharger.textContent = "Télécharger";
        btnTelecharger.href = dict.lienTelechargement;
        btnTelecharger.download = "";
        lienRetour.textContent += "Retour à la liste des ressources";
        lienRetour.href = "ressources-gratuites.html";
    }

    btnTelecharger.classList.add("bouton-navigation");

    // ---------- Description ----------
    var descriptionCase = document.createElement("div");
    descriptionCase.classList.add("description");
    var texte = document.createElement("span");
    texte.textContent = dict.descriptionPlusLongue;


    // ---------- Liaison ----------
    vise.append(titre);
    contenuHaut.append(img);
    contenu.append(renseignement1);
    contenu.append(renseignement2);
    if (dict.prix != 0) {
        var renseignement3 = document.createElement("li");
        renseignement3.textContent = "Prix : " + dict.prix + " €"
        renseignement3.classList.add("renseignementProduit");
        contenu.append(renseignement3);
    }
    contenu.append(liste);
    contenu.append(btnTelecharger);
    contenuHaut.append(contenu);

    vise.append(contenuHaut);
    descriptionCase.append(texte);
    vise.append(descriptionCase);
}
recup_R_Et_P();
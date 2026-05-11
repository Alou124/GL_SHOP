const liste = document.getElementById("liste-article");
const panier = document.getElementById("panier");
const cash = document.getElementById("cash");

const T = [
    { img: "IMAGE/ram16.jpg", titre: "RAM 16 gb", prix: 2000 },
    { img: "IMAGE/4070RTX.jpg", titre: "RTX 4070", prix: 400000 },
    { img: "IMAGE/nvme.jpg", titre: "SSD NVME 1TO", prix: 40000 },
    { img: "IMAGE/ryzen5.jpg", titre: "RYZEN 5 CPU", prix: 50000 },
    { img: "IMAGE/clavier.jpg", titre: "GAMING KEYBOARD", prix: 25000 },
    { img: "IMAGE/casque.jpg", titre: "CASQUE GAMER", prix: 15000 },
    { img: "IMAGE/refroidisseur.jpg", titre: "REFROIDISSEUR PC", prix: 20000 },
    { img: "IMAGE/souris.jpg", titre: "SOURIS LOGITECH", prix: 35000 }
];

/* PANIER */
let commandes = [];

/* ---------------- PRODUITS ---------------- */
T.forEach((el) => {
    liste.innerHTML += `
    <div class="card shadow p-3 m-2" style="width:18rem;">
        <img src="${el.img}" class="card-img-top"
             style="height:200px; object-fit:cover;">
        <div class="card-body text-center">
            <h5 class="fw-bold">${el.titre}</h5>
            <p class="text-success fw-bold">
                ${el.prix.toLocaleString()} FCFA
            </p>
            <button class="btn btn-primary acheter">
                Ajouter 🛒
            </button>
        </div>
    </div>
    `;
});

/* ---------------- CLICK GLOBAL ---------------- */
document.addEventListener("click", function (event) {
    /* AJOUT */
    if (event.target.classList.contains("acheter")) {
        const index =
        [...document.querySelectorAll(".acheter")]
        .indexOf(event.target);
        let produit = T[index];
        let existe = commandes.find(p => p.titre === produit.titre);
        if (existe) {
            existe.quantite++;
        } else {
            commandes.push({
                ...produit,
                quantite: 1
            });
        }
        afficherPanier();
    }
    /* PLUS */
    if (event.target.classList.contains("plus")) {
     const index =
        [...document.querySelectorAll(".plus")]
        .indexOf(event.target);
        commandes[index].quantite++;
        afficherPanier();
    }
    /* MOINS */
    if (event.target.classList.contains("moins")) {
        const index =
        [...document.querySelectorAll(".moins")]
        .indexOf(event.target);
        if (commandes[index].quantite > 1) {
            commandes[index].quantite--;
        }
        afficherPanier();
    }
    /* SUPPRIMER */
    if (event.target.classList.contains("supprimer")) {
        const index =
        [...document.querySelectorAll(".supprimer")]
        .indexOf(event.target);
        commandes.splice(index, 1);
        afficherPanier();
    }
    /* WHATSAPP */
    if (event.target.classList.contains("confirmer")) {
        let total = 0;
        let message = "🛒 COMMANDE:%0A%0A";
        commandes.forEach((p) => {
            total += p.prix * p.quantite;
            message += `${p.titre} x${p.quantite} = ${p.prix * p.quantite} FCFA%0A`;
        });
        message += `%0A💰 TOTAL : ${total} FCFA`;
        const numero = "221781113141";
        window.open(
            `https://wa.me/${numero}?text=${message}`,
            "_blank"
        );
    }
});
/* ---------------- PANIER ---------------- */
function afficherPanier() {
    panier.innerHTML = "";
    let total = 0;
    commandes.forEach((p) => {
        total += p.prix * p.quantite;
        panier.innerHTML += `
        <div class="card shadow-sm border-0 rounded-4 mb-3">
            <div class="card-body d-flex justify-content-between align-items-center">
                <div class="d-flex align-items-center gap-3">
                    <img src="${p.img}"
                         width="70"
                         height="70"
                         class="rounded-3"
                         style="object-fit:cover;">
                    <div>
                        <h6 class="fw-bold mb-1">${p.titre}</h6>
                        <small class="text-success fw-bold">
                            ${p.prix.toLocaleString()} FCFA
                        </small>
                    </div>
                </div>
                <button class="btn btn-danger btn-sm supprimer">
                    ❌
                </button>
            </div>
            <div class="d-flex justify-content-center align-items-center gap-3 pb-3">
                <button class="btn btn-outline-dark btn-sm moins">➖</button>
                <span class="fw-bold fs-5">${p.quantite}</span>
                <button class="btn btn-outline-dark btn-sm plus">➕</button>
            </div>
        </div>
        `;
    });

    cash.innerHTML = `
    <div class="card shadow-lg border-0 rounded-4 p-4 text-center">
        <h4 class="fw-bold">🛒 Total</h4>
        <h2 class="text-success fw-bold">
            ${total.toLocaleString()} FCFA
        </h2>
        <button class="btn btn-success w-100 mt-3 confirmer">
            Valider le paiement 💳
        </button>
    </div>

    `;
}
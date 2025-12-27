/*************************************************
 * Normalise les URLs venant de Google Sheets
 *************************************************/
function normalizeUrl(value) {
  if (!value) return "#";
  if (value.startsWith("http://") || value.startsWith("https://")) {
    return value;
  }
  return "https://" + value;
}

/*************************************************
 * URL OpenSheet (À MODIFIER)
 *************************************************/
const URL = "https://opensheet.elk.sh/1PiJRqix9CeBlOKrAAjqYTNtSWkWfKc9F1Ra65vqOuF0/Classement%20Judo";

/*************************************************
 * Chargement des données
 *************************************************/
fetch(URL)
  .then(response => response.json())
  .then(data => {
    const container = document.getElementById("classement");
    container.innerHTML = ""; // sécurité

    data.forEach(row => {
      // Récupération des valeurs
      const rank = row.rank;
      const name = row.team;
      const points = row.points;
      const evolution = Number(row.evolution);
      const logo = row.logo;
      const url = normalizeUrl(row.url);

      // Sécurité : on ignore les lignes incomplètes
      if (!rank || !name) return;

      // Création de la carte (LIEN)
      const card = document.createElement("a");
      card.className = "card table";
      card.href = url;
      card.target = "_blank";
      card.rel = "noopener noreferrer";

      // Gestion TOP 3
      if (rank == 1) card.classList.add("top1");
      if (rank == 2) card.classList.add("top2");
      if (rank == 3) card.classList.add("top3");

      // Évolution
      let evolutionHTML = "";
      if (evolution > 0) {
        evolutionHTML = `<div class="evolution up">▲${evolution}</div>`;
      } else if (evolution < 0) {
        evolutionHTML = `<div class="evolution down">▼${Math.abs(evolution)}</div>`;
      }

      // Contenu HTML
      card.innerHTML = `
        <div class="rank">${rank}</div>

        <div class="team">
          <div class="logo">
            <img src="${logo}" alt="Logo ${name}">
          </div>
          <div class="team-name">${name}</div>
        </div>

        <div class="points">${Number(points).toLocaleString("fr-FR")}</div>
        ${evolutionHTML}
      `;

      container.appendChild(card);
    });
  })
  .catch(error => {
    console.error("Erreur lors du chargement du classement :", error);
  });

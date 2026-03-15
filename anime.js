/**
 * @param {string} endpoint
 * @returns {Promise<Object[]>}
 */
async function getPopularElements(endpoint) {
    const response = await fetch(endpoint);
    const { data } = await response.json();
    return data;
}

/**
 * @param {NodeListOf<HTMLInputElement>} listOfChoices
 * @returns {void}
 */
function popularElementsBasedOnChoice(listOfChoices) {
    listOfChoices.forEach((choice) => {
        choice.addEventListener('change', async (event) => {
            if (!event.target.checked) return; // Ne retourne rien si aucun radio n'est sélectionné.

            let topTitle;
            let endpoint;

            if (event.target.value === 'animes') {
                topTitle = 'Top 20 des animes les plus populaires selon JIKAN.';
                endpoint = 'https://api.jikan.moe/v4/top/anime?limit=20';
            } else if (event.target.value === 'mangas') {
                topTitle = 'Top 20 des mangas les plus populaires selon JIKAN.';
                endpoint = 'https://api.jikan.moe/v4/top/manga?limit=20';
            } else {
                return;
            }

            const data = await getPopularElements(endpoint);
            showPopularElements(topTitle, data);
        });
    });
}

function showPopularElements(title, listOfElements) {
    topElementsTitle.textContent = title;
    const ulOfElements = document.querySelector('.topElementsDiv > ul');
    ulOfElements.textContent = '';
    listOfElements.forEach((element) => {
        const liOfelement = document.createElement('li');
        liOfelement.textContent = element.title;
        ulOfElements.appendChild(liOfelement);
    });
    topElementsDiv.appendChild(ulOfElements);
}

const topElementsTitle = document.getElementById('topElementsTitle');
const radioChoices = document.querySelectorAll('.radioChoices > input');
const topElementsDiv = document.querySelector('.topElementsDiv');

popularElementsBasedOnChoice(radioChoices);

/*fetch("https://api.jikan.moe/v4/top/anime?limit=20")
  .then((response) => response.json())
  .then((data) => {
    console.log(data.data);
  })
  .catch((error) => {
    console.error("Erreur :", error);
});*/

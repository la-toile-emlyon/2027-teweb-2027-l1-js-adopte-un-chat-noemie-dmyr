const cardsContainer = document.querySelector(".cards");
const adoptedCount = document.querySelector("#adopted-count");
console.log(adoptedCount);
console.log(cardsContainer);

const cats = [
  { name: "Billy", age: 3, isAdopted: false,
    picture: "https://placecats.com/300/300" },
  { name: "Lucky", age: 1, isAdopted: false,
    picture: "https://placecats.com/300/301" },
  { name: "Symba", age: 4, isAdopted: false,
    picture: "https://placecats.com/300/302" },
  { name: "Léo", age: 2, isAdopted: false,
    picture: "https://placecats.com/300/303" },
  { name: "Milo", age: 1, isAdopted: false,
    picture: "https://placecats.com/300/304" },
  { name: "Charly", age: 6, isAdopted: false,
    picture: "https://placecats.com/300/305" },
];
console.log(`${cats.length} chats à adopter`);

function createCard(cat) {
  const card = document.createElement("figure");
  card.classList.add("card")

  const cardImg = document.createElement("img");
  cardImg.src = cat.picture;
  cardImg.alt = "Photo de chat";
  cardImg.appendChild(card);


  const cardBody = document.createElement("figcaption");
  cardBody.appendChild(card);

  const cardTitle = document.createElement("h2");
  cardTitle.textContent = cat.name;
  cardTitle.appendChild(cardBody);

  const cardAge = document.createElement("p");
  cardAge.textContent = cat.age
  cardAge.appendChild(cardBody)

  const cardButton = document.createElement("button");
  if (cat.isAdopted) {
    cardButton.textContent = "Adopter";
  } else {
    cardButton.textContent = "Deja adopté"
  }
  cardButton.appendChild(cardBody);

} 

createCard(cats);
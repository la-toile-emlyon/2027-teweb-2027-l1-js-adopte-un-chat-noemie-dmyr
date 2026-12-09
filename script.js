const cardsContainer = document.querySelector(".cards");
const adoptedCount = document.querySelector("#adopted-count");
// console.log(adoptedCount);
// console.log(cardsContainer);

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

updateAdoptedCount();

function createCard(cat) {
  const card = document.createElement("figure");
  card.classList.add("card")

  const cardImg = document.createElement("img");
  cardImg.classList.add("card-img")
  cardImg.src = cat.picture;
  cardImg.alt = cat.name;
  card.appendChild(cardImg);


  const cardBody = document.createElement("figcaption");
  cardBody.classList.add("card-body");
  card.appendChild(cardBody);

  const cardTitle = document.createElement("h2");
  cardTitle.textContent = cat.name;
  cardTitle.classList.add("card-title");
  cardBody.appendChild(cardTitle);

  const cardAge = document.createElement("p");
  cardAge.textContent = cat.age <= 1 ? `${cat.age} an` : `${cat.age} ans`;
  cardAge.classList.add("card-age");
  cardBody.appendChild(cardAge);

  const cardButton = document.createElement("button");
  cardButton.classList.add("card-button");
  cardButton.textContent = "Adopter";
  cardBody.appendChild(cardButton);

  cardButton.addEventListener("click", () => {
    cat.isAdopted = true;
    cardButton.classList.add("adopted");
    cardButton.textContent = "Adopté !";
    cardButton.disabled = true;

    updateAdoptedCount();
    // console.log("click");
  })

  return card;
} 

function updateAdoptedCount () {
  const adoptedCats = cats.filter((cat) => cat.isAdopted);

  adoptedCount.textContent = adoptedCats.length > 1 ? `${adoptedCats.length} chats adoptés` : `${adoptedCats.length} chat adopté`;

  console.log(adoptedCats)
  return adoptedCount;
}



cats.forEach((cat) => {
  cardsContainer.appendChild(createCard(cat));
});


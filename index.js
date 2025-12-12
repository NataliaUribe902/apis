const cardBtnJokes = document.querySelector(".card__btn--jokes");
const cardTextJokes = document.querySelector(".card__text--jokes");

const cardBtnCats = document.querySelector(".card__btn--cats");
const cardImgCats = document.querySelector(".card__img--cats");

const cardTextAdvices = document.querySelector(".card__text--advices");
const cardBtnAdvices = document.querySelector(".card__btn--advices");

const cardTextKanye = document.querySelector(".card__text--kanye");
const cardBtnKanye = document.querySelector(".card__btn--kanye");

const cardTextPokemon = document.querySelector(".card__text--pokemon");
const cardImgPokemon = document.querySelector(".card__img--pokemon");
const cardBtnPokemon = document.querySelector(".card__btn--pokemon");

cardBtnJokes.addEventListener("click", () => {
  fetch("https://icanhazdadjoke.com/", {
    headers: { Accept: "application/json" },
  })
    .then((data) => data.json())
    .then((data) => {
      cardTextJokes.textContent = data.joke;
    })
    .catch(() => {
      cardTextJokes.textContent = "Ocurrio un error al obtener el chiste :(";
    });
});

cardBtnCats.addEventListener("click", () => {
  fetch("https://api.thecatapi.com/v1/images/search")
    .then((data) => data.json())
    .then((data) => {
      cardImgCats.src = data[0].url;
    })
    .catch(() => {
      cardImgCats.alt = "Error al cargar el gato :(";
    });
});

cardBtnAdvices.addEventListener("click", () => {
  fetch("https://api.adviceslip.com/advice")
    .then((data) => data.json())
    .then((data) => {
      cardTextAdvices.textContent = data.slip.advice;
    })
    .catch(() => {
      cardTextAdvices.textContent = "No fue posible generar el consejo";
    });
});

cardBtnKanye.addEventListener("click", () => {
  fetch("https://api.kanye.rest")
    .then((data) => data.json())
    .then((data) => {
      cardTextKanye.textContent = data.quote;
    })
    .catch(() => {
      cardTextKanye.textContent = "No fue posible generar la frase de Kanye :(";
    });
});

cardBtnPokemon.addEventListener("click", () => {
  const id = Math.floor(Math.random() * 151) + 1;
  fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
    .then((data) => data.json())
    .then((data) => {
      cardTextPokemon.textContent = data.name;
      cardImgPokemon.src = data.sprites.front_default;
    })
    .catch(() => {
      cardTextPokemon.textContent("Algo salio mal generando el pokemon :(");
      cardImgPokemon.alt = "Error al cargar la imagen";
    });
});

fetch("https://jsonplaceholder.typicode.com/users", {
  method: "POST",
  body: JSON.stringify({
    name: "Natalia",
    email: "natalia@tripleten.com",
  }),
  headers: {
    "content-type": "application/json",
  },
})
  .then((data) => data.json())
  .then((data) => {
    console.log(data);
  })
  .catch((err) => {
    console.log(err);
  });

fetch("https://jsonplaceholder.typicode.com/users", {
  method: "POST",
  body: JSON.stringify("hola soy un texto de prueba"),
  headers: {
    "Content-Type": "text/plain",
  },
})
  .then((data) => data.json())
  .then((data) => {
    console.log(data);
  })
  .catch((err) => {
    console.log(err);
  });

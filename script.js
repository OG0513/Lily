const replayButton = document.querySelector(".replay");
const plant = document.querySelector(".plant");

replayButton.addEventListener("click", () => {
  const freshPlant = plant.cloneNode(true);
  plant.replaceWith(freshPlant);
});

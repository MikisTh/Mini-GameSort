
// números do jogo
const numbers = [64, 25, 12, 22, 11];

const playerArea = document.getElementById("playerArea");
const computerArea = document.getElementById("computerArea");
const steps = document.getElementById("steps");

let dragged = null;

// cria botões arrastáveis
numbers.forEach(n => {
  const btn = document.createElement("button");
  btn.textContent = n;
  btn.className = "number";
  btn.draggable = true;

  btn.ondragstart = () => dragged = btn;
  btn.ondragover = e => e.preventDefault();

  btn.ondrop = () => {
    const temp = dragged.textContent;
    dragged.textContent = btn.textContent;
    btn.textContent = temp;
  };

  playerArea.appendChild(btn);
});

document.getElementById("btnCheck").onclick = () => {
  const arr = Array.from(playerArea.children).map(el => Number(el.textContent));

  steps.innerHTML = "<p><strong>Passos do Selection Sort:</strong></p>";

  selectionSortWithSteps([...arr]);
};

// algoritmo com exibição de passos
function selectionSortWithSteps(arr){

  computerArea.innerHTML = "";

  arr.forEach(n => {
    const btn = document.createElement("button");
    btn.textContent = n;
    btn.className = "number";
    computerArea.appendChild(btn);
  });

  for(let i = 0; i < arr.length - 1; i++){
    let min = i;

    for(let j = i + 1; j < arr.length; j++){
      if(arr[j] < arr[min]) min = j;
    }

    if(min !== i){
      [arr[i], arr[min]] = [arr[min], arr[i]];
    }

    const p = document.createElement("p");
    p.textContent = `Passo ${i + 1}:  ${arr.join(", ")}`;
    steps.appendChild(p);
  }
}

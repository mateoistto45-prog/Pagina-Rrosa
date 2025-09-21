function crearRosa(roseElement) {
  const numPetalos = 28; 
  const radio = 45;

  for (let i = 0; i < numPetalos; i++) {
    const petal = document.createElement("div");
    petal.className = "petal";
    petal.innerText = "Te amo";
    const angle = (i / numPetalos) * 360;
    petal.style.transform = `rotate(${angle}deg) translate(${radio}px) rotate(${angle}deg)`;
    roseElement.appendChild(petal);
  }
}

document.querySelectorAll(".rose").forEach(crearRosa);
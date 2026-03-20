const esfera = document.getElementById('minhaEsfera');

esfera.addEventListener('mouseenter', () => {
  // Gera uma cor aleatória em Hexadecimal
  const corAleatoria = '#' + Math.floor(Math.random() * 16777215).toString(16);
  
  // Aplica a cor ao background da esfera
  esfera.style.backgroundColor = corAleatoria;
});
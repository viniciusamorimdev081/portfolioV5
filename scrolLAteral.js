const content = document.getElementById('marquee-content');
const item = content.querySelector('.marquee-item');

// 1. Calcula quantas vezes o item precisa repetir para encher DUAS vezes a tela
// (Duas vezes para garantir que o loop de 50% funcione sem buracos)
const fillMarquee = () => {
  const scrollWidth = window.innerWidth;
  const itemWidth = item.offsetWidth;
  
  // Quantas cópias cabem na tela + margem de segurança
  const totalCopies = Math.ceil((scrollWidth * 2) / itemWidth) + 2;

  // Limpa e reconstrói para não duplicar infinitamente ao redimensionar
  content.innerHTML = '';
  for (let i = 0; i < totalCopies; i++) {
    content.appendChild(item.cloneNode(true));
  }
  
  // Ajusta a velocidade baseada no tamanho total (opcional)
  const duration = totalCopies * 3; // 3 segundos por cópia para manter ritmo
  content.style.animationDuration = `${duration}s`;
};

// Executa ao carregar e ao mudar o tamanho da janela
window.addEventListener('load', fillMarquee);
// window.addEventListener('resize', fillMarquee);
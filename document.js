document.addEventListener('DOMContentLoaded', () => {
  const botaoDeAcessibilidade = document.getElementById('botao-acessibilidade');
  const opcoesDeAcessibilidade = document.getElementById('opcoes-acessibilidade');
  const aumentaFonteBotao = document.getElementById('aumentar-fonte');
  const diminuiFonteBotao = document.getElementById('diminuir-fonte');
  const alternaContraste = document.getElementById('alterna-contraste');

  let tamanhoAtualFonte = 1; // tamanho base em REM
  const tamanhoMinimo = 0.8;
  const tamanhoMaximo = 1.8;

  // --- Acessibilidade: abre/fecha opções ---
  botaoDeAcessibilidade.addEventListener('click', () => {
    const aberto = botaoDeAcessibilidade.getAttribute('aria-expanded') === 'true';
    botaoDeAcessibilidade.setAttribute('aria-expanded', String(!aberto));

    botaoDeAcessibilidade.classList.toggle('rotacao-botao');
    opcoesDeAcessibilidade.classList.toggle('apresenta-lista');
    opcoesDeAcessibilidade.classList.toggle('visually-hidden');
  });

  // --- Aumentar fonte ---
  aumentaFonteBotao.addEventListener('click', () => {
    if (tamanhoAtualFonte < tamanhoMaximo) {
      tamanhoAtualFonte = +(tamanhoAtualFonte + 0.1).toFixed(1);
      document.body.style.fontSize = `${tamanhoAtualFonte}rem`;
    }
  });

  // --- Diminuir fonte ---
  diminuiFonteBotao.addEventListener('click', () => {
    if (tamanhoAtualFonte > tamanhoMinimo) {
      tamanhoAtualFonte = +(tamanhoAtualFonte - 0.1).toFixed(1);
      document.body.style.fontSize = `${tamanhoAtualFonte}rem`;
    }
  });

  // --- Alternar contraste ---
  alternaContraste.addEventListener('click', () => {
    document.body.classList.toggle('alto-contraste');
  });

  // --- Animações ScrollReveal ---
  const secoes = ['#inicio', '#tropicalia', '#galeria', '#contato'];
  secoes.forEach(secao => {
    ScrollReveal().reveal(secao, { delay: 300, distance: '40px', origin: 'bottom', duration: 700 });
  });
});

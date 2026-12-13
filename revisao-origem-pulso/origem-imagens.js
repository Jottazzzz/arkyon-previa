const dialogo = document.querySelector('.captura-dialogo');
if (dialogo instanceof HTMLDialogElement && typeof dialogo.showModal === 'function') {
  const janela = dialogo.querySelector('.captura-janela');
  const imagem = janela.querySelector('img');
  let acionador;
  for (const link of document.querySelectorAll('.etapa__imagem')) {
    link.addEventListener('click', (evento) => {
      if (evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.altKey) return;
      evento.preventDefault();
      acionador = link;
      imagem.alt = link.querySelector('img').alt;
      imagem.src = link.href;
      dialogo.showModal();
      janela.scrollTo(0, 0);
    });
  }
  dialogo.querySelector('[data-fechar]').addEventListener('click', () => dialogo.close());
  dialogo.addEventListener('close', () => acionador?.focus({preventScroll: true}));
}

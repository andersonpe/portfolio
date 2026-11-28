/**
 * O jsdom (ambiente dos testes) não implementa <dialog>.showModal()/close().
 * Importe este arquivo nos testes que abrem o visualizador de documentos.
 */
const proto = HTMLDialogElement.prototype as unknown as {
  showModal?: () => void;
  close?: () => void;
};

if (!proto.showModal) {
  proto.showModal = function (this: HTMLDialogElement) { this.setAttribute('open', ''); };
}
if (!proto.close) {
  proto.close = function (this: HTMLDialogElement) {
    if (this.hasAttribute('open')) {
      this.removeAttribute('open');
      this.dispatchEvent(new Event('close'));
    }
  };
}

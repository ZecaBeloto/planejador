// Tema claro/escuro compartilhado pelas páginas. Carregado no <head> para não piscar o tema errado.
(function () {
  var t = 'dark';
  try { t = localStorage.getItem('tema') || 'dark'; } catch (e) { /* sem armazenamento */ }
  document.documentElement.setAttribute('data-theme', t);
})();

function temaAtual() {
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

function aplicarTema(tema) {
  document.documentElement.setAttribute('data-theme', tema);
  try { localStorage.setItem('tema', tema); } catch (e) { /* vale só nesta aba */ }
  var botoes = document.querySelectorAll('.btn-tema');
  for (var i = 0; i < botoes.length; i++) {
    var icon = botoes[i].querySelector('.tema-icon');
    var label = botoes[i].querySelector('.tema-label');
    if (icon)  icon.textContent  = tema === 'light' ? '☾' : '☀';
    if (label) label.textContent = tema === 'light' ? 'Escuro' : 'Claro';
    botoes[i].title = tema === 'light' ? 'Mudar para o tema escuro' : 'Mudar para o tema claro';
  }
  document.dispatchEvent(new CustomEvent('temachange', { detail: tema }));
}

function alternarTema() {
  aplicarTema(temaAtual() === 'dark' ? 'light' : 'dark');
}

document.addEventListener('DOMContentLoaded', function () { aplicarTema(temaAtual()); });

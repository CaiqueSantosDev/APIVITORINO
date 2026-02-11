/* modals.js - Funções simples para abrir/fechar modais */

export function abrirModal(modalId) {
  const modal = typeof modalId === 'string' ? document.getElementById(modalId) : modalId
  if (!modal) return
  modal.classList.remove('hidden')
  document.body.classList.add('modal-open')
}

export function fecharModal(modalId) {
  const modal = typeof modalId === 'string' ? document.getElementById(modalId) : modalId
  if (!modal) return
  modal.classList.add('hidden')
  document.body.classList.remove('modal-open')
}

// Global listeners: fechar ao clicar no overlay ou ESC
document.addEventListener('click', (e) => {
  // Clique no overlay (não no modal)
  if (e.target.classList.contains('modal-overlay')) {
    fecharModal(e.target)
  }
  // Botão com data-action="close"
  if (e.target.dataset.action === 'close') {
    const modal = e.target.closest('.modal-overlay')
    if (modal) fecharModal(modal)
  }
})

// ESC fecha modal aberto
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    // Find first non-hidden modal and close it
    const allModals = document.querySelectorAll('.modal-overlay')
    for (let m of allModals) {
      if (!m.classList.contains('hidden')) {
        fecharModal(m)
        break
      }
    }
  }
})

export default { abrirModal, fecharModal }

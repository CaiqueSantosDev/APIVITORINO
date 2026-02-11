import App from './app.js'
import UI from './ui.js'

document.addEventListener('DOMContentLoaded', ()=>{
  App.guard()
  App.renderShell()

  // Botão logout
  const logoutBtn = document.querySelector('[data-logout]')
  if (logoutBtn) {
    logoutBtn.addEventListener('click', async (e)=>{
      e.preventDefault()
      const ok = await UI.confirm('Sair da sessão?')
      if (ok) {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        window.location.href = 'index.html'
      }
    })
  }
})

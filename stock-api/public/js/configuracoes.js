/* configuracoes.js */
import Storage from './storage.js'
import UI from './ui.js'

const form = document.getElementById('configForm')
const config = Storage.getState().config

document.getElementById('company').value = config.company || ''
document.getElementById('minStock').value = config.minStock || 5

form.addEventListener('submit', (e)=>{
  e.preventDefault()
  const newConfig = {
    ...config,
    company: document.getElementById('company').value.trim(),
    minStock: parseInt(document.getElementById('minStock').value, 10) || 5
  }
  Storage.saveState({...Storage.getState(), config: newConfig})
  UI.toast('Configurações salvas')
})

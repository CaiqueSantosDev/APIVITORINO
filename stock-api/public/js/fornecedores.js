import Storage from './storage.js'
import UI from './ui.js'
import { abrirModal, fecharModal } from './modals.js'

const tbody = document.getElementById('suppliers')
const modal = document.getElementById('supModal')
const form = document.getElementById('supForm')

function render(){
  const list = Storage.list('suppliers')
  tbody.innerHTML = ''
  if (!list.length) { tbody.innerHTML = '<tr><td class="empty" colspan="5">Nenhum fornecedor</td></tr>'; return }
  list.forEach(s=>{
    const tr = document.createElement('tr')
    tr.innerHTML = `<td>${s.name}</td><td>${s.doc||'-'}</td><td>${s.phone||'-'}</td><td>${s.email||'-'}</td><td class="actions"><button data-id="${s.id}" class="edit">Editar</button><button data-id="${s.id}" class="delete danger">Remover</button></td>`
    tbody.appendChild(tr)
  })
}

document.getElementById('newSup').addEventListener('click', ()=>{ abrirModal('supModal'); form.reset(); delete modal.dataset.edit })
document.getElementById('supCancel').addEventListener('click', ()=> fecharModal('supModal'))

form.addEventListener('submit',(e)=>{
  e.preventDefault();
  const data = { name: document.getElementById('supName').value.trim(), doc: document.getElementById('supDoc').value.trim(), phone: document.getElementById('supPhone').value.trim(), email: document.getElementById('supEmail').value.trim() }
  if (!data.name) return UI.toast('Nome é obrigatório','error')
  if (modal.dataset.edit) { Storage.update('suppliers', modal.dataset.edit, data); UI.toast('Fornecedor atualizado') }
  else { Storage.create('suppliers', data); UI.toast('Fornecedor criado') }
  fecharModal('supModal'); render()
})

tbody.addEventListener('click', async (e)=>{
  const id = e.target.dataset.id
  if (e.target.classList.contains('edit')){
    const s = Storage.find('suppliers', id)
    document.getElementById('supName').value = s.name
    document.getElementById('supDoc').value = s.doc||''
    document.getElementById('supPhone').value = s.phone||''
    document.getElementById('supEmail').value = s.email||''
    modal.dataset.edit = s.id; abrirModal('supModal'); document.getElementById('supTitle').textContent='Editar Fornecedor'
  }
  if (e.target.classList.contains('delete')){
    const ok = await UI.confirm('Remover fornecedor?')
    if (!ok) return
    Storage.remove('suppliers', id); UI.toast('Fornecedor removido'); render()
  }
})

render()

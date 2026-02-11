import Storage from './storage.js'
import UI from './ui.js'
import { abrirModal, fecharModal } from './modals.js'

const tbody = document.getElementById('cats')
const modal = document.getElementById('catModal')
const form = document.getElementById('catForm')

function render(){
  const cats = Storage.list('categories')
  tbody.innerHTML = ''
  if (!cats.length) { tbody.innerHTML = '<tr><td class="empty" colspan="2">Nenhuma categoria</td></tr>'; return }
  cats.forEach(c=>{
    const tr = document.createElement('tr')
    tr.innerHTML = `<td>${c.name}</td><td class="actions"><button data-id="${c.id}" class="edit">Editar</button><button data-id="${c.id}" class="delete ghost danger">Remover</button></td>`
    tbody.appendChild(tr)
  })
}

document.getElementById('newCat').addEventListener('click', ()=>{ abrirModal('catModal'); document.getElementById('catTitle').textContent='Nova Categoria'; form.reset(); delete modal.dataset.edit })
document.getElementById('catCancel').addEventListener('click', ()=> fecharModal('catModal'))

form.addEventListener('submit', (e)=>{
  e.preventDefault();
  const name = document.getElementById('catName').value.trim()
  if (!name) return UI.toast('Nome obrigatório','error')
  if (modal.dataset.edit) { Storage.update('categories', modal.dataset.edit, {name}); UI.toast('Categoria atualizada') }
  else { Storage.create('categories', {name}); UI.toast('Categoria criada') }
  modal.style.display='none'; render()
})

tbody.addEventListener('click', async (e)=>{
  const id = e.target.dataset.id
  if (e.target.classList.contains('edit')){
    const c = Storage.find('categories', id)
    document.getElementById('catName').value = c.name
    modal.dataset.edit = c.id; modal.style.display='flex'; document.getElementById('catTitle').textContent='Editar Categoria'
  }
  if (e.target.classList.contains('delete')){
    const ok = await UI.confirm('Remover categoria?')
    if (!ok) return
    Storage.remove('categories', id); UI.toast('Categoria removida'); render()
  }
})

render()

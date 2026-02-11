import Storage from './storage.js'
import UI from './ui.js'
import { abrirModal, fecharModal } from './modals.js'

const modal = document.getElementById('modal')
const form = document.getElementById('productForm')
const newBtn = document.getElementById('newProductBtn')

// Carrega categorias e fornecedores nos selects
function loadSelectOptions() {
  const s = Storage.getState()
  
  const categorySelect = document.getElementById('category')
  categorySelect.innerHTML = '<option value="">Selecionar Categoria...</option>'
  if (s.categories?.length) {
    s.categories.forEach(cat => {
      const option = document.createElement('option')
      option.value = cat.name
      option.textContent = cat.name
      categorySelect.appendChild(option)
    })
  }

  const supplierSelect = document.getElementById('supplier')
  supplierSelect.innerHTML = '<option value="">Selecionar Fornecedor...</option>'
  if (s.suppliers?.length) {
    s.suppliers.forEach(sup => {
      const option = document.createElement('option')
      option.value = sup.name
      option.textContent = sup.name
      supplierSelect.appendChild(option)
    })
  }
}

// Renderiza tabela
function render(){
  const products = Storage.list('products')
  const tbody = document.getElementById('productsTable')
  tbody.innerHTML = ''
  
  if (!products.length) {
    tbody.innerHTML = '<tr><td colspan="7" class="empty">Nenhum produto cadastrado</td></tr>'
    return
  }
  
  products.forEach(p=>{
    const tr = document.createElement('tr')
    tr.innerHTML = `
      <td style="font-family:monospace;font-size:12px">${p.code||p.id.slice(0,8)}</td>
      <td><strong>${p.name}</strong></td>
      <td>${p.category||'-'}</td>
      <td style="text-align:center"><strong>${p.quantity||0}</strong></td>
      <td style="color:#22c55e">R$ ${Number(p.price||0).toFixed(2)}</td>
      <td>${p.supplier||'-'}</td>
      <td style="text-align:right" class="actions">
        <button data-id="${p.id}" class="edit small" style="background:#0ea5a4;padding:6px 10px;font-size:12px">Editar</button>
        <button data-id="${p.id}" class="delete small danger" style="padding:6px 10px;font-size:12px">Excluir</button>
      </td>
    `
    tbody.appendChild(tr)
  })
}

function openModal(product){
  loadSelectOptions()
  
  if (product){
    document.getElementById('code').value = product.code||''
    document.getElementById('name').value = product.name||''
    document.getElementById('category').value = product.category||''
    document.getElementById('quantity').value = product.quantity||0
    document.getElementById('price').value = product.price||0
    document.getElementById('supplier').value = product.supplier||''
    modal.dataset.edit = product.id
    document.getElementById('modalTitle').textContent = 'Editar Produto'
  } else {
    form.reset()
    delete modal.dataset.edit
    document.getElementById('modalTitle').textContent = 'Novo Produto'
  }
  abrirModal('modal')
}

function closeModal(){ 
  fecharModal('modal')
  delete modal.dataset.edit 
}

form.addEventListener('submit', (e)=>{
  e.preventDefault()
  const data = {
    code: document.getElementById('code').value.trim(),
    name: document.getElementById('name').value.trim(),
    category: document.getElementById('category').value.trim(),
    quantity: parseInt(document.getElementById('quantity').value,10)||0,
    price: parseFloat(document.getElementById('price').value)||0,
    supplier: document.getElementById('supplier').value.trim()
  }
  
  if (!data.code) return UI.toast('Código é obrigatório', 'error')
  if (!data.name) return UI.toast('Nome é obrigatório', 'error')
  
  if (modal.dataset.edit){
    Storage.update('products', modal.dataset.edit, data)
    UI.toast('Produto atualizado')
  } else {
    Storage.create('products', data)
    UI.toast('Produto criado')
  }
  closeModal()
  render()
})

newBtn.addEventListener('click', ()=> openModal())

document.getElementById('productsTable').addEventListener('click', async (e)=>{
  if (!e.target.dataset.id) return
  const id = e.target.dataset.id
  
  if (e.target.classList.contains('edit')){
    const p = Storage.find('products', id)
    openModal(p)
  }
  
  if (e.target.classList.contains('delete')){
    const ok = await UI.confirm('Remover este produto?')
    if (!ok) return
    Storage.remove('products', id)
    UI.toast('Produto removido')
    render()
  }
})

render()

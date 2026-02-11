import Storage from './storage.js'
import UI from './ui.js'

const productSelect = document.getElementById('entryProduct')
const supplierSelect = document.getElementById('entrySupplier')
const form = document.getElementById('entryForm')

function populate(){
  const products = Storage.list('products')
  productSelect.innerHTML = products.map(p=>`<option value="${p.id}">${p.name}</option>`).join('')
  const sups = Storage.list('suppliers')
  supplierSelect.innerHTML = `<option value="">-- fornecedor --</option>` + sups.map(s=>`<option value="${s.id}">${s.name}</option>`).join('')
}

form.addEventListener('submit',(e)=>{
  e.preventDefault();
  const pid = productSelect.value
  const qty = parseInt(document.getElementById('entryQty').value,10)||0
  const supId = supplierSelect.value
  const date = document.getElementById('entryDate').value || new Date().toISOString().slice(0,10)
  const note = document.getElementById('entryNote').value.trim()
  const p = Storage.find('products', pid)
  if (!p) return UI.toast('Produto inválido','error')
  Storage.create('entries', { productId: pid, productName: p.name, quantity: qty, date, supplierId: supId, note })
  Storage.update('products', pid, { quantity: (p.quantity||0) + qty })
  UI.toast('Entrada registrada')
  form.reset(); populate()
})

populate()

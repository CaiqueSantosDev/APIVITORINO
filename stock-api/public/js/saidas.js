/* saidas.js - Registrar saídas (vendas, perdas, transferências)
   - Decrementa quantidade de produto
   - Salva registro de saída
*/
import Storage from './storage.js'
import UI from './ui.js'

const productSelect = document.getElementById('exitProduct')
const typeSelect = document.getElementById('exitType')
const form = document.getElementById('exitForm')

function populate(){
  const products = Storage.list('products')
  productSelect.innerHTML = `<option value="">-- selecione --</option>` + products.map(p=>`<option value="${p.id}">${p.name} (${p.quantity} unidades)</option>`).join('')
}

form.addEventListener('submit',(e)=>{
  e.preventDefault();
  const pid = productSelect.value
  const qty = parseInt(document.getElementById('exitQty').value,10)||0
  const type = typeSelect.value
  const date = document.getElementById('exitDate').value || new Date().toISOString().slice(0,10)
  const note = document.getElementById('exitNote').value.trim()
  const p = Storage.find('products', pid)
  
  if (!p) return UI.toast('Produto inválido','error')
  if (p.quantity < qty) return UI.toast(`Estoque insuficiente! Disponível: ${p.quantity}`,'error')
  if (!type) return UI.toast('Selecione o tipo de saída','error')

  Storage.create('exits', { productId: pid, productName: p.name, quantity: qty, date, type, note })
  Storage.update('products', pid, { quantity: (p.quantity||0) - qty })
  UI.toast(`${qty} unidades de ${p.name} removidas do estoque`)
  form.reset(); populate()
})

populate()

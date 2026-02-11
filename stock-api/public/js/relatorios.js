/* relatorios.js */
import Storage from './storage.js'

window.gerarRelatorioEstoque = ()=>{
  const products = Storage.list('products')
  const card = document.getElementById('reportCard')
  document.getElementById('reportTitle').textContent = 'Relatório de Estoque Atual'
  document.getElementById('reportContent').innerHTML = `
    <table class="table">
      <thead><tr><th>Produto</th><th>Quantidade</th><th>Preço Unit.</th><th>Total</th></tr></thead>
      <tbody>${products.map(p=>`
        <tr>
          <td>${p.name}</td>
          <td>${p.quantity}</td>
          <td>R$ ${Number(p.price||0).toFixed(2)}</td>
          <td>R$ ${(Number(p.price||0) * Number(p.quantity||0)).toFixed(2)}</td>
        </tr>
      `).join('')}</tbody>
    </table>
  `
  card.style.display = 'block'
}

window.gerarRelatorioMovimentacao = ()=>{
  const entries = Storage.list('entries')
  const exits = Storage.list('exits')
  const card = document.getElementById('reportCard')
  document.getElementById('reportTitle').textContent = 'Relatório de Movimentação'
  document.getElementById('reportContent').innerHTML = `
    <h4>Entradas</h4>
    <table class="table">
      <thead><tr><th>Data</th><th>Produto</th><th>Qtd</th></tr></thead>
      <tbody>${entries.slice(-20).reverse().map(e=>`<tr><td>${e.date}</td><td>${e.productName}</td><td>${e.quantity}</td></tr>`).join('')}</tbody>
    </table>
    <h4 style="margin-top:16px">Saídas</h4>
    <table class="table">
      <thead><tr><th>Data</th><th>Produto</th><th>Qtd</th><th>Tipo</th></tr></thead>
      <tbody>${exits.slice(-20).reverse().map(e=>`<tr><td>${e.date}</td><td>${e.productName}</td><td>${e.quantity}</td><td>${e.type}</td></tr>`).join('')}</tbody>
    </table>
  `
  card.style.display = 'block'
}

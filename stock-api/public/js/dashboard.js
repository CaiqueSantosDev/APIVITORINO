import Storage from './storage.js'

document.addEventListener('DOMContentLoaded', () => {
  const s = Storage.getState()
  
  // KPIs
  const totalProducts = s.products.length
  const totalQuantity = s.products.reduce((a, b) => a + (b.quantity || 0), 0)
  const lowStockProducts = s.products.filter(p => (p.quantity || 0) <= (s.config.minStock || 5))

  document.getElementById('totalProducts').textContent = totalProducts
  document.getElementById('totalQuantity').textContent = totalQuantity
  document.getElementById('lowStockCount').textContent = lowStockProducts.length

  // Produtos com estoque baixo
  const lowEl = document.getElementById('lowStock')
  if (lowStockProducts.length) {
    lowEl.innerHTML = lowStockProducts
      .map(p => `
        <div style="padding:12px;background:rgba(239,68,68,0.1);border-left:3px solid #ef4444;border-radius:4px;border-top-left-radius:0;border-bottom-left-radius:0">
          <div style="font-weight:600;color:#e6eef8">${p.name}</div>
          <div style="font-size:12px;color:#94a3b8">Quantidade: <strong>${p.quantity || 0}</strong> / Mínimo: <strong>${s.config.minStock || 5}</strong></div>
        </div>
      `)
      .join('')
  } else {
    lowEl.innerHTML = '<div style="padding:12px;text-align:center;color:#94a3b8">✓ Todos os produtos com estoque adequado</div>'
  }

  // Entradas recentes
  const entries = s.entries.slice(-5).reverse()
  const entriesEl = document.getElementById('recentEntries')
  entriesEl.innerHTML = entries.length 
    ? entries.map(e => `
        <div style="padding:10px;background:rgba(34,197,94,0.1);border-left:3px solid #22c55e;border-radius:4px;border-top-left-radius:0;border-bottom-left-radius:0;font-size:13px">
          <div><strong>${e.productName}</strong></div>
          <div style="color:#94a3b8">+${e.quantity} un. | ${e.date}</div>
        </div>
      `).join('')
    : '<div style="padding:12px;text-align:center;color:#94a3b8">Nenhuma entrada registrada</div>'

  // Últimas saídas
  const exits = s.exits.slice(-5).reverse()
  const exitsEl = document.getElementById('recentExits')
  exitsEl.innerHTML = exits.length 
    ? exits.map(e => `
        <div style="padding:10px;background:rgba(239,68,68,0.1);border-left:3px solid #ef4444;border-radius:4px;border-top-left-radius:0;border-bottom-left-radius:0;font-size:13px">
          <div><strong>${e.productName}</strong></div>
          <div style="color:#94a3b8">-${e.quantity} un. (${e.type}) | ${e.date}</div>
        </div>
      `).join('')
    : '<div style="padding:12px;text-align:center;color:#94a3b8">Nenhuma saída registrada</div>'
})

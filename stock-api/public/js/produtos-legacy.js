const token = localStorage.getItem('token')

if (!token) {
  window.location.href = 'index.html'
}

async function loadProducts() {
  const API_URL = 'http://localhost:3333'
  const response = await fetch(`${API_URL}/products`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })

  const products = await response.json()
  const list = document.getElementById('productList')

  list.innerHTML = ''

  products.forEach(product => {
    const li = document.createElement('li')
    li.textContent = `${product.name} - ${product.quantity} unidades`
    list.appendChild(li)
  })
}

function logout() {
  localStorage.removeItem('token')
  window.location.href = 'index.html'
}

loadProducts()

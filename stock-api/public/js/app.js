/* app.js - scripts comuns (menu, auth guard) */
import Storage from './storage.js'
import UI from './ui.js'

const App = (function(){
  function renderShell(){
    const sidebar = document.createElement('aside')
    sidebar.className='sidebar card'
    sidebar.innerHTML = `
      <div class="brand">Controle Estoque</div>
      <nav class="nav">
        <a href="dashboard.html" ${isActive('dashboard.html')}>Dashboard</a>
        <a href="produtos.html" ${isActive('produtos.html')}>Produtos</a>
        <a href="categorias.html" ${isActive('categorias.html')}>Categorias</a>
        <a href="entradas.html" ${isActive('entradas.html')}>Entradas</a>
        <a href="saidas.html" ${isActive('saidas.html')}>Saídas</a>
        <a href="fornecedores.html" ${isActive('fornecedores.html')}>Fornecedores</a>
        <a href="usuarios.html" ${isActive('usuarios.html')}>Usuários</a>
        <a href="relatorios.html" ${isActive('relatorios.html')}>Relatórios</a>
        <a href="configuracoes.html" ${isActive('configuracoes.html')}>Configurações</a>
        <a href="#" data-logout>Sair</a>
      </nav>
    `
    document.body.prepend(sidebar)
    const topbar = document.createElement('header')
    topbar.className='topbar'
    topbar.innerHTML = `<div class="muted">Bem vindo</div><div class="muted">Usuário</div>`
    document.body.insertBefore(topbar, document.body.children[1])
    document.body.classList.add('app')
    const container = document.createElement('div')
    container.className='container'
    // move existing content into container.content
    const content = document.querySelector('.content') || document.createElement('main')
    content.classList.add('content')
    container.appendChild(content)
    document.body.appendChild(container)
  }

  function isActive(page){
    return location.pathname.endsWith(page) ? 'class="active"' : ''
  }

  function guard(){
    // Simple guard: require localStorage token
    const publicPages = ['index.html','login.html']
    const token = localStorage.getItem('token')
    if (!token && !publicPages.some(p=>location.pathname.endsWith(p))){
      location.href='index.html'
    }
  }

  return { renderShell, guard }
})();

export default App

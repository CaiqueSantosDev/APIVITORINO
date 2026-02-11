const loginForm = document.getElementById('loginForm')
const signupForm = document.getElementById('signupForm')
const loginToggle = document.getElementById('loginToggle')
const signupToggle = document.getElementById('signupToggle')
const loginError = document.getElementById('loginError')
const signupError = document.getElementById('signupError')

const API_URL = 'http://localhost:3333'  // URL do backend (ajuste se necessário)

// Toggle entre formulários
loginToggle.addEventListener('click', () => {
  loginForm.classList.remove('hidden')
  signupForm.classList.add('hidden')
  loginToggle.classList.add('active')
  signupToggle.classList.remove('active')
  loginError.textContent = ''
  signupError.textContent = ''
})

signupToggle.addEventListener('click', () => {
  signupForm.classList.remove('hidden')
  loginForm.classList.add('hidden')
  signupToggle.classList.add('active')
  loginToggle.classList.remove('active')
  loginError.textContent = ''
  signupError.textContent = ''
})

// Função de Login
loginForm.addEventListener('submit', async (event) => {
  event.preventDefault()
  loginError.textContent = ''

  const email = document.getElementById('loginEmail').value
  const password = document.getElementById('loginPassword').value

  try {
    const response = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Email ou senha inválidos')
    }

    const data = await response.json()

    // 🔐 Salva o token
    localStorage.setItem('token', data.token)
    localStorage.setItem('user', JSON.stringify(data.user))

    // 🔁 Redireciona para dashboard
    window.location.href = 'dashboard.html'

  } catch (error) {
    loginError.textContent = error.message
  }
})

// Função de Cadastro
signupForm.addEventListener('submit', async (event) => {
  event.preventDefault()
  signupError.textContent = ''

  const fullName = document.getElementById('fullName').value
  const email = document.getElementById('signupEmail').value
  const password = document.getElementById('signupPassword').value
  const confirmPassword = document.getElementById('confirmPassword').value

  // Validações
  if (!fullName || !email || !password || !confirmPassword) {
    signupError.textContent = 'Todos os campos são obrigatórios'
    return
  }

  if (password.length < 6) {
    signupError.textContent = 'Senha deve ter no mínimo 6 caracteres'
    return
  }

  if (password !== confirmPassword) {
    signupError.textContent = 'As senhas não conferem'
    return
  }

  try {
    const response = await fetch(`${API_URL}/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ fullName, email, password })
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Erro ao criar conta')
    }

    const data = await response.json()

    // 🔐 Salva o token e redireciona automaticamente
    localStorage.setItem('token', data.token)
    localStorage.setItem('user', JSON.stringify(data.user))

    // 🔁 Redireciona para dashboard
    window.location.href = 'dashboard.html'

  } catch (error) {
    signupError.textContent = error.message
  }
})

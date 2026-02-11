/* usuarios.js */
import Storage from './storage.js'

document.addEventListener('DOMContentLoaded', ()=>{
  const users = Storage.list('users')
  const tbody = document.getElementById('userList')
  tbody.innerHTML = users.map(u=>`
    <tr>
      <td>${u.name}</td>
      <td>${u.email}</td>
      <td>${u.role==='admin'?'Administrador':'Operador'}</td>
      <td class="actions"><button disabled>Ver</button></td>
    </tr>
  `).join('')
})

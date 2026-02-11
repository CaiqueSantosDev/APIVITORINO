/* storage.js
   - Camada que simula persistência via localStorage
   - Fornece métodos CRUD para recursos do sistema
*/
const Storage = (function(){
  const KEY = 'stock:v1'

  function getState(){
    const raw = localStorage.getItem(KEY)
    if (!raw) {
      const initial = {
        products: [],
        categories: [],
        suppliers: [],
        entries: [],
        exits: [],
        users: [{id:1,name:'Admin',role:'admin',email:'admin@local'}],
        config: {company:'Minha Empresa', minStock:5}
      }
      localStorage.setItem(KEY, JSON.stringify(initial))
      return initial
    }
    return JSON.parse(raw)
  }

  function saveState(state){ localStorage.setItem(KEY, JSON.stringify(state)) }

  // Generic helpers
  function list(resource){ return getState()[resource] || [] }
  function find(resource,id){ return list(resource).find(x=>String(x.id)===String(id)) || null }
  function create(resource, item){
    const state = getState();
    item.id = Date.now();
    state[resource].push(item);
    saveState(state);
    return item
  }
  function update(resource,id,patch){
    const state = getState();
    const idx = state[resource].findIndex(x=>String(x.id)===String(id))
    if (idx===-1) return null
    state[resource][idx] = {...state[resource][idx], ...patch}
    saveState(state)
    return state[resource][idx]
  }
  function remove(resource,id){
    const state = getState();
    state[resource] = state[resource].filter(x=>String(x.id)!==String(id))
    saveState(state)
    return true
  }

  return { getState, saveState, list, find, create, update, remove }
})();

export default Storage

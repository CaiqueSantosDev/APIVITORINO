/* ui.js - componentes UI: toasts, confirmações e modais simples */
const UI = (function(){
  function toast(message, type='info'){
    let el = document.createElement('div')
    el.className = 'toast'
    el.textContent = message
    el.style.position='fixed'
    el.style.right='20px'
    el.style.bottom='20px'
    el.style.background= type==='error' ? '#ef4444' : '#22c55e'
    el.style.color='#001'
    el.style.padding='10px 14px'
    el.style.borderRadius='8px'
    el.style.zIndex=9999
    document.body.appendChild(el)
    setTimeout(()=> el.remove(), 3000)
  }

  function confirmDialog(message){
    return new Promise((resolve)=>{
      if (window.confirm(message)) resolve(true)
      else resolve(false)
    })
  }

  return { toast, confirm: confirmDialog }
})();

export default UI

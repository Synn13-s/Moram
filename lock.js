const savedPassword = localStorage.getItem('appPassword')
const isUnlocked = sessionStorage.getItem('unlocked') === 'true'

if (savedPassword && !isUnlocked) {
  const lockScreen = document.createElement('div')
  lockScreen.id = 'lockScreen'
  lockScreen.innerHTML = `
  <h2>Locked</h2>
  <div id="unlockBox">
  <input type="password" id="unlockInput" placeholder="Password..." required>
  <button type="button" id="unlockBtn">Unlock</button>
  </div>
  <button type="button" id="forgotBtn">Forgot password?</button>`
  document.body.appendChild(lockScreen) 
  
  const unlockInput = lockScreen.querySelector('#unlockInput')
  const unlockBtn = lockScreen.querySelector('#unlockBtn')
  unlockBtn.addEventListener('click', (e) => {
    if (unlockInput.value.trim() === savedPassword.trim()) {
      sessionStorage.setItem('unlocked', 'true')
      lockScreen.remove()
    }
    else {
     alert('Wrong password!') 
     unlockInput.value = ''
    }
  })
  const forgotBtn = lockScreen.querySelector('#forgotBtn')
  forgotBtn.addEventListener('click', () => {
    const enteredCode = prompt('Enter your 6-digit recovery code:')
    const savedCode = localStorage.getItem('recoveryCode')
    if (enteredCode && enteredCode.trim() === savedCode) {
      localStorage.removeItem('appPassword')
      localStorage.removeItem('recoverycode')
      lockScreen.remove()
      alert('Unlocked! Go to Me to set a new password.')
    }
    else if (enteredCode) {
      alert('Invalid recovery code!')
    }
  })
}
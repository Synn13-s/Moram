const journalEntries = JSON.parse(localStorage.getItem('journalEntries')) || []
const moodEntries = JSON.parse(localStorage.getItem('moodEntries')) || []
const customTrackers = JSON.parse(localStorage.getItem('customTrackers')) || []

const totalEntries = document.getElementById('totalEntries')
const totalMoods = document.getElementById('totalMoods')
const totalTrackers = document.getElementById('totalTrackers')

totalEntries.textContent = journalEntries.length
totalMoods.textContent = moodEntries.length
totalTrackers.textContent = customTrackers.length

const moodChart = document.getElementById('moodChart')

if (moodEntries.length > 0) {
  const moodColors = { 1: '#e74c3c', 2: '#e67e22', 3: '#f1c40f', 4: '#2ecc71', 5: '#27ae60'}
  const recentMoods = moodEntries.slice(-10)
  const points = recentMoods.map((entry, index) => {
    const x = (index / (recentMoods.length - 1 || 1)) * 280 + 10
    const y = 120 - (entry.mood * 20)
    return `${x},${y}`
    }).join(' ')
    
    const circles = recentMoods.map((entry, index) => {
      const x = (index / (recentMoods.length - 1 || 1)) * 280 + 10
      const y = 120 - (entry.mood * 20)
      const color = moodColors[entry.mood] || '#4a90e2'
      return `<circle cx="${x}" cy="${y}" r="5" fill="${color}" stroke="white" stroke-width="1.5"/>`
    }).join('')
    moodChart.innerHTML = `
    <rect x="0" width="300" height="20" opacity="0.15" fill="#e74c3c" y="90"></rect>
    <rect x="0" width="300" height="20" opacity="0.15" fill="#e67e22" y="70"></rect>
    <rect x="0" width="300" height="20" opacity="0.15" fill="#f1c40f" y="50"></rect>
    <rect x="0" width="300" height="20" opacity="0.15" fill="#2ecc71" y="30"></rect>
    <rect x="0" width="300" height="20" opacity="0.15" fill="#27ae60" y="10"></rect>
    <polyline
    fill="none"
    stroke="#4a90e2"
    stroke-width="3"
    stroke-linecap="round"
    stroke-linejoin="round"
    points="${points}"
    />
    ${circles}`
}

const darkModeToggle = document.getElementById('darkModeToggle')

if (localStorage.getItem('darkMode') === 'enabled') {
  document.body.classList.add('dark-mode')
  darkModeToggle.checked = true
}

darkModeToggle.addEventListener('change', (e) => {
  if (darkModeToggle.checked) {
    document.body.classList.add('dark-mode')
    localStorage.setItem('darkMode', 'enabled')
  } else {
    document.body.classList.remove('dark-mode')
    localStorage.setItem('darkMode', 'disabled')
  }
})

const passwordForm = document.getElementById('passwordForm')
const newPassword = document.getElementById('newPassword')
const removePasswordBtn = document.getElementById('removePasswordBtn')

passwordForm.addEventListener('submit', (e) => {
  e.preventDefault()
  localStorage.setItem('appPassword', newPassword.value)
  const recoveryCode = Math.floor(100000 + Math.random() * 900000).toString()
  localStorage.setItem('recoveryCode', recoveryCode)
  passwordForm.reset()
  alert(`New password saved! Recovery code: ${recoveryCode}. Save this code to prevent losing your data.`)
})

removePasswordBtn.addEventListener('click', (e) => {
  localStorage.removeItem('appPassword')
  localStorage.removeItem('recoveryCode')
  alert('Password deleted!')
})

const resetDataBtn = document.getElementById('resetDataBtn')
resetDataBtn.addEventListener('click', (e) => {
  if (confirm('Are you sure you want to delete ALL your data? This cannot be undone!')) {
    localStorage.clear()
    sessionStorage.clear()
    location.reload()
  }
})
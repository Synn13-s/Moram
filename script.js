if (localStorage.getItem('darkMode') === 'enabled') {
  document.body.classList.add('dark-mode')
}

const journalForm = document.getElementById('journalForm')
const date = document.getElementById('date')
const title = document.getElementById('title')
const text = document.getElementById('text')
const entriesList = document.getElementById('entriesList')

date.valueAsDate = new Date()

let entries = JSON.parse(localStorage.getItem('journalEntries')) || []
function renderEntry(entry) {
  const entryCard = document.createElement('div')
  entryCard.classList.add('entry-card')
  entryCard.innerHTML = `
  <h3>${entry.title}</h3>
  <small>${entry.date}</small>
  <p>${entry.text}</p>
  <div class="card-buttons">
    <button class="edit-btn">Edit</button>
    <button class="delete-btn">Delete</button>
    </div>`
  entriesList.prepend(entryCard)
  const deleteBtn = entryCard.querySelector('.delete-btn')
  deleteBtn.addEventListener('click', (e) => {
    if (!confirm('Are you sure you want to delete this entry?')) return
    entries = entries.filter(item => item.id !== entry.id )
    localStorage.setItem('journalEntries', JSON.stringify(entries))
    entryCard.remove()
  })
  const editButton = entryCard.querySelector('.edit-btn')
  editButton.addEventListener('click', (e) => {
    title.value = entry.title
    date.value = entry.date
    text.value = entry.text
    entries = entries.filter(item => item.id !== entry.id)
    localStorage.setItem('journalEntries', JSON.stringify(entries))
    entryCard.remove()
  })
}

function displayEntries () {
  entriesList.innerHTML = ''
  entries.sort((a, b) => a.date.localeCompare(b.date))
  entries.forEach(renderEntry)
}

journalForm.addEventListener('submit', function(event) {
  event.preventDefault()
  
  
  const newEntry = { date: date.value, title: title.value, text: text.value, id: Date.now() }
  entries.push(newEntry)
    localStorage.setItem('journalEntries', JSON.stringify(entries))
    displayEntries()
  journalForm.reset()
})
 displayEntries()
 
 const emojiBtn = document.getElementById('emojiBtn')
 const emojiPicker = document.getElementById('emojiPicker')
 
 emojiBtn.addEventListener('click', (e) => {
 emojiPicker.classList.toggle('hidden')
   })
   
   emojiPicker.addEventListener('emoji-click', (e) => {
     text.value += e.detail.unicode
     text.focus()
   })
if (localStorage.getItem('darkMode') === 'enabled') {
  document.body.classList.add('dark-mode')
}

const moodDate = document.getElementById('moodDate')
const moodHistory = document.getElementById('moodHistory')
const moodButtons = document.querySelectorAll('.mood-btn')

moodDate.valueAsDate = new Date()

let moodEntries = JSON.parse(localStorage.getItem('moodEntries')) || []

moodButtons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    const moodValue = btn.dataset.mood
    const emoji = btn.textContent
        moodEntries.push({ date: moodDate.value, mood: moodValue, emoji: emoji })
        localStorage.setItem('moodEntries', JSON.stringify(moodEntries))
        displayMoods()
      })
    })

    function displayMoods() {
      moodHistory.innerHTML = ''
      moodEntries.forEach(entry => {
        const moodItem = document.createElement('div')
        moodItem.classList.add('moodItem')
        moodItem.textContent = `${entry.emoji} ${entry.date}`
        moodHistory.prepend(moodItem)
      })
    }

    displayMoods()
    
    const moodTrackerCard = document.getElementById('moodTrackerCard')
    moodTrackerCard.addEventListener('click', (e) => {
      if (e.target.closest('button') || e.target.closest('input')) return
      moodHistory.classList.toggle('hidden')
    })
    
   const newTrackerBtn = document.getElementById('newTrackerBtn')
   const newTrackerModal = document.getElementById('newTrackerModal')
   const cancelTrackerBtn = document.getElementById('cancelTrackerBtn')
   const newTrackerForm = document.getElementById('newTrackerForm')
   const trackerName = document.getElementById('trackerName')
   const trackerType = document.getElementById('trackerType')
   const trackersGrid = document.getElementById('trackersGrid')
   const ratingOptions = document.getElementById('ratingOptions')
   const ratingMin = document.getElementById('ratingMin')
   const ratingMax = document.getElementById('ratingMax')
   
   newTrackerBtn.addEventListener('click', (e) => {
     newTrackerModal.showModal()
   })
   
   cancelTrackerBtn.addEventListener('click', (e) => {
     newTrackerModal.close()
   })
    
    trackerType.addEventListener('change', (e) => {
      if (trackerType.value === 'rating') {
        ratingOptions.classList.remove('hidden')
      }
      else {
        ratingOptions.classList.add('hidden')
      }
    })
    
    let customTrackers = JSON.parse(localStorage.getItem('customTrackers')) || []
    
    newTrackerForm.addEventListener('submit', (e) => {
      e.preventDefault()
      const newTracker = { id: Date.now(), name: trackerName.value, type: trackerType.value, value: 0, min: ratingMin.value, max: ratingMax.value}
      customTrackers.push(newTracker)
      localStorage.setItem('customTrackers', JSON.stringify(customTrackers))
      renderTracker(newTracker)
      newTrackerForm.reset()
      newTrackerModal.close()
    })
    
    function renderTracker(tracker) {
      const card = document.createElement('div')
      card.classList.add('tracker-card')
      let controlsHTML = ''
      if (tracker.type === 'counter') {
        controlsHTML = `
        <button class="minus-btn">-</button>
        <span class="count-val">${tracker.value}</span>
        <button class="plus-btn">+</button>`
      }
      
      else if (tracker.type === 'check') {
        controlsHTML = `
        <label><input type="checkbox" class="check-input" ${tracker.value ? 'checked' : ''}>Done today</label>`
      }
      
      else if (tracker.type === 'rating') {
        controlsHTML = `
        <span>${tracker.min}</span>
        <input type="range" class="rating-input" min="${tracker.min}" max="${tracker.max}" value="${tracker.value || tracker.min}"/>
        <span>${tracker.max}</span>
        <span class="rating-val">${tracker.value || tracker.min || 1}</span>`
        
      }
      card.innerHTML = `
      <h3>${tracker.name}</h3>
      ${controlsHTML}
      <button class="delete-tracker">×</button>`
      trackersGrid.appendChild(card)
      const deleteBtn = card.querySelector('.delete-tracker')
      deleteBtn.addEventListener('click', (e) => {
        if (!confirm('Delete tracker?')) return 
        customTrackers = customTrackers.filter(t => t.id !== tracker.id )
        localStorage.setItem('customTrackers', JSON.stringify(customTrackers))
        card.remove()
      })
        if (tracker.type === 'counter') {
          const minusBtn = card.querySelector('.minus-btn')
          const plusBtn = card.querySelector('.plus-btn')
          const countVal = card.querySelector('.count-val')
          plusBtn.addEventListener('click', (e) => {
            tracker.value++
            countVal.textContent = tracker.value
            localStorage.setItem('customTrackers', JSON.stringify(customTrackers))
          })
          minusBtn.addEventListener('click', (e) => {
            if (tracker.value >0) {
              tracker.value--
              countVal.textContent = tracker.value
              localStorage.setItem('customTrackers', JSON.stringify(customTrackers))
            }
          })
        }
        else if (tracker.type === 'check') {
          const checkInput = card.querySelector('.check-input')
          checkInput.addEventListener('change', (e) => {
            tracker.value = checkInput.checked
            localStorage.setItem('customTrackers', JSON.stringify(customTrackers))
          })
        }
        
        else if (tracker.type === 'rating') {
          const ratingInput = card.querySelector('.rating-input')
          const ratingVal = card.querySelector('.rating-val')
          ratingInput.addEventListener('input', (e) => {
            ratingVal.textContent = ratingInput.value
            tracker.value = ratingInput.value
            localStorage.setItem('customTrackers', JSON.stringify(customTrackers))
            
          })
        }
    }
     customTrackers.forEach(renderTracker)
let guess
const makeGuess = () => {
  guess = parseInt(prompt('Please guess a number between 3 and 18'))
  
  if (isNaN(guess) || guess > 18 || guess < 3) {
    makeGuess()
  }
}    
makeGuess()

const __dice = Array.from(document.querySelectorAll('.die'))
__dice.map(d => {
  const __value = Math.ceil(Math.random() * 6)
  d.classList.add(`value${__value}`)
  d.dataset.value = __value
  d.src = `images/value${__value}.png`
  d.setAttribute('alt', `Image of die face with value ${__value}`)
})

const script = document.createElement('script')
script.src = 'index.js'
document.head.appendChild(script)
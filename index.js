(function playGame() {

  const rockBtn = document.getElementById('rock')
  const paperBtn = document.getElementById('paper')
  const scissorsBtn = document.getElementById('scissors')

  let resetBtn = document.getElementById('reset')

  const detailsDiv = document.getElementById('details')
  const startText = document.getElementById('start-text')


  const resultP = document.getElementById('result')
  const movesP = document.getElementById('moves')

  const winsCount = document.getElementById('wins')
  const drawsCount = document.getElementById('draws')
  const lossesCount = document.getElementById('losses')


  // load persisted results (or initialize)
  let results = {
    draws: 0,
    wins: 0,
    losses: 0
  }

  const stored = localStorage.getItem('results')
  if (stored) {
    try {
      detailsDiv.style.display = 'block'
      const parsed = JSON.parse(stored)
      if (parsed && typeof parsed === 'object') {
        results = Object.assign(results, parsed)
      }
    } catch (e) {
      console.warn('Failed to parse stored results, resetting.', e)
    }
  } else (
    startText.style.display = 'block'
  )

  // reflect persisted values in the DOM
  winsCount.innerText = results.wins
  drawsCount.innerText = results.draws
  lossesCount.innerText = results.losses

  const playGame = (move) => {
    const choices = ['Rock', 'Paper', 'Scissors']
    const gameId = Math.floor(Math.random() * 3)

    let choice = choices[gameId]

    let result;

    // Move comparisons
    /*
    if (move === choice) {
      result = 'Draw'
    } else if (move === 'Rock' && choice === 'Scissors') {
      result = 'Win'
    } else if (move === 'Rock' && choice === 'Paper') {
      result = 'Lose'
    } else if (move === 'Paper' && choice === 'Rock') {
      result = 'Win'
    } else if (move === 'Paper' && choice === 'Scissors') {
      result = 'Lose'
    } else if (move === 'Scissors' && choice === 'Paper') {
      result = 'Win'
    } else {
      result = 'Lose'
    }
    */

    // DRY: use a simple lookup map for results
    const outcomeMap = {
      Rock: {Rock: 'Draw', Paper: 'Lose', Scissors: 'Win'},
      Paper: {Rock: 'Win', Paper: 'Draw', Scissors: 'Lose'},
      Scissors: {Rock: 'Lose', Paper: 'Win', Scissors: 'Draw'}
    };
    result = outcomeMap[move][choice];

    // update counts (original logic commented)
    /*
    if (result === 'Win') {
      results.wins += 1
    } else if (result === 'Lose') {
      results.losses += 1
    } else {
      results.draws += 1
    }
    */
    // DRY: increment using map
    const increment = {
      Win: () => results.wins++,
      Lose: () => results.losses++,
      Draw: () => results.draws++
    };
    increment[result]();

    // persist result data
    try {
      localStorage.setItem('results', JSON.stringify(results))
    } catch (e) {
      console.warn('Failed to save results to localStorage', e)
    }

    // Update DOM
    startText.style.display = 'none'
    detailsDiv.style.display = "block"

    resultP.innerHTML = `You: <span class="result">${result}</span>`

    movesP.innerHTML = `
      You: <span id="player">${move}</span> 
      &nbsp; 
      Computer: <span id="bot">${choice}</span>
    `

    winsCount.innerText = results.wins
    drawsCount.innerText = results.draws
    lossesCount.innerText = results.losses
  }



  // original individual button handlers commented out to reduce repetition
  /*
  rockBtn.onclick = () => {
    const value = rockBtn.value
    playGame(value)
  }

  paperBtn.onclick = () => {
    const value = paperBtn.value
    playGame(value)
  }

  scissorsBtn.onclick = () => {
    const value = scissorsBtn.value
    playGame(value)
  }
  */

  // DRY: attach click handler via a helper
  const attachPlayHandler = (button) => {
    button.onclick = () => playGame(button.value)
  }

  [rockBtn, paperBtn, scissorsBtn].forEach(attachPlayHandler);

  resetBtn.onclick = async () => {
    try {
      localStorage.removeItem('results')
    } catch (e) {
      console.warn('Failed to remove results from localStorage', e)
    }
    results = {
      draws: 0,
      wins: 0,
      losses: 0
    }
    detailsDiv.style.display = 'none'
    startText.style.display = 'block'
  }

})();
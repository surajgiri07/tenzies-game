import React from "react"
import './App.css'
import Die from './Die'
import Confetti from 'react-confetti'


function App() {


  function randomNum() {
    const arr = []
    for (let i = 0; i < 10; i++) {
      arr.push({
        value: Math.ceil(Math.random() * 6),
        id: i,
        isHeld: false
      })
    }
    return arr
  }

  const [num, setNum] = React.useState(()=>randomNum())

  function hold(id) {
    setNum((oldArr => oldArr.map(
      die => die.id === id ? {
        ...die,
        isHeld: !die.isHeld
      } : die)))
  }

  const elements = num.map((value) => {
    return (
      <Die
        key={value.id}
        isHeld={value.isHeld}
        value={value.value}
        hold={() => hold(value.id)}
      />
    )
  })

  const [count, setCount] = React.useState(0)
  function roll() {
    if (!gameWon) {

      setNum(oldArr => oldArr.map(
        die => !die.isHeld ? {
          ...die,
          value: Math.ceil(Math.random() * 6)
        }
          : die))
      setCount(prev => prev + 1)

    } else {
      setNum(randomNum())
      setCount(0)
    }
  }

  const gameWon = num.every(die => die.isHeld) && num.every(die => die.value === num[0].value)

  return (
    <main>
      {gameWon && <Confetti />}

      <div className="div-container">
        {elements}
      </div>

      <button className="button"
        onClick={roll}>{gameWon ? "New Game" : "Roll"}</button>

      <p>
        {gameWon
          ? `🎉 Congratulations! You won the game in ${count} rolls.`
          : `Steps: ${count}`
        }
      </p>
    </main>
  )
}

export default App

import { useState } from 'react'
import Button from './Button'
import Statistics from './Statistics'

//https://react.dev/reference/react/Children
//dont understand why this isnt showing up in the github ???

function App() {
  const [red, setRed] = useState(0)
  const [blue, setBlue] = useState(0)
  const [yellow, setYellow] = useState(0)

  const incrementRed = () => {
    setRed(red + 1)
  }

  const incrementBlue = () => {
    setBlue(blue + 1)
  }

  const incrementYellow= () => {
    setYellow(yellow+ 1)
  }
  
  const resetEverything = () => {
    setYellow(0)
    setRed (0)
    setBlue(0)
  }

  return (
    <div className="container">
      <h1>Colors</h1>

      <p>This is a colorful World! Look around  you. How many of each Color do you see?</p>

      {red + blue + yellow === 0 ? (
        <p>nothing to see here...</p>
      ) : (
        <Statistics red ={red} blue={blue} yellow={yellow} />
      )}

      <div className="buttons">
        <Button handleClick={incrementRed} id="Red" text="Red" />
        <Button handleClick={incrementBlue} id="Blue" text="Blue" />
        <Button handleClick={incrementYellow} id="Yellow" text="Yellow" />

        {red + blue+ yellow> 0 ? (
        <Button handleClick={resetEverything} text="RESET" />
        ) : ('')
        }
      </div>

    </div>
  )
}

export default App
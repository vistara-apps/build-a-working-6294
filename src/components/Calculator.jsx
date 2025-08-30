import React, { useState } from 'react'
import Display from './Display'
import Button from './Button'
import './Calculator.css'

const Calculator = () => {
  const [display, setDisplay] = useState('0')
  const [previousValue, setPreviousValue] = useState(null)
  const [operation, setOperation] = useState(null)
  const [waitingForOperand, setWaitingForOperand] = useState(false)

  const inputNumber = (num) => {
    if (waitingForOperand) {
      setDisplay(String(num))
      setWaitingForOperand(false)
    } else {
      setDisplay(display === '0' ? String(num) : display + num)
    }
  }

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.')
      setWaitingForOperand(false)
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.')
    }
  }

  const clear = () => {
    setDisplay('0')
    setPreviousValue(null)
    setOperation(null)
    setWaitingForOperand(false)
  }

  const performOperation = (nextOperation) => {
    const inputValue = parseFloat(display)

    if (previousValue === null) {
      setPreviousValue(inputValue)
    } else if (operation) {
      const currentValue = previousValue || 0
      const newValue = calculate(currentValue, inputValue, operation)

      setDisplay(String(newValue))
      setPreviousValue(newValue)
    }

    setWaitingForOperand(true)
    setOperation(nextOperation)
  }

  const calculate = (firstValue, secondValue, operation) => {
    switch (operation) {
      case '+':
        return firstValue + secondValue
      case '-':
        return firstValue - secondValue
      case '×':
        return firstValue * secondValue
      case '÷':
        return firstValue / secondValue
      case '=':
        return secondValue
      default:
        return secondValue
    }
  }

  const handleButtonClick = (value) => {
    if (!isNaN(value)) {
      inputNumber(value)
    } else if (value === '.') {
      inputDecimal()
    } else if (value === 'C') {
      clear()
    } else if (value === '=') {
      performOperation('=')
    } else {
      performOperation(value)
    }
  }

  return (
    <div className="calculator">
      <Display value={display} />
      <div className="calculator-buttons">
        <div className="button-row">
          <Button value="C" onClick={handleButtonClick} className="clear" />
          <Button value="÷" onClick={handleButtonClick} className="operator" />
          <Button value="×" onClick={handleButtonClick} className="operator" />
          <Button value="-" onClick={handleButtonClick} className="operator" />
        </div>
        <div className="button-row">
          <Button value={7} onClick={handleButtonClick} />
          <Button value={8} onClick={handleButtonClick} />
          <Button value={9} onClick={handleButtonClick} />
          <Button value="+" onClick={handleButtonClick} className="operator tall" />
        </div>
        <div className="button-row">
          <Button value={4} onClick={handleButtonClick} />
          <Button value={5} onClick={handleButtonClick} />
          <Button value={6} onClick={handleButtonClick} />
        </div>
        <div className="button-row">
          <Button value={1} onClick={handleButtonClick} />
          <Button value={2} onClick={handleButtonClick} />
          <Button value={3} onClick={handleButtonClick} />
          <Button value="=" onClick={handleButtonClick} className="equals tall" />
        </div>
        <div className="button-row">
          <Button value={0} onClick={handleButtonClick} className="zero" />
          <Button value="." onClick={handleButtonClick} />
        </div>
      </div>
    </div>
  )
}

export default Calculator
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

const Calculator = ({ isDark, setIsDark }) => {
  const [display, setDisplay] = useState("0")
  const [previousValue, setPreviousValue] = useState(null)
  const [operation, setOperation] = useState(null)
  const [waitingForNewValue, setWaitingForNewValue] = useState(false)

  const formatNumber = num => {
    if (num === null || num === undefined) return "0"
    const numStr = num.toString()
    if (numStr.includes(".")) {
      const [integer, decimal] = numStr.split(".")
      return `${parseFloat(integer).toLocaleString()}.${decimal}`
    }
    return parseFloat(numStr).toLocaleString()
  }

  const handleNumber = num => {
    if (waitingForNewValue) {
      setDisplay(String(num))
      setWaitingForNewValue(false)
    } else {
      setDisplay(display === "0" ? String(num) : display + num)
    }
  }

  const handleDecimal = () => {
    if (waitingForNewValue) {
      setDisplay("0.")
      setWaitingForNewValue(false)
    } else if (!display.includes(".")) {
      setDisplay(display + ".")
    }
  }

  const handleOperation = nextOperation => {
    const inputValue = parseFloat(display.replace(/,/g, ""))

    if (previousValue === null) {
      setPreviousValue(inputValue)
    } else if (operation) {
      const currentValue = previousValue || 0
      const newValue = calculate(currentValue, inputValue, operation)

      setDisplay(String(newValue))
      setPreviousValue(newValue)
    }

    setWaitingForNewValue(true)
    setOperation(nextOperation)
  }

  const calculate = (firstValue, secondValue, operation) => {
    switch (operation) {
      case "+":
        return firstValue + secondValue
      case "−":
        return firstValue - secondValue
      case "×":
        return firstValue * secondValue
      case "÷":
        return firstValue / secondValue
      default:
        return secondValue
    }
  }

  const handleEquals = () => {
    const inputValue = parseFloat(display.replace(/,/g, ""))

    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation)
      setDisplay(String(newValue))
      setPreviousValue(null)
      setOperation(null)
      setWaitingForNewValue(true)
    }
  }

  const handleClear = () => {
    setDisplay("0")
    setPreviousValue(null)
    setOperation(null)
    setWaitingForNewValue(false)
  }

  const handlePlusMinus = () => {
    const num = parseFloat(display.replace(/,/g, ""))
    setDisplay(String(-num))
  }

  const handlePercentage = () => {
    const num = parseFloat(display.replace(/,/g, ""))
    setDisplay(String(num / 100))
  }

  const getDisplayValue = () => {
    const num = parseFloat(display.replace(/,/g, ""))
    if (isNaN(num)) return "0"
    return formatNumber(num)
  }

  const getExpression = () => {
    if (previousValue !== null && operation) {
      return `${formatNumber(previousValue)} ${operation}`
    }
    return ""
  }

  const getButtonVariants = () => ({
    hover: { scale: 0.98 },
    tap: {
      scale: 0.96,
    },
  })

  const themeToggleVariants = {
    initial: { rotate: 0 },
    animate: { rotate: 180 },
  }

  useEffect(() => {
    const onKeyDown = e => {
      const k = e.key
      if (k === "Backspace") {
        e.preventDefault()
        handleClear()
        return
      }
      if (/^\d$/.test(k)) {
        e.preventDefault()
        handleNumber(Number(k))
        return
      }
      if (k === "." || k === ",") {
        e.preventDefault()
        handleDecimal()
        return
      }
      if (k === "+" || e.code === "NumpadAdd") {
        e.preventDefault()
        handleOperation("+")
        return
      }
      if (k === "-" || e.code === "NumpadSubtract") {
        e.preventDefault()
        handleOperation("−")
        return
      }
      if (k === "*" || k.toLowerCase() === "x" || e.code === "NumpadMultiply") {
        e.preventDefault()
        handleOperation("×")
        return
      }
      if (k === "/" || e.code === "NumpadDivide") {
        e.preventDefault()
        handleOperation("÷")
        return
      }
      if (k === "%") {
        e.preventDefault()
        handlePercentage()
        return
      }
      if (k === "=" || k === "Enter" || e.code === "NumpadEnter") {
        e.preventDefault()
        handleEquals()
        return
      }
      if (k === "Escape" || k.toLowerCase() === "c") {
        e.preventDefault()
        handleClear()
        return
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [display, previousValue, operation, waitingForNewValue])

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.15 }}
      className={`
        calculator-container rounded-none md:rounded-3xl shadow-2xl relative z-10 overflow-hidden
        ${
          isDark
            ? "md:bg-gradient-to-br md:from-gray-900 md:via-black md:to-gray-900 bg-transparent"
            : "bg-white/80 backdrop-blur-xl border border-gray-200/50"
        }
        transition-all duration-150
      `}
      tabIndex={0}
      aria-label="Calculator"
    >
      {/* Theme Toggle - Top Left */}
      <div
        className="flex justify-start"
        style={{ marginBottom: "clamp(0.75rem, 2vh, 1rem)" }}
      >
        <motion.button
          variants={themeToggleVariants}
          initial="initial"
          animate={isDark ? "animate" : "initial"}
          transition={{ duration: 0.15 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsDark(!isDark)}
          className={`
            rounded-full flex items-center justify-center
            transition-colors duration-150
            ${
              isDark
                ? "bg-gray-800 hover:bg-gray-700"
                : "bg-calc-light-button hover:bg-gray-300"
            }
          `}
          style={{
            width: "clamp(2.5rem, 6vh, 3rem)",
            height: "clamp(2.5rem, 6vh, 3rem)",
          }}
        >
          <span style={{ fontSize: "clamp(1.25rem, 3vh, 1.5rem)" }}>
            {isDark ? "🌙" : "☀️"}
          </span>
        </motion.button>
      </div>

      {/* Display */}
      <div style={{ marginBottom: "clamp(0.75rem, 2vh, 1rem)" }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={getExpression()}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.15 }}
            className={`
              text-right mb-2 overflow-x-auto
              ${isDark ? "text-gray-400" : "text-gray-500"}
            `}
            style={{
              fontSize: "clamp(0.75rem, 2vh, 0.875rem)",
              height: "clamp(1.25rem, 3vh, 1.5rem)",
            }}
          >
            {getExpression()}
          </motion.div>
        </AnimatePresence>
        <AnimatePresence mode="wait">
          <motion.div
            key={display}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className={`
              text-right font-light overflow-x-auto
              ${isDark ? "text-white" : "text-gray-900"}
            `}
            style={{
              fontSize: "clamp(2rem, 6vh, 3rem)",
            }}
            role="status"
            aria-live="polite"
          >
            {getDisplayValue()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Buttons */}
      <div
        className="grid grid-cols-4"
        style={{
          gap: "clamp(0.75rem, 2vh, 1.25rem)",
        }}
      >
        {/* Row 1 */}
        <motion.button
          variants={getButtonVariants()}
          whileHover="hover"
          whileTap="tap"
          onClick={handleClear}
          className={`
            rounded-2xl font-medium
            transition-all duration-150
            ${isDark ? "bg-gray-700 text-white" : "bg-gray-300 text-gray-900"}
          `}
          style={{
            height: "clamp(4rem, 8vh, 5.75rem)",
            fontSize: "clamp(1.5rem, 4vh, 2rem)",
            boxShadow: isDark
              ? "inset -2px -2px 4px rgba(0, 0, 0, 0.5), inset 2px 2px 4px rgba(255, 255, 255, 0.1)"
              : "inset -3px -3px 6px rgba(255, 255, 255, 0.8), inset 3px 3px 6px rgba(0, 0, 0, 0.1)",
          }}
        >
          C
        </motion.button>
        <motion.button
          variants={getButtonVariants()}
          whileHover="hover"
          whileTap="tap"
          onClick={handlePlusMinus}
          className={`
            rounded-2xl font-medium
            transition-all duration-150
            ${isDark ? "bg-gray-700 text-white" : "bg-gray-300 text-gray-900"}
          `}
          style={{
            height: "clamp(4rem, 8vh, 5.75rem)",
            fontSize: "clamp(1.5rem, 4vh, 2rem)",
            boxShadow: isDark
              ? "inset -2px -2px 4px rgba(0, 0, 0, 0.5), inset 2px 2px 4px rgba(255, 255, 255, 0.1)"
              : "inset -3px -3px 6px rgba(255, 255, 255, 0.8), inset 3px 3px 6px rgba(0, 0, 0, 0.1)",
          }}
        >
          +/-
        </motion.button>
        <motion.button
          variants={getButtonVariants()}
          whileHover="hover"
          whileTap="tap"
          onClick={handlePercentage}
          className={`
            rounded-2xl font-medium
            transition-all duration-150
            ${isDark ? "bg-gray-700 text-white" : "bg-gray-300 text-gray-900"}
          `}
          style={{
            height: "clamp(4rem, 8vh, 5.75rem)",
            fontSize: "clamp(1.5rem, 4vh, 2rem)",
            boxShadow: isDark
              ? "inset -2px -2px 4px rgba(0, 0, 0, 0.5), inset 2px 2px 4px rgba(255, 255, 255, 0.1)"
              : "inset -3px -3px 6px rgba(255, 255, 255, 0.8), inset 3px 3px 6px rgba(0, 0, 0, 0.1)",
          }}
        >
          %
        </motion.button>
        <motion.button
          variants={getButtonVariants()}
          whileHover="hover"
          whileTap="tap"
          onClick={() => handleOperation("÷")}
          className={`
            rounded-2xl font-medium text-white
            bg-calc-orange hover:bg-orange-400 active:bg-orange-500
            transition-all duration-200
          `}
          style={{
            height: "clamp(4rem, 8vh, 5.75rem)",
            fontSize: "clamp(1.5rem, 4vh, 2rem)",
            boxShadow: isDark
              ? "inset -2px -2px 4px rgba(0, 0, 0, 0.3), inset 2px 2px 4px rgba(255, 255, 255, 0.1)"
              : "inset -3px -3px 6px rgba(0, 0, 0, 0.2), inset 3px 3px 6px rgba(255, 255, 255, 0.3)",
          }}
        >
          ÷
        </motion.button>

        {/* Row 2 */}
        <motion.button
          variants={getButtonVariants()}
          whileHover="hover"
          whileTap="tap"
          onClick={() => handleNumber(7)}
          className={`
            rounded-2xl font-medium
            transition-all duration-150
            ${
              isDark
                ? "bg-calc-dark-button text-white"
                : "bg-calc-light-button text-gray-900"
            }
          `}
          style={{
            height: "clamp(4rem, 8vh, 5.75rem)",
            fontSize: "clamp(1.5rem, 4vh, 2rem)",
            boxShadow: isDark
              ? "inset -2px -2px 4px rgba(0, 0, 0, 0.5), inset 2px 2px 4px rgba(255, 255, 255, 0.1)"
              : "inset -3px -3px 6px rgba(255, 255, 255, 0.8), inset 3px 3px 6px rgba(0, 0, 0, 0.1)",
          }}
        >
          7
        </motion.button>
        <motion.button
          variants={getButtonVariants()}
          whileHover="hover"
          whileTap="tap"
          onClick={() => handleNumber(8)}
          className={`
            rounded-2xl font-medium
            transition-all duration-150
            ${
              isDark
                ? "bg-calc-dark-button text-white"
                : "bg-calc-light-button text-gray-900"
            }
          `}
          style={{
            height: "clamp(4rem, 8vh, 5.75rem)",
            fontSize: "clamp(1.5rem, 4vh, 2rem)",
            boxShadow: isDark
              ? "inset -2px -2px 4px rgba(0, 0, 0, 0.5), inset 2px 2px 4px rgba(255, 255, 255, 0.1)"
              : "inset -3px -3px 6px rgba(255, 255, 255, 0.8), inset 3px 3px 6px rgba(0, 0, 0, 0.1)",
          }}
        >
          8
        </motion.button>
        <motion.button
          variants={getButtonVariants()}
          whileHover="hover"
          whileTap="tap"
          onClick={() => handleNumber(9)}
          className={`
            rounded-2xl font-medium
            transition-all duration-150
            ${
              isDark
                ? "bg-calc-dark-button text-white"
                : "bg-calc-light-button text-gray-900"
            }
          `}
          style={{
            height: "clamp(4rem, 8vh, 5.75rem)",
            fontSize: "clamp(1.5rem, 4vh, 2rem)",
            boxShadow: isDark
              ? "inset -2px -2px 4px rgba(0, 0, 0, 0.5), inset 2px 2px 4px rgba(255, 255, 255, 0.1)"
              : "inset -3px -3px 6px rgba(255, 255, 255, 0.8), inset 3px 3px 6px rgba(0, 0, 0, 0.1)",
          }}
        >
          9
        </motion.button>
        <motion.button
          variants={getButtonVariants()}
          whileHover="hover"
          whileTap="tap"
          onClick={() => handleOperation("×")}
          className={`
            rounded-2xl font-medium text-white
            bg-calc-orange hover:bg-orange-400 active:bg-orange-500
            transition-all duration-200
          `}
          style={{
            height: "clamp(4rem, 8vh, 5.75rem)",
            fontSize: "clamp(1.5rem, 4vh, 2rem)",
            boxShadow: isDark
              ? "inset -2px -2px 4px rgba(0, 0, 0, 0.3), inset 2px 2px 4px rgba(255, 255, 255, 0.1)"
              : "inset -3px -3px 6px rgba(0, 0, 0, 0.2), inset 3px 3px 6px rgba(255, 255, 255, 0.3)",
          }}
        >
          ×
        </motion.button>

        {/* Row 3 */}
        <motion.button
          variants={getButtonVariants()}
          whileHover="hover"
          whileTap="tap"
          onClick={() => handleNumber(4)}
          className={`
            rounded-2xl font-medium
            transition-all duration-150
            ${
              isDark
                ? "bg-calc-dark-button text-white"
                : "bg-calc-light-button text-gray-900"
            }
          `}
          style={{
            height: "clamp(4rem, 8vh, 5.75rem)",
            fontSize: "clamp(1.5rem, 4vh, 2rem)",
            boxShadow: isDark
              ? "inset -2px -2px 4px rgba(0, 0, 0, 0.5), inset 2px 2px 4px rgba(255, 255, 255, 0.1)"
              : "inset -3px -3px 6px rgba(255, 255, 255, 0.8), inset 3px 3px 6px rgba(0, 0, 0, 0.1)",
          }}
        >
          4
        </motion.button>
        <motion.button
          variants={getButtonVariants()}
          whileHover="hover"
          whileTap="tap"
          onClick={() => handleNumber(5)}
          className={`
            rounded-2xl font-medium
            transition-all duration-150
            ${
              isDark
                ? "bg-calc-dark-button text-white"
                : "bg-calc-light-button text-gray-900"
            }
          `}
          style={{
            height: "clamp(4rem, 8vh, 5.75rem)",
            fontSize: "clamp(1.5rem, 4vh, 2rem)",
            boxShadow: isDark
              ? "inset -2px -2px 4px rgba(0, 0, 0, 0.5), inset 2px 2px 4px rgba(255, 255, 255, 0.1)"
              : "inset -3px -3px 6px rgba(255, 255, 255, 0.8), inset 3px 3px 6px rgba(0, 0, 0, 0.1)",
          }}
        >
          5
        </motion.button>
        <motion.button
          variants={getButtonVariants()}
          whileHover="hover"
          whileTap="tap"
          onClick={() => handleNumber(6)}
          className={`
            rounded-2xl font-medium
            transition-all duration-150
            ${
              isDark
                ? "bg-calc-dark-button text-white"
                : "bg-calc-light-button text-gray-900"
            }
          `}
          style={{
            height: "clamp(4rem, 8vh, 5.75rem)",
            fontSize: "clamp(1.5rem, 4vh, 2rem)",
            boxShadow: isDark
              ? "inset -2px -2px 4px rgba(0, 0, 0, 0.5), inset 2px 2px 4px rgba(255, 255, 255, 0.1)"
              : "inset -3px -3px 6px rgba(255, 255, 255, 0.8), inset 3px 3px 6px rgba(0, 0, 0, 0.1)",
          }}
        >
          6
        </motion.button>
        <motion.button
          variants={getButtonVariants()}
          whileHover="hover"
          whileTap="tap"
          onClick={() => handleOperation("−")}
          className={`
            rounded-2xl font-medium text-white
            bg-calc-orange hover:bg-orange-400 active:bg-orange-500
            transition-all duration-200
          `}
          style={{
            height: "clamp(4rem, 8vh, 5.75rem)",
            fontSize: "clamp(1.5rem, 4vh, 2rem)",
            boxShadow: isDark
              ? "inset -2px -2px 4px rgba(0, 0, 0, 0.3), inset 2px 2px 4px rgba(255, 255, 255, 0.1)"
              : "inset -3px -3px 6px rgba(0, 0, 0, 0.2), inset 3px 3px 6px rgba(255, 255, 255, 0.3)",
          }}
        >
          −
        </motion.button>

        {/* Row 4 */}
        <motion.button
          variants={getButtonVariants()}
          whileHover="hover"
          whileTap="tap"
          onClick={() => handleNumber(1)}
          className={`
            rounded-2xl font-medium
            transition-all duration-150
            ${
              isDark
                ? "bg-calc-dark-button text-white"
                : "bg-calc-light-button text-gray-900"
            }
          `}
          style={{
            height: "clamp(4rem, 8vh, 5.75rem)",
            fontSize: "clamp(1.5rem, 4vh, 2rem)",
            boxShadow: isDark
              ? "inset -2px -2px 4px rgba(0, 0, 0, 0.5), inset 2px 2px 4px rgba(255, 255, 255, 0.1)"
              : "inset -3px -3px 6px rgba(255, 255, 255, 0.8), inset 3px 3px 6px rgba(0, 0, 0, 0.1)",
          }}
        >
          1
        </motion.button>
        <motion.button
          variants={getButtonVariants()}
          whileHover="hover"
          whileTap="tap"
          onClick={() => handleNumber(2)}
          className={`
            rounded-2xl font-medium
            transition-all duration-150
            ${
              isDark
                ? "bg-calc-dark-button text-white"
                : "bg-calc-light-button text-gray-900"
            }
          `}
          style={{
            height: "clamp(4rem, 8vh, 5.75rem)",
            fontSize: "clamp(1.5rem, 4vh, 2rem)",
            boxShadow: isDark
              ? "inset -2px -2px 4px rgba(0, 0, 0, 0.5), inset 2px 2px 4px rgba(255, 255, 255, 0.1)"
              : "inset -3px -3px 6px rgba(255, 255, 255, 0.8), inset 3px 3px 6px rgba(0, 0, 0, 0.1)",
          }}
        >
          2
        </motion.button>
        <motion.button
          variants={getButtonVariants()}
          whileHover="hover"
          whileTap="tap"
          onClick={() => handleNumber(3)}
          className={`
            rounded-2xl font-medium
            transition-all duration-150
            ${
              isDark
                ? "bg-calc-dark-button text-white"
                : "bg-calc-light-button text-gray-900"
            }
          `}
          style={{
            height: "clamp(4rem, 8vh, 5.75rem)",
            fontSize: "clamp(1.5rem, 4vh, 2rem)",
            boxShadow: isDark
              ? "inset -2px -2px 4px rgba(0, 0, 0, 0.5), inset 2px 2px 4px rgba(255, 255, 255, 0.1)"
              : "inset -3px -3px 6px rgba(255, 255, 255, 0.8), inset 3px 3px 6px rgba(0, 0, 0, 0.1)",
          }}
        >
          3
        </motion.button>
        <motion.button
          variants={getButtonVariants()}
          whileHover="hover"
          whileTap="tap"
          onClick={() => handleOperation("+")}
          className={`
            rounded-2xl font-medium text-white
            bg-calc-orange hover:bg-orange-400 active:bg-orange-500
            transition-all duration-200
          `}
          style={{
            height: "clamp(4rem, 8vh, 5.75rem)",
            fontSize: "clamp(1.5rem, 4vh, 2rem)",
            boxShadow: isDark
              ? "inset -2px -2px 4px rgba(0, 0, 0, 0.3), inset 2px 2px 4px rgba(255, 255, 255, 0.1)"
              : "inset -3px -3px 6px rgba(0, 0, 0, 0.2), inset 3px 3px 6px rgba(255, 255, 255, 0.3)",
          }}
        >
          +
        </motion.button>

        {/* Row 5 */}
        <motion.button
          variants={getButtonVariants()}
          whileHover="hover"
          whileTap="tap"
          onClick={() => handleNumber(0)}
          className={`
            rounded-2xl font-medium col-span-2
            transition-all duration-150
            ${
              isDark
                ? "bg-calc-dark-button text-white"
                : "bg-calc-light-button text-gray-900"
            }
          `}
          style={{
            height: "clamp(3.5rem, 7vh, 4.5rem)",
            fontSize: "clamp(1.25rem, 3.5vh, 1.5rem)",
            boxShadow: isDark
              ? "inset -2px -2px 4px rgba(0, 0, 0, 0.5), inset 2px 2px 4px rgba(255, 255, 255, 0.1)"
              : "inset -3px -3px 6px rgba(255, 255, 255, 0.8), inset 3px 3px 6px rgba(0, 0, 0, 0.1)",
          }}
        >
          0
        </motion.button>
        <motion.button
          variants={getButtonVariants()}
          whileHover="hover"
          whileTap="tap"
          onClick={handleDecimal}
          className={`
            rounded-2xl font-medium
            transition-all duration-150
            ${
              isDark
                ? "bg-calc-dark-button text-white"
                : "bg-calc-light-button text-gray-900"
            }
          `}
          style={{
            height: "clamp(3.5rem, 7vh, 4.5rem)",
            fontSize: "clamp(1.25rem, 3.5vh, 1.5rem)",
            boxShadow: isDark
              ? "inset -2px -2px 4px rgba(0, 0, 0, 0.5), inset 2px 2px 4px rgba(255, 255, 255, 0.1)"
              : "inset -3px -3px 6px rgba(255, 255, 255, 0.8), inset 3px 3px 6px rgba(0, 0, 0, 0.1)",
          }}
        >
          .
        </motion.button>
        <motion.button
          variants={getButtonVariants()}
          whileHover="hover"
          whileTap="tap"
          onClick={handleEquals}
          className={`
            rounded-2xl font-medium text-white
            bg-calc-orange hover:bg-orange-400 active:bg-orange-500
            transition-all duration-200
          `}
          style={{
            height: "clamp(4rem, 8vh, 5.75rem)",
            fontSize: "clamp(1.5rem, 4vh, 2rem)",
            boxShadow: isDark
              ? "inset -2px -2px 4px rgba(0, 0, 0, 0.3), inset 2px 2px 4px rgba(255, 255, 255, 0.1)"
              : "inset -3px -3px 6px rgba(0, 0, 0, 0.2), inset 3px 3px 6px rgba(255, 255, 255, 0.3)",
          }}
        >
          =
        </motion.button>
      </div>
    </motion.div>
  )
}

export default Calculator

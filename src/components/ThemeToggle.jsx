import { motion } from "framer-motion"

const ThemeToggle = ({ isDark, onToggle }) => {
  const themeToggleVariants = {
    initial: { rotate: 0 },
    animate: { rotate: 180 },
  }

  return (
    <div
      className="flex justify-start"
      style={{ marginBottom: "clamp(0.75rem, 2vh, 1rem)" }}
    >
      <motion.button
        variants={themeToggleVariants}
        initial="initial"
        animate={isDark ? "animate" : "initial"}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={onToggle}
        className={`
          rounded-full flex items-center justify-center
          transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-calc-orange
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
  )
}

export default ThemeToggle

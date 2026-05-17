import { useEffect, useState } from "react"

export default function App() {
  const texts = [
    "Healthcare Virtual Assistant",
    "GoHighLevel Specialist",
    "Shopify VA",
  ]

  const [textIndex, setTextIndex] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentText = texts[textIndex]
    let timeout: number

    if (!isDeleting && displayText === currentText) {
      timeout = window.setTimeout(() => setIsDeleting(true), 1500)
    } else if (isDeleting && displayText === "") {
      setIsDeleting(false)
      setTextIndex((prev) => (prev + 1) % texts.length)
    } else {
      timeout = window.setTimeout(() => {
        setDisplayText((prev) =>
          isDeleting
            ? currentText.substring(0, prev.length - 1)
            : currentText.substring(0, prev.length + 1)
        )
      }, isDeleting ? 50 : 80)
    }

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, textIndex])

  return (
    <div className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-b from-white to-gray-50">
      
      <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
        Donabel Tolomia
      </h1>

      <h2 className="mt-6 text-xl md:text-3xl font-semibold text-gray-700">
        {displayText}
        <span className="border-r-2 border-gray-700 ml-1 animate-pulse"></span>
      </h2>

      <p className="mt-8 max-w-2xl text-gray-500 text-base md:text-lg leading-relaxed">
        I help healthcare providers, service-based businesses, and ecommerce brands streamline operations,
        automate workflows, and improve customer experience through CRM systems, healthcare support processes,
        and high-converting Shopify solutions.
      </p>

    </div>
  )
}
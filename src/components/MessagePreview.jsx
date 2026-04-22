import { useState } from 'react'

export default function MessagePreview({ message }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    if (!message) return
    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback for older browsers
      const el = document.createElement('textarea')
      el.value = message
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="space-y-3">
      <div
        className={`min-h-[60px] px-4 py-3 rounded-xl border font-mono text-sm leading-relaxed select-all break-words
          ${message ? 'bg-white border-gray-300 text-gray-800' : 'bg-gray-50 border-gray-200 text-gray-400 italic'}`}
      >
        {message || 'Điền form bên trên để xem tin nhắn...'}
      </div>
      <button
        onClick={handleCopy}
        disabled={!message}
        className={`w-full py-3 rounded-xl font-semibold text-sm transition-all
          ${copied
            ? 'bg-green-500 text-white'
            : message
              ? 'bg-blue-600 hover:bg-blue-700 text-white active:scale-95'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
      >
        {copied ? '✓ Đã copy!' : 'Copy tin nhắn'}
      </button>
    </div>
  )
}

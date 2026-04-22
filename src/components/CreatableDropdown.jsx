import { useState, useRef, useEffect } from 'react'

const ADD_NEW_VALUE = '__ADD_NEW__'

export default function CreatableDropdown({ value, onChange, options, onOptionsChange, placeholder = 'Chọn...' }) {
  const [isAdding, setIsAdding] = useState(false)
  const [newInput, setNewInput] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (isAdding && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isAdding])

  function handleSelectChange(e) {
    const val = e.target.value
    if (val === ADD_NEW_VALUE) {
      setIsAdding(true)
      setNewInput('')
    } else {
      onChange(val)
    }
  }

  function confirmAdd() {
    const trimmed = newInput.trim()
    if (trimmed && !options.includes(trimmed)) {
      const updated = [...options, trimmed]
      onOptionsChange(updated)
      onChange(trimmed)
    } else if (trimmed) {
      onChange(trimmed)
    }
    setIsAdding(false)
    setNewInput('')
  }

  function cancelAdd() {
    setIsAdding(false)
    setNewInput('')
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') confirmAdd()
    if (e.key === 'Escape') cancelAdd()
  }

  if (isAdding) {
    return (
      <div className="flex gap-2">
        <input
          ref={inputRef}
          type="text"
          value={newInput}
          onChange={(e) => setNewInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Nhập giá trị mới..."
          className="flex-1 px-3 py-2 border border-blue-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
        />
        <button
          onClick={confirmAdd}
          className="px-3 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors"
        >
          Thêm
        </button>
        <button
          onClick={cancelAdd}
          className="px-3 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm hover:bg-gray-300 transition-colors"
        >
          Hủy
        </button>
      </div>
    )
  }

  return (
    <select
      value={value || ''}
      onChange={handleSelectChange}
      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-sm appearance-none cursor-pointer"
    >
      <option value="" disabled>{placeholder}</option>
      {options.map((opt) => (
        <option key={opt} value={opt}>{opt}</option>
      ))}
      <option value={ADD_NEW_VALUE}>+ Thêm mới...</option>
    </select>
  )
}

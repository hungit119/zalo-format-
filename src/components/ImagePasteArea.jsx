import { useState, useRef, useCallback } from 'react'

export default function ImagePasteArea({ image, onImageChange }) {
  const [isDragging, setIsDragging] = useState(false)
  const areaRef = useRef(null)

  const handleFile = useCallback((file) => {
    if (!file || !file.type.startsWith('image/')) return
    const url = URL.createObjectURL(file)
    onImageChange({ url, file })
  }, [onImageChange])

  function handlePaste(e) {
    const items = e.clipboardData?.items
    if (!items) return
    for (const item of items) {
      if (item.type.startsWith('image/')) {
        handleFile(item.getAsFile())
        break
      }
    }
  }

  function handleDrop(e) {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer?.files?.[0]
    handleFile(file)
  }

  function handleDragOver(e) {
    e.preventDefault()
    setIsDragging(true)
  }

  function handleDragLeave() {
    setIsDragging(false)
  }

  function handleFileInput(e) {
    handleFile(e.target.files?.[0])
  }

  function clearImage() {
    if (image?.url) URL.revokeObjectURL(image.url)
    onImageChange(null)
  }

  return (
    <div className="space-y-3">
      <div
        ref={areaRef}
        tabIndex={0}
        onPaste={handlePaste}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`relative border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-colors outline-none
          ${isDragging ? 'border-blue-400 bg-blue-50' : 'border-gray-300 hover:border-gray-400 bg-gray-50'}
          focus:border-blue-400 focus:bg-blue-50`}
      >
        <div className="text-gray-500 text-sm">
          <div className="text-2xl mb-2">📎</div>
          <p className="font-medium">Dán ảnh vào đây (Ctrl+V)</p>
          <p className="text-xs mt-1 text-gray-400">hoặc kéo thả / <label className="text-blue-500 cursor-pointer underline">
            chọn file
            <input type="file" accept="image/*" onChange={handleFileInput} className="hidden" />
          </label></p>
        </div>
      </div>

      {image && (
        <div className="relative">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600 font-medium">Ảnh đính kèm:</span>
            <button
              onClick={clearImage}
              className="text-xs text-red-500 hover:text-red-700 transition-colors"
            >
              Xóa ảnh
            </button>
          </div>
          <img
            src={image.url}
            alt="Ảnh đính kèm"
            className="max-w-full rounded-xl border border-gray-200 shadow-sm"
            style={{ maxHeight: '500px', objectFit: 'contain' }}
          />
          <p className="text-xs text-gray-400 mt-2">
            Kéo ảnh này trực tiếp vào Zalo để gửi kèm
          </p>
        </div>
      )}
    </div>
  )
}

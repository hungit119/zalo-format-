import { useState } from 'react'
import CreatableDropdown from './components/CreatableDropdown'
import MoneyInput from './components/MoneyInput'
import ImagePasteArea from './components/ImagePasteArea'
import MessagePreview from './components/MessagePreview'
import { useLocalStorage } from './hooks/useLocalStorage'
import { buildMessage } from './utils/buildMessage'

const DEFAULT_OPTIONS = {
  prefix: ['LCT', 'LTC'],
  level: ['L1', 'L2', 'L3'],
  tag: ['Lường Trang'],
  service: ['Luật Và Kế Toán', 'Kế Toán', 'Luật'],
  handler: ['Tâm', 'Hùng'],
  stk: ['66288886'],
}

function FieldRow({ label, children }) {
  return (
    <div className="grid grid-cols-[140px_1fr] items-start gap-3">
      <label className="text-sm font-medium text-gray-600 pt-2 text-right">{label}</label>
      <div>{children}</div>
    </div>
  )
}

export default function App() {
  const [options, setOptions] = useLocalStorage('zalo_builder_options', DEFAULT_OPTIONS)

  const [prefix, setPrefix] = useState('')
  const [company, setCompany] = useState('')
  const [level, setLevel] = useState('')
  const [total, setTotal] = useState('')
  const [percent, setPercent] = useState('')
  const [tag, setTag] = useState('')
  const [service, setService] = useState('')
  const [handler, setHandler] = useState('')
  const [stk, setStk] = useState('')
  const [image, setImage] = useState(null)

  function updateOptions(field, newList) {
    setOptions(prev => ({ ...prev, [field]: newList }))
  }

  const paid = (total && percent) ? Math.round(Number(total) * Number(percent) / 100) : null

  const message = buildMessage({ prefix, company, level, paid, total, tag, service, handler, stk })

  function handleReset() {
    setPrefix('')
    setCompany('')
    setLevel('')
    setTotal('')
    setPercent('')
    setTag('')
    setService('')
    setHandler('')
    setStk('')
    setImage(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Zalo Message Builder</h1>
          <p className="text-sm text-gray-500 mt-1">Tạo nhanh tin nhắn thanh toán cho nhóm Zalo</p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 space-y-4 mb-4">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide pb-2 border-b border-gray-100">
            Thông tin tin nhắn
          </h2>

          <FieldRow label="Prefix (LCT)">
            <CreatableDropdown
              value={prefix}
              onChange={setPrefix}
              options={options.prefix}
              onOptionsChange={(list) => updateOptions('prefix', list)}
              placeholder="Chọn prefix..."
            />
          </FieldRow>

          <FieldRow label="Công ty / MST">
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="DAC&CO GROUP MST 0901236240"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
          </FieldRow>

          <FieldRow label="Level (L2)">
            <CreatableDropdown
              value={level}
              onChange={setLevel}
              options={options.level}
              onOptionsChange={(list) => updateOptions('level', list)}
              placeholder="Chọn level..."
            />
          </FieldRow>

          <FieldRow label="Số tiền">
            <MoneyInput
              total={total}
              percent={percent}
              onTotalChange={setTotal}
              onPercentChange={setPercent}
            />
          </FieldRow>

          <FieldRow label="@Tag Zalo">
            <CreatableDropdown
              value={tag}
              onChange={setTag}
              options={options.tag}
              onOptionsChange={(list) => updateOptions('tag', list)}
              placeholder="Chọn tên tag..."
            />
          </FieldRow>

          <FieldRow label="Dịch vụ">
            <CreatableDropdown
              value={service}
              onChange={setService}
              options={options.service}
              onOptionsChange={(list) => updateOptions('service', list)}
              placeholder="Chọn dịch vụ..."
            />
          </FieldRow>

          <FieldRow label="Người xử lý">
            <CreatableDropdown
              value={handler}
              onChange={setHandler}
              options={options.handler}
              onOptionsChange={(list) => updateOptions('handler', list)}
              placeholder="Chọn người xử lý..."
            />
          </FieldRow>

          <FieldRow label="Số TK (STK)">
            <CreatableDropdown
              value={stk}
              onChange={setStk}
              options={options.stk}
              onOptionsChange={(list) => updateOptions('stk', list)}
              placeholder="Chọn số tài khoản..."
            />
          </FieldRow>
        </div>

        {/* Preview Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-4">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide pb-2 border-b border-gray-100 mb-4">
            Tin nhắn
          </h2>
          <MessagePreview message={message} />
        </div>

        {/* Image Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-4">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide pb-2 border-b border-gray-100 mb-4">
            Ảnh đính kèm
          </h2>
          <ImagePasteArea image={image} onImageChange={setImage} />
        </div>

        {/* Reset */}
        <div className="text-center">
          <button
            onClick={handleReset}
            className="text-sm text-gray-400 hover:text-gray-600 underline transition-colors"
          >
            Xóa tất cả và làm lại
          </button>
        </div>
      </div>
    </div>
  )
}

import { formatMoney } from '../utils/formatMoney'

export default function MoneyInput({ total, percent, onTotalChange, onPercentChange }) {
  const paid = (total && percent) ? Math.round(Number(total) * Number(percent) / 100) : null

  return (
    <div className="space-y-2">
      <div className="flex gap-3">
        <div className="flex-1">
          <label className="block text-xs text-gray-500 mb-1">Tổng tiền (đ)</label>
          <input
            type="number"
            value={total}
            onChange={(e) => onTotalChange(e.target.value)}
            placeholder="4104000"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
        </div>
        <div className="w-28">
          <label className="block text-xs text-gray-500 mb-1">Phần trăm (%)</label>
          <input
            type="number"
            value={percent}
            onChange={(e) => onPercentChange(e.target.value)}
            placeholder="50"
            min="0"
            max="100"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
        </div>
      </div>
      {paid !== null && total && (
        <div className="px-3 py-2 bg-blue-50 rounded-lg border border-blue-100 text-sm font-mono text-blue-800">
          <span className="text-gray-500 text-xs mr-2">Kết quả:</span>
          <span className="font-semibold">{formatMoney(paid)}/{formatMoney(total)}</span>
        </div>
      )}
    </div>
  )
}

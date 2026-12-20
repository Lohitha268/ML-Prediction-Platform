import { useState } from 'react'
import { predict } from '../api'

const FIELDS = [
  { key: 'sepal_length', label: 'Sepal Length', default: 5.1 },
  { key: 'sepal_width', label: 'Sepal Width', default: 3.5 },
  { key: 'petal_length', label: 'Petal Length', default: 1.4 },
  { key: 'petal_width', label: 'Petal Width', default: 0.2 },
]

const CLASS_NAMES = ['setosa', 'versicolor', 'virginica']

export default function PredictionForm() {
  const [values, setValues] = useState<Record<string, number>>(
    Object.fromEntries(FIELDS.map((f) => [f.key, f.default]))
  )
  const [result, setResult] = useState<{
    prediction: number
    class_name: string
    probabilities: number[]
  } | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (key: string, value: string) => {
    setValues((prev) => ({ ...prev, [key]: parseFloat(value) || 0 }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const data = await predict(FIELDS.map((f) => values[f.key]))
      setResult(data)
    } catch {
      setError('Failed to get prediction. Is the backend running?')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-lg mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6 text-center">Iris Classifier</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        {FIELDS.map((f) => (
          <div key={f.key}>
            <label className="block text-sm text-gray-400 mb-1">
              {f.label}
            </label>
            <input
              type="number"
              step="0.1"
              value={values[f.key]}
              onChange={(e) => handleChange(f.key, e.target.value)}
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded focus:outline-none focus:border-blue-500 text-white"
            />
          </div>
        ))}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2 bg-blue-600 hover:bg-blue-700 rounded font-semibold disabled:opacity-50"
        >
          {loading ? 'Predicting...' : 'Predict'}
        </button>
      </form>

      {error && (
        <p className="mt-4 text-red-400 text-center">{error}</p>
      )}

      {result && (
        <div className="mt-6 p-4 bg-gray-800 rounded-lg">
          <p className="text-lg font-semibold mb-2">
            Prediction: <span className="text-green-400">{result.class_name}</span>
          </p>
          <div className="space-y-1">
            {result.probabilities.map((p, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="text-sm text-gray-400 w-24">{CLASS_NAMES[i]}</span>
                <div className="flex-1 bg-gray-700 rounded h-4">
                  <div
                    className="bg-blue-500 h-4 rounded transition-all"
                    style={{ width: `${(p * 100).toFixed(1)}%` }}
                  />
                </div>
                <span className="text-sm w-12 text-right">{(p * 100).toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

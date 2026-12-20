const API_BASE = '/api'

export async function predict(features: number[]): Promise<{
  prediction: number
  class_name: string
  probabilities: number[]
}> {
  const res = await fetch(`${API_BASE}/predict`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ features }),
  })
  if (!res.ok) throw new Error('Prediction failed')
  return res.json()
}

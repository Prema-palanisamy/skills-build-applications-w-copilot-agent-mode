function normalizeCollectionResponse(payload) {
  if (Array.isArray(payload)) {
    return payload
  }

  if (!payload || typeof payload !== 'object') {
    return []
  }

  const candidates = ['results', 'items', 'data', 'docs']

  for (const key of candidates) {
    if (Array.isArray(payload[key])) {
      return payload[key]
    }
  }

  return []
}

function getApiBaseUrl() {
  const codespaceName = import.meta.env.VITE_CODESPACE_NAME
  if (codespaceName) {
    return `https://${codespaceName}-8000.app.github.dev/api`
  }

  return 'http://localhost:8000/api'
}

export async function fetchCollection(endpoint) {
  const response = await fetch(`${getApiBaseUrl()}/${endpoint}`)
  if (!response.ok) {
    throw new Error(`Request failed for ${endpoint} (${response.status})`)
  }

  const payload = await response.json()
  return normalizeCollectionResponse(payload)
}

export async function fetchCollectionFromUrl(url) {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`Request failed for ${url} (${response.status})`)
  }

  const payload = await response.json()
  return normalizeCollectionResponse(payload)
}

export { getApiBaseUrl }

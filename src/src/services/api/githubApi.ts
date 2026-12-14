import type { ApiResponse } from '../../types/api'
import { API_HEADERS, API_TIMEOUT } from './endpoints'

const GITHUB_API_BASE = 'https://api.github.com'

async function request<T>(path: string): Promise<T> {
  const controller = new AbortController()

  const timeoutId = setTimeout(
    () => controller.abort(),
    API_TIMEOUT
  )

  try {
    const response = await fetch(`${GITHUB_API_BASE}${path}`, {
      method: 'GET',
      headers: {
        Accept: API_HEADERS.ACCEPT,
      },
      signal: controller.signal,
    })

    if (!response.ok) {
      throw new Error(`GitHub API request failed: ${response.status}`)
    }

    return (await response.json()) as T
  } finally {
    clearTimeout(timeoutId)
  }
}

export async function getRepositoryFile<T>(
  owner: string,
  repository: string,
  filePath: string,
  branch = 'main'
): Promise<T> {
  const encodedPath = filePath
    .split('/')
    .map(encodeURIComponent)
    .join('/')

  const encodedBranch = encodeURIComponent(branch)

  const result = await request<ApiResponse<T>>(
    `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repository)}/contents/${encodedPath}?ref=${encodedBranch}`
  )

  return result.data
}

export async function checkRepository(
  owner: string,
  repository: string
): Promise<boolean> {
  try {
    await request<unknown>(
      `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repository)}`
    )
    return true
  } catch {
    return false
  }
}

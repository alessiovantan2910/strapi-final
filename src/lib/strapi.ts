
const STRAPI_URL = import.meta.env.VITE_API_URL || 'http://localhost:1337'


const API_PATH = 'blogs'

export interface Article {
  documentId: string
  slug: string
  title: string
  description: string
  content: string
  publishedAt: string
  cover?: { url: string } | null
}

// 画像の URL を取得するユーティリティ関数

export function showImage(raw: any): Article {
  return {
    ...raw,
    cover: Array.isArray(raw.cover) ? raw.cover[0] ?? null : raw.cover,
  }
}
// 記事一覧を取得する関数
export async function fetchArticles(): Promise<Article[]> {
  const response = await fetch(
    `${STRAPI_URL}/api/${API_PATH}?populate=cover&sort=publishedAt:desc`
  )
  if (!response.ok) {
    throw new Error(`記事の取得に失敗しました (${response.status})`)
  }
  const json = await response.json()
  return json.data.map(showImage)
}
// 1件の記事を取得する関数
export async function fetchArticleBySlug(slug: string): Promise<Article | null> {
  const response = await fetch(
    `${STRAPI_URL}/api/${API_PATH}?populate=cover&filters[slug][$eq]=${encodeURIComponent(slug)}`
  )
  if (!response.ok) {
    throw new Error(`記事の取得に失敗しました (${response.status})`)
  }
  const json = await response.json()
  return json.data[0] ? showImage(json.data[0]) : null
}
// 画像の URL を取得するユーティリティ関数
export function strapiMedia(url: string | null | undefined): string | null {
  if (!url) return null
  return url.startsWith('http') ? url : `${STRAPI_URL}${url}`
}
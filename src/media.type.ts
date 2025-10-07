export const mediaTypeMap = {
  jpg: 'image/jpeg',
  png: 'image/png',
  gif: 'image/gif',
  webp: 'image/webp',
  svg: 'image/svg+xml',
  mp4: 'video/mp4',
  mov: 'video/quicktime',
} as const

type TMediaType = keyof typeof mediaTypeMap

export type TImageConfig = {
  width: number
  height: number
  quality: number
  type: TMediaType
  key: 'landscape' | 'portrait' | ('open-graph' | (string & {}))
  local_id?: string
  content_id?: string
  block_id?: string
  url?: string
}

export type TMediaPayload = {
  // name: partial-slug to improve SEO by being present in the file name
  name: string
  // file content type
  content_type: string
  // size of the file
  size: number
  // media_key in database (should be unique per content_id). Example: open-graph, header, header-tablet, this-is-a-custom-key etc
  media_key: string
  // content id, 0 for general, a number greated than 0 if it's part of a specific content
  content_id: string
  block_id: string | null
  user_id: string | null
  local_id?: string
  simpleUserId?: string
  video_length?: number
  width?: number
  height?: number
  host?: string
  bucket?: string
  cloud?: string
  blob?: Blob
  tag?: Record<string, string | number | boolean>
  ACL?: 'private' | 'public-read'
}

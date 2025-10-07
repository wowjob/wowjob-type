export type TCopyrightJSON = {
  copyright: string
  company_type: string
  address_line_1: string
  address_line_2: string
  google_map_link: string
}

export const copyrightJSON = {
  copyright: '',
  company_type: '',
  address_line_1: '',
  address_line_2: '',
  google_map_link: '',
}

export type TWebsiteBeliefJSON = {
  website_title: string
  website_subtitle: string
  website_belief: string
}

export type TLandingJSON = {
  website_title: string
  website_subtitle: string
  website_belief: string
  meta_title: string
  meta_description: string
  language?: string
  language_code?: string
  posthog_key?: string
  humanized_key?: string
  gemini_key?: string
  no_index?: string
  general_audience?: string
}

export const socialList = [
  'tiktok',
  'facebook',
  'github',
  'instagram',
  'discord',
  'linkedin',
  'stackoverflow',
  'threads',
  'x',
  'youtube',
  'pinterest',
  'gmb',
] as const

export const socialListIconPathMap = {
  tiktok: 4,
  facebook: 2,
  discord: 2,
  github: 0,
  instagram: 3,
  linkedin: 2,
  stackoverflow: 2,
  threads: 2,
  x: 2,
  youtube: 0,
  pinterest: 0,
  gmb: 12,
}
export type TSocial = (typeof socialList)[number]

export const socialPrefix: Partial<Record<TSocial, string>> = {
  tiktok: '@',
  threads: '@',
  youtube: '@',
  linkedin: 'in/',
  stackoverflow: 'users/',
  gmb: 'https://maps.google.com/maps?cid=',
  discord: 'https://discord.gg/',
}

export type TSocialJSON = Partial<Record<TSocial, string>>

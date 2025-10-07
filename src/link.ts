import type { TStyle } from '@wowjob/css'

export type TLink = {
  href: string
  label: string
  title: string
  theme?: TStyle['theme']
}

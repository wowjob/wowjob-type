export const shareSocialList = ['x', 'facebook', 'linkedin'] as const

export type TShareSocialMap = (typeof shareSocialList)[number]

export type TShareSocialPrefixMap = Record<TShareSocialMap, string>

export const shareSocialPrefixMap: TShareSocialPrefixMap = {
  facebook: 'https://www.facebook.com/sharer/sharer.php?u=',
  linkedin: 'https://www.linkedin.com/sharing/share-offsite/?url=', // Updated to current endpoint; only url supported
  x: 'https://twitter.com/intent/tweet?', // Official; x.com redirects, but twitter.com is documented
}

// cv.types.ts - TypeScript structure for CV data management

export type TCVValue<T = string> = {
  type: 'suggested' | 'manual'
  value: T
}

export type TCVSimpleValue<T = string> = {
  data: Record<string, T>
  selected: string
  list: string[]
}

export type TCVData = {
  fullName: string
  jobTitle: TCVSimpleValue<TCVValue<string>>
  summary: TCVSimpleValue<TCVValue<string>>
  location: TCVSimpleValue<TCVValue<string>>

  socialLinkList: {
    github?: string
    linkedin?: string
    codewars?: string
    facebook?: string
    twitter?: string
    stackOverflowRank?: string
  }

  workExperience: TCVSimpleValue<TCVValue<TWorkExperience>>
  education: TEducation[]
  awardList: TAward[]
  achievementList: TAchievement[]
  faq: Record<string, string>
  recommendationList: TRecommendation[]
}

export type TWorkExperience = {
  company: string
  location: string
  jobTitle: string
  startDate: string
  startDateTime?: number
  endDate?: string
  description: string
  skill: string
}

export type TEducation = {
  school: string
  location: string
  degree: string
  startDate: string
  endDate: string
}

export type TAward = {
  year: string
  title: string
  description?: string
}

export type TAchievement = {
  yearRange: string
  title: string
  description?: string
}

export type TRecommendation = {
  name: string
  title: string
  text: string
  link?: string
}

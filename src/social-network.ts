import type { TDataAction, TDataActionType, TTableNameEntity } from './action'

export type TVideoNetwork =
  | 'tiktok'
  | 'facebook'
  | 'instagram'
  | 'youtube'
  | 'linkedin'
  | 'twitter'
  | 'threads'
  | 'pinterest'
  | 'gmb'

export type TScheduleVideoInput = {
  network: TVideoNetwork
  profileId: string
  title: string
  text: string
  firstComment: string
  sharedAtTime: number // in seconds
  share_cover?: string // image/thumbnail URL
  share_video?: string // video URL
  type: 'video'
}

export type TScheduleImageInput = {
  network: TVideoNetwork
  profileId: string
  title: string
  text: string
  firstComment: string
  share_image?: string | string[]
  sharedAtTime: number // in seconds
  type: TDataActionType
}

export type TScheduleInput = (TScheduleVideoInput | TScheduleImageInput) & {
  created_by?: string
  local_id?: string
  remote_id?: string
  schedule_at_time?: string
  created_at?: string
  updated_at?: string
}

export type TSchedulePayload<
  SourceType extends Record<string, any>,
  OmitKeys extends keyof SourceType,
> = {
  data: TScheduleInput
  entity: 'schedule'
  action: TDataAction
  host?: string
  state?: string
  auto_publish?: boolean
  tableName: TTableNameEntity<SourceType, OmitKeys>
  type: TDataActionType
}

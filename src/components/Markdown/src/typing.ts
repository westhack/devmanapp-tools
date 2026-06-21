import type Vditor from 'vditor'

export interface MarkDownActionType {
  getVditor: () => Vditor
}

declare interface Fn<T = any, R = T> {
  (...arg: T[]): R
}

declare type Nullable<T> = T | null


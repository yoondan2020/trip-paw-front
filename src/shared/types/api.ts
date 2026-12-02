// 공통 응답 형식 (05. API·외부 연동 명세 응답 형식)

export type FieldError = {
  field: string
  message: string
}

export type ErrorResponse = {
  code: string
  message: string
  fieldErrors?: FieldError[]
}

export type PageResponse<T> = {
  items: T[]
  page: number
  size: number
  totalElements: number
  totalPages: number
}

export type ListResponse<T> = {
  items: T[]
}

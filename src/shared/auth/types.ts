// A-AUTH-002 토큰 재발급 응답
export type RefreshTokenResponse = {
  accessToken: string
  expiresIn: number
}

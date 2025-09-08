export const Role = {
  USUARIO: 1,
  ADMIN: 2,
} as const

export type Role = typeof Role[keyof typeof Role];
export type PartSubstitution = {
  brand: string
  partNumber: string
  imageUrl?: string
}

export type PartSouqDetail = {
  oem: string
  imageUrl?: string
  weight?: string
  compatibility: string[]
  substitutions: PartSubstitution[]
}
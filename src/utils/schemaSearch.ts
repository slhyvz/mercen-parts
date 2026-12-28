import type { PartSchema } from '../types/parts'
import { splitNumericPrefix, translatePartText } from './autoPartTranslator'
import { matchesSearchQuery } from './textSearch'

export function getSchemaNumberLabel(name: string): string {
  const { prefix } = splitNumericPrefix(name)
  if (prefix.trim()) return prefix.trim()
  const match = name.match(/^(\d{1,4})\b/)
  return match?.[1] ?? ''
}

export function schemaMatchesQuery(schema: PartSchema, query: string): boolean {
  const trName = translatePartText(schema.name)
  const schemaNo = getSchemaNumberLabel(schema.name)
  return matchesSearchQuery(query, trName, schema.name, schemaNo)
}
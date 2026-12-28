import { ChevronDown, ChevronRight, Layers, Search, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import type { PartDisplayLang } from '../hooks/usePartLanguage'
import type { PartCategory, PartSchema } from '../types/parts'
import { schemaMatchesQuery } from '../utils/schemaSearch'
import { translatePartText } from '../utils/autoPartTranslator'

type CategoryPanelProps = {
  categories: PartCategory[]
  selectedSchemaId: string | null
  onSelectSchema: (schema: PartSchema, category: PartCategory) => void
  vehicleLabel?: string
  loading?: boolean
  partLang: PartDisplayLang
}

export function CategoryPanel({
  categories,
  selectedSchemaId,
  onSelectSchema,
  vehicleLabel,
  loading,
  partLang,
}: CategoryPanelProps) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})
  const [schemaQuery, setSchemaQuery] = useState('')

  const toggle = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const filteredCategories = useMemo((): PartCategory[] => {
    const q = schemaQuery.trim()
    if (!q) return categories

    const matched: PartCategory[] = []
    for (const cat of categories) {
      const children = (cat.children ?? []).filter((s) => schemaMatchesQuery(s, q))
      if (children.length > 0) {
        matched.push({ ...cat, children })
      }
    }
    return matched
  }, [categories, schemaQuery])

  const isFiltering = schemaQuery.trim().length > 0

  return (
    <aside className="glass-panel flex h-full min-h-0 flex-col overflow-hidden">
      <div className="border-b border-mercen-border px-4 py-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-mercen-ink">
          <Layers className="h-4 w-4 text-mercen-accent" />
          Kategoriler &amp; şemalar
        </div>
        <div className="relative mt-2">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-mercen-sub" />
          <input
            type="search"
            value={schemaQuery}
            onChange={(e) => setSchemaQuery(e.target.value)}
            placeholder="Şema ara (TR / EN / no)"
            className="glass-input h-8 w-full py-1.5 pl-8 pr-8 text-xs"
            spellCheck={false}
            autoComplete="off"
          />
          {schemaQuery && (
            <button
              type="button"
              className="absolute right-1.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-mercen-sub hover:bg-mercen-muted hover:text-mercen-ink"
              onClick={() => setSchemaQuery('')}
              aria-label="Aramayı temizle"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
        {vehicleLabel && (
          <p className="mt-2 line-clamp-2 text-[11px] text-mercen-sub">{vehicleLabel}</p>
        )}
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto p-2">
        {loading && (
          <p className="px-2 py-4 text-center text-xs text-mercen-sub">
            PartSouq&apos;ta VIN açılıyor…
          </p>
        )}
        {!loading && categories.length === 0 && (
          <p className="px-2 py-4 text-center text-xs text-mercen-sub">
            VIN sorgulayın; kategoriler burada listelenir.
          </p>
        )}
        {!loading && isFiltering && filteredCategories.length === 0 && (
          <p className="px-2 py-4 text-center text-xs text-mercen-sub">Eşleşen şema yok.</p>
        )}
        <ul className="space-y-1">
          {filteredCategories.map((cat) => {
            const open = isFiltering ? true : (expanded[cat.id] ?? true)
            return (
              <li key={cat.id}>
                <button
                  type="button"
                  className="flex w-full items-center gap-1 rounded-lg px-2 py-1.5 text-left text-xs font-semibold text-mercen-ink hover:bg-mercen-muted"
                  onClick={() => toggle(cat.id)}
                >
                  {open ? (
                    <ChevronDown className="h-4 w-4 shrink-0 text-mercen-sub" />
                  ) : (
                    <ChevronRight className="h-4 w-4 shrink-0 text-mercen-sub" />
                  )}
                  {cat.name}
                </button>
                {open && cat.children && (
                  <ul className="ml-5 mt-0.5 space-y-0.5 border-l border-mercen-border pl-2">
                    {cat.children.map((schema) => {
                      const active = selectedSchemaId === schema.id
                      return (
                        <li key={schema.id}>
                          <button
                            type="button"
                            title={partLang === 'tr' ? schema.name : undefined}
                            onClick={() => onSelectSchema(schema, cat)}
                            className={`w-full rounded-lg px-2 py-1.5 text-left text-[11px] transition ${
                              active
                                ? 'bg-mercen-accent-soft font-semibold text-mercen-accent'
                                : 'text-mercen-sub hover:bg-mercen-muted hover:text-mercen-ink'
                            }`}
                          >
                            {partLang === 'tr' ? translatePartText(schema.name) : schema.name}
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </aside>
  )
}
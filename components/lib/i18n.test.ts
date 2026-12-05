import { describe, it, expect } from 'vitest'
import { translations } from './i18n'

describe('translations', () => {
  it('should have English translations', () => {
    expect(translations.en).toBeDefined()
    expect(translations.en.join).toBe('Join Innovation Club')
  })

  it('should have French translations', () => {
    expect(translations.fr).toBeDefined()
    expect(translations.fr.join).toBe('Rejoindre le Club Innovation')
  })

  it('should have Arabic translations', () => {
    expect(translations.ar).toBeDefined()
    expect(translations.ar.join).toBe('الانضمام إلى نادي الابتكار')
  })
})

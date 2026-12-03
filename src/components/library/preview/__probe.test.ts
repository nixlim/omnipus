import { it, expect } from 'vitest'
import { writeFileSync } from 'node:fs'
import { buildXlsxBytes, sparseRuleSpec } from './testdata/xlsxTestBytes'
import JSZip from 'jszip'

it('probe: dump rels+styles', async () => {
  const bytes = await buildXlsxBytes(sparseRuleSpec())
  const zip = await JSZip.loadAsync(bytes)
  writeFileSync('probe-rels-dump.xml', await zip.file('xl/_rels/workbook.xml.rels')!.async('string'))
  writeFileSync('probe-styles-dump.xml', await zip.file('xl/styles.xml')!.async('string'))
  expect(true).toBe(true)
})

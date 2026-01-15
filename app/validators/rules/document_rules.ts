import vine from '@vinejs/vine'
import type { FieldContext } from '@vinejs/vine/types'
import { isValidCPFOrCNPJ } from '../document_validator.js'

/**
 * VineJS validation rule for CPF or CNPJ documents
 */
function validateCPFOrCNPJ(value: unknown, _options: Record<string, any>, field: FieldContext) {
  if (typeof value !== 'string') {
    return
  }

  if (!field.isValid) {
    return
  }

  const isValid = isValidCPFOrCNPJ(value)

  if (!isValid) {
    field.report('The {{ field }} must be a valid CPF or CNPJ', 'cpfOrCnpj', field)
  }
}

/**
 * VineJS rule for validating CPF or CNPJ documents
 * Usage: vine.string().use(cpfOrCnpjRule())
 */
export const cpfOrCnpjRule = vine.createRule(validateCPFOrCNPJ)

/**
 * Document validation utilities
 * Provides validation functions for Brazilian CPF and CNPJ documents
 */

/**
 * Validates CPF (Brazilian individual tax ID)
 * CPF format: 11 digits with check digits
 *
 * @param cpf - CPF string (can be formatted or unformatted)
 * @returns true if the CPF is valid, false otherwise
 */
export function isValidCPF(cpf: string): boolean {
  // Remove non-digit characters
  const cleanCPF = cpf.replace(/\D/g, '')

  // Must have exactly 11 digits
  if (cleanCPF.length !== 11) {
    return false
  }

  // Check if all digits are the same (invalid CPF)
  if (/^(\d)\1{10}$/.test(cleanCPF)) {
    return false
  }

  // Validate check digits
  let sum = 0
  let remainder: number

  // Validate first check digit
  for (let i = 1; i <= 9; i++) {
    sum += parseInt(cleanCPF.substring(i - 1, i)) * (11 - i)
  }
  remainder = (sum * 10) % 11
  if (remainder === 10 || remainder === 11) remainder = 0
  if (remainder !== parseInt(cleanCPF.substring(9, 10))) {
    return false
  }

  // Validate second check digit
  sum = 0
  for (let i = 1; i <= 10; i++) {
    sum += parseInt(cleanCPF.substring(i - 1, i)) * (12 - i)
  }
  remainder = (sum * 10) % 11
  if (remainder === 10 || remainder === 11) remainder = 0
  if (remainder !== parseInt(cleanCPF.substring(10, 11))) {
    return false
  }

  return true
}

/**
 * Validates CNPJ (Brazilian company tax ID)
 * CNPJ format: 14 digits with check digits
 *
 * @param cnpj - CNPJ string (can be formatted or unformatted)
 * @returns true if the CNPJ is valid, false otherwise
 */
export function isValidCNPJ(cnpj: string): boolean {
  // Remove non-digit characters
  const cleanCNPJ = cnpj.replace(/\D/g, '')

  // Must have exactly 14 digits
  if (cleanCNPJ.length !== 14) {
    return false
  }

  // Check if all digits are the same (invalid CNPJ)
  if (/^(\d)\1{13}$/.test(cleanCNPJ)) {
    return false
  }

  // Validate first check digit
  let length = cleanCNPJ.length - 2
  let numbers = cleanCNPJ.substring(0, length)
  const digits = cleanCNPJ.substring(length)
  let sum = 0
  let pos = length - 7

  for (let i = length; i >= 1; i--) {
    sum += parseInt(numbers.charAt(length - i)) * pos--
    if (pos < 2) pos = 9
  }

  let result = sum % 11 < 2 ? 0 : 11 - (sum % 11)
  if (result !== parseInt(digits.charAt(0))) {
    return false
  }

  // Validate second check digit
  length = length + 1
  numbers = cleanCNPJ.substring(0, length)
  sum = 0
  pos = length - 7

  for (let i = length; i >= 1; i--) {
    sum += parseInt(numbers.charAt(length - i)) * pos--
    if (pos < 2) pos = 9
  }

  result = sum % 11 < 2 ? 0 : 11 - (sum % 11)
  if (result !== parseInt(digits.charAt(1))) {
    return false
  }

  return true
}

/**
 * Validates if a document is either a valid CPF or CNPJ
 *
 * @param document - Document string (can be formatted or unformatted)
 * @returns true if the document is a valid CPF or CNPJ, false otherwise
 */
export function isValidCPFOrCNPJ(document: string): boolean {
  return isValidCPF(document) || isValidCNPJ(document)
}

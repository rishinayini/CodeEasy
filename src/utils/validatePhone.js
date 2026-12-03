export const COUNTRY_CODE = '+254';

// The only number the mock login accepts.
export const MOCK_VALID_PHONE = '+254712345678';

// Lets users type "+254 712 345 678" or "+254-712-345-678".
export function normalizePhone(input) {
  return input.replace(/[\s-]/g, '');
}

// Returns an error message, or an empty string when the format is valid.
export function validatePhone(input) {
  const phone = normalizePhone(input);

  if (!phone) {
    return 'Phone number is required.';
  }
  if (!phone.startsWith(COUNTRY_CODE)) {
    return `Phone number must start with the country code ${COUNTRY_CODE}.`;
  }
  if (!/^\+254\d{9}$/.test(phone)) {
    return `Enter 9 digits after ${COUNTRY_CODE}, e.g. ${MOCK_VALID_PHONE}.`;
  }
  return '';
}

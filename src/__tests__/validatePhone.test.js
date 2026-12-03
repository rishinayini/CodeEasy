import { MOCK_VALID_PHONE, normalizePhone, validatePhone } from '../utils/validatePhone';

describe('validatePhone', () => {
  it('requires a value', () => {
    expect(validatePhone('')).toBe('Phone number is required.');
    expect(validatePhone('   ')).toBe('Phone number is required.');
  });

  it('requires the +254 country code', () => {
    expect(validatePhone('0712345678')).toMatch(/must start with the country code \+254/);
    expect(validatePhone('+1712345678')).toMatch(/must start with the country code \+254/);
  });

  it('requires exactly 9 digits after the country code', () => {
    expect(validatePhone('+25471234')).toMatch(/Enter 9 digits/);
    expect(validatePhone('+2547123456789')).toMatch(/Enter 9 digits/);
    expect(validatePhone('+254abc345678')).toMatch(/Enter 9 digits/);
  });

  it('accepts a well-formed number, ignoring spaces and dashes', () => {
    expect(validatePhone(MOCK_VALID_PHONE)).toBe('');
    expect(validatePhone('+254 712 345 678')).toBe('');
    expect(validatePhone('+254-712-345-678')).toBe('');
  });

  it('normalizes formatting characters away', () => {
    expect(normalizePhone('+254 712-345 678')).toBe('+254712345678');
  });
});

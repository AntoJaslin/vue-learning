import { EMAIL_REGEX } from '../../pages/core/const';

export const isRequired = (value, fieldName) => !!value || `${fieldName} is required`;

export const isEmail = (value) => {
  return EMAIL_REGEX.test(value) || 'Invalid email address';
};

export const minLength = (value, length, fieldName) => (value && value.length >= length) || `${fieldName} must be at least ${length} characters long`;

export const isPasswordMatch = (value, password) => {
  return value === password || 'Passwords do not match';
};

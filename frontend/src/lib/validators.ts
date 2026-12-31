import { isEmail } from "class-validator";

// Each check returns the exact problem to show the user, or undefined when the value is valid.

export function checkEmail(value: string) {
  if (!value) return "Email is required";
  if (/\s/.test(value)) return "Email can't contain spaces";
  if (!value.includes("@")) return "Email must include an @ sign";
  if (value.startsWith("@")) return "Add the part before the @ sign";
  if (!/@[^@]+\.[^@.]{2,}$/.test(value)) return "Email needs a full domain, like gmail.com";
  if (!isEmail(value)) return "Enter a valid email address";
}

// Autofill often writes phone numbers like "+977 981-2345678". Removes the separators, and leaves other text alone.
export function cleanPhone(value: string) {
  const compact = value.replace(/[\s().-]/g, "");
  return /^\+?\d+$/.test(compact) ? compact : value;
}

export function checkPhone(value: string) {
  if (!value) return "Phone number is required";
  const digits = value.replace(/^\+977|^977(?=\d{10}$)/, "");
  if (!/^\d+$/.test(digits)) return "Phone number can only contain numbers";
  if (!/^9[78]/.test(digits)) return "Phone number must start with 97 or 98";
  if (digits.length !== 10) return `Phone number must be 10 digits (you entered ${digits.length})`;
}

export function checkEmailOrPhone(value: string) {
  if (!value) return "Email or phone number is required";
  return /^\+?\d*$/.test(value) ? checkPhone(value) : checkEmail(value);
}

// The one list of password rules, also used by the strength bar. Keep in step with the backend's create-user.dto.ts.
const passwordRules = [
  { pattern: /.{8,}/, need: "at least 8 characters" },
  { pattern: /[a-z]/, need: "a lowercase letter" },
  { pattern: /[A-Z]/, need: "an uppercase letter" },
  { pattern: /\d/, need: "a number" },
  { pattern: /[^A-Za-z0-9\s]/, need: "a special character (like @ or #)" },
];

const missingRules = (password: string) => passwordRules.filter(({ pattern }) => !pattern.test(password));

export function checkPassword(value: string) {
  if (!value) return "Password is required";
  const missing = missingRules(value).map(({ need }) => need);
  if (missing.length) return `Password still needs ${new Intl.ListFormat("en").format(missing)}`;
}

export function getPasswordStrength(password: string) {
  const total = passwordRules.length;
  const score = total - missingRules(password).length;
  const label = score === total ? "Strong" : score >= 3 ? "Medium" : "Weak";
  return { score, total, label };
}

export function checkFullName(value: string) {
  const name = value.trim();
  if (!name) return "Full name is required";
  if (name.length < 3) return "Full name must be at least 3 characters";
}

export function checkConfirmPassword(value: string, password: string) {
  if (!value) return "Please confirm your password";
  if (value !== password) return "Passwords do not match";
}

// Brazilian CPF and CNPJ validation.
const digitsOf = (v) => v.replace(/[.\-/\s]/g, "");

export function validateCpf(value) {
  const s = digitsOf(value);
  if (!/^[0-9]{11}$/.test(s)) return { valid: false, reason: "must be 11 digits" };
  if (new Set(s).size === 1) return { valid: false, reason: "repeated digits are not valid" };
  const nums = s.split("").map(Number);
  for (const pos of [9, 10]) {
    let total = 0;
    for (let i = 0; i < pos; i++) total += nums[i] * (pos + 1 - i);
    const check = ((total * 10) % 11) % 10;
    if (nums[pos] !== check) return { valid: false, reason: `check digit ${pos - 8} does not match` };
  }
  return { valid: true, reason: null, formatted: `${s.slice(0, 3)}.${s.slice(3, 6)}.${s.slice(6, 9)}-${s.slice(9)}` };
}

export function validateCnpj(value) {
  const s = digitsOf(value);
  if (!/^[0-9]{14}$/.test(s)) return { valid: false, reason: "must be 14 digits" };
  if (new Set(s).size === 1) return { valid: false, reason: "repeated digits are not valid" };
  const nums = s.split("").map(Number);
  const w1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  const w2 = [6, ...w1];
  for (const [n, w] of [[12, w1], [13, w2]]) {
    let total = 0;
    for (let i = 0; i < n; i++) total += nums[i] * w[i];
    const r = total % 11;
    const check = r < 2 ? 0 : 11 - r;
    if (nums[n] !== check) return { valid: false, reason: `check digit ${n - 11} does not match` };
  }
  return { valid: true, reason: null, formatted: `${s.slice(0, 2)}.${s.slice(2, 5)}.${s.slice(5, 8)}/${s.slice(8, 12)}-${s.slice(12)}` };
}

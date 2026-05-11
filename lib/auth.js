import crypto from "crypto";

const keyLength = 64;

export function toPublicUser(user) {
  if (!user) return null;
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role || "user"
  };
}

export function validatePhone(phone) {
  return /^\d{10}$/.test(String(phone || "").trim());
}

export function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

export function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizeEmail(email));
}

export function validatePassword(password) {
  return String(password || "").length >= 6;
}

export async function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derivedKey = await new Promise((resolve, reject) => {
    crypto.scrypt(String(password), salt, keyLength, (error, key) => {
      if (error) reject(error);
      else resolve(key);
    });
  });

  return `scrypt:${salt}:${derivedKey.toString("hex")}`;
}

export async function verifyPassword(password, passwordHash) {
  const [algorithm, salt, expectedHash] = String(passwordHash || "").split(":");
  if (algorithm !== "scrypt" || !salt || !expectedHash) return false;

  const derivedKey = await new Promise((resolve, reject) => {
    crypto.scrypt(String(password), salt, keyLength, (error, key) => {
      if (error) reject(error);
      else resolve(key);
    });
  });

  const expected = Buffer.from(expectedHash, "hex");
  return expected.length === derivedKey.length && crypto.timingSafeEqual(expected, derivedKey);
}

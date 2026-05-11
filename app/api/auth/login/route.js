import { NextResponse } from "next/server";
import { appendJson, readJson } from "@/lib/jsonDb";
import { generateUserId } from "@/lib/ids";
import {
  hashPassword,
  normalizeEmail,
  toPublicUser,
  validateEmail,
  validatePassword,
  verifyPassword
} from "@/lib/auth";

const SUPERADMIN_NAME = "Superadmin";
const SUPERADMIN_EMAIL = "superadmin@ezyfeedback.com";
const SUPERADMIN_PASSWORD = "superadmin@ezyfeedback.com";

async function ensureSuperadmin(users) {
  const email = normalizeEmail(SUPERADMIN_EMAIL);

  if (users.some((user) => normalizeEmail(user.email) === email)) {
    return users;
  }

  const now = new Date().toISOString();
  const superadmin = {
    id: generateUserId(),
    name: SUPERADMIN_NAME,
    email,
    role: "superadmin",
    passwordHash: await hashPassword(SUPERADMIN_PASSWORD),
    createdAt: now,
    updatedAt: now
  };

  await appendJson("users.json", superadmin);
  return [...users, superadmin];
}

export async function POST(request) {
  const body = await request.json();
  const email = normalizeEmail(body.email);
  const password = String(body.password || "");
  const name = String(body.name || "").trim();

  if (!validateEmail(email)) {
    return NextResponse.json({ success: false, message: "Valid email is required" }, { status: 400 });
  }

  if (!validatePassword(password)) {
    return NextResponse.json({ success: false, message: "Password must be at least 6 characters" }, { status: 400 });
  }

  let users = await readJson("users.json");
  users = await ensureSuperadmin(users);

  const existing = users.find((user) => normalizeEmail(user.email) === email);
  if (existing) {
    const valid = await verifyPassword(password, existing.passwordHash);
    if (!valid) {
      return NextResponse.json({ success: false, message: "Invalid email or password" }, { status: 401 });
    }

    return NextResponse.json({ success: true, isNewUser: false, user: toPublicUser(existing) });
  }

  if (!name) {
    return NextResponse.json({ success: false, message: "Name is required for new account" }, { status: 400 });
  }

  const now = new Date().toISOString();
  const user = {
    id: generateUserId(),
    name,
    email,
    role: "user",
    passwordHash: await hashPassword(password),
    createdAt: now,
    updatedAt: now
  };

  await appendJson("users.json", user);
  return NextResponse.json({ success: true, isNewUser: true, user: toPublicUser(user) });
}

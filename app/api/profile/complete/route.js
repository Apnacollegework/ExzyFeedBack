import { NextResponse } from "next/server";
import { appendJson, readJson, updateJson } from "@/lib/jsonDb";
import { validatePhone, toPublicUser } from "@/lib/auth";
import { generateUserId } from "@/lib/ids";

export async function POST(request) {
  const { name, phone } = await request.json();
  const trimmedName = String(name || "").trim();

  if (!trimmedName) {
    return NextResponse.json({ success: false, message: "Name is required" }, { status: 400 });
  }
  if (!validatePhone(phone)) {
    return NextResponse.json({ success: false, message: "Phone must be 10 digits" }, { status: 400 });
  }

  const users = await readJson("users.json");
  const existing = users.find((item) => item.phone === phone);
  const now = new Date().toISOString();

  if (existing) {
    let updatedUser;
    await updateJson("users.json", (items) =>
      items.map((item) => {
        if (item.phone !== phone) return item;
        updatedUser = { ...item, name: trimmedName, updatedAt: now };
        return updatedUser;
      })
    );
    return NextResponse.json({ success: true, user: toPublicUser(updatedUser) });
  }

  const user = {
    id: generateUserId(),
    name: trimmedName,
    phone,
    createdAt: now,
    updatedAt: now
  };
  await appendJson("users.json", user);
  return NextResponse.json({ success: true, user: toPublicUser(user) });
}

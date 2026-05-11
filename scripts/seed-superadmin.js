const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { MongoClient } = require("mongodb");

const SUPERADMIN_NAME = "Superadmin";
const SUPERADMIN_EMAIL = "superadmin@ezyfeedback.com";
const SUPERADMIN_PASSWORD = "superadmin@ezyfeedback.com";
const KEY_LENGTH = 64;

function loadEnv() {
  const envPath = path.join(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return;

  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const separator = trimmed.indexOf("=");
    if (separator === -1) continue;

    const key = trimmed.slice(0, separator).trim();
    const value = trimmed.slice(separator + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[key]) process.env[key] = value;
  }
}

function generateUserId() {
  return `usr_${Math.random().toString(36).slice(2, 8)}`;
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const key = crypto.scryptSync(String(password), salt, KEY_LENGTH);
  return `scrypt:${salt}:${key.toString("hex")}`;
}

async function main() {
  loadEnv();

  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is not configured in .env.local");
  }

  const client = new MongoClient(process.env.MONGODB_URI);
  await client.connect();

  try {
    const db = client.db(process.env.MONGODB_DB || "ezyfeedback");
    const users = db.collection("users");
    const integrations = db.collection("integrations");
    const feedbacks = db.collection("feedbacks");
    const now = new Date().toISOString();

    const existing = await users.findOne({ email: SUPERADMIN_EMAIL });
    if (!existing) {
      await users.insertOne({
        id: generateUserId(),
        name: SUPERADMIN_NAME,
        email: SUPERADMIN_EMAIL,
        role: "superadmin",
        passwordHash: hashPassword(SUPERADMIN_PASSWORD),
        createdAt: now,
        updatedAt: now
      });
      console.log(`Seeded superadmin: ${SUPERADMIN_EMAIL}`);
    } else if (existing.role !== "superadmin" || !existing.passwordHash) {
      await users.updateOne(
        { email: SUPERADMIN_EMAIL },
        {
          $set: {
            name: existing.name || SUPERADMIN_NAME,
            role: "superadmin",
            passwordHash: existing.passwordHash || hashPassword(SUPERADMIN_PASSWORD),
            updatedAt: now
          }
        }
      );
      console.log(`Updated existing superadmin: ${SUPERADMIN_EMAIL}`);
    } else {
      console.log(`Superadmin already exists: ${SUPERADMIN_EMAIL}`);
    }

    const [userCount, integrationCount, feedbackCount] = await Promise.all([
      users.countDocuments(),
      integrations.countDocuments(),
      feedbacks.countDocuments()
    ]);

    console.log(`MongoDB verified. users=${userCount}, integrations=${integrationCount}, feedbacks=${feedbackCount}`);
  } finally {
    await client.close();
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});

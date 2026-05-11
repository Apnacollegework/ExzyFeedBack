import fs from "fs/promises";
import path from "path";
import { getCollection, isMongoConfigured } from "@/lib/mongoDb";

const dataDir = path.join(process.cwd(), "data");

function collectionName(fileName) {
  return String(fileName).replace(/\.json$/i, "");
}

async function ensureFile(fileName) {
  const filePath = path.join(dataDir, fileName);
  await fs.mkdir(dataDir, { recursive: true });
  try {
    await fs.access(filePath);
  } catch {
    await fs.writeFile(filePath, "[]", "utf8");
  }
  return filePath;
}

export async function readJson(fileName) {
  if (isMongoConfigured()) {
    const collection = await getCollection(collectionName(fileName));
    return collection.find({}, { projection: { _id: 0 } }).toArray();
  }

  const filePath = await ensureFile(fileName);
  const raw = await fs.readFile(filePath, "utf8");
  try {
    const data = JSON.parse(raw || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    await fs.writeFile(filePath, "[]", "utf8");
    return [];
  }
}

export async function writeJson(fileName, data) {
  if (isMongoConfigured()) {
    const collection = await getCollection(collectionName(fileName));
    await collection.deleteMany({});
    if (data.length) {
      await collection.insertMany(data);
    }
    return data;
  }

  const filePath = await ensureFile(fileName);
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf8");
  return data;
}

export async function appendJson(fileName, item) {
  if (isMongoConfigured()) {
    const collection = await getCollection(collectionName(fileName));
    await collection.insertOne(item);
    return item;
  }

  const data = await readJson(fileName);
  data.push(item);
  await writeJson(fileName, data);
  return item;
}

export async function updateJson(fileName, callback) {
  const data = await readJson(fileName);
  const nextData = await callback(data);
  await writeJson(fileName, nextData);
  return nextData;
}

function randomPart() {
  return Math.random().toString(36).slice(2, 8);
}

export function generateUserId() {
  return `usr_${randomPart()}`;
}

export function generateInternalIntegrationId() {
  return `int_${randomPart()}`;
}

export function generateIntegrationId() {
  return `fb_live_${randomPart()}`;
}

export function generateAuthId() {
  return `auth_${randomPart()}`;
}

export function generateFeedbackId() {
  return `fdb_${randomPart()}`;
}

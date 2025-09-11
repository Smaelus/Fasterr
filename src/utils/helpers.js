export function formatDateTime(timestamp) {
  const date = new Date(timestamp);
  return date.toLocaleString();
}

export function getFirstName(fullName) {
  return fullName.split(' ')[0];
}

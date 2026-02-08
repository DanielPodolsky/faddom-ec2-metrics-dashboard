export function isValidIp(ip: string): boolean {
  const parts = ip.split(".");

  if (parts.length !== 4) {
    return false;
  }

  for (const part of parts) {
    const num = Number(part);
    if (
      part.trim() === "" ||
      isNaN(num) ||
      !Number.isInteger(num) ||
      num < 0 ||
      num > 255
    ) {
      return false;
    }
  }

  return true;
}

export function validateProjectName(name: string): boolean {
  const regex = /^[a-z0-9][a-z0-9_-]*$/;
  return regex.test(name);
}
import { runCommand } from "./runner.js";

export function validateProjectName(name: string): boolean {
  const regex = /^[a-z][a-z0-9_-]*$/;
  return regex.test(name);
}

export async function isPackageManagerInstalled(
  packageManager: string
): Promise<boolean> {
  try {
    await runCommand(packageManager, ["--version"]);
    return true;
  } catch (error) {
    return false;
  }
}
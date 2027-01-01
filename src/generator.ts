import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { runCommand } from "./runner.js";
import { log } from "@clack/prompts";
import { configureNativeWind, installNativeWind } from "./nativewind.js";
import { configureSupabase, installSupabase } from "./supabase.js";
import { configureAuth } from "./auth.js";
import {
  installRevenueCat,
  configureRevenueCat,
} from "./revenuecat.js";

export function getprojectPath(projectName: string): string {
  const projectPath = resolve(process.cwd(), projectName);

  if (existsSync(projectPath)) {
    throw new Error(`Directory "${projectPath}" already exists. Please choose a different project name or remove the existing directory.`);
  }

  return projectPath;
}

export async function generateProject(
  projectName: string,
  packageManager: string
): Promise<void> {
  const projectPath = getprojectPath(projectName);

  if (!["npm", "pnpm", "yarn", "bun"].includes(packageManager)) {
    throw new Error(`Unsupported package manager: ${packageManager}. Supported package managers are: npm, pnpm, yarn, bun.`);
  }

  await runCommand("npx", [
    "--yes",
    "create-expo-app@latest",
    projectName,
    "--template",
    "default@sdk-58",
    "--no-install",
    "--yes",
  ])

  await runCommand(packageManager, ["install"], projectPath);

  await runCommand(
    packageManager,
    ["install"],
    projectPath
  );

  log.info("Installing NativeWind...");

  await installNativeWind(projectPath, packageManager);

  log.info("Configuring NativeWind...");

  await configureNativeWind(projectPath);

  log.success("NativeWind configured successfully.");

  log.info("Installing Supabase...");

  await installSupabase(projectPath, packageManager);

  log.info("Configuring Supabase...");

  await configureSupabase(projectPath);

  log.success("Supabase configured successfully.");

  log.info("Configuring supabase authentication...");

  await configureAuth(projectPath);

  log.success("Supabase Authentication configured successfully.");

  log.info("Installing RevenueCat...");

  await installRevenueCat(projectPath, packageManager);

  log.info("Configuring RevenueCat...");

  await configureRevenueCat(projectPath);

  log.success("RevenueCat configured successfully.");
}
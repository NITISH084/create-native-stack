import { runCommand } from "./runner.js";
import { mkdir, copyFile } from "node:fs/promises";
import { constants } from "node:fs";
import { join } from "node:path";

export async function installRevenueCat(
  projectPath: string,
  packageManager: string
): Promise<void> {
  await runCommand(
    "npx",
    [
      "expo",
      "install",
      "react-native-purchases@12.5.2",
      "react-native-purchases-ui@12.5.2",
      "expo-dev-client",
      `--${packageManager}`,
    ],
    projectPath
  );
}

export async function configureRevenueCat(
  projectPath: string
): Promise<void> {
  const templateDirectory = new URL(
    "../templates/revenuecat/",
    import.meta.url
  );

  const providersPath = join(
    projectPath,
    "src",
    "providers"
  );

  const servicesPath = join(
    projectPath,
    "src",
    "lib",
    "services"
  );

  await mkdir(providersPath, { recursive: true });
  await mkdir(servicesPath, { recursive: true });

  await copyFile(
    new URL(
      "providers/revenuecat-provider.tsx",
      templateDirectory
    ),
    join(providersPath, "revenuecat-provider.tsx"),
    constants.COPYFILE_EXCL
  );

  await copyFile(
    new URL(
      "lib/services/revenuecat.ts",
      templateDirectory
    ),
    join(servicesPath, "revenuecat.ts"),
    constants.COPYFILE_EXCL
  );
}
import {
  cp,
  mkdir,
  copyFile,
  rm,
} from "node:fs/promises";

import { constants } from "node:fs";
import { join } from "node:path";

export async function configureAuth(
  projectPath: string
): Promise<void> {
  const templateDirectory = new URL(
    "../templates/auth/",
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
      "providers/auth-provider.tsx",
      templateDirectory
    ),
    join(providersPath, "auth-provider.tsx"),
    constants.COPYFILE_EXCL
  );

  await copyFile(
    new URL(
      "lib/services/auth.ts",
      templateDirectory
    ),
    join(servicesPath, "auth.ts"),
    constants.COPYFILE_EXCL
  );

  const appPath = join(projectPath, "src", "app");
  // Remove the freshly generated Expo example routes.
  await rm(appPath, {
    recursive: true,
  });

  await cp(
    new URL("app/", templateDirectory),
    appPath,
    { recursive: true }
  );
}
import { runCommand } from "./runner.js";
import { mkdir, copyFile } from "node:fs/promises";
import { constants } from "node:fs";
import { join } from "node:path";

export async function installSupabase(
  projectPath: string,
  packageManager: string
): Promise<void> {
  await runCommand(
    "npx",
    [
      "expo",
      "install",
      "@supabase/supabase-js@2.121.0",
      "expo-sqlite",
      "react-native-url-polyfill",
      `--${packageManager}`,
    ],
    projectPath
  )
}

export async function configureSupabase(
  projectPath: string
): Promise<void> {
  const templateDirectory = new URL(
    "../templates/supabase/",
    import.meta.url
  )

  const libDirectory = join(projectPath, "src", "lib");

  await mkdir( libDirectory, { recursive: true } );

  await copyFile(
    new URL("supabase.ts", templateDirectory),
    join(libDirectory, "supabase.ts"),
    constants.COPYFILE_EXCL
  );

  await copyFile(
    new URL(".env.example", templateDirectory),
    join(projectPath, ".env.example"),
    constants.COPYFILE_EXCL
  );

}
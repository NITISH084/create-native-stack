import { runCommand } from "./runner.js";
import { copyFile, readFile, writeFile } from "node:fs/promises";
import { constants } from "node:fs";
import { join } from "node:path";

export async function installNativeWind(
  projectPath: string,
  packageManager: string
): Promise<void> {
  // Install NativeWind and its peer dependencies
  await runCommand(
    "npx",
    [
      "expo",
      "install",
      "nativewind@4.2.7",
      "react-native-reanimated",
      "react-native-worklets",
      "react-native-safe-area-context",
      `--${packageManager}`,
    ],
    projectPath
  );

  // Install Tailwind CSS and its peer dependencies
  await runCommand(
    "npx",
    [
      "expo",
      "install",
      "tailwindcss@3.4.17",
      "babel-preset-expo",
      `--${packageManager}`,
      "--",
      "-D",
    ],
    projectPath
  );
}

export async function configureNativeWind(
  projectPath: string
): Promise<void> {

  const templates = [
    "tailwind.config.js",
    "babel.config.js",
    "metro.config.js",
    "nativewind.css",
    "nativewind-env.d.ts",
  ];

  const templateDirectory = new URL(
    "../templates/nativewind/",
    import.meta.url
  )

  for (const template of templates) {
    await copyFile(
      new URL(template, templateDirectory),
      join(projectPath, template),
      constants.COPYFILE_EXCL
    )
  }

  const layoutPath = join(
    projectPath,
    "src",
    "app",
    "_layout.tsx"
  );

  const layoutcontent = await readFile(layoutPath, "utf-8");

  const cssImport = 'import "../../nativewind.css";';

  if (!layoutcontent.includes(cssImport)) {
    await writeFile(
      layoutPath,
      `${cssImport}\n${layoutcontent}`,
      "utf-8"
    );
  }

}
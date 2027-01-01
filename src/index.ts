#!/usr/bin/env node

import { intro, outro, text, isCancel, select, cancel, log } from "@clack/prompts";
import { validateProjectName } from "./utils.js";
import { generateProject } from "./generator.js";
import { configureNativeWind, installNativeWind } from "./nativewind.js";
import { runCommand } from "./runner.js";

const DEFAULT_PROJECT_NAME = "my-app";

async function main() {
  intro("create-native-stack");

  const projectName = await text({
    message: "What is your project name?",
    placeholder: DEFAULT_PROJECT_NAME,
    defaultValue: DEFAULT_PROJECT_NAME,

    validate(value) {
      if (value && !validateProjectName(value)) {
        return "Project name must start with a lowercase letter and contain only lowercase letters, numbers, underscores, and hyphens.";
      }
    }
  });

  if (isCancel(projectName)) {
    cancel("Operation cancelled.");
    return;
  }

  const packageManager = await select({
    message: "Which package manager do you like to use?",
    options: [
      { value: "npm", label: "npm" },
      { value: "pnpm", label: "pnpm" },
      { value: "yarn", label: "Yarn" },
      { value: "bun", label: "Bun" },
    ],
    initialValue: "npm",
  })

  if (isCancel(packageManager)) {
    cancel("Operation cancelled.");
    return;
  }

  log.info(`Creating ${projectName}...`);

  await generateProject(projectName, packageManager);

  outro(
    `Project created successfully!\n\n  cd ${projectName}\n  ${packageManager} run start`
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
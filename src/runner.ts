import { spawn } from "cross-spawn";

// cwd: Kis directory mai command execute hogi??
export function runCommand(
  command: string,
  args: string[],
  cwd?: string
): Promise<void> {
  return new Promise ((resolve, reject) => {
    const child = spawn(command, args, {
      cwd,
      stdio: "inherit",
      // "stdio: ""inherit"""	Child process ka input/output parent terminal se connect karna
    })

    child.on("error", reject);

    child.on("close", (code) => {
      if(code === 0){
        resolve();
      } else{
        reject(new Error(`Command "${command} ${args.join(" ")}" exited with code ${code}`));
      }
    })
  })
}
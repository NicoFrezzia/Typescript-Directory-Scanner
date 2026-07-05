import * as fs from "fs/promises";
import * as path from "path";

// This class represents one file or folder in the project.
class FileItem {
  name: string;
  fullPath: string;
  isFolder: boolean;

  constructor(name: string, fullPath: string, isFolder: boolean) {
    this.name = name;
    this.fullPath = fullPath;
    this.isFolder = isFolder;
  }

  displayName(): string {
    if (this.isFolder) {
      return "📁 " + this.name;
    } else {
      return "📄 " + this.name;
    }
  }
}

// This class does the work of scanning folders.
class DirectoryScanner {
  startingFolder: string;

  constructor(startingFolder: string) {
    this.startingFolder = startingFolder;
  }

  // This is the main method that starts the scan.
  async startScan(): Promise<void> {
    console.log("Directory Scanner Started");
    console.log("Scanning folder: " + this.startingFolder);
    console.log("-----------------------------------");

    try {
      await this.scanFolder(this.startingFolder, 0);
      console.log("-----------------------------------");
      console.log("Scan completed successfully.");
    } catch (error) {
      console.log("Something went wrong while scanning.");

      if (error instanceof Error) {
        console.log("Error message: " + error.message);
      } else {
        console.log("Unknown error happened.");
      }
    }
  }

  // This function uses recursion because it calls itself for each folder.
  async scanFolder(folderPath: string, level: number): Promise<void> {
    const folderExists = await this.pathExists(folderPath);

    if (!folderExists) {
      throw new Error("The folder does not exist: " + folderPath);
    }

    const items: string[] = await fs.readdir(folderPath);

    // This is a list that stores the files and folders found in the current folder.
    const fileItems: FileItem[] = [];

    for (const item of items) {
      const fullItemPath = path.join(folderPath, item);
      const information = await fs.stat(fullItemPath);
      const fileItem = new FileItem(item, fullItemPath, information.isDirectory());
      fileItems.push(fileItem);
    }

    // Sort the list so folders and files are easier to read.
    fileItems.sort((a, b) => a.name.localeCompare(b.name));

    for (const fileItem of fileItems) {
      this.printItem(fileItem, level);

      // Recursion happens here.
      // If the item is a folder, scanFolder runs again on that folder.
      if (fileItem.isFolder) {
        await this.scanFolder(fileItem.fullPath, level + 1);
      }
    }
  }

  // This function checks if a path exists.
  async pathExists(folderPath: string): Promise<boolean> {
    try {
      await fs.access(folderPath);
      return true;
    } catch {
      return false;
    }
  }

  // This function displays one file or folder in the terminal.
  printItem(fileItem: FileItem, level: number): void {
    const spaces = "  ".repeat(level);
    console.log(spaces + fileItem.displayName());
  }
}

// This function gets the folder from the terminal command.
function getFolderFromUser(): string {
  const folderFromCommand = process.argv[2];

  if (folderFromCommand) {
    return path.resolve(folderFromCommand);
  }

  // If the user does not type a folder, scan the current folder.
  return process.cwd();
}

// This is the main function of the program.
async function main(): Promise<void> {
  const folderToScan = getFolderFromUser();
  const scanner = new DirectoryScanner(folderToScan);
  await scanner.startScan();
}

main();

# Overview

I created this software to practice and demonstrate the basics of the TypeScript programming language. The program is a recursive directory scanner. It scans a folder on the computer and displays the files and folders inside it in the terminal.

The purpose of this project was to learn how TypeScript works with Node.js. I wanted to practice using classes, functions, lists, asynchronous functions, recursion, and error handling. This project helped me understand how TypeScript adds types to JavaScript and how those types can help catch errors earlier while writing code.

When the program runs, it starts with a folder path. If the user gives a folder path in the terminal, the program scans that folder. If the user does not give a folder path, the program scans the current project folder. The program also uses recursion to scan folders inside other folders.


# Development Environment

I used Visual Studio Code to write and edit the code for this project. I also used the terminal to install packages, build the TypeScript project, and run the program.

The programming language used for this project is TypeScript. TypeScript was used because it builds on JavaScript but also allows types. I used Node.js so the program could run in the terminal and access files and folders on the computer.

The main tools and libraries used were:

- TypeScript
- Node.js
- npm
- Visual Studio Code
- fs/promises library from Node.js
- path library from Node.js

# Useful Websites

These websites were helpful while learning and building this project:

- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Node.js File System Documentation](https://nodejs.org/api/fs.html)
- [Node.js Path Documentation](https://nodejs.org/api/path.html)
- [npm Documentation](https://docs.npmjs.com/)

# Future Work

Some things I would like to improve or add in the future are:

- Add an option to ignore large folders like node_modules and .git.
- Add a feature that counts the total number of files and folders scanned.
- Add a feature that saves the scan results to a text file.
- Improve the terminal output so the folder structure is even easier to read.
- Add more user input options, such as choosing how deep the scan should go.
# Front-end

HTML, CSS, and JavaScript,React to build responsive, accessible, and aesthetically pleasing interfaces.

# React + Vite

a base implementation of an upgrade over the traditional html5+ css
i will be going throuh this in a journey and recording it here.

1. to install
   run npx vite-create
   choose y in the option to _react_ a vite project
   choose _React_ in the options of frame work
   choose _JavaScript_ in the option of modules

this should create a base and default for your _React_ project

2. add git
   run git init
   run git add .
   run git commit -m "inititial commit"
   run git remote add origin <URL>
   run git branch -M main
   run git push -u origin main
   run git pull origin main --rebase

3. app development
   to create a password generator we need
   i. a randomizer
   ii. a string length of about 16 characters in length
   iii. implement a copy to clipboard function

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

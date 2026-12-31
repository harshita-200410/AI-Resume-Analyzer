# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


# 4 layers Architecture - Frontend 

1. UI - what user will see and where it will navigate
 -> component
 -> pages

2. HOOK - for managing state and api layer
 -> hooks folder
 -> when to call api layer what to do with the response we get 

3. STATE - stores the data, manages the state 
   (loading state : the time needed to get that data meantime manage the loading state)
   (user state : data storing)

 -> auth.context.jsx - creating a context / storage that can be used by other components also
 -> ai.context.jsx
 
4. API - how frontend will communicate to backend 
 -> services folder 
   -> auth.api.js

---> in backend we have implemented 4 api calls login, logout, register, getme 


# Protected Component

-> a gatekeeper which checks for login
there are some pages that you can only open when you are logged in so for that we use protected component  - in our case Home page is protected
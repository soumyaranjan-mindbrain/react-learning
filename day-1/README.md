# Day 1 - Understanding the React Project Structure

A simple guide explaining what every folder and file does in a React + Vite project.

---

## 1. Folders

1. node_modules
   - Stores all the libraries and tools our project needs (like React and Vite).
   - It is created automatically when you run npm install. You never edit files inside here.

2. public
   - Holds static files like the website icon (favicon.svg) or images that do not change.

3. src (Source Folder)
   - This is where we write all our React code.
   - src/assets: Stores images, logos, or icons used inside our components.
   - src/App.jsx: Our main component. It holds the HTML (UI) that appears on the screen.
   - src/App.css: Styles for App.jsx.
   - src/main.jsx: The starting point of React. It finds <div id="root"> in index.html and puts <App /> inside it.
   - src/index.css: Global styles for the whole page.

---

## 2. Root Files

1. index.html
   - The first file the browser opens.
   - It has an empty <div id="root"></div> and a <script type="module" src="/src/main.jsx"></script> that starts React.

2. package.json
   - Like the ID card of the project.
   - Lists the project name, scripts (like npm run dev), and installed packages (like react and react-dom).

3. package-lock.json
   - Locks the exact versions of every package in node_modules so the project works the same on every computer.

4. vite.config.js
   - Settings for Vite (the tool that runs our local server and builds the app).

5. .gitignore
   - Tells Git which files/folders to skip when uploading code (for example, node_modules).

---

## 3. Interview Questions

1. What is the difference between package.json and package-lock.json?
   package.json lists the project's dependencies and scripts with flexible version ranges.
   package-lock.json locks the exact installed versions so every developer gets the same setup.

2. Why should you never push node_modules to GitHub, and how do you recreate it?
   node_modules is huge and contains thousands of files that can be downloaded anytime.
   You ignore it in .gitignore and recreate it on any machine by running npm install.

3. What is the role of index.html in a React (Vite) single-page application?
   It is the single HTML page loaded by the browser, containing an empty <div id="root"></div>.
   React injects and updates the entire app's UI inside that root element.

4. What does createRoot(document.getElementById('root')).render(<App />) do in main.jsx?
   It finds the <div id="root"> element in index.html and creates a React root for it.
   Then it renders the main <App /> component inside that root.

5. Why do we use type="module" in the script tag inside index.html?
   It tells the browser that the JavaScript file uses ES module syntax (import and export).
   Without it, import statements in main.jsx would throw a syntax error.

6. What is StrictMode in React, and does it run in production?
   StrictMode is a development-only tool that highlights potential problems and unsafe practices.
   It does not affect the production build or add any visible UI.

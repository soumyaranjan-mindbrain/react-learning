# Day 2 - React Components, Import & Export

A simple guide to understanding Components, Import / Export, and how a React app starts.

---

## 1. What is a Component?
Think of LEGO blocks. Instead of building a whole house out of one giant piece, you build small blocks (a door, a window, a roof) and snap them together.

In React, a component is just a small JavaScript function that returns HTML.
Rule: Component names always start with a Capital Letter (example: Header, Greeting, Footer).

### Two Ways to Write a Component
You can write a component as a Normal Function or an Arrow Function (both do the same thing):

// Option 1: Normal Function
function Header() {
  return <h1>Welcome to My Page</h1>;
}

// Option 2: Arrow Function
const Header = () => {
  return <h1>Welcome to My Page</h1>;
};

---

## 2. What is export and import?
- export default = Putting your LEGO block in a box so other files can use it.
- import = Opening that box in another file so you can snap the block in.

Example in src/App.jsx:
  import Header from "./components/Header";
  import Greeting from "./components/Greeting";
  import Footer from "./components/Footer";

---

## 3. How the App Starts (index.html -> main.jsx -> App.jsx)

1. index.html
   - The browser opens index.html first.
   - It has an empty box: <div id="root"></div>
   - It runs <script type="module" src="/src/main.jsx"></script>
   - type="module" tells the browser that our JavaScript uses import and export.

2. src/main.jsx
   - Finds <div id="root"> and puts <App /> inside it:
     createRoot(document.getElementById('root')).render(<App />)
   - App() runs the App function; <App /> is React's shortcut for App().
   - We don't export anything from main.jsx because no other file imports it.

3. src/App.jsx and src/App.css
   - App.jsx imports Header, Greeting, and Footer from src/components/ and wraps them in 3 cards (card1, card2, card3).
   - App.css styles each card using background-color, margin (space outside), padding (space inside), and border-radius (round corners).

---

## 4. Mini-Exercise
1. Change the text inside src/components/Greeting.jsx and see it update on the screen.
2. Try adding <Greeting /> a second time inside src/App.jsx to see how components can be reused.

---

## 5. Interview Questions

1. What is a React component, and why must component names start with a capital letter?
   A component is a reusable JavaScript function that returns JSX (UI).
   Capital letters tell React it is a custom component; lowercase names are treated as built-in HTML tags.

2. What is the difference between a normal function component and an arrow function component?
   Both define a React component and return JSX in the exact same way.
   Arrow functions use shorter syntax (const Name = () => {}) and are common in modern React.

3. What is the difference between export default and named export in JavaScript/React?
   export default exports one main thing per file and can be imported with any name.
   Named exports (export const X) can export multiple items and must be imported with curly braces { X }.

4. Why do we split components into separate files inside a components folder?
   It keeps code organized, easier to read, and simpler to debug.
   Each component can also be reused across different pages without duplicating code.

5. Why do we use className instead of class in JSX?
   JSX is JavaScript, and class is already a reserved keyword in JavaScript for creating classes.
   So React uses className to set CSS classes on HTML elements.

6. Why don't we export anything from main.jsx?
   main.jsx is the entry point of the app, loaded directly by index.html.
   Since no other file imports main.jsx, there is nothing to export from it.

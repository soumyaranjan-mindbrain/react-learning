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

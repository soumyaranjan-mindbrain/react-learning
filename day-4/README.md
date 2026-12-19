# Day 4 - Functions in React

A simple guide to understanding Functions, Arrow Functions, and how we use them in React.

---

## 1. What is a Function?
Think of a function like a small machine.
You give it something (input), it does some work, and it gives you something back (output).

Example:
- Input: "Student"
- Work: adds "Hello, " in front
- Output: "Hello, Student!"

In JavaScript, there are two common ways to write a function:

Option 1: Normal Function
  function greet(name) {
    return "Hello, " + name + "!";
  }

Option 2: Arrow Function (what we use in React)
  const greet = (name) => {
    return "Hello, " + name + "!";
  };

Both do the exact same job. Arrow functions are shorter and used everywhere in modern React.

---

## 2. Use Cases of Functions in React

1. Creating Components
   Every React component we wrote in Day 1 to Day 3 is a function that returns JSX (UI).
   Example:
     const App = () => {
       return <h1>Hello React</h1>;
     };

2. Event Handlers (Clicks, Typing, Forms)
   Functions run when the user does something, like clicking a button.
   Example:
     const handleClick = () => {
       alert("Button was clicked!");
     };
     <button onClick={handleClick}>Click Me</button>

   Notice: we pass handleClick (NOT handleClick()) to onClick.
   If you write handleClick(), it runs immediately before the user clicks.

3. Helper Functions (Logic and Data)
   Functions can calculate values, format text, or prepare data to show inside JSX.
   Example:
     const greet = (name) => {
       return "Hello, " + name + "!";
     };
     <p>{greet("Student")}</p>

4. Passing Functions as Props (Revising Components + Props)
   In src/components/ActionCard.jsx, the card takes text props (title, message, buttonText) and a function prop (onButtonClick).
   In src/App.jsx, we pass two different functions (handleHello and handleTip) to the same ActionCard:
     <ActionCard
       title="Functions in React"
       message="Click the button to run the handleHello function."
       buttonText="Say Hello"
       onButtonClick={handleHello}
     />

   When the button is clicked inside ActionCard, it calls props.onButtonClick, which runs the function defined in App.jsx.

---

## 3. Mini-Exercise
1. Change greet("Student") in src/App.jsx to greet("Your Name") and click "Say Hello".
2. Add a second helper function called add(a, b) that returns a + b, and show {add(5, 3)} on the screen.
3. Add a 3rd <ActionCard /> in src/App.jsx with its own handleThirdClick function and alert message.

---

## 4. Interview Questions

1. What is the difference between a normal function and an arrow function?
   Both can take parameters and return values, and arrow functions have a shorter syntax.
   Arrow functions do not have their own "this" binding; they inherit it from the surrounding scope.

2. Why do we pass onClick={handleClick} instead of onClick={handleClick()}?
   onClick={handleClick} passes the function reference so React calls it only when the button is clicked.
   onClick={handleClick()} calls the function immediately during render, before any click happens.

3. What makes a function a React component?
   A React component is a JavaScript function whose name starts with a capital letter and returns JSX.
   React calls this function to decide what to draw on the screen.

4. What is a pure function, and why is it important in React?
   A pure function always returns the same output for the same input and does not change anything outside itself.
   React components should behave like pure functions during render so the UI stays predictable.

5. Can you pass a function as a prop to a child component?
   Yes, functions are first-class values in JavaScript, so they can be passed as props just like strings or numbers.
   This is how a child component communicates back up to its parent when an event happens.

6. What is an anonymous function in React?
   It is a function without a name, commonly written inline like onClick={() => alert("Hi")}.
   It is useful for quick one-line actions, especially when you need to pass an argument to a handler.

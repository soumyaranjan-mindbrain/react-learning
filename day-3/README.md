# Day 3 - React Props

A simple guide to understanding Props in React.

---

## 1. What are Props?
Props (short for properties) are the instructions or labels we give to a component so it can look different each time we use it.

Think of it like a school ID card template:
- The template (Card.jsx) is the same for everyone.
- The name, photo, and class (props) change for each student.

---

## 2. Props is Just an Object
When we write this in src/App.jsx:
  <Card title="Apple" description="A sweet red fruit." color="#ffe4e6" />

React puts all of those into one object called props:
  props = {
    title: "Apple",
    description: "A sweet red fruit.",
    color: "#ffe4e6"
  }

Inside src/components/Card.jsx, we read them using a dot (.):
- props.title
- props.description
- props.color

---

## 3. Mini-Exercise
Add a 4th <Card /> in src/App.jsx with your own title, description, and favorite color.

---

## 4. Interview Questions

1. What are props in React, and what data type is the props parameter?
   Props (properties) are inputs passed from a parent component to a child component.
   The props parameter is a JavaScript object containing all those key-value pairs.

2. Are props mutable or immutable (can a child component change its own props)?
   Props are immutable (read-only) inside the child component.
   A child component can read props, but it should never modify them directly.

3. Why do we use double curly braces {{ }} in style={{ backgroundColor: props.color }}?
   The outer { } switches JSX into JavaScript mode.
   The inner { } creates a JavaScript object holding the CSS properties.

4. How do props help make components reusable?
   They let you write one component template (like Card.jsx) and pass different data each time.
   This avoids copying and pasting the same component code for different content.

5. What happens if you pass a prop from App.jsx but forget to read it inside Card.jsx?
   Nothing breaks; React still passes it inside the props object.
   It simply stays unused until you reference it in Card.jsx.

6. Can you pass numbers, booleans, or functions as props, or only strings?
   You can pass any JavaScript value as a prop, including numbers, booleans, arrays, objects, and functions.
   Non-string values are wrapped in curly braces, like count={5} or isActive={true}.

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

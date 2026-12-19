import "./App.css";
import ActionCard from "./components/ActionCard";

// 1. Normal Function (Function Declaration)
function add(a, b) {
  return a + b;
}

// 2. Arrow Function with Parameters
const greet = (name) => {
  return "Hello, " + name + "!";
};

// 3. Short Arrow Function (One-liner / Implicit Return)
const sayBye = () => "Goodbye, see you tomorrow!";

const App = () => {
  // 4. Event Handler Function (Arrow Function)
  const handleHello = () => {
    alert(greet("Student"));
  };

  return (
    <div>
      <ActionCard
        title="1. Normal Function"
        message={"5 + 3 = " + add(5, 3)}
        buttonText="Show Sum"
        color="#ffe4e6"
        onButtonClick={() => alert("5 + 3 = " + add(5, 3))}
      />

      <ActionCard
        title="2. Arrow Function + Props"
        message="Click the button to run handleHello."
        buttonText="Say Hello"
        color="#e0f2fe"
        onButtonClick={handleHello}
      />

      <ActionCard
        title="3. One-liner Arrow Function"
        message="Short arrow function without { } and return."
        buttonText="Say Bye"
        color="#dcfce7"
        onButtonClick={() => alert(sayBye())}
      />

      {/* 4. Anonymous / Inline Function passed directly */}
      <ActionCard
        title="4. Inline Function"
        message="This button uses an inline arrow function."
        buttonText="Click Me"
        color="#fef9c3"
        onButtonClick={() => alert("Hello from inline function!")}
      />
    </div>
  );
};

export default App;

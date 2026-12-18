// Import CSS for the card
import "./App.css";

// Import our reusable components
import Card from "./components/Card";
import Greeting from "./components/Greeting";
import Badge from "./components/Badge";
import Button from "./components/Button";
import Test from "./components/test";

const App = () => {
  return (
    <div>
      <h1>Learning Props in React</h1>
      <Test body="This is a test body" />




      {/* Calling the same Card 3 times, passing different data (props) each time */}
      {/* Each line is Key="Value" -> React packs them into one props object */}
      <Card
        title="Apple"                  // Key: title, Value: "Apple"
        description="A sweet red fruit." // Key: description, Value: "A sweet red fruit."
        color="#ffe4e6"                // Key: color, Value: "#ffe4e6"
      />

      <Card
        title="Sky"
        description="Blue and full of clouds."
        color="#e0f2fe"
      />

      <Card
        title="Grass"
        description="Fresh and green."
        color="#dcfce7"
      />

      <Greeting name="Student" />

      <div className="row">
        <Badge text="React" color="#e0f2fe" />
        <Badge text="Props" color="#dcfce7" />
        <Button label="Click Me" color="#ffe4e6" />
      </div>
    </div>
  );
}

export default App;

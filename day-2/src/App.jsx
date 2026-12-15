// Import the CSS file to style our cards
import "./App.css";

// Import our 3 components from the components folder
import Header from "./components/Header";
import Greeting from "./components/Greeting";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      {/* Each component is wrapped in a card with its own CSS class */}
      <div className="card1">
        <Header />
      </div>

      <div className="card2">
        <Greeting />
      </div>

      <div className="card3">
        <Footer />
      </div>
    </div>
  );
}

// Export App so main.jsx can display it on the screen
export default App;

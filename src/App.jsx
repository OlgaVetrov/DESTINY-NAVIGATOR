import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import Home from "./Home";
import School from "./School";
import About from "./About";
import backgroundVideo from "./assets/background.mp4";

function App() {
  return (
    <Router>
      <div className="hero">
        <video className="hero-video" autoPlay loop muted playsInline>
          <source src={backgroundVideo} type="video/mp4" />
        </video>

        <nav>
          <Link to="/" className="link">
            Услуги
          </Link>

          <Link to="/school" className="link">
            Обучение
          </Link>

          <Link to="/about" className="link">
            Обо мне
          </Link>
        </nav>
      </div>

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/school" element={<School />} />

        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}

export default App;

import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Greeting from "./Greeting.jsx";
import Counter from "./Counter.jsx";
import TodoList from "./TodoList.jsx";
import ColorBox from "./ColorBox.jsx";
import ModalExample from "./ModalExample.jsx";

function Home() {
  return (
    <div>
      <h1>Главная</h1>
      <Greeting />
      <hr />
      <Counter />
      <hr />
      <TodoList />
      <hr />
      <ColorBox />
      <hr />
      <ModalExample />
    </div>
  );
}

function About() {
  return (
    <div>
      <h1>О нас</h1>
      <p>Эта лобараторная РАБота была проделан крапатливым трудом двух нi очень интелектуально развитых студентов (возможно недразвитых).</p>
    </div>
  );
}

function Contacts() {
  return (
    <div>
      <h1>Контакты</h1>
      <p>Почта: example@mail.com</p>
      <p>Телефон: +1 234 567 89</p>
    </div>
  );
}

function App() {
  return (
    <Router>
      {/* Панель навигации */}
      <nav
        style={{
          display: "flex",
          gap: "10px",
          padding: "10px",
          backgroundColor: "#f0f0f0",
          marginBottom: "20px",
        }}
      >
        <Link to="/">Главная</Link>
        <Link to="/about">О нас</Link>
        <Link to="/contacts">Контакты</Link>
      </nav>

      {/* Маршруты */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contacts" element={<Contacts />} />
      </Routes>
    </Router>
  );
}

export default App;

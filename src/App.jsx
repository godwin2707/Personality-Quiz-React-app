import React, { useState, useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Header from "./components/Header";
import UserForm from "./components/UserForm";
import Question from "./components/Question";
import Results from "./components/Results";
import { UserProvider } from "./components/UserContext";
import "./index.css";

const questions = [
  {
    question: "What's your favorite color?",
    options: ["Red 🔴", "Blue 🔵", "Green 🟢", "Yellow 🟡"],
  },
  {
    question: "Pick a vibe:",
    options: ["Hot 🔥", "Calm 💧", "Stable 🌱", "Free 🌪️"],
  },
];

const keywords = {
  Fire: "fire",
  Water: "water",
  Earth: "earth",
  Air: "air",
};

const elements = {
  "Red 🔴": "Fire",
  "Hot 🔥": "Fire",
  "Blue 🔵": "Water",
  "Calm 💧": "Water",
  "Green 🟢": "Earth",
  "Stable 🌱": "Earth",
  "Yellow 🟡": "Air",
  "Free 🌪️": "Air",
};

function App() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [element, setElement] = useState("");
  const [artwork, setArtwork] = useState(null);
  const navigate = useNavigate();

  const handleAnswer = (answer) => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // All questions answered
      const result = determineElement(newAnswers);
      setElement(result);
    }
  };

  const determineElement = (answersArr) => {
    const elementCounts = { Fire: 0, Water: 0, Earth: 0, Air: 0 };
    answersArr.forEach((ans) => {
      const el = elements[ans];
      if (el) elementCounts[el]++;
    });
    // Find the element with the highest count
    return Object.keys(elementCounts).reduce((a, b) =>
      elementCounts[a] >= elementCounts[b] ? a : b
    );
  };

  useEffect(() => {
    if (element) {
      fetchArtwork(keywords[element]);
    }
    // eslint-disable-next-line
  }, [element]);

  const fetchArtwork = async (keyword) => {
    setArtwork(null);
    try {
      const searchRes = await fetch(
        `https://collectionapi.metmuseum.org/public/collection/v1/search?q=${keyword}`
      );
      const searchData = await searchRes.json();
      if (searchData.objectIDs && searchData.objectIDs.length > 0) {
        const objectId = searchData.objectIDs[0];
        const objRes = await fetch(
          `https://collectionapi.metmuseum.org/public/collection/v1/objects/${objectId}`
        );
        const objData = await objRes.json();
        setArtwork(objData);
      }
    } catch (err) {
      setArtwork(null);
    }
  };

  // Reset quiz if user returns to home
  useEffect(() => {
    return () => {
      setCurrentQuestionIndex(0);
      setAnswers([]);
      setElement("");
      setArtwork(null);
    };
  }, []);

  return (
    <UserProvider>
      <Header />
      <Routes>
        <Route path="/" element={<UserForm />} />
        <Route
          path="/quiz"
          element={
            answers.length < questions.length ? (
              <Question
                question={questions[currentQuestionIndex].question}
                options={questions[currentQuestionIndex].options}
                onAnswer={handleAnswer}
              />
            ) : (
              <Results element={element} artwork={artwork} />
            )
          }
        />
      </Routes>
    </UserProvider>
  );
}

export default App;

import { useState, useEffect } from "react"
import he from "he"
import Homepage from "./Homepage"
import Trivia from "./Trivia"

export default function App(){
    const [gameState, setGameState] = useState("home")
    const [questions, setQuestions] = useState([])

    function startGame() {
        setGameState("play")
    }

    useEffect(() => {
        if (gameState === "play") {
            const url = "https://opentdb.com/api.php?amount=5&type=multiple"
            fetch(url)
                .then(response => response.json())
                .then(data => {
                    let questionsArray = []
                    data.results.map(question => {
                        const questionObj = {
                            question: he.decode(question.question),
                            correctAnswer: he.decode(question.correct_answer),
                            incorrectAnswers: question.incorrect_answers.map(ans => he.decode(ans)),
                            allAnswers: ([he.decode(question.correct_answer), ...question.incorrect_answers.map(ans => he.decode(ans))]).sort(() => Math.random() - 0.5),
                            selectedAnswer: null
                        }
                        questionsArray.push(questionObj)
                    })
                    setQuestions(questionsArray)
                })
                .catch(error => console.error("Error fetching trivia questions:", error))
        }
      }, [gameState])

    return(
        (gameState === "home")
            ? <Homepage startGame={startGame} />
            : <Trivia 
                  questions={questions}
                  setQuestions={setQuestions}
                  gameState={gameState}
                  startGame={startGame}
                  setGameState={setGameState}/> 
    )
}
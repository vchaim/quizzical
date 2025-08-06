import { clsx } from "clsx"

export default function Question(props) {
    const { question, allAnswers, correctAnswer, selectedAnswer } = props.question
    const { setQuestions, gameState, correctAnswerIndex } = props

    const answersButtons = allAnswers.map((answer, index) => {
        return(
            <button 
                onClick={() => selectAnswer(index)} 
                className={clsx("answer-text", {
                    "selected-answer": (gameState === "play" && index === selectedAnswer),
                    "final-answer": (gameState === "gameOver" && index === selectedAnswer),
                    "corrected-answer": (gameState === "gameOver" && index !== selectedAnswer && index === correctAnswerIndex),
                    "other-answer": (gameState === "gameOver" && index !== selectedAnswer && index !==correctAnswerIndex)
                })}
            >
                {answer}
            </button>
        )   
    })

    function selectAnswer(selectedIndex){
        setQuestions(prevQuestions =>
            prevQuestions.map(q =>
                q.question === props.question.question
                ? { ...q, selectedAnswer: selectedIndex }
                : q
            )
        )
    }

    return (
        <section className="question-container">
            <h1 className="question-text">{question}</h1>
            <section className="answers-container">
                {answersButtons}
            </section>         
        </section>
    )
}
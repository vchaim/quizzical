import Question from "./components/question"

export default function Trivia(props) {
    const { questions, setQuestions, startGame, gameState, setGameState } = props

    const questionItems = questions.map((q, index) => {
        const correctAnswerIndex = q.allAnswers.indexOf(q.correctAnswer)
        return (<Question 
            key={q.question} 
            question={q}
            correctAnswerIndex={correctAnswerIndex}
            setQuestions={setQuestions}
            gameState={gameState} />)
        }
    )
    let correctAnswersCount = 0
    questions.map(q => q.selectedAnswer === q.allAnswers.indexOf(q.correctAnswer) ? correctAnswersCount++ : "")
    const playAgainSection = 
    <section className="results">
        <p>{`You scored ${correctAnswersCount}/${questions.length} correct answers`}</p>
        <button className="playAgain" onClick={() => startGame()}>Play again</button>
    </section> 

    function endgame() {
        if (Array.from(questions).every(q => q.selectedAnswer !== null)) {
            setGameState("gameOver")
        } else {
            alert("Answer all the questions!")
        }
    }

    // <--- To Do --->
    // Ajustar CSS para o layout do Trivia
    // Implementar lógica de check answer e mostrar o resultado
    // Aplicar CSS para destacar a resposta correta e a resposta selecionada usando logica com o gameState
    // Adicionar botão para reiniciar o jogo
    // Criar lógica para reiniciar o jogo e buscar novas perguntas

    return (
        <main>
            <div className="top-right-shape-trivia"></div>
            <div className="bottom-left-shape-trivia"></div>
            <section className="trivia-content">
                {questionItems}
            </section>
            {gameState === "play" 
                ? <button className="checkAnswer" onClick={() => endgame()}>Check Answer</button> 
                : playAgainSection}
        </main>
    )
}
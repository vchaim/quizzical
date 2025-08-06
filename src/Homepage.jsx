export default function Homepage(props){
    return(
        <main>
            <div className="top-right-shape-home"></div>
            <div className="bottom-left-shape-home"></div>
            <h1 className="title">Quizzical</h1>
            <p className="description">Can you guess them all?</p>
            <button className="startGame" onClick={props.startGame}>Start Quiz</button>
        </main>
    )
}
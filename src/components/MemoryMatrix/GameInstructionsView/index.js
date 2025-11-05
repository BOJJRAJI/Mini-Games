import RulesList from '../RulesList'

const GameInstructionView = props => {
  const {onClickStartPlaying} = props

  return (
    <div>
      <div className="image">
        <img
          src="https://res.cloudinary.com/do4qwwms8/image/upload/v1701058293/memory_matrix_game_image_qnlsap.png"
          alt="memory matrix"
        />
      </div>
      <h1>Rules</h1>
      <RulesList />
      <button
        onClick={onClickStartPlaying}
        type="button"
        className="start-playing-button"
      >
        Start playing
      </button>
    </div>
  )
}

export default GameInstructionView

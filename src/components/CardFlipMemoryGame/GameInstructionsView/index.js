import RulesList from '../RulesList'

const GameInstructionView = props => {
  const {onClickStartPlaying} = props

  return (
    <div>
      <div>
        <img
          src="https://res.cloudinary.com/do4qwwms8/image/upload/v1701058294/card-flip-memory-game-image_xz1cns.png"
          alt="card flip memory game"
        />
      </div>
      <h1>Rules</h1>
      <RulesList />
      <button onClick={onClickStartPlaying} type="button">
        Start playing
      </button>
    </div>
  )
}

export default GameInstructionView

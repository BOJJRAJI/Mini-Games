import './index.css'

const gameResultsConstants = {
  youWon: 'YOU WON',
  youLose: 'YOU LOSE',
  itIsDraw: 'IT IS DRAW',
}

const GameResultView = props => {
  const {
    yourChoiceImage,
    opponentChoiceImage,
    gameResult,
    clickPlayAgain,
    opponentChoiceId,
    yourChoiceId,
  } = props

  const onPlayAgain = () => clickPlayAgain()

  const getResultEmojiDetails = () => {
    switch (gameResult) {
      case gameResultsConstants.youWon:
        return {
          alt: 'Smiling face with star eyes',
          url:
            'https://assets.ccbp.in/frontend/react-js/smiling-face-with-heart-eyes-img.png',
        }
      case gameResultsConstants.youLose:
        return {
          alt: 'Frowning face',
          url:
            'https://assets.ccbp.in/frontend/react-js/face-with-head-bandage-img.png',
        }
      case gameResultsConstants.itIsDraw:
        return {
          alt: 'Face without mouth',
          url:
            'https://assets.ccbp.in/frontend/react-js/face-with-hugs-img.png',
        }
      default:
        return {
          alt: 'Face without mouth',
          url:
            'https://assets.ccbp.in/frontend/react-js/face-with-hugs-img.png',
        }
    }
  }

  return (
    <div>
      <div className="game-result">
        <div className="container">
          <p>YOU</p>
          <img
            src={yourChoiceImage}
            alt={yourChoiceId}
            className="choice-img"
          />
        </div>
        <div className="container">
          <img
            alt={getResultEmojiDetails().alt}
            src={getResultEmojiDetails().url}
            className="result-emoji"
          />
          <p>{gameResult}</p>
          <button onClick={onPlayAgain} type="button">
            PLAY AGAIN
          </button>
        </div>
        <div className="container">
          <p>OPPONENT</p>
          <img
            src={opponentChoiceImage}
            alt={opponentChoiceId}
            className="choice-img"
          />
        </div>
      </div>
    </div>
  )
}

export default GameResultView

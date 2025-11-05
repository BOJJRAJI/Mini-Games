import './index.css'

const gameResultsConstants = {
  youWon: 'YOU WON',
  youLose: 'YOU LOSE',
  itIsDraw: 'IT IS DRAW',
}
const Scoreboard = props => {
  const {score, gameResult} = props

  const getResultEmojiDetails = () => {
    switch (gameResult) {
      case gameResultsConstants.youWon:
        return {
          alt: 'won emoji',
          url:
            'https://assets.ccbp.in/frontend/react-js/smiling-face-with-heart-eyes-img.png',
        }
      case gameResultsConstants.youLose:
        return {
          alt: 'lose emoji',
          url:
            'https://assets.ccbp.in/frontend/react-js/face-with-head-bandage-img.png',
        }
      case gameResultsConstants.itIsDraw:
        return {
          alt: 'draw emoji',
          url:
            'https://assets.ccbp.in/frontend/react-js/face-with-hugs-img.png',
        }
      default:
        return {
          alt: 'draw emoji',
          url:
            'https://assets.ccbp.in/frontend/react-js/face-with-hugs-img.png',
        }
    }
  }

  return (
    <div className="scorecard">
      <div>
        <h1>
          ROCK <br />
          PAPER <br />
          SCISSOR
        </h1>
      </div>
      <img
        alt={getResultEmojiDetails().alt}
        src={getResultEmojiDetails().url}
      />
      <div>
        <p>Score</p>
        <p>{score}</p>
      </div>
    </div>
  )
}

export default Scoreboard

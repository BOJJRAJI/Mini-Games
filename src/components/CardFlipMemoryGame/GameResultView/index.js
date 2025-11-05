import React from 'react'

import './index.css'

class GameResult extends React.Component {
  render() {
    const {playAgain, isWon, cardFlipCount} = this.props

    return (
      <div className="memory-matrix-results-page">
        <div>
          <div className="results-page-container">
            <img
              alt={isWon ? 'grinning face with big eyes' : 'neutral face'}
              src={
                isWon
                  ? 'https://res.cloudinary.com/do4qwwms8/image/upload/v1701058293/smile_abywrk.png'
                  : 'https://res.cloudinary.com/do4qwwms8/image/upload/v1701058293/neutral_face_flcrxw.png'
              }
            />
          </div>
        </div>
        <h1>{isWon ? 'Congratulations!' : 'Better luck next time!'}</h1>
        <p>No.of Flips - {cardFlipCount}</p>
        <h1>
          {isWon
            ? 'You have reached the score in time.'
            : 'You have not reached the score in time .'}
        </h1>
        <button type="button" onClick={playAgain}>
          Play Again
        </button>
      </div>
    )
  }
}
export default GameResult

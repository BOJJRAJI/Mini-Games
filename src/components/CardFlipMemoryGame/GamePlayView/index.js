import {Component} from 'react'
import Cell from '../Cell'

import './index.css'

class GamePlayView extends Component {
  checkIsInactive = card => {
    const {correctlyFlippedCards} = this.props
    return correctlyFlippedCards.includes(card.name)
  }

  checkIsFlipped = index => {
    const {activeFlippedCards} = this.props
    return activeFlippedCards.includes(index)
  }

  render() {
    const {
      cards,
      onClickCard,
      cardFlipCount,
      correctlyFlippedCards,
      timeRemainingInSeconds,
    } = this.props

    const minutesRemaining = parseInt(timeRemainingInSeconds / 60, 10)
    const secondsRemaining = timeRemainingInSeconds % 60

    return (
      <div className="game-field-container">
        <h1>Card-Flip Memory Game</h1>
        <div>
          <p>Card flip count - {cardFlipCount}</p>
          <p>
            {`0${minutesRemaining}`.slice(-2)}:
            {`0${secondsRemaining}`.slice(-2)}
          </p>
          <p>Score - {correctlyFlippedCards.length}</p>
        </div>
        <div className="cards-container">
          <ul className="cells-container">
            {cards.map((card, index) => (
              <li className="cell-container" key={card.id}>
                <Cell
                  index={index}
                  cardData={card}
                  onClickCard={onClickCard}
                  isInactive={this.checkIsInactive(card)}
                  isFlipped={this.checkIsFlipped(index)}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    )
  }
}
export default GamePlayView

import React from 'react'

import './index.css'

class Cell extends React.Component {
  onClickCard = () => {
    const {isInactive, isFlipped, onClickCard, index} = this.props
    if (!isFlipped && !isInactive) onClickCard(index)
  }

  render() {
    const {cardData, isFlipped, isInactive} = this.props
    const shouldShow = isFlipped || isInactive

    return (
      <button
        type="button"
        style={{
          width: 160,
          height: 160,
        }}
        onClick={this.onClickCard}
        className="card-styles"
        data-testid={cardData.name}
      >
        {shouldShow && (
          <img
            src={cardData.image}
            alt={cardData.name}
            style={{
              width: 100,
              height: 100,
            }}
          />
        )}
        {!shouldShow && (
          <img
            src="https://res.cloudinary.com/do4qwwms8/image/upload/v1701058294/card-flip-memory-closed-green_p17c2d.png"
            alt="facedown"
          />
        )}
      </button>
    )
  }
}
export default Cell

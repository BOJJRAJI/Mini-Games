import React from 'react'
import {Line} from 'rc-progress'

import './index.css'

class GameResult extends React.Component {
  render() {
    const {level, playAgain, isGameCompleted} = this.props

    const percent = isGameCompleted ? 100 : (level / 15) * 100

    return (
      <div className="memory-matrix-results-page">
        <div>
          <div className="results-page-container">
            <img
              alt="neutral face"
              src="https://res.cloudinary.com/do4qwwms8/image/upload/v1701058293/neutral_face_flcrxw.png"
            />
            <img
              alt="grimacing face"
              src="https://res.cloudinary.com/do4qwwms8/image/upload/v1701058292/grimacing_face_btlcyl.png"
            />
            <img
              alt="slightly smiling face"
              src="https://res.cloudinary.com/do4qwwms8/image/upload/v1701058292/2x_slightly_smiling_face_mobwnl.png"
            />
            <img
              alt="grinning face with big eyes"
              src="https://res.cloudinary.com/do4qwwms8/image/upload/v1701058291/grinning_face_with_big_eyes_w3dpzb.png"
            />
            <img
              alt="grinning face with smiling eyes"
              src="https://res.cloudinary.com/do4qwwms8/image/upload/v1701058291/grinning_face_with_smiling_eyes_bpbswb.png"
            />
            <img
              alt="beaming face with smiling eyes"
              src="https://res.cloudinary.com/do4qwwms8/image/upload/v1701058291/beaming_face_with_smiling_eyes_nvg1ay.png"
            />
            <img
              alt="grinning face"
              src="https://res.cloudinary.com/do4qwwms8/image/upload/v1701058290/grinning_face_g2ttpp.png"
            />
            <img
              alt="smiling face with sunglasses"
              src="https://res.cloudinary.com/do4qwwms8/image/upload/v1701058290/smiling_face_with_sunglasses_xc8fdv.png"
            />
          </div>
          <Line
            className="results-page-container"
            percent={percent}
            strokeWidth="1"
            strokeColor="#467AFF"
          />
          <div className="results-page-container">
            <p>Level 1</p>
            <p>Level 5</p>
            <p>Level 10</p>
            <p>Level 15</p>
          </div>
        </div>
        <h1>Congratulations!</h1>
        <h1>You have reached level {isGameCompleted ? 15 : level}</h1>
        <button type="button" onClick={playAgain}>
          Play Again
        </button>
      </div>
    )
  }
}
export default GameResult

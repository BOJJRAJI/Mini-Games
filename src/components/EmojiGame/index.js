import {Component} from 'react'
import {BiArrowBack} from 'react-icons/bi'
import {CgClose} from 'react-icons/cg'
import ReactModal from 'react-modal'
import EmojiCard from './EmojiCard'
import NavBar from './NavBar'
import WinOrLoseCard from './WinOrLoseCard'

import './index.css'

const emojisList = [
  {
    id: 0,
    emojiName: 'Face with stuck out tongue',
    emojiUrl:
      'https://assets.ccbp.in/frontend/react-js/face-with-stuck-out-tongue-img.png',
  },
  {
    id: 1,
    emojiName: 'Face with head bandage',
    emojiUrl:
      'https://assets.ccbp.in/frontend/react-js/face-with-head-bandage-img.png',
  },
  {
    id: 2,
    emojiName: 'Face with hugs',
    emojiUrl: 'https://assets.ccbp.in/frontend/react-js/face-with-hugs-img.png',
  },
  {
    id: 3,
    emojiName: 'Face with laughing',
    emojiUrl:
      'https://assets.ccbp.in/frontend/react-js/face-with-laughing-img.png',
  },
  {
    id: 4,
    emojiName: 'Laughing face with hand in front of mouth',
    emojiUrl:
      'https://assets.ccbp.in/frontend/react-js/face-with-laughing-with-hand-infront-mouth-img.png',
  },
  {
    id: 5,
    emojiName: 'Face with mask',
    emojiUrl: 'https://assets.ccbp.in/frontend/react-js/face-with-mask-img.png',
  },
  {
    id: 6,
    emojiName: 'Face with silence',
    emojiUrl:
      'https://assets.ccbp.in/frontend/react-js/face-with-silence-img.png',
  },
  {
    id: 7,
    emojiName: 'Face with stuck out tongue and winked eye',
    emojiUrl:
      'https://assets.ccbp.in/frontend/react-js/face-with-stuck-out-tongue-and-winking-eye-img.png',
  },
  {
    id: 8,
    emojiName: 'Grinning face with sweat',
    emojiUrl:
      'https://assets.ccbp.in/frontend/react-js/grinning-face-with-sweat-img.png',
  },
  {
    id: 9,
    emojiName: 'Smiling face with heart eyes',
    emojiUrl:
      'https://assets.ccbp.in/frontend/react-js/smiling-face-with-heart-eyes-img.png',
  },
  {
    id: 10,
    emojiName: 'Grinning face',
    emojiUrl: 'https://assets.ccbp.in/frontend/react-js/grinning-face-img.png',
  },
  {
    id: 11,
    emojiName: 'Smiling face with star eyes',
    emojiUrl:
      'https://assets.ccbp.in/frontend/react-js/smiling-face-with-star-eyes-img.png',
  },
]

const GAME_STATE = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  result: 'RESULT',
}

class EmojiGame extends Component {
  state = {
    clickedEmojisList: [],
    gameState: GAME_STATE.initial,
    showRulesModal: false,
  }

  resetGame = () => {
    this.setState({clickedEmojisList: [], gameState: GAME_STATE.inProgress})
  }

  renderScoreCard = () => {
    const {clickedEmojisList} = this.state
    const isWon = clickedEmojisList.length === emojisList.length - 1
    const score =
      clickedEmojisList.length === emojisList.length - 1
        ? emojisList.length
        : clickedEmojisList.length

    return (
      <WinOrLoseCard
        isWon={isWon}
        onClickPlayAgain={this.resetGame}
        score={score}
      />
    )
  }

  finishGameAndSetTopScore = () => {
    this.setState({gameState: GAME_STATE.result})
  }

  clickEmoji = id => {
    const {clickedEmojisList} = this.state
    const isEmojiPresent = clickedEmojisList.includes(id)
    const clickedEmojisLength = clickedEmojisList.length

    if (isEmojiPresent || emojisList.length - 1 === clickedEmojisLength) {
      this.finishGameAndSetTopScore()
    } else {
      this.setState(previousState => ({
        clickedEmojisList: [...previousState.clickedEmojisList, id],
      }))
    }
  }

  getShuffledEmojisList = () => emojisList.sort(() => Math.random() - 0.5)

  onClickStartPlaying = () => {
    this.setState({gameState: GAME_STATE.inProgress})
  }

  onClickBackButton = () => {
    const {history} = this.props
    history.push('/')
  }

  onOpenRulesModal = () => {
    this.setState({showRulesModal: true})
  }

  onCloseRulesModal = () => {
    this.setState({showRulesModal: false})
  }

  renderEmojisList = () => {
    const shuffledEmojisList = this.getShuffledEmojisList()

    return (
      <ul className="emojis-list-container">
        {shuffledEmojisList.map(emojiObject => (
          <EmojiCard
            key={emojiObject.id}
            emojiDetails={emojiObject}
            clickEmoji={this.clickEmoji}
          />
        ))}
      </ul>
    )
  }

  renderRulesModal = () => (
    <div>
      <div>
        <h1>Rules</h1>
      </div>
      <div>
        <button
          type="button"
          onClick={this.onCloseRulesModal}
          data-testid="close"
          aria-label="Close Modal"
        >
          <CgClose />
        </button>
      </div>
      <ul>
        <li>User should be able to see the list of Emojis</li>
        <li>
          When the user clicks any one of the Emoji for the first time, then the
          count of the score should be incremented by 1 and the List of emoji
          cards should be shuffled.
        </li>
        <li>
          This process should be repeated every time the user clicks on an emoji
          card
        </li>
        <li>
          When the user clicks on all Emoji cards without clicking any of it
          twice, then the user will win the game
        </li>
        <li>
          When the user clicks on the same Emoji for the second time, then the
          user will lose the game.
        </li>
        <li>
          Once the game is over, the user will be redirected to the results
          page.
        </li>
      </ul>
    </div>
  )

  renderInstructionsPage = () => (
    <div>
      <div>
        <img
          src="https://res.cloudinary.com/do4qwwms8/image/upload/v1701058293/emoji_game_hjtrr6.png"
          alt="emoji game"
        />
        <h1>Emoji Game</h1>
      </div>
      <div>
        <div>
          <h1>Rules</h1>
        </div>
        <ul>
          <li>User should be able to see the list of Emojis</li>
          <li>
            When the user clicks any one of the Emoji for the first time, then
            the count of the score should be incremented by 1 and the List of
            emoji cards should be shuffled.
          </li>
          <li>
            This process should be repeated every time the user clicks on an
            emoji card
          </li>
          <li>
            When the user clicks on all Emoji cards without clicking any of it
            twice, then the user will win the game
          </li>
          <li>
            When the user clicks on the same Emoji for the second time, then the
            user will lose the game.
          </li>
          <li>
            Once the game is over, the user will be redirected to the results
            page.
          </li>
        </ul>
        <button onClick={this.onClickStartPlaying} type="button">
          Start playing
        </button>
      </div>
    </div>
  )

  render() {
    const {clickedEmojisList, gameState, showRulesModal} = this.state
    return (
      <div className="app-container">
        <div className="emoji-game-body">
          <div>
            {(gameState === GAME_STATE.initial ||
              gameState === GAME_STATE.inProgress) && (
              <button type="button" onClick={this.onClickBackButton}>
                <BiArrowBack />
                Back
              </button>
            )}
            {gameState === GAME_STATE.inProgress && (
              <button type="button" onClick={this.onOpenRulesModal}>
                Rules
              </button>
            )}
            {gameState === GAME_STATE.inProgress && (
              <NavBar
                currentScore={clickedEmojisList.length}
                isGameInProgress={gameState === GAME_STATE.inProgress}
              />
            )}
          </div>
          {gameState === GAME_STATE.initial && this.renderInstructionsPage()}
          {gameState === GAME_STATE.inProgress && this.renderEmojisList()}
          {gameState === GAME_STATE.result && this.renderScoreCard()}
          <ReactModal isOpen={showRulesModal} ariaHideApp={false}>
            {this.renderRulesModal()}
          </ReactModal>
        </div>
      </div>
    )
  }
}

export default EmojiGame

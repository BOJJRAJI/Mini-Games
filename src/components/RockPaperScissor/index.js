import {Component} from 'react'
import ReactModal from 'react-modal'

import {CgClose} from 'react-icons/cg'
import {BiArrowBack} from 'react-icons/bi'

import GamePlayView from './GamePlayView'
import GameResultView from './GameResultView'
import Scoreboard from './Scoreboard'

import './index.css'

const gameResultsConstants = {
  youWon: 'YOU WON',
  youLose: 'YOU LOSE',
  itIsDraw: 'IT IS DRAW',
}
const choicesList = [
  {
    id: 'rock',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rock-image.png',
  },
  {
    id: 'scissor',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/scissor-image.png',
  },
  {
    id: 'paper',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/paper-image.png',
  },
]
const GAME_STATE = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  result: 'RESULT',
}

class RockPaperScissor extends Component {
  state = {
    score: 0,
    yourChoiceId: '',
    opponentChoiceId: '',
    gameResult: '',
    showRulesModal: false,
    gameState: GAME_STATE.initial,
  }

  getCurrentScore = gameResult => {
    switch (gameResult) {
      case gameResultsConstants.youWon:
        return 1
      case gameResultsConstants.youLose:
        return -1
      case gameResultsConstants.itIsDraw:
        return 0
      default:
        return null
    }
  }

  getGameResult = (yourChoiceId, opponentChoiceId) => {
    let gameResult

    if (
      yourChoiceId === choicesList[0].id &&
      opponentChoiceId === choicesList[1].id
    ) {
      gameResult = gameResultsConstants.youWon
    } else if (
      yourChoiceId === choicesList[0].id &&
      opponentChoiceId === choicesList[2].id
    ) {
      gameResult = gameResultsConstants.youLose
    } else if (
      yourChoiceId === choicesList[1].id &&
      opponentChoiceId === choicesList[2].id
    ) {
      gameResult = gameResultsConstants.youWon
    } else if (
      yourChoiceId === choicesList[1].id &&
      opponentChoiceId === choicesList[0].id
    ) {
      gameResult = gameResultsConstants.youLose
    } else if (
      yourChoiceId === choicesList[2].id &&
      opponentChoiceId === choicesList[0].id
    ) {
      gameResult = gameResultsConstants.youWon
    } else if (
      yourChoiceId === choicesList[2].id &&
      opponentChoiceId === choicesList[1].id
    ) {
      gameResult = gameResultsConstants.youLose
    } else {
      gameResult = gameResultsConstants.itIsDraw
    }
    return gameResult
  }

  onClickBackButton = () => {
    const {history} = this.props
    history.push('/')
  }

  clickChoiceItem = id => {
    const randomChoice = Math.floor(Math.random() * 3)
    const opponentChoice = choicesList[randomChoice]
    const gameResult = this.getGameResult(id, opponentChoice.id)
    const gameScore = this.getCurrentScore(gameResult)

    this.setState(prevState => ({
      yourChoiceId: id,
      opponentChoiceId: opponentChoice.id,
      gameResult,
      score: prevState.score + gameScore,
      gameState: GAME_STATE.result,
    }))
  }

  onClickStartPlaying = () => {
    this.setState({gameState: GAME_STATE.inProgress})
  }

  clickPlayAgain = () => {
    this.setState({gameState: GAME_STATE.inProgress})
  }

  onOpenRulesModal = () => {
    this.setState({showRulesModal: true})
  }

  onCloseRulesModal = () => {
    this.setState({showRulesModal: false})
  }

  renderRulesList = () => (
    <ul>
      <div>
        <li>
          The game result should be based on user and user opponent choices
        </li>
        <li>
          When the user choice is rock and his opponent choice is rock then the
          result will be IT IS DRAW
        </li>
        <li>
          When the user choice is paper and his opponent choice is rock then the
          result will be YOU WON
        </li>
        <li>
          When the user choice is a scissor and his opponent choice is rock then
          the result will be YOU LOSE
        </li>
        <li>
          When the user choice is paper and his opponent choice is paper then
          the result will be IT IS DRAW
        </li>
        <li>
          When the user choice is scissors and his opponent choice is paper then
          the result will be YOU WON
        </li>
      </div>
      <div>
        <li>
          When the user choice is rock and his opponent choice is scissors then
          the result will be YOU WON
        </li>
        <li>
          When the user choice is paper and his opponent choice is scissors then
          the result will be YOU LOSE
        </li>
        <li>
          When the user choice is scissors and his opponent choice is scissors
          then the result will be IT IS DRAW
        </li>
        <li>
          When the result is YOU WON, then the count of the score should be
          incremented by 1
        </li>
        <li>
          When the result is IT IS DRAW, then the count of the score should be
          the same
        </li>
        <li>
          When the result is YOU LOSE, then the count of the score should be
          decremented by 1.
        </li>
      </div>
    </ul>
  )

  renderInstructionsPage = () => (
    <div>
      <div>
        <img
          src="https://res.cloudinary.com/do4qwwms8/image/upload/v1701058293/rock_paper_scissor_rules_cuiycu.png"
          alt="rock paper scissor"
        />
      </div>
      <h1>Rules</h1>
      {this.renderRulesList()}
      <button onClick={this.onClickStartPlaying} type="button">
        Start playing
      </button>
    </div>
  )

  renderRulesModal = () => (
    <div>
      <div>
        <h1>Rules</h1>
      </div>
      <div>
        <button
          aria-label="Close Modal"
          type="button"
          data-testid="close"
          onClick={this.onCloseRulesModal}
        >
          <CgClose />
        </button>
      </div>
      {this.renderRulesList()}
    </div>
  )

  renderGameResultViewComponent = () => {
    const {yourChoiceId, opponentChoiceId, gameResult, score} = this.state

    const yourChoice = choicesList.find(
      eachChoice => eachChoice.id === yourChoiceId,
    )
    const yourChoiceImage = yourChoice.imageUrl
    const opponentChoice = choicesList.find(
      eachChoice => eachChoice.id === opponentChoiceId,
    )
    const opponentChoiceImage = opponentChoice.imageUrl

    return (
      <>
        <Scoreboard gameResult={gameResult} score={score} />
        <GameResultView
          yourChoiceImage={yourChoiceImage}
          opponentChoiceImage={opponentChoiceImage}
          gameResult={gameResult}
          opponentChoiceId={opponentChoiceId}
          yourChoiceId={yourChoiceId}
          clickPlayAgain={this.clickPlayAgain}
        />
      </>
    )
  }

  renderGamePlayViewComponent = () => (
    <GamePlayView
      choicesList={choicesList}
      clickChoiceItem={this.clickChoiceItem}
    />
  )

  render() {
    const {showRulesModal, gameState} = this.state

    return (
      <div>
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
        </div>
        <h1>ROCK PAPER SCISSOR</h1>
        {gameState === GAME_STATE.initial && this.renderInstructionsPage()}
        {gameState === GAME_STATE.inProgress &&
          this.renderGamePlayViewComponent()}
        {gameState === GAME_STATE.result &&
          this.renderGameResultViewComponent()}
        <ReactModal isOpen={showRulesModal} ariaHideApp={false}>
          {this.renderRulesModal()}
        </ReactModal>
      </div>
    )
  }
}

export default RockPaperScissor

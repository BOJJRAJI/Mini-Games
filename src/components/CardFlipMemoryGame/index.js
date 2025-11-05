import {Component} from 'react'
import ReactModal from 'react-modal'

import {CgClose} from 'react-icons/cg'
import {BiArrowBack} from 'react-icons/bi'

import GamePlayView from './GamePlayView'
import GameInstructionView from './GameInstructionsView'
import cardsData from './CardsData'

import './index.css'
import RulesList from './RulesList'
import GameResult from './GameResultView'

const GAME_STATE = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  result: 'RESULT',
}

class CardFlipMemoryGame extends Component {
  state = {
    cardFlipCount: 0,
    correctlyFlippedCards: [],
    activeFlippedCards: [],
    gameState: GAME_STATE.initial,
    cards: [],
    isWon: false,
    timeRemainingInSeconds: 120,
  }

  componentDidMount() {
    this.setTimer()
    this.shuffleCards()
  }

  componentWillUnmount() {
    clearTimeout(this.cardTimerId)
    clearTimeout(this.gameTimerId)
  }

  setTimer = () => {
    this.gameTimerId = setInterval(this.updateTime, 1000)
  }

  updateTime = () => {
    const {timeRemainingInSeconds} = this.state
    if (timeRemainingInSeconds === 1) {
      this.goToResultsPage(false)
    } else {
      this.setState(prevState => ({
        timeRemainingInSeconds: prevState.timeRemainingInSeconds - 1,
      }))
    }
  }

  onClickBackButton = () => {
    const {history} = this.props
    history.push('/')
  }

  onClickStartPlaying = () => {
    this.setState({gameState: GAME_STATE.inProgress})
  }

  onOpenRulesModal = () => {
    this.setState({showRulesModal: true})
  }

  onCloseRulesModal = () => {
    this.setState({showRulesModal: false})
  }

  shuffleCards = () => {
    const cards = []
      .concat(...cardsData, ...cardsData)
      .map(card => ({...card, id: Math.random()}))
    const shuffledCards = [].concat(cards).sort(() => Math.random() - 0.5)
    this.setState({cards: shuffledCards})
  }

  clickPlayAgain = () => {
    this.setState({
      correctlyFlippedCards: [],
      activeFlippedCards: [],
      gameState: GAME_STATE.inProgress,
      isWon: false,
      cardFlipCount: 0,
      timeRemainingInSeconds: 120,
    })
    this.shuffleCards()
    this.setTimer()
  }

  goToResultsPage = isWon => {
    this.setState({
      correctlyFlippedCards: [],
      activeFlippedCards: [],
      gameState: GAME_STATE.result,
      isWon,
    })
    clearTimeout(this.cardTimerId)
    clearTimeout(this.gameTimerId)
  }

  onClickCard = index => {
    const {activeFlippedCards, correctlyFlippedCards, cards} = this.state
    if (activeFlippedCards.length === 1) {
      if (cards[activeFlippedCards[0]].name === cards[index].name) {
        if (correctlyFlippedCards.length === 9) {
          this.goToResultsPage(true)
          clearTimeout(this.gameTimerId)
        }
        this.setState({
          correctlyFlippedCards: [
            ...correctlyFlippedCards,
            cards[activeFlippedCards[0]].name,
          ],
          activeFlippedCards: [],
        })
      } else {
        this.setState({activeFlippedCards: [...activeFlippedCards, index]})
        this.cardTimerId = setTimeout(() => {
          this.setState({
            activeFlippedCards: [],
          })
        }, 2000)
      }
      this.setState(prevState => ({
        cardFlipCount: prevState.cardFlipCount + 1,
      }))
    } else {
      if (activeFlippedCards.length === 2) clearTimeout(this.cardTimerId)
      this.setState({activeFlippedCards: [index]})
    }
  }

  renderRulesModal = () => (
    <div>
      <div>
        <h1>Rules</h1>
      </div>
      <div>
        <button
          type="button"
          data-testid="close"
          onClick={this.onCloseRulesModal}
          aria-label="Close Modal"
        >
          <CgClose />
        </button>
      </div>
      <RulesList />
    </div>
  )

  render() {
    const {
      showRulesModal,
      gameState,
      cards,
      activeFlippedCards,
      correctlyFlippedCards,
      cardFlipCount,
      timeRemainingInSeconds,
      isWon,
    } = this.state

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
        {gameState === GAME_STATE.initial && (
          <GameInstructionView onClickStartPlaying={this.onClickStartPlaying} />
        )}
        {gameState === GAME_STATE.inProgress && (
          <div>
            <GamePlayView
              timeRemainingInSeconds={timeRemainingInSeconds}
              activeFlippedCards={activeFlippedCards}
              cards={cards}
              onClickCard={this.onClickCard}
              correctlyFlippedCards={correctlyFlippedCards}
              cardFlipCount={cardFlipCount}
            />
          </div>
        )}
        {gameState === GAME_STATE.result && (
          <GameResult
            playAgain={this.clickPlayAgain}
            cardFlipCount={cardFlipCount}
            isWon={isWon}
          />
        )}
        <ReactModal isOpen={showRulesModal} ariaHideApp={false}>
          {this.renderRulesModal()}
        </ReactModal>
      </div>
    )
  }
}

export default CardFlipMemoryGame

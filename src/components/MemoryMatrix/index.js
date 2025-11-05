import {Component} from 'react'
import ReactModal from 'react-modal'

import {CgClose} from 'react-icons/cg'
import {BiArrowBack} from 'react-icons/bi'

import GamePlayView from './GamePlayView'
import GameInstructionView from './GameInstructionsView'

import './index.css'
import RulesList from './RulesList'
import GameResult from './GameResultView'

const GAME_STATE = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  result: 'RESULT',
}

class MemoryMatrix extends Component {
  state = {
    currentLevelGridCells: [],
    level: 0,
    selectedCellsCount: 0,
    showRulesModal: false,
    gameState: GAME_STATE.initial,
    timerId: 0,
    isGameCompleted: false,
  }

  componentDidMount() {
    this.setGridCells(0)
  }

  componentWillUnmount() {
    const {timerId} = this.state
    clearInterval(timerId)
  }

  onClickBackButton = () => {
    const {history} = this.props
    history.push('/')
  }

  onClickStartPlaying = () => {
    const {level} = this.state
    const levelTime = (3000 + level * 1000) * 2
    const timer = setInterval(() => this.goToResultsPage(), levelTime)
    this.setState({timerId: timer})
    this.setState({gameState: GAME_STATE.inProgress})
  }

  onOpenRulesModal = () => {
    this.setState({showRulesModal: true})
  }

  onCloseRulesModal = () => {
    this.setState({showRulesModal: false})
  }

  setGridCells = size => {
    const gridSize = size + 3
    const idsAndIndexList = [...Array(gridSize * gridSize).keys()]

    const hiddenCellsList = []
      .concat(idsAndIndexList)
      .sort(() => Math.random() - 0.5)
      .slice(0, gridSize)
    const currentLevelGridCells = idsAndIndexList.map(value => ({
      id: Math.random().toString(),
      isHidden: hiddenCellsList.includes(value),
    }))

    this.setState({currentLevelGridCells})
  }

  resetSelectedCellsCount = () => {
    this.setState({selectedCellsCount: 0})
  }

  onCellClick = isHidden => {
    const {level, selectedCellsCount} = this.state
    this.incrementSelectedCellsCount()
    if (isHidden) {
      if (level + 3 === selectedCellsCount + 1) {
        this.goToNextLevelAndUpdateCells()
      }
    } else {
      this.goToResultsPage()
    }
  }

  goToNextLevelAndUpdateCells = () => {
    const {level, timerId} = this.state

    clearInterval(timerId)
    const levelTime = (3000 + (level + 1) * 1000) * 2
    if (level < 14) {
      this.setState(prevState => ({
        level: prevState.level + 1,
      }))
      this.resetSelectedCellsCount()
      this.setGridCells(level + 1)
      const timer = setInterval(() => this.goToResultsPage(), levelTime)
      this.setState({timerId: timer})
    } else {
      this.setState({gameState: GAME_STATE.result, isGameCompleted: true})
    }
  }

  incrementSelectedCellsCount = () => {
    this.setState(prevState => ({
      selectedCellsCount: prevState.selectedCellsCount + 1,
    }))
  }

  goToResultsPage = () => {
    const {timerId} = this.state
    clearInterval(timerId)
    this.setState({gameState: GAME_STATE.result})
    this.resetSelectedCellsCount()
  }

  clickPlayAgain = () => {
    const {timerId, level} = this.state
    clearInterval(timerId)
    this.setState({level: 0, gameState: GAME_STATE.inProgress})
    this.resetSelectedCellsCount()
    this.setGridCells(0)
    const levelTime = (3000 + level * 1200) * 2
    const timer = setInterval(() => this.goToResultsPage(), levelTime)
    this.setState({timerId: timer, isGameCompleted: false})
  }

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
      <RulesList />
    </div>
  )

  render() {
    const {
      showRulesModal,
      gameState,
      isGameCompleted,
      currentLevelGridCells,
      level,
    } = this.state
    return (
      <div className="main-container">
        <div>
          {(gameState === GAME_STATE.initial ||
            gameState === GAME_STATE.inProgress) && (
            <button
              type="button"
              onClick={this.onClickBackButton}
              className="back-button"
            >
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
        {gameState !== GAME_STATE.result && <h1>Memory Matrix</h1>}
        {gameState === GAME_STATE.initial && (
          <GameInstructionView onClickStartPlaying={this.onClickStartPlaying} />
        )}
        {gameState === GAME_STATE.inProgress && (
          <div>
            <p>Level - {level + 1}</p>
            <GamePlayView
              cells={currentLevelGridCells}
              level={level}
              onCellClick={this.onCellClick}
            />
          </div>
        )}
        {gameState === GAME_STATE.result && (
          <GameResult
            playAgain={this.clickPlayAgain}
            level={level}
            isGameCompleted={isGameCompleted}
          />
        )}
        <ReactModal isOpen={showRulesModal} ariaHideApp={false}>
          {this.renderRulesModal()}
        </ReactModal>
      </div>
    )
  }
}

export default MemoryMatrix

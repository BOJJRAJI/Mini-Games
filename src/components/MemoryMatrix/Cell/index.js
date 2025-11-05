import React from 'react'

import './index.css'

class Cell extends React.Component {
  state = {shouldShowHiddenCells: true, isClickedOnCell: false, timerId: 0}

  componentDidMount() {
    const {hiddenCellsDisplayTime} = this.props

    const timer = setTimeout(() => {
      this.setState({shouldShowHiddenCells: false})
    }, hiddenCellsDisplayTime)
    this.setState({timerId: timer})
  }

  componentWillUnmount() {
    const {timerId} = this.state
    clearInterval(timerId)
  }

  onCellClick = () => {
    const {cellData, onCellClick} = this.props
    const {shouldShowHiddenCells} = this.state
    if (!shouldShowHiddenCells) {
      this.setState({isClickedOnCell: true})

      if (cellData.isHidden) {
        onCellClick(true)
      } else {
        onCellClick(false)
      }
    }
  }

  render() {
    const {cellData, cellWidthAndHeight} = this.props
    const {shouldShowHiddenCells, isClickedOnCell} = this.state

    const isActive = cellData.isHidden && shouldShowHiddenCells

    const isFailed = !cellData.isHidden && isClickedOnCell

    const isFocused = cellData.isHidden && isClickedOnCell

    return (
      <button
        aria-label="Close Modal"
        data-testid={cellData.isHidden ? 'highlighted' : 'notHighlighted'}
        type="button"
        style={{
          width: cellWidthAndHeight,
          height: cellWidthAndHeight,
          backgroundColor: 'grey',
          outline: 'none',
          border: 'none',
          position: 'relative',
        }}
        onClick={this.onCellClick}
        id={cellData.id}
      >
        <div
          className={!isActive && !isFocused && 'hide-cell'}
          style={{
            backgroundColor: 'blue',
            width: cellWidthAndHeight,
            height: cellWidthAndHeight,
            outline: 'none',
            border: 'none',
            position: 'absolute',
            top: 0,
            left: 0,
            transition: 'all',
            transitionDuration: '400ms',
          }}
        />
        <div
          className={!isFailed && 'hide-cell'}
          style={{
            backgroundColor: 'red',
            width: cellWidthAndHeight,
            height: cellWidthAndHeight,
            outline: 'none',
            border: 'none',
            position: 'absolute',
            top: 0,
            left: 0,
            transition: 'all',
            transitionDuration: '400ms',
          }}
        />
      </button>
    )
  }
}

export default Cell

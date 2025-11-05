import {Component} from 'react'
import Cell from '../Cell'

import './index.css'

class GamePlayView extends Component {
  render() {
    const {cells, level, onCellClick} = this.props

    const cellWidthAndHeight = 100

    const hiddenCellsDisplayTime = 3000 + level * 1000

    const numberOfCellsInOneRow = level + 3

    return (
      <div
        style={{
          gridTemplateColumns: `repeat(${numberOfCellsInOneRow}, minmax(100px, 1fr))`,
        }}
        className="game-field-container-memory-matrix"
      >
        {cells.map(eachCell => (
          <li key={eachCell.id} style={{listStyle: 'none'}}>
            <Cell
              cellData={eachCell}
              onCellClick={onCellClick}
              level={level}
              cellWidthAndHeight={cellWidthAndHeight}
              hiddenCellsDisplayTime={hiddenCellsDisplayTime}
            />
          </li>
        ))}
      </div>
    )
  }
}
export default GamePlayView

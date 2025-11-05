import './index.css'

const GamePlayView = props => {
  const {choicesList, clickChoiceItem} = props
  const onClickRockImage = () => clickChoiceItem(choicesList[0].id)
  const onClickScissorImage = () => clickChoiceItem(choicesList[1].id)
  const onClickPaperImage = () => clickChoiceItem(choicesList[2].id)

  return (
    <div>
      <h1>Lets pick</h1>
      <div>
        <button
          onClick={onClickRockImage}
          type="button"
          data-testid="rockButton"
        >
          <img
            src={choicesList[0].imageUrl}
            alt={choicesList[0].id}
            className="choice-img"
          />
        </button>
        <button
          onClick={onClickScissorImage}
          type="button"
          data-testid="scissorButton"
        >
          <img
            src={choicesList[1].imageUrl}
            alt={choicesList[1].id}
            className="choice-img"
          />
        </button>
      </div>
      <div>
        <button
          onClick={onClickPaperImage}
          type="button"
          data-testid="paperButton"
        >
          <img
            src={choicesList[2].imageUrl}
            alt={choicesList[2].id}
            className="choice-img"
          />
        </button>
      </div>
    </div>
  )
}

export default GamePlayView

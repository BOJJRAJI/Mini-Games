import {render, screen, waitFor} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {mount} from 'enzyme'
import {BiArrowBack} from 'react-icons/bi'
import {CgClose} from 'react-icons/cg'

import {BrowserRouter} from 'react-router-dom'

import App from '../App'

const memoryMatrixRoutePath = '/memory-matrix'

const initialGridSize = 3

const renderWithBrowserRouter = (
  ui = <App />,
  {route = memoryMatrixRoutePath} = {},
) => {
  window.history.pushState({}, 'Test page', route)
  return render(ui, {wrapper: BrowserRouter})
}

const startPlayingGame = () => {
  renderWithBrowserRouter(<App />)
  userEvent.click(
    screen.getByRole('button', {name: /Start playing/i, exact: false}),
  )
}

const playGame = level => {
  jest.runTimersToTime(2000 + level * 1000)
  const highlightedButtons = screen.getAllByTestId('highlighted')
  highlightedButtons.forEach(button => {
    userEvent.click(button)
  })
}

describe('Memory Matrix tests', () => {
  beforeEach(() => {
    jest.useFakeTimers()
  })

  afterEach(() => {
    jest.restoreAllMocks()
  })

  it('Game Playing View should consist of at least two HTML list items, and the Grid cells should be rendered using a unique key as a prop for each cell item respectively:::5:::', () => {
    console.error = message => {
      if (
        /Each child in a list should have a unique "key" prop/.test(message) ||
        /Encountered two children with the same key/.test(message)
      ) {
        throw new Error(message)
      }
    }
    startPlayingGame()
    expect(screen.getAllByRole('listitem').length).toBeGreaterThanOrEqual(2)
  })

  it('Game Rules View should consist of an HTML main heading element with the text content as "Memory Matrix":::5:::', () => {
    renderWithBrowserRouter(<App />)
    expect(
      screen.getByRole('heading', {name: /Memory Matrix/i, exact: false}),
    ).toBeInTheDocument()
  })

  it('Game Rules View should consist of an HTML image element with alt attribute value as "memory matrix":::5:::', () => {
    renderWithBrowserRouter(<App />)
    expect(
      screen.getByRole('img', {
        name: /memory matrix/i,
        exact: false,
      }),
    ).toBeInTheDocument()
  })

  it('Game Rules View should consist of an HTML button element with text content as "Back":::5:::', () => {
    renderWithBrowserRouter(<App />)
    expect(screen.getByRole('button', {name: /Back/i, exact: false}))
  })

  it('Game Rules View should consist of a "BiArrowBack" icon imported from the "react-icons/bi" package:::5:::', () => {
    window.history.pushState({}, 'Test page', memoryMatrixRoutePath)
    const wrapper = mount(
      <BrowserRouter>
        <App />
      </BrowserRouter>,
    )
    expect(wrapper.find(BiArrowBack)).toHaveLength(1)
  })

  it('When the "Back" button is clicked in the Game Rules View, then the page should be navigated to Home Route:::10:::', () => {
    renderWithBrowserRouter(<App />)
    userEvent.click(screen.getByRole('button', {name: /Back/i, exact: false}))
    expect(window.location.pathname).toBe('/')
  })

  it('Game Rules View should consist of an HTML main heading element with the text content as "Rules":::5:::', () => {
    renderWithBrowserRouter(<App />)
    expect(
      screen.getByRole('heading', {name: /Rules/i, exact: false}),
    ).toBeInTheDocument()
  })

  it('Game Rules View should consist of an HTML unordered list element to display the list of rules:::5:::', () => {
    renderWithBrowserRouter(<App />)
    expect(screen.getByRole('list')).toBeInTheDocument()
    expect(screen.getByRole('list').tagName).toBe('UL')
  })

  it('Game Rules View should consist of at least seven HTML list items to display the rules:::5:::', () => {
    renderWithBrowserRouter(<App />)
    expect(screen.getAllByRole('listitem').length).toBeGreaterThanOrEqual(7)
  })

  it('Game Rules View should consist of at least seven HTML list items to display the rules given:::5:::', () => {
    renderWithBrowserRouter(<App />)
    expect(screen.getAllByRole('listitem')[0].textContent).toMatch(
      new RegExp(/^In each level of the Game, Users should be/i),
    )
    expect(screen.getAllByRole('listitem')[1].textContent).toMatch(
      new RegExp(/^The highlighted cells will remain N seconds/i),
    )
    expect(screen.getAllByRole('listitem')[2].textContent).toMatch(
      new RegExp(/^After N seconds, the grid will clear the/i),
    )
    expect(screen.getAllByRole('listitem')[3].textContent).toMatch(
      new RegExp(/^At N seconds, the user can click on any cell./i),
    )
    expect(screen.getAllByRole('listitem')[4].textContent).toMatch(
      new RegExp(/^The user should be promoted to the/i),
    )
    expect(screen.getAllByRole('listitem')[5].textContent).toMatch(
      new RegExp(/^The user should be taken to the results/i),
    )
    expect(screen.getAllByRole('listitem')[6].textContent).toMatch(
      new RegExp(/^If the user completed all the levels, then/i),
    )
  })

  it('Game Rules View should consist of an HTML button element with text content as "Start playing":::5:::', () => {
    renderWithBrowserRouter(<App />)
    expect(screen.getByRole('button', {name: /Start playing/i, exact: false}))
  })

  it('When the "Start playing" button is clicked in the Game Rules View, then the Game Playing View should be displayed, and the page should consist of an HTML button element with text content as "Rules":::5:::', () => {
    startPlayingGame()
    expect(screen.getByRole('button', {name: /Rules/i, exact: false}))
  })

  it('When the "Rules" button is clicked in the Game Playing View, then the page should consist of modal from "react-modal":::10:::', () => {
    startPlayingGame()
    userEvent.click(screen.getByRole('button', {name: /Rules/i, exact: false}))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })

  it('When the "Rules" button is clicked in the Game Playing View, then the page should consist of an HTML heading element with text content as "Rules" in the modal from "react-modal":::10:::', () => {
    startPlayingGame()
    userEvent.click(screen.getByRole('button', {name: /Rules/i, exact: false}))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {name: /Rules/i, exact: false}),
    ).toBeInTheDocument()
  })

  it('When the "Rules" button is clicked in the Game Playing View, then the page should consist of the "Close" button with test id attribute value as "close" in the modal from "react-modal":::5:::', () => {
    startPlayingGame()
    userEvent.click(screen.getByRole('button', {name: /Rules/i, exact: false}))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByTestId('close')).toBeInTheDocument()
  })

  it('When the "Rules" button is clicked in the Game Playing View, then the page should consist of an "CgClose" icon imported from the "react-icons/cg" package:::5:::', () => {
    window.history.pushState({}, 'Test page', memoryMatrixRoutePath)
    const wrapper = mount(
      <BrowserRouter>
        <App />
      </BrowserRouter>,
    )

    wrapper
      .findWhere(
        node =>
          node.type() === 'button' && node.text().includes('Start playing'),
      )
      .at(0)
      .simulate('click')
    wrapper
      .findWhere(
        node => node.type() === 'button' && node.text().includes('Rules'),
      )
      .at(0)
      .simulate('click')
    expect(wrapper.find(CgClose)).toHaveLength(1)
    wrapper.unmount()
  })

  it('When the "Close" button with data-testid attribute value as "close" is clicked in the rules modal of the Game Playing View, then the HTML heading element with text content as "Rules" should not be visible to the user:::5:::', () => {
    startPlayingGame()
    userEvent.click(screen.getByRole('button', {name: /Rules/i, exact: false}))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {name: /Rules/i, exact: false}),
    ).toBeInTheDocument()
    userEvent.click(screen.getByTestId('close'))
    expect(
      screen.queryByRole('heading', {name: /Rules/i, exact: false}),
    ).not.toBeInTheDocument()
  })

  it('When the "Rules" button is clicked in the Game Playing View, then the page should consist of at least an HTML unordered list element to display the list of rules given and the list of Grid cells:::5:::', () => {
    startPlayingGame()
    userEvent.click(screen.getByRole('button', {name: /Rules/i, exact: false}))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getAllByRole('list').length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByRole('list')[0].tagName).toBe('UL')
  })

  it('When the "Rules" button is clicked in the Game Playing View in the first level of the game, then the page should consist of at least sixteen HTML list items to display the Grid cells and rules in the modal from "react-modal":::5:::', () => {
    startPlayingGame()
    userEvent.click(screen.getByRole('button', {name: /Rules/i, exact: false}))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getAllByRole('listitem').length).toBeGreaterThanOrEqual(16)
  })

  it('When the "Rules" button is clicked in the Game Playing View in the first level of the game, then the page should consist of at least seven HTML list items with the text content of rules in the modal from "react-modal":::5:::', () => {
    startPlayingGame()
    userEvent.click(screen.getByRole('button', {name: /Rules/i, exact: false}))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')[9].textContent).toMatch(
      new RegExp(/^In each level of the Game, Users should be/i),
    )
    expect(screen.getAllByRole('listitem')[10].textContent).toMatch(
      new RegExp(/^The highlighted cells will remain N seconds/i),
    )
    expect(screen.getAllByRole('listitem')[11].textContent).toMatch(
      new RegExp(/^After N seconds, the grid will clear the/i),
    )
    expect(screen.getAllByRole('listitem')[12].textContent).toMatch(
      new RegExp(/^At N seconds, the user can click on any cell./i),
    )
    expect(screen.getAllByRole('listitem')[13].textContent).toMatch(
      new RegExp(/^The user should be promoted to the/i),
    )
    expect(screen.getAllByRole('listitem')[14].textContent).toMatch(
      new RegExp(/^The user should be taken to the results/i),
    )
    expect(screen.getAllByRole('listitem')[15].textContent).toMatch(
      new RegExp(/^If the user completed all the levels, then/i),
    )
  })
  it('Game Playing View should initially consist of an HTML paragraph element with text content as "Level - 1":::5:::', () => {
    startPlayingGame()
    expect(screen.getByText(/Level - 1/i)).toBeInTheDocument()
    expect(screen.getByText(/Level - 1/i).tagName).toBe('P')
  })
  it('Game Playing View should consist of at least "N * N - N" HTML button elements with data-testid attribute values as "notHighlighted" in each level, where N starts from "3":::5:::', () => {
    startPlayingGame()
    expect(screen.getAllByTestId('notHighlighted')[0].tagName).toBe('BUTTON')

    expect(screen.getAllByTestId('notHighlighted').length).toBe(
      initialGridSize * initialGridSize - initialGridSize,
    )
    for (let currentLevel = 1; currentLevel < 15; currentLevel += 1) {
      playGame(currentLevel)
      expect(screen.getAllByTestId('notHighlighted').length).toBe(
        (initialGridSize + currentLevel) * (initialGridSize + currentLevel) -
          (initialGridSize + currentLevel),
      )
    }
  })

  it('Game Playing View should consist of at least "N" HTML button elements with data-testid attribute values as "highlighted" in each level, where N starts from "3":::5:::', () => {
    startPlayingGame()
    expect(screen.getAllByTestId('highlighted')[0].tagName).toBe('BUTTON')
    expect(screen.getAllByTestId('highlighted').length).toBe(initialGridSize)
    for (let currentLevel = 1; currentLevel < 15; currentLevel += 1) {
      playGame(currentLevel)
      expect(screen.getAllByTestId('highlighted').length).toBe(
        initialGridSize + currentLevel,
      )
    }
  })

  it('In the Game Playing View, all the "N*N" cells should be disabled for the first N seconds in each level, where N starts from "3":::10:::', () => {
    startPlayingGame()
    for (let currentLevel = 1; currentLevel <= 15; currentLevel += 1) {
      const highlightedButtons = screen.getAllByTestId('highlighted')
      highlightedButtons.forEach(button => {
        userEvent.click(button)
      })
      const notHighlightedButtons = screen.getAllByTestId('notHighlighted')
      notHighlightedButtons.forEach(button => {
        userEvent.click(button)
      })
      expect(screen.getAllByTestId('notHighlighted').length).toBe(
        notHighlightedButtons.length,
      )
      expect(screen.getAllByTestId('highlighted').length).toBe(
        highlightedButtons.length,
      )
      playGame(currentLevel)
    }
  })

  it('When not clicking any of the cells in the Game Playing View within given N seconds after highlighted cells are hidden in the level, then the Game Results View should be displayed, and should consist of an HTML main heading element with text content as "Congratulations":::15:::', () => {
    renderWithBrowserRouter(<App />)
    userEvent.click(
      screen.getByRole('button', {name: /Start playing/i, exact: false}),
    )
    jest.runTimersToTime(6000)
    expect(
      screen.getByRole('heading', {name: /Congratulations/i, exact: false}),
    ).toBeInTheDocument()
  })

  it('When any of the not highlighted cells is clicked in the Game Playing View after highlighted cells are hidden in a level, then the Game Results View should be displayed, and the page should consist of an HTML main heading element with text content as "Congratulations":::15:::', () => {
    renderWithBrowserRouter(<App />)
    userEvent.click(
      screen.getByRole('button', {name: /Start playing/i, exact: false}),
    )
    jest.runTimersToTime(3000)

    const notHighlightedButtons = screen.getAllByTestId('notHighlighted')
    userEvent.click(notHighlightedButtons[0])
    expect(
      screen.getByRole('heading', {name: /Congratulations/i, exact: false}),
    ).toBeInTheDocument()
  })
  it('When all the N highlighted cells in a level are clicked in the Game Playing View after highlighted cells are hidden in the level, then the page should consists of "Level - ({levelNumber})", here levelNumber is the value of the next level:::15:::', () => {
    renderWithBrowserRouter(<App />)
    userEvent.click(
      screen.getByRole('button', {name: /Start playing/i, exact: false}),
    )
    playGame(1)
    expect(screen.getByText(/Level - 2/i)).toBeInTheDocument()
    expect(screen.getByText(/Level - 2/i).tagName).toBe('P')
  })
  it('When any of the not highlighted cells is clicked in the Game Playing View after highlighted cells are hidden in the first level, then the Game Results View should be displayed, and the page should consist of 0% progress in the progress bar from "rc-progress":::15:::', () => {
    const {container} = renderWithBrowserRouter(<App />)
    userEvent.click(
      screen.getByRole('button', {name: /Start playing/i, exact: false}),
    )
    jest.runTimersToTime(6000)

    const progressBarDashedArray = container.getElementsByClassName(
      'rc-progress-line-path',
    )[0].style.strokeDasharray
    const indexOfPixel = progressBarDashedArray.indexOf('p')
    const progressBarPercentage = progressBarDashedArray.slice(0, indexOfPixel)
    expect(
      parseFloat((0 / 15) * 100, 10) - parseFloat(progressBarPercentage, 10),
    ).toBeLessThan(2)
  })

  it('When a not highlighted cell is clicked after clicking a highlighted cell in the Game Playing View after highlighted cells are hidden in the tenth level, then the Game Results View should consist of 60% progress in the progress bar from "rc-progress":::5:::', () => {
    const {container} = renderWithBrowserRouter(<App />)
    userEvent.click(
      screen.getByRole('button', {name: /Start playing/i, exact: false}),
    )
    playGame(1)
    playGame(2)
    playGame(3)
    playGame(4)
    playGame(5)
    playGame(6)
    playGame(7)
    playGame(8)
    playGame(9)
    jest.runTimersToTime(12000)
    const highlightedButtons = screen.getAllByTestId('highlighted')
    userEvent.click(highlightedButtons[0])
    const notHighlightedButtons = screen.getAllByTestId('notHighlighted')
    userEvent.click(notHighlightedButtons[0])
    const progressBarDashedArray = container.getElementsByClassName(
      'rc-progress-line-path',
    )[0].style.strokeDasharray
    const indexOfPixel = progressBarDashedArray.indexOf('p')
    const progressBarPercentage = progressBarDashedArray.slice(0, indexOfPixel)

    expect(
      parseFloat((9 / 15) * 100, 10) - parseFloat(progressBarPercentage, 10),
    ).toBeLessThan(2)
  })

  it('When a not highlighted cell is clicked after clicking a highlighted cell in the Game Playing View after highlighted cells are hidden in the tenth level, then the Game Results View should consist of HTML main heading element with text content as "You have reached level 9":::5:::', () => {
    startPlayingGame()
    playGame(1)
    playGame(2)
    playGame(3)
    playGame(4)
    playGame(5)
    playGame(6)
    playGame(7)
    playGame(8)
    playGame(9)
    jest.runTimersToTime(12000)
    const highlightedButtons = screen.getAllByTestId('highlighted')
    userEvent.click(highlightedButtons[0])
    const notHighlightedButtons = screen.getAllByTestId('notHighlighted')
    userEvent.click(notHighlightedButtons[0])
    expect(
      screen.getByRole('heading', {
        name: /You have reached level 9/i,
        exact: false,
      }),
    ).toBeInTheDocument()
  })

  it('In each level when all the N highlighted cells in a level are clicked in the Game Playing View after highlighted cells are hidden, then the Game Results View should be displayed, the page should consist of 100% progress in the progress bar from "rc-progress":::5:::', () => {
    const {container} = renderWithBrowserRouter(<App />)
    userEvent.click(
      screen.getByRole('button', {name: /Start playing/i, exact: false}),
    )
    playGame(1)
    playGame(2)
    playGame(3)
    playGame(4)
    playGame(5)
    playGame(6)
    playGame(7)
    playGame(8)
    playGame(9)
    playGame(10)
    playGame(11)
    playGame(12)
    playGame(13)
    playGame(14)
    playGame(15)

    const progressBarDashedArray = container.getElementsByClassName(
      'rc-progress-line-path',
    )[0].style.strokeDasharray
    const indexOfPixel = progressBarDashedArray.indexOf('p')
    const progressBarPercentage = progressBarDashedArray.slice(0, indexOfPixel)

    expect(
      parseFloat(100, 10) - parseFloat(progressBarPercentage, 10),
    ).toBeLessThan(2)
  })

  it('In each level when all the N highlighted cells in a level are clicked in the Game Playing View after highlighted cells are hidden, then the Game Results View should be displayed, the page should consist of an HTML main heading element with text content as "You have reached level 15":::10:::', () => {
    startPlayingGame()
    playGame(1)
    playGame(2)
    playGame(3)
    playGame(4)
    playGame(5)
    playGame(6)
    playGame(7)
    playGame(8)
    playGame(9)
    playGame(10)
    playGame(11)
    playGame(12)
    playGame(13)
    playGame(14)
    playGame(15)
    expect(
      screen.getByRole('heading', {
        name: /You have reached level 15/i,
        exact: false,
      }),
    ).toBeInTheDocument()
  })

  it('Game Results View should consist of an HTML button element with text content as "Play Again":::5:::', () => {
    startPlayingGame()
    jest.runTimersToTime(3000)
    const notHighlightedButtons = screen.getAllByTestId('notHighlighted')
    userEvent.click(notHighlightedButtons[0])
    expect(
      screen.getByRole('button', {name: /Play Again/i, exact: false}),
    ).toBeInTheDocument()
  })

  it('When the user clicks an HTML button element with the text content as "Play Again" in the Game Results View, then the Game Playing View should be displayed, and the page should consist of an HTML main heading element with the text content as "Memory Matrix":::10:::', () => {
    startPlayingGame()
    jest.runTimersToTime(3000)
    const notHighlightedButtons = screen.getAllByTestId('notHighlighted')
    userEvent.click(notHighlightedButtons[0])
    userEvent.click(
      screen.getByRole('button', {name: /Play Again/i, exact: false}),
    )
    expect(
      screen.getByRole('heading', {name: /Memory Matrix/i, exact: false}),
    ).toBeInTheDocument()
  })

  it('Game Results View should consist of an HTML image element with alt attribute value as "neutral face":::5:::', () => {
    startPlayingGame()
    playGame(1)
    jest.runTimersToTime(4000)
    const notHighlightedButtons = screen.getAllByTestId('notHighlighted')
    userEvent.click(notHighlightedButtons[0])
    expect(
      screen.getByRole('img', {name: /neutral face/i, exact: false}),
    ).toBeInTheDocument()
  })

  it('Game Results View should consist of an HTML image element with alt attribute value as "grimacing face":::5:::', () => {
    startPlayingGame()
    playGame(1)
    jest.runTimersToTime(4000)
    const notHighlightedButtons = screen.getAllByTestId('notHighlighted')
    userEvent.click(notHighlightedButtons[0])
    expect(
      screen.getByRole('img', {name: /grimacing face/i, exact: false}),
    ).toBeInTheDocument()
  })

  it('Game Results View should consist of an HTML image element with alt attribute value as "slightly smiling face":::5:::', () => {
    startPlayingGame()
    playGame(1)
    jest.runTimersToTime(4000)
    const notHighlightedButtons = screen.getAllByTestId('notHighlighted')
    userEvent.click(notHighlightedButtons[0])
    expect(
      screen.getByRole('img', {name: /slightly smiling face/i, exact: false}),
    ).toBeInTheDocument()
  })

  it('Game Results View should consist of an HTML image element with alt attribute value as "grinning face with big eyes":::5:::', () => {
    startPlayingGame()
    playGame(1)
    jest.runTimersToTime(4000)
    const notHighlightedButtons = screen.getAllByTestId('notHighlighted')
    userEvent.click(notHighlightedButtons[0])
    expect(
      screen.getByRole('img', {
        name: /grinning face with big eyes/i,
        exact: false,
      }),
    ).toBeInTheDocument()
  })

  it('Game Results View should consist of an HTML image element with alt attribute value as "grinning face with smiling eyes":::5:::', () => {
    startPlayingGame()
    playGame(1)
    jest.runTimersToTime(4000)
    const notHighlightedButtons = screen.getAllByTestId('notHighlighted')
    userEvent.click(notHighlightedButtons[0])
    expect(
      screen.getByRole('img', {
        name: /grinning face with smiling eyes/i,
        exact: false,
      }),
    ).toBeInTheDocument()
  })

  it('Game Results View should consist of an HTML image element with alt attribute value as "beaming face with smiling eyes":::5:::', () => {
    startPlayingGame()
    playGame(1)
    jest.runTimersToTime(4000)
    const notHighlightedButtons = screen.getAllByTestId('notHighlighted')
    userEvent.click(notHighlightedButtons[0])
    expect(
      screen.getByRole('img', {
        name: /beaming face with smiling eyes/i,
        exact: false,
      }),
    ).toBeInTheDocument()
  })

  it('Game Results View should consist of an HTML image element with alt attribute value as "grinning face":::5:::', () => {
    startPlayingGame()
    playGame(1)
    jest.runTimersToTime(4000)
    const notHighlightedButtons = screen.getAllByTestId('notHighlighted')
    userEvent.click(notHighlightedButtons[0])
    expect(
      screen.getByRole('img', {name: /^grinning face$/i, exact: true}),
    ).toBeInTheDocument()
  })

  it('Game Results View should consist of an HTML image element with alt attribute value as "smiling face with sunglasses":::5:::', () => {
    startPlayingGame()
    playGame(1)
    jest.runTimersToTime(4000)
    const notHighlightedButtons = screen.getAllByTestId('notHighlighted')
    userEvent.click(notHighlightedButtons[0])
    expect(
      screen.getByRole('img', {
        name: /smiling face with sunglasses/i,
        exact: false,
      }),
    ).toBeInTheDocument()
  })

  it('Game Results View should consist of an HTML paragraph element with text content as "Level 1":::5:::', () => {
    startPlayingGame()
    playGame(1)
    jest.runTimersToTime(4000)
    const notHighlightedButtons = screen.getAllByTestId('notHighlighted')
    userEvent.click(notHighlightedButtons[0])
    expect(screen.getByText(/^Level 1$/i)).toBeInTheDocument()
    expect(screen.getByText(/^Level 1$/i).tagName).toBe('P')
  })
  it('Game Results View should consist of an HTML paragraph element with text content as "Level 5":::5:::', () => {
    startPlayingGame()
    playGame(1)
    jest.runTimersToTime(4000)
    const notHighlightedButtons = screen.getAllByTestId('notHighlighted')
    userEvent.click(notHighlightedButtons[0])
    expect(screen.getByText(/^Level 5$/i)).toBeInTheDocument()
    expect(screen.getByText(/^Level 5$/i).tagName).toBe('P')
  })
  it('Game Results View should consist of an HTML paragraph element with text content as "Level 10":::5:::', () => {
    startPlayingGame()
    playGame(1)
    jest.runTimersToTime(4000)
    const notHighlightedButtons = screen.getAllByTestId('notHighlighted')
    userEvent.click(notHighlightedButtons[0])
    expect(screen.getByText(/^Level 10$/i)).toBeInTheDocument()
    expect(screen.getByText(/^Level 10$/i).tagName).toBe('P')
  })
  it('Game Results View should consist of an HTML paragraph element with text content as "Level 15":::5:::', () => {
    startPlayingGame()
    playGame(1)
    jest.runTimersToTime(4000)
    const notHighlightedButtons = screen.getAllByTestId('notHighlighted')
    userEvent.click(notHighlightedButtons[0])
    expect(screen.getByText(/^Level 15$/i)).toBeInTheDocument()
    expect(screen.getByText(/^Level 15$/i).tagName).toBe('P')
  })
})

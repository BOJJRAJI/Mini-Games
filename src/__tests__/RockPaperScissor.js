import {render, screen} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {mount} from 'enzyme'
import {BiArrowBack} from 'react-icons/bi'
import {CgClose} from 'react-icons/cg'

import {BrowserRouter} from 'react-router-dom'

import App from '../App'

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

const rockPaperScissorRoutePath = '/rock-paper-scissor'

const renderWithBrowserRouter = (
  ui = <App />,
  {route = rockPaperScissorRoutePath} = {},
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

describe('Rock Paper Scissor tests', () => {
  let rockMockRandom
  let scissorMockRandom
  let paperMockRandom

  afterEach(() => {
    jest.spyOn(global.Math, 'random').mockRestore()
  })

  it('Game Rules View should consist of an HTML main heading element with the text content as "Rock Paper Scissor":::5:::', () => {
    renderWithBrowserRouter(<App />)
    expect(
      screen.getByText(/Rock Paper Scissor/i, {
        exact: false,
      }),
    ).toBeInTheDocument()
  })

  it('Game Rules View should consist of an HTML image element with alt attribute value as "rock paper scissor":::5:::', () => {
    renderWithBrowserRouter(<App />)
    expect(
      screen.getByRole('img', {
        name: /rock paper scissor/i,
        exact: false,
      }),
    ).toBeInTheDocument()
  })

  it('Game Rules View should consist of an HTML button element with text content as "Back":::5:::', () => {
    renderWithBrowserRouter(<App />)
    expect(screen.getByRole('button', {name: /Back/i, exact: false}))
  })

  it('Game Rules View should consist of a "BiArrowBack" icon imported from the "react-icons/bi" package:::5:::', async () => {
    window.history.pushState({}, 'Test page', rockPaperScissorRoutePath)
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

  it('Game Rules View should consist of an HTML unordered list element to display the list of rules:::5:::', async () => {
    renderWithBrowserRouter(<App />)
    expect(
      screen.getByText(/Rock Paper Scissor/i, {
        exact: false,
      }),
    ).toBeInTheDocument()
    expect(screen.getByRole('list')).toBeInTheDocument()
    expect(screen.getByRole('list').tagName).toBe('UL')
  })

  it('Game Rules View should consist of at least twelve HTML list items to display the rules given:::5:::', async () => {
    renderWithBrowserRouter(<App />)
    expect(
      screen.getByText(/Rock Paper Scissor/i, {
        exact: false,
      }),
    ).toBeInTheDocument()
    expect(screen.getAllByRole('listitem').length).toBeGreaterThanOrEqual(12)
  })

  it('Game Rules View should consist of at least twelve HTML list items with the text content of rules of the game given:::5:::', async () => {
    renderWithBrowserRouter(<App />)
    expect(screen.getAllByRole('listitem')[0].textContent).toMatch(
      new RegExp(/^The game result should/i),
    )
    expect(screen.getAllByRole('listitem')[1].textContent).toMatch(
      new RegExp(
        /^When the user choice is rock and his opponent choice is rock/i,
      ),
    )
    expect(screen.getAllByRole('listitem')[2].textContent).toMatch(
      new RegExp(
        /^When the user choice is paper and his opponent choice is rock/i,
      ),
    )
    expect(screen.getAllByRole('listitem')[3].textContent).toMatch(
      new RegExp(
        /^When the user choice is a scissor and his opponent choice is rock/i,
      ),
    )
    expect(screen.getAllByRole('listitem')[4].textContent).toMatch(
      new RegExp(
        /^When the user choice is paper and his opponent choice is paper/i,
      ),
    )
    expect(screen.getAllByRole('listitem')[5].textContent).toMatch(
      new RegExp(
        /^When the user choice is scissors and his opponent choice is paper/i,
      ),
    )
    expect(screen.getAllByRole('listitem')[6].textContent).toMatch(
      new RegExp(
        /^When the user choice is rock and his opponent choice is scissor/i,
      ),
    )
    expect(screen.getAllByRole('listitem')[7].textContent).toMatch(
      new RegExp(
        /^When the user choice is paper and his opponent choice is scissor/i,
      ),
    )
    expect(screen.getAllByRole('listitem')[8].textContent).toMatch(
      new RegExp(
        /^When the user choice is scissors and his opponent choice is scissor/i,
      ),
    )
    expect(screen.getAllByRole('listitem')[9].textContent).toMatch(
      new RegExp(/^When the result is YOU WON/i),
    )
    expect(screen.getAllByRole('listitem')[10].textContent).toMatch(
      new RegExp(/^When the result is IT IS DRAW/i),
    )
    expect(screen.getAllByRole('listitem')[11].textContent).toMatch(
      new RegExp(/^When the result is YOU LOSE/i),
    )
  })

  it('Game Rules View should consist of an HTML button element with text content as "Start playing":::5:::', async () => {
    renderWithBrowserRouter(<App />)
    expect(screen.getByRole('button', {name: /Start playing/i, exact: false}))
  })

  it('When the "Start playing" button is clicked in the Game Rules View, then the Game Playing View should be displayed, and the page should consist of an HTML main heading element with text content as "Let’s pick":::10:::', () => {
    startPlayingGame()
    expect(
      screen.getByRole('heading', {name: /pick$/i, exact: false}),
    ).toBeInTheDocument()
  })

  it('Game Playing View should consist of an HTML button element with text content as "Rules":::5:::', () => {
    startPlayingGame()
    expect(screen.getByRole('button', {name: /Rules/i, exact: false}))
  })

  it('Game Playing View should consist of at least three HTML button elements with data-testid attribute values as "rockButton", "paperButton" and "scissorButton":::5:::', () => {
    startPlayingGame()
    expect(screen.getByTestId('rockButton')).toBeInTheDocument()
    expect(screen.getByTestId('rockButton').tagName).toBe('BUTTON')
    expect(screen.getByTestId('paperButton')).toBeInTheDocument()
    expect(screen.getByTestId('paperButton').tagName).toBe('BUTTON')
    expect(screen.getByTestId('scissorButton')).toBeInTheDocument()
    expect(screen.getByTestId('scissorButton').tagName).toBe('BUTTON')
  })

  it('Game Playing View should consist of at least three HTML image elements with alt attribute values as "rock", "paper" and "scissor":::5:::', () => {
    startPlayingGame()
    expect(
      screen.getByRole('img', {name: 'rock', exact: false}),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('img', {name: 'scissor', exact: false}),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('img', {name: 'paper', exact: false}),
    ).toBeInTheDocument()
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

  it('When the "Rules" button is clicked in the Game Playing View, then the page should consist of the "Close" button with data-testid attribute value as "close" in the modal from "react-modal":::5:::', () => {
    startPlayingGame()
    userEvent.click(screen.getByRole('button', {name: /Rules/i, exact: false}))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByTestId('close').tagName).toBe('BUTTON')
    expect(screen.getByTestId('close')).toBeInTheDocument()
  })

  it('When the "Rules" button is clicked in the Game Playing View, then the page should consist of an "CgClose" icon imported from the "react-icons/cg" package:::5:::', async () => {
    window.history.pushState({}, 'Test page', rockPaperScissorRoutePath)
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

  it('When the "Close" button with data-testid attribute value as "close" is clicked in the rules modal of the Game Playing View, then the HTML heading element with text content as "Rules" should not be visible to the user:::10:::', () => {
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

  it('When the "Rules" button is clicked in the Game Playing View, then the page should consist of at least an HTML unordered list element to display the list of rules in the modal from "react-modal":::5:::', () => {
    startPlayingGame()
    userEvent.click(screen.getByRole('button', {name: /Rules/i, exact: false}))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByRole('list')).toBeInTheDocument()
    expect(screen.getByRole('list').tagName).toBe('UL')
  })

  it('When the "Rules" button is clicked in the Game Playing View, then the page should consist of at least twelve HTML list items to display the rules in the modal from "react-modal":::5:::', async () => {
    startPlayingGame()
    userEvent.click(screen.getByRole('button', {name: /Rules/i, exact: false}))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getAllByRole('listitem').length).toBeGreaterThanOrEqual(12)
  })

  it('When the "Rules" button is clicked in the Game Playing View, then the page should consist of twelve HTML list items with the text content of rules in the modal from "react-modal":::5:::', async () => {
    startPlayingGame()
    userEvent.click(screen.getByRole('button', {name: /Rules/i, exact: false}))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')[0].textContent).toMatch(
      new RegExp(/^The game result should/i),
    )
    expect(screen.getAllByRole('listitem')[1].textContent).toMatch(
      new RegExp(
        /^When the user choice is rock and his opponent choice is rock/i,
      ),
    )
    expect(screen.getAllByRole('listitem')[2].textContent).toMatch(
      new RegExp(
        /^When the user choice is paper and his opponent choice is rock/i,
      ),
    )
    expect(screen.getAllByRole('listitem')[3].textContent).toMatch(
      new RegExp(
        /^When the user choice is a scissor and his opponent choice is rock/i,
      ),
    )
    expect(screen.getAllByRole('listitem')[4].textContent).toMatch(
      new RegExp(
        /^When the user choice is paper and his opponent choice is paper/i,
      ),
    )
    expect(screen.getAllByRole('listitem')[5].textContent).toMatch(
      new RegExp(
        /^When the user choice is scissors and his opponent choice is paper/i,
      ),
    )
    expect(screen.getAllByRole('listitem')[6].textContent).toMatch(
      new RegExp(
        /^When the user choice is rock and his opponent choice is scissor/i,
      ),
    )
    expect(screen.getAllByRole('listitem')[7].textContent).toMatch(
      new RegExp(
        /^When the user choice is paper and his opponent choice is scissor/i,
      ),
    )
    expect(screen.getAllByRole('listitem')[8].textContent).toMatch(
      new RegExp(
        /^When the user choice is scissors and his opponent choice is scissor/i,
      ),
    )
    expect(screen.getAllByRole('listitem')[9].textContent).toMatch(
      new RegExp(/^When the result is YOU WON/i),
    )
    expect(screen.getAllByRole('listitem')[10].textContent).toMatch(
      new RegExp(/^When the result is IT IS DRAW/i),
    )
    expect(screen.getAllByRole('listitem')[11].textContent).toMatch(
      new RegExp(/^When the result is YOU LOSE/i),
    )
  })

  it('When any of the HTML button elements with data-testid attribute value as "rockButton", "paperButton" and "scissorButton" is clicked in the Game Playing View, then the Game Results View should be displayed, and the page should consist of an HTML button element with text content as "Play Again":::10:::', () => {
    startPlayingGame()
    userEvent.click(screen.getByTestId('rockButton'))
    expect(
      screen.getByRole('button', {
        name: /Play Again/i,
        exact: false,
      }),
    ).toBeInTheDocument()
  })

  it('When the HTML button element with text content as "Play Again" is clicked in the Game Results View, then the Game Playing View should be displayed, and the page should consist of an HTML main heading element with text content as "Lets pick":::10:::', () => {
    startPlayingGame()
    userEvent.click(screen.getByTestId('rockButton'))
    userEvent.click(screen.getByRole('button', {name: /Play Again/i}))
    expect(
      screen.getByRole('heading', {
        name: /pick$/i,
        exact: false,
      }),
    ).toBeInTheDocument()
  })

  it('Game Results View should consist of two HTML main heading elements with text content as "Rock Paper Scissor":::10:::', () => {
    startPlayingGame()
    userEvent.click(screen.getByTestId('rockButton'))

    expect(
      screen.getAllByRole('heading', {
        name: /Rock Paper Scissor/i,
        exact: false,
      }).length,
    ).toBeGreaterThanOrEqual(2)
  })

  it('Game Results View should consist of an HTML paragraph element with text content as "Score":::5:::', () => {
    startPlayingGame()
    userEvent.click(screen.getByTestId('rockButton'))
    expect(
      screen.getByText(/Score/i, {
        exact: false,
      }).tagName,
    ).toBe('P')
  })

  it('When the HTML button with data-testid attribute value as "scissorButton" is clicked in the Game Playing View, then the Game Results View should be displayed, and the page should consist of an HTML image element with alt attribute value as "scissor" for your choice image:::10:::', () => {
    startPlayingGame()
    userEvent.click(screen.getByTestId('scissorButton'))
    expect(
      screen.getAllByRole('img', {name: /scissor/i, exact: false}).length,
    ).toBeGreaterThanOrEqual(1)
  })

  it('When the HTML button with data-testid attribute value as "scissorButton" is clicked and if the opponent choice is rock in the Game Playing View,, then the Game Results View should be displayed, and the page should consist of an HTML image element with the alt attribute value as "rock" of the opponent choice image:::5:::', () => {
    rockMockRandom = jest.spyOn(global.Math, 'random').mockReturnValue(0)
    startPlayingGame()
    userEvent.click(screen.getByTestId('scissorButton'))
    expect(
      screen.getByRole('img', {name: /rock/i, exact: false}),
    ).toBeInTheDocument()
  })

  it('When the HTML button with data-testid attribute value as "rockButton" is clicked, and if the opponent choice is rock in the Game Playing View, then the Game Results View should be displayed, and the page should consist of an HTML paragraph element with text content as "IT IS DRAW":::10:::', () => {
    rockMockRandom = jest.spyOn(global.Math, 'random').mockReturnValue(0)
    startPlayingGame()
    userEvent.click(screen.getByTestId('rockButton'))
    expect(rockMockRandom).toHaveBeenCalled()
    expect(
      screen.getByText(/IT IS DRAW/i, {
        exact: false,
      }).tagName,
    ).toBe('P')
  })

  it('When the HTML button with data-testid attribute value as "rockButton" is clicked, and if the opponent choice is rock in the Game Playing View, then the Game Results View should be displayed, and the page should consist of an HTML paragraph element with the same score:::10:::', () => {
    rockMockRandom = jest.spyOn(global.Math, 'random').mockReturnValue(0)
    startPlayingGame()
    userEvent.click(screen.getByTestId('rockButton'))
    expect(rockMockRandom).toHaveBeenCalled()
    expect(screen.getByText(/0/i)).toBeInTheDocument()
    expect(screen.getByText(/0/i).tagName).toBe('P')
  })

  it('When the HTML button with data-testid attribute value as "rockButton" is clicked, and if the opponent choice is a scissor in the Game Playing View, then the Game Results View should be displayed, and the page should consist of an HTML paragraph element with text content as "YOU WON":::10:::', () => {
    scissorMockRandom = jest.spyOn(global.Math, 'random').mockReturnValue(0.4)
    startPlayingGame()
    userEvent.click(screen.getByTestId('rockButton'))
    expect(scissorMockRandom).toHaveBeenCalled()
    expect(
      screen.getByText(/YOU WON/i, {
        exact: false,
      }).tagName,
    ).toBe('P')
  })

  it('When the HTML button with data-testid attribute value as "rockButton" is clicked, and if the opponent choice is a scissor in the Game Playing View, then the Game Results View should be displayed, and the page should consist of an HTML image element with alt attribute value as "scissor":::5:::', () => {
    rockMockRandom = jest.spyOn(global.Math, 'random').mockReturnValue(0.4)
    startPlayingGame()
    userEvent.click(screen.getByTestId('rockButton'))
    expect(rockMockRandom).toHaveBeenCalled()
    expect(
      screen.getByRole('img', {name: /scissor/i, exact: false}),
    ).toBeInTheDocument()
  })

  it('When the HTML button with data-testid attribute value as "rockButton" is clicked, and if the opponent choice is a scissor in the Game Playing View, then the Game Results View should be displayed, and the page should consist of an HTML paragraph element with the score incremented by one:::5:::', () => {
    scissorMockRandom = jest.spyOn(global.Math, 'random').mockReturnValue(0.4)
    startPlayingGame()
    userEvent.click(screen.getByTestId('rockButton'))
    expect(scissorMockRandom).toHaveBeenCalled()
    expect(screen.getByText(/1/i)).toBeInTheDocument()
    expect(screen.getByText(/1/i).tagName).toBe('P')
  })

  it('When the HTML button with data-testid attribute value as "rockButton" is clicked, and if the opponent choice is paper in the Game Playing View, then the Game Results View should be displayed, and the page should consist of an HTML paragraph element with text content as "YOU LOSE":::5:::', () => {
    scissorMockRandom = jest.spyOn(global.Math, 'random').mockReturnValue(0.7)
    startPlayingGame()
    userEvent.click(screen.getByTestId('rockButton'))
    expect(scissorMockRandom).toHaveBeenCalled()
    expect(
      screen.getByText(/YOU LOSE/i, {
        exact: false,
      }).tagName,
    ).toBe('P')
  })

  it('When the HTML button with data-testid attribute value as "rockButton" is clicked, and if the opponent choice is paper in the Game Playing View, then the Game Results View should be displayed, and the page should consist of an HTML image element with alt attribute value as "paper":::5:::', () => {
    rockMockRandom = jest.spyOn(global.Math, 'random').mockReturnValue(0.7)
    startPlayingGame()
    userEvent.click(screen.getByTestId('rockButton'))
    expect(rockMockRandom).toHaveBeenCalled()
    expect(
      screen.getByRole('img', {name: /paper/i, exact: false}),
    ).toBeInTheDocument()
  })

  it('When the HTML button with data-testid attribute value as "rockButton" is clicked, and if the opponent choice is paper in the Game Playing View, then the Game Results View should be displayed, and the page should consist of an HTML paragraph element with the score decremented by one:::5:::', () => {
    scissorMockRandom = jest.spyOn(global.Math, 'random').mockReturnValue(0.7)
    startPlayingGame()
    userEvent.click(screen.getByTestId('rockButton'))
    expect(scissorMockRandom).toHaveBeenCalled()
    expect(screen.getByText(/-1/i)).toBeInTheDocument()
    expect(screen.getByText(/-1/i).tagName).toBe('P')
  })

  it('When the HTML button with data-testid attribute value as "paperButton" is clicked, and if the opponent choice is rock in the Game Playing View, then the Game Results View should be displayed, and the page should consist of an HTML paragraph element with text content as "YOU WON":::10:::', () => {
    rockMockRandom = jest.spyOn(global.Math, 'random').mockReturnValue(0)
    startPlayingGame()
    userEvent.click(screen.getByTestId('paperButton'))
    expect(rockMockRandom).toHaveBeenCalled()
    expect(
      screen.getByText(/YOU WON/i, {
        exact: false,
      }).tagName,
    ).toBe('P')
  })

  it('When the HTML button with data-testid attribute value as "paperButton" is clicked, and if the opponent choice is rock in the Game Playing View, then the Game Results View should be displayed, and the page should consist of an HTML image element with alt attribute value as "rock":::10:::', () => {
    rockMockRandom = jest.spyOn(global.Math, 'random').mockReturnValue(0)
    startPlayingGame()
    userEvent.click(screen.getByTestId('paperButton'))
    expect(rockMockRandom).toHaveBeenCalled()
    expect(
      screen.getByRole('img', {name: /rock/i, exact: false}),
    ).toBeInTheDocument()
  })

  it('When the HTML button with data-testid attribute value as "paperButton" is clicked, and if the opponent choice is rock in the Game Playing View, then the Game Results View should be displayed, and the page should consist of an HTML paragraph element with the score incremented by one:::5:::', () => {
    rockMockRandom = jest.spyOn(global.Math, 'random').mockReturnValue(0)
    startPlayingGame()
    userEvent.click(screen.getByTestId('paperButton'))
    expect(rockMockRandom).toHaveBeenCalled()
    expect(screen.getByText(/1/i)).toBeInTheDocument()
    expect(screen.getByText(/1/i).tagName).toBe('P')
  })

  it('When the HTML button with data-testid attribute value as "paperButton" is clicked, and if the opponent choice is a scissor in the Game Playing View, then the Game Results View should be displayed, and the page should consist of an HTML paragraph element with text content as "YOU LOSE":::5:::', () => {
    scissorMockRandom = jest.spyOn(global.Math, 'random').mockReturnValue(0.4)
    startPlayingGame()
    userEvent.click(screen.getByTestId('paperButton'))
    expect(scissorMockRandom).toHaveBeenCalled()
    expect(
      screen.getByText(/YOU LOSE/i, {
        exact: false,
      }).tagName,
    ).toBe('P')
  })

  it('When the HTML button with data-testid attribute value as "paperButton" is clicked, and if the opponent choice is a scissor in the Game Playing View, then the Game Results View should be displayed, and the page should consist of an HTML image element with alt attribute value as "scissor":::5:::', () => {
    rockMockRandom = jest.spyOn(global.Math, 'random').mockReturnValue(0.4)
    startPlayingGame()
    userEvent.click(screen.getByTestId('paperButton'))
    expect(rockMockRandom).toHaveBeenCalled()
    expect(
      screen.getByRole('img', {name: /scissor/i, exact: false}),
    ).toBeInTheDocument()
  })

  it('When the HTML button with data-testid attribute value as "paperButton" is clicked, and if the opponent choice is a scissor in the Game Playing View, then the Game Results View should be displayed, and the page should consist of an HTML paragraph element with the score decremented by one:::5:::', () => {
    scissorMockRandom = jest.spyOn(global.Math, 'random').mockReturnValue(0.4)
    startPlayingGame()
    userEvent.click(screen.getByTestId('paperButton'))
    expect(scissorMockRandom).toHaveBeenCalled()
    expect(screen.getByText(/-1/i)).toBeInTheDocument()
    expect(screen.getByText(/-1/i).tagName).toBe('P')
  })

  it('When the HTML button with data-testid attribute value as "paperButton" is clicked, and if the opponent choice is paper in the Game Playing View, then the Game Results View should be displayed, and the page should consist of an HTML paragraph element with text content as "IT IS DRAW":::5:::', () => {
    paperMockRandom = jest.spyOn(global.Math, 'random').mockReturnValue(0.7)
    startPlayingGame()
    userEvent.click(screen.getByTestId('paperButton'))
    expect(paperMockRandom).toHaveBeenCalled()
    expect(
      screen.getByText(/IT IS DRAW/i, {
        exact: false,
      }).tagName,
    ).toBe('P')
  })

  it('When the HTML button with data-testid attribute value as "paperButton" is clicked, and if the opponent choice is paper in the Game Playing View, then the Game Results View should be displayed, and the page should consist of an HTML image element with alt attribute value as "paper":::5:::', () => {
    rockMockRandom = jest.spyOn(global.Math, 'random').mockReturnValue(0.7)
    startPlayingGame()
    userEvent.click(screen.getByTestId('paperButton'))
    expect(rockMockRandom).toHaveBeenCalled()
    expect(
      screen.getAllByRole('img', {name: /paper/i, exact: false}).length,
    ).toBeGreaterThanOrEqual(2)
  })

  it('When the HTML button with data-testid attribute value as "paperButton" is clicked, and if the opponent choice is paper in the Game Playing View, then the Game Results View should be displayed, and the page should consist of an HTML paragraph element with the same score:::5:::', () => {
    paperMockRandom = jest.spyOn(global.Math, 'random').mockReturnValue(0.7)
    startPlayingGame()
    userEvent.click(screen.getByTestId('paperButton'))
    expect(paperMockRandom).toHaveBeenCalled()
    expect(screen.getByText(/0/i)).toBeInTheDocument()
    expect(screen.getByText(/0/i).tagName).toBe('P')
  })

  it('When the HTML button with data-testid attribute value as "scissorButton" is clicked, and if the opponent choice is rock in the Game Playing View, then the Game Results View should be displayed, and the page should consist of an HTML paragraph element with text content as "YOU LOSE":::10:::', () => {
    rockMockRandom = jest.spyOn(global.Math, 'random').mockReturnValue(0)
    startPlayingGame()
    userEvent.click(screen.getByTestId('scissorButton'))
    expect(rockMockRandom).toHaveBeenCalled()
    expect(
      screen.getByText(/YOU LOSE/i, {
        exact: false,
      }).tagName,
    ).toBe('P')
  })

  it('When the HTML button with data-testid attribute value as "scissorButton" is clicked, and if the opponent choice is rock in the Game Playing View, then the Game Results View should be displayed, and the page should consist of an HTML image element with alt attribute value as "rock":::10:::', () => {
    rockMockRandom = jest.spyOn(global.Math, 'random').mockReturnValue(0)
    startPlayingGame()
    userEvent.click(screen.getByTestId('paperButton'))
    expect(rockMockRandom).toHaveBeenCalled()
    expect(screen.getByRole('img', {name: /rock/i, exact: false}).src).toBe(
      choicesList[0].imageUrl,
    )
  })

  it('When the HTML button with data-testid attribute value as "scissorButton" is clicked, and if the opponent choice is rock in the Game Playing View, then the Game Results View should be displayed, and the page should consist of an HTML paragraph element with the score decremented by one:::5:::', () => {
    rockMockRandom = jest.spyOn(global.Math, 'random').mockReturnValue(0)
    startPlayingGame()
    userEvent.click(screen.getByTestId('scissorButton'))
    expect(rockMockRandom).toHaveBeenCalled()
    expect(screen.getByText(/-1/i)).toBeInTheDocument()
    expect(screen.getByText(/-1/i).tagName).toBe('P')
  })

  it('When the HTML button with data-testid attribute value as "scissorButton" is clicked, and if the opponent choice is a scissor in the Game Playing View, then the Game Results View should be displayed, and the page should consist of an HTML paragraph element with text content as "IT IS DRAW":::5:::', () => {
    scissorMockRandom = jest.spyOn(global.Math, 'random').mockReturnValue(0.4)
    startPlayingGame()
    userEvent.click(screen.getByTestId('scissorButton'))
    expect(scissorMockRandom).toHaveBeenCalled()
    expect(
      screen.getByText(/IT IS DRAW/i, {
        exact: false,
      }).tagName,
    ).toBe('P')
  })

  it('When the HTML button with data-testid attribute value as "scissorButton" is clicked, and if the opponent choice is a scissor in the Game Playing View, then the Game Results View should be displayed, and the page should consist of an HTML image element with alt attribute value as "scissor":::5:::', () => {
    rockMockRandom = jest.spyOn(global.Math, 'random').mockReturnValue(0.4)
    startPlayingGame()
    userEvent.click(screen.getByTestId('paperButton'))
    expect(rockMockRandom).toHaveBeenCalled()
    expect(
      screen.getByRole('img', {name: /scissor/i, exact: false}),
    ).toBeInTheDocument()
  })

  it('When the HTML button with data-testid attribute value as "scissorButton" is clicked, and if the opponent choice is a scissor in the Game Playing View, then the Game Results View should be displayed, and the page should consist of an HTML paragraph element with the same score:::5:::', () => {
    scissorMockRandom = jest.spyOn(global.Math, 'random').mockReturnValue(0.4)
    startPlayingGame()
    userEvent.click(screen.getByTestId('scissorButton'))
    expect(scissorMockRandom).toHaveBeenCalled()
    expect(screen.getByText(/0/i)).toBeInTheDocument()
    expect(screen.getByText(/0/i).tagName).toBe('P')
  })

  it('When the HTML button with data-testid "scissorButton" is clicked, and if the opponent choice is paper in the Game Playing View, then the Game Results View should be displayed, and the page should consist of an HTML paragraph element with text content as "YOU WON":::5:::', () => {
    paperMockRandom = jest.spyOn(global.Math, 'random').mockReturnValue(0.7)
    startPlayingGame()
    userEvent.click(screen.getByTestId('scissorButton'))
    expect(paperMockRandom).toHaveBeenCalled()
    expect(
      screen.getByText(/YOU WON/i, {
        exact: false,
      }).tagName,
    ).toBe('P')
  })

  it('When the HTML button with data-testid attribute value as "scissorButton" is clicked, and if the opponent choice is paper in the Game Playing View, then the Game Results View should be displayed, and the page should consist of an HTML image element with alt attribute value as "paper":::5:::', () => {
    rockMockRandom = jest.spyOn(global.Math, 'random').mockReturnValue(0.7)
    startPlayingGame()
    userEvent.click(screen.getByTestId('scissorButton'))
    expect(rockMockRandom).toHaveBeenCalled()
    expect(
      screen.getByRole('img', {name: /paper/i, exact: false}),
    ).toBeInTheDocument()
  })

  it('When the HTML button with data-testid attribute value as "scissorButton" is clicked, and if the opponent choice is paper in the Game Playing View, then the Game Results View should be displayed, and the page should consist of an HTML paragraph element with the score incremented by one:::5:::', () => {
    paperMockRandom = jest.spyOn(global.Math, 'random').mockReturnValue(0.7)
    startPlayingGame()
    userEvent.click(screen.getByTestId('scissorButton'))
    expect(paperMockRandom).toHaveBeenCalled()
    expect(screen.getByText(/1/i)).toBeInTheDocument()
    expect(screen.getByText(/1/i).tagName).toBe('P')
  })

  it('If the game is in the won state then the Game Results View should consist of an HTML image element with alt attribute value as "won emoji":::5:::', () => {
    rockMockRandom = jest.spyOn(global.Math, 'random').mockReturnValue(0)
    startPlayingGame()
    userEvent.click(screen.getByTestId('paperButton'))
    expect(rockMockRandom).toHaveBeenCalled()
    expect(
      screen.getByText(/YOU WON/i, {
        exact: false,
      }).tagName,
    ).toBe('P')
    expect(
      screen.getByRole('img', {name: /won emoji/i, exact: false}),
    ).toBeInTheDocument()
  })

  it('If the game is in the won state then the Game Results View should consist of an HTML image element with alt attribute value as "Smiling face with star eyes":::5:::', () => {
    rockMockRandom = jest.spyOn(global.Math, 'random').mockReturnValue(0)
    startPlayingGame()
    userEvent.click(screen.getByTestId('paperButton'))
    expect(rockMockRandom).toHaveBeenCalled()
    expect(
      screen.getByText(/YOU WON/i, {
        exact: false,
      }).tagName,
    ).toBe('P')
    expect(
      screen.getByRole('img', {
        name: /Smiling face with star eyes/i,
        exact: false,
      }),
    ).toBeInTheDocument()
  })

  it('If the game is in the draw state then the Game Results View should consist of an HTML image element with alt attribute value as "draw emoji":::5:::', () => {
    rockMockRandom = jest.spyOn(global.Math, 'random').mockReturnValue(0.7)
    startPlayingGame()
    userEvent.click(screen.getByTestId('paperButton'))
    expect(rockMockRandom).toHaveBeenCalled()
    expect(
      screen.getByText(/IT IS DRAW/i, {
        exact: false,
      }).tagName,
    ).toBe('P')
    expect(
      screen.getByRole('img', {name: /draw emoji/i, exact: false}),
    ).toBeInTheDocument()
  })

  it('If the game is in the draw state then the Game Results View should consist of an HTML image element with alt attribute value as "Face without mouth":::5:::', () => {
    rockMockRandom = jest.spyOn(global.Math, 'random').mockReturnValue(0.7)
    startPlayingGame()
    userEvent.click(screen.getByTestId('paperButton'))
    expect(rockMockRandom).toHaveBeenCalled()
    expect(
      screen.getByText(/IT IS DRAW/i, {
        exact: false,
      }).tagName,
    ).toBe('P')
    expect(
      screen.getByRole('img', {
        name: /Face without mouth/i,
        exact: false,
      }),
    ).toBeInTheDocument()
  })

  it('If the game is in the lose state then the Game Results View should consist of an HTML image element with alt attribute value as "lose emoji":::5:::', () => {
    scissorMockRandom = jest.spyOn(global.Math, 'random').mockReturnValue(0.7)
    startPlayingGame()
    userEvent.click(screen.getByTestId('rockButton'))
    expect(scissorMockRandom).toHaveBeenCalled()
    expect(
      screen.getByText(/YOU LOSE/i, {
        exact: false,
      }).tagName,
    ).toBe('P')
    expect(
      screen.getByRole('img', {name: /lose emoji/i, exact: false}),
    ).toBeInTheDocument()
  })

  it('If the game is in the lose state then the Game Results View should consist of an HTML image element with alt attribute value as "Face without mouth":::5:::', () => {
    scissorMockRandom = jest.spyOn(global.Math, 'random').mockReturnValue(0.7)
    startPlayingGame()
    userEvent.click(screen.getByTestId('rockButton'))
    expect(scissorMockRandom).toHaveBeenCalled()
    expect(
      screen.getByText(/YOU LOSE/i, {
        exact: false,
      }).tagName,
    ).toBe('P')
    expect(
      screen.getByRole('img', {
        name: /Frowning face/i,
        exact: false,
      }),
    ).toBeInTheDocument()
  })
})

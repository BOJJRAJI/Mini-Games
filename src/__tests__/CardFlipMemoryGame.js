import {render, screen} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {mount} from 'enzyme'
import {BiArrowBack} from 'react-icons/bi'
import {CgClose} from 'react-icons/cg'

import {BrowserRouter} from 'react-router-dom'

import App from '../App'

const cards = [
  {
    name: 'tiger',
    image:
      'https://new-assets.ccbp.in/frontend/content/react-js/card-flip-memory/card-flip-memory-game-tiger-img.png',
  },
  {
    name: 'lion',
    image:
      'https://new-assets.ccbp.in/frontend/content/react-js/card-flip-memory/card-flip-memory-game-lion-img.png',
  },
  {
    name: 'rat',
    image:
      'https://new-assets.ccbp.in/frontend/content/react-js/card-flip-memory/card-flip-memory-game-rat-img.png',
  },
  {
    name: 'hen',
    image:
      'https://new-assets.ccbp.in/frontend/content/react-js/card-flip-memory/card-flip-memory-game-hen-img.png',
  },
  {
    name: 'elephant',
    image:
      'https://new-assets.ccbp.in/frontend/content/react-js/card-flip-memory/card-flip-memory-game-elephant-img.png',
  },
  {
    name: 'buffalo',
    image:
      'https://new-assets.ccbp.in/frontend/content/react-js/card-flip-memory/card-flip-memory-game-buffalo-img.png',
  },
  {
    name: 'goat',
    image:
      'https://new-assets.ccbp.in/frontend/content/react-js/card-flip-memory/card-flip-memory-game-goat-img.png',
  },
  {
    name: 'zebra',
    image:
      'https://new-assets.ccbp.in/frontend/content/react-js/card-flip-memory/card-flip-memory-game-zebra-img.png',
  },
  {
    name: 'duck',
    image:
      'https://new-assets.ccbp.in/frontend/content/react-js/card-flip-memory/card-flip-memory-game-duck-img.png',
  },
  {
    name: 'pigeon',
    image:
      'https://new-assets.ccbp.in/frontend/content/react-js/card-flip-memory/card-flip-memory-game-pigeon-img.png',
  },
]

const cardFlipMemoryGameRoutePath = '/card-flip-memory-game'

const renderWithBrowserRouter = (
  ui = <App />,
  {route = cardFlipMemoryGameRoutePath} = {},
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

const wonTheGame = () => {
  cards.forEach((card, index) => {
    userEvent.click(screen.getAllByTestId(cards[index].name)[0])
    userEvent.click(screen.getAllByTestId(cards[index].name)[1])
  })
}

const loseTheGame = () => {
  jest.useFakeTimers()
  startPlayingGame()
  jest.runTimersToTime(120000)
  //   jest.restoreAllMocks()
}

describe('Card-Flip Memory Game tests', () => {
  it('Game Playing View should consist of at least two HTML list items, and the cards list should be rendered using a unique key as a prop for each card item respectively:::5:::', () => {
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

  it('Game Rules View should consist of an HTML image element with alt attribute value as "card flip memory game":::5:::', () => {
    renderWithBrowserRouter(<App />)
    expect(
      screen.getByRole('img', {
        name: /card flip memory game/i,
        exact: false,
      }),
    ).toBeInTheDocument()
  })

  it('Game Rules View should consist of an HTML button element with text content as "Back":::5:::', () => {
    renderWithBrowserRouter(<App />)
    expect(screen.getByRole('button', {name: /Back/i, exact: false}))
  })

  it('Game Rules View should consist of a "BiArrowBack" icon imported from the "react-icons/bi" package:::5:::', () => {
    window.history.pushState({}, 'Test page', cardFlipMemoryGameRoutePath)
    const wrapper = mount(
      <BrowserRouter>
        <App />
      </BrowserRouter>,
    )
    expect(wrapper.find(BiArrowBack)).toHaveLength(1)
  })

  it('When the "Back" button is clicked in the Game Rules View, then the page should be navigated to Home Route:::5:::', () => {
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

  it('Game Rules View should consist of at least seven HTML list items with the rules of the game given:::5:::', () => {
    renderWithBrowserRouter(<App />)
    expect(screen.getAllByRole('listitem')[0].textContent).toMatch(
      new RegExp(/^When the game is started, the users should/i),
    )
    expect(screen.getAllByRole('listitem')[1].textContent).toMatch(
      new RegExp(/^When a user starts the game, the user should be/i),
    )
    expect(screen.getAllByRole('listitem')[2].textContent).toMatch(
      new RegExp(/^The Timer starts from 2 Minutes./i),
    )
    expect(screen.getAllByRole('listitem')[3].textContent).toMatch(
      new RegExp(/^If the two cards have the same image/i),
    )
    expect(screen.getAllByRole('listitem')[4].textContent).toMatch(
      new RegExp(/^Users should be able to compare only/i),
    )
    expect(screen.getAllByRole('listitem')[5].textContent).toMatch(
      new RegExp(/^When the user is not able to find all the/i),
    )
    expect(screen.getAllByRole('listitem')[6].textContent).toMatch(
      new RegExp(/^If the user finds all the matching cards/i),
    )
  })

  it('Game Rules View should consist of an HTML button element with text content as "Start playing":::5:::', () => {
    renderWithBrowserRouter(<App />)
    expect(screen.getByRole('button', {name: /Start playing/i, exact: false}))
  })

  it('When the "Start playing" button is clicked in the Game Rules View, then the Game Playing View should be displayed, and the page should consist of an HTML main heading element with text content as "Card-Flip Memory Game":::10:::', () => {
    startPlayingGame()
    expect(
      screen.getByRole('heading', {
        name: /Card-Flip Memory Game/i,
        exact: false,
      }),
    ).toBeInTheDocument()
  })

  it('Game Playing View should consist of an HTML button element with text content as "Rules":::5:::', () => {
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

  it('When the "Rules" button is clicked in the Game Playing View, then the page should consist of the "Close" button with testid attribute value as "close" in the modal from "react-modal":::5:::', () => {
    startPlayingGame()
    userEvent.click(screen.getByRole('button', {name: /Rules/i, exact: false}))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByTestId('close')).toBeInTheDocument()
    expect(screen.getByTestId('close').tagName).toBe('BUTTON')
  })

  it('When the "Rules" button is clicked in the Game Playing View, then the page should consist of an "CgClose" icon imported from the "react-icons/cg" package:::5:::', () => {
    window.history.pushState({}, 'Test page', cardFlipMemoryGameRoutePath)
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

  it('When the "Close" button with testid attribute value as "close" is clicked in the rules modal of the Game Playing View, then the HTML heading element with text content as "Rules" should not be visible to the user:::5:::', () => {
    startPlayingGame()
    userEvent.click(screen.getByRole('button', {name: /Rules/i, exact: false}))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {name: /Rules/i, exact: false}),
    ).toBeInTheDocument()
    expect(screen.getByTestId('close').tagName).toBe('BUTTON')
    userEvent.click(screen.getByTestId('close'))
    expect(
      screen.queryByRole('heading', {name: /Rules/i, exact: false}),
    ).not.toBeInTheDocument()
  })

  it('When the "Rules" button is clicked in the Game Playing View, then the page should consist of at least two HTML unordered list elements to display the list of rules given and the cards list:::5:::', () => {
    startPlayingGame()
    userEvent.click(screen.getByRole('button', {name: /Rules/i, exact: false}))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getAllByRole('list').length).toBeGreaterThanOrEqual(2)
    expect(screen.getAllByRole('list')[0].tagName).toBe('UL')
  })

  it('When the "Rules" button is clicked in the Game Playing View, then the page should consist of at least twenty seven HTML list items to display the cards and rules in the modal from "react-modal":::5:::', () => {
    startPlayingGame()
    userEvent.click(screen.getByRole('button', {name: /Rules/i, exact: false}))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getAllByRole('listitem').length).toBeGreaterThanOrEqual(27)
  })

  it('When the "Rules" button is clicked in the Game Playing View, then the page should consist of at least seven HTML list items with the text content of rules in the modal from "react-modal":::5:::', () => {
    startPlayingGame()
    userEvent.click(screen.getByRole('button', {name: /Rules/i, exact: false}))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')[20].textContent).toMatch(
      new RegExp(/^When the game is started, the users should/i),
    )
    expect(screen.getAllByRole('listitem')[21].textContent).toMatch(
      new RegExp(/^When a user starts the game, the user should be/i),
    )
    expect(screen.getAllByRole('listitem')[22].textContent).toMatch(
      new RegExp(/^The Timer starts from 2 Minutes./i),
    )
    expect(screen.getAllByRole('listitem')[23].textContent).toMatch(
      new RegExp(/^If the two cards have the same image/i),
    )
    expect(screen.getAllByRole('listitem')[24].textContent).toMatch(
      new RegExp(/^Users should be able to compare only/i),
    )
    expect(screen.getAllByRole('listitem')[25].textContent).toMatch(
      new RegExp(/^When the user is not able to find all the/i),
    )
    expect(screen.getAllByRole('listitem')[26].textContent).toMatch(
      new RegExp(/^If the user finds all the matching cards/i),
    )
  })

  it('Game Playing View should initially consist of an HTML paragraph element with text content as "Card flip count - 0" initially:::5:::', () => {
    startPlayingGame()
    expect(
      screen.getByText(/^Card flip count - 0/i, {exact: false}).tagName,
    ).toBe('P')
    expect(
      screen.getByText(/^Card flip count - 0/i, {exact: false}),
    ).toBeInTheDocument()
  })

  it('Game Playing View should initially consist of an HTML paragraph element to display the timer left with text content as "02:00":::5:::', () => {
    startPlayingGame()
    const paragraphEl = screen.getByText(/02:00/i, {
      exact: false,
    })
    expect(paragraphEl).toBeInTheDocument()
    expect(paragraphEl.tagName).toBe('P')
  })

  it('When the "Start playing" button is clicked in the Game Rules View, then the timer should start running backwards:::5:::', () => {
    jest.useFakeTimers()
    startPlayingGame()
    expect(
      screen.getByText(/02:00/i, {
        exact: false,
      }),
    ).toBeInTheDocument()
    jest.runTimersToTime(1000)
    expect(
      screen.getByText(/01:59/i, {
        exact: false,
      }),
    ).toBeInTheDocument()
    jest.restoreAllMocks()
  })

  it('Game Playing View should initially consist of an HTML paragraph element with text content as "Score - 0":::5:::', () => {
    startPlayingGame()
    expect(screen.getByText(/^Score - 0/i, {exact: false}).tagName).toBe('P')
    expect(screen.getByText(/^Score - 0/i, {exact: false})).toBeInTheDocument()
  })

  it('Game Playing View should consist of twenty HTML button elements with testid attribute values "cardsData" given:::5:::', () => {
    startPlayingGame()
    expect(screen.getAllByTestId(cards[0].name)[0].tagName).toBe('BUTTON')

    expect(screen.getAllByTestId(cards[0].name).length).toBeGreaterThanOrEqual(
      2,
    )
    expect(screen.getAllByTestId(cards[1].name).length).toBeGreaterThanOrEqual(
      2,
    )
    expect(screen.getAllByTestId(cards[2].name).length).toBeGreaterThanOrEqual(
      2,
    )
    expect(screen.getAllByTestId(cards[3].name).length).toBeGreaterThanOrEqual(
      2,
    )
    expect(screen.getAllByTestId(cards[4].name).length).toBeGreaterThanOrEqual(
      2,
    )
    expect(screen.getAllByTestId(cards[5].name).length).toBeGreaterThanOrEqual(
      2,
    )
    expect(screen.getAllByTestId(cards[6].name).length).toBeGreaterThanOrEqual(
      2,
    )
    expect(screen.getAllByTestId(cards[7].name).length).toBeGreaterThanOrEqual(
      2,
    )
    expect(screen.getAllByTestId(cards[8].name).length).toBeGreaterThanOrEqual(
      2,
    )
    expect(screen.getAllByTestId(cards[9].name).length).toBeGreaterThanOrEqual(
      2,
    )
  })

  it('When a button with testid attribute value as "tiger" is clicked in the Game Playing View, then the card should be flipped face-up and the page should consist of an HTML image element with alt attribute value as "tiger":::10:::', () => {
    startPlayingGame()
    userEvent.click(screen.getAllByTestId(cards[0].name)[0])

    expect(
      screen.getByRole('img', {
        name: new RegExp(`${cards[0].name}`),
        exact: false,
      }),
    ).toBeInTheDocument()
  })

  it('When only one button is clicked in the Game Playing View, then the card should be flipped face-up and flipped face-up card should not be flipped face-down after two seconds:::5:::', () => {
    jest.useFakeTimers()
    startPlayingGame()
    userEvent.click(screen.getAllByTestId(cards[6].name)[0])
    expect(
      screen.getByRole('img', {
        name: new RegExp(`${cards[6].name}`),
        exact: false,
      }),
    ).toBeInTheDocument()
    jest.runTimersToTime(2000)
    expect(
      screen.getByRole('img', {
        name: new RegExp(`${cards[6].name}`),
        exact: false,
      }),
    ).toBeInTheDocument()
    jest.restoreAllMocks()
  })

  it('When the same button is clicked twice in the Game Playing View, then the card should be flipped face-up and the Card flipped count should not be increased:::10:::', () => {
    startPlayingGame()
    userEvent.click(screen.getAllByTestId(cards[4].name)[0])
    expect(
      screen.getByText(/^Card flip count - 0/i, {exact: false}),
    ).toBeInTheDocument()
    userEvent.click(screen.getAllByTestId(cards[4].name)[0])
    expect(
      screen.getByText(/^Card flip count - 0/i, {exact: false}),
    ).toBeInTheDocument()
  })
  it('When the two buttons with different testid attribute values are clicked in the Game Playing View, then the two cards should be flipped face-up and the Card flipped count should be incremented by one:::10:::', () => {
    startPlayingGame()
    userEvent.click(screen.getAllByTestId(cards[0].name)[0])
    expect(
      screen.getByText(/^Card flip count - 0/i, {exact: false}),
    ).toBeInTheDocument()
    userEvent.click(screen.getAllByTestId(cards[1].name)[0])
    expect(
      screen.getByText(/^Card flip count - 1/i, {exact: false}),
    ).toBeInTheDocument()
  })
  it('When the two buttons with same testid attribute values are clicked in the Game Playing View, then the two cards should be flipped face-up and the Card flipped count should be incremented by one:::10:::', () => {
    startPlayingGame()
    userEvent.click(screen.getAllByTestId(cards[0].name)[0])
    expect(
      screen.getByText(/^Card flip count - 0/i, {exact: false}),
    ).toBeInTheDocument()
    userEvent.click(screen.getAllByTestId(cards[0].name)[1])
    expect(
      screen.getByText(/^Card flip count - 1/i, {exact: false}),
    ).toBeInTheDocument()
  })
  it('When the two buttons with different testid attribute values are clicked in the Game Playing View, then the two cards should be flipped face-up, and Score should not be increased:::5:::', () => {
    startPlayingGame()
    expect(screen.getByText(/^Score - 0/i, {exact: false})).toBeInTheDocument()
    userEvent.click(screen.getAllByTestId(cards[5].name)[0])
    userEvent.click(screen.getAllByTestId(cards[6].name)[0])
    expect(
      screen.getByRole('img', {
        name: new RegExp(`${cards[5].name}`),
        exact: false,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('img', {
        name: new RegExp(`${cards[6].name}`),
        exact: false,
      }),
    ).toBeInTheDocument()
    expect(screen.getByText(/^Score - 0/i, {exact: false})).toBeInTheDocument()
  })
  it('When the two buttons with different testid attribute values are clicked in the Game Playing View, then the two cards should be flipped face-up, and the two flipped face-up cards should be flipped face-down after two seconds:::10:::', () => {
    jest.useFakeTimers()
    startPlayingGame()
    userEvent.click(screen.getAllByTestId(cards[5].name)[0])
    userEvent.click(screen.getAllByTestId(cards[6].name)[0])
    expect(
      screen.getByRole('img', {
        name: new RegExp(`${cards[5].name}`),
        exact: false,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('img', {
        name: new RegExp(`${cards[6].name}`),
        exact: false,
      }),
    ).toBeInTheDocument()
    jest.runTimersToTime(2000)
    expect(
      screen.queryByRole('img', {
        name: new RegExp(`${cards[5].name}`),
        exact: false,
      }),
    ).not.toBeInTheDocument()
    expect(
      screen.queryByRole('img', {
        name: new RegExp(`${cards[6].name}`),
        exact: false,
      }),
    ).not.toBeInTheDocument()
    jest.restoreAllMocks()
  })
  it('When the two buttons with the same testid attribute values are clicked in the Game Playing View, then the two cards should be flipped face-up, and Score should be incremented by one:::5:::', () => {
    startPlayingGame()
    expect(screen.getByText(/^Score - 0/i, {exact: false})).toBeInTheDocument()
    userEvent.click(screen.getAllByTestId(cards[6].name)[0])
    userEvent.click(screen.getAllByTestId(cards[6].name)[1])
    expect(
      screen.getAllByRole('img', {
        name: new RegExp(`${cards[6].name}`),
        exact: false,
      }).length,
    ).toBeGreaterThanOrEqual(2)
    expect(screen.getByText(/^Score - 1/i, {exact: false})).toBeInTheDocument()
  })
  it('When the two buttons with the same testid attribute values are clicked in the Game Playing View, then the two cards should be flipped face-up, and the two flipped face-up cards should not be flipped face-down after two seconds:::5:::', () => {
    jest.useFakeTimers()
    startPlayingGame()
    userEvent.click(screen.getAllByTestId(cards[6].name)[0])
    userEvent.click(screen.getAllByTestId(cards[6].name)[1])
    expect(
      screen.getAllByRole('img', {
        name: new RegExp(`${cards[6].name}`),
        exact: false,
      }).length,
    ).toBeGreaterThanOrEqual(2)
    jest.runTimersToTime(2000)
    expect(
      screen.getAllByRole('img', {
        name: new RegExp(`${cards[6].name}`),
        exact: false,
      }).length,
    ).toBeGreaterThanOrEqual(2)
    jest.restoreAllMocks()
  })
  it('When all the matching cards are flipped face-up by clicking the buttons with the same testid attribute value, then the won state Game Results View should be displayed and the page should consist of an HTML image element with alt attribute value as "grinning face with big eyes":::10:::', () => {
    startPlayingGame()
    wonTheGame()
    expect(
      screen.getByRole('img', {
        name: /grinning face with big eyes/i,
        exact: false,
      }),
    ).toBeInTheDocument()
  })
  it('If the game is in the won state then the Game Results View should consist of an HTML heading element with text content as "Congratulations!":::5:::', () => {
    startPlayingGame()
    wonTheGame()
    expect(
      screen.getByRole('heading', {
        name: /Congratulations!/i,
        exact: false,
      }),
    ).toBeInTheDocument()
  })
  it('If the game is completed with the "11" card flips in the Game Playing View, then the Game Results View should consist of an HTML paragraph element with the text content as "No.of Flips - 11":::5:::', () => {
    jest.useFakeTimers()
    startPlayingGame()
    userEvent.click(screen.getAllByTestId(cards[0].name)[0])
    userEvent.click(screen.getAllByTestId(cards[1].name)[0])
    jest.runTimersToTime(2000)
    wonTheGame()
    expect(screen.getByText(/No.of Flips - 11/i)).toBeInTheDocument()
    jest.restoreAllMocks()
  })
  it('Game Results View should consist of an HTML button element with text content as "Play Again":::5:::', () => {
    startPlayingGame()
    wonTheGame()
    expect(
      screen.getByRole('button', {
        name: /Play Again/i,
        exact: false,
      }),
    ).toBeInTheDocument()
  })

  it('If the game is in the won state then the Game Results View should consist of an HTML main heading element with text content as "You have reached the score in time":::5:::', () => {
    startPlayingGame()
    wonTheGame()
    expect(
      screen.getByRole('heading', {
        name: /You have reached the score in time./i,
        exact: false,
      }),
    ).toBeInTheDocument()
  })
  it('If unable to find all the matching cards in the given time, then the lose state Game Results View should be displayed and the page should consist of an HTML image element with alt attribute value as "neutral face":::10:::', () => {
    jest.useFakeTimers()
    startPlayingGame()
    jest.runTimersToTime(120000)
    expect(
      screen.getByRole('img', {
        name: /neutral face/i,
        exact: false,
      }),
    ).toBeInTheDocument()
    jest.restoreAllMocks()
  })
  it('If the game is in the lose state then the Game Results View should consist of an HTML heading element with text content as "Better luck next time!":::5:::', () => {
    startPlayingGame()
    loseTheGame()
    expect(
      screen.getByRole('heading', {
        name: /Better luck next time!/i,
        exact: false,
      }),
    ).toBeInTheDocument()
  })
  it('If the game is in the lose state then the Game Results View should consist of an HTML main heading element with text content as "You have not reached the score in time.":::5:::', () => {
    startPlayingGame()
    loseTheGame()
    expect(
      screen.getByRole('heading', {
        name: /You have not reached the score in time./i,
        exact: false,
      }),
    ).toBeInTheDocument()
  })
})

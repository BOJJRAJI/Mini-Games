import {render, screen} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {BrowserRouter} from 'react-router-dom'
import {mount} from 'enzyme'
import {BiArrowBack} from 'react-icons/bi'
import {CgClose} from 'react-icons/cg'

import App from '../App'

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

const originalRandom = Math.random
const originalConsoleError = console.error

const wonTheGame = () => {
  userEvent.click(screen.getByRole('img', {name: emojisList[0].emojiName}))
  userEvent.click(screen.getByRole('img', {name: emojisList[1].emojiName}))
  userEvent.click(screen.getByRole('img', {name: emojisList[2].emojiName}))
  userEvent.click(screen.getByRole('img', {name: emojisList[3].emojiName}))
  userEvent.click(screen.getByRole('img', {name: emojisList[4].emojiName}))
  userEvent.click(screen.getByRole('img', {name: emojisList[5].emojiName}))
  userEvent.click(screen.getByRole('img', {name: emojisList[6].emojiName}))
  userEvent.click(screen.getByRole('img', {name: emojisList[7].emojiName}))
  userEvent.click(screen.getByRole('img', {name: emojisList[8].emojiName}))
  userEvent.click(screen.getByRole('img', {name: emojisList[9].emojiName}))
  userEvent.click(screen.getByRole('img', {name: emojisList[10].emojiName}))
  userEvent.click(screen.getByRole('img', {name: emojisList[11].emojiName}))
}

const loseTheGame = () => {
  userEvent.click(screen.getByRole('img', {name: emojisList[0].emojiName}))
  userEvent.click(screen.getByRole('img', {name: emojisList[1].emojiName}))
  userEvent.click(screen.getByRole('img', {name: emojisList[2].emojiName}))
  userEvent.click(screen.getByRole('img', {name: emojisList[3].emojiName}))
  userEvent.click(screen.getByRole('img', {name: emojisList[4].emojiName}))
  userEvent.click(screen.getByRole('img', {name: emojisList[5].emojiName}))
  userEvent.click(screen.getByRole('img', {name: emojisList[0].emojiName}))
}

const emojiGameRoutePath = '/emoji-game'

const renderWithBrowserRouter = (
  ui = <App />,
  {route = emojiGameRoutePath} = {},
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

describe('Emoji Game tests', () => {
  beforeEach(() => {
    const mockRandom = jest.fn().mockReturnValue(0.5)
    Math.random = mockRandom
  })

  afterEach(() => {
    Math.random = originalRandom
    console.error = originalConsoleError
  })

  it('Game Playing View should consist of at least two HTML list items, and the emoji cards list should be rendered using a unique key as a prop for each emoji card item respectively:::5:::', () => {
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

  it('Game Rules View should consist of at least one HTML main heading element with the text content as "Emoji Game":::5:::', () => {
    renderWithBrowserRouter(<App />)
    expect(
      screen.getAllByText(/Emoji Game/i, {
        exact: false,
      }).length,
    ).toBeGreaterThanOrEqual(1)
  })

  it('Game Rules View should consist of an HTML button element with text content as "Back":::5:::', () => {
    renderWithBrowserRouter(<App />)
    expect(screen.getByRole('button', {name: /Back/i, exact: false}))
  })

  it('Game Rules View should consist of a "BiArrowBack" icon imported from the "react-icons/bi" package:::15:::', async () => {
    window.history.pushState({}, 'Test page', '/emoji-game')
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

  it('Game Rules View should consist of an HTML image element with alt attribute value as "emoji game":::5:::', () => {
    renderWithBrowserRouter(<App />)
    expect(
      screen.getByRole('img', {
        name: /emoji game/i,
        exact: false,
      }),
    ).toBeInTheDocument()
  })

  it('Game Rules View should consist of an HTML main heading element with the text content as "Rules":::5:::', () => {
    renderWithBrowserRouter(<App />)
    expect(
      screen.getByRole('heading', {name: /Rules/i, exact: false}),
    ).toBeInTheDocument()
  })

  it('Game Rules View should consist of an HTML unordered list element to display the list of rules:::5:::', async () => {
    renderWithBrowserRouter(<App />)
    expect(screen.getByRole('list')).toBeInTheDocument()
    expect(screen.getByRole('list').tagName).toBe('UL')
  })

  it('Game Rules View should consist of at least six HTML list items to display the rules:::5:::', async () => {
    renderWithBrowserRouter(<App />)
    expect(screen.getAllByRole('listitem').length).toBeGreaterThanOrEqual(6)
  })

  it('Game Rules View should consist of at least six HTML list elements with the text content of rules of the game given:::5:::', async () => {
    renderWithBrowserRouter(<App />)
    expect(screen.getAllByRole('listitem')[0].textContent).toMatch(
      new RegExp(/^User should be able to/i),
    )
    expect(screen.getAllByRole('listitem')[1].textContent).toMatch(
      new RegExp(/^When the user clicks/i),
    )
    expect(screen.getAllByRole('listitem')[2].textContent).toMatch(
      new RegExp(/^This process should be/i),
    )
    expect(screen.getAllByRole('listitem')[3].textContent).toMatch(
      new RegExp(/^When the user clicks on all/i),
    )
    expect(screen.getAllByRole('listitem')[4].textContent).toMatch(
      new RegExp(/^When the user clicks on the/i),
    )
    expect(screen.getAllByRole('listitem')[5].textContent).toMatch(
      new RegExp(/^Once the game is over/i),
    )
  })

  it('Game Rules View should consist of an HTML button element with text content as "Start playing":::5:::', async () => {
    renderWithBrowserRouter(<App />)
    expect(screen.getByRole('button', {name: /Start playing/i, exact: false}))
  })

  it('When the "Start playing" button is clicked in the Game Rules View, then the Game Playing View should be displayed, and the page should consist of an HTML paragraph element with text content as "Score: 0":::10:::', () => {
    startPlayingGame()
    expect(screen.getByText(/^Score: 0/i, {exact: false}).tagName).toBe('P')
    expect(screen.getByText(/^Score: 0/i, {exact: false})).toBeInTheDocument()
  })

  it('Game Playing View should consist of an HTML image element with alt attribute value as "emoji logo":::5:::', () => {
    startPlayingGame()
    expect(
      screen.getByRole('img', {
        name: /emoji logo/i,
        exact: false,
      }),
    ).toBeInTheDocument()
  })

  it('Game Playing View should consist of an HTML button element with text content as "Rules":::5:::', () => {
    startPlayingGame()
    expect(screen.getByRole('button', {name: /Rules/i, exact: false}))
  })

  it('Game Playing View should consist of an HTML unordered list element to display the list of emoji cards:::10:::', () => {
    startPlayingGame()
    expect(screen.getByRole('list')).toBeInTheDocument()
    expect(screen.getByRole('list').tagName).toBe('UL')
  })

  it('Game Playing View should consist of at least twelve HTML list items to display the emoji cards:::5:::', async () => {
    startPlayingGame()
    expect(screen.getAllByRole('listitem').length).toBeGreaterThanOrEqual(12)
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
    expect(screen.getByTestId('close')).toBeInTheDocument()
    expect(screen.getByTestId('close').tagName).toBe('BUTTON')
  })

  it('When the "Rules" button is clicked in the Game Playing View, then the page should consist of an "CgClose" icon imported from the "react-icons/cg" package:::15:::', async () => {
    window.history.pushState({}, 'Test page', '/emoji-game')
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

  it('When the "Rules" button is clicked in the Game Playing View, then the page should consist of at least two HTML unordered list elements to display the list of rules given and the emoji cards list:::10:::', () => {
    startPlayingGame()
    userEvent.click(screen.getByRole('button', {name: /Rules/i, exact: false}))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getAllByRole('list').length).toBeGreaterThanOrEqual(2)
    expect(screen.getAllByRole('list')[0].tagName).toBe('UL')
    expect(screen.getAllByRole('list')[1].tagName).toBe('UL')
  })

  it('When the "Rules" button is clicked in the Game Playing View, then the page should consist of at least eighteen HTML list items to display the emoji cards and rules in the modal from "react-modal":::5:::', async () => {
    startPlayingGame()
    userEvent.click(screen.getByRole('button', {name: /Rules/i, exact: false}))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getAllByRole('listitem').length).toBeGreaterThanOrEqual(18)
  })

  it('When the "Rules" button is clicked in the Game Playing View, then the page should consist of six HTML list items with the text content of rules in the modal from "react-modal":::5:::', async () => {
    startPlayingGame()
    userEvent.click(screen.getByRole('button', {name: /Rules/i, exact: false}))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')[12].textContent).toMatch(
      new RegExp(/^User should be able to/i),
    )
    expect(screen.getAllByRole('listitem')[13].textContent).toMatch(
      new RegExp(/^When the user clicks/i),
    )
    expect(screen.getAllByRole('listitem')[14].textContent).toMatch(
      new RegExp(/^This process should be/i),
    )
    expect(screen.getAllByRole('listitem')[15].textContent).toMatch(
      new RegExp(/^When the user clicks on all/i),
    )
    expect(screen.getAllByRole('listitem')[16].textContent).toMatch(
      new RegExp(/^When the user clicks on the/i),
    )
    expect(screen.getAllByRole('listitem')[17].textContent).toMatch(
      new RegExp(/^Once the game is over/i),
    )
  })

  it('Game Playing View should consist of at least twelve HTML button elements each inside an HTML list item:::5:::', () => {
    const {container} = renderWithBrowserRouter(<App />)
    userEvent.click(
      screen.getByRole('button', {name: /Start playing/i, exact: false}),
    )
    const buttonEls = container.querySelectorAll('li > button')

    expect(buttonEls.length).toBeGreaterThanOrEqual(12)
  })

  it('Game Playing View should consist of at least twelve HTML image elements each inside an HTML button element with alt attribute value as (emojisArray) given in instructions:::5:::', () => {
    const {container} = renderWithBrowserRouter(<App />)
    userEvent.click(
      screen.getByRole('button', {name: /Start playing/i, exact: false}),
    )
    const imageEls = container.querySelectorAll('button > img')
    expect(imageEls.length).toBeGreaterThanOrEqual(12)

    const firstImageEl = screen.getByRole('img', {
      name: emojisList[0].emojiName,
      exact: false,
    })
    const secondImageEl = screen.getByRole('img', {
      name: emojisList[1].emojiName,
      exact: false,
    })
    const thirdImageEl = screen.getByRole('img', {
      name: emojisList[2].emojiName,
      exact: false,
    })
    const fourthImageEl = screen.getByRole('img', {
      name: emojisList[3].emojiName,
      exact: false,
    })
    const fifthImageEl = screen.getByRole('img', {
      name: emojisList[4].emojiName,
      exact: false,
    })
    const sixthImageEl = screen.getByRole('img', {
      name: emojisList[5].emojiName,
      exact: false,
    })
    const seventhImageEl = screen.getByRole('img', {
      name: emojisList[6].emojiName,
      exact: false,
    })
    const eighthImageEl = screen.getByRole('img', {
      name: emojisList[7].emojiName,
      exact: false,
    })
    const ninthImageEl = screen.getByRole('img', {
      name: emojisList[8].emojiName,
      exact: false,
    })
    const tenthImageEl = screen.getByRole('img', {
      name: emojisList[9].emojiName,
      exact: false,
    })
    const eleventhImageEl = screen.getByRole('img', {
      name: emojisList[10].emojiName,
      exact: false,
    })
    const twelfthImageEl = screen.getByRole('img', {
      name: emojisList[11].emojiName,
      exact: false,
    })

    expect(firstImageEl).toBeInTheDocument()
    expect(secondImageEl).toBeInTheDocument()
    expect(thirdImageEl).toBeInTheDocument()
    expect(fourthImageEl).toBeInTheDocument()
    expect(fifthImageEl).toBeInTheDocument()
    expect(sixthImageEl).toBeInTheDocument()
    expect(seventhImageEl).toBeInTheDocument()
    expect(eighthImageEl).toBeInTheDocument()
    expect(ninthImageEl).toBeInTheDocument()
    expect(tenthImageEl).toBeInTheDocument()
    expect(eleventhImageEl).toBeInTheDocument()
    expect(twelfthImageEl).toBeInTheDocument()
  })

  it('When the user clicks an emoji twice in the Game Playing View, then the Game Results View should be displayed and the page should consist of an HTML main heading element with text content as "You Lose":::10:::', () => {
    startPlayingGame()
    loseTheGame()
    expect(
      screen.getByRole('heading', {name: /You Lose/i, exact: false}),
    ).toBeInTheDocument()
  })

  it('Game Results View should consist of an HTML paragraph element with text content as "Score":::5:::', () => {
    startPlayingGame()
    loseTheGame()
    expect(screen.getByText(/^Score/i, {exact: false}).tagName).toBe('P')
  })

  it('Game Results View should consist of an HTML button element with text content as "Play Again":::5:::', () => {
    startPlayingGame()
    loseTheGame()
    expect(
      screen.getByRole('button', {name: /Play Again/i, exact: false}),
    ).toBeInTheDocument()
  })

  it('When the user clicks an HTML button element with the text content as "Play Again" in the Game Results View, then the Game Playing View should be displayed, and the page should consist of an HTML main heading element with the text content as "Emoji Game":::10:::', () => {
    renderWithBrowserRouter(<App />)
    userEvent.click(
      screen.getByRole('button', {name: /Start playing/i, exact: false}),
    )
    loseTheGame()
    userEvent.click(
      screen.getByRole('button', {name: /Play Again/i, exact: false}),
    )
    expect(
      screen.getByRole('heading', {name: /Emoji Game/i, exact: false}),
    ).toBeInTheDocument()
  })

  it('If the game is in the lose state then the Game Results View should consist of an HTML image element with alt attribute value as "lose":::5:::', () => {
    startPlayingGame()
    loseTheGame()
    const imageEl = screen.getByRole('img', {
      name: /lose/i,
      exact: false,
    })

    expect(imageEl).toBeInTheDocument()
  })

  it('If the game is in the won state then the Game Results View should consist of an HTML main heading element with text content as "You Won":::10:::', () => {
    startPlayingGame()
    wonTheGame()
    expect(
      screen.getByRole('heading', {name: /You Won/i, exact: false}),
    ).toBeInTheDocument()
  })

  it('If the game is in the won state then the Game Results View should consist of an HTML paragraph element with text content as "Best Score":::5:::', () => {
    startPlayingGame()
    wonTheGame()
    expect(screen.getByText(/Best Score/i, {exact: false}).tagName).toBe('P')
  })

  it('If the game is in the won state then the Game Results View should consist of an HTML paragraph element with text content as "12/12":::5:::', () => {
    startPlayingGame()
    wonTheGame()
    expect(screen.getByText(/12\/12/, {exact: false}).tagName).toBe('P')
  })

  it('If the game is in the won state then the Game Results View should consist of an HTML image element with alt attribute value as "won":::5:::', () => {
    startPlayingGame()
    wonTheGame()
    const imageEl = screen.getByRole('img', {
      name: /won/i,
      exact: false,
    })

    expect(imageEl).toBeInTheDocument()
  })
})

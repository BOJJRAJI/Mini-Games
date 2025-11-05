import {render, screen} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {BrowserRouter} from 'react-router-dom'

import App from '../App'

const homeRoutePath = '/'

const renderWithBrowserRouter = (
  ui = <App />,
  {route = homeRoutePath} = {},
) => {
  window.history.pushState({}, 'Test page', route)
  return render(ui, {wrapper: BrowserRouter})
}

describe('Home Route Tests', () => {
  it('Home Route should consist of an HTML main heading element with the text content as "Games":::5:::', () => {
    renderWithBrowserRouter(<App />)
    expect(
      screen.getByRole('heading', {name: /Games/i, exact: false}),
    ).toBeInTheDocument()
  })
  it('Home Route should consist of an HTML unordered list element to display the list of games:::5:::', async () => {
    renderWithBrowserRouter(<App />)
    expect(
      screen.getByRole('heading', {name: /Games/i, exact: false}),
    ).toBeInTheDocument()
    expect(screen.getAllByRole('list').length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByRole('list')[0].tagName).toBe('UL')
  })
  it('Home Route should consist of at least four HTML list items to display the list of games:::5:::', async () => {
    renderWithBrowserRouter(<App />)
    expect(
      screen.getByRole('heading', {name: /Games/i, exact: false}),
    ).toBeInTheDocument()
    expect(screen.getAllByRole('listitem').length).toBeGreaterThanOrEqual(4)
  })
  it('Each Game Card in the Home Route should be wrapped with the "Link" from "react-router-dom":::10:::', async () => {
    renderWithBrowserRouter(<App />)
    expect(
      screen.getByRole('heading', {name: /Games/i, exact: false}),
    ).toBeInTheDocument()
    expect(screen.getAllByRole('link').length).toBeGreaterThanOrEqual(4)
  })
  it('Home Route should consist of an HTML image element with alt attribute value as "emoji game":::5:::', () => {
    renderWithBrowserRouter(<App />)
    const imageEl = screen.getByRole('img', {
      name: /emoji game/i,
      exact: false,
    })
    expect(imageEl).toBeInTheDocument()
  })
  it('Home Route should consist of an HTML image element with alt attribute value as "memory matrix":::5:::', () => {
    renderWithBrowserRouter(<App />)
    const imageEl = screen.getByRole('img', {
      name: /memory matrix/i,
      exact: false,
    })
    expect(imageEl).toBeInTheDocument()
  })
  it('Home Route should consist of an HTML image element with alt attribute value as "rock paper scissor":::5:::', () => {
    renderWithBrowserRouter(<App />)
    const imageEl = screen.getByRole('img', {
      name: /rock paper scissor/i,
      exact: false,
    })
    expect(imageEl).toBeInTheDocument()
  })

  it('Home Route should consist of an HTML image element with alt attribute value as "card flip memory game":::5:::', () => {
    renderWithBrowserRouter(<App />)
    const imageEl = screen.getByRole('img', {
      name: /card flip memory game/i,
      exact: false,
    })
    expect(imageEl).toBeInTheDocument()
  })

  it('When the Emoji Game card is clicked, then the page should be navigated to Emoji Game Route:::10:::', () => {
    renderWithBrowserRouter(<App />)
    userEvent.click(screen.getAllByRole('link')[0])
    expect(window.location.pathname).toBe('/emoji-game')
  })

  it('When the Memory Matrix card is clicked, then the page should be navigated to Memory Matrix Route:::5:::', () => {
    renderWithBrowserRouter(<App />)
    userEvent.click(screen.getAllByRole('link')[1])
    expect(window.location.pathname).toBe('/memory-matrix')
  })
  it('When the Rock Paper Scissor card is clicked, then the page should be navigated to Rock Paper Scissor Route:::5:::', () => {
    renderWithBrowserRouter(<App />)
    userEvent.click(screen.getAllByRole('link')[2])
    expect(window.location.pathname).toBe('/rock-paper-scissor')
  })
  it('When the Card-Flip Memory Game card is clicked, then the page should be navigated to Card-Flip Memory Game Route:::5:::', () => {
    renderWithBrowserRouter(<App />)
    userEvent.click(screen.getAllByRole('link')[3])
    expect(window.location.pathname).toBe('/card-flip-memory-game')
  })
})

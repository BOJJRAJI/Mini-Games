import {Link} from 'react-router-dom'
import './index.css'

const Home = () => (
  <div className="homepage-container">
    <h1 className="games-heading">Games</h1>
    <ul className="games-container">
      <li data-testid="emojiGame">
        <Link className="game-card" to="/emoji-game">
          <img
            src="https://res.cloudinary.com/do4qwwms8/image/upload/v1701058293/emoji_game_hjtrr6.png"
            alt="emoji game"
          />
          <h1>Emoji Game</h1>
        </Link>
      </li>
      <li data-testid="memoryMatrix">
        <Link className="game-card" to="/memory-matrix">
          <h1>Memory Matrix</h1>
          <img
            src="https://res.cloudinary.com/do4qwwms8/image/upload/v1701059411/memory_matrix_mini_xu680t.png"
            alt="memory matrix"
          />
        </Link>
      </li>
      <li data-testid="rockPaperScissor">
        <Link className="game-card" to="/rock-paper-scissor">
          <h1>ROCK PAPER SCISSOR</h1>
          <img
            src="https://res.cloudinary.com/do4qwwms8/image/upload/v1701058293/rock_paper_scissor_rules_cuiycu.png"
            alt="rock paper scissor"
          />
        </Link>
      </li>
      <li data-testid="cardFlipMemoryGame">
        <Link className="game-card" to="/card-flip-memory-game">
          <img
            src="https://res.cloudinary.com/do4qwwms8/image/upload/v1701058294/card-flip-memory-game-image_xz1cns.png"
            alt="card flip memory game"
          />
        </Link>
      </li>
    </ul>
  </div>
)

export default Home

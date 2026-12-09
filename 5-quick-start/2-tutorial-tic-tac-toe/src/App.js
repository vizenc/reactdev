import { useState } from "react";

function Square({ value, onSquareClick }) {
  return (
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  );
}

function Board({ xIsNext, squares, onPlay }) {
  const winner = calculateWinner(squares);
  const nextPlayer = xIsNext ? "X" : "O";

  function handleClick(i) {
    if (squares[i] || winner) return;
    const nextSquares = squares.slice();
    nextSquares[i] = nextPlayer;
    onPlay(nextSquares);
  }

  const rows = [];
  for (let i = 0; i < squares.length; i += 3) {
    rows.push(squares.slice(i, i + 3));
  }

  return (
    <>
      <div className="status">{winner ? "Winner: " + winner : "Next Player: " + nextPlayer}</div>
      {rows.map((row, i) => (
        <div key={i} className="board-row">
          {row.map((square, j) => {
            const squareIndex = i * 3 + j;
            return (
              <Square
                key={squareIndex}
                value={square}
                onSquareClick={() => handleClick(squareIndex)}
              />
            );
          })}
        </div>
      ))}
    </>
  );
}

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  return (
    <div className="game">
      <div className="game-board">
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
      </div>
      <div className="game-info">
        <ul>
          {history.map((_, i) => (
            <li key={i}>
              {i === currentMove ? (
                "You are at move #" + i
              ) : (
                <button onClick={() => jumpTo(i)}>
                  {i > 0 ? "Go to move #" + i : "Go to game start"}
                </button>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (const [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }

  return null;
}

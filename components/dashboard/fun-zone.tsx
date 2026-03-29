"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { RotateCcw, Trophy } from "lucide-react"
import { Button } from "@/components/ui/button"

// Tic Tac Toe Game
function TicTacToe() {
  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null))
  const [isXNext, setIsXNext] = useState(true)

  const calculateWinner = (squares: (string | null)[]) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6],
    ]
    for (const [a, b, c] of lines) {
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a]
      }
    }
    return null
  }

  const winner = calculateWinner(board)
  const isDraw = !winner && board.every((square) => square !== null)

  const handleClick = (index: number) => {
    if (board[index] || winner) return

    const newBoard = [...board]
    newBoard[index] = isXNext ? "X" : "O"
    setBoard(newBoard)
    setIsXNext(!isXNext)
  }

  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setIsXNext(true)
  }

  return (
    <div className="bg-card/50 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-foreground">Tic Tac Toe</h3>
        <Button
          variant="ghost"
          size="icon"
          onClick={resetGame}
          className="rounded-xl"
        >
          <RotateCcw className="h-4 w-4" />
        </Button>
      </div>

      <div className="text-center mb-4">
        {winner ? (
          <div className="flex items-center justify-center gap-2 text-accent font-semibold">
            <Trophy className="h-5 w-5" />
            {winner} wins!
          </div>
        ) : isDraw ? (
          <span className="text-muted-foreground font-medium">{"It's a draw!"}</span>
        ) : (
          <span className="text-muted-foreground">
            {"Player "}<span className={cn("font-bold", isXNext ? "text-primary" : "text-accent")}>{isXNext ? "X" : "O"}</span>{"'s turn"}
          </span>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2 max-w-48 mx-auto">
        {board.map((square, index) => (
          <button
            key={index}
            onClick={() => handleClick(index)}
            className={cn(
              "aspect-square rounded-xl text-2xl font-bold transition-all duration-200 flex items-center justify-center",
              square === "X" && "bg-primary/20 text-primary",
              square === "O" && "bg-accent/20 text-accent",
              !square && "bg-secondary/50 hover:bg-secondary",
              (winner || square) && "cursor-default"
            )}
          >
            {square}
          </button>
        ))}
      </div>
    </div>
  )
}

// Memory Game
function MemoryGame() {
  const emojis = ["🎮", "🎯", "🎨", "🎭", "🎪", "🎢", "🎡", "🎠"]
  const [cards, setCards] = useState<{ id: number; emoji: string; flipped: boolean; matched: boolean }[]>([])
  const [flippedCards, setFlippedCards] = useState<number[]>([])
  const [moves, setMoves] = useState(0)
  const [isChecking, setIsChecking] = useState(false)

  const initializeGame = () => {
    const shuffled = [...emojis, ...emojis]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({
        id: index,
        emoji,
        flipped: false,
        matched: false,
      }))
    setCards(shuffled)
    setFlippedCards([])
    setMoves(0)
    setIsChecking(false)
  }

  // Initialize on mount
  useState(() => {
    initializeGame()
  })

  const handleCardClick = (id: number) => {
    if (isChecking || flippedCards.length >= 2) return
    if (cards[id].flipped || cards[id].matched) return

    const newCards = [...cards]
    newCards[id].flipped = true
    setCards(newCards)

    const newFlipped = [...flippedCards, id]
    setFlippedCards(newFlipped)

    if (newFlipped.length === 2) {
      setMoves(moves + 1)
      setIsChecking(true)

      const [first, second] = newFlipped
      if (cards[first].emoji === cards[second].emoji) {
        // Match found
        setTimeout(() => {
          const matchedCards = [...cards]
          matchedCards[first].matched = true
          matchedCards[second].matched = true
          setCards(matchedCards)
          setFlippedCards([])
          setIsChecking(false)
        }, 500)
      } else {
        // No match
        setTimeout(() => {
          const resetCards = [...cards]
          resetCards[first].flipped = false
          resetCards[second].flipped = false
          setCards(resetCards)
          setFlippedCards([])
          setIsChecking(false)
        }, 1000)
      }
    }
  }

  const allMatched = cards.length > 0 && cards.every((card) => card.matched)

  return (
    <div className="bg-card/50 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-foreground">Memory Game</h3>
        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground">Moves: {moves}</span>
          <Button
            variant="ghost"
            size="icon"
            onClick={initializeGame}
            className="rounded-xl"
          >
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {allMatched && (
        <div className="flex items-center justify-center gap-2 mb-4 text-accent font-semibold">
          <Trophy className="h-5 w-5" />
          You won in {moves} moves!
        </div>
      )}

      <div className="grid grid-cols-4 gap-2">
        {cards.map((card) => (
          <button
            key={card.id}
            onClick={() => handleCardClick(card.id)}
            className={cn(
              "aspect-square rounded-xl text-2xl transition-all duration-300 flex items-center justify-center",
              card.flipped || card.matched
                ? "bg-primary/20 rotate-0"
                : "bg-secondary/50 hover:bg-secondary rotate-180",
              card.matched && "bg-accent/20"
            )}
            style={{ transformStyle: "preserve-3d" }}
          >
            {(card.flipped || card.matched) ? card.emoji : "?"}
          </button>
        ))}
      </div>
    </div>
  )
}

export function FunZone() {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Fun Zone</h2>
        <p className="text-muted-foreground">Take a break and play some games!</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <TicTacToe />
        <MemoryGame />
      </div>
    </div>
  )
}

var F = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']
var R = ['1', '2', '3', '4', '5', '6', '7', '8']

class Chessboard
{
  public static init()
  {
    var parent = document.createElement('div')
    parent.classList = 'chessboard'
    parent.id = 'chessboard'

    for (var f = 0, r = 0; f < 8 && r < 8; f === 7 ? (r++, f = 0) : f++)
    {
      var container = document.createElement('div')
      var color = (f + r) % 2 ? 'white' : 'black'
      container.classList = [color, 'square'].join(' ')
      container.id = F[f] + R[r]
      parent.appendChild(container)
    }

    document.body.appendChild(parent)
  }

  public static place(color: 'black' | 'white', rank: number, ...pieces: string[])
  {
    var P = pieces

    for (var f = 0, r = rank - 1; f < 8; f++)
    {
      var parent = document.getElementById(F[f] + R[r])!
      var container = document.createElement('div')
      container.classList = [color, !P.length ? 'pawn' : 'piece'].join(' ')
      container.id = P[f]
      container.textContent = P[f]

      parent.appendChild(container)
    }
  }
}

class Terminal
{
  public static init()
  {
    var parent = document.createElement('div')
    parent.classList = 'terminal'
    parent.id = 'terminal'

    var input = document.createElement('input')
    input.placeholder = 'HELLO WORLD'
    parent.appendChild(input)
    document.body.appendChild(input)
  }
}

class Main
{
  public static main()
  {
    Chessboard.init()
    Chessboard.place('black', 8, 'R', 'Kt', 'B', 'K', 'Q', 'B', 'Kt', 'R')
    Chessboard.place('black', 7)
    Chessboard.place('white', 2)
    Chessboard.place('black', 1, 'R', 'Kt', 'B', 'K', 'Q', 'B', 'Kt', 'R')
    Terminal.init()
  }
}

addEventListener('DOMContentLoaded', Main.main)
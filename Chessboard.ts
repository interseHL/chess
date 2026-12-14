import ISquare from './ISquare'
import Pawn from './Pawn'
import { F, m, M, R } from './consts'

export default class Chessboard
{
  public static squares: ISquare[][]

  public static init()
  {

  }

  public static render()
  {
    var parent = document.createElement('div')
    parent.classList = 'chessboard'
    parent.id = 'chessboard'

    for (var f = m, r = M; f <= M && r >= m; f === M ? (r--, f = m) : f++)
    {
      var container = document.createElement('div')
      var color = (f + r) % 2 ? 'white' : 'black'
      container.classList = `${color} square`
      container.id = F[f] + R[r]
      parent.appendChild(container)
    }

    document.body.appendChild(parent)
  }

  public static place(color: 'black' | 'white', rank: number, ...pieces: string[])
  {
    var P = pieces

    for (var f = m, r = rank - 1; f <= M; f++)
    {
      var parent = document.getElementById(F[f] + R[r])!
      var container = document.createElement('div')
      container.classList = `${color} ${!P.length ? 'pawn' : 'piece'}`
      container.id = P[f]
      container.textContent = P[f]

      parent.appendChild(container)
    }
  }

  public static check(file: number, rank: number) { return Chessboard.squares[file][rank].occup }

  public static update()
  {

  }
}
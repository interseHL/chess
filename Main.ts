import Chessboard from './Chessboard'
import Terminal from './terminal'

abstract class Main
{
  public static loopShouldBreak = false

  /** Program main entry point. */
  public static main()
  {

    Chessboard.render()
    Chessboard.place('black', 8, 'R', 'Kt', 'B', 'Q', 'K', 'B', 'Kt', 'R')
    Chessboard.place('black', 7)
    Chessboard.place('white', 2)
    Chessboard.place('white', 1, 'R', 'Kt', 'B', 'Q', 'K', 'B', 'Kt', 'R')
    Terminal.render()

    while (!Main.loopShouldBreak)
    {
      Chessboard.render()
    }
  }
}

addEventListener('DOMContentLoaded', Main.main)
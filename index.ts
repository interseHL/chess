class Square
{
  constructor(file: number, rank: number, occupier?: string)
  {
    this.file = file, this.rank = rank, this.occupier = occupier ? occupier : undefined
  }

  public color!: 'dark' | 'light'
  public file!: number
  public rank!: number
  public occupier?: string
}

class Game
{
  public static over()
  {
    alert('Game Over'); location.reload()
  }
}

class Chess
{

}

class Chessboard
{
  public static init()
  {
    var chess
  }
}

function main()
{

}

addEventListener('DOMContentLoaded', main)
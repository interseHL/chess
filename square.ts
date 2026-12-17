import Pawn from "./pawn"

var F = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']
var R = ['1', '2', '3', '4', '5', '6', '7', '8']

export default class Square
{
  public coord: string
  public file: number
  public rank: number
  public vector: [number, number]
  public occup?: Pawn

  constructor(file: number, rank: number)
  {
    this.coord = F[file] + R[rank]
    this.file = file
    this.rank = rank
    this.vector = [file, rank]
  }
}
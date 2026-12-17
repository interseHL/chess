var F = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']
var R = ['1', '2', '3', '4', '5', '6', '7', '8']

export default class Pawn
{
  public color: 'black' | 'white'
  public coord: string
  public display?: string
  public file: number
  public rank: number
  public occup?: string
  public vector: [number, number]
  public log: string[]

  constructor(color: 'black' | 'white', file: number, rank: number)
  {
    this.color = color
    this.coord = F[file] + R[rank]
    this.file = file
    this.rank = rank
    this.vector = [file, rank]
    this.log = []
  }
}
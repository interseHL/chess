var abs = (x: number) => x >= 0 ? x : -x

export default class Pawn
{
  color: 'black' | 'white'
  file: number
  rank: number
  log: string[]

  constructor(color: 'black' | 'white', file: number, rank: number) { this.color = color; this.file = file; this.rank = rank, this.log = [] }

  move(target_rank: number)
  {
    if (abs(target_rank - this.rank)) throw Error
  }
}
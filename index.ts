import Square from "./square"

var squares = Array.from({ length: 8 }, (_, f) => Array.from({ length: 8 }, (_, r) => new Square(f, r)))

var active: 'black' | 'white'
var checkmate = false
var input = <HTMLInputElement>document.getElementById('input')!

var F = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']
var R = ['1', '2', '3', '4', '5', '6', '7', '8']

function place(...pieces: string[])
{
  for (var f = 0, P = pieces, r = rank - 1; f < 8; f++)
  {
    var square = document.getElementById(F[f] + R[r])!

    square.appendChild(Object.assign(document.createElement('div'), { classList: `${color} ${P.length ? P[f] : 'pawn'}`, textContent: P.length ? P[f] : 'pawn' }))
  }
}
function init()
{

}

function update()
{
  for (var rank = 0; rank < 8; rank++)
  {
    place(rank)
  }

  input.value = ''
}

addEventListener('DOMContentLoaded', init)
input.addEventListener('keydown', evt => { if (evt.key === 'Enter') { evt.preventDefault(); update() } })
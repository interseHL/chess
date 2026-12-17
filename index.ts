import Pawn from "./pawn"
import Square from "./square"

var squares = Array.from({ length: 8 }, (_, f) => Array.from({ length: 8 }, (_, r) => new Square(f, r)))

var active: 'black' | 'white'
var checkmate = false
var input = <HTMLInputElement>document.getElementById('input')!

var F = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']
var R = ['1', '2', '3', '4', '5', '6', '7', '8']

function place()
{
  for (var f = 0; f < 8; f++)
  {
    for (var r = 0; r < 8; r++)
    {
      var div = document.getElementById(F[f] + R[r])!
      var square = squares[f][r]!

      if (square.occup)
      {
        div.appendChild(Object.assign(document.createElement('div'), { textContent: typeof square.occup === 'Pawn' }))
      }
    }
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
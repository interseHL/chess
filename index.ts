var assign = Object.assign
var body = document.body

function main()
{
  for (var [i, j] = [1, 1]; i <= 8 && j <= 8; i === 8 ? (j++, i = 1) : i++) body.appendChild(assign(document.createElement('div'), { classList: `${(i + j) % 2 === 0 ? 'black' : 'white'}  square`, textContent: `${[, ...'abcdefgh'][i]}${j}` }))
}

addEventListener('DOMContentLoaded', main)
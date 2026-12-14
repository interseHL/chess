export default class Terminal
{
  public static render()
  {
    var field = document.createElement('div')
    field.classList = 'field'

    var prefix = document.createElement('div')
    prefix.className = 'prefix'
    prefix.id = 'prefix'
    prefix.textContent = '~$ '

    var input = document.createElement('input')
    input.placeholder = 'Kt : b2 -> a3'

    field.appendChild(prefix)
    field.appendChild(input)
    document.body.appendChild(field)
  }
}
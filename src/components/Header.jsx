import logo from '/logo.png'
import MenuItem from './MenuItem/MenuItem.jsx'
const data = ['Home', 'About us', 'Services', 'Contacts']

export default function Header() {

  function handleClick(type) {
    console.log('Click', type)
  }
  const altText = 'Text'

  return (
    <header>
      <h1>{'5'+5}</h1>
      <img src={logo} alt={altText} />
      <p>Далеко-далеко за словесными, горами в стране гласных и согласных живут рыбные тексты. Если, назад?</p>
      <button>Перейти</button>

      <ul>
        <MenuItem onClick={()=>handleClick('bnt1')}>{data[0]}</MenuItem>
        <MenuItem onClick={()=>handleClick('bnt2')}>{data[1]}</MenuItem>
        <MenuItem onClick={()=>handleClick('bnt3')}>{data[2]}</MenuItem>
        <MenuItem onClick={()=>handleClick('bnt4')}>{data[3]}</MenuItem>
      </ul>
    </header>
  )
}
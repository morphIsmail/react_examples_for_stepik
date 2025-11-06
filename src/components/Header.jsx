import logo from '/logo.png'
import MenuItem from './MenuItem/MenuItem.jsx'
const data = ['Home', 'About us', 'Services', 'Contacts']

export default function Header() {
  const altText = 'Text'

  return (
    <header>
      <h1>{'5'+5}</h1>
      <img src={logo} alt={altText} />
      <p>Далеко-далеко за словесными, горами в стране гласных и согласных живут рыбные тексты. Если, назад?</p>
      <button>Перейти</button>

      <ul>
        <MenuItem title={data[0]} />
        <MenuItem title={data[1]} />
        <MenuItem title={data[2]} />
        <MenuItem title={data[3]} />
      </ul>
    </header>
  )
}
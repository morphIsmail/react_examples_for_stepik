import logo from '/logo.png'

export default function Header() {
  const altText = 'Text'

  return (
    <header>
      <h1>{'5'+5}</h1>
      <img src={logo} alt={altText} />
      <p>Далеко-далеко за словесными, горами в стране гласных и согласных живут рыбные тексты. Если, назад?</p>
      <button>Перейти</button>
    </header>
  )
}
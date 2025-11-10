import logo from '/logo.png'
import MenuItem from './MenuItem/MenuItem.jsx'
import {useState} from 'react'
const data = ['Home', 'About us', 'Services', 'Contacts']
const textOnPage = {
  'btn1': 'Текст 1',
  'btn2': 'Текст 2',
  'btn3': 'Текст 3',
  'btn4': 'Текст 4'
}

export default function Header() {
  const [content, setContent] = useState(null)
  const [time, setTime] = useState(new Date())
  setInterval(()=>setTime(new Date()), 1000)

  // let textInTab = null
  // if(content) {
  //   textInTab = <p>{textOnPage[content]}</p>
  // } else {
  //   textInTab = <p>Выполните клик по кнопке</p>
  // }

  function handleClick(type) {
    console.log('Click', type)
    setContent(type)
  }
  const altText = 'Text'

  return (
    <header>
      <h1>{time.toLocaleTimeString()}</h1>
      <img src={logo} alt={altText} />
      <p>Далеко-далеко за словесными, горами в стране гласных и согласных живут рыбные тексты. Если, назад?</p>
      <button>Перейти</button>

      <ul>
        <MenuItem onClick={()=>handleClick('btn1')}>{data[0]}</MenuItem>
        <MenuItem onClick={()=>handleClick('btn2')}>{data[1]}</MenuItem>
        <MenuItem onClick={()=>handleClick('btn3')}>{data[2]}</MenuItem>
        <MenuItem onClick={()=>handleClick('btn4')}>{data[3]}</MenuItem>
      </ul>

      {/* {content ? (
        <p>{textOnPage[content]}</p>
      ) : (
        <p>Выполните клик по кнопке</p>
      )} */}

      {/* {content ? <p>{textOnPage[content]}</p> : null}
      {!content ? <p>Выполните клик по кнопке</p> : null} */}

      {content && <p>{textOnPage[content]}</p>}
      {!content && <p>Выполните клик по кнопке</p>}

      {/* {textInTab} */}
    </header>
  )
}
import MenuItem from './MenuItem/MenuItem.jsx'
import {useState} from 'react'

const data = ['Home', 'About us', 'Services', 'Contacts']
const textOnPage =  {
  'btn1': 'Текст 1',
  'btn2': 'Текст 2',
  'btn3': 'Текст 3',
  'btn4': 'Текст 4'
}

export default function Header() {
  const [content, setContent] = useState(null)

  function handleClick(type) {
    setContent(type)
  }

  return (
    <header>
      <ul>
        <MenuItem isActive={content==='btn1'} onClick={()=>handleClick('btn1')}>{data[0]}</MenuItem>
        <MenuItem isActive={content==='btn2'} onClick={()=>handleClick('btn2')}>{data[1]}</MenuItem>
        <MenuItem isActive={content==='btn3'} onClick={()=>handleClick('btn3')}>{data[2]}</MenuItem>
        <MenuItem isActive={content==='btn4'} onClick={()=>handleClick('btn4')}>{data[3]}</MenuItem>
      </ul>

      {content && <p>{textOnPage[content]}</p>}
      {!content && <p>Выполните клик по кнопке</p>}
    </header>
  )
}
import classes from './MenuItem.module.css'

export default function MenuItem({children, onClick, isActive}) {
  return(
    <li 
      className={isActive ? `${classes.button} ${classes.active}` : classes.button} 
      onClick={onClick}
      style={{'marginRight': '20px', 'color': '#eee'}}
    >{children}</li>
  )
}
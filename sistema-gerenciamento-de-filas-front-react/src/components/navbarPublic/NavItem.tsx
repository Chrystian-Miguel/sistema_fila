import { Link } from 'react-router-dom'
import './css/Navitem.css'

export interface NavItemInterface {
  url: string;
  label: string;
  isActive?: boolean;
}

export default function NavItem(props: NavItemInterface) {
  return (
    <li className="nav-item">
      <Link to={props.url} className={`nav-link ${props.isActive ? 'active' : ''}`}>
        {props.label}
      </Link>
    </li>
  )
}
import { Outlet, Link } from "react-router-dom"
import '../stylesheets/Layout.css'

export const layout = () => {
  return (
    <div >
      <nav className="header">
      </nav>
      <Outlet/>
    </div>
  )
}

export default layout;
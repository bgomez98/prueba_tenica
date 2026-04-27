import { Outlet } from "react-router"
import Navbar from "../Navbar/Navbar"

const Layout = () => {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
    </>
  )
}
export default Layout
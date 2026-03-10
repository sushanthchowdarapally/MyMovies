import Cookies from 'js-cookie'
import { useNavigate, Navigate } from 'react-router-dom'
import HomeHeader from '../HomeHeader'

const User = () => {
  const token = Cookies.get("jwttoken")
  const cred = Cookies.get("credentials")
  console.log(cred)
  const navigate = useNavigate()
  const logout = () => {
    Cookies.remove("jwttoken")
    navigate("/login")
  }
  const pass = JSON.parse(cred).password.length
  return (
    <div>
      <div className='home-header' >
        <HomeHeader />
      </div>
      <h1>User</h1>
      <hr />
      <h1>{JSON.parse(cred).username}@gmail.com</h1>
      <h1>{"*".repeat(pass)}</h1>
      <button onClick={logout}>Logout</button>

    </div>
  )
}
export default User

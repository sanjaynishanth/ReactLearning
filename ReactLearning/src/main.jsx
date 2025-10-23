import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./index.css"
import AdviceApp from './form/AdviceApp'
// import RegistrationForm from './form/RegistrationForm'
// import UserDetail from './form/UserDetail'
// import App from './App.jsx'
// import Qrcode from './Components/Qrcode.jsx'
// import Cart from './form/Cart'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <Qrcode/> */}
    {/* <Cart/> */}
    {/* <UserDetail/> */}
    {/* <RegistrationForm/> */}
    <AdviceApp/>
  </StrictMode>,
)

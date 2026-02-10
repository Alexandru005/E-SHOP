import Header from '../Header/Header.jsx'
import Footer from '../Footer/Footer.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from '../Pages/Home.jsx'
import Account from '../Pages/Account.jsx'
import Favorites from '../Pages/Favorites.jsx'
import Cart from '../Pages/Cart.jsx'

function App() {

  return (
    <>
       <BrowserRouter>
          <Header/>

          <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/account" element={<Account/>}/>
            <Route path="/favorites" element={<Favorites/>}/>
            <Route path="/cart" element={<Cart/>}/>
          </Routes>

          <Footer/>
        </BrowserRouter>
    </>
  )
}

export default App

import Home from "./pages/Home"
import PageLogin from "./pages/PageLogin"
import PageRegsiter from "./pages/PageRegister"
 import {Route, Routes, BrowserRouter} from 'react-router-dom'

function App() {


  return (
    <BrowserRouter>
        <Routes> 
            <Route path="/" element={<PageLogin/>}/>
            <Route path="/register" element={<PageRegsiter/>}/>
            <Route path="/home" element={<Home/>}/> 
        </Routes>

    </BrowserRouter>
  )
}

export default App

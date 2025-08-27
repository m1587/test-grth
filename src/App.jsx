import './App.css'
import Home from './component/Home.jsx'
import ProductsList from './component/productList.jsx'
import AppLayout from './layouts/AppLayout.jsx'

function App() {
  return (<>
    <Home />
  <AppLayout/>
  <ProductsList/>
  <p> © 2024 Company Name All rights reserved</p>
  
</>  )
}

export default App

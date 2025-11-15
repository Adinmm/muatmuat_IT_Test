import { Route } from "react-router-dom"
import { Routes } from "react-router-dom"
import ProductPage from "./pages/ProductPage"
import TambahProduct from "./pages/TambahProduct"
import FetchApi from "./pages/FetchApi"


const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<ProductPage/>}/>
        <Route path="/tambah-product" element={<TambahProduct/>}/>
        <Route path="/fetch-api" element={<FetchApi/>}/>
      </Routes>
    </div>
  )
}

export default App
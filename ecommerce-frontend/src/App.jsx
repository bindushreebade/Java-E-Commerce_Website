import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Home from "./pages/Home";
import AddProduct from "./pages/AddProduct";
import Cart from "./pages/Cart";
import AdminDashboard from "./pages/AdminDashboard";

function App() {

  return (

      <BrowserRouter>

        <Routes>

          <Route path="/" element={<Home />} />

          <Route
              path="/add-product"
              element={<AddProduct />}
          />

          <Route
              path="/cart"
              element={<Cart />}
          />
            <Route
                path="/admin"
                element={<AdminDashboard />}
            />

        </Routes>

      </BrowserRouter>
  );
}

export default App;
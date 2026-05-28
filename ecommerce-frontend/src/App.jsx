import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Home from "./pages/Home";
import AddProduct from "./pages/AddProduct";
import Cart from "./pages/Cart";
import AdminDashboard from "./pages/AdminDashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Orders from "./pages/Orders";
import ProtectedAdminRoute from "./components/ProtectedAdminRoute";

function App() {

  return (

      <BrowserRouter>

        <Routes>

          <Route path="/" element={<Register/>} />

          <Route
              path="/add-product"
              element={<AddProduct />}
          />
            <Route
                path= "/home"
                element = {<Home/>}
            />
          <Route
              path="/cart"
              element={<Cart />}
          />
            <Route
                path="/admin"
                element={
                    <ProtectedAdminRoute>
                        <AdminDashboard />
                    </ProtectedAdminRoute>
                }
            />
            <Route
                path="/login"
                element = {<Login/>}
            />
            <Route
                path="/register"
                element = {<Register/>}
            />
          <Route
              path="/orders"
              element={<Orders />}
          />

        </Routes>

      </BrowserRouter>
  );
}

export default App;

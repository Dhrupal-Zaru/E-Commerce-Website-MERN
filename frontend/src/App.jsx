import { BrowserRouter, Route, Routes } from "react-router-dom"
import AppLayout from "./features/AppLayout"
import Shop from "./pages/Shop"
import Purse from "./pages/Purse"
import Cart from "./pages/Cart"
import Product from "./pages/Product"
import SearchProvider from "./context/SearchContext"
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import ProtectedRoute from "./features/ProtectedRoute/ProtectedRoute"
import SignUp from "./pages/SignUp"
import Login from "./pages/Login"

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 0
    }
  }
})

function App() {

  return (
    <QueryClientProvider client={queryClient}>
      <ReactQueryDevtools initialIsOpen={false} />
      <SearchProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login/>} />
            <Route path="/signup" element={<SignUp />} />
            <Route element={<AppLayout />}>
              <Route path="/" element={<ProtectedRoute><Shop /></ProtectedRoute>} />
              <Route path="/purse" element={<Purse />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/product" element={<Product />}>
                <Route path=":productId" element={<Product />} />
              </Route>
            </Route>
          </Routes>
        </BrowserRouter>
      </SearchProvider>
    </QueryClientProvider>
  )
}

export default App

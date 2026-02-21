import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import CheckoutPage from './pages/CheckoutPage.jsx'
import PaymentPage from './pages/PaymentPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

function App() {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/checkout/:plan" element={<CheckoutPage />} />
            <Route path="/payment" element={<PaymentPage />} />
            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    )
}

export default App

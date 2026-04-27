import { 
  BrowserRouter as Router, 
  Route, 
  Routes, 
  Navigate, 
  useLocation 
} from 'react-router-dom';
import Home from './components/Home';
import Login from './components/Login';
// import Register from './components/Register';
import AdminDashboard from './components/AdminDashboard';
import EmployeeManagement from './components/EmployeeManagement';
import ProductManagement from './components/ProductManagement';
import AddProduct from './components/AddProduct';
import ProductDetails from './components/ProductDetails';
import EditProduct from './components/EditProduct';
import CategoryManagement from './components/Categorys/CategoryManagement';
import BillingArea from './components/BillingArea';
import Supplier from './components/Supplier';
import Sales from './components/Sales';
import VerificationSuccess from './components/VerificationSuccess';
import VerifyEmailSent from './components/VerifyEmailSent';
import DashboardContent from './components/DashboardContent';
import ProductSpecialistDashboard from './components/ProductSpecialistDashboard';
import EmiSettings from './components/EmiSettings'; // Import EmiSettings component
import ProSpeDashboard from './components/ProSpeDashboard';
import SeasonalDiscounts from './components/SeasonalDiscounts';
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  const location = useLocation();

  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

const Exit = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  return <Navigate to="/" replace />;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        {/* <Route path="/register" element={<Register />} /> */}
        <Route path="/verify-email" element={<VerificationSuccess />} />
        <Route path="/verify-email-sent" element={<VerifyEmailSent />} />

        {/* Protected routes for Admin Dashboard */}
        <Route
          path="/admin-dashboard/*"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardContent />} />
          <Route path="employees" element={<EmployeeManagement />} />
          <Route path="products" element={<ProductManagement />} />
          <Route path="products/add-product" element={<AddProduct />} />
          <Route path="products/:id" element={<ProductDetails />} />
          <Route path="products/edit/:id" element={<EditProduct />} />
          <Route path="suppliers" element={<Supplier />} />
          <Route path="category" element={<CategoryManagement />} />
          <Route path="sales" element={<Sales />} />
          <Route path="exit" element={<Exit />} />
        </Route>

        {/* Protected routes for Product Specialist Dashboard */}
        <Route
  path="/product-specialist-dashboard/*"
  element={
    <ProtectedRoute>
      <ProductSpecialistDashboard />
    </ProtectedRoute>
  }
>
<Route index element={<DashboardContent />} />
  <Route index element={<ProductManagement />} />
  <Route path="products" element={<ProductManagement />} />
  <Route path="products/add-product" element={<AddProduct />} />
  <Route path="products/:id" element={<ProductDetails />} />
  <Route path="products/edit/:id" element={<EditProduct />} />
  <Route path="category" element={<CategoryManagement />} />
  <Route path="suppliers" element={<Supplier />} />
  <Route path="seasonal-discounts" element={<SeasonalDiscounts />} />
  <Route path="emi-settings" element={<EmiSettings />} /> {/* Added route for EMI Settings */}

</Route>
        {/* Billing Area Route */}
        <Route
          path="/billing"
          element={
            <ProtectedRoute>
              <BillingArea />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
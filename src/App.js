import logo from './logo.svg';
import './App.css';

import "bootstrap/dist/css/bootstrap.min.css";
 import Login from './Pages/Login';
 import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './Pages/Home';
import Register from './Pages/Register';
import UserProvider from './Context/userProvider';
import AdminDashboard from './Pages/admin/AdminDashboard';
import UserDashborad from './Pages/user/UserDashborad';
import CounterDashboard from './Pages/counter/CounterDashboard';
import ProtectedRoute from './routes/PrivateRoute';
import UpdateProfile from './Pages/user/UpdateProfile';
import UserDashboard from './Pages/user/UserDashborad';
import TokenList from './Pages/user/TokenList';
import MyTokensPage from './Pages/user/MyTokenPage';
import Contact from './Pages/Contact';
import About from './Pages/About';
import Service from './Pages/Service';
 
function App() {
  return (
    <UserProvider> 
     <BrowserRouter>

 
  <Routes>
 
<Route  path='/' element={<Home/>}  /> 
<Route  path='/contact' element={<Contact/>}  />  
<Route  path='/about' element={<About/>}  />  
<Route  path='/service' element={<Service/>}  />  



<Route  path='/login' element={<Login/>}  />
<Route  path='/register' element={<Register/>}  />



<Route 
  path="/user/dashboard" 
  element={
    <ProtectedRoute allowedRole="NORMAL_USER">
      <UserDashborad />
    </ProtectedRoute>
  } 
/>  



<Route 
  path="/admin/dashboard" 
  element={
    <ProtectedRoute allowedRole="ADMIN">
      <AdminDashboard />
    </ProtectedRoute>
  } 
/> 
               
<Route 
  path="/counter/dashboard" 
  element={
    <ProtectedRoute allowedRole="COUNTER_STAFF">
      <CounterDashboard />
    </ProtectedRoute>
  } 
/>

<Route path="/update-profile" element={<UpdateProfile />} />
 
   <Route path="/user/tokens" element={<MyTokensPage />} />

      {/* <Route path="/user/tokens" element={<MyTokensPage />} /> */}



 
   </Routes>
  </BrowserRouter>
  </UserProvider>
   
   );
}
 

 

export default App;

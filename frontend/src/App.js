
import './App.css';
import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/home';
import Signup from './pages/authentication/signup';
import { useAuthContext } from './context/AuthContext';
import Login from './pages/authentication/signin';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const { authUser } = useAuthContext();
  return (
    <div className="App">
      <Routes>
        <Route path='/' element={authUser ? <Home /> : <Navigate to="/login" />} />
        <Route path='/login' element={authUser ? <Navigate to="/" /> : <Login />} />
        <Route path='/signup' element={authUser ? <Navigate to="/" /> : <Signup />} />
      </Routes>
    </div>
  );
}

export default App;

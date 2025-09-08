import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Login } from './pages/Login/Login';
import './App.css'
import { Dashboard } from './pages/Dashboard/Dashboard';
import { ProtectedRoute } from './components/ProtectedRoute/ProtectedRoute';
import { Navbar } from './components/Navbar/Navbar';
import { Usuario } from './pages/Usuario/Usuario';
import { CreateEndereco } from './pages/CreateEndereco/CreateEndereco';
import { CreateUsuario } from './pages/CreateUsuario/CreateUsuario';

const App = () => {

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={ <ProtectedRoute requiredRole={true}> <Dashboard /> </ProtectedRoute> } />
        <Route path="/usuario/:id" element={ <ProtectedRoute> <Usuario /> </ProtectedRoute> } />
        <Route path="/usuario/criar" element={ <ProtectedRoute requiredRole={true}> <CreateUsuario /> </ProtectedRoute> } />
        <Route path="/usuario/editar/:id" element={ <ProtectedRoute requiredRole={true}> <CreateUsuario /> </ProtectedRoute> } />
        <Route path="/usuario/delete" element={ <ProtectedRoute requiredRole={true}> <Dashboard /> </ProtectedRoute> } />
        <Route path="/endereco/criar/:userId" element={ <ProtectedRoute> <CreateEndereco /> </ProtectedRoute> } />
        <Route path="/endereco/editar/:userId/:enderecoId" element={ <ProtectedRoute requiredRole={true}> <CreateEndereco /> </ProtectedRoute> } />
        <Route path="*" element={<Login />} />
      </Routes>
    </Router>
  )
}
 export {App};
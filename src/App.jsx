
import { Routes, Route } from 'react-router-dom'

import LayoutPrincipal from './Layout/LayoutPrincipal'
import Home from './Screens/Home/Home'
import CortinasMetalicas from './Screens/Productos/CortinasMetalicas'
import Automatizaciones from './Screens/Automatizaciones/Automatizaciones'
import Contacto from './Screens/Contacto/Contacto'
import Galeria from './Screens/Galeria/Galeria'

import EquiposParalelos from './Screens/EquiposParalelos/EquiposParalelos'
import EquiposSemiblindados from './Screens/EquiposSemiblindados/EquiposSemiblindados'
import EquiposBlindados from './Screens/EquiposBlindados/EquiposBlindados'
import EquipoLevadizo from './Screens/EquipoLevadizo/EquipoLevadizo'

function App() {
  return (
    <Routes>
      <Route element={<LayoutPrincipal />}>

        {/* FAMILIAS DE MOTORES */}
        <Route
          path="/Automatismos/Paralelos"
          element={<EquiposParalelos />}
        />

        <Route
          path="/Automatismos/Semiblindados"
          element={<EquiposSemiblindados />}
        />

        <Route
          path="/Automatismos/Blindados"
         element={<EquiposBlindados />}
        />

        <Route
          path="/Automatismos/Levadizos"
        element={<EquipoLevadizo />}
        />

        {/* PÁGINAS PRINCIPALES */}
        <Route path="/" element={<Home />} />
        <Route path="/Cortinas" element={<CortinasMetalicas />} />
        <Route path="/Automatismos" element={<Automatizaciones />} />
        <Route path="/Contacto" element={<Contacto />} />
        <Route path="/Galeria" element={<Galeria />} />

      </Route>
    </Routes>
  )
}

export default App

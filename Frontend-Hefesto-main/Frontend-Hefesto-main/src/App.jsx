import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import CompilerPage from './pages/CompilerPage'
import ForjaPage from './pages/ForjaPage'
import Settings from './pages/Settings'
import LoginPage from './pages/LoginPage'
import ProtectedRoute from './components/Auth/ProtectedRoute'
import { ThemeProvider } from './context/ThemeContext'
import { AuthProvider } from './context/AuthContext'
import ProjectsPage from './pages/ProjectsPage'

const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: '/',
        element: <MainLayout />,
        children: [
          { index: true, element: <CompilerPage /> },
          { path : 'proyectos', element: <ProjectsPage/> },
          { path: 'forja', element: <ForjaPage /> },
          { path: 'configuracion', element: <Settings /> },
        ],
      },
    ],
  },
])

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <RouterProvider router={router} />
      </ThemeProvider>
    </AuthProvider>
  )
}

export default App
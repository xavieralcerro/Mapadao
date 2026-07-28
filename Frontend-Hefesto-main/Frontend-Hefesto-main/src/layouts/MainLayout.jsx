import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar/Navbar'
import Sidebar from '../components/Sidebar/Sidebar'
import { CompilerProvider } from '../context/CompilerContext'
import { ProjectsProvider } from '../context/ProjectsContext'
import './MainLayout.css'

function MainLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(false)

  return (
    <CompilerProvider>
      <ProjectsProvider>
        <div className={'hf-shell' + (isCollapsed ? ' hf-shell-collapsed' : '')}>
          <Sidebar
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
            isCollapsed={isCollapsed}
            onToggleCollapse={() => setIsCollapsed((c) => !c)}
          />
          <div className="hf-main">
            <Navbar onToggleSidebar={() => setIsSidebarOpen((o) => !o)} />
            <main className="hf-content">
              <Outlet />
            </main>
          </div>
        </div>
      </ProjectsProvider>
    </CompilerProvider>
  )
}

export default MainLayout
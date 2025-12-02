import './App.css';
import {
  Routes,
  Route,
  NavLink,
  useLocation,
} from 'react-router-dom';
import HomePage from './home/HomePage';
import ProjectsPage from './projects/ProjectsPage';
import ProjectPage from './projects/ProjectPage';

function App() {
  const location = useLocation();
  
  return (
    <>
      <header className="sticky">
        <span className="logo">
          <img src="/assets/logo-3.svg" alt="logo" width="49" height="99" />
        </span>
        <NavLink to="/" className="button rounded">
          <span className="icon-home"></span>
          Home
        </NavLink>
        <NavLink to="/projects" className="button rounded">
          Projects
        </NavLink>
      </header>
      <div className="container">
            <div>
              <Routes location={location}>
                <Route path="/" element={<HomePage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/projects/:id" element={<ProjectPage />} />
              </Routes>
            </div>

      </div>
    </>
  );
}

export default App;
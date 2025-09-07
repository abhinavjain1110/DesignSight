/* import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Project from "./pages/Project";
import Export from "./pages/Export";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/project/:imageId" element={<Project />} />
        <Route path="/export/:imageId/:role" element={<Export />} />
      </Routes>
    </Router>
  );
}

export default App;
 */
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Project from './pages/Project';
import Export from './pages/Export';


function App() {
return (
<Router>
<Routes>
<Route path="/" element={<Home />} />
<Route path="/project/:imageId" element={<Project />} />
<Route path="/export/:imageId" element={<Export />} />
</Routes>
</Router>
);
}


export default App;
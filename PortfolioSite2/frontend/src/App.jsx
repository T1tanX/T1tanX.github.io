import { BrowserRouter, Route, Routes } from "react-router-dom";
import Index from "./Index";
import Projecten from "./Projecten";
import Blog from "./Blog";
import Contact from "./Contact";
import Profiel from "./Profiel";
import Auth from "./Auth";
import Edit from "./Edit"

function App() {
  return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/projecten" element={<Projecten />} />
          <Route path="/blogs" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/profiel" element={<Profiel />} />
            <Route path="/login" element={<Auth/>} />
            <Route path="/edit" element={<Edit/>} />
        </Routes>
      </BrowserRouter>
  );
}

export default App;
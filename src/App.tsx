import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import IAs from "./pages/IAs";
import Users from "./pages/Users";
import Data from "./pages/Data";
import Chatbot from "./pages/Chatbot";
import Integrations from "./pages/Integrations";
import Library from "./pages/Library";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/ias" element={<IAs />} />
        <Route path="/users" element={<Users />} />
        <Route path="/data" element={<Data />} />
        <Route path="/chatbot" element={<Chatbot />} />
        <Route path="/integrations" element={<Integrations />} />
        <Route path="/library" element={<Library />} />
      </Routes>
    </Layout>
  );
}

export default App;

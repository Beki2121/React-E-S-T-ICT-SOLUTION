import React from "react";
import "animate.css/animate.min.css";
import "aos/dist/aos.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home/Home"; 
import About from "./components/About/About"; 
import EnterpriseNetwork from "./components/Service-one/EnterpriseNetworkSolutions"; 
import ICTConsultancy from "./components/Service-two/ICTConsultancyServices";
import ManagedICT from "./components/Service-three/ManagedICTServices";
import DataCenter from "./components/Service-four/DataCenterFacilitySolutions";
import Training from "./components/Service-five/TrainingAndCapacityBuilding";
import Projects from "./components/Projects/Projects"; 
import Contact from "./components/Contact/Contact"; 
import NotFound from "./components/404/NotFound"; 
import SharedLayout from "./components/SharedLayout/SharedLayout"; 

function App() {
  return (    
      <Routes>
        <Route path="/" element={<SharedLayout />}>
          <Route path="/" element={<Home />} end />
          <Route path="/about" element={<About />} />
          <Route
            path="/services/enterprise-network"
            element={<EnterpriseNetwork />}
          />
          <Route
            path="/services/ict-consultancy"
            element={<ICTConsultancy />}
          />
          <Route path="/services/managed-ict" element={<ManagedICT />} />
          <Route path="/services/data-center" element={<DataCenter />} />
          <Route path="/services/training" element={<Training />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
  );
}

export default App;

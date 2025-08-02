import React from 'react';
import { Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import GetStarted from './pages/GetStarted';
import BusinessAddress from './pages/BusinessAddress';
import BusinessVerification from './pages/BusinessVerification';
import BeneficialOwners from './pages/BeneficialOwners';
import LeadershipDetails from './pages/LeadershipDetails';
import AdditionalInformation from './pages/AdditionalInformation';
import AdditionalInformationMore from './pages/AdditionalInformationMore';
import ExecutiveDetails from './pages/ExecutiveDetails';

function App() {
  return (
    <Routes>
      <Route path="/" element={<GetStarted />} />
      <Route path="/business-address" element={<BusinessAddress />} />
      <Route path='/businessVerification' element={<BusinessVerification />} />
      <Route path='/beneficial-owners' element={<BeneficialOwners />} />
      <Route path='/executive-details' element={<ExecutiveDetails />} />
      <Route path="/leadership-details" element={<LeadershipDetails />} />
      <Route path='/additional-information' element={<AdditionalInformation />} />
      <Route path='/additional-more-information' element={<AdditionalInformationMore />} />
    </Routes>

  );
}

export default App;

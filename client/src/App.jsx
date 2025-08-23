import React from 'react';
import AppRoutes from './routes/AppRoutes';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import { BrowserRouter as Router } from 'react-router-dom';


function App() {
  return (
    <Router>
      <div className="flex flex-col h-screen">
        <Header />
        <div className="flex flex-1">
          <Sidebar />
          <main className="flex-1 p-4">
            <AppRoutes />
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;

import React from 'react';
import Standings from './components/Standings';

const App: React.FC = () => {
  return (
    <div>
      <Standings leagueId="1" /> {/* Replace with actual La Liga ID */}
    </div>
  );
};

export default App;
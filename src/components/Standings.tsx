import React from 'react';
import useStandings from '../hooks/useStandings';

const Standings: React.FC<{ leagueId: string }> = ({ leagueId }) => {
  const { standings, loading, error } = useStandings(leagueId);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div>
      <h1>La Liga Standings</h1>
      <table>
        <thead>
          <tr>
            <th>Team</th>
            <th>Points</th>
            {/* Add other headers as needed */}
          </tr>
        </thead>
        <tbody>
          {standings.map((standing) => (
            <tr key={standing.team}>
              <td>{standing.team}</td>
              <td>{standing.points}</td>
              {/* Add other fields as needed */}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Standings;
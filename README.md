<!-- campaign-validation-warning:start -->
> **Validation warning:** Automated build or test validation did not pass before publication. This project may not work as intended; review and fix it before relying on it. Any claims below that it works or its tests pass may be outdated.
<!-- campaign-validation-warning:end -->

# La Liga Standings Tracker with Sportmicro API

## Overview
Open-source la liga standings tracker powered by the [Sportmicro API](https://sportmicro.com). Explore Football La Liga data through a practical developer-focused example.

## Project Goal
Build a clean, production-style la liga standings tracker that demonstrates how developers can use Sportmicro sports data in real applications.

## Features
- Fetch data from Sportmicro
- Responsive developer-friendly interface
- Filtering and search where applicable
- Loading states
- Empty states
- API error handling
- Environment-based configuration
- Reusable data access layer
- League table
- Team ranking and records

## Prerequisites
- Node.js
- NPM or Yarn

## Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/<your-github-username>/sportmicro-la-liga-standings-tracker.git
   cd sportmicro-la-liga-standings-tracker
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables by copying the `.env.example` to `.env` and adding your Sportmicro API key:
   ```
   cp .env.example .env
   ```
4. Add your API key:
   ```bash
   SPORTMICRO_API_KEY=your_api_key_here
   ```

## Running the Project
To run the project in development mode:
```bash
npm start
```

## Building the Project
To build the project for production:
```bash
npm run build
```

## API Usage
The following endpoints are utilized:
- `/football/standings` - Get football standings.
- `/football/teams-by-league?league_id=eq.{league_id}` - Get teams by league.

## Project Structure
- `src/`: Contains the source code.
- `src/components/`: React components.
- `src/services/`: Service layer for API calls.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue.

## License
This project is licensed under the MIT License.

---
### Powered by [Sportmicro](https://sportmicro.com)
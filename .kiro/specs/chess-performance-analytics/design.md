# Chess Performance Analytics System - Design Document

## Project Overview

### Problem Statement

Chess players lack comprehensive tools to analyze their game performance using objective engine evaluation. While Chess.com provides basic statistics, players need deeper insights into move quality, pattern recognition, and performance trends to improve their gameplay systematically.

### Objectives

- Provide objective analysis of chess games using Stockfish engine evaluation
- Generate comprehensive performance metrics and visualizations
- Enable trend analysis across multiple games and time periods
- Deliver insights suitable for both casual players and serious chess students
- Create a scalable system architecture for academic and professional demonstration

### Target Users

- **Chess Students**: Players seeking to improve through objective analysis
- **Chess Coaches**: Instructors needing detailed performance data for students
- **Academic Researchers**: Scholars studying chess performance and decision-making
- **Software Engineers**: Professionals evaluating system architecture and implementation

### Scope and Limitations

**In Scope:**

- Chess.com game data analysis via public API
- PGN parsing and move evaluation using Stockfish
- Statistical analysis and trend visualization
- Web-based dashboard interface
- Modular, scalable architecture

**Out of Scope:**

- Real-time game analysis during play
- Integration with other chess platforms (Lichess, FICS)
- Advanced AI recommendations beyond basic statistics
- Mobile application development (future enhancement)
- Multiplayer or social features

## System Architecture

### High-Level Architecture

The system follows a microservices architecture with four primary components:

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend API   │    │   Analysis      │
│   (React SPA)   │◄──►│   (Node.js)     │◄──►│   Engine        │
│                 │    │                 │    │   (Stockfish)   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                │
                                ▼
                       ┌─────────────────┐
                       │   Database      │
                       │   (PostgreSQL)  │
                       └─────────────────┘
                                │
                                ▼
                       ┌─────────────────┐
                       │   External API  │
                       │   (Chess.com)   │
                       └─────────────────┘
```

### Data Flow Between Components

1. **User Input**: Frontend captures Chess.com username
2. **API Request**: Backend fetches player data from Chess.com API
3. **Data Processing**: Backend parses PGN files and queues analysis jobs
4. **Engine Analysis**: Stockfish evaluates positions and calculates move quality
5. **Data Storage**: Analysis results stored in PostgreSQL database
6. **Visualization**: Frontend retrieves processed data and renders charts
7. **User Interaction**: Dashboard provides filtering and drill-down capabilities

### Architecture Justification

- **Microservices**: Enables independent scaling and development of components
- **Separation of Concerns**: Clear boundaries between data fetching, analysis, and presentation
- **Asynchronous Processing**: Queue-based analysis prevents UI blocking
- **Stateless Design**: Facilitates horizontal scaling and load balancing
- **API-First**: Enables future mobile app or third-party integrations

## Technology Stack

### Frontend Technologies

- **React 18**: Component-based UI with hooks for state management
  - _Why_: Mature ecosystem, excellent performance, strong TypeScript support
- **TypeScript**: Static typing for improved code quality and developer experience
  - _Why_: Catches errors at compile-time, improves maintainability
- **Chart.js with React-Chartjs-2**: Interactive data visualization
  - _Why_: Lightweight, customizable, excellent performance for time-series data
- **Tailwind CSS**: Utility-first CSS framework
  - _Why_: Rapid development, consistent design system, small bundle size
- **React Query**: Server state management and caching
  - _Why_: Optimistic updates, background refetching, error handling

### Backend Technologies

- **Node.js with Express**: RESTful API server
  - _Why_: JavaScript ecosystem consistency, excellent async I/O performance
- **TypeScript**: Type safety for backend development
  - _Why_: Shared types between frontend/backend, improved reliability
- **Bull Queue**: Redis-based job queue for analysis tasks
  - _Why_: Reliable job processing, retry mechanisms, progress tracking
- **Prisma ORM**: Database access layer with type safety
  - _Why_: Type-safe queries, migration management, excellent TypeScript integration

### Database

- **PostgreSQL**: Primary data store
  - _Why_: ACID compliance, JSON support, excellent performance for analytical queries
- **Redis**: Caching and job queue storage
  - _Why_: High-performance in-memory storage, pub/sub capabilities

### Chess Engine

- **Stockfish** (Native): High-performance native binary with MultiPV support
  - _Why_: Strongest open-source engine, UCI protocol support, allows concurrent line evaluation

### External APIs

- **Chess.com Public API**: Game data source
  - _Why_: Comprehensive data, reliable service, no authentication required for public data

### Development Tools

- **Vite**: Frontend build tool and development server
  - _Why_: Fast hot reload, optimized builds, excellent TypeScript support
- **Jest**: Testing framework for unit and integration tests
  - _Why_: Comprehensive testing utilities, snapshot testing, mocking capabilities
- **Docker**: Containerization for consistent deployment
  - _Why_: Environment consistency, easy deployment, service isolation
- **ESLint + Prettier**: Code quality and formatting
  - _Why_: Consistent code style, error prevention, team collaboration

## Functional Requirements

### User Inputs (Chess.com Username)

- Single username input field with validation
- Support for batch analysis of multiple usernames
- Username format validation and existence checking
- Rate limiting to prevent API abuse

### Game Data Fetching

- Retrieve player profile and game archives from Chess.com API
- Handle pagination for players with extensive game histories
- Support filtering by time control, date range, and game outcome
- Implement exponential backoff for API rate limiting

### PGN Parsing

- Parse standard PGN format including headers and move text
- Extract game metadata (players, ratings, time control, date)
- Convert algebraic notation to internal move representation
- Handle variations and comments (extract main line only)
- Validate move legality and game integrity

### Engine-Based Move Evaluation

- Initialize Stockfish engine with configurable depth and time limits
- Evaluate each position after every move
- Calculate centipawn loss for each move compared to engine recommendation
- Handle engine errors and timeouts gracefully
- Support parallel analysis for multiple games

### Accuracy and Blunder Classification

- **BRILLIANT (!!)**: Strong pieces/material sacrifice that maintains or improves advantage.
- **GREAT (!)**: A critical "only move" or game-altering winning decision.
- **BEST (⭐)**: Matching the engine's top-recommended move.
- **BOOK (📖)**: Established opening theory.
- **EXCELLENT (👍)**: Move within a very small $\Delta E$ from the best move.
- **GOOD (✅)**: Solid move with minimal impact on winning probability.
- **INACCURACY (?!)**: Suboptimal move leading to a noticeable drop in evaluation.
- **MISTAKE (?)**: Significant error that changes the character of the position.
- **MISS (❌)**: Failing to find a significantly better alternative.
- **BLUNDER (??)**: Catastrophic error losing significant material or the game.

### Statistical Aggregation

- Overall accuracy score: `100 - (total_centipawn_loss / total_moves)`
- Average centipawn loss per move
- Blunder rate, mistake rate, inaccuracy rate
- Performance trends over time periods
- Comparison by time control and color (White/Black)

### Data Visualization

- Line charts for accuracy trends over time
- Bar charts for move classification distribution
- Heatmaps for performance by opening or time of day
- Interactive filtering and drill-down capabilities
- Export functionality for charts and raw data

## Non-Functional Requirements

### Performance

- **Response Time**: API responses < 200ms for cached data, < 2s for new analysis
- **Throughput**: Support 100 concurrent users analyzing games
- **Analysis Speed**: Process 40-move game in < 30 seconds with depth 15
- **Database Queries**: Complex analytical queries < 1s response time

### Scalability

- **Horizontal Scaling**: Support multiple backend instances behind load balancer
- **Database Scaling**: Read replicas for analytical queries
- **Queue Scaling**: Multiple worker processes for analysis jobs
- **Caching Strategy**: Redis caching for frequently accessed data

### Reliability

- **Uptime**: 99.5% availability target
- **Error Recovery**: Automatic retry for failed analysis jobs
- **Data Integrity**: ACID transactions for critical operations
- **Graceful Degradation**: System remains functional if engine temporarily unavailable

### Security

- **Input Validation**: Sanitize all user inputs to prevent injection attacks
- **Rate Limiting**: Prevent API abuse and DoS attacks
- **Data Encryption**: HTTPS for all client-server communication
- **Access Control**: User session management and data isolation

### Maintainability

- **Code Quality**: 80%+ test coverage, TypeScript strict mode
- **Documentation**: Comprehensive API documentation with OpenAPI
- **Monitoring**: Application metrics and error tracking
- **Deployment**: Automated CI/CD pipeline with Docker containers

## API Design (High Level)

### Major API Endpoints

#### User Management

- `POST /api/users/analyze` - Initiate analysis for Chess.com username
- `GET /api/users/{userId}/status` - Check analysis progress
- `GET /api/users/{userId}/games` - Retrieve analyzed games list

#### Game Analysis

- `GET /api/games/{gameId}` - Retrieve specific game analysis
- `GET /api/games/{gameId}/moves` - Get detailed move-by-move analysis
- `POST /api/games/batch-analyze` - Queue multiple games for analysis

#### Statistics

- `GET /api/stats/{userId}/summary` - Overall performance statistics
- `GET /api/stats/{userId}/trends` - Performance trends over time
- `GET /api/stats/{userId}/openings` - Performance by opening

#### System

- `GET /api/health` - System health check
- `GET /api/metrics` - System performance metrics

### Input/Output Data Formats

#### Analysis Request

```json
{
  "username": "string",
  "timeControls": ["blitz", "rapid", "classical"],
  "dateRange": {
    "start": "2024-01-01",
    "end": "2024-12-31"
  },
  "maxGames": 100
}
```

#### Game Analysis Response

```json
{
  "gameId": "string",
  "metadata": {
    "white": "string",
    "black": "string",
    "result": "string",
    "timeControl": "string",
    "date": "string"
  },
  "analysis": {
    "accuracyScore": 85.5,
    "totalMoves": 42,
    "centipawnLoss": 156,
    "moveClassification": {
      "excellent": 15,
      "good": 18,
      "inaccuracies": 6,
      "mistakes": 2,
      "blunders": 1
    }
  }
}
```

### Error Handling Strategy

- **HTTP Status Codes**: Standard codes (400, 401, 404, 429, 500)
- **Error Response Format**: Consistent JSON structure with error codes and messages
- **Retry Logic**: Exponential backoff for transient failures
- **Circuit Breaker**: Prevent cascade failures when external services are down
- **Logging**: Structured logging for debugging and monitoring

## Data Model Design

### Game Entity Structure

```typescript
interface Game {
  id: string;
  chesscomId: string;
  userId: string;
  white: Player;
  black: Player;
  result: GameResult;
  timeControl: TimeControl;
  date: Date;
  pgn: string;
  analysisStatus: AnalysisStatus;
  createdAt: Date;
  updatedAt: Date;
}

interface Player {
  username: string;
  rating: number;
  color: "white" | "black";
}
```

### Move Analysis Structure

```typescript
interface MoveAnalysis {
  id: string;
  gameId: string;
  moveNumber: number;
  color: "white" | "black";
  move: string;
  fen: string;
  evaluationBefore: number;
  evaluationAfter: number;
  centipawnLoss: number;
  classification: MoveClassification;
  engineDepth: number;
  analysisTime: number;
}

enum MoveClassification {
  BRILLIANT = "brilliant",
  GREAT = "great",
  BEST = "best",
  BOOK = "book",
  EXCELLENT = "excellent",
  GOOD = "good",
  INACCURACY = "inaccuracy",
  MISTAKE = "mistake",
  MISS = "miss",
  BLUNDER = "blunder",
}
```

### Player Statistics Structure

```typescript
interface PlayerStatistics {
  id: string;
  userId: string;
  timeControl: TimeControl;
  totalGames: number;
  averageAccuracy: number;
  averageCentipawnLoss: number;
  blunderRate: number;
  mistakeRate: number;
  inaccuracyRate: number;
  winRate: number;
  lastUpdated: Date;
}
```

## Analysis Logic (No Code)

### Centipawn Loss Calculation

1. **WDL Model Conversion**: Centipawns are converted to Expected Points ($E$): $E = 1 / (1 + 10^{-cp/400})$
2. **Probability Delta**: Move quality is measured by $\Delta E = E_{best} - E_{played}$
3. **MultiPV Identification**: Engine determines the top $N$ moves simultaneously
4. **Sacrifice Detection**: High centipawn loss moves are checked for material loss vs positional gain
5. **Perspective Adjustment**: Evaluations are always normalized to the active player's perspective

### Move Classification Thresholds

- **Excellent (≤10cp)**: Move matches or nearly matches engine recommendation
- **Good (11-25cp)**: Solid move with minimal evaluation loss
- **Inaccuracy (26-99cp)**: Suboptimal but not significantly harmful
- **Mistake (100-299cp)**: Poor move that loses clear advantage
- **Blunder (≥300cp)**: Severe error losing significant material or position

### Accuracy Score Computation Logic

1. **Base Formula**: `accuracy = 100 - (total_centipawn_loss / total_moves)`
2. **Weighted Calculation**: Consider move difficulty and position complexity
3. **Normalization**: Ensure scores remain within 0-100 range
4. **Time Control Adjustment**: Account for different time pressures
5. **Opening Exclusion**: Optionally exclude book moves from calculation

## Frontend Dashboard Design

### Pages and Components

#### Main Dashboard

- **Header**: Navigation, user profile, settings
- **Summary Cards**: Key metrics (accuracy, games analyzed, improvement trend)
- **Quick Actions**: Analyze new username, refresh data, export reports

#### Analysis Overview

- **Game List**: Sortable table with basic game information and scores
- **Filter Panel**: Time control, date range, opponent rating filters
- **Bulk Actions**: Select multiple games for comparison or export

#### Detailed Game View

- **Game Header**: Players, ratings, result, time control, date
- **Move Timeline**: Interactive move-by-move analysis with classifications
- **Position Viewer**: Chess board showing critical positions
- **Statistics Panel**: Game-specific metrics and comparisons

#### Performance Trends

- **Accuracy Chart**: Line graph showing accuracy over time
- **Move Distribution**: Pie chart of move classifications
- **Comparative Analysis**: Performance by time control, color, opponent strength

### Charts and Visualizations

- **Line Charts**: Accuracy trends, rating progression over time
- **Bar Charts**: Move classification distribution, performance by opening
- **Heatmaps**: Performance by time of day, day of week
- **Scatter Plots**: Accuracy vs opponent rating correlation
- **Box Plots**: Accuracy distribution across different time controls

### User Interaction Flow

1. **Landing**: User enters Chess.com username
2. **Processing**: Progress indicator shows analysis status
3. **Overview**: Summary dashboard with key insights
4. **Exploration**: Drill down into specific games or time periods
5. **Comparison**: Compare performance across different dimensions
6. **Export**: Download reports or share insights

## Testing Strategy

### Unit Testing

- **Component Testing**: React components with React Testing Library
- **Service Testing**: Business logic and API service functions
- **Utility Testing**: PGN parsing, move validation, statistical calculations
- **Engine Integration**: Mock Stockfish responses for consistent testing
- **Coverage Target**: 80% code coverage minimum

### Integration Testing

- **API Testing**: End-to-end API workflows with test database
- **Database Testing**: Data persistence and query performance
- **External API Testing**: Chess.com API integration with mock responses
- **Queue Testing**: Job processing and error handling scenarios

### Performance Testing

- **Load Testing**: Simulate concurrent users analyzing games
- **Stress Testing**: System behavior under resource constraints
- **Engine Performance**: Analysis speed with different depth settings
- **Database Performance**: Query optimization for large datasets
- **Memory Testing**: Monitor memory usage during batch processing

## Deployment Strategy

### Local Development Setup

- **Docker Compose**: Multi-container development environment
- **Hot Reload**: Vite for frontend, nodemon for backend
- **Database Seeding**: Sample data for development and testing
- **Environment Variables**: Configuration management for different environments

### Cloud Deployment (Optional)

- **Container Registry**: Docker images stored in cloud registry
- **Orchestration**: Kubernetes or Docker Swarm for container management
- **Load Balancing**: Distribute traffic across multiple backend instances
- **Database**: Managed PostgreSQL service with automated backups
- **Monitoring**: Application performance monitoring and alerting

### CI/CD Considerations

- **Automated Testing**: Run full test suite on every commit
- **Code Quality**: ESLint, Prettier, and TypeScript checks
- **Security Scanning**: Dependency vulnerability scanning
- **Deployment Pipeline**: Automated deployment to staging and production
- **Rollback Strategy**: Quick rollback capability for failed deployments

## Future Enhancements

### AI-Based Recommendations

- **Pattern Recognition**: Identify recurring tactical and positional themes
- **Weakness Analysis**: Highlight specific areas for improvement
- **Training Suggestions**: Recommend puzzles or studies based on analysis
- **Comparative Learning**: Compare with similar-rated players' games

### Opening Repertoire Suggestions

- **Opening Analysis**: Performance statistics by opening variation
- **Repertoire Gaps**: Identify underperformed or missing openings
- **Study Recommendations**: Suggest opening lines for improvement
- **Trend Analysis**: Track opening performance over time

### Mobile App Support

- **React Native**: Cross-platform mobile application
- **Offline Analysis**: Local game analysis without internet connection
- **Push Notifications**: Analysis completion and insight alerts
- **Mobile-Optimized UI**: Touch-friendly interface design

## Correctness Properties

### Property 1: PGN Parsing Accuracy

**Validates: Requirements 2.1, 2.2, 2.3**
For any valid PGN string, the parser must extract all moves and metadata without loss of information, and the extracted moves must represent a legal chess game.

### Property 2: Engine Evaluation Consistency

**Validates: Requirements 3.1, 3.2**
For any given chess position, multiple evaluations by the Stockfish engine with identical parameters must return consistent centipawn values within acceptable tolerance (±5 centipawns).

### Property 3: Move Classification Correctness

**Validates: Requirements 3.3**
For any move with calculated centipawn loss, the classification (excellent/good/inaccuracy/mistake/blunder) must correspond to the correct threshold range as defined in the analysis logic.

### Property 4: Statistical Aggregation Accuracy

**Validates: Requirements 4.1, 4.2**
For any set of analyzed games, the calculated accuracy scores and move distribution percentages must mathematically correspond to the sum of individual move evaluations.

### Property 5: Data Integrity Preservation

**Validates: Requirements 6.2, 6.5**
All database operations must maintain ACID properties, ensuring that partial failures do not result in inconsistent data states, and all stored game data must remain retrievable and uncorrupted.

### Property 6: API Response Consistency

**Validates: Requirements 7.1, 7.2**
All API endpoints must return responses conforming to their defined schemas, and identical requests must produce identical responses when underlying data has not changed.

### Property 7: Security Input Validation

**Validates: Requirements 8.2**
All user inputs must be validated and sanitized, ensuring that no malicious input can cause system compromise, data corruption, or unauthorized access to other users' data.

### Property 8: Performance Bounds Compliance

**Validates: Requirements Performance**
System response times must remain within specified bounds under normal load conditions, and resource usage must not exceed defined limits during typical operation scenarios.

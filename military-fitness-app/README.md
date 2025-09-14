# 🎖️ Military Fitness Bootcamp Challenge

A gamified strength & endurance mobile app inspired by basic military training, built with React Native, Expo, and TypeScript.

## 🎯 Product Overview

Military Fitness Bootcamp Challenge transforms fitness into an engaging military-inspired journey. Users complete daily missions (push-ups, sprints, rucking), earn ranks, collect badges, join platoons, and compete on leaderboards while building discipline and strength.

### Key Features

- **Daily Missions**: Push-ups, sprints, rucking with a backpack, intervals, core workouts
- **Rank Progression**: Recruit → Private → Corporal → Sergeant → Lieutenant → Captain → Major → Colonel
- **Badge System**: Earn achievements for milestones, consistency, and performance
- **Streak System**: Build discipline with daily mission streaks and grace day protection
- **Rucking Focus**: Advanced GPS tracking for weighted march training
- **Social Features**: Join platoons, compete on leaderboards, weekly challenges
- **Adaptive Difficulty**: Mission targets scale based on user level and performance

## 🛠️ Tech Stack

- **Frontend**: React Native with Expo, TypeScript
- **Navigation**: React Navigation (Stack & Bottom Tabs)
- **State Management**: Zustand with AsyncStorage persistence
- **Database**: SQLite with planned sync capabilities
- **UI Components**: Custom component library with tactical design theme
- **Location**: Expo Location for GPS tracking
- **Testing**: Jest with TypeScript support
- **Styling**: React Native StyleSheet with semantic color tokens

## 📱 Architecture

```
military-fitness-app/
├── app/                    # Navigation and screens
│   ├── screens/           # Main application screens
│   └── navigation/        # Navigation configuration
├── features/              # Feature-specific modules
│   ├── missions/          # Mission management
│   ├── rucking/          # GPS-based rucking features
│   ├── ranks/            # Rank progression system
│   ├── badges/           # Achievement system
│   └── social/           # Platoons and leaderboards
├── core/                 # Core application logic
│   ├── auth/             # Authentication
│   ├── api/              # API layer
│   ├── database/         # SQLite schemas and types
│   ├── theme/            # Design system and themes
│   ├── i18n/             # Internationalization
│   └── store/            # Zustand state management
├── ui/                   # Reusable UI components
│   └── components/       # Component library
└── lib/                  # Utilities and algorithms
    ├── algorithms/       # Mission generation, streaks
    └── utils/           # Helper functions
```

## 🎨 Design System

### Color Palettes

The app features military-inspired color schemes optimized for readability:

#### Light Theme - "Camo Classic"
- **Primary**: Ranger Green (#2E4A3B)
- **Accent**: Safety Orange (#FF6A00) - for CTAs
- **Surface**: Sand (#E7E2D6)
- **Success**: OD Green (#3E6B4F)
- **Warning**: Amber (#F2A900)
- **Danger**: Signal Red (#C62828)

#### Dark Theme - "Night Ops"
- **Primary**: Forest (#2F5D47)
- **Accent**: Infrared (#FF3B30)
- **Surface**: Dark Gray (#151C19)
- **Background**: Near-Black (#0D1210)

### Key Components

- **MissionCard**: Displays mission details with progress indicators
- **ProgressRing**: Circular progress visualization with customizable colors
- **RankChip**: Military rank badges with appropriate iconography
- **StreakFlame**: Animated streak counter with intensity based on length

## 🏃‍♂️ Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm or yarn
- Expo CLI
- iOS Simulator or Android Emulator (for testing)

### Installation

1. **Clone the repository**
   ```bash
   git clone [repository-url]
   cd military-fitness-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on device/simulator**
   ```bash
   npm run ios     # iOS Simulator
   npm run android # Android Emulator
   npm run web     # Web browser
   ```

### Testing

Run the test suite:
```bash
npm test              # Run tests once
npm run test:watch    # Run tests in watch mode
npm run test:coverage # Generate coverage report
```

## 📊 Core Systems

### Mission Generation Algorithm

The app generates personalized daily missions using:
- **User Assessment**: Initial fitness test results
- **Progressive Overload**: Gradually increasing difficulty
- **Weekly Patterns**: Military-inspired training cycles
- **User Preferences**: Focus areas and available time

```typescript
// Example: Generate missions for intermediate user
const missions = generateDailyMissions({
  userId: 'user-123',
  userLevel: 'intermediate',
  preferences: {
    focusAreas: ['pushups', 'ruck', 'core'],
    availableDays: 5,
    sessionDuration: 45
  },
  currentStreak: 10,
  lastAssessment: {
    pushups2Min: 35,
    plankTime: 120,
    run1kmTime: 360
  }
}, '2024-01-15');
```

### Streak Management

Sophisticated streak system with:
- **Grace Days**: One forgiveness day per week
- **Progressive Bonuses**: XP multipliers for longer streaks
- **Motivational Messaging**: Context-aware encouragement
- **Penalty System**: Fair consequences for missed days

### Rank Progression

Military-style progression with:
- **8 Rank Levels**: Recruit through Colonel
- **XP Thresholds**: Clear advancement requirements
- **Milestone Rewards**: Bonus XP and badge unlocks
- **Visual Indicators**: Military-appropriate rank insignia

## 🔮 Planned Features

### Phase 2 - Social & Competition
- [ ] Real-time platoon chat
- [ ] Weekly squad challenges
- [ ] Global tournament system
- [ ] Achievement sharing

### Phase 3 - Advanced Training
- [ ] Custom workout builder
- [ ] Heart rate integration
- [ ] Nutrition tracking
- [ ] Sleep pattern analysis

### Phase 4 - Gamification+
- [ ] Equipment marketplace
- [ ] Training camp events
- [ ] Mentor system
- [ ] Advanced analytics dashboard

## 🛡️ Testing Strategy

The app includes comprehensive testing for:
- **Unit Tests**: Core algorithms and utilities
- **Component Tests**: UI component behavior
- **Integration Tests**: State management and data flow
- **E2E Tests**: Complete user workflows (planned)

Key test files:
- `__tests__/missionGenerator.test.ts` - Mission generation logic
- `__tests__/streakManager.test.ts` - Streak calculation and management

## 📚 Data Models

### Core Entities

```typescript
interface User {
  id: string;
  name: string;
  rank: string;
  xp: number;
  streak: number;
  settings: UserSettings;
}

interface Mission {
  id: string;
  userId: string;
  type: MissionType;
  target: number;
  unit: string;
  completed: boolean;
  score?: number;
}

interface RuckSession {
  id: string;
  distanceM: number;
  durationS: number;
  elevationM: number;
  packWeightKg: number;
  gpsTrack?: string;
}
```

## 🚀 Deployment

### Building for Production

1. **Build for iOS**
   ```bash
   expo build:ios
   ```

2. **Build for Android**
   ```bash
   expo build:android
   ```

3. **Web Deployment**
   ```bash
   expo build:web
   npm run web:deploy
   ```

## 🤝 Contributing

We welcome contributions! Please see our contributing guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass (`npm test`)
6. Commit your changes (`git commit -m 'Add amazing feature'`)
7. Push to the branch (`git push origin feature/amazing-feature`)
8. Open a Pull Request

### Code Style

- Use TypeScript for all new code
- Follow existing component patterns
- Write tests for new features
- Use semantic commit messages
- Ensure WCAG AA accessibility compliance

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🎖️ Acknowledgments

- Inspired by military fitness training programs
- Color palette based on tactical/military aesthetics
- Design principles from field manual typography
- Community feedback from fitness enthusiasts and military veterans

---

**Ready to start your fitness journey?**

Download Military Fitness Bootcamp Challenge and begin your transformation from Recruit to Colonel!

💪 **Stay Strong. Stay Disciplined. Stay Military Fit.** 💪
# My Native App — Restaurant Discovery UI

A React Native (TypeScript) mobile app UI for discovering restaurants, with a health-score angle: restaurants carry a score and grade so users can compare how healthy an option is before ordering.

It is a front-end build — screens, navigation, and components wired together with local sample data, ready to be connected to a real API.

## Screens & flow

Navigation is a native stack (`@react-navigation/native-stack`), starting at the splash screen:

```text
Splash → Welcome → Onboarding → Sign In / Sign Up / Forgot Password → Home → Restaurant detail
                                                                                 ↘ Profile
```

- **Splash & Welcome** — branded entry screens.
- **Onboarding** — swipeable carousel slides introducing health scores, meal tracking, and goal-based restaurant discovery.
- **Auth screens** — sign in, sign up, and forgot-password forms with shared form styling and social-login buttons (Google / Apple icons included).
- **Home** — search bar with live filtering by restaurant name, an Instagram-style stories row (`react-native-insta-story`), and a scrollable list of restaurant cards showing cover image, category, rating, delivery time/fee, and health score.
- **Restaurant detail** — full restaurant view (cover, score/grade, address, description, menu with prices) opened by restaurant id.
- **Profile** — grouped settings-style menu built from reusable menu components.

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | React Native 0.84 (bare CLI workflow, `android/` + `ios/` included) |
| Language | TypeScript |
| UI library | React 19 |
| Navigation | React Navigation 7 (native stack) |
| Icons | react-native-vector-icons (Material Icons) |
| Media / motion | react-native-insta-story, react-native-pager-view, react-native-snap-carousel, react-native-video, gesture handler |
| Tooling | Metro, Babel (module resolver with `@/` alias), ESLint, Prettier, Jest |

Restaurant and story data currently live locally in `src/components/home/helper.home.ts` as typed sample data — swapping in an API means replacing that one data source.

## Getting started

### Prerequisites

- Node.js ≥ 22.11
- React Native environment set up for Android and/or iOS — see the [official setup guide](https://reactnative.dev/docs/set-up-your-environment)

### Install

```bash
git clone https://github.com/aliashraftamim/my-native-app.git
cd my-native-app
npm install
```

For iOS, install CocoaPods dependencies (first clone, and after native dependency changes):

```bash
bundle install
bundle exec pod install --project-directory=ios
```

### Run

Start Metro:

```bash
npm start
```

Then, in a second terminal:

```bash
npm run android   # Android emulator / device
npm run ios       # iOS simulator / device
```

### Other scripts

```bash
npm run lint   # ESLint
npm test       # Jest
```

## Project structure

```text
.
├── App.tsx                     # NavigationContainer + root navigator
├── index.js                    # app entry (AppRegistry)
├── android/ · ios/             # native projects
├── constants/
│   └── sizes.ts
├── utils/
│   └── render-item.tsx
└── src/
    ├── assets/                 # icons, welcome image, screen logo
    ├── components/
    │   ├── carousel/           # onboarding carousel
    │   └── home/               # HomeTop (search + stories), HomeBody, RestaurantCard, sample data
    ├── navigation/
    │   ├── AppNavigator.tsx    # stack navigator (9 screens)
    │   └── types.ts            # RootStackParamList
    ├── screens/
    │   ├── splash/ · welcome/ · onboarding/
    │   ├── auth/               # SignIn, Signup
    │   ├── Forgotpass/
    │   ├── home/ · Restaurant/ · profile/
    │   └── shared/Auth/        # shared auth UI + styles
    └── styles/                 # global + form styles
```

## Author

Ali Ashraf — backend-heavy full-stack engineer.

Portfolio: [aliashraftamim.com](https://aliashraftamim.com)

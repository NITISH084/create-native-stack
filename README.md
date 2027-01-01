# Create Native Stack

An interactive CLI to scaffold modern React Native applications with Expo, authentication, styling, and subscriptions preconfigured.

**Start building your app, not your boilerplate.**

## Description

Create Native Stack is an opinionated CLI tool designed to help developers get started with React Native and Expo without spending hours configuring commonly used libraries and services.

It generates a TypeScript-based Expo application with file-based routing via Expo Router, styling via NativeWind, authentication via Supabase, and in-app purchases and subscriptions via RevenueCat.

The goal is to provide a practical foundation for building and monetizing mobile applications while giving developers full ownership of their code.

## Features

- Interactive project initialization
- TypeScript support
- File-based routing with Expo Router
- Tailwind CSS styling with NativeWind
- Supabase authentication
- Preconfigured sign-in and sign-up screens
- Persistent authentication sessions
- RevenueCat SDK and paywall integration
- Environment variable templates
- Package manager selection
- Organized and extensible project structure

## Getting Started

Once the package is published to npm, run:

```bash
npx create-native-stack@latest
```

Alternatively:

```bash
npm create native-stack@latest
```

The CLI will guide you through creating your project, selecting a package manager, installing dependencies, and configuring the application.

```text
┌  create-native-stack
│
◇  What is your project name?
│  my-app
│
◇  Which package manager do you like to use?
│  npm
│
●  Creating my-app...
│
└  Project created successfully!
```

Navigate to the generated project:

```bash
cd my-app
```

## Tech Stack

| Technology | Category | Purpose |
|---|---|---|
| React Native | Framework | Cross-platform mobile development |
| Expo | Framework | Development and build tooling |
| TypeScript | Language | Type safety |
| Expo Router | Navigation | File-based routing |
| NativeWind | Styling | Utility-first styling |
| Tailwind CSS | Styling | CSS utilities |
| Supabase | Backend | Authentication and backend services |
| Expo SQLite | Storage | Local authentication session persistence |
| RevenueCat | Monetization | In-app purchases and subscriptions |
| RevenueCat UI | Monetization | Paywall integration |

## Environment Setup

The generated application includes a `.env.example` file.

Copy it to a local environment file:

```bash
cp .env.example .env.local
```

### Supabase

Create a project at [supabase.com](https://supabase.com/) and provide your project URL and publishable key.

```env
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

The generated application includes a configured Supabase client and email/password authentication.

### RevenueCat

Create a project at [revenuecat.com](https://www.revenuecat.com/) and configure the appropriate public SDK keys in your environment file.

```env
EXPO_PUBLIC_REVENUECAT_ANDROID_KEY=
EXPO_PUBLIC_REVENUECAT_IOS_KEY=
```

Configure products, offerings, and entitlements in the RevenueCat dashboard according to your application's subscription requirements.

> Native in-app purchases require a development or production build. Expo Go does not support real native purchase transactions.

## Running the Application

After configuring the environment variables, start the Expo development server:

```bash
npm run start
```

To create a local Android development build:

```bash
npx expo run:android
```

To create a local iOS development build on macOS:

```bash
npx expo run:ios
```

## Why Create Native Stack?

Building a mobile application often involves repeating the same setup process across projects.

Create Native Stack handles common initial configuration so developers can focus on building features rather than setting up infrastructure.

- Less repetitive configuration
- Consistent project structure
- Integrated authentication and monetization
- No dependency on a custom application framework
- Full ownership of the generated source code

## Roadmap

- [ ] Optional technology selection
- [ ] Additional authentication providers
- [ ] TanStack Query integration
- [ ] Zustand integration
- [ ] Customizable application templates
- [ ] Non-interactive CLI flags
- [ ] Automated integration testing
- [ ] Improved documentation

## Local Development

Clone the repository:

```bash
git clone https://github.com/NITISH084/create-native-stack.git
cd create-native-stack
```

Install dependencies:

```bash
npm install
```

Build the CLI:

```bash
npm run build
```

Run the CLI locally:

```bash
npm run dev
```

## Contributing

Contributions, feature requests, and bug reports are welcome.

If you encounter an issue or have a suggestion, please open an issue in the GitHub repository.

## Acknowledgements

Inspired by the Expo ecosystem and projects such as [Create Expo Stack](https://github.com/roninoss/create-expo-stack), with a focus on simplifying authentication and mobile app monetization.

## License

MIT License.
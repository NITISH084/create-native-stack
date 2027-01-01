<h1 align="center">Create Native Stack</h1>

<p align="center">
  An opinionated CLI for building modern React Native applications with Expo, NativeWind, Supabase, and RevenueCat.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/create-native-stack"><img src="https://img.shields.io/npm/v/create-native-stack?style=flat-square" alt="NPM Version" /></a>
  <a href="https://www.npmjs.com/package/create-native-stack"><img src="https://img.shields.io/npm/dm/create-native-stack?style=flat-square" alt="NPM Downloads" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/github/license/NITISH084/create-native-stack?style=flat-square" alt="License" /></a>
  <a href="https://github.com/NITISH084/create-native-stack/stargazers"><img src="https://img.shields.io/github/stars/NITISH084/create-native-stack?style=flat-square" alt="GitHub Stars" /></a>
  <a href="https://github.com/NITISH084/create-native-stack/issues"><img src="https://img.shields.io/github/issues/NITISH084/create-native-stack?style=flat-square" alt="GitHub Issues" /></a>
</p>

<p align="center">
  <a href="#getting-started">Getting Started</a> ·
  <a href="#features">Features</a> ·
  <a href="#tech-stack">Tech Stack</a> ·
  <a href="#environment-setup">Configuration</a> ·
  <a href="#contributing">Contributing</a>
</p>

---

<h3 align="center">Start building your app, not your boilerplate.</h3>

Create Native Stack is an interactive project scaffolding tool that configures commonly used technologies for React Native applications.

It provides a thoughtfully structured Expo starter with TypeScript, file-based routing, utility-first styling, authentication, persistent sessions, and subscription management — all configured through a single CLI command.

Whether you're an indie developer building your next mobile application, experimenting with a new product idea, or working on a larger project, Create Native Stack helps you spend less time configuring infrastructure and more time building features.

## Getting Started

Create a new application by running:

```bash
npx create-native-stack@latest
```

Alternatively, use:

```bash
npm create native-stack@latest
```

The CLI will interactively guide you through the project initialization process.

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
●  Installing NativeWind...
│
◆  NativeWind configured successfully.
│
●  Installing Supabase...
│
◆  Supabase configured successfully.
│
●  Configuring Supabase authentication...
│
◆  Supabase Authentication configured successfully.
│
●  Installing RevenueCat...
│
◆  RevenueCat configured successfully.
│
└  Project created successfully!

   cd my-app
   npm run start
```

Navigate to your generated application:

```bash
cd my-app
```

Configure your environment variables using the instructions in the [Environment Setup](#environment-setup) section, and start building.

## Features

### Application Foundation

- Expo-based React Native application
- TypeScript
- File-based navigation with Expo Router
- Protected application routes
- Support for Android and iOS development
- Extensible project structure

### Styling

- NativeWind preconfigured
- Tailwind CSS utility classes
- Babel and Metro configuration
- Global stylesheet
- TypeScript declarations for NativeWind
- Customizable Tailwind configuration

### Authentication

- Supabase client configuration
- Email and password authentication
- Sign-in and sign-up screens
- First and last name collection during registration
- Persistent authentication sessions
- Automatic authentication state synchronization
- Protected routes based on authentication state
- Authentication context and reusable service functions

### Monetization

- RevenueCat SDK integration
- RevenueCat UI integration
- Platform-specific SDK key configuration
- RevenueCat Test Store support
- Subscription entitlement management
- Free and Pro subscription states
- Paywall presentation
- Restore purchases functionality
- RevenueCat user identification using Supabase user IDs

### Developer Experience

- Interactive terminal prompts
- Project name validation
- Package manager availability checks
- Existing directory protection
- Automatic dependency installation
- Environment variable templates
- Development build tooling
- Full ownership of generated application code

## Prerequisites

Before using Create Native Stack, make sure you have:

- A compatible version of Node.js
- npm
- An internet connection
- Your preferred package manager installed

The Node.js version ranges declared by the package are:

```text
^22.13.0 || ^24.3.0 || >=26.0.0
```

Additional requirements may apply depending on your target platform.

| Platform | Requirements |
| --- | --- |
| Android | Android Studio and Android SDK for local native builds |
| iOS | macOS and Xcode for local native builds |
| Expo Go | Compatible Expo Go application for supported preview functionality |

### Package Managers

Create Native Stack offers the following package manager options:

| Package Manager | Website |
| --- | --- |
| npm | [npmjs.com](https://www.npmjs.com/) |
| pnpm | [pnpm.io](https://pnpm.io/) |
| Yarn | [yarnpkg.com](https://yarnpkg.com/) |
| Bun | [bun.sh](https://bun.sh/) |

The selected package manager must be available on your system. The CLI checks its availability before generating the application.

## Tech Stack

Create Native Stack combines established tools from the React Native and Expo ecosystems.

| Technology | Category | Purpose |
| --- | --- | --- |
| [React Native](https://reactnative.dev/) | Framework | Cross-platform mobile development |
| [Expo](https://expo.dev/) | Framework | Development, builds, and native integrations |
| [TypeScript](https://www.typescriptlang.org/) | Language | Static typing and developer tooling |
| [Expo Router](https://docs.expo.dev/router/introduction/) | Navigation | File-based routing and protected screens |
| [NativeWind](https://www.nativewind.dev/) | Styling | Utility-first styling for React Native |
| [Tailwind CSS](https://tailwindcss.com/) | Styling | Customizable styling utilities |
| [Supabase](https://supabase.com/) | Backend | Authentication and backend services |
| [Expo SQLite](https://docs.expo.dev/versions/latest/sdk/sqlite/) | Storage | Local authentication session persistence |
| [RevenueCat](https://www.revenuecat.com/) | Monetization | Subscription and purchase management |
| RevenueCat UI | Monetization | Paywall presentation |
| Expo Dev Client | Development | Native development builds |

### CLI Technology

The CLI itself is intentionally lightweight.

| Dependency | Purpose |
| --- | --- |
| TypeScript | CLI development |
| Node.js | CLI runtime and filesystem operations |
| `@clack/prompts` | Interactive terminal interface |
| `cross-spawn` | Cross-platform execution of external commands |

Application-specific dependencies are installed into the generated project rather than bundled into the CLI itself.

## How It Works

Create Native Stack uses the official Expo project generator as its foundation and applies additional dependencies and configuration files on top of the generated application.

The initialization process follows these steps:

1. Collect and validate the project name.
2. Select and validate the preferred package manager.
3. Generate a TypeScript-based Expo application.
4. Install the application's dependencies.
5. Install and configure NativeWind.
6. Install and configure Supabase.
7. Generate authentication screens, services, and providers.
8. Install and configure RevenueCat.
9. Provide instructions for running the application.

The generated application is a regular Expo project. There is no dependency on a proprietary framework or custom runtime provided by Create Native Stack.

After initialization, you are free to modify, replace, or remove any part of the generated stack.

## Project Structure

A generated application contains the following core files and directories:

```text
my-app/
├── src/
│   ├── app/
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   └── sign-in.tsx
│   │
│   ├── lib/
│   │   ├── supabase.ts
│   │   └── services/
│   │       ├── auth.ts
│   │       └── revenuecat.ts
│   │
│   └── providers/
│       ├── auth-provider.tsx
│       └── revenuecat-provider.tsx
│
├── assets/
├── .env.example
├── app.json
├── babel.config.js
├── metro.config.js
├── nativewind-env.d.ts
├── nativewind.css
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

Additional files and directories may be included by the underlying Expo template.

### Directory Responsibilities

| Directory | Responsibility |
| --- | --- |
| `src/app` | Application screens, layouts, and navigation |
| `src/lib` | Configured clients and application utilities |
| `src/lib/services` | Authentication and subscription operations |
| `src/providers` | Shared authentication and subscription state |
| `assets` | Application images, icons, and other static assets |

The separation between screens, providers, and service functions makes it easier to extend the application without mixing UI logic with backend operations.

## Environment Setup

The generated application includes a `.env.example` file containing the required environment variable names.

Create a local environment file:

```bash
cp .env.example .env.local
```

Your environment file should contain:

```env
# Supabase
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=

# RevenueCat
EXPO_PUBLIC_REVENUECAT_ANDROID_KEY=
EXPO_PUBLIC_REVENUECAT_IOS_KEY=
EXPO_PUBLIC_REVENUECAT_TEST_KEY=
```

| Environment Variable | Required | Description |
| --- | --- | --- |
| `EXPO_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL |
| `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Yes | Supabase public client key |
| `EXPO_PUBLIC_REVENUECAT_ANDROID_KEY` | For Android purchases | Android public SDK key |
| `EXPO_PUBLIC_REVENUECAT_IOS_KEY` | For iOS purchases | iOS public SDK key |
| `EXPO_PUBLIC_REVENUECAT_TEST_KEY` | Optional | RevenueCat Test Store SDK key |

> Environment variables prefixed with `EXPO_PUBLIC_` are accessible from the application bundle. Never store private API keys, Supabase service-role keys, RevenueCat secret API keys, or other sensitive backend credentials in these variables.

## Supabase Configuration

### 1. Create a Supabase Project

Visit [supabase.com](https://supabase.com/) and create a new project using the Supabase dashboard.

### 2. Configure Environment Variables

Copy your project's URL and publishable key into `.env.local`.

```env
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

### 3. Configure Authentication

Ensure email and password authentication is enabled in your Supabase project.

The generated application includes:

- User registration
- Email and password sign-in
- User metadata
- Sign-out
- Authentication state listeners
- Session persistence using Expo SQLite

If email confirmation is enabled, newly registered users must confirm their email address before signing in.

The generated sign-up screen handles this scenario by displaying an email confirmation message.

### 4. Access the Authentication Context

Authentication state and operations are available through the `useAuth` hook.

```tsx
import { useAuth } from "../providers/auth-provider";

const {
  session,
  isLoading,
  signIn,
  signUp,
  signOut,
} = useAuth();
```

For example, to access the authenticated user's information inside a component:

```tsx
const { session } = useAuth();

const userId = session?.user.id;
const email = session?.user.email;
const firstName = session?.user.user_metadata.first_name;
```

The authentication provider automatically updates the application when the user's authentication state changes.

### Authentication Services

Authentication operations are separated into reusable service functions located at:

```text
src/lib/services/auth.ts
```

These include:

```typescript
signIn({
  email,
  password,
});

signUp({
  email,
  password,
  firstName,
  lastName,
});

signOut();
```

You can extend these services with password reset, social authentication, or additional account management functionality according to your application's requirements.

### Database Security

The starter configures the Supabase client and authentication flow, but does not automatically create application-specific database tables or security policies.

When adding database functionality, configure the appropriate Row Level Security policies before allowing users to access or modify application data.

## RevenueCat Configuration

Create Native Stack includes RevenueCat integration to simplify the initial setup of subscriptions and in-app purchases.

RevenueCat is configured to identify authenticated customers using their Supabase user ID.

### 1. Create a RevenueCat Project

Visit [revenuecat.com](https://www.revenuecat.com/) and create a new project.

Add the applications or Test Store configuration you intend to use.

### 2. Configure SDK Keys

Add the appropriate public SDK keys to `.env.local`.

```env
EXPO_PUBLIC_REVENUECAT_ANDROID_KEY=
EXPO_PUBLIC_REVENUECAT_IOS_KEY=
```

For development using a RevenueCat Test Store:

```env
EXPO_PUBLIC_REVENUECAT_TEST_KEY=
```

When running in development mode, the starter prioritizes the Test Store key if one is provided.

Otherwise, it selects the appropriate SDK key based on the device platform.

### 3. Configure Products and Entitlements

In the RevenueCat dashboard:

1. Configure your products.
2. Create an entitlement.
3. Associate your products with that entitlement.
4. Create an offering containing the appropriate packages.
5. Configure a paywall for the offering.

By default, Create Native Stack expects the following entitlement identifier:

```text
pro
```

You can change this identifier in:

```text
src/lib/services/revenuecat.ts
```

```typescript
export const PRO_ENTITLEMENT = "pro";
```

An active entitlement determines whether the authenticated user has access to the Pro plan.

### 4. Access Subscription State

The generated RevenueCat provider exposes subscription functionality through the `useRevenueCat` hook.

```tsx
import { useRevenueCat } from "../providers/revenuecat-provider";

const {
  pro,
  isReady,
  isLoading,
  error,
  openPaywall,
  restore,
} = useRevenueCat();
```

| Property | Description |
| --- | --- |
| `pro` | Whether the user has an active Pro entitlement |
| `isReady` | Whether subscription information is available |
| `isLoading` | Whether a subscription operation is in progress |
| `error` | Subscription-related error message |
| `openPaywall()` | Presents the configured RevenueCat paywall |
| `restore()` | Restores previous purchases |

### Example Usage

```tsx
import { Pressable, Text, View } from "react-native";

import { useRevenueCat } from "../providers/revenuecat-provider";

export default function SubscriptionScreen() {
  const {
    pro,
    isReady,
    isLoading,
    openPaywall,
    restore,
  } = useRevenueCat();

  return (
    <View className="flex-1 items-center justify-center gap-4">
      <Text className="text-xl font-bold">
        {isLoading
          ? "Loading..."
          : !isReady
            ? "Subscription unavailable"
            : pro
              ? "Pro Plan"
              : "Free Plan"}
      </Text>

      {isReady && !pro && (
        <Pressable
          disabled={isLoading}
          onPress={openPaywall}
          className="rounded-xl bg-black px-6 py-3"
        >
          <Text className="text-white">
            Upgrade to Pro
          </Text>
        </Pressable>
      )}

      {isReady && (
        <Pressable disabled={isLoading} onPress={restore}>
          <Text>Restore Purchases</Text>
        </Pressable>
      )}
    </View>
  );
}
```

### Important Notes

- RevenueCat configuration is optional for initially exploring authentication and styling.
- Subscription functionality remains unavailable until the appropriate SDK keys and dashboard configuration are provided.
- Expo Go cannot process real native in-app purchases.
- Use a development build when testing native paywalls and native purchase flows.
- App Store and Google Play product configuration must be completed separately.
- Client-side entitlement checks are useful for UI presentation, but sensitive backend resources should enforce subscription permissions on the server.

## Styling with NativeWind

NativeWind is preconfigured, allowing you to style React Native components using Tailwind CSS utility classes.

```tsx
import { Text, View } from "react-native";

export default function Home() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-3xl font-bold text-black">
        Hello, Native Stack!
      </Text>

      <Text className="mt-2 text-gray-500">
        Build something amazing.
      </Text>
    </View>
  );
}
```

Customize design tokens such as colors, spacing, typography, and border radius through:

```text
tailwind.config.js
```

Global styling is defined in:

```text
nativewind.css
```

The required Babel, Metro, and TypeScript configurations are included automatically during project generation.

## Running the Application

After configuring your environment variables, start the Expo development server:

```bash
npm run start
```

### Expo Go

To explicitly start the project in Expo Go mode:

```bash
npx expo start --go
```

This is useful for testing supported UI, navigation, and authentication functionality without compiling a native application.

Native purchase transactions require a native development or production build.

### Android Development Build

Make sure your Android development environment is configured.

```bash
npx expo run:android
```

### iOS Development Build

On a macOS system with Xcode installed:

```bash
npx expo run:ios
```

### Start a Development Client

After installing a development build on your device:

```bash
npx expo start --dev-client
```

For additional instructions, refer to the [Expo development build documentation](https://docs.expo.dev/develop/development-builds/introduction/).

## Why Create Native Stack?

The React Native ecosystem provides excellent tools for styling, authentication, navigation, and monetization. However, configuring these tools together for every new project can become repetitive.

Create Native Stack aims to solve that problem by providing an integrated starting point.

| Without Create Native Stack | With Create Native Stack |
| --- | --- |
| Manually install commonly used libraries | Automated dependency installation |
| Configure Babel and Metro | Preconfigured styling setup |
| Build authentication infrastructure | Authentication providers and services |
| Implement authentication screens | Included sign-in and sign-up screens |
| Configure session persistence | Preconfigured local session persistence |
| Integrate subscription management | RevenueCat providers and services |
| Repeatedly organize project directories | Consistent application structure |

Create Native Stack is intentionally opinionated.

Instead of providing dozens of initial configuration choices, it focuses on a practical technology stack suitable for developing modern mobile applications with authentication and subscription-based monetization.

## Troubleshooting

### Selected package manager is not installed

Ensure the selected package manager is installed and available on your system.

```bash
npm --version
pnpm --version
yarn --version
bun --version
```

Alternatively, rerun the CLI and select npm.

### Project directory already exists

Choose a different project name or move the existing directory before generating a new application.

The CLI prevents overwriting existing project directories.

### Supabase environment variables are missing

Ensure `.env.local` contains valid values for:

```env
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

Restart the Expo development server after updating your environment.

### Sign-in does not work after registration

If email confirmation is enabled in Supabase, confirm the email address before attempting to sign in.

### Subscription unavailable

Check the RevenueCat SDK keys, platform configuration, and entitlement identifier.

Ensure your offering and associated products are configured correctly in the RevenueCat dashboard.

### Native paywall does not open

Make sure you are using an appropriate development or production build rather than relying on Expo Go for native purchases.

### Metro or styling configuration issues

Try restarting Metro with its cache cleared:

```bash
npx expo start --clear
```

If the issue persists, open a [GitHub issue](https://github.com/NITISH084/create-native-stack/issues) with your environment details and error logs.

## Local Development

To contribute to Create Native Stack or experiment with the CLI locally, clone the repository:

```bash
git clone https://github.com/NITISH084/create-native-stack.git

cd create-native-stack
```

Install dependencies:

```bash
npm install
```

Run the CLI in development mode:

```bash
npm run dev
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Build and execute the CLI locally |
| `npm run build` | Compile the TypeScript source code |
| `npm run clean` | Remove the compiled output directory |
| `npm pack --dry-run` | Preview the contents of the npm package |
| `npm pack` | Generate an installable npm package archive |

### Repository Structure

```text
create-native-stack/
├── src/
│   ├── index.ts
│   ├── generator.ts
│   ├── runner.ts
│   ├── utils.ts
│   ├── nativewind.ts
│   ├── supabase.ts
│   ├── auth.ts
│   └── revenuecat.ts
│
├── templates/
│   ├── nativewind/
│   ├── supabase/
│   ├── auth/
│   └── revenuecat/
│
├── dist/
├── package.json
├── tsconfig.json
├── README.md
└── LICENSE
```

The `src` directory contains the CLI implementation, while `templates` contains application files copied into generated Expo projects.

The `dist` directory is generated during compilation.

## Roadmap

Create Native Stack is in its early development stage. Future improvements may include:

### CLI Improvements

- [ ] Non-interactive command-line flags
- [ ] Automated package manager detection
- [ ] Optional technology selection
- [ ] Customizable project templates
- [ ] Improved error handling and rollback functionality

### Authentication

- [ ] Google Sign-In
- [ ] Apple Sign-In
- [ ] Password reset
- [ ] OAuth and deep-link configuration

### State and Data Management

- [ ] Optional TanStack Query integration
- [ ] Optional Zustand integration
- [ ] Database schema templates
- [ ] Supabase database type generation

### Developer Tooling

- [ ] Automated integration testing
- [ ] GitHub Actions workflows
- [ ] EAS Build configuration
- [ ] Dedicated documentation website
- [ ] Starter application examples

Feature suggestions and feedback are welcome.

## Contributing

Contributions are welcome, whether they involve fixing bugs, improving documentation, adding features, or suggesting improvements.

To contribute:

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Test the CLI locally.
5. Submit a pull request.

```bash
git checkout -b feat/your-feature
```

Before submitting a pull request, make sure the CLI builds successfully:

```bash
npm run build
npm pack --dry-run
```

Changes affecting application generation should also be tested using the packaged CLI.

## Reporting Bugs

If you encounter an issue, please open an issue on [GitHub](https://github.com/NITISH084/create-native-stack/issues).

Include the following information:

- Operating system
- Node.js version
- Package manager and version
- Create Native Stack version
- Steps to reproduce the issue
- Relevant error messages or logs

Please remove any sensitive information from logs before submitting an issue.

## Acknowledgements

Create Native Stack is built on top of the work of the open-source community and the teams behind Expo, React Native, NativeWind, Supabase, RevenueCat, and Clack.

The project is also inspired by [Create Expo Stack](https://github.com/roninoss/create-expo-stack) and its approach to simplifying React Native project initialization.

## License

Create Native Stack is open-source software licensed under the [MIT License](./LICENSE).

---

<p align="center">Built for developers who want to ship.</p>

<p align="center">Created and maintained by <a href="https://github.com/NITISH084">Nitish Kumar</a>.</p>

<p align="center">If you find this project useful, consider giving it a star on GitHub.</p>

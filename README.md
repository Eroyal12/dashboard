# Nusa Dashboard

Welcome to **Nusa Dashboard**, a sleek, modern Web3 application built with Next.js for tracking live cryptocurrency prices and managing your crypto wallet. Connect your wallet, explore real-time market data, and navigate a glassmorphic, neon-accented UI designed for crypto enthusiasts. Created by Rama, this project showcases full-stack development with a focus on Web3 integration, responsive design, and a futuristic aesthetic.

## Features

- **Live Crypto Prices**: Fetch and display real-time cryptocurrency data from CoinGecko API with pagination.
- **Wallet Integration**: Connect your wallet using RainbowKit and Wagmi for seamless Web3 interactions.
- **Glassmorphic UI**: Enjoy a crypto-inspired design with dark gradients, neon accents (green/purple), and subtle animations.
- **Responsive Design**: Fully responsive layout for mobile, tablet, and desktop screens.
- **Theme Support**: Dark mode by default with a toggle for light mode (coming soon!).
- **Modular Components**: Organized codebase with reusable components (`CryptoTickers`, `WalletInfo`, `Pagination`, etc.).

## Tech Stack

- **Frontend**: Next.js 15.3.1, React 19, TypeScript
- **Web3**: Wagmi 2.15.0, RainbowKit 2.2.4, Viem 2.28.0
- **Styling**: Tailwind CSS 4.1.4, Geist fonts
- **API**: CoinGecko API for live crypto data
- **Tools**: ESLint, PostCSS, Autoprefixer, Turbopack (Next.js experimental)

## Prerequisites

Before running the project, ensure you have the following installed:

- **Node.js**: Version 18.x or higher (LTS recommended)
- **npm**: Version 9.x or higher (comes with Node.js)
- **Git**: For cloning the repository
- **MetaMask** (or another Web3 wallet): For wallet connection
- **CoinGecko API Key** (optional): For higher rate limits (set in `.env.local`)

## Getting Started

Follow these steps to set up and run Nusa Dashboard locally:

### 1. Clone the Repository

```bash
git clone https://github.com/dante4rt/nusa-dashboard.git
cd nusa-dashboard
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Set Up Environment Variables (optional)

Create a `.env.local` file in the root directory and add the following:

```env
NEXT_PUBLIC_COINGECKO_API_KEY=your_coingecko_api_key # Optional, for CoinGecko API
```

If you don’t have a CoinGecko API key, the app will use the public API with rate limits.

### 4. Run the Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

This uses Next.js Turbopack (`--turbopack`) for faster development builds. Open [http://localhost:3000](http://localhost:3000) in your browser to see the app.

### 5. Interact with the App

- **Connect Wallet**: Click the "Connect Wallet" button to link your MetaMask or other Web3 wallet.
- **View Crypto Prices**: Browse real-time crypto data with pagination.
- **Explore UI**: Enjoy the glassmorphic cards, neon animations, and responsive layout.

## Available Scripts

In the project directory, you can run:

- `npm run dev`: Starts the development server with Turbopack.
- `npm run build`: Builds the production-ready app.
- `npm run start`: Runs the built app in production mode.
- `npm run lint`: Checks for linting issues using ESLint.

## Project Structure

Key files and folders:

- `app/page.tsx`: Main page with hero section (disconnected) and dashboard (connected).
- `app/components/`: Reusable components (CryptoTickers, WalletInfo, Pagination, Navbar, HeroSection, Footer).
- `app/services/wagmi.tsx`: Web3 provider configuration for Wagmi and RainbowKit.
- `public/`: Static assets (e.g., hexagon-pattern.png for background).
- `types/`: TypeScript interfaces for crypto data.
- `globals.css`: Global styles with Tailwind CSS and custom animations.

## Customization

- **API Key**: Add a CoinGecko API key in `.env.local` for higher rate limits (optional).
- **Styling**: Modify `globals.css` or component styles to tweak the neon colors or animations.
- **Items Per Page**: Adjust `itemsPerPage` in `CryptoTickers.tsx` (default: 6) for pagination.

## Deploying

Deploy Nusa Dashboard to Vercel for a seamless hosting experience:

1. Push your code to a GitHub repository.
2. Connect your repository to Vercel.
3. Set environment variables in Vercel’s dashboard (e.g., `NEXT_PUBLIC_COINGECKO_API_KEY`) (optional).
4. Deploy and access your app at a Vercel-provided URL.

For more details, see the [Next.js deployment documentation](https://nextjs.org/docs/deployment).

## Troubleshooting

- **Wallet Connection Issues**: Ensure MetaMask is installed and connected to a supported network (e.g., Ethereum Mainnet).
- **API Rate Limits**: If CoinGecko data fails to load, add an API key or wait for the rate limit to reset.
- **Turbopack Errors**: If `--turbopack` causes issues, run:

```bash
npm run dev -- --no-turbopack
```

to use Webpack instead.

## Contributing

Feedback and contributions are welcome! Please open an issue or submit a pull request on the GitHub repository.

## Created By

**Rama** — A passionate developer building Web3 and full-stack solutions.  
Built with ❤️ and powered by Next.js, Wagmi, and a touch of neon magic.

# PetPal AI - Virtual Pet Care Mini App

A Base Mini App that allows users to create and nurture AI-designed virtual pets, engaging in AI-generated care challenges with community participation.

## Features

- **AI Pet Generation**: Create unique virtual pets with customizable traits and AI-generated artwork
- **Dynamic Care Challenges**: AI-powered challenges tailored to each pet's personality
- **Community Solutions**: Users can help solve challenges for other pets and earn rewards
- **Token Integration**: Built on Base blockchain for rewards and transactions
- **Mobile-First Design**: Optimized for mobile devices with beautiful gradients and animations

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (via MiniKit and OnchainKit)
- **Styling**: Tailwind CSS with custom gradients
- **AI Integration**: OpenAI/OpenRouter for content generation
- **TypeScript**: Full type safety throughout

## Getting Started

1. **Clone and Install**
   ```bash
   git clone <repository-url>
   cd petpal-ai-miniapp
   npm install
   ```

2. **Environment Setup**
   ```bash
   cp .env.example .env.local
   ```
   
   Fill in your API keys:
   - `NEXT_PUBLIC_MINIKIT_API_KEY`: Your MiniKit API key
   - `NEXT_PUBLIC_ONCHAINKIT_API_KEY`: Your OnchainKit API key  
   - `OPENAI_API_KEY`: Your OpenAI/OpenRouter API key

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Open in Browser**
   Navigate to `http://localhost:3000`

## Core Components

### Pet Management
- **PetCard**: Displays pet information, stats, and actions
- **CreatePetModal**: Multi-step pet creation with species, traits, and abilities
- **Pet Stats**: Health, happiness, and energy tracking

### Challenge System
- **ChallengeCard**: Shows active and completed challenges
- **SolutionInput**: Community solution submission
- **AI Challenge Generation**: Dynamic challenges based on pet traits

### Community Features
- **CommunityFeed**: Browse and join community challenges
- **Solution Voting**: Upvote helpful solutions
- **Reward System**: Token-based rewards for participation

## Architecture

```
app/
├── layout.tsx          # Root layout with providers
├── page.tsx           # Main application page
├── providers.tsx      # MiniKit and OnchainKit providers
├── globals.css        # Global styles and animations
├── loading.tsx        # Loading states
└── error.tsx          # Error boundaries

components/
├── Sidebar.tsx        # Navigation sidebar
├── PetCard.tsx        # Pet display component
├── ChallengeCard.tsx  # Challenge display
├── CommunityFeed.tsx  # Community challenges
├── CreatePetModal.tsx # Pet creation flow
└── SolutionInput.tsx  # Solution submission

lib/
├── types.ts           # TypeScript interfaces
├── constants.ts       # App constants
├── utils.ts           # Utility functions
└── ai-service.ts      # AI integration
```

## Key Features Implementation

### AI Pet Generation
- Uses descriptive prompts to generate unique pet artwork
- Combines species, traits, and abilities for personalized pets
- Fallback to avatar generation service for consistent visuals

### Challenge System
- AI generates contextual challenges based on pet traits
- Community can submit solutions and vote on best answers
- Reward system encourages participation

### Base Integration
- MiniKit provider for Base blockchain connectivity
- OnchainKit components for wallet and identity
- Token rewards for community participation

## Customization

### Adding New Pet Species
Edit `lib/constants.ts`:
```typescript
export const PET_SPECIES = [
  'Cat', 'Dog', 'Dragon', 'Phoenix', 'Unicorn', 'Fox', 'Wolf', 'Bear',
  'YourNewSpecies' // Add here
] as const;
```

### Custom Challenge Types
Add to `CHALLENGE_TYPES` in `lib/constants.ts` and update the challenge generation logic.

### Styling
The app uses a custom design system with:
- Gradient backgrounds and cards
- Smooth animations and transitions
- Mobile-first responsive design
- Custom color palette for pet care theme

## Deployment

1. **Build the Application**
   ```bash
   npm run build
   ```

2. **Deploy to Vercel**
   ```bash
   npm install -g vercel
   vercel
   ```

3. **Set Environment Variables**
   Configure your API keys in the deployment platform.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Support

For questions or issues:
- Create an issue in the repository
- Check the Base Mini Apps documentation
- Review the OnchainKit guides

---

Built with ❤️ for the Base ecosystem

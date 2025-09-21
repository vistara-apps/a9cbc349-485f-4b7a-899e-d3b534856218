# PetPal AI API Documentation

## Overview

PetPal AI is a Next.js application that provides a Telegram mini app for creating and nurturing AI-designed virtual pets through community-driven challenges. This document outlines the API endpoints available for managing users, pets, challenges, and solutions.

## Base URL

All API endpoints are relative to the application root. For local development, this is typically `http://localhost:3000`.

## Authentication

Currently, the API uses a simple user ID system. In production, this should be replaced with proper authentication (OAuth, wallet-based auth, etc.).

## Data Models

### User
```typescript
{
  userId: string;
  telegramId?: string;
  walletAddress?: string;
  petIds: string[];
  tokenBalance: number;
  createdAt: Date;
}
```

### Pet
```typescript
{
  petId: string;
  ownerId: string;
  name: string;
  species: string;
  traits: string[];
  abilities: string[];
  visualStylePrompt: string;
  imageUrl: string;
  currentChallengeId?: string;
  challengeHistory: string[];
  happiness: number;
  health: number;
  energy: number;
  createdAt: Date;
  lastFed: Date;
}
```

### Challenge
```typescript
{
  challengeId: string;
  petId: string;
  description: string;
  type: 'feeding' | 'playing' | 'training' | 'social' | 'puzzle';
  dueDate: Date;
  rewardPoints: number;
  solutions: Solution[];
  status: 'active' | 'completed' | 'expired';
  difficulty: 'easy' | 'medium' | 'hard';
}
```

### Solution
```typescript
{
  solutionId: string;
  challengeId: string;
  userId: string;
  content: string;
  upvotes: number;
  timestamp: Date;
  isAccepted: boolean;
}
```

## API Endpoints

### Users

#### GET /api/users
Get all users or filter by Telegram ID.

**Query Parameters:**
- `telegramId` (optional): Filter by Telegram user ID

**Response:**
```json
{
  "users": [User[]]
}
```

#### GET /api/users/[userId]
Get a specific user by ID.

**Response:**
```json
{
  "user": User
}
```

#### POST /api/users
Create a new user.

**Request Body:**
```json
{
  "telegramId": "string",
  "walletAddress": "string (optional)"
}
```

**Response:**
```json
{
  "user": User
}
```

#### PUT /api/users/[userId]
Update an existing user.

**Request Body:**
```json
{
  "telegramId": "string (optional)",
  "walletAddress": "string (optional)",
  "tokenBalance": "number (optional)"
}
```

**Response:**
```json
{
  "user": User
}
```

### Pets

#### GET /api/pets
Get all pets or filter by owner.

**Query Parameters:**
- `ownerId` (optional): Filter by owner ID

**Response:**
```json
{
  "pets": [Pet[]]
}
```

#### GET /api/pets/[petId]
Get a specific pet by ID.

**Response:**
```json
{
  "pet": Pet
}
```

#### POST /api/pets
Create a new pet with AI-generated image and description.

**Request Body:**
```json
{
  "ownerId": "string",
  "name": "string",
  "species": "string",
  "traits": ["string[]"],
  "abilities": ["string[]"]
}
```

**Response:**
```json
{
  "pet": Pet
}
```

#### PUT /api/pets/[petId]
Update an existing pet.

**Request Body:**
```json
{
  "name": "string (optional)",
  "traits": ["string[] (optional)"],
  "abilities": ["string[] (optional)"],
  "happiness": "number (optional)",
  "health": "number (optional)",
  "energy": "number (optional)"
}
```

**Response:**
```json
{
  "pet": Pet
}
```

#### DELETE /api/pets/[petId]
Delete a pet and associated challenges/solutions.

**Response:**
```json
{
  "message": "Pet deleted successfully"
}
```

### Challenges

#### GET /api/challenges
Get all challenges or filter by criteria.

**Query Parameters:**
- `petId` (optional): Filter by pet ID
- `status` (optional): Filter by status ('active', 'completed', 'expired')

**Response:**
```json
{
  "challenges": [Challenge[]]
}
```

#### GET /api/challenges/[challengeId]
Get a specific challenge by ID.

**Response:**
```json
{
  "challenge": Challenge
}
```

#### POST /api/challenges
Create a new challenge for a pet.

**Request Body:**
```json
{
  "petId": "string",
  "type": "string (optional)",
  "customDescription": "string (optional)"
}
```

**Response:**
```json
{
  "challenge": Challenge
}
```

#### PUT /api/challenges/[challengeId]
Update an existing challenge.

**Request Body:**
```json
{
  "status": "string (optional)",
  "dueDate": "string (optional)"
}
```

**Response:**
```json
{
  "challenge": Challenge
}
```

#### DELETE /api/challenges/[challengeId]
Mark a challenge as expired.

**Response:**
```json
{
  "message": "Challenge deleted successfully"
}
```

### Solutions

#### GET /api/solutions
Get all solutions or filter by criteria.

**Query Parameters:**
- `challengeId` (optional): Filter by challenge ID
- `userId` (optional): Filter by user ID

**Response:**
```json
{
  "solutions": [Solution[]]
}
```

#### POST /api/solutions
Submit a solution for a challenge.

**Request Body:**
```json
{
  "challengeId": "string",
  "userId": "string",
  "content": "string"
}
```

**Response:**
```json
{
  "solution": Solution
}
```

### AI Services

#### POST /api/ai/suggest-solution
Generate an AI-powered solution suggestion for a challenge.

**Request Body:**
```json
{
  "challenge": "string"
}
```

**Response:**
```json
{
  "suggestion": "string"
}
```

## Error Responses

All endpoints return errors in the following format:

```json
{
  "error": "Error message",
  "details": ["Optional array of validation errors"]
}
```

Common HTTP status codes:
- `200`: Success
- `201`: Created
- `400`: Bad Request (validation errors)
- `404`: Not Found
- `409`: Conflict (e.g., user already exists)
- `500`: Internal Server Error

## Rate Limiting

Currently, no rate limiting is implemented. In production, consider adding rate limiting to prevent abuse.

## Future Enhancements

1. **Authentication**: Implement proper user authentication
2. **Pagination**: Add pagination for large result sets
3. **WebSocket**: Real-time updates for challenges and solutions
4. **Caching**: Implement caching for frequently accessed data
5. **Rate Limiting**: Add rate limiting and request throttling
6. **Blockchain Integration**: Add on-chain token rewards and NFT pets
7. **Telegram Bot**: Full Telegram bot integration for notifications

## Development Setup

1. Install dependencies: `npm install`
2. Set up environment variables:
   - `OPENAI_API_KEY`: OpenAI API key for AI features
   - `NEXT_PUBLIC_MINIKIT_API_KEY`: Coinbase MiniKit API key
   - `NEXT_PUBLIC_ONCHAINKIT_API_KEY`: Coinbase OnchainKit API key
3. Run development server: `npm run dev`
4. API endpoints will be available at `http://localhost:3000/api/*`

## Testing

Use tools like Postman or curl to test the API endpoints. Example:

```bash
# Create a new pet
curl -X POST http://localhost:3000/api/pets \
  -H "Content-Type: application/json" \
  -d '{
    "ownerId": "user_1",
    "name": "Fluffy",
    "species": "Cat",
    "traits": ["Playful", "Curious"],
    "abilities": ["Agility", "Intelligence"]
  }'
```


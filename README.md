# SceneForge AI

A cinematic AI movie-scene generator designed for Vercel.

## Deploy
1. Upload this project to a GitHub repository.
2. Import the repository into Vercel.
3. Add environment variables:
   - `GOROUTER_API_KEY` = your GoRouter API key
   - `GOROUTER_BASE_URL` = your GoRouter OpenAI-compatible base URL
   - `GOROUTER_MODEL` = the model identifier available through your GoRouter account
4. Deploy.

Never put the API key into frontend code.

## Important
The included defaults use an OpenAI-compatible endpoint format. Replace `GOROUTER_BASE_URL` and `GOROUTER_MODEL` with the exact values shown in your GoRouter dashboard if they differ.
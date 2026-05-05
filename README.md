# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## IBM services added

### IBM App ID login

The app now requires IBM App ID login only when a user starts an action, such as uploading media for analysis or opening the cybercrime report flow. There is no separate IBM login button on the screen.

Create an App ID **Single-page application** credential in IBM Cloud, add your local and deployed URLs as redirect URIs, then set:

```sh
VITE_IBM_APP_ID_CLIENT_ID=your_ibm_app_id_spa_client_id
VITE_IBM_APP_ID_DISCOVERY_ENDPOINT=your_ibm_app_id_discovery_endpoint
```

The redirect URI must match the app origin, for example `http://127.0.0.1:8080` during local development.

### IBM Watson NLU

The project now has an optional IBM Watson Natural Language Understanding integration. It analyzes the caption, headline, or claim that is submitted with an uploaded file and adds sentiment, emotion, keywords, entities, and language-risk signals to the detection report.

To enable it:

```sh
cd backend
pip install -r requirements.txt
```

Copy `.env.example` to `.env`, then fill in:

```sh
IBM_WATSON_NLU_APIKEY=your_ibm_watson_nlu_api_key
IBM_WATSON_NLU_URL=your_ibm_watson_nlu_service_url
IBM_WATSON_NLU_VERSION=2022-04-07
```

The integration is safe to keep disabled during development. If the IBM credentials are not present, the backend returns a `not_configured` status and the image detector still works.

Best IBM services to add next, in shortest-time order:

- IBM Watson Speech to Text: transcribe audio/video, then pass the transcript into Watson NLU.
- IBM Cloud Object Storage: store uploaded evidence files and generated analysis reports.
- IBM watsonx.ai Runtime: use a Granite model for report summaries or claim-review prompts.
- IBM Cloud Code Engine: deploy the FastAPI backend as a managed container app.

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)

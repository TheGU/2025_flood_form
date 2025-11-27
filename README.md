# Thai PBS Flood Report Assistant (Voice-to-Form)

A web application to assist in reporting flood incidents using Voice-to-Text and AI-powered data extraction. Designed for use in a "War Room" environment to quickly transcribe phone calls and structure the data into Google Sheets and a local database.

## Features

- **Real-time Speech-to-Text**: Uses Web Speech API for Thai language transcription.
- **AI Data Extraction**: Uses Google Gemini to extract structured data (Name, Location, Details) from the transcript.
- **Auto-Save**: Drafts are saved locally to prevent data loss during browser refreshes.
- **Data Safety**:
  - **Google Sheets**: Main database for collaboration.
  - **Local SQLite**: Server-side backup of all submissions.
  - **Raw Transcript**: Preserves the original text for verification.
- **Admin Dashboard**: View submission metrics and backup data.
- **Dockerized**: Ready for production deployment with Traefik support.

## Prerequisites

- Node.js 20+ (for local dev)
- Docker & Docker Compose (for deployment)
- Google Cloud Service Account (for Sheets API)
- Google Gemini API Key

## Setup

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd 2025_flood_form
   ```

2. **Environment Variables**
   Copy `.env.example` to `.env` and fill in the values:
   ```bash
   cp .env.example .env
   ```
   - `GEMINI_API_KEY`: Your Google Gemini API key.
   - `GOOGLE_SHEET_ID`: The ID of your Google Sheet.
   - `GOOGLE_SERVICE_ACCOUNT_EMAIL`: Service account email.
   - `GOOGLE_PRIVATE_KEY`: Service account private key (handle newlines correctly).
   - `ADMIN_PASSWORD`: Password for the admin dashboard.

3. **Google Sheets Setup**
   - Create a new Google Sheet.
   - Share the sheet with the `GOOGLE_SERVICE_ACCOUNT_EMAIL` (Editor access).
   - The sheet should have the following columns in Row 1:
     `Timestamp`, `Reporter Name`, `Reporter Phone`, `Victim Name`, `Victim Phone`, `Address No`, `Soi`, `Moo`, `Road`, `Tambon`, `Amphoe`, `Province`, `Zipcode`, `Observation`, `Family Count`, `Water Level`, `Other Details`, `Raw Transcript`

## Development

Run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deployment (Docker)

The application is containerized using Docker and optimized for Next.js standalone output.

### Build and Run

```bash
docker compose up -d --build
```

The app will be available at `http://localhost:3000`.

### Production with Traefik

For production environments, use `docker-compose.prod.yml` which includes Traefik labels for reverse proxy and SSL.

```bash
docker compose -f docker-compose.prod.yml up -d --build
```

## Admin Dashboard

Access the dashboard at `/admin/dashboard`.
- Login with the `ADMIN_PASSWORD`.
- View total submission counts and recent reports from the local SQLite backup.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI**: TailwindCSS, Shadcn/UI
- **AI**: Google Gemini (via Vercel AI SDK / Google Generative AI SDK)
- **Database**: Google Sheets (Primary), SQLite (Backup)
- **Deployment**: Docker

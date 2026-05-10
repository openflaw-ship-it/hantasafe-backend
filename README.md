# HantaSafe Hub Backend

News aggregation and REST API backend for HantaSafe Hub, a hantavirus prevention information platform.

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Set environment variables
Copy `.env.example` to `.env` and fill in your credentials:
- SUPABASE_URL: Your Supabase project URL
- - SUPABASE_KEY: Publishable API key
  - - SUPABASE_SERVICE_ROLE_KEY: Service role key (keep secret!)
    - - YOUTUBE_API_KEY: YouTube Data API key
      - - CRON_SECRET: Random 32-character string for cron authentication
       
        - ### 3. Deploy to Vercel
        - ```bash
          vercel
          ```

          ## API Endpoints

          ### GET /api/news
          Returns latest 50 news items from the database.

          ### POST /api/cron/aggregate-news
          Triggers news aggregation from RSS feeds. Requires CRON_SECRET authentication.

          ## Data Sources
          - CDC Hantavirus RSS
          - - WHO Disease Outbreak Notifications
            - - PubMed Hantavirus Publications
             
              - ## Database
              - Uses Supabase PostgreSQL with Row-Level Security policies for data isolation.
             
              - ---
              Built with Node.js, Supabase, and Vercel.

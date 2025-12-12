# Gemini File Search - Project Documentation

## Overview
A simple Express.js application using EJS templates to upload files to the Gemini Files API and search their content using Google's Gemini AI.

## Project Structure

```
├── server/
│   ├── views/                    # EJS templates
│   │   ├── layout.ejs           # Main layout template
│   │   ├── index.ejs            # Home page
│   │   ├── upload.ejs           # File upload page
│   │   ├── search.ejs           # Search query page
│   │   ├── results.ejs          # Search results page
│   │   └── files.ejs            # File management page
│   ├── routes/
│   │   └── fileRoutes.ts        # Express routes for file operations
│   ├── gemini.ts                # Gemini API integration
│   ├── index.ts                 # Express server setup
│   └── routes.ts                # API routes (for additional endpoints)
├── uploads/                      # Temporary file uploads directory
└── package.json
```

## Routes

| Route | Method | Description |
|-------|--------|-------------|
| `/` | GET | Home page with navigation |
| `/upload` | GET | File upload form |
| `/upload` | POST | Handle file upload to Gemini |
| `/search` | GET | Search query form |
| `/search` | POST | Execute search and show results |
| `/files` | GET | List all uploaded files |
| `/files/delete` | POST | Delete a file from Gemini |

## How to Run

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set environment variables:**
   Create a `.env` file or set the `GEMINI_API_KEY` environment variable:
   ```
   GEMINI_API_KEY=your_google_ai_api_key
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Access the application:**
   Open `http://localhost:5000` in your browser

## Features

- **File Upload**: Upload documents (PDF, TXT, DOC, DOCX, etc.) to Google Gemini Files API
- **Natural Language Search**: Query uploaded documents using natural language
- **File Management**: View and delete uploaded files
- **Beautiful UI**: Clean, responsive design using Tailwind CSS

## API Integration

The application uses the `@google/genai` package to interact with:
- **Gemini Files API**: For uploading and managing files
- **Gemini 2.5 Flash**: For searching and answering questions about file content

## Key Files

- `server/gemini.ts`: Contains all Gemini API integration functions
  - `uploadFileToGemini()`: Upload a file to Gemini
  - `listGeminiFiles()`: List all uploaded files
  - `deleteGeminiFile()`: Delete a file
  - `searchFiles()`: Search content within uploaded files

- `server/routes/fileRoutes.ts`: Express routes handling all HTTP endpoints

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Google AI API key from https://aistudio.google.com/apikey | Yes |
| `PORT` | Server port (default: 5000) | No |

## Supported File Types

- PDF (.pdf)
- Plain text (.txt)
- Markdown (.md)
- Microsoft Word (.doc, .docx)
- HTML (.html, .htm)
- JSON (.json)
- CSV (.csv)
- XML (.xml)

## Recent Changes

- December 2024: Initial implementation with EJS templates, Gemini File API integration, and file search functionality

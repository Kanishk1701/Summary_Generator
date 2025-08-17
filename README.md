# Meeting Notes Summarizer

An AI-powered web application that transforms meeting transcripts into structured, actionable summaries with email sharing capabilities.

## Features

- **📄 Text Upload**: Upload transcript files or paste text directly
- **🤖 AI Summarization**: Powered by OpenAI GPT-3.5-turbo
- **✏️ Custom Instructions**: Tailor summaries with custom prompts
- **📝 Editable Output**: Modify generated summaries before sharing
- **📧 Email Sharing**: Send summaries directly to stakeholders
- **📱 Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **AI Integration**: OpenAI API (GPT-3.5-turbo)
- **Email Service**: Nodemailer with Gmail SMTP
- **Deployment**: Ready for Netlify, Vercel, or Heroku

## Quick Start

### Prerequisites

- Node.js (v16 or higher)
- OpenAI API key
- Gmail account with app password (for email functionality)

### Installation

1. **Clone and install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` with your credentials:
   ```
   OPENAI_API_KEY=your_openai_api_key_here
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_gmail_app_password
   PORT=3000
   ```

3. **Start the application:**
   ```bash
   npm start
   ```
   
   For development:
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000`

## API Configuration

### OpenAI API Key
1. Visit [OpenAI Platform](https://platform.openai.com/api-keys)
2. Create a new API key
3. Add it to your `.env` file

### Gmail App Password
1. Enable 2-factor authentication on your Gmail account
2. Generate an app password: [Google Account Settings](https://myaccount.google.com/apppasswords)
3. Use this app password in your `.env` file

## Usage

1. **Upload Transcript**: Choose a text file or paste your meeting notes
2. **Add Instructions**: Optionally specify how you want the summary formatted
3. **Generate Summary**: Click "Generate Summary" to process with AI
4. **Edit & Share**: Modify the output and send via email to stakeholders

## Default Summarization Style

The application uses a precise meeting-notes summarizer that:
- Prefers concise bullet points
- Preserves names, dates, owners, and deadlines
- Extracts action items as "Owner — Task — Due"
- Includes "Risks/Decisions" section when applicable
- Keeps summaries under 400 words

## Deployment

### Netlify/Vercel (Frontend + Serverless Functions)
- Configure environment variables in platform settings
- Deploy with automatic builds from Git repository

### Heroku
```bash
heroku create your-app-name
heroku config:set OPENAI_API_KEY=your_key
heroku config:set EMAIL_USER=your_email
heroku config:set EMAIL_PASS=your_password
git push heroku main
```

## Project Structure

```
meeting-notes-summarizer/
├── public/
│   ├── index.html      # Main frontend interface
│   ├── styles.css      # Application styling
│   └── script.js       # Frontend JavaScript logic
├── server.js           # Express server and API routes
├── package.json        # Dependencies and scripts
├── .env.example        # Environment variables template
└── README.md           # This file
```

## API Endpoints

- `GET /` - Serve main application
- `POST /api/summarize` - Generate AI summary from transcript
- `POST /api/send-email` - Send summary via email

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues or questions:
1. Check the console for error messages
2. Verify API keys are correctly configured
3. Ensure all environment variables are set
4. Test with a simple transcript first

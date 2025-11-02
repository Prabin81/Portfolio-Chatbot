# Prabin Shrestha - AI Portfolio Chatbot

This is a personal portfolio website featuring an AI-powered chatbot that interacts with visitors, answers questions about Prabin's skills, projects, experience, and provides personalized guidance. The chatbot uses OpenAI API integration and a mock response system for offline/demo use.

## Features

- Interactive chatbot for portfolio Q&A
- Modern responsive UI with Tailwind CSS
- Project, skills, experience, education, and contact info
- Persistent chat history (local storage)
- Typing indicator and smooth chat animations

## File Structure

```
index.html         # Main HTML file for the portfolio and chatbot UI
style.css          # Custom styles and scrollbar/animation overrides
utils.js           # Utility functions (formatting, intent extraction, typing indicator, etc.)
profile.js         # Prabin's profile data (skills, projects, experience, education, contact)
script.js          # Main chatbot logic, event handling, OpenAI API integration, chat history
```

## Getting Started

1. Clone or download the repository.
2. Open `index.html` in your browser.
3. The chatbot is ready to use. For OpenAI integration, set your API key in `script.js`.

## Customization

- Update profile data in [`profile.js`](profile.js).
- Modify chatbot logic or UI in [`script.js`](script.js) and [`index.html`](index.html).
- Adjust styles in [`style.css`](style.css).

## License

This project is for personal portfolio use.
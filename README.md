# Portfolio Website with AI Chatbot

A minimalistic, dashboard-style portfolio website featuring a "Bento Grid" layout and an integrated AI chatbot powered by Groq (Llama 3).

## 🚀 Features

- **Dashboard Layout**: Single-screen, non-scrollable interface on desktop.
- **Dark Theme**: Modern glassmorphism aesthetics.
- **AI Chatbot**: Intelligent assistant trained on the user's resume.
- **Responsive**: Adapts layout for mobile devices.

## 📁 Project Structure

- `index.html`: Main entry point.
- `style.css`: All visual styles.
- `script.js`: Interactions and Chatbot logic.
- `assets/`: Images and icons (if applicable).

## 🛠️ Setup & Deployment

### 1. Push to GitHub
1. Initialize a Git repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```
2. Create a new repository on GitHub.
3. Link and push:
   ```bash
   git remote add origin <YOUR_GITHUB_REPO_URL>
   git push -u origin main
   ```

### 2. Deploy on Render
1. Log in to [Render](https://render.com/).
2. Click **New +** -> **Static Site**.
3. Connect your GitHub account and select this repository.
4. Settings:
   - **Build Command**: (Leave empty for static site)
   - **Publish Directory**: `.` (Current directory)
5. Click **Create Static Site**.

### ⚠️ Security Note
The `script.js` file currently contains the Groq API Key to allow the chatbot to function entirely on the client side (browser).
**For a public portfolio, this is risky** as others can scrape your key.
- **Recommended**: Set up a simple backend proxy (Node.js/Express) to hide the key.
- **For now**: If deploying as a static site, ensure you set usage limits on your Groq API console.

## 📄 License
This project is open for personal use.

🛡️ Truth Shield
AI-Powered Fake News Detection & Content Intelligence Platform
<p align="center"> <img src="https://img.shields.io/badge/AI-NLP-blueviolet?style=for-the-badge"/> <img src="https://img.shields.io/badge/FastAPI-Backend-009688?style=for-the-badge&logo=fastapi"/> <img src="https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react"/> <img src="https://img.shields.io/badge/IBM-Watson%20NLU-052FAD?style=for-the-badge&logo=ibm"/> <img src="https://img.shields.io/badge/Auth-IBM%20App%20ID-5C2D91?style=for-the-badge"/> <img src="https://img.shields.io/badge/Deploy-Render-46E3B7?style=for-the-badge"/> <img src="https://img.shields.io/github/license/your-username/truth-shield?style=for-the-badge"/> </p> <p align="center"> <b>Detect misinformation. Understand content. Build trust.</b> </p>
🌟 What is Truth Shield?

Truth Shield is a production-oriented AI platform that evaluates the credibility of news/content using Machine Learning + IBM Watson NLU, wrapped with secure authentication (IBM App ID) and a modern web interface.

It delivers actionable insights—not just labels—by combining classification with sentiment, entities, and keyword extraction.

✨ Key Features
🔍 Fake News Classification (Real vs Fake)
🧠 IBM Watson NLU Insights
Sentiment
Keywords
Entities
Emotion
🔐 Secure Login (IBM App ID)
🖼️ Image Analysis Pipeline (CV + DL)
📊 Confidence Scores + Explainability
⚡ Responsive UI (React + Tailwind)
🧭 System Architecture
🧰 Tech Stack

Frontend

React.js, TypeScript, Tailwind CSS

Backend

FastAPI, Uvicorn

AI / ML

PyTorch, Transformers (HuggingFace), OpenCV, NumPy

IBM Cloud

Watson Natural Language Understanding (NLU)
IBM App ID (Authentication)

Deployment

Render (Backend), Vercel/Netlify (Frontend)
📂 Repository Structure
Truth-Shield/
├── backend/
│   ├── main.py
│   ├── inference.py
│   ├── models/
│   └── requirements.txt
├── src/                # React frontend
├── public/
├── package.json
└── README.md
🚀 Quick Start
1) Clone
git clone https://github.com/your-username/truth-shield.git
cd truth-shield
2) Backend Setup
cd backend
pip install -r requirements.txt
3) Run Backend
uvicorn main:app --reload
4) Frontend Setup
npm install
npm run dev
🔐 Environment Variables

Create backend/.env:

# IBM Watson NLU
IBM_API_KEY=your_ibm_api_key
IBM_SERVICE_URL=your_watson_url

# IBM App ID
IBM_APP_ID_CLIENT_ID=your_client_id
IBM_APP_ID_SECRET=your_secret

# (Optional) App settings
ENV=development
PORT=10000
🧠 How It Works
User Authentication via IBM App ID
Input: Text or image
Processing:
NLP classification (ML model)
Watson NLU analysis (sentiment, entities, keywords)
Optional CV pipeline for images
Output:
Label (Real/Fake)
Confidence score
Structured insights
📸 Screenshots (Add Yours)

Add 2–4 images or a short GIF for better visibility.

![Home](./assets/home.png)
![Result](./assets/result.png)
🎬 Demo

👉 Live Backend: https://truth-shield.onrender.com

👉 Frontend: (add your Vercel/Netlify link)

🏷️ API Endpoints (Sample)
POST /analyze
Content-Type: application/json

{
  "text": "Your news/content here"
}

Response

{
  "label": "Fake",
  "confidence": 0.92,
  "sentiment": "negative",
  "entities": ["..."],
  "keywords": ["..."]
}
🛠️ Deployment Notes (Render)
Root Directory: backend
Build Command: pip install -r requirements.txt

Start Command:

uvicorn main:app --host 0.0.0.0 --port 10000
📈 Roadmap
🌍 Multi-language detection
📊 Analytics dashboard
🧠 BERT fine-tuning
📱 Mobile app
🔎 Source credibility graph
🤝 Contributing

PRs are welcome. For major changes, open an issue first to discuss scope and design.

👨‍💻 Author

Paras Raj Chauhan
B.Tech CSE, SRM University Delhi NCR
GitHub: https://github.com/paras9234-hash

📄 License

MIT License (or your choice)

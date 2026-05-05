# Truth Shield

<div align="center">

## AI-Powered Media Authenticity and Cyber-Safety Platform

### Professional Project Report

**Submitted by:** Paras Raj Chauhan  
**Registration No.:** 11024210025  
**Class:** 4A  
**Semester:** 4th Semester  
**Year:** 2nd Year  
**Prepared on:** May 5, 2026

</div>

---

## Project Identity

| Item | Details |
| --- | --- |
| Project Name | Truth Shield |
| Project Domain | Artificial Intelligence, Cyber Safety, Media Verification |
| Project Type | Web-based AI authenticity detection system |
| Frontend | React, TypeScript, Vite, Tailwind CSS |
| Backend | FastAPI, Python |
| AI/ML | Hugging Face Transformers, Torch, OpenCV, NumPy |
| IBM Services | IBM App ID, IBM Watson Natural Language Understanding |
| Main Goal | Detect suspicious AI-generated media and support responsible digital reporting |

---

## Abstract

Truth Shield is a modern AI-powered web application designed to help users evaluate whether uploaded media is likely authentic or AI-generated. The system combines machine learning inference, image-forensic heuristics, IBM App ID authentication, and IBM Watson Natural Language Understanding to create a practical and user-friendly media verification workflow.

The application allows users to select media categories such as image, video, or audio, authenticate through IBM App ID before performing sensitive actions, upload media for analysis, and receive an authenticity report with AI probability, ensemble scoring, model-wise results, and explanatory signals. It also includes an optional caption or claim field where IBM Watson NLU can analyze the text surrounding suspicious media.

Truth Shield addresses a growing digital problem: AI-generated media can be used for misinformation, impersonation, scams, cyber harassment, and reputational damage. This project provides a strong foundation for AI safety, cybercrime awareness, and responsible digital verification.

---

## Table of Contents

1. Introduction  
2. Problem Statement  
3. Objectives  
4. Project Scope  
5. System Overview  
6. Architecture Diagram  
7. Technology Stack  
8. Frontend Design  
9. Backend Design  
10. AI Model Workflow  
11. IBM Services Used  
12. Authentication Flow  
13. Watson NLU Text Analysis  
14. User Workflow  
15. Cybercrime Report Feature  
16. Database and Supabase Layer  
17. Security Considerations  
18. Testing and Verification  
19. Limitations  
20. Future Enhancements  
21. Conclusion  
22. References

---

## 1. Introduction

The rapid growth of generative AI has made it easier than ever to create realistic images, videos, voices, and misleading digital content. While this technology has creative benefits, it also creates serious risks when used for misinformation, scams, impersonation, cybercrime, and manipulation.

Truth Shield is built as a digital protection system that helps users check suspicious media before trusting or sharing it. The application provides an interactive, cyber-forensic interface where a user can upload media and receive a structured authenticity report.

The project combines:

- A polished web interface.
- A Python FastAPI backend.
- AI-image detection models.
- Image forensic heuristics.
- IBM App ID authentication.
- IBM Watson NLU text intelligence.
- A cybercrime reporting support flow.

In simple terms, Truth Shield works as a smart digital shield between users and potentially harmful synthetic media.

---

## 2. Problem Statement

AI-generated and manipulated media can appear realistic enough to mislead ordinary users. A fake image or video, when combined with a powerful caption or false claim, can create panic, damage reputations, or support fraud.

Common problems include:

- Fake images spreading misinformation.
- Deepfake content used for impersonation.
- AI-generated media used in online scams.
- Misleading posts with emotional or harmful captions.
- Difficulty for non-technical users to verify authenticity.
- Lack of simple tools combining media analysis and text-context analysis.

Truth Shield aims to reduce this risk by offering a simple and explainable verification system.

---

## 3. Objectives

The major objectives of the project are:

| Objective | Description |
| --- | --- |
| Media Authenticity Detection | Identify whether uploaded media is likely AI-generated or real |
| AI Probability Score | Show the probability of synthetic media in percentage |
| Ensemble Report | Present final authenticity score from multiple signals |
| Model Transparency | Display model-wise score, confidence, and label |
| IBM Login Protection | Require IBM App ID login before protected actions |
| Text Context Analysis | Use IBM Watson NLU to analyze captions, claims, and headlines |
| Cybercrime Awareness | Provide a reporting flow for suspicious malicious media |
| Professional UI | Deliver a clean, premium, cyber-forensic user experience |

---

## 4. Project Scope

### Included in Current Version

- Image upload and AI-generation detection.
- Protected action login using IBM App ID.
- Optional caption or claim analysis using IBM Watson NLU.
- AI probability score.
- Ensemble scoring.
- Model-wise result cards.
- Cybercrime report modal.
- Local FastAPI backend.
- React-based frontend.

### Planned or Extendable Scope

- Full video deepfake frame analysis.
- Full audio deepfake detection.
- Speech-to-text transcription.
- Evidence storage.
- Admin dashboard.
- Downloadable PDF report.
- Backend token verification.
- Cloud deployment using IBM services.

---

## 5. System Overview

Truth Shield follows a modular architecture.

| Layer | Responsibility |
| --- | --- |
| User Interface | Allows user interaction, upload, progress display, and reports |
| IBM App ID Layer | Authenticates user before protected actions |
| Detection Service | Sends uploaded media to backend API |
| FastAPI Backend | Receives media and performs AI analysis |
| AI Model Layer | Runs Hugging Face-based detection models |
| Forensic Layer | Uses image statistics, edge density, FFT, and color analysis |
| IBM Watson NLU Layer | Analyzes optional caption or claim text |
| Result Layer | Combines scores and displays final report |

---

## 6. Architecture Diagram

```mermaid
flowchart TD
    A["User"] --> B["Truth Shield Frontend"]
    B --> C["Protected Action"]
    C --> D["IBM App ID Login"]
    D --> E["Media Type Selection"]
    E --> F["Upload Image / Video / Audio"]
    F --> G["FastAPI Backend /detect"]
    G --> H["Hugging Face AI Detectors"]
    G --> I["OpenCV and NumPy Forensic Analysis"]
    G --> J["IBM Watson NLU"]
    H --> K["AI Probability"]
    I --> K
    J --> L["Text Context Signals"]
    K --> M["Final Authenticity Report"]
    L --> M
    M --> N["Frontend Result View"]
    N --> O["Cybercrime Report Option"]
```

---

## 7. Technology Stack

### Frontend Stack

| Technology | Purpose |
| --- | --- |
| React | Component-based UI |
| TypeScript | Type-safe frontend development |
| Vite | Fast development server and production build |
| Tailwind CSS | Utility-first styling |
| shadcn-ui style components | Reusable interface components |
| Framer Motion | Smooth UI animations |
| Lucide React | Professional icons |
| Sonner / Toast | Notifications and alerts |
| IBM App ID JS SDK | Browser authentication |

### Backend Stack

| Technology | Purpose |
| --- | --- |
| FastAPI | Backend API framework |
| Uvicorn | ASGI server |
| Python Multipart | File upload support |
| Pillow | Image loading and conversion |
| Torch | Deep learning model execution |
| Transformers | Hugging Face model pipelines |
| OpenCV | Image edge and forensic analysis |
| NumPy | Numerical processing |
| IBM Watson SDK | Watson NLU integration |
| Python Dotenv | Environment variable loading |

---

## 8. Frontend Design

The frontend is designed as a cyber-forensic dashboard with a dark visual style and a clear workflow.

### Main UI Sections

| Section | Description |
| --- | --- |
| Header | Shows the Truth Shield identity |
| Media Selector | Image, Video, and Audio action buttons |
| Caption or Claim | Optional text field for Watson NLU analysis |
| Upload Zone | Drag/drop or browse-based upload interface |
| Analysis View | Animated progress and scanning screen |
| Result View | Authenticity score, explanation, and model cards |
| Watson NLU Panel | Text sentiment, emotion, keywords, and signals |
| Cybercrime Modal | Report suspicious malicious media |

### Important Frontend Files

| File | Purpose |
| --- | --- |
| `src/App.tsx` | Main routing and providers |
| `src/pages/Index.tsx` | Main page workflow and state |
| `src/components/UploadZone.tsx` | Upload UI and IBM login trigger before actions |
| `src/components/AnalysisView.tsx` | Animated analysis screen |
| `src/components/EnsembleResults.tsx` | Final detection results |
| `src/components/CybercrimeReportModal.tsx` | Cybercrime report modal |
| `src/lib/detection-service.ts` | Frontend API client |
| `src/lib/ibm-app-id-auth.ts` | IBM App ID authentication helper |

---

## 9. Backend Design

The backend is built using FastAPI. It exposes a `/detect` endpoint that accepts uploaded files and optional text context.

### Backend Endpoint

```txt
POST /detect
```

### Request Fields

| Field | Type | Description |
| --- | --- | --- |
| `file` | UploadFile | Media file selected by the user |
| `media_type` | string | Image, video, or audio |
| `context_text` | string | Optional caption, headline, or claim |

### Important Backend Files

| File | Description |
| --- | --- |
| `backend/main.py` | FastAPI app and `/detect` route |
| `backend/inference.py` | ML model inference and image heuristics |
| `backend/ibm_services.py` | IBM Watson NLU integration |
| `backend/requirements.txt` | Backend dependencies |

---

## 10. AI Model Workflow

Truth Shield currently uses Hugging Face image-classification models in the backend.

### Models Used

| Model | Purpose |
| --- | --- |
| `umm-maybe/AI-image-detector` | Detects AI-generated image patterns |
| `dima806/deepfake_vs_real_image_detection` | Classifies deepfake vs real image signals |

### Detection Pipeline

```mermaid
flowchart LR
    A["Uploaded File"] --> B["PIL Image Conversion"]
    B --> C["Detector 1"]
    B --> D["Detector 2"]
    C --> E["AI Score 1"]
    D --> F["AI Score 2"]
    E --> G["Average Model Score"]
    F --> G
    G --> H["Forensic Heuristic Adjustments"]
    H --> I["Final AI Probability"]
    I --> J["Authenticity Score"]
```

### Forensic Heuristics

The backend also uses image-based forensic checks:

- Pixel variance.
- Edge density using Canny edge detection.
- Frequency analysis using FFT.
- Unique color count.
- Smoothness detection.
- Low-detail detection.
- Synthetic artifact hints.

This improves the system by combining model predictions with handcrafted forensic signals.

---

## 11. IBM Services Used

Truth Shield uses two IBM services.

| IBM Service | Role in Project |
| --- | --- |
| IBM App ID | Authenticates users before protected actions |
| IBM Watson Natural Language Understanding | Analyzes caption or claim text |

---

## 12. IBM App ID Authentication

IBM App ID is used to protect sensitive actions.

The application does not show a permanent login button. Instead, it asks for login only when the user tries to perform an action.

### Protected Actions

IBM login is triggered before:

- Clicking Image.
- Clicking Video.
- Clicking Audio.
- Clicking the upload zone.
- Dropping a file.
- Opening the cybercrime report flow.

### Required IBM App ID Configuration

The frontend requires:

```txt
VITE_IBM_APP_ID_CLIENT_ID
VITE_IBM_APP_ID_DISCOVERY_ENDPOINT
```

Important: the client ID must come from:

```txt
IBM App ID > Applications > Single-page application
```

It must not come from Service credentials.

### Redirect URLs

For local development, add these redirect URLs in IBM App ID:

```txt
http://localhost:8080
http://127.0.0.1:8080
```

---

## 13. IBM Watson NLU Text Analysis

The field named "Caption or claim" is connected to IBM Watson Natural Language Understanding.

### Purpose of the Field

Fake media is often dangerous because of the claim attached to it. A generated image with a false or emotional caption can mislead people more strongly than the image alone.

Example:

```txt
Breaking news: this person committed a crime.
```

Watson NLU helps analyze the language around the media.

### Watson NLU Extracts

| Feature | Meaning |
| --- | --- |
| Sentiment | Positive, negative, or neutral language tone |
| Emotion | Anger, fear, joy, sadness, or disgust |
| Keywords | Important words or phrases |
| Entities | People, places, organizations, and other named items |
| Categories | Topic classification |
| Risk Signals | Warnings such as strong negative framing or high fear language |

### Required Backend Variables

```txt
IBM_WATSON_NLU_APIKEY
IBM_WATSON_NLU_URL
IBM_WATSON_NLU_VERSION
```

The media detector still works even if Watson NLU is not configured.

---

## 14. Complete User Workflow

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant A as IBM App ID
    participant B as FastAPI Backend
    participant M as ML Models
    participant W as Watson NLU

    U->>F: Clicks Image / Video / Audio / Upload
    F->>A: Requests IBM login
    A-->>F: Returns authentication tokens
    U->>F: Selects media file
    F->>B: Sends file and optional caption
    B->>M: Runs AI media detection
    B->>W: Sends caption or claim if available
    M-->>B: Returns model scores
    W-->>B: Returns text insights
    B-->>F: Returns final authenticity report
    F-->>U: Shows result dashboard
```

---

## 15. Cybercrime Report Feature

Truth Shield includes a cybercrime reporting modal that allows the user to:

- Describe the suspicious incident.
- Upload optional evidence.
- Access the official cybercrime reporting portal.

Current behavior:

- The modal gives the user a reporting interface.
- It is protected by IBM login.
- It gives a submission confirmation in the UI.

Future production behavior:

- Store reports in a database.
- Upload evidence to secure cloud storage.
- Notify an administrator.
- Generate a case ID.
- Export reports as PDF.

---

## 16. Supabase Layer

The project includes Supabase-related files and dependencies.

| File or Dependency | Purpose |
| --- | --- |
| `@supabase/supabase-js` | Supabase client library |
| `src/integration/client.ts` | Supabase client setup |
| `src/integration/types.ts` | Supabase type definitions |
| `supabase/config.toml` | Supabase configuration |
| `supabase/Fucntions/index.ts` | Edge function file |

The active detection flow currently uses the local FastAPI backend:

```txt
http://127.0.0.1:8000/detect
```

The Supabase edge function appears to be an alternative or earlier proxy flow.

---

## 17. Security Considerations

Truth Shield includes security-focused decisions:

- IBM login before protected actions.
- No visible login button cluttering the interface.
- Backend credentials remain server-side.
- IBM Watson NLU keys are backend-only.
- IBM App ID browser configuration uses SPA-safe values.
- User actions are gated before upload and report operations.

### Important Security Notes

- Do not expose IBM `secret` values in frontend code.
- Do not put service credential `apikey` values in `VITE_` variables.
- Rotate any credentials that were accidentally shown publicly.
- In production, verify IBM App ID tokens on the backend.
- Restrict CORS to trusted domains.
- Add upload file size limits.
- Use HTTPS in deployment.

---

## 18. Testing and Verification

The project supports standard development verification.

### Commands

```sh
npm run build
npm test
npm run lint
python -m py_compile backend/main.py backend/ibm_services.py backend/inference.py
```

### Verification Status

| Check | Status |
| --- | --- |
| Frontend production build | Passed |
| Vitest test suite | Passed |
| ESLint | 0 errors, existing warnings only |
| Python syntax check | Passed |

---

## 19. Current Limitations

| Limitation | Explanation |
| --- | --- |
| Video and audio backend processing | UI supports tabs, but full video/audio inference needs more backend work |
| Model label mismatch | UI labels mention XceptionNet, EfficientNet-B4, and ViT, but backend currently runs two Hugging Face models |
| Local API endpoint | Frontend currently points to local backend URL |
| Cybercrime report storage | Report submission is not yet stored permanently |
| Backend token verification | Frontend uses IBM login, but backend token validation should be added for production |
| Watson NLU dependency | Real NLU output requires valid IBM Watson credentials |

---

## 20. Future Enhancements

### AI and Detection Improvements

- Add true XceptionNet, EfficientNet-B4, and ViT checkpoints.
- Add video frame extraction and frame-wise deepfake analysis.
- Add audio deepfake detection.
- Add IBM Watson Speech to Text for audio and video transcription.
- Automatically send transcripts to Watson NLU.
- Add heatmaps or visual forensic overlays.
- Add confidence calibration.

### Cloud and Security Improvements

- Deploy backend on IBM Code Engine.
- Store evidence files in IBM Cloud Object Storage.
- Store secrets in IBM Secrets Manager.
- Add backend App ID token verification.
- Restrict CORS in production.
- Add audit logs.

### Product Improvements

- Add user dashboard.
- Add analysis history.
- Add downloadable PDF reports.
- Add admin review panel.
- Add report tracking ID.
- Add multilingual support.

---

## 21. Deployment Plan

Recommended production deployment:

| Step | Action |
| --- | --- |
| 1 | Build frontend using Vite |
| 2 | Deploy frontend to static hosting |
| 3 | Containerize FastAPI backend |
| 4 | Deploy backend on IBM Code Engine or similar cloud service |
| 5 | Add deployed frontend URL to IBM App ID redirect URLs |
| 6 | Store IBM Watson keys as backend secrets |
| 7 | Replace local backend URL with deployed API URL |
| 8 | Enable HTTPS and restricted CORS |

---

## 22. Project Highlights

Truth Shield stands out because it combines multiple important ideas:

- AI-based media authenticity checking.
- Explainable result presentation.
- IBM authentication.
- IBM natural language intelligence.
- Cybercrime awareness.
- Modern frontend design.
- Extendable backend architecture.

It is not only a detection tool. It is a complete verification experience.

---

## 23. Final Presentation Pitch

Truth Shield is an AI-powered cyber-safety platform that helps users verify suspicious media before trusting or sharing it. It combines machine learning, image forensics, IBM App ID authentication, and IBM Watson Natural Language Understanding to detect synthetic media and analyze the claim surrounding it.

In a digital world where generated content can look real, Truth Shield gives users a practical first line of defense: authenticate, upload, analyze, understand, and act responsibly.

---

## 24. Conclusion

Truth Shield successfully demonstrates how artificial intelligence and cloud services can be combined to build a meaningful digital safety application. The project offers a strong foundation for detecting AI-generated media, analyzing harmful text context, and supporting cybercrime awareness.

The system is modular, visually strong, technically relevant, and suitable for future expansion. With additional backend models, video/audio inference, secure storage, and production deployment, Truth Shield can evolve into a powerful real-world media verification platform.

---

## 25. References

- IBM App ID SPA documentation: https://cloud.ibm.com/docs/appid?topic=appid-single-page
- IBM App ID Login Widget documentation: https://cloud.ibm.com/docs/appid?topic=appid-login-widget
- IBM Watson Natural Language Understanding: https://cloud.ibm.com/docs/natural-language-understanding
- FastAPI documentation: https://fastapi.tiangolo.com
- React documentation: https://react.dev
- Vite documentation: https://vite.dev
- Hugging Face Transformers documentation: https://huggingface.co/docs/transformers

---

<div align="center">

## End of Report

**Truth Shield**  
Designed and developed by **Paras Raj Chauhan**  
Registration No. **11024210025**

</div>

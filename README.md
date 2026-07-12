# 🤖 AI CRM – Intelligent Healthcare CRM with AI Meeting Preparation

An AI-powered Customer Relationship Management (CRM) system built for the healthcare domain. This application helps medical representatives manage Healthcare Professionals (HCPs), track interactions, and leverage AI to generate meeting preparation notes and interaction summaries.

---

# 📌 Project Overview

AI CRM is a full-stack web application developed using **FastAPI**, **React**, **Redux**, **SQLite**, **LangChain**, and **LangGraph**.

The application enables users to:

- Manage Healthcare Professionals (Doctors)
- Record interactions with HCPs
- Generate AI-powered interaction summaries
- Prepare intelligent meeting notes before visiting a doctor
- Manage CRM data efficiently

---

# ✨ Features

## 👨‍⚕️ Healthcare Professional Management

- Add new HCPs
- View all HCPs
- Search HCPs
- Delete HCPs

---

## 📝 Interaction Management

- Record doctor interactions
- Update interaction details
- View interaction history

---

## 🤖 AI Features

### AI Interaction Summary

Automatically generates concise summaries of doctor interactions using **Groq LLM**.

### AI Meeting Preparation

Uses **LangGraph** to prepare intelligent meeting notes including:

- Doctor profile
- Previous interactions
- Suggested discussion topics
- Follow-up recommendations

---

# 🛠 Tech Stack

## Frontend

- React
- Redux Toolkit
- React Router
- Axios
- Vite

---

## Backend

- FastAPI
- SQLAlchemy
- SQLite
- Pydantic
- Uvicorn

---

## AI

- LangChain
- LangGraph
- Groq LLM

---

# 📁 Project Structure

```text
AI CRM
│
├── backend
│   ├── ai_agent.py
│   ├── crud.py
│   ├── database.py
│   ├── interaction_crud.py
│   ├── interaction_models.py
│   ├── interaction_schema.py
│   ├── langgraph_agent.py
│   ├── main.py
│   ├── models.py
│   ├── schemas.py
│   └── requirements.txt
│
├── frontend
│   ├── src
│   ├── public
│   ├── package.json
│   └── vite.config.js
│
├── screenshots
│   ├── dashboard.png
│   ├── hcp-form.png
│   ├── interaction.png
│   ├── summary.png
│   ├── meeting-preparation.png
│   └── swagger-api.png
│
├── README.md
└── .gitignore
```

---

# ⚙️ Installation

## 1️⃣ Clone Repository

```bash
git clone https://github.com/yourusername/ai-crm.git

cd ai-crm
```

---

## 2️⃣ Backend Setup

```bash
cd backend

python -m venv .venv

# Windows
.venv\Scripts\activate

pip install -r requirements.txt
```

Create a `.env` file inside the `backend` folder:

```env
GROQ_API_KEY=your_groq_api_key
```

Run the backend:

```bash
uvicorn main:app --reload
```

Backend runs on:

```
http://127.0.0.1:8000
```

Swagger API:

```
http://127.0.0.1:8000/docs
```

---

## 3️⃣ Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

# 🤖 AI Features

### LangGraph Workflow

The Meeting Preparation feature uses LangGraph to:

- Retrieve doctor information
- Retrieve previous interactions
- Analyze interaction history
- Generate intelligent meeting preparation

---

### Groq LLM

AI responses are generated using:

- LangChain
- Groq API
- Llama model

---

# 📸 Screenshots

## Dashboard

![Dashboard](screenshots/dashboard.png)

---

## Create Healthcare Professional

![HCP Form](screenshots/hcp-form.png)

---

## Interaction Management

![Interaction](screenshots/interaction.png)

---

## AI Interaction Summary

![Summary](screenshots/summary.png)

---

## AI Meeting Preparation

![Meeting Preparation](screenshots/meeting-preparation.png)

---

## Swagger API Documentation

![Swagger API](screenshots/swagger-api.png)

---

# 🚀 Future Improvements

- Authentication & Authorization
- User Roles
- Email Notifications
- Calendar Integration
- Analytics Dashboard
- Cloud Database
- Docker Deployment

---

# 👨‍💻 Author

**Srinadh Dakuri**

AI CRM Assignment

GitHub:
https://github.com/your-github-username

LinkedIn:
https://linkedin.com/in/your-linkedin

---

# 📄 License

This project was developed as part of an AI CRM technical assignment for educational and evaluation purposes.
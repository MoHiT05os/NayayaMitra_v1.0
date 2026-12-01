<div align="center">
  <img src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" width="100" alt="State Emblem of India">
  <br>
  <h1>NyayaMitra</h1>
  <p><em>Your AI companion for Indian law — grounded in the Constitution, BNS, and Evidence Act.</em></p>
</div>

---

## 🏛️ Overview
**NyayaMitra** is a state-of-the-art AI legal assistant built to provide precise, referenced legal analysis for Indian Law. Powered by a local Retrieval-Augmented Generation (RAG) pipeline, it grounds all its responses in specific statutes, including:
- **The Bharatiya Nyaya Sanhita (BNS), 2023** 
- **The Indian Penal Code (IPC)**
- **The Indian Evidence Act**

Rather than hallucinating legal advice, NyayaMitra cross-references your queries against an embedded vector database of official legal texts and cites its sources directly in its responses.

## ✨ Features
- **Accurate Legal Retrieval**: Uses LangChain and ChromaDB for highly contextual document retrieval.
- **Powered by Gemini**: Utilizes Google's `gemini-3.5-flash` model for intelligent, step-by-step legal reasoning.
- **Beautiful & Responsive UI**: A custom-styled Streamlit interface featuring an elegant dark-mode ready Navy/Gold aesthetic.
- **Transparent Citations**: Every response includes the exact legal document and page number it referenced.

## 🚀 Quick Start

### 1. Prerequisites
Ensure you have Python 3.10+ installed.
```bash
# Clone the repository
git clone https://github.com/MoHiT05os/NayayaMitra.git
cd NayayaMitra

# Create and activate a virtual environment
python -m venv venv
# On Windows:
venv\Scripts\activate
# On Mac/Linux:
source venv/bin/activate
```

### 2. Install Dependencies
```bash
pip install -r requirements.txt
```

### 3. Environment Variables
Create a `.env` file in the root directory and add your Google API key (for Gemini) and optionally an OpenAI key (if using OpenAI embeddings):
```env
GOOGLE_API_KEY="your-google-api-key"
OPENAI_API_KEY="your-openai-api-key" # Optional
```

### 4. Run the Application
Launch the elegant chat interface:
```bash
streamlit run streamlit_app.py
```
Then navigate to `http://localhost:8501` in your browser.

## 🛠️ Tech Stack
- **Frontend UI**: [Streamlit](https://streamlit.io/)
- **LLM**: Google Gemini (`gemini-3.5-flash`)
- **Orchestration**: [LangChain](https://python.langchain.com/)
- **Vector Database**: [ChromaDB](https://www.trychroma.com/)
- **Embeddings**: [FastEmbed](https://qdrant.github.io/fastembed/)

## 👥 Contributors
- **Mohit Yadav** ([@MoHiT05os](https://github.com/MoHiT05os))
- **Nysaa Sahni** ([@nysaasahni](https://github.com/nysaasahni))

## ⚖️ Disclaimer
*NyayaMitra is an AI tool designed for informational and educational purposes only. It does not constitute professional legal advice. Always consult a qualified legal professional for advice on specific legal matters.*

# streamlit_app.py - PREMIUM LEGAL CHATBOT UI
import streamlit as st
import os
from pathlib import Path
from dotenv import load_dotenv

load_dotenv()

# YOUR EXACT ask_cli CODE (NO CHANGES)
from src.index import load_chroma
from src.prompts import PROMPT_TEMPLATE
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import PromptTemplate
from langchain_classic.chains import RetrievalQA

@st.cache_resource
def build_qa_chain():
    db = load_chroma(collection_name="legal", persist_directory=Path.cwd() / "chroma_db")
    retriever = db.as_retriever(search_type="similarity", search_kwargs={"k": 4})
    llm = ChatGoogleGenerativeAI(model="gemini-3.5-flash", temperature=0)
    prompt = PromptTemplate(input_variables=["context", "question"], template=PROMPT_TEMPLATE)
    return RetrievalQA.from_chain_type(
        llm=llm, chain_type="stuff", retriever=retriever, 
        return_source_documents=True, chain_type_kwargs={"prompt": prompt},
        input_key="query", output_key="result"
    )

def ask(question: str):
    qa = build_qa_chain()
    response = qa.invoke({"query": question})
    return response.get("result"), response.get("source_documents", [])


st.set_page_config(
    page_title="NyayaMitra", 
    page_icon="⚖️", 
    layout="wide",
    initial_sidebar_state="collapsed"
)

# Custom CSS for premium legal look
st.markdown("""
    <style>
    @import url('https://fonts.googleapis.com/css2?family=Merriweather:wght@300;400;700&family=Inter:wght@400;500;600&display=swap');
    
    .main {
        padding: 2rem;
        font-family: 'Inter', sans-serif;
    }
    h1, h2, h3 {
        font-family: 'Merriweather', serif;
    }
    
    /* Enhance native chat messages for Dark Mode */
    [data-testid="stChatMessage"] {
        background-color: #1e293b; /* Dark slate / navy background */
        color: #f8fafc; /* Crisp white text */
        border: 1px solid #334155;
        border-radius: 12px;
        padding: 1rem;
        box-shadow: 0 4px 6px rgba(0,0,0,0.3);
    }
    /* Ensure markdown text inherits the white color */
    [data-testid="stChatMessage"] p, 
    [data-testid="stChatMessage"] li, 
    [data-testid="stChatMessage"] span, 
    [data-testid="stChatMessage"] h1, 
    [data-testid="stChatMessage"] h2, 
    [data-testid="stChatMessage"] h3 {
        color: #f8fafc !important;
    }
    </style>
""", unsafe_allow_html=True)

# HEADER
col1, col2, col3 = st.columns([1, 2, 1])
with col2:
    st.markdown("""
      <div style="
    text-align: center; 
    padding: 3rem 2rem 2.5rem 2rem;
    background: #1a2b4c; /* Deep Navy */
    border-radius: 16px;
    margin: 1rem -1rem 2rem -1rem;
    box-shadow: 0 10px 30px rgba(26, 43, 76, 0.2);
    border-bottom: 5px solid #D4AF37; /* Gold Trim */
">
    <img src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" width="90" style="margin-bottom: 1rem; filter: drop-shadow(0px 4px 6px rgba(0,0,0,0.3));">
    <!-- MAIN TITLE - Elegant Gold -->
    <h1 style="
        font-size: 3.5rem;
        font-weight: 700;
        color: #D4AF37;
        margin: 0 0 0.5rem 0;
        letter-spacing: 0.02em;
        font-family: 'Merriweather', serif;
    ">
        NyayaMitra
    </h1>
    <p style="color: #cbd5e1; font-size: 1.1rem; font-family: 'Inter', sans-serif;">
        Your AI companion for Indian law — grounded in the Constitution, BNS, and Evidence Act.
    </p>
</div>
    """, unsafe_allow_html=True)

# CHAT HISTORY
if "messages" not in st.session_state:
    st.session_state.messages = [
        {"role": "agent", "content": "Welcome to NyayaMitra. I am your expert legal assistant for the Bharatiya Nyaya Sanhita (BNS) 2023, IPC, and Evidence Act. How may I assist you today?"}
    ]

# DISPLAY CONVERSATION
for message in st.session_state.messages:
    avatar = "🏛️" if message["role"] == "agent" else "👤"
    with st.chat_message(message["role"], avatar=avatar):
        st.markdown(message['content'])

# CENTERED PROMPT INPUT
prompt = st.chat_input(
    "💬 Enter your legal query here...", 
    key="chat_input"
)

if prompt:
    # Add user message
    st.session_state.messages.append({"role": "user", "content": prompt})
    with st.chat_message("user", avatar="👤"):
        st.markdown(prompt)

    # Generate response
    with st.chat_message("agent", avatar="🏛️"):
        with st.spinner("🔍 NyayaMitra is analyzing statutes and precedents..."):
            answer, sources = ask(prompt)
            
            # Display answer natively for perfect markdown rendering
            st.markdown(answer)
            
            # Display sources nicely formatted
            if sources:
                st.divider()
                st.markdown("**📚 Sources:**")
                for i, doc in enumerate(sources, 1):
                    meta = doc.metadata or {}
                    content = doc.page_content if doc.page_content else ""
                    snippet = content[:250] + "..." if len(content) > 250 else content
                    st.info(f"**{i}. {meta.get('source', 'Legal Document')}** (Page {meta.get('page', 'N/A')})  \n\n*{snippet}*")
        
        st.session_state.messages.append({"role": "agent", "content": answer})

# Footer
st.markdown("""
    <div style='text-align: center; margin-top: 2rem; color: #64748b; font-size: 0.85rem;'>
        Disclaimer: NyayaMitra is an AI tool for informational purposes and does not constitute professional legal advice.
    </div>
""", unsafe_allow_html=True)

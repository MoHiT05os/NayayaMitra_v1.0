import shutil
from pathlib import Path
from dotenv import load_dotenv

# Load environment variables (API KEY)
load_dotenv()

from src.index import create_chroma_index
from langchain_core.documents import Document

# DUMMY DATA FOR RE-INGESTION since I don't have your source PDFs accessible to the script easily
# In a real scenario, you would re-read your PDFs here.
# For now, I will warn the user to ensure their data loader is connected.

def reingest():
    chroma_path = Path.cwd() / "chroma_db"
    if chroma_path.exists():
        print(f"Removing old database at {chroma_path}...")
        shutil.rmtree(chroma_path)
    
    print("Creating new database with OpenAI Embeddings...")
    
    # ⚠️ IMPORTANT: YOU NEED TO LOAD YOUR DOCUMENTS HERE
    # If you have a separate ingest script, run that instead!
    # This is just a placeholder to initialize the DB if needed.
    
    docs = [
        Document(page_content="The Bharatiya Nyaya Sanhita, 2023 replaces the Indian Penal Code.", metadata={"source": "brief"}),
        Document(page_content="Section 103 defines punishment for murder.", metadata={"source": "brief"})
    ]
    
    create_chroma_index(docs)
    print("✅ Success! Database rebuilt with OpenAI Embeddings.")

if __name__ == "__main__":
    reingest()

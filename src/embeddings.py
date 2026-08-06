\"\"\"embeddings.py
Wrapper to produce embeddings. Swap to local sentence-transformers if desired.
\"\"\"
from typing import List
from pathlib import Path
import os

def get_embedding_provider(name: str):
    # TODO: wire provider (OpenAI, HuggingFace, or local)
    if name == 'openai':
        from langchain.embeddings import OpenAIEmbeddings
        return OpenAIEmbeddings()
    else:
        # placeholder for sentence-transformers
        from sentence_transformers import SentenceTransformer
        model = SentenceTransformer('all-MiniLM-L6-v2')
        return model.encode

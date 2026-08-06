"""api.py
FastAPI app exposing a minimal /ask endpoint.
"""
from fastapi import FastAPI
from pydantic import BaseModel
from pathlib import Path
from .index import load_chroma
from .retriever_qa import build_retrieval_qa

app = FastAPI(title='LegalAI Pro API')

class Query(BaseModel):
    question: str

@app.post('/ask')
def ask(q: Query):
    db = load_chroma(collection_name="legal", persist_directory=Path.cwd() / "chroma_db")
    retriever = db.as_retriever(search_type='similarity', search_kwargs={'k': 4})
    qa = build_retrieval_qa(retriever)
    res = qa.invoke({"query": q.question})
    return {'answer': res['result'], 'sources': [d.metadata for d in res.get('source_documents', [])]}

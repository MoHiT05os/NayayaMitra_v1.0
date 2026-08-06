# src/query_demo.py
from pathlib import Path
from src.index import load_chroma
from langchain.schema import Document

def retrieve_top_k(question: str, k: int = 5):
    db = load_chroma()
    retriever = db.as_retriever(search_type="similarity", search_kwargs={"k": k})
    docs = retriever.get_relevant_documents(question)
    return docs

if __name__ == "__main__":
    import sys
    if len(sys.argv) < 2:
        print("Usage: python src/query_demo.py \"<your question>\"")
        sys.exit(1)
    q = sys.argv[1]
    docs = retrieve_top_k(q, k=5)
    for i, d in enumerate(docs, start=1):
        md = d.metadata or {}
        print(f"\n=== Result #{i} (score not exposed) ===")
        print("Source:", md.get("source"), "page:", md.get("page"), "chunk:", md.get("chunk"))
        print("Snippet:", d.page_content[:800].replace("\n"," "))
d
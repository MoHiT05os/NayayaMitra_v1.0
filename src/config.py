from pathlib import Path
import os

ROOT = Path(__file__).parent.parent
DATA_DIR = ROOT / 'data'
CHROMA_DIR = Path(os.getenv('CHROMA_DB_DIR', ROOT / 'chroma_db'))

# model / provider names (change to your provider)
EMBEDDING_PROVIDER = 'openai'  # or 'sentence-transformers'
LLM_PROVIDER = 'openai'

import sys
from pathlib import Path
from typing import List
from dotenv import load_dotenv
load_dotenv()

# PDF text layer loader
from langchain_community.document_loaders import PyPDFLoader

# Chunk splitter
from langchain_text_splitters import RecursiveCharacterTextSplitter

# LangChain document schema
from langchain_core.documents import Document


# OCR deps
import pytesseract
from pdf2image import convert_from_path

# Chroma index functions
from src.index import create_chroma_index, DEFAULT_PERSIST_DIR


def ocr_pdf_with_tesseract(pdf_path: Path) -> List[Document]:
    """
    Convert each PDF page to image and extract text using Tesseract OCR.
    Returns list of LangChain Document objects.
    """
    print("🔍 Running Tesseract OCR on scanned PDF...")
    images = convert_from_path(str(pdf_path))
    ocr_docs = []

    for i, img in enumerate(images):
        text = pytesseract.image_to_string(img, lang="eng")

        if text.strip():
            ocr_docs.append(
                Document(
                    page_content=text,
                    metadata={
                        "source": pdf_path.name,
                        "page": i + 1,
                        "ocr": True
                    }
                )
            )

    return ocr_docs


def load_pdf_text_layer(pdf_path: Path) -> List[Document]:
    """
    Try extracting text normally using PyPDFLoader.
    Returns pages as LangChain Document objects.
    """
    print("📄 Trying text layer extraction with PyPDFLoader...")
    loader = PyPDFLoader(str(pdf_path))
    pages = loader.load()
    return pages


def chunk_documents(pages: List[Document], pdf_path: Path,
                    chunk_size: int = 900, chunk_overlap: int = 150) -> List[Document]:
    """
    Split pages into chunks and attach legal metadata.
    """
    print("🧩 Splitting text into chunks...")
    splitter = RecursiveCharacterTextSplitter(
        chunk_size=chunk_size,
        chunk_overlap=chunk_overlap
    )

    docs = splitter.split_documents(pages)

    for idx, d in enumerate(docs):
        md = dict(d.metadata or {})
        md.update({
            "source": pdf_path.name,
            "chunk": idx + 1,
            "legal_domain": "Indian Law",
            "constitution_related": "Indian Constitution / IPC / Acts"
        })
        d.metadata = md

    return docs


def load_and_prepare(pdf_path: Path) -> List[Document]:
    """
    1. Try text extraction
    2. If missing or very small, fallback to OCR
    3. Chunk the text
    """
    pages = load_pdf_text_layer(pdf_path)

    total_chars = sum(len(p.page_content or "") for p in pages)

    if not pages or total_chars < 200:
        print("⚠️ Text layer missing or too small — switching to OCR")
        pages = ocr_pdf_with_tesseract(pdf_path)

    if not pages:
        print("❌ No text found even after OCR.")
        return []

    docs = chunk_documents(pages, pdf_path)
    return docs


def ingest_pdf(path_str: str):
    pdf_path = Path(path_str)

    if not pdf_path.exists():
        print("❌ File not found:", pdf_path)
        sys.exit(1)

    print("\n📘 Ingesting legal PDF:", pdf_path)

    docs = load_and_prepare(pdf_path)

    if not docs:
        print("⚠️ No chunks created. Check OCR or PDF content.")
        return

    print(f"📚 {len(docs)} text chunks ready for embedding & indexing.")

    # Create Chroma vector DB
    db = create_chroma_index(
        docs,
        collection_name="legal",
        persist_directory=DEFAULT_PERSIST_DIR
    )

    print("✅ Legal document indexed successfully!\n")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python -m src.ingest <path-to-pdf>")
        sys.exit(1)

    # Ensure venv pip is used
    try:
        import PIL  # noqa
    except ImportError:
        print("⚠️ Pillow not installed. Run: python -m pip install pillow")

    ingest_pdf(sys.argv[1])

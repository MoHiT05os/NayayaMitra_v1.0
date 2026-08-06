"""retriever_qa.py
A small RetrievalQA wrapper using LangChain.
"""
from langchain.chains import RetrievalQA
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import PromptTemplate
from .prompts import PROMPT_TEMPLATE

def build_retrieval_qa(retriever, temperature: float = 0.0):
    llm = ChatGoogleGenerativeAI(model="gemini-3.5-flash", temperature=temperature)
    prompt = PromptTemplate(input_variables=['context', 'question'], template=PROMPT_TEMPLATE)
    qa = RetrievalQA.from_chain_type(
        llm=llm, 
        chain_type='stuff', 
        retriever=retriever, 
        return_source_documents=True, 
        chain_type_kwargs={'prompt': prompt},
        input_key="query", 
        output_key="result"
    )
    return qa

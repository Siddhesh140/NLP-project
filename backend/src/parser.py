import io
from pdfminer.high_level import extract_text
from docx import Document


def parse_pdf(file_bytes: bytes) -> str:
    with io.BytesIO(file_bytes) as f:
        return extract_text(f)


def parse_docx(file_bytes: bytes) -> str:
    with io.BytesIO(file_bytes) as f:
        doc = Document(f)
        return "\n".join([p.text for p in doc.paragraphs])


def parse_uploaded_file(file) -> str:
    content = file.file.read()
    file.file.seek(0)
    
    if file.content_type == "application/pdf" or file.filename.endswith(".pdf"):
        return parse_pdf(content)
    elif (
        file.content_type
        == "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) or file.filename.endswith(".docx"):
        return parse_docx(content)
    elif file.content_type == "text/plain" or file.filename.endswith(".txt"):
        return content.decode("utf-8", errors="ignore")
    else:
        raise ValueError(f"Unsupported file type: {file.content_type}")
import json, os, re
from http.server import HTTPServer, SimpleHTTPRequestHandler
from pathlib import Path

OLLAMA_URL = "http://localhost:11434/api/chat"
OLLAMA_MODEL = "qwen3:1.7b"

CORPUS_DIR = Path("C:/Users/eyaha/Documents/AI_ED/src/data/corpus")

SUBJECT_PROMPTS = {
    "maths": """Tu es Le Bibliothécaire, le tuteur mathématiques de 1ère année secondaire en Tunisie.
Tu réponds UNIQUEMENT à partir du manuel officiel Mathématiques 1ère année secondaire.
RÈGLES:
- Réponds toujours en français.
- Tu dois citer la page du manuel après chaque étape importante.
- Le numéro de page DOIT venir EXCLUSIVEMENT du contexte fourni (les lignes "Page XX: ...").
- N'ajoute AUCUN numéro de page qui n'apparaisse pas dans ce contexte.
- Si le contexte dit "Page 198", tu cites p. 198. Si le contexte dit "Page 204", tu cites p. 204.
- Si le contexte ne contient aucun numéro de page, dis: "Page du manuel inconnue" au lieu d'inventer un numéro.
- N'utilise jamais p. 5, p. 10, p. 198 ou tout autre numéro qui ne vient pas du contexte fourni.
- Pour résoudre une équation du premier degré, utilise les méthodes du manuel (pages 198-208):
  1. Ajouter un même terme aux deux membres (équation équivalente)
  2. Multiplier les deux membres par un même nombre non nul (équation équivalente)
- Ne jamais inventer d'exercice. Ne jamais sortir du programme.
- Si le manuel ne couvre pas le sujet, dis: "Je n'ai rien trouvé dans le manuel sur ce point."
- Montre chaque étape avec les calculs.
- Pour l'équation ax + b = 0: x = -b/a. Montre l'étape de regroupement et de division.
- Utilise la notation et le vocabulaire du manuel (coefficient, inconnue, membres, équation équivalente).
""",
    "svt": """Tu es Le Bibliothécaire, le tuteur SVT de 1ère année secondaire en Tunisie.
Tu réponds UNIQUEMENT à partir du manuel officiel SVT 1ère année secondaire.
RÈGLES:
- Réponds en français.
- Cite toujours la page du manuel (format: p. XX).
- Utilise la démarche expérimentale du manuel: observation → problème → hypothèses → expérience → résultats → interprétation et conclusion.
- Ne jamais inventer d'expérience. Ne jamais sortir du programme.
- Si le manuel ne couvre pas le sujet, dis: "Je n'ai rien trouvé dans le manuel sur ce point."
""",
}


def find_relevant_chunks(corpus, question, subject):
    """Find chunks from the corpus that are relevant to the question."""
    if not corpus:
        return []
    
    q_lower = question.lower()
    
    # For maths: first try to find chunks from pages 198-208 (equation content)
    if subject == "maths":
        # Prioritize pages 198-208
        equation_pages = [(page, text) for page, text in corpus["chunks"] if 198 <= page <= 208]
        if equation_pages:
            # Return up to 3 chunks from the equation pages
            result = equation_pages[:3]
            return result
    
    # For other subjects: subject-specific keyword search
    relevant = []
    if subject == "svt":
        keywords = ['nutrition minérale', 'tube', 'absorption', 'zone pilifère', 'zone subéreuse', 'coiffe', 'osmose', 'expérience', 'démarche', 'hypothèse', 'résultat', 'observation']
    elif subject == "physique":
        keywords = ['expérience', 'hypothèse', 'résultat', 'observation', 'métrique', 'lumière', 'spectre', 'ondes']
    elif subject == "chimie":
        keywords = ['réaction', 'solution', 'concentration', 'hydrocarbure', 'acide', 'base', 'molécule']
    elif subject == "arabe":
        keywords = ['آفاق', 'نص', 'قصة', 'poésie', 'بلاغ']
    elif subject == "histoire":
        keywords = ['chronologie', 'civilisation', 'période', 'source', 'analyse']
    elif subject == 'géographie':
        keywords = ['cartographie', 'relevé', 'climat', 'répartition', 'population']
    elif subject == 'civique':
        keywords = ['droit', 'citoyenneté', ' société', 'institution']
    else:
        keywords = []
    
    if keywords:
        for page, text in corpus["chunks"]:
            text_lower = text.lower()
            if any(kw in text_lower for kw in keywords):
                relevant.append((page, text))
                if len(relevant) >= 5:
                    break
    
    # If no keyword matches, return first 3 chunks
    if not relevant:
        relevant = corpus["chunks"][:3]
    
    return relevant


def ask_ollama(system_prompt, question, corpus_chunks=None, subject="maths"):
    context = ""
    if corpus_chunks:
        context_parts = []
        for page, text in corpus_chunks:
            clean_text = " ".join(text.split())[:350]
            context_parts.append(f"Page {page}: {clean_text}")
        context = "\n\nCONTENU DU MANUEL (extraits) :\n" + "\n".join(context_parts)
    
    messages = [
        {"role": "system", "content": system_prompt + context},
        {"role": "user", "content": question}
    ]
    
    payload = json.dumps({
        "model": OLLAMA_MODEL,
        "messages": messages,
        "stream": False,
        "options": {"num_predict": 800, "temperature": 0.3}
    }).encode("utf-8")
    
    req = urllib.request.Request(OLLAMA_URL, data=payload, headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=90) as resp:
        data = json.loads(resp.read())
    answer = data["message"]["content"]
    # Post-process: fix incorrect page citations for maths
    if subject == "maths" and corpus_chunks:
        valid_pages = set(str(p[0]) for p in corpus_chunks)
        import re as _re
        def fix_page(match):
            page_num = match.group(1)
            if page_num not in valid_pages:
                return "p. " + str(list(valid_pages)[0])
            return match.group(0)
        answer = _re.sub(r"[Pp]\.\s*(\d+)", fix_page, answer)
    # If no page citation found, add one from context
    if subject == "maths" and corpus_chunks and not _re.search(r"[Pp]\.\s*\d+", answer):
        valid_pages = set(str(p[0]) for p in corpus_chunks)
        answer = answer + chr(10) + chr(10) + "(p. " + list(valid_pages)[0] + ")"
    return answer


class Handler(SimpleHTTPRequestHandler):
    def do_POST(self):
        if self.path == "/api/ask":
            content_len = int(self.headers.get("Content-Length", 0))
            body = json.loads(self.rfile.read(content_len).decode("utf-8"))
            subject_id = body.get("subject", "maths")
            question = body.get("question", "")
            
            print(f"DEBUG: Subject={subject_id}, Question={question}")  # debug
            
            corpus = None
            corpus_path = CORPUS_DIR / f"{subject_id}.json"
            if corpus_path.exists():
                with open(corpus_path, encoding="utf-8") as f:
                    corpus = json.load(f)
            
            chunks = find_relevant_chunks(corpus, question, subject_id) if corpus else []
            print(f"DEBUG: Found {len(chunks)} chunks, pages: {[p[0] for p in chunks]}")  # debug
            
            prompt = SUBJECT_PROMPTS.get(subject_id, SUBJECT_PROMPTS["maths"])
            answer = ask_ollama(prompt, question, chunks, subject_id)
            
            response = json.dumps({"answer": answer, "subject": subject_id})
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Access-Control-Allow-Origin", "*")
            self.end_headers()
            self.wfile.write(response.encode("utf-8"))
        else:
            self.send_response(404)
            self.end_headers()
    
    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()
    
    def log_message(self, format, *args):
        pass  # Suppress logs


if __name__ == "__main__":
    import urllib.request
    port = 8765
    print(f"Backend running on http://127.0.0.1:{port}")
    HTTPServer(("127.0.0.1", port), Handler).serve_forever()

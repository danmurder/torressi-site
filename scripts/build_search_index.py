import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

def parse_preco(texto):
    """Converte 'R$ 3.299,90' ou 'R$ 3.299' em float (3299.90)."""
    if not texto:
        return None
    limpo = re.sub(r"[^\d,]", "", str(texto)).replace(",", ".")
    try:
        return float(limpo)
    except ValueError:
        return None

def build_index():
    index = [
        # Páginas fixas de guia
        {
            "titulo": "Guia de Notebook Custo-Benefício",
            "categoria": "Guia",
            "tags": ["notebook", "hardware", "memoria", "ssd", "tela", "compras"],
            "resumo": "O que realmente importa olhar antes de comprar sem cair em propaganda de loja.",
            "link": "notebooks.html"
        },
        {
            "titulo": "Seu PC aguenta IA?",
            "categoria": "Guia",
            "tags": ["pc", "gpu", "ram", "upgrade", "ia", "hardware"],
            "resumo": "Checklist direto para saber se seu computador dá conta das ferramentas de hoje.",
            "link": "notebooks.html"
        }
    ]

    # 1. Processa ofertas.json
    ofertas_path = ROOT / "ofertas.json"
    if ofertas_path.exists():
        data = json.loads(ofertas_path.read_text(encoding="utf-8"))
        for item in data.get("ofertas", []):
            if item.get("status") != "ativo":
                continue
            preco_num = parse_preco(item.get("precoVisto"))
            index.append({
                "titulo": item.get("titulo", ""),
                "categoria": item.get("categoriaLabel") or "Oferta",
                "tags": [
                    "oferta",
                    item.get("categoria", ""),
                    item.get("loja", "").lower()
                ],
                "resumo": item.get("resumoRapido") or item.get("analiseTecnica", ""),
                "link": item.get("linkAfiliado") or "ofertas.html",
                "preco": preco_num,
                "loja": item.get("loja", ""),
                "data": item.get("data", "")
            })

    # 2. Processa prompts.json
    prompts_path = ROOT / "prompts.json"
    if prompts_path.exists():
        data = json.loads(prompts_path.read_text(encoding="utf-8"))
        for item in data.get("prompts", []):
            index.append({
                "titulo": item.get("titulo", ""),
                "categoria": f"Prompt · {item.get('categoriaLabel', '')}".strip(" ·"),
                "tags": [
                    "prompt",
                    "ia",
                    item.get("categoria", ""),
                    item.get("categoriaLabel", "").lower()
                ],
                "resumo": item.get("descricao", ""),
                "link": "prompts.html"
            })

    out_path = ROOT / "search-index.json"
    out_path.write_text(json.dumps(index, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"search-index.json atualizado com {len(index)} itens.")

if __name__ == "__main__":
    build_index()

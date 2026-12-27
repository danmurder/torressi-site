import json
from datetime import datetime
from urllib.parse import urlparse, urlencode, parse_qs, urlunparse

# Configure aqui apenas as suas tags diretas (quando o site aceita parâmetro na URL)
CONFIG_AFILIADOS = {
    "amazon.com.br": ("tag", "SUA_TAG_AMAZON-20"),
}

# Lojas que normalmente exigem link gerado no painel ou via API oficial
LOJAS_PAINEL_OU_API = [
    "mercadolivre.com.br",
    "shopee.com.br",
    "magazineluiza.com.br",
    "magalu.com",
]

def aplicar_afiliado(url: str) -> tuple[str, str]:
    """Tenta aplicar tag direta na URL. Se não for suportado, avisa para revisar."""
    parsed = urlparse(url)
    dominio = parsed.netloc.lower().replace("www.", "")

    # Caso 1: aceita parâmetro direto (ex.: Amazon)
    for dom, (chave, valor) in CONFIG_AFILIADOS.items():
        if dom in dominio:
            params = parse_qs(parsed.query)
            params[chave] = [valor]
            nova_query = urlencode(params, doseq=True)
            nova_url = urlunparse(parsed._replace(query=nova_query))
            return nova_url, "afiliado_automatico"

    # Caso 2: exige gerador oficial ou API (ex.: Mercado Livre, Shopee)
    for dom in LOJAS_PAINEL_OU_API:
        if dom in dominio:
            return url, "pendente_link_afiliado"

    return url, "sem_afiliado"

def gerar_rascunhos(itens_entrada: list[dict], arquivo_saida: str = "rascunhos_ofertas.json"):
    rascunhos = []
    for item in itens_entrada:
        link_final, status_afiliado = aplicar_afiliado(item["url"])
        rascunhos.append({
            "titulo": item["titulo"],
            "preco": item.get("preco", ""),
            "categoria": item.get("categoria", "Geral"),
            "link": link_final,
            "status_afiliado": status_afiliado,
            "resumoRapido": "",
            "analiseTecnica": "",
            "paraQuemNao": "",
            "criado_em": datetime.now().strftime("%Y-%m-%d %H:%M"),
        })

    with open(arquivo_saida, "w", encoding="utf-8") as f:
        json.dump(rascunhos, f, ensure_ascii=False, indent=2)

    print(f"Salvo {len(rascunhos)} rascunho(s) em {arquivo_saida}")

if __name__ == "__main__":
    # Teste rápido com 2 links de exemplo
    exemplos = [
        {
            "titulo": "SSD NVMe 1TB (Exemplo)",
            "preco": "R$ 349",
            "categoria": "Hardware",
            "url": "https://www.mercadolivre.com.br/",
        },
        {
            "titulo": "Notebook Custo-Benefício (Exemplo)",
            "preco": "R$ 2.899",
            "categoria": "Notebooks",
            "url": "https://www.amazon.com.br/",
        },
    ]
    gerar_rascunhos(exemplos)

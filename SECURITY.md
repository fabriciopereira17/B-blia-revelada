# Segurança do Bíblia Revelada

- Não inclua senhas, tokens, chaves ou dados pessoais em commits, issues ou arquivos públicos.
- Use autenticação de dois fatores nas contas GitHub e Cloudflare e guarde os códigos de recuperação em local seguro.
- Revise alertas do Dependabot e execute `npm audit` antes de atualizar dependências; teste o build antes de aprovar alterações.
- Mantenha cópia local do repositório e histórico de commits. O Git não é backup das anotações dos visitantes, que ficam no navegador.
- Confira os cabeçalhos HTTP após publicar: a configuração em public/_headers é destinada aos ativos estáticos do Cloudflare; GitHub Pages não aplica esse arquivo.
- Teste leitura bíblica, mapa, vídeo, 3D e áudio após mudanças na CSP.
- Reporte problemas de segurança de forma privada ao mantenedor, se houver canal disponível; não publique segredos ou detalhes exploráveis em issues.

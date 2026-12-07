adiciona arquitetura em camadas e modelo de dados do KumonConecta
# Arquitetura e Modelagem — KumonConecta

## Arquitetura em Camadas (PWA Angular + Supabase)
- **Apresentação:** telas e componentes em Angular (login, lista de alunos, registro de feedback e histórico).
- **Serviços:** validação de campos, montagem da mensagem com variáveis (`{aluno}`, `{responsavel}`) e geração do link `wa.me`.
- **Repositórios:** acesso isolado ao PostgreSQL via `@supabase/supabase-js`, com autenticação e políticas RLS.

## Entidades Principais
- `Usuario` (perfis `auxiliar` e `orientadora`, com bloqueio de inativos e logout por inatividade).
- `Responsavel` (telefone único com código `55`, coleta mínima conforme LGPD).
- `Aluno` (vinculado ao responsável; inativação em vez de exclusão para preservar histórico).
- `ModeloFeedback` (textos prontos com variáveis permitidas).
- `Feedback` (registro imutável com `texto_final` e data gerada no servidor).
```[cite: 6, 9, 10, 11, 13, 14, 15, 20]

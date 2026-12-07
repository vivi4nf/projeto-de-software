# Requisitos e Diretrizes — KumonConecta

## Requisitos Funcionais Prioritários (MVP)
- **RF01:** Autenticação por e-mail/senha com controle por perfil e bloqueio de usuário inativo.
- **RF02:** Cadastro de aluno vinculado ao responsável com telefone único.
- **RF03:** Seleção de aluno e modelo, observação opcional (até 300 caracteres), gravação no banco e abertura do link `wa.me` em até 3 ações.
- **RF04:** Consulta ao histórico individual de feedbacks em ordem decrescente, sem edição ou exclusão.
- **Desejáveis:** RF05 (cobertura de 90%), RF06 (gestão de modelos) e RF07 (avisos gerais por família).

## Segurança, LGPD e Acessibilidade (RNF01–RNF04)
- Autenticação via Supabase Auth (bcrypt), RLS no banco, sem chaves secretas no código e minimização de dados de crianças.
- Áreas de toque de no mínimo 44x44 px, contraste mínimo de 4,5:1, rótulos visíveis e alertas com texto, ícone e cor.
```[cite: 11, 14, 15, 18, 20, 21, 24, 25]

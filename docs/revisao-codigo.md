# Revisão Técnica de Código — KumonConecta

## 1. Arquitetura e Coesão em Camadas
- **Separação de responsabilidades:** O front-end em Angular (PWA) divide-se em Apresentação (telas/componentes), Serviços (regras de negócio, montagem da mensagem e link `wa.me`) e Repositórios (acesso a dados via `@supabase/supabase-js`).
- **Baixo acoplamento e evolução:** A camada de apresentação não acessa o banco diretamente, e a geração do texto/link `wa.me` fica isolada em serviço, permitindo trocar o provedor de dados ou ajustar modelos sem quebrar as telas.
- **Imutabilidade do histórico:** Registros de `Feedback` não são editados nem excluídos; correções geram novo registro e o `texto_final` preserva a mensagem exata do momento do envio.

## 2. Legibilidade e Refatoração
- **Tipagem explícita:** Uso de interfaces/tipos em TypeScript para modelar `Usuario`, `Responsavel`, `Aluno`, `ModeloFeedback` e `Feedback`, reduzindo erros de campo e facilitando manutenção.
- **Funções pequenas e focadas:** Separação clara entre formatação/validação de telefone com DDD (10 ou 11 dígitos, normalizado com DDI `55`), validação do limite de 300 caracteres na observação e montagem da mensagem com `{aluno}` e `{responsavel}`.
- **Padronização de fluxo:** Fluxo de registro mantido em até 3 ações após a escolha do aluno para atender às pausas curtas das 5 auxiliares e da orientadora na Unidade Kumon Intermares.

## 3. Segurança, LGPD e Acessibilidade (RNF01–RNF04)
- **Controle de acesso e dados mínimos:** Autenticação via Supabase Auth (bcrypt), políticas Row Level Security (RLS) no servidor, ausência de chaves privadas/segredos no repositório e não coleta de dados sensíveis/desnecessários de crianças (como CPF, endereço ou notas).
- **Prevenção de falhas:** Validação no formulário e no banco, tratamento seguro de texto sem execução de scripts (`XSS`), codificação correta da mensagem no link `wa.me`, logout por inatividade (30 min) com aviso prévio e mensagens técnicas genéricas.
- **Acessibilidade em pausas curtas:** Áreas de toque de no mínimo 44x44 px, contraste mínimo de 4,5:1, rótulos visíveis e alertas que combinam ícone, texto e cor.

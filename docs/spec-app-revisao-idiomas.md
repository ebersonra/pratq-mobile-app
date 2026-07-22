# App de revisão de estudos (foco inicial: inglês)

Documento de especificação funcional e técnica para os times de front-end e back-end. Cobre modelo de dados, fluxos, gamificação e sugestão de arquitetura.

## 1. Visão geral

App para cadastrar tópicos vistos em aula (ex: Simple Present, To Be) e revisá-los depois de forma leve, com repetição espaçada (SRS) e gamificação. Inclui também uma área de treino de escrita livre com correção gramatical assistida por IA.

Módulos:
1. **Cadastro de conteúdo** — matérias, tópicos, cartões
2. **Revisão (SRS)** — sessão diária de flashcards
3. **Treino de escrita** — produção livre + correção via IA
4. **Gamificação** — streak, XP, ligas, leaderboard (transversal aos módulos acima)

## 2. Modelo de dados

### `subjects` (matérias)
| Campo | Tipo | Descrição |
|---|---|---|
| id | uuid | PK |
| user_id | uuid | dono da matéria |
| name | text | ex: "Inglês" |
| card_template | enum | template padrão de cartão (`qa`, `multiple_choice`, `gap_fill`, `true_false`) |
| created_at | timestamp | |

### `topics` (tópicos)
| Campo | Tipo | Descrição |
|---|---|---|
| id | uuid | PK |
| subject_id | uuid | FK → subjects |
| title | text | ex: "Simple Present vs Present Continuous" |
| summary | text | anotação livre da aula |
| mastery_level | float (0–1) | calculado a partir do histórico de revisão dos cartões do tópico |
| created_at | timestamp | |

### `cards` (cartões de revisão)
| Campo | Tipo | Descrição |
|---|---|---|
| id | uuid | PK |
| topic_id | uuid | FK → topics |
| type | enum | `qa`, `multiple_choice`, `gap_fill`, `true_false` |
| front | text | pergunta/frase com lacuna |
| back | text | resposta |
| options | jsonb | usado só em `multiple_choice` |
| source | enum | `manual`, `ai_generated`, `from_writing_error` |
| created_at | timestamp | |

### `review_states` (estado de repetição espaçada — 1 por cartão por usuário)
| Campo | Tipo | Descrição |
|---|---|---|
| card_id | uuid | FK → cards |
| user_id | uuid | |
| ease_factor | float | fator de facilidade (algoritmo SM-2 simplificado) |
| interval_days | int | intervalo até a próxima revisão |
| due_at | timestamp | quando o cartão volta a aparecer |
| repetitions | int | quantas vezes foi revisado com sucesso seguido |

### `writing_attempts` (treino de escrita)
| Campo | Tipo | Descrição |
|---|---|---|
| id | uuid | PK |
| user_id | uuid | |
| topic_id | uuid nullable | tópico relacionado ao prompt, se houver |
| prompt | text | instrução dada ao usuário |
| original_text | text | frase escrita pelo usuário |
| corrected_text | text | retorno da IA |
| explanation | text | explicação curta do erro |
| generated_card_id | uuid nullable | se um cartão de revisão foi criado a partir do erro |
| created_at | timestamp | |

### `gamification_profiles`
| Campo | Tipo | Descrição |
|---|---|---|
| user_id | uuid | PK |
| xp_total | int | |
| league | enum | `bronze`, `prata`, `ouro`, `diamante` |
| current_streak | int | dias seguidos |
| longest_streak | int | |
| streak_freezes_available | int | proteções de streak disponíveis (ex: 1/semana) |
| last_activity_date | date | usado para calcular streak |

### `daily_activity` (histórico p/ leaderboard semanal)
| Campo | Tipo | Descrição |
|---|---|---|
| user_id | uuid | |
| date | date | |
| xp_earned | int | |
| cards_reviewed | int | |
| sentences_written | int | |

## 3. Fluxos principais

### 3.1 Cadastro de tópico
1. Usuário cria matéria (ou usa existente)
2. Cria tópico com título + anotação da aula
3. Cadastra cartões manualmente **ou** pede geração assistida por IA a partir da anotação (a IA sugere de 5 a 10 cartões variados de tipo)

### 3.2 Sessão de revisão (SRS)
1. App busca em `review_states` todos os cartões com `due_at <= hoje`, ordenados por prioridade
2. Renderiza cartão no formato definido em `cards.type` (alterna tipos entre cartões pra evitar monotonia)
3. Usuário responde → marca "Acertei"/"Errei"
4. Atualiza `ease_factor`, `interval_days` e `due_at` (algoritmo SM-2)
5. Ao fim da sessão: soma XP, atualiza streak em `gamification_profiles`

### 3.3 Treino de escrita
1. App sugere prompt contextual baseado em um tópico (ex: "escreva 3 frases no Present Continuous")
2. Usuário escreve livremente
3. Texto é enviado à IA (Claude via API) com instrução de retornar: versão corrigida + explicação curta do que mudou
4. Se o erro corresponder a um tópico já cadastrado, o `mastery_level` daquele tópico é ajustado para baixo
5. Opcionalmente, o erro vira um novo cartão de revisão (`source: from_writing_error`) — fecha o ciclo entre treino e revisão
6. XP e streak são atualizados

### 3.4 Gamificação (regras)
- **XP**: pontos por cartão revisado corretamente + pontos por frase corrigida enviada (independente de acerto, já que o esforço de produção conta)
- **Streak**: incrementa 1x por dia com qualquer atividade (revisão ou escrita). Quebra se passar 1 dia sem atividade, exceto se houver `streak_freeze` disponível
- **Ligas**: usuários agrupados por faixa de XP semanal, sobem/descem de liga toda semana (top N sobe, bottom N desce)
- **Leaderboard**: ranking semanal dentro da liga atual do usuário, resetado toda segunda-feira

## 4. Endpoints sugeridos (REST, Fastify)

```
POST   /subjects
GET    /subjects
POST   /subjects/:id/topics
GET    /topics/:id
POST   /topics/:id/cards
POST   /topics/:id/cards/generate      # geração de cartões via IA
GET    /review/session                 # retorna cartões due hoje
POST   /review/:cardId/answer          # { result: "correct" | "incorrect" }
POST   /writing/prompt                 # gera prompt contextual
POST   /writing/attempts               # envia frase, recebe correção
GET    /gamification/profile
GET    /gamification/leaderboard
```

## 5. Telas (front-end)

1. **Home** — streak, XP do dia, botão "Revisar agora", botão "Treinar escrita"
2. **Sessão de revisão** — cartão central, progresso da sessão, feedback de acerto/erro
3. **Treino de escrita** — prompt no topo, campo de texto, resultado da correção destacado (diff visual)
4. **Tópicos/Matérias** — lista de matérias → tópicos → nível de domínio (barra de progresso)
5. **Cadastro de tópico** — formulário + botão de gerar cartões via IA
6. **Leaderboard/Liga** — ranking semanal, badge de liga atual

## 6. Stack sugerida

Consistente com os demais apps do portfólio (Bargainly, 4U2 Finance):

- **Front-end**: React Native + Expo
- **Back-end**: Fastify (Node.js/TypeScript)
- **Banco de dados / auth**: Supabase
- **Filas/jobs**: BullMQ (ex: recalcular ligas semanalmente, disparar notificação de streak em risco)
- **Correção de escrita e geração de cartões**: Claude API (chamada de back-end, nunca direto do client, para não expor a key)
- **Infra**: Oracle Cloud Free Tier

## 7. Notas técnicas

- O algoritmo de SRS pode começar com uma versão simplificada do SM-2 (2 níveis de resposta: acertei/errei) antes de evoluir para granularidade maior
- A geração de cartões e a correção de escrita devem compartilhar o mesmo serviço de IA no back-end, com prompts distintos e formato de resposta estruturado (JSON) para facilitar parsing
- `mastery_level` do tópico pode ser recalculado como média ponderada do `ease_factor` dos cartões daquele tópico

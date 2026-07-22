# PratQ — Spec de design e UX/UI

Documento para o time de design. Define identidade visual, princípios de UX e diretrizes de tela, seguindo a mesma linha do 4U2 Finance (paleta rosa/preto) adaptada para um app de uso diário, leve e gamificado.

## 1. Personalidade da marca

PratQ não é "app de estudo" nem "app de flashcard" — é um app de prática rápida e frequente. A UI precisa comunicar isso:
- **Leve**, não corporativo
- **Rápido de entrar e sair** (sessões de 3–5 min)
- **Lúdico sem infantilizar** — gamificação com humor sutil, não mascote fofo demais
- Consistente com a identidade "4U & 4ALL", mas com voz própria (assim como Bargainly e 4U2 Finance têm tons diferentes dentro do mesmo guarda-chuva)

## 2. Paleta de cores

Ponto de partida: o rosa/preto do 4U2 Finance, mas com um ajuste importante — o pedido é "não cansar de olhar/usar", e um app usado todo dia em sessões curtas e repetidas precisa de mais neutro e menos saturação constante do que um app financeiro consultado ocasionalmente.

**Regra central: rosa é tempero, não base.** Preto/carvão só em elementos de destaque pontual, nunca como fundo de tela cheio (fundo escuro grande, olhado várias vezes ao dia, cansa a vista rápido).

| Papel | Cor | Uso |
|---|---|---|
| Fundo principal (light) | Off-white quente (não branco puro) | Fundo de todas as telas — reduz fadiga vs. branco #FFF puro |
| Fundo principal (dark) | Carvão suave (não preto puro #000) | Idem no modo escuro |
| Rosa primário | Rosa do 4U2, levemente dessaturado | Ações principais, streak, destaques de progresso — usado com moderação |
| Preto/grafite | Preto suave do 4U2 | Texto de alta ênfase, ícones, elementos estruturais — não como bloco de fundo grande |
| Neutro (cinza) | Escala de cinza neutro | Textos secundários, bordas, estados inativos |
| Sucesso | Verde suave | Acerto no flashcard, correção validada |
| Atenção | Âmbar suave | Streak em risco, erro recorrente num tópico |

**Diretriz prática**: em qualquer tela, no máximo ~10–15% da área visível deve ser rosa/preto saturado. O resto é neutro. Isso vale principalmente pra tela de revisão, que o usuário vai abrir várias vezes por dia.

## 3. Tipografia

- Fonte única, sans-serif, boa legibilidade em tamanho pequeno (telas de prática têm frases curtas em destaque)
- Hierarquia enxuta: 1 peso para título/destaque, 1 peso regular para corpo — evitar variação excessiva de peso, que cansa visualmente em uso repetido
- Números (XP, streak, contadores) merecem tratamento tipográfico próprio — tamanho um pouco maior, para reforçar a sensação de progresso sem precisar de cor extra

## 4. Princípios de UX (anti-fadiga)

1. **Uma ação por tela.** Tela de revisão mostra 1 cartão por vez, tela de escrita mostra 1 prompt por vez. Nada de dashboards densos nas telas de prática.
2. **Feedback rápido, sem modais.** Acerto/erro e correção de frase aparecem inline, sem popups que interrompem o fluxo.
3. **Gamificação ambiente, não intrusiva.** Streak e XP ficam visíveis num canto discreto durante a prática (não tela cheia de confete a cada acerto — isso cansa rápido em uso diário).
4. **Sessões com fim visível.** Sempre mostrar quantos cartões faltam / quanto tempo falta — sensação de tarefa com fim, não infinita.
5. **Transições curtas e sutis.** Sem animações longas entre cartões — o usuário vai repetir essa transição dezenas de vezes por sessão.
6. **Modo escuro como cidadão de primeira classe.** Dado o uso frequente (inclusive à noite), dark mode não pode ser um "reskin" malfeito — precisa ser desenhado junto com o light mode desde o início.

## 5. Telas e diretrizes específicas

### Home
- Streak e XP do dia no topo, discretos (não like um troféu gigante)
- Dois CTAs principais lado a lado: "Revisar" e "Treinar escrita" — mesma hierarquia visual, sem competir
- Sem lista longa de estatísticas na primeira dobra

### Sessão de revisão (flashcard)
- Cartão centralizado, fundo neutro, sem bordas coloridas pesadas
- Barra de progresso fina no topo (não numérica gritante)
- Cor de acerto/erro aparece só no feedback pontual do cartão, não na tela toda
- Botões de resposta grandes o bastante pro polegar, sem exigir precisão

### Treino de escrita
- Campo de texto em destaque, teclado abre direto (sem tela intermediária)
- Correção aparece abaixo do texto original, com o trecho alterado destacado (sublinhado ou fundo leve, não bloco vermelho grande — errar não deve parecer "prova corrigida")
- Explicação do erro em 1 frase, tom neutro/encorajador

### Tópicos e domínio
- Lista de tópicos com barra de domínio fina por item — sem gráficos pesados
- Cor da barra usa neutro + rosa só quando o domínio está alto (reforço positivo, não alerta constante)

### Leaderboard/Liga
- Foco na posição do próprio usuário (destacada), resto da lista em tom neutro
- Badge de liga simples (forma + cor), sem ilustração complexa por posição

## 6. Gamificação — tratamento visual

- **Streak**: ícone simples + número, cor de destaque só quando streak está em risco (ex: ainda não praticou hoje e o dia está acabando)
- **XP**: number tratado como "moeda" do app, aparece em incremento pequeno após cada ação, sem barra de nível gigante sempre visível
- **Ligas/badges**: formas geométricas simples com a paleta neutra + rosa, evitar ilustração de mascote/personagem (foge do tom "app sério mas leve" que diferencia de concorrentes mais infantilizados)

## 7. Consistência com o portfólio 4U

- Reaproveitar tokens de cor/tipografia já definidos para o 4U2 Finance como base, mas calibrar saturação e proporção de uso conforme a regra da seção 2
- Ícones e componentes de UI (botões, inputs, cards) devem seguir o mesmo sistema de design dos outros apps do portfólio, para consistência de marca e reuso de componentes entre times

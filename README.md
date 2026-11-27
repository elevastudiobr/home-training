# HOME TRAINING

Biblioteca gratuita de exercícios de futebol para treinar em casa. Projeto em Next.js 14, React 18 e TypeScript.

## Requisitos
- Node.js 18.17 ou superior
- npm

## Instalação e execução

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

Para gerar a versão de produção:

```bash
npm run build
npm start
```

## O que está incluído
- Página inicial com identidade esportiva em preto e verde, fotografia e navegação direta.
- **50 exercícios**, organizados em 10 objetivos, com 5 exercícios por objetivo.
- Busca por nome, filtro por objetivo, filtro por nível e ordenação.
- Níveis iniciante, intermediário e avançado.
- Página individual para cada exercício, com descrição, objetivo, materiais, espaço, instruções, erros comuns e cuidados.
- Cronômetro com tempo de execução e descanso específico por exercício.
- O descanso começa automaticamente; ao terminar, o atleta decide quando iniciar a próxima série.
- Imagens locais individuais para os 50 exercícios em `public/images/exercises/`.
- Não há login, perfil, cadastro, banco de dados, favoritos ou rotina pessoal.

## Objetivos e quantidade
| Objetivo | Exercícios |
|---|---:|
| Velocidade | 5 |
| Força | 5 |
| Agilidade | 5 |
| Resistência | 5 |
| Domínio de bola | 5 |
| Drible | 5 |
| Finalização | 5 |
| Passe | 5 |
| Controle e condução | 5 |
| Coordenação motora | 5 |
| **Total** | **50** |

## Imagens
As imagens estão incluídas no pacote e não dependem de URLs externas. Os arquivos seguem o padrão `public/images/exercises/exercise-01.webp` até `exercise-50.webp`. A imagem de destaque original permanece em `public/images/hero/`.

Para trocar uma fotografia, substitua o arquivo mantendo o mesmo nome ou atualize o campo `image` do exercício em `lib/data/exercises.ts`.

## Organização
- `app/` — rotas e estilos globais.
- `components/layout/` — navegação, rodapé e estrutura do site.
- `components/sections/` — seções da página inicial.
- `components/training/` — cards e cronômetro dos exercícios.
- `components/ui/` — elementos visuais reutilizáveis.
- `lib/data/` — catálogo local de exercícios e objetivos.
- `public/images/exercises/` — imagens locais dos exercícios.
- `types/` — tipos TypeScript.

## Observação
Os tempos, séries e descansos são parâmetros iniciais de referência, editáveis em `lib/data/exercises.ts`. Ajuste-os conforme o condicionamento e a orientação técnica adequada para cada pessoa. O cronômetro organiza a sessão, mas não substitui orientação profissional.


## Preparação das imagens

O projeto inclui slots individuais para a logo e para as 50 imagens dos exercícios. Os arquivos `exercise-01.webp` até `exercise-50.webp` são placeholders substituíveis: gere cada foto e salve com o mesmo nome na pasta `public/images/exercises/`. A logo do cabeçalho está em `public/images/brand/logo-home-training.svg`.

Consulte **`GUIA-DE-IMAGENS-E-PROMPTS.md`** para encontrar o caminho de cada arquivo e os 50 prompts individuais, além dos prompts da logo e da imagem principal.

/**
 * Documento OpenAPI 3.0 para a documentação Swagger da API.
 * swagger-ui-express aceita um objeto compatível com OpenAPI 3.0.
 */
export const swaggerDocument = {
  openapi: '3.0.0',
  tags: [
    {
      name: 'Conversas',
      description:
        '**Histórico (REST):** `GET /conversations/messages`. **Parceiro da conversa:** `GET /conversations/partner`. Aluna só vê a própria thread; treinadora envia obrigatoriamente `studentId`. **Ao vivo:** WebSocket upgrade em `/ws/conversations?token=<access JWT Cognito>`. Fluxo cliente: ligar WebSocket → evento servidor `connected` → treinadora envia `{ "type":"join", "studentId":"<uuid aluna>" }` e recebe `joined` → qualquer lado envia `{ "type":"message", "text":"..." }` ou `{ "type":"typing", "active": true|false }`; broadcast: `conversation:message`, `conversation:typing`, `conversation:presence`. Aluna já entra na sala da própria conversa ao conectar. Push `CONVERSATION_NEW_MESSAGE` a cada mensagem gravada (`title` = nome de quem enviou, `message` = texto; `data.type`, `data.studentId` e `data.messageId` como string). Requer `expo_push_token` válido no destinatário.',
    },
    {
      name: 'Rankings',
      description:
        'Ranking mensal por plano (`comum` / `exclusive`) no fuso `America/Sao_Paulo`. Cada registro em `points` no mês vale 10 pontos. Notificações de campeã do mês passado são enviadas automaticamente no dia 1 às 06:00 (horário de Brasília).',
    },
    {
      name: 'Cupons',
      description:
        'Cupons de parceiros. **Treinadora:** CRUD completo; listagem inclui ativos e inativos. **Aluna e treinadora:** leitura de cupons com `status: true`.',
    },
    {
      name: 'Wellbeing',
      description:
        'Conteúdos de wellbeing. Listagem ordenada por `sort_order` ascendente (treinadora define ordem via `POST /wellbeing/reorder`). **Treinadora:** CRUD completo; listagem inclui ativos e inativos. **Aluna e treinadora:** leitura de registros com `status: true`.',
    },
    {
      name: 'Wells',
      description:
        'Itens vinculados a um wellbeing (`wellbeing_id`). Metadados (título, descrição, status). Mídias ficam em `subject-wells`. Resposta inclui `subjects` ordenado por `created_at`. **Treinadora:** CRUD completo. **Aluna:** vê apenas wells ativos cujo wellbeing pai também está ativo. Filtro opcional `wellbeingId` na listagem.',
    },
    {
      name: 'SubjectWells',
      description:
        'Mídias de um well (`well_id`): `foto`, `video_link` (URL externa), `video` (arquivo) ou `pdf`. Campo `midia`: URL JSON ou multipart → S3 em `subject-wells/{trainerId}/midia/{nome-original-sanitizado}` (exceto `video_link`, que persiste a URL informada). **Treinadora:** CRUD. **Aluna e treinadora:** leitura quando o well e o wellbeing pai estão ativos.',
    },
    {
      name: 'Playlists',
      description:
        'Playlists de treino/conteúdo. **Treinadora:** CRUD completo; listagem inclui ativos e inativos. **Aluna e treinadora:** leitura de registros com `status: true`. Campo `playlist_link` é URL externa (Spotify, YouTube etc.).',
    },
    {
      name: 'Avisos',
      description:
        'Avisos da treinadora (`notices`). **Treinadora:** criar e excluir. **Aluna e treinadora:** listagem e detalhe de todos os avisos. O campo `type_plan` (`exclusive`, `comum` ou `ambos`) define para quais alunas é enviada a notificação ao criar; a leitura REST não filtra por plano.',
    },
    {
      name: 'Configuração',
      description:
        'Versão do app, promoção semestral da treinadora e histórico de plano exclusivo das alunas.',
    },
    {
      name: 'Webhooks',
      description:
        'Integrações externas sem autenticação JWT. Webhook Eduzz atualiza `type_plan`, `validation` e `validation_plan` da aluna pelo e-mail do comprador (`data.buyer.email`). Scheduler interno às **00:00** (horário de Brasília) expira planos cuja `validation_plan` é igual ao dia atual (`type_plan: null`, `validation: nao`, `refresh_token: null` e logout no Cognito).',
    },
    {
      name: 'Pastas',
      description:
        'Organização da treinadora: pastas (`folders`) e vínculos de treino, exercício ou set a uma pasta (`folderstotype`, rota `/folders-to-type`). **Somente treinadora autenticada.** `type`: `T` = treino (`training_id`), `E` = exercício (`exercise_id`), `S` = set (`set_id`).',
    },
    {
      name: 'Métodos',
      description:
        'Itens em `methods` vinculados a um programa (`methodprograms` via `method_program_id`). **Treinadora:** CRUD. **Aluna e treinadora:** listagem e detalhe. Filtro opcional `methodProgramId` na listagem.',
    },
    {
      name: 'Introduções',
      description:
        'Textos introdutórios de um programa (`introductions.program_id`). **Treinadora:** CRUD completo. **Aluna e treinadora:** leitura; a aluna só vê introduções cujo programa está com `status: true`. Filtro opcional `programId` na listagem.',
    },
    {
      name: 'Conteúdos de introdução',
      description:
        'Links/mídia vinculados a uma introdução (`contents.introduction_id`). **Treinadora:** CRUD completo; envio de arquivo multipart no campo `link` (foto, PDF, vídeo ou áudio) → S3 em `introduction-contents/{trainerId}/link/...`, ou URL externa em JSON. **Aluna e treinadora:** leitura; a aluna só vê conteúdos cuja introdução pertence a programa ativo. Filtro opcional `introductionId` na listagem.',
    },
    {
      name: 'Bloqueios e denúncias',
      description:
        'Bloqueios pessoais (`restrictions`) por aluna ou treinadora autenticada. O feed social (`GET /posts`, `GET /posts/{postId}`, comentários e likes) filtra automaticamente posts, comentários e autores bloqueados com base no token, sem parâmetros extras. **Denúncia:** apenas aluna, via `POST /restrictions/reports`; não permite denunciar treinadora nem conteúdo de treinadora; envia e-mail para a equipe (SES) e notifica a treinadora (`SOCIAL_REPORT`).',
    },
  ],
  info: {
    title: 'API Backend Reta AI',
    version: '1.0.0',
    description:
      'Documentação da API de autenticação e recursos do backend. Chat treinadora–aluna com WebSocket está documentado na tag **Conversas**. **Execução containerizada:** ver `README-DOCKER.md`; em ambiente local típico via Docker Compose a API fica em **http://localhost:8080** (porta configurável). **AWS:** use a URL pública do load balancer ou API Gateway; WebSockets em `/ws/conversations` exigem LB com suporte a upgrade (e configuração compatível de sticky sessions/target group). **Importação em lote de alunas (planilha):** script operacional `npm run db:import:students` — lê `alunas/alunas.xlsx`, cria usuários no Cognito (admin) e registros em `students` com `validation`, `validation_plan` e `type_plan`; linha `RENOVAR` usa `validation_plan` fixo `2026-11-01` e `validation: nao`; datas futuras usam `validation: sim`. Requer `IMPORT_APPLY=1` e `ENVIRONMENT=production`.',
  },
  servers: [
    {
      url: 'http://localhost:3000',
      description: 'Servidor local (npm / Node na máquina)',
    },
    {
      url: 'http://localhost:8080',
      description: 'Docker Compose (porta pública padrão HTTP_PORT_PUBLISH→3000 no container)',
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Access token do Cognito (retornado no login; token_use=access).',
      },
    },
    schemas: {
      Anamnesis: {
        type: 'object',
        properties: {
          id: { type: 'integer', example: 1 },
          student_id: { type: 'string', format: 'uuid' },
          main_objective: { type: 'string', nullable: true },
          place_training: { type: 'string', nullable: true },
          days_for_week: { type: 'string', nullable: true },
          level_experience: { type: 'string', nullable: true },
          bother: { type: 'string', nullable: true },
          created_at: { type: 'string', format: 'date-time' },
        },
      },
      Restriction: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          author_id: { type: 'string', format: 'uuid' },
          author_type: { type: 'string', enum: ['student', 'trainer'] },
          restriction_type: {
            type: 'string',
            enum: ['student', 'trainer', 'post', 'comment'],
          },
          target_id: { type: 'string', format: 'uuid', nullable: true },
          target_type: { type: 'string', enum: ['student', 'trainer'], nullable: true },
          post_id: { type: 'integer', nullable: true },
          comment_id: { type: 'integer', nullable: true },
          content_type: { type: 'string', nullable: true },
          blocked_user_id: {
            type: 'string',
            format: 'uuid',
            nullable: true,
            description: 'UUID da aluna ou treinadora bloqueada (autor do post/comentário ou alvo do bloqueio).',
          },
          blocked_user_type: {
            type: 'string',
            enum: ['student', 'trainer'],
            nullable: true,
          },
          blocked_name: {
            type: 'string',
            nullable: true,
            description: 'Nome (`full_name`) da pessoa bloqueada.',
          },
          post_content: {
            type: 'string',
            nullable: true,
            description: 'Texto do post quando `restriction_type` é `post`.',
          },
          post_image: {
            type: 'string',
            nullable: true,
            description: 'URL da imagem do post quando `restriction_type` é `post`.',
          },
          comment_content: {
            type: 'string',
            nullable: true,
            description: 'Texto do comentário quando `restriction_type` é `comment`.',
          },
          subject_author_name: {
            type: 'string',
            nullable: true,
            description: 'Igual a `blocked_name` (compatibilidade).',
          },
          subject_author_type: {
            type: 'string',
            enum: ['student', 'trainer'],
            nullable: true,
          },
          created_at: { type: 'string', format: 'date-time' },
        },
      },
      RestrictionCreate: {
        type: 'object',
        required: ['restriction_type'],
        properties: {
          restriction_type: {
            type: 'string',
            enum: ['student', 'trainer', 'post', 'comment'],
          },
          target_id: {
            type: 'string',
            format: 'uuid',
            description:
              'UUID da aluna ou treinadora (formato 8-4-4-4-12 hex; aceita identificadores de perfil como no Cognito).',
          },
          post_id: { type: 'integer', minimum: 1 },
          comment_id: { type: 'integer', minimum: 1 },
          content_type: { type: 'string', nullable: true },
        },
      },
      SocialReportCreate: {
        type: 'object',
        required: ['report_type'],
        properties: {
          report_type: { type: 'string', enum: ['post', 'comment', 'student'] },
          post_id: { type: 'integer', minimum: 1 },
          comment_id: { type: 'integer', minimum: 1 },
          target_id: {
            type: 'string',
            format: 'uuid',
            description:
              'Obrigatório quando `report_type` é `student`. UUID da aluna denunciada (8-4-4-4-12 hex).',
          },
          reason: { type: 'string', nullable: true },
        },
      },
      SocialReportNotificationData: {
        type: 'object',
        description: 'Payload em `Notification.data` para tipo `SOCIAL_REPORT`.',
        properties: {
          reportType: { type: 'string', enum: ['post', 'comment', 'student'] },
          reporterStudentId: { type: 'string', format: 'uuid' },
          reporterName: { type: 'string' },
          reportedName: { type: 'string' },
          contentPreview: { type: 'string', nullable: true },
          reason: { type: 'string', nullable: true },
          summary: { type: 'string' },
          postId: { type: 'integer', nullable: true },
          commentId: { type: 'integer', nullable: true },
          targetStudentId: { type: 'string', format: 'uuid', nullable: true },
        },
      },
      Revaluation: {
        type: 'object',
        description: 'Questionário de reavaliação mensal da aluna (`revaluations`).',
        properties: {
          id: { type: 'integer', example: 1 },
          student_id: { type: 'string', format: 'uuid' },
          front_photo: {
            type: 'string',
            format: 'uri',
            nullable: true,
            description: 'Foto de frente.',
          },
          side_photo: {
            type: 'string',
            format: 'uri',
            nullable: true,
            description: 'Foto de lado.',
          },
          back_photo: {
            type: 'string',
            format: 'uri',
            nullable: true,
            description: 'Foto de costas.',
          },
          current_weight: {
            type: 'number',
            nullable: true,
            description: 'Peso atualizado.',
          },
          monthly_rating: {
            type: 'string',
            nullable: true,
            description: 'Como você avalia esse mês de 0 a 10? Por quê?',
          },
          biggest_achievement: {
            type: 'string',
            nullable: true,
            description: 'Qual foi sua maior vitória nesse período?',
          },
          biggest_challenge: {
            type: 'string',
            nullable: true,
            description: 'Qual foi sua maior dificuldade?',
          },
          training_fit_routine: {
            type: 'boolean',
            nullable: true,
            description: 'Seu treino encaixou bem na sua rotina?',
          },
          favorite_workout: {
            type: 'string',
            nullable: true,
            description:
              'Qual treino desta fase você mais gostou? E em qual treino ou exercício sentiu que mais evoluiu?',
          },
          least_favorite_or_difficult_exercise: {
            type: 'string',
            nullable: true,
            description:
              'Teve algum treino ou exercício que você não gostou ou teve mais dificuldade?',
          },
          nutrition_rating: {
            type: 'string',
            nullable: true,
            description:
              'De 0 a 10, como você avalia sua alimentação neste mês? O que mais te ajudou e o que mais dificultou?',
          },
          energy_rating: {
            type: 'integer',
            nullable: true,
            minimum: 0,
            maximum: 10,
            description: 'De 0 a 10, como você avalia sua disposição e energia durante o mês?',
          },
          body_changes: {
            type: 'string',
            nullable: true,
            description: 'Você percebeu alguma mudança no seu corpo? Qual região mais evoluiu?',
          },
          pain_or_adjustments: {
            type: 'string',
            nullable: true,
            description: 'Existe alguma dor, desconforto ou exercício que gostaria de ajustar?',
          },
          next_month_goal: {
            type: 'string',
            nullable: true,
            description: 'Qual é o seu principal objetivo para o próximo mês?',
          },
          proudest_moment: {
            type: 'string',
            nullable: true,
            description: 'O que fez você se sentir mais orgulhosa de si mesma neste mês?',
          },
          trainer_view: {
            type: 'boolean',
            description: 'Indica se a treinadora já visualizou/vistoriou esta reavaliação.',
            example: false,
          },
          created_at: { type: 'string', format: 'date-time' },
        },
      },
      RevaluationPendingInspection: {
        type: 'object',
        properties: {
          id: { type: 'integer', example: 12 },
          student_id: { type: 'string', format: 'uuid' },
          student_name: { type: 'string', example: 'Maria Silva' },
          created_at: { type: 'string', format: 'date-time' },
        },
      },
      TrainerUnrespondedFeedbackStudentItem: {
        type: 'object',
        required: ['student_id', 'student_name', 'unresponded_count'],
        properties: {
          student_id: { type: 'string', format: 'uuid' },
          student_name: { type: 'string', example: 'Maria Silva' },
          unresponded_count: { type: 'integer', minimum: 0, example: 3 },
        },
      },
      TrainerUnrespondedFeedbacksSummary: {
        type: 'object',
        required: ['total', 'student_ids', 'items'],
        properties: {
          total: { type: 'integer', minimum: 0, example: 12 },
          student_ids: {
            type: 'array',
            items: { type: 'string', format: 'uuid' },
          },
          items: {
            type: 'array',
            items: { $ref: '#/components/schemas/TrainerUnrespondedFeedbackStudentItem' },
          },
        },
      },
      TrainerPastValidityStudentItem: {
        type: 'object',
        required: ['student_id', 'student_name', 'expired_sets_count'],
        properties: {
          student_id: { type: 'string', format: 'uuid' },
          student_name: { type: 'string', example: 'Maria Silva' },
          expired_sets_count: { type: 'integer', minimum: 1, example: 2 },
        },
      },
      TrainerPastValidityStudentsSummary: {
        type: 'object',
        required: ['total', 'student_ids', 'items'],
        properties: {
          total: { type: 'integer', minimum: 0, example: 5 },
          student_ids: {
            type: 'array',
            items: { type: 'string', format: 'uuid' },
          },
          items: {
            type: 'array',
            items: { $ref: '#/components/schemas/TrainerPastValidityStudentItem' },
          },
        },
      },
      Training: {
        type: 'object',
        properties: {
          id: { type: 'integer', example: 1 },
          lyric: { type: 'string', nullable: true },
          description: { type: 'string', nullable: true },
          time: { type: 'integer', example: 45, description: 'Tempo (minutos). Padrão 45 na criação.' },
          type: {
            type: 'string',
            example: 'ambos',
            enum: ['casa', 'academia', 'ambos'],
            description: 'Padrão "ambos" na criação se omitido.',
          },
          muscles: { type: 'string', nullable: true },
          created_at: { type: 'string', format: 'date-time' },
        },
      },
      ProgramLevel: {
        type: 'string',
        enum: ['iniciante', 'intermediário', 'avançado', 'todos os níveis'],
        description:
          'Persistido em minúsculas (pt-BR). Valor "todos os níveis" conta como match de nível com qualquer level_experience da anamnese da aluna.',
      },
      ExerciseLevel: {
        type: 'string',
        enum: ['iniciante', 'intermediário', 'avançado'],
      },
      CatalogPagedList: {
        type: 'object',
        required: ['total', 'totalPage', 'items', 'page', 'pageSize'],
        properties: {
          total: {
            type: 'integer',
            minimum: 0,
            description: 'Quantidade total de registros (não paginada)',
          },
          totalPage: {
            type: 'integer',
            minimum: 0,
            description: 'Quantidade total de páginas com o pageSize informado',
          },
          items: { type: 'array', items: { type: 'object' } },
          page: { type: 'integer', minimum: 1 },
          pageSize: { type: 'integer', minimum: 1, maximum: 100 },
        },
      },
      ProgramTypeCounts: {
        type: 'object',
        required: ['Casa', 'Academia', 'Casa/Academia'],
        properties: {
          Casa: { type: 'integer', minimum: 0 },
          Academia: { type: 'integer', minimum: 0 },
          'Casa/Academia': { type: 'integer', minimum: 0 },
        },
      },
      ProgramPagedList: {
        allOf: [
          { $ref: '#/components/schemas/CatalogPagedList' },
          {
            type: 'object',
            required: ['typeCounts'],
            properties: {
              typeCounts: { $ref: '#/components/schemas/ProgramTypeCounts' },
            },
          },
        ],
      },
      RankingStudentBrief: {
        type: 'object',
        required: ['id', 'full_name', 'photo_perfil', 'trainer_id', 'type_plan'],
        properties: {
          id: { type: 'string', format: 'uuid' },
          full_name: { type: 'string' },
          photo_perfil: { type: 'string', nullable: true },
          trainer_id: { type: 'string', format: 'uuid' },
          type_plan: { type: 'string', nullable: true },
        },
      },
      RankingEntry: {
        type: 'object',
        required: ['rank', 'student', 'trainings_count', 'points'],
        properties: {
          rank: { type: 'integer', minimum: 1 },
          student: { $ref: '#/components/schemas/RankingStudentBrief' },
          trainings_count: { type: 'integer', minimum: 0 },
          points: { type: 'integer', minimum: 0 },
        },
      },
      FeedbackResponse: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          feedback_id: { type: 'integer' },
          response: { type: 'string', nullable: true },
          created_at: { type: 'string', format: 'date-time' },
        },
      },
      Coupon: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          status: { type: 'boolean', nullable: true },
          photo: { type: 'string', nullable: true },
          site: { type: 'string', nullable: true },
          code: { type: 'string', nullable: true },
          site_name: { type: 'string', nullable: true },
          percentage: { type: 'string', nullable: true, example: '10%' },
          description: { type: 'string', nullable: true },
          created_at: { type: 'string', format: 'date-time' },
        },
      },
      MyShop: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          status: { type: 'boolean', nullable: true },
          photo: { type: 'string', nullable: true },
          site: { type: 'string', nullable: true },
          code: { type: 'string', nullable: true },
          site_name: { type: 'string', nullable: true },
          percentage: { type: 'string', nullable: true, example: '10%' },
          description: { type: 'string', nullable: true },
          created_at: { type: 'string', format: 'date-time' },
        },
      },
      Notice: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          trainer_id: { type: 'string', format: 'uuid' },
          message: { type: 'string', nullable: true },
          type_plan: {
            type: 'string',
            enum: ['exclusive', 'comum', 'ambos'],
            description:
              'Audiência da notificação no envio: exclusive (`exclusive`/`consultoria-exclusiva`), comum (`comum`/`plano-academia`) ou ambos',
          },
          created_at: { type: 'string', format: 'date-time' },
        },
      },
      WellbeingItem: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          status: { type: 'boolean', nullable: true },
          photo: { type: 'string', nullable: true },
          tittle: { type: 'string', nullable: true },
          tags: { type: 'string', nullable: true },
          description: { type: 'string', nullable: true },
          sort_order: { type: 'integer', description: 'Ordem de exibição (menor = mais acima).' },
          created_at: { type: 'string', format: 'date-time' },
        },
      },
      WellbeingReorderBody: {
        type: 'object',
        required: ['wellbeingId', 'direction'],
        properties: {
          wellbeingId: { type: 'integer', minimum: 1 },
          direction: {
            type: 'string',
            enum: ['up', 'down'],
            description: 'up = subir na lista; down = descer.',
          },
        },
      },
      MethodItem: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          method_program_id: { type: 'integer' },
          title: { type: 'string' },
          link: { type: 'string' },
          created_at: { type: 'string', format: 'date-time' },
        },
      },
      MethodCreateBody: {
        type: 'object',
        required: ['method_program_id', 'title', 'link'],
        properties: {
          method_program_id: { type: 'integer', minimum: 1 },
          title: { type: 'string' },
          link: { type: 'string' },
        },
      },
      MethodPatchBody: {
        type: 'object',
        minProperties: 1,
        properties: {
          method_program_id: { type: 'integer', minimum: 1 },
          title: { type: 'string' },
          link: { type: 'string' },
        },
      },
      Playlist: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          status: { type: 'boolean', nullable: true },
          photo: { type: 'string', nullable: true },
          playlist_link: { type: 'string', nullable: true },
          tittle: { type: 'string', nullable: true },
          description: { type: 'string', nullable: true },
          created_at: { type: 'string', format: 'date-time' },
        },
      },
      Introduction: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          program_id: { type: 'integer' },
          title: { type: 'string' },
          description: { type: 'string', nullable: true },
          created_at: { type: 'string', format: 'date-time' },
        },
      },
      IntroductionContent: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          introduction_id: { type: 'integer' },
          link: { type: 'string' },
          type: { type: 'string' },
          created_at: { type: 'string', format: 'date-time' },
        },
      },
      SubjectWell: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          well_id: { type: 'integer' },
          midia: { type: 'string' },
          type: {
            type: 'string',
            enum: ['foto', 'video_link', 'video', 'pdf'],
          },
          created_at: { type: 'string', format: 'date-time' },
        },
      },
      Well: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          wellbeing_id: { type: 'integer' },
          status: { type: 'boolean', nullable: true },
          tittle: { type: 'string', nullable: true },
          description: { type: 'string', nullable: true },
          created_at: { type: 'string', format: 'date-time' },
          subjects: {
            type: 'array',
            items: { $ref: '#/components/schemas/SubjectWell' },
          },
        },
      },
      AnamnesisExclusive: {
        type: 'object',
        description: 'Registro em `anamnesisexclusive` (many-to-one com `students`). Campos com várias fotos retornam array de URLs.',
        properties: {
          id: { type: 'integer', example: 1 },
          student_id: { type: 'string', format: 'uuid' },
          full_name: { type: 'string', nullable: true },
          adress: { type: 'string', nullable: true },
          birth: { type: 'string', nullable: true },
          city_country: { type: 'string', nullable: true },
          profession: { type: 'string', nullable: true },
          whatsapp: { type: 'string', nullable: true },
          instagram: { type: 'string', nullable: true },
          indication: { type: 'string', nullable: true },
          link_medical_request: { type: 'string', format: 'uri', nullable: true },
          weight: { type: 'number', format: 'float', nullable: true },
          heigth: { type: 'number', format: 'float', nullable: true },
          waist: { type: 'number', format: 'float', nullable: true },
          abdomen: { type: 'number', format: 'float', nullable: true },
          hip: { type: 'number', format: 'float', nullable: true },
          photos_posture: {
            type: 'array',
            nullable: true,
            maxItems: 3,
            items: { type: 'string', format: 'uri' },
            description: 'Até 3 fotos (URLs no S3).',
          },
          photos_up_leg: {
            type: 'array',
            nullable: true,
            maxItems: 2,
            items: { type: 'string', format: 'uri' },
          },
          photos_up_arms: {
            type: 'array',
            nullable: true,
            maxItems: 2,
            items: { type: 'string', format: 'uri' },
          },
          photos_up_leg_dois: {
            type: 'array',
            nullable: true,
            maxItems: 2,
            items: { type: 'string', format: 'uri' },
          },
          photos_sit: { type: 'string', format: 'uri', nullable: true },
          have_a_children: { type: 'boolean', nullable: true },
          objective: { type: 'string', nullable: true },
          nutritional_monitoring: { type: 'string', nullable: true },
          link_food_planning: { type: 'string', format: 'uri', nullable: true },
          biggest_challenge: { type: 'string', nullable: true },
          already_training: { type: 'string', nullable: true },
          weekly_training_quantity: { type: 'integer', nullable: true },
          time_training: { type: 'integer', nullable: true },
          pain: { type: 'string', nullable: true },
          link_current_workout: { type: 'string', format: 'uri', nullable: true },
          level_trianing: { type: 'integer', nullable: true },
          link_woman_inspiration: { type: 'string', format: 'uri', nullable: true },
          reason: { type: 'string', nullable: true },
          size_shirt: { type: 'string', nullable: true },
          size_leggin: { type: 'string', nullable: true },
          size_top: { type: 'string', nullable: true },
          number_shoe: { type: 'integer', nullable: true },
          created_at: { type: 'string', format: 'date-time' },
        },
      },
      AnamnesisExclusiveCompletion: {
        type: 'object',
        properties: {
          student_id: { type: 'string', format: 'uuid' },
          complete: { type: 'boolean', example: false },
          missing_fields: {
            type: 'array',
            items: { type: 'string' },
            description: 'Campos de dados ainda vazios ou ausentes na última anamnese exclusive.',
          },
        },
      },
      AnamnesisExclusiveCreateBody: {
        type: 'object',
        minProperties: 1,
        description:
          'JSON alternativo ao `multipart/form-data`. Campos de arquivo podem ser URL única (string) ou, para fotos múltiplas, array de URLs. Com multipart, envie os arquivos nos campos homônimos.',
        properties: {
          full_name: { type: 'string', nullable: true },
          adress: { type: 'string', nullable: true },
          birth: { type: 'string', nullable: true },
          city_country: { type: 'string', nullable: true },
          profession: { type: 'string', nullable: true },
          whatsapp: { type: 'string', nullable: true },
          instagram: { type: 'string', nullable: true },
          indication: { type: 'string', nullable: true },
          link_medical_request: { type: 'string', format: 'uri', nullable: true },
          weight: { type: 'number', format: 'float', nullable: true },
          heigth: { type: 'number', format: 'float', nullable: true },
          waist: { type: 'number', format: 'float', nullable: true },
          abdomen: { type: 'number', format: 'float', nullable: true },
          hip: { type: 'number', format: 'float', nullable: true },
          photos_posture: {
            oneOf: [
              { type: 'string', format: 'uri', nullable: true },
              {
                type: 'array',
                maxItems: 3,
                items: { type: 'string', format: 'uri' },
              },
            ],
          },
          photos_up_leg: {
            oneOf: [
              { type: 'string', format: 'uri', nullable: true },
              { type: 'array', maxItems: 2, items: { type: 'string', format: 'uri' } },
            ],
          },
          photos_up_arms: {
            oneOf: [
              { type: 'string', format: 'uri', nullable: true },
              { type: 'array', maxItems: 2, items: { type: 'string', format: 'uri' } },
            ],
          },
          photos_up_leg_dois: {
            oneOf: [
              { type: 'string', format: 'uri', nullable: true },
              { type: 'array', maxItems: 2, items: { type: 'string', format: 'uri' } },
            ],
          },
          photos_sit: { type: 'string', format: 'uri', nullable: true },
          have_a_children: { type: 'boolean', nullable: true },
          objective: { type: 'string', nullable: true },
          nutritional_monitoring: { type: 'string', nullable: true },
          link_food_planning: { type: 'string', format: 'uri', nullable: true },
          biggest_challenge: { type: 'string', nullable: true },
          already_training: { type: 'string', nullable: true },
          weekly_training_quantity: { type: 'integer', nullable: true },
          time_training: { type: 'integer', nullable: true },
          pain: { type: 'string', nullable: true },
          link_current_workout: { type: 'string', format: 'uri', nullable: true },
          level_trianing: { type: 'integer', nullable: true },
          link_woman_inspiration: { type: 'string', format: 'uri', nullable: true },
          reason: { type: 'string', nullable: true },
          size_shirt: { type: 'string', nullable: true },
          size_leggin: { type: 'string', nullable: true },
          size_top: { type: 'string', nullable: true },
          number_shoe: { type: 'integer', nullable: true },
        },
      },
      AppVersion: {
        type: 'object',
        required: ['version', 'created_at'],
        properties: {
          version: { type: 'string', example: '1.2.0' },
          created_at: { type: 'string', format: 'date-time' },
        },
      },
      Folder: {
        type: 'object',
        required: ['id', 'title', 'type', 'created_at'],
        properties: {
          id: { type: 'integer', example: 1 },
          title: { type: 'string', example: 'Treinos de perna' },
          type: { type: 'string', enum: ['T', 'E', 'S'], example: 'T' },
          created_at: { type: 'string', format: 'date-time' },
        },
      },
      FolderToType: {
        type: 'object',
        required: [
          'id',
          'folder_id',
          'training_id',
          'exercise_id',
          'set_id',
          'type',
          'created_at',
        ],
        properties: {
          id: { type: 'integer', example: 1 },
          folder_id: { type: 'integer', example: 1 },
          training_id: { type: 'integer', nullable: true },
          exercise_id: { type: 'integer', nullable: true },
          set_id: { type: 'integer', nullable: true },
          type: { type: 'string', enum: ['T', 'E', 'S'] },
          created_at: { type: 'string', format: 'date-time' },
          folder: {
            type: 'object',
            nullable: true,
            properties: {
              id: { type: 'integer' },
              title: { type: 'string' },
              created_at: { type: 'string', format: 'date-time' },
            },
          },
          training: {
            type: 'object',
            nullable: true,
            properties: {
              id: { type: 'integer' },
              lyric: { type: 'string', nullable: true },
              description: { type: 'string', nullable: true },
              time: { type: 'integer', nullable: true },
              type: { type: 'string', enum: ['casa', 'academia', 'ambos'] },
              muscles: { type: 'string', nullable: true },
              created_at: { type: 'string', format: 'date-time' },
            },
          },
          exercise: {
            type: 'object',
            nullable: true,
            properties: {
              id: { type: 'integer' },
              name: { type: 'string', nullable: true },
              video: { type: 'string', nullable: true },
              type: { type: 'string', nullable: true },
              description: { type: 'string', nullable: true },
              level: { type: 'string', nullable: true },
              created_at: { type: 'string', format: 'date-time' },
            },
          },
          set: {
            type: 'object',
            nullable: true,
            properties: {
              id: { type: 'integer' },
              name: { type: 'string', nullable: true },
              order: { type: 'string', nullable: true },
              cardio: { type: 'string', nullable: true },
              stretching: { type: 'string', nullable: true },
              created_at: { type: 'string', format: 'date-time' },
            },
          },
        },
      },
      FolderToTypeCreateBody: {
        type: 'object',
        required: ['folder_id', 'type'],
        properties: {
          folder_id: { type: 'integer', minimum: 1 },
          type: { type: 'string', enum: ['T', 'E', 'S'] },
          training_id: {
            type: 'integer',
            minimum: 1,
            description: 'Obrigatório quando type é T.',
          },
          exercise_id: {
            type: 'integer',
            minimum: 1,
            description: 'Obrigatório quando type é E.',
          },
          set_id: {
            type: 'integer',
            minimum: 1,
            description: 'Obrigatório quando type é S.',
          },
        },
      },
      FolderToTypePatchBody: {
        type: 'object',
        minProperties: 1,
        properties: {
          folder_id: { type: 'integer', minimum: 1 },
          type: { type: 'string', enum: ['T', 'E', 'S'] },
          training_id: { type: 'integer', minimum: 1, nullable: true },
          exercise_id: { type: 'integer', minimum: 1, nullable: true },
          set_id: { type: 'integer', minimum: 1, nullable: true },
        },
      },
      EduzzWebhookResult: {
        type: 'object',
        required: ['processed', 'event', 'action'],
        properties: {
          processed: { type: 'boolean' },
          event: { type: 'string', example: 'myeduzz.invoice_paid' },
          action: {
            type: 'string',
            enum: ['plan_updated', 'plan_cleared', 'ignored'],
          },
          student_id: { type: 'string', format: 'uuid', nullable: true },
          reason: { type: 'string', nullable: true },
        },
      },
    },
  },
  paths: {
    '/health': {
      get: {
        summary: 'Health check',
        description: 'Verifica se a API está em execução.',
        responses: {
          '200': {
            description: 'API está funcionando',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'string', example: 'ok' },
                  },
                },
              },
            },
          },
        },
      },
    },
    '/version': {
      get: {
        tags: ['Configuração'],
        summary: 'Obter versão do app',
        description: 'Público (sem autenticação). Retorna a versão cadastrada em `version`.',
        responses: {
          '200': {
            description: 'Versão atual',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/AppVersion' },
              },
            },
          },
          '404': { description: 'Versão ainda não cadastrada' },
        },
      },
      post: {
        tags: ['Configuração'],
        summary: 'Cadastrar versão do app',
        description: 'Somente treinadora. Cria o registro inicial (409 se já existir).',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['version'],
                properties: {
                  version: { type: 'string', example: '1.0.0' },
                },
              },
            },
          },
        },
        responses: {
          '201': {
            description: 'Versão cadastrada',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/AppVersion' },
              },
            },
          },
          '400': { description: 'Corpo inválido' },
          '403': { description: 'Somente treinadora' },
          '409': { description: 'Versão já cadastrada (use PATCH)' },
        },
      },
      patch: {
        tags: ['Configuração'],
        summary: 'Atualizar versão do app',
        description: 'Somente treinadora. Altera a versão cadastrada (404 se ainda não existir).',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['version'],
                properties: {
                  version: { type: 'string', example: '1.0.1' },
                },
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Versão atualizada',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/AppVersion' },
              },
            },
          },
          '400': { description: 'Corpo inválido' },
          '403': { description: 'Somente treinadora' },
          '404': { description: 'Versão ainda não cadastrada (use POST)' },
        },
      },
    },
    '/webhooks/eduzz': {
      post: {
        tags: ['Webhooks'],
        summary: 'Webhook Eduzz (fatura paga, reembolsada ou cancelada)',
        description:
          'Público (sem JWT). Evento **`ping`** (e testes `test.*` da Eduzz): retorna **200** sem alterar banco (verificação de URL). Quando `EDUZZ_WEBHOOK_SECRET` está definido no servidor, valida `data.producer.originSecret` nos eventos de fatura. Evento `myeduzz.invoice_paid`: localiza a aluna por `data.buyer.email` (case-insensitive) e atualiza o plano conforme `data.producer.name` (comparação normalizada, sem distinção de maiúsculas/minúsculas): **KI TRAINING- PLANO MENSAL** → `type_plan: comum`, `validation: sim`, `validation_plan` +30 dias; **Consultoria exclusiva- 30 dias** → exclusivo +30 dias; **Consultoria Premium- 3 meses de acompanhamento** → exclusivo +90 dias; **BLACK RELÂMPAGO: 6 MESES** → exclusivo +180 dias. Plano exclusivo define `was_exclusive: true`. Eventos `myeduzz.invoice_refunded` ou `myeduzz.invoice_canceled`: `type_plan: null`, `validation: nao`, `validation_plan: null`. **Expiração automática:** todo dia às **00:00** (fuso `America/Sao_Paulo`), alunas com `validation_plan` igual à data do dia têm `type_plan` definido como `null`, `validation` como `nao`, `refresh_token` limpo e sessão encerrada no Cognito (`AdminUserGlobalSignOut`). Resposta **200** para `ping` e quando o JSON de fatura é válido (mesmo se aluna não encontrada ou produtor não mapeado). Logs no CloudWatch com prefixo `[eduzz-webhook]`.',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['id', 'event', 'data'],
                properties: {
                  id: { type: 'string' },
                  event: {
                    type: 'string',
                    enum: [
                      'ping',
                      'myeduzz.invoice_paid',
                      'myeduzz.invoice_refunded',
                      'myeduzz.invoice_canceled',
                    ],
                  },
                  data: {
                    type: 'object',
                    required: ['buyer', 'producer'],
                    properties: {
                      buyer: {
                        type: 'object',
                        required: ['email'],
                        properties: {
                          email: { type: 'string', format: 'email' },
                        },
                      },
                      producer: {
                        type: 'object',
                        required: ['name'],
                        properties: {
                          name: { type: 'string' },
                          originSecret: { type: 'string' },
                        },
                      },
                    },
                  },
                  sentDate: { type: 'string', format: 'date-time' },
                },
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Webhook processado ou ignorado',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/EduzzWebhookResult' },
              },
            },
          },
          '400': { description: 'Payload inválido' },
          '401': { description: 'originSecret inválido (quando EDUZZ_WEBHOOK_SECRET está configurado)' },
        },
      },
    },
    '/semester-promotion': {
      get: {
        tags: ['Configuração'],
        summary: 'Consultar promoção semestral',
        description:
          '**Treinadora:** retorna o próprio `semester_promotion`. **Aluna:** retorna o `semester_promotion` da treinadora vinculada.',
        security: [{ bearerAuth: [] }],
        responses: {
          '200': {
            description: 'Flag de promoção semestral',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['semester_promotion'],
                  properties: {
                    semester_promotion: { type: 'boolean' },
                  },
                },
              },
            },
          },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna nem treinadora' },
          '404': { description: 'Perfil não encontrado' },
        },
      },
    },
    '/students/{studentId}/was-exclusive': {
      get: {
        tags: ['Configuração'],
        summary: 'Consultar se a aluna já foi exclusiva',
        description:
          '**Aluna:** só pode consultar o próprio `studentId`. **Treinadora:** consulta alunas vinculadas. `was_exclusive` vira `true` quando `type_plan` passa a ser exclusivo (`exclusive` ou `consultoria-exclusiva`) e não volta a `false`.',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'studentId',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        responses: {
          '200': {
            description: 'Histórico de plano exclusivo',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['student_id', 'was_exclusive'],
                  properties: {
                    student_id: { type: 'string', format: 'uuid' },
                    was_exclusive: { type: 'boolean' },
                  },
                },
              },
            },
          },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Acesso negado' },
          '404': { description: 'Aluna não encontrada' },
        },
      },
    },
    '/auth/register': {
      post: {
        summary: 'Registrar usuário',
        description:
          'Cria o usuário no Cognito (atributo custom:typeUser) e persiste em trainers ou students conforme o tipo. Campo **phone** opcional: formato brasileiro `(DDD) número` (ex.: (11) 99999-9999); gravado **apenas na base**, não no Cognito. É necessário confirmar o cadastro por e-mail.',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['email', 'password', 'name', 'typeUser'],
                properties: {
                  email: { type: 'string', format: 'email', example: 'usuario@email.com' },
                  password: { type: 'string', example: 'Senha123!' },
                  name: { type: 'string', example: 'Nome do Usuário' },
                  typeUser: { type: 'string', enum: ['student', 'trainer'], example: 'student' },
                  trainer_id: {
                    type: 'string',
                    format: 'uuid',
                    description:
                      'Obrigatório quando typeUser é student (UUID do treinador). Omitir para trainer.',
                  },
                  phone: {
                    type: 'string',
                    nullable: true,
                    example: '(11) 99999-9999',
                    description:
                      'Opcional. Omitir, null ou omitir campo = sem telefone. Formato (DDD) número quando informado; salvo só no banco.',
                  },
                },
              },
            },
          },
        },
        responses: {
          '201': {
            description: 'Usuário criado. Verifique o e-mail para confirmar o cadastro.',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    message: { type: 'string' },
                    userSub: { type: 'string' },
                    typeUser: { type: 'string', enum: ['student', 'trainer'] },
                  },
                },
              },
            },
          },
          '400': {
            description:
              'Campo(s) ausente(s) (veja `missing`), typeUser inválido, phone fora do formato (XX) XXXX-XXXX/(XX) XXXXX-XXXX, ou senha fora do padrão',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    message: { type: 'string' },
                    missing: {
                      type: 'array',
                      items: { type: 'string', example: 'email' },
                    },
                    field: { type: 'string', description: 'Campo com valor inválido (ex.: typeUser)' },
                  },
                },
              },
            },
          },
          '404': { description: 'Treinador não encontrado (student)' },
          '409': { description: 'E-mail já cadastrado no Cognito ou conflito no banco' },
        },
      },
    },
    '/auth/confirm': {
      post: {
        summary: 'Confirmar cadastro',
        description: 'Confirma o cadastro usando o código enviado por e-mail.',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['email', 'code'],
                properties: {
                  email: { type: 'string', format: 'email' },
                  code: { type: 'string', description: 'Código de 6 dígitos recebido por e-mail' },
                },
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Cadastro confirmado com sucesso.',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    message: { type: 'string' },
                  },
                },
              },
            },
          },
          '400': { description: 'Código inválido ou expirado' },
        },
      },
    },
    '/auth/login': {
      post: {
        summary: 'Login',
        description: 'Autentica o usuário com e-mail e senha.',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['email', 'password'],
                properties: {
                  email: { type: 'string', format: 'email' },
                  password: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Login realizado com sucesso.',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    idToken: { type: 'string' },
                    accessToken: { type: 'string' },
                    refreshToken: { type: 'string' },
                    expiresIn: { type: 'number' },
                  },
                },
              },
            },
          },
          '400': { description: 'Dados inválidos' },
          '401': { description: 'Credenciais inválidas' },
          '403': { description: 'Usuário não confirmado' },
          '404': { description: 'Usuário não encontrado' },
        },
      },
    },
    '/auth/refresh': {
      post: {
        summary: 'Renovar sessão (refresh token)',
        description:
          'Troca o refresh token por novos id/access tokens (AuthFlow REFRESH_TOKEN_AUTH no Cognito). O campo expiresIn vem em segundos.',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['refreshToken'],
                properties: {
                  refreshToken: {
                    type: 'string',
                    description: 'Refresh token retornado no login',
                  },
                },
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Novos tokens emitidos.',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    idToken: { type: 'string' },
                    accessToken: { type: 'string' },
                    refreshToken: { type: 'string' },
                    expiresIn: {
                      type: 'number',
                      description: 'Validade dos novos tokens em segundos (ex.: 3600 = 1 hora)',
                    },
                  },
                },
              },
            },
          },
          '400': { description: 'refreshToken ausente ou inválido' },
          '401': { description: 'Refresh token expirado ou revogado' },
        },
      },
    },
    '/auth/me': {
      get: {
        summary: 'Dados do usuário autenticado',
        description:
          'Retorna o perfil (trainer ou student) conforme o `sub` do access token. Exige Authorization: Bearer com access token do Cognito.',
        security: [{ bearerAuth: [] }],
        responses: {
          '200': {
            description: 'Perfil encontrado.',
            content: {
              'application/json': {
                schema: {
                  oneOf: [
                    {
                      type: 'object',
                      required: ['role', 'profile'],
                      properties: {
                        role: { type: 'string', enum: ['trainer'] },
                        profile: {
                          type: 'object',
                          description:
                            'Campos da tabela trainers (sem refresh_token nem expo_push_token), incluindo `check_winner` (boolean ou null) e `semester_promotion`. Para alterar `semester_promotion`, use PATCH /trainer/semester-promotion.',
                        },
                      },
                    },
                    {
                      type: 'object',
                      required: ['role', 'profile'],
                      properties: {
                        role: { type: 'string', enum: ['student'] },
                        profile: {
                          type: 'object',
                          description:
                            'Campos da tabela students (sem refresh_token nem expo_push_token), incluindo `check_winner`, `validation`, `validation_plan` (data limite do plano, formato YYYY-MM-DD; expira automaticamente às 00:00 de Brasília), `in_revalution` e `was_exclusive` (somente leitura; definido automaticamente quando `type_plan` vira exclusivo).',
                        },
                      },
                    },
                  ],
                },
              },
            },
          },
          '401': { description: 'Token ausente ou inválido' },
          '404': { description: 'Usuário autenticado mas sem registro local' },
        },
      },
      patch: {
        summary: 'Atualizar perfil autenticado',
        description:
          'Atualiza parcialmente o perfil em JSON. `name` e `email` sincronizam com o Cognito via access token; `phone` permanece apenas na base local (formato BR). Os demais campos permanecem apenas no banco. Envie apenas os campos a alterar. Para foto de perfil use PATCH /auth/me/photo. Treinador e aluna. Campos `birth`, `cpf`, `type_plan`, `height`, `weight`, `validation` e `in_revalution` são exclusivos de aluna. `validation_plan` é somente leitura neste endpoint (alteração pela treinadora em PATCH /trainer/students/{studentId}). `check_winner` (boolean ou null) disponível para aluna e treinadora. O token de push Expo não é retornado no GET /auth/me.',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  name: { type: 'string', description: 'Nome completo (mapeado para full_name)' },
                  phone: {
                    type: 'string',
                    nullable: true,
                    description:
                      'Telefone BR (DDD) número ou null para limpar; gravado apenas na base local',
                  },
                  email: { type: 'string', format: 'email' },
                  expo_push_token: {
                    type: 'string',
                    nullable: true,
                    description:
                      'Token Expo Push para notificações; null remove. Ao registrar um token, ele é desvinculado de qualquer outra conta (treinadora ou aluna) que o possua, garantindo que apenas a sessão ativa do dispositivo receba push.',
                  },
                  birth: {
                    type: 'string',
                    nullable: true,
                    description: 'Data (YYYY-MM-DD); apenas student',
                  },
                  cpf: { type: 'string', nullable: true, description: 'Apenas student' },
                  type_plan: { type: 'string', nullable: true, description: 'Apenas student' },
                  height: { type: 'number', nullable: true, description: 'Apenas student' },
                  weight: { type: 'number', nullable: true, description: 'Apenas student' },
                  validation: { type: 'string', nullable: true, description: 'Apenas student' },
                  in_revalution: {
                    type: 'boolean',
                    description: 'Indica se a aluna está em período de reavaliação; apenas student',
                  },
                  check_winner: {
                    type: 'boolean',
                    nullable: true,
                    description: 'Flag de modal/vitória no app; null = padrão',
                  },
                },
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Perfil atualizado; corpo igual ao GET /auth/me.',
            content: {
              'application/json': {
                schema: {
                  oneOf: [
                    {
                      type: 'object',
                      required: ['role', 'profile'],
                      properties: {
                        role: { type: 'string', enum: ['trainer'] },
                        profile: { type: 'object' },
                      },
                    },
                    {
                      type: 'object',
                      required: ['role', 'profile'],
                      properties: {
                        role: { type: 'string', enum: ['student'] },
                        profile: { type: 'object' },
                      },
                    },
                  ],
                },
              },
            },
          },
          '400': { description: 'Corpo vazio, campos inválidos, multipart ou photo_perfil (use /auth/me/photo)' },
          '401': { description: 'Token ausente ou inválido' },
          '404': { description: 'Perfil não encontrado' },
          '409': { description: 'Conflito no banco (ex.: e-mail duplicado)' },
        },
      },
    },
    '/auth/me/photo': {
      patch: {
        summary: 'Atualizar foto de perfil autenticado',
        description:
          'Envia a foto de perfil como arquivo multipart (`photo_perfil`, gravado no S3) ou `photo_perfil: null` em JSON para remover. Retorna o perfil atualizado (mesmo formato do GET /auth/me). Treinador e aluna.',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['photo_perfil'],
                properties: {
                  photo_perfil: {
                    type: 'string',
                    nullable: true,
                    description: 'null remove a foto atual',
                  },
                },
              },
            },
            'multipart/form-data': {
              schema: {
                type: 'object',
                required: ['photo_perfil'],
                properties: {
                  photo_perfil: { type: 'string', format: 'binary' },
                },
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Foto atualizada; corpo igual ao GET /auth/me.',
            content: {
              'application/json': {
                schema: {
                  oneOf: [
                    {
                      type: 'object',
                      required: ['role', 'profile'],
                      properties: {
                        role: { type: 'string', enum: ['trainer'] },
                        profile: { type: 'object' },
                      },
                    },
                    {
                      type: 'object',
                      required: ['role', 'profile'],
                      properties: {
                        role: { type: 'string', enum: ['student'] },
                        profile: { type: 'object' },
                      },
                    },
                  ],
                },
              },
            },
          },
          '400': { description: 'Arquivo ausente ou corpo inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '404': { description: 'Perfil não encontrado' },
          '409': { description: 'Conflito no banco' },
          '503': { description: 'S3 não configurado ao enviar arquivo' },
        },
      },
    },
    '/student/anamnesis': {
      get: {
        summary: 'Obter anamnese da aluna',
        description:
          'Retorna a última anamnese (`anamneses`) da aluna autenticada. 404 se ainda não houver cadastro.',
        security: [{ bearerAuth: [] }],
        responses: {
          '200': {
            description: 'Anamnese encontrada',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Anamnesis' },
              },
            },
          },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna' },
          '404': { description: 'Anamnese não encontrada' },
        },
      },
      post: {
        summary: 'Criar versão da anamnese da aluna',
        description:
          'Cria uma nova versão da anamnese para a aluna autenticada, mesclando campos informados com a última versão existente. Cada envio gera um snapshot no histórico.',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  main_objective: { type: 'string', nullable: true },
                  place_training: { type: 'string', nullable: true },
                  days_for_week: { type: 'string', nullable: true },
                  level_experience: { type: 'string', nullable: true },
                  bother: { type: 'string', nullable: true },
                },
              },
            },
          },
        },
        responses: {
          '201': {
            description: 'Anamnese criada',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Anamnesis' },
              },
            },
          },
          '400': { description: 'Corpo inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna' },
        },
      },
      patch: {
        summary: 'Atualizar anamnese da aluna',
        description:
          'Atualiza a última anamnese da aluna autenticada (PATCH parcial). Retorna 404 se não existir anamnese.',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  main_objective: { type: 'string', nullable: true },
                  place_training: { type: 'string', nullable: true },
                  days_for_week: { type: 'string', nullable: true },
                  level_experience: { type: 'string', nullable: true },
                  bother: { type: 'string', nullable: true },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Anamnese atualizada' },
          '400': { description: 'Corpo inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna' },
          '404': { description: 'Anamnese não encontrada' },
        },
      },
    },
    '/student/anamnesis/history': {
      get: {
        summary: 'Histórico de divisões da aluna',
        description:
          'Lista snapshots da anamnese com foco e frequência definidos (`bother` e `days_for_week`), ordenados da versão mais recente para a mais antiga.',
        security: [{ bearerAuth: [] }],
        responses: {
          '200': {
            description: 'Histórico encontrado',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: { $ref: '#/components/schemas/Anamnesis' },
                },
              },
            },
          },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna' },
        },
      },
    },
    '/student/anamnesis-exclusive': {
      post: {
        summary: 'Criar anamnese exclusive da aluna',
        description:
          'Cria o registro em `anamnesisexclusive` para a aluna autenticada (409 se já existir). Preferencialmente use `multipart/form-data`: arquivos são enviados ao S3 e as URLs são gravadas nos campos correspondentes. Campos com várias fotos (`photos_posture` até 3, `photos_up_leg`, `photos_up_leg_dois`, `photos_up_arms` até 2 cada) são persistidos como JSON array de URLs e retornados como array na resposta. `weight`, `heigth` e `objective` também atualizam `physicals`. Limite: 15 MB por arquivo.',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'multipart/form-data': {
              schema: {
                type: 'object',
                properties: {
                  full_name: { type: 'string' },
                  adress: { type: 'string' },
                  birth: { type: 'string' },
                  city_country: { type: 'string' },
                  profession: { type: 'string' },
                  whatsapp: { type: 'string' },
                  instagram: { type: 'string' },
                  indication: { type: 'string' },
                  link_medical_request: { type: 'string', format: 'binary', description: '1 arquivo (foto, PDF, etc.)' },
                  weight: { type: 'number', format: 'float' },
                  heigth: { type: 'number', format: 'float' },
                  waist: { type: 'number', format: 'float' },
                  abdomen: { type: 'number', format: 'float' },
                  hip: { type: 'number', format: 'float' },
                  photos_posture: {
                    type: 'array',
                    maxItems: 3,
                    items: { type: 'string', format: 'binary' },
                    description: 'Até 3 fotos (repetir o campo ou enviar array conforme o client HTTP).',
                  },
                  photos_up_leg: {
                    type: 'array',
                    maxItems: 2,
                    items: { type: 'string', format: 'binary' },
                  },
                  photos_up_arms: {
                    type: 'array',
                    maxItems: 2,
                    items: { type: 'string', format: 'binary' },
                  },
                  photos_up_leg_dois: {
                    type: 'array',
                    maxItems: 2,
                    items: { type: 'string', format: 'binary' },
                  },
                  photos_sit: { type: 'string', format: 'binary', description: '1 foto' },
                  have_a_children: { type: 'boolean' },
                  objective: { type: 'string' },
                  nutritional_monitoring: { type: 'string' },
                  link_food_planning: { type: 'string', format: 'binary' },
                  biggest_challenge: { type: 'string' },
                  already_training: { type: 'string' },
                  weekly_training_quantity: { type: 'integer' },
                  time_training: { type: 'integer' },
                  pain: { type: 'string' },
                  link_current_workout: { type: 'string', format: 'binary' },
                  level_trianing: { type: 'integer' },
                  link_woman_inspiration: { type: 'string', format: 'binary' },
                  reason: { type: 'string' },
                  size_shirt: { type: 'string' },
                  size_leggin: { type: 'string' },
                  size_top: { type: 'string' },
                  number_shoe: { type: 'integer' },
                },
              },
            },
            'application/json': {
              schema: { $ref: '#/components/schemas/AnamnesisExclusiveCreateBody' },
            },
          },
        },
        responses: {
          '201': {
            description: 'Anamnese exclusive criada',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/AnamnesisExclusive' },
              },
            },
          },
          '400': { description: 'Corpo inválido ou limite de arquivos excedido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna' },
          '409': { description: 'Anamnese exclusive já existe' },
          '503': { description: 'S3 não configurado (`S3_BUCKET`) ao enviar arquivos' },
        },
      },
    },
    '/anamnesis-exclusive/count': {
      get: {
        summary: 'Total de anamneses exclusive da treinadora',
        description:
          'Conta quantos registros existem em `anamnesisexclusive` de alunas vinculadas ao treinador autenticado.',
        security: [{ bearerAuth: [] }],
        responses: {
          '200': {
            description: 'Total de anamneses exclusive',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['total'],
                  properties: {
                    total: { type: 'integer', minimum: 0 },
                  },
                },
              },
            },
          },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é treinador' },
        },
      },
    },
    '/anamnesis-exclusive/students/{studentId}/completion': {
      get: {
        summary: 'Verificar preenchimento da anamnese exclusive',
        description:
          'Aluna consulta a própria `studentId`; treinadora consulta aluna vinculada. Retorna se todos os campos de dados estão preenchidos e lista `missing_fields` quando incompleto.',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'studentId',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        responses: {
          '200': {
            description: 'Status de preenchimento',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/AnamnesisExclusiveCompletion' },
              },
            },
          },
          '400': { description: 'studentId inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Aluna tentando ver outra aluna' },
          '404': { description: 'Aluna não encontrada (treinadora)' },
        },
      },
    },
    '/anamnesis-exclusive/{studentId}': {
      get: {
        summary: 'Obter anamnese exclusive da aluna',
        description:
          'Retorna o registro de anamnese exclusive pelo `student_id` (UUID). Aluna só acessa o próprio; treinadora acessa alunas vinculadas.',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'studentId',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        responses: {
          '200': {
            description: 'Registro encontrado',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/AnamnesisExclusive' },
              },
            },
          },
          '400': { description: 'studentId inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Sem permissão para esta aluna' },
          '404': { description: 'Anamnese exclusive ou aluna não encontrada' },
        },
      },
    },
    '/student/physicals': {
      get: {
        summary: 'Listar registros físicos da aluna',
        description: 'Lista os registros da tabela `physicals` da aluna autenticada (mais recentes primeiro).',
        security: [{ bearerAuth: [] }],
        responses: {
          '200': {
            description: 'Lista em `items`',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    items: { type: 'array', items: { type: 'object' } },
                  },
                },
              },
            },
          },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna' },
        },
      },
      post: {
        summary: 'Criar registro físico',
        description: 'Cria um registro em `physicals`. Envie ao menos um entre `weight`, `height` e `objective`.',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  weight: { type: 'number', nullable: true },
                  height: { type: 'number', nullable: true },
                  objective: { type: 'string', nullable: true },
                },
              },
            },
          },
        },
        responses: {
          '201': { description: 'Registro criado' },
          '400': { description: 'Corpo inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna' },
        },
      },
    },
    '/student/account': {
      delete: {
        summary: 'Excluir conta da aluna',
        description:
          'Remove todos os dados da aluna autenticada nas tabelas do sistema e exclui o usuário no Cognito. Ação irreversível.',
        security: [{ bearerAuth: [] }],
        responses: {
          '204': { description: 'Conta excluída' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Somente alunas podem excluir a própria conta' },
          '500': { description: 'Erro ao excluir conta' },
        },
      },
    },
    '/student/training/today': {
      get: {
        summary: 'Treino de hoje',
        description:
          'Retorna qual treino a aluna autenticada deve fazer hoje, com base nos sets com `status=true` e no campo `order` de cada set.\n\n' +
          'A semana começa na segunda-feira. Para `order` como `"5,6,7"`: segunda→5, terça→6, quarta→7, quinta→5, sexta→6, sábado→7.\n\n' +
          'No domingo: se `order` tiver **6 ids ou menos**, retorna `kind: free_choice` com a mensagem *"Hoje é domingo, escolha qualquer treino ou programa"*. ' +
          'Se tiver **7 ids ou mais**, retorna o **7º** id da ordem.\n\n' +
          'Data e dia da semana usam o fuso `America/Sao_Paulo`. Pode haver mais de um item se a aluna tiver vários sets ativos.',
        security: [{ bearerAuth: [] }],
        responses: {
          '200': {
            description: 'Treino(s) do dia',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['date', 'day_of_week', 'items'],
                  properties: {
                    date: { type: 'string', format: 'date', example: '2026-06-02' },
                    day_of_week: {
                      type: 'integer',
                      minimum: 0,
                      maximum: 6,
                      description: '0=domingo … 6=sábado (America/Sao_Paulo)',
                    },
                    items: {
                      type: 'array',
                      items: {
                        oneOf: [
                          {
                            type: 'object',
                            required: ['kind', 'message', 'set_to_student_id', 'sets_id', 'set'],
                            properties: {
                              kind: { type: 'string', enum: ['free_choice'] },
                              message: {
                                type: 'string',
                                example: 'Hoje é domingo, escolha qualquer treino ou programa',
                              },
                              set_to_student_id: { type: 'integer' },
                              student_id: { type: 'string', format: 'uuid' },
                              sets_id: { type: 'integer' },
                              validity: { type: 'string', nullable: true },
                              status: { type: 'boolean', nullable: true },
                              created_at: { type: 'string', format: 'date-time' },
                              set: {
                                type: 'object',
                                properties: {
                                  id: { type: 'integer' },
                                  name: { type: 'string', nullable: true },
                                  order: { type: 'string', nullable: true },
                                  cardio: { type: 'string', nullable: true },
                                  stretching: { type: 'string', nullable: true },
                                  created_at: { type: 'string', format: 'date-time' },
                                },
                              },
                            },
                          },
                          {
                            type: 'object',
                            required: [
                              'kind',
                              'training_id',
                              'order_index',
                              'set_to_student_id',
                              'sets_id',
                              'set',
                              'training',
                            ],
                            properties: {
                              kind: { type: 'string', enum: ['training'] },
                              training_id: { type: 'integer' },
                              order_index: { type: 'integer', minimum: 0 },
                              set_to_student_id: { type: 'integer' },
                              student_id: { type: 'string', format: 'uuid' },
                              sets_id: { type: 'integer' },
                              validity: { type: 'string', nullable: true },
                              status: { type: 'boolean', nullable: true },
                              created_at: { type: 'string', format: 'date-time' },
                              set: {
                                type: 'object',
                                properties: {
                                  id: { type: 'integer' },
                                  name: { type: 'string', nullable: true },
                                  order: { type: 'string', nullable: true },
                                  cardio: { type: 'string', nullable: true },
                                  stretching: { type: 'string', nullable: true },
                                  created_at: { type: 'string', format: 'date-time' },
                                },
                              },
                              training: {
                                type: 'object',
                                properties: {
                                  id: { type: 'integer' },
                                  lyric: { type: 'string', nullable: true },
                                  description: { type: 'string', nullable: true },
                                  time: { type: 'integer', example: 45 },
                                  type: { type: 'string', enum: ['casa', 'academia', 'ambos'] },
                                  muscles: { type: 'string', nullable: true },
                                  created_at: { type: 'string', format: 'date-time' },
                                },
                              },
                            },
                          },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          '400': { description: 'Ordem de treinos inválida no set' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna' },
          '404': { description: 'Nenhum set ativo ou treino não encontrado' },
        },
      },
    },
    '/student/training/week': {
      get: {
        summary: 'Treinos da semana',
        description:
          'Retorna a grade semanal de treinos da aluna autenticada, com base nos sets com `status=true` e no campo `order`.\n\n' +
          'A semana começa na **segunda-feira** (fuso `America/Sao_Paulo`). Para `order` como `"5,6,7"`: segunda→5, terça→6, quarta→7, quinta→5, sexta→6, sábado→7.\n\n' +
          'Se `order` tiver **6 ids ou menos**, a grade vai de **segunda a sábado**. Se tiver **7 ids ou mais**, inclui também o **domingo** (7º id).\n\n' +
          'O campo `trained` em cada dia indica se o treino foi registrado na semana: há `points` na data do dia **ou** existe `name_training` em `points` na semana igual ao `lyric` do treino agendado (comparação case-insensitive). Registros antigos sem `name_training` continuam valendo pela data.\n\n' +
          'Totais por set: `total_trainings`, `completed_trainings`, `pending_trainings`. `next_training` é o próximo treino pendente a partir de hoje (inclusive).',
        security: [{ bearerAuth: [] }],
        responses: {
          '200': {
            description: 'Grade semanal',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['date', 'day_of_week', 'week_start', 'week_end', 'items'],
                  properties: {
                    date: { type: 'string', format: 'date' },
                    day_of_week: { type: 'integer', minimum: 0, maximum: 6 },
                    week_start: { type: 'string', format: 'date' },
                    week_end: { type: 'string', format: 'date' },
                    items: {
                      type: 'array',
                      items: {
                        type: 'object',
                        required: [
                          'set_to_student_id',
                          'sets_id',
                          'set',
                          'week_start',
                          'week_end',
                          'week_days',
                          'next_training',
                          'total_trainings',
                          'completed_trainings',
                          'pending_trainings',
                        ],
                        properties: {
                          set_to_student_id: { type: 'integer' },
                          student_id: { type: 'string', format: 'uuid' },
                          sets_id: { type: 'integer' },
                          validity: { type: 'string', nullable: true },
                          status: { type: 'boolean', nullable: true },
                          created_at: { type: 'string', format: 'date-time' },
                          set: { type: 'object' },
                          week_start: { type: 'string', format: 'date' },
                          week_end: { type: 'string', format: 'date' },
                          week_days: {
                            type: 'array',
                            items: {
                              type: 'object',
                              required: [
                                'date',
                                'day_of_week',
                                'trained',
                                'kind',
                                'training_id',
                                'order_index',
                                'training',
                              ],
                              properties: {
                                date: { type: 'string', format: 'date' },
                                day_of_week: { type: 'integer', minimum: 0, maximum: 6 },
                                trained: { type: 'boolean' },
                                kind: { type: 'string', enum: ['training'] },
                                training_id: { type: 'integer' },
                                order_index: { type: 'integer', minimum: 0 },
                                training: { type: 'object' },
                              },
                            },
                          },
                          next_training: {
                            nullable: true,
                            type: 'object',
                            properties: {
                              date: { type: 'string', format: 'date' },
                              day_of_week: { type: 'integer' },
                              training_id: { type: 'integer' },
                              order_index: { type: 'integer' },
                              training: { type: 'object' },
                            },
                          },
                          total_trainings: { type: 'integer', minimum: 0 },
                          completed_trainings: { type: 'integer', minimum: 0 },
                          pending_trainings: { type: 'integer', minimum: 0 },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
          '400': { description: 'Ordem de treinos inválida no set' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna' },
          '404': { description: 'Nenhum set ativo ou treino não encontrado' },
        },
      },
    },
    '/student/training/calendar': {
      get: {
        summary: 'Calendário mensal de treinos',
        description:
          'Retorna todos os dias do mês informado com base nos registros de `points` da aluna autenticada (fuso `America/Sao_Paulo`).\n\n' +
          'Cada dia inclui `trained` (se houve treino registrado) e `points` com os registros daquele dia (`time`, `qtt_excercise`, `goal`, `name_training`, …).\n\n' +
          'Se `month` e/ou `year` forem omitidos, usa o mês/ano atuais no Brasil.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'month', in: 'query', schema: { type: 'integer', minimum: 1, maximum: 12 } },
          { name: 'year', in: 'query', schema: { type: 'integer', minimum: 2000, maximum: 2100 } },
        ],
        responses: {
          '200': {
            description: 'Calendário do mês',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: [
                    'month',
                    'year',
                    'month_start',
                    'month_end',
                    'total_days',
                    'training_days',
                    'total_points',
                    'days',
                  ],
                  properties: {
                    month: { type: 'integer', minimum: 1, maximum: 12, example: 6 },
                    year: { type: 'integer', example: 2026 },
                    month_start: { type: 'string', format: 'date', example: '2026-06-01' },
                    month_end: { type: 'string', format: 'date', example: '2026-06-30' },
                    total_days: { type: 'integer', example: 30 },
                    training_days: {
                      type: 'integer',
                      description: 'Dias do mês com pelo menos um registro em points',
                    },
                    total_points: {
                      type: 'integer',
                      description: 'Total de registros em points no mês',
                    },
                    days: {
                      type: 'array',
                      items: {
                        type: 'object',
                        required: ['date', 'day_of_week', 'trained', 'points'],
                        properties: {
                          date: { type: 'string', format: 'date' },
                          day_of_week: { type: 'integer', minimum: 0, maximum: 6 },
                          trained: { type: 'boolean' },
                          points: {
                            type: 'array',
                            items: {
                              type: 'object',
                              properties: {
                                id: { type: 'integer' },
                                student_id: { type: 'string', format: 'uuid' },
                                time: { type: 'string', nullable: true },
                                qtt_excercise: { type: 'integer', nullable: true },
                                goal: { type: 'integer', nullable: true },
                                name_training: { type: 'string', nullable: true },
                                created_at: { type: 'string', format: 'date-time' },
                              },
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
          '400': { description: 'month ou year inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna' },
        },
      },
    },
    '/student/evolutions': {
      get: {
        summary: 'Listar evoluções (imagens antes/depois)',
        description:
          'Lista as evoluções da aluna autenticada (`evolutions`): mais recentes primeiro. `original_photo` e `current_photo` são URLs no S3.',
        security: [{ bearerAuth: [] }],
        responses: {
          '200': {
            description: 'Lista em `items`',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    items: { type: 'array', items: { type: 'object' } },
                  },
                },
              },
            },
          },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna' },
        },
      },
      post: {
        summary: 'Registrar evolução (imagens)',
        description:
          'Cria uma evolução. Envie ao menos uma imagem em `original_photo` ou `current_photo` (URL JSON ou arquivo multipart; arquivos vão para o S3).',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  original_photo: { type: 'string', format: 'uri', nullable: true },
                  current_photo: { type: 'string', format: 'uri', nullable: true },
                },
              },
            },
            'multipart/form-data': {
              schema: {
                type: 'object',
                properties: {
                  original_photo: { type: 'string', format: 'binary' },
                  current_photo: { type: 'string', format: 'binary' },
                },
              },
            },
          },
        },
        responses: {
          '201': { description: 'Evolução criada' },
          '400': { description: 'Corpo inválido (nenhuma imagem válida)' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna' },
          '503': { description: 'S3 não configurado ao enviar arquivo' },
        },
      },
    },
    '/student/revaluation/status': {
      get: {
        summary: 'Status de reavaliação da aluna',
        description:
          'Retorna se a aluna autenticada está em período de reavaliação (`in_revalution: true`).',
        security: [{ bearerAuth: [] }],
        responses: {
          '200': {
            description: 'Status atual',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['in_revalution'],
                  properties: {
                    in_revalution: { type: 'boolean' },
                  },
                },
              },
            },
          },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna' },
        },
      },
    },
    '/student/revaluations': {
      post: {
        summary: 'Enviar reavaliação',
        description:
          'Cria uma reavaliação quando `in_revalution` está ativo. Após o envio, `in_revalution` volta para `false`. Fotos (`front_photo`, `side_photo`, `back_photo`) aceitam URL JSON ou arquivo multipart (S3).',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  front_photo: {
                    type: 'string',
                    format: 'uri',
                    nullable: true,
                    description: 'Foto de frente.',
                  },
                  side_photo: {
                    type: 'string',
                    format: 'uri',
                    nullable: true,
                    description: 'Foto de lado.',
                  },
                  back_photo: {
                    type: 'string',
                    format: 'uri',
                    nullable: true,
                    description: 'Foto de costas.',
                  },
                  current_weight: { type: 'number', nullable: true, description: 'Peso atualizado.' },
                  monthly_rating: {
                    type: 'string',
                    nullable: true,
                    description: 'Como você avalia esse mês de 0 a 10? Por quê?',
                  },
                  biggest_achievement: {
                    type: 'string',
                    nullable: true,
                    description: 'Qual foi sua maior vitória nesse período?',
                  },
                  biggest_challenge: {
                    type: 'string',
                    nullable: true,
                    description: 'Qual foi sua maior dificuldade?',
                  },
                  training_fit_routine: {
                    type: 'boolean',
                    nullable: true,
                    description: 'Seu treino encaixou bem na sua rotina?',
                  },
                  favorite_workout: {
                    type: 'string',
                    nullable: true,
                    description:
                      'Qual treino desta fase você mais gostou? E em qual treino ou exercício sentiu que mais evoluiu?',
                  },
                  least_favorite_or_difficult_exercise: {
                    type: 'string',
                    nullable: true,
                    description:
                      'Teve algum treino ou exercício que você não gostou ou teve mais dificuldade?',
                  },
                  nutrition_rating: {
                    type: 'string',
                    nullable: true,
                    description:
                      'De 0 a 10, como você avalia sua alimentação neste mês? O que mais te ajudou e o que mais dificultou?',
                  },
                  energy_rating: {
                    type: 'integer',
                    nullable: true,
                    minimum: 0,
                    maximum: 10,
                    description: 'De 0 a 10, como você avalia sua disposição e energia durante o mês?',
                  },
                  body_changes: {
                    type: 'string',
                    nullable: true,
                    description: 'Você percebeu alguma mudança no seu corpo? Qual região mais evoluiu?',
                  },
                  pain_or_adjustments: {
                    type: 'string',
                    nullable: true,
                    description: 'Existe alguma dor, desconforto ou exercício que gostaria de ajustar?',
                  },
                  next_month_goal: {
                    type: 'string',
                    nullable: true,
                    description: 'Qual é o seu principal objetivo para o próximo mês?',
                  },
                  proudest_moment: {
                    type: 'string',
                    nullable: true,
                    description: 'O que fez você se sentir mais orgulhosa de si mesma neste mês?',
                  },
                },
              },
            },
            'multipart/form-data': {
              schema: {
                type: 'object',
                properties: {
                  front_photo: { type: 'string', format: 'binary' },
                  side_photo: { type: 'string', format: 'binary' },
                  back_photo: { type: 'string', format: 'binary' },
                  current_weight: { type: 'number' },
                  monthly_rating: { type: 'string', nullable: true },
                  biggest_achievement: { type: 'string' },
                  biggest_challenge: { type: 'string' },
                  training_fit_routine: { type: 'boolean' },
                  favorite_workout: { type: 'string' },
                  least_favorite_or_difficult_exercise: { type: 'string' },
                  nutrition_rating: { type: 'string', nullable: true },
                  energy_rating: { type: 'integer' },
                  body_changes: { type: 'string' },
                  pain_or_adjustments: { type: 'string' },
                  next_month_goal: { type: 'string' },
                  proudest_moment: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          '201': {
            description: 'Reavaliação criada',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Revaluation' },
              },
            },
          },
          '400': { description: 'Corpo inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Aluna não está em reavaliação ou usuário não é aluna' },
          '503': { description: 'S3 não configurado ao enviar arquivo' },
        },
      },
    },
    '/student/evolutions/{evolutionId}': {
      get: {
        summary: 'Obter uma evolução',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'evolutionId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': { description: 'Evolução encontrada' },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna' },
          '404': { description: 'Não encontrada' },
        },
      },
      patch: {
        summary: 'Atualizar evolução',
        description:
          'PATCH parcial sobre `original_photo` e `current_photo`; envie ao menos um campo (URL ou arquivo multipart → S3).',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'evolutionId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  original_photo: { type: 'string', format: 'uri', nullable: true },
                  current_photo: { type: 'string', format: 'uri', nullable: true },
                },
              },
            },
            'multipart/form-data': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  original_photo: { type: 'string', format: 'binary' },
                  current_photo: { type: 'string', format: 'binary' },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Atualizada' },
          '400': { description: 'Corpo inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna' },
          '404': { description: 'Não encontrada' },
          '503': { description: 'S3 não configurado ao enviar arquivo' },
        },
      },
    },
    '/student/physicals/{physicalId}': {
      get: {
        summary: 'Obter um registro físico',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'physicalId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': { description: 'Registro encontrado' },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna' },
          '404': { description: 'Registro não encontrado' },
        },
      },
      patch: {
        summary: 'Atualizar registro físico',
        description: 'PATCH parcial; envie ao menos um campo.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'physicalId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  weight: { type: 'number', nullable: true },
                  height: { type: 'number', nullable: true },
                  objective: { type: 'string', nullable: true },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Registro atualizado' },
          '400': { description: 'Corpo inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna' },
          '404': { description: 'Registro não encontrado' },
        },
      },
    },
    '/media/remote': {
      get: {
        summary: 'Proxy de mídia remota',
        description:
          'Baixa uma mídia de URL HTTPS permitida (ex.: S3). Objetos privados do bucket configurado no servidor são lidos via credenciais AWS; demais URLs públicas são buscadas por HTTP.',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'url',
            in: 'query',
            required: true,
            schema: { type: 'string', format: 'uri' },
            description: 'URL HTTPS da mídia (host deve terminar em `.amazonaws.com`).',
          },
        ],
        responses: {
          '200': { description: 'Bytes da mídia remota' },
          '400': { description: 'URL inválida ou não permitida' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não autorizado' },
          '502': { description: 'Falha ao carregar mídia remota' },
        },
      },
    },
    '/media/remote/display': {
      get: {
        summary: 'Imagem remota pronta para exibição',
        description:
          'Baixa uma imagem HTTPS permitida (ex.: S3). Objetos privados do bucket configurado no servidor são lidos via credenciais AWS. Se for HEIC/HEIF, converte para JPEG antes de devolver os bytes.',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'url',
            in: 'query',
            required: true,
            schema: { type: 'string', format: 'uri' },
            description: 'URL HTTPS da imagem (host deve terminar em `.amazonaws.com`).',
          },
        ],
        responses: {
          '200': {
            description: 'Bytes da imagem pronta para exibição (JPEG quando a origem for HEIC/HEIF)',
            content: {
              'image/jpeg': { schema: { type: 'string', format: 'binary' } },
              'image/png': { schema: { type: 'string', format: 'binary' } },
              'image/webp': { schema: { type: 'string', format: 'binary' } },
            },
          },
          '400': { description: 'URL inválida ou não permitida' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não autorizado' },
          '502': { description: 'Falha ao carregar ou converter a imagem remota' },
        },
      },
    },
    '/programs': {
      get: {
        summary: 'Listar programas',
        description:
          'Catálogo paginado; mais recentes primeiro. **Aluna:** somente programas com `status: true`. **Treinadora:** todos (ativos e inativos). Inclui `total`, `totalPage` e `typeCounts` por tipo (`Casa`, `Academia`, `Casa/Academia`).',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          {
            name: 'pageSize',
            in: 'query',
            schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 },
          },
          {
            name: 'search',
            in: 'query',
            schema: { type: 'string', maxLength: 200 },
            description:
              'Busca em name, type, description, level, objective e bother (unaccent, case-insensitive).',
          },
          {
            name: 'type',
            in: 'query',
            schema: { type: 'string', enum: ['Casa', 'Academia', 'Casa/Academia'] },
            description:
              'Filtra pela coluna `type` (`Casa` → casa; `Academia` → academia; `Casa/Academia` → ambos ou casa/academia).',
          },
        ],
        responses: {
          '200': {
            description: 'Lista paginada com totais por tipo',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ProgramPagedList' },
              },
            },
          },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Não cadastrado como aluna nem treinadora' },
          '400': { description: 'Parâmetro search ou type inválido' },
        },
      },
      post: {
        summary: 'Criar programa',
        description:
          'Somente treinadora autenticada. Campo `photo` aceita URL JSON ou arquivo multipart (S3). Ao criar, todas as alunas cadastradas recebem notificação in-app e push Expo (quando houver token).',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['name'],
                properties: {
                  name: { type: 'string' },
                  photo: { type: 'string', format: 'uri', nullable: true },
                  status: { type: 'boolean', nullable: true },
                  type: { type: 'string', nullable: true, enum: ['casa', 'academia', 'ambos'] },
                  description: { type: 'string', nullable: true },
                  level: { allOf: [{ $ref: '#/components/schemas/ProgramLevel' }], nullable: true },
                  objective: {
                    type: 'string',
                    nullable: true,
                    description:
                      'Um ou mais objetivos principais, separados por vírgula (valores de `main_objective` da anamnese).',
                  },
                  bother: {
                    type: 'string',
                    nullable: true,
                    description:
                      'Músculos por ordem de prioridade, separados por vírgula (ex.: Glúteos,Costas,Barriga).',
                  },
                  order: {
                    type: 'string',
                    nullable: true,
                    description: 'Ordem de exibição ou rótulo de ordenação (texto livre).',
                  },
                },
              },
            },
            'multipart/form-data': {
              schema: {
                type: 'object',
                required: ['name'],
                properties: {
                  name: { type: 'string' },
                  photo: { type: 'string', format: 'binary' },
                  status: { type: 'string' },
                  type: { type: 'string' },
                  description: { type: 'string' },
                  level: { type: 'string' },
                  objective: { type: 'string' },
                  bother: { type: 'string' },
                  order: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          '201': {
            description:
              'Programa criado. Notificações `PROGRAM_CREATED` enviadas para todas as alunas.',
          },
          '400': { description: 'Corpo inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
          '503': { description: 'S3 não configurado ao enviar arquivo' },
        },
      },
    },
    '/programs/search': {
      get: {
        summary: 'Pesquisar programas',
        description:
          'Busca por substring em `name`, `type`, `description`, `level`, `objective` e `bother` (unaccent + case-insensitive). **Aluna:** somente programas com `status: true`. **Treinadora:** todos (ativos e inativos). Opcionalmente filtre por `type` (`Casa`, `Academia`, `Casa/Academia`).',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'q',
            in: 'query',
            required: true,
            schema: { type: 'string', maxLength: 200 },
            description: 'Termo de busca',
          },
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          {
            name: 'pageSize',
            in: 'query',
            schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 },
          },
          {
            name: 'type',
            in: 'query',
            schema: { type: 'string', enum: ['Casa', 'Academia', 'Casa/Academia'] },
            description:
              'Filtra pela coluna `type` (`Casa` → casa; `Academia` → academia; `Casa/Academia` → ambos ou casa/academia).',
          },
        ],
        responses: {
          '200': {
            description: 'Resultados paginados com totais por tipo',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ProgramPagedList' },
              },
            },
          },
          '400': { description: 'Parâmetro q ou type inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Não cadastrado como aluna nem treinadora' },
        },
      },
    },
    '/programs/matched': {
      get: {
        summary: 'Listar programas ativos compatíveis com anamnese',
        description:
          'Programas com status ativo ranqueados por compatibilidade com a anamnese mais recente da aluna (type, level, objective, bother). Em `level`, o valor `todos os níveis` no programa conta como match de nível para qualquer `level_experience` da anamnese. Em `objective`, o campo `objective` do programa e o `main_objective` da anamnese podem listar vários valores separados por vírgula; há match se **qualquer** objetivo da anamnese for igual a **algum** objetivo do programa (comparação sem acentos de caixa, pt-BR). **Aluna:** omita `studentId` ou use o próprio UUID. **Treinadora:** informe `studentId`. Opcionalmente filtre com `search` nos campos do programa.',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'studentId',
            in: 'query',
            schema: { type: 'string', format: 'uuid' },
            description: 'Obrigatório para treinadora; opcional para aluna (apenas o próprio UUID).',
          },
          {
            name: 'search',
            in: 'query',
            schema: { type: 'string', maxLength: 200 },
            description:
              'Busca em name, type, description, level, objective e bother (unaccent, case-insensitive).',
          },
        ],
        responses: {
          '200': {
            description: 'Programas ativos com pontuação de match',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['student_id', 'anamnesis_id', 'items', 'total'],
                  properties: {
                    student_id: { type: 'string', format: 'uuid' },
                    anamnesis_id: { type: 'integer' },
                    total: { type: 'integer' },
                    items: {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          id: { type: 'integer' },
                          name: { type: 'string', nullable: true },
                          photo: { type: 'string', nullable: true },
                          status: { type: 'boolean', nullable: true },
                          type: { type: 'string', nullable: true },
                          description: { type: 'string', nullable: true },
                          level: {
                            allOf: [{ $ref: '#/components/schemas/ProgramLevel' }],
                            nullable: true,
                          },
                          objective: { type: 'string', nullable: true },
                          bother: { type: 'string', nullable: true },
                          order: { type: 'string', nullable: true },
                          created_at: { type: 'string', format: 'date-time' },
                          match_count: { type: 'integer' },
                          total_criteria: { type: 'integer' },
                          matches: {
                            type: 'object',
                            properties: {
                              type: { type: 'boolean' },
                              level: { type: 'boolean' },
                              objective: { type: 'boolean' },
                              bother: { type: 'boolean' },
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
          '400': { description: 'Parâmetro inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Acesso negado' },
          '404': { description: 'Anamnese não encontrada' },
        },
      },
    },
    '/programs/{programId}/match': {
      get: {
        summary: 'Compatibilidade de um programa com a anamnese',
        description:
          'Mesmos critérios de `/programs/matched` (type, level, objective, bother) para um único programa, inclusive objetivos múltiplos separados por vírgula em `objective` e `main_objective`. **Aluna:** omita `studentId` ou use o próprio UUID. **Treinadora:** informe `studentId`.',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'programId',
            in: 'path',
            required: true,
            schema: { type: 'integer', minimum: 1 },
          },
          {
            name: 'studentId',
            in: 'query',
            schema: { type: 'string', format: 'uuid' },
            description: 'Obrigatório para treinadora; opcional para aluna (apenas o próprio UUID).',
          },
        ],
        responses: {
          '200': {
            description: 'Programa com pontuação de match',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: [
                    'student_id',
                    'anamnesis_id',
                    'program_id',
                    'program',
                    'match_count',
                    'total_criteria',
                    'matches',
                  ],
                  properties: {
                    student_id: { type: 'string', format: 'uuid' },
                    anamnesis_id: { type: 'integer' },
                    program_id: { type: 'integer' },
                    program: {
                      type: 'object',
                      properties: {
                        id: { type: 'integer' },
                        name: { type: 'string', nullable: true },
                        photo: { type: 'string', nullable: true },
                        status: { type: 'boolean', nullable: true },
                        type: { type: 'string', nullable: true },
                        description: { type: 'string', nullable: true },
                        level: {
                          allOf: [{ $ref: '#/components/schemas/ProgramLevel' }],
                          nullable: true,
                        },
                        objective: { type: 'string', nullable: true },
                        bother: { type: 'string', nullable: true },
                        order: { type: 'string', nullable: true },
                        created_at: { type: 'string', format: 'date-time' },
                      },
                    },
                    match_count: { type: 'integer' },
                    total_criteria: { type: 'integer' },
                    matches: {
                      type: 'object',
                      properties: {
                        type: { type: 'boolean' },
                        level: { type: 'boolean' },
                        objective: { type: 'boolean' },
                        bother: { type: 'boolean' },
                      },
                    },
                  },
                },
              },
            },
          },
          '400': { description: 'Parâmetro inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Acesso negado' },
          '404': { description: 'Programa ou anamnese não encontrado' },
        },
      },
    },
    '/programs-to-students': {
      get: {
        summary: 'Listar vínculos aluna ↔ programa',
        description:
          'Paginado, mais recentes primeiro. **Treinadora:** `programId` → alunas do programa; `studentId` → programas da aluna; sem filtro ou ambos → vínculo completo. **Aluna:** sem filtro → seus programas; `programId` → alunas do programa; `studentId` → só o próprio UUID.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          {
            name: 'pageSize',
            in: 'query',
            schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 },
          },
          { name: 'studentId', in: 'query', schema: { type: 'string', format: 'uuid' } },
          { name: 'programId', in: 'query', schema: { type: 'integer', minimum: 1 } },
          {
            name: 'search',
            in: 'query',
            schema: { type: 'string', maxLength: 200 },
            description:
              'Busca nos campos do programa (name, type, description, level, objective, bother). Quando a resposta inclui programa aninhado ou lista só programas, filtra por esses campos.',
          },
        ],
        responses: {
          '200': {
            description: 'Lista paginada',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['items', 'total', 'page', 'pageSize'],
                  properties: {
                    items: {
                      type: 'array',
                      items: {
                        oneOf: [
                          {
                            type: 'object',
                            description: 'Vínculo completo',
                            properties: {
                              id: { type: 'integer' },
                              student_id: { type: 'string', format: 'uuid' },
                              program_id: { type: 'integer' },
                              created_at: { type: 'string', format: 'date-time' },
                              student: {
                                type: 'object',
                                nullable: true,
                                properties: {
                                  id: { type: 'string', format: 'uuid' },
                                  full_name: { type: 'string' },
                                  photo_perfil: { type: 'string', nullable: true },
                                  email: { type: 'string', format: 'email' },
                                },
                              },
                              program: {
                                type: 'object',
                                nullable: true,
                                properties: {
                                  id: { type: 'integer' },
                                  name: { type: 'string', nullable: true },
                                  photo: { type: 'string', nullable: true },
                                  status: { type: 'boolean', nullable: true },
                                  type: { type: 'string', nullable: true },
                                  description: { type: 'string', nullable: true },
                                  level: { type: 'string', nullable: true },
                                  objective: { type: 'string', nullable: true },
                                  bother: { type: 'string', nullable: true },
                                  order: { type: 'string', nullable: true },
                                  created_at: { type: 'string', format: 'date-time' },
                                },
                              },
                            },
                          },
                          {
                            type: 'object',
                            description: 'Programa (filtro apenas studentId ou aluna sem filtro)',
                            properties: {
                              id: { type: 'integer' },
                              name: { type: 'string', nullable: true },
                              photo: { type: 'string', nullable: true },
                              status: { type: 'boolean', nullable: true },
                              type: { type: 'string', nullable: true },
                              description: { type: 'string', nullable: true },
                              level: { type: 'string', nullable: true },
                              objective: { type: 'string', nullable: true },
                              bother: { type: 'string', nullable: true },
                              order: { type: 'string', nullable: true },
                              created_at: { type: 'string', format: 'date-time' },
                            },
                          },
                          {
                            type: 'object',
                            description: 'Aluna resumida (filtro apenas programId)',
                            properties: {
                              id: { type: 'string', format: 'uuid' },
                              full_name: { type: 'string' },
                              photo_perfil: { type: 'string', nullable: true },
                              email: { type: 'string', format: 'email' },
                            },
                          },
                        ],
                      },
                    },
                    total: { type: 'integer' },
                    page: { type: 'integer' },
                    pageSize: { type: 'integer' },
                  },
                },
              },
            },
          },
          '400': { description: 'Filtro inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Não cadastrado como aluna nem treinadora, ou acesso negado' },
        },
      },
      post: {
        summary: 'Aluna entra em um programa',
        description: 'Somente aluna autenticada. O `student_id` é inferido do token.',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['program_id'],
                properties: {
                  program_id: { type: 'integer', minimum: 1 },
                },
              },
            },
          },
        },
        responses: {
          '201': { description: 'Vínculo criado' },
          '400': { description: 'Corpo inválido ou program_id inexistente' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas alunas' },
          '409': { description: 'Aluna já faz parte deste programa' },
        },
      },
      delete: {
        summary: 'Aluna sai de um programa',
        description:
          'Somente aluna autenticada. Remove o vínculo da aluna logada com o `programId` informado.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'programId', in: 'query', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '204': { description: 'Vínculo removido' },
          '400': { description: 'programId inválido ou ausente' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas alunas' },
          '404': { description: 'Aluna não faz parte deste programa' },
        },
      },
    },
    '/programs/{programId}/trainings': {
      get: {
        summary: 'Listar treinos de um programa',
        description:
          'Retorna os treinos vinculados ao programa, paginado, mais recentes primeiro. Alunas e treinadoras autenticadas.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'programId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          {
            name: 'pageSize',
            in: 'query',
            schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 },
          },
        ],
        responses: {
          '200': {
            description: 'Lista paginada de treinos',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['items', 'total', 'page', 'pageSize'],
                  properties: {
                    items: {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          id: { type: 'integer' },
                          lyric: { type: 'string', nullable: true },
                          description: { type: 'string', nullable: true },
                          time: { type: 'integer', nullable: true },
                          type: { type: 'string', enum: ['casa', 'academia', 'ambos'] },
                          muscles: { type: 'string', nullable: true },
                          created_at: { type: 'string', format: 'date-time' },
                        },
                      },
                    },
                    total: { type: 'integer' },
                    page: { type: 'integer' },
                    pageSize: { type: 'integer' },
                  },
                },
              },
            },
          },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Não cadastrado como aluna nem treinadora' },
        },
      },
    },
    '/programs/{programId}/students': {
      get: {
        summary: 'Listar alunas de um programa',
        description:
          'Retorna as alunas vinculadas ao programa, paginado, mais recentes primeiro. Alunas e treinadoras autenticadas.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'programId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          {
            name: 'pageSize',
            in: 'query',
            schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 },
          },
        ],
        responses: {
          '200': {
            description: 'Lista paginada de alunas',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['items', 'total', 'page', 'pageSize'],
                  properties: {
                    items: {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          id: { type: 'string', format: 'uuid' },
                          full_name: { type: 'string' },
                          photo_perfil: { type: 'string', nullable: true },
                          email: { type: 'string', format: 'email' },
                        },
                      },
                    },
                    total: { type: 'integer' },
                    page: { type: 'integer' },
                    pageSize: { type: 'integer' },
                  },
                },
              },
            },
          },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Não cadastrado como aluna nem treinadora' },
        },
      },
    },
    '/programs/{programId}': {
      get: {
        summary: 'Obter programa por id',
        description: 'Alunas e treinadoras autenticadas.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'programId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': { description: 'Programa' },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Não cadastrado como aluna nem treinadora' },
          '404': { description: 'Programa não encontrado' },
        },
      },
      patch: {
        summary: 'Atualizar programa',
        description: 'Somente treinadora. PATCH parcial. Campo `photo` aceita URL ou arquivo multipart (S3).',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'programId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  name: { type: 'string', nullable: true },
                  photo: { type: 'string', format: 'uri', nullable: true },
                  status: { type: 'boolean', nullable: true },
                  type: { type: 'string', nullable: true, enum: ['casa', 'academia', 'ambos'] },
                  description: { type: 'string', nullable: true },
                  level: { allOf: [{ $ref: '#/components/schemas/ProgramLevel' }], nullable: true },
                  objective: {
                    type: 'string',
                    nullable: true,
                    description:
                      'Um ou mais objetivos principais, separados por vírgula (valores de `main_objective` da anamnese).',
                  },
                  bother: {
                    type: 'string',
                    nullable: true,
                    description:
                      'Músculos por ordem de prioridade, separados por vírgula (ex.: Glúteos,Costas,Barriga).',
                  },
                  order: {
                    type: 'string',
                    nullable: true,
                    description: 'Ordem de exibição ou rótulo de ordenação (texto livre).',
                  },
                },
              },
            },
            'multipart/form-data': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  name: { type: 'string' },
                  photo: { type: 'string', format: 'binary' },
                  status: { type: 'string' },
                  type: { type: 'string' },
                  description: { type: 'string' },
                  level: { type: 'string' },
                  objective: { type: 'string' },
                  bother: { type: 'string' },
                  order: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Atualizado' },
          '400': { description: 'Corpo inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
          '404': { description: 'Programa não encontrado' },
          '503': { description: 'S3 não configurado ao enviar arquivo' },
        },
      },
      delete: {
        summary: 'Excluir programa',
        description: 'Somente treinadora. Vínculos em exercicios↔programa são removidos em cascata.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'programId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '204': { description: 'Excluído' },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
          '404': { description: 'Programa não encontrado' },
        },
      },
    },
    '/restrictions': {
      get: {
        tags: ['Bloqueios e denúncias'],
        summary: 'Listar meus bloqueios',
        description:
          'Retorna todos os registros em `restrictions` cujo `author_id` e `author_type` correspondem ao usuário autenticado (token).',
        security: [{ bearerAuth: [] }],
        responses: {
          '200': {
            description: 'Lista de bloqueios',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['items', 'total'],
                  properties: {
                    total: { type: 'integer' },
                    items: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/Restriction' },
                    },
                  },
                },
              },
            },
          },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna nem treinadora' },
        },
      },
      post: {
        tags: ['Bloqueios e denúncias'],
        summary: 'Criar bloqueio',
        description:
          'Aluna ou treinadora bloqueia post, comentário, outra aluna ou outra treinadora. Duplicata idempotente retorna o registro existente (201). `restriction_type`: `post` exige `post_id`; `comment` exige `comment_id`; `student` ou `trainer` exige `target_id` (UUID). Campo opcional `content_type` (texto livre).',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/RestrictionCreate' },
            },
          },
        },
        responses: {
          '201': {
            description: 'Bloqueio criado ou já existente',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Restriction' },
              },
            },
          },
          '400': { description: 'Corpo inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna nem treinadora' },
          '404': { description: 'Alvo não encontrado' },
        },
      },
    },
    '/restrictions/all': {
      delete: {
        tags: ['Bloqueios e denúncias'],
        summary: 'Remover todos os meus bloqueios',
        security: [{ bearerAuth: [] }],
        responses: {
          '200': {
            description: 'Quantidade removida',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['removed'],
                  properties: { removed: { type: 'integer', minimum: 0 } },
                },
              },
            },
          },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna nem treinadora' },
        },
      },
    },
    '/restrictions/{restrictionId}': {
      delete: {
        tags: ['Bloqueios e denúncias'],
        summary: 'Remover um bloqueio',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'restrictionId',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        responses: {
          '204': { description: 'Removido' },
          '400': { description: 'restrictionId inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna nem treinadora' },
          '404': { description: 'Bloqueio não encontrado' },
        },
      },
    },
    '/restrictions/reports': {
      post: {
        tags: ['Bloqueios e denúncias'],
        summary: 'Denunciar conteúdo ou aluna (somente aluna)',
        description:
          'Registra denúncia de post, comentário ou outra aluna (`report_type`: `post` + `post_id`, `comment` + `comment_id`, ou `student` + `target_id`). Não é permitido denunciar treinadora, posts/comentários de treinadora ou o próprio conteúdo. Envia e-mail HTML para `REPORT_EMAIL_TO` quando `SES_FROM_EMAIL` está configurado; cria notificação `SOCIAL_REPORT` para a treinadora com mensagem contendo nome da denunciante, nome da denunciada e trecho do post/comentário quando aplicável (`SocialReportNotificationData`).',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/SocialReportCreate' },
            },
          },
        },
        responses: {
          '202': {
            description: 'Denúncia aceita',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['ok'],
                  properties: { ok: { type: 'boolean', enum: [true] } },
                },
              },
            },
          },
          '400': { description: 'Corpo inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Somente alunas ou alvo não denunciável' },
          '404': { description: 'Alvo não encontrado' },
          '503': { description: 'Falha ao enviar e-mail (SES)' },
        },
      },
    },
    '/posts': {
      get: {
        summary: 'Listar posts (feed)',
        description:
          'Feed global, posts mais recentes primeiro (`created_at` desc). Paginação `page` e `pageSize` (máx. 100; padrão página 1 e 10 itens). **Filtro de bloqueios:** exclui posts bloqueados pelo usuário autenticado, posts de alunas/treinadoras bloqueadas e ajusta contagens de comentários visíveis — inferido do token, sem parâmetros extras.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          {
            name: 'pageSize',
            in: 'query',
            schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 },
          },
        ],
        responses: {
          '200': {
            description: 'Lista paginada de posts',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['items', 'total', 'page', 'pageSize'],
                  properties: {
                    items: {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          id: { type: 'integer' },
                          author_id: { type: 'string', format: 'uuid', nullable: true },
                          author_type: { type: 'string', nullable: true, enum: ['student', 'trainer'] },
                          content: { type: 'string', nullable: true },
                          image: { type: 'string', nullable: true },
                          created_at: { type: 'string', format: 'date-time' },
                        },
                      },
                    },
                    total: { type: 'integer' },
                    page: { type: 'integer' },
                    pageSize: { type: 'integer' },
                  },
                },
              },
            },
          },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna nem treinadora' },
        },
      },
      post: {
        summary: 'Criar post',
        description:
          'Aluna ou treinadora autenticada. Exige ao menos `content` ou `image`. `image` pode ser URL ou arquivo multipart (S3). O autor é inferido do token.\n\n' +
          '**Notificações (push Expo + inbox):** todo novo post notifica **todas as alunas** e **todas as treinadoras** cadastradas, exceto o autor. Tipo: `FEED_NEW_POST`. Notificações para treinadoras usam `student_id` null (requer migration de destinatários nullable).',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  content: { type: 'string', nullable: true },
                  image: { type: 'string', format: 'uri', nullable: true },
                },
              },
            },
            'multipart/form-data': {
              schema: {
                type: 'object',
                properties: {
                  content: { type: 'string' },
                  image: { type: 'string', format: 'binary' },
                },
              },
            },
          },
        },
        responses: {
          '201': { description: 'Post criado' },
          '400': { description: 'Corpo inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna nem treinadora' },
          '503': { description: 'S3 não configurado ao enviar arquivo' },
        },
      },
    },
    '/posts/{postId}': {
      get: {
        summary: 'Obter um post por id (enriquecido)',
        description:
          'Retorna o post com autor, `likes_count`, `comments_count` e `liked_by_me` para o usuário autenticado. Usado para abrir um post específico vindo de uma notificação. Retorna 404 se o post estiver bloqueado ou o autor estiver bloqueado pelo viewer (token).',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'postId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': { description: 'Post enriquecido' },
          '400': { description: 'postId inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '404': { description: 'Post não encontrado' },
        },
      },
      patch: {
        summary: 'Editar post (apenas dono)',
        description: 'PATCH parcial; `image` aceita URL ou arquivo multipart (S3).',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'postId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  content: { type: 'string', nullable: true },
                  image: { type: 'string', format: 'uri', nullable: true },
                },
              },
            },
            'multipart/form-data': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  content: { type: 'string' },
                  image: { type: 'string', format: 'binary' },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Post atualizado' },
          '400': { description: 'Corpo inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Sem permissão' },
          '404': { description: 'Post não encontrado' },
          '503': { description: 'S3 não configurado ao enviar arquivo' },
        },
      },
      delete: {
        summary: 'Excluir post',
        description:
          'Dono do post pode excluir. Treinadora pode excluir post de aluna vinculada a ela. Não exclui post de outra treinadora.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'postId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '204': { description: 'Excluído' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Sem permissão' },
          '404': { description: 'Post não encontrado' },
        },
      },
    },
    '/posts/{postId}/comments': {
      get: {
        summary: 'Listar comentários do post',
        description:
          'Comentários ordenados por `created_at` crescente. Paginação `page` e `pageSize` (máx. 100), padrão página 1 e 10 itens. Exclui comentários bloqueados e de autores bloqueados pelo usuário autenticado (token).',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'postId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          {
            name: 'pageSize',
            in: 'query',
            schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 },
          },
        ],
        responses: {
          '200': {
            description: 'Lista paginada de comentários',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['items', 'total', 'page', 'pageSize'],
                  properties: {
                    items: {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          id: { type: 'integer' },
                          post_id: { type: 'integer' },
                          author_id: { type: 'string', format: 'uuid', nullable: true },
                          author_type: { type: 'string', nullable: true, enum: ['student', 'trainer'] },
                          content: { type: 'string', nullable: true },
                          created_at: { type: 'string', format: 'date-time' },
                        },
                      },
                    },
                    total: { type: 'integer' },
                    page: { type: 'integer' },
                    pageSize: { type: 'integer' },
                  },
                },
              },
            },
          },
          '401': { description: 'Token ausente ou inválido' },
          '404': { description: 'Post não encontrado' },
        },
      },
      post: {
        summary: 'Comentar post',
        description:
          'Notifica o **dono do post** (push Expo + inbox), exceto se o comentarista for o próprio dono. Tipo `FEED_NEW_COMMENT`. Dono treinadora → `student_id` null na notificação.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'postId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['content'],
                properties: { content: { type: 'string' } },
              },
            },
          },
        },
        responses: {
          '201': { description: 'Comentário criado' },
          '400': { description: 'Corpo inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna nem treinadora' },
          '404': { description: 'Post não encontrado' },
        },
      },
    },
    '/posts/{postId}/comments/{commentId}': {
      patch: {
        summary: 'Editar comentário (apenas dono)',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'postId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
          { name: 'commentId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['content'],
                properties: { content: { type: 'string' } },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Comentário atualizado' },
          '400': { description: 'Corpo inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Sem permissão' },
          '404': { description: 'Não encontrado' },
        },
      },
      delete: {
        summary: 'Excluir comentário',
        description:
          'Dono do comentário pode excluir. Treinadora pode excluir comentário de aluna vinculada a ela.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'postId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
          { name: 'commentId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '204': { description: 'Excluído' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Sem permissão' },
          '404': { description: 'Não encontrado' },
        },
      },
    },
    '/posts/{postId}/likes': {
      get: {
        summary: 'Listar curtidas do post',
        description:
          'Likes ordenados por `created_at` crescente. Paginação `page` e `pageSize` (máx. 100). Ações de curtir/descurtir usam o singular `/posts/{postId}/like`. Exclui curtidas de alunas/treinadoras bloqueadas pelo usuário autenticado (token).',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'postId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          {
            name: 'pageSize',
            in: 'query',
            schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 },
          },
        ],
        responses: {
          '200': {
            description: 'Lista paginada de curtidas',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['items', 'total', 'page', 'pageSize'],
                  properties: {
                    items: {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          id: { type: 'integer' },
                          post_id: { type: 'integer' },
                          author_id: { type: 'string', format: 'uuid', nullable: true },
                          author_type: { type: 'string', nullable: true, enum: ['student', 'trainer'] },
                          created_at: { type: 'string', format: 'date-time' },
                        },
                      },
                    },
                    total: { type: 'integer' },
                    page: { type: 'integer' },
                    pageSize: { type: 'integer' },
                  },
                },
              },
            },
          },
          '401': { description: 'Token ausente ou inválido' },
          '404': { description: 'Post não encontrado' },
        },
      },
    },
    '/posts/{postId}/like': {
      post: {
        summary: 'Dar like no post',
        description: 'Idempotente: se já existir like, responde 204 sem duplicar.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'postId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '204': { description: 'Like registrado ou já existente' },
          '401': { description: 'Token ausente ou inválido' },
          '404': { description: 'Post não encontrado' },
        },
      },
      delete: {
        summary: 'Remover like do post',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'postId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '204': { description: 'Like removido' },
          '401': { description: 'Token ausente ou inválido' },
          '404': { description: 'Post ou like não encontrado' },
        },
      },
    },
    '/trainer/semester-promotion': {
      patch: {
        tags: ['Configuração'],
        summary: 'Alterar promoção semestral',
        description: 'Somente treinadora. Define `semester_promotion` como `true` ou `false`.',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['semester_promotion'],
                properties: {
                  semester_promotion: { type: 'boolean' },
                },
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Valor atualizado',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['semester_promotion'],
                  properties: {
                    semester_promotion: { type: 'boolean' },
                  },
                },
              },
            },
          },
          '400': { description: 'Corpo inválido' },
          '403': { description: 'Somente treinadora' },
          '404': { description: 'Treinador não encontrado' },
        },
      },
    },
    '/trainer/sets': {
      get: {
        summary: 'Listar sets',
        description: 'Catálogo paginado; mais recentes primeiro.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          {
            name: 'pageSize',
            in: 'query',
            schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 },
          },
        ],
        responses: {
          '200': {
            description: 'Lista paginada',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    items: {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          id: { type: 'integer' },
                          name: { type: 'string', nullable: true },
                          order: { type: 'string', nullable: true },
                          cardio: { type: 'string', nullable: true },
                          stretching: { type: 'string', nullable: true },
                          created_at: { type: 'string', format: 'date-time' },
                        },
                      },
                    },
                    total: { type: 'integer' },
                    page: { type: 'integer' },
                    pageSize: { type: 'integer' },
                  },
                },
              },
            },
          },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
        },
      },
      post: {
        summary: 'Criar set',
        description:
          'Campo `order` obrigatório com ao menos um id de treino (CSV). `name`, `cardio` e `stretching` são opcionais.',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['order'],
                properties: {
                  name: { type: 'string', nullable: true },
                  order: {
                    type: 'string',
                    description: 'Ids de treinos separados por vírgula, ex.: "12,5,8"',
                  },
                  cardio: { type: 'string', nullable: true },
                  stretching: { type: 'string', nullable: true },
                },
              },
            },
          },
        },
        responses: {
          '201': { description: 'Criado' },
          '400': { description: 'Corpo inválido (order deve conter ao menos um treino)' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
        },
      },
    },
    '/trainer/sets/search': {
      get: {
        summary: 'Pesquisar sets por nome ou ordem',
        description:
          'Busca por substring nos campos `name`, `order`, `cardio` e `stretching` com `unaccent` + case-insensitive. Retorna `total` com a quantidade real de resultados da busca.',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'q',
            in: 'query',
            required: true,
            schema: { type: 'string', maxLength: 200 },
            description: 'Termo de busca no nome, ordem, cardio ou stretching do set',
          },
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          {
            name: 'pageSize',
            in: 'query',
            schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 },
          },
        ],
        responses: {
          '200': {
            description: 'Resultados paginados',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    items: {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          id: { type: 'integer' },
                          name: { type: 'string', nullable: true },
                          order: { type: 'string', nullable: true },
                          cardio: { type: 'string', nullable: true },
                          stretching: { type: 'string', nullable: true },
                          created_at: { type: 'string', format: 'date-time' },
                        },
                      },
                    },
                    total: { type: 'integer' },
                    page: { type: 'integer' },
                    pageSize: { type: 'integer' },
                  },
                },
              },
            },
          },
          '400': { description: 'Parâmetro q inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
        },
      },
    },
    '/trainer/sets/{setId}': {
      get: {
        summary: 'Obter set por id',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'setId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': { description: 'Set' },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
          '404': { description: 'Não encontrado' },
        },
      },
      patch: {
        summary: 'Atualizar set',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'setId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  name: { type: 'string', nullable: true },
                  order: { type: 'string', nullable: true },
                  cardio: { type: 'string', nullable: true },
                  stretching: { type: 'string', nullable: true },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Atualizado' },
          '400': { description: 'Corpo inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
          '404': { description: 'Não encontrado' },
        },
      },
      delete: {
        summary: 'Excluir set',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'setId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '204': { description: 'Excluído' },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
          '404': { description: 'Não encontrado' },
        },
      },
    },
    '/trainer/sets-to-trainings': {
      get: {
        summary: 'Listar vínculos set↔treino',
        description:
          'Paginado, mais recentes primeiro. Somente treinadora. Forma da resposta depende dos filtros:\n' +
          '- Apenas `trainingId`: retorna os sets daquele treino.\n' +
          '- Apenas `setId`: retorna os treinos daquele set.\n' +
          '- Sem filtro (ou ambos): retorna o vínculo com `training` e `set` aninhados.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          {
            name: 'pageSize',
            in: 'query',
            schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 },
          },
          { name: 'trainingId', in: 'query', schema: { type: 'integer', minimum: 1 } },
          { name: 'setId', in: 'query', schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': {
            description: 'Lista paginada em items, total, page, pageSize',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['items', 'total', 'page', 'pageSize'],
                  properties: {
                    items: {
                      type: 'array',
                      items: {
                        oneOf: [
                          {
                            type: 'object',
                            description: 'Vínculo completo (sem filtro ou ambos os filtros).',
                            properties: {
                              id: { type: 'integer' },
                              training_id: { type: 'integer' },
                              set_id: { type: 'integer' },
                              created_at: { type: 'string', format: 'date-time' },
                              training: {
                                type: 'object',
                                nullable: true,
                                properties: {
                                  id: { type: 'integer' },
                                  lyric: { type: 'string', nullable: true },
                                  description: { type: 'string', nullable: true },
                                  time: { type: 'integer', example: 45 },
                                  type: { type: 'string', enum: ['casa', 'academia', 'ambos'] },
                                  muscles: { type: 'string', nullable: true },
                                  created_at: { type: 'string', format: 'date-time' },
                                },
                              },
                              set: {
                                type: 'object',
                                nullable: true,
                                properties: {
                                  id: { type: 'integer' },
                                  name: { type: 'string', nullable: true },
                                  order: { type: 'string', nullable: true },
                                  cardio: { type: 'string', nullable: true },
                                  stretching: { type: 'string', nullable: true },
                                  created_at: { type: 'string', format: 'date-time' },
                                },
                              },
                            },
                          },
                          {
                            type: 'object',
                            description: 'Set (quando filtra apenas por trainingId).',
                            properties: {
                              id: { type: 'integer' },
                              name: { type: 'string', nullable: true },
                              order: { type: 'string', nullable: true },
                              cardio: { type: 'string', nullable: true },
                              stretching: { type: 'string', nullable: true },
                              created_at: { type: 'string', format: 'date-time' },
                            },
                          },
                          {
                            type: 'object',
                            description: 'Treino (quando filtra apenas por setId).',
                            properties: {
                              id: { type: 'integer' },
                              lyric: { type: 'string', nullable: true },
                              description: { type: 'string', nullable: true },
                              time: { type: 'integer', example: 45 },
                              type: { type: 'string', enum: ['casa', 'academia', 'ambos'] },
                              muscles: { type: 'string', nullable: true },
                              created_at: { type: 'string', format: 'date-time' },
                            },
                          },
                        ],
                      },
                    },
                    total: { type: 'integer' },
                    page: { type: 'integer' },
                    pageSize: { type: 'integer' },
                  },
                },
              },
            },
          },
          '400': { description: 'Filtro inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
        },
      },
      post: {
        summary: 'Criar vínculo set↔treino',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['training_id', 'set_id'],
                properties: {
                  training_id: { type: 'integer', minimum: 1 },
                  set_id: { type: 'integer', minimum: 1 },
                },
              },
            },
          },
        },
        responses: {
          '201': { description: 'Criado' },
          '400': { description: 'Corpo inválido ou FK inexistente' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
          '409': { description: 'Vínculo já existe (training_id, set_id)' },
        },
      },
    },
    '/trainer/sets-to-trainings/{id}': {
      get: {
        summary: 'Obter vínculo por id',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': { description: 'Vínculo' },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
          '404': { description: 'Vínculo não encontrado' },
        },
      },
      patch: {
        summary: 'Atualizar vínculo',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  training_id: { type: 'integer', minimum: 1 },
                  set_id: { type: 'integer', minimum: 1 },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Atualizado' },
          '400': { description: 'Corpo inválido ou FK inexistente' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
          '404': { description: 'Vínculo não encontrado' },
          '409': { description: 'Vínculo (training_id, set_id) já existe' },
        },
      },
      delete: {
        summary: 'Excluir vínculo',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '204': { description: 'Excluído' },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
          '404': { description: 'Vínculo não encontrado' },
        },
      },
    },
    '/trainer/trainings': {
      get: {
        summary: 'Listar treinos (trainings)',
        description:
          'Catálogo paginado; mais recentes primeiro. O campo `total` reflete a quantidade real de treinos no banco, independente da paginação.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          { name: 'pageSize', in: 'query', schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 } },
        ],
        responses: {
          '200': {
            description: 'Lista paginada com total real do catálogo',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/CatalogPagedList' },
              },
            },
          },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
        },
      },
      post: {
        summary: 'Criar treino',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  lyric: { type: 'string', nullable: true },
                  description: { type: 'string', nullable: true },
                  time: {
                    type: 'integer',
                    example: 45,
                    description: 'Opcional; padrão 45 se omitido.',
                  },
                  type: {
                    type: 'string',
                    enum: ['casa', 'academia', 'ambos'],
                    example: 'ambos',
                    description: 'Opcional; padrão "ambos" se omitido.',
                  },
                  muscles: { type: 'string', nullable: true },
                },
                description: 'Ao menos um dos dois com texto após trim.',
              },
            },
          },
        },
        responses: {
          '201': {
            description: 'Criado',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Training' },
              },
            },
          },
          '400': { description: 'Corpo inválido (informe lyric ou description)' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
        },
      },
    },
    '/trainer/trainings/search': {
      get: {
        summary: 'Pesquisar treinos por nome',
        description:
          'Busca por substring no nome do treino (`lyric`) com `unaccent` + case-insensitive. Retorna `total` com a quantidade real de resultados da busca.',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'q',
            in: 'query',
            required: true,
            schema: { type: 'string', maxLength: 200 },
            description: 'Termo de busca no nome do treino',
          },
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          { name: 'pageSize', in: 'query', schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 } },
        ],
        responses: {
          '200': {
            description: 'Resultados paginados',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/CatalogPagedList' },
              },
            },
          },
          '400': { description: 'Parâmetro q inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
        },
      },
    },
    '/trainer/trainings/{trainingId}': {
      get: {
        summary: 'Obter treino por id',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'trainingId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': {
            description: 'Treino',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Training' },
              },
            },
          },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
          '404': { description: 'Não encontrado' },
        },
      },
      patch: {
        summary: 'Atualizar treino',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'trainingId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  lyric: { type: 'string', nullable: true },
                  description: { type: 'string', nullable: true },
                  time: { type: 'integer' },
                  type: { type: 'string', enum: ['casa', 'academia', 'ambos'] },
                  muscles: { type: 'string', nullable: true },
                },
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Atualizado',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Training' },
              },
            },
          },
          '400': { description: 'Corpo inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
          '404': { description: 'Não encontrado' },
        },
      },
      delete: {
        summary: 'Excluir treino',
        description: 'Remove vínculos em exercicios↔treino em cascata.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'trainingId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '204': { description: 'Excluído' },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
          '404': { description: 'Não encontrado' },
        },
      },
    },
    '/trainer/exercises': {
      get: {
        summary: 'Listar exercícios (exercises)',
        description:
          'Catálogo paginado; mais recentes primeiro. O campo `total` reflete a quantidade real de exercícios no banco, independente da paginação.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          { name: 'pageSize', in: 'query', schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 } },
        ],
        responses: {
          '200': {
            description: 'Lista paginada com total real do catálogo',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/CatalogPagedList' },
              },
            },
          },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
        },
      },
      post: {
        summary: 'Criar exercício',
        description:
          'Campo `video`: URL externa de vídeo (JSON ou multipart). **Ou** envie arquivo de imagem no multipart (`image`) → S3 em `exercises/{trainerId}/image/...`; a URL pública é gravada em `video` na resposta. Não envie `video` (link) e `image` (arquivo) na mesma requisição.',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  name: { type: 'string', nullable: true },
                  video: {
                    type: 'string',
                    nullable: true,
                    description: 'Link de vídeo (YouTube, etc.).',
                  },
                  type: { type: 'string', nullable: true, enum: ['casa', 'academia', 'ambos'] },
                  description: { type: 'string', nullable: true },
                  level: { allOf: [{ $ref: '#/components/schemas/ExerciseLevel' }], nullable: true },
                },
              },
            },
            'multipart/form-data': {
              schema: {
                type: 'object',
                properties: {
                  name: { type: 'string' },
                  video: {
                    type: 'string',
                    description: 'Link de vídeo (alternativa ao campo image).',
                  },
                  image: {
                    type: 'string',
                    format: 'binary',
                    description: 'Imagem do exercício (alternativa ao link em video).',
                  },
                  type: { type: 'string', enum: ['casa', 'academia', 'ambos'] },
                  description: { type: 'string' },
                  level: { allOf: [{ $ref: '#/components/schemas/ExerciseLevel' }] },
                },
              },
            },
          },
        },
        responses: {
          '201': { description: 'Criado; `video` contém link externo ou URL S3 da imagem.' },
          '400': { description: 'Corpo inválido ou video + image juntos' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
          '503': { description: 'S3 não configurado ao enviar imagem' },
        },
      },
    },
    '/trainer/exercises/search': {
      get: {
        summary: 'Pesquisar exercícios por nome',
        description:
          'Busca por substring no campo `name` com `unaccent` + case-insensitive. Retorna `total` com a quantidade real de resultados da busca.',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'q',
            in: 'query',
            required: true,
            schema: { type: 'string', maxLength: 200 },
            description: 'Termo de busca no nome do exercício',
          },
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          { name: 'pageSize', in: 'query', schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 } },
        ],
        responses: {
          '200': {
            description: 'Resultados paginados',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/CatalogPagedList' },
              },
            },
          },
          '400': { description: 'Parâmetro q inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
        },
      },
    },
    '/trainer/exercises/{exerciseId}': {
      get: {
        summary: 'Obter exercício por id',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'exerciseId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': { description: 'Exercício' },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
          '404': { description: 'Não encontrado' },
        },
      },
      patch: {
        summary: 'Atualizar exercício',
        description:
          'Mesmas regras de mídia do POST: `video` (link) **ou** multipart `image` (S3 → URL em `video`).',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'exerciseId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  name: { type: 'string', nullable: true },
                  video: { type: 'string', nullable: true },
                  type: { type: 'string', nullable: true, enum: ['casa', 'academia', 'ambos'] },
                  description: { type: 'string', nullable: true },
                  level: { allOf: [{ $ref: '#/components/schemas/ExerciseLevel' }], nullable: true },
                },
              },
            },
            'multipart/form-data': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  name: { type: 'string' },
                  video: { type: 'string' },
                  image: { type: 'string', format: 'binary' },
                  type: { type: 'string', enum: ['casa', 'academia', 'ambos'] },
                  description: { type: 'string' },
                  level: { allOf: [{ $ref: '#/components/schemas/ExerciseLevel' }] },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Atualizado' },
          '400': { description: 'Corpo inválido ou video + image juntos' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
          '404': { description: 'Não encontrado' },
          '503': { description: 'S3 não configurado ao enviar imagem' },
        },
      },
      delete: {
        summary: 'Excluir exercício',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'exerciseId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '204': { description: 'Excluído' },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
          '404': { description: 'Não encontrado' },
        },
      },
    },
    '/exercises/{exerciseId}': {
      get: {
        summary: 'Obter exercício por id',
        description: 'Aluna e treinadora autenticadas. Mesma carga útil que `/trainer/exercises/{exerciseId}`.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'exerciseId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': {
            description: 'Exercício',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    id: { type: 'integer' },
                    name: { type: 'string', nullable: true },
                    video: { type: 'string', nullable: true },
                    type: { type: 'string', nullable: true, enum: ['casa', 'academia', 'ambos'] },
                    description: { type: 'string', nullable: true },
                    level: { allOf: [{ $ref: '#/components/schemas/ExerciseLevel' }], nullable: true },
                    created_at: { type: 'string', format: 'date-time' },
                  },
                },
              },
            },
          },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Não cadastrado como aluna nem treinadora' },
          '404': { description: 'Exercício não encontrado' },
        },
      },
    },
    '/trainings/{trainingId}': {
      get: {
        summary: 'Obter treino por id',
        description: 'Aluna e treinadora autenticadas. Mesma carga útil que `/trainer/trainings/{trainingId}`.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'trainingId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': {
            description: 'Treino',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Training' },
              },
            },
          },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Não cadastrado como aluna nem treinadora' },
          '404': { description: 'Treino não encontrado' },
        },
      },
    },
    '/sets/{setId}': {
      get: {
        summary: 'Obter set por id',
        description: 'Aluna e treinadora autenticadas. Mesma carga útil que `/trainer/sets/{setId}`.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'setId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': {
            description: 'Set',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    id: { type: 'integer' },
                    name: { type: 'string', nullable: true },
                    order: { type: 'string', nullable: true },
                    cardio: { type: 'string', nullable: true },
                    stretching: { type: 'string', nullable: true },
                    created_at: { type: 'string', format: 'date-time' },
                  },
                },
              },
            },
          },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Não cadastrado como aluna nem treinadora' },
          '404': { description: 'Set não encontrado' },
        },
      },
    },
    '/trainings-to-programs': {
      get: {
        summary: 'Listar vínculos treino↔programa',
        description:
          'Paginado, mais recentes primeiro. Aluna e treinadora autenticadas. Forma da resposta depende dos filtros:\n' +
          '- Apenas `programId`: retorna os treinos daquele programa.\n' +
          '- Apenas `trainingId`: retorna os programas daquele treino.\n' +
          '- Sem filtro (ou ambos): retorna o vínculo com `program` e `training` aninhados.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          { name: 'pageSize', in: 'query', schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 } },
          { name: 'programId', in: 'query', schema: { type: 'integer', minimum: 1 } },
          { name: 'trainingId', in: 'query', schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': {
            description: 'Lista paginada em items, total, page, pageSize',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['items', 'total', 'page', 'pageSize'],
                  properties: {
                    items: {
                      type: 'array',
                      items: {
                        oneOf: [
                          {
                            type: 'object',
                            description: 'Vínculo completo (sem filtro ou ambos os filtros).',
                            properties: {
                              id: { type: 'integer' },
                              program_id: { type: 'integer' },
                              training_id: { type: 'integer' },
                              created_at: { type: 'string', format: 'date-time' },
                              program: {
                                type: 'object',
                                nullable: true,
                                properties: {
                                  id: { type: 'integer' },
                                  name: { type: 'string', nullable: true },
                                  photo: { type: 'string', nullable: true },
                                  status: { type: 'boolean', nullable: true },
                                  type: { type: 'string', nullable: true },
                                  description: { type: 'string', nullable: true },
                                  level: { type: 'string', nullable: true },
                                  objective: { type: 'string', nullable: true },
                                  bother: { type: 'string', nullable: true },
                                  created_at: { type: 'string', format: 'date-time' },
                                },
                              },
                              training: {
                                type: 'object',
                                nullable: true,
                                properties: {
                                  id: { type: 'integer' },
                                  lyric: { type: 'string', nullable: true },
                                  description: { type: 'string', nullable: true },
                                  time: { type: 'integer', nullable: true },
                                  type: { type: 'string', enum: ['casa', 'academia', 'ambos'] },
                                  muscles: { type: 'string', nullable: true },
                                  created_at: { type: 'string', format: 'date-time' },
                                },
                              },
                            },
                          },
                          {
                            type: 'object',
                            description: 'Treino (quando filtra apenas por programId).',
                            properties: {
                              id: { type: 'integer' },
                              lyric: { type: 'string', nullable: true },
                              description: { type: 'string', nullable: true },
                              time: { type: 'integer', nullable: true },
                              type: { type: 'string', enum: ['casa', 'academia', 'ambos'] },
                              muscles: { type: 'string', nullable: true },
                              created_at: { type: 'string', format: 'date-time' },
                            },
                          },
                          {
                            type: 'object',
                            description: 'Programa (quando filtra apenas por trainingId).',
                            properties: {
                              id: { type: 'integer' },
                              name: { type: 'string', nullable: true },
                              photo: { type: 'string', nullable: true },
                              status: { type: 'boolean', nullable: true },
                              type: { type: 'string', nullable: true },
                              description: { type: 'string', nullable: true },
                              level: { type: 'string', nullable: true },
                              objective: { type: 'string', nullable: true },
                              bother: { type: 'string', nullable: true },
                              created_at: { type: 'string', format: 'date-time' },
                            },
                          },
                        ],
                      },
                    },
                    total: { type: 'integer' },
                    page: { type: 'integer' },
                    pageSize: { type: 'integer' },
                  },
                },
              },
            },
          },
          '400': { description: 'Filtro inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Não cadastrado como aluna nem treinadora' },
        },
      },
      post: {
        summary: 'Criar vínculo treino↔programa',
        description: 'Somente treinadora autenticada.',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['program_id', 'training_id'],
                properties: {
                  program_id: { type: 'integer', minimum: 1 },
                  training_id: { type: 'integer', minimum: 1 },
                },
              },
            },
          },
        },
        responses: {
          '201': { description: 'Criado' },
          '400': { description: 'Corpo inválido ou FK inexistente' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
          '409': { description: 'Vínculo já existe (program_id, training_id)' },
        },
      },
    },
    '/trainings-to-programs/{id}': {
      delete: {
        summary: 'Excluir vínculo treino↔programa',
        description:
          'Remove o treino do programa pelo `id` do vínculo em `programstotrainings`. Somente treinadora autenticada.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '204': { description: 'Vínculo excluído' },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
          '404': { description: 'Vínculo não encontrado' },
        },
      },
    },
    '/exercises-to-programs': {
      get: {
        summary: 'Listar vínculos exercício↔programa',
        description:
          'Paginado, mais recentes primeiro. Aluna e treinadora autenticadas. Forma da resposta depende dos filtros:\n' +
          '- Apenas `programId`: retorna os exercícios daquele programa.\n' +
          '- Apenas `exerciseId`: retorna os programas daquele exercício.\n' +
          '- Sem filtro (ou ambos): retorna o vínculo com `program` e `exercise` aninhados.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          { name: 'pageSize', in: 'query', schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 } },
          { name: 'programId', in: 'query', schema: { type: 'integer', minimum: 1 } },
          { name: 'exerciseId', in: 'query', schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': {
            description: 'Lista paginada em items, total, page, pageSize',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['items', 'total', 'page', 'pageSize'],
                  properties: {
                    items: {
                      type: 'array',
                      items: {
                        oneOf: [
                          {
                            type: 'object',
                            description: 'Vínculo completo (sem filtro ou ambos os filtros).',
                            properties: {
                              id: { type: 'integer' },
                              program_id: { type: 'integer' },
                              exercise_id: { type: 'integer' },
                              created_at: { type: 'string', format: 'date-time' },
                              program: {
                                type: 'object',
                                nullable: true,
                                properties: {
                                  id: { type: 'integer' },
                                  name: { type: 'string', nullable: true },
                                  photo: { type: 'string', nullable: true },
                                  status: { type: 'boolean', nullable: true },
                                  type: { type: 'string', nullable: true },
                                  description: { type: 'string', nullable: true },
                                  level: { type: 'string', nullable: true },
                                  objective: { type: 'string', nullable: true },
                                  bother: { type: 'string', nullable: true },
                                  created_at: { type: 'string', format: 'date-time' },
                                },
                              },
                              exercise: {
                                type: 'object',
                                nullable: true,
                                properties: {
                                  id: { type: 'integer' },
                                  name: { type: 'string', nullable: true },
                                  video: { type: 'string', nullable: true },
                                  type: { type: 'string', nullable: true },
                                  description: { type: 'string', nullable: true },
                                  level: { type: 'string', nullable: true },
                                  created_at: { type: 'string', format: 'date-time' },
                                },
                              },
                            },
                          },
                          {
                            type: 'object',
                            description: 'Exercício (quando filtra apenas por programId).',
                            properties: {
                              id: { type: 'integer' },
                              name: { type: 'string', nullable: true },
                              video: { type: 'string', nullable: true },
                              type: { type: 'string', nullable: true },
                              description: { type: 'string', nullable: true },
                              level: { type: 'string', nullable: true },
                              created_at: { type: 'string', format: 'date-time' },
                            },
                          },
                          {
                            type: 'object',
                            description: 'Programa (quando filtra apenas por exerciseId).',
                            properties: {
                              id: { type: 'integer' },
                              name: { type: 'string', nullable: true },
                              photo: { type: 'string', nullable: true },
                              status: { type: 'boolean', nullable: true },
                              type: { type: 'string', nullable: true },
                              description: { type: 'string', nullable: true },
                              level: { type: 'string', nullable: true },
                              objective: { type: 'string', nullable: true },
                              bother: { type: 'string', nullable: true },
                              created_at: { type: 'string', format: 'date-time' },
                            },
                          },
                        ],
                      },
                    },
                    total: { type: 'integer' },
                    page: { type: 'integer' },
                    pageSize: { type: 'integer' },
                  },
                },
              },
            },
          },
          '400': { description: 'Filtro inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Não cadastrado como aluna nem treinadora' },
        },
      },
      post: {
        summary: 'Criar vínculo exercício↔programa',
        description: 'Somente treinadora autenticada.',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['program_id', 'exercise_id'],
                properties: {
                  program_id: { type: 'integer', minimum: 1 },
                  exercise_id: { type: 'integer', minimum: 1 },
                },
              },
            },
          },
        },
        responses: {
          '201': { description: 'Criado' },
          '400': { description: 'Corpo inválido ou FK inexistente' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
          '409': { description: 'Vínculo já existe (program_id, exercise_id)' },
        },
      },
    },
    '/exercises-to-programs/{id}': {
      get: {
        summary: 'Obter vínculo por id',
        description: 'Aluna e treinadora autenticadas.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': { description: 'Vínculo' },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Não cadastrado como aluna nem treinadora' },
          '404': { description: 'Vínculo não encontrado' },
        },
      },
      patch: {
        summary: 'Atualizar vínculo',
        description: 'Somente treinadora.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  program_id: { type: 'integer', minimum: 1 },
                  exercise_id: { type: 'integer', minimum: 1 },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Atualizado' },
          '400': { description: 'Corpo inválido ou FK inexistente' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
          '404': { description: 'Vínculo não encontrado' },
          '409': { description: 'Vínculo (program_id, exercise_id) já existe' },
        },
      },
      delete: {
        summary: 'Excluir vínculo',
        description: 'Somente treinadora.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '204': { description: 'Excluído' },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
          '404': { description: 'Vínculo não encontrado' },
        },
      },
    },
    '/exercises-to-trainings': {
      get: {
        summary: 'Listar vínculos exercício↔treino',
        description:
          'Paginado, mais recentes primeiro. Aluna e treinadora autenticadas. Forma da resposta depende dos filtros:\n' +
          '- Apenas `trainingId`: retorna os exercícios daquele treino.\n' +
          '- Apenas `exerciseId`: retorna os treinos daquele exercício.\n' +
          '- Sem filtro (ou ambos): retorna o vínculo com `training` e `exercise` aninhados.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          {
            name: 'pageSize',
            in: 'query',
            schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 },
          },
          { name: 'trainingId', in: 'query', schema: { type: 'integer', minimum: 1 } },
          { name: 'exerciseId', in: 'query', schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': {
            description: 'Lista paginada em items, total, page, pageSize',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['items', 'total', 'page', 'pageSize'],
                  properties: {
                    items: {
                      type: 'array',
                      items: {
                        oneOf: [
                          {
                            type: 'object',
                            description: 'Vínculo completo (sem filtro ou ambos os filtros).',
                            properties: {
                              id: { type: 'integer' },
                              training_id: { type: 'integer' },
                              exercise_id: { type: 'integer' },
                              sort_order: { type: 'integer' },
                              created_at: { type: 'string', format: 'date-time' },
                              training: {
                                type: 'object',
                                nullable: true,
                                properties: {
                                  id: { type: 'integer' },
                                  lyric: { type: 'string', nullable: true },
                                  description: { type: 'string', nullable: true },
                                  time: { type: 'integer', example: 45 },
                                  type: { type: 'string', enum: ['casa', 'academia', 'ambos'] },
                                  muscles: { type: 'string', nullable: true },
                                  created_at: { type: 'string', format: 'date-time' },
                                },
                              },
                              exercise: {
                                type: 'object',
                                nullable: true,
                                properties: {
                                  id: { type: 'integer' },
                                  name: { type: 'string', nullable: true },
                                  video: { type: 'string', nullable: true },
                                  type: { type: 'string', nullable: true },
                                  description: { type: 'string', nullable: true },
                                  level: { type: 'string', nullable: true },
                                  created_at: { type: 'string', format: 'date-time' },
                                },
                              },
                            },
                          },
                          {
                            type: 'object',
                            description: 'Exercício (quando filtra apenas por trainingId).',
                            properties: {
                              id: { type: 'integer' },
                              link_id: { type: 'integer' },
                              sort_order: { type: 'integer' },
                              name: { type: 'string', nullable: true },
                              video: { type: 'string', nullable: true },
                              type: { type: 'string', nullable: true },
                              description: { type: 'string', nullable: true },
                              level: { type: 'string', nullable: true },
                              created_at: { type: 'string', format: 'date-time' },
                            },
                          },
                          {
                            type: 'object',
                            description: 'Treino (quando filtra apenas por exerciseId).',
                            properties: {
                              id: { type: 'integer' },
                              lyric: { type: 'string', nullable: true },
                              description: { type: 'string', nullable: true },
                              time: { type: 'integer', example: 45 },
                              type: { type: 'string', enum: ['casa', 'academia', 'ambos'] },
                              muscles: { type: 'string', nullable: true },
                              created_at: { type: 'string', format: 'date-time' },
                            },
                          },
                        ],
                      },
                    },
                    total: { type: 'integer' },
                    page: { type: 'integer' },
                    pageSize: { type: 'integer' },
                  },
                },
              },
            },
          },
          '400': { description: 'Filtro inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Não cadastrado como aluna nem treinadora' },
        },
      },
      post: {
        summary: 'Criar vínculo exercício↔treino',
        description: 'Somente treinadora autenticada.',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['training_id', 'exercise_id'],
                properties: {
                  training_id: { type: 'integer', minimum: 1 },
                  exercise_id: { type: 'integer', minimum: 1 },
                },
              },
            },
          },
        },
        responses: {
          '201': { description: 'Criado' },
          '400': { description: 'Corpo inválido ou FK inexistente' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
          '409': { description: 'Conflito ao salvar vínculo' },
        },
      },
    },
  '/exercises-to-trainings/reorder': {
      post: {
        summary: 'Reordenar exercício no treino',
        description:
          'Troca a posição do vínculo (link) com o vizinho dentro do mesmo treino. Somente treinadora.',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['linkId', 'direction'],
                properties: {
                  linkId: { type: 'integer', minimum: 1 },
                  direction: { type: 'string', enum: ['up', 'down'] },
                },
              },
            },
          },
        },
        responses: {
          '204': { description: 'Reordenado' },
          '400': { description: 'Corpo inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
        },
      },
    },
    '/exercises-to-trainings/{id}': {
      get: {
        summary: 'Obter vínculo por id',
        description: 'Aluna e treinadora autenticadas.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': { description: 'Vínculo' },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Não cadastrado como aluna nem treinadora' },
          '404': { description: 'Vínculo não encontrado' },
        },
      },
      patch: {
        summary: 'Atualizar vínculo',
        description: 'Somente treinadora.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  training_id: { type: 'integer', minimum: 1 },
                  exercise_id: { type: 'integer', minimum: 1 },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Atualizado' },
          '400': { description: 'Corpo inválido ou FK inexistente' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
          '404': { description: 'Vínculo não encontrado' },
          '409': { description: 'Vínculo (training_id, exercise_id) já existe' },
        },
      },
      delete: {
        summary: 'Excluir vínculo',
        description:
          'Somente treinadora. Idempotente: se o vínculo já foi removido, responde 204.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '204': { description: 'Excluído ou já inexistente' },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
        },
      },
    },
    '/sets-to-trainings': {
      get: {
        summary: 'Listar vínculos set↔treino',
        description:
          'Paginado, mais recentes primeiro. Aluna e treinadora autenticadas. Forma da resposta depende dos filtros:\n' +
          '- Apenas `trainingId`: retorna os sets daquele treino.\n' +
          '- Apenas `setId`: retorna os treinos daquele set.\n' +
          '- Sem filtro (ou ambos): retorna o vínculo com `training` e `set` aninhados.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          {
            name: 'pageSize',
            in: 'query',
            schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 },
          },
          { name: 'trainingId', in: 'query', schema: { type: 'integer', minimum: 1 } },
          { name: 'setId', in: 'query', schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': {
            description: 'Lista paginada em items, total, page, pageSize',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['items', 'total', 'page', 'pageSize'],
                  properties: {
                    items: {
                      type: 'array',
                      items: {
                        oneOf: [
                          {
                            type: 'object',
                            description: 'Vínculo completo (sem filtro ou ambos os filtros).',
                            properties: {
                              id: { type: 'integer' },
                              training_id: { type: 'integer' },
                              set_id: { type: 'integer' },
                              created_at: { type: 'string', format: 'date-time' },
                              training: {
                                type: 'object',
                                nullable: true,
                                properties: {
                                  id: { type: 'integer' },
                                  lyric: { type: 'string', nullable: true },
                                  description: { type: 'string', nullable: true },
                                  time: { type: 'integer', example: 45 },
                                  type: { type: 'string', enum: ['casa', 'academia', 'ambos'] },
                                  muscles: { type: 'string', nullable: true },
                                  created_at: { type: 'string', format: 'date-time' },
                                },
                              },
                              set: {
                                type: 'object',
                                nullable: true,
                                properties: {
                                  id: { type: 'integer' },
                                  name: { type: 'string', nullable: true },
                                  order: { type: 'string', nullable: true },
                                  cardio: { type: 'string', nullable: true },
                                  stretching: { type: 'string', nullable: true },
                                  created_at: { type: 'string', format: 'date-time' },
                                },
                              },
                            },
                          },
                          {
                            type: 'object',
                            description: 'Set (quando filtra apenas por trainingId).',
                            properties: {
                              id: { type: 'integer' },
                              name: { type: 'string', nullable: true },
                              order: { type: 'string', nullable: true },
                              cardio: { type: 'string', nullable: true },
                              stretching: { type: 'string', nullable: true },
                              created_at: { type: 'string', format: 'date-time' },
                            },
                          },
                          {
                            type: 'object',
                            description: 'Treino (quando filtra apenas por setId).',
                            properties: {
                              id: { type: 'integer' },
                              lyric: { type: 'string', nullable: true },
                              description: { type: 'string', nullable: true },
                              time: { type: 'integer', example: 45 },
                              type: { type: 'string', enum: ['casa', 'academia', 'ambos'] },
                              muscles: { type: 'string', nullable: true },
                              created_at: { type: 'string', format: 'date-time' },
                            },
                          },
                        ],
                      },
                    },
                    total: { type: 'integer' },
                    page: { type: 'integer' },
                    pageSize: { type: 'integer' },
                  },
                },
              },
            },
          },
          '400': { description: 'Filtro inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Não cadastrado como aluna nem treinadora' },
        },
      },
      post: {
        summary: 'Criar vínculo set↔treino',
        description: 'Somente treinadora autenticada.',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['training_id', 'set_id'],
                properties: {
                  training_id: { type: 'integer', minimum: 1 },
                  set_id: { type: 'integer', minimum: 1 },
                },
              },
            },
          },
        },
        responses: {
          '201': { description: 'Criado' },
          '400': { description: 'Corpo inválido ou FK inexistente' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
          '409': { description: 'Vínculo já existe (training_id, set_id)' },
        },
      },
    },
    '/sets-to-trainings/{id}': {
      get: {
        summary: 'Obter vínculo por id',
        description: 'Aluna e treinadora autenticadas.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': { description: 'Vínculo' },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Não cadastrado como aluna nem treinadora' },
          '404': { description: 'Vínculo não encontrado' },
        },
      },
      patch: {
        summary: 'Atualizar vínculo',
        description: 'Somente treinadora.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  training_id: { type: 'integer', minimum: 1 },
                  set_id: { type: 'integer', minimum: 1 },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Atualizado' },
          '400': { description: 'Corpo inválido ou FK inexistente' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
          '404': { description: 'Vínculo não encontrado' },
          '409': { description: 'Vínculo (training_id, set_id) já existe' },
        },
      },
      delete: {
        summary: 'Excluir vínculo',
        description: 'Somente treinadora.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '204': { description: 'Excluído' },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
          '404': { description: 'Vínculo não encontrado' },
        },
      },
    },
    '/sets-to-students': {
      get: {
        summary: 'Listar vínculos aluna ↔ set',
        description:
          'Paginado, mais recentes primeiro. **Treinadora:** pode listar sem filtro ou usar `studentId` e/ou `setsId`. ' +
          'Apenas `studentId`: linha `setstostudents` (id, validity, status, …) + `set` aninhado. Apenas `setsId`: itens são dados resumidos das alunas. ' +
          'Sem filtro ou ambos: vínculo completo com `student` e `set` aninhados. **Aluna:** deve usar exatamente um filtro (`studentId` = próprio id) ou (`setsId` de vínculo em que participa); sem filtro retorna 403.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          {
            name: 'pageSize',
            in: 'query',
            schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 },
          },
          { name: 'studentId', in: 'query', schema: { type: 'string', format: 'uuid' } },
          { name: 'setsId', in: 'query', schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': {
            description: 'Lista paginada',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['items', 'total', 'page', 'pageSize'],
                  properties: {
                    items: {
                      type: 'array',
                      items: {
                        oneOf: [
                          {
                            type: 'object',
                            description: 'Vínculo completo',
                            properties: {
                              id: { type: 'integer' },
                              student_id: { type: 'string', format: 'uuid' },
                              sets_id: { type: 'integer' },
                              validity: { type: 'string', nullable: true },
                              status: { type: 'boolean', nullable: true },
                              created_at: { type: 'string', format: 'date-time' },
                              student: {
                                type: 'object',
                                nullable: true,
                                properties: {
                                  id: { type: 'string', format: 'uuid' },
                                  full_name: { type: 'string' },
                                  photo_perfil: { type: 'string', nullable: true },
                                  email: { type: 'string', format: 'email' },
                                },
                              },
                              set: {
                                type: 'object',
                                nullable: true,
                                properties: {
                                  id: { type: 'integer' },
                                  name: { type: 'string', nullable: true },
                                  order: { type: 'string', nullable: true },
                                  cardio: { type: 'string', nullable: true },
                                  stretching: { type: 'string', nullable: true },
                                  created_at: { type: 'string', format: 'date-time' },
                                },
                              },
                            },
                          },
                          {
                            type: 'object',
                            description: 'Por aluna (filtro apenas studentId): vínculo setstostudents + set.',
                            properties: {
                              id: { type: 'integer' },
                              student_id: { type: 'string', format: 'uuid' },
                              sets_id: { type: 'integer' },
                              validity: { type: 'string', nullable: true },
                              status: { type: 'boolean', nullable: true },
                              created_at: { type: 'string', format: 'date-time' },
                              set: {
                                type: 'object',
                                nullable: true,
                                properties: {
                                  id: { type: 'integer' },
                                  name: { type: 'string', nullable: true },
                                  order: { type: 'string', nullable: true },
                                  cardio: { type: 'string', nullable: true },
                                  stretching: { type: 'string', nullable: true },
                                  created_at: { type: 'string', format: 'date-time' },
                                },
                              },
                            },
                          },
                          {
                            type: 'object',
                            description: 'Aluna resumida (filtro apenas setsId)',
                            properties: {
                              id: { type: 'string', format: 'uuid' },
                              full_name: { type: 'string' },
                              photo_perfil: { type: 'string', nullable: true },
                              email: { type: 'string', format: 'email' },
                            },
                          },
                        ],
                      },
                    },
                    total: { type: 'integer' },
                    page: { type: 'integer' },
                    pageSize: { type: 'integer' },
                  },
                },
              },
            },
          },
          '400': { description: 'Parâmetro inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Sem permissão (aluna sem filtro ou filtro de outra aluna, etc.)' },
        },
      },
      post: {
        summary: 'Criar vínculo aluna ↔ set',
        description: 'Somente treinadora; a aluna deve ser sua.',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['student_id', 'sets_id'],
                properties: {
                  student_id: { type: 'string', format: 'uuid' },
                  sets_id: { type: 'integer', minimum: 1 },
                  validity: {
                    type: 'string',
                    nullable: true,
                    description: 'Data de validade no formato YYYY-MM-DD (ex.: 2026-05-28)',
                    example: '2026-05-28',
                  },
                  status: { type: 'boolean', nullable: true },
                },
              },
            },
          },
        },
        responses: {
          '201': { description: 'Criado' },
          '400': { description: 'Corpo inválido, data inválida ou FK inexistente' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Aluna não é sua ou não encontrada' },
          '409': { description: 'Vínculo já existe' },
        },
      },
    },
    '/sets-to-students/{id}': {
      get: {
        summary: 'Obter vínculo por id',
        description: 'Treinadora ou a própria aluna do vínculo.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': { description: 'Vínculo' },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Aluna tentando acessar vínculo de outra' },
          '404': { description: 'Não encontrado' },
        },
      },
      patch: {
        summary: 'Atualizar vínculo',
        description: 'Somente treinadora dona da aluna do vínculo.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  student_id: { type: 'string', format: 'uuid' },
                  sets_id: { type: 'integer', minimum: 1 },
                  validity: {
                    type: 'string',
                    nullable: true,
                    description: 'Data de validade no formato YYYY-MM-DD (ex.: 2026-05-28)',
                    example: '2026-05-28',
                  },
                  status: { type: 'boolean', nullable: true },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Atualizado' },
          '400': { description: 'Corpo inválido, data inválida ou FK inexistente' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Sem permissão' },
          '404': { description: 'Não encontrado' },
          '409': { description: 'Conflito de unicidade' },
        },
      },
      delete: {
        summary: 'Excluir vínculo',
        description: 'Somente treinadora dona da aluna do vínculo.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '204': { description: 'Excluído' },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Sem permissão' },
          '404': { description: 'Não encontrado' },
        },
      },
    },
    '/reps-to-exercises': {
      get: {
        summary: 'Listar orientações (reps/obs) por exercício',
        description:
          '**Obrigatório:** `exerciseId`. **Opcional:** `trainingId`, `studentId`. **Aluna:** vê apenas os próprios registros para esse exercício (`student` vem null nos itens). **Treinadora:** vê orientações das suas alunas; opcional `studentId` (UUID) para filtrar uma aluna.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'exerciseId', in: 'query', required: true, schema: { type: 'integer', minimum: 1 } },
          { name: 'trainingId', in: 'query', schema: { type: 'integer', minimum: 1 } },
          { name: 'studentId', in: 'query', schema: { type: 'string', format: 'uuid' } },
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          {
            name: 'pageSize',
            in: 'query',
            schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 },
          },
        ],
        responses: {
          '200': {
            description: 'items, total, page, pageSize',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    items: {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          id: { type: 'integer' },
                          exercise_id: { type: 'integer' },
                          training_id: { type: 'integer' },
                          student_id: { type: 'string', format: 'uuid' },
                          reps: { type: 'string', nullable: true },
                          obs: { type: 'string', nullable: true },
                          methodology: { type: 'string', nullable: true },
                          rest: { type: 'string', nullable: true },
                          created_at: { type: 'string', format: 'date-time' },
                          student: {
                            type: 'object',
                            nullable: true,
                            properties: {
                              id: { type: 'string', format: 'uuid' },
                              full_name: { type: 'string' },
                            },
                          },
                        },
                      },
                    },
                    total: { type: 'integer' },
                    page: { type: 'integer' },
                    pageSize: { type: 'integer' },
                  },
                },
              },
            },
          },
          '400': { description: 'exerciseId ausente ou inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Sem permissão' },
        },
      },
      post: {
        summary: 'Criar orientação para aluna em um exercício',
        description:
          '**Aluna:** cria apenas para si (`student_id` = UUID dela). **Treinadora:** `student_id` deve ser aluna dela. Ao menos um de `reps` ou `obs` com texto.',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['exercise_id', 'training_id', 'student_id'],
                properties: {
                  exercise_id: { type: 'integer', minimum: 1 },
                  training_id: { type: 'integer', minimum: 1 },
                  student_id: { type: 'string', format: 'uuid' },
                  reps: { type: 'string', nullable: true },
                  obs: { type: 'string', nullable: true },
                  methodology: { type: 'string', nullable: true },
                  rest: { type: 'string', nullable: true },
                },
              },
            },
          },
        },
        responses: {
          '201': { description: 'Criado' },
          '400': { description: 'Corpo inválido ou FK' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Sem permissão (aluna com student_id de outra ou treinadora sem vínculo)' },
        },
      },
    },
    '/reps-to-exercises/{id}': {
      get: {
        summary: 'Obter orientação por id',
        description: 'Aluna se for dela; treinadora se a aluna for sua.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': { description: 'Registro' },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Sem permissão' },
          '404': { description: 'Não encontrado' },
        },
      },
      patch: {
        summary: 'Atualizar orientação',
        description: 'Aluna se for dela; treinadora se a aluna for sua.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  exercise_id: { type: 'integer', minimum: 1 },
                  training_id: { type: 'integer', minimum: 1 },
                  student_id: { type: 'string', format: 'uuid' },
                  reps: { type: 'string', nullable: true },
                  obs: { type: 'string', nullable: true },
                  methodology: { type: 'string', nullable: true },
                  rest: { type: 'string', nullable: true },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Atualizado' },
          '400': { description: 'Corpo inválido ou FK' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Sem permissão' },
          '404': { description: 'Não encontrado' },
        },
      },
      delete: {
        summary: 'Excluir orientação',
        description: 'Aluna se for dela; treinadora se a aluna for sua.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '204': { description: 'Excluído' },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Sem permissão' },
          '404': { description: 'Não encontrado' },
        },
      },
    },
    '/reps-to-trainings': {
      get: {
        summary: 'Listar orientações (reps/obs) por exercício e treino',
        description:
          '**Obrigatórios:** `exerciseId` e `trainingId`. **Aluna e treinadora:** leitura liberada para o par exercício↔treino.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'exerciseId', in: 'query', required: true, schema: { type: 'integer', minimum: 1 } },
          { name: 'trainingId', in: 'query', required: true, schema: { type: 'integer', minimum: 1 } },
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          {
            name: 'pageSize',
            in: 'query',
            schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 },
          },
        ],
        responses: {
          '200': {
            description: 'items, total, page, pageSize',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    items: {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          id: { type: 'integer' },
                          exercise_id: { type: 'integer' },
                          training_id: { type: 'integer' },
                          exercise_to_training_id: {
                            type: 'integer',
                            nullable: true,
                            description: 'Vínculo (slot) exercício↔treino; único por orientação.',
                          },
                          reps: { type: 'string', nullable: true },
                          obs: { type: 'string', nullable: true },
                          methodology: { type: 'string', nullable: true },
                          rest: { type: 'string', nullable: true },
                          created_at: { type: 'string', format: 'date-time' },
                        },
                      },
                    },
                    total: { type: 'integer' },
                    page: { type: 'integer' },
                    pageSize: { type: 'integer' },
                  },
                },
              },
            },
          },
          '400': { description: 'exerciseId ou trainingId ausente ou inválido' },
          '401': { description: 'Token ausente ou inválido' },
        },
      },
      post: {
        summary: 'Criar orientação (reps) para exercício em um treino',
        description:
          'Somente treinadora. Ao menos um de `reps` ou `obs` com texto. Com `exercise_to_training_id`, se já existir orientação para o slot, o registro é atualizado (evita duplicata por vínculo).',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['exercise_id', 'training_id'],
                properties: {
                  exercise_id: { type: 'integer', minimum: 1 },
                  training_id: { type: 'integer', minimum: 1 },
                  exercise_to_training_id: { type: 'integer', minimum: 1, nullable: true },
                  reps: { type: 'string', nullable: true },
                  obs: { type: 'string', nullable: true },
                  methodology: { type: 'string', nullable: true },
                  rest: { type: 'string', nullable: true },
                },
              },
            },
          },
        },
        responses: {
          '201': { description: 'Criado ou atualizado (slot já existente)' },
          '400': { description: 'Corpo inválido ou FK' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
        },
      },
    },
    '/reps-to-trainings/{id}': {
      get: {
        summary: 'Obter orientação (reps/training) por id',
        description: 'Aluna e treinadora podem ler.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': { description: 'Registro' },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '404': { description: 'Não encontrado' },
        },
      },
      patch: {
        summary: 'Atualizar orientação (reps/training)',
        description: 'Somente treinadora.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  exercise_id: { type: 'integer', minimum: 1 },
                  training_id: { type: 'integer', minimum: 1 },
                  exercise_to_training_id: { type: 'integer', minimum: 1, nullable: true },
                  reps: { type: 'string', nullable: true },
                  obs: { type: 'string', nullable: true },
                  methodology: { type: 'string', nullable: true },
                  rest: { type: 'string', nullable: true },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Atualizado' },
          '400': { description: 'Corpo inválido ou FK' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
          '404': { description: 'Não encontrado' },
        },
      },
      delete: {
        summary: 'Excluir orientação (reps/training)',
        description:
          'Somente treinadora. Idempotente: se o registro já foi removido, responde 204.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '204': { description: 'Excluído ou já inexistente' },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
        },
      },
    },
    '/obs-to-trainings': {
      get: {
        summary: 'Listar observações (obs) por treino',
        description:
          '**Obrigatório:** `trainingId`. **Aluna:** vê apenas os próprios registros para esse treino (`student` vem null nos itens). **Treinadora:** vê observações das suas alunas; opcional `studentId` (UUID) para filtrar uma aluna.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'trainingId', in: 'query', required: true, schema: { type: 'integer', minimum: 1 } },
          { name: 'studentId', in: 'query', schema: { type: 'string', format: 'uuid' } },
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          {
            name: 'pageSize',
            in: 'query',
            schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 },
          },
        ],
        responses: {
          '200': {
            description: 'items, total, page, pageSize',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    items: {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          id: { type: 'integer' },
                          training_id: { type: 'integer' },
                          student_id: { type: 'string', format: 'uuid' },
                          obs: { type: 'string', nullable: true },
                          created_at: { type: 'string', format: 'date-time' },
                          student: {
                            type: 'object',
                            nullable: true,
                            properties: {
                              id: { type: 'string', format: 'uuid' },
                              full_name: { type: 'string' },
                            },
                          },
                        },
                      },
                    },
                    total: { type: 'integer' },
                    page: { type: 'integer' },
                    pageSize: { type: 'integer' },
                  },
                },
              },
            },
          },
          '400': { description: 'trainingId ausente ou inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Sem permissão' },
        },
      },
      post: {
        summary: 'Criar observação para aluna em um treino',
        description: 'Somente treinadora; `student_id` deve ser aluna dela. `obs` com texto.',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['training_id', 'student_id', 'obs'],
                properties: {
                  training_id: { type: 'integer', minimum: 1 },
                  student_id: { type: 'string', format: 'uuid' },
                  obs: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          '201': { description: 'Criado' },
          '400': { description: 'Corpo inválido ou FK' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras / aluna não é sua' },
        },
      },
    },
    '/obs-to-trainings/{id}': {
      get: {
        summary: 'Obter observação por id',
        description: 'Aluna se for dela; treinadora se a aluna for sua.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': { description: 'Registro' },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Sem permissão' },
          '404': { description: 'Não encontrado' },
        },
      },
      patch: {
        summary: 'Atualizar observação',
        description: 'Somente treinadora dona da aluna do registro.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  training_id: { type: 'integer', minimum: 1 },
                  student_id: { type: 'string', format: 'uuid' },
                  obs: { type: 'string', nullable: true },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Atualizado' },
          '400': { description: 'Corpo inválido ou FK' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Sem permissão' },
          '404': { description: 'Não encontrado' },
        },
      },
      delete: {
        summary: 'Excluir observação',
        description: 'Somente treinadora dona da aluna do registro.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '204': { description: 'Excluído' },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Sem permissão' },
          '404': { description: 'Não encontrado' },
        },
      },
    },
    '/folders': {
      get: {
        tags: ['Pastas'],
        summary: 'Listar pastas',
        description: 'Paginado, mais recentes primeiro. Somente treinadora autenticada.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          { name: 'pageSize', in: 'query', schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 } },
          { name: 'type', in: 'query', schema: { type: 'string', enum: ['T', 'E', 'S'] }, description: 'Filtra por aba: T treinos, E exercícios, S fases' },
        ],
        responses: {
          '200': {
            description: 'items, total, page, pageSize',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['items', 'total', 'page', 'pageSize'],
                  properties: {
                    items: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/Folder' },
                    },
                    total: { type: 'integer' },
                    page: { type: 'integer' },
                    pageSize: { type: 'integer' },
                  },
                },
              },
            },
          },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
        },
      },
      post: {
        tags: ['Pastas'],
        summary: 'Criar pasta',
        description: 'Somente treinadora autenticada.',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['title', 'type'],
                properties: {
                  title: { type: 'string', minLength: 1 },
                  type: { type: 'string', enum: ['T', 'E', 'S'] },
                },
              },
            },
          },
        },
        responses: {
          '201': {
            description: 'Pasta criada',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Folder' },
              },
            },
          },
          '400': { description: 'Corpo inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
        },
      },
    },
    '/folders/{id}': {
      get: {
        tags: ['Pastas'],
        summary: 'Obter pasta por id',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': {
            description: 'Pasta',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Folder' },
              },
            },
          },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
          '404': { description: 'Pasta não encontrada' },
        },
      },
      patch: {
        tags: ['Pastas'],
        summary: 'Atualizar pasta',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['title'],
                properties: {
                  title: { type: 'string', minLength: 1 },
                },
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Pasta atualizada',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Folder' },
              },
            },
          },
          '400': { description: 'Corpo inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
          '404': { description: 'Pasta não encontrada' },
        },
      },
      delete: {
        tags: ['Pastas'],
        summary: 'Excluir pasta',
        description: 'Remove a pasta e, em cascata, os vínculos em `folderstotype`.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '204': { description: 'Pasta excluída' },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
          '404': { description: 'Pasta não encontrada' },
        },
      },
    },
    '/folders-to-type': {
      get: {
        tags: ['Pastas'],
        summary: 'Listar vínculos pasta↔conteúdo',
        description:
          'Paginado, mais recentes primeiro. Somente treinadora autenticada. Filtros opcionais: `folderId`, `type` (`T`|`E`|`S`), `trainingId`, `exerciseId`, `setId`.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          { name: 'pageSize', in: 'query', schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 } },
          { name: 'folderId', in: 'query', schema: { type: 'integer', minimum: 1 } },
          { name: 'type', in: 'query', schema: { type: 'string', enum: ['T', 'E', 'S'] } },
          { name: 'trainingId', in: 'query', schema: { type: 'integer', minimum: 1 } },
          { name: 'exerciseId', in: 'query', schema: { type: 'integer', minimum: 1 } },
          { name: 'setId', in: 'query', schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': {
            description: 'items, total, page, pageSize',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['items', 'total', 'page', 'pageSize'],
                  properties: {
                    items: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/FolderToType' },
                    },
                    total: { type: 'integer' },
                    page: { type: 'integer' },
                    pageSize: { type: 'integer' },
                  },
                },
              },
            },
          },
          '400': { description: 'Filtro inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
        },
      },
      post: {
        tags: ['Pastas'],
        summary: 'Associar treino, exercício ou set a uma pasta',
        description:
          'Somente treinadora autenticada. `type` define qual FK é obrigatória: `T` → `training_id`, `E` → `exercise_id`, `S` → `set_id`.',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/FolderToTypeCreateBody' },
            },
          },
        },
        responses: {
          '201': {
            description: 'Vínculo criado',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/FolderToType' },
              },
            },
          },
          '400': { description: 'Corpo inválido ou FK inexistente' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
        },
      },
    },
    '/folders-to-type/{id}': {
      get: {
        tags: ['Pastas'],
        summary: 'Obter vínculo pasta↔conteúdo por id',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': {
            description: 'Vínculo',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/FolderToType' },
              },
            },
          },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
          '404': { description: 'Vínculo não encontrado' },
        },
      },
      patch: {
        tags: ['Pastas'],
        summary: 'Atualizar vínculo pasta↔conteúdo',
        description:
          'Somente treinadora autenticada. Após o merge, a combinação `type` + FKs deve permanecer consistente.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/FolderToTypePatchBody' },
            },
          },
        },
        responses: {
          '200': {
            description: 'Vínculo atualizado',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/FolderToType' },
              },
            },
          },
          '400': { description: 'Corpo inválido ou FK inexistente' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
          '404': { description: 'Vínculo não encontrado' },
        },
      },
      delete: {
        tags: ['Pastas'],
        summary: 'Excluir vínculo pasta↔conteúdo',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '204': { description: 'Vínculo excluído' },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras' },
          '404': { description: 'Vínculo não encontrado' },
        },
      },
    },
    '/methods': {
      get: {
        tags: ['Métodos'],
        summary: 'Listar métodos',
        description:
          'Paginação `page`, `pageSize`. Filtro opcional `methodProgramId`. Aluna e treinadora autenticadas.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          { name: 'pageSize', in: 'query', schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 } },
          { name: 'methodProgramId', in: 'query', schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': {
            description: 'items, total, page, pageSize',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['items', 'total', 'page', 'pageSize'],
                  properties: {
                    items: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/MethodItem' },
                    },
                    total: { type: 'integer' },
                    page: { type: 'integer' },
                    pageSize: { type: 'integer' },
                  },
                },
              },
            },
          },
          '400': { description: 'Filtro inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna nem treinadora' },
        },
      },
      post: {
        tags: ['Métodos'],
        summary: 'Criar método',
        description: 'Somente treinadora. `method_program_id` deve existir em `methodprograms`.',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/MethodCreateBody' },
            },
          },
        },
        responses: {
          '201': {
            description: 'Método criado',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/MethodItem' },
              },
            },
          },
          '400': { description: 'Corpo inválido ou FK inexistente' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Somente treinadora' },
          '404': { description: 'Programa de método não encontrado' },
        },
      },
    },
    '/methods/{id}': {
      get: {
        tags: ['Métodos'],
        summary: 'Obter método por id',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': {
            description: 'Método',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/MethodItem' },
              },
            },
          },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna nem treinadora' },
          '404': { description: 'Método não encontrado' },
        },
      },
      patch: {
        tags: ['Métodos'],
        summary: 'Atualizar método',
        description: 'Somente treinadora.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/MethodPatchBody' },
            },
          },
        },
        responses: {
          '200': {
            description: 'Método atualizado',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/MethodItem' },
              },
            },
          },
          '400': { description: 'Corpo inválido ou FK inexistente' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Somente treinadora' },
          '404': { description: 'Método ou programa não encontrado' },
        },
      },
      delete: {
        tags: ['Métodos'],
        summary: 'Excluir método',
        description: 'Somente treinadora.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '204': { description: 'Método excluído' },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Somente treinadora' },
          '404': { description: 'Método não encontrado' },
        },
      },
    },
    '/points': {
      get: {
        summary: 'Listar registros de treino (points)',
        description:
          '**Aluna:** vê apenas os próprios registros (`student` null nos itens). Pode criar vários no mesmo dia. **Treinadora:** vê registros de todas as suas alunas; opcional `studentId` (UUID) para filtrar.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'studentId', in: 'query', schema: { type: 'string', format: 'uuid' } },
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          {
            name: 'pageSize',
            in: 'query',
            schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 },
          },
        ],
        responses: {
          '200': {
            description: 'items, total, page, pageSize',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    items: {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          id: { type: 'integer' },
                          student_id: { type: 'string', format: 'uuid' },
                          time: { type: 'string', nullable: true },
                          qtt_excercise: { type: 'integer', minimum: 0, nullable: true },
                          goal: { type: 'integer', minimum: 0, nullable: true },
                          name_training: { type: 'string', nullable: true },
                          created_at: { type: 'string', format: 'date-time' },
                          student: {
                            type: 'object',
                            nullable: true,
                            properties: {
                              id: { type: 'string', format: 'uuid' },
                              full_name: { type: 'string' },
                            },
                          },
                        },
                      },
                    },
                    total: { type: 'integer' },
                    page: { type: 'integer' },
                    pageSize: { type: 'integer' },
                  },
                },
              },
            },
          },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Sem permissão' },
        },
      },
      post: {
        summary: 'Registrar informações do treino (aluna)',
        description:
          'Somente aluna. Ao menos um de `time` (texto), `qtt_excercise` (inteiro >= 0), `goal` (inteiro >= 0) ou `name_training` (texto). Grava com `student_id` da autenticação e notifica a treinadora no app (push Expo, se houver token).',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  time: { type: 'string', nullable: true, description: 'ex.: duração ou horário' },
                  qtt_excercise: {
                    type: 'integer',
                    minimum: 0,
                    nullable: true,
                    description: 'Quantidade de exercícios (inteiro >= 0)',
                  },
                  goal: {
                    type: 'integer',
                    minimum: 0,
                    nullable: true,
                    description: 'Meta (inteiro >= 0)',
                  },
                  name_training: {
                    type: 'string',
                    nullable: true,
                    description: 'Nome do treino registrado',
                  },
                },
              },
            },
          },
        },
        responses: {
          '201': { description: 'Criado (student null na resposta)' },
          '400': { description: 'Corpo inválido; informe time, qtt_excercise, goal e/ou name_training válido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas alunas' },
        },
      },
    },
    '/points/{id}': {
      get: {
        summary: 'Obter registro de treino por id',
        description: 'Aluna se for dela; treinadora se a aluna for sua.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': { description: 'Registro' },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Sem permissão' },
          '404': { description: 'Não encontrado' },
        },
      },
    },
    '/feedbacks': {
      get: {
        summary: 'Listar feedbacks de treino',
        description:
          '**Aluna:** histórico próprio com array `responses` em cada item (`student` null). **Treinadora:** obrigatório `studentId` (UUID de aluna dela); histórico dessa aluna com resumo em `student` e respostas em `responses`.',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'studentId',
            in: 'query',
            schema: { type: 'string', format: 'uuid' },
            description: 'Obrigatório para treinadora; ignorado para aluna (usa o token)',
          },
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          {
            name: 'pageSize',
            in: 'query',
            schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 },
          },
        ],
        responses: {
          '200': {
            description: 'items, total, page, pageSize',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    items: {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          id: { type: 'integer' },
                          student_id: { type: 'string', format: 'uuid' },
                          effort: { type: 'string', nullable: true },
                          feedback: { type: 'string', nullable: true, description: 'Texto do feedback' },
                          created_at: { type: 'string', format: 'date-time' },
                          student: {
                            type: 'object',
                            nullable: true,
                            properties: {
                              id: { type: 'string', format: 'uuid' },
                              full_name: { type: 'string' },
                            },
                          },
                          responses: {
                            type: 'array',
                            items: { $ref: '#/components/schemas/FeedbackResponse' },
                          },
                        },
                      },
                    },
                    total: { type: 'integer' },
                    page: { type: 'integer' },
                    pageSize: { type: 'integer' },
                  },
                },
              },
            },
          },
          '400': { description: 'Treinadora sem studentId ou UUID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Sem permissão' },
        },
      },
      post: {
        summary: 'Registrar feedback após treino (aluna)',
        description:
          'Somente aluna. Ao menos um de `effort` ou `feedback` com texto. Notifica a treinadora (push Expo + registro em notificações).',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  effort: { type: 'string', nullable: true, description: 'Percepção de esforço' },
                  feedback: {
                    type: 'string',
                    nullable: true,
                    description: 'Comentário / texto do feedback',
                  },
                },
              },
            },
          },
        },
        responses: {
          '201': { description: 'Criado (student null na resposta)' },
          '400': { description: 'Corpo inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas alunas' },
        },
      },
    },
    '/feedbacks/{id}': {
      get: {
        summary: 'Obter feedback por id',
        description:
          'Aluna se for dela; treinadora se a aluna for sua. Inclui array `responses` com respostas da treinadora.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': { description: 'Feedback com responses' },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Sem permissão' },
          '404': { description: 'Não encontrado' },
        },
      },
    },
    '/feedbacks/{feedbackId}/responses': {
      get: {
        summary: 'Listar respostas de um feedback',
        description: 'Aluna dona do feedback ou treinadora da aluna. Retorna `{ feedback_id, items }`.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'feedbackId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': { description: 'Lista de respostas' },
          '403': { description: 'Sem permissão' },
          '404': { description: 'Feedback não encontrado' },
        },
      },
      post: {
        summary: 'Responder feedback (treinadora)',
        description:
          'Somente treinadora, para feedback de aluna sua. Notifica a aluna (tipo `FEEDBACK_RESPONSE_CREATED`; `data.feedbackId`).',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'feedbackId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['response'],
                properties: {
                  response: { type: 'string', description: 'Texto da resposta' },
                },
              },
            },
          },
        },
        responses: {
          '201': {
            description: 'Resposta criada',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/FeedbackResponse' } },
            },
          },
          '403': { description: 'Somente treinadora ou feedback de outra aluna' },
          '404': { description: 'Feedback não encontrado' },
        },
      },
    },
    '/feedbacks/{feedbackId}/responses/{responseId}': {
      patch: {
        summary: 'Editar resposta (treinadora)',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'feedbackId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
          { name: 'responseId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['response'],
                properties: { response: { type: 'string' } },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Resposta atualizada' },
          '403': { description: 'Somente treinadora' },
          '404': { description: 'Resposta não encontrada' },
        },
      },
      delete: {
        summary: 'Excluir resposta (treinadora)',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'feedbackId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
          { name: 'responseId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '204': { description: 'Excluída' },
          '403': { description: 'Somente treinadora' },
          '404': { description: 'Resposta não encontrada' },
        },
      },
    },
    '/rankings/current/{plan}': {
      get: {
        tags: ['Rankings'],
        summary: 'Ranking do mês atual por plano',
        description:
          'Lista alunas do plano (`comum` ou `exclusive`) ranqueadas pelo mês corrente (fuso `America/Sao_Paulo`). Cada registro em `points` no mês vale **10 pontos**. Campo `leader` traz a líder atual (1º lugar com treinos no mês).',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'plan',
            in: 'path',
            required: true,
            schema: { type: 'string', enum: ['comum', 'exclusive'] },
          },
        ],
        responses: {
          '200': {
            description: 'Ranking mensal',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: [
                    'plan',
                    'month',
                    'year',
                    'month_start',
                    'month_end',
                    'points_per_training',
                    'leader',
                    'items',
                  ],
                  properties: {
                    plan: { type: 'string', enum: ['comum', 'exclusive'] },
                    month: { type: 'integer', minimum: 1, maximum: 12 },
                    year: { type: 'integer' },
                    month_start: { type: 'string', format: 'date' },
                    month_end: { type: 'string', format: 'date' },
                    points_per_training: { type: 'integer', example: 10 },
                    leader: { nullable: true, allOf: [{ $ref: '#/components/schemas/RankingEntry' }] },
                    items: { type: 'array', items: { $ref: '#/components/schemas/RankingEntry' } },
                  },
                },
              },
            },
          },
          '400': { description: 'Plano inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna nem treinadora' },
        },
      },
    },
    '/rankings/last-month/{plan}/champion': {
      get: {
        tags: ['Rankings'],
        summary: 'Campeã do mês passado',
        description:
          'Retorna a campeã do **mês anterior** (fuso `America/Sao_Paulo`) para o plano informado (`comum` ou `exclusive`). Somente leitura; **não envia notificações**. As notificações são disparadas automaticamente pelo scheduler interno **uma vez por dia às 06:00** (horário de Brasília); no **dia 1** do mês envia para os planos `comum` e `exclusive` (idempotente por tipo `RANKING_LAST_MONTH:{plan}:{ano}-{mês}`).',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'plan',
            in: 'path',
            required: true,
            schema: { type: 'string', enum: ['comum', 'exclusive'] },
          },
        ],
        responses: {
          '200': {
            description: 'Campeã do mês passado',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: [
                    'plan',
                    'month',
                    'year',
                    'month_start',
                    'month_end',
                    'points_per_training',
                    'champion',
                  ],
                  properties: {
                    plan: { type: 'string', enum: ['comum', 'exclusive'] },
                    month: { type: 'integer' },
                    year: { type: 'integer' },
                    month_start: { type: 'string', format: 'date' },
                    month_end: { type: 'string', format: 'date' },
                    points_per_training: { type: 'integer', example: 10 },
                    champion: { nullable: true, allOf: [{ $ref: '#/components/schemas/RankingEntry' }] },
                  },
                },
              },
            },
          },
          '400': { description: 'Plano inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna nem treinadora' },
          '404': { description: 'Nenhuma aluna pontuou no mês anterior' },
        },
      },
    },
    '/coupons': {
      get: {
        tags: ['Cupons'],
        summary: 'Listar cupons',
        description:
          'Paginação `page`, `pageSize` (máx. 100). **Aluna:** somente cupons com `status: true`. **Treinadora:** todos (ativos e inativos).',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          { name: 'pageSize', in: 'query', schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 } },
        ],
        responses: {
          '200': { description: 'Lista paginada de cupons' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna nem treinadora' },
        },
      },
      post: {
        tags: ['Cupons'],
        summary: 'Criar cupom',
        description:
          'Somente treinadora. Campo `photo`: URL (JSON) ou arquivo `multipart/form-data` → gravado no S3 em `coupons/{trainerId}/photo/...` e a URL pública retornada no registro. Campo `site` é link externo (não vai ao S3).\n\n' +
          '**Notificações:** ao criar, todas as alunas recebem inbox + push Expo (se houver token). Tipo `COUPON_CREATED`; `data.couponId` para navegação no app.',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  status: { type: 'boolean', nullable: true },
                  photo: { type: 'string', nullable: true },
                  site: { type: 'string', nullable: true },
                  code: { type: 'string', nullable: true },
                  site_name: { type: 'string', nullable: true },
                  percentage: { type: 'string', nullable: true, example: '10%' },
                  description: { type: 'string', nullable: true },
                },
              },
            },
            'multipart/form-data': {
              schema: {
                type: 'object',
                properties: {
                  status: { type: 'string' },
                  photo: { type: 'string', format: 'binary' },
                  site: { type: 'string' },
                  code: { type: 'string' },
                  site_name: { type: 'string' },
                  percentage: { type: 'string' },
                  description: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          '201': { description: 'Cupom criado', content: { 'application/json': { schema: { $ref: '#/components/schemas/Coupon' } } } },
          '400': { description: 'Corpo inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Somente treinadora' },
          '503': { description: 'Armazenamento S3 indisponível' },
        },
      },
    },
    '/coupons/{couponId}': {
      get: {
        tags: ['Cupons'],
        summary: 'Obter cupom',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'couponId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } }],
        responses: {
          '200': { description: 'Cupom', content: { 'application/json': { schema: { $ref: '#/components/schemas/Coupon' } } } },
          '404': { description: 'Cupom não encontrado ou inativo (aluna)' },
        },
      },
      patch: {
        tags: ['Cupons'],
        summary: 'Atualizar cupom',
        description:
          'Somente treinadora. PATCH parcial. Campo `photo`: URL ou multipart → S3 (`coupons/*`). Campo `site` é link externo.',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'couponId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  status: { type: 'boolean', nullable: true },
                  photo: { type: 'string', nullable: true },
                  site: { type: 'string', nullable: true },
                  code: { type: 'string', nullable: true },
                  site_name: { type: 'string', nullable: true },
                  percentage: { type: 'string', nullable: true, example: '10%' },
                  description: { type: 'string', nullable: true },
                },
              },
            },
            'multipart/form-data': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  status: { type: 'string' },
                  photo: { type: 'string', format: 'binary' },
                  site: { type: 'string' },
                  code: { type: 'string' },
                  site_name: { type: 'string' },
                  percentage: { type: 'string' },
                  description: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Cupom atualizado' },
          '400': { description: 'Corpo inválido' },
          '403': { description: 'Somente treinadora' },
          '404': { description: 'Cupom não encontrado' },
        },
      },
      delete: {
        tags: ['Cupons'],
        summary: 'Excluir cupom',
        description: 'Somente treinadora.',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'couponId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } }],
        responses: {
          '204': { description: 'Excluído' },
          '403': { description: 'Somente treinadora' },
          '404': { description: 'Cupom não encontrado' },
        },
      },
    },
    '/myshops': {
      get: {
        tags: ['Minha loja'],
        summary: 'Listar lojas da treinadora',
        description:
          'Paginação `page`, `pageSize` (máx. 100). **Aluna:** somente itens com `status: true`. **Treinadora:** todos.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          { name: 'pageSize', in: 'query', schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 } },
        ],
        responses: {
          '200': { description: 'Lista paginada de lojas' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna nem treinadora' },
        },
      },
      post: {
        tags: ['Minha loja'],
        summary: 'Criar loja',
        description:
          'Somente treinadora. Campo `photo`: URL (JSON) ou multipart → S3 em `myshop/{trainerId}/photo/...`. Campo `site` é link externo.',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  status: { type: 'boolean', nullable: true },
                  photo: { type: 'string', nullable: true },
                  site: { type: 'string', nullable: true },
                  code: { type: 'string', nullable: true },
                  site_name: { type: 'string', nullable: true },
                  percentage: { type: 'string', nullable: true, example: '10%' },
                  description: { type: 'string', nullable: true },
                },
              },
            },
            'multipart/form-data': {
              schema: {
                type: 'object',
                properties: {
                  status: { type: 'string' },
                  photo: { type: 'string', format: 'binary' },
                  site: { type: 'string' },
                  code: { type: 'string' },
                  site_name: { type: 'string' },
                  percentage: { type: 'string' },
                  description: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          '201': { description: 'Loja criada', content: { 'application/json': { schema: { $ref: '#/components/schemas/MyShop' } } } },
          '400': { description: 'Corpo inválido' },
          '403': { description: 'Somente treinadora' },
          '503': { description: 'Armazenamento S3 indisponível' },
        },
      },
    },
    '/myshops/{myShopId}': {
      get: {
        tags: ['Minha loja'],
        summary: 'Obter loja',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'myShopId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } }],
        responses: {
          '200': { description: 'Loja', content: { 'application/json': { schema: { $ref: '#/components/schemas/MyShop' } } } },
          '404': { description: 'Loja não encontrada ou inativa (aluna)' },
        },
      },
      patch: {
        tags: ['Minha loja'],
        summary: 'Atualizar loja',
        description: 'Somente treinadora. PATCH parcial. Campo `photo`: URL ou multipart → S3 (`myshop/*`).',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'myShopId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  status: { type: 'boolean', nullable: true },
                  photo: { type: 'string', nullable: true },
                  site: { type: 'string', nullable: true },
                  code: { type: 'string', nullable: true },
                  site_name: { type: 'string', nullable: true },
                  percentage: { type: 'string', nullable: true, example: '10%' },
                  description: { type: 'string', nullable: true },
                },
              },
            },
            'multipart/form-data': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  status: { type: 'string' },
                  photo: { type: 'string', format: 'binary' },
                  site: { type: 'string' },
                  code: { type: 'string' },
                  site_name: { type: 'string' },
                  percentage: { type: 'string' },
                  description: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Loja atualizada', content: { 'application/json': { schema: { $ref: '#/components/schemas/MyShop' } } } },
          '400': { description: 'Corpo inválido' },
          '403': { description: 'Somente treinadora' },
          '404': { description: 'Loja não encontrada' },
        },
      },
      delete: {
        tags: ['Minha loja'],
        summary: 'Excluir loja',
        description: 'Somente treinadora.',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'myShopId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } }],
        responses: {
          '204': { description: 'Excluído' },
          '403': { description: 'Somente treinadora' },
          '404': { description: 'Loja não encontrada' },
        },
      },
    },
    '/notices': {
      get: {
        tags: ['Avisos'],
        summary: 'Listar avisos',
        description:
          'Paginação `page`, `pageSize` (máx. 100). **Aluna e treinadora:** todos os avisos, sem filtro por plano.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          { name: 'pageSize', in: 'query', schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 } },
        ],
        responses: {
          '200': { description: 'Lista paginada de avisos' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna nem treinadora' },
        },
      },
      post: {
        tags: ['Avisos'],
        summary: 'Criar aviso',
        description:
          'Somente treinadora. `type_plan` define a audiência da **notificação** (não da listagem REST), com base no `type_plan` **atual** da aluna no momento do envio: `exclusive` → `exclusive` ou `consultoria-exclusiva`; `comum` → `comum` ou `plano-academia`; `ambos` → todas as alunas vinculadas à treinadora. Valores desconhecidos ou nulos não recebem notificação quando o aviso não é `ambos`.\n\n' +
          '**Notificações:** inbox + push Expo (se houver token). Mensagem: `Tens um aviso da Kátia: {message}`. Tipo `NOTICE_CREATED`; `data.noticeId` e `data.type_plan`.',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['message', 'type_plan'],
                properties: {
                  message: { type: 'string', example: 'Treino extra amanhã às 18h.' },
                  type_plan: {
                    type: 'string',
                    enum: ['exclusive', 'comum', 'ambos'],
                  },
                },
              },
            },
          },
        },
        responses: {
          '201': {
            description: 'Aviso criado',
            content: { 'application/json': { schema: { $ref: '#/components/schemas/Notice' } } },
          },
          '400': { description: 'Corpo inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Somente treinadora' },
        },
      },
    },
    '/notices/{noticeId}': {
      get: {
        tags: ['Avisos'],
        summary: 'Obter aviso',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'noticeId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': {
            description: 'Aviso',
            content: { 'application/json': { schema: { $ref: '#/components/schemas/Notice' } } },
          },
          '404': { description: 'Aviso não encontrado' },
        },
      },
      delete: {
        tags: ['Avisos'],
        summary: 'Excluir aviso',
        description: 'Somente treinadora.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'noticeId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '204': { description: 'Excluído' },
          '403': { description: 'Somente treinadora' },
          '404': { description: 'Aviso não encontrado' },
        },
      },
    },
    '/wellbeing': {
      get: {
        tags: ['Wellbeing'],
        summary: 'Listar wellbeing',
        description:
          'Paginação `page`, `pageSize`. **Aluna:** somente `status: true`. **Treinadora:** todos.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          { name: 'pageSize', in: 'query', schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 } },
        ],
        responses: {
          '200': { description: 'Lista paginada' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna nem treinadora' },
        },
      },
      post: {
        tags: ['Wellbeing'],
        summary: 'Criar wellbeing',
        description:
          'Somente treinadora. Campo `photo`: URL (JSON) ou multipart → S3 em `wellbeing/{trainerId}/photo/...`; a URL pública fica no registro.\n\n' +
          '**Notificações:** ao criar, todas as alunas recebem inbox + push Expo (se houver token). Tipo `WELLBEING_CREATED`; `data.wellbeingId` para navegação no app.',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  status: { type: 'boolean', nullable: true },
                  photo: { type: 'string', nullable: true },
                  tittle: { type: 'string', nullable: true },
                  tags: { type: 'string', nullable: true },
                  description: { type: 'string', nullable: true },
                },
              },
            },
            'multipart/form-data': {
              schema: {
                type: 'object',
                properties: {
                  status: { type: 'string' },
                  photo: { type: 'string', format: 'binary' },
                  tittle: { type: 'string' },
                  tags: { type: 'string' },
                  description: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          '201': { description: 'Wellbeing criado', content: { 'application/json': { schema: { $ref: '#/components/schemas/WellbeingItem' } } } },
          '403': { description: 'Somente treinadora' },
        },
      },
    },
    '/wellbeing/reorder': {
      post: {
        tags: ['Wellbeing'],
        summary: 'Reordenar wellbeing',
        description:
          'Somente treinadora. Troca a posição do item com o vizinho imediato na ordem global (`sort_order`). Novos registros entram no topo (menor `sort_order`).',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/WellbeingReorderBody' },
            },
          },
        },
        responses: {
          '204': { description: 'Ordem atualizada (ou já no limite da lista)' },
          '400': { description: 'Corpo inválido' },
          '403': { description: 'Somente treinadora' },
          '404': { description: 'Wellbeing não encontrado' },
        },
      },
    },
    '/wellbeing/{wellbeingId}': {
      get: {
        tags: ['Wellbeing'],
        summary: 'Obter wellbeing',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'wellbeingId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } }],
        responses: {
          '200': { description: 'Wellbeing', content: { 'application/json': { schema: { $ref: '#/components/schemas/WellbeingItem' } } } },
          '404': { description: 'Não encontrado ou inativo (aluna)' },
        },
      },
      patch: {
        tags: ['Wellbeing'],
        summary: 'Atualizar wellbeing',
        description: 'Somente treinadora. Campo `photo`: URL ou multipart → S3 (`wellbeing/*`).',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'wellbeingId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  status: { type: 'boolean', nullable: true },
                  photo: { type: 'string', nullable: true },
                  tittle: { type: 'string', nullable: true },
                  tags: { type: 'string', nullable: true },
                  description: { type: 'string', nullable: true },
                },
              },
            },
            'multipart/form-data': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  status: { type: 'string' },
                  photo: { type: 'string', format: 'binary' },
                  tittle: { type: 'string' },
                  tags: { type: 'string' },
                  description: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Wellbeing atualizado' },
          '400': { description: 'Corpo inválido' },
          '403': { description: 'Somente treinadora' },
          '404': { description: 'Não encontrado' },
        },
      },
      delete: {
        tags: ['Wellbeing'],
        summary: 'Excluir wellbeing',
        description: 'Somente treinadora. Retorna 400 se existirem wells vinculados.',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'wellbeingId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } }],
        responses: {
          '204': { description: 'Excluído' },
          '400': { description: 'Existem wells vinculados' },
          '403': { description: 'Somente treinadora' },
          '404': { description: 'Não encontrado' },
        },
      },
    },
    '/wells': {
      get: {
        tags: ['Wells'],
        summary: 'Listar wells',
        description:
          'Paginação `page`, `pageSize`. Filtro opcional `wellbeingId`. **Aluna:** somente wells ativos com wellbeing pai ativo. **Treinadora:** todos.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          { name: 'pageSize', in: 'query', schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 } },
          { name: 'wellbeingId', in: 'query', schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': { description: 'Lista paginada' },
          '400': { description: 'wellbeingId inválido' },
        },
      },
      post: {
        tags: ['Wells'],
        summary: 'Criar well',
        description:
          'Somente treinadora. Campo `wellbeing_id` obrigatório. Mídias são criadas via `POST /subject-wells`.',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['wellbeing_id'],
                properties: {
                  wellbeing_id: { type: 'integer', minimum: 1 },
                  status: { type: 'boolean', nullable: true },
                  tittle: { type: 'string', nullable: true },
                  description: { type: 'string', nullable: true },
                },
              },
            },
          },
        },
        responses: {
          '201': { description: 'Well criado', content: { 'application/json': { schema: { $ref: '#/components/schemas/Well' } } } },
          '404': { description: 'Wellbeing não encontrado' },
        },
      },
    },
    '/wells/{wellId}': {
      get: {
        tags: ['Wells'],
        summary: 'Obter well',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'wellId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } }],
        responses: {
          '200': { description: 'Well', content: { 'application/json': { schema: { $ref: '#/components/schemas/Well' } } } },
          '404': { description: 'Não encontrado ou inativo (aluna)' },
        },
      },
      patch: {
        tags: ['Wells'],
        summary: 'Atualizar well',
        description: 'Somente treinadora. Metadados do conteúdo; mídias via `PATCH /subject-wells/{subjectWellId}`.',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'wellId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  wellbeing_id: { type: 'integer', minimum: 1 },
                  status: { type: 'boolean', nullable: true },
                  tittle: { type: 'string', nullable: true },
                  description: { type: 'string', nullable: true },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Well atualizado' },
          '404': { description: 'Well ou wellbeing não encontrado' },
        },
      },
      delete: {
        tags: ['Wells'],
        summary: 'Excluir well',
        description: 'Somente treinadora.',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'wellId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } }],
        responses: {
          '204': { description: 'Excluído' },
          '404': { description: 'Well não encontrado' },
        },
      },
    },
    '/subject-wells': {
      get: {
        tags: ['SubjectWells'],
        summary: 'Listar mídias de wells',
        description: 'Paginação `page`, `pageSize`. Filtro opcional `wellId`.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          { name: 'pageSize', in: 'query', schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 } },
          { name: 'wellId', in: 'query', schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': { description: 'Lista paginada' },
          '400': { description: 'wellId inválido' },
        },
      },
      post: {
        tags: ['SubjectWells'],
        summary: 'Criar mídia do well',
        description:
          'Somente treinadora. Campos obrigatórios: `well_id`, `type` (`foto`, `video_link`, `video`, `pdf`), `midia` (URL ou arquivo multipart no campo homônimo → S3, exceto `video_link`).',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['well_id', 'type', 'midia'],
                properties: {
                  well_id: { type: 'integer', minimum: 1 },
                  type: { type: 'string', enum: ['foto', 'video_link', 'video', 'pdf'] },
                  midia: { type: 'string' },
                },
              },
            },
            'multipart/form-data': {
              schema: {
                type: 'object',
                required: ['well_id', 'type'],
                properties: {
                  well_id: { type: 'string' },
                  type: { type: 'string' },
                  midia: { type: 'string', format: 'binary' },
                },
              },
            },
          },
        },
        responses: {
          '201': {
            description: 'Mídia criada',
            content: { 'application/json': { schema: { $ref: '#/components/schemas/SubjectWell' } } },
          },
          '404': { description: 'Well não encontrado' },
        },
      },
    },
    '/subject-wells/{subjectWellId}': {
      get: {
        tags: ['SubjectWells'],
        summary: 'Obter mídia',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'subjectWellId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': {
            description: 'Mídia',
            content: { 'application/json': { schema: { $ref: '#/components/schemas/SubjectWell' } } },
          },
          '404': { description: 'Não encontrado' },
        },
      },
      patch: {
        tags: ['SubjectWells'],
        summary: 'Atualizar mídia',
        description: 'Somente treinadora. `midia` aceita URL ou arquivo multipart (S3).',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'subjectWellId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  well_id: { type: 'integer', minimum: 1 },
                  type: { type: 'string', enum: ['foto', 'video_link', 'video', 'pdf'] },
                  midia: { type: 'string' },
                },
              },
            },
            'multipart/form-data': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  well_id: { type: 'string' },
                  type: { type: 'string' },
                  midia: { type: 'string', format: 'binary' },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Mídia atualizada' },
          '404': { description: 'Não encontrado' },
        },
      },
      delete: {
        tags: ['SubjectWells'],
        summary: 'Excluir mídia',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'subjectWellId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '204': { description: 'Excluído' },
          '404': { description: 'Não encontrado' },
        },
      },
    },
    '/playlists': {
      get: {
        tags: ['Playlists'],
        summary: 'Listar playlists',
        description:
          'Paginação `page`, `pageSize`. **Aluna:** somente `status: true`. **Treinadora:** todos.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          { name: 'pageSize', in: 'query', schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 } },
        ],
        responses: {
          '200': { description: 'Lista paginada' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna nem treinadora' },
        },
      },
      post: {
        tags: ['Playlists'],
        summary: 'Criar playlist',
        description:
          'Somente treinadora. Campo `photo`: URL ou multipart → S3 em `playlists/{trainerId}/photo/...`. Campo `playlist_link` é URL externa da playlist.',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  status: { type: 'boolean', nullable: true },
                  photo: { type: 'string', nullable: true },
                  playlist_link: { type: 'string', nullable: true },
                  tittle: { type: 'string', nullable: true },
                  description: { type: 'string', nullable: true },
                },
              },
            },
            'multipart/form-data': {
              schema: {
                type: 'object',
                properties: {
                  status: { type: 'string' },
                  photo: { type: 'string', format: 'binary' },
                  playlist_link: { type: 'string' },
                  tittle: { type: 'string' },
                  description: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          '201': {
            description: 'Playlist criada',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Playlist' },
              },
            },
          },
          '403': { description: 'Somente treinadora' },
        },
      },
    },
    '/playlists/{playlistId}': {
      get: {
        tags: ['Playlists'],
        summary: 'Obter playlist',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'playlistId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': {
            description: 'Playlist',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Playlist' },
              },
            },
          },
          '404': { description: 'Não encontrado ou inativo (aluna)' },
        },
      },
      patch: {
        tags: ['Playlists'],
        summary: 'Atualizar playlist',
        description: 'Somente treinadora. Campo `photo`: URL ou multipart → S3 (`playlists/*`).',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'playlistId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  status: { type: 'boolean', nullable: true },
                  photo: { type: 'string', nullable: true },
                  playlist_link: { type: 'string', nullable: true },
                  tittle: { type: 'string', nullable: true },
                  description: { type: 'string', nullable: true },
                },
              },
            },
            'multipart/form-data': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  status: { type: 'string' },
                  photo: { type: 'string', format: 'binary' },
                  playlist_link: { type: 'string' },
                  tittle: { type: 'string' },
                  description: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Playlist atualizada',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Playlist' },
              },
            },
          },
          '404': { description: 'Playlist não encontrada' },
        },
      },
      delete: {
        tags: ['Playlists'],
        summary: 'Excluir playlist',
        description: 'Somente treinadora.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'playlistId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '204': { description: 'Excluído' },
          '404': { description: 'Playlist não encontrada' },
        },
      },
    },
    '/introductions': {
      get: {
        tags: ['Introduções'],
        summary: 'Listar introduções',
        description:
          'Paginação `page`, `pageSize`. Filtro opcional `programId`. **Aluna:** somente programas com `status: true`. **Treinadora:** todas.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          { name: 'pageSize', in: 'query', schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 } },
          { name: 'programId', in: 'query', schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': { description: 'Lista paginada' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna nem treinadora' },
        },
      },
      post: {
        tags: ['Introduções'],
        summary: 'Criar introdução',
        description: 'Somente treinadora.',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['program_id', 'title'],
                properties: {
                  program_id: { type: 'integer', minimum: 1 },
                  title: { type: 'string' },
                  description: { type: 'string', nullable: true },
                },
              },
            },
          },
        },
        responses: {
          '201': {
            description: 'Introdução criada',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Introduction' },
              },
            },
          },
          '404': { description: 'Programa não encontrado' },
        },
      },
    },
    '/introductions/{introductionId}': {
      get: {
        tags: ['Introduções'],
        summary: 'Obter introdução',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'introductionId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': {
            description: 'Introdução',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Introduction' },
              },
            },
          },
          '404': { description: 'Não encontrado ou programa inativo (aluna)' },
        },
      },
      patch: {
        tags: ['Introduções'],
        summary: 'Atualizar introdução',
        description: 'Somente treinadora.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'introductionId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  program_id: { type: 'integer', minimum: 1 },
                  title: { type: 'string' },
                  description: { type: 'string', nullable: true },
                },
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Introdução atualizada',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Introduction' },
              },
            },
          },
          '404': { description: 'Introdução ou programa não encontrado' },
        },
      },
      delete: {
        tags: ['Introduções'],
        summary: 'Excluir introdução',
        description: 'Somente treinadora. Conteúdos filhos são removidos em cascata.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'introductionId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '204': { description: 'Excluído' },
          '404': { description: 'Introdução não encontrada' },
        },
      },
    },
    '/contents': {
      get: {
        tags: ['Conteúdos de introdução'],
        summary: 'Listar conteúdos de introdução',
        description:
          'Paginação `page`, `pageSize`. Filtro opcional `introductionId`. **Aluna:** somente introduções de programas ativos. **Treinadora:** todos.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          { name: 'pageSize', in: 'query', schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 } },
          { name: 'introductionId', in: 'query', schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': { description: 'Lista paginada' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é aluna nem treinadora' },
        },
      },
      post: {
        tags: ['Conteúdos de introdução'],
        summary: 'Criar conteúdo de introdução',
        description:
          'Somente treinadora. Campo `type` identifica a mídia (ex.: `foto`, `pdf`, `video`, `audio`). Campo `link`: URL externa (JSON) ou arquivo multipart (JPEG/PNG/WebP/GIF/HEIC, PDF/DOC/DOCX/TXT, MP4/MOV/WebM/AVI, MP3/M4A/WAV/OGG/AAC) até 100 MB → S3 `introduction-contents/{trainerId}/link/...`.',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['introduction_id', 'link', 'type'],
                properties: {
                  introduction_id: { type: 'integer', minimum: 1 },
                  link: { type: 'string' },
                  type: { type: 'string' },
                },
              },
            },
            'multipart/form-data': {
              schema: {
                type: 'object',
                required: ['introduction_id', 'type'],
                properties: {
                  introduction_id: { type: 'string' },
                  type: { type: 'string' },
                  link: { type: 'string', format: 'binary' },
                },
              },
            },
          },
        },
        responses: {
          '201': {
            description: 'Conteúdo criado',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/IntroductionContent' },
              },
            },
          },
          '404': { description: 'Introdução não encontrada' },
        },
      },
    },
    '/contents/{contentId}': {
      get: {
        tags: ['Conteúdos de introdução'],
        summary: 'Obter conteúdo de introdução',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'contentId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': {
            description: 'Conteúdo',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/IntroductionContent' },
              },
            },
          },
          '404': { description: 'Não encontrado ou programa inativo (aluna)' },
        },
      },
      patch: {
        tags: ['Conteúdos de introdução'],
        summary: 'Atualizar conteúdo de introdução',
        description:
          'Somente treinadora. Novo arquivo em `link` (multipart) substitui a URL; ou envie `link` como string (URL).',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'contentId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  introduction_id: { type: 'integer', minimum: 1 },
                  link: { type: 'string' },
                  type: { type: 'string' },
                },
              },
            },
            'multipart/form-data': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  introduction_id: { type: 'string' },
                  type: { type: 'string' },
                  link: { type: 'string', format: 'binary' },
                },
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Conteúdo atualizado',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/IntroductionContent' },
              },
            },
          },
          '404': { description: 'Conteúdo ou introdução não encontrado' },
        },
      },
      delete: {
        tags: ['Conteúdos de introdução'],
        summary: 'Excluir conteúdo de introdução',
        description: 'Somente treinadora.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'contentId', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '204': { description: 'Excluído' },
          '404': { description: 'Conteúdo não encontrado' },
        },
      },
    },
    '/notifications': {
      get: {
        summary: 'Listar minhas notificações',
        description:
          'Aluna: notificações com `student_id` igual ao usuário autenticado, exceto tipos exclusivos da treinadora (`STUDENT_TRAINING_FEEDBACK_CREATED`, `STUDENT_POINT_CREATED`, `NEW_STUDENT_REGISTRATION`, `REVALUATION_COMPLETED`, `REVALUATION_PENDING_INSPECTIONS`, `SET_VALIDITY_REMINDER_7D`, `SET_VALIDITY_REMINDER_3D`, `SET_VALIDITY_REMINDER_TODAY`, `SET_VALIDITY_PAST`). Treinadora: notificações com `trainer_id` igual ao usuário autenticado e `student_id` nulo, ou tipos com contexto de aluna (`STUDENT_TRAINING_FEEDBACK_CREATED`, `STUDENT_POINT_CREATED`, `NEW_STUDENT_REGISTRATION`, `SET_VALIDITY_REMINDER_7D`, `SET_VALIDITY_REMINDER_3D`, `SET_VALIDITY_REMINDER_TODAY`, `SET_VALIDITY_PAST`); tipos exclusivos da aluna (`REVALUATION_STARTED`, `REVALUATION_COMPLETE_REMINDER`, `FEEDBACK_RESPONSE_CREATED`, `NOTICE_CREATED`, `SET_ASSIGNED_TO_STUDENT`, `COUPON_CREATED`, `WELLBEING_CREATED`, `PROGRAM_CREATED`) não aparecem na inbox da treinadora. Tipos compartilhados (`FEED_NEW_POST`, `FEED_NEW_COMMENT`, `FEED_NEW_LIKE`, `CONVERSATION_NEW_MESSAGE`, `RANKING_LAST_MONTH:{plan}:{ano}-{mês}`) usam linhas separadas por destinatário (`student_id` preenchido para aluna, nulo para treinadora). **Treinadora:** `SOCIAL_REPORT` quando uma aluna denuncia post/comentário/outra aluna no feed (`data` inclui `reportType`, `reporterStudentId`, `postId` ou `commentId` ou `targetStudentId` quando aplicável). Tipos comuns: `FEED_NEW_POST`, `FEED_NEW_COMMENT`, `FEED_NEW_LIKE`, `SOCIAL_REPORT`, `STUDENT_POINT_CREATED`, `STUDENT_TRAINING_FEEDBACK_CREATED`, `FEEDBACK_RESPONSE_CREATED`, `REVALUATION_STARTED`, `REVALUATION_COMPLETED`, `REVALUATION_PENDING_INSPECTIONS`, `NOTICE_CREATED`, `SET_ASSIGNED_TO_STUDENT`, `SET_VALIDITY_REMINDER_7D`, `SET_VALIDITY_REMINDER_3D`, `SET_VALIDITY_REMINDER_TODAY`, `SET_VALIDITY_PAST`, `COUPON_CREATED`, `WELLBEING_CREATED`, `PROGRAM_CREATED`, `CONVERSATION_NEW_MESSAGE`, `RANKING_LAST_MONTH:{plan}:{ano}-{mês}`. Campo `data`: feed usa `postId`; resposta a feedback usa `feedbackId`; reavaliação concluída usa `studentId` e `revaluationId`; validade de fase usa `studentId`, `setToStudentId`, `setsId`, `validity` e `milestone`; cupom usa `couponId`; wellbeing usa `wellbeingId`; conversa usa `studentId` e `messageId` (`title` = nome de quem enviou, `message` = texto da mensagem).',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          {
            name: 'pageSize',
            in: 'query',
            schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 },
          },
        ],
        responses: {
          '200': {
            description: 'items, total, page, pageSize',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    items: {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          id: { type: 'integer' },
                          student_id: { type: 'string', format: 'uuid', nullable: true },
                          trainer_id: { type: 'string', format: 'uuid', nullable: true },
                          title: { type: 'string' },
                          message: { type: 'string' },
                          read: { type: 'boolean' },
                          type: { type: 'string' },
                          data: {
                            type: 'object',
                            additionalProperties: true,
                            nullable: true,
                            description:
                              'Payload contextual. Feed: `postId`. Feedback respondido: `feedbackId`. Cupom: `couponId`. Wellbeing: `wellbeingId`.',
                          },
                          created_at: { type: 'string', format: 'date-time' },
                        },
                      },
                    },
                    total: { type: 'integer' },
                    page: { type: 'integer' },
                    pageSize: { type: 'integer' },
                  },
                },
              },
            },
          },
          '401': { description: 'Token ausente ou inválido' },
          '403': {
            description: 'Usuário não é aluna nem treinadora cadastrado no sistema',
          },
        },
      },
    },
    '/notifications/read-all': {
      patch: {
        summary: 'Marcar todas as notificações como lidas',
        description:
          'Marca como lidas todas as notificações não lidas visíveis na inbox do usuário autenticado (mesma regra de filtro do GET /notifications).',
        security: [{ bearerAuth: [] }],
        responses: {
          '200': {
            description: 'Quantidade atualizada',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: { updated: { type: 'integer' } },
                },
              },
            },
          },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Sem permissão' },
        },
      },
    },
    '/notifications/conversation/read': {
      patch: {
        summary: 'Marcar notificações de conversa como lidas',
        description:
          'Marca como lidas todas as notificações não lidas do tipo `CONVERSATION_NEW_MESSAGE` da inbox da aluna ou da treinadora autenticada.',
        security: [{ bearerAuth: [] }],
        responses: {
          '200': {
            description: 'Quantidade atualizada',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: { updated: { type: 'integer' } },
                },
              },
            },
          },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Sem permissão' },
        },
      },
    },
    '/notifications/{id}/read': {
      patch: {
        summary: 'Marcar uma notificação como lida',
        description:
          'Marca como lida se a notificação pertencer à inbox da aluna ou da treinadora autenticada. Retorna a notificação atualizada.',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': { description: 'Notificação atualizada (`read: true`)' },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Sem permissão' },
          '404': { description: 'Não encontrada ou não é sua inbox' },
        },
      },
    },
    '/notifications/{id}': {
      get: {
        summary: 'Obter uma notificação por id',
        description:
          'Só devolve se a notificação for da inbox da aluna ou da treinadora autenticada (mesmas regras da listagem).',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } },
        ],
        responses: {
          '200': { description: 'Registro' },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Sem permissão' },
          '404': { description: 'Não encontrado ou não é sua inbox' },
        },
      },
    },
    '/conversations/partner': {
      get: {
        summary: 'Obter parceiro da conversa',
        description:
          'Aluna recebe dados da treinadora vinculada. Treinadora deve enviar `studentId` e recebe dados da aluna.',
        tags: ['Conversas'],
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'studentId',
            in: 'query',
            schema: { type: 'string', format: 'uuid' },
            description: 'Obrigatório para treinadora; ignorado para aluna',
          },
        ],
        responses: {
          '200': {
            description: 'Parceiro da conversa',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    id: { type: 'string', format: 'uuid' },
                    full_name: { type: 'string' },
                    photo_perfil: { type: 'string', nullable: true },
                    role: { type: 'string', enum: ['trainer', 'student'] },
                  },
                },
              },
            },
          },
          '400': { description: 'Treinadora sem studentId' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Sem permissão nesta conversa' },
          '404': { description: 'Parceiro não encontrado' },
        },
      },
    },
    '/conversations/messages': {
      get: {
        summary: 'Listar mensagens da conversa (histórico)',
        description:
          'Aluna lista só a própria conversa. Treinadora **deve** enviar `studentId` (uuid da aluna). Ordenação descendente (`created_at`, `id`). Cada mensagem aparece uma linha com `sender_role` e `body` (`trainer_message` ou `student_message` na BD). Mensagens ao vivo continuam sendo recebidas via WebSocket `/ws/conversations` (tag Conversas).',
        tags: ['Conversas'],
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'studentId',
            in: 'query',
            schema: { type: 'string', format: 'uuid' },
            description: 'Obrigatório para treinadora; ignorado para aluna',
          },
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          {
            name: 'pageSize',
            in: 'query',
            schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 },
          },
        ],
        responses: {
          '200': {
            description: 'items, total, page, pageSize',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    items: {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          id: { type: 'integer' },
                          student_id: { type: 'string', format: 'uuid' },
                          sender_role: { type: 'string', enum: ['trainer', 'student'] },
                          body: { type: 'string' },
                          created_at: { type: 'string', format: 'date-time' },
                        },
                      },
                    },
                    total: { type: 'integer' },
                    page: { type: 'integer' },
                    pageSize: { type: 'integer' },
                  },
                },
              },
            },
          },
          '400': { description: 'Treinadora sem studentId' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Sem permissão nesta conversa' },
        },
      },
    },
    '/conversations/broadcast': {
      post: {
        summary: 'Enviar mensagem para várias alunas',
        description:
          'Somente treinadora. Replica o mesmo texto em cada conversa individual (`audience`: `all` todas as alunas, `active` só com `validation=sim`, `selected` lista em `student_ids`). Para cada aluna: grava mensagem, notificação in-app, WebSocket (`conversation:message`) e push Expo (`CONVERSATION_NEW_MESSAGE`).',
        tags: ['Conversas'],
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['text', 'audience'],
                properties: {
                  text: { type: 'string', minLength: 1 },
                  audience: { type: 'string', enum: ['all', 'active', 'selected'] },
                  student_ids: {
                    type: 'array',
                    items: { type: 'string', format: 'uuid' },
                  },
                },
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Mensagens enviadas',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['sent_count'],
                  properties: {
                    sent_count: { type: 'integer', minimum: 0 },
                  },
                },
              },
            },
          },
          '400': { description: 'Corpo inválido ou nenhuma aluna' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Apenas treinadoras ou aluna fora da base' },
        },
      },
    },
    '/trainer/students': {
      get: {
        summary: 'Listar alunas do treinador',
        description:
          'Lista alunas vinculadas ao treinador autenticado, ordenadas por nome (`full_name` ASC). Paginação via `page` e `pageSize` (máx. 100). Filtros opcionais: `validation` (`sim` ou `nao`) e `plan` (`exclusive` ou `comum`).',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'page',
            in: 'query',
            schema: { type: 'integer', minimum: 1, default: 1 },
            description: 'Página (1-based)',
          },
          {
            name: 'pageSize',
            in: 'query',
            schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 },
            description: 'Itens por página',
          },
          {
            name: 'validation',
            in: 'query',
            schema: { type: 'string', enum: ['sim', 'nao'] },
            description: 'Filtra por status de validação (`sim` ou `nao`)',
          },
          {
            name: 'plan',
            in: 'query',
            schema: { type: 'string', enum: ['exclusive', 'comum'] },
            description:
              'Filtra por tipo de plano (`exclusive` = consultoria exclusiva; `comum` = plataforma)',
          },
        ],
        responses: {
          '200': {
            description: 'Lista paginada',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    items: { type: 'array', items: { type: 'object' } },
                    total: { type: 'integer' },
                    page: { type: 'integer' },
                    pageSize: { type: 'integer' },
                  },
                },
              },
            },
          },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é treinador' },
        },
      },
    },
    '/trainer/students/validation': {
      get: {
        summary: 'Resumo de validação das alunas',
        description:
          'Conta quantas alunas vinculadas ao treinador têm `validation` igual a `sim` ou `nao` (comparação case-insensitive, sem acento), além do total por plano (`exclusive` e `comum`). Alunas com `validation` nulo ou outro valor não entram nas contagens `sim`/`nao`.',
        security: [{ bearerAuth: [] }],
        responses: {
          '200': {
            description: 'Totais por status de validação e plano',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['sim', 'nao', 'exclusive', 'comum'],
                  properties: {
                    sim: { type: 'integer', minimum: 0 },
                    nao: { type: 'integer', minimum: 0 },
                    exclusive: { type: 'integer', minimum: 0 },
                    comum: { type: 'integer', minimum: 0 },
                  },
                },
              },
            },
          },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é treinador' },
        },
      },
    },
    '/trainer/students/search': {
      get: {
        summary: 'Pesquisar alunas (nome, e-mail ou validação)',
        description:
          'Busca por substring com `unaccent` + case-insensitive (ex.: "maria" encontra María, MARIA) quando `field` e `q` são informados. Use apenas `validation=sim` ou `validation=nao`, apenas `plan=exclusive` ou `plan=comum`, ou combine filtros para listar alunas (mesmo formato paginado da listagem). Os parâmetros podem ser combinados com a busca por nome ou e-mail.',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'field',
            in: 'query',
            schema: { type: 'string', enum: ['name', 'email'] },
            description: 'Campo da busca (obrigatório com `q` se `validation` não for informado)',
          },
          {
            name: 'q',
            in: 'query',
            schema: { type: 'string' },
            description: 'Termo de busca (obrigatório com `field` se `validation` não for informado)',
          },
          {
            name: 'validation',
            in: 'query',
            schema: { type: 'string', enum: ['sim', 'nao'] },
            description: 'Filtra por status de validação (`sim` ou `nao`)',
          },
          {
            name: 'plan',
            in: 'query',
            schema: { type: 'string', enum: ['exclusive', 'comum'] },
            description:
              'Filtra por tipo de plano (`exclusive` = consultoria exclusiva; `comum` = plataforma)',
          },
          {
            name: 'page',
            in: 'query',
            schema: { type: 'integer', minimum: 1, default: 1 },
          },
          {
            name: 'pageSize',
            in: 'query',
            schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 },
          },
        ],
        responses: {
          '200': {
            description: 'Resultados paginados (mesmo formato da listagem)',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    items: { type: 'array', items: { type: 'object' } },
                    total: { type: 'integer' },
                    page: { type: 'integer' },
                    pageSize: { type: 'integer' },
                  },
                },
              },
            },
          },
          '400': { description: 'Parâmetros de busca inválidos' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é treinador' },
        },
      },
    },
    '/trainer/anamneses': {
      get: {
        summary: 'Listar anamneses das alunas do treinador',
        description:
          'Uma entrada por aluna (`items`): a última linha em `anamneses` de cada aluna vinculada ao treinador autenticado. Alunas sem anamnese não aparecem na lista.',
        security: [{ bearerAuth: [] }],
        responses: {
          '200': {
            description: 'Lista em `items`',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    items: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/Anamnesis' },
                    },
                  },
                },
              },
            },
          },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é treinador' },
        },
      },
    },
    '/trainer/students/{studentId}/anamnesis/history': {
      get: {
        summary: 'Histórico paginado de anamneses da aluna',
        description:
          'Lista registros de anamnese (`anamneses`) da aluna em ordem cronológica, desde que ela pertença ao treinador autenticado.',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'studentId',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          {
            name: 'pageSize',
            in: 'query',
            schema: { type: 'integer', minimum: 1, maximum: 100, default: 20 },
          },
        ],
        responses: {
          '200': {
            description: 'Lista paginada de anamneses',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    items: { type: 'array', items: { $ref: '#/components/schemas/Anamnesis' } },
                    total: { type: 'integer' },
                    page: { type: 'integer' },
                    pageSize: { type: 'integer' },
                  },
                },
              },
            },
          },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é treinador' },
          '404': { description: 'Aluna não encontrada' },
        },
      },
    },
    '/trainer/students/{studentId}/training/week': {
      get: {
        summary: 'Treinos da semana da aluna',
        description:
          'Retorna a agenda semanal de treinos da aluna, desde que ela pertença ao treinador autenticado.',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'studentId',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        responses: {
          '200': { description: 'Agenda semanal de treinos' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é treinador' },
          '404': { description: 'Aluna não encontrada' },
        },
      },
    },
    '/trainer/students/{studentId}/training/calendar': {
      get: {
        summary: 'Calendário mensal de treinos da aluna',
        description:
          'Retorna o calendário mensal de pontos/treinos da aluna, desde que ela pertença ao treinador autenticado.',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'studentId',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
          { name: 'month', in: 'query', required: true, schema: { type: 'integer', minimum: 1, maximum: 12 } },
          { name: 'year', in: 'query', required: true, schema: { type: 'integer', minimum: 2000 } },
        ],
        responses: {
          '200': { description: 'Calendário mensal de treinos' },
          '400': { description: 'Parâmetros inválidos' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é treinador' },
          '404': { description: 'Aluna não encontrada' },
        },
      },
    },
    '/trainer/students/{studentId}/copy-training-phases': {
      post: {
        summary: 'Copiar fases de treino de outra aluna',
        description:
          'Copia vínculos aluna↔set e orientações (reps/exercise) da aluna origem para a aluna destino. Envia uma notificação à aluna destino.',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'studentId',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
            description: 'Aluna destino',
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['sourceStudentId'],
                properties: {
                  sourceStudentId: { type: 'string', format: 'uuid' },
                },
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Fases copiadas',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    copied: { type: 'integer' },
                    skipped: { type: 'integer' },
                    repsCopied: { type: 'integer' },
                    total: { type: 'integer' },
                  },
                },
              },
            },
          },
          '400': { description: 'Parâmetros inválidos ou nenhuma fase copiada' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é treinador ou aluna não pertence a você' },
          '404': { description: 'Aluna não encontrada' },
        },
      },
    },
    '/trainer/students/{studentId}/anamnesis': {
      get: {
        summary: 'Obter anamnese de uma aluna',
        description:
          'Retorna a última anamnese da aluna, desde que ela pertença ao treinador autenticado.',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'studentId',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        responses: {
          '200': {
            description: 'Anamnese encontrada',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Anamnesis' },
              },
            },
          },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é treinador' },
          '404': { description: 'Aluna não encontrada ou anamnese inexistente' },
        },
      },
      delete: {
        summary: 'Excluir anamnese(s) da aluna',
        description:
          'Remove todos os registros de anamnese (`anamneses`) da aluna, desde que ela pertença ao treinador autenticado.',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'studentId',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        responses: {
          '204': { description: 'Excluído (sem corpo)' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é treinador' },
          '404': { description: 'Aluna não encontrada ou anamnese inexistente' },
        },
      },
    },
    '/trainer/students/revaluation/start': {
      post: {
        summary: 'Iniciar reavaliação das alunas',
        description:
          'Define `in_revalution: true` para alunas do treinador com `type_plan` exclusivo (`exclusive` ou `consultoria-exclusiva`) e `validation: sim`. Sem `student_ids`, aplica a todas elegíveis; com UUIDs, apenas às informadas. Envia notificação push/in-app: "Você está em reavaliçaão, responda o questionário!".',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: false,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  student_ids: {
                    type: 'array',
                    items: { type: 'string', format: 'uuid' },
                    description: 'Opcional; se omitido ou vazio, todas as alunas elegíveis',
                  },
                },
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Quantidade de alunas atualizadas e notificadas',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['updated', 'notified'],
                  properties: {
                    updated: { type: 'integer', minimum: 0 },
                    notified: { type: 'integer', minimum: 0 },
                  },
                },
              },
            },
          },
          '400': { description: 'Corpo inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é treinador' },
        },
      },
    },
    '/trainer/revaluations/pending-inspections': {
      get: {
        summary: 'Listar vistorias pendentes de reavaliação',
        description:
          'Retorna reavaliações concluídas pelas alunas com `trainer_view = false`, aguardando vistoria da treinadora.',
        security: [{ bearerAuth: [] }],
        responses: {
          '200': {
            description: 'Lista de vistorias pendentes',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['items'],
                  properties: {
                    items: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/RevaluationPendingInspection' },
                    },
                  },
                },
              },
            },
          },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é treinador' },
        },
      },
    },
    '/trainer/feedbacks/unresponded-summary': {
      get: {
        summary: 'Resumo de feedbacks não respondidos',
        description:
          'Retorna a quantidade total de feedbacks sem resposta e a lista de alunas com pendências.',
        security: [{ bearerAuth: [] }],
        responses: {
          '200': {
            description: 'Resumo de feedbacks pendentes',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/TrainerUnrespondedFeedbacksSummary' },
              },
            },
          },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é treinador' },
        },
      },
    },
    '/trainer/sets/past-validity-students': {
      get: {
        summary: 'Listar alunas com fases vencidas',
        description:
          'Retorna alunas da treinadora com vínculos ativos (`status = true`) cuja validade já passou (timezone America/Sao_Paulo).',
        security: [{ bearerAuth: [] }],
        responses: {
          '200': {
            description: 'Resumo de fases vencidas',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/TrainerPastValidityStudentsSummary' },
              },
            },
          },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é treinador' },
        },
      },
    },
    '/trainer/students/{studentId}/revaluations/compare': {
      get: {
        summary: 'Comparar duas reavaliações da aluna',
        description:
          'Compara duas reavaliações da mesma aluna (`first` = mais antiga, `second` = mais recente por `created_at`). Query obrigatória: `firstId` e `secondId` (inteiros distintos).',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'studentId',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
          {
            name: 'firstId',
            in: 'query',
            required: true,
            schema: { type: 'integer', minimum: 1 },
          },
          {
            name: 'secondId',
            in: 'query',
            required: true,
            schema: { type: 'integer', minimum: 1 },
          },
        ],
        responses: {
          '200': {
            description: 'Par de reavaliações ordenadas por data',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['student_id', 'first', 'second'],
                  properties: {
                    student_id: { type: 'string', format: 'uuid' },
                    first: { $ref: '#/components/schemas/Revaluation' },
                    second: { $ref: '#/components/schemas/Revaluation' },
                  },
                },
              },
            },
          },
          '400': { description: 'Parâmetros inválidos' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é treinador' },
          '404': { description: 'Aluna ou reavaliação não encontrada' },
        },
      },
    },
    '/trainer/students/{studentId}/revaluations/{revaluationId}': {
      get: {
        summary: 'Obter uma reavaliação da aluna',
        description:
          'Retorna a reavaliação e marca `trainer_view` como `true` quando a treinadora abre o detalhe.',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'studentId',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
          {
            name: 'revaluationId',
            in: 'path',
            required: true,
            schema: { type: 'integer', minimum: 1 },
          },
        ],
        responses: {
          '200': {
            description: 'Reavaliação encontrada',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Revaluation' },
              },
            },
          },
          '400': { description: 'ID inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é treinador' },
          '404': { description: 'Aluna ou reavaliação não encontrada' },
        },
      },
    },
    '/trainer/students/{studentId}/revaluations': {
      get: {
        summary: 'Listar reavaliações da aluna',
        description:
          'Lista `revaluations` da aluna (mais recentes primeiro), desde que ela esteja vinculada ao treinador autenticado.',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'studentId',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        responses: {
          '200': {
            description: 'Lista em `items`',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    items: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/Revaluation' },
                    },
                  },
                },
              },
            },
          },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é treinador' },
          '404': { description: 'Aluna não encontrada' },
        },
      },
    },
    '/trainer/students/{studentId}/evolutions': {
      get: {
        summary: 'Listar evoluções da aluna',
        description:
          'Lista `evolutions` da aluna, desde que ela esteja vinculada ao treinador autenticado.',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'studentId',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        responses: {
          '200': {
            description: 'Lista em `items`',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    items: { type: 'array', items: { type: 'object' } },
                  },
                },
              },
            },
          },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é treinador' },
          '404': { description: 'Aluna não encontrada' },
        },
      },
    },
    '/trainer/students/{studentId}/physicals': {
      get: {
        summary: 'Listar registros físicos da aluna',
        description:
          'Lista os registros da tabela `physicals` da aluna, desde que ela pertença ao treinador autenticado.',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'studentId',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        responses: {
          '200': {
            description: 'Lista em `items`',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    items: { type: 'array', items: { type: 'object' } },
                  },
                },
              },
            },
          },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é treinador' },
          '404': { description: 'Aluna não encontrada' },
        },
      },
    },
    '/trainer/students/{studentId}': {
      get: {
        summary: 'Obter uma aluna',
        description: 'Retorna a aluna se ela pertencer ao treinador autenticado.',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'studentId',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        responses: {
          '200': { description: 'Dados da aluna (sem refresh_token nem expo_push_token)' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é treinador' },
          '404': { description: 'Aluna não encontrada' },
        },
      },
      patch: {
        summary: 'Atualizar dados da aluna',
        description:
          'Mesmos campos opcionais do PATCH /auth/me para aluna (`name`, `photo_perfil`, `phone`, `email`, `expo_push_token`, `birth`, `cpf`, `type_plan`, `height`, `weight`, `validation`, `in_revalution`, `check_winner`), mais `validation_plan` (YYYY-MM-DD ou null). Ao informar `validation_plan`, o servidor ajusta `validation` para `sim` se a data for hoje ou futura (Brasília) e `nao` caso contrário.',
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'studentId',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                minProperties: 1,
                properties: {
                  name: { type: 'string' },
                  phone: { type: 'string', nullable: true },
                  email: { type: 'string', format: 'email' },
                  expo_push_token: {
                    type: 'string',
                    nullable: true,
                    description:
                      'Token Expo Push; null remove. Mesma regra de exclusividade por dispositivo do PATCH /auth/me.',
                  },
                  birth: { type: 'string', nullable: true },
                  cpf: { type: 'string', nullable: true },
                  type_plan: { type: 'string', nullable: true },
                  height: { type: 'number', nullable: true },
                  weight: { type: 'number', nullable: true },
                  validation: { type: 'string', nullable: true },
                  validation_plan: {
                    type: 'string',
                    nullable: true,
                    description: 'Data limite do plano (YYYY-MM-DD)',
                  },
                  in_revalution: { type: 'boolean' },
                  check_winner: { type: 'boolean', nullable: true },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Aluna atualizada' },
          '400': { description: 'Corpo inválido' },
          '401': { description: 'Token ausente ou inválido' },
          '403': { description: 'Usuário não é treinador' },
          '404': { description: 'Aluna não encontrada' },
          '409': { description: 'Conflito no banco' },
        },
      },
    },
    '/auth/forgot-password': {
      post: {
        summary: 'Esqueci a senha',
        description: 'Solicita o envio de um código por e-mail para redefinir a senha.',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['email'],
                properties: {
                  email: { type: 'string', format: 'email' },
                },
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Se o e-mail existir, você receberá um código para redefinir a senha.',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    message: { type: 'string' },
                  },
                },
              },
            },
          },
          '400': { description: 'E-mail é obrigatório' },
        },
      },
    },
    '/auth/reset-password': {
      post: {
        summary: 'Redefinir senha',
        description: 'Altera a senha usando o código recebido por e-mail.',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['email', 'code', 'newPassword'],
                properties: {
                  email: { type: 'string', format: 'email' },
                  code: { type: 'string', description: 'Código recebido por e-mail' },
                  newPassword: { type: 'string', description: 'Nova senha' },
                },
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Senha alterada com sucesso.',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    message: { type: 'string' },
                  },
                },
              },
            },
          },
          '400': { description: 'Código inválido, expirado ou senha fora do padrão' },
        },
      },
    },
    '/auth/change-password': {
      post: {
        summary: 'Alterar senha autenticada',
        description:
          'Altera a senha da usuária autenticada via Cognito `ChangePassword`, usando o access token JWT no header Authorization.',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['currentPassword', 'newPassword'],
                properties: {
                  currentPassword: { type: 'string' },
                  newPassword: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Senha alterada com sucesso.',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: { message: { type: 'string' } },
                },
              },
            },
          },
          '400': { description: 'Senha atual incorreta ou nova senha inválida' },
          '401': { description: 'Token ausente ou inválido' },
        },
      },
    },
    '/auth/resend-forgot-password': {
      post: {
        summary: 'Reenviar código de recuperação de senha',
        description:
          'Chama novamente o fluxo de esqueci a senha no Cognito (ForgotPassword) para enviar um novo código ao e-mail.',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['email'],
                properties: {
                  email: { type: 'string', format: 'email' },
                },
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Processado (mensagem genérica se o e-mail existir).',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    message: { type: 'string' },
                  },
                },
              },
            },
          },
          '400': { description: 'E-mail ausente ou inválido' },
          '429': { description: 'Limite de tentativas excedido' },
        },
      },
    },
    '/auth/resend-confirmation': {
      post: {
        summary: 'Reenviar código de confirmação de cadastro',
        description:
          'Reenvia o código de verificação para confirmar o e-mail após o registro (ResendConfirmationCode no Cognito).',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['email'],
                properties: {
                  email: { type: 'string', format: 'email' },
                },
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Processado (mensagem genérica se aplicável).',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    message: { type: 'string' },
                  },
                },
              },
            },
          },
          '400': { description: 'E-mail ausente ou usuário já confirmado / inválido' },
          '429': { description: 'Limite de tentativas excedido' },
        },
      },
    },
  },
};

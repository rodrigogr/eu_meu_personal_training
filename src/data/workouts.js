export const workoutsData = {
  A: {
    id: 'A',
    title: 'Treino A',
    subtitle: 'Peito + Ombros (ant. e lat.)',
    emoji: '🔥',
    color: 'bg-red-500',
    warmup: [
      {
        id: 'warmup_1',
        description: 'Esteira/bike: 5–7 min',
        duration: '5-7 min'
      },
      {
        id: 'warmup_2',
        description: 'Mobilidade ombros (rot. frente/trás)',
        duration: '30s cada'
      },
      {
        id: 'warmup_3',
        description: 'Rotação externa elástico',
        duration: '30s'
      },
      {
        id: 'warmup_4',
        description: 'Abrir/fechar braços (dinâmico)',
        duration: '30s'
      }
    ],
    exercises: [
      {
        id: 'ex_a_01',
        name: 'Supino reto (barra/máquina)',
        sets: '4x 6–8',
        rest: '90s',
        notes: '',
        category: 'peito',
        videoUrl: '/src/assets/videos/WhatsAppVideo2025-09-17at19.28.54.mp4'
      },
      {
        id: 'ex_a_02',
        name: 'Supino inclinado (halteres/barra)',
        sets: '3x 8–10',
        rest: '90s',
        notes: '',
        category: 'peito',
        videoUrl: '/src/assets/videos/WhatsAppVideo2025-09-17at19.35.17.mp4'
      },
      {
        id: 'ex_a_03',
        name: 'Crucifixo (peck-deck/halteres)',
        sets: '3x 12–15',
        rest: '60s',
        notes: '',
        category: 'peito',
        videoUrl: '/src/assets/videos/WhatsAppVideo2025-09-17at19.41.00.mp4'
      },
      {
        id: 'ex_a_04',
        name: 'Desenvolvimento ombros (barra/halter/Arnold)',
        sets: '3x 6–8',
        rest: '90s',
        notes: '',
        category: 'ombros',
        videoUrl: '/src/assets/videos/WhatsAppVideo2025-09-17at19.43.48.mp4'
      },
      {
        id: 'ex_a_05',
        name: 'Elevação lateral (halteres/cabo)',
        sets: '4x 12–15',
        rest: '60s',
        notes: 'Última série pode ser drop-set',
        category: 'ombros',
        videoUrl: '/src/assets/videos/WhatsAppVideo2025-09-17at19.45.53.mp4'
      }
    ],
    cooldown: {
      description: 'Alongamento: peitoral + ombros',
      duration: '5-10 min'
    }
  },
  B: {
    id: 'B',
    title: 'Treino B',
    subtitle: 'Pernas + Glúteo',
    emoji: '🔥',
    color: 'bg-blue-500',
    warmup: [
      {
        id: 'warmup_b_1',
        description: 'Bike: 5–7 min',
        duration: '5-7 min'
      },
      {
        id: 'warmup_b_2',
        description: 'Mobilidade quadril (afundo dinâmico)',
        duration: '30s por lado'
      },
      {
        id: 'warmup_b_3',
        description: 'Elevação joelho + calcanhar no glúteo',
        duration: '30s'
      },
      {
        id: 'warmup_b_4',
        description: 'Agachamento peso corporal',
        duration: '1 min'
      }
    ],
    exercises: [
      {
        id: 'ex_b_01',
        name: 'Agachamento smith ou hack squat',
        sets: '4x 6–8',
        rest: '2min',
        notes: '',
        category: 'pernas',
        videoUrl: '/src/assets/videos/treino-b-agachamento.mp4'
      },
      {
        id: 'ex_b_02',
        name: 'Leg press 45°',
        sets: '3x 8–10',
        rest: '2min',
        notes: '',
        category: 'pernas',
        videoUrl: '/src/assets/videos/treino-b-leg-press.mp4'
      },
      {
        id: 'ex_b_03',
        name: 'Cadeira extensora',
        sets: '3x 12–15',
        rest: '90s',
        notes: '',
        category: 'pernas',
        videoUrl: '/src/assets/videos/treino-b-cadeira-extensora.mp4'
      },
      {
        id: 'ex_b_04',
        name: 'Levantamento terra romeno (RDL)',
        sets: '3x 8–10',
        rest: '2min',
        notes: '',
        category: 'pernas',
        videoUrl: '/src/assets/videos/treino-b-rdl.mp4'
      },
      {
        id: 'ex_b_05',
        name: 'Mesa flexora (variações)',
        sets: '3x 10–12',
        rest: '90s',
        notes: '',
        category: 'pernas',
        videoUrl: '/src/assets/videos/treino-b-mesa-flexora.mp4'
      },
      {
        id: 'ex_b_06',
        name: 'Glúteo 4 apoios/cabo',
        sets: '3x 12–15',
        rest: '60s',
        notes: '',
        category: 'gluteo',
        videoUrl: '/src/assets/videos/treino-b-gluteo-4apoios.mp4'
      },
      {
        id: 'ex_b_07',
        name: 'Elevação pélvica (hip thrust)',
        sets: '3x 10–12',
        rest: '90s',
        notes: '',
        category: 'gluteo',
        videoUrl: '/src/assets/videos/treino-b-hip-thrust.mp4'
      }
    ],
    cooldown: {
      description: 'Alongamento: quadríceps, posterior e glúteos',
      duration: '5-10 min'
    }
  },
  C: {
    id: 'C',
    title: 'Treino C',
    subtitle: 'Costas + Ombro post. + Lombar + Abs',
    emoji: '⚡',
    color: 'bg-green-500',
    warmup: [
      {
        id: 'warmup_c_1',
        description: 'Corda/bike: 5–7 min',
        duration: '5-7 min'
      },
      {
        id: 'warmup_c_2',
        description: 'Mobilidade coluna (gato/camelo)',
        duration: '30s'
      },
      {
        id: 'warmup_c_3',
        description: 'Rotações de tronco',
        duration: '30s'
      },
      {
        id: 'warmup_c_4',
        description: 'Puxada elástico leve',
        duration: '30s'
      }
    ],
    exercises: [
      {
        id: 'ex_c_01',
        name: 'Puxada frente (barra fixa/elástico ou máquina)',
        sets: '4x 6–8',
        rest: '2min',
        notes: '',
        category: 'costas',
        videoUrl: '/src/assets/videos/treino-c-puxada-frente.mp4'
      },
      {
        id: 'ex_c_02',
        name: 'Remada curvada (barra) ou T-bar',
        sets: '3x 6–8',
        rest: '2min',
        notes: '',
        category: 'costas',
        videoUrl: '/src/assets/videos/treino-c-remada-curvada.mp4'
      },
      {
        id: 'ex_c_03',
        name: 'Remada no cabo sentado (pulley)',
        sets: '3x 8–10',
        rest: '90s',
        notes: '',
        category: 'costas',
        videoUrl: '/src/assets/videos/treino-c-remada-cabo.mp4'
      },
      {
        id: 'ex_c_04',
        name: 'Pull-over (halter no banco ou cabo)',
        sets: '3x 12–15',
        rest: '60s',
        notes: '',
        category: 'costas',
        videoUrl: '/src/assets/videos/treino-c-pullover.mp4'
      },
      {
        id: 'ex_c_05',
        name: 'Face pull ou peck-deck inverso',
        sets: '3–4x 12–15',
        rest: '60s',
        notes: '',
        category: 'ombros',
        videoUrl: '/src/assets/videos/treino-c-face-pull.mp4'
      },
      {
        id: 'ex_c_06',
        name: 'Lombar banco romano ou superman',
        sets: '3x 12–15',
        rest: '60s',
        notes: '',
        category: 'lombar',
        videoUrl: '/src/assets/videos/treino-c-lombar.mp4'
      },
      {
        id: 'ex_c_07',
        name: 'Abdominais (prancha ou infra banco)',
        sets: '3–4 séries',
        rest: '60s',
        notes: '',
        category: 'abdomen',
        videoUrl: '/src/assets/videos/treino-c-abdominais.mp4'
      }
    ],
    cooldown: {
      description: 'Alongamento: dorsal, lombar e abdômen',
      duration: '5-10 min'
    }
  },
  D: {
    id: 'D',
    title: 'Treino D',
    subtitle: 'Bíceps + Tríceps + Glúteo',
    emoji: '🎯',
    color: 'bg-purple-500',
    warmup: [
      {
        id: 'warmup_d_1',
        description: 'Elíptico: 5–7 min',
        duration: '5-7 min'
      },
      {
        id: 'warmup_d_2',
        description: 'Rotação de ombro/braço',
        duration: '30s'
      },
      {
        id: 'warmup_d_3',
        description: 'Extensão de tríceps elástico',
        duration: '30s'
      },
      {
        id: 'warmup_d_4',
        description: 'Ponte de glúteo no chão',
        duration: '30s'
      }
    ],
    exercises: [
      {
        id: 'ex_d_01',
        name: 'Rosca direta (barra W/reta ou Scott)',
        sets: '3x 6–8',
        rest: '90s',
        notes: '',
        category: 'biceps',
        videoUrl: '/src/assets/videos/treino-d-rosca-direta.mp4'
      },
      {
        id: 'ex_d_02',
        name: 'Rosca alternada (halteres ou Scott)',
        sets: '3x 8–10',
        rest: '90s',
        notes: '',
        category: 'biceps',
        videoUrl: '/src/assets/videos/treino-d-rosca-alternada.mp4'
      },
      {
        id: 'ex_d_03',
        name: 'Rosca martelo (halteres/corda polia)',
        sets: '3x 10–12',
        rest: '60s',
        notes: '',
        category: 'biceps',
        videoUrl: '/src/assets/videos/treino-d-rosca-martelo.mp4'
      },
      {
        id: 'ex_d_04',
        name: 'Rosca concentrada (halteres, braço apoiado na perna)',
        sets: '3x 10–12',
        rest: '60s',
        notes: '',
        category: 'biceps',
        videoUrl: '/src/assets/videos/treino-d-rosca-concentrada.mp4'
      },
      {
        id: 'ex_d_05',
        name: 'Tríceps testa ou francês',
        sets: '3x 8–10',
        rest: '90s',
        notes: '',
        category: 'triceps',
        videoUrl: '/src/assets/videos/treino-d-triceps-testa.mp4'
      },
      {
        id: 'ex_d_06',
        name: 'Tríceps corda/barra V/kickback',
        sets: '3x 12–15',
        rest: '60s',
        notes: '',
        category: 'triceps',
        videoUrl: '/src/assets/videos/treino-d-triceps-corda.mp4'
      },
      {
        id: 'ex_d_07',
        name: 'Glúteo no smith (coice) ou abdutor máquina',
        sets: '3x 12–15',
        rest: '60s',
        notes: '',
        category: 'gluteo',
        videoUrl: '/src/assets/videos/treino-d-gluteo-smith.mp4'
      }
    ],
    cooldown: {
      description: 'Alongamento: bíceps, tríceps e glúteos',
      duration: '5-10 min'
    }
  }
}

// Função para obter dados de carga do localStorage
export const getExerciseWeight = (exerciseId) => {
  return localStorage.getItem(`weight_${exerciseId}`) || ''
}

// Função para salvar dados de carga no localStorage
export const setExerciseWeight = (exerciseId, weight) => {
  localStorage.setItem(`weight_${exerciseId}`, weight)
}

// Função para obter histórico de cargas
export const getWeightHistory = (exerciseId) => {
  const history = localStorage.getItem(`history_${exerciseId}`)
  return history ? JSON.parse(history) : []
}

// Função para adicionar entrada no histórico
export const addWeightHistory = (exerciseId, weight, date = new Date()) => {
  const history = getWeightHistory(exerciseId)
  const newEntry = {
    weight: weight,
    date: date.toISOString(),
    timestamp: date.getTime()
  }
  
  // Adiciona nova entrada e mantém apenas as últimas 10
  history.push(newEntry)
  const limitedHistory = history.slice(-10)
  
  localStorage.setItem(`history_${exerciseId}`, JSON.stringify(limitedHistory))
}

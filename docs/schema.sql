-- Ativação mandatória de integridade referencial no SQLite
PRAGMA foreign_keys = ON;

-- Tabela 1: medicamento
CREATE TABLE IF NOT EXISTS medicamento (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    dosagem TEXT NOT NULL,
    instrucoes TEXT,
    cor_identificacao TEXT,
    foto_uri TEXT,
    data_inicio TEXT NOT NULL,
    continuo INTEGER NOT NULL DEFAULT 0 CHECK (continuo IN (0, 1)),
    duracao_dias INTEGER CHECK (
        (continuo = 1 AND duracao_dias IS NULL) OR
        (continuo = 0 AND duracao_dias IS NOT NULL AND duracao_dias > 0)
    ),
    estoque_atual INTEGER CHECK (estoque_atual IS NULL OR estoque_atual >= 0),
    ativo INTEGER NOT NULL DEFAULT 1 CHECK (ativo IN (0, 1)),
    criado_em TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
);

-- Tabela 2: horario_agendado
CREATE TABLE IF NOT EXISTS horario_agendado (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    medicamento_id INTEGER NOT NULL,
    hora_minuto TEXT NOT NULL,
    dias_semana TEXT NOT NULL DEFAULT '1,2,3,4,5,6,7',
    notification_id TEXT,
    ativo INTEGER NOT NULL DEFAULT 1 CHECK (ativo IN (0, 1)),
    FOREIGN KEY (medicamento_id) REFERENCES medicamento(id) ON DELETE CASCADE
);

-- Tabela 3: registro_dose
CREATE TABLE IF NOT EXISTS registro_dose (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    medicamento_id INTEGER NOT NULL,
    horario_agendado_id INTEGER NOT NULL,
    data_prevista TEXT NOT NULL,
    horario_previsto TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'PENDENTE' CHECK (status IN ('PENDENTE', 'TOMADO', 'ADIADO', 'PULADO')),
    data_hora_acao TEXT,
    observacao TEXT,
    FOREIGN KEY (medicamento_id) REFERENCES medicamento(id) ON DELETE RESTRICT,
    FOREIGN KEY (horario_agendado_id) REFERENCES horario_agendado(id) ON DELETE RESTRICT,
    UNIQUE (horario_agendado_id, data_prevista)
);

# Diagrama ER — Dose Certa

```mermaid
erDiagram
    medicamento ||--o{ horario_agendado : "possui programados"
    medicamento ||--o{ registro_dose : "gera ocorrencias"
    horario_agendado ||--o{ registro_dose : "origina"

    medicamento {
        INTEGER id PK
        TEXT nome
        TEXT dosagem
        TEXT instrucoes
        TEXT cor_identificacao
        TEXT foto_uri
        TEXT data_inicio
        INTEGER continuo
        INTEGER duracao_dias
        INTEGER estoque_atual
        INTEGER ativo
        TEXT criado_em
    }

    horario_agendado {
        INTEGER id PK
        INTEGER medicamento_id FK
        TEXT hora_minuto
        TEXT dias_semana
        TEXT notification_id
        INTEGER ativo
    }

    registro_dose {
        INTEGER id PK
        INTEGER medicamento_id FK
        INTEGER horario_agendado_id FK
        TEXT data_prevista
        TEXT horario_previsto
        TEXT status
        TEXT data_hora_acao
        TEXT observacao
    }
```

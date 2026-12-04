export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      acessos_alunos: {
        Row: {
          aluno_id: string
          ativo: boolean
          created_at: string
          lembretes_aula: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          aluno_id: string
          ativo?: boolean
          created_at?: string
          lembretes_aula?: boolean
          user_id: string
        }
        Update: {
          aluno_id?: string
          ativo?: boolean
          created_at?: string
          lembretes_aula?: boolean
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "acessos_alunos_aluno_id_fkey"
            columns: ["aluno_id"]
            isOneToOne: true
            referencedRelation: "alunos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "acessos_alunos_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      alunos: {
        Row: {
          atestado_data: string | null
          atestado_entregue: boolean
          ativo: boolean
          codigo: string
          cpf: string | null
          created_at: string
          data_nascimento: string | null
          doc_atestado_path: string | null
          doc_ficha_path: string | null
          doc_identidade_path: string | null
          doc_matricula_path: string | null
          doc_residencia_path: string | null
          email: string | null
          escola: string | null
          faixa_etaria: string | null
          foto_path: string | null
          id: string
          idade: number | null
          inativado_em: string | null
          inativado_por: string | null
          inativado_por_nome: string | null
          motivo_inativacao: string | null
          nome: string
          observacoes: string | null
          pcd: boolean
          pcd_condicoes: string[]
          pcd_descricao: string | null
          rede_ensino: string | null
          responsavel: string | null
          rg: string | null
          sexo: string | null
          telefone: string | null
          telefone2: string | null
        }
        ComputedFields: never
        Insert: {
          atestado_data?: string | null
          atestado_entregue?: boolean
          ativo?: boolean
          codigo?: string
          cpf?: string | null
          created_at?: string
          data_nascimento?: string | null
          doc_atestado_path?: string | null
          doc_ficha_path?: string | null
          doc_identidade_path?: string | null
          doc_matricula_path?: string | null
          doc_residencia_path?: string | null
          email?: string | null
          escola?: string | null
          faixa_etaria?: string | null
          foto_path?: string | null
          id?: string
          idade?: number | null
          inativado_em?: string | null
          inativado_por?: string | null
          inativado_por_nome?: string | null
          motivo_inativacao?: string | null
          nome: string
          observacoes?: string | null
          pcd?: boolean
          pcd_condicoes?: string[]
          pcd_descricao?: string | null
          rede_ensino?: string | null
          responsavel?: string | null
          rg?: string | null
          sexo?: string | null
          telefone?: string | null
          telefone2?: string | null
        }
        Update: {
          atestado_data?: string | null
          atestado_entregue?: boolean
          ativo?: boolean
          codigo?: string
          cpf?: string | null
          created_at?: string
          data_nascimento?: string | null
          doc_atestado_path?: string | null
          doc_ficha_path?: string | null
          doc_identidade_path?: string | null
          doc_matricula_path?: string | null
          doc_residencia_path?: string | null
          email?: string | null
          escola?: string | null
          faixa_etaria?: string | null
          foto_path?: string | null
          id?: string
          idade?: number | null
          inativado_em?: string | null
          inativado_por?: string | null
          inativado_por_nome?: string | null
          motivo_inativacao?: string | null
          nome?: string
          observacoes?: string | null
          pcd?: boolean
          pcd_condicoes?: string[]
          pcd_descricao?: string | null
          rede_ensino?: string | null
          responsavel?: string | null
          rg?: string | null
          sexo?: string | null
          telefone?: string | null
          telefone2?: string | null
        }
        Relationships: []
      }
      anotacoes_alunos: {
        Row: {
          aluno_id: string
          autor_id: string | null
          autor_nome: string | null
          created_at: string
          id: string
          texto: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          aluno_id: string
          autor_id?: string | null
          autor_nome?: string | null
          created_at?: string
          id?: string
          texto: string
          updated_at?: string
        }
        Update: {
          aluno_id?: string
          autor_id?: string | null
          autor_nome?: string | null
          created_at?: string
          id?: string
          texto?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "anotacoes_alunos_aluno_id_fkey"
            columns: ["aluno_id"]
            isOneToOne: false
            referencedRelation: "alunos"
            referencedColumns: ["id"]
          },
        ]
      }
      anotacoes_aula: {
        Row: {
          autor_id: string | null
          autor_nome: string | null
          created_at: string
          data: string
          id: string
          texto: string
          turma_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          autor_id?: string | null
          autor_nome?: string | null
          created_at?: string
          data: string
          id?: string
          texto: string
          turma_id: string
          updated_at?: string
        }
        Update: {
          autor_id?: string | null
          autor_nome?: string | null
          created_at?: string
          data?: string
          id?: string
          texto?: string
          turma_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "anotacoes_aula_turma_id_fkey"
            columns: ["turma_id"]
            isOneToOne: false
            referencedRelation: "turmas"
            referencedColumns: ["id"]
          },
        ]
      }
      aparelhos_alunos: {
        Row: {
          aluno_id: string | null
          aluno_solicitado_id: string | null
          aprovado_em: string | null
          aprovado_por: string | null
          codigo: string
          created_at: string
          expires_at: string
          id: string
          solicitado_em: string | null
          token_hash: string
        }
        ComputedFields: never
        Insert: {
          aluno_id?: string | null
          aluno_solicitado_id?: string | null
          aprovado_em?: string | null
          aprovado_por?: string | null
          codigo: string
          created_at?: string
          expires_at?: string
          id?: string
          solicitado_em?: string | null
          token_hash: string
        }
        Update: {
          aluno_id?: string | null
          aluno_solicitado_id?: string | null
          aprovado_em?: string | null
          aprovado_por?: string | null
          codigo?: string
          created_at?: string
          expires_at?: string
          id?: string
          solicitado_em?: string | null
          token_hash?: string
        }
        Relationships: [
          {
            foreignKeyName: "aparelhos_alunos_aluno_id_fkey"
            columns: ["aluno_id"]
            isOneToOne: false
            referencedRelation: "alunos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "aparelhos_alunos_aluno_solicitado_id_fkey"
            columns: ["aluno_solicitado_id"]
            isOneToOne: false
            referencedRelation: "alunos"
            referencedColumns: ["id"]
          },
        ]
      }
      avisos_alunos: {
        Row: {
          agendado_para: string | null
          aluno_id: string
          autor_id: string | null
          chave: string | null
          created_at: string
          destino: string | null
          envio_id: string | null
          id: string
          lido_em: string | null
          mensagem: string
          push_enviado_em: string | null
          tipo: string
          titulo: string
          turma_id: string | null
        }
        ComputedFields: never
        Insert: {
          agendado_para?: string | null
          aluno_id: string
          autor_id?: string | null
          chave?: string | null
          created_at?: string
          destino?: string | null
          envio_id?: string | null
          id?: string
          lido_em?: string | null
          mensagem: string
          push_enviado_em?: string | null
          tipo?: string
          titulo: string
          turma_id?: string | null
        }
        Update: {
          agendado_para?: string | null
          aluno_id?: string
          autor_id?: string | null
          chave?: string | null
          created_at?: string
          destino?: string | null
          envio_id?: string | null
          id?: string
          lido_em?: string | null
          mensagem?: string
          push_enviado_em?: string | null
          tipo?: string
          titulo?: string
          turma_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "avisos_alunos_aluno_id_fkey"
            columns: ["aluno_id"]
            isOneToOne: false
            referencedRelation: "alunos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "avisos_alunos_turma_id_fkey"
            columns: ["turma_id"]
            isOneToOne: false
            referencedRelation: "turmas"
            referencedColumns: ["id"]
          },
        ]
      }
      backup_cron: {
        Row: {
          ativo: boolean
          created_at: string
          dia_semana: number
          hora: number
          id: boolean
          minuto: number
          token: string
          ultimo_backup: string | null
          ultimo_resultado: string | null
          ultimo_status: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          dia_semana?: number
          hora?: number
          id?: boolean
          minuto?: number
          token?: string
          ultimo_backup?: string | null
          ultimo_resultado?: string | null
          ultimo_status?: string | null
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          dia_semana?: number
          hora?: number
          id?: boolean
          minuto?: number
          token?: string
          ultimo_backup?: string | null
          ultimo_resultado?: string | null
          ultimo_status?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      backup_historico: {
        Row: {
          concluido_em: string | null
          created_at: string
          enviados: number
          executado_por: string | null
          executado_por_nome: string | null
          falhas: NonNullable<Json>
          id: string
          iniciado_em: string
          origem: string
          pasta_planilhas: string | null
          planilha_id: string | null
          planilha_nome: string | null
          resumo: string | null
          status: string
          total: number
        }
        ComputedFields: never
        Insert: {
          concluido_em?: string | null
          created_at?: string
          enviados?: number
          executado_por?: string | null
          executado_por_nome?: string | null
          falhas?: NonNullable<Json>
          id?: string
          iniciado_em?: string
          origem?: string
          pasta_planilhas?: string | null
          planilha_id?: string | null
          planilha_nome?: string | null
          resumo?: string | null
          status?: string
          total?: number
        }
        Update: {
          concluido_em?: string | null
          created_at?: string
          enviados?: number
          executado_por?: string | null
          executado_por_nome?: string | null
          falhas?: NonNullable<Json>
          id?: string
          iniciado_em?: string
          origem?: string
          pasta_planilhas?: string | null
          planilha_id?: string | null
          planilha_nome?: string | null
          resumo?: string | null
          status?: string
          total?: number
        }
        Relationships: []
      }
      configuracao_falta_automatica: {
        Row: {
          ativo: boolean
          atualizado_em: string
          atualizado_por_nome: string | null
          id: boolean
          minutos: number
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          atualizado_em?: string
          atualizado_por_nome?: string | null
          id?: boolean
          minutos?: number
        }
        Update: {
          ativo?: boolean
          atualizado_em?: string
          atualizado_por_nome?: string | null
          id?: boolean
          minutos?: number
        }
        Relationships: []
      }
      configuracoes: {
        Row: {
          chave: string
          created_at: string
          updated_at: string
          valor: string
        }
        ComputedFields: never
        Insert: {
          chave: string
          created_at?: string
          updated_at?: string
          valor: string
        }
        Update: {
          chave?: string
          created_at?: string
          updated_at?: string
          valor?: string
        }
        Relationships: []
      }
      confirmacoes_permissoes_admin: {
        Row: {
          expires_at: string
          token_hash: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          expires_at: string
          token_hash: string
          user_id: string
        }
        Update: {
          expires_at?: string
          token_hash?: string
          user_id?: string
        }
        Relationships: []
      }
      dias_sem_aula: {
        Row: {
          created_at: string
          criado_por: string | null
          criado_por_nome: string | null
          data: string
          id: string
          motivo: string
          turma_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          criado_por?: string | null
          criado_por_nome?: string | null
          data: string
          id?: string
          motivo?: string
          turma_id?: string | null
        }
        Update: {
          created_at?: string
          criado_por?: string | null
          criado_por_nome?: string | null
          data?: string
          id?: string
          motivo?: string
          turma_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "dias_sem_aula_turma_id_fkey"
            columns: ["turma_id"]
            isOneToOne: false
            referencedRelation: "turmas"
            referencedColumns: ["id"]
          },
        ]
      }
      fila_espera: {
        Row: {
          created_at: string
          id: string
          idade: number | null
          modalidade: string
          nome: string
          observacoes: string | null
          pcd: boolean
          pcd_condicoes: string[]
          pcd_descricao: string | null
          preferencia_horario: string | null
          telefone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          idade?: number | null
          modalidade?: string
          nome: string
          observacoes?: string | null
          pcd?: boolean
          pcd_condicoes?: string[]
          pcd_descricao?: string | null
          preferencia_horario?: string | null
          telefone?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          idade?: number | null
          modalidade?: string
          nome?: string
          observacoes?: string | null
          pcd?: boolean
          pcd_condicoes?: string[]
          pcd_descricao?: string | null
          preferencia_horario?: string | null
          telefone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      grupos_dias: {
        Row: {
          created_at: string
          dias: string[]
          id: string
          label: string
          ordem: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dias?: string[]
          id?: string
          label: string
          ordem?: number
        }
        Update: {
          created_at?: string
          dias?: string[]
          id?: string
          label?: string
          ordem?: number
        }
        Relationships: []
      }
      historico_alunos: {
        Row: {
          acao: string
          alteracoes: NonNullable<Json>
          aluno_id: string
          autor_id: string | null
          autor_nome: string | null
          created_at: string
          id: string
        }
        ComputedFields: never
        Insert: {
          acao: string
          alteracoes?: NonNullable<Json>
          aluno_id: string
          autor_id?: string | null
          autor_nome?: string | null
          created_at?: string
          id?: string
        }
        Update: {
          acao?: string
          alteracoes?: NonNullable<Json>
          aluno_id?: string
          autor_id?: string | null
          autor_nome?: string | null
          created_at?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "historico_alunos_aluno_id_fkey"
            columns: ["aluno_id"]
            isOneToOne: false
            referencedRelation: "alunos"
            referencedColumns: ["id"]
          },
        ]
      }
      horarios: {
        Row: {
          created_at: string
          horario: string
          id: string
          ordem: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          horario: string
          id?: string
          ordem?: number
        }
        Update: {
          created_at?: string
          horario?: string
          id?: string
          ordem?: number
        }
        Relationships: []
      }
      lembretes_cron: {
        Row: {
          created_at: string
          id: boolean
          token: string
          ultima_execucao: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: boolean
          token?: string
          ultima_execucao?: string | null
        }
        Update: {
          created_at?: string
          id?: boolean
          token?: string
          ultima_execucao?: string | null
        }
        Relationships: []
      }
      licencas_medicas: {
        Row: {
          aluno_id: string
          atestado_path: string | null
          created_at: string
          data_inicio: string
          data_retorno: string
          encerrada_em: string | null
          id: string
          motivo: string | null
          registrado_por: string | null
          registrado_por_nome: string | null
        }
        ComputedFields: never
        Insert: {
          aluno_id: string
          atestado_path?: string | null
          created_at?: string
          data_inicio?: string
          data_retorno: string
          encerrada_em?: string | null
          id?: string
          motivo?: string | null
          registrado_por?: string | null
          registrado_por_nome?: string | null
        }
        Update: {
          aluno_id?: string
          atestado_path?: string | null
          created_at?: string
          data_inicio?: string
          data_retorno?: string
          encerrada_em?: string | null
          id?: string
          motivo?: string | null
          registrado_por?: string | null
          registrado_por_nome?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "licencas_medicas_aluno_id_fkey"
            columns: ["aluno_id"]
            isOneToOne: false
            referencedRelation: "alunos"
            referencedColumns: ["id"]
          },
        ]
      }
      matriculas: {
        Row: {
          aluno_id: string
          created_at: string
          data_inicio: string
          id: string
          modalidade: string
          plano: string
          registrado_por: string | null
          registrado_por_nome: string | null
          status: string
          turma_id: string
          valor_mensal: number
        }
        ComputedFields: never
        Insert: {
          aluno_id: string
          created_at?: string
          data_inicio?: string
          id?: string
          modalidade?: string
          plano?: string
          registrado_por?: string | null
          registrado_por_nome?: string | null
          status?: string
          turma_id: string
          valor_mensal?: number
        }
        Update: {
          aluno_id?: string
          created_at?: string
          data_inicio?: string
          id?: string
          modalidade?: string
          plano?: string
          registrado_por?: string | null
          registrado_por_nome?: string | null
          status?: string
          turma_id?: string
          valor_mensal?: number
        }
        Relationships: [
          {
            foreignKeyName: "matriculas_aluno_id_fkey"
            columns: ["aluno_id"]
            isOneToOne: false
            referencedRelation: "alunos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "matriculas_turma_id_fkey"
            columns: ["turma_id"]
            isOneToOne: false
            referencedRelation: "turmas"
            referencedColumns: ["id"]
          },
        ]
      }
      permissoes_professor: {
        Row: {
          ativo: boolean
          chave: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          chave: string
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          chave?: string
          updated_at?: string
        }
        Relationships: []
      }
      portal_limites: {
        Row: {
          chave: string
          janela: string
          tentativas: number
        }
        ComputedFields: never
        Insert: {
          chave: string
          janela?: string
          tentativas?: number
        }
        Update: {
          chave?: string
          janela?: string
          tentativas?: number
        }
        Relationships: []
      }
      presencas: {
        Row: {
          aluno_id: string
          created_at: string
          data: string
          executado_em: string | null
          horario: string
          id: string
          metodo: string
          observacoes: string | null
          registrado_por: string | null
          registrado_por_nome: string | null
          status: string
          turma_id: string | null
        }
        ComputedFields: never
        Insert: {
          aluno_id: string
          created_at?: string
          data?: string
          executado_em?: string | null
          horario?: string
          id?: string
          metodo?: string
          observacoes?: string | null
          registrado_por?: string | null
          registrado_por_nome?: string | null
          status?: string
          turma_id?: string | null
        }
        Update: {
          aluno_id?: string
          created_at?: string
          data?: string
          executado_em?: string | null
          horario?: string
          id?: string
          metodo?: string
          observacoes?: string | null
          registrado_por?: string | null
          registrado_por_nome?: string | null
          status?: string
          turma_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "presencas_aluno_id_fkey"
            columns: ["aluno_id"]
            isOneToOne: false
            referencedRelation: "alunos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "presencas_turma_id_fkey"
            columns: ["turma_id"]
            isOneToOne: false
            referencedRelation: "turmas"
            referencedColumns: ["id"]
          },
        ]
      }
      professor_turmas: {
        Row: {
          created_at: string
          id: string
          turma_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          turma_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          turma_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "professor_turmas_turma_id_fkey"
            columns: ["turma_id"]
            isOneToOne: false
            referencedRelation: "turmas"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          foto_path: string | null
          id: string
          nome: string | null
          telefone: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          foto_path?: string | null
          id: string
          nome?: string | null
          telefone?: string | null
        }
        Update: {
          created_at?: string
          email?: string | null
          foto_path?: string | null
          id?: string
          nome?: string | null
          telefone?: string | null
        }
        Relationships: []
      }
      push_alunos: {
        Row: {
          aluno_id: string
          aparelho_id: string
          created_at: string
          id: string
          token: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          aluno_id: string
          aparelho_id: string
          created_at?: string
          id?: string
          token: string
          user_id: string
        }
        Update: {
          aluno_id?: string
          aparelho_id?: string
          created_at?: string
          id?: string
          token?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "push_alunos_aluno_id_fkey"
            columns: ["aluno_id"]
            isOneToOne: false
            referencedRelation: "alunos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "push_alunos_aparelho_id_fkey"
            columns: ["aparelho_id"]
            isOneToOne: false
            referencedRelation: "aparelhos_alunos"
            referencedColumns: ["id"]
          },
        ]
      }
      registro_acoes: {
        Row: {
          acao: string
          autor_id: string | null
          autor_nome: string | null
          created_at: string
          detalhe: string | null
          id: string
        }
        ComputedFields: never
        Insert: {
          acao: string
          autor_id?: string | null
          autor_nome?: string | null
          created_at?: string
          detalhe?: string | null
          id?: string
        }
        Update: {
          acao?: string
          autor_id?: string | null
          autor_nome?: string | null
          created_at?: string
          detalhe?: string | null
          id?: string
        }
        Relationships: []
      }
      turmas: {
        Row: {
          ativa: boolean
          capacidade: number
          created_at: string
          dias_semana: string[]
          horario: string | null
          id: string
          modalidade: string
          nome: string
          professor: string | null
          turno: string | null
        }
        ComputedFields: never
        Insert: {
          ativa?: boolean
          capacidade?: number
          created_at?: string
          dias_semana?: string[]
          horario?: string | null
          id?: string
          modalidade?: string
          nome: string
          professor?: string | null
          turno?: string | null
        }
        Update: {
          ativa?: boolean
          capacidade?: number
          created_at?: string
          dias_semana?: string[]
          horario?: string | null
          id?: string
          modalidade?: string
          nome?: string
          professor?: string | null
          turno?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      agendar_backup: {
        Args: { _ativo: boolean; _dia: number; _hora: number; _minuto: number }
        Returns: undefined
      }
      agendar_disparo_aviso: {
        Args: { _envio: string; _quando: string }
        Returns: undefined
      }
      calc_faixa_etaria: {
        Args: { _idade: number; _nascimento: string }
        Returns: string
      }
      calc_turno: { Args: { _horario: string }; Returns: string }
      cancelar_disparo_aviso: { Args: { _envio: string }; Returns: undefined }
      consultar_portal_aluno: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      consumir_limite_portal: {
        Args: { _chave: string; _max: number }
        Returns: boolean
      }
      definir_falta_automatica: {
        Args: { _ativo: boolean }
        Returns: undefined
      }
      definir_lembretes_portal: {
        Args: { _ativo: boolean }
        Returns: undefined
      }
      definir_minutos_falta_automatica: {
        Args: { _minutos: number }
        Returns: undefined
      }
      disparar_aviso_agendado: { Args: { _envio: string }; Returns: undefined }
      disparar_avisos_atestado: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      disparar_backup_semanal: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      disparar_lembretes_aulas: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      envios_avisos: {
        Args: { _limite?: number }
        Returns: {
          agendado_para: string
          autor: string
          criado_em: string
          destino: string
          envio_id: string
          lidos: number
          mensagem: string
          titulo: string
          total: number
          turma: string
        }[]
      }
      equipe_acessos: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          id: string
          last_sign_in_at: string
        }[]
      }
      falta_automatica_devida:
        | {
            Args: { _agora: string; _dias: string[]; _horario: string }
            Returns: boolean
          }
        | {
            Args: {
              _agora: string
              _dias: string[]
              _horario: string
              _minutos: number
            }
            Returns: boolean
          }
      foto_do_proprio_aluno: { Args: { _path: string }; Returns: boolean }
      frequencia_portal_aluno: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      gerar_codigo_matricula: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      gerar_lembretes_aulas: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_staff: { Args: { _user_id: string }; Returns: boolean }
      lembrete_aula_devido: {
        Args: { _agora: string; _dias: string[]; _horario: string }
        Returns: number
      }
      lembretes_portal: { Args: Record<PropertyKey, never>; Returns: Json }
      marcar_aviso_lido: { Args: { _id: string }; Returns: undefined }
      marcar_faltas_automaticas: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      nome_autor_atual: { Args: Record<PropertyKey, never>; Returns: string }
      perfil_portal_aluno: { Args: Record<PropertyKey, never>; Returns: Json }
      pode: { Args: { _chave: string; _user_id: string }; Returns: boolean }
      reservar_push_aviso_agendado: {
        Args: { _envio: string }
        Returns: {
          aluno_id: string
          mensagem: string
          titulo: string
        }[]
      }
      reservar_push_lembretes: {
        Args: Record<PropertyKey, never>
        Returns: {
          aluno_id: string
          mensagem: string
          titulo: string
        }[]
      }
      sincronizar_falta_automatica: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "professor"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "professor"],
    },
  },
} as const

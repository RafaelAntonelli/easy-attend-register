LOCK TABLE public.licencas_medicas IN SHARE ROW EXCLUSIVE MODE;

WITH ordenadas AS (
  SELECT id, row_number() OVER (PARTITION BY aluno_id ORDER BY created_at DESC, id DESC) AS posicao
  FROM public.licencas_medicas
  WHERE encerrada_em IS NULL
), corrigidas AS (
  UPDATE public.licencas_medicas AS l
  SET encerrada_em = now()
  FROM ordenadas AS o
  WHERE l.id = o.id AND o.posicao > 1
  RETURNING l.aluno_id
)
INSERT INTO public.registro_acoes (autor_nome, acao, detalhe)
SELECT 'Correção de licenças duplicadas', 'licencas_duplicadas_corrigidas',
       format('%s licença(s) anterior(es) encerrada(s) em %s aluno(s). Mantida a mais recente em aberto; histórico e anexos preservados.', count(*), count(DISTINCT aluno_id))
FROM corrigidas
HAVING count(*) > 0;

CREATE UNIQUE INDEX IF NOT EXISTS licencas_medicas_uma_aberta_por_aluno
ON public.licencas_medicas (aluno_id)
WHERE encerrada_em IS NULL;

COMMENT ON INDEX public.licencas_medicas_uma_aberta_por_aluno IS 'Garante uma licença em aberto por aluno; licenças encerradas permanecem no histórico e não impedem novo afastamento.';
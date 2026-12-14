-- K-OMFOME em SQL — memória e registros do foco: comida, cardápio e delivery
CREATE TABLE IF NOT EXISTS registros (
  id INTEGER PRIMARY KEY,
  ia TEXT DEFAULT 'K-OMFOME',
  descricao TEXT,
  criado_em TEXT DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO registros (descricao) VALUES ('primeiro registro do K-OMFOME');
SELECT * FROM registros WHERE ia = 'K-OMFOME';

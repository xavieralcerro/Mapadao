const express = require('express');

const app = express();
app.use(express.json());

function tokenize(input) {
  const tokens = [];
  const re = /\s*([0-9]+|[()+\-*/])\s*/g;
  let index = 0;
  let match;

  while ((match = re.exec(input)) !== null) {
    if (match.index !== index) {
      throw new Error(`Tokenización inválida en la posición ${index}`);
    }

    const token = match[1];
    if (/^[0-9]+$/.test(token)) {
      tokens.push({ type: 'INT', text: token });
    } else {
      tokens.push({ type: token, text: token });
    }

    index = re.lastIndex;
  }

  if (index !== input.length) {
    throw new Error(`Token inválido en la posición ${index}`);
  }

  tokens.push({ type: 'EOF', text: '<EOF>' });
  return tokens;
}

function parseExpression(input) {
  const tokens = tokenize(input);
  let pos = 0;

  const lookahead = () => tokens[pos];
  const consume = (expectedType) => {
    const token = lookahead();
    if (token.type !== expectedType) {
      throw new Error(`Esperaba '${expectedType}' pero encontró '${token.text}'`);
    }
    pos += 1;
    return token;
  };

  const parseFactor = () => {
    const token = lookahead();
    if (token.type === 'INT') {
      consume('INT');
      return { type: 'INT', value: token.text };
    }

    if (token.type === '(') {
      consume('(');
      const node = parseExpr();
      consume(')');
      return node;
    }

    throw new Error(`Factor inválido: '${token.text}'`);
  };

  const parseTerm = () => {
    let node = parseFactor();
    while (lookahead().type === '*' || lookahead().type === '/') {
      const op = lookahead().type;
      consume(op);
      const right = parseFactor();
      node = { type: op === '*' ? 'mul' : 'div', children: [node, right] };
    }
    return node;
  };

  const parseExpr = () => {
    let node = parseTerm();
    while (lookahead().type === '+' || lookahead().type === '-') {
      const op = lookahead().type;
      consume(op);
      const right = parseTerm();
      node = { type: op === '+' ? 'add' : 'sub', children: [node, right] };
    }
    return node;
  };

  const tree = parseExpr();
  if (lookahead().type !== 'EOF') {
    throw new Error(`Token inesperado: '${lookahead().text}'`);
  }

  return tree;
}

function treeToString(node) {
  if (node.type === 'INT') {
    return node.value;
  }

  return `(${node.type} ${node.children.map(treeToString).join(' ')})`;
}

app.post('/parse', (req, res) => {
  const { code } = req.body;

  try {
    const tree = parseExpression(code);
    res.json({ success: true, message: 'Código válido', tree: treeToString(tree) });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

app.listen(3000, () => console.log('API corriendo en puerto 3000'));

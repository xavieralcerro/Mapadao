from flask import Flask, request, jsonify 

app = Flask(__name__)

class ParseError(Exception):
    pass

def tokenize(input_text):
    pattern = re.compile(r"\s*([0-9]+|[()+\-*/])\s*")
    tokens = []
    index = 0

    while index < len(input_text):
        match = pattern.match(input_text, index)
        if not match:
            raise ParseError(f"Token inválido en la posición {index}")

        token = match.group(1)
        if token.isdigit():
            tokens.append(("INT", token))
        else:
            tokens.append((token, token))

        index = match.end()

    tokens.append(("EOF", "<EOF>"))
    return tokens


def parse_expression(input_text):
    tokens = tokenize(input_text)
    pos = 0

    def lookahead():
        return tokens[pos]

    def consume(expected_type):
        nonlocal pos
        token_type, token_text = lookahead()
        if token_type != expected_type:
            raise ParseError(f"Esperaba '{expected_type}' pero encontró '{token_text}'")
        pos += 1
        return token_text

    def parse_factor():
        token_type, token_text = lookahead()
        if token_type == "INT":
            consume("INT")
            return {"type": "INT", "value": token_text}

        if token_type == "(":
            consume("(")
            node = parse_expr()
            consume(")")
            return node

        raise ParseError(f"Factor inválido: '{token_text}'")

    def parse_term():
        node = parse_factor()

        while lookahead()[0] in ("*", "/"):
            op = consume(lookahead()[0])
            right = parse_factor()
            node = {"type": "mul" if op == "*" else "div", "children": [node, right]}

        return node

    def parse_expr():
        node = parse_term()

        while lookahead()[0] in ("+", "-"):
            op = consume(lookahead()[0])
            right = parse_term()
            node = {"type": "add" if op == "+" else "sub", "children": [node, right]}

        return node

    tree = parse_expr()
    if lookahead()[0] != "EOF":
        raise ParseError(f"Token inesperado: '{lookahead()[1]}'")

    return tree


def tree_to_string(node):
    if node["type"] == "INT":
        return node["value"]

    return f"({node['type']} {' '.join(tree_to_string(child) for child in node['children'])})"


@app.route('/parse', methods=['POST'])
def parse_route():
    data = request.get_json(silent=True)
    code = data.get('code') if isinstance(data, dict) else None

    if not isinstance(code, str):
        return jsonify({"success": False, "error": "El campo 'code' debe ser una cadena."}), 400

    try:
        tree = parse_expression(code)
        return jsonify({"success": True, "message": "Código válido", "tree": tree_to_string(tree)})
    except ParseError as error:
        return jsonify({"success": False, "error": str(error)}), 400


if __name__ == '__main__':
    app.run(port=3000, debug=True)

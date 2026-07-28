# API Proyecto (Python)

Este proyecto ahora usa Python y Flask en lugar de Node/Express.

## Archivos principales

- `server.py`: servidor Flask con endpoint `POST /parse`
- `requirements.txt`: dependencias Python necesarias

## Ejecutar

1. Instala dependencias:

```bash
python -m pip install -r requirements.txt
```

2. Inicia el servidor:

```bash
python server.py
```

3. Prueba el endpoint:

```bash
curl -X POST http://localhost:3000/parse -H "Content-Type: application/json" -d '{"code":"1+2*3"}'
```

## Nota

Los archivos `server.js`, `package.json` y los artefactos de ANTLR ya no son necesarios para este proyecto Python.

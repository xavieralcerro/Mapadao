// Recorre el árbol de archivos (de buildFileTree.js) y devuelve una lista
// plana de todos los nodos tipo "file", sin importar cuántas carpetas de
// profundidad tengan. Se usa para juntar todos los archivos al guardar un proyecto.
export function collectTreeFiles(node) {
  if (!node) return []
  if (node.type === 'file') return [node]
  return node.children.flatMap(collectTreeFiles)
}
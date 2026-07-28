// Convierte una lista plana de archivos (con webkitRelativePath, que viene
// de un <input type="file" webkitdirectory>) en un árbol de carpetas/archivos.
export function buildFileTree(fileList) {
  const root = { name: 'root', path: '', type: 'folder', children: [] }

  Array.from(fileList).forEach((file) => {
    const relPath = file.webkitRelativePath || file.name
    const parts = relPath.split('/')
    let current = root

    parts.forEach((part, index) => {
      const isFile = index === parts.length - 1
      const path = parts.slice(0, index + 1).join('/')

      if (isFile) {
        current.children.push({ name: part, path, type: 'file', fileRef: file })
        return
      }

      let folder = current.children.find((c) => c.type === 'folder' && c.name === part)
      if (!folder) {
        folder = { name: part, path, type: 'folder', children: [] }
        current.children.push(folder)
      }
      current = folder
    })
  })

  return root
}
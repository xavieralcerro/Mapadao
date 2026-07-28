// Clasifica archivos subidos según su extensión.
// category: 'source' (se compila) | 'executable' (se ejecuta directo) | 'unknown'

const SOURCE_EXTENSIONS = {
  c: 'C',
  h: 'C',
  cpp: 'C++',
  cc: 'C++',
  cxx: 'C++',
  hpp: 'C++',
  py: 'Python',
  java: 'Java',
  js: 'JavaScript',
  jsx: 'JavaScript',
  ts: 'TypeScript',
  tsx: 'TypeScript',
  cs: 'C#',
}

const EXECUTABLE_EXTENSIONS = {
  exe: 'Ejecutable (.exe)',
  sh: 'Script Bash',
  bat: 'Script Batch',
  bin: 'Binario',
}

function getExtension(fileName) {
  const parts = fileName.split('.')
  if (parts.length < 2) return ''
  return parts.pop().toLowerCase()
}

// Clasifica un solo archivo -> { category, label, extension }
export function classifyFile(file) {
  const ext = getExtension(file.name)

  if (SOURCE_EXTENSIONS[ext]) {
    return { category: 'source', label: SOURCE_EXTENSIONS[ext], extension: ext }
  }

  if (EXECUTABLE_EXTENSIONS[ext]) {
    return { category: 'executable', label: EXECUTABLE_EXTENSIONS[ext], extension: ext }
  }

  return { category: 'unknown', label: 'Desconocido', extension: ext || '—' }
}

// Clasifica una lista de archivos (FileList del input o array de File)
export function classifyFiles(fileList) {
  return Array.from(fileList).map((file) => ({
    file,
    ...classifyFile(file),
  }))
}
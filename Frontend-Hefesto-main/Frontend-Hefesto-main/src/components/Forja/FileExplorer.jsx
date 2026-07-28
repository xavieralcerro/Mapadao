import { useState } from 'react'
import { PiFolderFill, PiFolderOpenFill, PiFileCodeFill } from 'react-icons/pi'
import './FileExplorer.css'

function sortNodes(children) {
  return children.slice().sort((a, b) => {
    if (a.type !== b.type) return a.type === 'folder' ? -1 : 1
    return a.name.localeCompare(b.name)
  })
}

function FileNode({ node, depth, selectedPath, onSelectFile }) {
  const [isOpen, setIsOpen] = useState(true)

  if (node.type === 'file') {
    const isActive = node.path === selectedPath
    return (
      <div
        className={'hf-explorer-file' + (isActive ? ' hf-explorer-file-active' : '')}
        style={{ paddingLeft: 12 + depth * 14 }}
        onClick={() => onSelectFile(node)}
      >
        <PiFileCodeFill className="hf-explorer-icon" />
        <span>{node.name}</span>
      </div>
    )
  }

  return (
    <div>
      <div
        className="hf-explorer-folder"
        style={{ paddingLeft: 12 + depth * 14 }}
        onClick={() => setIsOpen((o) => !o)}
      >
        {isOpen ? (
          <PiFolderOpenFill className="hf-explorer-icon" />
        ) : (
          <PiFolderFill className="hf-explorer-icon" />
        )}
        <span>{node.name}</span>
      </div>
      {isOpen &&
        sortNodes(node.children).map((child) => (
          <FileNode
            key={child.path}
            node={child}
            depth={depth + 1}
            selectedPath={selectedPath}
            onSelectFile={onSelectFile}
          />
        ))}
    </div>
  )
}

// tree viene de utils/buildFileTree.js
function FileExplorer({ tree, selectedPath, onSelectFile }) {
  if (!tree || tree.children.length === 0) {
    return <p className="hf-explorer-empty">Cargá una carpeta para empezar a trabajar.</p>
  }

  return (
    <div className="hf-explorer">
      {sortNodes(tree.children).map((child) => (
        <FileNode
          key={child.path}
          node={child}
          depth={0}
          selectedPath={selectedPath}
          onSelectFile={onSelectFile}
        />
      ))}
    </div>
  )
}

export default FileExplorer
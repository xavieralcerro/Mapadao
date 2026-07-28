import './CodeEditorPane.css'

function CodeEditorPane({ selectedFile, onChangeContent }) {
  return (
    <div className="hf-editor-pane">
      <div className="hf-editor-tab">
        {selectedFile ? selectedFile.path : 'Ningún archivo abierto'}
      </div>

      {!selectedFile && (
        <div className="hf-editor-placeholder">
          Seleccioná un archivo del explorador para editarlo acá.
        </div>
      )}

      {selectedFile && (
        <textarea
          className="hf-editor-textarea"
          value={selectedFile.content}
          onChange={(e) => onChangeContent(e.target.value)}
          spellCheck={false}
        />
      )}
    </div>
  )
}

export default CodeEditorPane
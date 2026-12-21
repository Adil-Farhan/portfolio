import HeroPicture from './HeroPicture'

const files = [
  {
    name: 'Profile.cs',
    comment: '// Enterprise software since 2017',
    rows: [
      ['Role', 'Senior .NET Engineer'],
      ['Focus', 'Backend & architecture'],
      ['Location', 'Lahore, PK'],
    ],
    link: '#experience',
    action: 'View career history',
  },
  {
    name: 'RagPipeline.cs',
    comment: '// Workout knowledge assistant prototype',
    rows: [
      ['Ingest', 'Markdown documents'],
      ['Index', 'Embeddings in Qdrant'],
      ['Retrieve', 'Similar passages'],
      ['Model', 'Local Ollama'],
    ],
    link: '/projects#ai-workout-logger',
    action: 'Read the RAG case study',
  },
]

export default function CodePreview() {
  return (
    <div className="code-window">
      <div className="code-title">
        <span className="window-dots" aria-hidden="true"><i /><i /><i /></span>
        portfolio / src
        <span className="code-language">C#</span>
      </div>
      <fieldset className="code-editor">
        <legend className="visually-hidden">Code previews</legend>
        {files.map(({ name }, index) => (
          <input className="code-choice" key={name} type="radio" name="code-preview" id={`code-file-${index}`} defaultChecked={index === 0} />
        ))}
        <div className="code-files">
          {files.map(({ name }, index) => (
            <label htmlFor={`code-file-${index}`} key={name}>{name}</label>
          ))}
        </div>
        <div className="code-body">
          {files.map((file, index) => (
            <div className="code-panel" key={file.name}>
              <div className="code-listing">
                <p className="code-comment">{file.comment}</p>
                <p><span className="syntax-keyword">var</span> <span className="syntax-name">{index === 0 ? 'engineer' : 'pipeline'}</span> = <span className="syntax-keyword">new</span></p>
                <p>{'{'}</p>
                {file.rows.map(([key, value]) => (
                  <p className="code-property" key={key}>{key} = <span>&quot;{value}&quot;</span>,</p>
                ))}
                <p>{'};'}</p>
              </div>
              <a className="code-link" href={file.link}>{file.action} <span aria-hidden="true">↗</span></a>
            </div>
          ))}
        </div>
      </fieldset>
      <div className="code-profile">
        <span className="code-avatar"><HeroPicture variant="engineer" decorative /></span>
        <div><strong>Adil Farhan</strong><p>Technical Lead · Lahore, Pakistan</p></div>
      </div>
    </div>
  )
}

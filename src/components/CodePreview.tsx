'use client'

import { useState } from 'react'
import Image from 'next/image'
import { profileImage } from '@/app/site-metadata'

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
  const [active, setActive] = useState(0)
  const file = files[active]

  return (
    <div className="code-window">
      <div className="code-title">
        <span className="window-dots" aria-hidden="true"><i /><i /><i /></span>
        portfolio / src
        <span className="code-language">C#</span>
      </div>
      <div className="code-files" role="group" aria-label="Code previews">
        {files.map(({ name }, index) => (
          <button type="button" aria-pressed={active === index} key={name} onClick={() => setActive(index)}>{name}</button>
        ))}
      </div>
      <div className="code-body">
        <div className="code-listing" key={file.name}>
          <p className="code-comment">{file.comment}</p>
          <p><span className="syntax-keyword">var</span> <span className="syntax-name">{active === 0 ? 'engineer' : 'pipeline'}</span> = <span className="syntax-keyword">new</span></p>
          <p>{'{'}</p>
          {file.rows.map(([key, value]) => (
            <p className="code-property" key={key}>{key} = <span>&quot;{value}&quot;</span>,</p>
          ))}
          <p>{'};'}</p>
        </div>
        <a className="code-link" href={file.link}>{file.action} <span aria-hidden="true">↗</span></a>
      </div>
      <div className="code-profile">
        <span className="code-avatar"><Image {...profileImage} alt="" /></span>
        <div><strong>Adil Farhan</strong><p>Technical Lead · Lahore, Pakistan</p></div>
      </div>
    </div>
  )
}

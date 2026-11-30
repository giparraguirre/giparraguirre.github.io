import type { WriteUpContent } from '../writeups'
import Panel from './Panel'

export default function WriteUp({ writeup }: { writeup: WriteUpContent }) {
  const { slug, title, note, sections, diagram: Diagram } = writeup
  return (
    <main className="wrap section last writeup">
      <a className="btn back" href="#projects">
        &lt; back to projects
      </a>
      <h1>{title}</h1>
      <p className="note">{note}</p>
      {Diagram && (
        <div className="px">
          <Diagram />
        </div>
      )}
      {sections.map((s, i) => (
        <Panel key={s.heading} title={`${slug}/${String(i + 1).padStart(2, '0')}`} bodyClassName="writeup-body">
          <h2>{s.heading}</h2>
          {s.body.split('\n\n').map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Panel>
      ))}
    </main>
  )
}

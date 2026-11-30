import { ArrowHead, Arrows, Box, type Line } from './diagramParts'

const indexX = [80, 270, 460]

const requests: Line[] = [
  // browser -> search server
  [340, 86, 340, 130],
  // search server -> documents DB and LLM
  [270, 158, 200, 158],
  [410, 158, 480, 158],
  // search server -> index servers
  ...indexX.map((x): Line => [340, 186, x + 70, 250]),
]

// pipeline -> index servers, drawn dashed because it happens ahead of time
const offline: Line[] = indexX.map((x, i): Line => [290 + i * 50, 360, x + 70, 306])

export default function SearchEngineDiagram() {
  return (
    <svg className="diagram search-diagram" viewBox="0 0 680 470" width="100%" role="img" shapeRendering="crispEdges">
      <title>Search engine architecture</title>
      <desc>
        The Browser sends a query and weight to the Search server. The Search server fans out to three Index servers, which
        rank with tf-idf and PageRank, and merges their results. It reads titles, URLs and summaries from the Documents DB
        and asks an Ollama LLM to summarize the top 3 results. A MapReduce pipeline builds the three index segments offline.
      </desc>
      <rect className="bg" width="680" height="470" />
      <ArrowHead id="se-arrow" />
      <Arrows lines={requests} head="se-arrow" />
      <Arrows lines={offline} head="se-arrow" dashed />

      <Box x={270} y={30} title="Browser" sub="query + weight" />
      <Box x={60} y={130} title="Documents DB" sub="title, URL, summary" />
      <Box x={270} y={130} title="Search server" sub="fans out, merges" worker />
      <Box x={480} y={130} title="Ollama LLM" sub="summarizes top 3" worker />
      {indexX.map((x, i) => (
        <Box key={x} x={x} y={250} title={`Index server ${i}`} sub="tf-idf + PageRank" worker />
      ))}
      <Box x={240} y={360} w={200} title="MapReduce pipeline" sub="builds 3 index segments" />

      <g className="legend">
        <rect className="box" x={80} y={440} width={14} height={14} />
        <text x={102} y={453}>
          clients and data
        </text>
        <rect className="box worker" x={300} y={440} width={14} height={14} />
        <text x={322} y={453}>
          servers
        </text>
        <line className="arrow dashed" x1={440} y1={447} x2={490} y2={447} markerEnd="url(#se-arrow)" />
        <text x={500} y={453}>
          built offline
        </text>
      </g>
    </svg>
  )
}

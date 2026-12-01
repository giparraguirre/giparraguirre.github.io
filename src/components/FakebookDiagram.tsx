import { ArrowHead, Arrows, Box, Legend, type Line } from './diagramParts'

const arrows: Line[] = [
  // driver -> query method
  [150, 86, 150, 190],
  // query method -> database (SQL)
  [220, 204, 460, 204],
  // database -> query method (rows)
  [460, 232, 220, 232],
  // query method -> result objects
  [150, 246, 150, 350],
]

export default function FakebookDiagram() {
  return (
    <svg className="diagram" viewBox="0 0 680 470" width="100%" role="img" shapeRendering="crispEdges">
      <title>Fakebook JDBC query flow</title>
      <desc>
        The course-provided driver program calls into a Java query method that I wrote. The method sends SQL to an Oracle
        database through JDBC, reads the returned rows, and packs them into course-provided result objects.
      </desc>
      <rect className="bg" width="680" height="470" />
      <ArrowHead id="fb-arrow" />
      <Arrows lines={arrows} head="fb-arrow" />
      <Box x={80} y={30} title="Driver program" sub="runs the queries" />
      <Box x={80} y={190} title="Query method" sub="Java + SQL" worker />
      <Box x={460} y={190} title="Oracle database" sub="course dataset" />
      <Box x={80} y={350} title="Result objects" sub="provided types" />
      <text x={340} y={192}>
        SQL over JDBC
      </text>
      <text x={340} y={258}>
        rows
      </text>
      <Legend neutral="course-provided" worker="my work" />
    </svg>
  )
}

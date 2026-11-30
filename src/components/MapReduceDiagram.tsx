import { ArrowHead, Arrows, Box, Legend, type Line } from './diagramParts'

const mapperX = [80, 270, 460]
const reducerX = [175, 365]

const arrows: Line[] = [
  // input -> manager
  [220, 58, 270, 58],
  // manager -> mappers
  ...mapperX.map((x): Line => [340, 86, x + 70, 130]),
  // shuffle: every mapper to every reducer, endpoints spread along each top edge
  ...reducerX.flatMap((r) => mapperX.map((m, i): Line => [m + 70, 186, r + 30 + i * 40, 250])),
  // reducers -> output
  [245, 306, 290, 360],
  [435, 306, 390, 360],
]

export default function MapReduceDiagram() {
  return (
    <svg className="diagram" viewBox="0 0 680 470" width="100%" role="img" shapeRendering="crispEdges">
      <title>MapReduce data flow</title>
      <desc>
        Input files are split into tasks and handed to the Manager, which assigns them to three Mappers. Each Mapper maps,
        partitions and sorts its data and sends it to both Reducers. The Reducers merge and reduce, then write part
        files to the output directory.
      </desc>
      <rect className="bg" width="680" height="470" />
      <ArrowHead id="mr-arrow" />
      <Arrows lines={arrows} head="mr-arrow" />
      <Box x={80} y={30} title="Input files" sub="split into tasks" />
      <Box x={270} y={30} title="Manager" sub="assigns tasks" />
      {mapperX.map((x, i) => (
        <Box key={x} x={x} y={130} title={`Mapper ${i + 1}`} sub="map, partition, sort" worker />
      ))}
      {reducerX.map((x, i) => (
        <Box key={x} x={x} y={250} title={`Reducer ${i + 1}`} sub="merge + reduce" worker />
      ))}
      <Box x={240} y={360} w={200} title="Output directory" sub="part files" />
      <Legend neutral="Manager and files" worker="Workers" />
    </svg>
  )
}

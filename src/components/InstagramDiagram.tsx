import { ArrowHead, Arrows, Box, Legend, type Line } from './diagramParts'

const arrows: Line[] = [
  // React feed -> REST API
  [150, 86, 150, 190],
  // server-rendered pages -> Jinja views
  [510, 86, 510, 190],
  // REST API and views -> database
  [150, 246, 220, 350],
  [470, 246, 280, 350],
  // views -> uploaded images
  [530, 246, 530, 350],
]

export default function InstagramDiagram() {
  return (
    <svg className="diagram" viewBox="0 0 680 470" width="100%" role="img" shapeRendering="crispEdges">
      <title>Instagram clone architecture</title>
      <desc>
        The React feed sends requests to a REST API. Server-rendered pages submit forms to Jinja views. The API and the
        views are both part of one Flask app and share a SQLite database. The views also save and delete image files.
      </desc>
      <rect className="bg" width="680" height="470" />
      <ArrowHead id="ig-arrow" />
      <Arrows lines={arrows} head="ig-arrow" />
      <Box x={80} y={30} title="React feed" sub="home page" />
      <Box x={420} y={30} w={180} title="Other pages" sub="rendered on server" />
      <Box x={80} y={190} title="REST API" sub="JSON" worker />
      <Box x={440} y={190} title="Jinja views" sub="HTML" worker />
      <Box x={180} y={350} title="SQLite" sub="shared database" />
      <Box x={460} y={350} title="Image files" sub="uploads" />
      <text x={215} y={142}>
        API requests
      </text>
      <text x={570} y={142}>
        form posts
      </text>
      <Legend neutral="browser and data" worker="Flask app" />
    </svg>
  )
}

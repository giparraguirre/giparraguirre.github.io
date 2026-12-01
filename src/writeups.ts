import type { ComponentType } from 'react'
import FakebookDiagram from './components/FakebookDiagram'
import InstagramDiagram from './components/InstagramDiagram'
import MapReduceDiagram from './components/MapReduceDiagram'
import SearchEngineDiagram from './components/SearchEngineDiagram'

export type WriteUpContent = {
  slug: string
  title: string
  note: string
  // a blank line in body starts a new paragraph
  sections: { heading: string; body: string }[]
  diagram?: ComponentType
}

const note = 'Course project. Source code is private per course policy and is not published.'

export const writeups: WriteUpContent[] = [
{
  slug: 'mapreduce',
  title: 'MapReduce',
  note,
  diagram: MapReduceDiagram,
  sections: [
    {
      heading: 'Overview',
      body: 'A MapReduce framework in Python, built on my own as a course project. The course provided starter code. I wrote the Manager and Worker, and later diagnosed and fixed a heartbeat bug with AI assistance.\n\nA job is split into map tasks that turn input into key and value pairs, and reduce tasks that combine the values for each key. A Manager hands these tasks to a set of Workers.',
    },
    {
      heading: 'Architecture',
      body: 'The Manager and Workers exchange JSON messages over TCP, and Workers send UDP heartbeats every 2 seconds. Jobs run one at a time in arrival order, and reduce starts only after every map task is done. Both sides are multithreaded, with no locks on shared state.',
    },
    {
      heading: 'Engineering problems',
      body: 'Large output: the assignment specified choosing each key’s partition file by an MD5 hash. The map stage streams each line to that file, so output never piles up in memory.\n\nSorted input: each partition file is sorted with the system sort command, then reducers lazily merge the sorted files.',
    },
    {
      heading: 'Fault tolerance',
      body: 'A Worker silent for more than 10 seconds is marked dead, and its task is queued again for another Worker.\n\nAfter the course, I diagnosed and fixed, with AI assistance, a bug where heartbeats never reached the Manager. This page describes the fixed code.\n\nRecovery is partial. One longer job crashed the Manager’s message thread, and I don’t know the cause or whether it still happens. Some connection failures and late messages are not handled, and the Manager is a single point of failure.',
    },
    {
      heading: 'Testing',
      body: 'The course tests passed but missed the heartbeat bug: mocked connections hid it, and test jobs were too short to trigger the timeout. I checked the fix against tests written with AI assistance.',
    },
    {
      heading: 'What I would improve',
      body: 'First, make the Manager survive unexpected messages and failed connections. Then add locking around shared state, and fix a deadlock that large reducer output can cause.',
    },
  ],
},
  {
    slug: 'search-engine',
    title: 'Search Engine',
    note,
    diagram: SearchEngineDiagram,
    sections: [
      {
        heading: 'Overview',
        body: 'A search engine over 3,062 Wikipedia pages, built on my own as a university course project. The course provided the crawl, PageRank values, tests, and a few starter files.\n\nA user types a query and gets the top ten pages. A page must contain every meaningful query word, and is ranked by a mix of text similarity (tf-idf) and link popularity (PageRank) that the user can adjust with a slider.',
      },
      {
        heading: 'Architecture',
        body: 'A chain of MapReduce jobs in Python turns raw HTML into an inverted index, a map from words to pages, split into three segments. Three Flask index servers each search one segment. A Flask search server queries all three in parallel, merges the results, and renders the page.',
      },
      {
        heading: 'Engineering problems',
        body: 'Comparable scores: as the spec required, I compute statistics about the whole collection before splitting the index, so results from different servers can be merged directly.\n\nParallel queries: the search server uses one thread per index server and merges their sorted results, stopping after ten.',
      },
      {
        heading: 'Testing',
        body: 'All 30 course tests pass.',
      },
      {
        heading: 'What I would improve',
        body: 'The system is built for light use on one machine. If an index server fails or times out, the search page shows results from the others without saying any are missing, so I would tell users when results are partial. I would also compute document weights once at startup so it can handle more simultaneous searches.',
      },
    ],
  },
  {
    slug: 'fakebook-jdbc',
    title: 'Fakebook JDBC',
    note,
    diagram: FakebookDiagram,
    sections: [
      {
        heading: 'Overview',
        body: 'A database course project, built on my own. The course provided the Java/JDBC framework, result types and an example query. I wrote nine query methods that run SQL against a synthetic social network in Oracle.\n\nOne suggests matches: same-gender users who are not friends, are tagged in the same photo and were born within a given number of years of each other. Another suggests friends by counting mutual friends.',
      },
      {
        heading: 'Architecture',
        body: 'The course-provided driver program calls each query method. My method sends SQL to Oracle through JDBC, reads the returned rows and packs them into course-provided result objects.',
      },
      {
        heading: 'Engineering problems',
        body: 'One-way friendships: each pair is stored only once, so queries have to check both directions. For friend suggestions I used a temporary two-way view, an approach the spec suggested.\n\nDivision of work: filtering, grouping and ranking happen in the database.',
      },
      {
        heading: 'Testing',
        body: 'I ran all nine queries against the course Oracle database. All matched the expected output and finished within the course’s 90-second limit.',
      },
      {
        heading: 'What I would improve',
        body: 'Three queries make an extra database call for every result row. I would try a single query for each and time both versions, since an expensive join or subquery can be slower than looping in Java. I would also add my own edge-case tests, such as users with missing birth dates or states with no events, rather than relying on the course tests alone.',
      },
    ],
  },
  {
    slug: 'instagram-clone',
    title: 'Instagram Clone',
    note,
    diagram: InstagramDiagram,
    sections: [
      {
        heading: 'Overview',
        body: 'An Instagram-style photo-sharing web app, built by a team of three as a university course project. The course provided the tests and tool configuration. The home feed is a React app with infinite scroll, double-click to like, and likes and comments without a page reload.\n\nWe worked on everything together. My work included live-updating timestamps and comment deletion in the feed, REST API authentication, the SQLite schema, most of the SQL behind the server-rendered pages, and helping deploy the app to AWS EC2 behind nginx.',
      },
      {
        heading: 'Architecture',
        body: 'One Flask app serves two kinds of pages. The home page loads a React feed that gets its data from a JSON REST API, while the other pages are rendered on the server. Both share one SQLite database, and uploaded images are stored as files.\n\nThe feed fetches a list of ten posts at a time, then each post loads its own details. The API accepts a login session cookie or HTTP Basic credentials.',
      },
      {
        heading: 'Engineering problems',
        body: 'Stable scrolling: new uploads could shift posts between pages, so each next-page link remembers the newest post from the first request and ignores later ones.\n\nStale responses: on initial loads, the feed drops a response that arrives after its component is removed or its URL changes.\n\nRepeat likes: liking an already-liked post returns the existing like instead of adding another.',
      },
      {
        heading: 'Testing',
        body: 'All 23 Python tests, covering the API, scripts and code style, passed in a recent check.',
      },
      {
        heading: 'What I would improve',
        body: 'First, validate API input, since some bad requests cause server errors. Then close two gaps: deleting a post can make scrolling skip another, and two simultaneous requests could store the same like twice. I would also return post details with the list to avoid one request per post.',
      },
    ],
  },
]

import type { ComponentType } from 'react'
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

const note = 'Course project. Source code is private per course policy and available to interviewers on request.'

export const writeups: WriteUpContent[] = [
  {
    slug: 'mapreduce',
    title: 'MapReduce',
    note,
    diagram: MapReduceDiagram,
    sections: [
      {
        heading: 'Overview',
        body: 'A MapReduce framework in Python, built as a course project. A job is split into map tasks that turn input into key and value pairs, and reduce tasks that combine the values for each key. A Manager hands these tasks to a set of Workers.',
      },
      {
        heading: 'Architecture',
        body: 'The Manager and Workers exchange JSON messages over TCP, and Workers send UDP heartbeats every 2 seconds. Jobs run one at a time in arrival order, and reduce starts only after every map task is done. Both sides are multithreaded, with no locks on shared state.',
      },
      {
        heading: 'Engineering problems',
        body: 'Large output: the map stage streams each line to a partition file chosen by an MD5 hash of its key, so output never piles up in memory.\n\nSorted input: each partition file is sorted with the system sort command, then reducers lazily merge the sorted files.\n\nClean shutdown: socket listeners wake every second to check a stop flag, so they can exit without busy-waiting.',
      },
      {
        heading: 'Fault tolerance',
        body: 'A Worker silent for more than 10 seconds is marked dead and its task is queued again. After the course, it turned out heartbeats never reached the Manager. This was fixed with AI assistance, and this page describes the fixed code.\n\nRecovery is partial. Jobs completed correctly after a Worker was killed during map or reduce (three of three runs each), but one longer job crashed the Manager’s message thread for an unknown reason. Some connection failures and late messages are not handled, and the Manager is a single point of failure.',
      },
      {
        heading: 'Testing',
        body: 'Passing tests missed the heartbeat bug: mocked connections hid it, and test jobs were too short to trigger the timeout. Running real processes and killing Workers showed how recovery actually behaves.',
      },
      {
        heading: 'What I would improve',
        body: 'First, make the Manager survive unexpected messages and failed connections. Then lock the shared state, and fix a deadlock that large reducer output can cause.',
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
        body: 'A scalable search engine over a Wikipedia crawl, with a MapReduce pipeline that builds an inverted index, REST index servers, and a search server with a web UI.',
      },
      {
        heading: 'Indexing pipeline',
        body: 'Chained MapReduce jobs clean and tokenize the crawl, remove stop words, and compute tf-idf statistics. Output is split into three segments by document ID.',
      },
      {
        heading: 'Index servers',
        body: 'Each Flask server loads one segment plus PageRank data into memory and serves ranked hits through a REST endpoint. Multi-word queries require every term to match.',
      },
      {
        heading: 'Ranking',
        body: 'Cosine similarity over tf-idf vectors is blended with PageRank using a user-adjustable weight: score = w x PageRank + (1 - w) x similarity.',
      },
      {
        heading: 'Search server',
        body: 'Queries all index servers concurrently in threads, merges the ranked results, and renders paginated pages with titles and summaries from a SQLite document store. A retrieval-augmented summary of the top results loads asynchronously so the page renders first.',
      },
      {
        heading: 'What I learned',
        // TODO(fill in): what you learned
        body: '[TODO: what I learned]',
      },
    ],
  },
]

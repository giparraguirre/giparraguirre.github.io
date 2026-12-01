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
        body: 'A search engine over 3,062 Wikipedia pages, built on my own as a university course project. The course provided the crawl, PageRank values, tests, and some starter code.\n\nA user types a query and gets the top ten pages. A page must contain every meaningful query word, and is ranked by a mix of text similarity (tf-idf) and link popularity (PageRank) that the user can adjust with a slider.',
      },
      {
        heading: 'Architecture',
        body: 'A chain of MapReduce jobs in Python turns raw HTML into an inverted index, a map from words to pages, split into three segments. Three Flask index servers each search one segment. A Flask search server queries all three in parallel, merges the results, and renders the page.',
      },
      {
        heading: 'Engineering problems',
        body: 'Comparable scores: statistics about the whole collection are computed before the index is split, so results from different servers can be merged directly.\n\nParallel queries: the search server uses one thread per index server and merges their sorted results, stopping after ten.',
      },
      {
        heading: 'Testing and next steps',
        body: 'All 30 course tests pass. The system is built for light use on one machine. Next, I would compute document weights once at startup so it can handle more simultaneous searches, and tell users when results are partial.',
      },
    ],
  },
]

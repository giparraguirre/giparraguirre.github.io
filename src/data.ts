export const profile = {
  name: 'Gianmarco Iparraguirre',
  university: 'University of Michigan',
  year: '2026',
  headline: 'a computer science graduate',
  intro:
    'Aspiring software engineer passionate about problem-solving and building practical applications. Looking for opportunities to gain hands-on experience, learn from others, and grow as an engineer.',
  interests: 'software engineering · fintech · ai & emerging technologies',
  status: 'open to internships and new-grad roles',
  domain: 'giparraguirre.github.io',
}

export type Project = {
  id: string
  title: string
  description: string
  tags: string[]
  href?: string
  slug?: string
  linkLabel?: string
  icon: 'grid' | 'search' | 'mapreduce'
}

export const projects: Project[] = [
  {
    id: '01_project',
    title: 'Project One',
    description: 'A software development project showcasing problem-solving, application design, and implementation.',
    tags: ['Software Engineering', 'Problem Solving'],
    href: '#',
    icon: 'grid',
  },
  {
    id: '02_search_engine',
    title: 'Search Engine',
    description: 'A search engine over about 3,000 Wikipedia pages, built as a university course project. A MapReduce pipeline builds a three-segment inverted index, three Flask index servers rank matches using tf-idf similarity blended with precomputed PageRank, and a Flask web app queries them in parallel and merges the top results.',
    tags: ['Python', 'Flask', 'MapReduce'],
    slug: 'search-engine',
    linkLabel: 'read write-up',
    icon: 'search',
  },
  {
    id: '03_mapreduce',
    title: 'MapReduce',
    description: 'A multithreaded MapReduce framework in Python. A Manager distributes map and reduce tasks to Workers over TCP, uses UDP heartbeats to detect failed Workers, and reassigns their tasks.',
    tags: ['Python', 'Multithreading', 'Distributed Systems'],
    slug: 'mapreduce',
    linkLabel: 'read write-up',
    icon: 'mapreduce',
  },
];

export const inventory = [
  { title: 'languages', items: ['Python', 'Java', 'C / C++', 'JavaScript', 'TypeScript', 'SQL'] },
  { title: 'tools', items: ['Git', 'Flask', 'React', 'AWS', 'VS Code', 'Claude Code'] },
  { title: 'coursework', items: ['Data Structures and Algorithms', 'Web Systems', 'Database Management Systems', 'Software Engineering', 'Intro to Computer Organization', 'Foundations of Computer Science'] },
]

export const links = [
  { label: 'email', href: 'mailto:giparraguirre14@gmail.com' },
  { label: 'github', href: 'https://github.com/giparraguirre' },
  { label: 'linkedin', href: 'https://www.linkedin.com/in/gianmarcoiparraguirre/' },
  { label: 'resume.pdf', href: './resume.pdf' },
]

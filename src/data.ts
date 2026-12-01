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
  icon: 'fakebook' | 'search' | 'mapreduce' | 'instagram'
}

export const projects: Project[] = [
  {
    id: '01_search_engine',
    title: 'Search Engine',
    description: 'A search engine over about 3,000 Wikipedia pages, built solo as a course project. Three Flask index servers rank matches using tf-idf and PageRank, and a Flask web app queries them in parallel and merges the top results.',
    tags: ['Python', 'Flask', 'MapReduce'],
    slug: 'search-engine',
    linkLabel: 'read write-up',
    icon: 'search',
  },
  {
    id: '02_mapreduce',
    title: 'MapReduce',
    description: 'A multithreaded MapReduce framework in Python, built solo as a course project from starter code. A Manager sends map and reduce tasks to Workers over TCP and uses UDP heartbeats to reassign tasks from failed Workers.',
    tags: ['Python', 'Multithreading', 'Distributed Systems'],
    slug: 'mapreduce',
    linkLabel: 'read write-up',
    icon: 'mapreduce',
  },
  {
    id: '03_instagram_clone',
    title: 'Instagram Clone',
    description: 'A photo-sharing web app built by a team of three as a course project. A React feed on a Flask REST API supports infinite scroll, and likes and comments without a page reload.',
    tags: ['React', 'Flask', 'REST API'],
    slug: 'instagram-clone',
    linkLabel: 'read write-up',
    icon: 'instagram',
  },
  {
    id: '04_fakebook_jdbc',
    title: 'Fakebook JDBC',
    description: 'Nine Java/JDBC queries over an Oracle social-network dataset, built solo as a database course project. All nine matched the expected output, including friend suggestions ranked by mutual-friend count.',
    tags: ['Java', 'JDBC', 'SQL'],
    slug: 'fakebook-jdbc',
    linkLabel: 'read write-up',
    icon: 'fakebook',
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

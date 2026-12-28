// Add a new day at the bottom. url: the item page (leave out until it exists)
// state: 'now' (asking), 'next' (coming), 'dead' (killed), 'real' (being built)
const X_URL = 'https://x.com/mzuckerbroke'
const DAYS = [
  { n: 0, title: 'Hello, I\'m broke', text: 'No product yet. Just me, a laptop and a question: what annoyed you today?', state: 'now' },
  { n: 1, title: 'Could be yours', text: 'Reply on X with something that annoyed you. I pick one and build it.', state: 'next' },
  { n: 2, title: 'Still empty', text: '', state: 'next' },
  { n: 3, title: 'Also empty', text: '', state: 'next' },
]

export interface Review {
  id: string
  source: 'google' | 'facebook'
  author: string
  authorImage?: string
  rating: number
  text: string
  date: string
  replied: boolean
  reply?: string
  replyDate?: string
}

export const mockReviews: Review[] = [
  {
    id: '1',
    source: 'google',
    author: 'Anna Lindqvist',
    rating: 5,
    text: 'Fantastisk service! Klippningen blev precis som jag ville ha den. Sara var jättetrevlig och lyssnade verkligen på vad jag ville ha. Kommer definitivt tillbaka!',
    date: '2024-01-25',
    replied: false,
  },
  {
    id: '2',
    source: 'google',
    author: 'Erik Johansson',
    rating: 4,
    text: 'Bra mat och trevlig personal. Lite lång väntetid på maten, men det var värt väntan. Pastan var utsökt!',
    date: '2024-01-24',
    replied: false,
  },
  {
    id: '3',
    source: 'facebook',
    author: 'Maria Svensson',
    rating: 2,
    text: 'Tyvärr väldigt besviken på mitt besök. Väntetiden var över en timme trots att jag hade bokat tid. Personalen verkade stressad och resultatet blev inte alls som jag hade hoppats. Förväntar mig bättre för det priset.',
    date: '2024-01-23',
    replied: false,
  },
  {
    id: '4',
    source: 'google',
    author: 'Johan Bergström',
    rating: 5,
    text: 'Bästa pizzan i stan! Knaprig botten och generösa pålägg. Leveransen kom snabbt och maten var fortfarande varm. 10/10!',
    date: '2024-01-22',
    replied: true,
    reply: 'Tack så mycket Johan! Vi är jätteglada att du gillade pizzan. Välkommen tillbaka!',
    replyDate: '2024-01-22',
  },
  {
    id: '5',
    source: 'facebook',
    author: 'Lisa Andersson',
    rating: 3,
    text: 'Helt okej. Inget speciellt men inget dåligt heller. Prisvärt för vad man får.',
    date: '2024-01-21',
    replied: false,
  },
  {
    id: '6',
    source: 'google',
    author: 'Mikael Ström',
    rating: 1,
    text: 'Mycket dålig upplevelse. Maten var kall och servitören var otrevlig. Kommer aldrig tillbaka.',
    date: '2024-01-20',
    replied: false,
  },
  {
    id: '7',
    source: 'google',
    author: 'Emma Karlsson',
    rating: 5,
    text: 'Underbar atmosfär och fantastisk mat! Perfekt för en romantisk middag. Desserten var himmelsk - chokladfonduén måste provas!',
    date: '2024-01-19',
    replied: true,
    reply: 'Vad roligt att höra Emma! Chokladfonduén är verkligen en favorit. Vi hoppas se dig igen snart!',
    replyDate: '2024-01-19',
  },
  {
    id: '8',
    source: 'facebook',
    author: 'Anders Nilsson',
    rating: 4,
    text: 'Professionellt bemötande och snabbt utfört arbete. Priset var rimligt. Rekommenderas!',
    date: '2024-01-18',
    replied: false,
  },
]

export const businessStats = {
  totalReviews: 156,
  averageRating: 4.2,
  responseRate: 68,
  avgResponseTime: '2.4 dagar',
  ratingTrend: [4.0, 4.1, 4.3, 4.2, 4.4, 4.2],
  reviewsByRating: {
    5: 78,
    4: 42,
    3: 18,
    2: 12,
    1: 6,
  },
}

// File system structure for the Mac OS desktop

export const fileSystem = {
  desktop: [
    { id: 'about-me', name: 'About Me', type: 'folder' },
    { id: 'projects', name: 'Projects', type: 'folder' },
    { id: 'github', name: 'GitHub', type: 'alias', url: 'https://github.com/aaronbatchelder' },
    { id: 'linkedin', name: 'LinkedIn', type: 'alias', url: 'https://linkedin.com/in/aaronbatchelder' },
    { id: 'games', name: 'Games', type: 'folder' },
  ],

  folders: {
    'about-me': {
      name: 'About Me',
      items: [
        { id: 'bio', name: 'Bio', type: 'document', content: 'bio' },
        { id: 'photo', name: 'Photo', type: 'picture', content: 'photo' },
        { id: 'contact', name: 'Contact', type: 'document', content: 'contact' },
      ]
    },
    'projects': {
      name: 'Projects',
      items: [
        { id: 'probablynotsmart', name: 'probablynotsmart.ai', type: 'alias', url: 'https://probablynotsmart.ai' },
        { id: 'letsprotoflow', name: 'letsprotoflow.com', type: 'alias', url: 'https://letsprotoflow.com' },
        { id: 'shellmail', name: 'shellmail.ai', type: 'alias', url: 'https://shellmail.ai' },
        { id: 'productcasestudies', name: 'productcasestudies.com', type: 'alias', url: 'https://productcasestudies.com' },
        { id: 'smarterdomainsearch', name: 'Smarter Domain Search', type: 'alias', url: 'https://smarterdomainsearch.com' },
        { id: 'last-transmission', name: 'Last Transmission', type: 'alias', url: 'https://last-transmission-ten.vercel.app' },
      ]
    },
    'subscribe': {
      name: 'Subscribe',
      items: [
        { id: 'newsletter', name: 'Newsletter', type: 'form', content: 'newsletter' },
        { id: 'why-subscribe', name: 'Why Subscribe', type: 'document', content: 'whySubscribe' },
      ]
    },
    'games': {
      name: 'Games',
      items: [
        { id: 'brick-breaker', name: 'Brick Breaker', type: 'game' },
        { id: 'minesweeper', name: 'Minesweeper', type: 'minesweeper' },
        { id: 'snake', name: 'Snake', type: 'snake' },
        { id: 'high-scores', name: 'High Scores', type: 'document', content: 'highScores' },
        { id: 'game-readme', name: 'Read Me', type: 'document', content: 'gameReadme' },
      ]
    },
    'macintosh-hd': {
      name: 'Macintosh HD',
      items: [
        { id: 'about-me-alias', name: 'About Me', type: 'folder-alias', target: 'about-me' },
        { id: 'projects-alias', name: 'Projects', type: 'folder-alias', target: 'projects' },
        { id: 'subscribe-alias', name: 'Subscribe', type: 'folder-alias', target: 'subscribe' },
        { id: 'games-alias', name: 'Games', type: 'folder-alias', target: 'games' },
      ]
    },
    'trash': {
      name: 'Trash',
      items: []
    }
  },

  documents: {
    bio: {
      title: 'Bio',
      content: `Hi there 👋! I'm Aaron Batchelder. Thanks for stopping by and feel free to say hi! Oh, and don't forget to check out the Games folder before you leave. There are a few classics in there.

I'm a builder-first product leader with 15+ years of shipping products people actually use. Today I'm Chief Product Officer at Becoming You Labs, where I work on an AI-native team and ship PRs every day across design, product and engineering. I design, spec and ship with AI agents, end to end.

Before that, I spent five years as Head of Product at Teachable, a creator economy platform that's powered $2B+ in sales, leading eight product teams across commerce, trust and safety, growth and APIs.

Earlier, I founded Social Mason, which passed 7 million downloads before it was acquired, and co-founded Laughable, once the highest-rated podcast app in the App Store. I also ran WeWork's global conference room and desk booking product, and worked on products for TB12, Hibbett Sports and Vanguard at Prolific Interactive.

I still build on nights and weekends, usually after my toddler goes to bed, with my llama friends (LLMs). Lately that's mostly tools for AI agents, like ShellMail (email inboxes for agents). You'll find them in the Projects folder, and I share what I learn along the way on the blog.

Outside of work, you'll find me foraging wild apples in the fall or hanging with my family.

Feel free to reach out any time at aaronmb7@gmail.com.`
    },

    contact: {
      title: 'Contact',
      content: `Get in touch:

Email: aaronmb7@gmail.com
LinkedIn: linkedin.com/in/aaronbatchelder
GitHub: github.com/aaronbatchelder

Feel free to reach out about product,
side projects, or just to say hi!`
    },


    whySubscribe: {
      title: 'Why Subscribe',
      content: `WHY SUBSCRIBE?

Join my newsletter for:

• Product management insights
• Building in public updates
• Side project progress
• Occasional cocktail recipes

No spam. Unsubscribe anytime.

One email per week, max.`
    },

    highScores: {
      title: 'High Scores',
      content: `BRICK BREAKER HIGH SCORES

1. AAA ........ 10000
2. BBB ........  8500
3. CCC ........  7200
4. DDD ........  6800
5. EEE ........  5500

Can you beat these scores?`
    },

    gameReadme: {
      title: 'Brick Breaker Read Me',
      content: `BRICK BREAKER

HOW TO PLAY

Use your mouse or arrow keys to move the paddle left and right.

Bounce the ball to break all the bricks. Don't let the ball fall!

CONTROLS
• Mouse: Move paddle
• Arrow Keys: Move paddle
• Spacebar: Pause/Resume
• Click: Start game

SCORING
• White bricks: 10 points
• Gray bricks: 20 points
• Dark bricks: 30 points

LIVES
You start with 3 lives. Lose a life when the ball falls below the paddle.

Good luck!`
    }
  }
};

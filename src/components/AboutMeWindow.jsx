import { Window } from './Window';

const PHOTO_URL = '/images/aaron-photo.jpeg';

const BIO_CONTENT = `Hi there! I'm Aaron Batchelder. Thanks for stopping by and feel free to say hi! Oh, and don't forget to check out the Games folder before you leave. There are a few classics in there.

I'm a builder-first product leader with 15+ years of shipping products people actually use. Today I'm Chief Product Officer at Becoming You Labs, where I work on an AI-native team and ship PRs every day across design, product and engineering.

Before that, I spent five years as Head of Product at Teachable, a creator economy platform that's powered $2B+ in sales, leading eight product teams across commerce, trust and safety, growth and APIs.

Earlier, I founded Social Mason, which passed 7 million downloads before it was acquired, and co-founded Laughable, once the highest-rated podcast app in the App Store. I also ran WeWork's global conference room and desk booking product, and worked on products for TB12, Hibbett Sports and Vanguard at Prolific Interactive.

I still build on nights and weekends, usually after my toddler goes to bed, with my llama friends (LLMs). Lately that's mostly tools for AI agents, like ShellMail (email inboxes for agents). You'll find them in the Projects folder, and I share what I learn along the way on the blog.

Outside of work, you'll find me foraging wild apples in the fall or hanging with my family.`;

const CONTACT_LINKS = [
  { label: 'Email', value: 'aaronmb7@gmail.com', href: 'mailto:aaronmb7@gmail.com' },
  { label: 'LinkedIn', value: 'linkedin.com/in/aaronbatchelder', href: 'https://linkedin.com/in/aaronbatchelder' },
  { label: 'GitHub', value: 'github.com/aaronbatchelder', href: 'https://github.com/aaronbatchelder' },
];

export function AboutMeWindow({ windowProps }) {
  return (
    <Window {...windowProps} className="about-me-window">
      <div className="about-me">
        <div className="about-me-header">
          <img
            src={PHOTO_URL}
            alt="Aaron Batchelder"
            className="about-me-photo"
          />
          <div className="about-me-intro">
            <h1 className="about-me-name">Aaron Batchelder</h1>
            <p className="about-me-title">Exited founder and CPO. I design, spec and ship with AI agents, end to end.</p>
          </div>
        </div>

        <div className="about-me-content">
          <div className="about-me-bio">
            {BIO_CONTENT.split('\n\n').map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="about-me-contact">
            <h2>Get in touch</h2>
            <div className="about-me-links">
              {CONTACT_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={link.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  className="about-me-link"
                >
                  <span className="about-me-link-label">{link.label}</span>
                  <span className="about-me-link-value">{link.value}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Window>
  );
}

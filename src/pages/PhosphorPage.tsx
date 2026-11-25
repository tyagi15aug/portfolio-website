import { ProductNav } from '../components/ProductNav';
import { Footer } from '../components/Footer';
import { Section } from '../components/Section';
import { ArrowIcon } from '../components/icons';
import styles from './PhosphorPage.module.css';

const SYNTAX_ROWS: { element: string; treatment: string }[] = [
  { element: 'Keywords, control flow, tags, headings', treatment: 'brightest, bold' },
  { element: 'Constants, numbers, escapes, CSS values', treatment: 'bright' },
  { element: 'Functions, CSS selectors, links', treatment: 'bright-mid' },
  { element: 'Variables, plain code', treatment: 'main' },
  { element: 'Properties, object keys, JSON/YAML keys', treatment: 'main-mid' },
  { element: 'Types, classes, attributes, decorators', treatment: 'mid, italic' },
  { element: 'Parameters', treatment: 'main, italic' },
  { element: 'Strings', treatment: 'dimmer' },
  { element: 'Operators, punctuation', treatment: 'dim' },
  { element: 'Comments', treatment: 'muted, italic' },
];

const LANGUAGES = [
  'JavaScript',
  'TypeScript',
  'JSX/TSX',
  'Vue SFCs',
  'JSON',
  'YAML',
  'Markdown',
  'CSS/SCSS',
  'HTML',
  'Shell',
  'Python',
  'Java',
  'GraphQL',
];

const MARKETPLACE_URL = 'https://marketplace.visualstudio.com/items?itemName=BananaGames.phosphor-terminal-theme';
const GITHUB_URL = 'https://github.com/tyagi15aug/phosphor-terminal-theme';

export function PhosphorPage() {
  return (
    <>
      <ProductNav />
      <main className="wrap">
        <section className={styles.hero}>
          <div className={styles.heroCrt}>
            <img
              className={styles.heroImage}
              src="/phosphor/banner.png"
              alt="Phosphor Terminal: a monochrome green CRT theme for VS Code"
            />
          </div>

          <div className={styles.badges}>
            <span className={styles.badge}>Free</span>
            <span className={styles.badge}>VS Code Marketplace</span>
            <span className={styles.badge}>v1.0.1</span>
            <span className={styles.badge}>MIT License</span>
          </div>

          <h1 className={styles.name}>Phosphor Terminal</h1>
          <p className={styles.tagline}>
            A monochrome green CRT-terminal color theme for VS Code. Every color is a shade of green, so
            syntax is told apart by brightness, italic, and bold rather than hue.
          </p>

          <div className={styles.ctas}>
            <a className={styles.primaryCta} href={MARKETPLACE_URL} target="_blank" rel="noopener noreferrer">
              Install from Marketplace
              <ArrowIcon />
            </a>
            <a className={styles.secondaryCta} href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              View on GitHub
              <ArrowIcon />
            </a>
          </div>
        </section>

        <Section id="palette" eyebrow="Design" title="Palette">
          <p className={styles.sectionLead}>
            Every surface and syntax color is a shade of green — background, raised panels, and text all
            share one hue family, scaled by brightness.
          </p>
          <img className={styles.paletteImage} src="/phosphor/palette.png" alt="Phosphor Terminal palette swatches" />
        </Section>

        <Section id="syntax" eyebrow="Design" title="How Syntax Is Distinguished">
          <p className={styles.sectionLead}>
            With one hue to work with, meaning comes from brightness, weight, and style instead of color
            contrast. Semantic highlighting is on, with dedicated colors for TypeScript, Vue (Volar), Python
            (Pylance), and Java.
          </p>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Element</th>
                  <th>Treatment</th>
                </tr>
              </thead>
              <tbody>
                {SYNTAX_ROWS.map((row) => (
                  <tr key={row.element}>
                    <td>{row.element}</td>
                    <td>{row.treatment}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className={styles.langTags}>
            {LANGUAGES.map((lang) => (
              <span key={lang} className={styles.langTag}>
                {lang}
              </span>
            ))}
          </div>
        </Section>

        <Section id="install" eyebrow="Get it" title="Install">
          <p className={styles.sectionLead}>
            Search <strong>Phosphor Terminal</strong> in the VS Code Extensions view, or install from the
            Marketplace page directly. Prefer the command line or a packaged build? Both work too:
          </p>
          <pre className={styles.code}>
            <code>code --install-extension phosphor-terminal-theme-1.0.1.vsix</code>
          </pre>
          <p className={styles.sectionLead}>
            Then activate it: <kbd className={styles.kbd}>Cmd+K Cmd+T</kbd> (or Command Palette &rarr;{' '}
            <em>Preferences: Color Theme</em>) &rarr; <strong>Phosphor Terminal</strong>.
          </p>
        </Section>
      </main>
      <Footer />
    </>
  );
}

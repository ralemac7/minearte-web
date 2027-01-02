import { SectionTitle } from './Features'
import { WIKI } from '../data/wikiIndex'
import { getWiki } from '../lib/wiki'
import { SERVER } from '../data/config'

function CategoryList({ current }) {
  return (
    <ul>
      {[{ slug: '', title: 'Inicio de la wiki' }, ...WIKI].map((c) => {
        const active = c.slug === current
        return (
          <li key={c.slug}>
            <a
              href={c.slug ? `/wiki/${c.slug}/` : '/wiki/'}
              aria-current={active ? 'page' : undefined}
              className={`block border-l-4 py-1.5 pl-3 font-bold transition-colors ${
                active
                  ? 'border-naranja-400 text-naranja-300'
                  : 'border-carbon-700 text-humo-300 hover:border-naranja-400 hover:text-humo-50'
              }`}
            >
              {c.title}
            </a>
          </li>
        )
      })}
    </ul>
  )
}

// el icono de cada categoría se recorta de su cabecera (está siempre en el mismo sitio)
function Icon({ header }) {
  return (
    <span
      aria-hidden
      className="h-[72px] w-[72px] shrink-0"
      style={{ background: `url(${header}) -449px -16px / 550px 110px no-repeat` }}
    />
  )
}

function Index({ wiki }) {
  return (
    <>
      <SectionTitle
        title="Wiki de Minearte"
        subtitle="Todo lo que necesitas saber para jugar: cómo entrar, ganar dinero, proteger tu base, conseguir llaves y sobrevivir a las mazmorras."
      />
      <p className="-mt-4 mb-8 text-humo-300">
        IP: <strong className="text-humo-50">{SERVER.javaIp}</strong> · En Bedrock, puerto{' '}
        <strong className="text-humo-50">{SERVER.bedrockPort}</strong>
      </p>
      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {WIKI.map((c) => (
          <li key={c.slug}>
            <a
              href={`/wiki/${c.slug}/`}
              className="group flex h-full items-center gap-4 border-b-4 border-black bg-carbon-800 p-4 transition-colors hover:border-naranja-400"
            >
              <Icon header={wiki[c.slug].header} />
              <span>
                <span className="block font-display text-xl font-black text-humo-50 group-hover:text-naranja-300">
                  {c.title}
                </span>
                <span className="mt-1 block text-sm leading-snug text-humo-300">{c.subtitle}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </>
  )
}

function Article({ wiki, slug }) {
  const index = WIKI.findIndex((c) => c.slug === slug)
  const category = WIKI[index]
  const { header, html, sections } = wiki[slug]
  const previous = WIKI[index - 1]
  const next = WIKI[index + 1]

  return (
    <article className="max-w-4xl">
      <h1 className="sr-only">{category.title}</h1>
      {header && <img src={header} alt="" width="1600" height="320" className="h-24 w-full object-cover object-left sm:h-auto" />}

      {sections.length > 1 && (
        <nav aria-label="En esta página" className="mt-5 flex flex-wrap gap-2">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="rounded-control border border-carbon-700 px-3 py-1.5 text-sm font-bold text-humo-200 transition-colors hover:border-naranja-400 hover:text-naranja-300"
            >
              {s.title}
            </a>
          ))}
        </nav>
      )}

      <div className="wiki-texto mt-8" dangerouslySetInnerHTML={{ __html: html }} />

      <nav aria-label="Más categorías" className="mt-14 flex flex-wrap justify-between gap-3 border-t border-carbon-700 pt-6">
        {previous ? (
          <a href={`/wiki/${previous.slug}/`} className="btn-secundario">
            ← {previous.title}
          </a>
        ) : (
          <span />
        )}
        {next && (
          <a href={`/wiki/${next.slug}/`} className="btn-principal">
            {next.title} →
          </a>
        )}
      </nav>
    </article>
  )
}

export default function WikiPage({ page }) {
  const wiki = getWiki()
  const slug = page.split('/')[1] ?? ''
  if (!wiki) return <div className="min-h-screen" />

  return (
    <section className="px-4 pb-24 pt-24 sm:px-6 lg:pt-28">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-10">
        {/* en móvil el menú de categorías va plegado; key: se vuelve a plegar al cambiar de página */}
        <details key={page} className="border-b-4 border-black bg-carbon-800 p-3 lg:hidden">
          <summary className="cursor-pointer font-bold text-humo-50">Categorías de la wiki</summary>
          <div className="mt-3">
            <CategoryList current={slug} />
          </div>
        </details>
        <aside className="hidden lg:block">
          <nav
            aria-label="Categorías de la wiki"
            className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto [scrollbar-width:none]"
          >
            <CategoryList current={slug} />
          </nav>
        </aside>
        <div className="min-w-0">{wiki[slug] ? <Article wiki={wiki} slug={slug} /> : <Index wiki={wiki} />}</div>
      </div>
    </section>
  )
}

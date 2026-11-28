
import type { FamilyData } from '../types';

interface FamilyStoryPageProps {
  data: FamilyData;
}

export const FamilyStoryPage = ({ data }: FamilyStoryPageProps) => {

  return (
    <main className="page-shell">
      <section className="card story-card">
        <article className="story-song">
          <div className="story-song__copy">
            <p className="eyebrow">Minningasöngur</p>
            <h3>Hugsað til þeirra</h3>
            <p>
              Ljóðið <strong>„Hugsað til þeirra“</strong>, sungið af Rögnu Þóru.
              Hér er hægt að hlusta á lagið og tengja minningarnar við ljóð hennar systur.
            </p>
          </div>
          <a
            className="story-song__link"
            href="/02_Hugsað%20til%20þeirra.mp3"
            target="_blank"
            rel="noreferrer"
            aria-label="Opna lagið Hugsað til þeirra"
          >
            <span className="story-song__icon" aria-hidden="true">♫</span>
            <span>
              <strong>Hlustaðu á lagið</strong>
              <small>Hugsað til þeirra · Ragna Þóra</small>
            </span>
          </a>
        </article>
        <div className="story-intro">
          <p className="eyebrow">Framtíðarsíða</p>
          <h2>Ættarsaga</h2>
          <p>
            Hér er hægt að setja inn stutta ættarsögu og mikilvægar minningar um fjölskylduna.
          </p>
        </div>
        <div className="story-grid">
          <div className="story-panel">
            {data.familyStories?.length ? (
              data.familyStories.map((story, index) => (
                <p key={index}>{story}</p>
              ))
            ) : (
              <p>Engar sögur skráðar.</p>
            )}
          </div>
          <div className="story-panel">
            {data.familyStories2?.length ? (
              data.familyStories2.map((story, index) => (
                <p key={index}>{story}</p>
              ))
            ) : (
              <p>Engar sögur skráðar.</p>
            )}
          </div>
        </div>
      </section>
    </main>
  )
};
export default FamilyStoryPage;

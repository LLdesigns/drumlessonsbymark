const VIDEOS = [
  { id: '_XBFlOTAInY', title: 'Staying right here' },
  { id: 'WiKfV8emz80', title: 'Pride and Joy' },
  { id: 'OZ_pyTGl1VQ', title: 'Tap Room Boogie' },
  { id: 'XpBR_dxXTLw', title: 'Cancun by Noon' },
] as const

const MediaSection = () => {
  const [featured, ...rest] = VIDEOS

  return (
    <section id="media-section" className="mkt-section mkt-media" aria-labelledby="media-heading">
      <div className="mkt-wrap">
        <header className="mkt-section__head" data-reveal>
          <p className="mkt-kicker">Watch Mark play</p>
          <h2 id="media-heading">Hear the pocket before you book the lesson.</h2>
          <p>Performances and drum covers from Mark’s own playing — useful if you want to know how he sits in a groove.</p>
        </header>

        <article className="mkt-media__featured" data-reveal>
          <div className="mkt-media__frame">
            <iframe
              src={`https://www.youtube.com/embed/${featured.id}`}
              title={featured.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
            />
          </div>
          <h3>{featured.title}</h3>
        </article>

        <div className="mkt-media__grid">
          {rest.map((video) => (
            <article key={video.id} className="mkt-media__card" data-reveal>
              <div className="mkt-media__frame">
                <iframe
                  src={`https://www.youtube.com/embed/${video.id}`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
              <h3>{video.title}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default MediaSection

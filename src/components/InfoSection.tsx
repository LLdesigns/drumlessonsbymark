const LESSONS = [
  {
    number: '01',
    title: 'Getting started',
    summary: 'For first-time players, younger students, and anyone coming back after a break.',
    detail:
      'Learn how to hold the sticks, sit with good posture, and play your first grooves on the snare and hi-hat. You will work toward a steady beat with both hands, understand your setup, and play along to a few basic songs.',
  },
  {
    number: '02',
    title: 'Rock, country, and worship',
    summary: 'For students who know the basics and want to play the music they already love.',
    detail:
      'From classic rock and country to worship grooves, lessons focus on patterns that transfer to real songs. This is a strong fit if you want to join a band, a worship team, or simply jam with more confidence.',
  },
  {
    number: '03',
    title: 'Timing, tempo, and rudiments',
    summary: 'For drummers who want cleaner time, stronger hands, and more control.',
    detail:
      'Drummers keep the time. These lessons train your ear, hands, and coordination with essential rudiments and metronome work, so fills and grooves feel more settled.',
  },
  {
    number: '04',
    title: 'Lessons built around your goals',
    summary: 'For players with a specific song, audition, technique issue, or plateau.',
    detail:
      'If you want more speed, cleaner technique, help with a particular song, or a plan for getting unstuck, Mark will shape the lesson around that goal.',
  },
] as const

const InfoSection = () => {
  return (
    <section id="info-section" className="mkt-section mkt-lessons">
      <div className="mkt-wrap">
        <header className="mkt-section__head" data-reveal>
          <p className="mkt-kicker">What you can work on</p>
          <h2>Lessons that meet you where you are.</h2>
          <p>
            Every student starts from a different place. Mark teaches the fundamentals clearly, then
            builds toward the music, timing, and confidence that keep people practicing.
          </p>
        </header>

        <ol className="mkt-lessons__list">
          {LESSONS.map((lesson) => (
            <li key={lesson.number} className="mkt-lessons__item" data-reveal>
              <span className="mkt-lessons__number">{lesson.number}</span>
              <div>
                <h3>{lesson.title}</h3>
                <p className="mkt-lessons__summary">{lesson.summary}</p>
                <p>{lesson.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default InfoSection

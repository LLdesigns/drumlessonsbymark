const TESTIMONIALS = [
  {
    quote: 'Mark helped my son find confidence through music. He truly cares.',
    author: 'Rachel',
    role: 'Parent of a beginner drummer',
  },
  {
    quote:
      "Before I started lessons with Mark, I'd never even touched a drum kit. Now I look forward to every session — he's patient, encouraging, and makes learning feel easy.",
    author: 'Jordan',
    role: 'Beginner drummer',
  },
  {
    quote:
      "Mark's lessons never feel boring or rushed. He actually breaks stuff down in a way that makes sense, and I'm finally playing stuff I used to mess up every time.",
    author: 'Samantha',
    role: 'Student',
  },
] as const

const TestimonialsSection = () => {
  return (
    <section id="testimonials-section" className="mkt-section mkt-voices">
      <div className="mkt-wrap">
        <header className="mkt-section__head" data-reveal>
          <p className="mkt-kicker">Students and families</p>
          <h2>Progress people can feel in the room.</h2>
          <p>
            Lessons are hands-on and personal. The goal is simple: leave each session playing
            something more cleanly than you did when you sat down.
          </p>
        </header>

        <div className="mkt-voices__photos" data-reveal>
          <figure>
            <img src="/imageOne.png" alt="Mark with a student at the drum kit" />
            <figcaption>First lessons, real kit, patient coaching.</figcaption>
          </figure>
          <figure>
            <img src="/imageTwo.png" alt="A student playing drums during a lesson with Mark" />
            <figcaption>Students get time on the kit, not just a lecture.</figcaption>
          </figure>
        </div>

        <blockquote className="mkt-voices__lead" data-reveal>
          <p>
            “Mark’s lessons are hands-on, personal, and honestly a lot of fun. I made more progress
            in a few months than I ever expected.”
          </p>
        </blockquote>

        <div className="mkt-voices__quotes">
          {TESTIMONIALS.map((item) => (
            <blockquote key={item.author} data-reveal>
              <p>“{item.quote}”</p>
              <footer>
                <strong>{item.author}</strong>
                <span>{item.role}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection

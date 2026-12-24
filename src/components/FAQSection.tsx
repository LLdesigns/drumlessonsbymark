const FAQS = [
  {
    question: 'Who are lessons for?',
    answer:
      'Lessons are personalized for all ages and skill levels, including total beginners, younger students, returning players, and musicians who want to tighten their playing.',
  },
  {
    question: 'Where does Mark teach?',
    answer: 'Mark teaches private drum lessons in Claremore and Tulsa, Oklahoma.',
  },
  {
    question: 'How much do lessons cost?',
    answer:
      'Lessons are $100 per month. That covers four 30-minute lessons, or five depending on the month.',
  },
  {
    question: 'What styles can I learn?',
    answer:
      'Students work on rock, country, worship, and other styles, along with timing, tempo, rudiments, and custom goals such as a specific song or audition.',
  },
  {
    question: 'How do I get started?',
    answer:
      'Send a message through the contact form, call 918-779-9878, or email mrkprctr@yahoo.com. Mark will follow up to talk through scheduling.',
  },
] as const

const FAQSection = () => {
  return (
    <section id="faq-section" className="mkt-section mkt-faq">
      <div className="mkt-wrap mkt-faq__grid">
        <header className="mkt-section__head" data-reveal>
          <p className="mkt-kicker">Common questions</p>
          <h2>A few things people usually want to know first.</h2>
        </header>
        <div className="mkt-faq__list">
          {FAQS.map((item) => (
            <details key={item.question} data-reveal>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQSection

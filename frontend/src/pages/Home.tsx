interface HomeProps {
  onGoToNurse: () => void;
  onGoToDoctor: () => void;
}

const imageCards = [
  {
    className: "hero-image-card hero-image-member hero-image-member-one",
    src: "/src/assets/images/team-member4.jpg",
    alt: "Team member"
  },
  {
    className: "hero-image-card hero-image-member hero-image-member-two",
    src: "/src/assets/images/team-member2.jpeg",
    alt: "Team member"
  },
  {
    className: "hero-image-card hero-image-member hero-image-member-three hero-image-featured",
    src: "/src/assets/images/team-member1.jpg",
    alt: "Team lead"
  },
  {
    className: "hero-image-card hero-image-member hero-image-member-four",
    src: "/src/assets/images/team-member3.jpeg",
    alt: "Team member"
  }
];

const workflowSteps = [
  {
    number: "01",
    title: "Capture the story",
    text: "The nurse records the patient’s spoken explanation during intake."
  },
  {
    number: "02",
    title: "Organise the details",
    text: "Symptoms, risks, context, and red flags are shaped into a clear summary."
  },
  {
    number: "03",
    title: "Verify before handoff",
    text: "The nurse reviews, edits, and approves the information before release."
  },
  {
    number: "04",
    title: "Share with confidence",
    text: "The doctor receives a focused handover that is ready to act on."
  }
];

export default function Home({ onGoToNurse, onGoToDoctor }: HomeProps) {
  return (
    <section className="home-page">
      <section className="hero-section">
        <div className="hero-copy">
          <div className="eyebrow">Emergency handover intelligence</div>

          <h1>
            Clear handovers
            <span>when every minute matters.</span>
          </h1>

          <p>
            Silent Handover helps emergency teams transform patient speech into
            calm, structured, nurse-verified clinical information before it reaches
            the doctor.
          </p>

          <div className="hero-actions">
            <button className="primary-button large-button" onClick={onGoToNurse}>
              Start Nurse Intake →
            </button>

            <button className="secondary-button large-button" onClick={onGoToDoctor}>
              View Doctor Dashboard
            </button>
          </div>
        </div>

        <div className="hero-visual">
          {imageCards.map((card) => (
            <div className={card.className} key={card.className}>
              <img
                src={card.src}
                alt={card.alt}
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
            </div>
          ))}

          <div className="decorative-star star-one">✦</div>
          <div className="decorative-star star-two">✦</div>
          <div className="decorative-pill">Team EDOL</div>
          <div className="decorative-line" />
        </div>
      </section>

      <section className="how-section">
        <div className="how-visual">
          <div className="how-blob how-blob-one" />

          <div className="how-image-card">
            <img
              src="/src/assets/images/hero-team.png"
              alt="Clinical team"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
          </div>

          <div className="how-warning">!</div>
          <div className="how-heart">♥</div>
          <div className="how-sparkle how-sparkle-two">✦</div>
          <div className="how-squiggle" />
        </div>

        <div className="how-copy">
          <div className="eyebrow">How the app is used</div>

          <h2>
            From patient voice
            <span>to confident care</span>
          </h2>

          <div className="direction-list">
            {workflowSteps.map((step) => (
              <div key={step.number}>
                <span>{step.number}</span>
                <p>
                  <strong>{step.title}</strong>
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="landing-footer">
        <span>Silent Handover</span>
        <p>Human-in-the-loop AI for safer emergency communication.</p>
      </footer>
    </section>
  );
}
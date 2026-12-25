const programs = [
  ["Venture Catalyst", "YSpace & BEA", "Fall 2026 graduate"],
  ["First Cheque", "Echelon Institute", "Accepted"],
  ["Validator Program", "DMZ", "Selected for 2027"],
  ["BOF Catalyst × BFN Scale", "Black Founders Network", "Cohort 4"],
  ["LiftOff", "Caribbean Canadian Association of Waterloo Region", "Selected"],
  ["Black Business Capital & Growth Accelerator", "OBSIDI", "Participant"],
];

export default function Recognition() {
  return (
    <section
      id="recognition"
      className="ay-recognition"
      aria-labelledby="recognition-title"
    >
      <p className="ay-kicker">Founder journey</p>
      <h2 id="recognition-title">Programs &amp; recognition</h2>
      <div className="ay-honours">
        <div>
          <h3>Founder programs</h3>
          <dl>
            {programs.map(([name, host, status]) => (
              <div className="ay-program" key={name}>
                <dt>
                  {name}
                  <span>{host}</span>
                </dt>
                <dd>{status}</dd>
              </div>
            ))}
          </dl>
          <p className="ay-affiliations">
            Echelon Institute also joined NVIDIA Inception and Claude Startups.
          </p>
        </div>
        <div>
          <h3>Awards &amp; selections</h3>
          <ol>
            {[
              [
                "2027",
                "Nominated",
                "Young Professional of the Year",
                "Greater Kitchener Waterloo Chamber of Commerce",
              ],
              [
                "2026",
                "Top 20 preliminary finalist",
                "Melamoon Toronto",
                "FACE Coalition",
              ],
              [
                "2025",
                "Winner",
                "NexGen Pitch Bootcamp",
                "Caribbean Canadian Association of Waterloo Region",
              ],
              [
                "2025",
                "Winner",
                "LEGUP Den Pitch Competition",
                "Brothers Who Care",
              ],
              [
                "2018",
                "Team competition",
                "Student Design Competition",
                "Water Environment Association of Ontario",
              ],
            ].map(([year, result, name, host]) => (
              <li key={name}>
                <p className="ay-kicker">
                  {year} · {result}
                </p>
                <h4>{name}</h4>
                <span>{host}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

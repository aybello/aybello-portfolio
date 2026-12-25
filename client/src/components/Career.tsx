const experience = [
  {
    company: "Bell Canada",
    role: "Process improvement · Graduate Leadership Program",
    work: "I built Power BI dashboards and automated reporting in Microsoft 365 to help field teams track technician safety and spend less time entering data.",
  },
  {
    company: "Fischer Canada Stainless Steel",
    role: "Environmental Management Systems Coordinator",
    work: "I led ISO 14001 audits and trained plant staff on environmental procedures.",
  },
  {
    company: "City of Mississauga",
    role: "Engineering Technologist",
    work: "I used storm sewer inspections to prioritize repairs and drew up construction plans for drainage projects.",
  },
  {
    company: "Toyota Motor Manufacturing Canada",
    role: "Environmental Engineering Specialist",
    work: "I managed stormwater, groundwater, air and noise monitoring and reviewed the findings with plant managers.",
  },
];

export default function Career() {
  return (
    <section
      id="background"
      className="ay-career"
      aria-labelledby="career-title"
    >
      <p className="ay-kicker">Background</p>
      <h2 id="career-title">Experience and education</h2>
      <div className="ay-career-grid">
        <div className="ay-experience" id="experience">
          <h3>Selected roles</h3>
          <ul className="ay-roles">
            {experience.map(({ company, role, work }) => (
              <li key={company}>
                <h4>{company}</h4>
                <p className="ay-role">{role}</p>
                <p>{work}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="ay-credentials" id="credentials">
          <h3>Education</h3>
          <dl className="ay-degrees">
            <div>
              <dt>University of Ottawa</dt>
              <dd>
                Master of Digital Transformation and Innovation (MDTI) ·
                Completed
              </dd>
            </div>
            <div>
              <dt>University of Guelph</dt>
              <dd>
                Bachelor of Engineering (BEng) in Environmental Engineering
              </dd>
            </div>
          </dl>
          <h3>Certifications</h3>
          <ul className="ay-certs">
            <li>Project Management Professional (PMP)</li>
            <li>Certified Scrum Product Owner (CSPO)</li>
            <li>Lean Six Sigma Black Belt</li>
            <li>LEED Accredited Professional</li>
          </ul>
          <h3>Recognition</h3>
          <p>
            I won the NextGen Pitch Bootcamp and the Brothers Who Care LEGUP Den
            business pitch competition.
          </p>
          <h3>Past clients</h3>
          <p>
            Through AfroPuppyYoga, I’ve worked with Manulife, Wilfrid Laurier
            University and Manitoba Ringette on private wellness events.
          </p>
        </div>
      </div>
    </section>
  );
}

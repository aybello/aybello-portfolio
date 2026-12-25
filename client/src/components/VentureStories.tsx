import { ArrowUpRight } from "lucide-react";

type Story = {
  id: string;
  title: string;
  category: string;
  intro: string;
  detail: string;
  url?: string;
  label?: string;
  image: string;
  alt: string;
  clients?: string[];
};

const stories: Story[] = [
  {
    id: "echelon",
    title: "Echelon Institute",
    category: "Founder & CEO · Operator education",
    intro:
      "As a water treatment intern, I learned how much easier it is to understand a process when you can see the equipment at work.",
    detail:
      "I built Echelon for water and wastewater operators preparing for certification in Canada and the US. In the simulations, you can inspect a pump, change the flow and watch the system respond. Practice exams and an AI tutor help you work through the reasoning.",
    url: "https://echeloninstitute.ca",
    label: "Explore Echelon Institute",
    image: "echelon",
    alt: "Water treatment tanks connected by flowing blue lines",
    clients: [
      "Utilities Kingston",
      "City of Winnipeg",
      "City of Quinte West",
      "Clearford",
    ],
  },
  {
    id: "afropuppyyoga",
    title: "AfroPuppyYoga",
    category: "Founder & CEO · Since January 2024",
    intro:
      "I wanted a yoga class where the music mattered as much as the movement. We practise to Afrobeats and Caribbean music while puppies wander between the mats.",
    detail:
      "I work with instructors, studios and breeder partners to run weekend classes and private events for companies and university groups in Ontario.",
    url: "https://afropuppyyoga.ca",
    label: "Find a class",
    image: "afropuppyyoga",
    alt: "Yoga mats laid out in a sunlit studio",
    clients: [
      "Manulife",
      "Faire",
      "Nutram Pet Products",
      "Artemis Canada",
      "Scribenote",
      "Wilfrid Laurier University",
      "Manitoba Ringette",
    ],
  },
  {
    id: "tradeprep",
    title: "TradePrep",
    category: "Founder & CEO · In development",
    intro:
      "I’m building a study platform for Canadian power engineers. Candidates can start with a specific SOPEEC exam paper and practise calculations with a formula sheet.",
    detail: "",
    image: "tradeprep",
    alt: "Technical line drawing of turbine components",
  },
  {
    id: "fluffy-glaze",
    title: "Fluffy Glaze",
    category: "2026 · Client project · Web design",
    intro:
      "I designed a website for an artisan doughnut shop in Kitchener and Guelph. Visitors can browse the menu, find the plant-based collection and order from the right location.",
    detail: "",
    url: "https://fluffyglaze.manus.space",
    label: "Visit Fluffy Glaze",
    image: "fluffy-glaze",
    alt: "Six glazed doughnuts from the Fluffy Glaze website",
  },
];

export default function VentureStories() {
  return (
    <div className="ay-projects">
      {stories.map((s, i) => (
        <article
          key={s.id}
          className={"ay-project" + (i < 2 ? " ay-feature" : "")}
          id={s.id}
        >
          <img
            loading="lazy"
            decoding="async"
            src={import.meta.env.BASE_URL + "work/" + s.image + ".webp"}
            alt={s.alt}
          />
          <div>
            <p className="ay-kicker">{s.category}</p>
            <h3>{s.title}</h3>
            <p>{s.intro}</p>
            {s.detail && <p>{s.detail}</p>}
            {s.clients && (
              <div className="ay-clients">
                <h4>
                  {i === 0 ? "Team training clients" : "Private event clients"}
                </h4>
                <ul>
                  {s.clients.map(c => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
            )}
            {s.url && (
              <a href={s.url} target="_blank" rel="noopener noreferrer">
                {s.label} <ArrowUpRight aria-hidden />
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

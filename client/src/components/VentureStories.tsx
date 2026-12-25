import { ArrowUpRight, Plus } from "lucide-react";

export type Story = {
  id: string;
  title: string;
  category: string;
  intro: string;
  detail: string;
  url?: string;
  label?: string;
  status: string;
};

export const stories: Story[] = [
  {
    id: "echelon",
    title: "Echelon Institute",
    category: "Water & wastewater",
    intro:
      "My time as a water treatment intern shaped how I built Echelon. I wanted operators preparing for certification in Canada and the US to see what an exam question was asking.",
    detail:
      "Take a tank with a faulty level sensor. I built a 3D simulation so you can compare the water level with the reading on the control panel and see how the pump responds. Echelon’s AI tutor and mock exams give you a way to work through the reasoning and test yourself.",
    url: "https://echeloninstitute.ca",
    label: "Explore Echelon Institute",
    status: "Live",
  },
  {
    id: "afropuppyyoga",
    title: "AfroPuppyYoga",
    category: "Wellness & events",
    intro:
      "I wanted a yoga class where the music would be as much a part of the experience as the movement. At AfroPuppyYoga, we practise to Afrobeats and Caribbean music, with puppies wandering between the mats.",
    detail:
      "Behind each class is a team coordinating studio space, instructors and breeder partners. We’ve taken that same format from public weekend sessions to private events for teams.",
    url: "https://afropuppyyoga.ca",
    label: "Find an AfroPuppyYoga class",
    status: "Live",
  },
  {
    id: "tradeprep",
    title: "TradePrep",
    category: "Power engineering",
    intro:
      "A power engineering candidate studies for a specific exam paper. That paper is the starting point for TradePrep, a separate platform I’m building for Canadian power engineers.",
    detail:
      "I’m organizing the question bank around the SOPEEC papers. The aim is to let candidates practise a calculation with a formula sheet, work through the reasoning with a tutor and then try it under exam conditions.",
    status: "In development",
  },
  {
    id: "fluffy-glaze",
    title: "Fluffy Glaze",
    category: "Web design",
    intro:
      "For an artisan doughnut shop, I designed the site around how people choose what to order.",
    detail:
      "I gave the plant-based collection its own space and connected the menu to a shop finder and online ordering.",
    url: "https://fluffyglaze.manus.space",
    label: "View the Fluffy Glaze site",
    status: "Client work",
  },
  {
    id: "wellness",
    title: "Wellness Line",
    category: "Activewear",
    intro:
      "I’m exploring how African textile traditions could shape a collection of clothes for yoga and everyday movement.",
    detail:
      "The early concepts draw on kente, ankara and kikoi. My starting point is what happens to the pattern when the fabric stretches, folds and moves.",
    status: "Concept",
  },
];

export function VentureStories() {
  return (
    <div className="ay-stories">
      {stories.map((story, index) => (
        <details key={story.id} id={story.id} name="story" open={index === 0}>
          <summary>
            <span className="ay-num" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3>{story.title}</h3>
            <span className="ay-category">
              {story.category} · {story.status}
            </span>
            <Plus aria-hidden="true" />
          </summary>
          <div className="ay-story-body">
            <p>{story.intro}</p>
            <p>{story.detail}</p>
            {story.url && (
              <a href={story.url} target="_blank" rel="noopener noreferrer">
                {story.label ?? story.title}
                <ArrowUpRight aria-hidden="true" />
              </a>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}

export default VentureStories;

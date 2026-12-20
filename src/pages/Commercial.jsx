import ServiceLanding from "../components/ServiceLanding";
import Seo from "../components/Seo";
import { heroImages } from "../components/siteData";

const page = {
  eyebrow: "Commercial Films",
  title: "Make Every Second Matter",
  subtitle:
    "Brand films and campaigns with a clear point of view—made to earn attention, spark feeling and stay remembered.",
  image: heroImages.work,
  introEyebrow: "For brands with a story",
  introTitle: "Big ideas, made impossible to ignore.",
  introText:
    "We bring creative thinking and production craft together to make films that feel unmistakably yours. From a first spark to the final deliverables, the idea stays at the centre of every decision.",
  pullQuote: "A good campaign gets noticed. A great story gets remembered.",
  frameIds: [2, 6, 5],
  sequence: {
    kicker: "The campaign cut",
    title: "One idea. A hundred ways to feel it.",
    description:
      "Product films, social-first stories and campaign hero pieces—all crafted with the same care for the message and the people watching.",
  },
  showCapabilities: false,
  projectIds: [2, 6],
  workEyebrow: "Brand stories",
  workTitle: "A little work, a lot of feeling",
  workSubtitle:
    "Commercial projects made to give an idea a life beyond the brief.",
  processTitle: "From brief to buzz",
  processSubtitle:
    "A focused, collaborative journey that protects the big idea while taking care of every detail.",
  process: [
    {
      title: "Get to the heart",
      text: "We get close to your brand, audience and goals, then find the story worth telling.",
    },
    {
      title: "Make it real",
      text: "We develop the concept, build the right team and produce a polished, purposeful shoot.",
    },
    {
      title: "Put it to work",
      text: "We edit, finish and adapt your film for each platform and audience.",
    },
  ],
  ctaTitle: "Have a good story for your brand?",
  ctaText: "Let's turn it into a film people choose to watch—and remember.",
};

export default function Commercial() {
  return (
    <>
      <Seo
        title="Commercial Production | Lyrion Frame Art"
        description="End-to-end commercial production built to earn attention, spark feeling, and stay remembered."
      />
      <ServiceLanding page={page} />
    </>
  );
}

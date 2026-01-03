import AboutDirectorClient from "../AboutDirectorClient";
export default function AboutDirectorSection({ messages }) {
  return (
    <section className="about-director-section py-5 px-4 max-w-7xl mx-auto">
   

      <AboutDirectorClient messages={messages} />
    </section>
  );
}

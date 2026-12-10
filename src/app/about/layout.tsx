import "./about.css";

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <section className="about-banner">
        <div className="container about-banner-inner">
          <h1>About devblog</h1>
          <p>
            Practical notes on building for the web, written by the people who
            ship it.
          </p>
        </div>
      </section>
      {children}
    </>
  );
}

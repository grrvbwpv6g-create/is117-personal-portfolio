export default function Home() {
  return (
    <>
      <header>
        <h1>Ghazia Javed</h1>
        <p>Personal Portfolio — IS117</p>
        <p>Build and Compare</p>
      </header>

      <main>
        <section>
          <h2>Explore My Portfolio</h2>

          <p>
            Two portfolio layouts designed to help hiring
            managers find my work and professional qualifications.
          </p>

          <a className="button" href="./version-a/">
            Version A — Project-First
          </a>

          <a className="button" href="./version-b/">
            Version B — Career-First
          </a>
        </section>
      </main>
    </>
  );
}
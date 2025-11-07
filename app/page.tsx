import Link from "next/link";

const resources = [
  {
    title: "Mesazh i Mirëseardhjes",
    description: "Një shpjegim i shkurtër për vizitorët e rinj për qëllimin e kësaj faqeje.",
    href: "#mireseerdhja"
  },
  {
    title: "Burime të dobishme",
    description: "Lidhje të shpejta drejt dokumentacionit dhe udhëzuesve miqësore me fillestarët.",
    href: "#burime"
  },
  {
    title: "Kontakti",
    description: "Mënyra për të filluar një bisedë ose për të dërguar feedback.",
    href: "#kontakti"
  }
];

export default function HomePage() {
  return (
    <main className="page">
      <header className="hero">
        <p className="badge">Përshëndetje 👋</p>
        <h1>Mirë se vini në hapësirën tonë të vogël në web!</h1>
        <p className="lead">
          Kjo faqe është ndërtuar për të të përshëndetur dhe për të prezantuar një përvojë të këndshme,
          të frymëzuar nga gjuha shqipe. Shijo dizajnin e thjeshtë dhe ngrohtësinë e mesazhit.
        </p>
        <Link className="cta" href="#burime">
          Zbulo më shumë
        </Link>
      </header>

      <section className="features" id="mireseerdhja">
        <h2>Çfarë të pret këtu?</h2>
        <p>
          Një ndërfaqe minimaliste, ngjyra të buta dhe përmbajtje e shkurtër që prezanton disa pika
          të rëndësishme. Përditësoni sipas dëshirës për të ndërtuar faqen tuaj personale ose profesionale.
        </p>

        <div className="grid">
          {resources.map((resource) => (
            <article key={resource.title} className="card">
              <h3>
                <a href={resource.href}>{resource.title}</a>
              </h3>
              <p>{resource.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="resources" id="burime">
        <h2>Burime të dobishme</h2>
        <ul>
          <li>
            <a href="https://nextjs.org/docs" target="_blank" rel="noreferrer">
              Dokumentacioni i Next.js
            </a>
          </li>
          <li>
            <a href="https://react.dev/" target="_blank" rel="noreferrer">
              Udhëzuesi i React
            </a>
          </li>
          <li>
            <a href="https://vercel.com/docs" target="_blank" rel="noreferrer">
              Udhëzues Vercel
            </a>
          </li>
        </ul>
      </section>

      <section className="contact" id="kontakti">
        <h2>Na shkruaj</h2>
        <form className="contact-form">
          <label htmlFor="emri">Emri</label>
          <input id="emri" name="emri" type="text" placeholder="Shkruaj emrin tënd" />

          <label htmlFor="mesazhi">Mesazhi</label>
          <textarea
            id="mesazhi"
            name="mesazhi"
            placeholder="Na trego çfarë mendon..."
            rows={4}
          />

          <button type="submit">Dërgo mesazhin</button>
        </form>
      </section>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Përshëndetje nga Shqipëria, me dashuri.</p>
      </footer>
    </main>
  );
}

import type { Case, Content, Tests } from "@/content/site";
import { CONTACT_EMAIL, GITHUB_URL, TELEGRAM_HANDLE, TELEGRAM_URL } from "@/lib/contact";
import { DISTRICT_ORDER, FLOORS_PER_SYSTEM, type DistrictId } from "@/lib/city/layout";

/** One scroll stop: a tall section whose panel sticks while the camera rests there. */
function District({
  id,
  children,
  wide,
}: {
  id: DistrictId;
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <section id={id} data-district={id} className="district" aria-labelledby={`${id}-title`}>
      <div className="district-sticky" data-wide={wide ? "true" : undefined}>
        {children}
      </div>
    </section>
  );
}

function TestsLine({ tests, content }: { tests: Tests; content: Content }) {
  const { ui } = content;
  const parts =
    tests.total !== undefined
      ? [`${tests.total} ${ui.total}`]
      : [`${tests.unit} ${ui.unit}`, `${tests.integration} ${ui.integration}`];
  return (
    <p className="tests-line">
      <span className="tests-label">{ui.tests}</span> {parts.join(" + ")}
    </p>
  );
}

function CaseBody({ data, content }: { data: Case; content: Content }) {
  return (
    <>
      <ul className="highlights">
        {data.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <TestsLine tests={data.tests} content={content} />
      <p className="tech-line">
        <span className="tests-label">{content.ui.tech}</span> {data.tech.join(" · ")}
      </p>
      <a className="repo-link" href={data.github} target="_blank" rel="noreferrer">
        <span>{data.repo}</span>
        <span aria-hidden="true">↗</span>
        <span className="sr-only">{content.ui.source}</span>
      </a>
    </>
  );
}

function Intro({ content }: { content: Content }) {
  const { intro, districts } = content;
  const arrows = ["", "↑", "→", "↗", "←", "↙", "↓"];
  return (
    <District id="intro">
      <article className="panel panel-intro">
        <h1 id="intro-title" className="intro-name">
          {intro.name}
        </h1>
        <p className="intro-role">{intro.role}</p>
        <p className="intro-line">{intro.line}</p>
        <nav className="route-sign" aria-label={intro.routeTitle}>
          <p className="route-sign-title">{intro.routeTitle}</p>
          <ol>
            {DISTRICT_ORDER.slice(1).map((id, i) => (
              <li key={id}>
                <a href={`#${id}`} data-jump={id}>
                  <span className="route-key">{districts[id].key}</span>
                  <span className="route-zone">{districts[id].zone}</span>
                  <span className="route-sub">{districts[id].sub}</span>
                  <span className="route-arrow" aria-hidden="true">
                    {arrows[i + 1]}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <p className="intro-hint">{intro.scrollHint}</p>
      </article>
    </District>
  );
}

function Server({ content }: { content: Content }) {
  const { server } = content;
  return (
    <District id="server">
      <article className="panel panel-server">
        <p className="neon-head" aria-hidden="true">
          {content.signs.server}
        </p>
        <p className="repo-tag">{server.repo}</p>
        <h2 id="server-title">{server.title}</h2>
        <p className="lead">{server.lead}</p>
        <div className="directory">
          <p className="directory-title">{server.systemsTitle}</p>
          <ol reversed>
            {[...server.systems].reverse().map((name) => {
              const index = server.systems.indexOf(name);
              return (
                <li key={name}>
                  <span className="directory-floor">
                    {index * FLOORS_PER_SYSTEM + 1}–{(index + 1) * FLOORS_PER_SYSTEM}
                  </span>
                  <span>{name}</span>
                </li>
              );
            })}
          </ol>
        </div>
        <CaseBody data={server} content={content} />
      </article>
    </District>
  );
}

function Depot({ content }: { content: Content }) {
  const { depot } = content;
  return (
    <District id="depot">
      <article className="panel panel-depot">
        <div className="label-head">
          <span className="label-stencil">{content.signs.depot}</span>
          <span>RabbitMQ</span>
        </div>
        <div className="label-route">
          <div>
            <span className="label-key">FROM</span>
            <span>{depot.from}</span>
          </div>
          <div>
            <span className="label-key">TO</span>
            <span>{depot.to}</span>
          </div>
        </div>
        <h2 id="depot-title">{depot.title}</h2>
        <p className="lead">{depot.lead}</p>
        <ul className="legend">
          <li data-tone="pending">{depot.legend.pending}</li>
          <li data-tone="acked">{depot.legend.acked}</li>
          <li data-tone="dead">{depot.legend.dead}</li>
        </ul>
        <div className="label-topics">
          <p>
            <span className="label-key">game → bot</span> {depot.topicsOut.join(", ")}
          </p>
          <p>
            <span className="label-key">bot → game</span> {depot.topicsIn.join(", ")}
          </p>
        </div>
        <ul className="highlights">
          {depot.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="label-note">
          {depot.adminNote}{" "}
          <a
            href={`https://github.com/ChevvyOkK/${depot.adminRepo}`}
            target="_blank"
            rel="noreferrer"
          >
            {depot.adminRepo}
          </a>
        </p>
        <div className="barcode" aria-hidden="true" />
        <p className="label-fine">{depot.honest}</p>
      </article>
    </District>
  );
}

function Antenna({ content }: { content: Content }) {
  const { antenna } = content;
  return (
    <District id="antenna">
      <article className="panel panel-antenna">
        <p className="plate-head" aria-hidden="true">
          {content.signs.antenna}
        </p>
        <p className="repo-tag">{antenna.repo}</p>
        <h2 id="antenna-title">{antenna.title}</h2>
        <p className="lead">{antenna.lead}</p>
        <CaseBody data={antenna} content={content} />
      </article>
    </District>
  );
}

function Bank({ content }: { content: Content }) {
  const { bank } = content;
  return (
    <District id="bank">
      <article className="panel panel-bank">
        <p className="plaque" aria-hidden="true">
          {content.signs.bank}
        </p>
        <p className="repo-tag">{bank.repo}</p>
        <h2 id="bank-title">{bank.title}</h2>
        <p className="lead">{bank.lead}</p>
        <CaseBody data={bank} content={content} />
      </article>
    </District>
  );
}

function Construction({ content }: { content: Content }) {
  const { construction } = content;
  return (
    <District id="construction">
      <article className="panel panel-site">
        <p className="tape" aria-hidden="true">
          <span>{content.signs.construction}</span>
        </p>
        <p className="repo-tag">{construction.repo}</p>
        <h2 id="construction-title">{construction.title}</h2>
        <p className="lead">{construction.lead}</p>
        <pre className="blueprint" aria-hidden="true">
          {construction.blueprint.slice(0, 6).join("\n")}
        </pre>
        <CaseBody data={construction} content={content} />
      </article>
    </District>
  );
}

function Overview({ content }: { content: Content }) {
  const { overview } = content;
  return (
    <District id="overview" wide>
      <article className="panel panel-board">
        <h2 id="overview-title" className="board-title">
          {overview.title}
        </h2>
        <div className="board-grid">
          <div className="board-col">
            <p className="board-about">{overview.about}</p>
            <h3>{overview.contactTitle}</h3>
            <p>{overview.contactText}</p>
            <ul className="contacts">
              <li>
                <a href={TELEGRAM_URL} target="_blank" rel="noreferrer">
                  Telegram <span>{TELEGRAM_HANDLE}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} aria-label={overview.email}>
                  {overview.email} <span>{CONTACT_EMAIL}</span>
                </a>
              </li>
              <li>
                <a href={GITHUB_URL} target="_blank" rel="noreferrer">
                  GitHub <span>ChevvyOkK</span>
                </a>
              </li>
              <li>
                <a href="/cv/Pavel_Dounar_CV_RU.pdf" download>
                  {overview.cvRu}
                </a>
              </li>
              <li>
                <a href="/cv/Pavel_Dounar_CV_EN.pdf" download>
                  {overview.cvEn}
                </a>
              </li>
            </ul>
          </div>
          <div className="board-col">
            <h3>{overview.stackTitle}</h3>
            <dl className="streets">
              {overview.stack.map((group) => (
                <div key={group.label}>
                  <dt>{group.label}</dt>
                  <dd>{group.items.join(" · ")}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="board-col">
            <h3>{overview.othersTitle}</h3>
            <ul className="addresses">
              {overview.others.map((item) => (
                <li key={item.name}>
                  <a href={item.url} target="_blank" rel="noreferrer">
                    <span className="address-name">{item.name}</span>
                    <span className="address-tech">{item.tech}</span>
                  </a>
                  <p>{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </District>
  );
}

export function Districts({ content }: { content: Content }) {
  return (
    <>
      <Intro content={content} />
      <Server content={content} />
      <Depot content={content} />
      <Antenna content={content} />
      <Bank content={content} />
      <Construction content={content} />
      <Overview content={content} />
    </>
  );
}

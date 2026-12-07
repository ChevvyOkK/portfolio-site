import Image from "next/image";
import { LazyVideo } from "@/components/projects/lazy-video";
import { SwarmTrace } from "@/components/projects/swarm-trace";
import type { Locale } from "@/lib/i18n";
import hookFlowRun from "@/public/project-media/hookflow-retry.json";
import hookFlowRetry from "@/public/project-media/hookflow-retry.png";

const miniScriptBytecode = `== <anonymous> (arity 0, upvalues 1) ==
0000    5  GET_UPVALUE 0
0002    5  CONSTANT 0 (1)
0005    5  ADD
0006    5  SET_UPVALUE 0
0008    5  POP
0009    6  GET_UPVALUE 0
0011    6  RETURN`;

const copy = {
  en: {
    hookflow: {
      title: "Automatic retry",
      timeline: "Recorded retry timeline",
      first: "First attempt",
      retry: "Automatic retry",
      seconds: "s",
      milliseconds: "ms",
      signatures:
        "The receiver verified both signatures. Sending the event again returned the same message ID.",
      evidence: "Open run report (JSON)",
      caption:
        "In the browser test, the receiver returned 500 on the first attempt and 200 on the retry five seconds later. The test verifies that the requests carry the same webhook-id.",
      image:
        "HookFlow dashboard showing two attempts for one delivery, with HTTP statuses 500 and 200",
    },
    miniscript: {
      title: "Run the closures example",
      intro:
        "The first two commands produce the same ten lines. The disassembler shows how the inner function reads and updates the captured counter.",
      output: "Output from both backends",
      bytecode: "Bytecode for the inner function",
    },
    swarm: {
      liveTitle: "Live demo",
      liveIntro:
        "The browser demo runs the C++ server and client compiled to WebAssembly. In the clip, packet loss is raised to 20% and latency to 150 ms, then client-side prediction is switched off and on.",
      liveCaption: "Screen recording of the live demo",
      liveLink: "Open the live demo",
      title: "Recorded UDP runs",
      intro:
        "Choose one of two 15-second loopback runs. In the impaired run the client adds 80 ms of delay in each direction, up to 20 ms of jitter, and a 20% packet drop probability. The plotted positions can refer to different simulation times. The recorded maximum correction measures reconciliation separately.",
    },
  },
  ru: {
    hookflow: {
      title: "Автоматический повтор",
      timeline: "Хронология реального прогона",
      first: "Первая попытка",
      retry: "Автоматический повтор",
      seconds: "с",
      milliseconds: "мс",
      signatures:
        "Получатель проверил обе подписи. Повторная отправка вернула тот же идентификатор события.",
      evidence: "Открыть отчёт прогона (JSON)",
      caption:
        "В браузерном тесте получатель ответил 500 на первую попытку и 200 на повтор через пять секунд. Тест проверяет, что в обоих запросах один и тот же webhook-id.",
      image: "Панель HookFlow с двумя попытками одной доставки и HTTP-статусами 500 и 200",
    },
    miniscript: {
      title: "Пример с замыканиями",
      intro:
        "Первые две команды дают одинаковые десять строк. Дизассемблер показывает, как внутренняя функция читает и изменяет захваченную переменную.",
      output: "Вывод обоих исполнителей",
      bytecode: "Байткод внутренней функции",
    },
    swarm: {
      liveTitle: "Живая демо",
      liveIntro:
        "Демо в браузере запускает сервер и клиент на C++, собранные в WebAssembly. В ролике потери пакетов подняты до 20%, задержка до 150 мс, затем предсказание на клиенте выключается и включается.",
      liveCaption: "Запись экрана живой демо",
      liveLink: "Открыть живую демо",
      title: "Записи UDP-прогонов",
      intro:
        "Выберите один из двух 15-секундных прогонов через loopback. В режиме с помехами клиент добавляет 80 мс задержки в каждую сторону, до 20 мс джиттера и 20% вероятности потери пакета. Позиции на графике могут относиться к разным моментам симуляции. Максимальная поправка отдельно показывает результат согласования.",
    },
  },
};

export function ProjectDemo({ repo, locale }: { repo: string; locale: Locale }) {
  const labels = copy[locale];
  switch (repo) {
    case "hookflow": {
      const { hookflow } = labels;
      const start = Date.parse(hookFlowRun.attempts[0].startedAt);
      const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
      return (
        <section aria-labelledby="case-demo">
          <h2 id="case-demo">{hookflow.title}</h2>
          <ol className="case-retry-timeline" aria-label={hookflow.timeline}>
            {hookFlowRun.attempts.map(({ status, durationMs, startedAt }, index) => (
              <li key={startedAt}>
                <span>{index === 0 ? hookflow.first : hookflow.retry}</span>
                <strong>HTTP {status}</strong>
                <span>
                  +{number.format((Date.parse(startedAt) - start) / 1000)} {hookflow.seconds}
                  {" · "}
                  {number.format(durationMs)} {hookflow.milliseconds}
                </span>
              </li>
            ))}
          </ol>
          <p>{hookflow.signatures}</p>
          <ul className="pg-links">
            <li>
              <a href="/project-media/hookflow-retry.json">{hookflow.evidence}</a>
            </li>
          </ul>
          <figure className="case-figure">
            <a href={hookFlowRetry.src}>
              <Image
                src={hookFlowRetry}
                alt={hookflow.image}
                sizes="(max-width: 800px) 95vw, 760px"
              />
            </a>
            <figcaption>{hookflow.caption}</figcaption>
          </figure>
        </section>
      );
    }
    case "miniscript":
      return (
        <section aria-labelledby="case-demo">
          <h2 id="case-demo">{labels.miniscript.title}</h2>
          <p>{labels.miniscript.intro}</p>
          <pre className="case-code">
            <code>{`miniscript examples/closures.ms
miniscript --backend=tree examples/closures.ms
miniscript --dis examples/closures.ms`}</code>
          </pre>
          <div className="case-code-grid">
            <figure className="case-figure">
              <figcaption>{labels.miniscript.output}</figcaption>
              <pre className="case-code">
                <code>{"1\n2\n1\n3\n15\n0\n1\n4\nblock\nglobal"}</code>
              </pre>
            </figure>
            <figure className="case-figure">
              <figcaption>{labels.miniscript.bytecode}</figcaption>
              <pre className="case-code">
                <code>{miniScriptBytecode}</code>
              </pre>
            </figure>
          </div>
        </section>
      );
    case "swarm-arena-netcode":
      return (
        <section aria-labelledby="case-demo">
          <h2 id="case-live">{labels.swarm.liveTitle}</h2>
          <p>{labels.swarm.liveIntro}</p>
          <figure className="case-figure">
            <LazyVideo
              src="/media/swarm-netcode.mp4"
              poster="/media/swarm-netcode.jpg"
              label={labels.swarm.liveCaption}
            />
            <figcaption>
              {labels.swarm.liveCaption} ·{" "}
              <a href="https://chevvyokk.github.io/swarm-arena-netcode/" rel="noreferrer">
                {labels.swarm.liveLink} ↗
              </a>
            </figcaption>
          </figure>
          <h2 id="case-demo">{labels.swarm.title}</h2>
          <p>{labels.swarm.intro}</p>
          <SwarmTrace locale={locale} />
        </section>
      );
    default:
      return null;
  }
}

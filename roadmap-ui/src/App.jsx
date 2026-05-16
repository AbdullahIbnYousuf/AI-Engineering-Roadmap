import React, { useEffect, useMemo, useState } from "react";
import { marked } from "marked";

const STORAGE_KEY = "roadmap_tasks_v1";

function djb2(str) {
  let h = 5381;
  for (let i = 0; i < str.length; i++) {
    h = (h * 33) ^ str.charCodeAt(i);
  }
  // >>> 0 to ensure unsigned
  return "id_" + (h >>> 0).toString(36);
}

function parseTasksFromMarkdown(md) {
  const lines = md.split(/\r?\n/);
  const tasks = [];
  let currentPhase = "General";
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (/^#{1,6}\s+/.test(line)) {
      // take heading text as phase when depth is 2 or prefixed with '## '
      if (/^##\s+/.test(line)) currentPhase = line.replace(/^#{1,6}\s+/, "");
    }
    const m = line.match(/^- \[( |x|X)\] ?(.*)$/);
    if (m) {
      const done = m[1].toLowerCase() === "x";
      const title = m[2];
      const id = djb2(currentPhase + "::" + title);
      tasks.push({
        id,
        phase: currentPhase,
        title,
        done,
        date: "",
        comment: "",
      });
    }
  }
  return tasks;
}

function percent(n, d) {
  return d === 0 ? 0 : Math.round((n / d) * 100);
}

function RenderedMarkdown({ md, tasksById, toggleTask, updateTask }) {
  const tokens = marked.lexer(md || "");
  let currentPhase = "General";
  return tokens.map((token, idx) => {
    if (token.type === "heading") {
      if (token.depth === 2) currentPhase = token.text;
      const Heading = `h${token.depth}`;
      if (token.depth === 2) {
        const list = Object.values(tasksById).filter(
          (t) => t.phase === token.text,
        );
        const doneCount = list.filter((t) => t.done).length;
        const pct = percent(doneCount, list.length);
        return (
          <div key={idx} className="phase-header">
            {React.createElement(Heading, {}, token.text)}
            <div className="header-progress">
              <div className="header-bar" style={{ width: `${pct}%` }} />
              <div className="phase-stats">
                {doneCount}/{list.length} ({pct}%)
              </div>
            </div>
          </div>
        );
      }
      return (
        <div key={idx}>{React.createElement(Heading, {}, token.text)}</div>
      );
    }

    if (token.type === "paragraph") {
      return (
        <p
          key={idx}
          dangerouslySetInnerHTML={{ __html: marked.parseInline(token.text) }}
        />
      );
    }

    if (token.type === "list") {
      return (
        <ul key={idx}>
          {token.items.map((item, i) => {
            if (item.task) {
              const id = djb2(currentPhase + "::" + item.text);
              const t = tasksById[id] || {
                id,
                phase: currentPhase,
                title: item.text,
                done: false,
                date: "",
                comment: "",
              };
              return (
                <li key={id} className={t.done ? "done" : ""}>
                  <label>
                    <input
                      type="checkbox"
                      checked={!!t.done}
                      onChange={() => toggleTask(id)}
                    />
                    <span
                      className="title"
                      dangerouslySetInnerHTML={{
                        __html: marked.parseInline(item.text),
                      }}
                    />
                  </label>
                  <div className="inline-meta">
                    <input
                      type="date"
                      value={t.date || ""}
                      onChange={(e) => updateTask(id, { date: e.target.value })}
                    />
                    <input
                      className="comment"
                      placeholder="Comment"
                      value={t.comment || ""}
                      onChange={(e) =>
                        updateTask(id, { comment: e.target.value })
                      }
                    />
                  </div>
                </li>
              );
            }
            return (
              <li
                key={i}
                dangerouslySetInnerHTML={{
                  __html: marked.parseInline(item.text),
                }}
              />
            );
          })}
        </ul>
      );
    }

    // fallback: render raw token HTML
    return (
      <div
        key={idx}
        dangerouslySetInnerHTML={{ __html: marked.parse(token) }}
      />
    );
  });
}

export default function App() {
  const [md, setMd] = useState("");
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch("/ai_engineering_roadmap.md")
      .then((r) => r.text())
      .then((text) => {
        setMd(text);
        const parsed = parseTasksFromMarkdown(text);
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
        const merged = parsed.map((t) => ({ ...t, ...(saved[t.id] || {}) }));
        setTasks(merged);
      });
  }, []);

  useEffect(() => {
    const map = {};
    tasks.forEach((t) => (map[t.id] = t));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  }, [tasks]);

  const tasksById = useMemo(() => {
    const m = {};
    tasks.forEach((t) => (m[t.id] = t));
    return m;
  }, [tasks]);

  const total = tasks.length;
  const completed = tasks.filter((t) => t.done).length;

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const now = new Date().toISOString().slice(0, 10);
        const done = !t.done;
        return { ...t, done, date: done && !t.date ? now : done ? t.date : "" };
      }),
    );
  }

  function updateTask(id, fields) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...fields } : t)),
    );
  }

  return (
    <div className="container">
      <header>
        <h1>AI Engineering Roadmap</h1>
        <div className="overall">
          <div className="big-progress">
            <div
              className="big-progress-bar"
              style={{ width: `${percent(completed, total)}%` }}
            />
          </div>
          <div className="stats">
            {completed} / {total} completed ({percent(completed, total)}%)
          </div>
        </div>
      </header>

      <main>
        <section className="md-view">
          <RenderedMarkdown
            md={md}
            tasksById={tasksById}
            toggleTask={toggleTask}
            updateTask={updateTask}
          />
        </section>
      </main>

      <footer>
        <small>Progress stored in your browser.</small>
      </footer>
    </div>
  );
}

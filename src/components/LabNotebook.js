"use client";

import { useState } from "react";

const notes = [
  {
    tool: "Docker",
    command: "docker ps",
    note: "Lists the containers running on a host. It’s a quick way to see what’s serving traffic and which ports a container exposes.",
  },
  {
    tool: "systemd",
    command: "systemctl --failed",
    note: "Lists failed units. When a service hasn’t started, this gives me a place to begin investigating.",
  },
  {
    tool: "Bash",
    command: "bash -n script.sh",
    note: "Checks a Bash script’s syntax before running it. Handy when working on automation for the lab.",
  },
];

export default function LabNotebook() {
  const [selected, setSelected] = useState(0);
  const note = notes[selected];
  return (
    <div className="notebook">
      <div className="machines">
        <div>
          <div className="server-drawing" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <h3>Ubuntu Server</h3>
        </div>
        <div>
          <div className="pi-drawing" aria-hidden="true">
            <i />
          </div>
          <h3>Raspberry Pi Zero 2 W</h3>
        </div>
      </div>
      <div className="shell-notes">
        <h3>At the terminal</h3>
        <div
          className="command-buttons"
          role="group"
          aria-label="Command examples"
        >
          {notes.map((entry, index) => (
            <button
              key={entry.tool}
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            >
              {entry.tool}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="command-note" key={note.tool}>
          <code>
            <span aria-hidden="true">$ </span>
            {note.command}
          </code>
          <p>{note.note}</p>
        </div>
      </div>
    </div>
  );
}

"use client";

import { type ReactNode, useRef } from "react";
import { Tick } from "../Tick";
import { useSequence } from "./useSequence";

type Pane = "tasks" | "calendar" | "mail" | "chat" | "records" | "posts" | "bid" | "plan";
const LAST = 6;

const PANES: Record<Pane, { title: string; body: (step: number) => ReactNode }> = {
  tasks: {
    title: "Tasks",
    body: (n) => <ul className="s-tasks">{["Confirm travel dates", "Update the price list", "Chase two signatures", "Prepare the weekly report"].map((t, i) => <li key={t} data-on={n > i + 1}><i><Tick /></i>{t}</li>)}</ul>,
  },
  calendar: {
    title: "Appointments",
    body: (n) => (
      <div className="s-cal" data-moved={n >= 3}>
        {["9:00", "10:00", "11:00", "12:00"].map((t) => <span key={t}>{t}</span>)}
        <b className="a">Team call</b>
        <b className="b">Supplier</b>
        <b className="c">Client review</b>
      </div>
    ),
  },
  mail: {
    title: "Inbox",
    body: (n) => (
      <div className="s-mail" data-step={Math.min(3, Math.max(0, n - 1))}>
        <div className="folders"><span>Reply</span><span>Invoices</span><span>Later</span></div>
        <p>Can we move Friday?</p><p>Your invoice is attached</p><p>Monthly newsletter</p>
      </div>
    ),
  },
  chat: {
    title: "Customer chat",
    body: (n) => (
      <div className="s-chat">
        <p data-on={n >= 1}>Hi, where is my order?</p>
        <p className="us" data-on={n >= 3}>Let me check that for you.</p>
        <p className="us" data-on={n >= 4}>It left the warehouse today. Here is the tracking link.</p>
        <p data-on={n >= 6}>Great, thank you!</p>
      </div>
    ),
  },
  records: {
    title: "Customer records",
    body: (n) => <ul className="s-records" data-on={n >= 3}>{["Name", "Email", "Phone", "City", "Status"].map((t, i) => <li key={t}><b>{t}</b><span style={{ width: `${[62, 78, 48, 40, 55][i]}%` }} /></li>)}</ul>,
  },
  posts: {
    title: "Content plan",
    body: (n) => <ul className="s-posts">{["Mon", "Wed", "Fri"].map((t, i) => <li key={t} data-on={n > i * 2}><b>{t}</b><span /><em>{n > i * 2 ? "Scheduled" : "Draft"}</em></li>)}</ul>,
  },
  bid: {
    title: "Bid checklist",
    body: (n) => <ul className="s-tasks">{["Read the requirements", "Collect certificates", "Draft the proposal", "Check every form", "Submit before the deadline"].map((t, i) => <li key={t} data-on={n > i}><i><Tick /></i>{t}</li>)}</ul>,
  },
  plan: {
    title: "Project plan",
    body: (n) => <ul className="s-plan">{["Scope", "Quotes", "Materials", "Site work", "Handover"].map((t, i) => <li key={t} data-on={n > i}><b>{t}</b><span><i style={{ left: `${i * 17}%`, width: `${[26, 30, 28, 36, 32][i]}%` }} /></span></li>)}</ul>,
  },
};
const VIEWS: Record<string, Pane[]> = {
  "project-management": ["plan", "tasks", "calendar"],
  "administrative-support": ["calendar", "tasks", "mail"],
  "customer-support": ["chat", "mail", "tasks"],
  "data-management": ["records", "tasks", "mail"],
  "digital-support": ["posts", "calendar", "chat"],
  "bid-proposal-support": ["bid", "calendar", "tasks"],
};

/** An example working day. Names and messages are illustrative. */
export function AssistScene({ service = "" }: { service?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { step } = useSequence(ref, LAST, 1000);
  const panes = VIEWS[service] ?? ["tasks", "calendar", "mail", "chat"];
  return (
    <div ref={ref} className="scene s-assist" data-count={panes.length} aria-hidden="true">
      {panes.map((p) => <div key={p} className={`pane p-${p}`}><b className="pane-title">{PANES[p].title}</b>{PANES[p].body(step)}</div>)}
    </div>
  );
}

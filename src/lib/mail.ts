import { SITE } from "@/data/site";

/** Opens the visitor's email app. Nothing is sent to or stored on this website. */
export function openEmail(subject: string, lines: string[]) {
  const body = lines.join("\r\n");
  location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject.replace(/[\r\n]+/g, " "))}&body=${encodeURIComponent(body)}`;
}

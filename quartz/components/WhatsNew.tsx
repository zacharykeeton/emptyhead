import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { resolveRelative } from "../util/path"
import { classNames } from "../util/lang"

// Lists every note from the most recent publish date (frontmatter `date:`), newest day only.
export default (() => {
  const WhatsNew: QuartzComponent = ({ allFiles, fileData, displayClass }: QuartzComponentProps) => {
    const day = (d?: Date) => (d ? d.toISOString().slice(0, 10) : undefined)
    const notes = allFiles.filter(
      (f) => f.slug !== "index" && !f.slug?.startsWith("tags/") && f.frontmatter?.created,
    )
    const latest = notes.map((f) => day(f.dates?.created)).filter(Boolean).sort().pop()
    if (!latest) return null
    const pages = notes
      .filter((f) => day(f.dates?.created) === latest)
      .sort((a, b) => (a.frontmatter?.title ?? "").localeCompare(b.frontmatter?.title ?? ""))
    const label = new Date(latest + "T12:00:00Z").toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    })
    return (
      <div class={classNames(displayClass, "whats-new")}>
        <h2>What's New</h2>
        <p class="whats-new-date">{label}</p>
        <ul>
          {pages.map((p) => (
            <li>
              <a href={resolveRelative(fileData.slug!, p.slug!)} class="internal">
                {p.frontmatter?.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    )
  }
  WhatsNew.css = `
.whats-new { margin-top: 2rem; }
.whats-new h2 { margin-bottom: 0; }
.whats-new .whats-new-date { margin-top: 0.25rem; color: var(--gray); font-size: 0.9rem; }
.whats-new ul { padding-left: 1.2rem; }
`
  return WhatsNew
}) satisfies QuartzComponentConstructor

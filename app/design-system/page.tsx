import Button from "@/components/ui/Button";
import Divider from "@/components/ui/Divider";
import MockupFrame from "@/components/ui/MockupFrame";
import ProjectCard from "@/components/ui/ProjectCard";
import SectionHeader from "@/components/ui/SectionHeader";
import StatCard from "@/components/ui/StatCard";
import Tag from "@/components/ui/Tag";
import type { Metadata } from "next";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Design System — Yuan Zhuang",
};

// ─── Data ─────────────────────────────────────────────────────────────────────

const colorGroups = [
  {
    group: "Backgrounds",
    colors: [
      { token: "bg-base",      hex: "#FAFAF8" },
      { token: "bg-surface",   hex: "#FFFFFF"  },
      { token: "bg-subtle",    hex: "#F4F2ED"  },
      { token: "bg-dark",      hex: "#0D0B18"  },
      { token: "bg-dark-mid",  hex: "#1A1730"  },
      { token: "bg-dark-card", hex: "#241F38"  },
    ],
  },
  {
    group: "Text",
    colors: [
      { token: "text-primary",     hex: "#0D0B18" },
      { token: "text-secondary",   hex: "#6B6774" },
      { token: "text-tertiary",    hex: "#A39EAD" },
      { token: "text-inverse",     hex: "#FFFFFF" },
      { token: "text-inverse-dim", hex: "#BDB8CC" },
    ],
  },
  {
    group: "Accent",
    colors: [
      { token: "accent",       hex: "#7C5CFC" },
      { token: "accent-hover", hex: "#6544EA" },
      { token: "accent-light", hex: "#EEE9FF" },
      { token: "accent-dark",  hex: "#A68DFF" },
    ],
  },
  {
    group: "Semantic",
    colors: [
      { token: "success", hex: "#1DB87A" },
      { token: "warning", hex: "#F5A623" },
      { token: "error",   hex: "#E5484D" },
    ],
  },
  {
    group: "Borders",
    colors: [
      { token: "border-subtle",  hex: "#EDEAE3" },
      { token: "border-default", hex: "#D9D5CC" },
      { token: "border-dark",    hex: "#2E2945" },
      { token: "border-accent",  hex: "#7C5CFC" },
    ],
  },
];

const typeScale = [
  { token: "--text-display", size: "4.5–7.5rem", font: "display", sample: "Editorial design" },
  { token: "--text-6xl",     size: "3.75–5.5rem", font: "display", sample: "Product thinking" },
  { token: "--text-5xl",     size: "3–4rem",      font: "display", sample: "Interaction craft" },
  { token: "--text-4xl",     size: "2.25–3rem",   font: "display", sample: "Design leadership" },
  { token: "--text-3xl",     size: "1.75–2.25rem", font: "sans",   sample: "Case study heading" },
  { token: "--text-2xl",     size: "1.375–1.625rem", font: "sans", sample: "Section heading level" },
  { token: "--text-xl",      size: "1.25rem",     font: "sans",    sample: "Subheading level text" },
  { token: "--text-lg",      size: "1.125rem",    font: "sans",    sample: "Lead paragraph — interface design at scale." },
  { token: "--text-base",    size: "1rem",        font: "sans",    sample: "Body text — clear, readable prose at sixteen pixels for comfortable reading." },
  { token: "--text-sm",      size: "0.875rem",    font: "sans",    sample: "Secondary text, navigation labels, and metadata at fourteen pixels." },
  { token: "--text-xs",      size: "0.75rem",     font: "sans",    sample: "Caption · Metadata · Label · 12px" },
];

const spacingScale = [
  { token: "--space-1",  value: "4px",   px: 4   },
  { token: "--space-2",  value: "8px",   px: 8   },
  { token: "--space-3",  value: "12px",  px: 12  },
  { token: "--space-4",  value: "16px",  px: 16  },
  { token: "--space-5",  value: "20px",  px: 20  },
  { token: "--space-6",  value: "24px",  px: 24  },
  { token: "--space-8",  value: "32px",  px: 32  },
  { token: "--space-10", value: "40px",  px: 40  },
  { token: "--space-12", value: "48px",  px: 48  },
  { token: "--space-16", value: "64px",  px: 64  },
  { token: "--space-20", value: "80px",  px: 80  },
  { token: "--space-24", value: "96px",  px: 96  },
  { token: "--space-30", value: "120px", px: 120 },
  { token: "--space-40", value: "160px", px: 160 },
];

const radiusScale = [
  { token: "--radius-xs",   label: "xs",   value: "2px",    w: 56,  h: 56  },
  { token: "--radius-sm",   label: "sm",   value: "4px",    w: 56,  h: 56  },
  { token: "--radius-md",   label: "md",   value: "8px",    w: 56,  h: 56  },
  { token: "--radius-lg",   label: "lg",   value: "12px",   w: 56,  h: 56  },
  { token: "--radius-xl",   label: "xl",   value: "16px",   w: 56,  h: 56  },
  { token: "--radius-2xl",  label: "2xl",  value: "24px",   w: 64,  h: 64  },
  { token: "--radius-3xl",  label: "3xl",  value: "32px",   w: 72,  h: 72  },
  { token: "--radius-pill", label: "pill", value: "9999px", w: 120, h: 40  },
];

const shadowScale = [
  { token: "--shadow-xs",    label: "xs",    desc: "1px  ·  5%"   },
  { token: "--shadow-sm",    label: "sm",    desc: "8px  ·  7%"   },
  { token: "--shadow-md",    label: "md",    desc: "20px ·  9%"   },
  { token: "--shadow-lg",    label: "lg",    desc: "40px ·  11%"  },
  { token: "--shadow-xl",    label: "xl",    desc: "64px ·  14%"  },
  { token: "--shadow-float", label: "float", desc: "80px ·  18%"  },
  { token: "--shadow-glow",  label: "glow",  desc: "40px · purple" },
];

const navFoundations = [
  { id: "brand",      label: "Brand"      },
  { id: "color",      label: "Color"      },
  { id: "typography", label: "Typography" },
  { id: "spacing",    label: "Spacing"    },
  { id: "radius",     label: "Radius"     },
  { id: "shadows",    label: "Shadows"    },
];

const navComponents = [
  { id: "buttons",         label: "Buttons"         },
  { id: "tags",            label: "Tags"             },
  { id: "section-headers", label: "Section Headers" },
  { id: "stat-cards",      label: "Stat Cards"      },
  { id: "project-cards",   label: "Project Cards"   },
  { id: "mockup-frames",   label: "Mockup Frames"   },
  { id: "dividers",        label: "Dividers"        },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function DesignSystemPage() {
  return (
    <div className={styles.page}>

      {/* ── Sidebar ── */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <span className={styles.sidebarName}>Yuan Zhuang</span>
          <span className={styles.sidebarVersion}>v2.0 · 2026</span>
        </div>

        <nav className={styles.sidebarNav} aria-label="Design system sections">
          <div className={styles.navGroup}>
            <span className={styles.navGroupLabel}>Foundations</span>
            {navFoundations.map(({ id, label }) => (
              <a key={id} href={`#${id}`} className={styles.navLink}>{label}</a>
            ))}
          </div>
          <div className={styles.navGroup}>
            <span className={styles.navGroupLabel}>Components</span>
            {navComponents.map(({ id, label }) => (
              <a key={id} href={`#${id}`} className={styles.navLink}>{label}</a>
            ))}
          </div>
        </nav>
      </aside>

      {/* ── Main ── */}
      <div className={styles.main}>

        {/* Page Header */}
        <header className={styles.pageHead}>
          <span className={styles.breadcrumb}>Portfolio  /  Design System</span>
          <h1 className={styles.pageTitle}>Design<br />System</h1>
          <p className={styles.pageSubtitle}>
            Tokens and components for a premium product designer portfolio.
          </p>
          <div className={styles.pageMeta}>
            <span>Version 2.0</span>
            <span className={styles.bullet}>·</span>
            <span>2026</span>
            <span className={styles.bullet}>·</span>
            <span>13 sections</span>
          </div>
        </header>

        {/* ── 01. Brand ─────────────────────────────────────────────────────── */}
        <section className={styles.section} id="brand">
          <div className={styles.sectionHead}>
            <div className={styles.sectionEyebrow}>
              <span className={styles.sectionNum}>01</span>
              <span className={styles.sectionCat}>Brand</span>
            </div>
            <h2 className={styles.sectionTitle}>Brand Identity</h2>
            <p className={styles.sectionDesc}>
              The typographic voice and visual character of this portfolio.
            </p>
          </div>

          <div className={styles.specimens}>
            <div className={styles.specimen}>
              <p className={styles.specimenDisplay}>Design with<br />intention.</p>
              <div className={styles.specimenFooter}>
                <span className={styles.fontPill}>Display</span>
                <span className={styles.fontName}>DM Serif Display · 400</span>
              </div>
            </div>
            <div className={styles.specimen}>
              <p className={styles.specimenAlphabet}>
                AaBbCcDdEeFfGgHhIiJjKkLlMm<br />
                NnOoPpQqRrSsTtUuVvWwXxYyZz<br />
                0123456789  —  .,!?&amp;
              </p>
              <div className={styles.specimenFooter}>
                <span className={styles.fontPill}>Sans</span>
                <span className={styles.fontName}>Inter · 400–700</span>
              </div>
            </div>
          </div>

          <div className={styles.brandRow}>
            <div className={styles.accentSwatch}>
              <div className={styles.accentBlock} />
              <div className={styles.accentInfo}>
                <code className={styles.accentToken}>--color-accent</code>
                <span className={styles.accentHex}>#7C5CFC</span>
              </div>
            </div>
            <div className={styles.brandAttrs}>
              <span className={styles.attrsLabel}>Personality</span>
              <div className={styles.attrTags}>
                {["Systematic", "Craft-focused", "Human-centered", "Editorial", "Product-first"].map(
                  (attr) => <Tag key={attr} variant="accent">{attr}</Tag>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ── 02. Color ─────────────────────────────────────────────────────── */}
        <section className={styles.section} id="color">
          <div className={styles.sectionHead}>
            <div className={styles.sectionEyebrow}>
              <span className={styles.sectionNum}>02</span>
              <span className={styles.sectionCat}>Color</span>
            </div>
            <h2 className={styles.sectionTitle}>Color System</h2>
            <p className={styles.sectionDesc}>
              All surface, text, accent, semantic, and border tokens.
            </p>
          </div>

          <div className={styles.colorSection}>
            {colorGroups.map(({ group, colors }) => (
              <div key={group} className={styles.swatchGroup}>
                <span className={styles.swatchGroupName}>{group}</span>
                <div className={styles.swatchGrid}>
                  {colors.map(({ token, hex }) => (
                    <div key={token} className={styles.swatch}>
                      <div className={styles.swatchColor} style={{ background: hex }} />
                      <div className={styles.swatchMeta}>
                        <code className={styles.swatchName}>{token}</code>
                        <span className={styles.swatchHex}>{hex}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── 03. Typography ────────────────────────────────────────────────── */}
        <section className={styles.section} id="typography">
          <div className={styles.sectionHead}>
            <div className={styles.sectionEyebrow}>
              <span className={styles.sectionNum}>03</span>
              <span className={styles.sectionCat}>Typography</span>
            </div>
            <h2 className={styles.sectionTitle}>Type Scale</h2>
            <p className={styles.sectionDesc}>
              Fluid display sizes (DM Serif Display) and fixed UI sizes (Inter).
            </p>
          </div>

          <div className={styles.typeScale}>
            {typeScale.map(({ token, size, font, sample }) => (
              <div key={token} className={styles.typeRow}>
                <div className={styles.typeMeta}>
                  <code className={styles.typeToken}>{token}</code>
                  <span className={styles.typeSize}>{size}</span>
                </div>
                <p
                  className={styles.typeSample}
                  style={{
                    fontFamily:
                      font === "display"
                        ? "var(--font-display)"
                        : "var(--font-sans)",
                    fontSize: `var(${token})`,
                    letterSpacing:
                      font === "display"
                        ? "var(--tracking-tight)"
                        : "var(--tracking-normal)",
                  }}
                >
                  {sample}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── 04. Spacing ───────────────────────────────────────────────────── */}
        <section className={styles.section} id="spacing">
          <div className={styles.sectionHead}>
            <div className={styles.sectionEyebrow}>
              <span className={styles.sectionNum}>04</span>
              <span className={styles.sectionCat}>Spacing</span>
            </div>
            <h2 className={styles.sectionTitle}>Spacing Scale</h2>
            <p className={styles.sectionDesc}>4pt base scale — 14 steps from 4px to 160px.</p>
          </div>

          <div className={styles.spacingScale}>
            {spacingScale.map(({ token, value, px }) => (
              <div key={token} className={styles.spacingRow}>
                <code className={styles.spacingToken}>{token}</code>
                <div
                  className={styles.spacingBar}
                  style={{ width: `${Math.max(px, 3)}px` }}
                />
                <span className={styles.spacingValue}>{value}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── 05. Radius ────────────────────────────────────────────────────── */}
        <section className={styles.section} id="radius">
          <div className={styles.sectionHead}>
            <div className={styles.sectionEyebrow}>
              <span className={styles.sectionNum}>05</span>
              <span className={styles.sectionCat}>Radius</span>
            </div>
            <h2 className={styles.sectionTitle}>Border Radius</h2>
            <p className={styles.sectionDesc}>8 steps from sharp to pill.</p>
          </div>

          <div className={styles.radiusGrid}>
            {radiusScale.map(({ token, label, value, w, h }) => (
              <div key={token} className={styles.radiusItem}>
                <div
                  className={styles.radiusBox}
                  style={{
                    width: `${w}px`,
                    height: `${h}px`,
                    borderRadius: `var(${token})`,
                  }}
                />
                <div className={styles.radiusMeta}>
                  <span className={styles.radiusLabel}>{label}</span>
                  <span className={styles.radiusValue}>{value}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── 06. Shadows ───────────────────────────────────────────────────── */}
        <section className={styles.section} id="shadows">
          <div className={styles.sectionHead}>
            <div className={styles.sectionEyebrow}>
              <span className={styles.sectionNum}>06</span>
              <span className={styles.sectionCat}>Shadows</span>
            </div>
            <h2 className={styles.sectionTitle}>Shadow Scale</h2>
            <p className={styles.sectionDesc}>
              Elevation from xs to float, plus a purple glow variant.
            </p>
          </div>

          <div className={styles.shadowPreview}>
            {shadowScale.map(({ token, label, desc }) => (
              <div
                key={token}
                className={styles.shadowCard}
                style={{ boxShadow: `var(${token})` }}
              >
                <span className={styles.shadowLabel}>{label}</span>
                <span className={styles.shadowDesc}>{desc}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── 07. Buttons ───────────────────────────────────────────────────── */}
        <section className={styles.section} id="buttons">
          <div className={styles.sectionHead}>
            <div className={styles.sectionEyebrow}>
              <span className={styles.sectionNum}>07</span>
              <span className={styles.sectionCat}>Components</span>
            </div>
            <h2 className={styles.sectionTitle}>Button</h2>
            <p className={styles.sectionDesc}>
              4 variants × 3 sizes. Renders as{" "}
              <code style={{ fontFamily: "var(--font-mono)", fontSize: "0.9em" }}>&lt;button&gt;</code> or{" "}
              <code style={{ fontFamily: "var(--font-mono)", fontSize: "0.9em" }}>&lt;Link&gt;</code> via{" "}
              <code style={{ fontFamily: "var(--font-mono)", fontSize: "0.9em" }}>href</code> prop.
            </p>
          </div>

          <div className={styles.componentRows}>
            <div className={styles.componentRow}>
              <span className={styles.rowLabel}>Variants</span>
              <div className={styles.flexWrap}>
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="dark">Dark</Button>
              </div>
            </div>
            <div className={styles.componentRow}>
              <span className={styles.rowLabel}>Sizes</span>
              <div className={styles.flexWrap}>
                <Button size="sm">Small</Button>
                <Button size="md">Medium</Button>
                <Button size="lg">Large</Button>
              </div>
            </div>
            <div className={styles.componentRow}>
              <span className={styles.rowLabel}>Disabled</span>
              <div className={styles.flexWrap}>
                <Button disabled>Primary</Button>
                <Button variant="secondary" disabled>Secondary</Button>
                <Button variant="ghost" disabled>Ghost</Button>
              </div>
            </div>
          </div>
        </section>

        {/* ── 08. Tags ──────────────────────────────────────────────────────── */}
        <section className={styles.section} id="tags">
          <div className={styles.sectionHead}>
            <div className={styles.sectionEyebrow}>
              <span className={styles.sectionNum}>08</span>
              <span className={styles.sectionCat}>Components</span>
            </div>
            <h2 className={styles.sectionTitle}>Tag</h2>
            <p className={styles.sectionDesc}>
              6 semantic variants, 2 sizes. Used for categories, labels, and status.
            </p>
          </div>

          <div className={styles.componentRows}>
            <div className={styles.componentRow}>
              <span className={styles.rowLabel}>Variants</span>
              <div className={styles.flexWrap}>
                <Tag>Default</Tag>
                <Tag variant="accent">Accent</Tag>
                <Tag variant="success">Success</Tag>
                <Tag variant="warning">Warning</Tag>
                <Tag variant="error">Error</Tag>
                <Tag variant="dark">Dark</Tag>
              </div>
            </div>
            <div className={styles.componentRow}>
              <span className={styles.rowLabel}>Sizes</span>
              <div className={styles.flexWrap}>
                <Tag size="sm">Small (sm)</Tag>
                <Tag size="md" variant="accent">Medium (md)</Tag>
              </div>
            </div>
          </div>
        </section>

        {/* ── 09. Section Headers ───────────────────────────────────────────── */}
        <section className={styles.section} id="section-headers">
          <div className={styles.sectionHead}>
            <div className={styles.sectionEyebrow}>
              <span className={styles.sectionNum}>09</span>
              <span className={styles.sectionCat}>Components</span>
            </div>
            <h2 className={styles.sectionTitle}>Section Header</h2>
            <p className={styles.sectionDesc}>
              Eyebrow + headline + descriptor. Left or center aligned, 3 sizes.
            </p>
          </div>

          <div className={styles.sectionHeaderStack}>
            <SectionHeader
              eyebrow="Selected Work"
              headline="Projects built with care and precision."
              descriptor="A collection of product design work spanning fintech, SaaS, and consumer applications."
              size="md"
            />
            <SectionHeader
              eyebrow="About"
              headline="Design at the intersection of clarity and craft."
              size="lg"
              align="center"
            />
            <SectionHeader
              eyebrow="Process"
              headline="How I work."
              descriptor="Research, systems thinking, and rapid iteration."
              size="sm"
            />
          </div>
        </section>

        {/* ── 10. Stat Cards ────────────────────────────────────────────────── */}
        <section className={styles.section} id="stat-cards">
          <div className={styles.sectionHead}>
            <div className={styles.sectionEyebrow}>
              <span className={styles.sectionNum}>10</span>
              <span className={styles.sectionCat}>Components</span>
            </div>
            <h2 className={styles.sectionTitle}>Stat Card</h2>
            <p className={styles.sectionDesc}>
              Large metric display with label, description, and optional trend indicator.
            </p>
          </div>

          <div className={styles.statGrid}>
            <StatCard
              value="24"
              label="Projects shipped"
              description="Across fintech, SaaS, and consumer apps"
              trend={{ direction: "up", label: "+6 this year" }}
            />
            <StatCard
              value="8"
              label="Years of experience"
              description="Product design, systems design, and research"
            />
            <StatCard
              value="4.9"
              label="Client satisfaction"
              description="Average rating across 18 engagements"
              trend={{ direction: "up", label: "Top 5%" }}
            />
          </div>
        </section>

        {/* ── 11. Project Cards ─────────────────────────────────────────────── */}
        <section className={styles.section} id="project-cards">
          <div className={styles.sectionHead}>
            <div className={styles.sectionEyebrow}>
              <span className={styles.sectionNum}>11</span>
              <span className={styles.sectionCat}>Components</span>
            </div>
            <h2 className={styles.sectionTitle}>Project Card</h2>
            <p className={styles.sectionDesc}>
              Thumbnail + metadata + hover lift. Renders as a link when{" "}
              <code style={{ fontFamily: "var(--font-mono)", fontSize: "0.9em" }}>href</code> is provided.
            </p>
          </div>

          <div className={styles.projectGrid}>
            <ProjectCard
              title="Wealthfront Cash"
              description="Redesigned the high-yield savings onboarding flow, reducing drop-off by 34%."
              tags={["Product Design", "Fintech"]}
              year="2024"
              role="Lead Designer"
              placeholderColor="linear-gradient(135deg, #7C5CFC 0%, #A68DFF 100%)"
              href="#"
            />
            <ProjectCard
              title="Portfolio Design System"
              description="Built a comprehensive design system from scratch, adopted across 4 product teams."
              tags={["Design Systems", "Components"]}
              year="2023"
              role="Systems Designer"
              placeholderColor="linear-gradient(135deg, #0D0B18 0%, #241F38 100%)"
              href="#"
            />
            <ProjectCard
              title="Onboarding Redesign"
              description="Reduced time-to-value from 12 minutes to under 4 through progressive disclosure."
              tags={["UX Research", "SaaS"]}
              year="2023"
              role="Product Designer"
              placeholderColor="linear-gradient(135deg, #1DB87A 0%, #A8F0D4 100%)"
              href="#"
            />
          </div>
        </section>

        {/* ── 12. Mockup Frames ─────────────────────────────────────────────── */}
        <section className={styles.section} id="mockup-frames">
          <div className={styles.sectionHead}>
            <div className={styles.sectionEyebrow}>
              <span className={styles.sectionNum}>12</span>
              <span className={styles.sectionCat}>Components</span>
            </div>
            <h2 className={styles.sectionTitle}>Mockup Frame</h2>
            <p className={styles.sectionDesc}>
              Pure-CSS browser and mobile frames. Accepts children or an image{" "}
              <code style={{ fontFamily: "var(--font-mono)", fontSize: "0.9em" }}>src</code>.
            </p>
          </div>

          <div className={styles.mockupRow}>
            <div className={styles.browserWrap}>
              <MockupFrame variant="browser">
                <div
                  className={styles.mockupPlaceholder}
                  style={{
                    height: "320px",
                    background: "linear-gradient(135deg, #EEE9FF 0%, #7C5CFC 60%, #0D0B18 100%)",
                    fontSize: "var(--text-3xl)",
                  }}
                >
                  Browser
                </div>
              </MockupFrame>
            </div>

            <MockupFrame variant="mobile">
              <div
                className={styles.mockupPlaceholder}
                style={{
                  height: "100%",
                  minHeight: "320px",
                  background: "linear-gradient(180deg, #0D0B18 0%, #241F38 60%, #7C5CFC 100%)",
                  fontSize: "var(--text-2xl)",
                }}
              >
                Mobile
              </div>
            </MockupFrame>
          </div>
        </section>

        {/* ── 13. Dividers ──────────────────────────────────────────────────── */}
        <section className={styles.section} id="dividers">
          <div className={styles.sectionHead}>
            <div className={styles.sectionEyebrow}>
              <span className={styles.sectionNum}>13</span>
              <span className={styles.sectionCat}>Components</span>
            </div>
            <h2 className={styles.sectionTitle}>Divider</h2>
            <p className={styles.sectionDesc}>
              Horizontal rule with an optional centered label.
            </p>
          </div>

          <div className={styles.dividerStack}>
            <Divider />
            <Divider label="Or continue with" />
            <Divider label="2023 — 2024" />
          </div>
        </section>

      </div>
    </div>
  );
}

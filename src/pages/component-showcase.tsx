import { Card, CardContent, CardHeader, CardTitle, CardDescription, Button, Badge, Tabs } from "@nishag619/glass-ui"
import { useState } from "react"

const components = [
  { name: "Button", variants: "8 variants, 4 sizes", category: "Actions" },
  { name: "Input", variants: "Text, email, password, search", category: "Forms" },
  { name: "Card", variants: "Glass, panel, regular", category: "Layout" },
  { name: "Dialog", variants: "Modal, alert, confirm", category: "Overlays" },
  { name: "Select", variants: "Single, multi, combobox", category: "Forms" },
  { name: "Tabs", variants: "Horizontal, vertical", category: "Layout" },
  { name: "Avatar", variants: "Image, fallback, initials", category: "Data Display" },
  { name: "Badge", variants: "6 color variants", category: "Data Display" },
  { name: "Toast", variants: "Success, error, warning, info", category: "Feedback" },
  { name: "Sidebar", variants: "Collapsible, menu, footer", category: "Layout" },
  { name: "Modal", variants: "8 sizes, 5 positions", category: "Overlays" },
  { name: "Accordion", variants: "Single, multiple", category: "Layout" },
  { name: "Switch", variants: "On/off with labels", category: "Forms" },
  { name: "Checkbox", variants: "Checked, indeterminate", category: "Forms" },
  { name: "Progress", variants: "Linear, indeterminate", category: "Data Display" },
  { name: "Tooltip", variants: "Top, bottom, left, right", category: "Overlays" },
]

const categories = ["All", "Actions", "Forms", "Layout", "Overlays", "Data Display", "Feedback"]

export default function ComponentShowcasePage() {
  const [activeTab, setActiveTab] = useState("All")

  const filtered = activeTab === "All" ? components : components.filter((c) => c.category === activeTab)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Component Showcase</h2>
        <p className="text-muted-foreground">Browse all Glass UI components with glassmorphism styling.</p>
      </div>

      <div className="flex gap-2 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`px-3 py-1.5 text-sm rounded-full transition-colors ${
              activeTab === cat
                ? "bg-[#4f8cff] text-white"
                : "bg-[#f5f3f0] text-foreground hover:bg-[#e8e5e0]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((comp) => (
          <Card key={comp.name} className="glass-card">
            <CardHeader>
              <CardTitle className="text-sm">{comp.name}</CardTitle>
              <CardDescription>{comp.variants}</CardDescription>
            </CardHeader>
            <CardContent>
              <Badge variant="outline">{comp.category}</Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

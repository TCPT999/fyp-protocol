# FYP: FORK YOUR PATH

> Knowledge scales by losing specificity. We scale by preserving it.

**Don't Follow. Fork.**

---

## What Is This?

FYP is an anti-guru knowledge map. A living, unflinching documentation of your decisions, failures, pivots, and breakthroughs. 

Every entry is a data point. Not sanitized. Not polished. **Raw**.

Generic advice scales because it's forgettable. Your specific path—your dead ends, your weird pivots, your unpopular wins—becomes infinitely more valuable when shared as *actual documented reality*.

This is not a blog. This is not a course. This is a **source of truth**.

---

## The Philosophy

Most knowledge products are **prescriptive**: "Do this and you'll succeed."

FYP is **descriptive**: "Here's exactly what I did, what worked, what catastrophically failed, and what I learned."

Your fork is your truth.

### Why Fork?

- Your context is unique. Copy-pasting someone's playbook is why most advice fails.
- Your failures are your moat. The dead ends you document are the roadmap others need.
- Specificity compounds. One person's specific "I tried X and it broke" is worth 100 generic blog posts.

---

## How to Use

### 1. Fork This Repo

Click the **"FORK THIS MAP"** button or:

```bash
git clone https://github.com/your-username/fyp-protocol.git
cd fyp-protocol
```

### 2. Edit `journey.json`

Replace the sample entries with YOUR decisions, failures, and wins. The schema is simple:

```json
{
  "id": "unique_identifier",
  "timestamp": "2026-06-08T14:30:00Z",
  "type": "breakthrough|dead_end|pivot|entry|exit",
  "title": "What happened",
  "context": "What was the situation?",
  "reasoning": "Why did you do this?",
  "outcome": "What actually happened?",
  "lessons": ["Lesson 1", "Lesson 2"],
  "verified": true,
  "tags": ["tag1", "tag2"]
}
```

**Types:**
- **`breakthrough`**: Major win. Something that worked and changed trajectory.
- **`dead_end`**: Failed attempt. Capital lost, time spent, nothing gained.
- **`pivot`**: Course correction based on new information.
- **`entry`**: New phase or experiment began.
- **`exit`**: You left something or something ended.

### 3. Deploy to GitHub Pages

1. Push your changes:
   ```bash
   git add .
   git commit -m "Update my knowledge map"
   git push
   ```

2. Enable GitHub Pages:
   - Go to Settings → Pages
   - Source: `main` branch, `/root` folder
   - Your map is now live at `https://your-username.github.io/fyp-protocol/`

### 4. Share Your Fork

Link to it. Let others see your actual path, not a sanitized version.

---

## The Interface

**Left Panel (Timeline):** Your journey as a vertical map. Each node is color-coded:
- 🟢 Green = Breakthrough
- 🔴 Red = Dead End
- 🔵 Cyan = Pivot
- 🟠 Orange = Entry/Exit

Click any node to inspect the details.

**Right Panel (Data Terminal):** Full entry details, lessons learned, and metadata.

---

## Rules for Your Fork

### DO:

- **Document failures.** The dead ends are the map.
- **Include context.** "I failed" is useless. "I failed because X, wasted Y capital, spent Z months" is a data point.
- **Update regularly.** This isn't a once-a-year project. This is a living map.
- **Be specific.** Not "raised funding," but "raised $X on Y terms, took Z months, required A commitment."
- **Verify entries.** Check the `verified` flag. Only mark things you've personally experienced or have data for.

### DON'T:

- **Sanitize your outcomes.** If you lost money, say it. If it was stupid, say it.
- **Generic advice.** This isn't a playbook. Playbooks fail. Specificity survives.
- **Predict the future.** Document what happened, not what you think will happen.
- **Copy others' entries.** Your fork is your map. Make it yours.

---

## Schema Reference

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `id` | string | Yes | Unique identifier (e.g., `entry_001_startup_fail`) |
| `timestamp` | ISO 8601 | Yes | When this happened (e.g., `2026-06-08T14:30:00Z`) |
| `type` | enum | Yes | `breakthrough`, `dead_end`, `pivot`, `entry`, `exit` |
| `title` | string | Yes | Short headline of what happened |
| `context` | string | Yes | Situation before the decision |
| `reasoning` | string | Yes | Why you made this decision |
| `outcome` | string | Yes | What actually happened |
| `lessons` | array | No | List of lessons learned |
| `verified` | boolean | Yes | Have you personally verified this? |
| `tags` | array | No | Categorical tags for filtering |

---

## Customization

The styling is in `style.css`. Want a different color scheme? Modify the CSS variables at the top:

```css
:root {
    --color-success: #00ff41;    /* Green */
    --color-failure: #ff003c;    /* Red */
    --color-pivot: #00d4ff;      /* Cyan */
    /* ... more */
}
```

The logic is in `script.js`. The layout is in `index.html`. Everything is vanilla—no frameworks, no dependencies. Modify freely.

---

## Why This Matters

Most people follow paths that were optimized for someone else. They read the blog post, the tweet thread, the course. It works sometimes. Usually, it doesn't.

The ones who win are the ones who **fork**—who take a path, modify it for their context, document what happened, and share the raw results.

This isn't about you becoming a guru. It's about you becoming a **reliable data source** for your specific domain.

---

## Technical Details

- **Pure HTML/CSS/JS:** No dependencies. Runs anywhere.
- **GitHub Pages compatible:** Free hosting.
- **Responsive:** Desktop command-center view. Mobile-friendly.
- **Offline capable:** Works without internet (once loaded).

---

## License

MIT. Fork it, modify it, own it. Make it yours.

---

## Contributing

See a bug? Want to improve the interface? This repo is open for PRs. But remember—this is an opinionated project. The vibe is deliberate.

---

## The Pitch

Stop consuming advice. Start documenting reality.

Your path. Your data. Your fork.

**[FORK THIS MAP]**

---

*Built on Truth. Forked on GitHub.*

```
FYP PROTOCOL v1.0
---
[ READY TO FORK ]
```

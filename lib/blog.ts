export interface Article {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  content: string; // HTML content
  datePublished: string; // ISO date
  keyword: string;
}

export const articles: Article[] = [
  {
    slug: "how-to-track-daily-habits-with-heatmaps",
    title:
      "How to Track Daily Habits with Heatmaps (No App Downloads Required)",
    description:
      "Learn how heatmaps beat checkboxes for habit tracking. Set up categories, read patterns, and use streaks to stay motivated — all without downloading any app.",
    keyword: "track daily habits heatmap",
    excerpt:
      "Checkboxes tell you whether you did something. Heatmaps tell you how much you did it, when you did it, and whether your habits are actually growing. Here's why the visual approach wins — and how to set one up today.",
    datePublished: "2025-03-01",
    content: `
<h2>Why Heatmaps Beat Checkboxes for Tracking Daily Habits</h2>
<p>If you've ever tried to build a habit using a paper checklist or a basic to-do app, you've probably hit the same wall: you check off a box, feel a brief spark of satisfaction, and then move on. But the next morning, that spark is gone. The box is empty again. The slate is clean — too clean. There's no memory of the work you put in last week, no visible reward for the streak you built last month.</p>
<p>Heatmaps fix this. A heatmap doesn't just answer <em>did I do it?</em> — it answers <em>how much did I do it, when did I do it, and is the habit actually growing over time?</em> It turns your effort into a visual record you can look back on with pride. This is the same psychology behind GitHub's famous contribution graph: developers don't just see a list of commits, they see a mosaic of color that represents their entire year of work.</p>
<p>Research in behavioral psychology backs this up. Visual cues that show progress over time activate what's called the <strong>goal-gradient effect</strong> — the closer you feel to a visible goal, the more motivated you become to push through. A heatmap always shows you how close you are to maintaining a streak, filling a gap, or beating last month's record.</p>

<h2>Setting Up Your Habit Categories</h2>
<p>The first step to using a heatmap tracker like DailyHeat is deciding what to track. The most effective setups focus on <strong>2–5 categories</strong>. Too few and you miss important areas of your life. Too many and you'll burn out trying to log everything.</p>
<p>Good starting categories for most people:</p>
<ul>
  <li><strong>Exercise</strong> — workouts, walks, stretching sessions</li>
  <li><strong>Deep work</strong> — focused coding, writing, study hours</li>
  <li><strong>Reading</strong> — books, articles, anything that expands your thinking</li>
  <li><strong>Mindfulness</strong> — meditation, journaling, breathwork</li>
</ul>
<p>With DailyHeat, each category gets its own color-coded heatmap row. You log a value each day (minutes, pages, reps — whatever unit makes sense for the habit), and the app shades that cell from light to dark based on how much you did. A pale cell means a light day. A fully saturated cell means you crushed it.</p>
<p>Keep your categories broad enough to be forgiving. "Exercise" beats "30 minutes of HIIT" because life happens and a 10-minute walk should still count. The goal is a long-term record, not a pass/fail report card.</p>

<h2>Reading Heatmap Patterns Like a Pro</h2>
<p>Once you've been tracking for a few weeks, your heatmap will start telling you stories you didn't expect. Here are the four most common patterns and what they mean:</p>
<p><strong>The Weekend Warrior</strong> — Your weekdays are pale, but your weekends are deep green. This is common for people whose habits depend on free time. The fix: find micro-habits that fit inside a busy weekday. Even 15 minutes keeps the chain alive.</p>
<p><strong>The Fast Starter</strong> — The first week of every month is blazing, then it fades. This often signals that your habit is tied to motivation rather than routine. The fix: anchor the habit to an existing behavior (after coffee, before bed) so it doesn't rely on willpower.</p>
<p><strong>The Gradual Growth</strong> — The most beautiful pattern. Your average shade slowly gets darker over weeks and months. This means the habit is compounding. Keep going.</p>
<p><strong>The Long Gap</strong> — A row of empty cells after a period of good activity. This usually marks a vacation, a stressful event, or a loss of momentum. The fix: don't try to make up for lost time. Just restart. The heatmap will show recovery, and that narrative is just as powerful.</p>

<h2>Using Streaks as Motivation Without Becoming Obsessed</h2>
<p>Streaks are a double-edged sword. On one hand, they're incredibly motivating — seeing 30 consecutive days of green is genuinely exciting. On the other hand, they can become a source of anxiety, and the moment a streak breaks, many people give up entirely.</p>
<p>The right way to use streaks with a heatmap is to treat them as <em>context</em>, not <em>contracts</em>. Your current streak is interesting. Your longest streak is a goal. But what matters most is the overall density of your heatmap over months and years.</p>
<p>DailyHeat tracks both: your current streak and your all-time record for each category. When a streak breaks, you haven't failed — you have new information. Maybe your habit was too demanding. Maybe you need a rest day built in. The heatmap doesn't judge; it just shows you the truth.</p>
<p>A practical technique: commit to a "minimum viable habit." Instead of "run 5km every day," commit to "put on my shoes." The minimum is so easy it's almost impossible to break the streak. On hard days, that's all you do. On good days, you go further. Over time, your heatmap will reflect the reality of a sustainable, growing practice.</p>

<h2>Getting Started Today</h2>
<p>The best habit tracker is the one you'll actually use. DailyHeat runs entirely in your browser — no downloads, no accounts, no subscription fees. Your data is stored locally, which means it's private by default. You can start tracking in about 30 seconds.</p>
<p>Set up two or three categories, log today's activity, and come back tomorrow. In a week you'll have a heatmap. In a month you'll have a story. In a year, you'll have a record of a life well-lived.</p>
<p style="margin-top: 2rem;">
  <a href="/app" style="color: #22c55e; font-weight: 600;">Try DailyHeat free — no signup required →</a>
</p>
`,
  },
  {
    slug: "github-contribution-graph-for-real-life",
    title:
      "GitHub Contribution Graph for Real Life: Track Everything You Do",
    description:
      "The GitHub contribution graph is one of the most powerful motivational tools in software. Here's how to apply the same psychology to your workouts, reading, study, and every other important habit.",
    keyword: "github contribution graph real life",
    excerpt:
      "GitHub's contribution graph turned software development into something visual, social, and deeply motivating. What if you could have the same green-square effect for your workouts, reading habit, and everything else you care about?",
    datePublished: "2025-03-08",
    content: `
<h2>The Psychology of Green Squares</h2>
<p>If you've spent any time on GitHub, you've seen the contribution graph: a grid of small squares spanning an entire year, each one shaded from pale green to deep forest green depending on how much code you pushed that day. It's a deceptively simple visualization, but it's one of the most psychologically powerful tools in modern software.</p>
<p>Why does it work so well? Three reasons.</p>
<p>First, it provides <strong>identity reinforcement</strong>. A full, dense contribution graph tells a story about who you are: someone who codes consistently, who shows up even on weekends, who treats their craft seriously. That narrative becomes part of how you see yourself — and once an identity is established, behavior tends to follow.</p>
<p>Second, it creates <strong>loss aversion in reverse</strong>. Normally, loss aversion makes us scared of losing what we have. With a streak of green squares, this turns into motivation: you don't want to break the chain. Even on days when you have zero intrinsic motivation, the visual record of what you'd be destroying is enough to get you to do <em>something</em>.</p>
<p>Third, it gives you <strong>long-range feedback</strong>. Most habit trackers only tell you about today or this week. The contribution graph shows you the whole year at once. You can see at a glance if March was stronger than February, whether you tend to slack in summer, and whether you're generally improving. This kind of macro-level perspective is rare and enormously valuable.</p>

<h2>Applying the Graph to Workouts, Reading, and Study</h2>
<p>The contribution graph metaphor doesn't have to stay inside GitHub. Any activity you do repeatedly — with varying intensity, over long periods — is a perfect candidate for heatmap tracking.</p>
<p><strong>Workouts</strong> are perhaps the most obvious fit. You could track total minutes of exercise each day, with pale squares for light days (a 20-minute walk) and dark squares for heavy days (a 90-minute lifting session). Over months, you'd see seasonal patterns, recovery weeks, and your overall trajectory. Plateaus become visible. Progress becomes undeniable.</p>
<p><strong>Reading</strong> is another great candidate. Log pages read per day. You'll quickly notice whether you're actually reading consistently or just telling yourself you read a lot. You'll see the books that absorbed you completely (dense green weeks) versus the slogs that dragged on (pale, patchy rows). Over years, it becomes a record of your intellectual life.</p>
<p><strong>Study and deep work</strong> are where many people find the most value. Knowledge workers often struggle with the feeling that they're not making progress — days blur together, and it's hard to see growth. A heatmap for focused study hours cuts through that fog. It shows you exactly how much time you invested, when your best periods were, and whether you're genuinely making the commitment your goals require.</p>
<p>You can track multiple categories simultaneously. Each one gets its own heatmap row, so you can see at a glance how your exercise compares to your study time, or whether your reading habit tends to collapse when work gets busy.</p>

<h2>How Visual Tracking Changes Behavior</h2>
<p>There's solid science behind the effectiveness of visual tracking. A landmark study published in the <em>Journal of Consumer Research</em> found that people who tracked their progress visually — as opposed to numerically — were significantly more likely to maintain a behavior over time. The visual representation activates parts of the brain involved in spatial memory and pattern recognition, making the progress feel more real and more personal.</p>
<p>But the mechanism runs even deeper than that. Visual tracking changes how you <em>narrate your own life</em>. When you can see a year of consistent workout days rendered as a colorful grid, you're not just looking at data — you're looking at a version of yourself that you've earned through action. That self-image becomes self-fulfilling. You want to protect it. You want to extend it.</p>
<p>Contrast this with the typical habit-tracking experience: a list of checked boxes that resets every day, or a streak counter that lives in an app you open once a week. These formats have no persistent visual identity. They tell you whether you did something, but they don't build a <em>story</em>.</p>
<p>Heatmaps build stories. And stories are what keep habits alive.</p>

<h2>Setting Up Your Real-Life Contribution Graph</h2>
<p>Getting started is simpler than you might think. The key decisions are:</p>
<p><strong>What to track:</strong> Start with your two or three highest-priority habits. These should be things you genuinely want to do more of, not things you feel guilty about skipping. The heatmap should feel like a celebration of effort, not a record of failures.</p>
<p><strong>What unit to log:</strong> Use a unit that's meaningful and easy to record. Minutes of exercise. Pages read. Hours of focused work. The number itself isn't as important as the consistency of logging it.</p>
<p><strong>When to log:</strong> Pick a consistent time — morning review or evening wind-down both work well. The logging habit should be as automatic as the activity itself.</p>
<p>DailyHeat handles the rest. It stores your data locally in your browser, so there's no account to create and no data leaving your device. The heatmap updates instantly as you log, and you can see up to a full year of activity at once — your personal contribution graph for real life.</p>
<p style="margin-top: 2rem;">
  <a href="/app" style="color: #22c55e; font-weight: 600;">Start building your contribution graph — free, no signup →</a>
</p>
`,
  },
  {
    slug: "dailyheat-vs-habitica-vs-streaks",
    title:
      "DailyHeat vs Habitica vs Streaks: Free Habit Trackers Compared (2025)",
    description:
      "Comparing DailyHeat, Habitica, Streaks, and Everyday for habit tracking in 2025. See which free habit tracker is right for you across price, heatmap views, multi-category support, and more.",
    keyword: "dailyheat vs habitica vs streaks",
    excerpt:
      "There are dozens of habit trackers out there, and picking the wrong one is a real risk — you'll spend time setting it up, building a streak, and then realize it doesn't do what you actually need. Here's an honest comparison of the four most popular options.",
    datePublished: "2025-03-15",
    content: `
<h2>Choosing the Right Habit Tracker in 2025</h2>
<p>The habit tracking market is crowded. There are dozens of apps competing for space on your phone's home screen, each promising to transform your routines into lasting change. Most of them are fine. A few are excellent. And the differences between them matter more than you'd expect — because the format of a habit tracker shapes <em>how you think about your habits</em>.</p>
<p>This comparison focuses on four tools: <strong>DailyHeat</strong>, <strong>Habitica</strong>, <strong>Streaks</strong>, and <strong>Everyday</strong>. Each one represents a different philosophy about what habit tracking should look like. We'll compare them across five dimensions that actually matter for long-term use.</p>

<h2>Comparison Table</h2>
<div style="overflow-x: auto; margin: 2rem 0;">
  <table style="width: 100%; border-collapse: collapse; font-size: 0.95rem;">
    <thead>
      <tr style="border-bottom: 2px solid #3f3f46;">
        <th style="text-align: left; padding: 0.75rem 1rem; color: #a1a1aa;">Feature</th>
        <th style="text-align: center; padding: 0.75rem 1rem; color: #22c55e;">DailyHeat</th>
        <th style="text-align: center; padding: 0.75rem 1rem; color: #a1a1aa;">Habitica</th>
        <th style="text-align: center; padding: 0.75rem 1rem; color: #a1a1aa;">Streaks</th>
        <th style="text-align: center; padding: 0.75rem 1rem; color: #a1a1aa;">Everyday</th>
      </tr>
    </thead>
    <tbody>
      <tr style="border-bottom: 1px solid #27272a;">
        <td style="padding: 0.75rem 1rem; color: #e4e4e7;">Price</td>
        <td style="text-align: center; padding: 0.75rem 1rem; color: #22c55e;">Free</td>
        <td style="text-align: center; padding: 0.75rem 1rem; color: #a1a1aa;">Free / $9/mo</td>
        <td style="text-align: center; padding: 0.75rem 1rem; color: #a1a1aa;">$4.99 one-time</td>
        <td style="text-align: center; padding: 0.75rem 1rem; color: #a1a1aa;">Free / $3/mo</td>
      </tr>
      <tr style="border-bottom: 1px solid #27272a;">
        <td style="padding: 0.75rem 1rem; color: #e4e4e7;">Heatmap view</td>
        <td style="text-align: center; padding: 0.75rem 1rem; color: #22c55e;">Yes (core feature)</td>
        <td style="text-align: center; padding: 0.75rem 1rem; color: #a1a1aa;">No</td>
        <td style="text-align: center; padding: 0.75rem 1rem; color: #a1a1aa;">No</td>
        <td style="text-align: center; padding: 0.75rem 1rem; color: #a1a1aa;">Partial</td>
      </tr>
      <tr style="border-bottom: 1px solid #27272a;">
        <td style="padding: 0.75rem 1rem; color: #e4e4e7;">Multi-category</td>
        <td style="text-align: center; padding: 0.75rem 1rem; color: #22c55e;">Yes</td>
        <td style="text-align: center; padding: 0.75rem 1rem; color: #a1a1aa;">Yes (complex)</td>
        <td style="text-align: center; padding: 0.75rem 1rem; color: #a1a1aa;">Yes (up to 12)</td>
        <td style="text-align: center; padding: 0.75rem 1rem; color: #a1a1aa;">Yes</td>
      </tr>
      <tr style="border-bottom: 1px solid #27272a;">
        <td style="padding: 0.75rem 1rem; color: #e4e4e7;">No signup required</td>
        <td style="text-align: center; padding: 0.75rem 1rem; color: #22c55e;">Yes</td>
        <td style="text-align: center; padding: 0.75rem 1rem; color: #a1a1aa;">No</td>
        <td style="text-align: center; padding: 0.75rem 1rem; color: #a1a1aa;">Apple ID</td>
        <td style="text-align: center; padding: 0.75rem 1rem; color: #a1a1aa;">No</td>
      </tr>
      <tr>
        <td style="padding: 0.75rem 1rem; color: #e4e4e7;">Web-based</td>
        <td style="text-align: center; padding: 0.75rem 1rem; color: #22c55e;">Yes</td>
        <td style="text-align: center; padding: 0.75rem 1rem; color: #a1a1aa;">Yes</td>
        <td style="text-align: center; padding: 0.75rem 1rem; color: #a1a1aa;">iOS only</td>
        <td style="text-align: center; padding: 0.75rem 1rem; color: #a1a1aa;">iOS / Android</td>
      </tr>
    </tbody>
  </table>
</div>

<h2>DailyHeat: Built Around the Heatmap</h2>
<p>DailyHeat is the only tool in this comparison that treats the heatmap as its primary interface. Where other apps use the heatmap as a decorative chart buried in the stats screen, DailyHeat puts it front and center — it's the first thing you see, and the thing you update every day.</p>
<p>The core experience is intentionally simple: create a category (workout, reading, coding), log a value for today (minutes, pages, hours), and watch your heatmap grow. There's no gamification, no social feed, no notification system trying to re-engage you. Just your data, rendered as a year-long grid.</p>
<p><strong>Best for:</strong> People who want a visual, long-term record of their habits. Knowledge workers, developers, fitness enthusiasts, readers. Anyone who's ever been inspired by a GitHub contribution graph and wanted the same thing for their real life.</p>
<p><strong>Limitations:</strong> No mobile app (though the web app works well on mobile browsers). No reminders or notifications. Not designed for gamification or social accountability.</p>

<h2>Habitica: Gamification All the Way Down</h2>
<p>Habitica turns your habits and tasks into an RPG. You build a character, join guilds, complete quests with friends, and earn gold and experience points for every habit you maintain. It's genuinely fun — for a while.</p>
<p>The gamification works best when you have an active social group using the app with you. Solo use tends to lose its novelty after a few weeks, and the interface can feel overwhelming: there are dailies, habits, to-dos, rewards, equipment, pets, and party mechanics all competing for your attention.</p>
<p><strong>Best for:</strong> People who are motivated by games and social accountability. Students with friends who are also using the app. Anyone who finds traditional habit trackers too boring to stick with.</p>
<p><strong>Limitations:</strong> Requires signup and account creation. Premium features cost $9/month. The visual noise can make it hard to focus on what actually matters. No meaningful long-term data visualization.</p>

<h2>Streaks: The iOS Minimalist Option</h2>
<p>Streaks is a beautiful, award-winning iOS app (it's won multiple Apple Design Awards) that does one thing extremely well: it helps you maintain streaks of up to 12 habits. The interface is clean, circular, and satisfying to use. Apple Watch integration is excellent.</p>
<p>The problem is platform lock-in. Streaks is iOS-only, which means it's not an option if you use Android or primarily work from a desktop. There's also no web access — you can't log from your laptop, which is a real limitation for habits like coding or deep work that happen on a computer.</p>
<p><strong>Best for:</strong> iPhone users who want a polished, minimal experience. People who track habits on-the-go and want great Apple Watch support.</p>
<p><strong>Limitations:</strong> iOS-only, no web app, no Android support. No heatmap view. One-time purchase required ($4.99) though this is very reasonable. Limited data export.</p>

<h2>Everyday: The Middle Ground</h2>
<p>Everyday sits between Streaks and Habitica in terms of complexity. It offers a calendar-based view that shows some historical context, multi-platform support (iOS and Android), and a reasonably clean interface. The free tier is functional, and the paid tier adds statistics and themes.</p>
<p>The app's approach to visualization is more traditional — you see a monthly calendar with habit completion dots, not a year-long heatmap. This gives you some historical context but doesn't provide the same macro-level perspective that a heatmap delivers.</p>
<p><strong>Best for:</strong> People who want a balance between simplicity and features, and need both iOS and Android support.</p>
<p><strong>Limitations:</strong> Requires account creation. The calendar view is less informative than a heatmap for long-term patterns. Subscription required for full stats.</p>

<h2>The Bottom Line</h2>
<p>The right tracker depends on what you actually want from the experience:</p>
<ul>
  <li>If you want <strong>beautiful long-term visualization</strong> and don't need an account — DailyHeat.</li>
  <li>If you want <strong>gamification and social features</strong> — Habitica.</li>
  <li>If you're on <strong>iPhone and want a polished native app</strong> — Streaks.</li>
  <li>If you want <strong>cross-platform mobile</strong> without the complexity of Habitica — Everyday.</li>
</ul>
<p>For pure, honest habit data that tells a long-term story without friction, DailyHeat is the only tool that puts the heatmap where it belongs: at the center of everything.</p>
<p style="margin-top: 2rem;">
  <a href="/app" style="color: #22c55e; font-weight: 600;">Try DailyHeat free — no account, no download, start in 30 seconds →</a>
</p>
`,
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getAllArticles(): Article[] {
  return articles;
}

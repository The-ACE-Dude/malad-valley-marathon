import { N as useParams, j as jsxRuntimeExports, L as Link, m as motion, o as ue } from "./index-BNvozG0_.js";
import { P as PlaceholderImage } from "./PlaceholderImage-BCdVWVtx.js";
const mockPosts = [
  {
    id: 1,
    slug: "training-for-your-first-bq",
    category: "Training Tips",
    title: "How to Train for a Boston Qualifier: A 16-Week Plan",
    excerpt: "Boston qualification is the dream of many marathon runners. Here's a practical guide to structuring your training for success.",
    date: "January 15, 2025",
    readTime: "8 min",
    author: "Coach Mike Torres",
    featured: true
  },
  {
    id: 2,
    slug: "course-updates-2025",
    category: "Course Updates",
    title: "2025 Course Announcement: New Aid Station at Mile 6",
    excerpt: "We've upgraded our aid station network for 2025, adding a new fully-stocked station at mile 6.",
    date: "January 8, 2025",
    readTime: "3 min",
    author: "Race Director",
    featured: false
  },
  {
    id: 3,
    slug: "meet-malad-city",
    category: "Local Stories",
    title: "Meet Malad City: Idaho's Best Kept Marathon Secret",
    excerpt: "Nestled between the Bear River Range and rolling high desert, Malad City is the kind of place that gets under your skin.",
    date: "December 20, 2024",
    readTime: "5 min",
    author: "Sarah Johnson",
    featured: false
  },
  {
    id: 4,
    slug: "runner-spotlight-james-hartwell",
    category: "Runner Spotlights",
    title: "Runner Spotlight: James Hartwell's Journey to 2:47",
    excerpt: "James didn't set out to run a 2:47 marathon. He set out to stop being sedentary. Six years later, he won the Malad Valley Marathon.",
    date: "December 12, 2024",
    readTime: "6 min",
    author: "Staff Writer",
    featured: false
  },
  {
    id: 5,
    slug: "race-week-checklist",
    category: "Training Tips",
    title: "The Ultimate Race Week Checklist for Marathon Day",
    excerpt: "Race week is finally here. You've put in the miles. Now it's about smart recovery, fueling, and preparation.",
    date: "November 30, 2024",
    readTime: "7 min",
    author: "Coach Mike Torres",
    featured: false
  },
  {
    id: 6,
    slug: "2025-registration-open",
    category: "Race Announcements",
    title: "2025 Registration Now Open — Early Bird Ends March 1",
    excerpt: "Secure your spot at Idaho's premier Boston-qualifying marathon. Early bird pricing is available through March 1st.",
    date: "November 1, 2024",
    readTime: "2 min",
    author: "Race Director",
    featured: false
  }
];
const POST_CONTENT = {
  "training-for-your-first-bq": /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Chasing a Boston Qualifier is one of the most rewarding journeys in endurance sports. It demands discipline, patience, and a smart approach to periodization. The Malad Valley Marathon course — with its net downhill profile and cool morning temperatures — gives you every advantage. But the work happens months before race day." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Phase 1: Base Building (Weeks 1–4)" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Your first priority is aerobic foundation. Most runners underestimate how much base they need. During these four weeks, run 80% of your mileage at a truly conversational easy pace. We're talking Zone 2 — you should be able to recite poetry without gasping. Don't be tempted to run harder just because your legs feel good. Adaptation happens in recovery, not effort." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Target mileage: 35–45 miles per week. Include one medium-long run of 14–16 miles, one tempo, and the rest as easy aerobic work. Prioritize sleep, nutrition, and daily mobility." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("blockquote", { className: "border-l-4 border-[#E8A835] pl-6 italic text-lg text-foreground/80 my-8", children: [
      `"Every Boston qualifier I've coached ran more easy miles than they thought necessary and fewer hard miles than they wanted. That's the formula."`,
      /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-[#E8A835] not-italic mt-2 block", children: "— Coach Mike Torres" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Phase 2: Lactate Threshold Development (Weeks 5–10)" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Now you begin the work that moves your BQ pace from aspirational to achievable. Threshold runs teach your body to sustain fast paces before switching to anaerobic metabolism. Run these at a comfortably hard effort — roughly your 10K race pace minus 10–15 seconds per mile." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Structure your threshold sessions as cruise intervals: 3×2 miles at threshold with 90-second recovery jogs. By week 9, you should be running 4×2 miles at or slightly below your goal BQ pace. Your long runs extend to 18–20 miles." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Phase 3: Race-Specific Preparation (Weeks 11–14)" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "The bulk of your race-specific work happens here. Add marathon-pace miles into the heart of your long runs. A classic workout: 20 miles with miles 10–16 at goal marathon pace. This teaches your body the metabolic and mechanical patterns of race day." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Week 11: 18 miles with 6 at marathon pace" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Week 12: 20 miles with 8 at marathon pace (peak week)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Week 13: 18 miles with 6 at marathon pace" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Week 14: Start your taper — 14 miles with 4 at marathon pace" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "The Taper and Race Week" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Weeks 15–16 are your taper. Mileage drops sharply — 60% in week 15, 40% in week 16 — but intensity remains. A few short marathon-pace segments keep your legs sharp without digging a fitness hole. Trust the process. The phantom tiredness and doubt that arrive during taper are universal and mean nothing." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "On race morning at Malad, start conservatively. The downhill profile rewards patience. Go out at slightly slower than goal pace through mile 6, then settle into rhythm. The valley opens up beautifully between miles 8 and 18 — that's where your race is won." })
  ] }),
  "course-updates-2025": /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "We've been listening to your feedback since the 2024 race, and the most common request was consistent: better hydration support in the first third of the course. We're proud to announce that starting in 2025, you'll find a fully equipped aid station at mile 6 — placed at the peak of the course's only significant climb before the long descent begins." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "What's New at Mile 6" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "The new station will be operated by the Malad City Fire Department Auxiliary, who have volunteered to take on this post for the foreseeable future. We can't thank them enough. The station will be stocked with water, electrolyte drink, gels, bananas, and orange slices. Medical staff will be on-site with basic first aid supplies and emergency communications." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "This brings our total aid station count to eight for the full marathon and five for the half, spaced approximately every 3 miles on the back half of the course where demand is highest." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("blockquote", { className: "border-l-4 border-[#E8A835] pl-6 italic text-lg text-foreground/80 my-8", children: [
      '"The miles 4–8 section was our one gap. We fixed it. Runners should now feel fully supported from gun to finish."',
      /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-[#E8A835] not-italic mt-2 block", children: "— Race Director" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Updated Aid Station Map" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "The complete aid station breakdown for the 2025 Full Marathon is as follows:" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Mile 2.0 — Water & electrolytes" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Mile 4.5 — Water, electrolytes & gels" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Mile 6.0 — NEW: Full station with food, medical, crew access" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Mile 9.2 — Water & electrolytes" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Mile 12.0 — Full station (halfway)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Mile 15.5 — Water, electrolytes & gels" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Mile 18.8 — Full station with food, medical" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Mile 22.0 — Water & electrolytes" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Mile 24.5 — Final push station — cola, gels, water" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Course Certification Maintained" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "The updated course retains its USATF certification. We worked with the certification committee prior to finalizing the aid station locations to ensure no markings or measured sections were affected. Your finish time will remain valid for Boston Athletic Association qualification purposes." })
  ] }),
  "meet-malad-city": /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Malad City sits at 4,500 feet in the southeastern corner of Idaho, wedged between the Bannock Range to the east and the gentle, grass-covered ridges of the Bear River divide to the west. The town has a population of about 2,000 people. It was settled by Welsh immigrants in the 1870s. It has a single main street, a handful of churches, a feed store, and the kind of unhurried pace that makes you wonder why you ever left the city." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "It is also, as a growing number of serious runners are discovering, home to one of the most beautiful marathon routes in the western United States." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "The Valley Itself" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "The Malad River Valley runs roughly north-south for about 40 miles. The marathon course traces most of its length, starting in the high meadows north of town and finishing on Main Street. On a clear morning — and most race mornings are clear — you can see the entire run ahead of you from the starting line. The mountains glow amber and rose in the early light. The air smells of sage and dew. It is, by any measure, a remarkable place to run." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("blockquote", { className: "border-l-4 border-[#E8A835] pl-6 italic text-lg text-foreground/80 my-8", children: [
      `"I've run Boston, Chicago, and New York. Malad gave me something none of them could: silence, space, and a finish line that felt earned."`,
      /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-[#E8A835] not-italic mt-2 block", children: "— Participant, 2024" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Small-Town Hospitality, Genuinely" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "What separates Malad from other destination races isn't just the scenery — it's the people. Residents line the final four miles every year, many of them setting up lawn chairs at dawn with handmade signs for runners they've never met. The post-race barbecue on the City Park lawn has become something of a legend in the endurance community." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Local businesses stay open through race weekend, many extending their hours and offering runner discounts. The Malad Valley Inn and the Brownstone Guesthouse both offer race-weekend packages that include early breakfast and gear storage." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Getting There" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Malad City is 85 miles south of Pocatello and 30 miles north of the Utah border. It's a 75-minute drive from Salt Lake City International Airport — one of the most accessible destination marathons in the Intermountain West. The town is right off I-15, and there is ample free parking within walking distance of the finish area." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "From Salt Lake City: 75 miles north on I-15, Exit 13" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "From Pocatello: 55 miles south on I-15, Exit 13" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "From Boise: 4 hours via I-84 E to I-15 S" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Nearest airport: Pocatello Regional (PIH), 55 miles north" })
    ] })
  ] }),
  "runner-spotlight-james-hartwell": /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: 'James Hartwell grew up in Boise. He was not a runner. He was, by his own description, "the kind of guy who drove to the mailbox." At 38, he was 40 pounds overweight, working 55-hour weeks as a commercial electrician, and watching his cholesterol numbers creep upward at each annual physical.' }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "His wife Sarah signed them both up for a 5K as a birthday gift. He didn't want to go. He went anyway. He finished in 38 minutes and felt, for the first time in years, genuinely alive." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "The Slow Build" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "James didn't leap from couch to marathon. The journey took six years. He started with three-mile runs twice a week. Then a 10K. Then his first half marathon in Boise, where he ran a 2:18 and spent the last two miles bargaining with the universe. He rested for three months. Then he signed up for another one." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: `"I realized I wasn't racing the course," he said. "I was racing whatever was inside me that said I couldn't do hard things. That's the only race that ever mattered."` }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("blockquote", { className: "border-l-4 border-[#E8A835] pl-6 italic text-lg text-foreground/80 my-8", children: [
      `"Six years ago I couldn't run a mile. This year I won a marathon. If that's not proof that the sport is for everyone, I don't know what is."`,
      /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-[#E8A835] not-italic mt-2 block", children: "— James Hartwell, 2024 Overall Winner" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Race Day: Malad Valley 2024" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: 'James arrived in Malad City the Friday before the race and immediately fell in love with the town. He describes the pre-dawn drive to the start line as "the most surreal and beautiful moment of my running life." The temperature was 44 degrees. The stars were still out. The valley stretched south in long shadows.' }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "He ran the first half conservatively — 1:23 through mile 13. Then the course turned downhill in earnest, and he let his stride open. By mile 20, he was running 5:52 pace. He crossed the line in 2:47:04, first overall, and stood at the finish arch in the Malad City town square with tears streaming down his face." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "What's Next" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "James will return to defend his title in 2025. He's also targeting the Revel Rockies Marathon in June as part of his Boston qualification strategy — though he's quick to point out that his BQ time, earned at Malad last year, already has him registered for Boston 2025." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "2024 Malad Valley Marathon: 2:47:04 (1st Overall)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "2023 City of Trees Marathon: 2:55:12" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "2022 St. George Marathon: 3:04:41" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "2021 Boise Half Marathon: 1:26:09" })
    ] })
  ] }),
  "race-week-checklist": /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Race week has arrived. The hay is in the barn. Everything you did over the past 16 weeks — every early morning long run, every threshold interval, every foam-rolling session you didn't want to do — has already been deposited in your fitness account. The goal now is not to add more. The goal is to show up on race morning sharp, rested, and ready to execute." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Monday through Wednesday: Active Rest" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Your taper should be well underway, but race week demands an extra gear of rest. Monday is an easy 3–4 mile shakeout, nothing more. Tuesday, same. Wednesday is your last significant workout: 3–4 miles with 4 strides at goal race pace to remind your legs what fast feels like without fatiguing them. After Wednesday, no more quality work." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("blockquote", { className: "border-l-4 border-[#E8A835] pl-6 italic text-lg text-foreground/80 my-8", children: [
      `"Taper madness is real. Your legs feel heavy, your times feel slow, you're convinced your fitness has disappeared. It hasn't. You're storing energy."`,
      /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-[#E8A835] not-italic mt-2 block", children: "— Coach Mike Torres" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Thursday and Friday: Travel & Logistics" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "If you're traveling to Malad City, arrive by Friday evening at the latest. Packet pickup runs Friday 2–8 PM and Saturday 7–11 AM at the Malad City Community Center. Don't wait until Saturday morning — race-day logistics are simpler when your bib is already pinned." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Hydrate aggressively Thursday and Friday. Increase carbohydrate intake — not to the point of discomfort, but aim for 8–10 grams of carbs per kilogram of bodyweight across the two days. Sleep is your highest priority. Aim for 8–9 hours both nights." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Saturday: The Day Before" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Run 20–25 minutes easy, with 4 × 20-second pickups at race pace" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Eat your race-morning breakfast as a rehearsal — same food, same timing" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Lay out every piece of race gear the night before: bib, shoes, kit, nutrition, watch, headlamp" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Set two alarms — race start is 6:00 AM, buses to the start line depart from the finish area at 4:45 AM" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "In bed by 9:00 PM. Poor sleep the night before a race is universal and does not impair performance if the two prior nights were good." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Race Morning" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Wake at 3:45 AM. Eat your planned breakfast 2.5–3 hours before gun time: typically 400–600 calories of easily digestible carbohydrates. Coffee if it's in your routine. Don't try anything new. Dress in layers — the Malad Valley start is cold at dawn, and you'll warm up on the bus." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "You are ready. Trust the training, trust the course, trust yourself." })
  ] }),
  "2025-registration-open": /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "The most anticipated moment of every off-season has arrived: registration for the 2025 Malad Valley Marathon is officially open. Whether you're chasing a Boston qualifier, running your first 26.2, or coming back to defend a course PR, your spot is waiting." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "What's New in 2025" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "This year's event brings several meaningful upgrades. We've added an additional full aid station at mile 6, extended the finish line festival by two hours, partnered with a new timing company for real-time split updates, and introduced a new Half Marathon wave structure to reduce congestion in the first three miles." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "We've also added a new race category: the Malad Valley 10K, a point-to-point race on the lower portion of the marathon course. Perfect for runners who want the scenery and the atmosphere without the full distance commitment." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("blockquote", { className: "border-l-4 border-[#E8A835] pl-6 italic text-lg text-foreground/80 my-8", children: [
      '"We sold out in 11 weeks in 2024. Register early — capacity is capped to protect the course experience."',
      /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-[#E8A835] not-italic mt-2 block", children: "— Race Director" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "2025 Pricing Tiers" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Early bird pricing is available through March 1st, 2025. Prices increase at three intervals as the race approaches. We recommend registering during the early bird window — prices will not decrease after March 1st." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Early Bird (through March 1):" }),
        " Full Marathon $95 | Half $75 | 10K $45"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Standard (March 2 – May 1):" }),
        " Full Marathon $115 | Half $90 | 10K $55"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Late Registration (May 2 – June 1):" }),
        " Full Marathon $135 | Half $105 | 10K $65"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Race Weekend:" }),
        " Full Marathon $155 | Half $120 | 10K $75"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "What's Included" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Every registration includes a custom Malad Valley Marathon technical shirt, finisher medal, post-race meal ticket, digital race photos, and official USATF-certified finishing time for Boston qualification purposes. Team discounts of 10% are available for groups of 4 or more registering under the same team name." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Register now at our registration page. Space is limited to 800 participants across all events." })
  ] })
};
const AUTHOR_BIOS = {
  "Coach Mike Torres": "Mike has coached 200+ marathon runners, including 40+ Boston qualifiers. He's a USATF Level 2 certified coach based in Pocatello, Idaho.",
  "Race Director": "The Malad Valley Marathon Race Director has organized the event since its founding. The race has grown from 80 finishers to over 700 in eight years.",
  "Sarah Johnson": "Sarah is a freelance writer and trail runner based in Twin Falls. Her work has appeared in Trail Runner Magazine and Idaho Mountain Express.",
  "Staff Writer": "Our staff writers cover all things Malad Valley Marathon — from race-day stories to community updates and training features."
};
const CATEGORY_COLORS = {
  "Training Tips": "bg-emerald-900/60 text-emerald-300 border-emerald-700/50",
  "Course Updates": "bg-blue-900/60 text-blue-300 border-blue-700/50",
  "Race Announcements": "bg-[#E8A835]/20 text-[#E8A835] border-[#E8A835]/40",
  "Local Stories": "bg-purple-900/60 text-purple-300 border-purple-700/50",
  "Runner Spotlights": "bg-rose-900/60 text-rose-300 border-rose-700/50"
};
function CategoryBadge({ category }) {
  const cls = CATEGORY_COLORS[category] ?? "bg-muted text-muted-foreground border-border";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border tracking-wide ${cls}`,
      children: category
    }
  );
}
function BlogPost() {
  const { slug } = useParams({ from: "/blog/$slug" });
  const post = mockPosts.find((p) => p.slug === slug);
  const content = POST_CONTENT[slug];
  const relatedPosts = mockPosts.filter((p) => p.slug !== slug).slice(0, 3);
  function handleShare(method) {
    if (method === "copy") {
      navigator.clipboard.writeText(window.location.href).catch(() => {
      });
      ue.success("Link copied to clipboard!");
    } else if (method === "twitter") {
      window.open(
        `https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent((post == null ? void 0 : post.title) ?? "")}`,
        "_blank",
        "noopener,noreferrer"
      );
    } else if (method === "facebook") {
      window.open(
        `https://facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`,
        "_blank",
        "noopener,noreferrer"
      );
    }
  }
  if (!post) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "min-h-screen flex flex-col items-center justify-center gap-6 bg-background",
        "data-ocid": "blogpost.not_found.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-6xl font-black text-[#E8A835] mb-4", children: "404" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-foreground mb-2", children: "Post not found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-8", children: "This article doesn't exist or may have moved." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/blog",
              className: "inline-flex items-center gap-2 px-6 py-3 bg-[#E8A835] text-[#0A1628] font-bold rounded-lg hover:bg-[#f5c96a] transition-colors",
              "data-ocid": "blogpost.not_found.back_link",
              children: "← Back to Blog"
            }
          )
        ] })
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", "data-ocid": "blogpost.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-6xl mx-auto px-6 pt-8 pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "nav",
      {
        className: "flex items-center gap-2 text-sm text-muted-foreground",
        "aria-label": "Breadcrumb",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/",
              className: "hover:text-[#E8A835] transition-colors",
              "data-ocid": "blogpost.breadcrumb.home",
              children: "Home"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "/" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/blog",
              className: "hover:text-[#E8A835] transition-colors",
              "data-ocid": "blogpost.breadcrumb.blog",
              children: "Blog"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "/" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium line-clamp-1", children: post.title })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-6xl mx-auto px-6 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col lg:flex-row gap-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.article,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5 },
          className: "flex-1 min-w-0 max-w-3xl",
          "data-ocid": "blogpost.article",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              PlaceholderImage,
              {
                label: post.category,
                className: "w-full h-80 rounded-xl",
                minHeight: "320px"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryBadge, { category: post.category }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h1",
              {
                className: "text-3xl md:text-4xl font-black text-foreground mt-4 leading-tight",
                "data-ocid": "blogpost.title",
                children: post.title
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-sm text-muted-foreground mt-4 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground/80", children: post.author }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-border", children: "·" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: post.date }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-border", children: "·" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                post.readTime,
                " read"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("hr", { className: "my-8 border-border" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6 text-foreground/90 leading-relaxed [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-foreground [&_h2]:mt-10 [&_h2]:mb-4 [&_p]:leading-relaxed [&_ul]:pl-6 [&_ul]:space-y-2 [&_li]:text-foreground/85 [&_li]:list-disc [&_ol]:pl-6 [&_ol]:space-y-2 [&_ol_li]:list-decimal [&_strong]:text-foreground", children: content ?? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: post.excerpt }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-12 pt-8 border-t border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground mb-4 uppercase tracking-wider", children: "Share this article:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => handleShare("twitter"),
                    className: "flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1DA1F2]/10 border border-[#1DA1F2]/30 text-[#1DA1F2] text-sm font-semibold hover:bg-[#1DA1F2]/20 transition-colors",
                    "data-ocid": "blogpost.share.twitter_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "svg",
                        {
                          width: "16",
                          height: "16",
                          viewBox: "0 0 24 24",
                          fill: "currentColor",
                          "aria-hidden": "true",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" })
                        }
                      ),
                      "Twitter"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => handleShare("facebook"),
                    className: "flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1877F2]/10 border border-[#1877F2]/30 text-[#1877F2] text-sm font-semibold hover:bg-[#1877F2]/20 transition-colors",
                    "data-ocid": "blogpost.share.facebook_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "svg",
                        {
                          width: "16",
                          height: "16",
                          viewBox: "0 0 24 24",
                          fill: "currentColor",
                          "aria-hidden": "true",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" })
                        }
                      ),
                      "Facebook"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => handleShare("copy"),
                    className: "flex items-center gap-2 px-4 py-2 rounded-lg bg-card border border-border text-foreground text-sm font-semibold hover:border-[#E8A835]/50 transition-colors",
                    "data-ocid": "blogpost.share.copy_link_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "svg",
                        {
                          width: "16",
                          height: "16",
                          viewBox: "0 0 24 24",
                          fill: "none",
                          stroke: "currentColor",
                          strokeWidth: "2",
                          "aria-hidden": "true",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" })
                          ]
                        }
                      ),
                      "Copy Link"
                    ]
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/blog",
                className: "inline-flex items-center gap-2 text-[#E8A835] font-semibold hover:gap-3 transition-all",
                "data-ocid": "blogpost.back_to_blog.link",
                children: "← Back to Blog"
              }
            ) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "aside",
        {
          className: "hidden lg:flex flex-col gap-6 w-72 shrink-0",
          "data-ocid": "blogpost.sidebar",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sticky top-24 flex flex-col gap-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "bg-card border border-border rounded-2xl p-5",
                "data-ocid": "blogpost.sidebar.author_card",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4", children: "About the Author" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      PlaceholderImage,
                      {
                        className: "w-14 h-14 rounded-full shrink-0",
                        minHeight: "56px"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground text-sm", children: post.author }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Contributor" })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: AUTHOR_BIOS[post.author] ?? "A passionate contributor to the Malad Valley Marathon community." }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      className: "mt-3 w-full py-2 rounded-lg border border-border text-sm font-semibold text-foreground hover:border-[#E8A835]/50 hover:text-[#E8A835] transition-colors",
                      "data-ocid": "blogpost.sidebar.follow_button",
                      children: "Follow"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "bg-card border border-border rounded-2xl p-5",
                "data-ocid": "blogpost.sidebar.related_posts",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4", children: "You Might Also Like" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-4", children: relatedPosts.map((related, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "li",
                    {
                      "data-ocid": `blogpost.sidebar.related.item.${i + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Link,
                        {
                          to: "/blog/$slug",
                          params: { slug: related.slug },
                          className: "flex gap-3 group",
                          "data-ocid": `blogpost.sidebar.related.link.${i + 1}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              PlaceholderImage,
                              {
                                className: "w-16 h-12 rounded-lg shrink-0",
                                minHeight: "48px"
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground group-hover:text-[#E8A835] transition-colors line-clamp-2 leading-snug", children: related.title }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: related.date })
                            ] })
                          ]
                        }
                      )
                    },
                    related.id
                  )) })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "rounded-2xl p-5 border",
                style: {
                  background: "rgba(232,168,53,0.07)",
                  borderColor: "rgba(232,168,53,0.3)"
                },
                "data-ocid": "blogpost.sidebar.race_promo",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold uppercase tracking-widest text-[#E8A835] mb-2", children: "Join the Race" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-base font-bold text-foreground mb-1", children: "Register for the 2025 Malad Valley Marathon" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-1", children: "Early Bird pricing from" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-black text-[#E8A835] mb-4", children: "$95" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Link,
                    {
                      to: "/register",
                      className: "block text-center py-2.5 px-4 bg-[#E8A835] text-[#0A1628] font-bold rounded-lg hover:bg-[#f5c96a] transition-colors text-sm",
                      "data-ocid": "blogpost.sidebar.register_button",
                      children: "Register Now →"
                    }
                  )
                ]
              }
            )
          ] })
        }
      )
    ] }) })
  ] });
}
export {
  BlogPost as default
};

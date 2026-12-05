---
layout: default
title: Historical Trends
---

<div class="chapter-banner" style="background-image:url('{{ '/images/collage/charlottes_web.jpg' | relative_url }}')">
  <span class="chapter-kicker">CHAPTER 04</span>
  <h1>Historical Trends</h1>
  <p>Has animal gender representation changed over time?</p>
  <div class="chapter-jumps">
    <a href="#how-has-representation-changed-over-time">See the Trends</a>
  </div>
</div>

## How Has Representation Changed Over Time?

A book from the 1950s and a book from the 1990s can sit side by side in a library today. Ordering the books by publication date allows us to ask a crucial question: **Are children's books published in the 21st century more likely to feature a balanced proportion of pronouns than those published in the late 20th century?** 

#### **Pronouns Across Publication Decades**

To evaluate these historical trends, our dataset sampled roughly 30 popular picture books per decade using contemporary Goodreads rating counts. This methodology ensures that books with enduring multi-decade popularity are captured alongside era-specific bestsellers. The overall dataset spans 1697-2023 but this chart focuses on books published from 1950 onward.

<iframe src="https://public.tableau.com/views/KidsBookAnimals/FemaleCharactersRepresentationStagnatedat31inthe21stCentury?:embed=yes&:showVizHome=no" width="100%" height="650" style="border:none;" title="Female Characters Representation Stagnated at 31% in the 21st Century"></iframe>

*Figure 7: Shares of “she/her” and “he/him” characters by publication year, 1950 onward, shown as five-year rolling averages. “She/her” peaks at roughly 40–50% between the mid-1980s and mid-1990s, then levels off at about 30–35% after 2000. Data: Walsh, “Bears Will Be Boys,” The Pudding. Chart: Paws for Perspective team (Tableau).*

**Visualization Method**: We selected a **dual line chart** for this inquiry because time-series line graphs are ideal for tracking continuous longitudinal trends, rates of change, and historical progress over time. The chart plots the shares of characters labeled “she/her” and “he/him” across publication years from 1950 onward. A five-year rolling average smooths year-to-year variation. The figure displays trends for “she/her” and “he/him”; it doesn't display other pronoun categories. A vertical reference line at the year 2000 visually divides the chart between the 20th and 21st centuries.

**Key Visual Findings**:
* **Female Representation ("she/her" - Pink Line)**: Climbed steadily during the late 20th century, peaking between the mid-1980s and mid-1990s at **~40%-50%**, before dropping and flattening into a steady **30% to 35%** range throughout the 2000s, 2010s, and 2020s.
* **Male Representation ("he/him" - Blue Line)**: Maintained a consistent, dominant majority between **60% and 70%** across the entire time period.

#### **Analytical Interpretation**

The chart does not show a steady increase in “she/her” representation into the 21st century. The plotted share appears higher in parts of the 1980s and 1990s than in later decades. Because the chart summarizes selected books, this pattern should be interpreted as a finding about this sample rather than all children’s literature.

These findings expand upon preexisting research in children's media:
* **Janice McCabe et al.** observed that male animals appeared as central characters far more often than female animals throughout 20th-century picture books (216–17).
* **Kennedy Casey et al.** noted that while the overall share of male protagonists fell between 1960 and 2020, male leads still substantially outnumbered female leads near the end of that period (7).

As our time-series analysis demonstrates, a gender gap can shrink over select decades and yet remain stubbornly visible on the shelf today. [Read Casey and colleagues’ study](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0260566).

While McCabe and colleagues documented persistent male dominance across 20th-century picture books, the analysis over time gives a better representation of the steady improvement in female representation that just comparing the two endpoints.



<div class="chapter-banner" style="background-image:url('{{ '/images/collage/curious_george.jpeg' | relative_url }}')">
  <span class="chapter-kicker">ABOUT &amp; METHODOLOGY</span>
  <h1>Methodology</h1>
  <p>How we found, shaped, and presented our data.</p>
  <div class="chapter-jumps">
    <a href="#our-mission">Our Mission</a>
    <a href="#1-sources-where-does-our-data-come-from">1. Sources</a>
    <a href="#2-processing-how-did-we-work-with-the-data">2. Processing</a>
    <a href="#3-presentation-how-do-we-communicate-our-findings">3. Presentation</a>
  </div>
</div>

## Our Mission

Paws for Perspective is a Digital Humanities project investigating
how animal characters are gendered in children's picture books.

We examine the language used to describe animals, particularly
the pronouns assigned to them, and explore how these patterns
vary across species and historical periods.

Our project is interested in a seemingly simple question:
why are some animals more likely to be described as "he,"
while others are more frequently described as "she" or "it"?

By combining data analysis, visualization, and critical
interpretation, we investigate how language can reflect
broader cultural assumptions about gender.

Our goal is not simply to count animal characters, but to
consider what those counts reveal, what they leave out,
and how digital methods can help us ask new questions
about familiar stories.

---

# Project Methodology

Our project explores the historical evolution and cultural execution of gender representation among animal characters in popular English-language children's picture books [1, 3-5]. While most interpretations of literature often focus on human protagonists, nonhuman characters carry deep-seated social weight in early childhood socialization, commonly serving as unspoken conduits for gender norms and societal expectations [5-7].

To analyze these patterns, our digital methodology addresses three levels of
Digital Humanities research: **Sources, Processing, and
Presentation.**

Each level involves decisions that influence the final
research. These decisions are not neutral. The sources we
select, the categories we create, and the ways we visualize
our findings all shape what our audience is able to see.

## 1. Sources: Where Does Our Data Come From?

Our primary research relies on the *Bears Will Be Boys* dataset created by researchers at *The Pudding* and *Polygraph* [3]. The sample contains **841 animal character records** across approximately **284 popular picture books** spanning from pre-1950 classics through the 2020s, accompanied by a **1,300 participant reader survey** [2, 8]. To break this down, roughly **30 books per decade** were sampled through careful selection using Goodreads community tags and review counts, the *New York Times* Children's Picture Book Bestseller List, and Miami University's Children's Book Database [3, 4].

We use two datasets from the project:

- **`kids-book-animals.csv`**: Records of 841 animal characters
  appearing in children's books, including book title,
  animal species, animal group, explicit pronoun, author, publication year/decade, publisher, ISBN, Goodreads review metrics, and book description [3, 4].
- **`survey-animal-stories.csv`**: Survey responses collected
  from ~1,300 participants asked to imagine and complete stories
  involving animal characters without textual context [2, 8].

The book dataset contains 841 animal-character records
associated with approximately 284 unique books. The
publication dates represented in the dataset range from
1697 to 2023.

The original project drew on popular children's books and
resources including Goodreads, the *New York Times*
Children's Picture Book Bestseller List, and Miami
University's Children's Book Database.

We selected these sources because they allow us to examine
both the language used in published literature and the
assumptions people make when imagining animals themselves.

However, the dataset represents a particular selection of
English-language children's literature rather than every
children's book ever published. Its emphasis on popular
books also means that less widely circulated and
independently published works may be underrepresented.

To preserve analytical consistency across decades of publication, strict methodological boundaries and exclusions were established:
* **Excluded Formats**: Story collections and anthologies (such as *Grimm's Fairy Tales*) were excluded to focus on single picture book narratives [3].
* **Excluded Animal Categories**: Animals referenced exclusively in plural groups (e.g., "the birds") and species names that indicate biological sex (e.g., cow, hen, rooster, gander) were removed.
* **Excluded Visual Cues**: Excluded Visual Cues: The source dataset records pronouns and other gendered references, including names, titles, and family relationships. For the analyses on this site, we use the dataset’s recorded pronoun field rather than inferring gender from illustrations, clothing, or visual appearance. [10] As scholars of visual culture have shown, visual cues can project a “masculine default” even when text remains neutral [9–11].
* **Excluded Metadata**: Human characters, author/illustrator personal demographics, and library circulation numbers were excluded from the primary dataset.

## 2. Processing: How Did We Work With the Data?

After identifying our sources, we organized and transformed
the information to make comparisons possible.

### Organizing animal characters

We grouped the recorded pronouns into three categories for comparison:
- “he/him”
- “she/her”
- “other pronouns,” including “it” and “they”
  
Character records were grouped by species (e.g., bear, dog, mouse, bird, rabbit) and pronoun type to track the ratio of masculine default pronouns ('he/him') against feminine ('she/her') and neutral ('it/they') designations across publication decades [3-5, 12, 13].

We then compared these categories across different animal
species and publication periods.

This allowed us to examine whether certain animals were
consistently associated with particular pronouns and whether
the distribution changed over time.

### Creating additional categories

The original dataset does not include every variable
necessary for our research questions.

To explore whether animal characteristics might relate
to gender representation, we developed additional
classifications for animal groups.

These included:

- Predator
- Prey / herbivore
- Omnivore / scavenger

We also developed size classifications for the animals.

These categories were assigned through our own research
and judgment rather than taken directly from the original
dataset.

As a result, they should be understood as analytical
interpretations rather than objective or universally
accepted biological classifications.

### Geographic processing

We also developed an additional dataset containing
information about publishing imprints and their
headquarters.

This involved connecting **117 publishing imprints** with
their associated headquarters locations and geographic
coordinates.

We used these records to create a spatial visualization
examining where the publishers represented in our dataset
are geographically concentrated.

This was an additional research decision made by our team.
The original animal-character dataset does not directly
contain all of this geographic information.

### Data limitations

Throughout processing, we had to make decisions about
missing information, inconsistent categories, and the
interpretation of ambiguous records.

We recognize that every additional classification introduces
assumptions. For this reason, we distinguish between
information directly included in the original dataset and
categories developed by our team.

For a more detailed examination of these limitations,
see our [Data Critique](../datacritique.html).

## 3. Presentation: How Do We Communicate Our Findings?

The final level of our project concerns how we present
our research to an audience.

Rather than presenting our findings as a collection of
unconnected charts, we use a website to integrate our
data, visualizations, and written interpretation into
a broader narrative.

We use several digital tools and methods:

**Tableau**

We use Tableau to create interactive visualizations
that help readers explore gender representation across
species, categories, and other variables. We use Tableau to create interactive visualizations that help readers explore gender representation across species, animal categories, publication periods, and publishing geography. The visualizations presented on this site include bar charts, a time-series chart, and a chart comparing pronoun representation across animal role and size.

**Palladio and network visualization**

We use network visualization to illustrate relationships
between animal species and the pronouns associated with
them.

**Spatial visualization**

We map publisher headquarters to examine the geographic concentration of the imprints represented in our research. The map shows that **69.2% of the imprints (81 out of 117)** are associated with New York City. It shows where those publishers are headquartered, but does not establish how editorial standards are set. Our interpretation draws on critical cartography, including the work of J. B. Harley and David Turnbull.

**HTML, CSS, and GitHub Pages**

We use HTML and CSS to structure and style the website,
while GitHub Pages provides the platform through which
our project is publicly accessible.

These presentation choices allow readers to engage
with the data directly while also providing written
interpretation and critical context.

We believe that an effective Digital Humanities project
should not simply make information available. It should
help readers understand why the information matters.

---

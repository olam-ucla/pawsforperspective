---
layout: default
title: Methodology
---

<div class="chapter-banner" style="background-image:url('{{ '/images/collage/curious_george.jpeg' | relative_url }}')">
  <span class="chapter-kicker">ABOUT &amp; METHODOLOGY</span>
  <h1>Methodology</h1>
  <p>How we found, shaped, and presented our data.</p>
  <div class="chapter-jumps">
    <a href="#project-methodology">Project Methodology</a>
    <a href="#1-sources-where-does-our-data-come-from">1. Sources</a>
    <a href="#2-processing-how-did-we-work-with-the-data">2. Processing</a>
    <a href="#3-presentation-how-do-we-communicate-our-findings">3. Presentation</a>
  </div>
</div>

# Project Methodology

*Paws for Perspective* is a Digital Humanities project about the pronouns given to animal characters in popular English-language children's picture books. Animal characters can seem neutral, but each one is called "he," "she," or "it" by someone. Studies of children's books find that the gap between male and female characters is widest among animals (McCabe et al. 197, 209), and readers tend to assume that an animal of unspecified gender is male (DeLoache et al. 163). We ask which animals receive which pronouns, and whether the pattern varies by species, ecological role, publication period, publisher location, or what readers imagine when they write their own stories.

We combine data analysis, visualization, and critical interpretation. Our goal is not simply to count animal characters, but to ask what those counts reveal, what they leave out, and how digital methods can help us ask new questions about familiar stories.

This page is organized around three levels of a Digital Humanities project: **Sources, Processing, and Presentation.** Decisions at each level are not neutral. Michel-Rolph Trouillot argues that "power begins at the source" of any historical story (29). We borrow that idea here: the sources we select, the categories we create, and the charts we draw all shape what our audience is able to see.

## 1. Sources: Where Does Our Data Come From?

Our primary research relies on the *Bears Will Be Boys* dataset created by researchers at *The Pudding* and *Polygraph*. The sample contains **841 animal character records** across approximately **284 popular picture books** spanning from pre-1950 classics through the 2020s, accompanied by a **1,300 participant reader survey**. To break this down, roughly **30 books per decade** were sampled through careful selection using Goodreads community tags and review counts, the *New York Times* Children's Picture Book Bestseller List, and Miami University's Children's Book Database.

In our chosen dataset, a book dataset is paired with a reader survey, which lets us compare what authors wrote with what readers imagine. Trouillot argues that power enters history at the source, because making traces also makes silences (29). Our sources show this at **two stages**:
1. The original researchers chose books through *Goodreads*, a bestseller list, and a university database, which is the making of an archive (26).
2. They also recorded gender only through pronouns, so anything with an illustration, name, or action conveys left no trace. We discuss these silences in the Data Critique.

**We use two datasets from the project:**

- **`kids-book-animals.csv`**: Records of 841 animal characters
  appearing in children's books, including book title,
  animal species, animal group, explicit pronoun, author, publication year/decade, publisher, ISBN, Goodreads review metrics, and book description.
- **`survey-animal-stories.csv`**: Survey responses collected
  from ~1,300 participants asked to imagine and complete stories
  involving animal characters without textual context.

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
* **Excluded Formats**: Story collections and anthologies (such as *Grimm's Fairy Tales*) were excluded to focus on single picture book narratives.
* **Excluded Animal Categories**: Animals referenced exclusively in plural groups (e.g., "the birds") and species names that indicate biological sex (e.g., cow, hen, rooster, gander) were removed.
* **Excluded Visual Cues**: The source dataset records pronouns and other gendered references, including names, titles, and family relationships. For the analyses on this site, we use the dataset’s recorded pronoun field rather than inferring gender from illustrations, clothing, or visual appearance. As scholars of visual culture have shown, visual cues can project a “masculine default” even when text remains neutral.
* **Excluded Metadata**: Human characters, author/illustrator personal demographics, and library circulation numbers were excluded from the primary dataset.

## 2. Processing: How Did We Work With the Data?

After identifying our sources, we organized and transformed the information to make comparisons possible.

Before analysis we standardized the data, following Walsh and Horowitz's warning that results are only as good as the data behind them ("Problems with Data" 63). A computer cannot infer that two spellings refer to the same thing, so each species and publisher imprint needed one consistent label. For example, *Aladdin*, *Atheneum*, and *Margaret K. McElderry Books* share a New York address and were assigned to one city before mapping. Starting with manually inputting the publishing headquarters in Excel, the text file was connected to the **`kids-book-animals.csv`** file on Tableau Desktop.

### Organizing animal characters

We grouped the recorded pronouns into three categories for comparison:
- “he/him”
- “she/her”
- “other pronouns,” including “it” and “they”
  
Character records were grouped by species (e.g., bear, dog, mouse, bird, rabbit) and pronoun type to track the ratio of masculine default pronouns ('he/him') against feminine ('she/her') and neutral ('it/they') designations across publication decades.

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
their associated headquarters locations and

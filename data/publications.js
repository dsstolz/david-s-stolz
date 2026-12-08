// =============================================================================
// PUBLICATIONS — the list behind "Latest research".
//
// Easiest way to add a paper: add an entry with only the DOI, e.g.
//
//   { "doi": "10.1234/abcd.5678" },
//
// and push to GitHub. The workflow in .github/workflows/ (or, locally,
// `python tools/add_doi.py`) fills in title, authors, venue, date and a draft
// summary (= first three sentences of the abstract) from Crossref/DataCite.
// Then edit "summary" by hand if you like — fields you have filled are never
// overwritten.
//
// Fields:  doi, title, authors [list], venue, date ("YYYY-MM-DD" or "YYYY-MM"
//          or "YYYY"; sorts newest first), summary, url (optional, overrides
//          the DOI link), image (optional path to a thumbnail, e.g.
//          "assets/thumbs/paper1.png"; otherwise a graph glyph is drawn).
//
// Keep the array in strict JSON: double quotes, no trailing commas, no
// comments inside the brackets.
// =============================================================================
window.PUBLICATIONS = [
  {
    "doi": "10.1016/j.bpsgos.2021.10.004",
    "title": "Assessment of Reward-Related Brain Function After a Single Dose of Oxytocin in Autism: A Randomized Controlled Trial",
    "authors": [
      "Annalina V. Mayer",
      "Katrin Preckel",
      "Kristin Ihle",
      "Fabian A. Piecha",
      "Klaus Junghanns",
      "Stefan Reiche",
      "Lena Rademacher",
      "Laura Müller-Pinzler",
      "David S. Stolz",
      "Inge Kamp-Becker",
      "Sanna Stroth",
      "Stefan Roepke",
      "Charlotte Küpper",
      "Veronika Engert",
      "Tania Singer",
      "Philipp Kanske",
      "Frieder M. Paulus",
      "Sören Krach"
    ],
    "venue": "Biological Psychiatry Global Open Science",
    "date": "2022-04"
  },
  {
    "doi": "10.1098/rsos.260044",
    "title": "Self-compassion is linked to positive affect and buffers declines in self-esteem",
    "authors": [
      "Jan F. Weis",
      "Sören Krach",
      "Frieder M. Paulus",
      "David S. Stolz"
    ],
    "venue": "Royal Society Open Science",
    "date": "2026-09-30",
    "abstract": "Successes and failures shape affective experiences and self-esteem. Self-compassion has been proposed as a protective factor, allowing individuals to acknowledge both strengths and shortcomings without excessive self-criticism. However, the mechanisms through which self-compassion influences changes in affect and self-esteem remain poorly understood. Here, we experimentally tested whether self-compassion modulates the links between performance feedback, affective experience and performance self-esteem. Participants completed an effortful performance task and received trial-by-trial feedback while repeatedly rating their positive affect, and reported on their state self-esteem both before and after the task. Results showed that self-compassion buffered against declines in performance self-esteem among poorly performing individuals, predicted higher overall positive affect throughout the task, and was associated with increased post-task performance self-esteem. Moreover, performance feedback predicted positive affect, and positive affect predicted post-task performance self-esteem, although these pathways were not moderated by self-compassion. Together, these findings add to the growing evidence of how self-compassion impacts positive affect and performance self-esteem, and may inform treatment strategies for clinical populations characterized by low self-esteem or heightened self-criticism.",
    "summary": "Successes and failures shape affective experiences and self-esteem. Self-compassion has been proposed as a protective factor, allowing individuals to acknowledge both strengths and shortcomings without excessive self-criticism. However, the mechanisms through which self-compassion influences changes in affect and self-esteem remain poorly understood.",
    "summary_auto": true
  },
  {
    "doi": "10.1016/j.nicl.2021.102800",
    "title": "Reduced frontal cortical tracking of conflict between self-beneficial versus prosocial motives in Narcissistic Personality Disorder",
    "authors": [
      "David S. Stolz",
      "Aline Vater",
      "Björn H. Schott",
      "Stefan Roepke",
      "Frieder M. Paulus",
      "Sören Krach"
    ],
    "venue": "NeuroImage: Clinical",
    "date": "2021"
  },
  {
    "doi": "10.1038/s44271-026-00479-8",
    "title": "Causal attributions shape the formation of novel ability self-beliefs",
    "authors": [
      "Annalina V. Mayer",
      "Alexander Schröder",
      "David S. Stolz",
      "Nora Czekalla",
      "Frieder M. Paulus",
      "Sören Krach",
      "Tobias Kube",
      "Laura Müller-Pinzler"
    ],
    "venue": "Communications Psychology",
    "date": "2026-06-05",
    "abstract": "Healthy individuals typically attribute success to internal and failure to external factors, while people with depression and low self-esteem tend to do the opposite. At the same time, depression and low self-esteem are associated with negatively biased self-related learning and self-beliefs. Here, we used a validated self-related learning task to investigate how internal versus external attributions of performance feedback affect the formation of self-beliefs about ability and how these processes relate to depressive symptoms and self-esteem. Drawing on a computational model that incorporates prediction error valence and causal attributions, we found that participants updated their ability beliefs less when feedback was attributed to external causes. Furthermore, individuals with higher levels of depression and lower self-esteem showed a stronger negativity bias in learning and lower self-esteem was linked to a reduced self-serving attributional bias. These findings provide insight into cognitive mechanisms associated with negative self-related ability beliefs and may help to inform our understanding of processes linked to depressive symptoms.",
    "summary": "Healthy individuals typically attribute success to internal and failure to external factors, while people with depression and low self-esteem tend to do the opposite. At the same time, depression and low self-esteem are associated with negatively biased self-related learning and self-beliefs. Here, we used a validated self-related learning task to investigate how internal versus external attributions of performance feedback affect the formation of self-beliefs about ability and how these processes relate to depressive symptoms and self-esteem.",
    "summary_auto": true
  },
  {
    "doi": "10.1162/OPMI.a.36",
    "title": "Initial Expectations and Confidence Affect the Formation of Novel Self-Beliefs and Their Revision",
    "authors": [
      "Alexander Schröder",
      "Nora Czekalla",
      "Annalina V. Mayer",
      "Lei Zhang",
      "David S. Stolz",
      "Christoph W. Korn",
      "Susanne Diekelmann",
      "Finn Luebber",
      "Frieder M. Paulus",
      "Laura Müller-Pinzler",
      "Sören Krach"
    ],
    "venue": "Open Mind",
    "date": "2025-10-29",
    "abstract": "Human self-beliefs hinge on social feedback, but their formation and revision are not solely based on new information. Biases during learning, such as confirming initial expectations, can lead to inaccurate beliefs. This study uses computational modeling to explore how initial expectations about one’s own and others’ abilities and confidence in these beliefs affect processes of belief formation and belief revision in novel behavioral domains. In the first session, participants formed performance beliefs through trial-by-trial feedback. In the second session, feedback contingencies were reversed to promote a revision of beliefs. Results showed that people form and revise beliefs in a confirmatory manner, with lower initial expectations being linked to more negatively biased belief formation and revision, while growing confidence strengthened these beliefs over time. Once formed, these beliefs proved resistant to change even when faced with contradictory feedback. The findings suggest that newly formed beliefs become entrenched and resistant to new, contradictory information in a short period of time. Understanding how self-beliefs are formed, the role that confidence plays in this process, and why established beliefs are difficult to revise can inform the development of interventions aimed at promoting more adaptive learning in educational, clinical, and social contexts.",
    "summary": "Human self-beliefs hinge on social feedback, but their formation and revision are not solely based on new information. Biases during learning, such as confirming initial expectations, can lead to inaccurate beliefs. This study uses computational modeling to explore how initial expectations about one’s own and others’ abilities and confidence in these beliefs affect processes of belief formation and belief revision in novel behavioral domains.",
    "summary_auto": true
  },
  {
    "doi": "10.1038/s41598-021-96264-0",
    "title": "Self-beneficial belief updating as a coping mechanism for stress-induced negative affect",
    "authors": [
      "Nora Czekalla",
      "Janine Stierand",
      "David S. Stolz",
      "Annalina V. Mayer",
      "Johanna F. Voges",
      "Lena Rademacher",
      "Frieder M. Paulus",
      "Sören Krach",
      "Laura Müller-Pinzler"
    ],
    "venue": "Scientific Reports",
    "date": "2021-08-24",
    "abstract": "Being confronted with social-evaluative stress elicits a physiological and a psychological stress response. This calls for regulatory processes to manage negative affect and maintain self-related optimistic beliefs. The aim of the current study was to investigate the affect-regulating potential of self-related updating of ability beliefs after exposure to social-evaluative stress, in comparison to non-social physical stress or no stress. We assessed self-related belief updating using trial-by-trial performance feedback and described the updating behavior in a mechanistic way using computational modeling. We found that social-evaluative stress was accompanied by an increase in cortisol and negative affect which was related to a positive shift in self-related belief updating. This self-beneficial belief updating, which was absent after physical stress or control, was associated with a better recovery from stress-induced negative affect. This indicates that enhanced integration of positive self-related feedback can act as a coping strategy to deal with social-evaluative stress.",
    "summary": "Being confronted with social-evaluative stress elicits a physiological and a psychological stress response. This calls for regulatory processes to manage negative affect and maintain self-related optimistic beliefs. The aim of the current study was to investigate the affect-regulating potential of self-related updating of ability beliefs after exposure to social-evaluative stress, in comparison to non-social physical stress or no stress.",
    "summary_auto": true
  },
  {
    "doi": "10.1038/s42003-022-04165-3",
    "title": "Neurocomputational mechanisms of affected beliefs",
    "authors": [
      "Laura Müller-Pinzler",
      "Nora Czekalla",
      "Annalina V. Mayer",
      "Alexander Schröder",
      "David S. Stolz",
      "Frieder M. Paulus",
      "Sören Krach"
    ],
    "venue": "Communications Biology",
    "date": "2022-11-14",
    "abstract": "The feedback people receive on their behavior shapes the process of belief formation and self-efficacy in mastering a particular task. However, the neural and computational mechanisms of how the subjective value of self-efficacy beliefs, and the corresponding affect, influence the learning process remain unclear. We investigated these mechanisms during self-efficacy belief formation using fMRI, pupillometry, and computational modeling, and by analyzing individual differences in affective experience. Biases in the formation of self-efficacy beliefs were associated with affect, pupil dilation, and neural activity within the anterior insula, amygdala, ventral tegmental area/ substantia nigra, and mPFC. Specifically, neural and pupil responses mapped the valence of the prediction errors in correspondence with individuals’ experienced affective states and learning biases during self-efficacy belief formation. Together with the functional connectivity dynamics of the anterior insula within this network, our results provide evidence for neural and computational mechanisms of how we arrive at affected beliefs.",
    "summary": "The feedback people receive on their behavior shapes the process of belief formation and self-efficacy in mastering a particular task. However, the neural and computational mechanisms of how the subjective value of self-efficacy beliefs, and the corresponding affect, influence the learning process remain unclear. We investigated these mechanisms during self-efficacy belief formation using fMRI, pupillometry, and computational modeling, and by analyzing individual differences in affective experience.",
    "summary_auto": true
  },
  {
    "doi": "10.1016/j.neuropsychologia.2017.05.030",
    "title": "Laugh or cringe? Common and distinct processes of reward-based schadenfreude and empathy-based fremdscham",
    "authors": [
      "Frieder M. Paulus",
      "Laura Müller-Pinzler",
      "David S. Stolz",
      "Annalina V. Mayer",
      "Lena Rademacher",
      "Sören Krach"
    ],
    "venue": "Neuropsychologia",
    "date": "2018-07"
  },
  {
    "doi": "10.1038/s41598-020-74169-8",
    "title": "Selective suppression of rapid eye movement sleep increases next-day negative affect and amygdala responses to social exclusion",
    "authors": [
      "Robert W. Glosemeyer",
      "Susanne Diekelmann",
      "Werner Cassel",
      "Karl Kesper",
      "Ulrich Koehler",
      "Stefan Westermann",
      "Armin Steffen",
      "Stefan Borgwardt",
      "Ines Wilhelm",
      "Laura Müller-Pinzler",
      "Frieder M. Paulus",
      "Sören Krach",
      "David S. Stolz"
    ],
    "venue": "Scientific Reports",
    "date": "2020-10-14",
    "abstract": "Healthy sleep, positive general affect, and the ability to regulate emotional experiences are fundamental for well-being. In contrast, various mental disorders are associated with altered rapid eye movement (REM) sleep, negative affect, and diminished emotion regulation abilities. However, the neural processes mediating the relationship between these different phenomena are still not fully understood. In the present study of 42 healthy volunteers, we investigated the effects of selective REM sleep suppression (REMS) on general affect, as well as on feelings of social exclusion, cognitive reappraisal (CRA) of emotions, and their neural underpinnings. Using functional magnetic resonance imaging we show that, on the morning following sleep suppression, REMS increases general negative affect, enhances amygdala responses and alters its functional connectivity with anterior cingulate cortex during passively experienced experimental social exclusion. However, we did not find effects of REMS on subjective emotional ratings in response to social exclusion, their regulation using CRA, nor on functional amygdala connectivity while participants employed CRA. Our study supports the notion that REM sleep is important for affective processes, but emphasizes the need for future research to systematically investigate how REMS impacts different domains of affective experience and their neural correlates, in both healthy and (sub-)clinical populations.",
    "summary": "Healthy sleep, positive general affect, and the ability to regulate emotional experiences are fundamental for well-being. In contrast, various mental disorders are associated with altered rapid eye movement (REM) sleep, negative affect, and diminished emotion regulation abilities. However, the neural processes mediating the relationship between these different phenomena are still not fully understood.",
    "summary_auto": true
  },
  {
    "doi": "10.1038/s41586-026-11203-1",
    "title": "Emotion regulation capacity lacks a shared neural signature",
    "authors": [
      "Maurizio Sicorello",
      "Jenny Zaehringer",
      "Thomas E. Kraynak",
      "Peter J. Gianaros",
      "Stephan Nebe",
      "Lena M. Paschke",
      "Rosa Steimke",
      "Christine Stelzel",
      "Henrik Walter",
      "Kevin S. LaBar",
      "John L. Graner",
      "Sang Hee Kim",
      "Michèle Wessa",
      "Magdalena Sandner",
      "Franziska Weinmar",
      "Birgit Derntl",
      "Nathan T. M. Huneke",
      "Harry A. Fagan",
      "Guillén Fernández",
      "Linlin Yan",
      "Agar Marín-Morales",
      "Juan Verdejo-Román",
      "Trevor Steward",
      "Ben J. Harrison",
      "Christopher G. Davey",
      "Denise Dörfel",
      "Maital Neta",
      "Jordan Pierce",
      "David S. Stolz",
      "Johanna Kissler",
      "Anissa Benzait",
      "Susanne Erk",
      "Stella Berboth",
      "Carien M. van Reekum",
      "Emma Tupitsa",
      "Satja Mulej Bratec",
      "Christian Sorg",
      "Laura Müller-Pinzler",
      "Andrzej Sokołowski",
      "Wojciech Ł. Dragan",
      "Monika Folkierska-Żukowska",
      "Valerie L. Jentsch",
      "Christian J. Merz",
      "Christoph Scheffel",
      "Kersten Diers",
      "Kaoru Nashiro",
      "Jungwon Min",
      "Mara Mather",
      "Steve Heinke",
      "Anne Gärtner",
      "Kateri McRae",
      "John P. Powers",
      "Nick Doren",
      "Silvia U. Maier",
      "Isabel Dziobek",
      "Simón Guendelman",
      "Michael Gaebler",
      "Judith K. Daniels",
      "Matthias Burghart",
      "Stephanie N. L. Schmidt",
      "Lena Hofhansel",
      "Ute Habel",
      "The NIDER Consortium",
      "Nils Kohn",
      "Carmen Morawetz"
    ],
    "venue": "Nature",
    "date": "2026-10-28",
    "abstract": "Cognitive reappraisal refers to changing how one thinks about a situation to alter its emotional impact. It is central to well-being 1 and engages prefrontal regulatory circuits 2 , prompting the assumption that their activity reflects a person’s capacity to regulate emotions 3–5 . Yet evidence for this assumption remains inconclusive and has not been established at scale. Here we analysed 40 task-based functional magnetic resonance imaging (fMRI) datasets in a preregistered consortium with 2,175 participants and show that three widely used indicators of reappraisal capacity—trait questionnaires, task-based affective ratings and amygdala down-regulation—do not converge on a common core. Moreover, none of the three indicators showed the expected association with canonical prefrontal regulatory circuits. Trait questionnaires showed no detectable neural associations across the brain and task-based affective ratings were instead associated with responses in the amygdala and sensorimotor cortices. At the process level, canonical control circuits were engaged during both emotion generation and reappraisal, challenging their presumed specificity for emotion regulation. These findings caution against using activation in putatively regulatory brain regions to infer how well a person regulates emotions, with implications for neural biomarkers, interventions and psychoeducation that link emotion regulation difficulties to specific regional brain deficits.",
    "summary": "Cognitive reappraisal refers to changing how one thinks about a situation to alter its emotional impact. It is central to well-being 1 and engages prefrontal regulatory circuits 2 , prompting the assumption that their activity reflects a person’s capacity to regulate emotions 3–5 . Yet evidence for this assumption remains inconclusive and has not been established at scale.",
    "summary_auto": true
  },
  {
    "doi": "10.1038/s41398-026-04341-7",
    "title": "Aberrant insula activity to negative and reduced learning from positive feedback underlie maladaptive self-beliefs in depression",
    "authors": [
      "Nora Czekalla",
      "Alexander Schröder",
      "Annalina V. Mayer",
      "Janine Stierand",
      "David S. Stolz",
      "Tobias Kube",
      "Christoph W. Korn",
      "Ines Wilhelm",
      "Jan Philipp Klein",
      "Frieder M. Paulus",
      "Sören Krach",
      "Laura Müller-Pinzler"
    ],
    "venue": "Translational Psychiatry",
    "date": "2026-08-06",
    "abstract": "Background Maladaptive self-beliefs are a core symptom of major depressive disorder. These beliefs are perpetuated by a negatively biased integration of self-related feedback. Understanding the neurocomputational mechanisms of biased belief updating may help to counteract maladaptive beliefs and the maintenance of depression. Methods The present study uses a belief-updating task and functional neuroimaging to examine the neurocomputational mechanisms associated with self-related feedback processing in individuals with major depression ( n = 35) and matched healthy controls ( n = 32). We hypothesized that increased symptom burden in depression is associated with negatively biased self-belief updating and altered hemodynamic responses to social feedback. Results Our findings show that, in the clinical sample, the incorporation of unexpected positive feedback was reduced with greater symptom burden, and that insula reactivity was generally elevated to unexpected negative feedback. Conclusion The interplay of increased hemodynamic responsiveness to negative feedback and the reduced learning from positive feedback provide new insights into cognitive distortions in depression and may explain the persistence of maladaptive self-beliefs and, thus, the maintenance of depression.",
    "summary": "Background Maladaptive self-beliefs are a core symptom of major depressive disorder. These beliefs are perpetuated by a negatively biased integration of self-related feedback. Understanding the neurocomputational mechanisms of biased belief updating may help to counteract maladaptive beliefs and the maintenance of depression.",
    "summary_auto": true
  },
  {
    "doi": "10.1038/s41467-020-14800-4",
    "title": "Internal control beliefs shape positive affect and associated neural dynamics during outcome valuation",
    "authors": [
      "David S. Stolz",
      "Laura Müller-Pinzler",
      "Sören Krach",
      "Frieder M. Paulus"
    ],
    "venue": "Nature Communications",
    "date": "2020-03-06",
    "abstract": "Experiencing events as controllable is essential for human well-being. Based on classic psychological theory, we test how internal control beliefs impact the affective valuation of task outcomes, neural dynamics and ensuing behavioral preferences. In three consecutive studies we show that dynamics in positive affect increase, with a qualitative shift towards self-evaluative pride, when agents believe they caused a given outcome. We demonstrate that these outcomes engage brain networks processing self-referential information in the cortical midline. Here, activity in the ventromedial prefrontal cortex tracks outcome valence regarding both success as well as internal control, and covaries with positive affect in response to outcomes. These affective dynamics also relate to increased functional coupling between the ventral striatum and cortical midline structures. Finally, we show that pride predicts preferences for control, even at monetary costs. Our investigations extend recent models of positive affect and well-being, and emphasize that control beliefs drive intrinsic motivation.",
    "summary": "Experiencing events as controllable is essential for human well-being. Based on classic psychological theory, we test how internal control beliefs impact the affective valuation of task outcomes, neural dynamics and ensuing behavioral preferences. In three consecutive studies we show that dynamics in positive affect increase, with a qualitative shift towards self-evaluative pride, when agents believe they caused a given outcome.",
    "summary_auto": true
  },
  {
    "doi": "10.1038/s41598-019-50821-w",
    "title": "Negativity-bias in forming beliefs about own abilities",
    "authors": [
      "Laura Müller-Pinzler",
      "Nora Czekalla",
      "Annalina V. Mayer",
      "David S. Stolz",
      "Valeria Gazzola",
      "Christian Keysers",
      "Frieder M. Paulus",
      "Sören Krach"
    ],
    "venue": "Scientific Reports",
    "date": "2019-10-08",
    "abstract": "During everyday interactions people constantly receive feedback on their behavior, which shapes their beliefs about themselves. While classic studies in the field of social learning suggest that people have a tendency to learn better from good news (positivity bias) when they perceive little opportunities to immediately improve their own performance, we show updating is biased towards negative information when participants perceive the opportunity to adapt their performance during learning. In three consecutive experiments we applied a computational modeling approach on the subjects’ learning behavior and reveal the negativity bias was specific for learning about own compared to others’ performances and was modulated by prior beliefs about the self, i.e. stronger negativity bias in individuals lower in self-esteem. Social anxiety affected self-related negativity biases only when individuals were exposed to a judging audience thereby potentially explaining the persistence of negative self-images in socially anxious individuals which commonly surfaces in social settings. Self-related belief formation is therefore surprisingly negatively biased in situations suggesting opportunities to improve and this bias is shaped by trait differences in self-esteem and social anxiety.",
    "summary": "During everyday interactions people constantly receive feedback on their behavior, which shapes their beliefs about themselves. While classic studies in the field of social learning suggest that people have a tendency to learn better from good news (positivity bias) when they perceive little opportunities to immediately improve their own performance, we show updating is biased towards negative information when participants perceive the opportunity to adapt their performance during learning. In three consecutive experiments we applied a computational modeling approach on the subjects’ learning behavior and reveal the negativity bias was specific for learning about own compared to others’ performances and was modulated by prior beliefs about the self, i.e. stronger negativity bias in individuals lower in self-esteem.",
    "summary_auto": true
  }
];

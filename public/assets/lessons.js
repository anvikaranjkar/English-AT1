(function () {
  const exam = 'https://curriculum.nsw.edu.au/learning-areas/english/english-advanced-11-12-2024/assessment/hsc-examinations';
  const curriculum = 'https://curriculum.nsw.edu.au/learning-areas/english/english-advanced-11-12-2024/overview/course';
  const papers = 'https://www.nsw.gov.au/education-and-training/nesa/curriculum/hsc-exam-papers/english-advanced';
  const standards = 'https://www.nsw.gov.au/education-and-training/nesa/curriculum/hsc-standards/english-advanced/paper-1-section-i-common-module-texts-and-human-experiences';
  const changes = 'https://artofsmart.com.au/hsc-english-syllabus-changes/advanced/';
  const experience = changes + 'texts-and-human-experiences/';
  const aos = 'https://artofsmart.com.au/insights/english-advanced/hsc/';
  const extract = aos + 'texts-and-human-experiences/unseen-short-answer/';
  const guide = 'https://ies.ed.gov/ncee/WWC/PracticeGuide/22';
  const literacy = 'https://evidenceforlearning.org.au/education-evidence/guidance-reports/improving-literacy-in-secondary-schools';

  const skills = [
    {
      title:'Read the job in the question',
      intro:'Underline the verb, box the exact idea or relationship, and check which text or part of a text you have to use. Read with a purpose before you start collecting quotes.',
      steps:[
        'Identify or describe. Name the exact feature, event or connection asked for and give the requested detail.',
        'Explain. Show how or why one part of the text produces the result named in the question.',
        'Analyse. Show how a specific choice works and how it contributes to a pattern or representation.',
        'Compare. Establish a point both texts address, analyse a detail from each, and explain the significant similarity or difference.',
        'Assess, evaluate or to what extent. Give a defensible judgement about how, how well or how far, then prove it with the text.'
      ],
      end:'On a wording such as “relationship between discomfort and joy”, decide what the relationship is. Make each piece of evidence do work on that connection.',
      links:[['NESA marker feedback',papers+'/2024'],['Practise a judgement','#practice/day26']]
    },
    {
      title:'Move from evidence to meaning',
      intro:'Make a claim, select the smallest detail that proves it, explain how the detail works in context, then say what that reveals about the experience. Use the fewest words that do all four jobs.',
      steps:[
        'Ask what the reader notices, understands differently or is invited to question. Give an answer specific to this text.',
        'Zero in on a word, image, position or switch in form. Ask what changes if that detail changes.',
        'Name the technique if it helps you explain the effect. Plain language can describe a choice precisely.'
      ],
      example:'Thin analysis\nThe old key symbolises grief and makes the reader feel sad.\n\nMore specific analysis\nThe father’s years of use have “polished” the old key, letting an everyday object retain the physical trace of his life. Placing it beside the replacement gives Mara a way to carry that trace into a changed routine.',
      end:'Use the class slides’ one-sentence extension. After naming the experience, add what the evidence reveals about how a person responds to it.',
      links:[['Try the 4-mark diagnostic','#practice/day01']]
    },
    {
      title:'Read the form of an unseen text',
      intro:'Read through once for the situation, then look for the detail that changes the way you understand it. For unfamiliar language, trace the pronouns, sentence breaks and concrete objects first.',
      steps:[
        'Poetry. Follow shifts in address, line breaks, repetition, recurring images and the final lines. Explain how their order changes the idea.',
        'Fiction or memoir. Ask whose perspective frames events, what it leaves out, and when summary gives way to a concrete scene.',
        'Nonfiction or speech. Track a shift in register, questions, examples, anecdote or address. Explain how these choices guide the audience’s reasoning.',
        'Visual text. Start with where your eye goes. Describe a precise relationship between size, position, colour, angle, crop, salience or empty space.',
        'Drama. Connect words to what an audience could see or hear, such as a pause, movement, stage direction or change in who controls the scene.'
      ],
      links:[['Poetry practice','#practice/day22'],['Visual practice','#practice/day06'],['Drama comparison','#practice/mock05']]
    },
    {
      title:'Make a comparison do work',
      intro:'Choose a single point of comparison, then trace the different ways the texts construct it. Form should help explain why the representations differ.',
      example:'Both texts use a small gesture to sustain attachment. The poem makes the person leaving initiate contact before arrival, while the story locates reassurance in the person who keeps a place ready for them.',
      steps:[
        'Write the shared idea and one meaningful difference in the opening.',
        'Use a small piece of evidence from each text and explain each effect.',
        'Join the evidence through a comparison that changes your answer. “Both use imagery” gives you a feature to investigate. The result of that investigation belongs in the answer.'
      ],
      links:[['Try a 5-mark comparison','#practice/day16'],['Try a prose and photo question','#practice/hsc2024q3']]
    },
    {
      title:'Write a thesis you can test',
      intro:'Write one or two sentences that answer this question about this text. The thesis should make a judgement or explain a relationship you can prove in two or more distinct ways.',
      steps:[
        'Translate the question into a decision. For “To what extent does loss of control lead to growth?”, decide what makes loss useful or insufficient.',
        'State your judgement and mechanism. Specify how the author’s choices, events, relationships or form make that judgement credible.',
        'Find two non-overlapping lines of proof. Check that each body paragraph can develop the argument rather than repeat it.',
        'Apply the swap test. Read another prompt on the same text. If your thesis answers both unchanged, sharpen the part that belongs only to today’s question.'
      ],
      example:'Topic statement\nMalouf explores change, control and identity through Ovid.\n\nArguable thesis\nMalouf presents the loss of control as necessary but insufficient for Ovid’s growth. Exile strips away the authority that sustained his Roman identity, and Ovid changes most deeply when he chooses to learn from the Child and question the knowledge he once imposed.',
      links:[['Start with Malouf','#practice/day04'],['Thesis and two topic sentences','#practice/day13'],['Art of Smart thesis guide','https://artofsmart.com.au/english/how-to-write-a-strong-thesis-statement-for-english/']]
    },
    {
      title:'Apply your teacher’s feedback',
      intro:'Your Malouf exemplar adds a judgement about how inherited Roman categories limit what Ovid can see. Each paragraph then adds a different pressure on his assumptions, including changes in language, belonging and political standing.',
      steps:[
        'Pair the moment Ovid reads Tomis as empty with evidence that someone else already knows the place. Explain what his first-person limits let readers notice.',
        'Read the Child’s shift from pupil to teacher alongside the survival of exile. Test how much agency Ovid earns while the political constraint remains.',
        'Use the order of Ovid’s questions about reputation and relearning to trace a change in what he values.',
        'Build two topic sentences that could organise different scenes. Add context when it clarifies why a detail or judgement matters.'
      ],
      end:'The exemplar and your video-essay reference are in the English project. Use them to check the order of the argument and your analysis of a single word.',
      links:[['Practise the language argument','#practice/day13'],['An Imaginary Life quote guide','https://artofsmart.com.au/english/quotes-an-imaginary-life-hsc/']]
    },
    {
      title:'Mark it, rewrite it, try again',
      intro:'Use the question’s own criteria to mark your first attempt. The official marking guide includes examples of what a response might contain. NESA’s standards pages show actual student work at several performance levels.',
      steps:[
        'Attempt the item cold and record an honest first mark. Box your claim, underline each piece of evidence, and mark the words that explain how it works.',
        'Read the descriptor or compare two student samples. Identify one observable difference in question focus, evidence or explanation.',
        'Rewrite the sentence that would change the score most. Two days later, reread the question and try the sentence from memory.',
        'Transfer the same move to a different form. Once a week swap marking with a classmate or ask for a second mark on a response you found hard to score.',
        'Handwrite some timed practice under the same conditions as your test. A typed answer can hide how long a real response takes.'
      ],
      links:[['Compare NESA student samples',standards],['Writing practice evidence',guide],['See your gaps','#progress']]
    },
    {
      title:'Scale the response to the marks',
      intro:'Use a compact claim and enough evidence to cover the task. A 3-marker usually needs less development than a 5- or 6-marker. Marks come from the quality and coverage in the criteria. Use question-specific guidance to decide how much evidence is enough.',
      steps:[
        'Start with 6 minutes for 3 marks, 8 for 4, and 10 for 5. Adjust after checking a few handwritten results and give longer or multi-text questions more room.',
        'For 5 or 6 marks, develop a second part of the argument or a meaningful relationship between texts. Allow time to check both halves of the prompt.',
        'For an upcoming school test, rehearse the timing on your assessment notice. For full HSC practice, use the official whole-paper conditions and plan your own section split.',
        'If you have three sessions left before a test, use the Day 1 diagnostic, a 5-mark comparison or evaluation, and the 20-mark section. Review the weakest response from each.'
      ],
      links:[['Open the mock library','#mocks'],['NESA exam specifications',exam]]
    }
  ];

  const resources = [
    {title:'The 2027 exam',cards:[
      {title:'NESA specifications and sample materials',description:'Paper 1 allows 90 minutes writing and 10 minutes reading. Section I is worth 20 marks and has five or six short-answer questions, possibly with parts. At least three items are common to English Standard. Section II is a 20-mark extended response on your prescribed text. Use the sample materials area for the new format.',
        links:[['Exam specifications and samples',exam],['Syllabus and text requirements',curriculum]]},
      {title:'What changed in Texts and human experiences',description:'The revised focus area names identity, culture, acceptance and growth, and the tension between agency and conformity. Paradox remains relevant. Earlier papers still train unseen reading, evidence and evaluation. Use the newer concept drills to broaden your practice.',
        links:[['Art of Smart focus-area comparison',experience],['Changes across English Advanced',changes]]},
      {title:'Other 2027 focus areas',description:'For thesis work in Textual conversations, relate form, context and perspective across the pair. In Critical study, consider genre and cultural contribution. Craft of writing has no prescribed texts and specifies reflective writing among the possible forms.',
        links:[['Textual conversations',changes+'textual-conversations/'],['Critical study',changes+'critical-study-of-literature/'],['Craft of writing',changes+'the-craft-of-writing/']]},
      {title:'How NESA markers distinguish answers',description:'Use the 2024 and 2025 feedback to spot recount, weak evidence, and incomplete judgements. Compare the 2019 Q1 or Q2 work at two adjacent bands to see the difference in explanation. The 2026 pack includes the Paper 1 marking guide.',
        links:[['Authentic student samples',standards],['2024 marker feedback',papers+'/2024'],['2025 marker feedback',papers+'/2025'],['2026 exam pack',papers+'/2026']]}
    ]},
    {title:'Your class materials',cards:[
      {title:'Sonja’s Year 12 notes and short-answer mock',description:'Pages 15–26 show the move from an answer to evidence and meaning. Pages 28–33 group techniques by form. Pages 45–56 work through comparison. Pages 75–78 hold the 30-minute mock, with 7 minutes reading and 23 writing, across Sonnet 73, Lolita and The Great Gatsby.',
        links:[['Practise Sonnet 73','#practice/day22']]},
      {title:'Intro to English Advanced slides',description:'Slides 9–15 work through thesis, prompt types and the difference between a broad concept and a specific argument. Apply that method to the current syllabus and the exact demand of each question.',
        links:[['Practise changing the thesis','#practice/day23']]},
      {title:'Your Year 12 English notes and Malouf exemplars',description:'Use the opening pages of your Year 12 notes to connect the updated focus area to Ovid’s changing self-understanding. The teacher-feedback exemplar and video-essay reference in your project helped shape the thesis drills on language, belonging and agency.',
        links:[['Malouf thesis drills','#practice/day04']]},
      {title:'School worksheets and past papers',description:'Use the timing and question types from your school’s assessment notice. Add a question or keep links to your class materials below.',
        links:[['Add a school question','#custom']]}
    ]},
    {title:'More papers and reading',cards:[
      {title:'Art of Smart unseen question index',description:'Start here to extend the bank into school trials. The unseen collection is organised by syllabus idea. Use the larger archive to get the stimulus and any marking guide, and try the same command verb in a different form.',
        links:[['Unseen questions by topic',extract],['All English Advanced papers',aos],['Exam Insights','https://artofsmart.com.au/insights/#eng/Start%20here']]},
      {title:'School trial and older paper collections',description:'Use HSCPapers for recent trials, with question and solution views where available. Look for Fort Street 2026, North Sydney Boys 2025 or Sydney Grammar 2025. The Advanced index lists 2026 Danebank and Roseville with stimulus booklets. Check each trial’s year and use Section I for transferable skills.',
        links:[['HSCPapers Paper 1 reader','https://hscpapers.com/?subject=English+Paper+1'],['Danebank and Roseville in Advanced index','https://www.hscpapers.com/subjects/english-advanced/'],['AceHSC English trials','https://www.acehsc.net/english-advanced-trial-papers/']]},
      {title:'Extra practice with worked support',description:'NSW public-school teachers provide two practice Paper 1 files and a short-answer support booklet. The Matrix and Art of Smart walkthroughs give additional paragraph practice. Use the NESA specifications for your exam and the question’s marking guide for your score.',
        links:[['NSW Department of Education sample papers','https://education.nsw.gov.au/teaching-and-learning/curriculum/english/english-curriculum-resources-k-12/english-11-12-resources/english-advanced-hsc-support-resources'],['Art of Smart short responses','https://artofsmart.com.au/english/6-tips-for-hsc-english-short-response/'],['Matrix worked walkthrough','https://www.matrix.edu.au/beginners-guide-to-acing-hsc-english/how-to-prepare-for-short-answer-questions/']]},
      {title:'Unseen poetry and criticism',description:'Pick a poem you have never read. Write a short answer about an exact change in tone or point of view before reading background criticism. Your MAPS legacy link was intermittently unavailable. The Academy of American Poets provides a second place to find poems.',
        links:[['Modern American Poetry Site legacy index','https://maps-legacy.org/poets.htm'],['Find a poem','https://poets.org/poems']]},
      {title:'Writing practice research',description:'The US What Works Clearinghouse recommends explicit strategies with a model, practice and reflection cycle. Evidence for Learning’s secondary literacy guidance supports breaking complex writing into manageable components. Use these findings to guide one measurable change per session.',
        links:[['Model, practice and reflect',guide],['Secondary literacy guidance',literacy]]}
    ]}
  ];
  globalThis.PAPER_LESSONS = {skills,resources};
}());


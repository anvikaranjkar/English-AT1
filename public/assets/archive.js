(function () {
  const nsw = 'https://www.nsw.gov.au/education-and-training/nesa/curriculum/hsc-exam-papers/english-advanced';
  const pdf = 'https://www.nsw.gov.au/sites/default/files/noindex/';
  const missing = 'The official PDF withholds at least one required extract. Use a complete class copy or choose an item with the full stimulus.';
  const questions = [];
  const packs = [];
  const recent = [
    [2026,'2026-10/2026-hsc-english-advanced-paper-1.pdf','2026-11/2026-hsc-english-advanced-paper-1-mg.pdf',14,[
      [3,2,'Resilience in Leav','Prose fiction','Evidence and effect','Explain how Leav prompts readers to consider resilience.',true],
      [3,3,'People in a landscape','Poetry','Perspective and place','Explain Anastasi’s representation of human encounters with the landscape.'],
      [5,4,'Attitudes toward success','Comparison','Comparison','Compare the two extracts’ perspectives on what success means.',true],
      [4,6,'Freedom and control in Dickens','Prose fiction','Agency and conformity','Analyse how Dickens puts liberty and control in tension.'],
      [5,7,'The power of an aesthetic stimulus','Personal essay','Evaluation','Make a judgement about how Aciman represents the force of an aesthetic experience.']
    ]],
    [2025,'2026-02/2025-hsc-english-advanced-paper-1.pdf','2025-11/2025-hsc-english-advanced-paper-1-mg.pdf',14,[
      [3,2,'The pleasure of making things','Memoir','Evidence and effect','Explain what makes the representation of Jansson’s creative process celebratory.'],
      [4,3,'Family and shaping the self','Prose fiction','Identity and culture','Explain the role of family relationships in Ferrante’s depiction of identity.'],
      [4,4,'Seasonal change in Kooser','Poetry','Acceptance and growth','Analyse how Kooser uses the experience of change to offer insight.'],
      [4,6,'How the past informs the present','Prose fiction','Evidence and effect','Explain how Kingsolver develops the reader’s sense of the connection between past and present.'],
      [5,7,'People and landscape in Macfarlane','Nonfiction','Evaluation','Make a judgement about how effectively Macfarlane represents links between people and the landscape.']
    ]],
    [2024,'2025-07/2024-hsc-english-adv-paper-1-cc.pdf','2025-05/2024-hsc-english-adv-paper-1-mg.pdf',14,[
      [3,2,'How smell shapes experience','Nonfiction','Evidence and effect','Explain how Green gets readers to consider human experiences of smell.',true],
      [4,3,'Why people measure','Nonfiction','Evidence and effect','Analyse how Vincent makes measurement significant to people’s experience of the world.'],
      [5,4,'How individuals see their surroundings','Comparison','Comparison','Compare the perspectives conveyed in the prose extract and photograph.'],
      [3,6,'Discomfort alongside joy','Poetry','Paradox','Analyse how Wilson connects discomfort with joy.'],
      [5,7,'Language and family dynamics','Prose fiction','Evaluation','Make a judgement about how Diaz’s writing makes the Brevoort family’s relationships clearer.']
    ]],
    [2023,'2025-05/2023-hsc-english-adv-paper-1.pdf','2025-05/2023-hsc-english-adv-paper-1-mg.pdf',14,[
      [3,2,'Finding comfort in a place','Prose fiction','Perspective and place','Explain Dank’s preference for the place associated with gravel and dust.'],
      [4,3,'Emotional effects of new places','Memoir','Evidence and effect','Analyse how Langbroek presents the emotional consequences of going somewhere unfamiliar.'],
      [4,4,'Contradictions of consumerism','Nonfiction','Paradox','Explain how Hamblin develops a reader’s understanding of the contradictions in consumer culture.'],
      [4,6,'Questioning self-narration','Nonfiction','Voice and perspective','Explain how Robertson questions the cultural habit of turning the self into a story.'],
      [5,7,'Attention to the present','Poetry','Poetic structure','Analyse how O’Sullivan represents the experience of attending to the present moment.']
    ]],
    [2022,'2025-05/2022-hsc-english-advanced-p1.pdf','2025-05/2022-hsc-english-advanced-1-mg.pdf',18,[
      [3,2,'The celebration of being together','Poetry','Individual and collective experience','Explain the choices Azzam uses to celebrate togetherness.',true],
      [4,3,'Experiencing awe','Prose fiction','Evidence and effect','Analyse Fforde’s representation of the narrator’s feeling of awe.'],
      [4,4,'Paradoxes in conduct','Nonfiction','Paradox','Explain how Gemmell makes contradictions in human behaviour visible.'],
      [3,6,'Why remembering matters','Memoir','Evidence and effect','Analyse how Saramago conveys the importance of remembering.'],
      [6,7,'People and the natural world','Comparison','Comparison','Compare how Falconer’s writing and Paine’s photograph represent encounters with nature.',true]
    ]],
    [2021,'2025-05/2021-hsc-english-advanced-p1.pdf','2025-05/2021-hsc-english-advanced-paper-1-mg.pdf',14,[
      [3,2,'Sharing another person’s experience','Nonfiction','Evidence and effect','Explain how Gray’s language makes the reader a participant in his experience.'],
      [3,3,'Human experience through imagery','Poetry','Evaluation','Judge how well the poem’s imagery conveys a particular experience.'],
      [4,4,'A relationship in Vuong','Prose fiction','Evidence and effect','Explain how Vuong constructs the relationship between the people in the extract.'],
      [4,6,'Reflection on lived experience','Nonfiction','Evidence and effect','Analyse the choices through which Caia reflects on her experience.'],
      [6,7,'Katherine O’Dell and narrative voice','Prose fiction','Evaluation','Evaluate what Enright’s narrative voice does to shape the portrayal of O’Dell.']
    ]],
    [2020,'2025-05/2020-hsc-english-advanced-paper-1.pdf','2025-05/2020-hsc-english-advanced-paper-1-mg.pdf',15,[
      [5,2,'Expressing ideas about creativity','Comparison','Comparison','Analyse how the article and illustration use different forms to convey what creativity involves.'],
      [5,4,'What storytelling can do','Poetry','Poetic structure','Explain how the poem represents the power of telling stories.'],
      [4,5,'The experience of laughter','Nonfiction','Evidence and effect','Explain how the extract explores what it means to laugh.'],
      [6,7,'Identity in relation to place','Prose fiction','Identity and culture','Analyse how a sense of place is tied to the construction of identity.']
    ]],
    [2019,'2025-05/2019-hsc-english-advanced-p1.pdf','2025-05/2019-hsc-english-advanced-paper-1-mg.pdf',18,[
      [3,2,'An intense moment in a thunderstorm','Poetry','Evidence and effect','Explain how the poem makes one moment feel intense.'],
      [5,3,'What returning home feels like','Prose fiction','Identity and culture','Analyse how the writer constructs the experience of coming home.'],
      [3,5,'Metaphor and human experience','Prose fiction','Evidence and effect','Explain how metaphor in Lines, Planes and Bodies represents an experience.'],
      [4,6,'The contradiction in boredom','Nonfiction','Paradox','Explain what is paradoxical about boredom in the feature article.'],
      [5,7,'The significance of ordinary experiences','Comparison','Evaluation','Judge how the feature article and one other text make ordinary experiences significant.']
    ]]
  ];
  for (const [year,paper,guide,stimulusPage,items] of recent) {
    const pack = nsw + '/' + year;
    const info = {year,paper:pdf+paper,guide:pdf+guide,pack};
    packs.push(info);
    items.forEach(([marks,page,title,form,focus,prompt,withheld],index) => {
      const number = 'Q'+(index+1);
      questions.push({...info,id:'hsc'+year+'q'+(index+1),title:year+' '+number+' · '+title,number,kind:'Short answer',
        marks,page,stimulusPage,form,focus,prompt,minutes:marks*2,source:'NESA 2019–2026',stimuli:[],missing:withheld ? missing : ''});
    });
  }
  const legacy = [
    [2018,'2025-05/2018-hsc-english-std-adv-p1.pdf','2025-05/2018-hsc-eng-std-and-adv-p1-mg.pdf',2,6,'Discovery',[
      [3,'Photography and discovery','Nonfiction','Evidence and effect','Explain what the interview suggests about the links between photography and discovering.',true],
      [3,'Imagining a discovery','Poetry','Evidence and effect','Explain how imagery places the reader inside the experience of a discovery.'],
      [4,'Feelings that accompany discovery','Comparison','Comparison','Compare the emotions the interview and poem associate with discovery.',true],
      [5,'Discovery through a new perspective','Nonfiction','Voice and perspective','Analyse how the extract makes a change in perspective lead to discovery.']
    ]],
    [2017,'2025-05/2017-hsc-english-p1-std-and-adv.pdf','2025-05/2017-hsc-mg-english-p1-std-and-adv.pdf',2,7,'Discovery',[
      [2,'The pleasure of discovery','Poetry','Evidence and effect','Explain how the poem evokes delight at discovering something.',true],
      [3,'Discovering along with a character','Prose fiction','Voice and perspective','Explain how the novel extract brings readers into the process of discovery.'],
      [4,'Speculation and discovery','Nonfiction','Evidence and effect','Analyse how the writer makes speculation part of discovering.',true],
      [6,'The value of unexpected discoveries','Comparison','Evaluation','Choose and justify which two texts are most successful in showing the meaning of unexpected discoveries.',true]
    ]],
    [2016,'2025-05/2016-hsc-english-p1-std-and-adv.pdf','2025-05/2016-hsc-mg-english-paper-1-std-and-adv.pdf',2,7,'Discovery',[
      [2,'Finding pleasure in discovery','Nonfiction','Evidence and effect','Explain how the feature article conveys the enjoyment of discovering.',true],
      [3,'The child in a museum','Prose fiction','Evidence and effect','Explain how contrast brings a child’s museum discoveries into focus.'],
      [4,'Imagery and wonder','Poetry','Evidence and effect','Explain how the imagery conveys wonder at a discovery.'],
      [6,'Personal insights from discovery','Comparison','Comparison','Compare individual insights about discovery in Text 4 and one other text.']
    ]],
    [2015,'2025-05/2015-english-std-hsc-exam-1.pdf','2025-05/2015-english-std-hsc-mg-paper-1.pdf',7,2,'Discovery',[
      [2,'Dialogue and reactions to objects','Prose fiction','Evidence and effect','Explain how the couple’s dialogue captures their reaction to what they find.'],
      [2,'A collector’s attitude to objects','Visual text','Visual analysis','Explain how the image portrays someone valuing discovered objects.'],
      [3,'A father’s reaction to discovery','Poetry','Evidence and effect','Explain how the poem represents the father’s personal reaction to discovering.'],
      [3,'Discovering what can be trusted','Nonfiction','Evidence and effect','Analyse how the extract conveys the difficulty of finding what is true.'],
      [5,'The importance of curiosity','Comparison','Comparison','Compare how two of the texts represent curiosity during discovery.']
    ]],
    [2014,'2025-05/2014-english-std-hsc-exam-paper-1.pdf','2025-05/2014-english-std-hsc-mg-paper-1.pdf',9,3,'Belonging',[
      [3,'What a cover adds to an argument','Visual text','Visual analysis','Explain how the book cover reinforces the concern raised in Turkle’s text.'],
      [3,'Connection to the Rainbow Houses','Nonfiction','Perspective and place','Explain how the writer conveys attachment to a specific part of Fitzroy.',true],
      [3,'Constructing a sense of place','Prose fiction','Perspective and place','Explain how the fiction extract establishes a strong sense of place.'],
      [6,'People and their communities','Choice of text','Evaluation','Choose one of the texts and analyse how it represents the complexity of relationships between people and communities.']
    ]]
  ];
  const board = 'https://www.boardofstudies.nsw.edu.au/hsc_exams/';
  legacy.push(
    [2013,board+'2013/pdf_doc/2013-hsc-english-std-adv-p1.pdf',board+'2013/pdf_doc/2013-marking-guide-english-std-adv-p1.pdf',8,2,'Belonging',[
      [2,'Visual disconnection','Visual text','Visual analysis','Describe how the image conveys disconnection.'],
      [2,'A photograph and the speaker’s identity','Poetry','Identity and culture','Explain the photograph’s importance to the speaker’s identity.'],
      [3,'Childhood memories of family','Memoir','Evidence and effect','Explain what these memories reveal about difficulties within the family.'],
      [3,'Inclusion and exclusion','Prose fiction','Evidence and effect','Explain how the writer communicates both inclusion and exclusion.'],
      [5,'Emotions behind a desire to connect','Comparison','Comparison','Analyse how two texts represent complex feelings that arise from wanting to connect.']
    ]],
    [2012,board+'hsc2012exams/pdf_doc/2012-hsc-exam-english-std-adv-p1.pdf',board+'hsc2012exams/pdf_doc/english-std-adv-p1-marking-guide-12.pdf',9,2,'Belonging',[
      [2,'Belonging on a book cover','Visual text','Visual analysis','Describe how the cover conveys ideas about belonging.'],
      [2,'A father and child','Poetry','Inference','Explain what the specified lines imply about the relationship.'],
      [3,'Seeking belonging','Nonfiction','Evidence and effect','Explain how the text makes an individual’s search for belonging visible.'],
      [3,'Returning to a hometown','Memoir','Evidence and effect','Analyse how imagery gives the homecoming its emotional intensity.'],
      [5,'How belonging changes with time','Comparison','Evaluation','Choose two texts that best represent a change in belonging over time and justify the choice.']
    ],board+'hsc2012exams/index.html'],
    [2011,board+'hsc2011exams/pdf_doc/2011-hsc-exam-english-std-adv-p1.pdf',board+'hsc2011exams/pdf_doc/english-std-adv-p1-marking-guide-11.pdf',7,2,'Belonging',[
      [2,'A visual perspective on belonging','Visual text','Visual analysis','Select a specific aspect of the image and explain what it suggests about belonging.'],
      [2,'Insights into belonging to a place','Nonfiction','Voice and perspective','Explain how the transcript presents insights into feeling at home in places.'],
      [3,'What new places teach a person','Nonfiction','Perspective and place','Explain what Jack learns about belonging from encountering unfamiliar places.'],
      [3,'Remembering home in Brooklyn','Prose fiction','Evidence and effect','Discuss how memories affect Eilis’s sense of belonging.'],
      [5,'How places influence identity','Comparison','Comparison','Analyse the relationship between identity and place in two of the texts.']
    ],board+'hsc2011exams/index.html'],
    [2010,board+'hsc2010exams/pdf_doc/2010-hsc-exam-eng-SandA-p1.pdf',board+'hsc2010exams/pdf_doc/english-std-adv-p1-marking-guide-10.pdf',7,2,'Belonging',[
      [2,'A visual representation of family','Visual text','Visual analysis','Describe how the image represents being included in or excluded from a family.'],
      [2,'Two brothers and difference','Nonfiction','Inference','Explain the speaker’s relationship with his brother.'],
      [3,'Finding belonging in friendship','Nonfiction','Evidence and effect','Explain how friendship makes an alternative kind of belonging possible in the extract.'],
      [3,'A family album and belonging','Poetry','Voice and perspective','Explain what value the speaker gives the album as a record of belonging.'],
      [5,'Different perspectives on family','Comparison','Comparison','Analyse how two or more texts present distinctive views of family and belonging.']
    ],board+'hsc2010exams/index.html'],
    [2009,board+'hsc2009exams/pdf_doc/2009-hsc-exam-eng-SandA-p1.pdf',board+'hsc2009exams/pdf_doc/english-std-adv-paper-1-marking-guide-09.pdf',8,2,'Belonging',[
      [2,'A visual choice communicates belonging','Visual text','Visual analysis','Explain how one element of the visual text conveys belonging.'],
      [2,'Why the speaker feels excluded','Poetry','Inference','Explain why the speaker believes their group never belonged.'],
      [3,'Being at home in a landscape','Prose fiction','Perspective and place','Explain how the writer evokes the feeling of being at home in a landscape.'],
      [3,'Home and belonging','Nonfiction','Evidence and effect','Analyse how the writer connects the idea of home to belonging.'],
      [5,'People’s connections with places','Comparison','Comparison','Compare the kinds of connections between people and places represented in two texts.']
    ],board+'hsc2009exams/index2.htm'],
    [2008,board+'hsc2008exams/pdf_doc/2008HSC-english-standard-advanced-paper1.pdf',board+'hsc2008exams/pdf_doc/english-standard-advanced-notes-08.pdf',8,2,'Journeys',[
      [1,'A visual cue about a journey','Visual text','Visual analysis','Identify one feature of the cover that highlights something about Blowers’s journey.'],
      [2,'A memoir’s idea of journeys','Memoir','Evidence and effect','Explain briefly how the author’s language communicates a view of the journey.'],
      [3,'Returning to where one grew up','Poetry','Perspective and place','Explain what the poem suggests about returning to a childhood place and support it with details.'],
      [4,'A mother’s movement toward acceptance','Prose fiction','Acceptance and growth','Analyse the choices that represent the mother coming to accept a stranger.'],
      [5,'Uncertainty on a journey','Comparison','Evaluation','Choose the two strongest representations of uncertainty in journeys and justify your judgement.']
    ]],
    [2007,board+'exam-papers-2007/pdf_doc/english-s%26a-p1_07.pdf',board+'exam-papers-2007/pdf_doc/english-standard-and-advanced-notes.pdf',6,2,'Journeys',[
      [1,'An outcome of Wilson’s travels','Visual text','Inference','Identify what Wilson achieved by travelling.'],
      [2,'An image building on written ideas','Visual text','Visual analysis','Explain what the display poster’s image adds to its written material.'],
      [3,'Contrast in a feature article','Nonfiction','Evidence and effect','Analyse how the feature uses contrast.'],
      [1,'The idea of home on a journey','Nonfiction','Inference','Identify the attitude to journeys implied in the stated view of the horizon.'],
      [3,'An insight about a journey','Nonfiction','Acceptance and growth','Explain what Rothwell realises about his journey.'],
      [5,'Perspectives on journeys','Comparison','Comparison','Compare the perspectives offered by two of the texts.']
    ]],
    [2006,'https://cdn.simplestudy.io/assets/backend/uploads/exam_papers/hsc-english-standard-2006-qp-waw7q6.pdf',board+'hsc2006exams/pdf_doc/engl_std_adv_notes_06.pdf',6,2,'Journeys',[
      [1,'A comparison with nomads','Visual text','Inference','Identify McBride’s comparison between a photographer and a nomad.'],
      [2,'A photograph supports a quotation','Visual text','Visual analysis','Choose one photograph and explain which idea in the quotation it develops.'],
      [3,'Landscape’s role in a journey','Prose fiction','Perspective and place','Explain what the landscape contributes to the journey in the prose extract.'],
      [1,'Wanting different experiences','Poetry','Inference','Give one reason the girl seeks different experiences.'],
      [3,'The final stanza changes a reading','Poetry','Poetic structure','Explain how the last stanza changes your understanding of the poem as a whole.'],
      [5,'The personal nature of travel','Comparison','Comparison','Analyse how two texts bring out the personal nature of a journey.']
    ]],
    [2005,board+'hsc2005exams/pdf_doc/english_std_adv_p1_05.pdf',board+'hsc2005exams/pdf_doc/english_std_adv_er_05.pdf',7,2,'Journeys',[
      [1,'Book title and cover image','Visual text','Visual analysis','Identify a relationship between the title and a feature on the cover.'],
      [2,'How a cover appeals to readers','Comparison','Comparison','Explain how the outer and inner covers could appeal to a potential reader.'],
      [3,'A journey on the inside cover','Nonfiction','Evidence and effect','Explain how the inside-cover material makes the idea of a journey prominent.'],
      [1,'A daunting artwork','Nonfiction','Inference','Identify why the reviewer describes the journey into the work as daunting.'],
      [3,'Moving through a work of art','Nonfiction','Evidence and effect','Explain how the reviewer’s language conveys the experience of walking through the artwork.'],
      [5,'Rethinking what a journey is','Comparison','Comparison','Use at least two texts to explain how they broaden a reader’s sense of journeys.']
    ]],
    [2004,board+'hsc2004exams/pdf_doc/english_std_adv_p1_04.pdf',board+'hsc2004exams/pdf_doc/english_std_adv_er_04.pdf',7,2,'Journeys',[
      [1,'An image and a journey','Visual text','Visual analysis','Choose one image on the cover and identify how it relates to the idea of a journey.'],
      [2,'Designing a view of a journey','Visual text','Visual analysis','Explain how the cover’s design communicates a view of travelling.'],
      [2,'How two slides represent a journey','Comparison','Comparison','Compare how two slides portray the journey.'],
      [3,'Making a journey feel vivid','Nonfiction','Evidence and effect','Analyse the writer’s choices in making the journey vivid.'],
      [2,'A literary reflection on travel','Nonfiction','Voice and perspective','Discuss one way the reflection gives a perspective on journeys.'],
      [5,'Comparing forms of representation','Comparison','Comparison','Compare journeys in two texts with attention to each text’s form and features.']
    ]],
    [2003,board+'hsc2003exams/pdf_doc/english_std_adv_p1_03_cr.pdf',board+'hsc2003exams/pdf_doc/english_std_adv_er_03.pdf',6,2,'Change',[
      [1,'An example of unkindness','Nonfiction','Inference','Identify one way Amy was unkind to her grandfather.'],
      [2,'Changing attitudes towards a language','Nonfiction','Identity and culture','Explain the change in Amy’s attitude to speaking Chinese.'],
      [3,'A poet observes change','Poetry','Evidence and effect','Explain how the poem represents the importance of change for the speaker.'],
      [1,'Physical change in the Torres Strait','Prose fiction','Inference','Identify one stage in the physical transformations discussed in the extract.'],
      [3,'A view of ongoing change','Prose fiction','Evidence and effect','Analyse how the last two paragraphs convey a view of continuing change.'],
      [5,'Choosing the strongest texts about change','Comparison','Evaluation','Choose and justify the two texts you find strongest in exploring change.']
    ]],
    [2002,board+'hsc2002exams/pdf_doc/english_std_adv_p1_02_cr.pdf',board+'hsc2002exams/pdf_doc/english_sa_er_02.pdf',6,2,'Change',[
      [1,'A change in a song lyric','Poetry','Inference','Identify one change mentioned in the lyric.'],
      [2,'How a lyric communicates ideas','Poetry','Evidence and effect','Explain how two choices convey ideas in the lyric.'],
      [2,'A cartoonist’s attitude toward change','Visual text','Visual analysis','Explain how the cartoon represents a stance on change.'],
      [2,'A change in the natural world','Poetry','Evidence and effect','Explain how the poet communicates a natural change.'],
      [3,'Change and the Inuit way of life','Nonfiction','Individual and collective experience','Explain how the website depicts the effects of change on Inuit life.'],
      [5,'Choosing texts for a collection on change','Comparison','Evaluation','Recommend two of the four texts for the specified collection about change and give detailed reasons.']
    ]],
    [2001,board+'hsc2001exams/pdf_doc/english_sa_p1_01.pdf',board+'hsc2001exams/pdf_doc/english_stdadv_er01.pdf',6,2,'Change',[
      [1,'A change in the father','Visual text','Inference','Identify one way the father changes in the cartoon.'],
      [2,'Visual choices showing the father’s change','Visual text','Visual analysis','Explain how two visual choices represent the father’s change.'],
      [3,'A speaker’s vision for change','Speech','Voice and perspective','Explain how the speech represents the speaker’s vision of change.'],
      [3,'Change among the children','Prose fiction','Evidence and effect','Explain how the narrative represents changes in the children.'],
      [6,'Connections between youth and change','Comparison','Comparison','Explain how the three texts connect youth to change.']
    ]]
  );
  const partLabels = {
    2001:['a-i','a-ii','b','c','d'],
    2002:['a-i','a-ii','b','c','d','e'],
    2003:['a-i','a-ii','b','c-i','c-ii','d'],
    2004:['a-i','a-ii','b','c','d','e']
  };
  for (const [year,paper,guide,page,stimulusPage,area,items,packOverride] of legacy) {
    const full = path => path?.startsWith('https:') ? path : path ? pdf+path : null;
    const pack = packOverride || (year>=2014 ? nsw + '-archive/' + year : null);
    const info = {year,paper:full(paper),guide:full(guide),pack,note:'Area of Study · '+area};
    packs.push(info);
    items.forEach(([marks,title,form,focus,prompt,withheld],index) => {
      const suffix = partLabels[year]?.[index] || String.fromCharCode(97+index);
      const number = 'Q1'+suffix.split('-').map(part=>'('+part+')').join('');
      questions.push({...info,id:'hsc'+year+'q1'+suffix,title:year+' '+number+' · '+title,number,kind:'Short answer',
        marks,page,stimulusPage,form,focus,prompt,minutes:Math.max(3,marks*2),source:'Earlier HSC Area of Study',stimuli:[],missing:withheld ? missing : ''});
    });
  }
  globalThis.PAPER_ARCHIVE = {questions, packs};
}());


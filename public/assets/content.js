(function () {
  const mockPapers = [{
    id:'everyday-shifts',
    title:'Everyday shifts',
    description:'Track time, shared care and how a small act can change what a group does.',
    questions:globalThis.PAPER_DRILLS.filter(question => question.id.startsWith('mock')).map(question => question.id)
  }];
  for (const question of globalThis.PAPER_DRILLS) {
    if (question.id.startsWith('mock')) question.mockId = mockPapers[0].id;
  }

  const text = (title, form, body) => ({title,form,body});
  const prose = (title, body) => text(title,'Prose fiction',body);
  const poem = (title, body) => text(title,'Poetry',body);
  const visual = (title, visual, alt) => ({title,form:'Visual text',visual,alt});
  const pace = marks => [0,3,4,6,8,10,12,14,16][marks] || 2 * marks;
  function short(id, marks, title, focus, prompt, stimuli, checks, model, repair, mockId) {
    globalThis.PAPER_DRILLS.push({id, marks, kind:'Short answer', title, focus, prompt, stimuli, checks, model, repair,
      form:stimuli.length > 1 ? 'Comparison' : stimuli[0].form, minutes:pace(marks), mockId});
  }
  function thesis(id, title, focus, prompt, checks, model, repair) {
    globalThis.PAPER_DRILLS.push({id, marks:4, kind:'Thesis', title, focus, prompt, stimuli:[], checks, model, repair,
      form:'Prescribed text', minutes:4});
  }
  function mock(id, title, description, items, stretch = false) {
    const questions = items.map((item,index) => {
      const key = id+'-q'+(index+1);
      short(key,...item,id);
      return key;
    });
    mockPapers.push({id,title,description,questions,stretch});
  }
  globalThis.PAPER_CONTENT = {text,prose,poem,visual,short,thesis,mock};
  globalThis.PAPER_MOCKS = mockPapers;
}());


// The emergency course: a short route through what comes up most and what most often loses marks in the examiner reports.
// Each stop: id (saved progress uses it, so keep it), name, why, need = what it relies on, lose = notes text,
// from = [topic id, [section ids]] to show from the full notes. Its quick check uses that topic's quiz questions on the same spec points.
const EMERGENCY=[
{id:'evaluate',name:'Essays: from listing to judging',why:'The 12-mark and 10-mark essays are nearly half of all the marks. Answers that only list views stop at the top of Level 2.',
 need:`- Plan **two arguments for** and **two against** before you write.
- After each argument, say **how good it is and why**.
- The conclusion says which side is stronger and gives the **reason**.
- Full version: [Exam guide](#guide).
### Practise on suffering
It has clear arguments on both sides, so it is a good place to start.`,
 lose:`- “This is a strong argument” earns nothing unless you add **because**.
- Look for **always**, **only**, **best** and **essential**. They are often the weak point of a statement.
- Names such as **Augustine** and **Irenaeus** lift an answer, as long as you explain their ideas.`,
 from:[['suffering',['problem','theodicies']]]},
{id:'god-words',name:'God and ultimate reality',why:'In 2025 many answers on ultimate reality were about heaven, and earned nothing.',
 need:`- **Ultimate reality** means what is most real of all. For Christians that is **God**.
- God is **omnipotent** (all-powerful), **omniscient** (all-knowing) and **benevolent** (all-loving).`,
 lose:`- It is **not** life after death.
- Give a quality of God and then say what it **means** for a believer.`,
 from:[['god',['nature','without']]]},
{id:'arguments',name:'Causation and design',why:'The first cause and the watchmaker are often swapped.',
 need:`- **Causation:** what **started** it? Aquinas and the first cause.
- **Design:** why does it **work** so well? Paley and the watch.`,
 lose:`- Finish Paley’s comparison: **watch to maker, world to God**.
- The best reply to design is **evolution**. The best reply to causation is “What caused God?”`,
 from:[['belief',['arguments']]]},
{id:'fate',name:'Free will and predestination',why:'It is a hard idea that comes up often, and it gets mixed up with determinism.',
 need:`- **Determinism:** causes such as genes and upbringing decide your choices.
- **Predestination:** **God** has already decided who will be saved.`,
 lose:`- Have an answer ready to this: if it is already decided, why live a good life?
- **Knowing** what someone will do is not the same as **making** them do it.`,
 from:[['free-will',['determinism','predestination']]]},
{id:'life-death',name:'Abortion and euthanasia',why:'Answers drift from one to the other, or forget that Christians disagree.',
 need:`- **Sanctity of life:** life is holy because God gives it.
- **Quality of life:** how good it is for the person living it.`,
 lose:`- “Should be **legal**” is a question about the law, not only about right and wrong.
- Use a Christian view on **each** side: the Catholic Church, and situation ethics.`,
 from:[['sanctity',['abortion','euthanasia']]]},
{id:'marriage-words',name:'Divorce, annulment and remarriage',why:'Questions on remarriage are answered with facts about divorce.',
 need:`- **Divorce** ends a marriage by law. **Annulment** says that it was never valid. **Remarriage** is marrying again.`,
 lose:`- Catholics: no remarriage in church without an annulment. Church of England: yes, if the priest agrees.
- Give the **reason**: Mark 10 for one side, forgiveness for the other.`,
 from:[['divorce',['teaching']]]},
{id:'justwar',name:'War and peace',why:'Answers name conflicts but do not explain what caused them, or list Just War conditions without using them.',
 need:`- Aquinas’ three conditions: right **authority**, just **cause**, right **intention**.
- **Pacifism:** violence is always wrong.`,
 lose:`- Say **how** the cause led to the fighting.
- Test one real war against the conditions. The Second World War works well.
- For a peace group, use **Pax Christi**, and say what it does.`,
 from:[['war',['causes','just']],['peace',['makers']]]},
{id:'punish',name:'Punishment and the death penalty',why:'The aims of punishment get confused, and religious reasons are given for non-religious views.',
 need:`- Five aims: **protection, deterrence, retribution, reformation, reparation**.
- The passage named in the specification is **Galatians 6:1–5**: restore people gently.`,
 lose:`- Check whether the question asks for a **religious** or a **non-religious** view.
- The same Bible is used on both sides. Know one verse for each.`,
 from:[['punishment',['aims','christian']],['capital',['christian','humanist']]]},
{id:'rights-words',name:'Race, faiths and rights',why:'Multi-ethnic and multi-faith are confused, and human rights are defined but not supported.',
 need:`- **Multi-ethnic:** many races. **Multi-faith:** many religions.
- **Prejudice** is what you think. **Discrimination** is what you do.`,
 lose:`- If you are asked how people **support** human rights, give actions, such as campaigning.
- **Exclusivism, inclusivism, pluralism:** learn one name or verse for each.`,
 from:[['race',['society','overcome']],['faiths',['three']]]},
{id:'jesus-death',name:'The death and resurrection of Jesus',why:'The two are mixed together when the question asks for only one.',
 need:`- The **death** of Jesus runs from his arrest to his burial.
- The **resurrection** begins with the empty tomb.`,
 lose:`- In an essay, count them as **two separate** arguments.
- The key quote: “If Christ has not been raised, then our preaching is **in vain**”.`,
 from:[['cross',['trials','resurrection']]]},
{id:'paul-stop',name:'St Paul: more than a life story',why:'Many answers tell the story of the Damascus road and stop there.',
 need:`- He was a persecutor who became the **Apostle to the Gentiles**.`,
 lose:`- Every fact needs a “this mattered because…”.
- His three gifts to the Church: **Gentiles** can join, his **letters**, and salvation by **grace**.`,
 from:[['paul',['teaching','today']]]},
{id:'leaders-stop',name:'Leaders and ordained ministry',why:'Some candidates did not know what “ordained” means, so they could not start.',
 need:`- **Ordained:** set apart as a leader in a special ceremony. **Laity:** everyone else.`,
 lose:`- **Quakers** have no clergy. They are the best contrast to Catholics here, and on worship too.`,
 from:[['leaders',['people','traditions']]]},
{id:'pilgrim',name:'Bethlehem, Jerusalem and Lourdes',why:'The places get mixed up, or answers list many places with no explanation.',
 need:`- **Bethlehem:** birth. **Jerusalem:** death and resurrection. **Lourdes:** Mary and healing.`,
 lose:`- Name a place, then say **why it is holy**.
- Most people at Lourdes are not cured. Explain why they still go.`,
 from:[['holy-land',['bethlehem','jerusalem']],['lourdes',['important']]]},
{id:'ceremonies',name:'Eucharist and baptism',why:'Answers describe what happens but not what it means.',
 need:`- “This **is** my body”: Catholics. “In **memory** of me”: Baptists.
- **Infant** baptism stresses God’s gift. **Believer’s** baptism stresses a person’s choice.`,
 lose:`- The baptism of **Jesus** is a different question.
- After each action, add its meaning: water, candle, bread, oil.`,
 from:[['eucharist',['meaning']],['baptism',['two','debate']]]}
];

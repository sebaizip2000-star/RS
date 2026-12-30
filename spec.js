// Everything on the 4RS1 specification for Christianity, reworded. B = Beliefs and Values (Paper 1), C = the Religious Community (Paper 2).
// The numbers are Pearson's own. Pearson does not letter the points inside each number, so the letters are ours.
const SPEC = [
 {n:1, key:'universe', name:'Universe and creation', full:'The universe, creation and the place of human beings', paper:'Paper 1', subs:[
  {id:'creation', sym:'1.1', name:'Creation and caring for the world', pts:[
   ['B1.1a','Religious and non-religious views on how the universe and human beings began, and why the universe exists'],
   ['B1.1b','The place of human beings: made in God’s image, unique, and responsible for the planet'],
   ['B1.1c','How humans should treat other creatures, and animal rights']]},
  {id:'human-nature', sym:'1.2', name:'Human nature and the soul', pts:[
   ['B1.2a','Religious and non-religious views of human nature: body, spirit and soul'],
   ['B1.2b','Immortality, and why some people believe in a soul and others do not'],
   ['B1.2c','Physicalism: only the physical world is real']]},
  {id:'sin', sym:'1.3', name:'Selfishness, greed, ignorance and sin', pts:[
   ['B1.3a','Christian and other views of selfishness, greed, ignorance and sin as the roots of wrongdoing'],
   ['B1.3b','Whether these can be overcome'],
   ['B1.3c','Human responsibility for hatred, injustice, violence and war, and whether they are inevitable']]},
  {id:'free-will', sym:'1.4', name:'Free will and predestination', pts:[
   ['B1.4a','Whether humans have free will, and what limits it'],
   ['B1.4b','Determinism, responsibility and punishment'],
   ['B1.4c','Predestination: whether God decides people’s fate']]},
  {id:'god', sym:'1.5', name:'God, the ultimate reality', pts:[
   ['B1.5a','The nature of God: Trinity, Father, Creator and Judge; almighty, all-knowing and all-loving'],
   ['B1.5b','Believing in one God or many'],
   ['B1.5c','Ideas of ultimate reality without God, and non-religious attitudes']]},
  {id:'belief', sym:'1.6', name:'Reasons for and against belief in God', pts:[
   ['B1.6a','The arguments from causation, the existence of the world and design'],
   ['B1.6b','Other reasons to believe: meaning, authority, experience and upbringing'],
   ['B1.6c','Reasons for agnosticism and atheism']]},
  {id:'suffering', sym:'1.7', name:'Evil and suffering', pts:[
   ['B1.7a','Moral and natural evil, and what causes them'],
   ['B1.7b','Why evil and suffering raise questions about God'],
   ['B1.7c','Christian explanations (theodicies)'],
   ['B1.7d','How Christians and non-religious people respond and cope']]}]},
 {n:2, key:'life', name:'Life and death', full:'Life and death', paper:'Paper 1', subs:[
  {id:'afterlife', sym:'2.1', name:'Death and life after death', pts:[
   ['B2.1a','Christian teaching on resurrection, judgement, heaven and hell'],
   ['B2.1b','Linear and cyclical views of life, immortality of the soul and rebirth'],
   ['B2.1c','Why some people believe in life after death and others do not']]},
  {id:'purpose', sym:'2.2', name:'The meaning and purpose of life', pts:[
   ['B2.2a','Christian teaching on purpose, the Kingdom of God and salvation'],
   ['B2.2b','How salvation is reached: grace, faith, works and love'],
   ['B2.2c','Non-religious ideas about meaning, and whether the question is a distraction']]},
  {id:'sanctity', sym:'2.3', name:'Sanctity of life, abortion and euthanasia', pts:[
   ['B2.3a','The sanctity of life, and non-religious views of its value'],
   ['B2.3b','Abortion: what it is, the law and differing attitudes'],
   ['B2.3c','Euthanasia: what it is, the law and differing attitudes'],
   ['B2.3d','The importance of relieving suffering']]},
  {id:'relationships', sym:'2.4', name:'Human relationships and sexuality', pts:[
   ['B2.4a','Christian and non-religious beliefs about sex and its purposes'],
   ['B2.4b','Heterosexual and homosexual relationships'],
   ['B2.4c','Responses to changing patterns of relationships']]},
  {id:'marriage', sym:'2.5', name:'Marriage, partnership and cohabitation', pts:[
   ['B2.5a','The purposes and importance of marriage, and the vows'],
   ['B2.5b','The roles of partners, civil partnership and same-sex marriage'],
   ['B2.5c','Sex outside marriage, adultery and cohabitation']]},
  {id:'divorce', sym:'2.6', name:'Divorce and remarriage', pts:[
   ['B2.6a','Christian teaching on annulment, divorce and remarriage'],
   ['B2.6b','Non-religious attitudes to divorce'],
   ['B2.6c','The effects of marriage breakdown on people, churches and society']]},
  {id:'family', sym:'2.7', name:'The family', pts:[
   ['B2.7a','Why family matters, and responsibilities between generations, including children’s rights'],
   ['B2.7b','Types of family and changing roles of men and women'],
   ['B2.7c','What happens when family life breaks down, and how churches and society support families']]},
  {id:'childless', sym:'2.8', name:'Childlessness, contraception and celibacy', pts:[
   ['B2.8a','Childlessness, choosing not to have children, adoption and fostering'],
   ['B2.8b','Fertility treatment and genetic engineering'],
   ['B2.8c','Contraception'],
   ['B2.8d','Celibacy, with reasons for and against']]}]},
 {n:3, key:'conflict', name:'Peace and conflict', full:'Peace and conflict', paper:'Paper 1', subs:[
  {id:'war', sym:'3.1', name:'Conflict and war', pts:[
   ['B3.1a','The causes of conflict, with three current examples'],
   ['B3.1b','Just War theory: its history, conditions and whether it is possible'],
   ['B3.1c','Holy war, passive resistance and Bible teaching on war'],
   ['B3.1d','Weapons of mass destruction and terrorism']]},
  {id:'peace', sym:'3.2', name:'Peace, forgiveness and reconciliation', pts:[
   ['B3.2a','Christian teaching on peace, and Jesus as a peacemaker'],
   ['B3.2b','Pacifism and its history'],
   ['B3.2c','Justice, forgiveness and reconciliation'],
   ['B3.2d','Peacemaking: the United Nations and one Christian group']]},
  {id:'bullying', sym:'3.3', name:'Bullying', pts:[
   ['B3.3a','What bullying is, its types and why it happens'],
   ['B3.3b','Christian and social attitudes, inclusion and solutions']]},
  {id:'crime', sym:'3.4', name:'Sin and crime', pts:[
   ['B3.4a','How sin and crime differ, with types and consequences'],
   ['B3.4b','The causes of crime and attitudes to it'],
   ['B3.4c','Christian action: Prison Fellowship and Street Pastors']]},
  {id:'punishment', sym:'3.5', name:'Punishment', pts:[
   ['B3.5a','Why we punish: protection, deterrence, retribution, reform and reparation'],
   ['B3.5b','Types of punishment, and how well they work'],
   ['B3.5c','Christian attitudes and Bible teaching, including Galatians 6:1–5']]},
  {id:'capital', sym:'3.6', name:'Capital punishment', pts:[
   ['B3.6a','What it is, and the arguments in society for and against'],
   ['B3.6b','Why Christians disagree about it'],
   ['B3.6c','Atheist and Humanist attitudes']]}]},
 {n:4, key:'rights', name:'Rights and equality', full:'Rights, equality and social justice', paper:'Paper 1', subs:[
  {id:'human-rights', sym:'4.1', name:'Human rights', pts:[
   ['B4.1a','Christian and non-religious beliefs about rights, freedom and equality before the law'],
   ['B4.1b','People who support human rights'],
   ['B4.1c','Whether rights can ever be limited']]},
  {id:'equality', sym:'4.2', name:'Women, disability and equal opportunity', pts:[
   ['B4.2a','The growth of equal rights for women, and gender bias'],
   ['B4.2b','Different Christian views on women’s role in the Church'],
   ['B4.2c','The status of disabled people, and disability bias']]},
  {id:'race', sym:'4.3', name:'Racial harmony', pts:[
   ['B4.3a','Christian teaching against racism, and responsibilities to people of other races'],
   ['B4.3b','Benefits and problems of a multi-ethnic society'],
   ['B4.3c','Overcoming prejudice and discrimination']]},
  {id:'faiths', sym:'4.4', name:'The multi-faith society', pts:[
   ['B4.4a','Exclusivism, inclusivism and pluralism'],
   ['B4.4b','Trying to convert others'],
   ['B4.4c','Living together: interfaith and ecumenical work']]},
  {id:'poverty', sym:'4.5', name:'Rich and poor', pts:[
   ['B4.5a','What wealthy people and countries owe the poor'],
   ['B4.5b','Charity, justice and compassion, with examples of practical generosity']]}]},
 {n:5, key:'origins', name:'Origins and authority', full:'Origins and their impact on the community', paper:'Paper 2', subs:[
  {id:'jesus', sym:'1.1', name:'Jesus: who he was and what he taught', pts:[
   ['C1.1a','Jesus as the incarnate Son of God: its basis in the Bible and importance today'],
   ['C1.1b','The baptism and temptations of Jesus'],
   ['C1.1c','His ministry of healing'],
   ['C1.1d','His teaching about discipleship']]},
  {id:'cross', sym:'1.1', name:'Jesus: trials, death and resurrection', pts:[
   ['C1.1e','The trials and death of Jesus, and what they mean'],
   ['C1.1f','The resurrection, and why it matters']]},
  {id:'bible', sym:'1.2', name:'The Bible', pts:[
   ['C1.2a','How the Old and New Testaments are made up'],
   ['C1.2b','The Bible as the word of God: literal and metaphorical understandings'],
   ['C1.2c','How the Bible is used in worship and daily life'],
   ['C1.2d','Scripture and conscience in making moral decisions']]},
  {id:'leaders', sym:'1.3', name:'Leaders of the Church', pts:[
   ['C1.3a','The roles of priests, vicars, pastors, bishops and the Pope'],
   ['C1.3b','How leaders and lay people work together, and why the Church matters to individuals'],
   ['C1.3c','How traditions differ over leadership']]},
  {id:'paul', sym:'1.4', name:'St Paul', pts:[
   ['C1.4a','The life and conversion of St Paul'],
   ['C1.4b','His teaching and contribution to Christianity'],
   ['C1.4c','Why he matters today']]}]},
 {n:6, key:'festivals', name:'Festivals and pilgrimage', full:'Celebration and pilgrimage', paper:'Paper 2', subs:[
  {id:'christmas', sym:'2.1', name:'Christmas', pts:[
   ['C2.1a','The birth of Jesus in Matthew and Luke'],
   ['C2.1b','How Christmas is celebrated, including Advent and Epiphany'],
   ['C2.1c','Different views of its importance']]},
  {id:'easter', sym:'2.1', name:'Easter', pts:[
   ['C2.1d','The events of Easter, and Lent and Holy Week'],
   ['C2.1e','Different views of its importance'],
   ['C2.1f','Attitudes to festivals today']]},
  {id:'holy-land', sym:'2.2', name:'Pilgrimage: Bethlehem and Jerusalem', pts:[
   ['C2.2a','The nature, history and purpose of pilgrimage'],
   ['C2.2b','Bethlehem: the Church of the Nativity, Shepherds’ Field and Manger Square'],
   ['C2.2c','Jerusalem: the Via Dolorosa, Golgotha and the Church of the Holy Sepulchre']]},
  {id:'lourdes', sym:'2.2', name:'Pilgrimage: Lourdes', pts:[
   ['C2.2d','Lourdes: its story, activities and importance'],
   ['C2.2e','Attitudes to pilgrimage today']]}]},
 {n:7, key:'worship', name:'Worship and practice', full:'Worship and practice', paper:'Paper 2', subs:[
  {id:'churches', sym:'3.1', name:'Church buildings', pts:[
   ['C3.1a','Common and different designs, and how they reflect belief'],
   ['C3.1b','Inside a church: font, lectern, altar and cross'],
   ['C3.1c','How different communities use their churches']]},
  {id:'prayer', sym:'3.2', name:'Worship and prayer', pts:[
   ['C3.2a','Liturgical, non-liturgical, informal and individual worship'],
   ['C3.2b','The Lord’s Prayer, set prayers, informal prayer and private prayer']]},
  {id:'eucharist', sym:'3.2', name:'The Eucharist', pts:[
   ['C3.2c','How the Eucharist is celebrated'],
   ['C3.2d','Different beliefs about what it means']]},
  {id:'baptism', sym:'3.3', name:'Baptism and confirmation', pts:[
   ['C3.3a','Infant baptism and believer’s baptism'],
   ['C3.3b','Confirmation'],
   ['C3.3c','Different attitudes to baptism']]},
  {id:'weddings', sym:'3.3', name:'Weddings and funerals', pts:[
   ['C3.3d','The Christian marriage ceremony'],
   ['C3.3e','Christian funerals'],
   ['C3.3f','Different attitudes to these ceremonies']]}]}
];

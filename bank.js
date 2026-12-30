// The quote bank: everything in the pop-up window, the quote cards in the notes and the quote pages in Quick learn.
// "= id | kind | who | source | themes | topics", then "t the words" (bold = the part worth memorising), "n name" for an argument,
// "u how to use it", "r the other side" (optional).
// kind: q = exact words, a = an argument in our own words, t = a Church teaching in our own words, e = an example or fact to use as evidence.
// Bible wording is the World English Bible (public domain) with British spelling and "the LORD" for the name of God. Keep ids: saved stars use them.
const THEMES={god:'God and creation',human:'Human nature and sin',evil:'Evil and suffering',death:'Death and purpose',life:'Sanctity of life',love:'Relationships and family',peace:'War and peace',justice:'Crime and punishment',rights:'Rights and equality',faiths:'Other faiths',poor:'Rich and poor',jesus:'Jesus',church:'Bible and Church',worship:'Worship and festivals'};
const WHO={
 'Bible':{'Jesus':'His words in the four Gospels. Christians see these as the highest authority.','The Gospel writers':'Matthew, Mark, Luke and John: what they say about Jesus.','St Paul':'Letter writer and missionary, and your chosen Christian for Paper 2.','Old Testament':'The Jewish scriptures, which Christians share: Genesis, Exodus, the Psalms and the prophets.','Other New Testament writers':'Acts, Hebrews, James, Peter, John’s letters and Revelation.'},
 'Christian thinkers':{'St Augustine':'North African bishop, 354–430. Original sin, evil and the start of Just War thinking.','St Irenaeus':'Bishop of Lyon in the 2nd century. Suffering helps people to grow.','St Thomas Aquinas':'Italian friar, about 1225–74. The Five Ways and Just War.','John Calvin':'French Protestant reformer, 1509–64. Predestination.','Martin Luther':'German reformer, 1483–1546. Saved by faith, guided by scripture.','William Paley':'English clergyman, 1743–1805. The watchmaker argument.','C. S. Lewis':'Writer and Christian thinker, 1898–1963.','Dietrich Bonhoeffer':'German pastor killed by the Nazis in 1945.','Joseph Fletcher':'American priest, 1905–91, who later became an atheist. Situation ethics.','John Hick':'British philosopher, 1922–2012. Soul-making and pluralism.','Karl Rahner':'Catholic theologian, 1904–84. “Anonymous Christians”.','Modern Christian thinkers':'Arguments that several writers share.'},
 'Church leaders and teaching':{'Catholic Church':'The Catechism, Vatican II and the popes’ teaching.','Pope Francis':'Pope from 2013 to 2025.','Pope Leo XIV':'Pope since May 2025.','Church of England':'Its official statements and services.','Methodist Church':'A Protestant Church founded on the work of John Wesley.','Quakers':'The Religious Society of Friends: silent worship, no clergy, pacifist.','The Creeds':'Statements of belief from the early Church.'},
 'Christians in action':{'Martin Luther King':'Baptist minister who led the US civil rights movement. Killed in 1968.','Desmond Tutu':'Anglican archbishop who opposed apartheid in South Africa.','Mother Teresa':'Nun who cared for the dying in Kolkata.','Maximilian Kolbe':'Friar who died in another man’s place at Auschwitz.','Christian groups':'Organisations you can name as evidence.'},
 'Critics and non-religious views':{'David Hume':'Scottish philosopher, 1711–76.','Bertrand Russell':'British philosopher, 1872–1970.','Richard Dawkins':'Biologist and well-known atheist.','Stephen Hawking':'Physicist, 1942–2018.','Jean-Paul Sartre':'French atheist philosopher, 1905–80.','Peter Singer':'Australian philosopher. Judge by suffering, not by species.','Modern science':'What scientists have found out about the universe.','Charles Darwin':'Naturalist, 1809–82. Evolution by natural selection.','Clarence Darrow':'American lawyer who used determinism in court in 1924.','Humanists':'People who live by reason and kindness, without religion.'},
 'Laws and facts':{'United Nations':'The UN and its Declaration of Human Rights, 1948.','UK law':'The law in England and Wales, checked in December 2026.'}
};
const BANKTEXT=`
= gen1-1 | q | Old Testament | Genesis 1:1 | god | creation,belief,bible
t In the beginning, **God created the heavens and the earth**.
u Shows that the universe has a purpose, because someone chose to make it.
r Literal readers take Genesis as history. Many others say it answers **why**, and science answers **how**.
= gen1-27 | q | Old Testament | Genesis 1:27 | god,human,life,rights | creation,human-nature,sanctity,human-rights,equality,race
t **God created man in his own image**. In God’s image he created him; male and female he created them.
u The most useful quote on Paper 1. If everyone carries God’s image (**imago Dei**), everyone has dignity. Use it for life, rights, race, women, disability and punishment.
r Non-religious people reach the same respect for people without it, from reason and shared humanity.
= gen1-28 | q | Old Testament | Genesis 1:28 | god,love | creation,childless,sin
t **Be fruitful, multiply**, fill the earth, and subdue it. **Have dominion** over the fish of the sea, over the birds of the sky, and over every living thing that moves on the earth.
u “Have dominion” supports human rule over nature. “Be fruitful” supports having children.
r Pope Francis said that dominion means care, not a right to destroy.
= gen1-31 | q | Old Testament | Genesis 1:31 | god,evil | creation,suffering
t God saw everything that he had made, and, behold, **it was very good**.
u Creation has value in itself. It also means that evil did not come from God, which is where Augustine starts.
= gen2-15 | q | Old Testament | Genesis 2:15 | god | creation
t The LORD God took the man, and put him into the garden of Eden **to cultivate and keep it**.
u The best quote for **stewardship**: the earth is lent to people to look after.
= gen2-24 | q | Old Testament | Genesis 2:24 | love | marriage,relationships,weddings
t Therefore a man will leave his father and his mother, and will join with his wife, and **they will be one flesh**.
u Marriage is part of God’s plan from the start, and sex belongs inside it.
r Used against same-sex marriage. Others answer that the point is faithful love, not gender.
= gen9-6 | q | Old Testament | Genesis 9:6 | justice | capital,punishment
t **Whoever sheds man’s blood, his blood will be shed by man**, for God made man in his own image.
u Used by Christians who support the death penalty: murder attacks God’s image.
r Jesus taught mercy, and the same “image” argument says that no life may be taken.
= ex20-13 | q | Old Testament | Exodus 20:13 | life,peace,justice | sanctity,capital,war,crime
t **You shall not murder**.
u One of the Ten Commandments. Use it against euthanasia, abortion, war and the death penalty. Catholics number it the fifth and most other Christians the sixth.
r The word is **murder**, not every kind of killing. That leaves room for a just war.
= ex20-12 | q | Old Testament | Exodus 20:12 | love | family
t **Honour your father and your mother**.
u Shows that children have duties too, including caring for elderly parents.
= ex21-24 | q | Old Testament | Exodus 21:24 | justice | punishment,capital
t **Eye for eye, tooth for tooth**.
u Supports **retribution**. It also set a limit: no more than the harm that was done.
r Jesus replaced it: “whoever strikes you on your right cheek, turn to him the other also”.
= lev18 | q | Old Testament | Leviticus 18:22 | love | relationships
t You shall not **lie with a man as with a woman**. That is detestable.
u Quoted by Christians who believe same-sex relationships are wrong.
r Liberal Christians say this belongs to ancient laws that Christians no longer follow, such as the food rules.
= deut6 | q | Old Testament | Deuteronomy 6:4 | god | god
t The LORD is our God. **The LORD is one**.
u The basis of monotheism, shared with Judaism.
= ps24 | q | Old Testament | Psalms 24:1 | god | creation
t **The earth is the LORD’s**, with its fullness; the world, and those who dwell in it.
u We do not own the planet, so we may not ruin it.
= ps139 | q | Old Testament | Psalms 139:13 | life | sanctity
t For you formed my inmost being. **You knit me together in my mother’s womb**.
u God knows us before birth. The strongest Bible quote against abortion.
r It is poetry. It does not say when a foetus becomes a person.
= jer1 | q | Old Testament | Jeremiah 1:5 | life | sanctity
t **Before I formed you in the womb, I knew you**.
u Life is planned by God, so it is sacred from the start.
= ps19 | q | Old Testament | Psalms 19:1 | god | belief
t **The heavens declare the glory of God**. The expanse shows his handiwork.
u Supports the design argument: nature points to its maker.
= ps127 | q | Old Testament | Psalms 127:3 | love | family,childless
t Behold, **children are a heritage of the LORD**.
u Children are a gift, not a right or a product.
= ps34 | q | Old Testament | Psalms 34:14 | peace | peace
t Depart from evil, and do good. **Seek peace, and pursue it**.
u Peace is something you work for. This verse is in Pearson’s own mark schemes.
= job1 | q | Old Testament | Job 1:21 | evil,life | suffering,sanctity
t **The LORD gave, and the LORD has taken away**. Blessed be the LORD’s name.
u Job keeps his faith through terrible loss. It also says that only God should end a life.
r Job was never told why he suffered, so the story does not give a reason.
= is2 | q | Old Testament | Isaiah 2:4 | peace | peace,war
t They shall **beat their swords into ploughshares**, and their spears into pruning hooks.
u God’s hope for the world is an end to war.
r Joel 3:10 says the opposite: beat your ploughshares into swords.
= amos | q | Old Testament | Amos 5:24 | poor,rights | human-rights,poverty
t But let **justice roll on like rivers**, and righteousness like a mighty stream.
u God cares about fairness in society, not only private goodness. Martin Luther King used this verse.
= micah | q | Old Testament | Micah 6:8 | justice,rights | human-rights,punishment,purpose
t What does the LORD require of you, but **to act justly, to love mercy, and to walk humbly with your God**?
u Puts justice and mercy side by side. Good for a conclusion.
= lev19 | q | Old Testament | Leviticus 19:33 | rights | race
t If **a stranger lives as a foreigner with you** in your land, **you shall not do him wrong**.
u Direct support for welcoming immigrants.
= prov13 | q | Old Testament | Proverbs 13:24 | justice,love | punishment,family
t One who spares the rod hates his son, but **one who loves him is careful to discipline him**.
u Punishment can be loving if it changes someone for the better.
= ez33 | q | Old Testament | Ezekiel 33:11 | justice | capital,punishment
t I have **no pleasure in the death of the wicked**; but that the wicked turn from his way and live.
u God wants criminals to reform. A strong Old Testament reply to “eye for eye”.
= prov31 | q | Old Testament | Proverbs 31:8 | rights | human-rights,bullying,equality
t **Open your mouth for the mute**, in the cause of all who are left desolate.
u Christians should speak up for people with no voice.
= peacemakers | q | Jesus | Matthew 5:9 | peace,jesus | peace,war
t **Blessed are the peacemakers**, for they shall be called children of God.
u From the Sermon on the Mount. Examiners say this one comes up well in answers.
r Making peace may sometimes need force, say supporters of a just war.
= cheek | q | Jesus | Matthew 5:39 | peace,justice,jesus | war,peace,punishment,bullying
t Whoever strikes you on your right cheek, **turn to him the other also**.
u The heart of Christian pacifism.
r It may be about personal insults, not about how a government should protect people.
= enemies | q | Jesus | Matthew 5:44 | peace,jesus | peace,war,bullying
t **Love your enemies** … and **pray for those who mistreat you** and persecute you.
u Forgiveness goes further than fairness.
= mustforgive | q | Jesus | Matthew 6:15 | justice,peace,jesus | peace,punishment
t But **if you don’t forgive** men their trespasses, **neither will your Father forgive** your trespasses.
u Forgiving is a duty for Christians, not a choice.
= seventy | q | Jesus | Matthew 18:22 | justice,peace,jesus | peace,crime
t I don’t tell you until seven times, but, **until seventy times seven**.
u Peter asked how often to forgive. The answer means **without limit**.
= sword | q | Jesus | Matthew 26:52 | peace,jesus | war,capital,cross
t **All those who take the sword will die by the sword**.
u Jesus refused to be defended with violence, even at his arrest.
r Supporters of the death penalty read it as saying that killers should expect to be killed.
= firststone | q | Jesus | John 8:7 | justice,jesus | capital,punishment,sin
t **He who is without sin among you, let him throw the first stone** at her.
u Jesus stopped an execution. Nobody is good enough to end another person’s life.
= nocondemn | q | Jesus | John 8:11 | justice,love,jesus | capital,punishment,divorce
t Neither do I condemn you. Go your way. From now on, **sin no more**.
u Mercy and reform together: she is forgiven **and** told to change.
= neighbour | q | Jesus | Mark 12:31 | rights,love,poor,justice,jesus | race,faiths,poverty,bullying,equality,jesus
t **You shall love your neighbour as yourself**.
u Works in almost any question about how to treat people. Always say what love would mean **in this case**.
r Love can point both ways. In euthanasia it could mean ending pain or protecting life.
= golden | q | Jesus | Matthew 7:12 | rights,jesus | bullying,human-rights,race
t **Whatever you desire for men to do to you, you shall also do to them**.
u The Golden Rule. Most religions and Humanists teach something like it.
= judge | q | Jesus | Matthew 7:1 | justice,love,jesus | relationships,punishment
t **Don’t judge**, so that you won’t be judged.
u Used for tolerance and against condemning others.
= sheep | q | Jesus | Matthew 25:35–36 | poor,jesus | poverty,crime,purpose
t For **I was hungry, and you gave me food to eat** … I was a stranger, and you took me in … **I was in prison, and you came to me**.
u The Parable of the Sheep and the Goats. Helping people in need is helping Jesus, and God judges us on it.
= least | q | Jesus | Matthew 25:40 | poor,rights,jesus | poverty,human-rights,capital,equality
t Because you did it to **one of the least of these my brothers, you did it to me**.
u Pearson credits this for poverty, inclusion and even for opposing the death penalty.
= judgement | q | Jesus | Matthew 25:46 | death,jesus | afterlife
t These will go away into **eternal punishment**, but the righteous into **eternal life**.
u Clear teaching on judgement, heaven and hell.
r Some Christians ask how a loving God could punish for ever.
= goodnews | q | Jesus | Matthew 28:19 | faiths,church,worship,jesus | faiths,baptism,jesus
t **Go and make disciples of all nations, baptising them** in the name of the Father and of the Son and of the Holy Spirit.
u The **Great Commission**. Use it for mission, baptism and the Trinity.
r Many Christians now share their faith by how they live, not by pressing people to convert.
= fishers | q | Jesus | Mark 1:17 | jesus,death | jesus,purpose
t Come after me, and I will make you into **fishers for men**.
u Discipleship means leaving something behind and bringing others to God.
= cross | q | Jesus | Mark 8:34 | jesus,evil | jesus,suffering
t Whoever wants to come after me, let him **deny himself, and take up his cross, and follow me**.
u Discipleship is costly.
= serve | q | Jesus | Mark 10:45 | jesus,church | jesus,leaders,cross
t For the Son of Man also came **not to be served, but to serve**, and to give his life as a **ransom for many**.
u Two uses: leaders should serve, and Jesus died to set people free from sin.
= divorce | q | Jesus | Mark 10:9 | love,jesus | divorce,marriage,weddings
t **What therefore God has joined together, let no man separate**.
u Marriage is permanent, because God makes it.
= remarry | q | Jesus | Mark 10:11 | love,jesus | divorce
t **Whoever divorces his wife, and marries another, commits adultery** against her.
u The reason the Catholic Church does not allow remarriage after divorce.
r Matthew 19:9 adds “except for sexual immorality”, so many Protestants allow it.
= children | q | Jesus | Mark 10:14 | love,worship,jesus | family,baptism
t **Allow the little children to come to me**! Don’t forbid them, for God’s Kingdom belongs to such as these.
u Children matter to God. Also used to support infant baptism.
= needle | q | Jesus | Mark 10:25 | poor,jesus | poverty,sin
t **It is easier for a camel to go through a needle’s eye** than for a rich man to enter into God’s Kingdom.
u Wealth is a danger to faith.
r Zacchaeus and other wealthy people followed Jesus. The problem is how money is used.
= sellall | q | Jesus | Mark 10:21 | poor,jesus | poverty,jesus
t **Go, sell whatever you have, and give to the poor**, and you will have treasure in heaven.
u What Jesus told the rich young man. Discipleship and poverty in one quote.
= caesar | q | Jesus | Mark 12:17 | justice,rights,jesus | crime
t **Render to Caesar the things that are Caesar’s**, and to God the things that are God’s.
u Christians should obey the law and also God. What if the two clash?
= goodsam | q | Jesus | Luke 10:37 | rights,poor,jesus | race,faiths,poverty,bullying
t **Go and do likewise**.
u The end of the Good Samaritan. The hero was from a group that Jesus’ listeners despised.
= forgivethem | q | Jesus | Luke 23:34 | peace,justice,jesus | cross,peace,capital
t **Father, forgive them**, for they don’t know what they are doing.
u Jesus forgave his killers as he died.
= paradise | q | Jesus | Luke 23:43 | death,justice,jesus | cross,afterlife
t Assuredly I tell you, **today you will be with me in Paradise**.
u Said to a dying criminal, so it is never too late to repent. It also suggests life straight after death.
= supper | q | Jesus | Luke 22:19 | worship,jesus | eucharist,easter
t **This is my body** which is given for you. **Do this in memory of me**.
u Both sides of the Eucharist debate are here. “This **is** my body” or “in **memory** of me”?
= room | q | Jesus | Matthew 6:6 | worship,jesus | prayer
t When you pray, **enter into your inner room**, and having shut your door, **pray to your Father who is in secret**.
u The key quote for private prayer.
r See Matthew 18:20 for the case for praying together.
= twoorthree | q | Jesus | Matthew 18:20 | worship,church,jesus | prayer,churches
t For **where two or three are gathered together in my name, there I am** in the middle of them.
u The key quote for worshipping together. It also means that you do not need a special building.
= lordsprayer | q | Jesus | Matthew 6:9–13 | worship,jesus | prayer
t **Our Father in heaven, may your name be kept holy**. Let your Kingdom come. Let your will be done on earth as it is in heaven. **Give us today our daily bread**. Forgive us our debts, **as we also forgive our debtors**.
u Each line teaches something: God is a loving Father, trust him for each day, and forgive others.
= way | q | Jesus | John 14:6 | faiths,jesus,death | faiths,purpose,afterlife
t **I am the way, the truth, and the life. No one comes to the Father, except through me**.
u The basis of **exclusivism**.
r Inclusivists say that Jesus can save people who never knew his name.
= resurrection | q | Jesus | John 11:25 | death,jesus | afterlife,weddings
t **I am the resurrection and the life**. He who believes in me will still live, even if he dies.
u Read at many Christian funerals.
= mansions | q | Jesus | John 14:2 | death,faiths,jesus | afterlife
t **In my Father’s house are many homes** … I am going to prepare a place for you.
u A comforting picture of heaven. Some use “many homes” to support other faiths.
= loveoneanother | q | Jesus | John 13:34 | rights,love,jesus | jesus,race,bullying
t Just as I have loved you, **you also love one another**.
u Jesus made his own life the standard for love.
= friends | q | Jesus | John 15:13 | peace,evil,jesus | war,cross
t **Greater love has no one than this, that someone lay down his life for his friends**.
u For self-sacrifice: Jesus, Kolbe or a soldier.
= bornblind | q | Jesus | John 9:3 | evil,rights,jesus | suffering,equality
t **This man didn’t sin, nor did his parents**; but, that the works of God might be revealed in him.
u Disability and illness are not punishments.
= finished | q | Jesus | John 19:30 | jesus | cross
t **It is finished**.
u Jesus saw his death as completing his work, not as a defeat.
= forsaken | q | Jesus | Mark 15:34 | evil,jesus | cross,suffering
t **My God, my God, why have you forsaken me?**
u Jesus suffered as people do, so God understands pain.
= water | q | Jesus | John 3:5 | worship,jesus | baptism
t Unless one is **born of water and spirit**, he can’t enter into God’s Kingdom.
u Used to show that baptism is needed for salvation.
r Quakers and the Salvation Army do not baptise with water. The change inside is what counts.
= peter | q | Jesus | Matthew 16:18 | church,jesus | leaders
t You are Peter, and **on this rock I will build my assembly**.
u Catholics see Peter as the first Pope. “Assembly” is translated “church” in most Bibles.
r Many Protestants think that the “rock” is Peter’s faith, not Peter.
= notpeace | q | Jesus | Matthew 10:34 | peace,jesus | war
t **I didn’t come to send peace, but a sword**.
u Used by some to say that conflict is sometimes unavoidable.
r Most Christians read the “sword” as a picture of families divided over faith.
= john1 | q | The Gospel writers | John 1:14 | jesus | jesus,christmas
t **The Word became flesh, and lived among us**.
u The clearest verse on the **incarnation**: God became human.
= john3 | q | The Gospel writers | John 3:16 | death,god,jesus | purpose,cross,afterlife
t **For God so loved the world, that he gave his one and only Son**, that whoever believes in him should not perish, but have eternal life.
u Love, the death of Jesus, faith and eternal life in one sentence.
= beloved | q | The Gospel writers | Mark 1:11 | jesus | jesus
t **You are my beloved Son**, in whom I am well pleased.
u God’s voice at the baptism. With the Spirit as a dove, it shows all three persons of the Trinity.
= centurion | q | The Gospel writers | Mark 15:39 | jesus | cross
t **Truly this man was the Son of God**!
u A Roman soldier recognises Jesus at his death.
= risen | q | The Gospel writers | Mark 16:6 | jesus,worship | cross,easter
t **He has risen. He is not here**. Behold, the place where they laid him!
u The empty tomb.
= saviour | q | The Gospel writers | Luke 2:11 | jesus,worship | christmas
t For **there is born to you today, in David’s city, a Saviour**, who is Christ the Lord.
u The angel’s message to the shepherds. Links Christmas to salvation.
= manger | q | The Gospel writers | Luke 2:7 | poor,worship,jesus | christmas,holy-land
t She … laid him in a feeding trough, because **there was no room for them in the inn**.
u God chose to be born poor, so Christians should care about the poor.
= emmanuel | q | The Gospel writers | Matthew 1:23 | jesus,worship | christmas,jesus
t They shall call his name Immanuel; which is, being interpreted, ‘**God with us**.’
u What Christmas means in three words.
= allsinned | q | St Paul | Romans 3:23 | human | sin,punishment
t For **all have sinned, and fall short of the glory of God**.
u Sin is universal. Pearson has asked whether humans will always sin.
= oneman | q | St Paul | Romans 5:12 | human,evil | sin,suffering
t Therefore as **sin entered into the world through one man**, and death through sin; so death passed to all men, because all sinned.
u The basis of **original sin**: Adam’s choice affected everyone.
r Not all Christians accept it. Some say that we are each responsible only for our own sins.
= wages | q | St Paul | Romans 6:23 | human,death | sin,afterlife,purpose
t For **the wages of sin is death, but the free gift of God is eternal life** in Christ Jesus our Lord.
u Sin earns death. Eternal life cannot be earned, only given.
= idontdo | q | St Paul | Romans 7:19 | human | sin,free-will
t For **the good which I desire, I don’t do**; but the evil which I don’t desire, that I practise.
u Even St Paul could not always control himself. Good for “Can sin be overcome?”
= predestined | q | St Paul | Romans 8:29–30 | human | free-will
t For **whom he foreknew, he also predestined** … Whom he predestined, those he also called.
u The main Bible support for predestination.
r “Foreknew” may mean only that God knew what people would freely choose.
= allsaved | q | St Paul | 1 Timothy 2:4 | human,faiths | free-will,faiths
t … who **desires all people to be saved** and come to full knowledge of the truth.
u The best reply to Calvin: God does not choose some and reject others.
= perseverance | q | St Paul | Romans 5:3 | evil | suffering
t **Suffering produces perseverance**.
u Suffering can build character. Links to Irenaeus.
r Some suffering destroys people instead.
= alltogether | q | St Paul | Romans 8:28 | evil | suffering
t **All things work together for good for those who love God**.
u Trust that God can bring good out of evil.
= separate | q | St Paul | Romans 8:38–39 | evil,death | suffering,paul
t **Neither death, nor life** … nor any other created thing will be able to **separate us from God’s love**.
u A comfort in suffering and at funerals.
= grace | q | St Paul | Ephesians 2:8–9 | death | purpose,paul
t For **by grace you have been saved through faith** … **not of works**, that no one would boast.
u Salvation is a gift. The key quote for Protestants, and Pearson’s mark scheme uses it.
r James 2:17 says that faith without works is dead.
= temple | q | St Paul | 1 Corinthians 6:19 | life,love | sanctity,relationships
t Don’t you know that **your body is a temple of the Holy Spirit** who is in you?
u Bodies are holy, so sex, health and life all matter to God.
= burn | q | St Paul | 1 Corinthians 7:9 | love | marriage,childless
t For **it’s better to marry than to burn**.
u Marriage is the right place for sexual feelings. It is also in Pearson’s mark schemes.
= celibate | q | St Paul | 1 Corinthians 7:8 | love | childless,paul
t But I say to the unmarried and to widows, **it is good for them if they remain even as I am**.
u Paul was single and thought it left him free to serve God.
r In the next verse he says that those who cannot should marry.
= hislove | q | St Paul | Ephesians 5:25 | love | marriage,weddings
t **Husbands, love your wives, even as Christ also loved** the assembly, and gave himself up for it.
u Marriage is a picture of Christ’s love for the Church. Often read at weddings.
= subject | q | St Paul | Ephesians 5:22 | love,rights | marriage,family,equality
t **Wives, be subject to your own husbands**, as to the Lord.
u Used for traditional roles.
r The verse before tells husbands and wives to be subject **to each other**.
= loveis | q | St Paul | 1 Corinthians 13:4 | love | weddings,relationships
t **Love is patient and is kind**.
u The most popular wedding reading.
= allone | q | St Paul | Galatians 3:28 | rights | race,equality,paul
t There is **neither Jew nor Greek** … neither slave nor free man … **neither male nor female; for you are all one in Christ Jesus**.
u One quote for race, class and gender. Works for women leaders and against racism.
r Some say that it is about being equally **saved**, not about having the same roles.
= quiet | q | St Paul | 1 Timothy 2:12 | rights,church | equality,leaders,paul
t But **I don’t permit a woman to teach, nor to exercise authority over a man**, but to be in quietness.
u Used against women priests.
r Others say it dealt with one problem in one ancient church. Many scholars also doubt that Paul wrote it.
= overcome | q | St Paul | Romans 12:21 | peace,justice | peace,bullying,capital
t Don’t be overcome by evil, but **overcome evil with good**.
u For non-violence, bullying and reform.
= vengeance | q | St Paul | Romans 12:19 | justice | punishment,capital
t **Don’t seek revenge** yourselves, beloved … “**Vengeance belongs to me**; I will repay, says the Lord.”
u Justice is not revenge. Leave final judgement to God.
= authorities | q | St Paul | Romans 13:1 | justice | crime
t Let every soul be **in subjection to the higher authorities**, for there is no authority except from God.
u Christians should obey the law.
r Acts 5:29: “We must obey God rather than men.”
= avenger | q | St Paul | Romans 13:4 | justice | capital,punishment
t For **he doesn’t bear the sword in vain**; for he is a servant of God, an avenger for wrath to him who does evil.
u Paul is talking about rulers. Used to say that the state may punish, even with death.
= restore | q | St Paul | Galatians 6:1 | justice | punishment,crime
t Even if a man is caught in some fault, you who are spiritual must **restore such a one in a spirit of gentleness**.
u The Bible passage the specification names for punishment. Its aim is **reform**.
= sows | q | St Paul | Galatians 6:7 | justice | punishment
t **Whatever a man sows, that he will also reap**.
u Actions have consequences. Supports retribution, from the chapter that also teaches gentleness.
= burdens | q | St Paul | Galatians 6:2 | poor,love | punishment,family
t **Bear one another’s burdens**, and so fulfil the law of Christ.
u Christians should support people who are struggling.
= moneyroot | q | St Paul | 1 Timothy 6:10 | poor,human | sin,poverty
t For **the love of money is a root of all kinds of evil**.
u Says the **love** of money is the problem, not money. Quote it accurately.
= cheerful | q | St Paul | 2 Corinthians 9:7 | poor | poverty
t **God loves a cheerful giver**.
u Giving should be a free choice, not forced.
= vain | q | St Paul | 1 Corinthians 15:14 | jesus,death | cross,easter,afterlife,paul
t **If Christ has not been raised, then our preaching is in vain**, and your faith also is in vain.
u The best quote on why the resurrection matters.
= raised | q | St Paul | 1 Corinthians 15:42 | death | afterlife
t The body is **sown perishable; it is raised imperishable**.
u Resurrection of the body, in a new form.
= onebody | q | St Paul | 1 Corinthians 12:27 | church,rights | leaders,equality,paul
t Now **you are the body of Christ, and members individually**.
u Every member matters and has a job, not only the clergy.
= buried | q | St Paul | Romans 6:4 | worship | baptism,paul
t We were **buried therefore with him through baptism** into death, that … we also might walk in **newness of life**.
u Explains going under the water and coming up again.
= nocease | q | St Paul | 1 Thessalonians 5:17 | worship | prayer
t **Pray without ceasing**.
u Prayer is part of all of life, not only church.
= scripture | q | St Paul | 2 Timothy 3:16 | church | bible
t **Every Scripture is God-breathed** and profitable for teaching.
u The Bible’s authority comes from God.
r “God-breathed” need not mean word-for-word dictation.
= mediator | q | St Paul | 1 Timothy 2:5 | church,faiths | leaders,faiths
t For there is one God, and **one mediator between God and men, the man Christ Jesus**.
u Used to argue that Christians do not need priests.
= clearlyseen | q | St Paul | Romans 1:20 | god | belief
t For the invisible things of him since the creation of the world are clearly seen, being **perceived through the things that are made**, even his everlasting power and divinity.
u Bible support for the design argument.
= bloodnation | q | Other New Testament writers | Acts 17:26 | rights | race
t He **made from one blood every nation of men**.
u All races are one family.
= nofavour | q | Other New Testament writers | Acts 10:34 | rights | race,equality
t Truly I perceive that **God doesn’t show favouritism**.
u Peter realises that God’s message is for all people.
= obeygod | q | Other New Testament writers | Acts 5:29 | justice,rights | crime,human-rights
t **We must obey God rather than men**.
u For breaking an unjust law.
= givebetter | q | Other New Testament writers | Acts 20:35 | poor | poverty
t **It is more blessed to give than to receive**.
u Words of Jesus, quoted by Paul in Acts. In Pearson’s mark scheme for charity.
= deadfaith | q | Other New Testament writers | James 2:17 | death,poor | purpose,poverty
t Even so **faith, if it has no works, is dead** in itself.
u Belief must show in actions. Pair it with Ephesians 2:8–9.
= godislove | q | Other New Testament writers | 1 John 4:8 | god,love | god,relationships
t He who doesn’t love doesn’t know God, for **God is love**.
u God’s nature in three words. Also used to support all loving relationships.
= liar | q | Other New Testament writers | 1 John 4:20 | rights | race,bullying
t If a man says, “**I love God,” and hates his brother, he is a liar**.
u Hatred and Christian faith do not fit together.
= inneed | q | Other New Testament writers | 1 John 3:17 | poor | poverty
t But whoever has the world’s goods and **sees his brother in need, then closes his heart** of compassion against him, how does God’s love remain in him?
u Ignoring poverty is a failure of faith.
= confess | q | Other New Testament writers | 1 John 1:9 | human,justice | sin
t **If we confess our sins, he is faithful** and righteous to forgive us the sins.
u How sin can be dealt with: admit it and God forgives.
= tempted | q | Other New Testament writers | Hebrews 4:15 | jesus | jesus
t … one who has been in all points **tempted like we are, yet without sin**.
u Jesus was fully human, so he understands people.
= dieonce | q | Other New Testament writers | Hebrews 9:27 | death | afterlife
t It is appointed for men **to die once, and after this, judgement**.
u The **linear** view of life, and a Christian reason to reject rebirth.
= bedundefiled | q | Other New Testament writers | Hebrews 13:4 | love | marriage,relationships
t **Let marriage be held in honour among all**, and let the bed be undefiled.
u Against adultery and sex outside marriage.
= everytear | q | Other New Testament writers | Revelation 21:4 | death,evil | afterlife,suffering
t **He will wipe away every tear** from their eyes. **Death will be no more**.
u Heaven ends suffering and puts it right.
= everynation | q | Other New Testament writers | Revelation 7:9 | rights | race
t A great multitude … **out of every nation and of all tribes, peoples, and languages**.
u Heaven is multi-ethnic. Pearson’s mark scheme uses this for inclusion.
= priesthood | q | Other New Testament writers | 1 Peter 2:9 | church | leaders
t But you are a chosen race, **a royal priesthood**.
u All believers are priests, so lay people can lead.
= apostlescreed | q | The Creeds | Apostles’ Creed | god,jesus,death | god,cross,afterlife
t I believe in God, the **Father almighty, creator of heaven and earth**.
u Said in many services. It sums up belief in God, Jesus, the Spirit and life after death.
= restless | q | St Augustine | Confessions, Book 1 | death,god | purpose,belief
t Thou madest us for Thyself, and **our heart is restless, until it repose in Thee**.
u People look for meaning because God made them to need him.
r Feeling restless may just be human. It does not prove that God is there.
= a-augustine | a | St Augustine | Theodicy | evil,human | suffering,sin
n Evil is a lack of good
t God made everything good. Evil is not a thing that God made. It is what is **missing** when good goes wrong, as darkness is a lack of light. It came in when angels and people misused their **free will**, and nature was damaged too.
u Explains why a good God is not to blame. Name him in any essay on suffering.
r If creation was perfect, how could it go wrong? And why should children suffer for Adam’s choice?
= a-justwar1 | a | St Augustine | Just War | peace | war
n War can be a duty of love
t War is always sad, but love for the innocent can mean using force to stop someone harming them. The aim must be **peace**, never revenge or conquest.
u Shows that Just War thinking began with Christian love, not with power.
= a-irenaeus | a | St Irenaeus | Theodicy | evil | suffering
n Suffering helps us to grow
t People were made in God’s **image** but must grow into his **likeness**. Facing hardship freely is how they become patient, brave and loving.
u Pearson’s examiners name Irenaeus and Augustine as marks of a strong answer.
r Some suffering is far more than anyone needs to learn from, and babies cannot learn from it at all.
= a-hick | a | John Hick | Theodicy | evil | suffering
n The world is for soul-making
t A world with no pain would have no courage or kindness in it either. So the world is a place for **making souls**, not for comfort. God stays hidden enough for our choices to be free.
u A modern version of Irenaeus.
r Did the Holocaust make better souls? Many say that nothing could justify that much.
= a-pluralism | a | John Hick | Pluralism | faiths | faiths
n Many paths, one reality
t All the great religions are different human responses to the **same** ultimate reality, like people describing one mountain from different sides.
u Use for pluralism.
r Religions make claims that cannot all be true, such as whether Jesus is God.
= a-rahner | a | Karl Rahner | Inclusivism | faiths | faiths
n Anonymous Christians
t Someone who has never known Christ but lives with love and honesty is already answering God’s grace. They are saved by Christ **without knowing it**.
u Use for inclusivism.
r People of other faiths may not want to be called hidden Christians.
= a-firstcause | a | St Thomas Aquinas | Five Ways | god | belief
n The first cause
t Everything that begins has a cause. The chain of causes cannot go back for ever. So there must be a **first cause that was not caused**, and that is what we call God.
u The causation (cosmological) argument.
r Russell and Hume ask why the universe needs a cause if God does not. And why must it be the **Christian** God?
= a-contingency | a | St Thomas Aquinas | Five Ways | god | belief
n Why is there anything at all?
t Everything in the world might not have existed. If that were true of everything, there would be nothing now. So something must exist that **cannot not exist**: God.
u The argument from the existence of the world. The specification lists it separately from causation.
r Russell said that the universe is “just there”.
= a-aquinaswar | a | St Thomas Aquinas | Just War | peace | war
n Three tests for a just war
t A war is just only if it has the right **authority** (a ruler or government), a just **cause**, and the right **intention** (to bring peace).
u Learn all three. Later thinkers added last resort, proportion and a good chance of success.
= calvin | q | John Calvin | Institutes, Book 3 | human | free-will
t By predestination we mean **the eternal decree of God**.
u Calvin taught that God has chosen some for eternal life and others for “eternal damnation”.
r If the choice is already made, why live a good life? Pearson has set exactly that question.
= a-luther | a | Martin Luther | Reformation | church,death | purpose,bible,leaders
n Faith alone, scripture alone
t People are put right with God by **faith**, not by good deeds or payments. The **Bible** has more authority than popes, so everyone should be able to read it.
u For faith versus works, for the Bible and for the role of priests.
= paley | q | William Paley | Natural Theology, 1802 | god | belief
t The **watch must have had a maker**.
u The best few words to learn from Paley. Add the argument below.
= a-paley | a | William Paley | Natural Theology, 1802 | god | belief
n The watchmaker
t If you found a **watch** on a heath, you would know from its working parts that someone designed it. Nature is far more complex than a watch: think of the eye. So nature must have a **designer** too: God.
u The design (teleological) argument. Always finish the comparison: **watch to maker, world to God**.
r Darwin explained complex living things without a designer. Hume said that the world is not much like a machine.
= a-finetune | a | Modern Christian thinkers | Modern design argument | god | belief,creation
n The Goldilocks argument
t Earth is just the right distance from the Sun, and gravity is just the right strength, for life. That is so unlikely that it looks **planned**.
u A design argument that accepts modern science. Pearson’s mark scheme mentions it.
r With so many planets, one was likely to suit life by chance.
= lewis | q | C. S. Lewis | The Problem of Pain, 1940 | evil | suffering
t Pain is God’s “**megaphone to rouse a deaf world**”.
u Suffering makes people turn to God. Put only the words inside the marks in quotation marks.
r It drives others away from God.
= cheapgrace | q | Dietrich Bonhoeffer | The Cost of Discipleship | jesus,death | jesus,purpose
t **Cheap grace is grace without discipleship, grace without the cross**.
u Being saved should change how you live.
= comeanddie | q | Dietrich Bonhoeffer | The Cost of Discipleship | jesus | jesus
t **When Christ calls a man, he bids him come and die**.
u Discipleship can cost everything. It did for him.
= a-bonhoeffer | e | Dietrich Bonhoeffer | Germany, 1945 | peace | war
n A pacifist in the resistance
t He believed in peace, but had links with the group that plotted to kill Hitler, and was executed in April 1945. He is often used as an example of someone who thought that doing **nothing** would be the greater evil.
u The best example of a Christian torn between pacifism and stopping evil. Historians disagree about how much he had to do with the plot, so write “had links with”.
= a-situation | a | Joseph Fletcher | Situation Ethics, 1966 | life,love | sanctity,relationships,childless
n Do the most loving thing
t No rule is right in every case. Ask what **love** (agape) requires for the people in **this** situation.
u Examiners praise it in euthanasia answers. It lets a Christian argue **for** choice.
r People disagree about what is loving, and rules protect the weak.
= t-conception | q | Catholic Church | Catechism 2270 | life | sanctity
t Human life must be **respected and protected absolutely from the moment of conception**.
u The Catholic position on abortion in one line.
= t-sacred | q | Catholic Church | Catechism 2258 | life | sanctity
t **Human life is sacred**.
u Four words that define the sanctity of life.
= stewards | q | Catholic Church | Catechism 2280 | life | sanctity
t We are **stewards, not owners, of the life God has entrusted to us**.
u Life belongs to God, so it is not ours to end. Use it for euthanasia.
r Humanists say that your life **is** your own.
= t-doubleeffect | t | Catholic Church | Catechism 2278–79 | life | sanctity
n Refusing treatment is different
t Euthanasia is wrong, but it is right to give pain relief, even if it may shorten life without that being the aim. It can also be right to **stop** extreme treatment that does no good.
u Shows that Catholics are not saying “keep everyone alive at any cost”.
= t-contraception | t | Catholic Church | Humanae Vitae, 1968 | love | childless
n No artificial contraception
t Every act of sex should be open to new life, so artificial contraception is wrong. **Natural family planning** is allowed.
u Contrast with the Church of England, which has accepted contraception in marriage since 1930.
r Many Catholics use it anyway and say that planning a family is responsible.
= t-marriagesac | q | Catholic Church | Gaudium et Spes 50 | love | marriage,family
t Marriage and conjugal love are by their nature **ordained toward the begetting and educating of children**.
u Having children is a main purpose of marriage.
r Couples who cannot have children are still truly married.
= t-gay | t | Catholic Church | Catechism 2357–59 | love | relationships
n Respect, but not approval
t Being gay is not a sin and gay people must be treated with **respect and compassion**, without unfair discrimination. But sexual acts between people of the same sex are wrong, so they are called to celibacy.
u Always give both halves.
= t-annul | t | Catholic Church | Church law | love | divorce
n Annulment, not divorce
t A valid marriage lasts until death. The Church may declare that a marriage was **never valid**, for example because someone was forced. After an **annulment**, both can marry in church.
u Do not call it “Catholic divorce”.
= inadmissible | q | Catholic Church | Catechism 2267, changed in 2018 | justice,life | capital
t The death penalty is **inadmissible because it is an attack on the inviolability and dignity of the person**.
u The Catholic Church once allowed the death penalty in rare cases. Pope Francis ended that.
= truholy | q | Catholic Church | Nostra Aetate, 1965 | faiths | faiths
t The Catholic Church **rejects nothing that is true and holy in these religions**.
u For respect between faiths. From Vatican II.
r The same document says that the Church must still proclaim Christ.
= discrimination | q | Catholic Church | Nostra Aetate, 1965 | rights,faiths | race,faiths
t The Church **reproves, as foreign to the mind of Christ, any discrimination** against men.
u Against racism. “Reproves” means condemns.
= t-peace | t | Catholic Church | Gaudium et Spes 78 | peace | peace
n Peace is more than no war
t Peace is not just the absence of fighting. It is built on **justice** and love, and has to be made again each day.
u A strong opening idea for any essay on peace.
= t-realpresence | t | Catholic Church | Teaching on the Mass | worship | eucharist
n Transubstantiation
t At the consecration the bread and wine **really become** the body and blood of Christ, though they still look and taste the same.
u Contrast with Protestants who see the bread and wine as **symbols**.
= t-priests | t | Catholic Church | Teaching on ordination | church,rights | leaders,equality,childless
n Only men are ordained
t Jesus chose twelve men as apostles, and the priest stands in the place of Christ. So only men can be priests, and most are **celibate**.
u Contrast with the Church of England.
= francis-earth | q | Pope Francis | Laudato Si’ 67, 2015 | god | creation
t **We are not God**.
u The earth was here before us and was given to us, so “dominion” is not permission to destroy.
= francis-tyrant | q | Pope Francis | Laudato Si’ 68, 2015 | god | creation
t The Bible has **no place for a tyrannical anthropocentrism** unconcerned for other creatures.
u **Anthropocentrism** means putting humans at the centre. The best quote on animals.
= t-francis-war | t | Pope Francis | Fratelli Tutti 258, 2020 | peace | war
n Can any war be just today?
t Modern weapons do so much harm that it is now very hard to speak of a “just war”.
u Shows that Christian teaching can develop.
= leo | q | Pope Leo XIV | Speaking at Lourdes, September 2026 | life,justice | sanctity,crime,lourdes
t **What is legal is not necessarily moral**.
u He was criticising laws that allow assisted dying. It also works for **sin and crime**.
= ce-abortion | q | Church of England | Briefing paper, 2005 | life | sanctity
t The Church of England combines **strong opposition to abortion** with a recognition that there can be …
u The sentence goes on to accept **strictly limited conditions** where it may be better than any alternative.
= vows | q | Church of England | Marriage Service | love,worship | marriage,weddings,divorce
t **For better, for worse**, for richer, for poorer, **in sickness and in health**, to love and to cherish, **till death us do part**.
u Each phrase makes a promise: loyalty, care and permanence.
= t-cedivorce | t | Church of England | Policy since 2002 | love | divorce
n A new start is possible
t Marriage should be for life, but some marriages do fail. A divorced person **may** marry again in church if the priest agrees.
u Contrast with the Catholic Church.
= t-cewomen | e | Church of England | 1994, 2015 and 2026 | rights,church | equality,leaders
n Women leaders
t Women have been priests since **1994** and bishops since **2015**. In 2026 **Sarah Mullally** became the first woman Archbishop of Canterbury.
u Three dates that show change.
= t-cegay | t | Church of England | Synod, 2023 and 2026 | love | relationships,marriage
n Prayers, but not weddings
t Since 2023 priests may use **prayers of blessing** for same-sex couples in ordinary services. They may not marry them, and in 2026 the Church did not agree to special separate services.
u Shows a Church that is divided.
= t-methodist | t | Methodist Church | Conference, 2021 | love | relationships,marriage
n Same-sex weddings allowed
t The British Methodist Church voted in 2021 to allow **same-sex marriages** in its churches.
u The clearest contrast with Catholic teaching.
= t-quaker | t | Quakers | Quaker practice | peace,worship,church | peace,leaders,prayer,baptism
n No priests, no wars, no sacraments
t There is “that of God” in everyone. So Quakers sit in **silence**, have no clergy, do not baptise and **refuse to fight**.
u Examiners say Quakers are a very good contrast in questions on leaders and worship.
= injustice | q | Martin Luther King | Letter from Birmingham Jail, 1963 | rights,justice | human-rights,race
t **Injustice anywhere is a threat to justice everywhere**.
u Why Christians should care about other people’s rights.
= unjust | q | Martin Luther King | Letter from Birmingham Jail, 1963 | justice,rights | crime
t “**An unjust law is no law at all**.”
u King was quoting St Augustine. For the difference between sin and crime.
r If everyone decided which laws to obey, there would be disorder. King accepted being sent to jail.
= darkness | q | Martin Luther King | Strength to Love, 1963 | peace,rights | peace,war,bullying
t **Darkness cannot drive out darkness; only light can do that**.
u For non-violence and forgiveness.
= dream | q | Martin Luther King | Washington, 1963 | rights | race
t … **not be judged by the colour of their skin but by the content of their character**.
u The most famous line against racism.
= nofuture | q | Desmond Tutu | No Future Without Forgiveness, 1999 | peace,justice | peace
t **Without forgiveness, without reconciliation, we have no future**.
u He led South Africa’s Truth and Reconciliation Commission.
r Some victims said that telling the truth was not enough without punishment.
= teresa | q | Mother Teresa | Nobel lecture, 1979 | life,peace | sanctity
t I feel **the greatest destroyer of peace today is abortion**.
u Links the sanctity of life to peace.
= a-teresa | e | Mother Teresa | Kolkata, from 1950 | poor | poverty,sanctity
n Homes for the dying
t She founded the **Missionaries of Charity**, who care for the poorest and for dying people.
u A Christian way to answer suffering without euthanasia: **care**.
r Critics said that the medical care was poor.
= a-kolbe | e | Maximilian Kolbe | Auschwitz, 1941 | evil,peace | suffering,cross
n He died for a stranger
t When a prisoner with a family was chosen to starve, Kolbe offered to **take his place**.
u Self-sacrifice, like Jesus. Good can appear in the worst places.
= e-pax | e | Christian groups | Pax Christi, founded 1945 | peace | peace,war
n Pax Christi
t A Catholic peace movement that began with French and German Christians making peace after the war. It **prays, studies and campaigns** against weapons.
u The Christian peace group for 3.2. Examiners praised answers that used it.
= e-street | e | Christian groups | Street Pastors, founded 2003 | justice | crime
n Street Pastors
t Church volunteers, begun in **Brixton** by Les Isaac, who walk city streets at night. They listen, calm trouble and hand out water and flip-flops.
u Named in the specification. They help to **prevent** crime.
= e-prison | e | Christian groups | Prison Fellowship | justice | crime,punishment
n Prison Fellowship
t Christians who visit and pray with prisoners. Its **Sycamore Tree** course has offenders meet a victim of crime and face what they did.
u Named in the specification. **Reform** and **reparation** in practice.
= e-christianaid | e | Christian groups | Christian Aid and CAFOD | poor | poverty
n Christian Aid and CAFOD
t Church charities that send emergency help, pay for long-term projects and **campaign** on debt, trade and climate.
u Shows charity **and** justice, so it works for both sides of an essay.
= e-foodbank | e | Christian groups | Trussell food banks | poor,love | poverty,family
n Food banks
t Trussell, started by Christians, supports a large network of food banks, many run in churches.
u Practical generosity close to home.
r It argues itself that food banks should not be needed.
= e-interfaith | e | Christian groups | Council of Christians and Jews, 1942 | faiths | faiths
n Working across faiths
t The **Council of Christians and Jews** fights prejudice. Between Churches, **Taizé** in France and **Corrymeela** in Northern Ireland bring divided Christians together.
u “Interfaith” is between religions. “Ecumenical” is between Christian Churches.
= epicurus | q | David Hume | Dialogues, 1779 | evil | suffering,belief
t **Is he willing to prevent evil, but not able? then is he impotent**. Is he able, but not willing? then is he malevolent.
u The problem of evil at its clearest. Hume says the questions come from Epicurus.
r Free will: God may be able to stop evil but have a good reason not to.
= a-hume | a | David Hume | Dialogues, 1779 | god | belief
n Is the world like a machine?
t We know that watches have makers because we have seen it happen. Nobody has seen a world being made. And a flawed world might point to a **flawed** designer, or to several.
u The standard reply to design.
= justthere | q | Bertrand Russell | BBC debate, 1948 | god | belief,creation
t **The universe is just there, and that’s all**.
u Reply to “everything needs a cause”: perhaps the universe does not.
r Copleston, a priest, said that refusing to ask the question is not an answer.
= dna | q | Richard Dawkins | River Out of Eden, 1995 | human,evil,death | human-nature,free-will,purpose
t DNA neither cares nor knows. DNA just is. **And we dance to its music**.
u For determinism, physicalism and life without a higher purpose.
r Dawkins also says that people can rebel against their genes.
= indifference | q | Richard Dawkins | River Out of Eden, 1995 | evil,god | suffering,purpose
t … **nothing but blind, pitiless indifference**.
u How he describes the universe. Suffering has no reason, so there is nothing to explain.
= hawking | q | Stephen Hawking | The Guardian, 2011 | death,human | afterlife,human-nature
t There is no heaven or afterlife for broken down computers; that is **a fairy story for people afraid of the dark**.
u He compared the brain to a computer that stops working. Physicalism and no afterlife.
= condemnedfree | q | Jean-Paul Sartre | Existentialism Is a Humanism, 1946 | human | free-will
t **Man is condemned to be free**.
u We cannot escape choosing, so we are fully responsible.
= makeshimself | q | Jean-Paul Sartre | Existentialism Is a Humanism, 1946 | death,human | purpose
t **Man is nothing else but that which he makes of himself**.
u No God gives us a purpose. We create it by what we do.
= a-singer | a | Peter Singer | Animals and ethics | god,life | creation,sanctity
n Ask who can suffer
t Animals feel pain, so ignoring it is **speciesism**, a prejudice like racism. What matters is the **quality** of a life, not that it is human.
u For animal rights, and against the sanctity of life.
r Christians reply that humans are different, because they are in God’s image.
= a-darwin | a | Charles Darwin | On the Origin of Species, 1859 | god,human | creation,belief,human-nature
n Natural selection
t Living things that suit their surroundings survive and pass this on. Over millions of years complex life, including humans, developed **without a plan**.
u The main scientific reply to Paley.
r Many Christians accept evolution as the way God creates.
= a-bigbang | a | Modern science | Cosmology | god | creation,belief
n The Big Bang
t The universe began about **13.8 billion years** ago and is still expanding. **Red shift** is evidence for this.
u A scientific explanation that does not mention God.
r It explains how, not why. The idea was first proposed by a Catholic priest, **Georges Lemaître**.
= a-darrow | a | Clarence Darrow | Leopold and Loeb trial, 1924 | human,justice | free-will,punishment
n Not to blame?
t He argued that two young murderers were shaped by their upbringing and genes, so it would be wrong to execute them. The judge gave them **life in prison** instead, mainly because they were so young.
u Determinism used in a real court.
r If nobody is responsible, all punishment is unfair.
= a-humlife | a | Humanists | Humanist view | life,rights,death | sanctity,purpose,human-rights,capital
n This life is the only one we have
t With no afterlife, happiness and dignity **now** matter most. People should make their own choices, as long as they do not harm others.
u Your main non-religious view. It supports assisted dying, a woman’s choice on abortion, equality and human rights.
= a-miscarriage | a | Humanists | Humanist view | justice | capital
n You cannot undo an execution
t Courts make mistakes. If an innocent person is executed, **nothing can put it right**. Killing also teaches that killing is a solution.
u The best non-religious case against the death penalty.
= udhr1 | q | United Nations | Universal Declaration, Article 1 | rights | human-rights,equality,race
t **All human beings are born free and equal in dignity and rights**.
u The non-religious match for “God created man in his own image”.
= udhr18 | q | United Nations | Universal Declaration, Article 18 | rights,faiths | human-rights,faiths
t Everyone has the right to **freedom of thought, conscience and religion**.
u For freedom of religion. It includes the right to change your religion.
= l-abortion | e | UK law | Abortion Act 1967 and Crime and Policing Act 2026 | life | sanctity
n Abortion law, England and Wales
t Allowed up to **24 weeks** if **two doctors** agree that it fits the grounds, and later in serious cases. Since **April 2026** a woman is no longer a criminal for ending her own pregnancy, but doctors must still follow the Act.
u The specification asks for the law in a **named country**.
= l-euthanasia | e | UK law | Suicide Act 1961 | life | sanctity
n Assisted dying law, England and Wales
t Euthanasia is treated as murder or manslaughter. Helping someone to die carries up to **14 years** in prison. MPs voted down a bill to allow assisted dying for the terminally ill by **286 to 270** in September 2026.
u Up to date, and it shows how evenly people are split.
= l-equality | e | UK law | Equality Act 2010 | rights | equality,race,bullying
n The Equality Act 2010
t It is illegal to treat people unfairly because of race, religion, sex, disability, age, sexual orientation and other **protected characteristics**.
u How society tries to overcome discrimination.
= l-death | e | UK law | 1965 and 1969 | justice | capital
n The end of hanging
t The last executions in the UK were in **1964**. Parliament suspended hanging for murder in **1965** and ended it for good in Great Britain in **1969**.
u Shows that a country can live without it.
`;
const BANK=[], QUOTE={}, PERSON={};
const KIND={q:'Exact words',a:'Argument',t:'Church teaching',e:'Example'};
{
 for(const [g,ps] of Object.entries(WHO)) for(const [n,d] of Object.entries(ps)) PERSON[n]={group:g,about:d};
 const ids=SPEC.flatMap(s=>s.subs.map(x=>x.id)); let e=null;
 for(const l of BANKTEXT.split('\n').map(x=>x.trim()).filter(Boolean)){
  if(l.startsWith('= ')){ const c=l.slice(2).split(' | '); if(c.length!==6) throw Error('Quote bank: '+l);
   e={id:c[0],kind:c[1],who:c[2],src:c[3],themes:c[4].split(','),topics:c[5].split(','),t:'',n:'',u:'',r:''};
   if(QUOTE[e.id]||!KIND[e.kind]||!PERSON[e.who]||e.themes.some(t=>!THEMES[t])||e.topics.some(t=>!ids.includes(t))) throw Error('Quote bank entry: '+l);
   BANK.push(e); QUOTE[e.id]=e; }
  else { const k=l[0]; if(l[1]!==' '||!'tnur'.includes(k)||e[k]) throw Error('Quote bank line: '+l); e[k]=l.slice(2); }
 }
 for(const x of BANK) if(!x.t||!x.u||(x.kind!=='q')!==!!x.n) throw Error('Quote bank part missing: '+x.id);
}

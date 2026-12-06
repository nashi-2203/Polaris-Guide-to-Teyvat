const QUESTS = [];
const SOURCE_ORDER = "https://teyvatica.com/story/order";
const SOURCE_OFFICIAL = "https://genshin.hoyoverse.com/m/en/news/detail/167187";
const add = (region, chapter, type, title, desc, why, gate, source = SOURCE_ORDER, id = "") => {
  const slug = (id || title).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  QUESTS.push({ id: slug, region, chapter, type, title, desc, note: why, gate, start: gate, objective: '', source });
};

// PROLOGUE — MONDSTADT
add("Mondstadt","Prologue · Act I","Archon Quest","The Outlander Who Caught the Wind","The Traveler arrives in Teyvat, meets Paimon, and begins searching for their missing sibling.","The beginning of the entire journey. Follow the opening sequence without skipping dialogue.","Complete the opening tutorial and follow the in-game objective.","In-game Archon Quest","prologue-1");
add("Mondstadt","Prologue · Act II","Archon Quest","For a Tomorrow Without Tears","The Traveler becomes involved in the crisis surrounding Dvalin and Mondstadt.","Continue directly after Act I. This establishes the central conflict and introduces key Mondstadt characters.","Complete Prologue: Act I.","In-game Archon Quest","prologue-2");
add("Mondstadt","Prologue · Act III","Archon Quest","Song of the Dragon and Freedom","The Mondstadt crisis reaches its conclusion and the Prologue ends.","Finish this before treating Mondstadt's main story as complete.","Complete Prologue: Act II.","In-game Archon Quest","prologue-3");
add("Mondstadt","World Story · Early Journey","World Quest","Time and Wind","A hidden island mystery involving an abandoned sundial and a forgotten connection to time.","Optional, but an excellent early piece of world lore. Discover it through exploration rather than a normal quest marker.","Find the Nameless Island east of Mondstadt; no Archon Quest prerequisite is listed.","https://teyvatica.com/story/wq");
add("Mondstadt","World Story · Dragonspine","World Quest","In the Mountains","A long expedition into Dragonspine that uncovers the mountain's strange ice and lost history.","Recommended before moving too far beyond Mondstadt; it introduces important regional history.","Speak with Iris at the Dragonspine Adventurer Camp and follow the quest chain.","https://teyvatica.com/story/wq");
add("Mondstadt","Chapter I Prelude","World Quest","Bough Keeper: Dainsleif","The Traveler meets Dainsleif and follows traces of the Abyss Order.","Essential narrative bridge into the sibling storyline. Do not skip before the next Dainsleif Archon Quest.","Complete Prologue: Act III and meet the quest's Adventure Rank requirement.","https://teyvatica.com/story/wq");

// CHAPTER I — LIYUE
add("Liyue","Chapter I · Act I","Archon Quest","Of the Land Amidst Monoliths","The Traveler reaches Liyue and witnesses the events that throw the nation into crisis.","The opening of the Liyue chapter.","Complete Prologue: Act III and meet the in-game Adventure Rank requirement.","In-game Archon Quest","chapter-1-1");
add("Liyue","Chapter I · Act II","Archon Quest","Farewell, Archaic Lord","The Traveler investigates the crisis and works with Liyue's key figures.","Continue directly after Act I; the political and cultural context matters for the finale.","Complete Chapter I: Act I.","In-game Archon Quest","chapter-1-2");
add("Liyue","Chapter I · Act III","Archon Quest","A New Star Approaches","The Liyue Archon storyline reaches its central confrontation and resolution.","Complete the main Liyue chapter before the Liyue interlude quests.","Complete Chapter I: Act II.","In-game Archon Quest","chapter-1-3");
add("Liyue","Interlude Chapter · Act I","Interlude","The Crane Returns on the Wind","A Liyue-focused continuation that brings the adepti and people of Liyue together again.","Recommended immediately after Chapter I. It is a direct follow-up to Liyue's main crisis.","Complete Chapter I: Act III and the listed in-game unlock requirements.","In-game Interlude Chapter","interlude-1");
add("Liyue","Chapter I · Act IV","Archon Quest","We Will Be Reunited","The Traveler follows Dainsleif and uncovers more about the Abyss Order and their sibling.","A major main-story turning point. Complete Dainsleif's preceding quest first.","Complete the Dainsleif prelude quest and meet the in-game requirements.","In-game Archon Quest");
add("Liyue","World Story · The Chasm","World Quest","The Chasm Delvers","An expedition opens the Underground Mines and investigates the strange changes beneath The Chasm.","Recommended before or alongside Perilous Trail for stronger location and lore context. The world quest is not itself an Archon Quest prerequisite.","Begin the quest with Muning near The Chasm and follow the seal-breaking chain.","https://teyvatica.com/story/wq");

// INAZUMA — CHAPTER II
add("Inazuma","Chapter II · Act I","Archon Quest","The Immovable God and the Eternal Euthymia","The Traveler arrives in Inazuma, a nation closed off by the Sakoku Decree and the Vision Hunt Decree.","Start Inazuma after the Liyue chapter. Meet the resistance and the Shogunate in the intended order.","Complete Chapter I: Act III and the displayed requirements.","In-game Archon Quest");
add("Inazuma","Chapter II · Act II","Archon Quest","Stillness, the Sublimation of Shadow","The conflict in Inazuma deepens as the Traveler learns more about the Vision Hunt Decree.","Direct continuation of Act I.","Complete Chapter II: Act I.","In-game Archon Quest");
add("Inazuma","Chapter II · Act III","Archon Quest","Omnipresence Over Mortals","The Inazuma conflict reaches its major turning point.","Complete before moving to the later Inazuma and interlude chapters.","Complete Chapter II: Act II.","In-game Archon Quest");
add("Liyue","Chapter II · Act IV","Archon Quest","Requiem of the Echoing Depths","The Traveler investigates The Chasm and follows a new lead tied to Khaenri'ah and the Abyss.","A major Dainsleif chapter. Keep it before the later interlude and Sumeru story.","Complete Chapter II: Act III and the displayed prerequisites.","In-game Archon Quest");
add("Inazuma","World Story · Narukami","World Quest","Sacred Sakura Cleansing Ritual","A shrine maiden asks the Traveler to purify corrupted wards across Narukami Island.","Strongly recommended for Inazuma's history, sacred sites, and emotional world-building.","Start in Konda Village and complete the multi-part chain.","https://teyvatica.com/story/wq");
add("Inazuma","World Story · Yashiori","World Quest","Orobashi's Legacy","The Traveler repairs wards holding back the Tatarigami on Yashiori Island.","Recommended regional lore; it explains the island's lingering danger.","Speak with Kaji near Fort Fujitou and complete the chain.","https://teyvatica.com/story/wq");
add("Inazuma","World Story · Tsurumi","World Quest","Through the Mists","A multi-day investigation on fogbound Tsurumi Island reveals a tragic history.","Highly recommended before leaving Inazuma behind. It is a self-contained but important regional story.","Unlock Tsurumi Island through the in-game quest chain; it progresses over multiple daily resets.","https://teyvatica.com/story/wq");
add("Inazuma","World Story · Enkanomiya","World Quest","Erebos' Secret","An ancient guide offers three trials that reveal Enkanomiya's hidden past.","Optional deep lore, best completed before moving far beyond Inazuma.","Unlock Enkanomiya and speak with Eboshi near The Serpent's Heart.","https://teyvatica.com/story/wq");
add("Liyue","Interlude Chapter · Act II","Interlude","Perilous Trail","A group of characters becomes trapped in the depths of The Chasm, where old secrets surface.","Best experienced after the relevant Liyue and Inazuma story developments; it is a major character and lore chapter.","Complete the displayed Archon Quest prerequisites, including the relevant Chapter I and Chapter II progress.","In-game Interlude Chapter");
add("Inazuma","Interlude Context","World Quest","Three Realms Gateway Offering: Aftermath","The aftermath of a limited-time Enkanomiya event survives as a follow-up quest.","Historical event context; the original event gameplay is no longer available, but the aftermath quest remains.","Complete the available aftermath quest when it appears; it follows the event storyline.","https://teyvatica.com/story/wq");

// INTERLUDE / SUMERU
add("Sumeru","Chapter III · Act I","Archon Quest","Through Mists of Smoke and Forests Dark","The Traveler enters Sumeru and becomes involved with the Akademiya and the rainforest's secrets.","Begin Sumeru after the Inazuma main chapter and its Dainsleif development.","Complete the preceding Archon Quest chapters and meet the displayed requirements.","In-game Archon Quest");
add("Sumeru","Chapter III · Act II","Archon Quest","The Morn a Thousand Roses Brings","The Traveler experiences the recurring Sabzeruz Festival and investigates the Akademiya's control over it.","Direct continuation of Act I; pay attention to repeated details and dialogue.","Complete Chapter III: Act I.","In-game Archon Quest");
add("Sumeru","Chapter III · Act III","Archon Quest","Dreams, Emptiness, Deception","The investigation expands into the desert and the Akademiya's wider plans.","Continue in order; this act sets up the desert storyline.","Complete Chapter III: Act II.","In-game Archon Quest");
add("Sumeru","Chapter III · Act IV","Archon Quest","King Deshret and the Three Magi","The Traveler explores the desert's ancient history and the mystery surrounding King Deshret.","Direct continuation of Act III.","Complete Chapter III: Act III.","In-game Archon Quest");
add("Sumeru","Chapter III · Act V","Archon Quest","Akasha Pulses, the Kalpa Flame Rises","The Sumeru Archon storyline reaches its central resolution.","Complete before Inversion of Genesis and the later Dainsleif story.","Complete Chapter III: Act IV.","In-game Archon Quest");
add("Sumeru","Interlude Chapter · Act III","Interlude","Inversion of Genesis","The Wanderer confronts the consequences of an attempt to rewrite Irminsul's records.","Important bridge between the Sumeru chapter and later character developments. Avoid skipping it.","Complete Chapter III: Act V and the listed in-game prerequisites.","In-game Interlude Chapter");
add("Sumeru","Chapter III · Act VI","Archon Quest","Caribert","A Dainsleif chapter that explores Khaenri'ah, the curse, and the Abyss Order.","Essential main-story lore. Keep this in sequence after the Sumeru Archon conclusion.","Complete Chapter III: Act V and the displayed prerequisites.","In-game Archon Quest");
add("Sumeru","World Story · Rainforest","World Quest","Aranyaka","A long journey with the Aranara to help a Forest Watcher and confront the Withering.","One of the most substantial world-story arcs in the game. Strongly recommended before leaving Sumeru.","Begin with the Forest Watcher Rana near Gandharva Ville; follow the full multi-part journal.","https://teyvatica.com/story/wq");
add("Sumeru","World Story · Rainforest","World Quest","Varuna Gatha","The Traveler helps the Aranara repair the Varuna Contraption that governs the rain in Apam Woods.","A connected follow-up to Aranyaka and recommended regional context.","Progress through Aranyaka and follow the quest marker to meet Arapandu.","https://teyvatica.com/story/wq");
add("Sumeru","World Story · Great Red Sand","World Quest","Golden Slumber","A desert expedition uncovers ruins and the legacy of King Deshret.","Recommended alongside the desert portion of Sumeru's Archon story.","Speak with Bonifaz in Aaru Village and follow the expedition.","https://teyvatica.com/story/wq");
add("Sumeru","World Story · Great Red Sand","World Quest","Old Notes and New Friends","A follow-up to Golden Slumber that sends the Traveler back into the desert ruins.","Complete after Golden Slumber for the full Jeht and desert-researcher storyline.","Complete Golden Slumber and return to Aaru Village when the follow-up becomes available.","https://teyvatica.com/story/wq");
add("Sumeru","World Story · Hadramaveth","World Quest","The Dirge of Bilqis","Jeht invites the Traveler to the Tanit Camps and sets out toward the Eternal Oasis.","A major character-focused desert story; complete before moving on from Sumeru if possible.","Follow the unlock chain beginning at the Tanit Camps; some follow-up stages require time to pass.","https://teyvatica.com/story/wq");
add("Sumeru","World Story · Girdle of the Sands","World Quest","Khvarena of Good and Evil","The Traveler works with the Pari Sorush and the Order of Skeptics to confront a threat in the desert.","Important Sumeru lore and a substantial regional quest chain.","Begin near the Temir Mountains and follow the Skeptics' quest chain.","https://teyvatica.com/story/wq");

// FONTAINE — CHAPTER IV
add("Fontaine","Chapter IV · Act I","Archon Quest","Prelude of Blancheur and Noirceur","The Traveler reaches Fontaine and encounters the nation of justice and its theatrical legal system.","Start Fontaine after the Sumeru chapter.","Complete the preceding Archon Quest chapter and meet the displayed requirements.","In-game Archon Quest");
add("Fontaine","Chapter IV · Act II","Archon Quest","As Light Rain Falls Without Reason","The Traveler becomes involved in a case that reveals more about Fontaine's people and institutions.","Direct continuation of Act I.","Complete Chapter IV: Act I.","In-game Archon Quest");
add("Fontaine","Chapter IV · Act III","Archon Quest","To the Stars Shining in the Depths","The investigation moves into the Fortress of Meropide and uncovers more of Fontaine's crisis.","Continue in order; the prison storyline is important context for the next act.","Complete Chapter IV: Act II.","In-game Archon Quest");
add("Fontaine","Chapter IV · Act IV","Archon Quest","Cataclysm's Quickening","The Traveler follows the consequences of the prison investigation and the growing prophecy crisis.","Direct continuation of Act III.","Complete Chapter IV: Act III.","In-game Archon Quest");
add("Fontaine","Chapter IV · Act V","Archon Quest","Masquerade of the Guilty","Fontaine's central mystery and prophecy reach their resolution.","Complete before Bedtime Story and Fontaine's later character epilogues.","Complete Chapter IV: Act IV.","In-game Archon Quest");
add("Fontaine","Chapter IV · Act VI","Archon Quest","Bedtime Story","The Traveler reunites with Dainsleif and investigates a new mystery tied to the sibling and Khaenri'ah.","A major main-story chapter after Fontaine's Archon conclusion.","Complete Chapter IV: Act V and the displayed prerequisites.","In-game Archon Quest");
add("Fontaine","World Story · Court of Fontaine","World Quest","Ann of the Narzissenkreuz","An Oceanid-led adventure begins as a fairy tale and gradually reveals a much stranger truth.","Highly recommended before leaving Fontaine; it connects to the Narzissenkreuz storyline.","Find Ann near the underwater area northwest of the Court of Fontaine.","https://teyvatica.com/story/wq");
add("Fontaine","World Story · Fortress of Meropide","World Quest","Unfinished Comedy","The Traveler helps a child and a quiet prisoner navigate the Fortress of Meropide.","Recommended around the prison section of the Archon story for added context.","Enter the Fortress of Meropide and follow the world quest chain.","https://teyvatica.com/story/wq");
add("Fontaine","World Story · Erinnyes","World Quest","The Wild Fairy of Erinnyes","A mysterious investigation follows clues across Fontaine's forest and waterways.","Optional but valuable regional story.","Begin near the Fountain of Lucine and follow the clues.","https://teyvatica.com/story/wq");
add("Fontaine","World Story · Narcissenkreuz","World Quest","In the Wake of Narcissus","The Narzissenkreuz story reaches a major continuation and conclusion.","Complete the connected Narzissenkreuz quest chain for its full narrative payoff.","Complete the preceding Narzissenkreuz quests, including Ann's story.","https://teyvatica.com/story/wq");
add("Fontaine","World Story · Remuria","World Quest","Canticles of Harmony","A long quest series explores the ancient underwater realm of Remuria.","Recommended before moving on from Fontaine; it contains substantial ancient-history lore.","Begin in the Petrichor area and follow the world quest chain.","https://teyvatica.com/story/wq");

// NATLAN — CHAPTER V
add("Natlan","Chapter V · Act I","Archon Quest","Flowers Resplendent on the Sun-Scorched Sojourn","The Traveler arrives in Natlan and meets its tribes and the people involved in the conflict with the Abyss.","Start Natlan after Fontaine's main chapter.","Complete the preceding Archon Quest chapter and meet the displayed requirements.","In-game Archon Quest");
add("Natlan","Chapter V · Act II","Archon Quest","Black Stone Under a White Stone","The Traveler learns more about Natlan's history and the crisis facing its people.","Direct continuation of Act I.","Complete Chapter V: Act I.","In-game Archon Quest");
add("Natlan","Chapter V · Act III","Archon Quest","Beyond the Smoke and Mirrors","The Natlan conflict escalates as the Traveler investigates the forces threatening the nation.","Continue in order.","Complete Chapter V: Act II.","In-game Archon Quest");
add("Natlan","Chapter V · Act IV","Archon Quest","The Rainbow Destined to Burn","Natlan's struggle reaches a major turning point.","Direct continuation of Act III.","Complete Chapter V: Act III.","In-game Archon Quest");
add("Natlan","Chapter V · Interlude","Interlude","All Fires Fuel the Flame","An interlude following Natlan's crisis and focusing on the consequences for its people.","Recommended after Act IV and before the final Natlan acts where possible.","Complete the preceding Natlan Archon Quest requirements.","In-game Interlude Chapter");
add("Natlan","Chapter V · Act V","Archon Quest","Incandescent Ode of Resurrection","The Natlan Archon storyline approaches its central resolution.","Complete before the later Dainsleif chapter.","Complete the preceding Natlan Archon Quest acts and the displayed requirements.","In-game Archon Quest");
add("Natlan","Chapter V · Act VI","Archon Quest","A Space and Time for You","The Traveler's journey through Natlan reaches a further main-story turning point.","This is the final Natlan Archon act in the current chapter sequence before the Nod-Krai saga.","Complete Chapter V: Act V and the displayed prerequisites.","In-game Archon Quest");
add("Natlan","World Story · Rainforest and Clans","World Quest","Shadows of the Mountains","A Natlan world quest that explores local history and the land beyond the main Archon plot.","Optional regional context; complete before leaving Natlan if you want a fuller picture.","Find the quest through exploration in Natlan.","https://teyvatica.com/story/order");
add("Natlan","World Story · Night Kingdom","World Quest","Lost Traveler in the Ashen Realm","A journey through the Ashen Realm reveals more about Natlan's ancient conflict.","Recommended for lore and context around Natlan's deeper history.","Unlock through the Natlan world quest progression.","https://teyvatica.com/story/order");

// NOD-KRAI — SONG OF THE WELKIN MOON
add("Nod-Krai","Song of the Welkin Moon · Prelude","Archon Quest","The Journey Home","The Traveler's route turns north toward Nod-Krai and the next major chapter of the journey.","The bridge from Natlan toward the northern storyline. Complete before the Nod-Krai acts.","Complete the preceding Natlan story and meet the displayed requirements.","In-game Archon Quest");
add("Nod-Krai","Song of the Welkin Moon · Act I","Archon Quest","A Dance of Snowy Tides and Hoarfrost Groves","The Traveler arrives in Nod-Krai and becomes involved in the region's conflict and factions.","Start the Nod-Krai chapter after the Prelude.","Complete the Prelude and the displayed requirements.","In-game Archon Quest");
add("Nod-Krai","Song of the Welkin Moon · Act II","Archon Quest","Elegy of Dust and Lamplight","The northern story expands as the Traveler follows new leads through Nod-Krai.","Direct continuation of Act I.","Complete Song of the Welkin Moon: Act I.","In-game Archon Quest");
add("Nod-Krai","Song of the Welkin Moon · Act III","Archon Quest","A Nation That Doesn't Exist","The Traveler uncovers a deeper mystery connected to the region and its hidden history.","Continue in chapter order.","Complete Song of the Welkin Moon: Act II.","In-game Archon Quest");
add("Nod-Krai","Song of the Welkin Moon · Act IV","Archon Quest","An Elegy for Faded Moonlight","The Nod-Krai conflict develops into a wider struggle with consequences beyond the region.","Direct continuation of Act III.","Complete Song of the Welkin Moon: Act III.","In-game Archon Quest");
add("Nod-Krai","Song of the Welkin Moon · Act V","Archon Quest","A Nocturne of the Far North","The Traveler follows the northern mystery toward a new turning point.","Continue in order; do not jump ahead to the final Nod-Krai act.","Complete Song of the Welkin Moon: Act IV.","In-game Archon Quest");
add("Nod-Krai","Song of the Welkin Moon · Act VI","Archon Quest","Melting Moonlight in the Morning Mist","The Nod-Krai story reaches a major chapter conclusion.","Complete before Acts VII and VIII.","Complete Song of the Welkin Moon: Act V.","In-game Archon Quest");
add("Nod-Krai","Song of the Welkin Moon · Act VII","Archon Quest","A Traveler on a Winter's Night","The Traveler's northern journey continues with new revelations and allies.","Direct continuation of the earlier Nod-Krai acts.","Complete Song of the Welkin Moon: Act VI.","In-game Archon Quest");
add("Nod-Krai","Song of the Welkin Moon · Act VIII","Archon Quest","True Moon","A major resolution in the Nod-Krai storyline.","Complete before the later Nod-Krai chapter acts.","Complete Song of the Welkin Moon: Act VII.","In-game Archon Quest");
add("Nod-Krai","Song of the Welkin Moon · Act IX","Archon Quest","As All Falls to Emptiness","The main story advances toward its final Nod-Krai developments.","Continue directly into Act X.","Complete Song of the Welkin Moon: Act VIII.","In-game Archon Quest");
add("Nod-Krai","Song of the Welkin Moon · Act X","Archon Quest","Truth Amongst the Pages of Purana","The Nod-Krai chapter reaches its latest main-story conclusion before the Snezhnaya chapter.","Finish this before beginning Snezhnaya for the intended narrative sequence.","Complete Song of the Welkin Moon: Act IX.","In-game Archon Quest");
add("Nod-Krai","World Story · Major Quest Chain","World Quest","Blessings of the Frost Moon","A major Nod-Krai world quest exploring the region's mysteries and its lunar themes.","Recommended around the Nod-Krai Archon story for added world context.","Unlock through Nod-Krai exploration and quest progression.","https://teyvatica.com/story/order");
add("Nod-Krai","World Story · Major Quest Chain","World Quest","The Mirrors, the Maze, and the Tsar","A substantial world-story thread connected to Nod-Krai's factions and history.","Recommended before leaving Nod-Krai; not identified as a hard Archon Quest prerequisite.","Follow the available exploration and quest unlock clues in Nod-Krai.","https://teyvatica.com/story/order");
add("Nod-Krai","World Story · Frost Moon","World Quest","Origin of the Sequence","A Frost Moon world quest that adds context to the northern story.","Optional but recommended before the Snezhnaya chapter.","Complete its exploration-based unlock conditions.","https://teyvatica.com/story/order");

// SNEZHNAYA — CURRENT THROUGH VERSION 7.2
add("Snezhnaya","Chapter VII · Act I","Archon Quest","Everwinter Without Mercy","The Traveler enters Snezhnaya, a nation shaped by extreme cold, the Fatui, and a growing crisis around its energy supply.","The first Snezhnaya Archon act. Take time to learn the setting and the people affected by the nation's policies.","Official quick-start: Adventure Rank 18+ and completion of Prologue: Act III can unlock the Snezhnaya waypoint and allow the Traveler to begin this chapter, even without completing all preceding Archon chapters. For intended story order, finish Nod-Krai first.","https://genshin.hoyoverse.com/m/en/news/detail/167187");
add("Snezhnaya","Chapter VII · Act II","Archon Quest","Wraith's Nocturne","The Snezhnaya storyline continues through the nation's theatre, Fatui, and personal histories.","Play directly after Act I; this act deepens the people and institutions introduced in the opening.","Complete Chapter VII: Act I and follow the in-game requirements.","https://teyvatica.com/story/order");
add("Snezhnaya","Chapter VII · Act III","Archon Quest","White Night, Like a Dream Upon Waking","The Snezhnaya conflict expands into a wider mystery and the stakes rise beyond the first two acts.","Continue in order; this is part of the main Chapter VII arc.","Complete Chapter VII: Act II and the displayed requirements.","https://teyvatica.com/story/order");
add("Snezhnaya","Chapter VII · Act IV","Archon Quest","A Rekviem for the Underworld","The Snezhnaya story reaches a major turning point before the Version 7.2 acts.","Complete before the latest two acts; it is their direct prerequisite.","Complete Chapter VII: Act III.","https://teyvatica.com/story/order");
add("Snezhnaya","Chapter VII · Act V","Archon Quest","Hour of Ruin","The crisis spreads across Teyvat as the nations face a threat tied to the Nails of Retribution and the Holy Soil phenomenon.","The first Version 7.2 Archon act. Its scope reaches beyond Snezhnaya, so complete it before Act VI.","Adventure Rank 18+ and complete Chapter VII: Act IV.","https://genshin.hoyoverse.com/m/en/news/detail/167187");
add("Snezhnaya","Chapter VII · Act VI","Archon Quest","A Yesterday Sent From Beyond","The latest available Archon act continues the crisis after Hour of Ruin.","This is the current endpoint of the guide's main Archon Quest route as of December 6, 2026.","Adventure Rank 18+ and complete Chapter VII: Act V.","https://genshin.hoyoverse.com/m/en/news/detail/167187");
add("Snezhnaya","World Story · Version 7.0","World Quest","Her Palace Collapses Into the Blizzard","A multi-part Snezhnaya quest thread involving journeys across the frozen region and the abandoned royal palace.","Highly recommended for Snezhnaya's regional lore and the Eye of Graeae story thread.","Progress through Snezhnaya and explore the areas involved; check the in-game journal for each subquest.","https://teyvatica.com/story/wq");
add("Snezhnaya","World Story · Version 7.0","World Quest","In the Tranquility of Cycles","A Snezhnaya world quest following Chulkaturin and his drifting wooden house across frozen waterways.","Optional regional story; recommended during the first Snezhnaya exploration period.","Discover the quest through Snezhnaya exploration.","https://teyvatica.com/story/wq");
add("Snezhnaya","World Story · Version 7.0","World Quest","Mean Streets of the Despicable","A two-part story about rival fae gangs, coercive debt collection, and a machine connected to the Shadow Realm.","Adds social and political context to Snezhnaya beyond the Archon plot.","Discover and complete the quest chain in Snezhnaya.","https://teyvatica.com/story/wq");
add("Snezhnaya","World Story · Version 7.0","World Quest","The Soft Song She Sang","A series of encounters follows a chained snow giant and a young woman's shadow toward a lighthouse.","Recommended as a self-contained regional story.","Discover the quest through exploration in Everfrozen Earth.","https://teyvatica.com/story/wq");
add("Snezhnaya","World Story · Version 7.0","World Quest","Variations on Belyi and Chernyi","A quest series following Odette through rehearsals, public appearances, Fatui work, and preparations for a theatre premiere.","Important character context for Odette and the Korolevskiy Theater; pair it with the Snezhnaya Archon acts where appropriate.","Unlock through exploration and progress through its multi-stage schedule.","https://teyvatica.com/story/wq");
add("Snezhnaya","World Story · Version 7.2","World Quest","An Ancient Song of Flowing Crystal and Stone Chests","A large quest series in Novokitezhgrad involving earthquakes, a blocked underground river, and a spreading black crystal.","A major new Snezhnaya world-story arc. Complete after the 7.2 areas open and before considering the Snezhnaya side-story coverage complete.","Progress through Chapter VII: Act I and complete Gunfire in the Silent Lands to unlock the new 7.2 world quest content. Some Meeting Point unlocks additionally require Silence Alone is Disfavored and other named World Quests.","https://genshin.hoyoverse.com/m/en/news/detail/167187");
add("Snezhnaya","Daily / Unlock Gate","Daily / Unlock","Snezhnaya Meeting Points and Chronicle Quests","Two Meeting Points open in the Version 7.2 areas and each has its own follow-up Chronicle Quest.","These are exploration and side-story unlocks, not Archon Quest prerequisites. Keep them separate from the main story checklist.","Teplo Oasis: Chapter VII: Act I and Silence Alone is Disfavored, then A Lovely Oasis Holiday. Royal Railway Transport Bureau: Chapter VII: Act I and Silence Alone is Disfavored, then To the Kristall City and Beneath Dust and Snow.","https://genshin.hoyoverse.com/m/en/news/detail/167187");

// Selected character stories: optional, placed as context rather than hard gates.
add("Mondstadt","Character Story · Recommended Side Content","Story Quest","The Meaning of Lupical","Razor's story explores his bond with Wolvendom and the people who raised him.","A strong early character story; recommended after meeting Razor in Mondstadt.","Spend a Story Key and meet the in-game unlock requirements.","https://teyvatica.com/story/order");
add("Mondstadt","Character Story · Recommended Side Content","Story Quest","Darknight Hero's Alibi","Diluc's story reveals more about his work outside the public eye.","Good context for Mondstadt's characters; optional to the Archon route.","Spend a Story Key and meet the in-game unlock requirements.","https://teyvatica.com/story/order");
add("Liyue","Character Story · Recommended Side Content","Story Quest","Historia Antiqua","Zhongli's first story quest explores Liyue's history and the weight of memory.","Recommended after the Liyue Archon chapter for deeper context about the Geo Archon.","Spend a Story Key and meet the in-game unlock requirements.","https://teyvatica.com/story/order");
add("Liyue","Character Story · Recommended Side Content","Story Quest","Monoceros Caeli Chapter","Childe's story gives a personal view of the Eleventh Harbinger beyond his role in the Archon Quest.","Recommended after meeting Childe in the Liyue story.","Spend a Story Key and meet the in-game unlock requirements.","https://teyvatica.com/story/order");
add("Inazuma","Character Story · Recommended Side Content","Story Quest","Imperatrix Umbrosa","Raiden Shogun's story quests explore Inazuma's past and the Shogun's path forward.","Recommended after the Inazuma Archon conclusion; important character context.","Spend Story Keys and meet the in-game unlock requirements.","https://teyvatica.com/story/order");
add("Sumeru","Character Story · Recommended Side Content","Story Quest","Sapientia Oromasdis","Nahida's story quest expands on Irminsul, Sumeru, and the consequences of the Archon crisis.","Recommended after Chapter III: Act V.","Spend a Story Key and meet the in-game unlock requirements.","https://teyvatica.com/story/order");
add("Fontaine","Character Story · Recommended Side Content","Story Quest","Animula Choragi","Furina's story follows her life after the Fontaine crisis and adds essential emotional context.","Strongly recommended after Chapter IV: Act V; not a hard prerequisite for Bedtime Story.","Spend a Story Key and meet the in-game unlock requirements.","https://teyvatica.com/story/order");
add("Fontaine","Character Story · Recommended Side Content","Story Quest","Ignis Purgatorius","Arlecchino's story reveals more about the House of the Hearth and her past.","Recommended after meeting Arlecchino in Fontaine's main story.","Spend a Story Key and meet the in-game unlock requirements.","https://teyvatica.com/story/order");
add("Natlan","Character Story · Recommended Side Content","Story Quest","Sol Invictus","Mavuika's story provides additional context about Natlan and its Archon.","Recommended after the main Natlan conflict.","Spend a Story Key and meet the in-game unlock requirements.","https://teyvatica.com/story/order");
add("Nod-Krai","Character Story · Recommended Side Content","Story Quest","Draco Rubedo Chapter","Durin's story explores his identity and the nature of the life he has been given.","Recommended during the Nod-Krai era, after meeting the character in the main story.","Spend a Story Key and meet the in-game unlock requirements.","https://teyvatica.com/story/order");


const addGuide = (region, chapter, type, title, desc, why, start, gate, source = "https://teyvatica.com/story/wq", id = "") => {
  add(region, chapter, type, title, desc, why, gate, source, id || title.toLowerCase().replace(/[^a-z0-9]+/g,"-"));
  QUESTS[QUESTS.length - 1].start = start;
};

// Additional major World Quest chains, with their practical starting points.
const EXTRA_WORLD_QUESTS = [
["Inazuma","Tatarasuna","Tatara Tales","A multi-day investigation into the Mikage Furnace and the danger spreading through Tatarasuna.","Speak with Toranosuke and Miyuki at Kujou Encampment.","Reach Kannazuka after escaping Ritou; stages advance over daily resets."],
["Inazuma","Watatsumi","The Moon-Bathed Deep","A four-part investigation into the seals protecting Enkanomiya's entrance.","Speak with Tsuyuko near Sangonomiya Shrine.","Unlock Watatsumi Island and complete the Eye, Fang, Fin, and Tail objectives."],
["Inazuma","Seirai","Seirai Stormchasers","An Adventurers' Guild investigation into the perpetual storm over Seirai Island.","Meet Eiko and Taisuke near the Seirai Island waypoint.","Reach Seirai Island and complete the four Warding Stone stages."],
["Inazuma","Watatsumi","The Very Special Fortune Slip","A covert investigation into the Shuumatsuban and a Fatui operation.","Interact with the suspicious dried-up flowers near the Grand Narukami Shrine and follow the clues.","Requires Inazuma story progress and daily-commission-related unlock steps."],
["Inazuma","Inazuma City","The Gourmet Supremos","A recurring culinary story following the Gourmet Supremos across Inazuma and beyond.","Meet the Gourmet Supremos at the beach north of Ritou when their marker appears.","Some stages depend on specific daily commissions and can require multiple resets."],
["Inazuma","Seirai","Neko Is a Cat","A multi-day story about Neko, the shrine cat at Asase Shrine.","Speak with Neko at Asase Shrine.","Unlock Seirai Island and complete Seirai Stormchasers; return after each daily reset."],
["Inazuma","Inazuma City","The Seventh Samurai","Xavier's film-making quest involving a samurai scene in Inazuma.","Speak with Xavier on the beach east of Inazuma City.","Complete the relevant Tatara Tales progression."],
["Inazuma","Inazuma City","Film Notes","A continuation of Xavier's film-making efforts.","Meet Xavier at the marker that appears after The Seventh Samurai.","Complete The Seventh Samurai and follow the next quest marker."],
["Sumeru","Rainforest","Agnihotra Sutra","An Aranara quest involving three sages, the Kusava, and the sealing of Marana.","Find the Eremites and Aranara near Gandharva Ville.","Enter Sumeru's rainforest and follow the Aranyaka-related markers; use the Kusava when instructed."],
["Sumeru","Rainforest","Vimana Agama","An investigation into a ruin golem and the ancient machine beneath Devantaka Mountain.","Meet Ararycan near Devantaka Mountain.","Progress through Aranyaka and follow the marker toward the giant ruin machine."],
["Sumeru","Rainforest","An Unwavering Culinary Dream","A series about chefs who have gone missing or become lost across Sumeru.","Speak with Arapacati in Vanarana.","Requires relevant Aranyaka progress and the correct Vanarana state."],
["Sumeru","Aaru Village","The Exile","A short chain about Sabbah, a young gardener, and her unusual flowers.","Speak with Sabbah in Aaru Village.","Return after daily resets for the follow-up that leads into A Gifted Rose."],
["Sumeru","Aaru Village","A Gifted Rose","A multi-day story about an elderly gardener, desert roses, and the people of Aaru Village.","Continue Sabbah's flower story in Aaru Village.","Complete The Exile and return after each daily reset."],
["Sumeru","Great Red Sand","Monumental Study","A desert investigation involving ancient monuments and a researcher from the Order of Skeptics.","Find Sosi near the Temir Mountains.","Unlock the Girdle of the Sands and follow the monument investigation."],
["Sumeru","Great Red Sand","Her Foes Rage Like Great Waters...","A follow-up about Jeht, the Tanit tribe, and a dangerous conflict within the desert.","Return to the Tanit Camps after Jeht's earlier story.","Complete The Dirge of Bilqis; later stages may be separated by daily resets."],
["Fontaine","Beryl Region","Ancient Colors","A three-part Melusine story about Mamere, a strange painting, and a threat near Merusea Village.","Find the injured Melusine Mamere near the underwater entrance to Merusea Village.","Reach Fontaine and follow Mamere's chain through Merusea Village."],
["Fontaine","Fontaine Research Institute","Fontaine Research Institute Chronicles","An investigation into the research institute, its missing records, and a dangerous energy experiment.","Speak with the researcher near the ruined institute entrance.","Reach the Fontaine Research Institute area and follow the investigation markers."],
["Fontaine","Beryl Region","Good Stuff, but Terrible Taste","A set of environmental-puzzle quests involving a painter and strange landscapes.","Find Salsa near the first painting and puzzle site.","Explore the marked painting locations and complete each environmental puzzle."],
["Fontaine","Court of Fontaine","Questioning Melusine and Answering Machine","A detective story about the disappearance of the Steambird's talking mascot, Sir Arthur.","Speak with the editor at The Steambird in the Court of Fontaine.","Unlock the Court region and follow the newspaper investigation."],
["Fontaine","Fortress of Meropide","Scenes from Life in Meropide","A collection of short quests following people and incidents inside the Fortress.","Enter the Fortress and look for blue world quest markers on its levels.","Unlock access to the Fortress; individual scenes appear as you explore."],
["Fontaine","Merusea Village","The Lone Phantom Sail","A Melusine story about a ghost ship and the people connected to it.","Speak with Ahes at Merusea Village when her marker appears.","Complete the preceding Melusine story requirements."],
["Natlan","Children of Echoes","Beneath the Crystal Rock","A story about the Children of Echoes' Shadow Pins and the legend behind them.","Speak with Titu near the Greater Shadow Pin in Tequemecan Valley.","Reach Natlan and approach the Greater Shadow Pin area."],
["Natlan","Children of Echoes","Peace to the Slumbering","A follow-up that investigates the chamber beneath the fallen Greater Shadow Pin.","Return to Titu and Little One at the hole left by the pin.","Complete Beneath the Crystal Rock."],
["Natlan","Saurian Companions","In the Footsteps of the Chosen of Dragons","A collection of fifteen Saurian-related quests across Natlan, followed by a final story chapter.","Find the Saurian-related quest markers across Natlan's tribes and exploration areas.","Complete the required sub-quests; the final chapter unlocks after the set is finished."],
["Natlan","Scions of the Canopy","To the Night, What is the Night's","A story about an ancient temple, an obsidian statue, and the origins of the Wayob.","Investigate the Ancestral Temple on Coatepec Mountain.","Reach the temple and follow its guardian's marker."],
["Natlan","Masters of the Night-Wind","The Mystery of Tecoloapan Beach","A fog-bound island mystery involving old graffiti, local legends, and two conflicting voices.","Investigate the fog-shrouded island west of the Tezcatepetonco Range.","Reach the island and examine the sealed graffiti."],
["Natlan","Ochkanatlan","Chronicler of the Crumbling City","A quest chain exploring the ruins and history of Ochkanatlan.","Explore Ochkanatlan and follow the first world quest marker.","Unlock access to Ochkanatlan through Natlan exploration."],
["Natlan","People of the Springs","Between Pledge and Forgettance","A story chain involving the People of the Springs and the ancient history of their land.","Follow the world quest marker in the People of the Springs territory.","Complete the local prerequisite objectives shown in the journal."],
["Natlan","Natlan","Tale of Dreams Plucked From Fire","A multi-part story exploring dreams, memories, and Natlan's deeper history.","Follow the first quest marker in Natlan when it appears.","Unlock the related area and complete the prerequisite local quests."],
["Natlan","Natlan","A Finale Emberforged","A Natlan quest chain involving a journey through the region's ancient legacy.","Find the starting marker in Natlan's tribal territories.","Complete the local exploration and prerequisite conditions shown in the journal."],
["Natlan","Natlan","Path to the Flaming Peaks","A quest series tied to Natlan's mountainous regions and their inhabitants.","Explore the marked starting location in the mountainous territory.","Unlock the relevant subregion and follow the in-game marker."],
["Natlan","Natlan","From One Case to Another","A Natlan investigation following a chain of local incidents.","Follow the first world quest marker when it appears.","Meet the local unlock conditions shown in the journal."],
["Nod-Krai","Hiisi Island","Polkka Beneath the Moon's Oracle","A multi-part Frostmoon Scions story about a sealed court and the first Moonchanter.","Explore Hiisi Island and meet Verna near the Light-Bathed Platform.","Unlock Hiisi Island; related stories include Gift of the Mirage, The Tale of the Gate Stone, and Echoes of an Unfinished Past."],
["Nod-Krai","Lempo Isle","Friends of Moleyvalley","A child asks for help clearing Weasel Thieves from a valley and finding the Sniffer Mole family.","Speak with Auni near Moleyvalley, west of Nasha Town.","Reach Lempo Isle and find the child at the valley entrance."],
["Nod-Krai","Hiisi Island","Gift of the Mirage","A short story about a fisherman, a strange underwater phenomenon, and a newly opened fishing spot.","Speak with Pekkani at the fishing spot west of the Frostmoon Enclave.","Place the three fragments on the nearby stone when prompted."],
["Nod-Krai","Lempo Isle","The Bell of Mourning Echoes","A quest without a conventional quest-giver that leads to the story of Sigurd and the Lightkeepers.","Investigate the three Tideseal Stones, then speak with Lushne and Sukhovykh in Nasha Town.","Clear the figure and Wild Hunt encounters at all three stones before returning the relics to the grave."],
["Nod-Krai","Lempo Isle","The Power of Research","A comedic story about a Fontaine Research Institute researcher testing an airborne data collector in a storm.","Find Fanngel in the northern Barrowmoss Barrens during a thunderstorm.","Reach Lempo Isle and approach the researcher's camp."],
["Nod-Krai","Hiisi Island","The Tale of the Gate Stone","A short Frostmoon Scions story about a child, a strange stone, and a sealed pillar.","Speak with Kasha near the large stone in the Frostmoon Enclave.","Reach Hiisi Island and investigate the large stone at the enclave."],
["Nod-Krai","Lempo Isle","The Tale-Telling Heart","A treasure hunt arranged by Tolfin around Blue Amber Lake.","Speak with Tolfin at the campfire by Blue Amber Lake.","Reach Lempo Isle and approach the campfire."],
["Nod-Krai","Wavechaser Plain","Echoes of a Forsaken Song","A hidden quest following a mournful song through floating ruins above Lake Amsvartnir.","Melt the Lunar Conflux Barrier at Lake Amsvartnir, then play the silent lyre.","Find the barrier in Wavechaser Plain and interact with the lyre after it is exposed."],
["Nod-Krai","Lightkeepers","Nightingale's Song","A multi-chapter Lightkeepers story about Captain Illuga's squad and the Wild Hunt.","Speak with the Lightkeepers at Piramida in Voidsea Outlook.","Follow the Lightkeepers' quest chain to the Silver Lampwick and Kipumaki Cliff."],
["Nod-Krai","Lightkeepers","The Last Night, the First Light","The closing chapter of the Lightkeepers' Nightingale's Song story.","Return to Piramida and speak with Illuga.","Complete Nightingale's Song."],
["Nod-Krai","Frost Moon","Moon Gazing","A voiced three-act journey through ancient dragon facilities that opens the Frost Moon area.","Begin at Dunanna Pit and follow the mysterious black kuuhenki known as Eggie.","Reach Dunanna Pit and follow the quest chain into the Frost Moon."],
["Nod-Krai","Frost Moon","Beneath the Lunar Sea","An exploration quest leading into an ancient containment laboratory.","Follow the frightened lunar creatures into the Curtain-Form Blackbody Containment Lab.","Reach the Moontide Sea on the Frost Moon."],
["Nod-Krai","Frost Moon","Origin of the Sequence","An investigation into an ancient storage array at Nuur Stone Circle.","Inspect the Nuur Stone Circle in the Lunar Highlands.","Reach the Frost Moon and interact with the damaged storage array."],
["Nod-Krai","Lempo Isle","East of the Moon, West of the Sun","A multi-stage treasure hunt following five Proofs of the Cognoscenti and the legacy of Reed Miller.","Begin around the Kuuvahki Experimental Design Bureau on Paha Isle.","Explore the named locations and collect the five Proofs before the final quest at Piramida."],
["Nod-Krai","Silvermoon Hall","Silvermoon Hall: Selenic Chronicles","A reputation-style sequence of short visits with the Damselette at Silvermoon Hall.","Speak with the Damselette at Silvermoon Hall after the unlock quest appears.","Complete The Dark Side of Memory; subsequent visits unlock seven daily resets apart."],
["Snezhnaya","Novokitezhgrad","To the Kristall City","A Snezhnaya quest chain tied to the Royal Railway Transport Bureau Meeting Point.","Follow the quest marker in Novokitezhgrad after the new area is accessible.","Complete Chapter VII: Act I and Gunfire in the Silent Lands to unlock the 7.2 world quest content."],
["Snezhnaya","Novokitezhgrad","Beneath Dust and Snow","A quest contributing to the Royal Railway Transport Bureau Meeting Point unlock.","Follow the quest marker in Novokitezhgrad.","Complete To the Kristall City and meet the Version 7.2 area unlock conditions."],
["Snezhnaya","Teplo Oasis","A Lovely Oasis Holiday","A quest that unlocks the Teplo Oasis Meeting Point and its Chronicle Quest.","Find and follow the quest marker in the Teplo Oasis area.","Complete Chapter VII: Act I and Silence Alone is Disfavored."],
["Snezhnaya","Novokitezhgrad","Dark Clouds in a Wine Bottle","A new Snezhnaya world quest introduced with the Version 7.2 areas.","Search the newly opened Novokitezhgrad area for its world quest marker.","Complete Chapter VII: Act I and Gunfire in the Silent Lands."],
["Snezhnaya","Novokitezhgrad","Borrowing a Gold Coin From a Portrait","A new Snezhnaya world quest introduced with the Version 7.2 areas.","Search the newly opened Novokitezhgrad area for its world quest marker.","Complete Chapter VII: Act I and Gunfire in the Silent Lands."]
];
EXTRA_WORLD_QUESTS.forEach(([area,chapter,title,desc,start,gate]) => {
  const region = area === "Tatarasuna" || area === "Watatsumi" || area === "Seirai" || area === "Inazuma City" ? "Inazuma"
    : area === "Rainforest" || area === "Aaru Village" || area === "Great Red Sand" ? "Sumeru"
    : area === "Beryl Region" || area === "Fontaine Research Institute" || area === "Court of Fontaine" || area === "Fortress of Meropide" || area === "Merusea Village" ? "Fontaine"
    : area === "Children of Echoes" || area === "Saurian Companions" || area === "Scions of the Canopy" || area === "Masters of the Night-Wind" || area === "Ochkanatlan" || area === "People of the Springs" || area === "Natlan" ? "Natlan"
    : area === "Hiisi Island" || area === "Lempo Isle" || area === "Wavechaser Plain" || area === "Lightkeepers" || area === "Frost Moon" || area === "Silvermoon Hall" ? "Nod-Krai" : "Snezhnaya";
  if (QUESTS.some(q => q.title === title && q.region === region)) return;
  addGuide(region,"World Story · "+area,"World Quest",title,desc,"Major regional side story; recommended before leaving this region, but not necessarily a hard Archon prerequisite.",start,gate,"https://teyvatica.com/story/wq");
});

const APP_BUILD_VERSION = "__BUILD_VERSION__";
fetch("version.json?check=" + Date.now(), { cache: "no-store" })
  .then(response => response.ok ? response.json() : null)
  .then(remote => {
    if (remote && remote.commit && remote.commit !== APP_BUILD_VERSION) {
      const fresh = new URL(window.location.href);
      fresh.searchParams.set("v", remote.commit);
      window.location.replace(fresh.toString());
    }
  })
  .catch(() => {});
const $ = selector => document.querySelector(selector);
const STORAGE_PROGRESS = "polaris-teyvat-completed";
const STORAGE_THEME = "polaris-teyvat-theme";
const completed = new Set(JSON.parse(localStorage.getItem(STORAGE_PROGRESS) || "[]"));
const REGION_ORDER = ["Mondstadt","Liyue","Inazuma","Sumeru","Fontaine","Natlan","Nod-Krai","Snezhnaya"];
const REGION_INFO = {
"Mondstadt":{subtitle:"The City of Freedom",description:"A land of open winds, rolling green fields, and songs carried across Cider Lake. Begin the Traveler's story where the journey first took root.",image:"https://1.bp.blogspot.com/-qi_FUXPHiUo/YFRHUR8ulRI/AAAAAAAAAQ4/PY0nMbE7qkQpYrTteNUpznPNNuEZHV5KACLcBGAsYHQ/w1200-h630-p-k-no-nu/2019102811522476460.jpg"},
"Liyue":{subtitle:"The Harbor of Contracts",description:"A nation of towering stone peaks, ancient traditions, and a bustling harbor where mortals and adepti share a long history.",image:"https://img.youtube.com/vi/gJe8sAMb3bE/maxresdefault.jpg"},
"Inazuma":{subtitle:"The Nation of Eternity",description:"An archipelago shaped by storms, sacred sakura, and the pursuit of eternity beneath the watch of the Shogun.",image:"https://static1-br.millenium.gg/articles/5/15/18/5/%40/162351-imagem-2023-06-28-170422299-full-1.png"},
"Sumeru":{subtitle:"The Nation of Wisdom",description:"From the rainforest's great tree to the endless desert, knowledge and forgotten history lie beneath every path.",image:"https://img.youtube.com/vi/zZEpU-DbzZU/maxresdefault.jpg"},
"Fontaine":{subtitle:"The Nation of Justice",description:"A nation of flowing water, grand theatres, elegant cities, and mysteries hidden beneath the surface.",image:"https://static.actugaming.net/media/2023/08/genshin-impact-fontaine-20.jpg"},
"Natlan":{subtitle:"The Nation of War",description:"A land of blazing valleys, ancient oaths, and courageous tribes who stand together against the Abyss.",image:"https://prod.assets.earlygamecdn.com/images/Genshin-Impact_Natlan.jpg?transform=Article+Webp"},
"Nod-Krai":{subtitle:"The Land Beneath the Moon",description:"A northern frontier of moonlit shores, competing factions, and secrets that draw the Traveler toward the far north.",image:"https://img.youtube.com/vi/Qhna7jrTQs8/maxresdefault.jpg"},
"Snezhnaya":{subtitle:"The Nation of Eternal Winter",description:"A frozen land of steel, snowstorms, and the Fatui's influence. The journey's northern chapter awaits.",image:"https://gamedaily.com/.image/MTU6MDAwMDAwMDAwMDQyMTI0/genshin-impact-snezhnaya-capital.png?ar=16-9&profile=w828"}
};

function prepareRegionImages(){
  Object.entries(REGION_INFO).forEach(([region,info])=>{
    if(!info.image.includes("img.youtube.com")) return;
    const probe=new Image();
    probe.onload=()=>{};
    probe.onerror=()=>{
      info.image=info.image.replace("/maxresdefault.jpg","/hqdefault.jpg");
      renderRegionTiles();
      if(selectedRegion===region) $("#journey").style.setProperty("--region-image",'url("'+info.image+'")');
    };
    probe.src=info.image;
  });
}

let selectedRegion = null;
function applyTheme(theme){
 const chosen=theme==="light"?"light":"dark";document.documentElement.dataset.theme=chosen;
 const button=$("#theme-toggle"),light=chosen==="light";
 button.setAttribute("aria-pressed",String(light));button.setAttribute("aria-label",light?"Switch to dark mode":"Switch to light mode");
 button.querySelector(".theme-icon").textContent=light?"☾":"☼";button.querySelector(".theme-label").textContent=light?"Dark mode":"Light mode";
 const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=light?"#dce3ec":"#0b1220";
}
applyTheme(localStorage.getItem(STORAGE_THEME)||"dark");
$("#theme-toggle").addEventListener("click",()=>{const next=document.documentElement.dataset.theme==="dark"?"light":"dark";localStorage.setItem(STORAGE_THEME,next);applyTheme(next);});
function updateProgress(){
 const count=QUESTS.filter(q=>completed.has(q.id)).length,percent=QUESTS.length?Math.round(count/QUESTS.length*100):0;
 $("#progress-label").textContent=percent+"%";$("#progress-fill").style.width=percent+"%";
 $("#progress-count").textContent=count+" of "+QUESTS.length+" listed steps completed";
 const next=QUESTS.find(q=>!completed.has(q.id));
 $("#next-gate").querySelector("h3").textContent=next?next.title:"All listed steps completed";
 $("#next-gate").querySelector("p").textContent=next?"Next unfinished step in the full journey: "+next.gate:"The current guide checklist is complete. Check for new game updates to continue.";
}
function renderRegionTiles(){
 const root=$("#region-grid");root.replaceChildren();
 const teyvat=document.createElement("article");teyvat.className="region-tile teyvat-tile";
 teyvat.innerHTML='<div class="region-tile-content"><span class="region-kicker">THE WORLD</span><h3>Teyvat</h3><p>A world where the seven elements flow and converge. Its ancient history, Archons, and mysteries connect every nation.</p><span class="tile-status">World overview · Coming later</span></div>';root.append(teyvat);
 REGION_ORDER.forEach((region,index)=>{
  const info=REGION_INFO[region],items=QUESTS.filter(q=>q.region===region),done=items.filter(q=>completed.has(q.id)).length;
  const tile=document.createElement("button");tile.type="button";tile.className="region-tile region-button";
  tile.style.setProperty("--tile-image",'url("'+info.image+'")');tile.setAttribute("aria-label","Open "+region+" story guide");
  tile.innerHTML='<div class="region-tile-content"><span class="region-kicker">REGION '+String(index+1).padStart(2,"0")+'</span><h3></h3><span class="region-subtitle"></span><p></p><span class="tile-progress"></span><span class="tile-open">Explore region <span aria-hidden="true">↗</span></span></div>';
  tile.querySelector("h3").textContent=region;tile.querySelector(".region-subtitle").textContent=info.subtitle;tile.querySelector("p").textContent=info.description;
  tile.querySelector(".tile-progress").textContent=done+" / "+items.length+" listed steps completed";
  tile.addEventListener("click",()=>openRegion(region));root.append(tile);
 });
}
function openRegion(region){
 selectedRegion=region;const info=REGION_INFO[region];$("#region-hub").hidden=true;$("#journey").hidden=false;
 $("#journey-title").textContent=region;$("#journey-description").textContent=info.subtitle+" — follow the recommended story route for this region.";
 $("#journey").style.setProperty("--region-image",'url("'+info.image+'")');$("#search").value="";$("#type-filter").value="all";
 render();window.scrollTo({top:$("#journey").getBoundingClientRect().top+window.scrollY-90,behavior:"smooth"});
}
function showRegionHub(){selectedRegion=null;$("#journey").hidden=true;$("#region-hub").hidden=false;renderRegionTiles();window.scrollTo({top:0,behavior:"smooth"});}
function render(){
 if(!selectedRegion)return;
 const term=$("#search").value.trim().toLowerCase(),type=$("#type-filter").value;
 const all=QUESTS.filter(q=>q.region===selectedRegion);
 const filtered=all.filter(q=>(type==="all"||q.type===type)&&[q.title,q.desc,q.region,q.chapter,q.note,q.gate].join(" ").toLowerCase().includes(term));
 const root=$("#timeline");root.replaceChildren();let lastChapter="";
 filtered.forEach(q=>{
  if(q.chapter!==lastChapter){const heading=document.createElement("div");heading.className="region-heading";const title=document.createElement("h3");title.textContent=q.chapter;const sub=document.createElement("span");sub.textContent=q.type;heading.append(title,sub);root.append(heading);lastChapter=q.chapter;}
  const card=document.createElement("article");card.className="quest-card"+(completed.has(q.id)?" done":"");
  const number=document.createElement("div");number.className="quest-number";number.textContent=String(all.indexOf(q)+1).padStart(2,"0");
  const main=document.createElement("div");main.className="quest-main";const meta=document.createElement("div");meta.className="quest-meta";
  const tag=document.createElement("span");tag.className="tag "+(q.type==="Archon Quest"?"archon":q.type==="Interlude"?"interlude":q.type==="Hidden Quest"?"hidden":"");tag.textContent=q.type;
  const chapter=document.createElement("span");chapter.className="tag";chapter.textContent=q.chapter;meta.append(tag,chapter);
  const title=document.createElement("h4");title.className="quest-title";title.textContent=q.title;
  const desc=document.createElement("p");desc.className="quest-desc";desc.textContent=q.desc;
  const detail=document.createElement("div");detail.className="quest-detail";const whyLabel=document.createElement("strong");whyLabel.textContent="Why here: ";
  const why=document.createElement("span");why.textContent=q.note;const startLabel=document.createElement("strong");startLabel.textContent="How to start: ";const start=document.createElement("span");start.textContent=q.start||q.gate;const gateLabel=document.createElement("strong");gateLabel.textContent="Unlock condition: ";
  const gate=document.createElement("span");gate.textContent=q.gate;detail.append(whyLabel,why,document.createElement("br"),startLabel,start,document.createElement("br"),gateLabel,gate);
  const source=document.createElement("a");source.className="quest-source";source.href=q.source;source.target="_blank";source.rel="noopener";source.textContent="Reference ↗";
  main.append(meta,title,desc,detail,source);
  const label=document.createElement("label");label.className="quest-check";const checkbox=document.createElement("input");checkbox.type="checkbox";checkbox.checked=completed.has(q.id);
  const checkText=document.createElement("span");checkText.textContent="Completed";
  checkbox.addEventListener("change",()=>{if(checkbox.checked)completed.add(q.id);else completed.delete(q.id);localStorage.setItem(STORAGE_PROGRESS,JSON.stringify([...completed]));card.classList.toggle("done",checkbox.checked);updateProgress();renderRegionTiles();});
  label.append(checkbox,checkText);card.append(number,main,label);root.append(card);
 });
 $("#empty-state").hidden=filtered.length>0;
 const index=REGION_ORDER.indexOf(selectedRegion),next=$("#next-region");
 if(index<REGION_ORDER.length-1){next.disabled=false;next.textContent="Proceed to "+REGION_ORDER[index+1]+" →";}
 else{next.disabled=true;next.textContent="You have reached the end of the regional journey";}
 updateProgress();
}
$("#back-to-regions").addEventListener("click",showRegionHub);
$("#next-region").addEventListener("click",()=>{const index=REGION_ORDER.indexOf(selectedRegion);if(index>=0&&index<REGION_ORDER.length-1)openRegion(REGION_ORDER[index+1]);});
$("#search").addEventListener("input",render);$("#type-filter").addEventListener("change",render);
prepareRegionImages();renderRegionTiles();updateProgress();

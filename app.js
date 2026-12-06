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
add("Natlan","Interlude Chapter · Act IV","Interlude","Paralogism","The Traveler returns to Natlan after the war and becomes involved in a mystery tied to an ancient device and the people connected to it.","A main-story interlude released between Natlan Acts V and VI. Complete it before continuing to A Space and Time for You.","Complete Chapter V: Act V \"Incandescent Ode of Resurrection\" and follow the in-game unlock prompt.","https://teyvatica.com/story/order");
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
add("Mondstadt","Character Story · Recommended Side Content","Story Quest","Draco Rubedo Chapter","Durin's story explores his identity and the nature of the life he has been given.","Recommended during the Nod-Krai era, after meeting the character in the main story.","Spend a Story Key and meet the in-game unlock requirements.","https://teyvatica.com/story/order");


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


const EXTRA_STORY_ROWS = `
Inazuma|Grus Nivis Chapter|Kamisato Ayaka — The Whispers of the Crane and the White Rabbit|Ayaka finds a name in her late mother’s notebook and asks the Traveler to help investigate it.|Unlock Grus Nivis Chapter in the Story Quest menu and follow the marker to Ayaka at the Kamisato Estate.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Mondstadt|Astrolabos Chapter|Mona — Beyond This World's Stars|Mona recruits the Traveler to retrieve a box for her master.|Unlock Astrolabos Chapter in the Story Quest menu, spend a Story Key, and follow the marker to Mona.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Mondstadt|Carmen Dei Chapter|Venti — Should You Be Trapped in a Windless Land|Venti borrows Lisa's device to investigate imaginary friends around Mondstadt.|Unlock Carmen Dei Chapter in the Story Quest menu and follow the marker to Venti.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Liyue|Fabulae Textile Chapter|Xingqiu — Bookworm Swordsman|Xingqiu asks for help finding a rare book and protecting its collector in Qingce Village.|Unlock Fabulae Textile Chapter in the Story Quest menu and follow the marker to Xingqiu in Liyue Harbor.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Mondstadt|Leo Minor Chapter|Jean — Master's Day Off|Jean's workload overwhelms her and the Traveler helps the Knights take over her duties.|Unlock Leo Minor Chapter in the Story Quest menu and follow the marker to Jean at the Knights of Favonius Headquarters.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Mondstadt|Lepus Chapter|Amber — Wind, Courage, and Wings|Amber's gliding-license exam turns into a chase after a criminal using a wind glider.|Unlock Lepus Chapter in the Story Quest menu and follow the marker to Amber in Mondstadt.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Mondstadt|Pavo Ocellus Chapter|Kaeya — Secret Pirate Treasure|Kaeya tells a story about a pirate treasure and asks the Traveler to help find it.|Unlock Pavo Ocellus Chapter in the Story Quest menu and follow the marker to Kaeya.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Mondstadt|Princeps Cretaceus Chapter|Albedo — Traveler Observation Report|Albedo studies the Traveler in Dragonspine as part of an experiment about life from another world.|Unlock Princeps Cretaceus Chapter in the Story Quest menu and follow the marker to Sucrose and Albedo in Dragonspine.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Mondstadt|Aphros Delos Chapter|Eula — The Spindrift Shall Never Return to the Sea|Jean asks the Traveler to investigate a Lawrence Clan member suspected of dealing with the Fatui.|Unlock Aphros Delos Chapter in the Story Quest menu and follow the marker to Jean and Amber.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Mondstadt|Lupus Majoris Chapter|Varka — To Those Who Embark on the Expedition|Varka and the Knights return from their expedition, but a new threat follows them home.|Unlock Lupus Majoris Chapter in the Story Quest menu and follow the marker to Varka in Mondstadt.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Mondstadt|Lepus Miles Chapter|Lohen — A Knight's Legacy|Lohen is preparing to inherit a knightly title when strange monsters appear near Dornman Port.|Unlock Lepus Miles Chapter in the Story Quest menu and follow the marker to Lohen near Dornman Port.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Liyue|Sinae Unicornis Chapter|Ganyu — Sea of Clouds, Sea of People|Ningguang's secretaries ask the Traveler to find Ganyu at Jueyun Karst.|Unlock Sinae Unicornis Chapter in the Story Quest menu and follow the marker to Ganyu at Jueyun Karst.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Liyue|Alatus Chapter|Xiao — Butterfly's Dream|A masked man near Wangshu Inn claims to be an adeptus and grants wishes for a price.|Unlock Alatus Chapter in the Story Quest menu and investigate the masked man near Wangshu Inn.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Liyue|Papilio Charontis Chapter|Hu Tao — Yet the Butterfly Flutters Away|The Traveler helps Hu Tao investigate a missing spirit connected to the Wangsheng Funeral Parlor.|Unlock Papilio Charontis Chapter in the Story Quest menu and follow the marker to Hu Tao.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Liyue|Umbrabilis Orchis Chapter|Yelan — Calculated Gambit|Yelan assesses candidates for the next Tianshu of the Liyue Qixing.|Unlock Umbrabilis Orchis Chapter in the Story Quest menu and follow the marker to Liyue Harbor.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Liyue|Lagenaria Chapter|Baizhu — The Heart of Healing|A boy asks Bubu Pharmacy to help find his sick father, bringing Baizhu into the case.|Unlock Lagenaria Chapter in the Story Quest menu and follow the marker to Bubu Pharmacy in Liyue Harbor.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Liyue|Grus Serena Chapter|Xianyun — A Thousand Moonlit Miles|Cloud Retainer takes human form as Xianyun and helps a young girl recover her grandmother's memories.|Unlock Grus Serena Chapter in the Story Quest menu and follow the marker to Xianyun in Liyue Harbor.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Inazuma|Carassius Auratus Chapter|Yoimiya — Dreamlike Timelessness|Yoimiya helps a wanted man escape Inazuma while the Sakoku Decree remains in force.|Unlock Carassius Auratus Chapter in the Story Quest menu and follow the marker to Yoimiya in Inazuma City.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Inazuma|Dracaena Somnolenta Chapter|Kokomi — Warriors' Dreams Like Spring Grass Renewing|Kokomi invites the Traveler to Watatsumi Island after the war, but rumors threaten the peace.|Unlock Dracaena Somnolenta Chapter in the Story Quest menu and follow the marker to Watatsumi Island.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Inazuma|Taurus Iracundus Chapter|Arataki Itto — The Evil Spirit's Whispers|Itto's confession to theft and kidnapping hides a different story.|Unlock Taurus Iracundus Chapter in the Story Quest menu and follow the marker to the Tenryou Commission's investigation.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Inazuma|Divina Vulpes Chapter|Yae Miko — The Great Narukami Offering|A wish-granting light novel draws Yae Miko into an investigation around the Yae Publishing House.|Unlock Divina Vulpes Chapter in the Story Quest menu and follow the marker to Yae Publishing House.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Inazuma|Cypressus Custos Chapter|Kamisato Ayato — The Firmiana Leaf Falls|Ayato investigates a surprise wedding between the heirs of two Inazuma commissions.|Unlock Cypressus Custos Chapter in the Story Quest menu and follow the marker to the Kamisato Estate.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Inazuma|Acer Palmatum Chapter|Kazuha — A Strange and Friendless Road|A stranger using Kazuha's sword style appears, drawing him into a mystery about his clan.|Unlock Acer Palmatum Chapter in the Story Quest menu and follow the marker to Kazuha in Inazuma.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Inazuma|Tapirus Somniator Chapter|Yumemizuki Mizuki — The Long Night's Rest|Mizuki investigates a rival therapist whose promises are disrupting an Inazuma City bathhouse.|Unlock Tapirus Somniator Chapter in the Story Quest menu and follow the marker to Mizuki in Inazuma City.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Fontaine|Cisoria Chapter|Chiori — When They Talk About Tonight|Chiori faces a smear campaign against her fashion house before Fontaine Fashion Week.|Unlock Cisoria Chapter in the Story Quest menu and follow the marker to Chiori in Fontaine.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Sumeru|Vulpes Zerda Chapter|Tighnari — The Unanswerable Problems|Tighnari investigates an unusual contamination in Avidya Forest with the Traveler.|Unlock Vulpes Zerda Chapter in the Story Quest menu and follow the marker to Gandharva Ville.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Sumeru|Lupus Aureus Chapter Act I|Cyno — Sands of Solitude|Cyno investigates a Canned Knowledge smuggling ring that reaches into the desert.|Unlock Lupus Aureus Chapter in the Story Quest menu and follow the marker to Sumeru City.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Sumeru|Lupus Aureus Chapter Act II|Cyno — Oathkeeper|A threat letter sent to Cyno's old teacher leads the investigation to the Temple of Silence and Cyno's past.|Unlock Act II through the Story Quest menu and follow the marker to Cyno.|Complete Cyno's first Story Quest act and meet the menu requirements.
Sumeru|Lotos Somno Chapter|Nilou — To the Wise|Nilou fights an Akademiya order that threatens to close the Zubayr Theater.|Unlock Lotos Somno Chapter in the Story Quest menu and follow the marker to the Zubayr Theater.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Sumeru|Sapientia Oromasdis Chapter Act II|Nahida — Homecoming|A talking Fungus leads Nahida and the Traveler toward a promise she cannot remember making.|Unlock Nahida's second Story Quest act in the Story Quest menu and follow the marker to Nahida.|Complete Nahida's first Story Quest act and meet the menu requirements.
Sumeru|Vultur Volans Chapter|Alhaitham — The Illusions of the Mob|A frightened scholar asks the Matra for help, drawing Alhaitham into an investigation.|Unlock Vultur Volans Chapter in the Story Quest menu and follow the marker to the Akademiya.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Sumeru|Mantichora Chapter|Dehya — Lionsblood|Dehya investigates a violent Eremite brigade led by her father.|Unlock Mantichora Chapter in the Story Quest menu and follow the marker to Sumeru City.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Fontaine|Felis Fuscus Chapter|Lyney — The Forgotten Thief|A warning letter announces that the Phantom Weasel has returned, and Lyney investigates the old case.|Unlock Felis Fuscus Chapter in the Story Quest menu and follow the marker to Lyney in the Court of Fontaine.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Fontaine|Diluvies Chapter|Neuvillette — The Remains of the Past Day|A threatening letter to a Melusine brings Neuvillette into an investigation tied to an old event.|Unlock Diluvies Chapter in the Story Quest menu and follow the marker to Palais Mermonia.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Fontaine|Cerberus Chapter|Wriothesley — Reborn in the Land of Grievances|A workday in the Fortress of Meropide turns into an investigation involving the Beret Society.|Unlock Cerberus Chapter in the Story Quest menu and follow the marker to Wriothesley at the Fortress.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Fontaine|Rosa Multiflora Chapter|Navia — Light Guiding Ceremony|Navia rebuilds Poisson while an old feud threatens the Spina di Rosula.|Unlock Rosa Multiflora Chapter in the Story Quest menu and follow the marker to Navia in Poisson.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Fontaine|Rapperia Chapter|Clorinde — A Swordmaster's Path Is Paved With Broken Blades|Clorinde invites the Traveler to playtest a tabletop roleplaying script with friends.|Unlock Rapperia Chapter in the Story Quest menu and follow the marker to Clorinde in Fontaine.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Fontaine|Nereides Chapter|Sigewinne — A Visitor From the Fortress of Meropide|Sigewinne investigates a case involving prisoners whose identities seem to have changed.|Unlock Nereides Chapter in the Story Quest menu and follow the marker to Sigewinne in the Court of Fontaine.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Sumeru|Pomum de Ambra Chapter|Emilie — The Case of the Strange Perfume|Emilie travels to Port Ormos to investigate a rare flower and a murder case.|Unlock Pomum de Ambra Chapter in the Story Quest menu and follow the marker to Emilie in Port Ormos, Sumeru.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Fontaine|Dulciaria Structura Chapter|Escoffier — The Perfect Dish|A staff dispute at Hotel Debord turns into a cook-off over the restaurant's legendary cake.|Unlock Dulciaria Structura Chapter in the Story Quest menu and follow the marker to Hotel Debord.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
Natlan|People of the Springs Tribal Chronicle|Mualani — Where the Springs Return|Mualani and the Traveler set out for a legendary island that tests trust.|Open the Tribal Chronicles menu, unlock the People of the Springs chronicle, and follow the marker to the tribe.|Check the Tribal Chronicles menu for Adventure Rank and prerequisite requirements.
Natlan|Scions of the Canopy Tribal Chronicle|Kinich — Yupanqui's Turnfire|Kinich's tribe prepares for the Turnfire rite as the Traveler meets a mysterious visitor.|Open the Tribal Chronicles menu, unlock the Scions of the Canopy chronicle, and follow the marker to the tribe.|Check the Tribal Chronicles menu for Adventure Rank and prerequisite requirements.
Natlan|Children of Echoes Tribal Chronicle|Xilonen — A Prayer for Blessings, Told to Crested Peaks|Xilonen investigates strange Blazegem Inscriptions made by her former mentor.|Open the Tribal Chronicles menu, unlock the Children of Echoes chronicle, and follow the marker to the tribe.|Check the Tribal Chronicles menu for Adventure Rank and prerequisite requirements.
Natlan|Masters of the Night-Wind Tribal Chronicle|Citlali — Memories Flowing With Color|The Traveler is appointed as a scroll-weaver and meets the shaman Citlali.|Open the Tribal Chronicles menu, unlock the Masters of the Night-Wind chronicle, and follow the marker to the tribe.|Check the Tribal Chronicles menu for Adventure Rank and prerequisite requirements.
Natlan|Flower-Feather Clan Tribal Chronicle|Chasca — Of Fading Flowers and Falling Feathers|Chasca investigates attacks on merchants and a conflict between humans and qucusaurs.|Open the Tribal Chronicles menu, unlock the Flower-Feather Clan chronicle, and follow the marker to the tribe.|Check the Tribal Chronicles menu for Adventure Rank and prerequisite requirements.
Natlan|Collective of Plenty Tribal Chronicle|Varesa — Mushroom Realm Mystery|Varesa introduces the Traveler to her tribe's orchard and strange talking mushrooms.|Open the Tribal Chronicles menu, unlock the Collective of Plenty chronicle, and follow the marker to the tribe.|Check the Tribal Chronicles menu for Adventure Rank and prerequisite requirements.
Nod-Krai|Alcyon Chapter|Linnea — Up! Toward Homecoming Wings|A companion-animal championship leads Linnea to investigate a rival and her own origins.|Unlock Alcyon Chapter in the Story Quest menu and follow the marker to Linnea at the Frostmoon Enclave.|Check the Story Quest menu for Adventure Rank and prerequisite requirements.
`.trim().split("\n").map(line => line.split("|"));
EXTRA_STORY_ROWS.forEach(([region,chapter,title,desc,start,gate]) => {
  if (QUESTS.some(q => q.title === title)) return;
  addGuide(region,"Character Story · "+chapter,"Story Quest",title,desc,"Character story recommended in its narrative window; optional unless an in-game prerequisite explicitly says otherwise.",start,gate,"https://teyvatica.com/story/sq");
});


const LATE_WORLD_QUESTS = [
["Inazuma","Enkanomiya","From Dusk to Dawn in Byakuyakoku","The main Enkanomiya exploration chain that opens the ancient underground realm and its Dainichi Mikoshi.","Speak with Tsuyuko at Sangonomiya Shrine after completing The Moon-Bathed Deep.","Complete The Moon-Bathed Deep and follow the Enkanomiya entry sequence.","https://genshin-impact.fandom.com/wiki/From_Dusk_to_Dawn_in_Byakuyakoku"],
["Inazuma","Enkanomiya","Hyperion's Dirge","A series of offerings and trials that reveals the story of Aberaku and the construction of the Dainichi Mikoshi.","Find Aberaku's remains at the marked offering sites in Enkanomiya and complete the three inquiries.","Unlock Enkanomiya and collect the required offerings for each site.","https://genshin-impact.fandom.com/wiki/Hyperion%27s_Dirge"],
["Nod-Krai","Lempo Isle","Colors of Emptiness","A three-part quest in the Nothing Passage that follows two glowing orbs and a soldier's notes.","Follow the red and blue orbs at the northern and southern ends of Nothing Passage on Lempo Isle.","Reach Lempo Isle and investigate the two ends of the marked passage.","https://teyvatica.com/story/wq"],
["Nod-Krai","Hiisi Island","Echoes of an Unfinished Past","The closing quest of Polkka Beneath the Moon's Oracle, opening the sealed Court of the First Edict.","Follow Verna to the Court of the First Edict near the Light-Bathed Platform.","Complete the preceding Polkka Beneath the Moon's Oracle quest stages and open the ancient court.","https://teyvatica.com/story/wq"]
];
LATE_WORLD_QUESTS.forEach(([region,area,title,desc,start,gate,source])=>{
 if(QUESTS.some(q=>q.title===title&&q.region===region)) return;
 addGuide(region,"World Story · "+area,"World Quest",title,desc,"Major regional side story; complete it in the region's narrative window.",start,gate,source);
});
const LATE_STORY_QUESTS = [
["Liyue","Historia Antiqua · Act II","Zhongli — No Mere Stone","A commission to find missing miners leads Zhongli and the Traveler to an old friend.","Unlock Zhongli's second Story Quest act in the Story Quest menu and follow the marker to the missing-miner investigation.","Complete Historia Antiqua Act I and meet the menu requirements."],
["Sumeru","Sapientia Oromasdis · Act II","Nahida — Homecoming","A talking Fungus leads Nahida and the Traveler toward a promise she cannot remember making.","Unlock Nahida's second Story Quest act in the Story Quest menu and follow the marker to Nahida.","Complete Nahida's first Story Quest act and meet the menu requirements."],
["Liyue","Lantern Rite Story","A Lanternlit Ode to the Silver Moon","A permanent Lantern Rite story involving Zhongli and the White Horse Adeptus.","Open the permanent Story Quest entry and follow its marker to the Liyue Lantern Rite story.","Check the Story Quest menu for its permanent unlock and prerequisites."],
["Natlan","Sunspray Summer Resort","Sunspray Summer Resort","A permanent summer story about a holiday resort in Natlan and a changing photo album.","Open the permanent Story Quest entry and follow its marker to the resort in Natlan.","Check the Story Quest menu for its permanent unlock and prerequisites."],
["Fontaine","Sunny Summer Fontinalia","Sunny Summer Fontinalia","A permanent Fontaine festival story involving two film crews and an aquarium aboard the Wingalet.","Open the permanent Story Quest entry and follow its marker to the Wingalet and Fontaine's festival locations.","Check the Story Quest menu for its permanent unlock and prerequisites."],
["Natlan","Crystallina Chapter","Skirk — Crystallina Chapter","A stolen piece of the Traveler's soul leads Skirk to take them into the Abyss.","Open Crystallina Chapter in the Story Quest menu and follow the marker to Skirk.","Check the Story Quest menu for Adventure Rank and prerequisite requirements."]
];
LATE_STORY_QUESTS.forEach(([region,chapter,title,desc,start,gate])=>{
 if(QUESTS.some(q=>q.title===title&&q.region===region)) return;
 addGuide(region,"Character Story · "+chapter,"Story Quest",title,desc,"Permanent character or festival story; recommended in its narrative window.",start,gate,"https://teyvatica.com/story/sq");
});


const HANGOUT_ROWS = [
["Mondstadt","Barbara","Wellspring of Healing","Barbara's invitation story follows a day spent helping the Deaconess and the people she cares for."],
["Liyue","Beidou","When the Crux Shines Bright","Beidou invites the Traveler aboard the Crux and introduces them to her crew."],
["Mondstadt","Bennett","Fantastic Voyage","Bennett's unlucky adventures take the Traveler through a series of branching expeditions."],
["Liyue","Chongyun","Signs of Evil","The exorcist Chongyun investigates rumors of evil spirits around Liyue."],
["Mondstadt","Diona","The Cat and the Cocktail","Diona asks the Traveler to help her make drinks that will ruin Mondstadt's taverns."],
["Sumeru","Faruzan","A Confounding Conundrum","Faruzan asks for help with a research problem and a difficult student."],
["Inazuma","Gorou","The Canine General's Special Operations","Gorou asks the Traveler to help with a secret operation and his public image."],
["Mondstadt","Kaeya","Shenanigans and Sweet Wine","Kaeya's invitation turns into a day of errands, old acquaintances, and stories around Mondstadt."],
["Sumeru","Kaveh","The Pendulum of Weal and Woe","Kaveh's financial troubles lead the Traveler through several possible solutions."],
["Inazuma","Kuki Shinobu","The Gang's Daily Deeds","Shinobu asks the Traveler to help manage the Arataki Gang's latest problems."],
["Sumeru","Layla","Ever Silent Stars","Layla's research and sleepwalking lead to several possible explanations for her mysterious helper."],
["Fontaine","Lynette","Checks & Cats","Lynette invites the Traveler to help with a set of tests and a mystery involving her work."],
["Liyue","Ningguang","The Jade Chamber's Returning Guest","Ningguang invites the Traveler to help with the Jade Chamber and its many visitors."],
["Mondstadt","Noelle","Chivalric Training","Noelle asks the Traveler to help her train and prepare for the Knights of Favonius."],
["Mondstadt","Noelle","Knightly Exam Prep","Noelle travels to Liyue to prepare for the next stage of her knightly ambitions."],
["Inazuma","Sayu","Yoohoo Art: Seichou no Jutsu","Sayu asks for help with a mission and her constant struggle to get enough sleep."],
["Inazuma","Shikanoin Heizou","Trap 'Em by Storm","Heizou asks the Traveler to help investigate a mystery involving missing people and missing items."],
["Inazuma","Thoma","A Housekeeper's Daily Chores","Thoma invites the Traveler to help with the Yashiro Commission's domestic affairs."],
["Liyue","Yun Jin","A Song That Knows Grace","Yun Jin asks the Traveler to help with a performance and a story about opera."]
];
HANGOUT_ROWS.forEach(([region,character,title,desc])=>{
 addGuide(region,"Hangout Event · "+character,"Hangout Event",character+" — "+title,desc,"Branching character story with multiple endings; replay branches from the Hangout route map.", "Open Paimon's Menu → Quests → Story Quests → Hangout Events, select "+character+", then choose Act I"+(title==="Knightly Exam Prep"?" (Act II)":"")+" and follow the route map.","Adventure Rank 26 or above, 2 Story Keys per act, and the character-specific Archon/Story Quest prerequisites shown in the Hangout menu.","https://genshin-impact.fandom.com/wiki/Hangout_Event");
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

const STORAGE_STEP_PROGRESS = "polaris-teyvat-step-progress";
const stepProgress = new Set(JSON.parse(localStorage.getItem(STORAGE_STEP_PROGRESS) || "[]"));
const QUEST_STEP_GUIDES = {
 "prologue-1":[
  "Follow Paimon along the shoreline and complete the movement tutorial.",
  "Activate the Teleport Waypoint, then follow Paimon to the cliff and climb to the top.",
  "Follow the path toward Mondstadt and meet Paimon at the overlook.",
  "Swim to the island in Starfell Lake and interact with the Statue of The Seven to receive Anemo.",
  "Complete the Elemental Skill and Elemental Burst tutorials by defeating the Pyro Slimes.",
  "Continue through Whispering Woods toward Mondstadt.",
  "Investigate the glowing Crimson Crystal after the scene with Paimon.",
  "Continue toward Mondstadt and meet Amber.",
  "Use Amber's charged shots to defeat the airborne slimes, then follow her to the nearby Teleport Waypoint.",
  "Clear the Hilichurl camp with Amber and speak with her.",
  "Enter Mondstadt and meet Amber at the fountain plaza.",
  "Complete the gliding tutorial and fend off Stormterror during the attack.",
  "Go to the Knights of Favonius Headquarters and speak with Jean and Lisa.",
  "Meet Amber at the Temple of the Falcon, speak with her, then enter and complete the domain.",
  "Meet Kaeya at the Temple of the Wolf, speak with him, then enter and complete the domain.",
  "Meet Lisa at the Temple of the Lion, speak with her, then enter and complete the domain to finish the Prologue's first act."
 ],
 "prologue-2":[
  "Reach Adventure Rank 10, then go to the fountain plaza near Mondstadt's cathedral to begin the next chapter.",
  "Attend the Knights of Favonius meeting, then leave the headquarters and speak with Paimon.",
  "Use Elemental Sight to follow the trail and investigate the disturbance.",
  "Find and speak with Venti.",
  "Meet Venti at the Anemo Statue of The Seven and defeat the Eye of the Storm.",
  "Go to the Cathedral and continue the conversation about the Holy Lyre.",
  "Wait until night (18:00–06:00) and enter the Cathedral's basement.",
  "Avoid the guards and escape the Cathedral.",
  "Use the glider to escape toward the marked destination before time runs out.",
  "After the tavern scene, return to the tavern between 00:00 and 06:00.",
  "Go to the Fatui hideout south of Mondstadt and retrieve the Holy Lyre der Himmel.",
  "Return to the tavern and continue the conversation with Venti.",
  "Select Fallen Tears in the quest menu and clear the challenge at Thousand Winds Temple.",
  "Select Hidden Tears and complete the marked ruin challenge.",
  "Select Stolen Tears and complete the challenge at the Eclipse Tribe camp in Dadaupa Gorge.",
  "Go to Dawn Winery, then continue to Starsnatch Cliff and follow the final quest markers."
 ],
 "prologue-3":[
  "Reach Adventure Rank 18, then go to Dawn Winery and speak with the group.",
  "Follow the marker and defeat the Abyss Mage's attackers.",
  "Travel to the entrance of Stormterror's Lair and defeat the enemies blocking the approach.",
  "Enter the lair and follow the route through the ruins toward the tower.",
  "Use the wind currents and climb the ruined structure to reach the top of the tower.",
  "Investigate the seal and speak with Venti to learn how the light actuators work.",
  "Activate the three remaining light actuators around Stormterror's Lair. Collect the nearby light orbs and bring them to each actuator; the three sites can be completed in any order.",
  "Return to the top of the tower after all three seals are broken.",
  "Enter the domain and confront Stormterror (Dvalin). Complete the aerial phase, then defeat him in the domain.",
  "Return to Mondstadt and speak with Amber, then check in with Cyrus, Nimrod, and Grace.",
  "Go to Good Hunter, speak with Kaeya, and sit with Amber when prompted.",
  "Go to the Cathedral and speak with Barbara, Jean, and Venti.",
  "Leave the Cathedral and meet Venti at the Statue of The Seven in Windrise to conclude the act."
 ],
 "tatara-tales":[
  "At Kujou Encampment, speak with Toranosuke and Miyuki about the situation at Tatarasuna.",
  "Find Xavier at the marked location near the Mikage Furnace.",
  "Inspect the three marked rifts around the Mikage Furnace. Resolve the local obstacle at each site, then report back to Xavier.",
  "Obtain the Kamuijima Cannon Map and activate the three cannons.",
  "Use the cannons to destroy the marked barriers/rifts, then report back to Xavier.",
  "Defeat the Fatui who confront you and speak with Xavier.",
  "Approach the Mikage Furnace and photograph the storage device when prompted.",
  "Return to Xavier and submit the photograph. The next stage, Priority Investigation, becomes available after the daily reset."
 ],
 "aranyaka":[
  "Find Rana being attacked by monsters in Avidya Forest and defeat the attackers.",
  "Follow Rana and clear the first Withering Zone: summon a Dendrograna, destroy the Withering Branches, defeat the enemies, then destroy the Tumor of the Withering.",
  "Travel with Rana to Vimara Village and speak with the people she introduces.",
  "Leave the village with Rana and clear the next marked Withering Zone.",
  "Go to the Spinocrocodile area and defeat the required creatures.",
  "Follow Rana to the camp. Collect 3 pieces of firewood nearby.",
  "Return to Rana, light the campfire with Pyro, and continue the conversation.",
  "Rest or adjust the in-game clock to the following morning when the quest asks you to.",
  "Return to Vimara Village, then follow the quest marker into the cave to look for Iotham.",
  "Defeat the Fatui inside the cave and proceed deeper.",
  "Attempt to clear the Withering Zone in the cave, then return to Vimara Village and escort Iotham.",
  "Follow the strange traces to Rana and interact with the scene to finish Part I."
 ],
 "ancient-colors":[
  "Find Mamere near the Statue of The Seven in Elynas and rescue her from the Eremites.",
  "Follow Mamere and dive through the underwater route into Merusea Village.",
  "Speak with Mamere and visit her house.",
  "Examine the sparkling points around the house until the scene advances.",
  "Follow the quest marker to the first ore site and use the nearby Prisms of Eremite to resonate with the ore.",
  "Travel to the next marked ore site and repeat the prism-resonance puzzle.",
  "Return to Mamere's house and watch the scene.",
  "Defeat the Eremites who arrive, then continue following Mamere's directions."
 ],
 "the-moon-bathed-deep":[
  "Speak with Tsuyuko near Sangonomiya Shrine on Watatsumi Island.",
  "Visit the locations of the Eye, Fang, Fin, and Tail seals as marked by the quest.",
  "At each shrine, read the stone tablet and complete its specific puzzle or combat objective.",
  "Return to Tsuyuko after all four shrine seals have been dealt with.",
  "Follow the marker to the entrance to Enkanomiya and complete the final interaction."
 ],
 "sacred-sakura-cleansing-ritual":[
  "In Konda Village, speak with the mysterious shrine maiden near the fox statue.",
  "Use the Ward on the small kitsune statue and investigate the barrier clue.",
  "Question villagers in Konda and collect the three pieces of evidence.",
  "Obtain the Old Key, open the well, and descend into the cave.",
  "Use the Ward at the shrine and solve the 5-node pattern: set the central node to 1, then match the order shown by the glowing symbols.",
  "Report back to the shrine maiden and continue the cleansing tasks at the marked locations.",
  "Complete the Araumi, Chinju Forest, and Kamisato Estate barrier rituals, then return for the final cleansing at Mt. Yougou."
 ],
 "golden-slumber":[
  "Speak with Bonifaz in Aaru Village to accept the desert expedition.",
  "Follow the trail and meet the expedition members near the ruins.",
  "Travel with the group into the ruins and follow the navigation markers.",
  "Use the Scarlet Sand Slate's clearance mechanics when prompted to open sealed devices and doors.",
  "Complete the ruin mechanisms and continue deeper until the group reaches the underground chambers.",
  "Resolve the final ruin sequence and return to the surface with the expedition."
 ],
 "the-dirge-of-bilqis":[
  "After meeting the unlock requirements, speak with Katheryne in Sumeru City and follow the marker to the Tanit Camps.",
  "Meet Jeht and the Tanit tribe, then travel with Jeht toward the temple ruins.",
  "Follow the quest markers through the ruins and solve the mechanisms that open the route forward.",
  "Acquire the Jinni in the Magic Bottle and use its power where the quest indicates.",
  "Continue through the temples and underground areas toward the Eternal Oasis.",
  "Complete the final objective at the Eternal Oasis and return to the Tanit Camps when directed."
 ],

 "through-the-mists":[
  "Speak with Katheryne at the Inazuma Adventurers' Guild, then travel to Tsurumi Island with Kama.",
  "Meet Ruu and follow the quest marker through the fog to the ceremonial site.",
  "Locate the Thunderbird Perch and speak with the people gathered around it.",
  "Strike the perch until it releases energy orbs, then search the nearby area and destroy the scattered orbs.",
  "Repeat the perch-cleansing task at the other marked locations on the island.",
  "Return to the ceremonial site and speak with Ruu.",
  "After the quest's daily-reset interval, return to Katheryne and continue with the next chapter."
 ],
 "from-dusk-to-dawn-in-byakuyakoku":[
  "Complete The Still Water's Flow and follow Tsuyuko's directions to the entrance.",
  "Find the five Key Sigils around the marked areas and activate the matching seals.",
  "Open the gate to Tokoyo and descend into Enkanomiya.",
  "Follow the route through the abandoned structures and activate the waypoints as you explore.",
  "Complete The Subterranean Trials of Drake and Serpent: investigate the three locations and retrieve the required golden bridle and bloodbranch coral.",
  "Use the Whitenight and Evernight mechanisms when the quest requires a different time state.",
  "Finish the Dainichi Mikoshi sequence and report back to the quest marker."
 ],
 "the-wild-fairy-of-erinnyes":[
  "At Marcotte Station, interact with the Carved Stone Tablet beside the fountain to begin the quest.",
  "Travel to Foggy Forest Path and solve the three Harmonious Reed Pipe puzzles around the central tree.",
  "Follow the quest marker to the next altar and use the Xenochromatic Fontemer abilities to clear contaminated bacterial mats.",
  "Collect the first Teardrop Key after completing the local puzzle and speak with Pahsiv.",
  "Repeat the cleansing and bubble-puzzle tasks at the other marked locations to obtain the remaining Teardrop Keys.",
  "Return to the fountain at Marcotte Station and place all three Teardrop Keys into their matching statues.",
  "Enter the passage beneath the fountain and follow the route to the Roots of Erinnyes.",
  "Use the Xenochromatic Ball Octopus ability to clear the smaller contaminants, then destroy the Root-Consuming Tumor.",
  "Defeat the Rifthounds and speak with Pahsiv to finish the quest."
 ],
 "unfinished-comedy":[
  "Enter the Fortress of Meropide in the Liffey Region and speak with the people marked by the quest pointer until you meet Darcy.",
  "Go with Darcy to see Estienne, then speak with Lanoire.",
  "Accompany Lanoire around the Fortress, including the cafeteria and Rag and Bone Shop.",
  "Find Caterpillar in the Dormitory area and speak with him.",
  "Earn the required Credit Coupons by completing the linked Scenes from Life in Meropide quests and the marked activities.",
  "Return to the usual meeting place when instructed and continue the story with Lanoire and Caterpillar.",
  "For An Eye for an Eye, leave the Fortress and defeat the enemies at the marked location.",
  "Sneak through the Abandoned Production Zone. Use the searchlight and loudspeaker to distract guards rather than being spotted.",
  "Operate the drive valve and gear mechanism to open the route to the Geode Mine Shaft.",
  "Retrieve the energy storage device, power the research terminals, and disable the seals along the route.",
  "Leave the Fortress, meet Lanoire and Caterpillar, and bring Lanoire back to her family."
 ],
 "the-chasm-delvers":[
  "Speak with Muning near the entrance to The Chasm and accept the investigation.",
  "Meet the miners and complete the surface-side tasks to obtain access to the Underground Mines.",
  "Activate the mechanism that removes the seal on the Chasm's entrance.",
  "Enter the Underground Mines and follow the quest markers to investigate the strange dark mud.",
  "Locate the missing exploration team members and activate the required teleport waypoints.",
  "Continue through the connected sub-quests, clear the obstacles, and report your findings to the expedition team."
 ]
 ,
 "chapter-1-1":[
  "Travel to Liyue Harbor and speak with Guanhai, Linlang, and Bolai after the opening conversation with Paimon.",
  "Go to Yujing Terrace, pray at the marked spot, and join the crowd to witness the Rite of Descension.",
  "Escape the Millelith patrol and meet Childe, then speak with him again at the Northland Bank.",
  "Travel to Jueyun Karst and meet the adepti; fend off the Millelith and speak with Moon Carver.",
  "Go to Wangshu Inn, find Xiao on the terrace, and ask the inn's staff about him.",
  "Prepare a Delicious Satisfying Salad in the kitchen and speak with Smiley Yanxiao.",
  "Ask Verr Goldet for help, inspect the painting, and find a viewpoint where the Witness Sigil is visible as a complete image.",
  "Chase the apparition, defeat the Ruin Hunter, then speak with Dusky Ming and report back to Smiley Yanxiao.",
  "Return to Xiao and travel to the Mountain Shaper's area.",
  "Speak with Li Ding, break the amber trapping the person on the mountain road, and speak with Li Ding and Li Dang.",
  "Meet Mountain Shaper, then search for Cloud Retainer and locate the three food-offering traces.",
  "Prepare and offer Delicious Jewelry Soup, Mora Meat, and Matsutake Meat Rolls at the marked offering spots.",
  "Speak with Cloud Retainer, then return to Liyue Harbor and find Childe."
 ],
 "chapter-1-2":[
  "Wait until the following day and speak with the bank staff, then find Childe.",
  "Enter the Liuli Pavilion and speak with Zhongli outside.",
  "Buy Noctilucous Jade, then travel to the giant cooking pot used by the Meaty Tribe.",
  "Defeat the Hilichurls guarding the pot and use Pyro to light it; defeat the attackers and light it again when prompted.",
  "Return to Liyue Harbor and speak with Shitou to present the Noctilucous Jade.",
  "Purchase Silk Flowers, then ask Lan, Qiming, and Ying'er for advice.",
  "Meet Ying'er, fetch water, and process the Silk Flowers as instructed.",
  "Offer the prepared perfumes at the Statue of the Seven.",
  "Visit Madame Ping, enter her teapot space, and retrieve the Cleansing Bell.",
  "Return to Madame Ping and place the perfume and Cleansing Bell at the marked locations.",
  "Purchase kites and find the three workers needed for the Rite of Parting preparations.",
  "Speak with Childe, then go to Bubu Pharmacy and talk to Qiqi.",
  "Find and inspect the Guizhong Ballista; collect the spare parts at the military supply post and repair it.",
  "Defeat the Treasure Hoarders, return to Bubu Pharmacy, and speak with Qiqi.",
  "Place the Everlasting Incense, then advance the clock to 18:00–23:00 when instructed.",
  "Go to the Third-Round Knockout and sit beside Zhongli."
 ],
 "chapter-1-3":[
  "Climb Mt. Tianheng and watch the cutscene.",
  "Activate the clover wind mechanism with an Anemo attack, then ride the updraft to the floating island.",
  "Travel to the fort with the ballista and defeat the three waves of enemies.",
  "Go to the swamp, defeat the large Hydro Slime, and rescue the trapped man by defeating the Treasure Hoarders and taking their key.",
  "Travel to Mingxing Jewelry, then follow the marker to enter the Jade Chamber.",
  "Speak with Ningguang, follow the next destination, and examine the box containing talismans.",
  "Go to Dihua Marsh, speak with Zhongli, and defeat the Whopperflowers.",
  "Return to Liyue Harbor and enter the Golden House domain; defeat Childe through his successive phases.",
  "Defend the Guizhong Ballista against the attacking waves, prioritizing enemies while monitoring the ballista's HP.",
  "Speak with Zhongli in Liyue Harbor, then go to Yujing Terrace to conclude the act."
 ],
 "we-will-be-reunited":[
  "Go to the Adventurers' Guild in Liyue Harbor and speak with Ganyu and Lan.",
  "Enter the domain and follow the route through the ruins, defeating the enemies and confronting the Abyss Herald.",
  "Follow the Herald's trail and continue the investigation at the marked locations.",
  "Travel to the Cathedral in Mondstadt and speak with Barbara.",
  "Meet Dainsleif and accompany him to Wolvendom; defeat the monsters at the marked sites.",
  "Confront the Abyss Herald again, then travel to Stormterror's Lair and inspect the Ruin Guard.",
  "Enter the ruins and cross the bubble traps; keep moving when the temporary platforms begin to collapse.",
  "Reach the final chamber and fight the Abyss Herald to complete the quest."
 ]
 ,
 "the-crane-returns-on-the-wind":[
  "Travel to Liyue Harbor and speak with the marked NPCs about the Jade Chamber's return.",
  "Meet Shenhe and accompany her through the preparations for the construction project.",
  "Collect the materials requested by the artisans and deliver them to the marked locations.",
  "Help the group resolve the issues affecting the construction work, following each new marker.",
  "Travel to the designated mountain area and gather the materials needed for the final preparations.",
  "Return to Liyue Harbor and attend the reopening of the Jade Chamber.",
  "Join the defense against the incoming threat and complete the final combat sequence."
 ],
 "the-immovable-god-and-the-eternal-euthymia":[
  "Speak with Katheryne in Liyue Harbor and board the ship bound for Inazuma.",
  "Arrive at Ritou and meet the officials; complete the local introduction and obtain permission to leave the port.",
  "Meet Thoma and explore Inazuma City, visiting the marked locations and speaking with the residents.",
  "Witness the Vision Hunt Decree ceremony, then escape the confrontation and follow the escape route.",
  "Travel to the resistance's base on Watatsumi Island and meet Sangonomiya Kokomi and Gorou.",
  "Train with the resistance and complete the combat and target-practice tasks.",
  "Travel to the front line at Nazuchi Beach and help the resistance repel the Shogunate forces.",
  "Meet the key resistance members and follow the quest marker to the next confrontation."
 ],
 "stillness-the-sublimation-of-shadow":[
  "Meet the resistance at the designated camp and speak with Teppei.",
  "Complete the patrol and training tasks assigned by the resistance officers.",
  "Travel with the group to the front line and defeat the Shogunate soldiers.",
  "Investigate the strange changes affecting the resistance members and follow the clues to the supply route.",
  "Track the source of the Delusion distribution and infiltrate the Fatui facility.",
  "Defeat the enemies inside the factory and deactivate the mechanisms blocking the route.",
  "Return to the resistance camp, then travel to Tenshukaku when the quest directs you.",
  "Confront the Raiden Shogun and complete the escape sequence."
 ],
 "omnipresence-over-mortals":[
  "Return to Inazuma City and meet the contacts indicated by the quest marker.",
  "Travel to the designated locations and help the resistance members prepare their operation.",
  "Meet the resistance forces and advance toward the Shogunate stronghold.",
  "Defeat the guards and proceed through Tenshukaku to confront the Raiden Shogun.",
  "Complete the required boss encounter and follow the story sequence that follows.",
  "Travel to the Grand Narukami Shrine and speak with Yae Miko.",
  "Enter the Plane of Euthymia and complete the final confrontation.",
  "Return to Inazuma City and speak with the marked characters to conclude the act."
 ],
 "requiem-of-the-echoing-depths":[
  "Meet Katheryne in Liyue Harbor and travel to The Chasm to speak with the investigation team.",
  "Enter the Underground Mines and follow the marker to meet Dainsleif.",
  "Investigate the ruins and activate the mechanisms that open the sealed route.",
  "Follow the Abyss Order's traces through the underground chambers and defeat the enemies guarding the path.",
  "Inspect the strange devices and continue deeper into the ruins with Dainsleif.",
  "Defeat the Abyss Herald and complete the chamber's mechanism sequence.",
  "Follow the final clues and speak with Dainsleif to finish the investigation."
 ],
 "perilous-trail":[
  "Meet the group at the entrance to The Chasm and enter the Underground Mines.",
  "Investigate the disturbance and follow the group into the newly opened domain.",
  "Complete the domain's combat rooms; use the room mechanisms to change the layout and reach the next area.",
  "After each domain section, speak with the characters at the temporary camp and follow their dialogue.",
  "Enter the next domain configuration and solve its rotating-room and route puzzles.",
  "Complete the final combat encounter and follow the sequence involving the Fantastic Compass.",
  "Escape the collapsing space and speak with the group to conclude the interlude."
 ],
 "through-mists-of-smoke-and-forests-dark":[
  "Travel to the marked location near the Chasm and follow the route into Sumeru.",
  "Meet the forest ranger and follow the path toward Gandharva Ville.",
  "Help the ranger deal with the immediate danger, then travel with the group to the forest settlement.",
  "Meet Tighnari and Collei and follow their instructions around Gandharva Ville.",
  "Travel to Sumeru City and meet the marked Akademiya contacts.",
  "Follow the investigation through the city and the surrounding rainforest, completing the indicated encounters.",
  "Continue to the next marked settlement and follow the story sequence that introduces the Sabzeruz preparations."
 ],
 "the-morn-a-thousand-roses-brings":[
  "Attend the Sabzeruz Festival preparations and speak with the marked residents in Sumeru City.",
  "Follow Dehya and Dunyarzad through the festival activities and complete the requested errands.",
  "When the day repeats, investigate the clues and record the details that differ between loops.",
  "Question the marked people and compare their accounts to identify the repeated-day pattern.",
  "Use the knowledge gained from previous loops to choose the correct dialogue and investigation options.",
  "Follow the trail to the Akademiya and confront the people responsible for the Samsara.",
  "Complete the final escape and return to the city to conclude the festival sequence."
 ],
 "dreams-emptiness-deception":[
  "Meet the marked contacts in Sumeru City and prepare to travel to the desert.",
  "Follow the investigation into the Akademiya's plan and speak with the informants at the marked locations.",
  "Travel to the desert and meet the Eremites involved in the operation.",
  "Complete the infiltration tasks and gather the information requested by the group.",
  "Follow the clues to the desert settlement and investigate the situation surrounding the village.",
  "Return to the Akademiya's network and continue the plan to expose the sages.",
  "Complete the escape and combat sequences as the plan begins to unravel."
 ],
 "king-deshret-and-the-three-magi":[
  "Travel to Aaru Village and meet the marked members of the group.",
  "Follow the route into the desert ruins and investigate the first mechanisms.",
  "Use the Scarlet Sand Slate to access sealed devices and open the routes deeper into the ruins.",
  "Explore the underground chambers, activate the mechanisms, and follow the quest markers to the next structure.",
  "Meet the Eremites and investigate the clues connected to the ancient project.",
  "Complete the ruin challenges and return to the surface when directed.",
  "Travel to the next marked ruin and follow the story sequence to conclude the act."
 ],
 "akasha-pulses-the-kalpa-flame-rises":[
  "Return to Sumeru City and meet the group to begin the plan against the Akademiya sages.",
  "Complete the preparation tasks with the marked characters around the city.",
  "Travel to the designated locations and activate the devices needed for the operation.",
  "Infiltrate the Akademiya and follow the route through the restricted areas.",
  "Complete the combat encounters and the sequence involving the Akasha terminal.",
  "Enter the Sanctuary of Surasthana and complete the confrontation with the Akademiya's plan.",
  "Follow the final story sequence and speak with the marked characters after the crisis."
 ],
 "inversion-of-genesis":[
  "Travel to the marked location in Sumeru City and meet the person involved in the investigation.",
  "Follow the clues connected to the Irminsul records and visit the designated locations.",
  "Enter the memory sequence and follow the path through the altered recollections.",
  "Complete the domain encounters and speak with the figures who appear in the memory.",
  "Return to the real world and continue the investigation with Nahida.",
  "Follow the final sequence at Irminsul and complete the dialogue choices to conclude the interlude."
 ],
 "caribert":[
  "Meet Dainsleif at the designated location near Sumeru and follow him to the abandoned house.",
  "Investigate the house and collect the clues from the rooms.",
  "Prepare the medicine and follow the instructions given by the people inside the house.",
  "Return to the house after the required time and continue the conversation.",
  "Follow the masked figure into the forest and investigate the strange events.",
  "Enter the domain and complete the combat and exploration sequence.",
  "Return to Dainsleif and complete the final conversation."
 ],
 "prelude-of-blancheur-and-noirceur":[
  "Travel from Romaritime Harbor toward the Court of Fontaine and meet the marked guide.",
  "Follow the route into the city and speak with the residents indicated by the quest marker.",
  "Meet Lyney and Lynette, then attend the performance at the opera house.",
  "Investigate the incident at the opera house and examine the marked evidence.",
  "Follow the clues through the Court of Fontaine and complete the first investigation sequence.",
  "Speak with the marked characters after the trial to conclude the opening act."
 ],
 "as-light-rain-falls-without-reason":[
  "Meet the marked contact in the Court of Fontaine and continue the investigation with Navia.",
  "Travel to the locations connected to the case and interview the witnesses.",
  "Follow the investigation to Poisson and help the group search the affected area.",
  "Defeat the enemies at the marked site and inspect the evidence left behind.",
  "Return to the Court of Fontaine and attend the trial at the Opera Epiclese.",
  "Present the evidence in the order requested by the trial sequence and respond to the contradictions.",
  "Follow the aftermath of the verdict and speak with the marked characters."
 ],
 "to-the-stars-shining-in-the-depths":[
  "Meet the marked characters in the Court of Fontaine and follow the investigation into the Fortress of Meropide.",
  "Enter the Fortress and complete the registration and orientation tasks.",
  "Meet the contacts in the dormitory and production zones, then follow the daily routine instructions.",
  "Earn the required coupons through the marked activities and complete the requested work shifts.",
  "Investigate the restricted areas and follow the clues about the strange events in the Fortress.",
  "Meet the group at the designated location and complete the escape and combat sequence.",
  "Return to the surface and continue the story with the Fontaine investigation team."
 ],
 "cataclysm-s-quickening":[
  "Meet the marked characters and follow the next lead connected to the prophecy.",
  "Travel to the designated location and investigate the evidence left by the previous events.",
  "Enter the Fortress of Meropide and follow the route through the restricted areas.",
  "Complete the required stealth and exploration sections, using the marked mechanisms to proceed.",
  "Meet the allies at the designated location and follow the story sequence toward the next revelation.",
  "Return to the Court of Fontaine and speak with the marked characters to conclude the act."
 ],
 "masquerade-of-the-guilty":[
  "Meet the marked characters and follow the final preparations for the trial.",
  "Travel to the Opera Epiclese and complete the investigation sequence before the hearing.",
  "Attend the trial and present the evidence when prompted, following the deduction sequence.",
  "Follow the clues through the underwater and submerged areas connected to the prophecy.",
  "Travel to the designated locations and complete the combat encounters tied to the crisis.",
  "Return to the Opera Epiclese and follow the final performance and trial sequence.",
  "Complete the final confrontation and speak with the key characters after the prophecy is resolved."
 ],
 "bedtime-story":[
  "Meet Dainsleif at the marked location and follow his investigation into the latest Abyss activity.",
  "Travel to the designated settlement and speak with the people connected to the incident.",
  "Follow the clues through the marked locations and investigate the unusual events.",
  "Enter the domain and complete its exploration and combat encounters.",
  "Meet Dainsleif again and follow the final sequence connected to the sibling.",
  "Return to the surface and speak with the marked characters to conclude the chapter."
 ]
 ,
 "flowers-resplendent-on-the-sun-scorched-sojourn":[
  "Travel to Natlan's entrance and follow the marked route toward the Stadium of the Sacred Flame.",
  "Meet the guide and explore the Stadium, speaking with the marked representatives of the tribes.",
  "Register for the pilgrimage and complete the introductory challenges at the designated locations.",
  "Travel with the group to the first settlement and help the locals with the immediate threat.",
  "Meet the key members of the chosen tribe and follow their instructions through the local area.",
  "Complete the combat challenge and return to the Stadium for the next part of the ceremony."
 ],
 "black-stone-under-a-white-stone":[
  "Meet the marked characters in the Stadium and follow the investigation into the latest Abyss threat.",
  "Travel to the designated tribe settlement and speak with the people involved in the incident.",
  "Follow the clues to the affected area and defeat the enemies attacking the settlement.",
  "Investigate the marked sites and collect the information needed by the group.",
  "Return to the Stadium and continue the preparations for the next stage of the conflict.",
  "Complete the combat sequence and follow the story events to conclude the act."
 ],
 "beyond-the-smoke-and-mirrors":[
  "Meet the marked contacts and travel to the location where the new crisis is unfolding.",
  "Investigate the scene and speak with the people who witnessed the incident.",
  "Follow the trail through the marked locations, completing the Saurian traversal and combat tasks.",
  "Enter the Night Kingdom sequence and follow the objective markers through the trial.",
  "Complete the combat encounters and return to the surface when prompted.",
  "Report the findings to the group and follow the next story marker."
 ],
 "the-rainbow-destined-to-burn":[
  "Meet the tribe representatives and prepare for the next stage of the conflict.",
  "Travel to the marked locations and help evacuate or protect the people caught in the danger.",
  "Follow the route toward the battlefield and defeat the Abyss forces at each marked point.",
  "Complete the Night Kingdom trial and follow the objective markers through its combat rooms.",
  "Return to the main settlement and speak with the leaders after the battle.",
  "Follow the final sequence that resolves the act's central conflict."
 ],
 "all-fires-fuel-the-flame":[
  "Return to the marked settlement after the Natlan crisis and speak with the people affected by the aftermath.",
  "Meet the key characters and investigate the new disturbance around the ancient site.",
  "Travel to the marked locations and collect the clues needed to understand the device.",
  "Activate the mechanisms in the order indicated by the quest and defeat the enemies that appear.",
  "Complete the final investigation and speak with the group to conclude the interlude."
 ],
 "incandescent-ode-of-resurrection":[
  "Meet the marked characters and travel to the location of the renewed Abyss threat.",
  "Prepare the defenses with the tribe members and complete the requested combat preparations.",
  "Travel between the marked battlefronts and defeat the Abyss forces threatening the settlements.",
  "Follow the quest markers through the Night Kingdom and complete the required trials.",
  "Return to the main battlefield and participate in the final defense sequence.",
  "Complete the boss encounter and follow the story aftermath to conclude the act."
 ],
 "paralogism":[
  "Meet the marked contact in Natlan and investigate the ancient device connected to the new disturbance.",
  "Travel to the device's location and inspect its components and surrounding clues.",
  "Follow the leads through the marked settlements and speak with the people connected to the incident.",
  "Activate the device mechanisms when prompted and complete the combat encounters guarding them.",
  "Return to the main location and follow the final sequence to resolve the mystery."
 ],
 "a-space-and-time-for-you":[
  "Meet the marked characters and follow the new lead connected to the Traveler's journey.",
  "Travel to the designated locations across Natlan and speak with the people involved.",
  "Investigate the clues and complete the combat encounters at the marked sites.",
  "Follow the route into the special story area and complete its traversal and mechanism objectives.",
  "Meet the key characters for the final sequence and complete the concluding encounter."
 ],
 "shadows-of-the-mountains":[
  "Find the starting NPC or clue at the marked Natlan location and accept the investigation.",
  "Follow the trail into the mountain area and speak with the people encountered along the route.",
  "Investigate the marked sites, defeat the local enemies, and collect the quest clues.",
  "Use the relevant Saurian traversal abilities to reach the elevated and blocked areas.",
  "Complete the final mechanism or combat objective and report back to the quest giver."
 ],
 "lost-traveler-in-the-ashen-realm":[
  "Find the quest's starting clue during Natlan exploration and follow the marker to the Ashen Realm entrance.",
  "Enter the Ashen Realm and speak with the guide at the designated meeting point.",
  "Explore each marked area, activate the mechanisms, and clear the enemies blocking the route.",
  "Complete the realm's traversal challenges and collect the required quest objects.",
  "Return to the guide and follow the final objective to complete the chain."
 ],
 "the-journey-home":[
  "Travel to the marked meeting point and speak with the characters preparing the journey north.",
  "Follow the route toward Nod-Krai and complete the introductory conversations and travel sequence.",
  "Meet the local guide and follow the marked path into the first settlement.",
  "Investigate the disturbance affecting the area and defeat the enemies at the marked site.",
  "Speak with the key local characters and complete the Prelude's final story sequence."
 ],
 "a-dance-of-snowy-tides-and-hoarfrost-groves":[
  "Meet the marked contact in Nod-Krai and follow the route into the northern settlement.",
  "Speak with the local faction representatives and investigate the conflict affecting the area.",
  "Travel to the marked sites and complete the exploration and combat objectives.",
  "Follow the clues through the snow-covered area and activate the mechanisms blocking the route.",
  "Meet the group at the designated location and complete the act's concluding encounter."
 ],
 "elegy-of-dust-and-lamplight":[
  "Meet the marked characters and continue the investigation into the factions' activities.",
  "Travel between the settlement and the marked outposts, speaking with the informants.",
  "Investigate the evidence at each location and defeat the enemies guarding it.",
  "Follow the trail into the underground or restricted area and activate the route mechanisms.",
  "Return to the group and complete the final sequence for the act."
 ],
 "a-nation-that-doesn-t-exist":[
  "Meet the marked contact and follow the lead toward the location described in the investigation.",
  "Explore the marked area and speak with the people who know its history.",
  "Collect the clues and activate the mechanisms needed to access the hidden route.",
  "Complete the combat encounters and follow the story sequence deeper into the area.",
  "Return to the main settlement and report the findings."
 ],
 "an-elegy-for-faded-moonlight":[
  "Meet the group at the marked location and investigate the latest development in the northern conflict.",
  "Travel to the designated sites and complete the tasks assigned by the local allies.",
  "Follow the route through the moonlit area, solving the mechanisms that open the path.",
  "Defeat the enemies guarding the objective and collect the required evidence.",
  "Return to the group and complete the act's final story sequence."
 ],
 "a-nocturne-of-the-far-north":[
  "Speak with the marked characters and follow the investigation into the northern mystery.",
  "Travel to the designated settlement and gather information from the local residents.",
  "Follow the quest marker through the restricted area and complete its exploration puzzles.",
  "Defeat the enemies at the marked locations and activate the devices that advance the investigation.",
  "Meet the group for the concluding sequence of the act."
 ],
 "melting-moonlight-in-the-morning-mist":[
  "Meet the marked contact and travel to the location where the new incident occurred.",
  "Investigate the scene and collect the clues indicated by the quest markers.",
  "Follow the trail through the mist-covered area and activate the mechanisms along the route.",
  "Complete the combat encounters and speak with the characters waiting at the final location.",
  "Follow the story sequence to conclude the act."
 ],
 "a-traveler-on-a-winter-s-night":[
  "Meet the marked characters and travel to the next northern destination.",
  "Speak with the local residents and investigate the event that brings the group together.",
  "Follow the route through the marked areas, completing the exploration and combat tasks.",
  "Collect the required clues and report them to the group.",
  "Complete the final sequence to finish the act."
 ],
 "true-moon":[
  "Travel to the marked location and meet the characters involved in the investigation.",
  "Follow the clues through the area and activate the mechanisms that reveal the hidden route.",
  "Complete the domain or special-area objectives and defeat the enemies guarding the final chamber.",
  "Speak with the key characters and follow the story sequence that resolves the act."
 ],
 "as-all-falls-to-emptiness":[
  "Meet the group at the marked location and investigate the new threat.",
  "Travel to the designated sites and complete the objectives needed to prepare the next operation.",
  "Follow the route into the restricted area and solve the mechanisms that unlock the way forward.",
  "Complete the combat encounters and collect the evidence requested by the quest.",
  "Return to the group and finish the concluding story sequence."
 ],
 "truth-amongst-the-pages-of-purana":[
  "Meet the marked characters and follow the final investigation of the Nod-Krai chapter.",
  "Travel to the designated locations and collect the clues connected to the central mystery.",
  "Complete the exploration and combat objectives in the marked area.",
  "Follow the final route and speak with the characters involved in the chapter's resolution.",
  "Complete the final story sequence and return to the main settlement."
 ],
 "everwinter-without-mercy":[
  "Use the Snezhnaya quick-start waypoint if unlocked, then travel to the marked meeting point.",
  "Speak with the local guide and follow the route into the first Snezhnayan settlement.",
  "Investigate the energy-supply crisis by speaking with the marked residents and officials.",
  "Travel to the affected facility and complete the exploration and combat objectives.",
  "Follow the clues to the next location and meet the characters involved in the crisis.",
  "Complete the act's final encounter and speak with the group afterward."
 ],
 "wraith-s-nocturne":[
  "Meet the marked characters and continue the investigation in the Snezhnayan theatre district.",
  "Speak with the performers and officials indicated by the quest markers.",
  "Investigate the strange events surrounding the production and collect the required evidence.",
  "Follow the trail through the marked locations and complete the combat encounters.",
  "Return to the theatre and complete the concluding story sequence."
 ],
 "white-night-like-a-dream-upon-waking":[
  "Meet the group at the marked location and follow the next lead in the Snezhnaya crisis.",
  "Travel to the designated settlement and speak with the people involved in the incident.",
  "Investigate the marked sites, collect the evidence, and defeat the enemies guarding the route.",
  "Follow the quest markers into the restricted area and complete the mechanism sequence.",
  "Return to the group and conclude the act's story events."
 ],
 "a-rekviem-for-the-underworld":[
  "Meet the marked contact and travel to the location connected to the latest disturbance.",
  "Investigate the site and follow the clues into the underground area.",
  "Activate the mechanisms and clear the enemies blocking the route.",
  "Speak with the key characters and follow the final sequence to conclude the act."
 ],
 "hour-of-ruin":[
  "Begin the act at the marked location and follow the route toward the Kristall City.",
  "Travel to Novokitezhgrad and speak with the residents and allies indicated by the quest markers.",
  "Defend the settlement during the Shadow Realm ambush and defeat the attacking enemies.",
  "Follow the new lead and complete the objectives required to acquire and use the special equipment.",
  "Meet the group again and complete the preparation sequence for the next operation.",
  "Travel to the Temple of Space and collect the runes required by the Esoptron mechanism.",
  "Return the information to the group and attend the meeting at the Zapolyarny Palace.",
  "Complete the final story sequence to conclude Act V."
 ],
 "a-yesterday-sent-from-beyond":[
  "Meet the marked characters and begin the Trial of Usurper sequence.",
  "Travel to the Mondstadt trial site and complete the Wind and Freedom objectives.",
  "Travel to the Inazuma trial site and complete the Thunder and Eternity objectives.",
  "Travel to the Sumeru trial site and complete the Nature and Wisdom objectives.",
  "Travel to the Natlan trial site and complete the Fire and War objectives.",
  "Report the results to the Zapolyarny Palace and speak with the marked officials.",
  "Follow the group into the final area and complete the concluding encounter.",
  "Return to the marked characters and finish the final dialogue sequence."
 ]
 ,
 "time-and-wind":[
  "Reach the unmarked island far east of Starsnatch Cliff; use a Cryo character or gliding route to cross the sea.",
  "Read the Ragged Notebook beside the sundial and set the in-game time to 02:00–05:00.",
  "Use Elemental Sight to find and disperse the four clusters of wind around the island.",
  "Return to the sundial and disperse the central wind cluster, then defeat the Eye of the Storm.",
  "Follow the wind current to the second sundial at Thousand Winds Temple.",
  "Set the time to 02:00–05:00, inspect the wind clusters, and defeat the Eye of the Storm again.",
  "Speak with the researcher and complete the final dialogue."
 ],
 "in-the-mountains":[
  "Speak with Iris at the Adventurer Camp near Dragonspine and accept the investigation.",
  "Travel to the marked location and break the strange ice using Scarlet Quartz: collect a quartz buff, then strike the ice.",
  "Find and thaw the three ice shards at the marked locations, using Scarlet Quartz for each.",
  "Follow the route to the summit and activate the mechanisms while avoiding the freezing effects.",
  "Thaw the remaining shards on the summit with Scarlet Quartz and activate them.",
  "Return to the summit and investigate the strange device to complete the quest."
 ],
 "bough-keeper-dainsleif":[
  "Meet the marked contact at the Mondstadt tavern and speak with Dainsleif.",
  "Answer Dainsleif's questions, then travel with him to the first Abyss Order clue.",
  "Investigate the ruined site and defeat the enemies guarding the evidence.",
  "Travel to the next marked location and inspect the remains of the attack.",
  "Follow the clues to the final location and defeat the Abyss Order forces.",
  "Return to Dainsleif and complete the conversation."
 ],
 "orobashi-s-legacy":[
  "Speak with Kaji near Fort Fujitou on Yashiori Island.",
  "Investigate the first ward and use Elemental Sight to locate the missing components.",
  "Solve the nearby Serpent's Head puzzle and retrieve the ward components from the marked locations.",
  "Return the components to the ward and rotate the surrounding stone pillars to aim the energy orb at the barrier.",
  "Repeat the ward-repair process at the remaining marked locations around Yashiori Island.",
  "Complete the final ward repair and speak with Kaji."
 ],
 "erebos-secret":[
  "Unlock Enkanomiya and speak with Eboshi near The Serpent's Heart during Evernight.",
  "Accept the three trials and travel to the marked locations in the hidden islands.",
  "Complete the Yachimatahiko Trial by locating the four Flames of the High Gate and returning them to their pedestals.",
  "Complete the Yachimatahime Trial by finding the four Flames of the High Gate around the pool and returning them.",
  "Complete the Kunado's Trial by defeating the enemies and releasing the four Flames of the High Gate.",
  "Return to Eboshi and report the results of the three trials."
 ],
 "three-realms-gateway-offering-aftermath":[
  "Travel to the marked location in Enkanomiya and speak with the available quest contact.",
  "Follow the marker through the affected area and inspect the aftermath of the event.",
  "Activate the marked mechanisms and clear any remaining hostile creatures.",
  "Collect the quest items indicated by the objective and return to the contact.",
  "Complete the final dialogue to finish the permanent aftermath quest."
 ],
 "varuna-gatha":[
  "Meet Arapandu near Apam Woods and help him deal with the immediate threat.",
  "Travel to the Varunastra and follow the Aranara to the machine's control area.",
  "Complete the three linked tasks for the Aranara at the marked locations.",
  "Return to the Varunastra and enter the cave beneath the machine.",
  "Defeat the enemies and activate the mechanism that changes the weather in Apam Woods.",
  "Speak with the Aranara and complete the final objective at the machine."
 ],
 "old-notes-and-new-friends":[
  "After completing Golden Slumber, return to Aaru Village and speak with the marked researcher.",
  "Travel to the marked desert ruin and investigate the entrance.",
  "Follow the researcher through the ruins and use the Scarlet Sand Slate to open sealed mechanisms.",
  "Complete the ruin's puzzles and follow the route into the deeper chambers.",
  "Return to the surface and speak with the researcher to complete the first follow-up.",
  "Continue the follow-up investigation when the next part becomes available and report back at Aaru Village."
 ],
 "khvarena-of-good-and-evil":[
  "Travel to the Temir Mountains and investigate the strange object near the road.",
  "Meet the Skeptics and follow the route to the Vourukasha Oasis.",
  "Meet Sorush and complete the introductory trial to receive the Twin-Horned Chaplet.",
  "Use Sorush's abilities to collect the Great Songs of Khvarena at the marked locations.",
  "Follow the Pari through the ruins, activate the mechanisms, and clear the Gray Crystals blocking the route.",
  "Complete the purification tasks and defeat the enemies at the Tunigi Hollow.",
  "Enter the final area, use Sorush to activate the required mechanisms, and complete the final confrontation."
 ],
 "ann-of-the-narzissenkreuz":[
  "Find Ann near the underwater area northwest of the Court of Fontaine and speak with her.",
  "Follow Ann and the Oceanid companions through the underwater ruins.",
  "Use the Hydrograna and nearby mechanisms to open the sealed paths.",
  "Enter the tower and follow the story through its rooms, defeating the enemies and activating the mechanisms.",
  "Reach the final chamber and complete the confrontation with the guardian.",
  "Continue the follow-up chapters as they unlock and return to the designated meeting point."
 ],
 "in-the-wake-of-narcissus":[
  "Complete the preceding Narzissenkreuz quest chains and meet the marked characters at the designated location.",
  "Travel to the tower and follow the route through the submerged and interior sections.",
  "Use the Lumenstone-like mechanisms and water-level controls indicated by the quest to open each passage.",
  "Complete the combat encounters and investigate the memories and records in the marked rooms.",
  "Reach the central chamber and complete the final mechanism sequence.",
  "Follow the concluding story sequence and speak with the remaining characters."
 ],
 "canticles-of-harmony":[
  "Begin in Petrichor and follow the marked route to meet the local guide.",
  "Investigate the village and travel into the ancient underwater ruins of Remuria.",
  "Follow the music-based mechanisms and use the quest's special interaction to activate the marked devices.",
  "Explore the submerged structures, defeat the enemies, and collect the required quest objects.",
  "Continue through the Faded Castle and complete the music and mechanism puzzles.",
  "Reach the final area, complete the confrontation, and follow the concluding sequence."
 ],
 "blessings-of-the-frost-moon":[
  "Find the starting NPC or notice at the marked Nod-Krai settlement and accept the quest.",
  "Follow the trail through the frost-covered area and speak with the people named by the objective.",
  "Investigate the marked shrines and collect the required offerings.",
  "Complete the local combat and puzzle objectives, then return to the quest giver.",
  "Follow the final marker to complete the chain."
 ],
 "the-mirrors-the-maze-and-the-tsar":[
  "Find the first clue at the marked Nod-Krai location and begin the investigation.",
  "Follow the clues between the mirror structures and speak with the characters encountered.",
  "Enter the maze and use the marked mechanisms to change the route through its chambers.",
  "Collect the required objects and defeat the enemies guarding the next passage.",
  "Reach the final chamber and complete the sequence connected to the Tsar.",
  "Return to the starting contact and report the outcome."
 ],
 "origin-of-the-sequence":[
  "Locate the quest's starting point in the Nod-Krai area and inspect the marked record or device.",
  "Follow the sequence of clues to each marked location.",
  "Activate the mechanisms in the order indicated by the environmental clues.",
  "Complete the combat encounter and collect the final quest item.",
  "Return to the quest contact and complete the final dialogue."
 ],
 "her-palace-collapses-into-the-blizzard":[
  "Meet the marked contact in Snezhnaya and travel to the palace district.",
  "Investigate the damaged palace and speak with the people trapped or affected by the incident.",
  "Clear the blocked passages and defeat the enemies occupying the building.",
  "Follow the route through the palace, activating the mechanisms that open the sealed rooms.",
  "Reach the final chamber and complete the rescue and investigation objectives."
 ],
 "in-the-tranquility-of-cycles":[
  "Find the quest giver at the marked Snezhnaya location and accept the investigation.",
  "Visit the locations connected to the repeating-cycle reports and speak with the witnesses.",
  "Compare the clues and inspect the objects indicated by the quest markers.",
  "Complete the encounter that interrupts the cycle and activate the mechanism at the marked site.",
  "Return to the quest giver and report the findings."
 ],
 "mean-streets-of-the-despicable":[
  "Speak with the marked contact in the Snezhnaya settlement and accept the request.",
  "Investigate the streets and interview the residents identified by the objective.",
  "Follow the clues to the group responsible and defeat the enemies at the marked location.",
  "Collect the evidence and return it to the contact.",
  "Complete the final confrontation or dialogue sequence to finish the quest."
 ],
 "the-soft-song-she-sang":[
  "Find the starting clue at the marked Snezhnaya location and investigate the sound or song.",
  "Speak with the people connected to the singer and follow the trail to the next location.",
  "Inspect the marked objects and collect the records needed to understand the story.",
  "Follow the route through the area and complete the required puzzle or combat encounter.",
  "Return to the starting location and complete the final sequence."
 ],
 "variations-on-belyi-and-chernyi":[
  "Meet the quest giver at the marked Snezhnaya location and listen to the request.",
  "Travel to the first marked site and investigate the clues connected to Belyi and Chernyi.",
  "Follow the trail to the next location and speak with the witnesses.",
  "Complete the marked exploration and combat objectives, collecting the required evidence.",
  "Return to the quest giver and finish the concluding dialogue."
 ],
 "an-ancient-song-of-flowing-crystal-and-stone-chests":[
  "Find the starting record or NPC at the marked Snezhnaya location.",
  "Follow the objective to the crystal formation and inspect the surrounding stone chests.",
  "Solve the crystal mechanism by activating the marked devices in the indicated order.",
  "Open the stone chests and collect the quest items required by the objective.",
  "Return to the starting location and report the result."
 ],
 "snezhnaya-meeting-points-and-chronicle-quests":[
  "Open the Chronicle or Meeting Point interface and review the currently available regional story entries.",
  "Travel to the listed meeting point and speak with the named character.",
  "Complete the conversation and any short local objective shown in the quest tracker.",
  "Return after the stated reset or unlock condition if the next chapter is time-gated.",
  "Repeat for each available character entry; track each one separately because the sequence and reset conditions can differ."
 ],
 "the-meaning-of-lupical":[
  "Begin Razor's Story Quest from the Story Quest menu and travel to Wolvendom.",
  "Speak with the marked characters and investigate the wolf-related incident.",
  "Follow Razor through the forest and help him deal with the nearby enemies.",
  "Travel to the designated locations and collect the clues about the missing person.",
  "Complete the confrontation in Wolvendom and speak with the group to conclude the story."
 ],
 "darknight-hero-s-alibi":[
  "Begin Diluc's Story Quest from the Story Quest menu and meet him at the Dawn Winery.",
  "Investigate the reports of the Darknight Hero and speak with the marked witnesses in Mondstadt.",
  "Follow the clues to the designated locations and help Diluc prepare for the operation.",
  "Infiltrate the marked Fatui locations and defeat the enemies guarding the evidence.",
  "Return to the winery and complete the final encounter and conversation."
 ],
 "historia-antiqua":[
  "Begin Zhongli's Story Quest from the Story Quest menu and meet him at the marked Liyue location.",
  "Accompany Zhongli to the archaeological site and investigate the relics.",
  "Speak with the researchers and follow the clues to the next ruin.",
  "Enter the domain and complete its mechanisms and combat encounters.",
  "Confront the people seeking the relic and follow Zhongli's final explanation."
 ],
 "monoceros-caeli-chapter":[
  "Begin Tartaglia's Story Quest from the Story Quest menu and meet him in Liyue Harbor.",
  "Follow the marked route with Teucer and help him explore the harbor.",
  "Accompany Teucer to the toy factory and enter the domain.",
  "Complete the factory's combat rooms and mechanisms while protecting Teucer.",
  "Defeat the final enemy and return to Liyue Harbor for the concluding conversation."
 ],
 "imperatrix-umbrosa":[
  "Begin Raiden Shogun's Story Quest from the Story Quest menu and meet her in Inazuma City.",
  "Walk with Ei through the city and speak with the marked residents.",
  "Travel to the designated locations and investigate the disturbance affecting Inazuma.",
  "Complete the combat encounter and follow Ei into the Plane of Euthymia.",
  "Defeat the required opponent and complete the final conversation."
 ],
 "sapientia-oromasdis":[
  "Begin Nahida's Story Quest from the Story Quest menu and meet her in Sumeru City.",
  "Follow Nahida through the city and speak with the marked residents.",
  "Investigate the unusual events by visiting the locations indicated by the quest.",
  "Complete the domain and combat encounters tied to the investigation.",
  "Return to Nahida and follow the final story sequence."
 ],
 "animula-choragi":[
  "Begin Furina's Story Quest from the Story Quest menu and meet her at the marked Fontaine location.",
  "Speak with Furina and the theatre group, then help prepare the performance.",
  "Travel to the marked locations to recruit or assist the performers.",
  "Complete the rehearsal and investigate the problem affecting the production.",
  "Attend the performance and complete the final sequence with Furina."
 ],
 "ignis-purgatorius":[
  "Begin Arlecchino's Story Quest from the Story Quest menu and meet her at the marked Fontaine location.",
  "Follow the investigation involving the House of the Hearth and speak with the children and staff.",
  "Travel to the designated locations and collect information about the incident.",
  "Complete the combat encounter and follow Arlecchino through the marked area.",
  "Return to the House of the Hearth and complete the final conversation."
 ],
 "sol-invictus":[
  "Begin Mavuika's Story Quest from the Story Quest menu and meet her at the marked Natlan location.",
  "Follow Mavuika through the settlement and speak with the people involved in the current issue.",
  "Travel to the marked locations and complete the requested exploration and combat tasks.",
  "Investigate the threat affecting the tribe and follow the route to the final encounter.",
  "Complete the final story sequence and speak with Mavuika afterward."
 ],
 "draco-rubedo-chapter":[
  "Begin Albedo's Story Quest from the Story Quest menu and meet him at the marked Mondstadt location.",
  "Travel with Albedo to Dragonspine and investigate the strange activity.",
  "Follow the clues through the mountain and complete the combat encounters.",
  "Enter the marked domain or laboratory area and investigate the experiments.",
  "Return to Albedo and complete the final conversation."
 ]
};
function getQuestSteps(q){
 return QUEST_STEP_GUIDES[q.id] || null;
}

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
 const scope=selectedRegion?QUESTS.filter(q=>q.region===selectedRegion):QUESTS;
 const count=scope.filter(q=>completed.has(q.id)).length,percent=scope.length?Math.round(count/scope.length*100):0;
 $("#progress-label").textContent=percent+"%";$("#progress-fill").style.width=percent+"%";
 $("#progress-count").textContent=count+" of "+scope.length+(selectedRegion?" "+selectedRegion+" steps":" listed steps")+" completed";
 const next=scope.find(q=>!completed.has(q.id));
 $("#next-gate").querySelector("h3").textContent=next?next.title:"All listed steps completed";
 $("#next-gate").querySelector("p").textContent=next?"Next unfinished step in "+(selectedRegion||"the full journey")+": "+next.gate:"The current checklist is complete. Check for new game updates to continue.";
}
function renderRegionTiles(){
 const root=$("#region-grid");root.replaceChildren();
 const teyvat=document.createElement("button");teyvat.type="button";teyvat.className="region-tile region-button teyvat-tile";teyvat.setAttribute("aria-label","Open Teyvat lore archive — spoiler warning first");
 teyvat.innerHTML='<div class="region-tile-content"><span class="region-kicker">THE WORLD · FULL LORE ARCHIVE</span><h3>Teyvat</h3><p>Explore the world origins, ancient civilizations, the Seven, the Abyss, the nations, and the mysteries connecting every age.</p><span class="tile-open">Open lore archive <span aria-hidden="true">↗</span></span></div>';
 teyvat.addEventListener("click",()=>$("#teyvat-spoiler-dialog").showModal());root.append(teyvat);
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
  const card=document.createElement("article");card.className="quest-card"+(completed.has(q.id)?" done":"");card.dataset.questId=q.id;
  const number=document.createElement("div");number.className="quest-number";number.textContent=String(all.indexOf(q)+1).padStart(2,"0");
  const main=document.createElement("div");main.className="quest-main";const meta=document.createElement("div");meta.className="quest-meta";
  const tag=document.createElement("span");tag.className="tag "+(q.type==="Archon Quest"?"archon":q.type==="Interlude"?"interlude":q.type==="Hidden Quest"?"hidden":"");tag.textContent=q.type;
  const chapter=document.createElement("span");chapter.className="tag";chapter.textContent=q.chapter;meta.append(tag,chapter);
  const title=document.createElement("button");title.type="button";title.className="quest-title quest-expand-trigger";title.textContent=q.title;title.setAttribute("aria-expanded","false");
  const desc=document.createElement("p");desc.className="quest-desc";desc.textContent=q.desc;
  const detail=document.createElement("div");detail.className="quest-detail";const whyLabel=document.createElement("strong");whyLabel.textContent="Why here: ";
  const why=document.createElement("span");why.textContent=q.note;const startLabel=document.createElement("strong");startLabel.textContent="How to start: ";const startText=document.createElement("span");startText.textContent=q.start||q.gate;const gateLabel=document.createElement("strong");gateLabel.textContent="Unlock condition: ";
  const gate=document.createElement("span");gate.textContent=q.gate;detail.append(whyLabel,why,document.createElement("br"));if(q.start===q.gate){gateLabel.textContent="How to start / unlock: ";detail.append(gateLabel,gate);}else{detail.append(startLabel,startText,document.createElement("br"),gateLabel,gate);}
  const source=document.createElement("a");source.className="quest-source";source.href=q.source;source.target="_blank";source.rel="noopener";source.textContent="Reference ↗";
  const expand=document.createElement("button");expand.type="button";expand.className="quest-open-button";expand.textContent="View steps ↓";expand.setAttribute("aria-expanded","false");
  main.append(meta,title,desc,detail,source,expand);
  const label=document.createElement("label");label.className="quest-check";const checkbox=document.createElement("input");checkbox.type="checkbox";checkbox.checked=completed.has(q.id);
  const checkText=document.createElement("span");checkText.textContent="Completed";
  checkbox.addEventListener("change",()=>{if(checkbox.checked)completed.add(q.id);else{completed.delete(q.id);const knownSteps=getQuestSteps(q)||[];knownSteps.forEach((_,index)=>stepProgress.delete(q.id+"::"+index));localStorage.setItem(STORAGE_STEP_PROGRESS,JSON.stringify([...stepProgress]));panel.querySelectorAll('input[type="checkbox"]').forEach(input=>input.checked=false);panel.querySelector(".walkthrough-count")?.replaceChildren(document.createTextNode("0 / "+knownSteps.length+" steps checked"));}localStorage.setItem(STORAGE_PROGRESS,JSON.stringify([...completed]));card.classList.toggle("done",checkbox.checked);updateProgress();renderRegionTiles();});
  label.append(checkbox,checkText);
  const panel=document.createElement("section");panel.className="quest-walkthrough";panel.hidden=true;panel.setAttribute("aria-label","Walkthrough for "+q.title);
  const panelHead=document.createElement("div");panelHead.className="walkthrough-heading";const panelTitle=document.createElement("h5");panelTitle.textContent="Quest walkthrough";const panelMeta=document.createElement("span");panelMeta.className="walkthrough-count";panelHead.append(panelTitle,panelMeta);
  const steps=getQuestSteps(q);
  const list=document.createElement("ol");list.className="walkthrough-steps";
  if(steps){
   steps.forEach((step,index)=>{
    const li=document.createElement("li");const stepLabel=document.createElement("label");stepLabel.className="walkthrough-step";
    const stepCheck=document.createElement("input");stepCheck.type="checkbox";const stepId=q.id+"::"+index;stepCheck.checked=stepProgress.has(stepId);
    const stepText=document.createElement("span");stepText.textContent=step;stepLabel.append(stepCheck,stepText);li.append(stepLabel);list.append(li);
    stepCheck.addEventListener("change",()=>{
     if(stepCheck.checked)stepProgress.add(stepId);else stepProgress.delete(stepId);
     localStorage.setItem(STORAGE_STEP_PROGRESS,JSON.stringify([...stepProgress]));
     const checks=[...list.querySelectorAll('input[type="checkbox"]')],done=checks.filter(x=>x.checked).length;
     panelMeta.textContent=done+" / "+checks.length+" steps checked";
     if(done===checks.length){completed.add(q.id);checkbox.checked=true;card.classList.add("done");}
     else{completed.delete(q.id);checkbox.checked=false;card.classList.remove("done");}
     localStorage.setItem(STORAGE_PROGRESS,JSON.stringify([...completed]));updateProgress();renderRegionTiles();
    });
   });
   const done=steps.filter((_,index)=>stepProgress.has(q.id+"::"+index)).length;panelMeta.textContent=done+" / "+steps.length+" steps checked";
  }else{
   const li=document.createElement("li");li.className="walkthrough-unverified";li.textContent="Start here: "+(q.start||q.gate);list.append(li);
   const note=document.createElement("p");note.className="walkthrough-note";note.textContent="The complete in-game objective sequence for this quest has not yet been verified for this guide. This panel will be expanded with ordered objectives and puzzle instructions in a later research pass.";panel.append(note);
   panelMeta.textContent="Starting point available";
  }
  panel.append(panelHead,list);
  if(steps){const tip=document.createElement("p");tip.className="walkthrough-note";tip.textContent="Tick each objective as you complete it. Your step progress is saved in this browser.";panel.append(tip);}
  const toggle=()=>{
   const open=!panel.hidden;panel.hidden=open;title.setAttribute("aria-expanded",String(!open));expand.setAttribute("aria-expanded",String(!open));expand.textContent=open?"View steps ↓":"Hide steps ↑";card.classList.toggle("expanded",!open);
  };
  title.addEventListener("click",toggle);expand.addEventListener("click",toggle);
  card.addEventListener("click",event=>{if(event.target.closest("a, input, label, button"))return;toggle();});
  card.append(number,main,label,panel);root.append(card);
 });
 $("#empty-state").hidden=filtered.length>0;
 const index=REGION_ORDER.indexOf(selectedRegion),next=$("#next-region");
 if(index<REGION_ORDER.length-1){next.disabled=false;next.textContent="Proceed to "+REGION_ORDER[index+1]+" →";}
 else{next.disabled=true;next.textContent="You have reached the end of the regional journey";}
 updateProgress();
}

const teyvatDialog=$("#teyvat-spoiler-dialog");
$("#teyvat-proceed").addEventListener("click",()=>{window.location.href="lore.html";});
$("#teyvat-go-back").addEventListener("click",()=>teyvatDialog.close());
teyvatDialog.addEventListener("click",event=>{if(event.target===teyvatDialog)teyvatDialog.close();});
$("#back-to-regions").addEventListener("click",showRegionHub);
$("#next-region").addEventListener("click",()=>{const index=REGION_ORDER.indexOf(selectedRegion);if(index>=0&&index<REGION_ORDER.length-1)openRegion(REGION_ORDER[index+1]);});
$("#search").addEventListener("input",render);$("#type-filter").addEventListener("change",render);
prepareRegionImages();renderRegionTiles();updateProgress();


// Expose the guide's quest catalogue to Paimon's local knowledge retriever.
window.POLARIS_QUESTS = QUESTS;

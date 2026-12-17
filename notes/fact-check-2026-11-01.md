# Synopsis fact-check, 1 November 2026 — changelog for approval

Branch **`fact-check-2`** (2 commits on top of main, not merged). Every entry was checked against Wikipedia, Titan Comics, the Off-world Wiki and issue-by-issue reviews. All new sources have been added to the page footers. `check.py` passes, and there are no page errors or overflow at 390 px or 1280 px.

**To approve:** fast-forward main to `fact-check-2`, then republish the Claude copy. **To reject a single item,** say which one and I'll revert just that.

## Corrections (the site was wrong)

**Blade Runner (1982)**
- f1: there were *six* replicants, not just a group. They killed 23 people off-world, and one of them (two in the Final Cut) died breaking into Tyrell. Bryant shows Deckard Holden's test at the briefing, not "later".
- f2: Rachael's status isn't left open. Bryant adds her to Deckard's list, and Deckard promises not to go after her.

**The 1997 game**
- gm2: Luther and Lance are also randomised. Only Lucy, Dektora and Gordo carry the guarantee that at least one is a replicant. This was settled from the game's own start-up script, as rebuilt in ScummVM. Wikipedia's "13 randomised" is wrong, and the Off-world Wiki's "five" leaves out the twins.
- gm3: the twins are genetic designers, not always "replicant twins".
- gm4: the forced replicant encounter comes at the end of Act III, not as the final scene. McCoy being a replicant is only hinted at, never confirmed.

**Origins**
- i2: the replicant that brings down Stahl's hovercar is Asa, not the Nexus 5; the characters only take it for the Nexus 5. Sources disagree on whether Cal or Marcus is being set up, so the text now says "someone".
- i3, i4, i6, i10: removed details no source supports (the rooftop dream, "leaping car roofs", the coat being handed back, the "decorative" apple, the lunch invitation, and Tyrell's order about "future models").
- i8: Filip is a Nexus 4 that Nia awakened, not one of her group. Added the Nia and Asa fight, and the real ending: Stahl arrives with spinners to burn the market.

**Tokyo Nexus**
- tw2: Nomura's two murdered daughters are Miyuki *and Sayo*.
- tw3: the duel is with the shrine's guardian.
- Die With Honor banner and dh1: it is Uldren, not "Alura's superiors", who orders the killings. Mead watches the massacre rather than being in the room.
- Die With Honor dates: #2 is due 2 Dec 2026 and #3 on 13 Jan 2027. #4 is still unannounced.
- Die in Peace banner: "siege of Kalanthia" is now "a failed mission in the war on Kalanthia", Titan's wording.

**2019**
- b1: Wojciech's rank isn't sourced, so "captain" is now "boss". The spinner was found *south of* the viaduct.
- b3: the Heart is a woman, so "boatman" is now "boat pilot". The Bones are a gang, and Bellingham admits they shot Ash down.

**2029**
- Banner: Michael Green co-wrote #1 only. Mike Johnson is the writer.
- c2: Ducasse is "he".
- c3: the airship boarding happens in #4. Removed "just as Freysa arrives", which is unsourced.
- c7: Yotun only *claims* he saved Ash at Mesa Echo Erebus.
- c9: Pekka's group ends up taking Ambrose.
- **c10: Alice Leopold is Eldon Tyrell's *younger sister*. The diary is Tyrell's own, not Yotun's "older brother"'s.** The matching Voight-Kampff question is fixed too.

**Shorts**
- Black Out 2022: it premiered on 26 Sep 2017 (27 Sep in Japan). The missile was a *nuclear* test missile. "Power permanently disabled" is now "the city goes dark", because the sources conflict.
- Nowhere to Run: the thugs confront Sapper *before* he meets Ella and sells the leeches.

**Black Lotus**
- E02: Elle sees Bannister and Wallace Sr. on the news, not on the device. The matching quiz question is fixed.
- E04: this is a flashback; Elle doesn't go back to the desert.
- E05: it's the LAPD, not the press, that names her "Black Lotus".
- **E06: the gas blast throws *Elle* out of the building, and Marlowe survives.** Doctor M *invited* the Grants to the hunt; he didn't organise it.
- E10: Joseph learns the plan never served Elle; Jr. wasn't "using him all along".
- E11: corrected the order of events. Joseph is the one who tips off Davis, and Goodman frees Elle before he dies.
- Leaving L.A. #3: dropped the "hostile takeover" quote, which was a reviewer's phrase.
- **Las Vegas #1: Joseph killed Marlowe's brother, not Elle; Kate blames Elle for it.**
- Las Vegas #2: the emperors *doubt* she's a replicant, rather than deciding she's human.

**2039 and 2049**
- 2039 banner: the writers are Mike Johnson and Mellow Brown, not Michael Green.
- d1: Lexi's eyes were given to her for free.
- d6: Luv and Rash follow the trail Taki → Hollis, not "Ash's contacts".
- d8: Ash decides to kill Wallace back with Freysa, not at the farm.
- 2049 g1: Rachael died *during* the caesarean.
- 2049 g2–g3: Luv kills Joshi on the way to Las Vegas, not earlier. K, not Deckard, is the one rescued. The rescue now comes before the scene at Wallace's headquarters.

## Additions (sourced detail)
- **2019:** Selwyn runs the Canaan Corporation, and Cleo is four. The Skin is a Tyrell scientist officially dead for three years. Isobel planned to hide Cleo at El Santuario. The Hartawan is Cleo's old smuggling partner. Isobel was made loyal to Selwyn. Wojciech helped set up the rescue. The mansion is in Santa Barbara. Fuller #12: Selwyn's admission, Cleo's hug, the brace remote, and the noodle-bar ending.
- **Origins:** La Plume Sauvage, Kine's wiped files, Osha and Tyrell's call, the pierogi stand, Asa's warning about a second replicant, Lindon, the attack from the air vents, Nia's garage raid, Isaac's covering fire, Marcus banned by Divina, Cal's reason for objecting, the Excel Program, the on-air shooting plan, and Tyrell funding the unit.
- **Tokyo Nexus:** Miyuki's fiancée, the abducted replicant shopkeeper, the gang-war rumours, Aurora as a neural link, and To Lose Is to Win dated May to Aug 2026.
- **Film and game:** Hannibal Chew, the Final Cut, how the escape endings vary, and the GOG/ScummVM re-release.
- **2029:** Yotun sparing Ash in 2017, Ducasse as Ruskin's killer, the party for the sea wall, the drugging, the 2011 Wojciech flashback, Freysa as a combat medic, Ash choosing Freysa, Marlowe's lure, Kalia's last words, and Ash's phone call.
- **Black Lotus:** the hand scanner, the Esper, Junkett Jones, the katana as an heirloom of Nyoko's family, the pit of replicants, and a full ending for Leaving L.A. #4, which the site previously left on a cliffhanger.
- **2039 and 2049:** Luv's office, Clarence as a Nexus-8, Ms Calhoun, Hermosa Beach, the 2038 flashback, Cleo left with Lexi, Lexi's tranquilliser dart, Hanii, and Luv taking Deckard off-world.
- **Character files:** Nomura, Uldren, Rachael and Davis updated to match.

## Not changed: still open
- To Lose Is to Win #2–#4: still no reviews with plot details, so they stay as set-up summaries.
- Rumika or Rumiko: Titan mostly uses Rumika, but both reviews of To Lose Is to Win #1 use Rumiko. The comic's own lettering needs checking.
- 2019 #12, Isobel *snapping* Selwyn's neck: the killing is confirmed, but the method rests on the fan wiki only.
- Black Lotus E13: Wikipedia says Davis is back at work a month later. The last pass removed that line, so I've left it out.
- Wojciech's rank, Marlowe's gender in 2029, the vessel in 2029 #3–4 (airship or cruise ship), and the location in #11 (spinner plant, power plant or industrial complex).
- Is Alura Miyuki's fiancée? Only one review says so.
- Issue subtitles such as "THE FORGOTTEN" aren't official titles. That's fine if they are the site's own chapter labels.

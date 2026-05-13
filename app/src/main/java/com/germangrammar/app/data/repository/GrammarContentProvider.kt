package com.germangrammar.app.data.repository

import com.germangrammar.app.data.model.*

object GrammarContentProvider {

    fun getAllRules(): List<GrammarRule> =
        getA1Rules() + getA2Rules() + getB1Rules() + getB2Rules() + getC1Rules()

    fun getRulesByLevel(level: CefrLevel): List<GrammarRule> = when (level) {
        CefrLevel.A1 -> getA1Rules()
        CefrLevel.A2 -> getA2Rules()
        CefrLevel.B1 -> getB1Rules()
        CefrLevel.B2 -> getB2Rules()
        CefrLevel.C1 -> getC1Rules()
    }

    fun getRuleById(id: String): GrammarRule? = getAllRules().find { it.id == id }

    // ─────────────────────────────────────────────
    // A1 LEVEL
    // ─────────────────────────────────────────────
    private fun getA1Rules(): List<GrammarRule> = listOf(
        GrammarRule(
            id = "a1_definite_articles",
            level = CefrLevel.A1,
            category = GrammarCategory.ARTICLES,
            title = "Definite Articles (der, die, das)",
            titleDe = "Bestimmte Artikel",
            shortSummary = "Learn the three German definite articles and when to use them.",
            explanation = listOf(
                ExplanationBlock.Text(
                    "In German, every noun has a grammatical gender: masculine (der), feminine (die), or neuter (das). " +
                    "Unlike English, which only uses 'the', German has three definite articles that must match the noun's gender."
                ),
                ExplanationBlock.Table(
                    title = "Definite Articles in Nominative",
                    headers = listOf("Gender", "Article", "Example", "English"),
                    rows = listOf(
                        listOf("Masculine", "der", "der Mann", "the man"),
                        listOf("Feminine", "die", "die Frau", "the woman"),
                        listOf("Neuter", "das", "das Kind", "the child"),
                        listOf("Plural", "die", "die Kinder", "the children")
                    ),
                    highlightColumns = listOf(1)
                ),
                ExplanationBlock.InteractiveExample(
                    sentence = "Der Hund spielt im Park.",
                    words = listOf(
                        InteractiveWord("Der", "'Der' because Hund (dog) is masculine", true),
                        InteractiveWord("Hund", "Hund = dog (masculine noun)", false),
                        InteractiveWord("spielt", "spielt = plays (3rd person singular)", false),
                        InteractiveWord("im", "im = in dem (contraction of in + dem)", true),
                        InteractiveWord("Park.", "Park = park (masculine noun)", false)
                    ),
                    translation = "The dog plays in the park."
                ),
                ExplanationBlock.ExpandableNote(
                    title = "How to remember genders?",
                    content = "Always learn the article WITH the noun! Instead of learning 'Tisch = table', learn 'der Tisch = the table'. " +
                    "Some patterns help: nouns ending in -ung, -heit, -keit are usually feminine (die). " +
                    "Nouns ending in -chen, -lein are neuter (das). " +
                    "Male persons and days/months/seasons are usually masculine (der)."
                ),
                ExplanationBlock.Text(
                    "The definite article changes based on the case (Nominative, Accusative, Dative, Genitive). " +
                    "At A1 level, focus first on the Nominative case — used for the subject of a sentence."
                )
            ),
            examples = listOf(
                GrammarExample("Der Lehrer ist nett.", "The teacher is nice.", listOf("Der")),
                GrammarExample("Die Katze schläft.", "The cat is sleeping.", listOf("Die")),
                GrammarExample("Das Buch ist interessant.", "The book is interesting.", listOf("Das")),
                GrammarExample("Die Blumen sind schön.", "The flowers are beautiful.", listOf("Die"), "Plural always uses 'die'")
            ),
            commonMistakes = listOf(
                CommonMistake(
                    wrong = "Das Mädchen ist schön. Sie ist groß.",
                    correct = "Das Mädchen ist schön. Es ist groß.",
                    explanation = "'Mädchen' is grammatically neuter (das), so use 'es' not 'sie', even though it refers to a girl."
                ),
                CommonMistake(
                    wrong = "Der Sonne scheint.",
                    correct = "Die Sonne scheint.",
                    explanation = "'Sonne' (sun) is feminine, so it needs 'die', not 'der'."
                )
            ),
            tips = listOf(
                "Always learn nouns with their article: der Tisch, die Lampe, das Fenster.",
                "Colors can help: imagine masculine nouns as blue, feminine as red, neuter as green.",
                "Most nouns ending in -e are feminine: die Lampe, die Straße, die Schule.",
                "Compound nouns take the gender of the LAST word: der Schuh + das Geschäft = das Schuhgeschäft."
            ),
            audioNarrationText = "In German, every noun has a grammatical gender. There are three definite articles: 'der' for masculine nouns, 'die' for feminine nouns, and 'das' for neuter nouns. For example, 'der Mann' means 'the man', 'die Frau' means 'the woman', and 'das Kind' means 'the child'. In the plural form, all genders use 'die'. Always learn the article together with the noun to remember the gender correctly.",
            exercises = listOf(
                Exercise("a1_da_ex1", ExerciseType.MULTIPLE_CHOICE, "Which article is correct? ___ Tisch (table)", null, listOf("der", "die", "das"), "der", "Tisch (table) is masculine, so we use 'der'."),
                Exercise("a1_da_ex2", ExerciseType.MULTIPLE_CHOICE, "Which article is correct? ___ Lampe (lamp)", null, listOf("der", "die", "das"), "die", "Lampe (lamp) is feminine, so we use 'die'."),
                Exercise("a1_da_ex3", ExerciseType.FILL_IN_BLANK, "___ Auto ist neu.", null, null, "Das", "'Auto' (car) is neuter, so we use 'Das'."),
                Exercise("a1_da_ex4", ExerciseType.FILL_IN_BLANK, "___ Kinder spielen draußen.", null, null, "Die", "Plural nouns always use 'die'. 'Kinder' (children) is plural."),
                Exercise("a1_da_ex5", ExerciseType.CORRECT_MISTAKE, "Der Blume ist rot.", null, null, "Die Blume ist rot.", "'Blume' (flower) is feminine, so the correct article is 'die', not 'der'."),
                Exercise("a1_da_ex6", ExerciseType.MATCH_TRANSLATION, "Match the German with English", null, null, "correct", "Match the articles with the correct nouns.", matchPairs = listOf("der Hund" to "the dog", "die Katze" to "the cat", "das Haus" to "the house", "die Bücher" to "the books")),
                Exercise("a1_da_ex7", ExerciseType.TYPE_ANSWER, "Type the correct article for: Schule (school)", null, null, "die", "'Schule' (school) is feminine. Most nouns ending in -e are feminine."),
                Exercise("a1_da_ex8", ExerciseType.MULTIPLE_CHOICE, "Complete: ___ Mädchen lacht.", null, listOf("der", "die", "das"), "das", "'Mädchen' (girl) is neuter because of the -chen ending.")
            ),
            difficulty = 1,
            orderIndex = 0
        ),
        GrammarRule(
            id = "a1_indefinite_articles",
            level = CefrLevel.A1,
            category = GrammarCategory.ARTICLES,
            title = "Indefinite Articles (ein, eine)",
            titleDe = "Unbestimmte Artikel",
            shortSummary = "Learn to use 'ein' and 'eine' — the German equivalents of 'a/an'.",
            explanation = listOf(
                ExplanationBlock.Text(
                    "Indefinite articles in German are 'ein' (masculine/neuter) and 'eine' (feminine). " +
                    "They are used when referring to something non-specific, just like 'a' or 'an' in English. " +
                    "There is no indefinite article for plural nouns."
                ),
                ExplanationBlock.Table(
                    title = "Indefinite Articles in Nominative",
                    headers = listOf("Gender", "Article", "Example", "English"),
                    rows = listOf(
                        listOf("Masculine", "ein", "ein Mann", "a man"),
                        listOf("Feminine", "eine", "eine Frau", "a woman"),
                        listOf("Neuter", "ein", "ein Kind", "a child"),
                        listOf("Plural", "—", "Kinder", "children")
                    ),
                    highlightColumns = listOf(1)
                ),
                ExplanationBlock.ColorCodedExample(
                    sentence = "Ein Mann liest eine Zeitung.",
                    parts = listOf(
                        WordPart("Ein", 0xFF2196F3, "masc. indef."),
                        WordPart("Mann", 0xFF757575, "noun"),
                        WordPart("liest", 0xFF757575, "verb"),
                        WordPart("eine", 0xFFE91E63, "fem. indef."),
                        WordPart("Zeitung.", 0xFF757575, "noun")
                    ),
                    translation = "A man reads a newspaper."
                )
            ),
            examples = listOf(
                GrammarExample("Ich habe einen Hund.", "I have a dog.", listOf("einen"), "Accusative case changes 'ein' to 'einen' for masculine"),
                GrammarExample("Das ist eine Schule.", "That is a school.", listOf("eine")),
                GrammarExample("Ich brauche ein Buch.", "I need a book.", listOf("ein")),
                GrammarExample("Hier sind Stühle.", "Here are chairs.", emptyList(), "No indefinite article for plurals")
            ),
            commonMistakes = listOf(
                CommonMistake("Ich habe ein Katze.", "Ich habe eine Katze.", "'Katze' is feminine, so use 'eine'."),
                CommonMistake("Ich sehe ein Mann.", "Ich sehe einen Mann.", "In accusative case, masculine 'ein' becomes 'einen'.")
            ),
            tips = listOf(
                "Masculine and neuter share 'ein' in nominative.",
                "There is NO plural indefinite article. Just use the noun alone.",
                "The negative of 'ein/eine' is 'kein/keine'."
            ),
            audioNarrationText = "The indefinite articles in German are 'ein' for masculine and neuter nouns, and 'eine' for feminine nouns. For example, 'ein Mann' means 'a man', 'eine Frau' means 'a woman', and 'ein Kind' means 'a child'. In the plural, there is no indefinite article. Remember that 'ein' changes to 'einen' in the accusative case for masculine nouns.",
            exercises = listOf(
                Exercise("a1_ia_ex1", ExerciseType.MULTIPLE_CHOICE, "Which is correct? ___ Stuhl (chair, masc.)", null, listOf("ein", "eine", "einen"), "ein", "'Stuhl' is masculine, nominative case = 'ein'."),
                Exercise("a1_ia_ex2", ExerciseType.FILL_IN_BLANK, "Das ist ___ Tasche. (bag, fem.)", null, null, "eine", "'Tasche' is feminine, so we use 'eine'."),
                Exercise("a1_ia_ex3", ExerciseType.CORRECT_MISTAKE, "Ich sehe ein Frau.", null, null, "Ich sehe eine Frau.", "'Frau' is feminine, so it needs 'eine' (even in accusative, feminine stays 'eine')."),
                Exercise("a1_ia_ex4", ExerciseType.TYPE_ANSWER, "Type the indefinite article for: Fenster (window, neuter)", null, null, "ein", "'Fenster' is neuter, so the indefinite article is 'ein'."),
                Exercise("a1_ia_ex5", ExerciseType.MULTIPLE_CHOICE, "Ich lese ___ Buch.", null, listOf("ein", "eine", "einen"), "ein", "'Buch' is neuter. In accusative, neuter stays 'ein'.")
            ),
            difficulty = 1,
            orderIndex = 1
        ),
        GrammarRule(
            id = "a1_present_tense",
            level = CefrLevel.A1,
            category = GrammarCategory.TENSES,
            title = "Present Tense (Präsens)",
            titleDe = "Präsens",
            shortSummary = "Learn to conjugate regular verbs in the present tense.",
            explanation = listOf(
                ExplanationBlock.Text(
                    "The present tense (Präsens) is the most important tense in German. It's used for actions happening now, " +
                    "habitual actions, and even future events. To form it, take the verb stem and add the correct ending."
                ),
                ExplanationBlock.Table(
                    title = "Regular Verb Conjugation: spielen (to play)",
                    headers = listOf("Pronoun", "Stem", "Ending", "Full Form"),
                    rows = listOf(
                        listOf("ich", "spiel", "-e", "spiele"),
                        listOf("du", "spiel", "-st", "spielst"),
                        listOf("er/sie/es", "spiel", "-t", "spielt"),
                        listOf("wir", "spiel", "-en", "spielen"),
                        listOf("ihr", "spiel", "-t", "spielt"),
                        listOf("sie/Sie", "spiel", "-en", "spielen")
                    ),
                    highlightColumns = listOf(2, 3)
                ),
                ExplanationBlock.InteractiveExample(
                    sentence = "Die Kinder spielen im Garten.",
                    words = listOf(
                        InteractiveWord("Die", "Definite article, plural", false),
                        InteractiveWord("Kinder", "Children (plural subject)", false),
                        InteractiveWord("spielen", "'spielen' because 'Kinder' = sie (they) → -en ending", true),
                        InteractiveWord("im", "in + dem = im (in the)", false),
                        InteractiveWord("Garten.", "Garden (masculine noun)", false)
                    ),
                    translation = "The children play in the garden."
                ),
                ExplanationBlock.ExpandableNote(
                    title = "Verbs with stem ending in -t, -d, -n, or -m",
                    content = "When the verb stem ends in -t, -d, or a consonant cluster like -fn, -gn, an extra 'e' is added before -st and -t endings: arbeiten → du arbeitest, er arbeitet; finden → du findest, er findet."
                )
            ),
            examples = listOf(
                GrammarExample("Ich lerne Deutsch.", "I learn/am learning German.", listOf("lerne")),
                GrammarExample("Du trinkst Kaffee.", "You drink/are drinking coffee.", listOf("trinkst")),
                GrammarExample("Er arbeitet viel.", "He works a lot.", listOf("arbeitet"), "Extra 'e' because stem ends in -t"),
                GrammarExample("Wir wohnen in Berlin.", "We live in Berlin.", listOf("wohnen"))
            ),
            commonMistakes = listOf(
                CommonMistake("Ich spiele Deutsch.", "Ich lerne Deutsch.", "Use 'lernen' (to learn) for languages, not 'spielen' (to play)."),
                CommonMistake("Er arbeit viel.", "Er arbeitet viel.", "Stems ending in -t need an extra 'e': arbeit+e+t = arbeitet.")
            ),
            tips = listOf(
                "The verb stem is the infinitive minus -en: spielen → spiel-",
                "ich always gets -e, du always gets -st, er/sie/es always gets -t",
                "wir and sie/Sie always look like the infinitive (-en)",
                "German present tense covers both 'I play' and 'I am playing'"
            ),
            audioNarrationText = "The present tense in German is called Präsens. To conjugate a regular verb, you take the infinitive, remove the '-en' ending to get the stem, and then add the correct personal ending. For 'ich', add '-e'. For 'du', add '-st'. For 'er', 'sie', or 'es', add '-t'. For 'wir', add '-en'. For 'ihr', add '-t'. And for 'sie' (they) or 'Sie' (formal you), add '-en'. For example, the verb 'spielen': ich spiele, du spielst, er spielt, wir spielen, ihr spielt, sie spielen.",
            exercises = listOf(
                Exercise("a1_pt_ex1", ExerciseType.FILL_IN_BLANK, "Ich ___ Deutsch. (lernen)", null, null, "lerne", "ich + lernen → lerne (stem 'lern' + ending '-e')"),
                Exercise("a1_pt_ex2", ExerciseType.MULTIPLE_CHOICE, "Du ___ Kaffee. (trinken)", null, listOf("trinke", "trinkst", "trinkt", "trinken"), "trinkst", "du + trinken → trinkst (stem 'trink' + '-st')"),
                Exercise("a1_pt_ex3", ExerciseType.FILL_IN_BLANK, "Er ___ in München. (wohnen)", null, null, "wohnt", "er + wohnen → wohnt (stem 'wohn' + '-t')"),
                Exercise("a1_pt_ex4", ExerciseType.TYPE_ANSWER, "Conjugate 'arbeiten' for 'du':", null, null, "arbeitest", "Stem 'arbeit' ends in -t, so add extra 'e': du arbeitest."),
                Exercise("a1_pt_ex5", ExerciseType.SENTENCE_BUILDING, "Build: We / learn / German", null, null, "Wir lernen Deutsch.", "Subject + conjugated verb + object", dragItems = listOf("Wir", "lernen", "Deutsch.")),
                Exercise("a1_pt_ex6", ExerciseType.CORRECT_MISTAKE, "Sie spielen Fußball. (He plays football)", null, null, "Er spielt Fußball.", "'He plays' = Er spielt, not 'Sie spielen' (they/you formal play).")
            ),
            difficulty = 1,
            orderIndex = 2
        ),
        GrammarRule(
            id = "a1_nominative_case",
            level = CefrLevel.A1,
            category = GrammarCategory.CASES,
            title = "Nominative Case",
            titleDe = "Nominativ",
            shortSummary = "The nominative case marks the subject of a sentence — who or what does the action.",
            explanation = listOf(
                ExplanationBlock.Text(
                    "The nominative case (Nominativ) is used for the subject of the sentence — the person or thing performing the action. " +
                    "It's also used after the verbs 'sein' (to be), 'werden' (to become), and 'bleiben' (to stay)."
                ),
                ExplanationBlock.Table(
                    title = "Articles in Nominative Case",
                    headers = listOf("Gender", "Definite", "Indefinite", "Negative"),
                    rows = listOf(
                        listOf("Masculine", "der", "ein", "kein"),
                        listOf("Feminine", "die", "eine", "keine"),
                        listOf("Neuter", "das", "ein", "kein"),
                        listOf("Plural", "die", "—", "keine")
                    ),
                    highlightColumns = listOf(1, 2)
                ),
                ExplanationBlock.WordOrderDiagram(
                    title = "Nominative in a sentence",
                    positions = listOf(
                        WordPosition("Subject (NOM)", "Der Mann", "The subject performing the action"),
                        WordPosition("Verb", "liest", "The conjugated verb"),
                        WordPosition("Object", "ein Buch", "What is being read")
                    )
                )
            ),
            examples = listOf(
                GrammarExample("Der Lehrer erklärt die Regel.", "The teacher explains the rule.", listOf("Der Lehrer")),
                GrammarExample("Eine Katze sitzt auf dem Sofa.", "A cat sits on the sofa.", listOf("Eine Katze")),
                GrammarExample("Das ist ein Problem.", "That is a problem.", listOf("ein Problem"), "After 'sein' → nominative")
            ),
            commonMistakes = listOf(
                CommonMistake("Den Mann ist groß.", "Der Mann ist groß.", "After 'sein', use nominative (der), not accusative (den)."),
                CommonMistake("Mich bin Student.", "Ich bin Student.", "'Ich' is the nominative form. 'Mich' is accusative.")
            ),
            tips = listOf(
                "Ask 'Wer?' (Who?) or 'Was?' (What?) to find the nominative.",
                "The subject always takes nominative — it does the action.",
                "After sein/werden/bleiben, the complement is also nominative."
            ),
            audioNarrationText = "The nominative case is used for the subject of the sentence — the person or thing doing the action. For example, 'Der Mann liest ein Buch' — 'Der Mann' is in nominative because he is doing the reading. The nominative is also used after the verbs 'sein', 'werden', and 'bleiben'. The articles in nominative are: 'der' for masculine, 'die' for feminine, 'das' for neuter, and 'die' for plural.",
            exercises = listOf(
                Exercise("a1_nom_ex1", ExerciseType.MULTIPLE_CHOICE, "Which word is in nominative? 'Die Frau kauft einen Apfel.'", null, listOf("Die Frau", "einen Apfel", "kauft"), "Die Frau", "'Die Frau' is the subject doing the buying → nominative."),
                Exercise("a1_nom_ex2", ExerciseType.FILL_IN_BLANK, "___ Kind spielt draußen. (the child)", null, null, "Das", "'Kind' is neuter → 'das' in nominative."),
                Exercise("a1_nom_ex3", ExerciseType.CORRECT_MISTAKE, "Den Hund ist groß.", null, null, "Der Hund ist groß.", "After 'sein', use nominative: 'der Hund', not 'den Hund'."),
                Exercise("a1_nom_ex4", ExerciseType.TYPE_ANSWER, "What is the nominative form of the masculine definite article?", null, null, "der", "The masculine definite article in nominative is 'der'.")
            ),
            difficulty = 1,
            orderIndex = 3
        ),
        GrammarRule(
            id = "a1_accusative_case",
            level = CefrLevel.A1,
            category = GrammarCategory.CASES,
            title = "Accusative Case",
            titleDe = "Akkusativ",
            shortSummary = "The accusative case marks the direct object — what receives the action.",
            explanation = listOf(
                ExplanationBlock.Text(
                    "The accusative case (Akkusativ) is used for the direct object of a sentence — the person or thing that directly receives the action. " +
                    "Good news: Only the masculine article changes! Feminine, neuter, and plural stay the same as in nominative."
                ),
                ExplanationBlock.Table(
                    title = "Articles: Nominative → Accusative",
                    headers = listOf("Gender", "Nom. Def.", "Acc. Def.", "Nom. Indef.", "Acc. Indef."),
                    rows = listOf(
                        listOf("Masculine", "der", "den", "ein", "einen"),
                        listOf("Feminine", "die", "die", "eine", "eine"),
                        listOf("Neuter", "das", "das", "ein", "ein"),
                        listOf("Plural", "die", "die", "—", "—")
                    ),
                    highlightColumns = listOf(2, 4)
                ),
                ExplanationBlock.ColorCodedExample(
                    sentence = "Ich sehe den Mann.",
                    parts = listOf(
                        WordPart("Ich", 0xFF4CAF50, "subject (nom.)"),
                        WordPart("sehe", 0xFF757575, "verb"),
                        WordPart("den", 0xFFE91E63, "acc. article"),
                        WordPart("Mann.", 0xFF757575, "direct object")
                    ),
                    translation = "I see the man."
                )
            ),
            examples = listOf(
                GrammarExample("Ich kaufe den Kuchen.", "I buy the cake.", listOf("den"), "Masculine → den in accusative"),
                GrammarExample("Er hat eine Katze.", "He has a cat.", listOf("eine"), "Feminine stays 'eine'"),
                GrammarExample("Wir brauchen das Geld.", "We need the money.", listOf("das"), "Neuter stays 'das'"),
                GrammarExample("Ich trinke einen Kaffee.", "I drink a coffee.", listOf("einen"), "Masculine indef. → einen")
            ),
            commonMistakes = listOf(
                CommonMistake("Ich sehe der Mann.", "Ich sehe den Mann.", "Direct object → accusative. Masculine 'der' becomes 'den'."),
                CommonMistake("Ich kaufe ein Tisch.", "Ich kaufe einen Tisch.", "'Tisch' is masculine; in accusative, 'ein' → 'einen'.")
            ),
            tips = listOf(
                "Only masculine changes in accusative! der→den, ein→einen",
                "Ask 'Wen?' (Whom?) or 'Was?' (What?) to find the accusative.",
                "Common verbs that need accusative: haben, sehen, kaufen, brauchen, finden, essen, trinken."
            ),
            audioNarrationText = "The accusative case is used for the direct object of a sentence. The key thing to remember is that only the masculine article changes. 'Der' becomes 'den', and 'ein' becomes 'einen'. Feminine, neuter, and plural articles stay the same. For example, 'Ich sehe den Mann' — 'den Mann' is the direct object in accusative. But 'Ich sehe die Frau' — 'die' stays the same because it's feminine.",
            exercises = listOf(
                Exercise("a1_acc_ex1", ExerciseType.MULTIPLE_CHOICE, "Ich kaufe ___ Apfel. (masculine)", null, listOf("der", "den", "dem"), "den", "Accusative masculine: der → den."),
                Exercise("a1_acc_ex2", ExerciseType.FILL_IN_BLANK, "Er trinkt ___ Tee. (masculine, indef.)", null, null, "einen", "Accusative masculine indefinite: ein → einen."),
                Exercise("a1_acc_ex3", ExerciseType.FILL_IN_BLANK, "Wir sehen ___ Film. (masculine, def.)", null, null, "den", "Accusative masculine definite: der → den."),
                Exercise("a1_acc_ex4", ExerciseType.CORRECT_MISTAKE, "Ich habe ein Bruder.", null, null, "Ich habe einen Bruder.", "'Bruder' is masculine; accusative requires 'einen'."),
                Exercise("a1_acc_ex5", ExerciseType.TYPE_ANSWER, "What does 'der' become in accusative?", null, null, "den", "The masculine definite article changes from 'der' to 'den' in accusative.")
            ),
            difficulty = 2,
            orderIndex = 4
        ),
        GrammarRule(
            id = "a1_verb_sein",
            level = CefrLevel.A1,
            category = GrammarCategory.VERBS,
            title = "The Verb 'sein' (to be)",
            titleDe = "Das Verb 'sein'",
            shortSummary = "Master the most important irregular verb in German.",
            explanation = listOf(
                ExplanationBlock.Text(
                    "'Sein' (to be) is the most used verb in German and it's completely irregular. " +
                    "You need to memorize all its forms. It's used for descriptions, identity, professions, and much more."
                ),
                ExplanationBlock.Table(
                    title = "Conjugation of 'sein'",
                    headers = listOf("Pronoun", "Form", "Example", "English"),
                    rows = listOf(
                        listOf("ich", "bin", "Ich bin müde.", "I am tired."),
                        listOf("du", "bist", "Du bist nett.", "You are nice."),
                        listOf("er/sie/es", "ist", "Er ist Lehrer.", "He is a teacher."),
                        listOf("wir", "sind", "Wir sind hier.", "We are here."),
                        listOf("ihr", "seid", "Ihr seid spät.", "You (pl.) are late."),
                        listOf("sie/Sie", "sind", "Sie sind klug.", "They are smart.")
                    ),
                    highlightColumns = listOf(1)
                )
            ),
            examples = listOf(
                GrammarExample("Ich bin Student.", "I am a student.", listOf("bin"), "No article before professions!"),
                GrammarExample("Das Wetter ist schön.", "The weather is nice.", listOf("ist")),
                GrammarExample("Wir sind aus Deutschland.", "We are from Germany.", listOf("sind")),
                GrammarExample("Bist du fertig?", "Are you ready?", listOf("Bist"))
            ),
            commonMistakes = listOf(
                CommonMistake("Ich bin ein Student.", "Ich bin Student.", "In German, no article is used before professions with 'sein'."),
                CommonMistake("Du ist nett.", "Du bist nett.", "'Du' always goes with 'bist', never 'ist'.")
            ),
            tips = listOf(
                "Memorize: ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind",
                "No article before professions: 'Ich bin Arzt' (I am a doctor)",
                "'Sein' is also used as an auxiliary for Perfekt with movement verbs"
            ),
            audioNarrationText = "The verb 'sein' means 'to be' and it is completely irregular. The forms are: ich bin, du bist, er ist, wir sind, ihr seid, sie sind. For example, 'Ich bin Student' means 'I am a student'. Notice that in German, you don't use an article before professions when using 'sein'. 'Sein' is one of the most important verbs to memorize.",
            exercises = listOf(
                Exercise("a1_sein_ex1", ExerciseType.FILL_IN_BLANK, "Ich ___ glücklich.", null, null, "bin", "ich + sein = bin"),
                Exercise("a1_sein_ex2", ExerciseType.MULTIPLE_CHOICE, "Wir ___ Studenten.", null, listOf("bin", "bist", "ist", "sind"), "sind", "wir + sein = sind"),
                Exercise("a1_sein_ex3", ExerciseType.FILL_IN_BLANK, "Du ___ sehr nett.", null, null, "bist", "du + sein = bist"),
                Exercise("a1_sein_ex4", ExerciseType.TYPE_ANSWER, "Conjugate 'sein' for 'ihr':", null, null, "seid", "ihr + sein = seid"),
                Exercise("a1_sein_ex5", ExerciseType.SENTENCE_BUILDING, "Build: She / is / a teacher", null, null, "Sie ist Lehrerin.", "No article before professions!", dragItems = listOf("Sie", "ist", "Lehrerin."))
            ),
            difficulty = 1,
            orderIndex = 5
        ),
        GrammarRule(
            id = "a1_verb_haben",
            level = CefrLevel.A1,
            category = GrammarCategory.VERBS,
            title = "The Verb 'haben' (to have)",
            titleDe = "Das Verb 'haben'",
            shortSummary = "Learn the second most important verb in German.",
            explanation = listOf(
                ExplanationBlock.Text(
                    "'Haben' (to have) is the second most common verb. It's slightly irregular in the du and er/sie/es forms. " +
                    "It's essential for expressing possession and as an auxiliary in the Perfekt tense."
                ),
                ExplanationBlock.Table(
                    title = "Conjugation of 'haben'",
                    headers = listOf("Pronoun", "Form", "Example"),
                    rows = listOf(
                        listOf("ich", "habe", "Ich habe einen Hund."),
                        listOf("du", "hast", "Du hast Zeit."),
                        listOf("er/sie/es", "hat", "Er hat Hunger."),
                        listOf("wir", "haben", "Wir haben ein Auto."),
                        listOf("ihr", "habt", "Ihr habt recht."),
                        listOf("sie/Sie", "haben", "Sie haben Kinder.")
                    ),
                    highlightColumns = listOf(1)
                )
            ),
            examples = listOf(
                GrammarExample("Ich habe Hunger.", "I am hungry.", listOf("habe"), "Literally: 'I have hunger'"),
                GrammarExample("Hast du Geschwister?", "Do you have siblings?", listOf("Hast")),
                GrammarExample("Sie hat eine Idee.", "She has an idea.", listOf("hat")),
                GrammarExample("Wir haben keine Zeit.", "We have no time.", listOf("haben"))
            ),
            commonMistakes = listOf(
                CommonMistake("Du habst ein Buch.", "Du hast ein Buch.", "'Haben' drops the 'b' for du: hast, not habst."),
                CommonMistake("Er habt Hunger.", "Er hat Hunger.", "er/sie/es form is 'hat', not 'habt'. 'Habt' is for 'ihr'.")
            ),
            tips = listOf(
                "du hast (not habst!), er/sie/es hat (not habt!)",
                "'Haben' takes accusative: Ich habe einen Hund (not ein Hund, masculine!)",
                "German uses 'haben' where English uses 'to be': Ich habe Hunger = I am hungry"
            ),
            audioNarrationText = "The verb 'haben' means 'to have'. Its conjugation is: ich habe, du hast, er hat, wir haben, ihr habt, sie haben. Notice that the 'du' form drops the 'b': it's 'hast', not 'habst'. And 'er/sie/es' is 'hat', not 'habt'. 'Haben' is used for possession and also as a helping verb. German often uses 'haben' where English uses 'to be': 'Ich habe Hunger' literally means 'I have hunger' but translates to 'I am hungry'.",
            exercises = listOf(
                Exercise("a1_haben_ex1", ExerciseType.FILL_IN_BLANK, "Ich ___ zwei Brüder.", null, null, "habe", "ich + haben = habe"),
                Exercise("a1_haben_ex2", ExerciseType.MULTIPLE_CHOICE, "Er ___ ein neues Auto.", null, listOf("habe", "hast", "hat", "haben"), "hat", "er + haben = hat"),
                Exercise("a1_haben_ex3", ExerciseType.FILL_IN_BLANK, "Du ___ recht.", null, null, "hast", "du + haben = hast"),
                Exercise("a1_haben_ex4", ExerciseType.CORRECT_MISTAKE, "Wir habt keine Zeit.", null, null, "Wir haben keine Zeit.", "wir + haben = haben, not 'habt'.")
            ),
            difficulty = 1,
            orderIndex = 6
        ),
        GrammarRule(
            id = "a1_negation",
            level = CefrLevel.A1,
            category = GrammarCategory.NEGATION,
            title = "Negation (nicht & kein)",
            titleDe = "Verneinung",
            shortSummary = "Learn when to use 'nicht' and 'kein' to negate sentences.",
            explanation = listOf(
                ExplanationBlock.Text(
                    "German has two main ways to negate: 'nicht' (not) and 'kein' (no/not a). " +
                    "Use 'kein' to negate nouns with indefinite articles or no article. Use 'nicht' for everything else."
                ),
                ExplanationBlock.Table(
                    title = "nicht vs. kein",
                    headers = listOf("Use", "Rule", "Example"),
                    rows = listOf(
                        listOf("kein", "Replaces ein/eine", "Ich habe kein Auto."),
                        listOf("kein", "Before nouns without articles", "Ich habe keine Zeit."),
                        listOf("nicht", "Negates verbs", "Ich komme nicht."),
                        listOf("nicht", "Negates adjectives", "Das ist nicht schön."),
                        listOf("nicht", "Negates adverbs", "Er fährt nicht schnell.")
                    )
                ),
                ExplanationBlock.ExpandableNote(
                    title = "Where does 'nicht' go in a sentence?",
                    content = "'Nicht' usually goes at the end of the sentence or before the word it negates. " +
                    "Before adjectives/adverbs: 'Das ist nicht gut.' Before prepositional phrases: 'Ich gehe nicht nach Hause.' " +
                    "At the end if negating the whole sentence: 'Ich verstehe das nicht.'"
                )
            ),
            examples = listOf(
                GrammarExample("Ich habe kein Geld.", "I have no money.", listOf("kein")),
                GrammarExample("Das ist nicht richtig.", "That is not correct.", listOf("nicht")),
                GrammarExample("Er trinkt keinen Kaffee.", "He doesn't drink coffee.", listOf("keinen"), "'kein' changes like 'ein': keinen in acc. masc."),
                GrammarExample("Ich komme heute nicht.", "I'm not coming today.", listOf("nicht"))
            ),
            commonMistakes = listOf(
                CommonMistake("Ich habe nicht Auto.", "Ich habe kein Auto.", "Use 'kein' before nouns, not 'nicht'."),
                CommonMistake("Das ist kein gut.", "Das ist nicht gut.", "Use 'nicht' before adjectives, not 'kein'.")
            ),
            tips = listOf(
                "kein replaces ein/eine → Ich habe ein Auto → Ich habe kein Auto",
                "nicht negates everything else (verbs, adjectives, adverbs)",
                "'kein' declines like 'ein': kein, keine, keinen, keinem, keiner"
            ),
            audioNarrationText = "German uses two words for negation: 'nicht' and 'kein'. Use 'kein' when you want to negate a noun that would normally have an indefinite article or no article. For example, 'Ich habe ein Auto' becomes 'Ich habe kein Auto'. Use 'nicht' to negate verbs, adjectives, and adverbs. For example, 'Das ist nicht gut'. Remember: 'kein' declines like 'ein', so in accusative masculine it becomes 'keinen'.",
            exercises = listOf(
                Exercise("a1_neg_ex1", ExerciseType.MULTIPLE_CHOICE, "Ich habe ___ Bruder.", null, listOf("nicht", "kein", "keinen"), "keinen", "'Bruder' is masculine, accusative → keinen."),
                Exercise("a1_neg_ex2", ExerciseType.MULTIPLE_CHOICE, "Das Wetter ist ___ schön.", null, listOf("nicht", "kein", "keine"), "nicht", "Before adjectives, use 'nicht'."),
                Exercise("a1_neg_ex3", ExerciseType.FILL_IN_BLANK, "Sie hat ___ Kinder.", null, null, "keine", "Plural noun → keine."),
                Exercise("a1_neg_ex4", ExerciseType.CORRECT_MISTAKE, "Ich spreche nicht Deutsch.", null, null, "Ich spreche kein Deutsch.", "'Deutsch' as a noun (language) uses 'kein'.")
            ),
            difficulty = 2,
            orderIndex = 7
        ),
        GrammarRule(
            id = "a1_word_order",
            level = CefrLevel.A1,
            category = GrammarCategory.WORD_ORDER,
            title = "Basic Word Order (SVO)",
            titleDe = "Wortstellung",
            shortSummary = "Learn the basic sentence structure: Subject-Verb-Object and verb-second rule.",
            explanation = listOf(
                ExplanationBlock.Text(
                    "German follows a Subject-Verb-Object (SVO) word order in main clauses, similar to English. " +
                    "But the most important rule is: THE VERB IS ALWAYS IN SECOND POSITION. " +
                    "If something other than the subject comes first, the subject moves after the verb."
                ),
                ExplanationBlock.WordOrderDiagram(
                    title = "Standard Word Order",
                    positions = listOf(
                        WordPosition("Position 1", "Subject", "Ich"),
                        WordPosition("Position 2", "VERB", "lerne"),
                        WordPosition("Position 3+", "Objects/Adverbs", "Deutsch.")
                    )
                ),
                ExplanationBlock.WordOrderDiagram(
                    title = "Inverted Word Order (Time/Place first)",
                    positions = listOf(
                        WordPosition("Position 1", "Time/Place", "Heute"),
                        WordPosition("Position 2", "VERB", "lerne"),
                        WordPosition("Position 3", "Subject", "ich"),
                        WordPosition("Position 4+", "Rest", "Deutsch.")
                    )
                ),
                ExplanationBlock.InteractiveExample(
                    sentence = "Morgen fahre ich nach Berlin.",
                    words = listOf(
                        InteractiveWord("Morgen", "Time expression in Position 1", true),
                        InteractiveWord("fahre", "Verb MUST be in Position 2", true),
                        InteractiveWord("ich", "Subject moves to Position 3", true),
                        InteractiveWord("nach Berlin.", "Destination", false)
                    ),
                    translation = "Tomorrow I'm going to Berlin."
                )
            ),
            examples = listOf(
                GrammarExample("Ich trinke Kaffee.", "I drink coffee.", listOf("Ich", "trinke"), "Standard SVO"),
                GrammarExample("Heute trinke ich Kaffee.", "Today I drink coffee.", listOf("Heute", "trinke", "ich"), "Verb stays in position 2"),
                GrammarExample("Am Montag habe ich frei.", "On Monday I have off.", listOf("Am Montag", "habe", "ich")),
                GrammarExample("Sprichst du Deutsch?", "Do you speak German?", listOf("Sprichst"), "Yes/No questions: verb first")
            ),
            commonMistakes = listOf(
                CommonMistake("Heute ich trinke Kaffee.", "Heute trinke ich Kaffee.", "When Position 1 ≠ subject, the verb still stays in Position 2, and the subject moves to Position 3."),
                CommonMistake("Ich Kaffee trinke.", "Ich trinke Kaffee.", "The verb must be in Position 2, not at the end (that's for subordinate clauses).")
            ),
            tips = listOf(
                "GOLDEN RULE: The conjugated verb is ALWAYS in position 2 in main clauses.",
                "In yes/no questions, the verb comes FIRST.",
                "In W-questions (Wer? Was? Wo?), the question word is Position 1, verb Position 2."
            ),
            audioNarrationText = "In German, the most important word order rule is that the conjugated verb must be in the second position. In a normal sentence, the order is Subject, Verb, Object. For example, 'Ich trinke Kaffee'. But if you start with a time expression or another element, the verb still stays in position two, and the subject moves to position three. For example, 'Heute trinke ich Kaffee'. In yes/no questions, the verb comes first: 'Trinkst du Kaffee?'",
            exercises = listOf(
                Exercise("a1_wo_ex1", ExerciseType.SENTENCE_BUILDING, "Build: Today / I / go / to school", null, null, "Heute gehe ich zur Schule.", "Verb must be in position 2.", dragItems = listOf("Heute", "gehe", "ich", "zur Schule.")),
                Exercise("a1_wo_ex2", ExerciseType.CORRECT_MISTAKE, "Morgen ich fahre nach Hamburg.", null, null, "Morgen fahre ich nach Hamburg.", "Verb must be in position 2. Subject moves after the verb."),
                Exercise("a1_wo_ex3", ExerciseType.MULTIPLE_CHOICE, "Which sentence has correct word order?", null, listOf("Heute ich lerne Deutsch.", "Heute lerne ich Deutsch.", "Ich heute lerne Deutsch."), "Heute lerne ich Deutsch.", "Verb in position 2: 'Heute lerne ich Deutsch.'")
            ),
            difficulty = 2,
            orderIndex = 8
        ),
        GrammarRule(
            id = "a1_personal_pronouns",
            level = CefrLevel.A1,
            category = GrammarCategory.PRONOUNS,
            title = "Personal Pronouns",
            titleDe = "Personalpronomen",
            shortSummary = "Learn the German personal pronouns: ich, du, er, sie, es, wir, ihr, sie/Sie.",
            explanation = listOf(
                ExplanationBlock.Text(
                    "Personal pronouns replace nouns to avoid repetition. German has more pronoun distinctions than English: " +
                    "there's a formal 'you' (Sie), an informal singular 'you' (du), and an informal plural 'you' (ihr)."
                ),
                ExplanationBlock.Table(
                    title = "Personal Pronouns",
                    headers = listOf("German", "English", "Usage"),
                    rows = listOf(
                        listOf("ich", "I", "1st person singular"),
                        listOf("du", "you (informal)", "2nd person singular"),
                        listOf("er", "he", "3rd person singular masculine"),
                        listOf("sie", "she", "3rd person singular feminine"),
                        listOf("es", "it", "3rd person singular neuter"),
                        listOf("wir", "we", "1st person plural"),
                        listOf("ihr", "you (informal pl.)", "2nd person plural"),
                        listOf("sie", "they", "3rd person plural"),
                        listOf("Sie", "you (formal)", "2nd person formal (always capitalized)")
                    ),
                    highlightColumns = listOf(0)
                )
            ),
            examples = listOf(
                GrammarExample("Ich komme aus Frankreich.", "I come from France.", listOf("Ich")),
                GrammarExample("Können Sie mir helfen?", "Can you help me? (formal)", listOf("Sie")),
                GrammarExample("Der Tisch ist groß. Er ist braun.", "The table is big. It is brown.", listOf("Er"), "'Er' because 'Tisch' is masculine")
            ),
            commonMistakes = listOf(
                CommonMistake("Die Lampe ist schön. Er ist neu.", "Die Lampe ist schön. Sie ist neu.", "'Lampe' is feminine → use 'sie', not 'er'."),
                CommonMistake("Können sie mir helfen? (to a stranger)", "Können Sie mir helfen?", "Formal 'You' is always capitalized: 'Sie'.")
            ),
            tips = listOf(
                "The pronoun must match the GRAMMATICAL gender of the noun, not the natural gender.",
                "Always capitalize 'Sie' (formal you) — lowercase 'sie' means 'she' or 'they'.",
                "Use 'du' with friends, family, children. Use 'Sie' with strangers, authority figures."
            ),
            audioNarrationText = "German personal pronouns are: ich (I), du (informal you), er (he), sie (she), es (it), wir (we), ihr (informal plural you), sie (they), and Sie (formal you, always capitalized). Remember that the pronoun must match the grammatical gender of the noun it replaces. 'Der Tisch' becomes 'er', 'die Lampe' becomes 'sie', and 'das Buch' becomes 'es'.",
            exercises = listOf(
                Exercise("a1_pp_ex1", ExerciseType.MULTIPLE_CHOICE, "Der Computer ist neu. ___ ist schnell.", null, listOf("Er", "Sie", "Es"), "Er", "'Computer' is masculine → 'er'."),
                Exercise("a1_pp_ex2", ExerciseType.FILL_IN_BLANK, "Die Blume ist schön. ___ ist rot.", null, null, "Sie", "'Blume' is feminine → 'sie'."),
                Exercise("a1_pp_ex3", ExerciseType.TYPE_ANSWER, "Which pronoun replaces 'das Kind'?", null, null, "es", "'Kind' is neuter → 'es'.")
            ),
            difficulty = 1,
            orderIndex = 9
        )
    )

    // ─────────────────────────────────────────────
    // A2 LEVEL
    // ─────────────────────────────────────────────
    private fun getA2Rules(): List<GrammarRule> = listOf(
        GrammarRule(
            id = "a2_dative_case",
            level = CefrLevel.A2,
            category = GrammarCategory.CASES,
            title = "Dative Case",
            titleDe = "Dativ",
            shortSummary = "The dative case marks the indirect object — to/for whom something is done.",
            explanation = listOf(
                ExplanationBlock.Text(
                    "The dative case (Dativ) is used for the indirect object — the recipient of an action. " +
                    "It answers 'Wem?' (To whom?). All article forms change in the dative."
                ),
                ExplanationBlock.Table(
                    title = "Articles in Dative Case",
                    headers = listOf("Gender", "Nom.", "Acc.", "Dat."),
                    rows = listOf(
                        listOf("Masculine", "der/ein", "den/einen", "dem/einem"),
                        listOf("Feminine", "die/eine", "die/eine", "der/einer"),
                        listOf("Neuter", "das/ein", "das/ein", "dem/einem"),
                        listOf("Plural", "die/—", "die/—", "den + -n / —")
                    ),
                    highlightColumns = listOf(3)
                ),
                ExplanationBlock.ColorCodedExample(
                    sentence = "Ich gebe dem Kind einen Ball.",
                    parts = listOf(
                        WordPart("Ich", 0xFF4CAF50, "subject"),
                        WordPart("gebe", 0xFF757575, "verb"),
                        WordPart("dem Kind", 0xFF2196F3, "dative (to whom)"),
                        WordPart("einen Ball.", 0xFFE91E63, "accusative (what)")
                    ),
                    translation = "I give the child a ball."
                )
            ),
            examples = listOf(
                GrammarExample("Ich helfe dem Mann.", "I help the man.", listOf("dem Mann"), "helfen takes dative"),
                GrammarExample("Er gibt der Frau ein Geschenk.", "He gives the woman a gift.", listOf("der Frau")),
                GrammarExample("Wir danken den Lehrern.", "We thank the teachers.", listOf("den Lehrern"), "Plural dat.: den + noun + -n")
            ),
            commonMistakes = listOf(
                CommonMistake("Ich helfe der Mann.", "Ich helfe dem Mann.", "'helfen' requires dative: der → dem for masculine."),
                CommonMistake("Er gibt die Frau ein Buch.", "Er gibt der Frau ein Buch.", "Indirect object is dative: die → der for feminine.")
            ),
            tips = listOf(
                "Common dative verbs: helfen, danken, gefallen, gehören, schmecken, passen",
                "Dative prepositions: aus, bei, mit, nach, seit, von, zu",
                "Plural dative: add -n to the noun if it doesn't already end in -n or -s"
            ),
            audioNarrationText = "The dative case marks the indirect object — the person who receives something. In the dative, 'der' becomes 'dem', 'die' becomes 'der', 'das' becomes 'dem', and plural 'die' becomes 'den' plus an '-n' on the noun. Some verbs always take dative, like 'helfen', 'danken', and 'gefallen'. For example, 'Ich helfe dem Mann' means 'I help the man'.",
            exercises = listOf(
                Exercise("a2_dat_ex1", ExerciseType.MULTIPLE_CHOICE, "Ich helfe ___ Frau. (the)", null, listOf("die", "der", "dem"), "der", "Dative feminine: die → der."),
                Exercise("a2_dat_ex2", ExerciseType.FILL_IN_BLANK, "Er gibt ___ Kind ein Buch. (the)", null, null, "dem", "Dative neuter: das → dem."),
                Exercise("a2_dat_ex3", ExerciseType.CORRECT_MISTAKE, "Ich danke die Lehrerin.", null, null, "Ich danke der Lehrerin.", "'danken' requires dative: die → der."),
                Exercise("a2_dat_ex4", ExerciseType.TYPE_ANSWER, "What does 'die' (feminine) become in dative?", null, null, "der", "Feminine definite article in dative: die → der."),
                Exercise("a2_dat_ex5", ExerciseType.MULTIPLE_CHOICE, "Wir helfen ___ Kindern.", null, listOf("die", "das", "den"), "den", "Plural dative: die → den, plus -n on noun.")
            ),
            difficulty = 2,
            orderIndex = 0
        ),
        GrammarRule(
            id = "a2_perfekt",
            level = CefrLevel.A2,
            category = GrammarCategory.TENSES,
            title = "Present Perfect (Perfekt)",
            titleDe = "Perfekt",
            shortSummary = "Learn to talk about the past using haben/sein + past participle.",
            explanation = listOf(
                ExplanationBlock.Text(
                    "The Perfekt is the most common past tense in spoken German. It's formed with an auxiliary verb " +
                    "(haben or sein) + the past participle (Partizip II). The auxiliary is in position 2, and the past participle goes to the end."
                ),
                ExplanationBlock.Table(
                    title = "Perfekt Formation",
                    headers = listOf("Type", "Aux.", "Past Participle", "Example"),
                    rows = listOf(
                        listOf("Regular", "haben", "ge- + stem + -t", "Ich habe gespielt."),
                        listOf("Irregular", "haben", "ge- + stem + -en", "Ich habe getrunken."),
                        listOf("Movement", "sein", "ge- + stem + -en", "Ich bin gegangen."),
                        listOf("Change of state", "sein", "varies", "Er ist aufgewacht.")
                    ),
                    highlightColumns = listOf(1, 2)
                ),
                ExplanationBlock.WordOrderDiagram(
                    title = "Perfekt Word Order",
                    positions = listOf(
                        WordPosition("Subject", "Ich", ""),
                        WordPosition("Auxiliary (Pos. 2)", "habe", "haben/sein conjugated"),
                        WordPosition("Middle", "gestern Kaffee", "objects, adverbs"),
                        WordPosition("Past Participle (End)", "getrunken.", "always at the end")
                    )
                )
            ),
            examples = listOf(
                GrammarExample("Ich habe Deutsch gelernt.", "I learned German.", listOf("habe", "gelernt")),
                GrammarExample("Wir sind nach Berlin gefahren.", "We went to Berlin.", listOf("sind", "gefahren"), "Movement verb → sein"),
                GrammarExample("Hast du das Buch gelesen?", "Did you read the book?", listOf("Hast", "gelesen")),
                GrammarExample("Sie ist gestern angekommen.", "She arrived yesterday.", listOf("ist", "angekommen"))
            ),
            commonMistakes = listOf(
                CommonMistake("Ich bin Deutsch gelernt.", "Ich habe Deutsch gelernt.", "'lernen' uses 'haben', not 'sein'."),
                CommonMistake("Ich habe nach Berlin gefahren.", "Ich bin nach Berlin gefahren.", "'fahren' (movement) uses 'sein'.")
            ),
            tips = listOf(
                "Most verbs use 'haben'. Use 'sein' only for movement/change of state verbs.",
                "Common 'sein' verbs: gehen, kommen, fahren, fliegen, laufen, sein, werden, bleiben",
                "The past participle always goes to the END of the sentence.",
                "Regular verbs: ge + stem + t (gemacht, gespielt, gelernt)",
                "Irregular verbs: ge + changed stem + en (getrunken, gegessen, geschrieben)"
            ),
            audioNarrationText = "The Perfekt tense is the most common past tense in spoken German. It uses two parts: an auxiliary verb, either 'haben' or 'sein', plus the past participle at the end of the sentence. Regular verbs form the past participle with 'ge-' plus the stem plus '-t', like 'gemacht' or 'gespielt'. Irregular verbs use 'ge-' plus a changed stem plus '-en', like 'getrunken' or 'gegessen'. Most verbs use 'haben', but movement verbs like 'gehen', 'fahren', and 'kommen' use 'sein'.",
            exercises = listOf(
                Exercise("a2_pf_ex1", ExerciseType.MULTIPLE_CHOICE, "Ich ___ gestern viel ___. (lernen)", null, listOf("habe...gelernt", "bin...gelernt", "habe...gelearnt"), "habe...gelernt", "'lernen' uses 'haben' + ge+lern+t = gelernt"),
                Exercise("a2_pf_ex2", ExerciseType.FILL_IN_BLANK, "Er ___ nach Hause gegangen.", null, null, "ist", "'gehen' (movement) uses 'sein'."),
                Exercise("a2_pf_ex3", ExerciseType.TYPE_ANSWER, "What is the past participle of 'spielen'?", null, null, "gespielt", "Regular: ge + spiel + t = gespielt."),
                Exercise("a2_pf_ex4", ExerciseType.CORRECT_MISTAKE, "Ich habe nach Berlin geflogen.", null, null, "Ich bin nach Berlin geflogen.", "'fliegen' (movement) uses 'sein'."),
                Exercise("a2_pf_ex5", ExerciseType.SENTENCE_BUILDING, "Build: I / have / a book / read", null, null, "Ich habe ein Buch gelesen.", "Past participle goes to the end.", dragItems = listOf("Ich", "habe", "ein Buch", "gelesen."))
            ),
            difficulty = 2,
            orderIndex = 1
        ),
        GrammarRule(
            id = "a2_modal_verbs",
            level = CefrLevel.A2,
            category = GrammarCategory.MODAL_VERBS,
            title = "Modal Verbs",
            titleDe = "Modalverben",
            shortSummary = "Learn können, müssen, wollen, sollen, dürfen, mögen — and how to use them.",
            explanation = listOf(
                ExplanationBlock.Text(
                    "Modal verbs modify the meaning of another verb. They express ability, necessity, desire, permission, and obligation. " +
                    "The modal verb is conjugated in position 2, and the main verb goes to the end in infinitive form."
                ),
                ExplanationBlock.Table(
                    title = "Modal Verbs Overview",
                    headers = listOf("Verb", "Meaning", "ich", "du", "er/sie/es", "wir"),
                    rows = listOf(
                        listOf("können", "can/able to", "kann", "kannst", "kann", "können"),
                        listOf("müssen", "must/have to", "muss", "musst", "muss", "müssen"),
                        listOf("wollen", "want to", "will", "willst", "will", "wollen"),
                        listOf("sollen", "should/supposed to", "soll", "sollst", "soll", "sollen"),
                        listOf("dürfen", "may/allowed to", "darf", "darfst", "darf", "dürfen"),
                        listOf("mögen", "to like", "mag", "magst", "mag", "mögen")
                    ),
                    highlightColumns = listOf(0, 1)
                ),
                ExplanationBlock.WordOrderDiagram(
                    title = "Modal Verb Word Order",
                    positions = listOf(
                        WordPosition("Subject", "Ich", ""),
                        WordPosition("Modal (Pos. 2)", "kann", "conjugated modal"),
                        WordPosition("Middle", "gut", "adverbs, objects"),
                        WordPosition("Infinitive (End)", "schwimmen.", "main verb at end")
                    )
                )
            ),
            examples = listOf(
                GrammarExample("Ich kann Deutsch sprechen.", "I can speak German.", listOf("kann", "sprechen")),
                GrammarExample("Du musst jetzt gehen.", "You must go now.", listOf("musst", "gehen")),
                GrammarExample("Wir wollen Pizza essen.", "We want to eat pizza.", listOf("wollen", "essen")),
                GrammarExample("Darf ich hier sitzen?", "May I sit here?", listOf("Darf", "sitzen"))
            ),
            commonMistakes = listOf(
                CommonMistake("Ich kann spreche Deutsch.", "Ich kann Deutsch sprechen.", "The main verb must be in infinitive form at the end."),
                CommonMistake("Ich will gehen nach Hause.", "Ich will nach Hause gehen.", "The infinitive goes to the very end of the sentence.")
            ),
            tips = listOf(
                "ich and er/sie/es have the same form for all modals (no -e or -t ending)",
                "The main verb goes to the END in infinitive form",
                "möchten (would like) is the Konjunktiv II of mögen, very common in A2"
            ),
            audioNarrationText = "Modal verbs in German are: können (can), müssen (must), wollen (want), sollen (should), dürfen (may), and mögen (like). When using a modal verb, it is conjugated and placed in position two, while the main verb goes to the end of the sentence in its infinitive form. For example, 'Ich kann Deutsch sprechen' means 'I can speak German'. Note that 'ich' and 'er/sie/es' forms are identical for all modal verbs.",
            exercises = listOf(
                Exercise("a2_mv_ex1", ExerciseType.MULTIPLE_CHOICE, "Ich ___ Deutsch sprechen. (can)", null, listOf("kann", "kannst", "können"), "kann", "ich + können = kann"),
                Exercise("a2_mv_ex2", ExerciseType.FILL_IN_BLANK, "Du ___ jetzt nach Hause gehen. (must)", null, null, "musst", "du + müssen = musst"),
                Exercise("a2_mv_ex3", ExerciseType.SENTENCE_BUILDING, "Build: She wants to buy a book.", null, null, "Sie will ein Buch kaufen.", "Modal in pos. 2, infinitive at end.", dragItems = listOf("Sie", "will", "ein Buch", "kaufen.")),
                Exercise("a2_mv_ex4", ExerciseType.CORRECT_MISTAKE, "Ich muss spreche Deutsch.", null, null, "Ich muss Deutsch sprechen.", "After modal verbs, use infinitive form, not conjugated."),
                Exercise("a2_mv_ex5", ExerciseType.TYPE_ANSWER, "Conjugate 'dürfen' for 'er':", null, null, "darf", "er + dürfen = darf")
            ),
            difficulty = 2,
            orderIndex = 2
        ),
        GrammarRule(
            id = "a2_prepositions_acc_dat",
            level = CefrLevel.A2,
            category = GrammarCategory.PREPOSITIONS,
            title = "Prepositions with Accusative & Dative",
            titleDe = "Präpositionen mit Akkusativ und Dativ",
            shortSummary = "Learn which prepositions take accusative and which take dative.",
            explanation = listOf(
                ExplanationBlock.Text(
                    "German prepositions govern specific cases. Some always require accusative, some always require dative, " +
                    "and a group of two-way prepositions (Wechselpräpositionen) can take either depending on meaning."
                ),
                ExplanationBlock.Table(
                    title = "Prepositions by Case",
                    headers = listOf("Case", "Prepositions", "Memory Aid"),
                    rows = listOf(
                        listOf("Accusative", "durch, für, gegen, ohne, um", "\"DOGFU\" – Durch, Ohne, Gegen, Für, Um"),
                        listOf("Dative", "aus, bei, mit, nach, seit, von, zu", "\"Ab Montag nach sechs von zu (Hause)\""),
                        listOf("Two-way", "an, auf, hinter, in, neben, über, unter, vor, zwischen", "Movement → Acc., Location → Dat.")
                    )
                ),
                ExplanationBlock.ExpandableNote(
                    title = "Two-way prepositions: Wohin vs. Wo?",
                    content = "If you can ask 'Wohin?' (Where to? → movement/direction), use accusative. " +
                    "If you can ask 'Wo?' (Where? → location/position), use dative. " +
                    "Example: 'Ich gehe in den Park.' (Wohin? → Acc.) vs. 'Ich bin in dem Park.' (Wo? → Dat.)"
                )
            ),
            examples = listOf(
                GrammarExample("Ich fahre durch den Tunnel.", "I drive through the tunnel.", listOf("durch den"), "durch + accusative"),
                GrammarExample("Er kommt aus der Schweiz.", "He comes from Switzerland.", listOf("aus der"), "aus + dative"),
                GrammarExample("Ich lege das Buch auf den Tisch.", "I put the book on the table.", listOf("auf den"), "Movement → accusative"),
                GrammarExample("Das Buch liegt auf dem Tisch.", "The book is on the table.", listOf("auf dem"), "Location → dative")
            ),
            commonMistakes = listOf(
                CommonMistake("Ich gehe in dem Park.", "Ich gehe in den Park.", "Movement → accusative: in den Park (Wohin?)"),
                CommonMistake("Er sitzt auf den Stuhl.", "Er sitzt auf dem Stuhl.", "Location → dative: auf dem Stuhl (Wo?)")
            ),
            tips = listOf(
                "Two-way prepositions: Movement (Wohin?) → Accusative, Location (Wo?) → Dative",
                "Contractions: in + dem = im, in + das = ins, an + dem = am, an + das = ans, zu + dem = zum, zu + der = zur",
                "durch, für, gegen, ohne, um → ALWAYS accusative",
                "aus, bei, mit, nach, seit, von, zu → ALWAYS dative"
            ),
            audioNarrationText = "German prepositions require specific cases. Some always take accusative: durch, für, gegen, ohne, and um. Some always take dative: aus, bei, mit, nach, seit, von, and zu. The two-way prepositions — an, auf, hinter, in, neben, über, unter, vor, zwischen — take accusative when there's movement to a place, and dative when describing a location. For example, 'Ich gehe in den Park' uses accusative because I'm moving to the park, but 'Ich bin im Park' uses dative because I'm already there.",
            exercises = listOf(
                Exercise("a2_prep_ex1", ExerciseType.MULTIPLE_CHOICE, "Ich fahre durch ___ Stadt. (feminine)", null, listOf("die", "der", "dem"), "die", "durch + accusative. Feminine acc. = die."),
                Exercise("a2_prep_ex2", ExerciseType.FILL_IN_BLANK, "Er kommt aus ___ Türkei. (feminine)", null, null, "der", "aus + dative. Feminine dat. = der."),
                Exercise("a2_prep_ex3", ExerciseType.MULTIPLE_CHOICE, "Das Buch liegt auf ___ Tisch. (location, masc.)", null, listOf("den", "dem", "der"), "dem", "Location (Wo?) → dative. Masc. dat. = dem."),
                Exercise("a2_prep_ex4", ExerciseType.CORRECT_MISTAKE, "Ich gehe in dem Supermarkt.", null, null, "Ich gehe in den Supermarkt.", "Movement (Wohin?) → accusative: in den."),
                Exercise("a2_prep_ex5", ExerciseType.TYPE_ANSWER, "What is the contraction of 'in + dem'?", null, null, "im", "in + dem = im")
            ),
            difficulty = 3,
            orderIndex = 3
        ),
        GrammarRule(
            id = "a2_possessive_pronouns",
            level = CefrLevel.A2,
            category = GrammarCategory.PRONOUNS,
            title = "Possessive Pronouns",
            titleDe = "Possessivpronomen",
            shortSummary = "Learn mein, dein, sein, ihr, unser, euer — and their endings.",
            explanation = listOf(
                ExplanationBlock.Text(
                    "Possessive pronouns show ownership. They take endings like 'ein/kein' — changing based on gender, case, and number."
                ),
                ExplanationBlock.Table(
                    title = "Possessive Pronouns",
                    headers = listOf("Pronoun", "Possessive", "Example"),
                    rows = listOf(
                        listOf("ich", "mein", "mein Buch (my book)"),
                        listOf("du", "dein", "dein Haus (your house)"),
                        listOf("er/es", "sein", "sein Auto (his/its car)"),
                        listOf("sie (she)", "ihr", "ihr Kleid (her dress)"),
                        listOf("wir", "unser", "unser Lehrer (our teacher)"),
                        listOf("ihr", "euer", "euer Hund (your dog)"),
                        listOf("sie/Sie", "ihr/Ihr", "ihr/Ihr Zimmer (their/Your room)")
                    ),
                    highlightColumns = listOf(1)
                )
            ),
            examples = listOf(
                GrammarExample("Das ist mein Bruder.", "That is my brother.", listOf("mein")),
                GrammarExample("Wo ist deine Tasche?", "Where is your bag?", listOf("deine"), "feminine → deine"),
                GrammarExample("Ich mag seinen Hund.", "I like his dog.", listOf("seinen"), "masculine accusative → seinen"),
                GrammarExample("Unsere Lehrerin ist nett.", "Our teacher is nice.", listOf("Unsere"))
            ),
            commonMistakes = listOf(
                CommonMistake("Das ist mein Tasche.", "Das ist meine Tasche.", "'Tasche' is feminine → meine (not mein)."),
                CommonMistake("Ich sehe sein Katze.", "Ich sehe seine Katze.", "'Katze' is feminine → seine (acc. fem. = -e).")
            ),
            tips = listOf(
                "Possessives decline like 'ein': mein, meine, meinen, meinem, meiner, etc.",
                "'euer' drops the second 'e' when adding endings: euer → eure (not euere)",
                "sein = his/its, ihr = her/their — context clarifies"
            ),
            audioNarrationText = "Possessive pronouns in German are: mein (my), dein (your informal), sein (his/its), ihr (her/their), unser (our), euer (your plural), and Ihr (your formal). They take the same endings as 'ein'. So for masculine nominative: mein Bruder, for feminine nominative: meine Schwester, for neuter nominative: mein Kind. Remember to add the correct endings based on gender, case, and number.",
            exercises = listOf(
                Exercise("a2_poss_ex1", ExerciseType.FILL_IN_BLANK, "Das ist ___ Hund. (my, masc. nom.)", null, null, "mein", "Masculine nominative: mein."),
                Exercise("a2_poss_ex2", ExerciseType.MULTIPLE_CHOICE, "Wo ist ___ Tasche? (your, fem. nom.)", null, listOf("dein", "deine", "deinen"), "deine", "Feminine nominative: deine."),
                Exercise("a2_poss_ex3", ExerciseType.CORRECT_MISTAKE, "Ich mag sein Schwester.", null, null, "Ich mag seine Schwester.", "Feminine accusative: seine (not sein)."),
                Exercise("a2_poss_ex4", ExerciseType.TYPE_ANSWER, "What is 'our' in German?", null, null, "unser", "wir → unser")
            ),
            difficulty = 2,
            orderIndex = 4
        ),
        GrammarRule(
            id = "a2_separable_verbs",
            level = CefrLevel.A2,
            category = GrammarCategory.VERBS,
            title = "Separable Verbs",
            titleDe = "Trennbare Verben",
            shortSummary = "Learn verbs like 'aufstehen', 'anfangen', 'mitkommen' that split apart in sentences.",
            explanation = listOf(
                ExplanationBlock.Text(
                    "Many German verbs have a separable prefix. In the present tense, the prefix separates from the verb and moves to the end of the sentence. " +
                    "Common separable prefixes: ab-, an-, auf-, aus-, ein-, mit-, vor-, zu-, zurück-."
                ),
                ExplanationBlock.InteractiveExample(
                    sentence = "Ich stehe um 7 Uhr auf.",
                    words = listOf(
                        InteractiveWord("Ich", "Subject", false),
                        InteractiveWord("stehe", "Verb stem stays in position 2", true),
                        InteractiveWord("um 7 Uhr", "Time expression", false),
                        InteractiveWord("auf.", "Prefix goes to the end!", true)
                    ),
                    translation = "I get up at 7 o'clock."
                )
            ),
            examples = listOf(
                GrammarExample("Der Zug kommt um 8 Uhr an.", "The train arrives at 8.", listOf("kommt", "an"), "an|kommen"),
                GrammarExample("Ich rufe dich morgen an.", "I'll call you tomorrow.", listOf("rufe", "an"), "an|rufen"),
                GrammarExample("Machst du das Fenster auf?", "Are you opening the window?", listOf("Machst", "auf"), "auf|machen"),
                GrammarExample("Ich habe gestern eingekauft.", "I shopped yesterday.", listOf("eingekauft"), "Perfekt: prefix + ge + stem + t")
            ),
            commonMistakes = listOf(
                CommonMistake("Ich aufstehe um 7 Uhr.", "Ich stehe um 7 Uhr auf.", "The prefix separates and goes to the END."),
                CommonMistake("Ich habe angefangt.", "Ich habe angefangen.", "'anfangen' is irregular: angefangen (not angefangt).")
            ),
            tips = listOf(
                "In present tense: prefix goes to the end of the main clause",
                "In Perfekt: prefix + ge + stem + t/en → aufgemacht, angekommen",
                "With modal verbs, the verb stays together: Ich muss aufstehen.",
                "Stressed prefix = separable. Unstressed = inseparable (be-, er-, ver-, ent-, zer-)."
            ),
            audioNarrationText = "Separable verbs in German have a prefix that detaches and moves to the end of the sentence. For example, 'aufstehen' means 'to get up'. In a sentence, it becomes 'Ich stehe um 7 Uhr auf' — the 'auf' goes to the end. In the Perfekt, the 'ge-' goes between the prefix and the stem: 'aufgestanden'. When used with a modal verb, the separable verb stays together in infinitive form at the end: 'Ich muss aufstehen'.",
            exercises = listOf(
                Exercise("a2_sep_ex1", ExerciseType.SENTENCE_BUILDING, "Build: I / get up / at 6 o'clock", null, null, "Ich stehe um 6 Uhr auf.", "Prefix goes to the end.", dragItems = listOf("Ich", "stehe", "um 6 Uhr", "auf.")),
                Exercise("a2_sep_ex2", ExerciseType.FILL_IN_BLANK, "Der Zug ___ um 9 Uhr ___. (ankommen)", null, null, "kommt...an", "ankommen → kommt ... an"),
                Exercise("a2_sep_ex3", ExerciseType.CORRECT_MISTAKE, "Ich aufmache die Tür.", null, null, "Ich mache die Tür auf.", "Prefix separates: mache ... auf."),
                Exercise("a2_sep_ex4", ExerciseType.TYPE_ANSWER, "What is the past participle of 'aufmachen'?", null, null, "aufgemacht", "Prefix + ge + stem + t: aufgemacht.")
            ),
            difficulty = 2,
            orderIndex = 5
        ),
        GrammarRule(
            id = "a2_imperative",
            level = CefrLevel.A2,
            category = GrammarCategory.VERBS,
            title = "Imperative (Commands)",
            titleDe = "Imperativ",
            shortSummary = "Learn to give commands and instructions in German.",
            explanation = listOf(
                ExplanationBlock.Text(
                    "The imperative is used for commands, requests, and instructions. German has three imperative forms: " +
                    "du (informal singular), ihr (informal plural), and Sie (formal)."
                ),
                ExplanationBlock.Table(
                    title = "Imperative Forms: machen (to do/make)",
                    headers = listOf("Form", "Imperative", "Example"),
                    rows = listOf(
                        listOf("du", "Mach!", "Mach die Tür zu!"),
                        listOf("ihr", "Macht!", "Macht eure Hausaufgaben!"),
                        listOf("Sie", "Machen Sie!", "Machen Sie bitte das Fenster auf!")
                    ),
                    highlightColumns = listOf(1)
                )
            ),
            examples = listOf(
                GrammarExample("Komm her!", "Come here! (informal)", listOf("Komm")),
                GrammarExample("Sprechen Sie bitte langsamer.", "Please speak more slowly. (formal)", listOf("Sprechen Sie")),
                GrammarExample("Esst euer Gemüse!", "Eat your vegetables! (plural)", listOf("Esst")),
                GrammarExample("Sei ruhig!", "Be quiet!", listOf("Sei"), "Irregular: sein → sei")
            ),
            commonMistakes = listOf(
                CommonMistake("Gehst nach Hause!", "Geh nach Hause!", "du-imperative drops the -st ending."),
                CommonMistake("Sprich Sie bitte lauter.", "Sprechen Sie bitte lauter.", "Formal imperative keeps the infinitive form + Sie.")
            ),
            tips = listOf(
                "du-form: Drop -st ending (and often the -e): du gehst → Geh!",
                "ihr-form: Same as present tense ihr: ihr geht → Geht!",
                "Sie-form: Infinitive + Sie: gehen → Gehen Sie!",
                "Irregular: sein → Sei!/Seid!/Seien Sie!"
            ),
            audioNarrationText = "The imperative is used for commands. For the informal 'du' form, remove the '-st' ending: 'du machst' becomes 'Mach!'. For the 'ihr' form, it's the same as the present tense: 'Macht!'. For the formal 'Sie' form, use the infinitive plus 'Sie': 'Machen Sie!'. Remember that some verbs with vowel change keep it in the du-form: 'lesen' → 'Lies!'.",
            exercises = listOf(
                Exercise("a2_imp_ex1", ExerciseType.FILL_IN_BLANK, "___ die Tür zu! (machen, du-form)", null, null, "Mach", "du-imperative: Mach!"),
                Exercise("a2_imp_ex2", ExerciseType.MULTIPLE_CHOICE, "___ bitte langsamer! (sprechen, Sie)", null, listOf("Sprich", "Sprecht", "Sprechen Sie"), "Sprechen Sie", "Formal imperative: Sprechen Sie"),
                Exercise("a2_imp_ex3", ExerciseType.TYPE_ANSWER, "Imperative of 'sein' for 'du':", null, null, "Sei", "sein → Sei! (irregular)")
            ),
            difficulty = 2,
            orderIndex = 6
        )
    )

    // ─────────────────────────────────────────────
    // B1 LEVEL
    // ─────────────────────────────────────────────
    private fun getB1Rules(): List<GrammarRule> = listOf(
        GrammarRule(
            id = "b1_genitive_case",
            level = CefrLevel.B1,
            category = GrammarCategory.CASES,
            title = "Genitive Case",
            titleDe = "Genitiv",
            shortSummary = "The genitive shows possession — equivalent to 'of' or 's in English.",
            explanation = listOf(
                ExplanationBlock.Text(
                    "The genitive case expresses possession or association. It answers 'Wessen?' (Whose?). " +
                    "Masculine and neuter nouns add -(e)s in the genitive."
                ),
                ExplanationBlock.Table(
                    title = "Genitive Articles",
                    headers = listOf("Gender", "Definite", "Indefinite", "Example"),
                    rows = listOf(
                        listOf("Masculine", "des", "eines", "des Mannes"),
                        listOf("Feminine", "der", "einer", "der Frau"),
                        listOf("Neuter", "des", "eines", "des Kindes"),
                        listOf("Plural", "der", "—", "der Kinder")
                    ),
                    highlightColumns = listOf(1)
                )
            ),
            examples = listOf(
                GrammarExample("Das Auto des Mannes ist rot.", "The man's car is red.", listOf("des Mannes")),
                GrammarExample("Die Farbe der Blume ist gelb.", "The flower's color is yellow.", listOf("der Blume")),
                GrammarExample("Trotz des Regens gehen wir spazieren.", "Despite the rain, we go for a walk.", listOf("Trotz des Regens"), "Genitive preposition")
            ),
            commonMistakes = listOf(
                CommonMistake("Das Auto von dem Mann ist rot.", "Das Auto des Mannes ist rot.", "In formal/written German, use genitive instead of 'von + dative'.")
            ),
            tips = listOf(
                "Masculine/neuter nouns add -(e)s: des Mannes, des Buches",
                "Genitive prepositions: trotz, wegen, während, statt/anstatt",
                "In spoken German, 'von + dative' often replaces genitive"
            ),
            audioNarrationText = "The genitive case shows possession. The articles are: 'des' for masculine and neuter, 'der' for feminine and plural. Masculine and neuter nouns also add '-s' or '-es' to the noun itself. For example, 'das Auto des Mannes' means 'the man's car'. Some prepositions require genitive: trotz, wegen, während, and statt.",
            exercises = listOf(
                Exercise("b1_gen_ex1", ExerciseType.FILL_IN_BLANK, "Das Haus ___ Lehrers ist groß. (the, masc.)", null, null, "des", "Genitive masculine: des + -(e)s on noun."),
                Exercise("b1_gen_ex2", ExerciseType.MULTIPLE_CHOICE, "Die Tasche ___ Frau ist rot.", null, listOf("die", "der", "des"), "der", "Genitive feminine: der."),
                Exercise("b1_gen_ex3", ExerciseType.CORRECT_MISTAKE, "Wegen der Regen bleibe ich zu Hause.", null, null, "Wegen des Regens bleibe ich zu Hause.", "'wegen' takes genitive: der Regen → des Regens."),
                Exercise("b1_gen_ex4", ExerciseType.TYPE_ANSWER, "What ending do masculine nouns get in genitive?", null, null, "-(e)s", "Masculine/neuter nouns add -(e)s in genitive.")
            ),
            difficulty = 3,
            orderIndex = 0
        ),
        GrammarRule(
            id = "b1_relative_clauses",
            level = CefrLevel.B1,
            category = GrammarCategory.RELATIVE_CLAUSES,
            title = "Relative Clauses",
            titleDe = "Relativsätze",
            shortSummary = "Connect sentences using 'der/die/das' as relative pronouns.",
            explanation = listOf(
                ExplanationBlock.Text(
                    "Relative clauses give additional information about a noun. The relative pronoun matches the gender/number of the noun " +
                    "it refers to, but its case depends on its function within the relative clause. The verb goes to the END."
                ),
                ExplanationBlock.Table(
                    title = "Relative Pronouns",
                    headers = listOf("", "Masculine", "Feminine", "Neuter", "Plural"),
                    rows = listOf(
                        listOf("Nominative", "der", "die", "das", "die"),
                        listOf("Accusative", "den", "die", "das", "die"),
                        listOf("Dative", "dem", "der", "dem", "denen"),
                        listOf("Genitive", "dessen", "deren", "dessen", "deren")
                    ),
                    highlightColumns = listOf(0)
                ),
                ExplanationBlock.InteractiveExample(
                    sentence = "Der Mann, der dort steht, ist mein Lehrer.",
                    words = listOf(
                        InteractiveWord("Der Mann,", "The noun being described", false),
                        InteractiveWord("der", "Relative pronoun (masc. nom. - subject of clause)", true),
                        InteractiveWord("dort", "there", false),
                        InteractiveWord("steht,", "Verb goes to END of relative clause", true),
                        InteractiveWord("ist mein Lehrer.", "Main clause continues", false)
                    ),
                    translation = "The man who stands there is my teacher."
                )
            ),
            examples = listOf(
                GrammarExample("Die Frau, die ich kenne, wohnt hier.", "The woman whom I know lives here.", listOf("die"), "Acc. feminine relative pronoun"),
                GrammarExample("Das Buch, das auf dem Tisch liegt, gehört mir.", "The book that's on the table is mine.", listOf("das")),
                GrammarExample("Der Lehrer, dem ich geholfen habe, ist nett.", "The teacher whom I helped is nice.", listOf("dem"), "Dative — helfen takes dative")
            ),
            commonMistakes = listOf(
                CommonMistake("Der Mann, der ich sehe, ist groß.", "Der Mann, den ich sehe, ist groß.", "'sehen' takes accusative → den (not der)."),
                CommonMistake("Die Frau, die dort steht ist nett.", "Die Frau, die dort steht, ist nett.", "Always put a comma after the relative clause!")
            ),
            tips = listOf(
                "Step 1: Identify the gender/number of the noun → gives you the pronoun's form",
                "Step 2: Determine the pronoun's role in the relative clause → gives you the case",
                "The verb ALWAYS goes to the end of the relative clause",
                "Relative clauses are always separated by commas"
            ),
            audioNarrationText = "Relative clauses add information about a noun. The relative pronoun must match the gender and number of the noun, but its case depends on its role in the clause. The verb goes to the end. For example, 'Der Mann, der dort steht, ist mein Lehrer' — 'der' is masculine nominative because it's the subject of the relative clause. Always separate relative clauses with commas.",
            exercises = listOf(
                Exercise("b1_rc_ex1", ExerciseType.MULTIPLE_CHOICE, "Die Frau, ___ dort steht, ist meine Mutter.", null, listOf("der", "die", "das"), "die", "Feminine nominative → die."),
                Exercise("b1_rc_ex2", ExerciseType.FILL_IN_BLANK, "Der Mann, ___ ich gesehen habe, war groß.", null, null, "den", "Masculine accusative (ich habe ihn gesehen) → den."),
                Exercise("b1_rc_ex3", ExerciseType.CORRECT_MISTAKE, "Das Kind, der im Garten spielt, lacht.", null, null, "Das Kind, das im Garten spielt, lacht.", "'Kind' is neuter → das, not der."),
                Exercise("b1_rc_ex4", ExerciseType.TYPE_ANSWER, "What is the dative relative pronoun for feminine?", null, null, "der", "Feminine dative: der.")
            ),
            difficulty = 3,
            orderIndex = 1
        ),
        GrammarRule(
            id = "b1_nebensaetze",
            level = CefrLevel.B1,
            category = GrammarCategory.SENTENCE_STRUCTURE,
            title = "Subordinate Clauses (weil, dass, wenn, ob)",
            titleDe = "Nebensätze",
            shortSummary = "Learn how subordinate conjunctions send the verb to the end.",
            explanation = listOf(
                ExplanationBlock.Text(
                    "Subordinate clauses begin with a conjunction like weil (because), dass (that), wenn (when/if), ob (whether). " +
                    "The KEY rule: in subordinate clauses, the conjugated verb moves to the VERY END."
                ),
                ExplanationBlock.Table(
                    title = "Common Subordinate Conjunctions",
                    headers = listOf("Conjunction", "Meaning", "Example"),
                    rows = listOf(
                        listOf("weil", "because", "..., weil ich müde bin."),
                        listOf("dass", "that", "Ich weiß, dass er kommt."),
                        listOf("wenn", "when/if", "Wenn es regnet, ..."),
                        listOf("ob", "whether/if", "Ich frage, ob du kommst."),
                        listOf("obwohl", "although", "..., obwohl er krank ist."),
                        listOf("als", "when (past)", "Als ich jung war, ..."),
                        listOf("bevor", "before", "..., bevor du gehst."),
                        listOf("nachdem", "after", "Nachdem ich gegessen hatte, ...")
                    )
                ),
                ExplanationBlock.WordOrderDiagram(
                    title = "Main clause + Subordinate clause",
                    positions = listOf(
                        WordPosition("Main clause", "Ich bleibe zu Hause,", "Normal word order"),
                        WordPosition("Conjunction", "weil", "Introduces subordinate clause"),
                        WordPosition("Middle", "ich", "Subject and objects"),
                        WordPosition("Verb (END)", "müde bin.", "Verb goes to the end!")
                    )
                )
            ),
            examples = listOf(
                GrammarExample("Ich lerne Deutsch, weil ich in Berlin wohne.", "I learn German because I live in Berlin.", listOf("weil", "wohne")),
                GrammarExample("Er sagt, dass er morgen kommt.", "He says that he's coming tomorrow.", listOf("dass", "kommt")),
                GrammarExample("Wenn es regnet, bleibe ich zu Hause.", "When it rains, I stay at home.", listOf("Wenn", "regnet"), "Sub. clause first → verb in main clause comes right after comma"),
                GrammarExample("Ich weiß nicht, ob er das versteht.", "I don't know whether he understands that.", listOf("ob", "versteht"))
            ),
            commonMistakes = listOf(
                CommonMistake("Ich bleibe zu Hause, weil ich bin müde.", "Ich bleibe zu Hause, weil ich müde bin.", "In subordinate clauses, the verb goes to the END."),
                CommonMistake("Weil ich müde bin, ich bleibe zu Hause.", "Weil ich müde bin, bleibe ich zu Hause.", "When sub. clause comes first, the main clause starts with the verb (position 2 rule).")
            ),
            tips = listOf(
                "Verb to the END in subordinate clauses!",
                "When the subordinate clause comes first, the main clause verb comes right after the comma",
                "With Perfekt in subordinate clauses: auxiliary goes to the very end after the participle: ...weil ich Deutsch gelernt habe."
            ),
            audioNarrationText = "Subordinate clauses are introduced by conjunctions like 'weil' (because), 'dass' (that), 'wenn' (when/if), and 'ob' (whether). The most important rule is that the conjugated verb moves to the very end of the subordinate clause. For example, 'Ich bleibe zu Hause, weil ich müde bin.' If the subordinate clause comes first, the main clause starts with the verb: 'Weil ich müde bin, bleibe ich zu Hause.'",
            exercises = listOf(
                Exercise("b1_ns_ex1", ExerciseType.CORRECT_MISTAKE, "Ich lerne Deutsch, weil ich will in Berlin arbeiten.", null, null, "Ich lerne Deutsch, weil ich in Berlin arbeiten will.", "In subordinate clauses, the verb goes to the end."),
                Exercise("b1_ns_ex2", ExerciseType.FILL_IN_BLANK, "Er sagt, ___ er morgen kommt.", null, null, "dass", "'dass' = that"),
                Exercise("b1_ns_ex3", ExerciseType.SENTENCE_BUILDING, "Build: Because I am tired, I stay at home.", null, null, "Weil ich müde bin, bleibe ich zu Hause.", "Verb at end of sub. clause, then verb-first in main clause.", dragItems = listOf("Weil", "ich", "müde", "bin,", "bleibe", "ich", "zu Hause.")),
                Exercise("b1_ns_ex4", ExerciseType.MULTIPLE_CHOICE, "Ich weiß nicht, ___ er morgen kommt.", null, listOf("weil", "ob", "denn"), "ob", "'ob' = whether/if (for indirect yes/no questions)")
            ),
            difficulty = 3,
            orderIndex = 2
        ),
        GrammarRule(
            id = "b1_adjective_endings",
            level = CefrLevel.B1,
            category = GrammarCategory.ADJECTIVE_ENDINGS,
            title = "Adjective Declension",
            titleDe = "Adjektivdeklination",
            shortSummary = "Master the three types of adjective endings: after der, ein, and no article.",
            explanation = listOf(
                ExplanationBlock.Text(
                    "When an adjective comes before a noun, it needs an ending. The ending depends on three things: " +
                    "the gender, the case, and what comes before the adjective (definite article, indefinite article, or nothing)."
                ),
                ExplanationBlock.Table(
                    title = "Adjective Endings after Definite Articles (der/die/das)",
                    headers = listOf("Case", "Masculine", "Feminine", "Neuter", "Plural"),
                    rows = listOf(
                        listOf("Nominative", "-e", "-e", "-e", "-en"),
                        listOf("Accusative", "-en", "-e", "-e", "-en"),
                        listOf("Dative", "-en", "-en", "-en", "-en"),
                        listOf("Genitive", "-en", "-en", "-en", "-en")
                    )
                ),
                ExplanationBlock.Table(
                    title = "Adjective Endings after Indefinite Articles (ein/eine/kein)",
                    headers = listOf("Case", "Masculine", "Feminine", "Neuter", "Plural (keine)"),
                    rows = listOf(
                        listOf("Nominative", "-er", "-e", "-es", "-en"),
                        listOf("Accusative", "-en", "-e", "-es", "-en"),
                        listOf("Dative", "-en", "-en", "-en", "-en"),
                        listOf("Genitive", "-en", "-en", "-en", "-en")
                    )
                ),
                ExplanationBlock.ExpandableNote(
                    title = "The simple rule",
                    content = "If the article already shows the gender clearly (der, die, das, den, dem), the adjective just adds -e or -en. " +
                    "If the article does NOT show the gender (ein for masc/neuter), the adjective takes over and shows it: -er (masc), -es (neuter)."
                )
            ),
            examples = listOf(
                GrammarExample("Der kleine Hund bellt.", "The small dog barks.", listOf("kleine"), "After 'der' → -e"),
                GrammarExample("Ich sehe den großen Mann.", "I see the tall man.", listOf("großen"), "After 'den' → -en"),
                GrammarExample("Ein kalter Wind weht.", "A cold wind blows.", listOf("kalter"), "ein + masc. nom. → -er (adjective shows gender)"),
                GrammarExample("Sie hat eine neue Tasche.", "She has a new bag.", listOf("neue"), "eine + fem. → -e")
            ),
            commonMistakes = listOf(
                CommonMistake("Der kleine Mann trinkt ein kalt Bier.", "Der kleine Mann trinkt ein kaltes Bier.", "After 'ein' (neuter), adjective needs -es to show gender."),
                CommonMistake("Ich sehe die groß Frau.", "Ich sehe die große Frau.", "After definite article, adjective still needs -e ending.")
            ),
            tips = listOf(
                "After definite articles: mostly -e (nom.) and -en (everything else)",
                "After indefinite articles: -er (masc. nom.), -es (neut. nom./acc.), rest is -e or -en",
                "In dative and genitive: ALWAYS -en, regardless of article type"
            ),
            audioNarrationText = "Adjective endings in German depend on three things: the gender of the noun, the case, and whether there's a definite article, indefinite article, or no article before the adjective. After definite articles like 'der, die, das', the adjective usually takes '-e' in nominative and '-en' everywhere else. After indefinite articles like 'ein', the adjective takes '-er' for masculine nominative and '-es' for neuter nominative, because the article doesn't show the gender clearly.",
            exercises = listOf(
                Exercise("b1_adj_ex1", ExerciseType.FILL_IN_BLANK, "Der klein___ Hund bellt.", null, null, "e", "After 'der' (masc. nom.) → -e."),
                Exercise("b1_adj_ex2", ExerciseType.MULTIPLE_CHOICE, "Ein kalt___ Bier, bitte.", null, listOf("-e", "-er", "-es", "-en"), "-es", "ein + neuter noun (Bier) → -es."),
                Exercise("b1_adj_ex3", ExerciseType.FILL_IN_BLANK, "Ich mag die groß___ Stadt.", null, null, "e", "After 'die' (fem. acc.) → -e."),
                Exercise("b1_adj_ex4", ExerciseType.CORRECT_MISTAKE, "Er trinkt einen warm Kaffee.", null, null, "Er trinkt einen warmen Kaffee.", "After 'einen' (masc. acc.) → -en."),
                Exercise("b1_adj_ex5", ExerciseType.TYPE_ANSWER, "What ending: 'mit einem gut___ Freund'?", null, null, "-en", "Dative → always -en.")
            ),
            difficulty = 4,
            orderIndex = 3
        ),
        GrammarRule(
            id = "b1_prateritum",
            level = CefrLevel.B1,
            category = GrammarCategory.TENSES,
            title = "Simple Past (Präteritum)",
            titleDe = "Präteritum",
            shortSummary = "Learn the written past tense, especially for haben, sein, and modal verbs.",
            explanation = listOf(
                ExplanationBlock.Text(
                    "The Präteritum (simple past) is mainly used in written German, storytelling, and news. " +
                    "In spoken German, it's mostly used for haben (hatte), sein (war), and modal verbs. " +
                    "Regular verbs add -te + endings to the stem."
                ),
                ExplanationBlock.Table(
                    title = "Präteritum of Common Verbs",
                    headers = listOf("Verb", "ich", "du", "er/sie/es", "wir", "sie/Sie"),
                    rows = listOf(
                        listOf("sein", "war", "warst", "war", "waren", "waren"),
                        listOf("haben", "hatte", "hattest", "hatte", "hatten", "hatten"),
                        listOf("können", "konnte", "konntest", "konnte", "konnten", "konnten"),
                        listOf("müssen", "musste", "musstest", "musste", "mussten", "mussten"),
                        listOf("machen", "machte", "machtest", "machte", "machten", "machten")
                    ),
                    highlightColumns = listOf(0, 1)
                )
            ),
            examples = listOf(
                GrammarExample("Ich war gestern krank.", "I was sick yesterday.", listOf("war")),
                GrammarExample("Er hatte keine Zeit.", "He had no time.", listOf("hatte")),
                GrammarExample("Wir konnten nicht kommen.", "We couldn't come.", listOf("konnten")),
                GrammarExample("Sie machte die Tür auf.", "She opened the door.", listOf("machte"))
            ),
            commonMistakes = listOf(
                CommonMistake("Ich warte auf dich gestern.", "Ich wartete gestern auf dich.", "Past tense of 'warten' → wartete (add -ete because stem ends in -t)."),
                CommonMistake("Ich bin krank gestern.", "Ich war gestern krank.", "For past with 'sein', use Präteritum 'war' (not Perfekt) in most cases.")
            ),
            tips = listOf(
                "Always use Präteritum for: war (was), hatte (had), and modal verbs in past",
                "Regular verbs: stem + -te + endings: machte, lernte, spielte",
                "Irregular verbs: vowel change + no -te: gehen → ging, kommen → kam",
                "ich and er/sie/es forms are identical (no ending)"
            ),
            audioNarrationText = "The Präteritum, or simple past, is the written narrative past tense. For regular verbs, add '-te' to the stem: 'machen' becomes 'machte'. For irregular verbs, the stem vowel changes: 'gehen' becomes 'ging'. The most important Präteritum forms for everyday use are 'war' (was), 'hatte' (had), and the modal verbs: konnte, musste, wollte, sollte, durfte.",
            exercises = listOf(
                Exercise("b1_prat_ex1", ExerciseType.FILL_IN_BLANK, "Ich ___ gestern krank. (sein)", null, null, "war", "sein Präteritum: ich war"),
                Exercise("b1_prat_ex2", ExerciseType.MULTIPLE_CHOICE, "Er ___ keine Zeit. (haben)", null, listOf("hat", "hatte", "habte"), "hatte", "haben Präteritum: er hatte"),
                Exercise("b1_prat_ex3", ExerciseType.TYPE_ANSWER, "Präteritum of 'können' for 'wir':", null, null, "konnten", "können → konnte, wir konnten"),
                Exercise("b1_prat_ex4", ExerciseType.FILL_IN_BLANK, "Sie ___ die Tür auf. (machen)", null, null, "machte", "Regular: machen → machte")
            ),
            difficulty = 3,
            orderIndex = 4
        ),
        GrammarRule(
            id = "b1_reflexive_verbs",
            level = CefrLevel.B1,
            category = GrammarCategory.REFLEXIVE_VERBS,
            title = "Reflexive Verbs",
            titleDe = "Reflexive Verben",
            shortSummary = "Learn verbs like 'sich freuen', 'sich waschen' that use reflexive pronouns.",
            explanation = listOf(
                ExplanationBlock.Text(
                    "Reflexive verbs use a reflexive pronoun (sich) because the action reflects back on the subject. " +
                    "Some verbs are always reflexive in German but not in English."
                ),
                ExplanationBlock.Table(
                    title = "Reflexive Pronouns (Accusative)",
                    headers = listOf("Subject", "Reflexive Pronoun", "Example"),
                    rows = listOf(
                        listOf("ich", "mich", "Ich freue mich."),
                        listOf("du", "dich", "Du wäschst dich."),
                        listOf("er/sie/es", "sich", "Er setzt sich."),
                        listOf("wir", "uns", "Wir treffen uns."),
                        listOf("ihr", "euch", "Ihr beeilt euch."),
                        listOf("sie/Sie", "sich", "Sie erholen sich.")
                    ),
                    highlightColumns = listOf(1)
                )
            ),
            examples = listOf(
                GrammarExample("Ich freue mich auf die Party.", "I'm looking forward to the party.", listOf("mich")),
                GrammarExample("Er interessiert sich für Musik.", "He's interested in music.", listOf("sich")),
                GrammarExample("Wir setzen uns hin.", "We sit down.", listOf("uns")),
                GrammarExample("Beeil dich!", "Hurry up!", listOf("dich"))
            ),
            commonMistakes = listOf(
                CommonMistake("Ich freue sich auf den Urlaub.", "Ich freue mich auf den Urlaub.", "Use 'mich' for 'ich', not 'sich'."),
                CommonMistake("Er interessiert für Musik.", "Er interessiert sich für Musik.", "Don't forget the reflexive pronoun!")
            ),
            tips = listOf(
                "sich is only for er/sie/es and sie/Sie — other persons have their own form",
                "Common reflexive verbs: sich freuen, sich interessieren, sich setzen, sich waschen, sich fühlen, sich erinnern",
                "Some verbs are reflexive in German but not English: sich erinnern (to remember)"
            ),
            audioNarrationText = "Reflexive verbs use a reflexive pronoun because the action reflects back to the subject. The reflexive pronouns are: mich for ich, dich for du, sich for er/sie/es, uns for wir, euch for ihr, and sich for sie/Sie. For example, 'Ich freue mich' means 'I am happy'. Many common verbs are reflexive in German: sich interessieren für, sich erinnern an, sich freuen auf.",
            exercises = listOf(
                Exercise("b1_ref_ex1", ExerciseType.FILL_IN_BLANK, "Ich freue ___ auf den Urlaub.", null, null, "mich", "ich → mich"),
                Exercise("b1_ref_ex2", ExerciseType.MULTIPLE_CHOICE, "Er interessiert ___ für Sport.", null, listOf("mich", "dich", "sich"), "sich", "er → sich"),
                Exercise("b1_ref_ex3", ExerciseType.CORRECT_MISTAKE, "Wir setzen sich hin.", null, null, "Wir setzen uns hin.", "wir → uns (not sich)."),
                Exercise("b1_ref_ex4", ExerciseType.TYPE_ANSWER, "What is the reflexive pronoun for 'ihr'?", null, null, "euch", "ihr → euch")
            ),
            difficulty = 3,
            orderIndex = 5
        ),
        GrammarRule(
            id = "b1_comparisons",
            level = CefrLevel.B1,
            category = GrammarCategory.COMPARISONS,
            title = "Comparative & Superlative",
            titleDe = "Komparativ und Superlativ",
            shortSummary = "Learn to compare things: schneller, am schnellsten.",
            explanation = listOf(
                ExplanationBlock.Text(
                    "To compare things in German, add -er for comparative and -(e)sten for superlative. " +
                    "Many common adjectives also get an umlaut (a→ä, o→ö, u→ü)."
                ),
                ExplanationBlock.Table(
                    title = "Comparative & Superlative Forms",
                    headers = listOf("Positive", "Comparative", "Superlative"),
                    rows = listOf(
                        listOf("schnell", "schneller", "am schnellsten"),
                        listOf("alt", "älter", "am ältesten"),
                        listOf("groß", "größer", "am größten"),
                        listOf("gut", "besser", "am besten"),
                        listOf("viel", "mehr", "am meisten"),
                        listOf("gern", "lieber", "am liebsten")
                    ),
                    highlightColumns = listOf(1, 2)
                )
            ),
            examples = listOf(
                GrammarExample("Berlin ist größer als München.", "Berlin is bigger than Munich.", listOf("größer als")),
                GrammarExample("Sie ist die beste Schülerin.", "She is the best student.", listOf("beste")),
                GrammarExample("Ich laufe am schnellsten.", "I run the fastest.", listOf("am schnellsten")),
                GrammarExample("Er singt genauso gut wie sie.", "He sings just as well as she does.", listOf("genauso...wie"))
            ),
            commonMistakes = listOf(
                CommonMistake("Berlin ist größer wie München.", "Berlin ist größer als München.", "Comparative uses 'als' (than), not 'wie'."),
                CommonMistake("Er ist mehr alt als ich.", "Er ist älter als ich.", "Don't use 'mehr' + adjective. Use the -er form.")
            ),
            tips = listOf(
                "Comparative: adjective + -er + als (than): schneller als",
                "Superlative: am + adjective + -(e)sten: am schnellsten",
                "Common umlauts: alt→älter, groß→größer, jung→jünger, lang→länger",
                "Irregular: gut→besser→am besten, viel→mehr→am meisten, gern→lieber→am liebsten",
                "Equal comparison: genauso + adjective + wie (as...as)"
            ),
            audioNarrationText = "To compare things in German, add '-er' for the comparative and 'am ...-sten' for the superlative. Many common adjectives also get an umlaut: 'alt' becomes 'älter', 'groß' becomes 'größer'. Use 'als' for 'than': 'Berlin ist größer als München'. Three important irregulars are: gut-besser-am besten, viel-mehr-am meisten, and gern-lieber-am liebsten.",
            exercises = listOf(
                Exercise("b1_comp_ex1", ExerciseType.FILL_IN_BLANK, "Berlin ist ___ als München. (groß)", null, null, "größer", "Comparative with umlaut: groß → größer."),
                Exercise("b1_comp_ex2", ExerciseType.MULTIPLE_CHOICE, "Das ist ___ Film. (the best)", null, listOf("der guter", "der beste", "der besser"), "der beste", "Superlative before noun: der beste Film."),
                Exercise("b1_comp_ex3", ExerciseType.TYPE_ANSWER, "Comparative of 'gut':", null, null, "besser", "gut → besser (irregular)"),
                Exercise("b1_comp_ex4", ExerciseType.CORRECT_MISTAKE, "Er ist schneller wie ich.", null, null, "Er ist schneller als ich.", "Comparative uses 'als', not 'wie'.")
            ),
            difficulty = 3,
            orderIndex = 6
        )
    )

    // ─────────────────────────────────────────────
    // B2 LEVEL
    // ─────────────────────────────────────────────
    private fun getB2Rules(): List<GrammarRule> = listOf(
        GrammarRule(
            id = "b2_konjunktiv_ii",
            level = CefrLevel.B2,
            category = GrammarCategory.KONJUNKTIV,
            title = "Konjunktiv II (Subjunctive)",
            titleDe = "Konjunktiv II",
            shortSummary = "Express wishes, hypotheticals, and polite requests with würde + infinitive.",
            explanation = listOf(
                ExplanationBlock.Text(
                    "Konjunktiv II is used for wishes, hypothetical situations, polite requests, and unreal conditions. " +
                    "The most common form uses 'würde' + infinitive (like 'would' + verb). For haben, sein, and modal verbs, " +
                    "use the special Konjunktiv II forms directly."
                ),
                ExplanationBlock.Table(
                    title = "Common Konjunktiv II Forms",
                    headers = listOf("Verb", "ich", "du", "er/sie/es", "wir"),
                    rows = listOf(
                        listOf("sein", "wäre", "wärst", "wäre", "wären"),
                        listOf("haben", "hätte", "hättest", "hätte", "hätten"),
                        listOf("können", "könnte", "könntest", "könnte", "könnten"),
                        listOf("müssen", "müsste", "müsstest", "müsste", "müssten"),
                        listOf("würde + Inf.", "würde", "würdest", "würde", "würden")
                    ),
                    highlightColumns = listOf(0, 1)
                )
            ),
            examples = listOf(
                GrammarExample("Wenn ich reich wäre, würde ich reisen.", "If I were rich, I would travel.", listOf("wäre", "würde")),
                GrammarExample("Hätte ich mehr Zeit, würde ich Deutsch lernen.", "If I had more time, I would learn German.", listOf("Hätte", "würde")),
                GrammarExample("Könnten Sie mir helfen?", "Could you help me?", listOf("Könnten"), "Polite request"),
                GrammarExample("Ich wünschte, ich wäre in Deutschland.", "I wish I were in Germany.", listOf("wünschte", "wäre"))
            ),
            commonMistakes = listOf(
                CommonMistake("Wenn ich reich bin, reise ich.", "Wenn ich reich wäre, würde ich reisen.", "Hypothetical situations need Konjunktiv II, not present tense."),
                CommonMistake("Ich würde sein glücklich.", "Ich wäre glücklich.", "Use 'wäre' directly for sein, not 'würde sein'.")
            ),
            tips = listOf(
                "Use 'würde + infinitive' for most verbs as a safe default",
                "Use the direct forms for sein (wäre), haben (hätte), and modal verbs",
                "'Wenn' clause: verb at end. Main clause: verb in position 2.",
                "For polite requests, Konjunktiv II is very common: Könnte ich...? Hätten Sie...?"
            ),
            audioNarrationText = "Konjunktiv II is used for hypothetical situations, wishes, and polite requests. The most common way is 'würde' plus infinitive, similar to 'would' in English. But for 'sein', 'haben', and modal verbs, use the direct forms: wäre, hätte, könnte, müsste. For example, 'Wenn ich reich wäre, würde ich reisen' means 'If I were rich, I would travel'. It's also used for polite requests: 'Könnten Sie mir helfen?' means 'Could you help me?'",
            exercises = listOf(
                Exercise("b2_kii_ex1", ExerciseType.FILL_IN_BLANK, "Wenn ich Zeit ___, würde ich kommen. (haben)", null, null, "hätte", "Konjunktiv II of haben: hätte."),
                Exercise("b2_kii_ex2", ExerciseType.MULTIPLE_CHOICE, "Ich ___ gern in Berlin wohnen.", null, listOf("würde", "werde", "will"), "würde", "Hypothetical wish: würde + infinitive."),
                Exercise("b2_kii_ex3", ExerciseType.CORRECT_MISTAKE, "Wenn ich reich bin, kaufe ich ein Haus.", null, null, "Wenn ich reich wäre, würde ich ein Haus kaufen.", "Hypothetical → Konjunktiv II: wäre, würde kaufen."),
                Exercise("b2_kii_ex4", ExerciseType.TYPE_ANSWER, "Konjunktiv II of 'können' for 'Sie' (formal):", null, null, "könnten", "können → könnten"),
                Exercise("b2_kii_ex5", ExerciseType.FILL_IN_BLANK, "Es ___ schön, wenn du kommen könntest.", null, null, "wäre", "Konjunktiv II of sein: wäre.")
            ),
            difficulty = 4,
            orderIndex = 0
        ),
        GrammarRule(
            id = "b2_passive_voice",
            level = CefrLevel.B2,
            category = GrammarCategory.PASSIVE_VOICE,
            title = "Passive Voice (Passiv)",
            titleDe = "Passiv",
            shortSummary = "Learn to form passive sentences with werden + past participle.",
            explanation = listOf(
                ExplanationBlock.Text(
                    "The passive voice shifts focus from who does the action to what is being done. " +
                    "It's formed with werden + past participle. The agent (doer) can be added with 'von + dative'."
                ),
                ExplanationBlock.Table(
                    title = "Active → Passive Transformation",
                    headers = listOf("Tense", "Active", "Passive"),
                    rows = listOf(
                        listOf("Present", "Man baut das Haus.", "Das Haus wird gebaut."),
                        listOf("Perfekt", "Man hat das Haus gebaut.", "Das Haus ist gebaut worden."),
                        listOf("Präteritum", "Man baute das Haus.", "Das Haus wurde gebaut.")
                    )
                ),
                ExplanationBlock.ColorCodedExample(
                    sentence = "Das Buch wird von dem Lehrer gelesen.",
                    parts = listOf(
                        WordPart("Das Buch", 0xFF2196F3, "subject (was acted on)"),
                        WordPart("wird", 0xFFE91E63, "werden (passive aux.)"),
                        WordPart("von dem Lehrer", 0xFF4CAF50, "agent (by whom)"),
                        WordPart("gelesen.", 0xFFFF9800, "past participle")
                    ),
                    translation = "The book is being read by the teacher."
                )
            ),
            examples = listOf(
                GrammarExample("Die Tür wird geöffnet.", "The door is being opened.", listOf("wird", "geöffnet")),
                GrammarExample("Der Brief wurde geschrieben.", "The letter was written.", listOf("wurde", "geschrieben")),
                GrammarExample("Das Essen ist gekocht worden.", "The food has been cooked.", listOf("ist", "worden")),
                GrammarExample("Der Kuchen wird von meiner Mutter gebacken.", "The cake is baked by my mother.", listOf("von meiner Mutter"))
            ),
            commonMistakes = listOf(
                CommonMistake("Das Haus ist gebaut geworden.", "Das Haus ist gebaut worden.", "In passive Perfekt, use 'worden' (not 'geworden')."),
                CommonMistake("Das Buch wird gelesen bei dem Lehrer.", "Das Buch wird von dem Lehrer gelesen.", "Use 'von' (not 'bei') for the agent in passive.")
            ),
            tips = listOf(
                "Passive = werden + past participle",
                "Agent (doer) = von + dative",
                "Perfekt passive: ist + past participle + worden",
                "'worden' (not 'geworden') in passive Perfekt"
            ),
            audioNarrationText = "The passive voice in German is formed with 'werden' plus the past participle. For example, 'Das Haus wird gebaut' means 'The house is being built'. To add who did the action, use 'von' plus dative: 'Das Buch wird von dem Lehrer gelesen'. In the Perfekt, the passive uses 'ist' plus past participle plus 'worden'. Note: it's 'worden', not 'geworden', in the passive.",
            exercises = listOf(
                Exercise("b2_pass_ex1", ExerciseType.FILL_IN_BLANK, "Die Tür ___ geöffnet. (werden, present)", null, null, "wird", "Present passive: wird + past participle."),
                Exercise("b2_pass_ex2", ExerciseType.CORRECT_MISTAKE, "Das Haus ist gebaut geworden.", null, null, "Das Haus ist gebaut worden.", "Passive Perfekt uses 'worden', not 'geworden'."),
                Exercise("b2_pass_ex3", ExerciseType.MULTIPLE_CHOICE, "Der Brief ___ geschrieben. (past)", null, listOf("wird", "wurde", "worden"), "wurde", "Präteritum passive: wurde + past participle."),
                Exercise("b2_pass_ex4", ExerciseType.TYPE_ANSWER, "Convert to passive: 'Man öffnet die Tür.'", null, null, "Die Tür wird geöffnet.", "Subject becomes the object acted upon + werden + past participle.")
            ),
            difficulty = 4,
            orderIndex = 1
        ),
        GrammarRule(
            id = "b2_plusquamperfekt",
            level = CefrLevel.B2,
            category = GrammarCategory.TENSES,
            title = "Past Perfect (Plusquamperfekt)",
            titleDe = "Plusquamperfekt",
            shortSummary = "Express what had happened before another past event.",
            explanation = listOf(
                ExplanationBlock.Text(
                    "The Plusquamperfekt describes an action that happened BEFORE another past action. " +
                    "It's formed with hatte/war (Präteritum of haben/sein) + past participle."
                ),
                ExplanationBlock.Table(
                    title = "Plusquamperfekt Formation",
                    headers = listOf("Auxiliary", "Example", "English"),
                    rows = listOf(
                        listOf("hatte + PP", "Ich hatte gegessen.", "I had eaten."),
                        listOf("war + PP", "Er war gegangen.", "He had gone."),
                        listOf("hatte + PP", "Sie hatte gelernt.", "She had learned."),
                        listOf("war + PP", "Wir waren angekommen.", "We had arrived.")
                    )
                )
            ),
            examples = listOf(
                GrammarExample("Nachdem ich gegessen hatte, ging ich spazieren.", "After I had eaten, I went for a walk.", listOf("gegessen hatte")),
                GrammarExample("Er war schon gegangen, als ich ankam.", "He had already left when I arrived.", listOf("war", "gegangen")),
                GrammarExample("Wir hatten das Buch gelesen, bevor der Film anfing.", "We had read the book before the movie started.", listOf("hatten", "gelesen"))
            ),
            commonMistakes = listOf(
                CommonMistake("Nachdem ich gegessen habe, gehe ich spazieren.", "Nachdem ich gegessen hatte, ging ich spazieren.", "'Nachdem' with past events requires Plusquamperfekt in the nachdem-clause.")
            ),
            tips = listOf(
                "hatte/war + past participle (same auxiliaries as Perfekt, but in Präteritum)",
                "Often used with 'nachdem' (after), 'bevor' (before), 'als' (when)",
                "'nachdem' + Plusquamperfekt → main clause in Präteritum/Perfekt"
            ),
            audioNarrationText = "The Plusquamperfekt, or past perfect, describes what had happened before another past event. It uses 'hatte' or 'war' (the Präteritum of haben or sein) plus the past participle. For example, 'Nachdem ich gegessen hatte, ging ich spazieren' means 'After I had eaten, I went for a walk'. It's commonly used with 'nachdem', 'bevor', and 'als'.",
            exercises = listOf(
                Exercise("b2_plqp_ex1", ExerciseType.FILL_IN_BLANK, "Nachdem ich das Buch gelesen ___, sah ich den Film.", null, null, "hatte", "Plusquamperfekt: hatte + gelesen."),
                Exercise("b2_plqp_ex2", ExerciseType.MULTIPLE_CHOICE, "Er ___ schon gegangen, als ich ankam.", null, listOf("ist", "hat", "war"), "war", "Plusquamperfekt with movement verb: war + gegangen."),
                Exercise("b2_plqp_ex3", ExerciseType.CORRECT_MISTAKE, "Nachdem ich gegessen habe, bin ich spazieren gegangen.", null, null, "Nachdem ich gegessen hatte, ging ich spazieren.", "'Nachdem' + past event → Plusquamperfekt.")
            ),
            difficulty = 4,
            orderIndex = 2
        ),
        GrammarRule(
            id = "b2_futur",
            level = CefrLevel.B2,
            category = GrammarCategory.TENSES,
            title = "Future Tense (Futur I & II)",
            titleDe = "Futur I und Futur II",
            shortSummary = "Express future plans with werden + infinitive, and completed future with Futur II.",
            explanation = listOf(
                ExplanationBlock.Text(
                    "Futur I uses 'werden' + infinitive for future events, predictions, and assumptions. " +
                    "Futur II uses 'werden' + past participle + haben/sein for something that will have been completed."
                ),
                ExplanationBlock.Table(
                    title = "Futur I and Futur II",
                    headers = listOf("Tense", "Formation", "Example"),
                    rows = listOf(
                        listOf("Futur I", "werden + Infinitiv", "Ich werde morgen kommen."),
                        listOf("Futur II", "werden + PP + haben/sein", "Ich werde gegessen haben."),
                        listOf("Futur I (guess)", "werden + wohl + Inf.", "Er wird wohl krank sein."),
                        listOf("Futur II (guess)", "werden + PP + haben", "Er wird es vergessen haben.")
                    )
                )
            ),
            examples = listOf(
                GrammarExample("Ich werde nächstes Jahr nach Deutschland reisen.", "I will travel to Germany next year.", listOf("werde", "reisen")),
                GrammarExample("Er wird wohl zu Hause sein.", "He's probably at home.", listOf("wird wohl"), "Futur I for assumptions"),
                GrammarExample("Bis morgen werde ich das Buch gelesen haben.", "By tomorrow I will have read the book.", listOf("werde", "gelesen haben")),
                GrammarExample("Sie werden das Problem gelöst haben.", "They will have solved the problem.", listOf("werden", "gelöst haben"))
            ),
            commonMistakes = listOf(
                CommonMistake("Ich werde morgen gehen werde.", "Ich werde morgen gehen.", "Only one 'werden' — it's conjugated in position 2."),
                CommonMistake("Ich werde es gemacht.", "Ich werde es machen. / Ich werde es gemacht haben.", "Futur I needs infinitive, Futur II needs PP + haben/sein.")
            ),
            tips = listOf(
                "German often uses present tense + time word for future: 'Ich komme morgen.'",
                "Futur I is often used for assumptions: 'Er wird wohl schlafen.' (He's probably sleeping.)",
                "Futur II = will have done: werden + PP + haben/sein"
            ),
            audioNarrationText = "Futur I is formed with 'werden' plus the infinitive. For example, 'Ich werde morgen kommen' means 'I will come tomorrow'. It's also used for assumptions: 'Er wird wohl krank sein' means 'He's probably sick'. Futur II uses 'werden' plus past participle plus 'haben' or 'sein': 'Ich werde das Buch gelesen haben' means 'I will have read the book'. Note that in everyday German, the present tense with a time word is often used instead of Futur I.",
            exercises = listOf(
                Exercise("b2_fut_ex1", ExerciseType.FILL_IN_BLANK, "Ich ___ morgen nach Berlin fliegen.", null, null, "werde", "Futur I: werde + fliegen."),
                Exercise("b2_fut_ex2", ExerciseType.MULTIPLE_CHOICE, "Bis Freitag ___ ich das Projekt beendet ___.", null, listOf("werde...haben", "habe...werden", "werde...sein"), "werde...haben", "Futur II: werde + PP + haben."),
                Exercise("b2_fut_ex3", ExerciseType.TYPE_ANSWER, "Form Futur I: ich / lernen", null, null, "Ich werde lernen.", "werden (conjugated) + infinitive at end.")
            ),
            difficulty = 4,
            orderIndex = 3
        ),
        GrammarRule(
            id = "b2_indirect_speech",
            level = CefrLevel.B2,
            category = GrammarCategory.ADVANCED,
            title = "Indirect Speech (Konjunktiv I)",
            titleDe = "Indirekte Rede / Konjunktiv I",
            shortSummary = "Report what someone said using Konjunktiv I forms.",
            explanation = listOf(
                ExplanationBlock.Text(
                    "Konjunktiv I is used in formal writing to report what someone said (indirect speech). " +
                    "It's formed from the infinitive stem + special endings. When Konjunktiv I is identical to the indicative, " +
                    "Konjunktiv II is used instead."
                ),
                ExplanationBlock.Table(
                    title = "Konjunktiv I: sein",
                    headers = listOf("Pronoun", "Indicative", "Konjunktiv I"),
                    rows = listOf(
                        listOf("ich", "bin", "sei"),
                        listOf("du", "bist", "seiest/seist"),
                        listOf("er/sie/es", "ist", "sei"),
                        listOf("wir", "sind", "seien"),
                        listOf("sie/Sie", "sind", "seien")
                    ),
                    highlightColumns = listOf(2)
                )
            ),
            examples = listOf(
                GrammarExample("Er sagte, er sei krank.", "He said he was sick.", listOf("sei"), "Konjunktiv I of sein"),
                GrammarExample("Sie sagte, sie habe keine Zeit.", "She said she had no time.", listOf("habe"), "Konjunktiv I of haben"),
                GrammarExample("Der Arzt meinte, der Patient müsse Ruhe haben.", "The doctor said the patient must rest.", listOf("müsse"))
            ),
            commonMistakes = listOf(
                CommonMistake("Er sagte, er ist krank.", "Er sagte, er sei krank.", "In formal indirect speech, use Konjunktiv I, not indicative.")
            ),
            tips = listOf(
                "Konjunktiv I is mainly for formal writing (newspapers, academic texts)",
                "er/sie/es forms are most distinctive: sei, habe, könne, müsse, werde",
                "When Konj. I = Indicative, substitute Konj. II: they say they would... → sie hätten",
                "In spoken German, indicative + 'dass' is commonly used instead"
            ),
            audioNarrationText = "Konjunktiv I is used to report indirect speech in formal German writing. It's formed from the verb stem plus special endings. The most common forms are the third person: 'er sei' from 'sein', 'er habe' from 'haben', 'er könne' from 'können'. For example, 'Er sagte, er sei krank' means 'He said he was sick'. When Konjunktiv I looks identical to the normal form, Konjunktiv II is used instead.",
            exercises = listOf(
                Exercise("b2_is_ex1", ExerciseType.FILL_IN_BLANK, "Er sagte, er ___ krank. (sein, Konj. I)", null, null, "sei", "Konjunktiv I of sein: er sei."),
                Exercise("b2_is_ex2", ExerciseType.MULTIPLE_CHOICE, "Sie sagte, sie ___ keine Zeit. (haben, Konj. I)", null, listOf("hat", "habe", "hätte"), "habe", "Konjunktiv I of haben: sie habe."),
                Exercise("b2_is_ex3", ExerciseType.TYPE_ANSWER, "Konjunktiv I of 'können' for 'er':", null, null, "könne", "können → er könne")
            ),
            difficulty = 4,
            orderIndex = 4
        )
    )

    // ─────────────────────────────────────────────
    // C1 LEVEL
    // ─────────────────────────────────────────────
    private fun getC1Rules(): List<GrammarRule> = listOf(
        GrammarRule(
            id = "c1_partizip_i_ii",
            level = CefrLevel.C1,
            category = GrammarCategory.ADVANCED,
            title = "Participial Constructions (Partizip I & II)",
            titleDe = "Partizipialkonstruktionen",
            shortSummary = "Use Partizip I (present) and II (past) as adjectives for advanced writing style.",
            explanation = listOf(
                ExplanationBlock.Text(
                    "Partizip I (present participle) = infinitive + d: spielend (playing). " +
                    "Partizip II (past participle) = ge- + stem + -t/en: gespielt (played). " +
                    "Both can be used as adjectives before nouns and take normal adjective endings."
                ),
                ExplanationBlock.Table(
                    title = "Partizip as Adjective",
                    headers = listOf("Type", "Formation", "Example", "Meaning"),
                    rows = listOf(
                        listOf("Partizip I", "Inf. + d + ending", "das spielende Kind", "the playing child"),
                        listOf("Partizip II", "ge + stem + t/en + ending", "das gelesene Buch", "the read book"),
                        listOf("Extended", "Full phrase", "der im Park spielende Hund", "the dog playing in the park")
                    )
                )
            ),
            examples = listOf(
                GrammarExample("Die weinenden Kinder saßen im Zimmer.", "The crying children sat in the room.", listOf("weinenden"), "Partizip I as adjective"),
                GrammarExample("Das geschriebene Buch wurde veröffentlicht.", "The written book was published.", listOf("geschriebene"), "Partizip II as adjective"),
                GrammarExample("Der seit Jahren in Berlin lebende Mann zog nach München.", "The man who had been living in Berlin for years moved to Munich.", listOf("seit Jahren in Berlin lebende"), "Extended participial construction")
            ),
            commonMistakes = listOf(
                CommonMistake("Die spielend Kinder sind laut.", "Die spielenden Kinder sind laut.", "Partizip used as adjective needs adjective endings.")
            ),
            tips = listOf(
                "Partizip I (active meaning): the one who is doing → das fahrende Auto (the driving car)",
                "Partizip II (passive meaning, for transitive verbs): the one that was done → das gelesene Buch",
                "Extended constructions are common in written/academic German",
                "These constructions can often be rewritten as relative clauses"
            ),
            audioNarrationText = "Partizip I is formed from the infinitive plus 'd': spielend, lachend, fahrend. Partizip II is the regular past participle: gespielt, gelesen, geschrieben. Both can be used as adjectives before nouns and need normal adjective endings. For example, 'das spielende Kind' means 'the playing child', and 'das gelesene Buch' means 'the read book'. Extended participial constructions are common in written German.",
            exercises = listOf(
                Exercise("c1_part_ex1", ExerciseType.FILL_IN_BLANK, "Das ___e Kind weinte laut. (schlafen → Partizip I)", null, null, "schlafend", "Partizip I: schlaf+en+d = schlafend + adjective ending -e."),
                Exercise("c1_part_ex2", ExerciseType.MULTIPLE_CHOICE, "Der ___ Brief lag auf dem Tisch.", null, listOf("geschriebene", "schreibende", "geschrieben"), "geschriebene", "Partizip II as adjective (passive): geschriebene."),
                Exercise("c1_part_ex3", ExerciseType.TYPE_ANSWER, "Form Partizip I of 'lachen':", null, null, "lachend", "infinitive + d = lachend")
            ),
            difficulty = 5,
            orderIndex = 0
        ),
        GrammarRule(
            id = "c1_nominalisierung",
            level = CefrLevel.C1,
            category = GrammarCategory.ADVANCED,
            title = "Nominalization (Nominalisierung)",
            titleDe = "Nominalisierung",
            shortSummary = "Turn verbs and adjectives into nouns — a key feature of formal German.",
            explanation = listOf(
                ExplanationBlock.Text(
                    "Nominalization means turning verbs or adjectives into nouns. It's extremely common in formal, academic, and business German. " +
                    "Nominalized verbs are always neuter (das) and use the infinitive form. Adjectives are nominalized with article + ending."
                ),
                ExplanationBlock.Table(
                    title = "Common Nominalizations",
                    headers = listOf("From", "Nominalization", "Example"),
                    rows = listOf(
                        listOf("lesen (to read)", "das Lesen", "Das Lesen macht Spaß."),
                        listOf("schwimmen", "das Schwimmen", "Beim Schwimmen entspanne ich mich."),
                        listOf("krank (sick)", "der/die Kranke", "Die Kranke liegt im Bett."),
                        listOf("gut (good)", "das Gute", "Das Gute daran ist..."),
                        listOf("fremd (foreign)", "der/die Fremde", "Ein Fremder hat gefragt.")
                    )
                )
            ),
            examples = listOf(
                GrammarExample("Das Lernen von Sprachen macht Spaß.", "Learning languages is fun.", listOf("Das Lernen")),
                GrammarExample("Beim Essen soll man nicht sprechen.", "One shouldn't talk while eating.", listOf("Beim Essen"), "bei + dem Essen → beim Essen"),
                GrammarExample("Der Kranke braucht Ruhe.", "The sick person needs rest.", listOf("Der Kranke")),
                GrammarExample("Das Wichtigste ist Gesundheit.", "The most important thing is health.", listOf("Das Wichtigste"))
            ),
            commonMistakes = listOf(
                CommonMistake("Das Lese macht Spaß.", "Das Lesen macht Spaß.", "Nominalized verbs use the infinitive form (with capital letter), not the stem.")
            ),
            tips = listOf(
                "Nominalized verbs are always neuter: das Lesen, das Schreiben, das Lernen",
                "Very common with prepositions: beim Essen, zum Lernen, zum Lesen",
                "Nominalized adjectives decline like adjectives: der Alte, ein Alter, die Alten",
                "This style is characteristic of formal/academic German"
            ),
            audioNarrationText = "Nominalization is turning verbs or adjectives into nouns. Nominalized verbs are always neuter and use the infinitive form with a capital letter: 'das Lesen' from 'lesen', 'das Schwimmen' from 'schwimmen'. They're very common with prepositions: 'beim Essen' means 'while eating'. Nominalized adjectives work like adjectives with an article: 'der Kranke' means 'the sick person'. This is a key feature of formal German writing.",
            exercises = listOf(
                Exercise("c1_nom_ex1", ExerciseType.FILL_IN_BLANK, "___ Lernen macht Spaß.", null, null, "Das", "Nominalized verbs are neuter: das Lernen."),
                Exercise("c1_nom_ex2", ExerciseType.TYPE_ANSWER, "Nominalize 'schwimmen':", null, null, "das Schwimmen", "Infinitive + capital letter + das."),
                Exercise("c1_nom_ex3", ExerciseType.CORRECT_MISTAKE, "Beim Lese habe ich viel gelernt.", null, null, "Beim Lesen habe ich viel gelernt.", "Nominalized verb uses infinitive: Lesen, not Lese.")
            ),
            difficulty = 5,
            orderIndex = 1
        ),
        GrammarRule(
            id = "c1_konjunktiv_ii_advanced",
            level = CefrLevel.C1,
            category = GrammarCategory.KONJUNKTIV,
            title = "Advanced Konjunktiv II",
            titleDe = "Konjunktiv II (erweitert)",
            shortSummary = "Master Konjunktiv II for complex conditional sentences and past hypotheticals.",
            explanation = listOf(
                ExplanationBlock.Text(
                    "At C1 level, you need to master past hypotheticals (what would have happened if...) using " +
                    "hätte/wäre + past participle. Also learn advanced conditional chains and mixed tenses."
                ),
                ExplanationBlock.Table(
                    title = "Konjunktiv II Past (Irreale Vergangenheit)",
                    headers = listOf("Type", "Formation", "Example"),
                    rows = listOf(
                        listOf("haben-verbs", "hätte + PP", "Ich hätte es gewusst."),
                        listOf("sein-verbs", "wäre + PP", "Er wäre gekommen."),
                        listOf("Conditional", "Wenn + hätte/wäre + PP", "Wenn ich das gewusst hätte,..."),
                        listOf("Main clause", "hätte/wäre + PP", "...hätte ich dir geholfen.")
                    )
                )
            ),
            examples = listOf(
                GrammarExample("Wenn ich das gewusst hätte, wäre ich nicht gekommen.", "If I had known that, I wouldn't have come.", listOf("gewusst hätte", "wäre")),
                GrammarExample("Er hätte den Job bekommen, wenn er sich beworben hätte.", "He would have gotten the job if he had applied.", listOf("hätte", "hätte")),
                GrammarExample("Hätte ich mehr gelernt, hätte ich die Prüfung bestanden.", "Had I studied more, I would have passed the exam.", listOf("Hätte", "hätte"), "Without 'wenn': Hätte ich...")
            ),
            commonMistakes = listOf(
                CommonMistake("Wenn ich das wusste, wäre ich nicht gekommen.", "Wenn ich das gewusst hätte, wäre ich nicht gekommen.", "Past hypothetical needs hätte/wäre + past participle."),
                CommonMistake("Wenn ich hätte das gewusst, ...", "Wenn ich das gewusst hätte, ...", "In 'wenn'-clauses, the auxiliary goes to the end.")
            ),
            tips = listOf(
                "Past hypothetical = hätte/wäre + past participle",
                "If-clause with 'wenn': verb at end → Wenn ich das gewusst hätte, ...",
                "Without 'wenn': start with hätte/wäre → Hätte ich das gewusst, ...",
                "Past Konj. II is very common in academic and business German"
            ),
            audioNarrationText = "Advanced Konjunktiv II includes past hypotheticals — things that didn't happen but could have. Use 'hätte' or 'wäre' plus the past participle. For example, 'Wenn ich das gewusst hätte, wäre ich nicht gekommen' means 'If I had known that, I wouldn't have come.' You can omit 'wenn' by starting with the auxiliary: 'Hätte ich das gewusst, wäre ich nicht gekommen.' This is common in formal and academic writing.",
            exercises = listOf(
                Exercise("c1_kiia_ex1", ExerciseType.FILL_IN_BLANK, "Wenn ich mehr gelernt ___, hätte ich bestanden.", null, null, "hätte", "Past hypothetical: hätte + gelernt."),
                Exercise("c1_kiia_ex2", ExerciseType.CORRECT_MISTAKE, "Wenn ich das wusste, hätte ich dir geholfen.", null, null, "Wenn ich das gewusst hätte, hätte ich dir geholfen.", "Past hypothetical needs hätte + PP in both clauses."),
                Exercise("c1_kiia_ex3", ExerciseType.MULTIPLE_CHOICE, "Er ___ gekommen, wenn er Zeit gehabt hätte.", null, listOf("wäre", "würde", "hätte"), "wäre", "kommen uses sein → wäre gekommen.")
            ),
            difficulty = 5,
            orderIndex = 2
        ),
        GrammarRule(
            id = "c1_double_infinitive",
            level = CefrLevel.C1,
            category = GrammarCategory.ADVANCED,
            title = "Double Infinitive Construction",
            titleDe = "Doppelter Infinitiv / Ersatzinfinitiv",
            shortSummary = "Master the complex double infinitive used with modal verbs in Perfekt.",
            explanation = listOf(
                ExplanationBlock.Text(
                    "When modal verbs are used in the Perfekt with another verb, German uses a 'double infinitive' (Ersatzinfinitiv) " +
                    "instead of the past participle. The auxiliary 'haben' moves before the two infinitives."
                ),
                ExplanationBlock.Table(
                    title = "Regular Perfekt vs. Double Infinitive",
                    headers = listOf("Without main verb", "With main verb"),
                    rows = listOf(
                        listOf("Ich habe gekonnt.", "Ich habe schwimmen können."),
                        listOf("Er hat gemusst.", "Er hat arbeiten müssen."),
                        listOf("Sie hat gewollt.", "Sie hat tanzen wollen.")
                    )
                )
            ),
            examples = listOf(
                GrammarExample("Ich habe nicht kommen können.", "I wasn't able to come.", listOf("kommen können"), "Double infinitive: können not gekonnt"),
                GrammarExample("Er hat das machen müssen.", "He had to do that.", listOf("machen müssen")),
                GrammarExample("Sie hätte kommen sollen.", "She should have come.", listOf("kommen sollen"), "Konjunktiv II + double infinitive"),
                GrammarExample("..., weil er hat kommen müssen.", "...because he had to come.", listOf("hat kommen müssen"), "In sub. clauses: haben before double inf.!")
            ),
            commonMistakes = listOf(
                CommonMistake("Ich habe nicht kommen gekonnt.", "Ich habe nicht kommen können.", "With a main verb, use können (not gekonnt)."),
                CommonMistake("..., weil er kommen müssen hat.", "..., weil er hat kommen müssen.", "In sub. clauses with double infinitive, 'hat' comes before the infinitives.")
            ),
            tips = listOf(
                "Double infinitive replaces the past participle when a modal has a main verb",
                "The double infinitive always goes at the end: ...kommen können",
                "In subordinate clauses: haben jumps BEFORE the double infinitive (exception to normal rules!)",
                "Also applies to lassen, sehen, hören: Ich habe ihn kommen sehen."
            ),
            audioNarrationText = "The double infinitive construction occurs when modal verbs are used in the Perfekt with another verb. Instead of the past participle, the infinitive form is used. For example, 'Ich habe nicht kommen können' instead of 'Ich habe nicht kommen gekonnt'. In subordinate clauses, the auxiliary 'haben' comes before the two infinitives — this is an exception to the normal verb-at-end rule. The double infinitive also applies to verbs like 'lassen', 'sehen', and 'hören'.",
            exercises = listOf(
                Exercise("c1_di_ex1", ExerciseType.CORRECT_MISTAKE, "Ich habe das nicht machen gekonnt.", null, null, "Ich habe das nicht machen können.", "With main verb, use können (not gekonnt)."),
                Exercise("c1_di_ex2", ExerciseType.FILL_IN_BLANK, "Er hat heute arbeiten ___. (müssen, Perfekt)", null, null, "müssen", "Double infinitive: müssen (not gemusst)."),
                Exercise("c1_di_ex3", ExerciseType.MULTIPLE_CHOICE, "Sie ___ kommen sollen. (should have)", null, listOf("hätte", "wäre", "hat"), "hätte", "Past hypothetical + double infinitive: hätte + kommen sollen.")
            ),
            difficulty = 5,
            orderIndex = 3
        ),
        GrammarRule(
            id = "c1_complex_sentences",
            level = CefrLevel.C1,
            category = GrammarCategory.SENTENCE_STRUCTURE,
            title = "Complex Sentence Structures",
            titleDe = "Komplexe Satzstrukturen",
            shortSummary = "Master multi-clause sentences with je...desto, nicht nur...sondern auch, etc.",
            explanation = listOf(
                ExplanationBlock.Text(
                    "C1 level requires mastering complex correlative conjunctions and multi-clause sentences. " +
                    "These structures are essential for academic writing and formal communication."
                ),
                ExplanationBlock.Table(
                    title = "Complex Connectors",
                    headers = listOf("Structure", "Meaning", "Example"),
                    rows = listOf(
                        listOf("je...desto/umso", "the more...the more", "Je mehr ich lerne, desto besser verstehe ich."),
                        listOf("nicht nur...sondern auch", "not only...but also", "Er spricht nicht nur Deutsch, sondern auch Englisch."),
                        listOf("sowohl...als auch", "both...and", "Sowohl er als auch sie sind gekommen."),
                        listOf("weder...noch", "neither...nor", "Er spricht weder Deutsch noch Englisch."),
                        listOf("entweder...oder", "either...or", "Entweder du kommst, oder du bleibst."),
                        listOf("zwar...aber", "indeed...but", "Er ist zwar nett, aber unzuverlässig.")
                    )
                )
            ),
            examples = listOf(
                GrammarExample("Je mehr man übt, desto besser wird man.", "The more one practices, the better one gets.", listOf("Je mehr", "desto besser")),
                GrammarExample("Nicht nur die Kinder, sondern auch die Erwachsenen hatten Spaß.", "Not only the children but also the adults had fun.", listOf("Nicht nur", "sondern auch")),
                GrammarExample("Weder er noch sie wussten die Antwort.", "Neither he nor she knew the answer.", listOf("Weder", "noch")),
                GrammarExample("Er ist zwar intelligent, aber faul.", "He is indeed intelligent, but lazy.", listOf("zwar", "aber"))
            ),
            commonMistakes = listOf(
                CommonMistake("Je mehr ich lerne, je besser verstehe ich.", "Je mehr ich lerne, desto besser verstehe ich.", "je...desto (not je...je) is the standard form."),
                CommonMistake("Er spricht nicht nur Deutsch sondern auch Englisch.", "Er spricht nicht nur Deutsch, sondern auch Englisch.", "Comma before 'sondern'.")
            ),
            tips = listOf(
                "je + comparative ... desto/umso + comparative + verb",
                "In je...desto: 'je' clause = subordinate (verb at end), 'desto' clause = main (verb in pos. 2)",
                "nicht nur...sondern auch: comma before 'sondern'",
                "These structures elevate your German to a truly advanced level"
            ),
            audioNarrationText = "Complex sentence structures are essential for C1 German. 'Je...desto' means 'the more...the more': 'Je mehr ich lerne, desto besser verstehe ich.' 'Nicht nur...sondern auch' means 'not only...but also.' 'Sowohl...als auch' means 'both...and.' 'Weder...noch' means 'neither...nor.' 'Zwar...aber' means 'indeed...but.' These connectors are crucial for academic writing and formal communication.",
            exercises = listOf(
                Exercise("c1_cs_ex1", ExerciseType.FILL_IN_BLANK, "Je mehr man übt, ___ besser wird man.", null, null, "desto", "je...desto = the more...the more"),
                Exercise("c1_cs_ex2", ExerciseType.CORRECT_MISTAKE, "Er spricht nicht nur Deutsch sondern auch Französisch.", null, null, "Er spricht nicht nur Deutsch, sondern auch Französisch.", "Comma before 'sondern'."),
                Exercise("c1_cs_ex3", ExerciseType.MULTIPLE_CHOICE, "___ er ___ sie kamen zur Party.", null, listOf("Weder...noch", "Sowohl...als auch", "Nicht nur...sondern auch"), "Weder...noch", "Neither...nor = Weder...noch")
            ),
            difficulty = 5,
            orderIndex = 4
        )
    )
}

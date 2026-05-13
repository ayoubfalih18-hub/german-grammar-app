import { GrammarRule, CefrLevel, GrammarCategory, ExerciseType } from "./models";

export const allRules: GrammarRule[] = [
  {
    "id": "a1_definite_articles",
    "level": CefrLevel.A1,
    "category": GrammarCategory.ARTICLES,
    "title": "Definite Articles (der, die, das)",
    "titleDe": "Bestimmte Artikel",
    "shortSummary": "Learn the three German definite articles and when to use them.",
    "audioNarrationText": "In German, every noun has a grammatical gender. There are three definite articles: 'der' for masculine nouns, 'die' for feminine nouns, and 'das' for neuter nouns. For example, 'der Mann' means 'the man', 'die Frau' means 'the woman', and 'das Kind' means 'the child'. In the plural form, all genders use 'die'. Always learn the article together with the noun to remember the gender correctly.",
    "difficulty": 1,
    "orderIndex": 0,
    "explanation": [
      {
        "type": "text",
        "content": "In German, every noun has a grammatical gender: masculine (der), feminine (die), or neuter (das). Unlike English, which only uses 'the', German has three definite articles that must match the noun's gender."
      },
      {
        "type": "table",
        "title": "Definite Articles in Nominative",
        "headers": [
          "Gender",
          "Article",
          "Example",
          "English"
        ],
        "rows": []
      },
      {
        "type": "interactive",
        "sentence": "Der Hund spielt im Park.",
        "words": [
          {
            "text": "Der",
            "explanation": "'Der' because Hund (dog) is masculine",
            "isHighlighted": true
          },
          {
            "text": "Hund",
            "explanation": "Hund = dog (masculine noun)",
            "isHighlighted": false
          },
          {
            "text": "spielt",
            "explanation": "spielt = plays (3rd person singular)",
            "isHighlighted": false
          },
          {
            "text": "im",
            "explanation": "im = in dem (contraction of in + dem)",
            "isHighlighted": true
          },
          {
            "text": "Park.",
            "explanation": "Park = park (masculine noun)",
            "isHighlighted": false
          }
        ],
        "translation": "The dog plays in the park."
      },
      {
        "type": "expandableNote",
        "title": "How to remember genders?",
        "content": "Always learn the article WITH the noun! Instead of learning 'Tisch = table', learn 'der Tisch = the table'. Some patterns help: nouns ending in -ung, -heit, -keit are usually feminine (die). Nouns ending in -chen, -lein are neuter (das). Male persons and days/months/seasons are usually masculine (der)."
      },
      {
        "type": "text",
        "content": "The definite article changes based on the case (Nominative, Accusative, Dative, Genitive). At A1 level, focus first on the Nominative case — used for the subject of a sentence."
      }
    ],
    "examples": [
      {
        "german": "Der Lehrer ist nett.",
        "english": "The teacher is nice.",
        "highlightedWords": [
          "Der"
        ]
      },
      {
        "german": "Die Katze schläft.",
        "english": "The cat is sleeping.",
        "highlightedWords": [
          "Die"
        ]
      },
      {
        "german": "Das Buch ist interessant.",
        "english": "The book is interesting.",
        "highlightedWords": [
          "Das"
        ]
      },
      {
        "german": "Die Blumen sind schön.",
        "english": "The flowers are beautiful.",
        "highlightedWords": [
          "Die"
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Das Mädchen ist schön. Sie ist groß.",
        "correct": "Das Mädchen ist schön. Es ist groß.",
        "explanation": "'Mädchen' is grammatically neuter (das), so use 'es' not 'sie', even though it refers to a girl."
      },
      {
        "wrong": "Der Sonne scheint.",
        "correct": "Die Sonne scheint.",
        "explanation": "'Sonne' (sun) is feminine, so it needs 'die', not 'der'."
      }
    ],
    "tips": [
      "Always learn nouns with their article: der Tisch, die Lampe, das Fenster.",
      "Colors can help: imagine masculine nouns as blue, feminine as red, neuter as green.",
      "Most nouns ending in -e are feminine: die Lampe, die Straße, die Schule.",
      "Compound nouns take the gender of the LAST word: der Schuh + das Geschäft = das Schuhgeschäft."
    ],
    "exercises": [
      {
        "id": "a1_da_ex1",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Which article is correct? ___ Tisch (table)",
        "options": [
          "der",
          "die",
          "das"
        ],
        "correctAnswer": "der",
        "explanation": "Tisch (table) is masculine, so we use 'der'."
      },
      {
        "id": "a1_da_ex2",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Which article is correct? ___ Lampe (lamp)",
        "options": [
          "der",
          "die",
          "das"
        ],
        "correctAnswer": "die",
        "explanation": "Lampe (lamp) is feminine, so we use 'die'."
      },
      {
        "id": "a1_da_ex3",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "___ Auto ist neu.",
        "options": undefined,
        "correctAnswer": "Das",
        "explanation": "'Auto' (car) is neuter, so we use 'Das'."
      },
      {
        "id": "a1_da_ex4",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "___ Kinder spielen draußen.",
        "options": undefined,
        "correctAnswer": "Die",
        "explanation": "Plural nouns always use 'die'. 'Kinder' (children) is plural."
      },
      {
        "id": "a1_da_ex5",
        "type": ExerciseType.CORRECT_MISTAKE,
        "question": "Der Blume ist rot.",
        "options": undefined,
        "correctAnswer": "Die Blume ist rot.",
        "explanation": "'Blume' (flower) is feminine, so the correct article is 'die', not 'der'."
      },
      {
        "id": "a1_da_ex6",
        "type": ExerciseType.MATCH_TRANSLATION,
        "question": "Match the German with English",
        "options": undefined,
        "correctAnswer": "correct",
        "explanation": "Match the articles with the correct nouns.",
        "matchPairs": [
          [
            "der Hund",
            "the dog"
          ],
          [
            "die Katze",
            "the cat"
          ],
          [
            "das Haus",
            "the house"
          ],
          [
            "die Bücher",
            "the books"
          ]
        ]
      },
      {
        "id": "a1_da_ex7",
        "type": ExerciseType.TYPE_ANSWER,
        "question": "Type the correct article for: Schule (school)",
        "options": undefined,
        "correctAnswer": "die",
        "explanation": "'Schule' (school) is feminine. Most nouns ending in -e are feminine."
      },
      {
        "id": "a1_da_ex8",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Complete: ___ Mädchen lacht.",
        "options": [
          "der",
          "die",
          "das"
        ],
        "correctAnswer": "das",
        "explanation": "'Mädchen' (girl) is neuter because of the -chen ending."
      }
    ]
  },
  {
    "id": "a1_indefinite_articles",
    "level": CefrLevel.A1,
    "category": GrammarCategory.ARTICLES,
    "title": "Indefinite Articles (ein, eine)",
    "titleDe": "Unbestimmte Artikel",
    "shortSummary": "Learn to use 'ein' and 'eine' — the German equivalents of 'a/an'.",
    "audioNarrationText": "The indefinite articles in German are 'ein' for masculine and neuter nouns, and 'eine' for feminine nouns. For example, 'ein Mann' means 'a man', 'eine Frau' means 'a woman', and 'ein Kind' means 'a child'. In the plural, there is no indefinite article. Remember that 'ein' changes to 'einen' in the accusative case for masculine nouns.",
    "difficulty": 1,
    "orderIndex": 1,
    "explanation": [
      {
        "type": "text",
        "content": "Indefinite articles in German are 'ein' (masculine/neuter) and 'eine' (feminine). They are used when referring to something non-specific, just like 'a' or 'an' in English. There is no indefinite article for plural nouns."
      },
      {
        "type": "table",
        "title": "Indefinite Articles in Nominative",
        "headers": [
          "Gender",
          "Article",
          "Example",
          "English"
        ],
        "rows": []
      },
      {
        "type": "colorCoded",
        "sentence": "Ein Mann liest eine Zeitung.",
        "parts": [
          {
            "text": "Ein",
            "color": "#2196F3",
            "label": "masc. indef."
          },
          {
            "text": "Mann",
            "color": "#757575",
            "label": "noun"
          },
          {
            "text": "liest",
            "color": "#757575",
            "label": "verb"
          },
          {
            "text": "eine",
            "color": "#E91E63",
            "label": "fem. indef."
          },
          {
            "text": "Zeitung.",
            "color": "#757575",
            "label": "noun"
          }
        ],
        "translation": "A man reads a newspaper."
      }
    ],
    "examples": [
      {
        "german": "Ich habe einen Hund.",
        "english": "I have a dog.",
        "highlightedWords": [
          "einen"
        ]
      },
      {
        "german": "Das ist eine Schule.",
        "english": "That is a school.",
        "highlightedWords": [
          "eine"
        ]
      },
      {
        "german": "Ich brauche ein Buch.",
        "english": "I need a book.",
        "highlightedWords": [
          "ein"
        ]
      },
      {
        "german": "Hier sind Stühle.",
        "english": "Here are chairs."
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Ich habe ein Katze.",
        "correct": "Ich habe eine Katze.",
        "explanation": "'Katze' is feminine, so use 'eine'."
      },
      {
        "wrong": "Ich sehe ein Mann.",
        "correct": "Ich sehe einen Mann.",
        "explanation": "In accusative case, masculine 'ein' becomes 'einen'."
      }
    ],
    "tips": [
      "Masculine and neuter share 'ein' in nominative.",
      "There is NO plural indefinite article. Just use the noun alone.",
      "The negative of 'ein/eine' is 'kein/keine'."
    ],
    "exercises": [
      {
        "id": "a1_ia_ex1",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Which is correct? ___ Stuhl (chair, masc.)",
        "options": [
          "ein",
          "eine",
          "einen"
        ],
        "correctAnswer": "ein",
        "explanation": "'Stuhl' is masculine, nominative case = 'ein'."
      },
      {
        "id": "a1_ia_ex2",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Das ist ___ Tasche. (bag, fem.)",
        "options": undefined,
        "correctAnswer": "eine",
        "explanation": "'Tasche' is feminine, so we use 'eine'."
      },
      {
        "id": "a1_ia_ex3",
        "type": ExerciseType.CORRECT_MISTAKE,
        "question": "Ich sehe ein Frau.",
        "options": undefined,
        "correctAnswer": "Ich sehe eine Frau.",
        "explanation": "'Frau' is feminine, so it needs 'eine' (even in accusative, feminine stays 'eine')."
      },
      {
        "id": "a1_ia_ex4",
        "type": ExerciseType.TYPE_ANSWER,
        "question": "Type the indefinite article for: Fenster (window, neuter)",
        "options": undefined,
        "correctAnswer": "ein",
        "explanation": "'Fenster' is neuter, so the indefinite article is 'ein'."
      },
      {
        "id": "a1_ia_ex5",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Ich lese ___ Buch.",
        "options": [
          "ein",
          "eine",
          "einen"
        ],
        "correctAnswer": "ein",
        "explanation": "'Buch' is neuter. In accusative, neuter stays 'ein'."
      }
    ]
  },
  {
    "id": "a1_present_tense",
    "level": CefrLevel.A1,
    "category": GrammarCategory.TENSES,
    "title": "Present Tense (Präsens)",
    "titleDe": "Präsens",
    "shortSummary": "Learn to conjugate regular verbs in the present tense.",
    "audioNarrationText": "The present tense in German is called Präsens. To conjugate a regular verb, you take the infinitive, remove the '-en' ending to get the stem, and then add the correct personal ending. For 'ich', add '-e'. For 'du', add '-st'. For 'er', 'sie', or 'es', add '-t'. For 'wir', add '-en'. For 'ihr', add '-t'. And for 'sie' (they) or 'Sie' (formal you), add '-en'. For example, the verb 'spielen': ich spiele, du spielst, er spielt, wir spielen, ihr spielt, sie spielen.",
    "difficulty": 1,
    "orderIndex": 2,
    "explanation": [
      {
        "type": "text",
        "content": "The present tense (Präsens) is the most important tense in German. It's used for actions happening now, habitual actions, and even future events. To form it, take the verb stem and add the correct ending."
      },
      {
        "type": "table",
        "title": "Regular Verb Conjugation: spielen (to play)",
        "headers": [
          "Pronoun",
          "Stem",
          "Ending",
          "Full Form"
        ],
        "rows": []
      },
      {
        "type": "interactive",
        "sentence": "Die Kinder spielen im Garten.",
        "words": [
          {
            "text": "Die",
            "explanation": "Definite article, plural",
            "isHighlighted": false
          },
          {
            "text": "Kinder",
            "explanation": "Children (plural subject)",
            "isHighlighted": false
          },
          {
            "text": "spielen",
            "explanation": "'spielen' because 'Kinder' = sie (they) → -en ending",
            "isHighlighted": true
          },
          {
            "text": "im",
            "explanation": "in + dem = im (in the)",
            "isHighlighted": false
          },
          {
            "text": "Garten.",
            "explanation": "Garden (masculine noun)",
            "isHighlighted": false
          }
        ],
        "translation": "The children play in the garden."
      },
      {
        "type": "expandableNote",
        "title": "Verbs with stem ending in -t, -d, -n, or -m",
        "content": "When the verb stem ends in -t, -d, or a consonant cluster like -fn, -gn, an extra 'e' is added before -st and -t endings: arbeiten → du arbeitest, er arbeitet; finden → du findest, er findet."
      }
    ],
    "examples": [
      {
        "german": "Ich lerne Deutsch.",
        "english": "I learn/am learning German.",
        "highlightedWords": [
          "lerne"
        ]
      },
      {
        "german": "Du trinkst Kaffee.",
        "english": "You drink/are drinking coffee.",
        "highlightedWords": [
          "trinkst"
        ]
      },
      {
        "german": "Er arbeitet viel.",
        "english": "He works a lot.",
        "highlightedWords": [
          "arbeitet"
        ]
      },
      {
        "german": "Wir wohnen in Berlin.",
        "english": "We live in Berlin.",
        "highlightedWords": [
          "wohnen"
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Ich spiele Deutsch.",
        "correct": "Ich lerne Deutsch.",
        "explanation": "Use 'lernen' (to learn) for languages, not 'spielen' (to play)."
      },
      {
        "wrong": "Er arbeit viel.",
        "correct": "Er arbeitet viel.",
        "explanation": "Stems ending in -t need an extra 'e': arbeit+e+t = arbeitet."
      }
    ],
    "tips": [
      "The verb stem is the infinitive minus -en: spielen → spiel-",
      "ich always gets -e, du always gets -st, er/sie/es always gets -t",
      "wir and sie/Sie always look like the infinitive (-en)",
      "German present tense covers both 'I play' and 'I am playing'"
    ],
    "exercises": [
      {
        "id": "a1_pt_ex1",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Ich ___ Deutsch. (lernen)",
        "options": undefined,
        "correctAnswer": "lerne",
        "explanation": "ich + lernen → lerne (stem 'lern' + ending '-e')"
      },
      {
        "id": "a1_pt_ex2",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Du ___ Kaffee. (trinken)",
        "options": [
          "trinke",
          "trinkst",
          "trinkt",
          "trinken"
        ],
        "correctAnswer": "trinkst",
        "explanation": "du + trinken → trinkst (stem 'trink' + '-st')"
      },
      {
        "id": "a1_pt_ex3",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Er ___ in München. (wohnen)",
        "options": undefined,
        "correctAnswer": "wohnt",
        "explanation": "er + wohnen → wohnt (stem 'wohn' + '-t')"
      },
      {
        "id": "a1_pt_ex4",
        "type": ExerciseType.TYPE_ANSWER,
        "question": "Conjugate 'arbeiten' for 'du':",
        "options": undefined,
        "correctAnswer": "arbeitest",
        "explanation": "Stem 'arbeit' ends in -t, so add extra 'e': du arbeitest."
      },
      {
        "id": "a1_pt_ex5",
        "type": ExerciseType.SENTENCE_BUILDING,
        "question": "Build: We / learn / German",
        "options": undefined,
        "correctAnswer": "Wir lernen Deutsch.",
        "explanation": "Subject + conjugated verb + object",
        "dragItems": [
          "Wir",
          "lernen",
          "Deutsch."
        ]
      },
      {
        "id": "a1_pt_ex6",
        "type": ExerciseType.CORRECT_MISTAKE,
        "question": "Sie spielen Fußball. (He plays football)",
        "options": undefined,
        "correctAnswer": "Er spielt Fußball.",
        "explanation": "'He plays' = Er spielt, not 'Sie spielen' (they/you formal play)."
      }
    ]
  },
  {
    "id": "a1_nominative_case",
    "level": CefrLevel.A1,
    "category": GrammarCategory.CASES,
    "title": "Nominative Case",
    "titleDe": "Nominativ",
    "shortSummary": "The nominative case marks the subject of a sentence — who or what does the action.",
    "audioNarrationText": "The nominative case is used for the subject of the sentence — the person or thing doing the action. For example, 'Der Mann liest ein Buch' — 'Der Mann' is in nominative because he is doing the reading. The nominative is also used after the verbs 'sein', 'werden', and 'bleiben'. The articles in nominative are: 'der' for masculine, 'die' for feminine, 'das' for neuter, and 'die' for plural.",
    "difficulty": 1,
    "orderIndex": 3,
    "explanation": [
      {
        "type": "text",
        "content": "The nominative case (Nominativ) is used for the subject of the sentence — the person or thing performing the action. It's also used after the verbs 'sein' (to be), 'werden' (to become), and 'bleiben' (to stay)."
      },
      {
        "type": "table",
        "title": "Articles in Nominative Case",
        "headers": [
          "Gender",
          "Definite",
          "Indefinite",
          "Negative"
        ],
        "rows": []
      },
      {
        "type": "wordOrder",
        "title": "Nominative in a sentence",
        "positions": [
          {
            "position": "Subject (NOM)",
            "word": "Der Mann",
            "description": "The subject performing the action"
          },
          {
            "position": "Verb",
            "word": "liest",
            "description": "The conjugated verb"
          },
          {
            "position": "Object",
            "word": "ein Buch",
            "description": "What is being read"
          }
        ]
      }
    ],
    "examples": [
      {
        "german": "Der Lehrer erklärt die Regel.",
        "english": "The teacher explains the rule.",
        "highlightedWords": [
          "Der Lehrer"
        ]
      },
      {
        "german": "Eine Katze sitzt auf dem Sofa.",
        "english": "A cat sits on the sofa.",
        "highlightedWords": [
          "Eine Katze"
        ]
      },
      {
        "german": "Das ist ein Problem.",
        "english": "That is a problem.",
        "highlightedWords": [
          "ein Problem"
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Den Mann ist groß.",
        "correct": "Der Mann ist groß.",
        "explanation": "After 'sein', use nominative (der), not accusative (den)."
      },
      {
        "wrong": "Mich bin Student.",
        "correct": "Ich bin Student.",
        "explanation": "'Ich' is the nominative form. 'Mich' is accusative."
      }
    ],
    "tips": [
      "Ask 'Wer?' (Who?) or 'Was?' (What?) to find the nominative.",
      "The subject always takes nominative — it does the action.",
      "After sein/werden/bleiben, the complement is also nominative."
    ],
    "exercises": [
      {
        "id": "a1_nom_ex1",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Which word is in nominative? 'Die Frau kauft einen Apfel.'",
        "options": [
          "Die Frau",
          "einen Apfel",
          "kauft"
        ],
        "correctAnswer": "Die Frau",
        "explanation": "'Die Frau' is the subject doing the buying → nominative."
      },
      {
        "id": "a1_nom_ex2",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "___ Kind spielt draußen. (the child)",
        "options": undefined,
        "correctAnswer": "Das",
        "explanation": "'Kind' is neuter → 'das' in nominative."
      },
      {
        "id": "a1_nom_ex3",
        "type": ExerciseType.CORRECT_MISTAKE,
        "question": "Den Hund ist groß.",
        "options": undefined,
        "correctAnswer": "Der Hund ist groß.",
        "explanation": "After 'sein', use nominative: 'der Hund', not 'den Hund'."
      },
      {
        "id": "a1_nom_ex4",
        "type": ExerciseType.TYPE_ANSWER,
        "question": "What is the nominative form of the masculine definite article?",
        "options": undefined,
        "correctAnswer": "der",
        "explanation": "The masculine definite article in nominative is 'der'."
      }
    ]
  },
  {
    "id": "a1_accusative_case",
    "level": CefrLevel.A1,
    "category": GrammarCategory.CASES,
    "title": "Accusative Case",
    "titleDe": "Akkusativ",
    "shortSummary": "The accusative case marks the direct object — what receives the action.",
    "audioNarrationText": "The accusative case is used for the direct object of a sentence. The key thing to remember is that only the masculine article changes. 'Der' becomes 'den', and 'ein' becomes 'einen'. Feminine, neuter, and plural articles stay the same. For example, 'Ich sehe den Mann' — 'den Mann' is the direct object in accusative. But 'Ich sehe die Frau' — 'die' stays the same because it's feminine.",
    "difficulty": 2,
    "orderIndex": 4,
    "explanation": [
      {
        "type": "text",
        "content": "The accusative case (Akkusativ) is used for the direct object of a sentence — the person or thing that directly receives the action. Good news: Only the masculine article changes! Feminine, neuter, and plural stay the same as in nominative."
      },
      {
        "type": "table",
        "title": "Articles: Nominative → Accusative",
        "headers": [
          "Gender",
          "Nom. Def.",
          "Acc. Def.",
          "Nom. Indef.",
          "Acc. Indef."
        ],
        "rows": []
      },
      {
        "type": "colorCoded",
        "sentence": "Ich sehe den Mann.",
        "parts": [
          {
            "text": "Ich",
            "color": "#4CAF50",
            "label": "subject (nom.)"
          },
          {
            "text": "sehe",
            "color": "#757575",
            "label": "verb"
          },
          {
            "text": "den",
            "color": "#E91E63",
            "label": "acc. article"
          },
          {
            "text": "Mann.",
            "color": "#757575",
            "label": "direct object"
          }
        ],
        "translation": "I see the man."
      }
    ],
    "examples": [
      {
        "german": "Ich kaufe den Kuchen.",
        "english": "I buy the cake.",
        "highlightedWords": [
          "den"
        ]
      },
      {
        "german": "Er hat eine Katze.",
        "english": "He has a cat.",
        "highlightedWords": [
          "eine"
        ]
      },
      {
        "german": "Wir brauchen das Geld.",
        "english": "We need the money.",
        "highlightedWords": [
          "das"
        ]
      },
      {
        "german": "Ich trinke einen Kaffee.",
        "english": "I drink a coffee.",
        "highlightedWords": [
          "einen"
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Ich sehe der Mann.",
        "correct": "Ich sehe den Mann.",
        "explanation": "Direct object → accusative. Masculine 'der' becomes 'den'."
      },
      {
        "wrong": "Ich kaufe ein Tisch.",
        "correct": "Ich kaufe einen Tisch.",
        "explanation": "'Tisch' is masculine; in accusative, 'ein' → 'einen'."
      }
    ],
    "tips": [
      "Only masculine changes in accusative! der→den, ein→einen",
      "Ask 'Wen?' (Whom?) or 'Was?' (What?) to find the accusative.",
      "Common verbs that need accusative: haben, sehen, kaufen, brauchen, finden, essen, trinken."
    ],
    "exercises": [
      {
        "id": "a1_acc_ex1",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Ich kaufe ___ Apfel. (masculine)",
        "options": [
          "der",
          "den",
          "dem"
        ],
        "correctAnswer": "den",
        "explanation": "Accusative masculine: der → den."
      },
      {
        "id": "a1_acc_ex2",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Er trinkt ___ Tee. (masculine, indef.)",
        "options": undefined,
        "correctAnswer": "einen",
        "explanation": "Accusative masculine indefinite: ein → einen."
      },
      {
        "id": "a1_acc_ex3",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Wir sehen ___ Film. (masculine, def.)",
        "options": undefined,
        "correctAnswer": "den",
        "explanation": "Accusative masculine definite: der → den."
      },
      {
        "id": "a1_acc_ex4",
        "type": ExerciseType.CORRECT_MISTAKE,
        "question": "Ich habe ein Bruder.",
        "options": undefined,
        "correctAnswer": "Ich habe einen Bruder.",
        "explanation": "'Bruder' is masculine; accusative requires 'einen'."
      },
      {
        "id": "a1_acc_ex5",
        "type": ExerciseType.TYPE_ANSWER,
        "question": "What does 'der' become in accusative?",
        "options": undefined,
        "correctAnswer": "den",
        "explanation": "The masculine definite article changes from 'der' to 'den' in accusative."
      }
    ]
  },
  {
    "id": "a1_verb_sein",
    "level": CefrLevel.A1,
    "category": GrammarCategory.VERBS,
    "title": "The Verb 'sein' (to be)",
    "titleDe": "Das Verb 'sein'",
    "shortSummary": "Master the most important irregular verb in German.",
    "audioNarrationText": "The verb 'sein' means 'to be' and it is completely irregular. The forms are: ich bin, du bist, er ist, wir sind, ihr seid, sie sind. For example, 'Ich bin Student' means 'I am a student'. Notice that in German, you don't use an article before professions when using 'sein'. 'Sein' is one of the most important verbs to memorize.",
    "difficulty": 1,
    "orderIndex": 5,
    "explanation": [
      {
        "type": "text",
        "content": "'Sein' (to be) is the most used verb in German and it's completely irregular. You need to memorize all its forms. It's used for descriptions, identity, professions, and much more."
      },
      {
        "type": "table",
        "title": "Conjugation of 'sein'",
        "headers": [
          "Pronoun",
          "Form",
          "Example",
          "English"
        ],
        "rows": []
      }
    ],
    "examples": [
      {
        "german": "Ich bin Student.",
        "english": "I am a student.",
        "highlightedWords": [
          "bin"
        ]
      },
      {
        "german": "Das Wetter ist schön.",
        "english": "The weather is nice.",
        "highlightedWords": [
          "ist"
        ]
      },
      {
        "german": "Wir sind aus Deutschland.",
        "english": "We are from Germany.",
        "highlightedWords": [
          "sind"
        ]
      },
      {
        "german": "Bist du fertig?",
        "english": "Are you ready?",
        "highlightedWords": [
          "Bist"
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Ich bin ein Student.",
        "correct": "Ich bin Student.",
        "explanation": "In German, no article is used before professions with 'sein'."
      },
      {
        "wrong": "Du ist nett.",
        "correct": "Du bist nett.",
        "explanation": "'Du' always goes with 'bist', never 'ist'."
      }
    ],
    "tips": [
      "Memorize: ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind",
      "No article before professions: 'Ich bin Arzt' (I am a doctor)",
      "'Sein' is also used as an auxiliary for Perfekt with movement verbs"
    ],
    "exercises": [
      {
        "id": "a1_sein_ex1",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Ich ___ glücklich.",
        "options": undefined,
        "correctAnswer": "bin",
        "explanation": "ich + sein = bin"
      },
      {
        "id": "a1_sein_ex2",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Wir ___ Studenten.",
        "options": [
          "bin",
          "bist",
          "ist",
          "sind"
        ],
        "correctAnswer": "sind",
        "explanation": "wir + sein = sind"
      },
      {
        "id": "a1_sein_ex3",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Du ___ sehr nett.",
        "options": undefined,
        "correctAnswer": "bist",
        "explanation": "du + sein = bist"
      },
      {
        "id": "a1_sein_ex4",
        "type": ExerciseType.TYPE_ANSWER,
        "question": "Conjugate 'sein' for 'ihr':",
        "options": undefined,
        "correctAnswer": "seid",
        "explanation": "ihr + sein = seid"
      },
      {
        "id": "a1_sein_ex5",
        "type": ExerciseType.SENTENCE_BUILDING,
        "question": "Build: She / is / a teacher",
        "options": undefined,
        "correctAnswer": "Sie ist Lehrerin.",
        "explanation": "No article before professions!",
        "dragItems": [
          "Sie",
          "ist",
          "Lehrerin."
        ]
      }
    ]
  },
  {
    "id": "a1_verb_haben",
    "level": CefrLevel.A1,
    "category": GrammarCategory.VERBS,
    "title": "The Verb 'haben' (to have)",
    "titleDe": "Das Verb 'haben'",
    "shortSummary": "Learn the second most important verb in German.",
    "audioNarrationText": "The verb 'haben' means 'to have'. Its conjugation is: ich habe, du hast, er hat, wir haben, ihr habt, sie haben. Notice that the 'du' form drops the 'b': it's 'hast', not 'habst'. And 'er/sie/es' is 'hat', not 'habt'. 'Haben' is used for possession and also as a helping verb. German often uses 'haben' where English uses 'to be': 'Ich habe Hunger' literally means 'I have hunger' but translates to 'I am hungry'.",
    "difficulty": 1,
    "orderIndex": 6,
    "explanation": [
      {
        "type": "text",
        "content": "'Haben' (to have) is the second most common verb. It's slightly irregular in the du and er/sie/es forms. It's essential for expressing possession and as an auxiliary in the Perfekt tense."
      },
      {
        "type": "table",
        "title": "Conjugation of 'haben'",
        "headers": [
          "Pronoun",
          "Form",
          "Example"
        ],
        "rows": []
      }
    ],
    "examples": [
      {
        "german": "Ich habe Hunger.",
        "english": "I am hungry.",
        "highlightedWords": [
          "habe"
        ]
      },
      {
        "german": "Hast du Geschwister?",
        "english": "Do you have siblings?",
        "highlightedWords": [
          "Hast"
        ]
      },
      {
        "german": "Sie hat eine Idee.",
        "english": "She has an idea.",
        "highlightedWords": [
          "hat"
        ]
      },
      {
        "german": "Wir haben keine Zeit.",
        "english": "We have no time.",
        "highlightedWords": [
          "haben"
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Du habst ein Buch.",
        "correct": "Du hast ein Buch.",
        "explanation": "'Haben' drops the 'b' for du: hast, not habst."
      },
      {
        "wrong": "Er habt Hunger.",
        "correct": "Er hat Hunger.",
        "explanation": "er/sie/es form is 'hat', not 'habt'. 'Habt' is for 'ihr'."
      }
    ],
    "tips": [
      "du hast (not habst!), er/sie/es hat (not habt!)",
      "'Haben' takes accusative: Ich habe einen Hund (not ein Hund, masculine!)",
      "German uses 'haben' where English uses 'to be': Ich habe Hunger = I am hungry"
    ],
    "exercises": [
      {
        "id": "a1_haben_ex1",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Ich ___ zwei Brüder.",
        "options": undefined,
        "correctAnswer": "habe",
        "explanation": "ich + haben = habe"
      },
      {
        "id": "a1_haben_ex2",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Er ___ ein neues Auto.",
        "options": [
          "habe",
          "hast",
          "hat",
          "haben"
        ],
        "correctAnswer": "hat",
        "explanation": "er + haben = hat"
      },
      {
        "id": "a1_haben_ex3",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Du ___ recht.",
        "options": undefined,
        "correctAnswer": "hast",
        "explanation": "du + haben = hast"
      },
      {
        "id": "a1_haben_ex4",
        "type": ExerciseType.CORRECT_MISTAKE,
        "question": "Wir habt keine Zeit.",
        "options": undefined,
        "correctAnswer": "Wir haben keine Zeit.",
        "explanation": "wir + haben = haben, not 'habt'."
      }
    ]
  },
  {
    "id": "a1_negation",
    "level": CefrLevel.A1,
    "category": GrammarCategory.NEGATION,
    "title": "Negation (nicht & kein)",
    "titleDe": "Verneinung",
    "shortSummary": "Learn when to use 'nicht' and 'kein' to negate sentences.",
    "audioNarrationText": "German uses two words for negation: 'nicht' and 'kein'. Use 'kein' when you want to negate a noun that would normally have an indefinite article or no article. For example, 'Ich habe ein Auto' becomes 'Ich habe kein Auto'. Use 'nicht' to negate verbs, adjectives, and adverbs. For example, 'Das ist nicht gut'. Remember: 'kein' declines like 'ein', so in accusative masculine it becomes 'keinen'.",
    "difficulty": 2,
    "orderIndex": 7,
    "explanation": [
      {
        "type": "text",
        "content": "German has two main ways to negate: 'nicht' (not) and 'kein' (no/not a). Use 'kein' to negate nouns with indefinite articles or no article. Use 'nicht' for everything else."
      },
      {
        "type": "table",
        "title": "nicht vs. kein",
        "headers": [
          "Use",
          "Rule",
          "Example"
        ],
        "rows": []
      },
      {
        "type": "expandableNote",
        "title": "Where does 'nicht' go in a sentence?",
        "content": "'Nicht' usually goes at the end of the sentence or before the word it negates. Before adjectives/adverbs: 'Das ist nicht gut.' Before prepositional phrases: 'Ich gehe nicht nach Hause.' At the end if negating the whole sentence: 'Ich verstehe das nicht.'"
      }
    ],
    "examples": [
      {
        "german": "Ich habe kein Geld.",
        "english": "I have no money.",
        "highlightedWords": [
          "kein"
        ]
      },
      {
        "german": "Das ist nicht richtig.",
        "english": "That is not correct.",
        "highlightedWords": [
          "nicht"
        ]
      },
      {
        "german": "Er trinkt keinen Kaffee.",
        "english": "He doesn't drink coffee.",
        "highlightedWords": [
          "keinen"
        ]
      },
      {
        "german": "Ich komme heute nicht.",
        "english": "I'm not coming today.",
        "highlightedWords": [
          "nicht"
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Ich habe nicht Auto.",
        "correct": "Ich habe kein Auto.",
        "explanation": "Use 'kein' before nouns, not 'nicht'."
      },
      {
        "wrong": "Das ist kein gut.",
        "correct": "Das ist nicht gut.",
        "explanation": "Use 'nicht' before adjectives, not 'kein'."
      }
    ],
    "tips": [
      "kein replaces ein/eine → Ich habe ein Auto → Ich habe kein Auto",
      "nicht negates everything else (verbs, adjectives, adverbs)",
      "'kein' declines like 'ein': kein, keine, keinen, keinem, keiner"
    ],
    "exercises": [
      {
        "id": "a1_neg_ex1",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Ich habe ___ Bruder.",
        "options": [
          "nicht",
          "kein",
          "keinen"
        ],
        "correctAnswer": "keinen",
        "explanation": "'Bruder' is masculine, accusative → keinen."
      },
      {
        "id": "a1_neg_ex2",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Das Wetter ist ___ schön.",
        "options": [
          "nicht",
          "kein",
          "keine"
        ],
        "correctAnswer": "nicht",
        "explanation": "Before adjectives, use 'nicht'."
      },
      {
        "id": "a1_neg_ex3",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Sie hat ___ Kinder.",
        "options": undefined,
        "correctAnswer": "keine",
        "explanation": "Plural noun → keine."
      },
      {
        "id": "a1_neg_ex4",
        "type": ExerciseType.CORRECT_MISTAKE,
        "question": "Ich spreche nicht Deutsch.",
        "options": undefined,
        "correctAnswer": "Ich spreche kein Deutsch.",
        "explanation": "'Deutsch' as a noun (language) uses 'kein'."
      }
    ]
  },
  {
    "id": "a1_word_order",
    "level": CefrLevel.A1,
    "category": GrammarCategory.WORD_ORDER,
    "title": "Basic Word Order (SVO)",
    "titleDe": "Wortstellung",
    "shortSummary": "Learn the basic sentence structure: Subject-Verb-Object and verb-second rule.",
    "audioNarrationText": "In German, the most important word order rule is that the conjugated verb must be in the second position. In a normal sentence, the order is Subject, Verb, Object. For example, 'Ich trinke Kaffee'. But if you start with a time expression or another element, the verb still stays in position two, and the subject moves to position three. For example, 'Heute trinke ich Kaffee'. In yes/no questions, the verb comes first: 'Trinkst du Kaffee?'",
    "difficulty": 2,
    "orderIndex": 8,
    "explanation": [
      {
        "type": "text",
        "content": "German follows a Subject-Verb-Object (SVO) word order in main clauses, similar to English. But the most important rule is: THE VERB IS ALWAYS IN SECOND POSITION. If something other than the subject comes first, the subject moves after the verb."
      },
      {
        "type": "wordOrder",
        "title": "Standard Word Order",
        "positions": [
          {
            "position": "Position 1",
            "word": "Subject",
            "description": "Ich"
          },
          {
            "position": "Position 2",
            "word": "VERB",
            "description": "lerne"
          },
          {
            "position": "Position 3+",
            "word": "Objects/Adverbs",
            "description": "Deutsch."
          }
        ]
      },
      {
        "type": "wordOrder",
        "title": "Inverted Word Order (Time/Place first)",
        "positions": [
          {
            "position": "Position 1",
            "word": "Time/Place",
            "description": "Heute"
          },
          {
            "position": "Position 2",
            "word": "VERB",
            "description": "lerne"
          },
          {
            "position": "Position 3",
            "word": "Subject",
            "description": "ich"
          },
          {
            "position": "Position 4+",
            "word": "Rest",
            "description": "Deutsch."
          }
        ]
      },
      {
        "type": "interactive",
        "sentence": "Morgen fahre ich nach Berlin.",
        "words": [
          {
            "text": "Morgen",
            "explanation": "Time expression in Position 1",
            "isHighlighted": true
          },
          {
            "text": "fahre",
            "explanation": "Verb MUST be in Position 2",
            "isHighlighted": true
          },
          {
            "text": "ich",
            "explanation": "Subject moves to Position 3",
            "isHighlighted": true
          },
          {
            "text": "nach Berlin.",
            "explanation": "Destination",
            "isHighlighted": false
          }
        ],
        "translation": "Tomorrow I'm going to Berlin."
      }
    ],
    "examples": [
      {
        "german": "Ich trinke Kaffee.",
        "english": "I drink coffee.",
        "highlightedWords": [
          "Ich",
          "trinke"
        ]
      },
      {
        "german": "Heute trinke ich Kaffee.",
        "english": "Today I drink coffee.",
        "highlightedWords": [
          "Heute",
          "trinke",
          "ich"
        ]
      },
      {
        "german": "Am Montag habe ich frei.",
        "english": "On Monday I have off.",
        "highlightedWords": [
          "Am Montag",
          "habe",
          "ich"
        ]
      },
      {
        "german": "Sprichst du Deutsch?",
        "english": "Do you speak German?",
        "highlightedWords": [
          "Sprichst"
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Heute ich trinke Kaffee.",
        "correct": "Heute trinke ich Kaffee.",
        "explanation": "When Position 1 ≠ subject, the verb still stays in Position 2, and the subject moves to Position 3."
      },
      {
        "wrong": "Ich Kaffee trinke.",
        "correct": "Ich trinke Kaffee.",
        "explanation": "The verb must be in Position 2, not at the end (that's for subordinate clauses)."
      }
    ],
    "tips": [
      "GOLDEN RULE: The conjugated verb is ALWAYS in position 2 in main clauses.",
      "In yes/no questions, the verb comes FIRST.",
      "In W-questions (Wer? Was? Wo?), the question word is Position 1, verb Position 2."
    ],
    "exercises": [
      {
        "id": "a1_wo_ex1",
        "type": ExerciseType.SENTENCE_BUILDING,
        "question": "Build: Today / I / go / to school",
        "options": undefined,
        "correctAnswer": "Heute gehe ich zur Schule.",
        "explanation": "Verb must be in position 2.",
        "dragItems": [
          "Heute",
          "gehe",
          "ich",
          "zur Schule."
        ]
      },
      {
        "id": "a1_wo_ex2",
        "type": ExerciseType.CORRECT_MISTAKE,
        "question": "Morgen ich fahre nach Hamburg.",
        "options": undefined,
        "correctAnswer": "Morgen fahre ich nach Hamburg.",
        "explanation": "Verb must be in position 2. Subject moves after the verb."
      },
      {
        "id": "a1_wo_ex3",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Which sentence has correct word order?",
        "options": [
          "Heute ich lerne Deutsch.",
          "Heute lerne ich Deutsch.",
          "Ich heute lerne Deutsch."
        ],
        "correctAnswer": "Heute lerne ich Deutsch.",
        "explanation": "Verb in position 2: 'Heute lerne ich Deutsch.'"
      }
    ]
  },
  {
    "id": "a1_personal_pronouns",
    "level": CefrLevel.A1,
    "category": GrammarCategory.PRONOUNS,
    "title": "Personal Pronouns",
    "titleDe": "Personalpronomen",
    "shortSummary": "Learn the German personal pronouns: ich, du, er, sie, es, wir, ihr, sie/Sie.",
    "audioNarrationText": "German personal pronouns are: ich (I), du (informal you), er (he), sie (she), es (it), wir (we), ihr (informal plural you), sie (they), and Sie (formal you, always capitalized). Remember that the pronoun must match the grammatical gender of the noun it replaces. 'Der Tisch' becomes 'er', 'die Lampe' becomes 'sie', and 'das Buch' becomes 'es'.",
    "difficulty": 1,
    "orderIndex": 9,
    "explanation": [
      {
        "type": "text",
        "content": "Personal pronouns replace nouns to avoid repetition. German has more pronoun distinctions than English: there's a formal 'you' (Sie), an informal singular 'you' (du), and an informal plural 'you' (ihr)."
      },
      {
        "type": "table",
        "title": "Personal Pronouns",
        "headers": [
          "German",
          "English",
          "Usage"
        ],
        "rows": []
      }
    ],
    "examples": [
      {
        "german": "Ich komme aus Frankreich.",
        "english": "I come from France.",
        "highlightedWords": [
          "Ich"
        ]
      },
      {
        "german": "Können Sie mir helfen?",
        "english": "Can you help me? (formal)",
        "highlightedWords": [
          "Sie"
        ]
      },
      {
        "german": "Der Tisch ist groß. Er ist braun.",
        "english": "The table is big. It is brown.",
        "highlightedWords": [
          "Er"
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Die Lampe ist schön. Er ist neu.",
        "correct": "Die Lampe ist schön. Sie ist neu.",
        "explanation": "'Lampe' is feminine → use 'sie', not 'er'."
      },
      {
        "wrong": "Können sie mir helfen? (to a stranger)",
        "correct": "Können Sie mir helfen?",
        "explanation": "Formal 'You' is always capitalized: 'Sie'."
      }
    ],
    "tips": [
      "The pronoun must match the GRAMMATICAL gender of the noun, not the natural gender.",
      "Always capitalize 'Sie' (formal you) — lowercase 'sie' means 'she' or 'they'.",
      "Use 'du' with friends, family, children. Use 'Sie' with strangers, authority figures."
    ],
    "exercises": [
      {
        "id": "a1_pp_ex1",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Der Computer ist neu. ___ ist schnell.",
        "options": [
          "Er",
          "Sie",
          "Es"
        ],
        "correctAnswer": "Er",
        "explanation": "'Computer' is masculine → 'er'."
      },
      {
        "id": "a1_pp_ex2",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Die Blume ist schön. ___ ist rot.",
        "options": undefined,
        "correctAnswer": "Sie",
        "explanation": "'Blume' is feminine → 'sie'."
      },
      {
        "id": "a1_pp_ex3",
        "type": ExerciseType.TYPE_ANSWER,
        "question": "Which pronoun replaces 'das Kind'?",
        "options": undefined,
        "correctAnswer": "es",
        "explanation": "'Kind' is neuter → 'es'."
      }
    ]
  },
  {
    "id": "a2_dative_case",
    "level": CefrLevel.A2,
    "category": GrammarCategory.CASES,
    "title": "Dative Case",
    "titleDe": "Dativ",
    "shortSummary": "The dative case marks the indirect object — to/for whom something is done.",
    "audioNarrationText": "The dative case marks the indirect object — the person who receives something. In the dative, 'der' becomes 'dem', 'die' becomes 'der', 'das' becomes 'dem', and plural 'die' becomes 'den' plus an '-n' on the noun. Some verbs always take dative, like 'helfen', 'danken', and 'gefallen'. For example, 'Ich helfe dem Mann' means 'I help the man'.",
    "difficulty": 2,
    "orderIndex": 0,
    "explanation": [
      {
        "type": "text",
        "content": "The dative case (Dativ) is used for the indirect object — the recipient of an action. It answers 'Wem?' (To whom?). All article forms change in the dative."
      },
      {
        "type": "table",
        "title": "Articles in Dative Case",
        "headers": [
          "Gender",
          "Nom.",
          "Acc.",
          "Dat."
        ],
        "rows": []
      },
      {
        "type": "colorCoded",
        "sentence": "Ich gebe dem Kind einen Ball.",
        "parts": [
          {
            "text": "Ich",
            "color": "#4CAF50",
            "label": "subject"
          },
          {
            "text": "gebe",
            "color": "#757575",
            "label": "verb"
          },
          {
            "text": "dem Kind",
            "color": "#2196F3",
            "label": "dative (to whom)"
          },
          {
            "text": "einen Ball.",
            "color": "#E91E63",
            "label": "accusative (what)"
          }
        ],
        "translation": "I give the child a ball."
      }
    ],
    "examples": [
      {
        "german": "Ich helfe dem Mann.",
        "english": "I help the man.",
        "highlightedWords": [
          "dem Mann"
        ]
      },
      {
        "german": "Er gibt der Frau ein Geschenk.",
        "english": "He gives the woman a gift.",
        "highlightedWords": [
          "der Frau"
        ]
      },
      {
        "german": "Wir danken den Lehrern.",
        "english": "We thank the teachers.",
        "highlightedWords": [
          "den Lehrern"
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Ich helfe der Mann.",
        "correct": "Ich helfe dem Mann.",
        "explanation": "'helfen' requires dative: der → dem for masculine."
      },
      {
        "wrong": "Er gibt die Frau ein Buch.",
        "correct": "Er gibt der Frau ein Buch.",
        "explanation": "Indirect object is dative: die → der for feminine."
      }
    ],
    "tips": [
      "Common dative verbs: helfen, danken, gefallen, gehören, schmecken, passen",
      "Dative prepositions: aus, bei, mit, nach, seit, von, zu",
      "Plural dative: add -n to the noun if it doesn't already end in -n or -s"
    ],
    "exercises": [
      {
        "id": "a2_dat_ex1",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Ich helfe ___ Frau. (the)",
        "options": [
          "die",
          "der",
          "dem"
        ],
        "correctAnswer": "der",
        "explanation": "Dative feminine: die → der."
      },
      {
        "id": "a2_dat_ex2",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Er gibt ___ Kind ein Buch. (the)",
        "options": undefined,
        "correctAnswer": "dem",
        "explanation": "Dative neuter: das → dem."
      },
      {
        "id": "a2_dat_ex3",
        "type": ExerciseType.CORRECT_MISTAKE,
        "question": "Ich danke die Lehrerin.",
        "options": undefined,
        "correctAnswer": "Ich danke der Lehrerin.",
        "explanation": "'danken' requires dative: die → der."
      },
      {
        "id": "a2_dat_ex4",
        "type": ExerciseType.TYPE_ANSWER,
        "question": "What does 'die' (feminine) become in dative?",
        "options": undefined,
        "correctAnswer": "der",
        "explanation": "Feminine definite article in dative: die → der."
      },
      {
        "id": "a2_dat_ex5",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Wir helfen ___ Kindern.",
        "options": [
          "die",
          "das",
          "den"
        ],
        "correctAnswer": "den",
        "explanation": "Plural dative: die → den, plus -n on noun."
      }
    ]
  },
  {
    "id": "a2_perfekt",
    "level": CefrLevel.A2,
    "category": GrammarCategory.TENSES,
    "title": "Present Perfect (Perfekt)",
    "titleDe": "Perfekt",
    "shortSummary": "Learn to talk about the past using haben/sein + past participle.",
    "audioNarrationText": "The Perfekt tense is the most common past tense in spoken German. It uses two parts: an auxiliary verb, either 'haben' or 'sein', plus the past participle at the end of the sentence. Regular verbs form the past participle with 'ge-' plus the stem plus '-t', like 'gemacht' or 'gespielt'. Irregular verbs use 'ge-' plus a changed stem plus '-en', like 'getrunken' or 'gegessen'. Most verbs use 'haben', but movement verbs like 'gehen', 'fahren', and 'kommen' use 'sein'.",
    "difficulty": 2,
    "orderIndex": 1,
    "explanation": [
      {
        "type": "text",
        "content": "The Perfekt is the most common past tense in spoken German. It's formed with an auxiliary verb (haben or sein) + the past participle (Partizip II). The auxiliary is in position 2, and the past participle goes to the end."
      },
      {
        "type": "table",
        "title": "Perfekt Formation",
        "headers": [
          "Type",
          "Aux.",
          "Past Participle",
          "Example"
        ],
        "rows": []
      },
      {
        "type": "wordOrder",
        "title": "Perfekt Word Order",
        "positions": [
          {
            "position": "Subject",
            "word": "Ich",
            "description": ""
          },
          {
            "position": "Auxiliary (Pos. 2)",
            "word": "habe",
            "description": "haben/sein conjugated"
          },
          {
            "position": "Middle",
            "word": "gestern Kaffee",
            "description": "objects, adverbs"
          },
          {
            "position": "Past Participle (End)",
            "word": "getrunken.",
            "description": "always at the end"
          }
        ]
      }
    ],
    "examples": [
      {
        "german": "Ich habe Deutsch gelernt.",
        "english": "I learned German.",
        "highlightedWords": [
          "habe",
          "gelernt"
        ]
      },
      {
        "german": "Wir sind nach Berlin gefahren.",
        "english": "We went to Berlin.",
        "highlightedWords": [
          "sind",
          "gefahren"
        ]
      },
      {
        "german": "Hast du das Buch gelesen?",
        "english": "Did you read the book?",
        "highlightedWords": [
          "Hast",
          "gelesen"
        ]
      },
      {
        "german": "Sie ist gestern angekommen.",
        "english": "She arrived yesterday.",
        "highlightedWords": [
          "ist",
          "angekommen"
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Ich bin Deutsch gelernt.",
        "correct": "Ich habe Deutsch gelernt.",
        "explanation": "'lernen' uses 'haben', not 'sein'."
      },
      {
        "wrong": "Ich habe nach Berlin gefahren.",
        "correct": "Ich bin nach Berlin gefahren.",
        "explanation": "'fahren' (movement) uses 'sein'."
      }
    ],
    "tips": [
      "Most verbs use 'haben'. Use 'sein' only for movement/change of state verbs.",
      "Common 'sein' verbs: gehen, kommen, fahren, fliegen, laufen, sein, werden, bleiben",
      "The past participle always goes to the END of the sentence.",
      "Regular verbs: ge + stem + t (gemacht, gespielt, gelernt)",
      "Irregular verbs: ge + changed stem + en (getrunken, gegessen, geschrieben)"
    ],
    "exercises": [
      {
        "id": "a2_pf_ex1",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Ich ___ gestern viel ___. (lernen)",
        "options": [
          "habe...gelernt",
          "bin...gelernt",
          "habe...gelearnt"
        ],
        "correctAnswer": "habe...gelernt",
        "explanation": "'lernen' uses 'haben' + ge+lern+t = gelernt"
      },
      {
        "id": "a2_pf_ex2",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Er ___ nach Hause gegangen.",
        "options": undefined,
        "correctAnswer": "ist",
        "explanation": "'gehen' (movement) uses 'sein'."
      },
      {
        "id": "a2_pf_ex3",
        "type": ExerciseType.TYPE_ANSWER,
        "question": "What is the past participle of 'spielen'?",
        "options": undefined,
        "correctAnswer": "gespielt",
        "explanation": "Regular: ge + spiel + t = gespielt."
      },
      {
        "id": "a2_pf_ex4",
        "type": ExerciseType.CORRECT_MISTAKE,
        "question": "Ich habe nach Berlin geflogen.",
        "options": undefined,
        "correctAnswer": "Ich bin nach Berlin geflogen.",
        "explanation": "'fliegen' (movement) uses 'sein'."
      },
      {
        "id": "a2_pf_ex5",
        "type": ExerciseType.SENTENCE_BUILDING,
        "question": "Build: I / have / a book / read",
        "options": undefined,
        "correctAnswer": "Ich habe ein Buch gelesen.",
        "explanation": "Past participle goes to the end.",
        "dragItems": [
          "Ich",
          "habe",
          "ein Buch",
          "gelesen."
        ]
      }
    ]
  },
  {
    "id": "a2_modal_verbs",
    "level": CefrLevel.A2,
    "category": GrammarCategory.MODAL_VERBS,
    "title": "Modal Verbs",
    "titleDe": "Modalverben",
    "shortSummary": "Learn können, müssen, wollen, sollen, dürfen, mögen — and how to use them.",
    "audioNarrationText": "Modal verbs in German are: können (can), müssen (must), wollen (want), sollen (should), dürfen (may), and mögen (like). When using a modal verb, it is conjugated and placed in position two, while the main verb goes to the end of the sentence in its infinitive form. For example, 'Ich kann Deutsch sprechen' means 'I can speak German'. Note that 'ich' and 'er/sie/es' forms are identical for all modal verbs.",
    "difficulty": 2,
    "orderIndex": 2,
    "explanation": [
      {
        "type": "text",
        "content": "Modal verbs modify the meaning of another verb. They express ability, necessity, desire, permission, and obligation. The modal verb is conjugated in position 2, and the main verb goes to the end in infinitive form."
      },
      {
        "type": "table",
        "title": "Modal Verbs Overview",
        "headers": [
          "Verb",
          "Meaning",
          "ich",
          "du",
          "er/sie/es",
          "wir"
        ],
        "rows": []
      },
      {
        "type": "wordOrder",
        "title": "Modal Verb Word Order",
        "positions": [
          {
            "position": "Subject",
            "word": "Ich",
            "description": ""
          },
          {
            "position": "Modal (Pos. 2)",
            "word": "kann",
            "description": "conjugated modal"
          },
          {
            "position": "Middle",
            "word": "gut",
            "description": "adverbs, objects"
          },
          {
            "position": "Infinitive (End)",
            "word": "schwimmen.",
            "description": "main verb at end"
          }
        ]
      }
    ],
    "examples": [
      {
        "german": "Ich kann Deutsch sprechen.",
        "english": "I can speak German.",
        "highlightedWords": [
          "kann",
          "sprechen"
        ]
      },
      {
        "german": "Du musst jetzt gehen.",
        "english": "You must go now.",
        "highlightedWords": [
          "musst",
          "gehen"
        ]
      },
      {
        "german": "Wir wollen Pizza essen.",
        "english": "We want to eat pizza.",
        "highlightedWords": [
          "wollen",
          "essen"
        ]
      },
      {
        "german": "Darf ich hier sitzen?",
        "english": "May I sit here?",
        "highlightedWords": [
          "Darf",
          "sitzen"
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Ich kann spreche Deutsch.",
        "correct": "Ich kann Deutsch sprechen.",
        "explanation": "The main verb must be in infinitive form at the end."
      },
      {
        "wrong": "Ich will gehen nach Hause.",
        "correct": "Ich will nach Hause gehen.",
        "explanation": "The infinitive goes to the very end of the sentence."
      }
    ],
    "tips": [
      "ich and er/sie/es have the same form for all modals (no -e or -t ending)",
      "The main verb goes to the END in infinitive form",
      "möchten (would like) is the Konjunktiv II of mögen, very common in A2"
    ],
    "exercises": [
      {
        "id": "a2_mv_ex1",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Ich ___ Deutsch sprechen. (can)",
        "options": [
          "kann",
          "kannst",
          "können"
        ],
        "correctAnswer": "kann",
        "explanation": "ich + können = kann"
      },
      {
        "id": "a2_mv_ex2",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Du ___ jetzt nach Hause gehen. (must)",
        "options": undefined,
        "correctAnswer": "musst",
        "explanation": "du + müssen = musst"
      },
      {
        "id": "a2_mv_ex3",
        "type": ExerciseType.SENTENCE_BUILDING,
        "question": "Build: She wants to buy a book.",
        "options": undefined,
        "correctAnswer": "Sie will ein Buch kaufen.",
        "explanation": "Modal in pos. 2, infinitive at end.",
        "dragItems": [
          "Sie",
          "will",
          "ein Buch",
          "kaufen."
        ]
      },
      {
        "id": "a2_mv_ex4",
        "type": ExerciseType.CORRECT_MISTAKE,
        "question": "Ich muss spreche Deutsch.",
        "options": undefined,
        "correctAnswer": "Ich muss Deutsch sprechen.",
        "explanation": "After modal verbs, use infinitive form, not conjugated."
      },
      {
        "id": "a2_mv_ex5",
        "type": ExerciseType.TYPE_ANSWER,
        "question": "Conjugate 'dürfen' for 'er':",
        "options": undefined,
        "correctAnswer": "darf",
        "explanation": "er + dürfen = darf"
      }
    ]
  },
  {
    "id": "a2_prepositions_acc_dat",
    "level": CefrLevel.A2,
    "category": GrammarCategory.PREPOSITIONS,
    "title": "Prepositions with Accusative & Dative",
    "titleDe": "Präpositionen mit Akkusativ und Dativ",
    "shortSummary": "Learn which prepositions take accusative and which take dative.",
    "audioNarrationText": "German prepositions require specific cases. Some always take accusative: durch, für, gegen, ohne, and um. Some always take dative: aus, bei, mit, nach, seit, von, and zu. The two-way prepositions — an, auf, hinter, in, neben, über, unter, vor, zwischen — take accusative when there's movement to a place, and dative when describing a location. For example, 'Ich gehe in den Park' uses accusative because I'm moving to the park, but 'Ich bin im Park' uses dative because I'm already there.",
    "difficulty": 3,
    "orderIndex": 3,
    "explanation": [
      {
        "type": "text",
        "content": "German prepositions govern specific cases. Some always require accusative, some always require dative, and a group of two-way prepositions (Wechselpräpositionen) can take either depending on meaning."
      },
      {
        "type": "table",
        "title": "Prepositions by Case",
        "headers": [
          "Case",
          "Prepositions",
          "Memory Aid"
        ],
        "rows": []
      },
      {
        "type": "expandableNote",
        "title": "Two-way prepositions: Wohin vs. Wo?",
        "content": "If you can ask 'Wohin?' (Where to? → movement/direction), use accusative. If you can ask 'Wo?' (Where? → location/position), use dative. Example: 'Ich gehe in den Park.' (Wohin? → Acc.) vs. 'Ich bin in dem Park.' (Wo? → Dat.)"
      }
    ],
    "examples": [
      {
        "german": "Ich fahre durch den Tunnel.",
        "english": "I drive through the tunnel.",
        "highlightedWords": [
          "durch den"
        ]
      },
      {
        "german": "Er kommt aus der Schweiz.",
        "english": "He comes from Switzerland.",
        "highlightedWords": [
          "aus der"
        ]
      },
      {
        "german": "Ich lege das Buch auf den Tisch.",
        "english": "I put the book on the table.",
        "highlightedWords": [
          "auf den"
        ]
      },
      {
        "german": "Das Buch liegt auf dem Tisch.",
        "english": "The book is on the table.",
        "highlightedWords": [
          "auf dem"
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Ich gehe in dem Park.",
        "correct": "Ich gehe in den Park.",
        "explanation": "Movement → accusative: in den Park (Wohin?)"
      },
      {
        "wrong": "Er sitzt auf den Stuhl.",
        "correct": "Er sitzt auf dem Stuhl.",
        "explanation": "Location → dative: auf dem Stuhl (Wo?)"
      }
    ],
    "tips": [
      "Two-way prepositions: Movement (Wohin?) → Accusative, Location (Wo?) → Dative",
      "Contractions: in + dem = im, in + das = ins, an + dem = am, an + das = ans, zu + dem = zum, zu + der = zur",
      "durch, für, gegen, ohne, um → ALWAYS accusative",
      "aus, bei, mit, nach, seit, von, zu → ALWAYS dative"
    ],
    "exercises": [
      {
        "id": "a2_prep_ex1",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Ich fahre durch ___ Stadt. (feminine)",
        "options": [
          "die",
          "der",
          "dem"
        ],
        "correctAnswer": "die",
        "explanation": "durch + accusative. Feminine acc. = die."
      },
      {
        "id": "a2_prep_ex2",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Er kommt aus ___ Türkei. (feminine)",
        "options": undefined,
        "correctAnswer": "der",
        "explanation": "aus + dative. Feminine dat. = der."
      },
      {
        "id": "a2_prep_ex3",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Das Buch liegt auf ___ Tisch. (location, masc.)",
        "options": [
          "den",
          "dem",
          "der"
        ],
        "correctAnswer": "dem",
        "explanation": "Location (Wo?) → dative. Masc. dat. = dem."
      },
      {
        "id": "a2_prep_ex4",
        "type": ExerciseType.CORRECT_MISTAKE,
        "question": "Ich gehe in dem Supermarkt.",
        "options": undefined,
        "correctAnswer": "Ich gehe in den Supermarkt.",
        "explanation": "Movement (Wohin?) → accusative: in den."
      },
      {
        "id": "a2_prep_ex5",
        "type": ExerciseType.TYPE_ANSWER,
        "question": "What is the contraction of 'in + dem'?",
        "options": undefined,
        "correctAnswer": "im",
        "explanation": "in + dem = im"
      }
    ]
  },
  {
    "id": "a2_possessive_pronouns",
    "level": CefrLevel.A2,
    "category": GrammarCategory.PRONOUNS,
    "title": "Possessive Pronouns",
    "titleDe": "Possessivpronomen",
    "shortSummary": "Learn mein, dein, sein, ihr, unser, euer — and their endings.",
    "audioNarrationText": "Possessive pronouns in German are: mein (my), dein (your informal), sein (his/its), ihr (her/their), unser (our), euer (your plural), and Ihr (your formal). They take the same endings as 'ein'. So for masculine nominative: mein Bruder, for feminine nominative: meine Schwester, for neuter nominative: mein Kind. Remember to add the correct endings based on gender, case, and number.",
    "difficulty": 2,
    "orderIndex": 4,
    "explanation": [
      {
        "type": "text",
        "content": "Possessive pronouns show ownership. They take endings like 'ein/kein' — changing based on gender, case, and number."
      },
      {
        "type": "table",
        "title": "Possessive Pronouns",
        "headers": [
          "Pronoun",
          "Possessive",
          "Example"
        ],
        "rows": [
          [
            "ich",
            "mein"
          ]
        ]
      }
    ],
    "examples": [
      {
        "german": "Das ist mein Bruder.",
        "english": "That is my brother.",
        "highlightedWords": [
          "mein"
        ]
      },
      {
        "german": "Wo ist deine Tasche?",
        "english": "Where is your bag?",
        "highlightedWords": [
          "deine"
        ]
      },
      {
        "german": "Ich mag seinen Hund.",
        "english": "I like his dog.",
        "highlightedWords": [
          "seinen"
        ]
      },
      {
        "german": "Unsere Lehrerin ist nett.",
        "english": "Our teacher is nice.",
        "highlightedWords": [
          "Unsere"
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Das ist mein Tasche.",
        "correct": "Das ist meine Tasche.",
        "explanation": "'Tasche' is feminine → meine (not mein)."
      },
      {
        "wrong": "Ich sehe sein Katze.",
        "correct": "Ich sehe seine Katze.",
        "explanation": "'Katze' is feminine → seine (acc. fem. = -e)."
      }
    ],
    "tips": [
      "Possessives decline like 'ein': mein, meine, meinen, meinem, meiner, etc.",
      "'euer' drops the second 'e' when adding endings: euer → eure (not euere)",
      "sein = his/its, ihr = her/their — context clarifies"
    ],
    "exercises": [
      {
        "id": "a2_poss_ex1",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Das ist ___ Hund. (my, masc. nom.)",
        "options": undefined,
        "correctAnswer": "mein",
        "explanation": "Masculine nominative: mein."
      },
      {
        "id": "a2_poss_ex2",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Wo ist ___ Tasche? (your, fem. nom.)",
        "options": [
          "dein",
          "deine",
          "deinen"
        ],
        "correctAnswer": "deine",
        "explanation": "Feminine nominative: deine."
      },
      {
        "id": "a2_poss_ex3",
        "type": ExerciseType.CORRECT_MISTAKE,
        "question": "Ich mag sein Schwester.",
        "options": undefined,
        "correctAnswer": "Ich mag seine Schwester.",
        "explanation": "Feminine accusative: seine (not sein)."
      },
      {
        "id": "a2_poss_ex4",
        "type": ExerciseType.TYPE_ANSWER,
        "question": "What is 'our' in German?",
        "options": undefined,
        "correctAnswer": "unser",
        "explanation": "wir → unser"
      }
    ]
  },
  {
    "id": "a2_separable_verbs",
    "level": CefrLevel.A2,
    "category": GrammarCategory.VERBS,
    "title": "Separable Verbs",
    "titleDe": "Trennbare Verben",
    "shortSummary": "Learn verbs like 'aufstehen', 'anfangen', 'mitkommen' that split apart in sentences.",
    "audioNarrationText": "Separable verbs in German have a prefix that detaches and moves to the end of the sentence. For example, 'aufstehen' means 'to get up'. In a sentence, it becomes 'Ich stehe um 7 Uhr auf' — the 'auf' goes to the end. In the Perfekt, the 'ge-' goes between the prefix and the stem: 'aufgestanden'. When used with a modal verb, the separable verb stays together in infinitive form at the end: 'Ich muss aufstehen'.",
    "difficulty": 2,
    "orderIndex": 5,
    "explanation": [
      {
        "type": "text",
        "content": "Many German verbs have a separable prefix. In the present tense, the prefix separates from the verb and moves to the end of the sentence. Common separable prefixes: ab-, an-, auf-, aus-, ein-, mit-, vor-, zu-, zurück-."
      },
      {
        "type": "interactive",
        "sentence": "Ich stehe um 7 Uhr auf.",
        "words": [
          {
            "text": "Ich",
            "explanation": "Subject",
            "isHighlighted": false
          },
          {
            "text": "stehe",
            "explanation": "Verb stem stays in position 2",
            "isHighlighted": true
          },
          {
            "text": "um 7 Uhr",
            "explanation": "Time expression",
            "isHighlighted": false
          },
          {
            "text": "auf.",
            "explanation": "Prefix goes to the end!",
            "isHighlighted": true
          }
        ],
        "translation": "I get up at 7 o'clock."
      }
    ],
    "examples": [
      {
        "german": "Der Zug kommt um 8 Uhr an.",
        "english": "The train arrives at 8.",
        "highlightedWords": [
          "kommt",
          "an"
        ]
      },
      {
        "german": "Ich rufe dich morgen an.",
        "english": "I'll call you tomorrow.",
        "highlightedWords": [
          "rufe",
          "an"
        ]
      },
      {
        "german": "Machst du das Fenster auf?",
        "english": "Are you opening the window?",
        "highlightedWords": [
          "Machst",
          "auf"
        ]
      },
      {
        "german": "Ich habe gestern eingekauft.",
        "english": "I shopped yesterday.",
        "highlightedWords": [
          "eingekauft"
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Ich aufstehe um 7 Uhr.",
        "correct": "Ich stehe um 7 Uhr auf.",
        "explanation": "The prefix separates and goes to the END."
      },
      {
        "wrong": "Ich habe angefangt.",
        "correct": "Ich habe angefangen.",
        "explanation": "'anfangen' is irregular: angefangen (not angefangt)."
      }
    ],
    "tips": [
      "In present tense: prefix goes to the end of the main clause",
      "In Perfekt: prefix + ge + stem + t/en → aufgemacht, angekommen",
      "With modal verbs, the verb stays together: Ich muss aufstehen.",
      "Stressed prefix = separable. Unstressed = inseparable (be-, er-, ver-, ent-, zer-)."
    ],
    "exercises": [
      {
        "id": "a2_sep_ex1",
        "type": ExerciseType.SENTENCE_BUILDING,
        "question": "Build: I / get up / at 6 o'clock",
        "options": undefined,
        "correctAnswer": "Ich stehe um 6 Uhr auf.",
        "explanation": "Prefix goes to the end.",
        "dragItems": [
          "Ich",
          "stehe",
          "um 6 Uhr",
          "auf."
        ]
      },
      {
        "id": "a2_sep_ex2",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Der Zug ___ um 9 Uhr ___. (ankommen)",
        "options": undefined,
        "correctAnswer": "kommt...an",
        "explanation": "ankommen → kommt ... an"
      },
      {
        "id": "a2_sep_ex3",
        "type": ExerciseType.CORRECT_MISTAKE,
        "question": "Ich aufmache die Tür.",
        "options": undefined,
        "correctAnswer": "Ich mache die Tür auf.",
        "explanation": "Prefix separates: mache ... auf."
      },
      {
        "id": "a2_sep_ex4",
        "type": ExerciseType.TYPE_ANSWER,
        "question": "What is the past participle of 'aufmachen'?",
        "options": undefined,
        "correctAnswer": "aufgemacht",
        "explanation": "Prefix + ge + stem + t: aufgemacht."
      }
    ]
  },
  {
    "id": "a2_imperative",
    "level": CefrLevel.A2,
    "category": GrammarCategory.VERBS,
    "title": "Imperative (Commands)",
    "titleDe": "Imperativ",
    "shortSummary": "Learn to give commands and instructions in German.",
    "audioNarrationText": "The imperative is used for commands. For the informal 'du' form, remove the '-st' ending: 'du machst' becomes 'Mach!'. For the 'ihr' form, it's the same as the present tense: 'Macht!'. For the formal 'Sie' form, use the infinitive plus 'Sie': 'Machen Sie!'. Remember that some verbs with vowel change keep it in the du-form: 'lesen' → 'Lies!'.",
    "difficulty": 2,
    "orderIndex": 6,
    "explanation": [
      {
        "type": "text",
        "content": "The imperative is used for commands, requests, and instructions. German has three imperative forms: du (informal singular), ihr (informal plural), and Sie (formal)."
      },
      {
        "type": "table",
        "title": "Imperative Forms: machen (to do/make)",
        "headers": [
          "Form",
          "Imperative",
          "Example"
        ],
        "rows": []
      }
    ],
    "examples": [
      {
        "german": "Komm her!",
        "english": "Come here! (informal)",
        "highlightedWords": [
          "Komm"
        ]
      },
      {
        "german": "Sprechen Sie bitte langsamer.",
        "english": "Please speak more slowly. (formal)",
        "highlightedWords": [
          "Sprechen Sie"
        ]
      },
      {
        "german": "Esst euer Gemüse!",
        "english": "Eat your vegetables! (plural)",
        "highlightedWords": [
          "Esst"
        ]
      },
      {
        "german": "Sei ruhig!",
        "english": "Be quiet!",
        "highlightedWords": [
          "Sei"
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Gehst nach Hause!",
        "correct": "Geh nach Hause!",
        "explanation": "du-imperative drops the -st ending."
      },
      {
        "wrong": "Sprich Sie bitte lauter.",
        "correct": "Sprechen Sie bitte lauter.",
        "explanation": "Formal imperative keeps the infinitive form + Sie."
      }
    ],
    "tips": [
      "du-form: Drop -st ending (and often the -e): du gehst → Geh!",
      "ihr-form: Same as present tense ihr: ihr geht → Geht!",
      "Sie-form: Infinitive + Sie: gehen → Gehen Sie!",
      "Irregular: sein → Sei!/Seid!/Seien Sie!"
    ],
    "exercises": [
      {
        "id": "a2_imp_ex1",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "___ die Tür zu! (machen, du-form)",
        "options": undefined,
        "correctAnswer": "Mach",
        "explanation": "du-imperative: Mach!"
      },
      {
        "id": "a2_imp_ex2",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "___ bitte langsamer! (sprechen, Sie)",
        "options": [
          "Sprich",
          "Sprecht",
          "Sprechen Sie"
        ],
        "correctAnswer": "Sprechen Sie",
        "explanation": "Formal imperative: Sprechen Sie"
      },
      {
        "id": "a2_imp_ex3",
        "type": ExerciseType.TYPE_ANSWER,
        "question": "Imperative of 'sein' for 'du':",
        "options": undefined,
        "correctAnswer": "Sei",
        "explanation": "sein → Sei! (irregular)"
      }
    ]
  },
  {
    "id": "b1_genitive_case",
    "level": CefrLevel.B1,
    "category": GrammarCategory.CASES,
    "title": "Genitive Case",
    "titleDe": "Genitiv",
    "shortSummary": "The genitive shows possession — equivalent to 'of' or 's in English.",
    "audioNarrationText": "The genitive case shows possession. The articles are: 'des' for masculine and neuter, 'der' for feminine and plural. Masculine and neuter nouns also add '-s' or '-es' to the noun itself. For example, 'das Auto des Mannes' means 'the man's car'. Some prepositions require genitive: trotz, wegen, während, and statt.",
    "difficulty": 3,
    "orderIndex": 0,
    "explanation": [
      {
        "type": "text",
        "content": "The genitive case expresses possession or association. It answers 'Wessen?' (Whose?). Masculine and neuter nouns add -(e)s in the genitive."
      },
      {
        "type": "table",
        "title": "Genitive Articles",
        "headers": [
          "Gender",
          "Definite",
          "Indefinite",
          "Example"
        ],
        "rows": []
      }
    ],
    "examples": [
      {
        "german": "Das Auto des Mannes ist rot.",
        "english": "The man's car is red.",
        "highlightedWords": [
          "des Mannes"
        ]
      },
      {
        "german": "Die Farbe der Blume ist gelb.",
        "english": "The flower's color is yellow.",
        "highlightedWords": [
          "der Blume"
        ]
      },
      {
        "german": "Trotz des Regens gehen wir spazieren.",
        "english": "Despite the rain, we go for a walk.",
        "highlightedWords": [
          "Trotz des Regens"
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Das Auto von dem Mann ist rot.",
        "correct": "Das Auto des Mannes ist rot.",
        "explanation": "In formal/written German, use genitive instead of 'von + dative'."
      }
    ],
    "tips": [
      "Masculine/neuter nouns add -(e)s: des Mannes, des Buches",
      "Genitive prepositions: trotz, wegen, während, statt/anstatt",
      "In spoken German, 'von + dative' often replaces genitive"
    ],
    "exercises": [
      {
        "id": "b1_gen_ex1",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Das Haus ___ Lehrers ist groß. (the, masc.)",
        "options": undefined,
        "correctAnswer": "des",
        "explanation": "Genitive masculine: des + -(e)s on noun."
      },
      {
        "id": "b1_gen_ex2",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Die Tasche ___ Frau ist rot.",
        "options": [
          "die",
          "der",
          "des"
        ],
        "correctAnswer": "der",
        "explanation": "Genitive feminine: der."
      },
      {
        "id": "b1_gen_ex3",
        "type": ExerciseType.CORRECT_MISTAKE,
        "question": "Wegen der Regen bleibe ich zu Hause.",
        "options": undefined,
        "correctAnswer": "Wegen des Regens bleibe ich zu Hause.",
        "explanation": "'wegen' takes genitive: der Regen → des Regens."
      },
      {
        "id": "b1_gen_ex4",
        "type": ExerciseType.TYPE_ANSWER,
        "question": "What ending do masculine nouns get in genitive?",
        "options": undefined,
        "correctAnswer": "-(e)s",
        "explanation": "Masculine/neuter nouns add -(e)s in genitive."
      }
    ]
  },
  {
    "id": "b1_relative_clauses",
    "level": CefrLevel.B1,
    "category": GrammarCategory.RELATIVE_CLAUSES,
    "title": "Relative Clauses",
    "titleDe": "Relativsätze",
    "shortSummary": "Connect sentences using 'der/die/das' as relative pronouns.",
    "audioNarrationText": "Relative clauses add information about a noun. The relative pronoun must match the gender and number of the noun, but its case depends on its role in the clause. The verb goes to the end. For example, 'Der Mann, der dort steht, ist mein Lehrer' — 'der' is masculine nominative because it's the subject of the relative clause. Always separate relative clauses with commas.",
    "difficulty": 3,
    "orderIndex": 1,
    "explanation": [
      {
        "type": "text",
        "content": "Relative clauses give additional information about a noun. The relative pronoun matches the gender/number of the noun it refers to, but its case depends on its function within the relative clause. The verb goes to the END."
      },
      {
        "type": "table",
        "title": "Relative Pronouns",
        "headers": [
          "",
          "Masculine",
          "Feminine",
          "Neuter",
          "Plural"
        ],
        "rows": []
      },
      {
        "type": "interactive",
        "sentence": "Der Mann, der dort steht, ist mein Lehrer.",
        "words": [
          {
            "text": "Der Mann,",
            "explanation": "The noun being described",
            "isHighlighted": false
          },
          {
            "text": "der",
            "explanation": "Relative pronoun (masc. nom. - subject of clause)",
            "isHighlighted": true
          },
          {
            "text": "dort",
            "explanation": "there",
            "isHighlighted": false
          },
          {
            "text": "steht,",
            "explanation": "Verb goes to END of relative clause",
            "isHighlighted": true
          },
          {
            "text": "ist mein Lehrer.",
            "explanation": "Main clause continues",
            "isHighlighted": false
          }
        ],
        "translation": "The man who stands there is my teacher."
      }
    ],
    "examples": [
      {
        "german": "Die Frau, die ich kenne, wohnt hier.",
        "english": "The woman whom I know lives here.",
        "highlightedWords": [
          "die"
        ]
      },
      {
        "german": "Das Buch, das auf dem Tisch liegt, gehört mir.",
        "english": "The book that's on the table is mine.",
        "highlightedWords": [
          "das"
        ]
      },
      {
        "german": "Der Lehrer, dem ich geholfen habe, ist nett.",
        "english": "The teacher whom I helped is nice.",
        "highlightedWords": [
          "dem"
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Der Mann, der ich sehe, ist groß.",
        "correct": "Der Mann, den ich sehe, ist groß.",
        "explanation": "'sehen' takes accusative → den (not der)."
      },
      {
        "wrong": "Die Frau, die dort steht ist nett.",
        "correct": "Die Frau, die dort steht, ist nett.",
        "explanation": "Always put a comma after the relative clause!"
      }
    ],
    "tips": [
      "Step 1: Identify the gender/number of the noun → gives you the pronoun's form",
      "Step 2: Determine the pronoun's role in the relative clause → gives you the case",
      "The verb ALWAYS goes to the end of the relative clause",
      "Relative clauses are always separated by commas"
    ],
    "exercises": [
      {
        "id": "b1_rc_ex1",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Die Frau, ___ dort steht, ist meine Mutter.",
        "options": [
          "der",
          "die",
          "das"
        ],
        "correctAnswer": "die",
        "explanation": "Feminine nominative → die."
      },
      {
        "id": "b1_rc_ex2",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Der Mann, ___ ich gesehen habe, war groß.",
        "options": undefined,
        "correctAnswer": "den",
        "explanation": "Masculine accusative (ich habe ihn gesehen) → den."
      },
      {
        "id": "b1_rc_ex3",
        "type": ExerciseType.CORRECT_MISTAKE,
        "question": "Das Kind, der im Garten spielt, lacht.",
        "options": undefined,
        "correctAnswer": "Das Kind, das im Garten spielt, lacht.",
        "explanation": "'Kind' is neuter → das, not der."
      },
      {
        "id": "b1_rc_ex4",
        "type": ExerciseType.TYPE_ANSWER,
        "question": "What is the dative relative pronoun for feminine?",
        "options": undefined,
        "correctAnswer": "der",
        "explanation": "Feminine dative: der."
      }
    ]
  },
  {
    "id": "b1_nebensaetze",
    "level": CefrLevel.B1,
    "category": GrammarCategory.SENTENCE_STRUCTURE,
    "title": "Subordinate Clauses (weil, dass, wenn, ob)",
    "titleDe": "Nebensätze",
    "shortSummary": "Learn how subordinate conjunctions send the verb to the end.",
    "audioNarrationText": "Subordinate clauses are introduced by conjunctions like 'weil' (because), 'dass' (that), 'wenn' (when/if), and 'ob' (whether). The most important rule is that the conjugated verb moves to the very end of the subordinate clause. For example, 'Ich bleibe zu Hause, weil ich müde bin.' If the subordinate clause comes first, the main clause starts with the verb: 'Weil ich müde bin, bleibe ich zu Hause.'",
    "difficulty": 3,
    "orderIndex": 2,
    "explanation": [
      {
        "type": "text",
        "content": "Subordinate clauses begin with a conjunction like weil (because), dass (that), wenn (when/if), ob (whether). The KEY rule: in subordinate clauses, the conjugated verb moves to the VERY END."
      },
      {
        "type": "table",
        "title": "Common Subordinate Conjunctions",
        "headers": [
          "Conjunction",
          "Meaning",
          "Example"
        ],
        "rows": []
      },
      {
        "type": "wordOrder",
        "title": "Main clause + Subordinate clause",
        "positions": [
          {
            "position": "Main clause",
            "word": "Ich bleibe zu Hause,",
            "description": "Normal word order"
          },
          {
            "position": "Conjunction",
            "word": "weil",
            "description": "Introduces subordinate clause"
          },
          {
            "position": "Middle",
            "word": "ich",
            "description": "Subject and objects"
          },
          {
            "position": "Verb (END)",
            "word": "müde bin.",
            "description": "Verb goes to the end!"
          }
        ]
      }
    ],
    "examples": [
      {
        "german": "Ich lerne Deutsch, weil ich in Berlin wohne.",
        "english": "I learn German because I live in Berlin.",
        "highlightedWords": [
          "weil",
          "wohne"
        ]
      },
      {
        "german": "Er sagt, dass er morgen kommt.",
        "english": "He says that he's coming tomorrow.",
        "highlightedWords": [
          "dass",
          "kommt"
        ]
      },
      {
        "german": "Wenn es regnet, bleibe ich zu Hause.",
        "english": "When it rains, I stay at home.",
        "highlightedWords": [
          "Wenn",
          "regnet"
        ]
      },
      {
        "german": "Ich weiß nicht, ob er das versteht.",
        "english": "I don't know whether he understands that.",
        "highlightedWords": [
          "ob",
          "versteht"
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Ich bleibe zu Hause, weil ich bin müde.",
        "correct": "Ich bleibe zu Hause, weil ich müde bin.",
        "explanation": "In subordinate clauses, the verb goes to the END."
      },
      {
        "wrong": "Weil ich müde bin, ich bleibe zu Hause.",
        "correct": "Weil ich müde bin, bleibe ich zu Hause.",
        "explanation": "When sub. clause comes first, the main clause starts with the verb (position 2 rule)."
      }
    ],
    "tips": [
      "Verb to the END in subordinate clauses!",
      "When the subordinate clause comes first, the main clause verb comes right after the comma",
      "With Perfekt in subordinate clauses: auxiliary goes to the very end after the participle: ...weil ich Deutsch gelernt habe."
    ],
    "exercises": [
      {
        "id": "b1_ns_ex1",
        "type": ExerciseType.CORRECT_MISTAKE,
        "question": "Ich lerne Deutsch, weil ich will in Berlin arbeiten.",
        "options": undefined,
        "correctAnswer": "Ich lerne Deutsch, weil ich in Berlin arbeiten will.",
        "explanation": "In subordinate clauses, the verb goes to the end."
      },
      {
        "id": "b1_ns_ex2",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Er sagt, ___ er morgen kommt.",
        "options": undefined,
        "correctAnswer": "dass",
        "explanation": "'dass' = that"
      },
      {
        "id": "b1_ns_ex3",
        "type": ExerciseType.SENTENCE_BUILDING,
        "question": "Build: Because I am tired, I stay at home.",
        "options": undefined,
        "correctAnswer": "Weil ich müde bin, bleibe ich zu Hause.",
        "explanation": "Verb at end of sub. clause, then verb-first in main clause.",
        "dragItems": [
          "Weil",
          "ich",
          "müde",
          "bin,",
          "bleibe",
          "ich",
          "zu Hause."
        ]
      },
      {
        "id": "b1_ns_ex4",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Ich weiß nicht, ___ er morgen kommt.",
        "options": [
          "weil",
          "ob",
          "denn"
        ],
        "correctAnswer": "ob",
        "explanation": "'ob' = whether/if (for indirect yes/no questions)"
      }
    ]
  },
  {
    "id": "b1_adjective_endings",
    "level": CefrLevel.B1,
    "category": GrammarCategory.ADJECTIVE_ENDINGS,
    "title": "Adjective Declension",
    "titleDe": "Adjektivdeklination",
    "shortSummary": "Master the three types of adjective endings: after der, ein, and no article.",
    "audioNarrationText": "Adjective endings in German depend on three things: the gender of the noun, the case, and whether there's a definite article, indefinite article, or no article before the adjective. After definite articles like 'der, die, das', the adjective usually takes '-e' in nominative and '-en' everywhere else. After indefinite articles like 'ein', the adjective takes '-er' for masculine nominative and '-es' for neuter nominative, because the article doesn't show the gender clearly.",
    "difficulty": 4,
    "orderIndex": 3,
    "explanation": [
      {
        "type": "text",
        "content": "When an adjective comes before a noun, it needs an ending. The ending depends on three things: the gender, the case, and what comes before the adjective (definite article, indefinite article, or nothing)."
      },
      {
        "type": "table",
        "title": "Adjective Endings after Definite Articles (der/die/das)",
        "headers": [
          "Case",
          "Masculine",
          "Feminine",
          "Neuter",
          "Plural"
        ],
        "rows": []
      },
      {
        "type": "table",
        "title": "Adjective Endings after Indefinite Articles (ein/eine/kein)",
        "headers": [
          "Case",
          "Masculine",
          "Feminine",
          "Neuter"
        ],
        "rows": []
      },
      {
        "type": "expandableNote",
        "title": "The simple rule",
        "content": "If the article already shows the gender clearly (der, die, das, den, dem), the adjective just adds -e or -en. If the article does NOT show the gender (ein for masc/neuter), the adjective takes over and shows it: -er (masc), -es (neuter)."
      }
    ],
    "examples": [
      {
        "german": "Der kleine Hund bellt.",
        "english": "The small dog barks.",
        "highlightedWords": [
          "kleine"
        ]
      },
      {
        "german": "Ich sehe den großen Mann.",
        "english": "I see the tall man.",
        "highlightedWords": [
          "großen"
        ]
      },
      {
        "german": "Ein kalter Wind weht.",
        "english": "A cold wind blows.",
        "highlightedWords": [
          "kalter"
        ]
      },
      {
        "german": "Sie hat eine neue Tasche.",
        "english": "She has a new bag.",
        "highlightedWords": [
          "neue"
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Der kleine Mann trinkt ein kalt Bier.",
        "correct": "Der kleine Mann trinkt ein kaltes Bier.",
        "explanation": "After 'ein' (neuter), adjective needs -es to show gender."
      },
      {
        "wrong": "Ich sehe die groß Frau.",
        "correct": "Ich sehe die große Frau.",
        "explanation": "After definite article, adjective still needs -e ending."
      }
    ],
    "tips": [
      "After definite articles: mostly -e (nom.) and -en (everything else)",
      "After indefinite articles: -er (masc. nom.), -es (neut. nom./acc.), rest is -e or -en",
      "In dative and genitive: ALWAYS -en, regardless of article type"
    ],
    "exercises": [
      {
        "id": "b1_adj_ex1",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Der klein___ Hund bellt.",
        "options": undefined,
        "correctAnswer": "e",
        "explanation": "After 'der' (masc. nom.) → -e."
      },
      {
        "id": "b1_adj_ex2",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Ein kalt___ Bier, bitte.",
        "options": [
          "-e",
          "-er",
          "-es",
          "-en"
        ],
        "correctAnswer": "-es",
        "explanation": "ein + neuter noun (Bier) → -es."
      },
      {
        "id": "b1_adj_ex3",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Ich mag die groß___ Stadt.",
        "options": undefined,
        "correctAnswer": "e",
        "explanation": "After 'die' (fem. acc.) → -e."
      },
      {
        "id": "b1_adj_ex4",
        "type": ExerciseType.CORRECT_MISTAKE,
        "question": "Er trinkt einen warm Kaffee.",
        "options": undefined,
        "correctAnswer": "Er trinkt einen warmen Kaffee.",
        "explanation": "After 'einen' (masc. acc.) → -en."
      },
      {
        "id": "b1_adj_ex5",
        "type": ExerciseType.TYPE_ANSWER,
        "question": "What ending: 'mit einem gut___ Freund'?",
        "options": undefined,
        "correctAnswer": "-en",
        "explanation": "Dative → always -en."
      }
    ]
  },
  {
    "id": "b1_prateritum",
    "level": CefrLevel.B1,
    "category": GrammarCategory.TENSES,
    "title": "Simple Past (Präteritum)",
    "titleDe": "Präteritum",
    "shortSummary": "Learn the written past tense, especially for haben, sein, and modal verbs.",
    "audioNarrationText": "The Präteritum, or simple past, is the written narrative past tense. For regular verbs, add '-te' to the stem: 'machen' becomes 'machte'. For irregular verbs, the stem vowel changes: 'gehen' becomes 'ging'. The most important Präteritum forms for everyday use are 'war' (was), 'hatte' (had), and the modal verbs: konnte, musste, wollte, sollte, durfte.",
    "difficulty": 3,
    "orderIndex": 4,
    "explanation": [
      {
        "type": "text",
        "content": "The Präteritum (simple past) is mainly used in written German, storytelling, and news. In spoken German, it's mostly used for haben (hatte), sein (war), and modal verbs. Regular verbs add -te + endings to the stem."
      },
      {
        "type": "table",
        "title": "Präteritum of Common Verbs",
        "headers": [
          "Verb",
          "ich",
          "du",
          "er/sie/es",
          "wir",
          "sie/Sie"
        ],
        "rows": []
      }
    ],
    "examples": [
      {
        "german": "Ich war gestern krank.",
        "english": "I was sick yesterday.",
        "highlightedWords": [
          "war"
        ]
      },
      {
        "german": "Er hatte keine Zeit.",
        "english": "He had no time.",
        "highlightedWords": [
          "hatte"
        ]
      },
      {
        "german": "Wir konnten nicht kommen.",
        "english": "We couldn't come.",
        "highlightedWords": [
          "konnten"
        ]
      },
      {
        "german": "Sie machte die Tür auf.",
        "english": "She opened the door.",
        "highlightedWords": [
          "machte"
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Ich warte auf dich gestern.",
        "correct": "Ich wartete gestern auf dich.",
        "explanation": "Past tense of 'warten' → wartete (add -ete because stem ends in -t)."
      },
      {
        "wrong": "Ich bin krank gestern.",
        "correct": "Ich war gestern krank.",
        "explanation": "For past with 'sein', use Präteritum 'war' (not Perfekt) in most cases."
      }
    ],
    "tips": [
      "Always use Präteritum for: war (was), hatte (had), and modal verbs in past",
      "Regular verbs: stem + -te + endings: machte, lernte, spielte",
      "Irregular verbs: vowel change + no -te: gehen → ging, kommen → kam",
      "ich and er/sie/es forms are identical (no ending)"
    ],
    "exercises": [
      {
        "id": "b1_prat_ex1",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Ich ___ gestern krank. (sein)",
        "options": undefined,
        "correctAnswer": "war",
        "explanation": "sein Präteritum: ich war"
      },
      {
        "id": "b1_prat_ex2",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Er ___ keine Zeit. (haben)",
        "options": [
          "hat",
          "hatte",
          "habte"
        ],
        "correctAnswer": "hatte",
        "explanation": "haben Präteritum: er hatte"
      },
      {
        "id": "b1_prat_ex3",
        "type": ExerciseType.TYPE_ANSWER,
        "question": "Präteritum of 'können' for 'wir':",
        "options": undefined,
        "correctAnswer": "konnten",
        "explanation": "können → konnte, wir konnten"
      },
      {
        "id": "b1_prat_ex4",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Sie ___ die Tür auf. (machen)",
        "options": undefined,
        "correctAnswer": "machte",
        "explanation": "Regular: machen → machte"
      }
    ]
  },
  {
    "id": "b1_reflexive_verbs",
    "level": CefrLevel.B1,
    "category": GrammarCategory.REFLEXIVE_VERBS,
    "title": "Reflexive Verbs",
    "titleDe": "Reflexive Verben",
    "shortSummary": "Learn verbs like 'sich freuen', 'sich waschen' that use reflexive pronouns.",
    "audioNarrationText": "Reflexive verbs use a reflexive pronoun because the action reflects back to the subject. The reflexive pronouns are: mich for ich, dich for du, sich for er/sie/es, uns for wir, euch for ihr, and sich for sie/Sie. For example, 'Ich freue mich' means 'I am happy'. Many common verbs are reflexive in German: sich interessieren für, sich erinnern an, sich freuen auf.",
    "difficulty": 3,
    "orderIndex": 5,
    "explanation": [
      {
        "type": "text",
        "content": "Reflexive verbs use a reflexive pronoun (sich) because the action reflects back on the subject. Some verbs are always reflexive in German but not in English."
      },
      {
        "type": "table",
        "title": "Reflexive Pronouns (Accusative)",
        "headers": [
          "Subject",
          "Reflexive Pronoun",
          "Example"
        ],
        "rows": []
      }
    ],
    "examples": [
      {
        "german": "Ich freue mich auf die Party.",
        "english": "I'm looking forward to the party.",
        "highlightedWords": [
          "mich"
        ]
      },
      {
        "german": "Er interessiert sich für Musik.",
        "english": "He's interested in music.",
        "highlightedWords": [
          "sich"
        ]
      },
      {
        "german": "Wir setzen uns hin.",
        "english": "We sit down.",
        "highlightedWords": [
          "uns"
        ]
      },
      {
        "german": "Beeil dich!",
        "english": "Hurry up!",
        "highlightedWords": [
          "dich"
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Ich freue sich auf den Urlaub.",
        "correct": "Ich freue mich auf den Urlaub.",
        "explanation": "Use 'mich' for 'ich', not 'sich'."
      },
      {
        "wrong": "Er interessiert für Musik.",
        "correct": "Er interessiert sich für Musik.",
        "explanation": "Don't forget the reflexive pronoun!"
      }
    ],
    "tips": [
      "sich is only for er/sie/es and sie/Sie — other persons have their own form",
      "Common reflexive verbs: sich freuen, sich interessieren, sich setzen, sich waschen, sich fühlen, sich erinnern",
      "Some verbs are reflexive in German but not English: sich erinnern (to remember)"
    ],
    "exercises": [
      {
        "id": "b1_ref_ex1",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Ich freue ___ auf den Urlaub.",
        "options": undefined,
        "correctAnswer": "mich",
        "explanation": "ich → mich"
      },
      {
        "id": "b1_ref_ex2",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Er interessiert ___ für Sport.",
        "options": [
          "mich",
          "dich",
          "sich"
        ],
        "correctAnswer": "sich",
        "explanation": "er → sich"
      },
      {
        "id": "b1_ref_ex3",
        "type": ExerciseType.CORRECT_MISTAKE,
        "question": "Wir setzen sich hin.",
        "options": undefined,
        "correctAnswer": "Wir setzen uns hin.",
        "explanation": "wir → uns (not sich)."
      },
      {
        "id": "b1_ref_ex4",
        "type": ExerciseType.TYPE_ANSWER,
        "question": "What is the reflexive pronoun for 'ihr'?",
        "options": undefined,
        "correctAnswer": "euch",
        "explanation": "ihr → euch"
      }
    ]
  },
  {
    "id": "b1_comparisons",
    "level": CefrLevel.B1,
    "category": GrammarCategory.COMPARISONS,
    "title": "Comparative & Superlative",
    "titleDe": "Komparativ und Superlativ",
    "shortSummary": "Learn to compare things: schneller, am schnellsten.",
    "audioNarrationText": "To compare things in German, add '-er' for the comparative and 'am ...-sten' for the superlative. Many common adjectives also get an umlaut: 'alt' becomes 'älter', 'groß' becomes 'größer'. Use 'als' for 'than': 'Berlin ist größer als München'. Three important irregulars are: gut-besser-am besten, viel-mehr-am meisten, and gern-lieber-am liebsten.",
    "difficulty": 3,
    "orderIndex": 6,
    "explanation": [
      {
        "type": "text",
        "content": "To compare things in German, add -er for comparative and -(e)sten for superlative. Many common adjectives also get an umlaut (a→ä, o→ö, u→ü)."
      },
      {
        "type": "table",
        "title": "Comparative & Superlative Forms",
        "headers": [
          "Positive",
          "Comparative",
          "Superlative"
        ],
        "rows": []
      }
    ],
    "examples": [
      {
        "german": "Berlin ist größer als München.",
        "english": "Berlin is bigger than Munich.",
        "highlightedWords": [
          "größer als"
        ]
      },
      {
        "german": "Sie ist die beste Schülerin.",
        "english": "She is the best student.",
        "highlightedWords": [
          "beste"
        ]
      },
      {
        "german": "Ich laufe am schnellsten.",
        "english": "I run the fastest.",
        "highlightedWords": [
          "am schnellsten"
        ]
      },
      {
        "german": "Er singt genauso gut wie sie.",
        "english": "He sings just as well as she does.",
        "highlightedWords": [
          "genauso...wie"
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Berlin ist größer wie München.",
        "correct": "Berlin ist größer als München.",
        "explanation": "Comparative uses 'als' (than), not 'wie'."
      },
      {
        "wrong": "Er ist mehr alt als ich.",
        "correct": "Er ist älter als ich.",
        "explanation": "Don't use 'mehr' + adjective. Use the -er form."
      }
    ],
    "tips": [
      "Comparative: adjective + -er + als (than): schneller als",
      "Superlative: am + adjective + -(e)sten: am schnellsten",
      "Common umlauts: alt→älter, groß→größer, jung→jünger, lang→länger",
      "Irregular: gut→besser→am besten, viel→mehr→am meisten, gern→lieber→am liebsten",
      "Equal comparison: genauso + adjective + wie (as...as)"
    ],
    "exercises": [
      {
        "id": "b1_comp_ex1",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Berlin ist ___ als München. (groß)",
        "options": undefined,
        "correctAnswer": "größer",
        "explanation": "Comparative with umlaut: groß → größer."
      },
      {
        "id": "b1_comp_ex2",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Das ist ___ Film. (the best)",
        "options": [
          "der guter",
          "der beste",
          "der besser"
        ],
        "correctAnswer": "der beste",
        "explanation": "Superlative before noun: der beste Film."
      },
      {
        "id": "b1_comp_ex3",
        "type": ExerciseType.TYPE_ANSWER,
        "question": "Comparative of 'gut':",
        "options": undefined,
        "correctAnswer": "besser",
        "explanation": "gut → besser (irregular)"
      },
      {
        "id": "b1_comp_ex4",
        "type": ExerciseType.CORRECT_MISTAKE,
        "question": "Er ist schneller wie ich.",
        "options": undefined,
        "correctAnswer": "Er ist schneller als ich.",
        "explanation": "Comparative uses 'als', not 'wie'."
      }
    ]
  },
  {
    "id": "b2_konjunktiv_ii",
    "level": CefrLevel.B2,
    "category": GrammarCategory.KONJUNKTIV,
    "title": "Konjunktiv II (Subjunctive)",
    "titleDe": "Konjunktiv II",
    "shortSummary": "Express wishes, hypotheticals, and polite requests with würde + infinitive.",
    "audioNarrationText": "Konjunktiv II is used for hypothetical situations, wishes, and polite requests. The most common way is 'würde' plus infinitive, similar to 'would' in English. But for 'sein', 'haben', and modal verbs, use the direct forms: wäre, hätte, könnte, müsste. For example, 'Wenn ich reich wäre, würde ich reisen' means 'If I were rich, I would travel'. It's also used for polite requests: 'Könnten Sie mir helfen?' means 'Could you help me?'",
    "difficulty": 4,
    "orderIndex": 0,
    "explanation": [
      {
        "type": "text",
        "content": "Konjunktiv II is used for wishes, hypothetical situations, polite requests, and unreal conditions. The most common form uses 'würde' + infinitive (like 'would' + verb). For haben, sein, and modal verbs, use the special Konjunktiv II forms directly."
      },
      {
        "type": "table",
        "title": "Common Konjunktiv II Forms",
        "headers": [
          "Verb",
          "ich",
          "du",
          "er/sie/es",
          "wir"
        ],
        "rows": []
      }
    ],
    "examples": [
      {
        "german": "Wenn ich reich wäre, würde ich reisen.",
        "english": "If I were rich, I would travel.",
        "highlightedWords": [
          "wäre",
          "würde"
        ]
      },
      {
        "german": "Hätte ich mehr Zeit, würde ich Deutsch lernen.",
        "english": "If I had more time, I would learn German.",
        "highlightedWords": [
          "Hätte",
          "würde"
        ]
      },
      {
        "german": "Könnten Sie mir helfen?",
        "english": "Could you help me?",
        "highlightedWords": [
          "Könnten"
        ]
      },
      {
        "german": "Ich wünschte, ich wäre in Deutschland.",
        "english": "I wish I were in Germany.",
        "highlightedWords": [
          "wünschte",
          "wäre"
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Wenn ich reich bin, reise ich.",
        "correct": "Wenn ich reich wäre, würde ich reisen.",
        "explanation": "Hypothetical situations need Konjunktiv II, not present tense."
      },
      {
        "wrong": "Ich würde sein glücklich.",
        "correct": "Ich wäre glücklich.",
        "explanation": "Use 'wäre' directly for sein, not 'würde sein'."
      }
    ],
    "tips": [
      "Use 'würde + infinitive' for most verbs as a safe default",
      "Use the direct forms for sein (wäre), haben (hätte), and modal verbs",
      "'Wenn' clause: verb at end. Main clause: verb in position 2.",
      "For polite requests, Konjunktiv II is very common: Könnte ich...? Hätten Sie...?"
    ],
    "exercises": [
      {
        "id": "b2_kii_ex1",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Wenn ich Zeit ___, würde ich kommen. (haben)",
        "options": undefined,
        "correctAnswer": "hätte",
        "explanation": "Konjunktiv II of haben: hätte."
      },
      {
        "id": "b2_kii_ex2",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Ich ___ gern in Berlin wohnen.",
        "options": [
          "würde",
          "werde",
          "will"
        ],
        "correctAnswer": "würde",
        "explanation": "Hypothetical wish: würde + infinitive."
      },
      {
        "id": "b2_kii_ex3",
        "type": ExerciseType.CORRECT_MISTAKE,
        "question": "Wenn ich reich bin, kaufe ich ein Haus.",
        "options": undefined,
        "correctAnswer": "Wenn ich reich wäre, würde ich ein Haus kaufen.",
        "explanation": "Hypothetical → Konjunktiv II: wäre, würde kaufen."
      },
      {
        "id": "b2_kii_ex4",
        "type": ExerciseType.TYPE_ANSWER,
        "question": "Konjunktiv II of 'können' for 'Sie' (formal):",
        "options": undefined,
        "correctAnswer": "könnten",
        "explanation": "können → könnten"
      },
      {
        "id": "b2_kii_ex5",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Es ___ schön, wenn du kommen könntest.",
        "options": undefined,
        "correctAnswer": "wäre",
        "explanation": "Konjunktiv II of sein: wäre."
      }
    ]
  },
  {
    "id": "b2_passive_voice",
    "level": CefrLevel.B2,
    "category": GrammarCategory.PASSIVE_VOICE,
    "title": "Passive Voice (Passiv)",
    "titleDe": "Passiv",
    "shortSummary": "Learn to form passive sentences with werden + past participle.",
    "audioNarrationText": "The passive voice in German is formed with 'werden' plus the past participle. For example, 'Das Haus wird gebaut' means 'The house is being built'. To add who did the action, use 'von' plus dative: 'Das Buch wird von dem Lehrer gelesen'. In the Perfekt, the passive uses 'ist' plus past participle plus 'worden'. Note: it's 'worden', not 'geworden', in the passive.",
    "difficulty": 4,
    "orderIndex": 1,
    "explanation": [
      {
        "type": "text",
        "content": "The passive voice shifts focus from who does the action to what is being done. It's formed with werden + past participle. The agent (doer) can be added with 'von + dative'."
      },
      {
        "type": "table",
        "title": "Active → Passive Transformation",
        "headers": [
          "Tense",
          "Active",
          "Passive"
        ],
        "rows": []
      },
      {
        "type": "colorCoded",
        "sentence": "Das Buch wird von dem Lehrer gelesen.",
        "parts": [
          {
            "text": "Das Buch",
            "color": "#2196F3",
            "label": "subject (was acted on)"
          },
          {
            "text": "wird",
            "color": "#E91E63",
            "label": "werden (passive aux.)"
          },
          {
            "text": "von dem Lehrer",
            "color": "#4CAF50",
            "label": "agent (by whom)"
          },
          {
            "text": "gelesen.",
            "color": "#FF9800",
            "label": "past participle"
          }
        ],
        "translation": "The book is being read by the teacher."
      }
    ],
    "examples": [
      {
        "german": "Die Tür wird geöffnet.",
        "english": "The door is being opened.",
        "highlightedWords": [
          "wird",
          "geöffnet"
        ]
      },
      {
        "german": "Der Brief wurde geschrieben.",
        "english": "The letter was written.",
        "highlightedWords": [
          "wurde",
          "geschrieben"
        ]
      },
      {
        "german": "Das Essen ist gekocht worden.",
        "english": "The food has been cooked.",
        "highlightedWords": [
          "ist",
          "worden"
        ]
      },
      {
        "german": "Der Kuchen wird von meiner Mutter gebacken.",
        "english": "The cake is baked by my mother.",
        "highlightedWords": [
          "von meiner Mutter"
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Das Haus ist gebaut geworden.",
        "correct": "Das Haus ist gebaut worden.",
        "explanation": "In passive Perfekt, use 'worden' (not 'geworden')."
      },
      {
        "wrong": "Das Buch wird gelesen bei dem Lehrer.",
        "correct": "Das Buch wird von dem Lehrer gelesen.",
        "explanation": "Use 'von' (not 'bei') for the agent in passive."
      }
    ],
    "tips": [
      "Passive = werden + past participle",
      "Agent (doer) = von + dative",
      "Perfekt passive: ist + past participle + worden",
      "'worden' (not 'geworden') in passive Perfekt"
    ],
    "exercises": [
      {
        "id": "b2_pass_ex1",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Die Tür ___ geöffnet. (werden, present)",
        "options": undefined,
        "correctAnswer": "wird",
        "explanation": "Present passive: wird + past participle."
      },
      {
        "id": "b2_pass_ex2",
        "type": ExerciseType.CORRECT_MISTAKE,
        "question": "Das Haus ist gebaut geworden.",
        "options": undefined,
        "correctAnswer": "Das Haus ist gebaut worden.",
        "explanation": "Passive Perfekt uses 'worden', not 'geworden'."
      },
      {
        "id": "b2_pass_ex3",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Der Brief ___ geschrieben. (past)",
        "options": [
          "wird",
          "wurde",
          "worden"
        ],
        "correctAnswer": "wurde",
        "explanation": "Präteritum passive: wurde + past participle."
      },
      {
        "id": "b2_pass_ex4",
        "type": ExerciseType.TYPE_ANSWER,
        "question": "Convert to passive: 'Man öffnet die Tür.'",
        "options": undefined,
        "correctAnswer": "Die Tür wird geöffnet.",
        "explanation": "Subject becomes the object acted upon + werden + past participle."
      }
    ]
  },
  {
    "id": "b2_plusquamperfekt",
    "level": CefrLevel.B2,
    "category": GrammarCategory.TENSES,
    "title": "Past Perfect (Plusquamperfekt)",
    "titleDe": "Plusquamperfekt",
    "shortSummary": "Express what had happened before another past event.",
    "audioNarrationText": "The Plusquamperfekt, or past perfect, describes what had happened before another past event. It uses 'hatte' or 'war' (the Präteritum of haben or sein) plus the past participle. For example, 'Nachdem ich gegessen hatte, ging ich spazieren' means 'After I had eaten, I went for a walk'. It's commonly used with 'nachdem', 'bevor', and 'als'.",
    "difficulty": 4,
    "orderIndex": 2,
    "explanation": [
      {
        "type": "text",
        "content": "The Plusquamperfekt describes an action that happened BEFORE another past action. It's formed with hatte/war (Präteritum of haben/sein) + past participle."
      },
      {
        "type": "table",
        "title": "Plusquamperfekt Formation",
        "headers": [
          "Auxiliary",
          "Example",
          "English"
        ],
        "rows": []
      }
    ],
    "examples": [
      {
        "german": "Nachdem ich gegessen hatte, ging ich spazieren.",
        "english": "After I had eaten, I went for a walk.",
        "highlightedWords": [
          "gegessen hatte"
        ]
      },
      {
        "german": "Er war schon gegangen, als ich ankam.",
        "english": "He had already left when I arrived.",
        "highlightedWords": [
          "war",
          "gegangen"
        ]
      },
      {
        "german": "Wir hatten das Buch gelesen, bevor der Film anfing.",
        "english": "We had read the book before the movie started.",
        "highlightedWords": [
          "hatten",
          "gelesen"
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Nachdem ich gegessen habe, gehe ich spazieren.",
        "correct": "Nachdem ich gegessen hatte, ging ich spazieren.",
        "explanation": "'Nachdem' with past events requires Plusquamperfekt in the nachdem-clause."
      }
    ],
    "tips": [
      "hatte/war + past participle (same auxiliaries as Perfekt, but in Präteritum)",
      "Often used with 'nachdem' (after), 'bevor' (before), 'als' (when)",
      "'nachdem' + Plusquamperfekt → main clause in Präteritum/Perfekt"
    ],
    "exercises": [
      {
        "id": "b2_plqp_ex1",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Nachdem ich das Buch gelesen ___, sah ich den Film.",
        "options": undefined,
        "correctAnswer": "hatte",
        "explanation": "Plusquamperfekt: hatte + gelesen."
      },
      {
        "id": "b2_plqp_ex2",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Er ___ schon gegangen, als ich ankam.",
        "options": [
          "ist",
          "hat",
          "war"
        ],
        "correctAnswer": "war",
        "explanation": "Plusquamperfekt with movement verb: war + gegangen."
      },
      {
        "id": "b2_plqp_ex3",
        "type": ExerciseType.CORRECT_MISTAKE,
        "question": "Nachdem ich gegessen habe, bin ich spazieren gegangen.",
        "options": undefined,
        "correctAnswer": "Nachdem ich gegessen hatte, ging ich spazieren.",
        "explanation": "'Nachdem' + past event → Plusquamperfekt."
      }
    ]
  },
  {
    "id": "b2_futur",
    "level": CefrLevel.B2,
    "category": GrammarCategory.TENSES,
    "title": "Future Tense (Futur I & II)",
    "titleDe": "Futur I und Futur II",
    "shortSummary": "Express future plans with werden + infinitive, and completed future with Futur II.",
    "audioNarrationText": "Futur I is formed with 'werden' plus the infinitive. For example, 'Ich werde morgen kommen' means 'I will come tomorrow'. It's also used for assumptions: 'Er wird wohl krank sein' means 'He's probably sick'. Futur II uses 'werden' plus past participle plus 'haben' or 'sein': 'Ich werde das Buch gelesen haben' means 'I will have read the book'. Note that in everyday German, the present tense with a time word is often used instead of Futur I.",
    "difficulty": 4,
    "orderIndex": 3,
    "explanation": [
      {
        "type": "text",
        "content": "Futur I uses 'werden' + infinitive for future events, predictions, and assumptions. Futur II uses 'werden' + past participle + haben/sein for something that will have been completed."
      },
      {
        "type": "table",
        "title": "Futur I and Futur II",
        "headers": [
          "Tense",
          "Formation",
          "Example"
        ],
        "rows": []
      }
    ],
    "examples": [
      {
        "german": "Ich werde nächstes Jahr nach Deutschland reisen.",
        "english": "I will travel to Germany next year.",
        "highlightedWords": [
          "werde",
          "reisen"
        ]
      },
      {
        "german": "Er wird wohl zu Hause sein.",
        "english": "He's probably at home.",
        "highlightedWords": [
          "wird wohl"
        ]
      },
      {
        "german": "Bis morgen werde ich das Buch gelesen haben.",
        "english": "By tomorrow I will have read the book.",
        "highlightedWords": [
          "werde",
          "gelesen haben"
        ]
      },
      {
        "german": "Sie werden das Problem gelöst haben.",
        "english": "They will have solved the problem.",
        "highlightedWords": [
          "werden",
          "gelöst haben"
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Ich werde morgen gehen werde.",
        "correct": "Ich werde morgen gehen.",
        "explanation": "Only one 'werden' — it's conjugated in position 2."
      },
      {
        "wrong": "Ich werde es gemacht.",
        "correct": "Ich werde es machen. / Ich werde es gemacht haben.",
        "explanation": "Futur I needs infinitive, Futur II needs PP + haben/sein."
      }
    ],
    "tips": [
      "German often uses present tense + time word for future: 'Ich komme morgen.'",
      "Futur I is often used for assumptions: 'Er wird wohl schlafen.' (He's probably sleeping.)",
      "Futur II = will have done: werden + PP + haben/sein"
    ],
    "exercises": [
      {
        "id": "b2_fut_ex1",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Ich ___ morgen nach Berlin fliegen.",
        "options": undefined,
        "correctAnswer": "werde",
        "explanation": "Futur I: werde + fliegen."
      },
      {
        "id": "b2_fut_ex2",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Bis Freitag ___ ich das Projekt beendet ___.",
        "options": [
          "werde...haben",
          "habe...werden",
          "werde...sein"
        ],
        "correctAnswer": "werde...haben",
        "explanation": "Futur II: werde + PP + haben."
      },
      {
        "id": "b2_fut_ex3",
        "type": ExerciseType.TYPE_ANSWER,
        "question": "Form Futur I: ich / lernen",
        "options": undefined,
        "correctAnswer": "Ich werde lernen.",
        "explanation": "werden (conjugated) + infinitive at end."
      }
    ]
  },
  {
    "id": "b2_indirect_speech",
    "level": CefrLevel.B2,
    "category": GrammarCategory.ADVANCED,
    "title": "Indirect Speech (Konjunktiv I)",
    "titleDe": "Indirekte Rede / Konjunktiv I",
    "shortSummary": "Report what someone said using Konjunktiv I forms.",
    "audioNarrationText": "Konjunktiv I is used to report indirect speech in formal German writing. It's formed from the verb stem plus special endings. The most common forms are the third person: 'er sei' from 'sein', 'er habe' from 'haben', 'er könne' from 'können'. For example, 'Er sagte, er sei krank' means 'He said he was sick'. When Konjunktiv I looks identical to the normal form, Konjunktiv II is used instead.",
    "difficulty": 4,
    "orderIndex": 4,
    "explanation": [
      {
        "type": "text",
        "content": "Konjunktiv I is used in formal writing to report what someone said (indirect speech). It's formed from the infinitive stem + special endings. When Konjunktiv I is identical to the indicative, Konjunktiv II is used instead."
      },
      {
        "type": "table",
        "title": "Konjunktiv I: sein",
        "headers": [
          "Pronoun",
          "Indicative",
          "Konjunktiv I"
        ],
        "rows": []
      }
    ],
    "examples": [
      {
        "german": "Er sagte, er sei krank.",
        "english": "He said he was sick.",
        "highlightedWords": [
          "sei"
        ]
      },
      {
        "german": "Sie sagte, sie habe keine Zeit.",
        "english": "She said she had no time.",
        "highlightedWords": [
          "habe"
        ]
      },
      {
        "german": "Der Arzt meinte, der Patient müsse Ruhe haben.",
        "english": "The doctor said the patient must rest.",
        "highlightedWords": [
          "müsse"
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Er sagte, er ist krank.",
        "correct": "Er sagte, er sei krank.",
        "explanation": "In formal indirect speech, use Konjunktiv I, not indicative."
      }
    ],
    "tips": [
      "Konjunktiv I is mainly for formal writing (newspapers, academic texts)",
      "er/sie/es forms are most distinctive: sei, habe, könne, müsse, werde",
      "When Konj. I = Indicative, substitute Konj. II: they say they would... → sie hätten",
      "In spoken German, indicative + 'dass' is commonly used instead"
    ],
    "exercises": [
      {
        "id": "b2_is_ex1",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Er sagte, er ___ krank. (sein, Konj. I)",
        "options": undefined,
        "correctAnswer": "sei",
        "explanation": "Konjunktiv I of sein: er sei."
      },
      {
        "id": "b2_is_ex2",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Sie sagte, sie ___ keine Zeit. (haben, Konj. I)",
        "options": [
          "hat",
          "habe",
          "hätte"
        ],
        "correctAnswer": "habe",
        "explanation": "Konjunktiv I of haben: sie habe."
      },
      {
        "id": "b2_is_ex3",
        "type": ExerciseType.TYPE_ANSWER,
        "question": "Konjunktiv I of 'können' for 'er':",
        "options": undefined,
        "correctAnswer": "könne",
        "explanation": "können → er könne"
      }
    ]
  },
  {
    "id": "c1_partizip_i_ii",
    "level": CefrLevel.C1,
    "category": GrammarCategory.ADVANCED,
    "title": "Participial Constructions (Partizip I & II)",
    "titleDe": "Partizipialkonstruktionen",
    "shortSummary": "Use Partizip I (present) and II (past) as adjectives for advanced writing style.",
    "audioNarrationText": "Partizip I is formed from the infinitive plus 'd': spielend, lachend, fahrend. Partizip II is the regular past participle: gespielt, gelesen, geschrieben. Both can be used as adjectives before nouns and need normal adjective endings. For example, 'das spielende Kind' means 'the playing child', and 'das gelesene Buch' means 'the read book'. Extended participial constructions are common in written German.",
    "difficulty": 5,
    "orderIndex": 0,
    "explanation": [
      {
        "type": "text",
        "content": "Partizip I (present participle) = infinitive + d: spielend (playing). Partizip II (past participle) = ge- + stem + -t/en: gespielt (played). Both can be used as adjectives before nouns and take normal adjective endings."
      },
      {
        "type": "table",
        "title": "Partizip as Adjective",
        "headers": [
          "Type",
          "Formation",
          "Example",
          "Meaning"
        ],
        "rows": []
      }
    ],
    "examples": [
      {
        "german": "Die weinenden Kinder saßen im Zimmer.",
        "english": "The crying children sat in the room.",
        "highlightedWords": [
          "weinenden"
        ]
      },
      {
        "german": "Das geschriebene Buch wurde veröffentlicht.",
        "english": "The written book was published.",
        "highlightedWords": [
          "geschriebene"
        ]
      },
      {
        "german": "Der seit Jahren in Berlin lebende Mann zog nach München.",
        "english": "The man who had been living in Berlin for years moved to Munich.",
        "highlightedWords": [
          "seit Jahren in Berlin lebende"
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Die spielend Kinder sind laut.",
        "correct": "Die spielenden Kinder sind laut.",
        "explanation": "Partizip used as adjective needs adjective endings."
      }
    ],
    "tips": [
      "Partizip I (active meaning): the one who is doing → das fahrende Auto (the driving car)",
      "Partizip II (passive meaning, for transitive verbs): the one that was done → das gelesene Buch",
      "Extended constructions are common in written/academic German",
      "These constructions can often be rewritten as relative clauses"
    ],
    "exercises": [
      {
        "id": "c1_part_ex1",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Das ___e Kind weinte laut. (schlafen → Partizip I)",
        "options": undefined,
        "correctAnswer": "schlafend",
        "explanation": "Partizip I: schlaf+en+d = schlafend + adjective ending -e."
      },
      {
        "id": "c1_part_ex2",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Der ___ Brief lag auf dem Tisch.",
        "options": [
          "geschriebene",
          "schreibende",
          "geschrieben"
        ],
        "correctAnswer": "geschriebene",
        "explanation": "Partizip II as adjective (passive): geschriebene."
      },
      {
        "id": "c1_part_ex3",
        "type": ExerciseType.TYPE_ANSWER,
        "question": "Form Partizip I of 'lachen':",
        "options": undefined,
        "correctAnswer": "lachend",
        "explanation": "infinitive + d = lachend"
      }
    ]
  },
  {
    "id": "c1_nominalisierung",
    "level": CefrLevel.C1,
    "category": GrammarCategory.ADVANCED,
    "title": "Nominalization (Nominalisierung)",
    "titleDe": "Nominalisierung",
    "shortSummary": "Turn verbs and adjectives into nouns — a key feature of formal German.",
    "audioNarrationText": "Nominalization is turning verbs or adjectives into nouns. Nominalized verbs are always neuter and use the infinitive form with a capital letter: 'das Lesen' from 'lesen', 'das Schwimmen' from 'schwimmen'. They're very common with prepositions: 'beim Essen' means 'while eating'. Nominalized adjectives work like adjectives with an article: 'der Kranke' means 'the sick person'. This is a key feature of formal German writing.",
    "difficulty": 5,
    "orderIndex": 1,
    "explanation": [
      {
        "type": "text",
        "content": "Nominalization means turning verbs or adjectives into nouns. It's extremely common in formal, academic, and business German. Nominalized verbs are always neuter (das) and use the infinitive form. Adjectives are nominalized with article + ending."
      },
      {
        "type": "table",
        "title": "Common Nominalizations",
        "headers": [
          "From",
          "Nominalization",
          "Example"
        ],
        "rows": []
      }
    ],
    "examples": [
      {
        "german": "Das Lernen von Sprachen macht Spaß.",
        "english": "Learning languages is fun.",
        "highlightedWords": [
          "Das Lernen"
        ]
      },
      {
        "german": "Beim Essen soll man nicht sprechen.",
        "english": "One shouldn't talk while eating.",
        "highlightedWords": [
          "Beim Essen"
        ]
      },
      {
        "german": "Der Kranke braucht Ruhe.",
        "english": "The sick person needs rest.",
        "highlightedWords": [
          "Der Kranke"
        ]
      },
      {
        "german": "Das Wichtigste ist Gesundheit.",
        "english": "The most important thing is health.",
        "highlightedWords": [
          "Das Wichtigste"
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Das Lese macht Spaß.",
        "correct": "Das Lesen macht Spaß.",
        "explanation": "Nominalized verbs use the infinitive form (with capital letter), not the stem."
      }
    ],
    "tips": [
      "Nominalized verbs are always neuter: das Lesen, das Schreiben, das Lernen",
      "Very common with prepositions: beim Essen, zum Lernen, zum Lesen",
      "Nominalized adjectives decline like adjectives: der Alte, ein Alter, die Alten",
      "This style is characteristic of formal/academic German"
    ],
    "exercises": [
      {
        "id": "c1_nom_ex1",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "___ Lernen macht Spaß.",
        "options": undefined,
        "correctAnswer": "Das",
        "explanation": "Nominalized verbs are neuter: das Lernen."
      },
      {
        "id": "c1_nom_ex2",
        "type": ExerciseType.TYPE_ANSWER,
        "question": "Nominalize 'schwimmen':",
        "options": undefined,
        "correctAnswer": "das Schwimmen",
        "explanation": "Infinitive + capital letter + das."
      },
      {
        "id": "c1_nom_ex3",
        "type": ExerciseType.CORRECT_MISTAKE,
        "question": "Beim Lese habe ich viel gelernt.",
        "options": undefined,
        "correctAnswer": "Beim Lesen habe ich viel gelernt.",
        "explanation": "Nominalized verb uses infinitive: Lesen, not Lese."
      }
    ]
  },
  {
    "id": "c1_konjunktiv_ii_advanced",
    "level": CefrLevel.C1,
    "category": GrammarCategory.KONJUNKTIV,
    "title": "Advanced Konjunktiv II",
    "titleDe": "Konjunktiv II (erweitert)",
    "shortSummary": "Master Konjunktiv II for complex conditional sentences and past hypotheticals.",
    "audioNarrationText": "Advanced Konjunktiv II includes past hypotheticals — things that didn't happen but could have. Use 'hätte' or 'wäre' plus the past participle. For example, 'Wenn ich das gewusst hätte, wäre ich nicht gekommen' means 'If I had known that, I wouldn't have come.' You can omit 'wenn' by starting with the auxiliary: 'Hätte ich das gewusst, wäre ich nicht gekommen.' This is common in formal and academic writing.",
    "difficulty": 5,
    "orderIndex": 2,
    "explanation": [
      {
        "type": "text",
        "content": "At C1 level, you need to master past hypotheticals (what would have happened if...) using hätte/wäre + past participle. Also learn advanced conditional chains and mixed tenses."
      },
      {
        "type": "table",
        "title": "Konjunktiv II Past (Irreale Vergangenheit)",
        "headers": [
          "Type",
          "Formation",
          "Example"
        ],
        "rows": []
      }
    ],
    "examples": [
      {
        "german": "Wenn ich das gewusst hätte, wäre ich nicht gekommen.",
        "english": "If I had known that, I wouldn't have come.",
        "highlightedWords": [
          "gewusst hätte",
          "wäre"
        ]
      },
      {
        "german": "Er hätte den Job bekommen, wenn er sich beworben hätte.",
        "english": "He would have gotten the job if he had applied.",
        "highlightedWords": [
          "hätte",
          "hätte"
        ]
      },
      {
        "german": "Hätte ich mehr gelernt, hätte ich die Prüfung bestanden.",
        "english": "Had I studied more, I would have passed the exam.",
        "highlightedWords": [
          "Hätte",
          "hätte"
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Wenn ich das wusste, wäre ich nicht gekommen.",
        "correct": "Wenn ich das gewusst hätte, wäre ich nicht gekommen.",
        "explanation": "Past hypothetical needs hätte/wäre + past participle."
      },
      {
        "wrong": "Wenn ich hätte das gewusst, ...",
        "correct": "Wenn ich das gewusst hätte, ...",
        "explanation": "In 'wenn'-clauses, the auxiliary goes to the end."
      }
    ],
    "tips": [
      "Past hypothetical = hätte/wäre + past participle",
      "If-clause with 'wenn': verb at end → Wenn ich das gewusst hätte, ...",
      "Without 'wenn': start with hätte/wäre → Hätte ich das gewusst, ...",
      "Past Konj. II is very common in academic and business German"
    ],
    "exercises": [
      {
        "id": "c1_kiia_ex1",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Wenn ich mehr gelernt ___, hätte ich bestanden.",
        "options": undefined,
        "correctAnswer": "hätte",
        "explanation": "Past hypothetical: hätte + gelernt."
      },
      {
        "id": "c1_kiia_ex2",
        "type": ExerciseType.CORRECT_MISTAKE,
        "question": "Wenn ich das wusste, hätte ich dir geholfen.",
        "options": undefined,
        "correctAnswer": "Wenn ich das gewusst hätte, hätte ich dir geholfen.",
        "explanation": "Past hypothetical needs hätte + PP in both clauses."
      },
      {
        "id": "c1_kiia_ex3",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Er ___ gekommen, wenn er Zeit gehabt hätte.",
        "options": [
          "wäre",
          "würde",
          "hätte"
        ],
        "correctAnswer": "wäre",
        "explanation": "kommen uses sein → wäre gekommen."
      }
    ]
  },
  {
    "id": "c1_double_infinitive",
    "level": CefrLevel.C1,
    "category": GrammarCategory.ADVANCED,
    "title": "Double Infinitive Construction",
    "titleDe": "Doppelter Infinitiv / Ersatzinfinitiv",
    "shortSummary": "Master the complex double infinitive used with modal verbs in Perfekt.",
    "audioNarrationText": "The double infinitive construction occurs when modal verbs are used in the Perfekt with another verb. Instead of the past participle, the infinitive form is used. For example, 'Ich habe nicht kommen können' instead of 'Ich habe nicht kommen gekonnt'. In subordinate clauses, the auxiliary 'haben' comes before the two infinitives — this is an exception to the normal verb-at-end rule. The double infinitive also applies to verbs like 'lassen', 'sehen', and 'hören'.",
    "difficulty": 5,
    "orderIndex": 3,
    "explanation": [
      {
        "type": "text",
        "content": "When modal verbs are used in the Perfekt with another verb, German uses a 'double infinitive' (Ersatzinfinitiv) instead of the past participle. The auxiliary 'haben' moves before the two infinitives."
      },
      {
        "type": "table",
        "title": "Regular Perfekt vs. Double Infinitive",
        "headers": [
          "Without main verb",
          "With main verb"
        ],
        "rows": []
      }
    ],
    "examples": [
      {
        "german": "Ich habe nicht kommen können.",
        "english": "I wasn't able to come.",
        "highlightedWords": [
          "kommen können"
        ]
      },
      {
        "german": "Er hat das machen müssen.",
        "english": "He had to do that.",
        "highlightedWords": [
          "machen müssen"
        ]
      },
      {
        "german": "Sie hätte kommen sollen.",
        "english": "She should have come.",
        "highlightedWords": [
          "kommen sollen"
        ]
      },
      {
        "german": "..., weil er hat kommen müssen.",
        "english": "...because he had to come.",
        "highlightedWords": [
          "hat kommen müssen"
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Ich habe nicht kommen gekonnt.",
        "correct": "Ich habe nicht kommen können.",
        "explanation": "With a main verb, use können (not gekonnt)."
      },
      {
        "wrong": "..., weil er kommen müssen hat.",
        "correct": "..., weil er hat kommen müssen.",
        "explanation": "In sub. clauses with double infinitive, 'hat' comes before the infinitives."
      }
    ],
    "tips": [
      "Double infinitive replaces the past participle when a modal has a main verb",
      "The double infinitive always goes at the end: ...kommen können",
      "In subordinate clauses: haben jumps BEFORE the double infinitive (exception to normal rules!)",
      "Also applies to lassen, sehen, hören: Ich habe ihn kommen sehen."
    ],
    "exercises": [
      {
        "id": "c1_di_ex1",
        "type": ExerciseType.CORRECT_MISTAKE,
        "question": "Ich habe das nicht machen gekonnt.",
        "options": undefined,
        "correctAnswer": "Ich habe das nicht machen können.",
        "explanation": "With main verb, use können (not gekonnt)."
      },
      {
        "id": "c1_di_ex2",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Er hat heute arbeiten ___. (müssen, Perfekt)",
        "options": undefined,
        "correctAnswer": "müssen",
        "explanation": "Double infinitive: müssen (not gemusst)."
      },
      {
        "id": "c1_di_ex3",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Sie ___ kommen sollen. (should have)",
        "options": [
          "hätte",
          "wäre",
          "hat"
        ],
        "correctAnswer": "hätte",
        "explanation": "Past hypothetical + double infinitive: hätte + kommen sollen."
      }
    ]
  },
  {
    "id": "c1_complex_sentences",
    "level": CefrLevel.C1,
    "category": GrammarCategory.SENTENCE_STRUCTURE,
    "title": "Complex Sentence Structures",
    "titleDe": "Komplexe Satzstrukturen",
    "shortSummary": "Master multi-clause sentences with je...desto, nicht nur...sondern auch, etc.",
    "audioNarrationText": "Complex sentence structures are essential for C1 German. 'Je...desto' means 'the more...the more': 'Je mehr ich lerne, desto besser verstehe ich.' 'Nicht nur...sondern auch' means 'not only...but also.' 'Sowohl...als auch' means 'both...and.' 'Weder...noch' means 'neither...nor.' 'Zwar...aber' means 'indeed...but.' These connectors are crucial for academic writing and formal communication.",
    "difficulty": 5,
    "orderIndex": 4,
    "explanation": [
      {
        "type": "text",
        "content": "C1 level requires mastering complex correlative conjunctions and multi-clause sentences. These structures are essential for academic writing and formal communication."
      },
      {
        "type": "table",
        "title": "Complex Connectors",
        "headers": [
          "Structure",
          "Meaning",
          "Example"
        ],
        "rows": []
      }
    ],
    "examples": [
      {
        "german": "Je mehr man übt, desto besser wird man.",
        "english": "The more one practices, the better one gets.",
        "highlightedWords": [
          "Je mehr",
          "desto besser"
        ]
      },
      {
        "german": "Nicht nur die Kinder, sondern auch die Erwachsenen hatten Spaß.",
        "english": "Not only the children but also the adults had fun.",
        "highlightedWords": [
          "Nicht nur",
          "sondern auch"
        ]
      },
      {
        "german": "Weder er noch sie wussten die Antwort.",
        "english": "Neither he nor she knew the answer.",
        "highlightedWords": [
          "Weder",
          "noch"
        ]
      },
      {
        "german": "Er ist zwar intelligent, aber faul.",
        "english": "He is indeed intelligent, but lazy.",
        "highlightedWords": [
          "zwar",
          "aber"
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Je mehr ich lerne, je besser verstehe ich.",
        "correct": "Je mehr ich lerne, desto besser verstehe ich.",
        "explanation": "je...desto (not je...je) is the standard form."
      },
      {
        "wrong": "Er spricht nicht nur Deutsch sondern auch Englisch.",
        "correct": "Er spricht nicht nur Deutsch, sondern auch Englisch.",
        "explanation": "Comma before 'sondern'."
      }
    ],
    "tips": [
      "je + comparative ... desto/umso + comparative + verb",
      "In je...desto: 'je' clause = subordinate (verb at end), 'desto' clause = main (verb in pos. 2)",
      "nicht nur...sondern auch: comma before 'sondern'",
      "These structures elevate your German to a truly advanced level"
    ],
    "exercises": [
      {
        "id": "c1_cs_ex1",
        "type": ExerciseType.FILL_IN_BLANK,
        "question": "Je mehr man übt, ___ besser wird man.",
        "options": undefined,
        "correctAnswer": "desto",
        "explanation": "je...desto = the more...the more"
      },
      {
        "id": "c1_cs_ex2",
        "type": ExerciseType.CORRECT_MISTAKE,
        "question": "Er spricht nicht nur Deutsch sondern auch Französisch.",
        "options": undefined,
        "correctAnswer": "Er spricht nicht nur Deutsch, sondern auch Französisch.",
        "explanation": "Comma before 'sondern'."
      },
      {
        "id": "c1_cs_ex3",
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "___ er ___ sie kamen zur Party.",
        "options": [
          "Weder...noch",
          "Sowohl...als auch",
          "Nicht nur...sondern auch"
        ],
        "correctAnswer": "Weder...noch",
        "explanation": "Neither...nor = Weder...noch"
      }
    ]
  }
];

export function getRulesByLevel(level: CefrLevel): GrammarRule[] {
  return allRules.filter(r => r.level === level);
}

export function getRuleById(id: string): GrammarRule | undefined {
  return allRules.find(r => r.id === id);
}

export function getLevelTopicCount(level: CefrLevel): number {
  return allRules.filter(r => r.level === level).length;
}

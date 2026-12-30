/* Casino Academy - course content. Bilingual EN / AR (Egyptian-friendly Arabic, English casino terms kept). */
window.CONTENT = {
  version: "1.0.0",
  app: {
    name: { en: "Casino Academy", ar: "أكاديمية الكازينو" },
    tag: { en: "Learn · Practise · Get certified", ar: "اتعلم · اتمرن · خد شهادة" }
  },
  careers: [
    { en: "Dealer", ar: "ديلر" },
    { en: "Inspector", ar: "انسبكتور" },
    { en: "Shift manager", ar: "شيفت مانجر" }
  ],
  courses: [
    {
      id: "dealer",
      live: true,
      glyph: "🎯",
      minutes: 48,
      title: { en: "Dealer", ar: "ديلر" },
      tag: { en: "Core table craft", ar: "أساسيات الطاولة" },
      desc: {
        en: "The wheel and the layout, every payout, chips and change, running a spin, call bets, guest service, handover and security.",
        ar: "العجلة واللاي أوت، كل الحسابات، الشيبس والتغيير، إدارة اللفة، الكول بيتس، خدمة الضيوف، التسليم والأمان."
      },
      lessons: [
        {
          id: "d1",
          minutes: 7,
          title: { en: "The wheel and the layout", ar: "العجلة واللاي أوت" },
          body: [
            { t: "p", en: "On a European single-zero wheel the ball lands in one of 37 pockets: the numbers 1 to 36 plus the green 0. Eighteen numbers are red, eighteen are black, and 0 is green. The house edge is 2.7% on every bet on this wheel, so no bet is better than another for the house. What changes is how fast the money moves.", ar: "في عجلة أوروبية بصفر واحد (single zero) الكورة بتقع في واحدة من 37 خانة: الأرقام من 1 لـ 36 وكمان الصفر الأخضر. 18 رقم أحمر و18 أسود والصفر أخضر. ميزة البيت (house edge) 2.7% على كل رهان في العجلة دي، يعني مفيش رهان أحسن من التاني للبيت. اللي بيتغير هو سرعة دوران الفلوس." },
            { t: "svg", name: "wheel", caption: { en: "European single-zero wheel, clockwise from 0", ar: "العجلة الأوروبية بصفر واحد، مع عقارب الساعة من الصفر" } },
            { t: "h", en: "Reading the layout", ar: "إزاي تقرا اللاي أوت" },
            { t: "p", en: "The numbers sit in three columns of twelve. The 0 is at the head of the layout, next to 1, 2 and 3. Reading from the head, the first row is 3-2-1 and every row going down adds three: 6-5-4, 9-8-7, and so on down to 36-35-34.", ar: "الأرقام متقسمة على تلاتة أعمدة، كل عمود 12 رقم. الصفر في أول اللاي أوت جنب 1 و2 و3. لو بدأت من عند الصفر: أول صف 3-2-1، وكل صف تحتيه بيزيد 3: 6-5-4، 9-8-7، وهكذا لحد 36-35-34." },
            { t: "svg", name: "layout", caption: { en: "The layout: inside numbers, dozens, columns and even-money bets", ar: "اللاي أوت: الأرقام جوه، الدستة، الأعمدة والرهانات المتساوية" } },
            { t: "ul", en: ["Inside bets: straight up (1 number), split (2), street (3 in a row), corner or square (4), six line (6, two streets).", "Outside bets: red or black, odd or even, 1-18 or 19-36, the dozens (1-12, 13-24, 25-36) and the columns (the 2 to 1 strip at the bottom)."], ar: ["رهانات جوه (inside): straight up (رقم واحد)، split (رقمين)، street (3 في صف)، corner أو square (4 أرقام)، six line (6 أرقام = 2 street).", "رهانات بره (outside): أحمر أو أسود، فردي أو زوجي، 1-18 أو 19-36، الدستة (1-12، 13-24، 25-36)، والأعمدة (شريط 2 to 1 اللي تحت)."] },
            { t: "p", en: "A dealer reads the layout as a map of chips. Where a chip sits tells you exactly what it covers: in the middle of a number it is straight up, on the line between two numbers it is a split, on the corner where four boxes meet it is a corner. You never have to ask a player what he meant when the chip is placed properly.", ar: "الديلر بيقرا اللاي أوت كخريطة شيبس. مكان الشيب بيقولك هو بيغطي إيه بالظبط: في نص الرقم يبقى straight up، على الخط بين رقمين يبقى split، على الركن اللي بتتقابل فيه 4 خانات يبقى corner. لو الشيب متحط صح، عمرك ما تحتاج تسأل اللاعب كان يقصد إيه." },
            { t: "table", head: [{ en: "Bet", ar: "الرهان" }, { en: "Numbers covered", ar: "عدد الأرقام" }, { en: "Pays", ar: "بيدفع" }], rows: [
              [{ en: "Straight up", ar: "Straight up" }, { en: "1", ar: "1" }, { en: "35 to 1", ar: "35 إلى 1" }],
              [{ en: "Split", ar: "Split" }, { en: "2", ar: "2" }, { en: "17 to 1", ar: "17 إلى 1" }],
              [{ en: "Street", ar: "Street" }, { en: "3", ar: "3" }, { en: "11 to 1", ar: "11 إلى 1" }],
              [{ en: "Corner / square", ar: "Corner / square" }, { en: "4", ar: "4" }, { en: "8 to 1", ar: "8 إلى 1" }],
              [{ en: "Six line", ar: "Six line" }, { en: "6", ar: "6" }, { en: "5 to 1", ar: "5 إلى 1" }],
              [{ en: "Column", ar: "عمود" }, { en: "12", ar: "12" }, { en: "2 to 1", ar: "2 إلى 1" }],
              [{ en: "Dozen", ar: "دستة" }, { en: "12", ar: "12" }, { en: "2 to 1", ar: "2 إلى 1" }],
              [{ en: "Red / Black, Odd / Even, 1-18 / 19-36", ar: "أحمر / أسود، فردي / زوجي، 1-18 / 19-36" }, { en: "18", ar: "18" }, { en: "1 to 1", ar: "1 إلى 1" }]
            ]}
          ]
        },
        {
          id: "d2",
          minutes: 6,
          title: { en: "Every payout, and how to pay it", ar: "كل الحسابات وإزاي تدفعها" },
          body: [
            { t: "p", en: "The payout is always on top of the stake. A 5 chip straight up returns 175 in winnings plus the 5 stake: 180 in total. A 5 chip on red returns 5 plus the 5: 10. If you can say the payout before you reach for the chips, you are ready.", ar: "الدفع دايمًا فوق قيمة الرهان. 5 شيب straight up بيرجع 175 مكسب + 5 رهان = 180 إجمالي. و5 شيب على الأحمر بيرجع 5 + 5 = 10. لو بتقدر تقول الحساب قبل ما تمد إيدك للشيبس، تبقى جاهز." },
            { t: "table", head: [{ en: "Bet", ar: "الرهان" }, { en: "On a 5 chip", ar: "على 5 شيب" }, { en: "You return", ar: "بترجع" }], rows: [
              [{ en: "Straight up 35:1", ar: "Straight up 35:1" }, { en: "175", ar: "175" }, { en: "180", ar: "180" }],
              [{ en: "Split 17:1", ar: "Split 17:1" }, { en: "85", ar: "85" }, { en: "90", ar: "90" }],
              [{ en: "Street 11:1", ar: "Street 11:1" }, { en: "55", ar: "55" }, { en: "60", ar: "60" }],
              [{ en: "Corner 8:1", ar: "Corner 8:1" }, { en: "40", ar: "40" }, { en: "45", ar: "45" }],
              [{ en: "Six line 5:1", ar: "Six line 5:1" }, { en: "25", ar: "25" }, { en: "30", ar: "30" }],
              [{ en: "Column or dozen 2:1", ar: "عمود أو دستة 2:1" }, { en: "10", ar: "10" }, { en: "15", ar: "15" }],
              [{ en: "Even money 1:1", ar: "رهان متساوي 1:1" }, { en: "5", ar: "5" }, { en: "10", ar: "10" }]
            ]},
            { t: "svg", name: "payout", caption: { en: "20 straight up on 17: 700 winnings, 720 returned", ar: "20 straight up على 17: مكسب 700، والمرتجع 720" } },
            { t: "h", en: "Paying a winner", ar: "دفع الكسبان" },
            { t: "ol", en: ["Check the chip is where you think it is before you touch it.", "Count the winnings in the same denomination the player used when the float allows it.", "Place the payment beside the bet, never on top of it, so the player and the camera can both check it.", "Say the amount out loud: \"one seventy five\".", "Leave the stake in place until the payment is picked up.", "If the float needs a mix, give the bigger chips first."], ar: ["اتأكد الشيب فين بالظبط قبل ما تلمسه.", "عدّ المكسب بنفس فئة الشيب اللي اللاعب استخدمها لو الفلوت يسمح.", "حط الدفع جنب الرهان، مش فوقه، عشان اللاعب والكاميرا يقروا.", "قول المبلغ بصوت واضح: \"مية خمسة وسبعين\".", "سيب الرهان مكانه لحد ما اللاعب ياخد الدفع.", "لو الفلوت محتاج خلطة، ادي الشيبس الكبيرة الأول."] },
            { t: "p", en: "Never round a payout. 20 straight up on 17 pays 700: seven hundreds if the float has them, otherwise six hundreds and two fifties. If you are not sure of a figure, ask the inspector before you pay. A wrong payout is your money and your name on it, not the table's.", ar: "عمرك ما تقرّب الحساب. 20 straight up على 17 بيدفع 700: سبع ميات لو الفلوت فيه، أو ست ميات وخمسينتين. لو مش متأكد من رقم، اسأل الانسبكتور قبل ما تدفع. الدفع الغلط بيتحسب عليك انت، مش على الطاولة." }
          ]
        },
        {
          id: "d3",
          minutes: 6,
          title: { en: "Running a spin", ar: "إدارة اللفة" },
          body: [
            { t: "p", en: "The spin has a fixed order. Say it the same way every time and the table runs itself.", ar: "اللفة ليها ترتيب ثابت. قولها بنفس الطريقة كل مرة والطاولة هتمشي لوحدها." },
            { t: "ol", en: [
              "\"Place your bets, please.\" Watch the hands, not the chips.",
              "Spin the wheel one way and the ball the other, at a steady pace.",
              "\"No more bets.\" After this call nothing is added, changed or taken off the layout, and no cash is accepted.",
              "When the ball drops, call the number with its colour, odd or even, low or high, and the dozen and column: \"Seventeen, black, odd and low, second dozen, middle column.\"",
              "Place the dolly on the winning number.",
              "Clear the losing bets, then pay the winners.",
              "Push the layout back to the players, then \"Place your bets\" again."
            ], ar: [
              "\"Place your bets\" — الرهانات لو سمحت. راقب الإيد، مش الشيبس.",
              "لف العجلة في اتجاه والكورة في الاتجاه التاني، بإيقاع ثابت.",
              "\"No more bets\" — مفيش رهانات. بعد النداء ده مفيش إضافة أو تغيير أو سحب من اللاي أوت، ومفيش كاش يتقبل.",
              "لما الكورة تنزل، نادي الرقم مع اللون والفردي/الزوجي والكبير/الصغير والدستة والعمود: \"سبعتاشر، أسود، فردي وصغير، الدستة التانية، العمود اللي في النص.\"",
              "حط الدولي (dolly) على الرقم الكسبان.",
              "اشيل الرهانات الخسرانة، وبعدين ادفع الكسبانة.",
              "ارجّع اللاي أوت للاعبين، وبعدين \"Place your bets\" تاني."
            ]},
            { t: "svg", name: "sequence", caption: { en: "One spin, seven steps, the same every time", ar: "اللفة: سبع خطوات بنفس الترتيب كل مرة" } },
            { t: "h", en: "Late bets", ar: "الرهانات المتأخرة" },
            { t: "p", en: "A bet placed after \"no more bets\" is returned whether it wins or loses. If it wins you do not pay it, and if it loses you do not keep it. You do it politely, without discussion, and you keep the game moving. If the player argues, the inspector decides. You never argue at the table.", ar: "أي رهان بيتحط بعد \"no more bets\" بيرجع للاعب سواء كسب أو خسر. لو كسب مش بتدفعه، ولو خسر مش بتاخده. بتعمل ده بأدب ومن غير جدال، وبتكمّل اللعب. لو اللاعب اتكلم، الانسبكتور هو اللي يقرر. انت عمرك ما تجادل على الطاولة." },
            { t: "h", en: "Pace", ar: "الإيقاع" },
            { t: "p", en: "The pace of the table belongs to the dealer. A slow table loses hands and tips; a rushed table makes mistakes. Keep a steady rhythm: clear, pay, push, call. Never start the next spin with chips still in your hand from the last one.", ar: "إيقاع الطاولة مسؤولية الديلر. الطاولة البطيئة بتخسر إيدين وتيبس، والمستعجلة بتعمل غلطات. خلّي عندك رِتم ثابت: اشيل، ادفع، ارجّع، نادي. عمرك ما تبدأ لفة جديدة وفي إيدك شيبس من اللي قبلها." }
          ]
        },
        {
          id: "d4",
          minutes: 6,
          title: { en: "Chips, the float and change", ar: "الشيبس والفلوت والتغيير" },
          body: [
            { t: "svg", name: "chips", caption: { en: "A stack is 20. Half is 10, a cut is 5.", ar: "الستاك 20. النص 10، والقطعة 5." } },
            { t: "ul", en: [
              "Stacks are 20 chips. The float stands by denomination, biggest value nearest the wheel.",
              "Cut a stack by eye and by feel: 10 + 10, then 5 + 5. Counting a stack should take a second, not five.",
              "Change is paid in table chips only. Cash never goes on the layout; the inspector or boxman drops it and you never take cash from a player's hand.",
              "Announce every change: \"Changing one hundred.\" The inspector must hear it.",
              "Never accept chips from another table or another casino. Foreign chips go to the inspector.",
              "Keep the float tidy and facing the same way. A messy float hides a short count.",
              "Tokes are kept apart and announced. They never mix with the float."
            ], ar: [
              "الستاك 20 شيب. الفلوت بيتظبط بالفئات، والفئة الكبيرة أقرب للعجلة.",
              "اقطع الستاك بالعين وبالإيد: 10 + 10، وبعدين 5 + 5. عدّ الستاك لازم ياخد ثانية مش خمسة.",
              "التغيير بيتدفع بشيبس الطاولة بس. الكاش عمره ما يتحط على اللاي أوت؛ الانسبكتور أو البوكسمان هو اللي يودّيه، وانت عمرك ما تاخد كاش من إيد لاعب.",
              "نادي على كل تغيير: \"تغيير مية\". الانسبكتور لازم يسمعها.",
              "عمرك ما تقبل شيبس من طاولة تانية أو كازينو تاني. الشيبس الغريبة تروح للانسبكتور.",
              "خلّي الفلوت مرتب وكل الشيبس بنفس الاتجاه. الفلوت المكرّكب بيخبي نقص.",
              "التووك (التيبس) بتتحفظ لوحدها وبتتعلن. عمرها ما تختلط بالفلوت."
            ]},
            { t: "h", en: "Fills and credits", ar: "الفِل والكريت" },
            { t: "p", en: "When the float runs low you call the inspector for a fill. When there is too much on the table, you take a credit. Both are written on a slip, signed, and counted twice: once by you, once by the inspector. Nothing moves on the table without a slip.", ar: "لما الفلوت يقل بتندي الانسبكتور لعمل fill. ولما يزيد عن الحاجة بتعمل credit. الاتنين بيتكتبوا على سليپ وبيتوقّعوا وبيتعدّوا مرتين: مرة انت ومرة الانسبكتور. مفيش حاجة بتتحرك على الطاولة من غير سليپ." }
          ]
        },
        {
          id: "d5",
          minutes: 6,
          title: { en: "Call bets a dealer must know", ar: "الكول بيتس اللي الديلر لازم يعرفها" },
          body: [
            { t: "p", en: "On a French-style table a player may call a bet instead of placing chips. You repeat the call back, then place the chips exactly. These four cover almost everything you will hear.", ar: "في الطاولة الفرنساوي اللاعب ممكن ينادي على رهان بدل ما يحط شيبس. انت بتعيد النداء عليه، وبعدين تحط الشيبس بالظبط. الأربعة دول بيغطوا تقريبًا كل اللي هتسمعه." },
            { t: "table", head: [{ en: "Call", ar: "النداء" }, { en: "Numbers", ar: "الأرقام" }, { en: "Chips", ar: "الشيبس" }], rows: [
              [{ en: "Voisins du Zéro", ar: "Voisins du Zéro" }, { en: "17 numbers around the 0: 22, 18, 29, 7, 28, 12, 35, 3, 26, 0, 32, 15, 19, 4, 21, 2, 25", ar: "17 رقم حوالين الصفر: 22، 18، 29، 7، 28، 12، 35، 3، 26، 0، 32، 15، 19، 4، 21، 2، 25" }, { en: "9", ar: "9" }],
              [{ en: "Tiers du Cylindre", ar: "Tiers du Cylindre" }, { en: "12 numbers opposite the 0: 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33", ar: "12 رقم قصاد الصفر: 27، 13، 36، 11، 30، 8، 23، 10، 5، 24، 16، 33" }, { en: "6", ar: "6" }],
              [{ en: "Orphelins", ar: "Orphelins" }, { en: "8 numbers: 17, 34, 6, 1, 20, 14, 31, 9", ar: "8 أرقام: 17، 34، 6، 1، 20، 14، 31، 9" }, { en: "5", ar: "5" }],
              [{ en: "Neighbours", ar: "Neighbours" }, { en: "The called number plus the two pockets each side of it on the wheel", ar: "الرقم المطلوب + خانتين على يمينه وخانتين على شماله على العجلة" }, { en: "5", ar: "5" }]
            ]},
            { t: "svg", name: "sectors", caption: { en: "The three sectors on the wheel: Voisins (green), Tiers (gold), Orphelins (red)", ar: "القطاعات التلاتة على العجلة: Voisins (أخضر)، Tiers (ذهبي)، Orphelins (أحمر)" } },
            { t: "ul", en: ["Repeat the call before you place: \"Voisins, nine chips.\"", "Place the chips, then say the total out loud.", "If the player changes the call, take the chips off and start again. Never adjust a call bet silently."], ar: ["عيد النداء قبل ما تحط: \"Voisins، تسعة شيبس.\"", "حط الشيبس وبعدين قول الإجمالي بصوت واضح.", "لو اللاعب غيّر النداء، شيل الشيبس وابدأ من الأول. عمرك ما تعدّل كول بيت بصمت."] }
          ]
        },
        {
          id: "d6",
          minutes: 5,
          title: { en: "Guest service at the table", ar: "خدمة الضيوف على الطاولة" },
          body: [
            { t: "p", en: "The dealer is the face of the casino. A player remembers how you spoke to him long after he forgets which number came up.", ar: "الديلر هو وش الكازينو. اللاعب بيفتكر انت كلمته إزاي بعد ما ينسى الرقم اللي جه." },
            { t: "table", head: [{ en: "Say it in English", ar: "بالإنجليزي" }, { en: "قولها بالعربي", ar: "بالعربي" }], rows: [
              [{ en: "Good evening, welcome to the table.", ar: "Good evening, welcome to the table." }, { en: "مساء الخير، أهلاً بيك على الطاولة.", ar: "مساء الخير، أهلاً بيك على الطاولة." }],
              [{ en: "The minimum on this table is 50.", ar: "The minimum on this table is 50." }, { en: "الحد الأدنى على الطاولة دي 50.", ar: "الحد الأدنى على الطاولة دي 50." }],
              [{ en: "Place your bets, please.", ar: "Place your bets, please." }, { en: "الرهانات لو سمحت.", ar: "الرهانات لو سمحت." }],
              [{ en: "No more bets.", ar: "No more bets." }, { en: "مفيش رهانات.", ar: "مفيش رهانات." }],
              [{ en: "Your change, sir.", ar: "Your change, sir." }, { en: "الباقي يا فندم.", ar: "الباقي يا فندم." }],
              [{ en: "Sorry, that bet was after no more bets.", ar: "Sorry, that bet was after no more bets." }, { en: "معلش يا فندم، الرهان ده كان بعد قفل الرهانات.", ar: "معلش يا فندم، الرهان ده كان بعد قفل الرهانات." }],
              [{ en: "I will call the inspector.", ar: "I will call the inspector." }, { en: "هنادي الانسبكتور.", ar: "هنادي الانسبكتور." }],
              [{ en: "Good luck.", ar: "Good luck." }, { en: "حظ سعيد.", ar: "حظ سعيد." }]
            ]},
            { t: "h", en: "When a guest is unhappy", ar: "لما الضيف يكون مش مبسوط" },
            { t: "ul", en: [
              "Listen to the whole sentence before you answer.",
              "Never raise your voice, never answer sarcasm with sarcasm.",
              "Never touch a player's chips to prove a point.",
              "Call the inspector and step back while he decides.",
              "Keep the game moving for the other players."
            ], ar: [
              "اسمع الجملة كلها قبل ما ترد.",
              "عمرك ما تعلّي صوتك، وعمرك ما ترد على سخرية بسخرية.",
              "عمرك ما تلمس شيبس لاعب عشان تثبت رأيك.",
              "اندّي الانسبكتور وابعد خطوة لحد ما يقرر.",
              "خلّي اللعب ماشي لباقي اللاعبين."
            ]},
            { t: "p", en: "You never pay a disputed bet yourself and you never refuse a guest outright. You hand it to the inspector with the facts, in front of the player: what you saw, where the chip was, what the call was.", ar: "انت عمرك ما تدفع رهان عليه خلاف، وعمرك ما ترفض ضيف على طول. بتحوّله للانسبكتور بالحقائق وقدام اللاعب: شفت إيه، الشيب كان فين، والنداء كان إيه." }
          ]
        },
        {
          id: "d7",
          minutes: 6,
          title: { en: "Shift handover", ar: "تسليم الشيفت" },
          body: [
            { t: "p", en: "Handover is where small mistakes become expensive. Count before you sign, and never sign a float you have not counted yourself.", ar: "التسليم هو المكان اللي الغلطة الصغيرة فيه بتكلّف. عدّ قبل ما توقّع، وعمرك ما توقّع فلوت ما عدّتوش بنفسك." },
            { t: "svg", name: "handover", caption: { en: "The handover checklist", ar: "تشك ليست التسليم" } },
            { t: "ol", en: [
              "Count the float with the incoming dealer, denomination by denomination, against the table card.",
              "Check the wheel and the ball: no marks, right size, clean.",
              "Check the limits card and the table sign.",
              "Read the fills and credits of the shift and match them to the slips.",
              "Note anything unusual: a guest complaint, a disputed bet, a damaged chip, a lost item.",
              "Both dealers and the inspector sign the log."
            ], ar: [
              "عدّ الفلوت مع الديلر الجديد، فئة فئة، على جدول الطاولة (table card).",
              "اتأكد من العجلة والكورة: مفيش علامات، المقاس صح، نضيفة.",
              "اتأكد من كارت الحدود (limits card) ولوحة الطاولة.",
              "اقرا الفِل والكريت بتاعة الشيفت وطابقهم بالسليپس.",
              "اكتب أي حاجة غريبة: شكوى ضيف، رهان عليه خلاف، شيب تالف، حاجة ضايعة.",
              "الديلرين الاتنين والانسبكتور يوقّعوا في اللوج."
            ]},
            { t: "p", en: "If the count is short or over, say it before you sign. A difference declared at the table is a procedure; a difference found later is a suspicion. The difference between the two is one word: before.", ar: "لو العدّ طلع ناقص أو زايد، قولها قبل ما توقّع. الفرق اللي بتعلنه على الطاولة بيتحسب إجراء؛ والفرق اللي بيتكتشف بعدين بيتحسب شبهة. الفرق بين الاتنين كلمة واحدة: قبل." }
          ]
        },
        {
          id: "d8",
          minutes: 6,
          title: { en: "Security and responsible play", ar: "الأمان واللعب المسؤول" },
          body: [
            { t: "ul", en: [
              "Underage: if there is any doubt, ask for ID and call the inspector. Refuse politely; never argue.",
              "Staff never play in their own casino, never lend money to a guest and never take a personal bet.",
              "No phones at the table. No chips in pockets. Hands visible, nothing passed between staff.",
              "Never count your own money at the table.",
              "A guest who is drinking too much or losing control: call the inspector. Do not serve, do not comment.",
              "A guest who claims a bet you already cleared: freeze, do not pay, do not argue, call the inspector. The camera will settle it."
            ], ar: [
              "السن: لو في أي شك، اطلب البطاقة واندّي الانسبكتور. ارفض بأدب؛ عمرك ما تجادل.",
              "الموظفين عمرهم ما يلعبوا في الكازينو بتاعهم، ولا يسلفوا ضيف فلوس، ولا ياخدوا رهان شخصي.",
              "مفيش موبايل على الطاولة. مفيش شيبس في الجيوب. الإيدين ظاهرة، ومفيش حاجة بتتبادل بين الموظفين.",
              "عمرك ما تعد فلوسك على الطاولة.",
              "الضيف اللي بيشرب زيادة أو بيفقد السيطرة: اندّي الانسبكتور. متخدمهوش ومتعلّقش.",
              "الضيف اللي بيقول إنه كان له رهان كسبان وانت شيلته: وقّف، متدفعش، متجادلش، اندّي الانسبكتور. الكاميرا هي اللي تحكم."
            ]},
            { t: "h", en: "The two rules that never bend", ar: "القاعدتين اللي مش بتتلنّوا" },
            { t: "p", en: "The player never touches the float, and you never touch the player. Everything else at the table is procedure and can be taught. These two are the job.", ar: "اللاعب عمره ما يلمس الفلوت، وانت عمرك ما تلمس اللاعب. أي حاجة تانية على الطاولة إجراء وبتتعلّم. الاتنين دول هما الشغل نفسه." }
          ]
        }
      ],
      quiz: [
        { q: { en: "A player has 5 chips straight up on 17 and it wins. What do you return in total?", ar: "لاعب حاطط 5 شيبس straight up على 17 وكسب. بترجّعله كام إجمالي؟" },
          o: [{ en: "175", ar: "175" }, { en: "180", ar: "180" }, { en: "170", ar: "170" }, { en: "35", ar: "35" }], a: 1,
          why: { en: "35 to 1 on 5 chips is 175 winnings, plus the 5 stake: 180 in total.", ar: "35 إلى 1 على 5 شيبس = 175 مكسب، + 5 رهان = 180 إجمالي." } },
        { q: { en: "How much does a corner (four numbers) pay?", ar: "الـ corner (4 أرقام) بيدفع كام؟" },
          o: [{ en: "11 to 1", ar: "11 إلى 1" }, { en: "8 to 1", ar: "8 إلى 1" }, { en: "5 to 1", ar: "5 إلى 1" }, { en: "17 to 1", ar: "17 إلى 1" }], a: 1,
          why: { en: "Four numbers: 36 divided by 4 is 9, minus 1 is 8 to 1.", ar: "أربعة أرقام: 36 ÷ 4 = 9، ناقص 1 = 8 إلى 1." } },
        { q: { en: "A six line covers how many numbers, and pays what?", ar: "الـ six line بيغطي كام رقم وبيدفع كام؟" },
          o: [{ en: "6 numbers, 5 to 1", ar: "6 أرقام، 5 إلى 1" }, { en: "6 numbers, 6 to 1", ar: "6 أرقام، 6 إلى 1" }, { en: "5 numbers, 6 to 1", ar: "5 أرقام، 6 إلى 1" }, { en: "12 numbers, 5 to 1", ar: "12 رقم، 5 إلى 1" }], a: 0,
          why: { en: "Two streets side by side: 6 numbers, 36 divided by 6 is 6, minus 1 is 5 to 1.", ar: "اتنين street جنب بعض: 6 أرقام، 36 ÷ 6 = 6، ناقص 1 = 5 إلى 1." } },
        { q: { en: "Which of these numbers is red?", ar: "أنهي رقم من دول أحمر؟" },
          o: [{ en: "35", ar: "35" }, { en: "26", ar: "26" }, { en: "32", ar: "32" }, { en: "4", ar: "4" }], a: 2,
          why: { en: "32 is red. 35, 26 and 4 are black.", ar: "32 أحمر. 35 و26 و4 أسود." } },
        { q: { en: "How many pockets are on a European single-zero wheel?", ar: "العجلة الأوروبية بصفر واحد فيها كام خانة؟" },
          o: [{ en: "36", ar: "36" }, { en: "37", ar: "37" }, { en: "38", ar: "38" }, { en: "39", ar: "39" }], a: 1,
          why: { en: "1 to 36 plus the green 0: 37 pockets, and a 2.7% house edge.", ar: "من 1 لـ 36 + الصفر الأخضر: 37 خانة، وميزة البيت 2.7%." } },
        { q: { en: "A player puts chips down after you called \"no more bets\", and that number wins. What happens?", ar: "لاعب حط شيبس بعد ما ناديت \"no more bets\"، والرقم ده كسب. بيحصل إيه؟" },
          o: [{ en: "Pay him, he was quick enough", ar: "تدفعله، كان سريع" }, { en: "Return his chips without paying", ar: "ترجّعله شيبسه من غير دفع" }, { en: "Keep the chips for the house", ar: "تاخد الشيبس للبيت" }, { en: "Pay half", ar: "تدفع نص" }], a: 1,
          why: { en: "A late bet is returned whether it wins or loses. It is never paid and never kept.", ar: "الرهان المتأخر بيرجع سواء كسب أو خسر. مش بيتدفع ولا بيتاخد." } },
        { q: { en: "A guest says you cleared his winning bet. What is the first thing you do?", ar: "ضيف بيقول إنك شلت رهانه الكسبان. أول حاجة تعملها إيه؟" },
          o: [{ en: "Pay him to keep him quiet", ar: "تدفعله عشان ميزعّلش" }, { en: "Argue that he is wrong", ar: "تجادله إنه غلط" }, { en: "Freeze, do not pay, call the inspector", ar: "توقّف، متدفعش، واندّي الانسبكتور" }, { en: "Ask the other players", ar: "تسأل اللاعبين التانيين" }], a: 2,
          why: { en: "You never pay a disputed bet and never argue. The inspector and the camera settle it.", ar: "عمرك ما تدفع رهان عليه خلاف وعمرك ما تجادل. الانسبكتور والكاميرا هما اللي يحسموا." } },
        { q: { en: "At handover you count the float and it is 20 short. What do you do?", ar: "في التسليم عدّيت الفلوت ولقيته ناقص 20. تعمل إيه؟" }, 
          o: [{ en: "Sign and tell the inspector later", ar: "توقّع وتقول للانسبكتور بعدين" }, { en: "Add 20 of your own", ar: "تحط 20 من جيبك" }, { en: "Say it before you sign", ar: "تقولها قبل ما توقّع" }, { en: "Recount until it matches", ar: "تعد تاني لحد ما يظبط" }], a: 2,
          why: { en: "A difference declared before signing is a procedure; after signing it is a suspicion.", ar: "الفرق اللي بتعلنه قبل التوقيع إجراء؛ بعده بيبقى شبهة." } },
        { q: { en: "Which numbers does the second dozen cover?", ar: "الدستة التانية بتغطي أنهي أرقام؟" },
          o: [{ en: "1 to 12", ar: "1 لـ 12" }, { en: "13 to 24", ar: "13 لـ 24" }, { en: "25 to 36", ar: "25 لـ 36" }, { en: "0 to 12", ar: "0 لـ 12" }], a: 1,
          why: { en: "First dozen 1-12, second 13-24, third 25-36. Each pays 2 to 1.", ar: "الأولى 1-12، التانية 13-24، التالتة 25-36. كل واحدة بتدفع 2 إلى 1." } },
        { q: { en: "How many chips is a Voisins du Zéro call?", ar: "الـ Voisins du Zéro كام شيب؟" },
          o: [{ en: "5", ar: "5" }, { en: "6", ar: "6" }, { en: "9", ar: "9" }, { en: "17", ar: "17" }], a: 2,
          why: { en: "Voisins is 9 chips over 17 numbers. Tiers is 6, Orphelins is 5.", ar: "الـ Voisins 9 شيبس على 17 رقم. الـ Tiers 6، والـ Orphelins 5." } },
        { q: { en: "What do you announce with the winning number?", ar: "بتنادي إيه مع الرقم الكسبان؟" },
          o: [{ en: "The number only", ar: "الرقم بس" }, { en: "Number, colour, odd or even, low or high, dozen and column", ar: "الرقم، اللون، فردي/زوجي، كبير/صغير، الدستة والعمود" }, { en: "Number and the player's name", ar: "الرقم واسم اللاعب" }, { en: "Number and the payout", ar: "الرقم والدفع" }], a: 1,
          why: { en: "The full call lets every player check the result and keeps disputes down.", ar: "النداء الكامل بيخلّي كل لاعب يتأكد من النتيجة وبيقلل الخلافات." } }
      ]
    },
    {
      id: "inspector",
      live: false,
      glyph: "🔍",
      minutes: 55,
      title: { en: "Inspector", ar: "انسبكتور" },
      tag: { en: "Table control", ar: "التحكم في الطاولة" },
      desc: { en: "Opening and closing tables, fills and credits, disputes, and watching the dealers.", ar: "فتح وقفل الطاولات، الفِل والكريت، الخلافات، ومتابعة الديلرز." },
      outline: [
        { en: "Opening and closing a table: float, limits card, wheel and ball check", ar: "فتح وقفل الطاولة: الفلوت، كارت الحدود، فحص العجلة والكورة" },
        { en: "Fills, credits and the drop: the paper trail", ar: "الفِل والكريت والدروب: الورق اللي يثبت كل حاجة" },
        { en: "Settling a disputed bet and calling for the camera", ar: "حسم رهان عليه خلاف والرجوع للكاميرا" },
        { en: "Watching the dealer: procedure, pace, payout errors", ar: "متابعة الديلر: الإجراء، الإيقاع، غلطات الدفع" },
        { en: "Rotation and the break list", ar: "التدوير والبريك ليست" },
        { en: "Writing the shift report and reporting incidents", ar: "كتابة تقرير الشيفت والإبلاغ عن الحوادث" }
      ]
    },
    {
      id: "manager",
      live: false,
      glyph: "🗝️",
      minutes: 60,
      title: { en: "Shift manager", ar: "شيفت مانجر" },
      tag: { en: "Floor and people", ar: "الأرض والموظفين" },
      desc: { en: "Staffing the floor, bank control, guest escalations and reading the daily numbers.", ar: "توزيع الموظفين، التحكم في البنك، تصعيدات الضيوف، وقراءة أرقام اليوم." },
      outline: [
        { en: "Planning the floor: who is on which table and when", ar: "تخطيط الأرض: مين على أنهي طاولة وامتى" },
        { en: "Bank control and chip inventory across the shift", ar: "التحكم في البنك وجرد الشيبس على مدار الشيفت" },
        { en: "Guest escalations, comps and the limits of your authority", ar: "تصعيدات الضيوف، الكومبس، وحدود صلاحيتك" },
        { en: "Reading the daily report: drop, win and hold percentage", ar: "قراءة تقرير اليوم: الدروب، الوين، ونسبة الهولد" },
        { en: "Training, appraisals and the career path on your floor", ar: "التدريب، التقييم، ومسار الكارير على أرضك" },
        { en: "Emergency procedures and incident command", ar: "إجراءات الطوارئ وقيادة الموقف" }
      ]
    }
  ]
};

window.CONTENT.depts = ['Dealers', 'Supervisors', 'Reception & Security', 'Bar', 'Slot', 'Guest Attendants'];

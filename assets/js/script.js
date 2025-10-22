const gameList = [
    {
        id: 1,
        gameName: "بازی های اکشن",
    },
    {
        id: 2,
        gameName: "بازی های رانندگی",
    },
    {
        id: 3,
        gameName: "بازی های فکری",
    },
    {
        id: 4,
        gameName: "بازی های ورزشی",
    },
    {
        id: 5,
        gameName: "بازی های امتیازی",
    },
];

const gameCategories = [
    {
        id: 1,
        parentId: 1,
        gameName: "آرش، نبرد تیر و کمان",
        image: "./assets/images/com.bnc.testarash-6afad6bf-de68-4f5c-83ef-0543861df633_512x512.webp",
        description: "آرش – کماندار افسانه‌ای!وارد دنیایی شوید که تاریکی و پلیدی، مرزهای آن را تهدید می‌کند! شما در نقش آرش کمانگیر، قهرمان اسطوره‌ای ایران، تنها امید برای مقابله با موج‌های بی‌پایان دشمنان هستید. با کمان جاودانه‌تان و مهارت‌های ویژه‌ای که در طول مسیر به دست می‌آورید، باید در برابر نیروهای شرور ایستادگی کنید و سرنوشت سرزمینتان را رقم بزنید.",
    },
    {
        id: 2,
        parentId: 1,
        gameName: "لاکی ماکارون (مسابقه دو)",
        image: "./assets/images/ir.macaroni.turtle-ae81f9e4-95de-4510-99bc-8e8ff391f148_512x512.webp",
        description: "خب بچه‌ها! داستان معروف مسابقه خرگوش و لاکپشت رو که یادتونه؟ حالا تصور کنین این ماجرا رو با یه عالمه ماکارونی، گوجه و کوفته قلقلی تجربه کنین! خرگوش مغرور، مثل همیشه میره زیر سایه درخت و چرت می‌زنه، ولی این دفعه لاکپشت ماکارونی (یا همون لاکی ماکارون ) دست به کار شده که مسابقه رو ببره!",
    },
    {
        id: 3,
        parentId: 2,
        gameName: "عشق سرعت : رقابت آنلاین ماشین ایرانی",
        image: "./assets/images/com.midopia.persian.drive-439c77cd-d269-48f9-b3e3-52df0d964db9_512x512.webp",
        description: "عشق سرعت : تجربه ای متفاوت از رانندگی و مسابقه آنلاین برای اون هایی که ماشین بازی تو خونشونه!اگه دنبال یه بازی ماشینی جدید میگردی که توش بتونی هر طور دلت میخواد ماشینت رو اسپورت کنی و تو جاده ها و مسیرهای جذاب و متنوع حریف ها و رقبا رو شکست بدی و حسابی آدرنالین خونت ترشح بشه این بازی خوراک خودته!",
    },
    {
        id: 4,
        parentId: 2,
        gameName: "رانندگی آزاد",
        image: "./assets/images/ir.ebr.freedrivecar-f152c337-a6ae-4519-805d-c0169a1c8632_512x512.webp",
        description: "با انواع ماشین های ایرانی و خارجی آزادانه در شهر رانندگی کنید و با شرکت در مسابقات و چالش ها امتیاز بگیرید.بازی رانندگی آزاد یک بازی ماشینی است که شامل انواع خودرو های ایرانی و خارجی از جمله: پراید ۱۳۱ ، پژو ۲۰۶ ،پژو   ۴۰۵  ، پژو پارس، سمند ، ال ۹۰ ، ساندرو ، لامبورگینی و  بی ام و می باشد",
    },
    {
        id: 5,
        parentId: 3,
        gameName: "پازل کوییز (حل پازل و جایزه نقدی)",
        image: "./assets/images/javial.brain.game.com.puzzlequiz2-017139eb-b771-4ded-bfee-74395ca287a5_512x512.webp",
        description: "💥 مسابقات آنلاین معمایی 💥مجموعه ای از بازیهای پازلی و معمایی گروهی و تکنفره ( کوییز  )افزایش سرعت، دقت ، تمرکزمناسب برای تمام سنین افزایش IQارتقای هوش و استعداد",
    },
    {
        id: 6,
        parentId: 3,
        gameName: "پازلستان:مجموعه بازی‌های فکری آفلاین",
        image: "./assets/images/puzzlegames.nowifipuzzles.brainpuzzlegames-77ed32ca-3ead-4023-a21a-d8b35c73be9c_512x512.webp",
        description: "حوصلت سر رفته و دنبال چالش می‌گردی؟ 🤔 دلت معما می‌خواد؟ 😏 دنبال یه بازی سرگرم‌ کننده می‌گردی که ذهنتو تقویت کنه و برات چالش بهمراه داشته باشه؟ 🧠 علاقه به گیم فکری معمایی داری؟ 🧩 پازل دوست داری؟ بازی پازلستان بهترین انتخابه برات 🎉",
    },
    {
        id: 7,
        parentId: 4,
        gameName: "تیم فوتبال، مربی برتر",
        image: "./assets/images/com.midopia.footballmanager-eca72fb9-dcf5-4111-9343-7e5c66d81083_512x512.webp",
        description: 'به عنوان یه مربی باشگاه فوتبال خودت رو مدیریت کن و به رقابت آنلاین با تیم های دیگه برو! اگه از بازی های مربیگری فوتبالی تکراری و حوصله سر بر خسته شدی "تیم فوتبال" میتونه نظرت رو عوض کنه! یه اسم خفن، یه لوگوی جذاب و یه دست لباس برای باشگاه فوتبال خودت انتخاب کن و وارد رقابت با بقیه شو',
    },
    {
        id: 8,
        parentId: 4,
        gameName: "والیبال مدرن ( لیگ ستارگان )",
        image: "./assets/images/ir.diaco.mvb2024-3f0fa6f5-a407-48ab-94fd-e7caf7467e9a_512x512.webp",
        description: "با تجربه هفت سال ساخت بازی والیبال موفق شدیم والیبالی  با گیم پلی رقابتی و جذاب با گرافیک خیره کننده را برای شما علاقه مندان بسازیم.تو والیبال مدرن می‌تونی با ستاره‌ها و اسطوره‌های والیبال دنیا تیم بسازی و در تورنومنت‌های مختلف شرکت کنی و قهرمان ایران و جهان باشی با سرویس های دقیق، اسپک های قدرتمند و دفاع های بی نقص، و ضربه های مهلک ستارگان تیم خود حریفان خود را مغلوب کنی و پیروز مسابقه بشی",
    },
    {
        id: 9,
        parentId: 5,
        gameName: "زنبورک",
        image: "./assets/images/ir.ebr.zanboorakgame-ecbfe4b0-f629-4e70-b55c-47368a1d64aa_512x512.webp",
        description: "در این بازی شما در نقش یک زنبور باید از خود در برابر حشرات خطرناکی که به سمت شما می آیند دفاع کنید.در طول بازی، شما با مواجهه با حملات متنوع و همچنین حشرات خطرناک، مواجه خواهید شد.شما در این بازی امکان استفاده از انواع اسلحه‌های مختلف را دارید تا از خود در برابر تهاجم حشرات خطرناک دفاع کنید.",
    },
    {
        id: 10,
        parentId: 5,
        gameName: "Collecting game | بازی جمع آوری",
        image: "./assets/images/com.saba.collectinggame-6bb006a1-0647-4d49-954c-3502f1b6e796_512x512.webp",
        description: "در حال حاضر 9 تا تم برای بازی داریم پس میتونی با تم مورد علاقت بازی کنی :))",
    },
];

let $ = document;
const game_categoriesContainer = $.querySelector(".game_categories");
const gamesContainer = $.querySelector(".gamesContainer");

gameListFunc();

function gameListFunc() {
    let gameDivElem, gameNameElem, gameButtonElem;
    for (let game of gameList) {
        gameDivElem = $.createElement("div");
        gameNameElem = $.createElement("span");
        gameButtonElem = $.createElement("button");

        gameDivElem.className = 'game d-flex align-items-center justify-content-between';
        gameNameElem.classList.add('game_name');
        gameButtonElem.className = 'border-0';

        gameNameElem.textContent = game.gameName;
        gameButtonElem.innerHTML = '<i class="bi bi-chevron-left"></i>';

        gameDivElem.append(gameNameElem, gameButtonElem);
        game_categoriesContainer.append(gameDivElem);

        gameDivElem.addEventListener("click", () => {
            $.querySelector("main").classList.remove("d-none");
            gameCategoryFunc(game.id, game.gameName);
        });
    };
};

function gameCategoryFunc(gameId, gameName) {
    $.querySelector("h6.title_gameCategorie").textContent = gameName;
    let mainGameCategory = gameCategories.filter(function (game) {
        return game.parentId === gameId;
    });
    gamesContainer.innerHTML = "";
    for (let gameCategory of mainGameCategory) {
        gamesContainer.insertAdjacentHTML("beforeend", `<div class="gameContact p-3" onclick=showModal(${gameCategory.id})>
                    <div class="game_image">
                        <img
                            src=${gameCategory.image} />
                    </div>
                    <p class="title">${gameCategory.gameName}</p>
                </div>`);
    };
};

function showModal(gameId) {
    $.querySelector(".madalContainer").style.cssText = "visibility:visible; opacity:1;";
    $.querySelector(".madalContainer").innerHTML = "";
    gameCategories.forEach((game) => {
        if (game.id === gameId) {
            $.querySelector(".madalContainer").insertAdjacentHTML("beforeend", ` <div class="modalContent p-3">
                    <div class="d-flex flex-row gap-4 ">
                        <div class="m_image">
                            <img src="${game.image}"/>
                        </div>
                        <div class="m_title">
                            <h6 class="game_title fs-4">${game.gameName}</h6>
                            <button class="btn_download mt-4">دانلود</button>
                        </div>
                    </div>
                    <div class="game_description mt-4">
                        <h6>درباره برنامه</h6>
                        <p>
                            ${game.description}
                        </p>
                    </div>
                    <button class="close_btn" onclick=closeModal()><i class="bi bi-x-lg"></i></button>
                </div>`);
        };
    });
};

function closeModal() {
    $.querySelector(".madalContainer").style.cssText = "visibility:hidden; opacity:0;";
};

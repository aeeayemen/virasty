const INITIAL_SETTINGS = {
  logo_path: 'assets/virasty-logo.png',
  next_logo_path: 'assets/virasty-next-logo.png',
  favicon_path: 'assets/virasty-logo.png',
  virasty_url: 'https://virasty.com',
  preloader_enabled: 1
};

const INITIAL_PLATFORMS = [
  { slug: 'android', icon_class: 'fa-brands fa-android', sort_order: 1, is_active: 1 },
  { slug: 'ios', icon_class: 'fa-brands fa-apple', sort_order: 2, is_active: 1 },
  { slug: 'web', icon_class: 'fa-solid fa-globe', sort_order: 3, is_active: 1 }
];

const INITIAL_CARDS = [
  {
    platform_slug: 'android',
    title_key: 'card_main_title',
    meta_key: 'card_main_meta',
    icon_path: 'assets/virasty-logo.png',
    is_alt_style: 0,
    sort_order: 1,
    links: [
      { store_name_key: 'dl_direct', icon_class: 'fa-solid fa-download', url: 'https://dl.virasty.com/app', badge_key: 'APK', button_style: 'primary-dl', is_disabled: 0, sort_order: 1 },
      { store_name_key: 'dl_google_play', icon_class: 'fa-brands fa-google-play', url: 'https://play.google.com/store/apps/details?id=com.virasty.app', badge_key: 'dl_unavailable', button_style: 'default', is_disabled: 1, sort_order: 2 },
      { store_name_key: 'CafeBazaar', icon_class: 'fa-solid fa-bag-shopping', url: 'https://cafebazaar.ir/app/com.virasty.app/', badge_key: 'dl_store', button_style: 'default', is_disabled: 0, sort_order: 3 },
      { store_name_key: 'AppGallery', icon_class: 'fa-solid fa-store', url: 'https://appgallery.huawei.com/app/C113885545', badge_key: 'Huawei', button_style: 'default', is_disabled: 0, sort_order: 4 }
    ]
  },
  {
    platform_slug: 'android',
    title_key: 'card_next_title',
    meta_key: 'card_next_meta',
    icon_path: 'assets/virasty-next-logo.png',
    is_alt_style: 1,
    sort_order: 2,
    links: [
      { store_name_key: 'dl_direct', icon_class: 'fa-solid fa-download', url: 'https://dl.virasty.com/next', badge_key: 'APK', button_style: 'primary-dl', is_disabled: 0, sort_order: 1 },
      { store_name_key: 'dl_google_play', icon_class: 'fa-brands fa-google-play', url: 'https://play.google.com/store/apps/details?id=com.virasty.appr&pcampaignid=web_share', badge_key: 'dl_unavailable', button_style: 'default', is_disabled: 1, sort_order: 2 },
      { store_name_key: 'Myket', icon_class: 'fa-solid fa-bag-shopping', url: 'https://myket.ir/app/com.virasty.appr', badge_key: 'dl_store', button_style: 'default', is_disabled: 0, sort_order: 3 }
    ]
  },
  {
    platform_slug: 'ios',
    title_key: 'card_ios_title',
    meta_key: 'card_ios_meta',
    icon_path: 'assets/virasty-logo.png',
    is_alt_style: 0,
    sort_order: 1,
    links: [
      { store_name_key: 'SibIrani', icon_class: 'fa-solid fa-bag-shopping', url: 'https://sibirani.com/apps/virasty-com/', badge_key: 'dl_ios_store', button_style: 'default', is_disabled: 0, sort_order: 1 },
      { store_name_key: 'SibApp', icon_class: 'fa-solid fa-store', url: 'https://sibapp.com/applications/Virasty', badge_key: 'dl_ios_store', button_style: 'default', is_disabled: 0, sort_order: 2 },
      { store_name_key: 'Anardoni', icon_class: 'fa-solid fa-bag-shopping', url: 'https://anardoni.com/ios/app/comvirastyios', badge_key: 'dl_ios_store', button_style: 'default', is_disabled: 0, sort_order: 3 },
      { store_name_key: 'iApps', icon_class: 'fa-solid fa-mobile-screen-button', url: 'https://app.iapps.ir/i/93353269', badge_key: 'dl_ios_store', button_style: 'default', is_disabled: 0, sort_order: 4 },
      { store_name_key: 'dl_pwa_ios', icon_class: 'fa-solid fa-download', url: 'https://virasty.com/pwa/ios', badge_key: 'dl_install_badge', button_style: 'zomia-primary-dl', is_disabled: 0, sort_order: 5 }
    ]
  },
  {
    platform_slug: 'web',
    title_key: 'card_web_title',
    meta_key: 'card_web_meta',
    icon_path: 'assets/virasty-logo.png',
    is_alt_style: 0,
    sort_order: 1,
    links: [
      { store_name_key: 'dl_direct_install', icon_class: 'fa-solid fa-download', url: 'https://virasty.com/pwa', badge_key: 'PWA', button_style: 'zomia-primary-dl', is_disabled: 0, sort_order: 1 },
      { store_name_key: 'dl_web_version', icon_class: 'fa-solid fa-globe', url: 'https://virasty.com', badge_key: 'virasty.com', button_style: 'default', is_disabled: 0, sort_order: 2 }
    ]
  }
];

const INITIAL_SCREENSHOTS = [
  { screen_type: 'feed', title_key: 'shot1_cap_title', desc_key: 'shot1_cap_desc', image_path: null, sort_order: 1, is_active: 1 },
  { screen_type: 'trends', title_key: 'shot2_cap_title', desc_key: 'shot2_cap_desc', image_path: null, sort_order: 2, is_active: 1 },
  { screen_type: 'profile', title_key: 'shot3_cap_title', desc_key: 'shot3_cap_desc', image_path: null, sort_order: 3, is_active: 1 },
  { screen_type: 'messages', title_key: 'shot4_cap_title', desc_key: 'shot4_cap_desc', image_path: null, sort_order: 4, is_active: 1 },
  { screen_type: 'notifications', title_key: 'shot5_cap_title', desc_key: 'shot5_cap_desc', image_path: null, sort_order: 5, is_active: 1 }
];

const INITIAL_TRANSLATIONS = [
  ['page_title_android', 'general', 'نزّل فیراستي — أندرويد', 'دانلود ویراستی — اندروید', 'Download Virasty — Android'],
  ['page_title_ios', 'general', 'نزّل فیراستي — iOS', 'دانلود ویراستی — iOS', 'Download Virasty — iOS'],
  ['page_title_web', 'general', 'نزّل فیراستي — الويب وسطح المكتب', 'دانلود ویراستی — وب و دسکتاپ', 'Download Virasty — Web & Desktop'],
  ['brand_name', 'general', 'الفيراستي', 'ویراستی', 'Virasty'],
  ['brand_short', 'general', 'فیراستي', 'ویراستی', 'Virasty'],
  ['nav_android', 'general', 'أندرويد', 'اندروید', 'Android'],
  ['nav_ios', 'general', 'iOS', 'iOS', 'iOS'],
  ['nav_web', 'general', 'الويب وسطح المكتب', 'وب و دسکتاپ', 'Web & Desktop'],
  ['nav_cta', 'general', 'فتح فيراستي', 'ورود به ویراستی', 'Open Virasty'],
  ['hero_badge_android', 'hero', 'الإصدار الرسمي لنظام أندرويد', 'نسخه رسمی سیستم‌عامل اندروید', 'Official Android Release'],
  ['hero_badge_ios', 'hero', 'الإصدار الرسمي لنظام iOS', 'نسخه رسمی سیستم‌عامل iOS', 'Official iOS Release'],
  ['hero_badge_web', 'hero', 'نسخة الويب وسطح المكتب', 'نسخه وب و دسکتاپ', 'Web & Desktop Edition'],
  ['hero_title_android_html', 'hero', 'نزّل <a href="https://virasty.com" target="_blank" rel="noopener noreferrer">الفيراستي</a> الآن على هاتفك', 'هم‌اکنون <a href="https://virasty.com" target="_blank" rel="noopener noreferrer">ویراستی</a> را روی گوشی خود نصب کنید', 'Download <a href="https://virasty.com" target="_blank" rel="noopener noreferrer">Virasty</a> on Your Phone Now'],
  ['hero_title_ios_html', 'hero', 'نزّل <a href="https://virasty.com" target="_blank" rel="noopener noreferrer">الفيراستي</a> على الآيفون والآيباد', 'دانلود <a href="https://virasty.com" target="_blank" rel="noopener noreferrer">ویراستی</a> برای آیفون و آیپد', 'Get <a href="https://virasty.com" target="_blank" rel="noopener noreferrer">Virasty</a> on iPhone & iPad'],
  ['hero_title_web_html', 'hero', 'استخدم <a href="https://virasty.com" target="_blank" rel="noopener noreferrer">الفيراستي</a> من أي متصفح', 'استفاده از <a href="https://virasty.com" target="_blank" rel="noopener noreferrer">ویراستی</a> در هر مرورگر', 'Use <a href="https://virasty.com" target="_blank" rel="noopener noreferrer">Virasty</a> From Any Browser'],
  ['hero_desc_html', 'hero', '<a href="https://virasty.com" target="_blank" rel="noopener noreferrer">الفيراستي</a> عبارة عن شبكة اجتماعية ذات إمكانيات متنوعة لنشر المحتوى و<b>التلخيص التفاعلي</b> (المدونات الصغيرة). منصة لنشر محتوى قصير وجذاب وفعال يهدف إلى <b>التواصل المباشر</b> مع الأشخاص والمشاهير والمسؤولين والمنظمات والعلامات التجارية مع بعضهم البعض.', '<a href="https://virasty.com" target="_blank" rel="noopener noreferrer">ویراستی</a> یک شبکه اجتماعی با امکانات متنوع برای انتشار محتوا و <b>میکروبلاگینگ تعاملی</b> است؛ بستری برای انتشار محتوای کوتاه، جذاب و مؤثر با هدف <b>ارتباط مستقیم</b> میان مردم، چهره‌ها، مسئولان، سازمان‌ها و برندها.', '<a href="https://virasty.com" target="_blank" rel="noopener noreferrer">Virasty</a> is a social network with versatile capabilities for content publishing and <b>interactive microblogging</b> — a platform for short, engaging posts built for <b>direct communication</b> among people, public figures, organizations, and brands.'],
  ['hero_cta_android', 'hero', 'تحميل لأندرويد', 'دانلود برای اندروید', 'Download for Android'],
  ['hero_cta_ios', 'hero', 'تحميل لـ iOS', 'دانلود برای iOS', 'Download for iOS'],
  ['hero_cta_web', 'hero', 'التثبيت والوصول', 'نصب و دسترسی', 'Install & Access'],
  ['btn_explore_app', 'hero', 'استعراض التطبيق', 'مشاهده رابط برنامه', 'Preview App'],
  ['phone_card1_author_android', 'hero', 'الفيراستي الرسمي', 'ویراستی رسمی', 'Virasty Official'],
  ['phone_card1_text_android', 'hero', 'تواصل مباشر، مدونات قصيرة تفاعلية، ومتابعة فورية لأهم الأحداث والشخصيات.', 'ارتباط مستقیم، میکروبلاگ‌های تعاملی و پیگیری لحظه‌ای مهم‌ترین رویدادها و چهره‌ها.', 'Direct messaging, interactive microblogs, and real-time updates from key events and voices.'],
  ['phone_media_android', 'hero', 'منصة التواصل الاجتماعي الحديثة', 'پلتفرم ارتباط اجتماعی مدرن', 'Modern Social Microblogging'],
  ['phone_card2_text_android', 'hero', 'تجربة أسرع وأخف مع واجهة عصرية ومتوفرة للتنزيل المباشر وعبر المتاجر المعتمدة.', 'تجربه‌ای سریع‌تر و سبک‌تر با رابط کاربری مدرن، آماده دانلود مستقیم و از فروشگاه‌های معتبر.', 'Faster, lighter experience with a modern UI available via direct APK and official stores.'],
  ['phone_cta_android', 'hero', 'اختر نسخة الأندرويد المناسبة', 'انتخاب نسخه مناسب اندروید', 'Choose Your Android Version'],
  ['phone_card1_author_ios', 'hero', 'الفيراستي على iOS', 'ویراستی در iOS', 'Virasty for iOS'],
  ['phone_card1_text_ios', 'hero', 'متاح عبر المتاجر المعتمدة أو من خلال تثبيت نسخة الويب التقدمية PWA مباشرة على الشاشة الرئيسية.', 'قابل دریافت از فروشگاه‌های معتبر یا از طریق نصب مستقیم نسخه وب‌اپلیکیشن (PWA) روی صفحه اصلی.', 'Available through trusted iOS stores or by installing the Progressive Web App (PWA) to your home screen.'],
  ['phone_media_ios', 'hero', 'تجربة سلسة لأجهزة الآيفون والآيباد', 'تجربه‌ای روان برای آیفون و آیپد', 'Smooth Experience for iPhone & iPad'],
  ['phone_card2_author_ios', 'hero', 'إصدار PWA', 'نسخه PWA', 'PWA Edition'],
  ['phone_card2_text_ios', 'hero', 'تجربة متكاملة وسريعة على متصفح Safari لأجهزة iOS 13 وما فوق.', 'تجربه‌ای کامل و سریع در مرورگر Safari برای iOS 13 و بالاتر.', 'Fast, full-featured experience in Safari for iOS 13 and newer.'],
  ['phone_cta_ios', 'hero', 'اختر وسيلة التثبيت لـ iOS', 'انتخاب روش نصب برای iOS', 'Choose iOS Install Method'],
  ['phone_card1_author_web', 'hero', 'نسخة الويب', 'نسخه وب', 'Web Version'],
  ['phone_card1_text_web', 'hero', 'تصفح فوري من الحاسوب أو أي متصفح حديث بدون الحاجة لتحميل ملفات إضافية.', 'مرور فوری از رایانه یا هر مرورگر مدرن بدون نیاز به دانلود فایل اضافه.', 'Browse instantly from your computer or any modern browser with zero extra downloads.'],
  ['phone_media_web', 'hero', 'وصول مباشر من جميع المتصفحات', 'دسترسی مستقیم از همه مرورگرها', 'Instant Access on Any Browser'],
  ['phone_card2_author_web', 'hero', 'التثبيت المباشر', 'نصب مستقیم', 'Direct Install'],
  ['phone_card2_text_web', 'hero', 'ثبّت تطبيق الويب على سطح المكتب لتجربة سريعة ومستقلة.', 'وب‌اپلیکیشن را روی دسکتاپ نصب کنید تا تجربه‌ای سریع و مستقل داشته باشید.', 'Install the web app on your desktop for a fast, standalone experience.'],
  ['phone_cta_web', 'hero', 'افتح أو ثبّت الآن', 'باز کردن یا نصب فوری', 'Open or Install Now'],
  ['dl_subtitle', 'downloads', 'التنزيل حسب المنصة', 'دانلود بر اساس پلتفرم', 'Download by Platform'],
  ['dl_title_android', 'downloads', 'أندرويد ( ‎۵.۱+‎ )', 'اندروید ( ۵.۱+ )', 'Android ( 5.1+ )'],
  ['dl_caption_android', 'downloads', 'اختر المنصة أو حمل تطبيق فيراستي لأجهزة أندرويد من الروابط الرسمية التالية', 'پلتفرم را انتخاب کنید یا اپلیکیشن ویراستی برای اندروید را از لینک‌های رسمی زیر دریافت کنید', 'Select a platform or download Virasty for Android from the official links below'],
  ['dl_title_ios', 'downloads', 'iOS ( 13+ )', 'iOS ( 13+ )', 'iOS ( 13+ )'],
  ['dl_caption_ios', 'downloads', 'حمل تطبيق فيراستي لأجهزة iPhone و iPad من المتاجر الرسمية أو عبر PWA', 'اپلیکیشن ویراستی برای آیفون و آیپد را از فروشگاه‌های معتبر یا نسخه PWA دریافت کنید', 'Download Virasty for iPhone and iPad from trusted stores or via PWA'],
  ['dl_title_web', 'downloads', 'الويب وسطح المكتب', 'وب و دسکتاپ', 'Web & Desktop'],
  ['dl_caption_web', 'downloads', 'افتح نسخة الويب مباشرة أو قم بالتثبيت السريع على جهازك', 'نسخه وب را مستقیماً باز کنید یا به سرعت روی دستگاه خود نصب نمایید', 'Open the web version directly or install it quickly on your device'],
  ['card_main_title', 'downloads', 'فیراستي', 'ویراستی', 'Virasty'],
  ['card_main_meta', 'downloads', 'النسخة الأساسية — أندرويد 5.1 فأحدث', 'نسخه اصلی — اندروید 5.1 و بالاتر', 'Main Edition — Android 5.1 and higher'],
  ['card_next_title', 'downloads', 'فیراستي Next', 'ویراستی Next', 'Virasty Next'],
  ['card_next_meta', 'downloads', 'النسخة الحديثة — أندرويد 5.1 فأحدث', 'نسخه مدرن — اندروید 5.1 و بالاتر', 'Modern Edition — Android 5.1 and higher'],
  ['card_ios_title', 'downloads', 'فیراستي — iOS', 'ویراستی — iOS', 'Virasty — iOS'],
  ['card_ios_meta', 'downloads', 'متوافق مع iOS 13 فأحدث', 'سازگار با iOS 13 و بالاتر', 'Compatible with iOS 13 and higher'],
  ['card_web_title', 'downloads', 'فیراستي — الويب وسطح المكتب', 'ویراستی — وب و دسکتاپ', 'Virasty — Web & Desktop'],
  ['card_web_meta', 'downloads', 'وصول فوري عبر المتصفح أو تطبيق PWA', 'دسترسی فوری از مرورگر یا اپلیکیشن PWA', 'Instant access via browser or PWA app'],
  ['dl_direct', 'downloads', 'التنزيل مباشرة', 'دانلود مستقیم', 'Direct Download'],
  ['dl_google_play', 'downloads', 'تطبيقات Google', 'گوگل پلی', 'Google Play'],
  ['dl_unavailable', 'downloads', 'غير متاح مؤقتاً', 'موقتاً ناموجود', 'Temporarily Unavailable'],
  ['dl_store', 'downloads', 'المتجر', 'فروشگاه', 'Store'],
  ['dl_ios_store', 'downloads', 'متجر iOS', 'فروشگاه iOS', 'iOS Store'],
  ['dl_pwa_ios', 'downloads', 'إصدار PWA', 'نسخه PWA', 'PWA Version'],
  ['dl_install_badge', 'downloads', 'تثبيت مباشر', 'نصب مستقیم', 'Direct Install'],
  ['dl_direct_install', 'downloads', 'التثبيت المباشر', 'نصب مستقیم', 'Direct Install'],
  ['dl_web_version', 'downloads', 'نسخة الويب', 'نسخه وب', 'Web Version'],
  ['shots_subtitle', 'screenshots', 'لقطات من داخل التطبيق', 'نماهایی از داخل برنامه', 'Inside the App'],
  ['shots_title', 'screenshots', 'استعراض واجهة فيراستي', 'مرور رابط کاربری ویراستی', 'Explore the Virasty Interface'],
  ['shots_caption', 'screenshots', 'تصفح أبرز شاشات التطبيق وتجربة الاستخدام العصرية بتمرير سلس', 'مهم‌ترین صفحات برنامه و تجربه کاربری مدرن را با پیمایش روان ببینید', 'Browse key app screens and our modern user experience with smooth sliding'],
  ['shot1_author', 'screenshots', 'فيراستي الرسمي', 'ویراستی رسمی', 'Virasty Official'],
  ['shot1_text1', 'screenshots', 'أهلاً بكم في التحديث الجديد لتطبيق فيراستي — سرعة أعلى وتجربة تصفح أفضل.', 'به نسخه جدید اپلیکیشن ویراستی خوش آمدید — سرعت بیشتر و تجربه مرور بهتر.', 'Welcome to the new Virasty update — faster performance and a cleaner feed.'],
  ['shot1_media', 'screenshots', 'إطلاق الإصدار الحديث 2026', 'انتشار نسخه جدید 2026', '2026 Modern Release'],
  ['shot1_author2', 'screenshots', 'أحمد التقني', 'امیر فناوری', 'Alex Tech'],
  ['shot1_text2', 'screenshots', 'المدونات الصغيرة على فيراستي تجمع الخبر والمناقشة في مكان واحد.', 'میکروبلاگ‌های ویراستی خبر و گفت‌وگو را در یک جا گرد هم می‌آورند.', 'Microblogs on Virasty bring breaking news and discussion together.'],
  ['shot1_cap_title', 'screenshots', 'الخط الزمني التفاعلي', 'خط زمانی تعاملی', 'Interactive Timeline'],
  ['shot1_cap_desc', 'screenshots', 'تابع المنشورات القصيرة وتفاعل معها لحظياً', 'پست‌های کوتاه را دنبال کنید و لحظه‌ای تعامل داشته باشید', 'Follow short posts and engage in real time'],
  ['shot2_top', 'screenshots', 'الترندات', 'ترندها', 'Trends'],
  ['shot2_head', 'screenshots', 'الأكثر تداولاً اليوم', 'داغ‌ترین‌های امروز', 'Trending Today'],
  ['shot2_sub', 'screenshots', 'تغطية مباشرة لأهم الوسوم والأحداث التقنية والاجتماعية.', 'پوشش زنده مهم‌ترین هشتگ‌ها و رویدادهای فناوری و اجتماعی.', 'Live coverage of top hashtags, tech updates, and social topics.'],
  ['shot2_tag1', 'screenshots', '#أخبار_التقنية', '#اخبار_فناوری', '#TechNews'],
  ['shot2_tag2', 'screenshots', '#فيراستي_الجديد', '#ویراستی_جدید', '#NewVirasty'],
  ['shot2_tag3', 'screenshots', '#الرياضة_اليوم', '#ورزش_امروز', '#SportsToday'],
  ['shot2_tag4', 'screenshots', '#ريادة_الأعمال', '#کارآفرینی', '#Startups'],
  ['shot2_tag5', 'screenshots', '#الذكاء_الاصطناعي', '#هوش_مصنوعی', '#AI'],
  ['shot2_cap_title', 'screenshots', 'الوسوم والرائج الآن', 'هشتگ‌ها و ترندهای روز', 'Hashtags & Trends'],
  ['shot2_cap_desc', 'screenshots', 'اكتشف أبرز المواضيع المتداولة والوسوم النشطة', 'مهم‌ترین موضوعات داغ و هشتگ‌های فعال را کشف کنید', 'Discover trending topics and active conversations'],
  ['shot3_top', 'screenshots', 'الملف الشخصي', 'پروفایل', 'Profile'],
  ['shot3_name', 'screenshots', 'حساب فيراستي', 'حساب ویراستی', 'Virasty Account'],
  ['shot3_meta', 'screenshots', '@virasty_official · متابعون 125K', '@virasty_official · 125K دنبال‌کننده', '@virasty_official · 125K Followers'],
  ['shot3_bio', 'screenshots', 'منصة التواصل المباشر بين الأفراد وصناع المحتوى والعلامات التجارية.', 'بستر ارتباط مستقیم میان افراد، تولیدکنندگان محتوا و برندها.', 'Direct communication platform for individuals, creators, and brands.'],
  ['shot3_posts', 'screenshots', '1.2K منشور', '1.2K ویراست', '1.2K Posts'],
  ['shot3_followers', 'screenshots', '125K متابع', '125K دنبال‌کننده', '125K Followers'],
  ['shot3_pinned', 'screenshots', 'منشور مثبت', 'پست سنجاق‌شده', 'Pinned Post'],
  ['shot3_pinned_text', 'screenshots', 'تابعوا آخر التحديثات عبر النسخة الرسمية.', 'آخرین به‌روزرسانی‌ها را از نسخه رسمی دنبال کنید.', 'Follow the latest updates on the official release.'],
  ['shot3_cap_title', 'screenshots', 'صفحة الملف الشخصي', 'صفحه پروفایل کاربری', 'User Profile'],
  ['shot3_cap_desc', 'screenshots', 'تنظيم أنيق للمنشورات والمتابعين والهوية الموثقة', 'چیدمان منظم پست‌ها، دنبال‌کنندگان و نشان تایید رسمی', 'Clean layout for posts, followers, and verified identity'],
  ['shot4_top', 'screenshots', 'الرسائل', 'پیام‌ها', 'Messages'],
  ['shot4_m1', 'screenshots', 'مرحباً! هل جربت التحديث الجديد لتطبيق فيراستي؟', 'سلام! آپدیت جدید ویراستی را امتحان کردی؟', 'Hey! Have you tried the new Virasty update?'],
  ['shot4_m2', 'screenshots', 'نعم، السرعة والتصميم رائعان جداً!', 'بله، سرعت و طراحی‌اش فوق‌العاده شده!', 'Yes, the speed and design look awesome!'],
  ['shot4_m3', 'screenshots', 'ممتاز، سأشاركك رابط المقال الآن.', 'عالیه، الان لینک مقاله را برایت می‌فرستم.', 'Great, I will share the article link now.'],
  ['shot4_m4', 'screenshots', 'في الانتظار، شكراً لك.', 'منتظرم، ممنون از تو.', 'Waiting for it, thanks!'],
  ['shot4_team', 'screenshots', 'فريق التحرير', 'تیم تحریریه', 'Editorial Team'],
  ['shot4_team_msg', 'screenshots', 'أهلاً! البث المباشر يبدأ خلال 15 دقيقة.', 'سلام! پخش زنده تا ۱۵ دقیقه دیگر شروع می‌شود.', 'Hi! The live stream starts in 15 minutes.'],
  ['shot4_cap_title', 'screenshots', 'الرسائل المباشرة', 'پیام‌های مستقیم', 'Direct Messages'],
  ['shot4_cap_desc', 'screenshots', 'تواصل خاص وسريع مع الأصدقاء وصناع المحتوى', 'گفت‌وگوی خصوصی و سریع با دوستان و تولیدکنندگان محتوا', 'Fast, private chat with friends and creators'],
  ['shot5_top', 'screenshots', 'الإشعارات', 'اعلان‌ها', 'Notifications'],
  ['shot5_n1_t', 'screenshots', 'إعجابات جديدة', 'پسندهای جدید', 'New Likes'],
  ['shot5_n1_d', 'screenshots', 'أعجب 45 شخصاً بمنشورك الأخير.', '۴۵ نفر ویراست اخیر شما را پسندیدند.', '45 people liked your recent post.'],
  ['shot5_n2_t', 'screenshots', 'متابعون جدد', 'دنبال‌کنندگان جدید', 'New Followers'],
  ['shot5_n2_d', 'screenshots', 'بدأ 12 حساباً جديداً بمتابعتك اليوم.', 'امروز ۱۲ حساب جدید شما را دنبال کردند.', '12 new accounts followed you today.'],
  ['shot5_n3_t', 'screenshots', 'إعادة نشر', 'بازنشر', 'Reposts'],
  ['shot5_n3_d', 'screenshots', 'أعاد فريق التقنية نشر تدوينتك الأخيرة.', 'تیم فناوری ویراست اخیر شما را بازنشر کرد.', 'Tech Team reposted your latest update.'],
  ['shot5_cap_title', 'screenshots', 'التنبيهات الفورية', 'اعلان‌های لحظه‌ای', 'Real-Time Alerts'],
  ['shot5_cap_desc', 'screenshots', 'إشعارات ذكية للتفاعلات والردود والمتابعات', 'هشدارهای هوشمند برای واکنش‌ها، پاسخ‌ها و دنبال‌کنندگان', 'Smart notifications for likes, replies, and follows'],
  ['footer_copy', 'footer', '© 2026 الفيراستي — جميع الحقوق محفوظة', '© 2026 ویراستی — تمامی حقوق محفوظ است', '© 2026 Virasty — All rights reserved']
];

module.exports = {
  INITIAL_SETTINGS,
  INITIAL_PLATFORMS,
  INITIAL_CARDS,
  INITIAL_SCREENSHOTS,
  INITIAL_TRANSLATIONS
};

// Languages for people who live in our countries but read another language.
// Order of every row: tr | uk | ar | zh
export const MORE = `
GR|Yunanistan|Греція|اليونان|希腊
NL|Hollanda|Нідерланди|هولندا|荷兰
BE|Belçika|Бельгія|بلجيكا|比利时
DE|Almanya|Німеччина|ألمانيا|德国
PL|Polonya|Польща|بولندا|波兰
RO|Romanya|Румунія|رومانيا|罗马尼亚
UK|Birleşik Krallık|Велика Британія|المملكة المتحدة|英国
pickCountry|Nerede alışveriş yapıyorsun?|Де ти робиш покупки?|أين تتسوق؟|你在哪个国家购物？
pickLang|Dil|Мова|اللغة|语言
start|Başla|Почати|ابدأ|开始
startNote|Puanlar bilgi içindir, tıbbi tavsiye değildir. Alerjin varsa her zaman ambalajı oku.|Оцінки мають інформаційний характер і не є медичною порадою. Якщо маєш алергію, завжди читай упаковку.|الدرجات للمعلومات فقط وليست نصيحة طبية. عند وجود حساسية، اقرأ العبوة دائمًا.|评分仅供参考，不是医疗建议。如有过敏，请务必阅读包装。
food|Gıda|Їжа|الطعام|食品
beauty|Kozmetik|Косметика|التجميل|美妆
scan|Tara|Сканер|مسح|扫描
search|Ara|Пошук|بحث|搜索
profile|Profil|Профіль|الملف|我的
excellent|Çok iyi|Відмінно|ممتاز|优秀
good|İyi|Добре|جيد|良好
fair|Orta|Середньо|متوسط|一般
poor|Zayıf|Погано|ضعيف|较差
bad|Çok zayıf|Дуже погано|ضعيف جدًا|很差
noScore|Puan yok|Без оцінки|بلا درجة|无评分
why_missing|Puan için yeterli veri yok. Tahmin yürütmüyoruz.|Для оцінки бракує даних. Ми не вгадуємо.|لا توجد بيانات كافية لإعطاء درجة. نحن لا نخمّن.|数据不足，无法评分。我们不做猜测。
why_implausible|Kayıtlı değerler birbiriyle uyuşmuyor, bu yüzden puan vermiyoruz. Ambalajı kontrol et.|Збережені значення не сходяться, тому ми не даємо оцінки. Перевір упаковку.|القيم المسجلة غير متسقة، لذلك لا نعطي درجة. راجع العبوة.|已存的数值互相矛盾，因此不评分。请查看包装。
why_alcohol|Alkole puan vermiyoruz.|Ми не оцінюємо алкоголь.|لا نقيّم الكحول.|我们不对酒类评分。
why_baby|Bebek mamalarının kuralları farklıdır, burada puanlanmaz.|Дитяче харчування має власні правила, тут ми його не оцінюємо.|لأغذية الأطفال قواعدها الخاصة، ولا نقيّمها هنا.|婴儿食品有单独的规定，这里不评分。
why_supplement|Takviyelere puan vermiyoruz.|Ми не оцінюємо харчові добавки в капсулах і порошках.|لا نقيّم المكملات الغذائية.|我们不对营养补充剂评分。
why_prepare|Bunu evde hazırlıyorsun, puan nasıl yaptığına bağlı olurdu.|Це готують удома, тож оцінка залежить від способу приготування.|هذا المنتج يُحضَّر في المنزل، والدرجة تعتمد على طريقة تحضيره.|这种产品需要自己冲调或烹制，评分取决于做法。
why_unreadable|Puan verecek kadar içeriği tanıyamadık.|Ми розпізнали замало інгредієнтів, щоб дати оцінку.|لم نتعرف على مكونات كافية لإعطاء درجة.|能识别的成分太少，无法评分。
whyScore|Neden bu puan|Чому така оцінка|لماذا هذه الدرجة|评分原因
startsAt|100'den başlıyoruz|Починаємо зі 100|نبدأ من 100|从 100 分开始
per100g|100 g'da|на 100 г|لكل 100 غ|每 100 克
per100ml|100 ml'de|на 100 мл|لكل 100 مل|每 100 毫升
sugars|Şeker|Цукри|السكريات|糖
satfat|Doymuş yağ|Насичені жири|الدهون المشبعة|饱和脂肪
salt|Tuz|Сіль|الملح|盐
energy|Kalori|Калорії|السعرات الحرارية|热量
fibre|Lif|Клітковина|الألياف|膳食纤维
protein|Protein|Білки|البروتين|蛋白质
fat|Yağ|Жири|الدهون|脂肪
additives|Uyarısı olan katkılar|Добавки із застереженням|مضافات عليها تحذير|有警示的添加剂
sweeteners|Tatlandırıcılar|Підсолоджувачі|المحلّيات|甜味剂
allergens|Koku alerjenleri|Ароматичні алергени|مسببات حساسية العطور|香料过敏原
perfume|Parfüm|Парфум|العطر|香精
restricted|Kısıtlı içerikler|Обмежені інгредієнти|مكونات مقيّدة|受限成分
prohibited|AB'de yasak|Заборонено в ЄС|محظور في الاتحاد الأوروبي|欧盟禁用
low|düşük|низько|منخفض|低
mid|orta|середньо|متوسط|中
high|yüksek|високо|مرتفع|高
partial|İçindekiler listesi eksik, katkıları bilmiyoruz. Puan geçicidir ve en fazla 79 olabilir.|Список інгредієнтів відсутній, тож добавки невідомі. Оцінка тимчасова і не перевищує 79.|قائمة المكونات ناقصة، لذلك لا نعرف المضافات. الدرجة مؤقتة ولا تتجاوز 79.|缺少配料表，添加剂情况不明。此为临时评分，最高 79 分。
bannedNote|Listede artık AB'de yasak olan bir içerik var. Kayıt eski olabilir: ambalajla karşılaştır.|У списку є інгредієнт, який тепер заборонений у ЄС. Запис може бути старим: порівняй з упаковкою.|تحتوي القائمة على مكوّن أصبح محظورًا في الاتحاد الأوروبي. قد يكون السجل قديمًا: قارنه بالعبوة.|成分表中有一种欧盟现已禁用的成分。记录可能已过时，请与包装核对。
doseNote|Etiketler miktar yazmaz. "Kısıtlı", yasanın bir sınır koyduğu anlamına gelir, ürünün sınırı aştığı anlamına gelmez.|На етикетці немає кількості. «Обмежений» означає, що закон встановлює межу, а не що продукт її перевищує.|لا تذكر الملصقات الكميات. كلمة «مقيّد» تعني أن القانون يضع حدًا، لا أن هذا المنتج يتجاوزه.|标签不标示含量。“受限”表示法律设有上限，并不表示该产品超标。
ingredients|İçindekiler|Інгредієнти|المكونات|成分
allAdditives|Katkı maddeleri|Харчові добавки|المضافات|添加剂
risk_h|EFSA'ya göre birçok kişi güvenli alımı aşabilir|За оцінкою EFSA, багато людей може перевищувати безпечну норму|وجدت EFSA أن كثيرًا من الناس قد يتجاوزون الكمية الآمنة|EFSA 发现许多人可能超过安全摄入量
risk_m|EFSA'ya göre bazı kişiler güvenli alımı aşabilir|За оцінкою EFSA, частина людей може перевищувати безпечну норму|وجدت EFSA أن بعض الناس قد يتجاوزون الكمية الآمنة|EFSA 发现部分人可能超过安全摄入量
risk_n|EFSA değerlendirmesinde sorun görülmedi|EFSA не виявила підстав для занепокоєння|لا مخاوف في تقييم EFSA|EFSA 评估未发现问题
risk_x|AB'de artık gıdada kullanılamaz|Більше не дозволено в їжі в ЄС|لم يعد مسموحًا به في الأغذية في الاتحاد الأوروبي|欧盟已不允许用于食品
risk_none|Risk değerlendirmesi elimizde yok, bu yüzden puana katılmıyor|У нас немає оцінки ризику, тому це не враховується|ليس لدينا تقييم للمخاطر، لذلك لا يُحتسب|我们没有风险评级，因此不计入评分
source|Kaynak|Джерело|المصدر|来源
better|Aynı kategoride daha iyi seçenekler|Кращі варіанти в цій категорії|خيارات أفضل من الفئة نفسها|同类中更好的选择
betterNote|{c} verilerinde kayıtlı. Senin marketinde olup olmadığını bilemeyiz.|Є в даних для країни: {c}. Ми не знаємо, чи є вони у твоєму магазині.|موجودة في بيانات: {c}. لا نعرف إن كانت متوفرة في متجرك.|出现在{c}的数据中。我们无法确定你的商店是否有售。
save|Kaydet|Зберегти|حفظ|收藏
saved|Kaydedildi|Збережено|محفوظ|已收藏
fix|Bilgileri düzelt|Виправити дані|تصحيح البيانات|更正信息
fromTwin|Bu değerler aynı ürünün başka bir ambalajından alındı. Seninkini kontrol et.|Ці значення взято з такого самого продукту в іншій упаковці. Перевір свою.|هذه القيم من المنتج نفسه في عبوة أخرى. تحقق من عبوتك.|这些数值来自同一产品的另一种包装，请核对你的包装。
fromKind|Bu gıda için tipik değerler, senin ambalajından alınmadı.|Типові значення для цього продукту, не з твоєї упаковки.|قيم نموذجية لهذا الطعام، وليست من عبوتك.|这是该食品的典型数值，并非来自你的包装。
readFromPhoto|Bu bilgiler ambalajın fotoğrafından otomatik olarak okundu. Elindeki ambalajla karşılaştır.|Ці дані автоматично зчитано з фото упаковки. Порівняй їх зі своєю.|قُرئت هذه البيانات تلقائيًا من صورة للعبوة. قارنها بعبوتك.|这些信息由系统从包装照片中自动读取，请与你手中的包装核对。
dataFrom|Veri kaynağı: {s}, son değişiklik {y}.|Дані: {s}, остання зміна {y}.|البيانات من {s}، آخر تعديل {y}.|数据来自 {s}，最后更新于 {y}。
yours|Bunu sen ekledin. Yalnızca bu telefonda kalır.|Це додано тобою. Зберігається лише на цьому телефоні.|أضفت هذا بنفسك. يبقى على هذا الهاتف فقط.|这是你添加的，只保存在这部手机上。
scanHint|Barkodu çerçevenin içinde tut|Тримай штрихкод у рамці|ضع الباركود داخل الإطار|将条形码对准框内
typeCode|Ya da numarayı yaz|Або введи номер|أو اكتب الرقم|或输入号码
find|Bul|Знайти|ابحث|查找
fromPhoto|Fotoğraftan oku|Зчитати з фото|القراءة من صورة|从照片识别
light|Işık|Світло|الإضاءة|手电筒
badCode|Bu geçerli bir barkod değil. Rakamları kontrol et.|Це неправильний штрихкод. Перевір цифри.|هذا الباركود غير صحيح. تحقق من الأرقام.|条形码无效，请检查数字。
noCodePhoto|Fotoğrafta barkod bulunamadı. Yaklaşıp tekrar dene.|На фото немає штрихкоду. Підійди ближче і спробуй ще раз.|لم نجد باركود في الصورة. اقترب وحاول مرة أخرى.|照片中未找到条形码。请靠近一些再试。
camDenied|Bu sayfa için kamera kapalı. Tarayıcı ayarlarından izin ver ya da numarayı yaz.|Камеру для цієї сторінки вимкнено. Дозволь її в налаштуваннях браузера або введи номер.|الكاميرا معطلة لهذه الصفحة. اسمح بها من إعدادات المتصفح أو اكتب الرقم.|此页面的相机已关闭。请在浏览器设置中允许，或输入号码。
camNone|Kamera açılamadı. Numarayı yaz ya da fotoğraf seç.|Не вдалося відкрити камеру. Введи номер або вибери фото.|تعذّر فتح الكاميرا. اكتب الرقم أو اختر صورة.|无法打开相机。请输入号码或选择照片。
looking|Ürün aranıyor|Шукаємо продукт|جارٍ البحث عن المنتج|正在查找产品
offline|Verilere ulaşamıyoruz, ürünün var olup olmadığını bilmiyoruz.|Не вдається отримати дані, тож ми не знаємо, чи є цей продукт.|لا يمكننا الوصول إلى البيانات، لذلك لا نعرف إن كان المنتج موجودًا.|无法连接数据，因此不确定是否有该产品。
retry|Tekrar dene|Спробувати ще раз|حاول مرة أخرى|重试
notFound|Bu ürün henüz bizde yok|Цього продукту в нас ще немає|هذا المنتج غير موجود لدينا بعد|暂无此产品
notFoundText|Etiketi fotoğrafla, puanı hemen gör.|Сфотографуй етикетку й одразу побач оцінку.|صوّر الملصق واحصل على الدرجة فورًا.|拍下标签，马上得到评分。
add|Ekle|Додати|أضفه|添加
addTitle|Yeni ürün|Новий продукт|منتج جديد|新产品
kind|Bu nedir?|Що це?|ما نوعه؟|这是什么？
drink|İçecek|Напій|مشروب|饮料
name|Ürün adı|Назва продукту|اسم المنتج|产品名称
brand|Marka|Бренд|العلامة التجارية|品牌
photoIngr|İçindekileri fotoğrafla|Сфотографувати склад|صوّر المكونات|拍摄成分表
photoNutr|Besin tablosunu fotoğrafla|Сфотографувати таблицю поживності|صوّر جدول القيم الغذائية|拍摄营养成分表
reading|Etiket okunuyor|Читаємо етикетку|جارٍ قراءة الملصق|正在读取标签
checkText|Sayıları ambalajla karşılaştır. Okuma hata yapabilir.|Звір цифри з упаковкою. Зчитування помиляється.|قارن الأرقام بالعبوة، فالقراءة قد تخطئ.|请将数字与包装核对，识别可能出错。
readFail|Okunamadı. Daha yakından, iyi ışıkta çek ya da elle yaz.|Не вдалося прочитати. Зроби фото ближче при доброму світлі або введи вручну.|تعذّرت القراءة. التقط صورة أقرب بإضاءة جيدة أو اكتب يدويًا.|无法识别。请在光线充足处靠近拍摄，或手动输入。
saveProduct|Kaydet ve puanla|Зберегти й оцінити|احفظ واحسب الدرجة|保存并评分
saveFail|Kaydedilmedi. Telefonun hafızası dolu olabilir.|Не збережено. Можливо, пам'ять телефону заповнена.|لم يُحفظ. قد تكون ذاكرة الهاتف ممتلئة.|未保存。手机存储空间可能已满。
needName|Ürün adını yaz.|Введи назву продукту.|اكتب اسم المنتج.|请输入产品名称。
searchFood|Süt, bisküvi, bir marka|Молоко, печиво, бренд|حليب، بسكويت، علامة تجارية|牛奶、饼干、品牌
searchBeauty|Şampuan, krem, bir marka|Шампунь, крем, бренд|شامبو، كريم، علامة تجارية|洗发水、面霜、品牌
noResults|"{q}" için sonuç yok. Tek kelimeyle dene ya da barkodu tara.|За запитом «{q}» нічого немає. Спробуй одне слово або відскануй штрихкод.|لا نتائج عن «{q}». جرّب كلمة واحدة أو امسح الباركود.|未找到“{q}”。试试单个词或扫描条形码。
shelves|Raflar|Полиці|الرفوف|货架
shelfNote|Verisi en eksiksiz ürünlerden: {c}|З продуктів із найповнішими даними: {c}|من المنتجات الأكمل بيانات: {c}|资料最完整的产品：{c}
recent|Son bakılanlar|Недавні|الأخيرة|最近
noRecent|İlk ürününü tara, burada görünsün.|Відскануй перший продукт, і він з'явиться тут.|امسح أول منتج وسيظهر هنا.|扫描第一个产品，它就会显示在这里。
beautyText|Bir kozmetik ürünü tara: koku alerjenlerini, kısıtlı içerikleri ve AB yasaklarını gör.|Відскануй косметику й побач ароматичні алергени, обмежені інгредієнти та заборони ЄС.|امسح منتج تجميل لترى مسببات حساسية العطور والمكونات المقيّدة وما يحظره الاتحاد الأوروبي.|扫描化妆品，查看香料过敏原、受限成分和欧盟禁用成分。
beautyThin|{c} için {n} kozmetik ürünümüz var. Eksik varsa içindekileri fotoğrafla.|Маємо {n} косметичних засобів ({c}). Якщо чогось немає, сфотографуй склад.|لدينا {n} من مستحضرات التجميل ({c}). إن لم تجد منتجًا، صوّر مكوناته.|我们有 {n} 款化妆品（{c}）。如有缺失，请拍摄成分表。
favourites|Kaydedilenler|Збережене|المحفوظات|收藏
noFavs|Saklamak için üründe "Kaydet"e dokun.|Натисни «Зберегти» на продукті, щоб він лишився тут.|اضغط «حفظ» على أي منتج للاحتفاظ به.|在产品页点“收藏”即可保存。
history|Tarama geçmişi|Історія сканувань|سجل المسح|扫描记录
shopTest|Mağaza testi|Тест у магазині|اختبار المتجر|商店测试
shopTestText|Rafta ne varsa tara, kaçının bizde olduğunu gör.|Скануй усе з полиці й дивись, скільки з цього в нас є.|امسح ما على الرف وشاهد كم منتجًا لدينا.|扫描货架上的商品，看看我们收录了多少。
scanned|Tarandı|Відскановано|تم مسحها|已扫描
found|Bulundu|Знайдено|تم العثور عليها|已找到
scored|Puanlı|З оцінкою|لها درجة|有评分
export|Listeyi indir|Завантажити список|تنزيل القائمة|下载列表
method|Puan nasıl hesaplanır|Як рахується оцінка|كيف تُحسب الدرجة|评分方法
methodFood|100'den başlar, 100 g veya ml'deki şeker, doymuş yağ, tuz ve kaloriye göre puan düşeriz. Ölçümüz Birleşik Krallık'ın "düşük" ve "yüksek" sınırlarıdır, içeceklerde daha sıkıdır. Lif ve protein birkaç puan geri kazandırır. Yağlarda doymuş yağ oranına bakarız. Sütün kendi şekeri (yaklaşık 5 g) sayılmaz.|Починаємо зі 100 і знімаємо бали за цукри, насичені жири, сіль і калорії на 100 г або мл. Міра: британські межі «низько» і «високо», для напоїв суворіші. Клітковина й білки повертають кілька балів. В оліях дивимося на частку насичених жирів. Природний цукор молока (близько 5 г) не рахуємо.|نبدأ من 100 ونخصم نقاطًا بسبب السكريات والدهون المشبعة والملح والسعرات لكل 100 غ أو مل. المقياس هو حدود «منخفض» و«مرتفع» البريطانية، وهي أشد للمشروبات. الألياف والبروتين يعيدان بضع نقاط. في الزيوت ننظر إلى نسبة الدهون المشبعة. سكر الحليب الطبيعي (نحو 5 غ) لا يُحتسب.|从 100 分开始，按每 100 克或毫升的糖、饱和脂肪、盐和热量扣分。标准采用英国的“低”“高”界限，饮料更严格。膳食纤维和蛋白质可加回几分。食用油看饱和脂肪所占比例。牛奶本身的糖（约 5 克）不计。
methodAdd|Katkılar: en fazla 25 puan düşer, yalnızca EFSA güvenli alımın aşılabileceğini bulduysa ya da katkı artık yasaksa. Tatlandırıcılar: 12 puan düşer, çünkü WHO (2023) kilo kontrolü için önermiyor.|Добавки: до 25 балів, лише якщо EFSA виявила можливе перевищення безпечної норми або добавку більше не дозволено. Підсолоджувачі: мінус 12 балів, бо ВООЗ (2023) не радить їх для контролю ваги.|المضافات: خصم حتى 25 نقطة، فقط إذا وجدت EFSA احتمال تجاوز الكمية الآمنة أو لم تعد المادة مسموحة. المحلّيات: خصم 12 نقطة، لأن منظمة الصحة العالمية (2023) لا تنصح بها للتحكم بالوزن.|添加剂：最多扣 25 分，仅限 EFSA 认为可能超过安全摄入量或已不允许使用的情况。甜味剂：扣 12 分，因为世卫组织（2023）不建议用它控制体重。
methodBeauty|Kozmetik: her koku alerjeni, parfüm ve 1223/2009 sayılı AB Tüzüğü'nün yalnızca bir sınırla izin verdiği her içerik için 6 puan düşer. Yasak içerik varsa puan en fazla 10 olur. Puan, hormon sistemini etkileyebilecek maddeleri kapsamaz. Büyük Britanya'da kurallar biraz farklıdır.|Косметика: мінус 6 балів за кожен ароматичний алерген, за парфум і за кожен інгредієнт, який Регламент ЄС 1223/2009 дозволяє лише з обмеженням. Заборонений інгредієнт обмежує оцінку до 10. Оцінка не враховує ендокринних руйнівників. У Великій Британії правила трохи інші.|التجميل: خصم 6 نقاط عن كل مسبب لحساسية العطور، وعن العطر، وعن كل مكوّن تسمح به لائحة الاتحاد الأوروبي 1223/2009 ضمن حد معين. وجود مكوّن محظور يجعل الدرجة 10 كحد أقصى. لا تشمل الدرجة المواد المؤثرة في الهرمونات. القواعد في بريطانيا العظمى تختلف قليلًا.|化妆品：每种香料过敏原、香精，以及欧盟第 1223/2009 号法规仅限量允许的每种成分，各扣 6 分。含禁用成分则最高 10 分。评分不涵盖内分泌干扰物。大不列颠的规定略有不同。
methodKeep|Onaylı koruyucuları, UV filtrelerini ve diş macunundaki florürü de gösteririz ama puan düşürmezler.|Дозволені консерванти, UV-фільтри та фтор у зубній пасті теж показуємо, але вони не знімають балів.|نعرض أيضًا المواد الحافظة المعتمدة ومرشحات الأشعة فوق البنفسجية والفلورايد في معجون الأسنان، لكنها لا تخصم نقاطًا.|获准使用的防腐剂、紫外线过滤剂和牙膏中的氟化物也会显示，但不扣分。
methodGaps|İçindekiler listesi yoksa gıda puanı 79'da durur. Yumurta ya da zeytinyağı gibi birkaç sade gıdada tipik değerler kullanır ve bunu sayfasında yazarız. Alkole, bebek mamasına ve takviyelere puan vermeyiz.|Без списку складників оцінка їжі зупиняється на 79. Для кількох простих продуктів, як-от яйця чи оливкова олія, беремо типові значення і пишемо про це на їхній сторінці. Не оцінюємо алкоголь, дитяче харчування та добавки.|من دون قائمة المكونات تتوقف درجة الطعام عند 79. لبعض الأطعمة البسيطة، مثل البيض أو زيت الزيتون، نستخدم قيمًا نموذجية ونذكر ذلك في صفحتها. لا نقيّم الكحول وأغذية الرضّع والمكملات.|没有配料表时，食品评分最高为 79。对少数简单食品，如鸡蛋或橄榄油，我们使用典型数值，并在其页面注明。我们不给酒类、婴儿食品和补充剂评分。
official|Resmî kaynaklar|Офіційні джерела|المصادر الرسمية|官方来源
srcUk|Birleşik Krallık hükümeti: şeker, yağ ve tuz sınırları|Уряд Великої Британії: межі для цукрів, жирів і солі|الحكومة البريطانية: حدود السكريات والدهون والملح|英国政府：糖、脂肪和盐的界限
srcEfsa|EFSA: gıda katkı maddelerinin değerlendirmesi|EFSA: оцінка харчових добавок|EFSA: تقييم المضافات الغذائية|EFSA：食品添加剂评估
srcWho|DSÖ: tatlandırıcı kılavuzu (2023)|ВООЗ: настанова щодо підсолоджувачів (2023)|منظمة الصحة العالمية: إرشادات المُحلّيات (2023)|世卫组织：甜味剂指南（2023）
srcEu|AB: kozmetik tüzüğü 1223/2009|ЄС: регламент 1223/2009 про косметику|الاتحاد الأوروبي: اللائحة 1223/2009 لمستحضرات التجميل|欧盟：化妆品法规 1223/2009
askDoc|Hastalık, hamilelik ya da özel beslenme durumunda doktora sor.|У разі хвороби, вагітності чи особливої дієти запитай лікаря.|في حالة المرض أو الحمل أو النظام الغذائي الخاص، اسأل الطبيب.|如有疾病、怀孕或特殊饮食，请咨询医生。
packNote|Alerjin varsa her zaman ambalajı oku. Bu listede hata olabilir ya da liste eski olabilir.|Якщо маєш алергію, завжди читай упаковку. У цьому списку можуть бути помилки або застарілі дані.|للحساسية، اقرأ العبوة دائمًا. قد تحتوي هذه القائمة على أخطاء أو تكون قديمة.|如有过敏，请务必阅读包装。此列表可能有误或已过时。
listCut|Liste uzun ve burada kesiliyor. Gerisi ambalajda.|Список довгий і тут обірваний. Решта є на упаковці.|القائمة طويلة ومقطوعة هنا. الباقي على العبوة.|列表较长，此处已截断。其余内容见包装。
signOutAsk|Çıkış yapılsın mı? Rutinin, adın ve fotoğrafın yalnızca bu telefonda ve silinecek.|Вийти? Догляд, ім'я та фото є лише на цьому телефоні й будуть видалені.|هل تريد تسجيل الخروج؟ روتينك واسمك وصورتك موجودة على هذا الهاتف فقط وستُحذف.|要退出登录吗？你的日常护理、名字和照片只在这部手机上，将被删除。
sources|Kaynaklar ve lisanslar|Джерела та ліцензії|المصادر والتراخيص|来源与许可
sourcesText|Ürünler: Open Food Facts ve Open Beauty Facts, ODbL lisansı. Fotoğraflar: CC BY-SA. Bilgileri gönüllüler girer, hata olabilir.|Продукти: Open Food Facts і Open Beauty Facts, ліцензія ODbL. Фото: CC BY-SA. Дані вносять волонтери, тож бувають помилки.|المنتجات: Open Food Facts وOpen Beauty Facts، رخصة ODbL. الصور: CC BY-SA. يُدخلها متطوعون، لذلك توجد أخطاء.|产品：Open Food Facts 和 Open Beauty Facts，ODbL 许可。照片：CC BY-SA。由志愿者录入，可能有误。
f_clean|Temizler ve köpürür|Очищує та піниться|ينظف ويرغي|清洁并起泡
f_emul|Su ile yağı karışık tutar|Утримує воду й олії змішаними|يبقي الماء والزيوت ممزوجة|使水和油保持混合
f_soft|Cildi yumuşatır ve bakım yapar|Пом'якшує шкіру й доглядає за нею|ينعّم البشرة ويعتني بها|柔软并护理皮肤
f_moist|Nemi tutar|Утримує вологу|يحتفظ بالرطوبة|保湿
f_hair|Saçı yumuşatır, taramayı kolaylaştırır|Робить волосся м'якшим, легшим для розчісування|يجعل الشعر أنعم أو أسهل تمشيطًا|使头发更柔软、易梳理
f_thick|Kıvamı ayarlar, koyulaştırır ya da inceltir|Задає текстуру, густішу чи рідшу|يضبط القوام، أكثف أو أخف|调节质地的稠稀
f_pres|Koruyucu: mikropları önler|Консервант: не дає розмножуватися мікробам|مادة حافظة: تمنع الميكروبات|防腐剂：防止微生物滋生
f_scent|Koku verir ya da örter|Надає або приховує запах|يعطي رائحة أو يخفيها|赋予或掩盖气味
f_colour|Renk verir|Надає колір|يعطي اللون|着色
f_solv|Diğer içerikleri çözer|Розчиняє інші інгредієнти|يذيب المكونات الأخرى|溶解其他成分
f_ph|Asitliği (pH) ayarlar|Задає кислотність (pH)|يضبط الحموضة (pH)|调节酸碱度（pH）
f_chel|Metalleri bağlar, ürün bozulmaz|Зв'язує метали, щоб продукт зберігався|يربط المعادن ليدوم المنتج|结合金属离子，延长保存
f_anti|Antioksidan: bozulup ekşimeyi önler|Антиоксидант: не дає прогіркнути|مضاد أكسدة: يمنع التزنّخ|抗氧化剂：防止酸败
f_uv|UV ışığını emer|Поглинає УФ-промені|يمتص الأشعة فوق البنفسجية|吸收紫外线
f_film|Cilt ya da saçta ince bir tabaka bırakır|Лишає тонкий шар на шкірі чи волоссі|يترك طبقة رقيقة على البشرة أو الشعر|在皮肤或头发上形成薄膜
f_scrub|Yüzeyi nazikçe ovar|М'яко шліфує поверхню|يقشّر السطح بلطف|轻柔磨砂
f_deo|Teri ya da kokusunu azaltır|Зменшує піт або його запах|يقلل العرق أو رائحته|减少出汗或汗味
f_scalp|Kepek, yağlanma ya da ölü deri için|Проти лупи, жирності або відмерлої шкіри|للقشرة أو الدهون أو الجلد الميت|针对头皮屑、出油或死皮
f_plant|Bitkiden elde edilir|З рослини|من نبات|来自植物
f_sweet|Tatlandırıcı: şekersiz tatlılık|Підсолоджувач: солодкий без цукру|محلٍّ: حلاوة بلا سكر|甜味剂：无糖的甜味
f_taste|Lezzeti artırır|Підсилює смак|يعزز النكهة|增强风味
f_none|Ne işe yaradığına dair bilgimiz yok|Ми не маємо інформації, для чого це|ليس لدينا معلومات عن وظيفته|暂无作用说明
s_p|AB'de kozmetikte yasak|Заборонено в косметиці в ЄС|محظور في مستحضرات التجميل في الاتحاد الأوروبي|欧盟禁止用于化妆品
s_r|Yalnızca sınır ya da koşulla izinli|Дозволено лише з обмеженням або умовами|مسموح فقط بحد أو بشروط|仅限量或有条件允许
s_a|Hassas kişilerde alerji yapabilir|Може викликати алергію в чутливих людей|قد يسبب حساسية لدى بعض الأشخاص|敏感人群可能过敏
s_f|Koku karışımı. Etikette tamamı yazmaz|Суміш ароматів. На етикетці вказано не все|خليط روائح. الملصق لا يذكر كل مكوناته|香味混合物，标签未列出全部成分
s_k|AB'de onaylı, en yüksek miktar sınırı var|Схвалено в ЄС, з максимальною кількістю|معتمد في الاتحاد الأوروبي بكمية قصوى|欧盟批准，设有最高用量
s_c|AB'de onaylı renklendirici|Схвалений у ЄС барвник|ملوّن معتمد في الاتحاد الأوروبي|欧盟批准的着色剂
s_n|AB kurallarında kısıtlama bulmadık|У правилах ЄС обмежень не знайшли|لم نجد قيودًا في قواعد الاتحاد الأوروبي|欧盟法规中未见限制
s_u|Tanımıyoruz, bu yüzden değerlendirmiyoruz|Ми його не розпізнали, тому не оцінюємо|لم نتعرف عليه، لذلك لا نحكم عليه|未能识别，因此不作判断
limitEu|AB sınırı|Межа ЄС|حد الاتحاد الأوروبي|欧盟限量
noFood|Renkler AB kurallarını gösterir, tıbbi bir görüş değildir.|Кольори показують правила ЄС, а не медичний висновок.|تعكس الألوان قواعد الاتحاد الأوروبي، وليست رأيًا طبيًا.|颜色反映欧盟法规，不是医学判断。
addPhoto|Fotoğraf ekle|Додати фото|أضف صورة|添加照片
photoNote|Fotoğraflar Open Food Facts ve Open Beauty Facts kullanıcılarından (CC BY-SA). Bazılarında arka planı kaldırıyoruz.|Фото від користувачів Open Food Facts і Open Beauty Facts (CC BY-SA). На деяких ми прибираємо фон.|الصور من مستخدمي Open Food Facts وOpen Beauty Facts (CC BY-SA). نزيل الخلفية في بعضها.|照片来自 Open Food Facts 和 Open Beauty Facts 用户（CC BY-SA）。部分照片已去除背景。
inScore|Puana etkisi:|В оцінці:|في الدرجة:|计入评分：
countryLang|Ülke ve dil|Країна та мова|البلد واللغة|国家和语言
myShelf|Rafım|Моя полиця|رفّي|我的架子
help|Yardım|Допомога|المساعدة|帮助
other|Diğer|Інше|المزيد|更多
shareApp|PickBright'ı paylaş|Поділитися PickBright|شارك PickBright|分享 PickBright
copied|Bağlantı kopyalandı|Посилання скопійовано|تم نسخ الرابط|链接已复制
e_share|Paylaşılamadı. Tekrar dene.|Не вдалося поділитися. Спробуй ще раз.|تعذّرت المشاركة. حاول مرة أخرى.|分享失败，请重试。
terms|Şartlar ve kaynaklar|Умови та джерела|الشروط والمصادر|条款与来源
asOf|Geçerlilik tarihi: {d}|Діє з {d}|سارية من {d}|生效日期：{d}
writeUs|Bize yaz|Написати нам|راسلنا|联系我们
accAge|16 yaşından itibaren. Hesap açarak şunları kabul edersin:|Від 16 років. Створюючи акаунт, ти приймаєш:|من عمر 16 سنة. بإنشاء حساب فإنك توافق على:|须年满 16 岁。创建账户即表示你接受：
privacyTitle|Gizlilik|Приватність|الخصوصية|隐私
wiped|Verilerin silindi|Твої дані видалено|تم حذف بياناتك|你的数据已删除
accGone|Hesap silindi|Акаунт видалено|تم حذف الحساب|账户已删除
g_hair|Saç|Волосся|الشعر|头发
g_skin|Cilt ve hijyen|Шкіра та гігієна|البشرة والنظافة|护肤与清洁
g_makeup|Makyaj ve parfüm|Макіяж і парфуми|المكياج والعطور|彩妆与香水
shelfText|Kullandığın kozmetikleri burada tut, puanlarını bir bakışta gör.|Тримай тут косметику, якою користуєшся, і бач оцінки одразу.|احتفظ هنا بمستحضراتك وشاهد درجاتها بنظرة واحدة.|把你在用的化妆品放在这里，评分一目了然。
shelfEmpty|Ekle|Додати|أضف|添加
nProducts|{n} ürün|Продуктів: {n}|المنتجات: {n}|{n} 件产品
shelfAdd|Ürün ekle|Додати продукт|أضف منتجًا|添加产品
shelfSeen|Taramalarından|З твоїх сканувань|من عمليات المسح|来自你的扫描
shelfPut|Ekle|Додати|أضف|添加
shelfTake|Çıkar|Прибрати|إزالة|移除
shelfOn|Rafıma koy|Поставити на мою полицю|ضعه على رفّي|放到我的架子
shelfOff|Rafımdan çıkar|Прибрати з моєї полиці|أزله من رفّي|从我的架子移除
q1|Neden bir ürünün puanı yok?|Чому в продукту немає оцінки?|لماذا لا يملك المنتج درجة؟|为什么有的产品没有评分？
q1a|Besin değerleri ya da içindekiler eksik. Ürün sayfasından etiketi fotoğrafla, puanı telefonunda gör.|Бракує поживності або складу. Сфотографуй етикетку зі сторінки продукту, і на твоєму телефоні з'явиться оцінка.|القيم الغذائية أو المكونات ناقصة. صوّر الملصق من صفحة المنتج وستظهر الدرجة على هاتفك.|缺少营养或成分信息。在产品页拍摄标签，你的手机上就会显示评分。
q2|Ürün bulunamazsa ne olur?|Що робити, якщо продукту немає?|ماذا لو لم يُعثر على المنتج؟|找不到产品怎么办？
q2a|Tara ve eklemeyi seç. Etiketi fotoğrafla, kaydetmeden önce sayıları kontrol et.|Відскануй його й вибери додавання. Сфотографуй етикетку та перевір цифри перед збереженням.|امسحه واختر إضافته. صوّر الملصق وتحقق من الأرقام قبل الحفظ.|扫描后选择添加，拍下标签，保存前核对数字。
q3|Bilgiler yanlış. Nasıl düzeltirim?|Дані неправильні. Як виправити?|البيانات خاطئة. كيف أصححها؟|信息有误，如何更正？
q3a|Ürün sayfasının altında düzeltme düğmesi var. Değişiklik yalnızca senin telefonunda görünür.|Унизу сторінки продукту є кнопка виправлення. Зміну видно лише на твоєму телефоні.|يوجد زر للتصحيح أسفل صفحة المنتج. يظهر التغيير على هاتفك فقط.|产品页底部有更正按钮。更改只显示在你的手机上。
q4|Yeni telefonda geçmişim kaybolur mu?|Чи зникне історія на новому телефоні?|هل أفقد السجل على هاتف جديد؟|换手机后记录会丢失吗？
q4a|Hesabın varsa hayır. Yeni telefonda giriş yap, taramaların, kaydettiklerin ve rafın orada olur. Hesapsız, eski telefonda kalırlar.|Ні, якщо маєш акаунт. Увійди на новому телефоні, і знайдеш сканування, збережене та полицю. Без акаунта вони лишаться на старому.|لا، إذا كان لديك حساب. سجّل الدخول على الهاتف الجديد لتجد عمليات المسح والمحفوظات والرف. بلا حساب تبقى على الهاتف القديم.|有账户就不会。在新手机登录即可找回扫描、收藏和架子。没有账户则留在旧手机上。
changePhoto|Fotoğrafı değiştir|Змінити фото|تغيير الصورة|更换照片
yourName|Adın|Твоє ім'я|اسمك|你的名字
photoFail|Kaydedilmedi. Başka bir fotoğraf dene.|Не збережено. Спробуй інше фото.|لم تُحفظ. جرّب صورة أخرى.|未保存，请换一张照片。
accShort|Her telefonda bulman için|Щоб мати все на будь-якому телефоні|لتجده على أي هاتف|在任何手机上都能找到
signedOut|Çıkış yaptın|Вихід виконано|تم تسجيل الخروج|你已退出登录
routine|Rutin|Догляд|الروتين|日常护理
routineNote|Sabah ve akşam|Ранок і вечір|صباحًا ومساءً|早晚
routineText|Rafından sabah ve akşam kullandıklarını seç. Yalnızca bu telefonda kalır.|Вибери з полиці, що використовуєш вранці та ввечері. Зберігається лише на цьому телефоні.|اختر من رفّك ما تستخدمه صباحًا ومساءً. يبقى على هذا الهاتف فقط.|从架子上选择早晚使用的产品，只保存在这部手机上。
routineEmpty|Önce kullandığın kozmetikleri rafına koy.|Спершу постав на полицю косметику, якою користуєшся.|ضع أولًا مستحضراتك على الرف.|请先把你在用的化妆品放到架子上。
routineAll|Hepsini ekledin. Daha fazlası için aç:|Усе вже додано. Щоб додати ще, відкрий:|أضفتها كلها. للمزيد افتح:|已全部添加。如需更多，请打开：
morning|Sabah|Ранок|الصباح|早晨
evening|Akşam|Вечір|المساء|晚上
geoNote|Ülke: {c}. Bağlantından bulduk.|Країна: {c}. Ми визначили її за твоїм з'єднанням.|البلد: {c}. عرفناه من اتصالك.|国家：{c}。根据你的网络连接判断。
change|Değiştir|Змінити|تغيير|更改
ok|Tamam|OK|حسنًا|好
pointsDown|Puanı düşürenler|Що знижує оцінку|ما يخفض الدرجة|拉低评分的因素
pointsOk|İyi olanlar|Що добре|ما هو جيد|表现良好的方面
mineFood|Yiyecek ve içecekler|Їжа та напої|الأطعمة والمشروبات|食品饮料
mineBeauty|Güzellik ve kozmetik|Краса та косметика|الجمال ومستحضرات التجميل|美容与化妆品
knownNut|Bildiğimiz besin değerleri|Відома нам поживність|القيم الغذائية المعروفة لدينا|已知的营养信息
accTitle|Geçmişini koru|Збережи свою історію|احتفظ بسجلك|保留你的记录
accText|Hesapla, taradıkların ve kaydettiklerin başka telefonda da olur.|З акаунтом усе, що ти скануєш і зберігаєш, буде й на іншому телефоні.|مع حساب، تجد ما مسحته وحفظته على هاتف آخر أيضًا.|有了账户，扫描和收藏在其他手机上也能看到。
accOpen|Giriş yap ya da hesap aç|Увійти або створити акаунт|تسجيل الدخول أو إنشاء حساب|登录或创建账户
accNew|Yeni hesap|Новий акаунт|حساب جديد|新账户
accMake|Hesap aç|Створити акаунт|إنشاء حساب|创建账户
accSynced|Geçmişin hesabına kaydediliyor.|Твоя історія зберігається в акаунті.|سجلك محفوظ في حسابك.|你的记录已保存到账户。
signIn|Giriş yap|Увійти|تسجيل الدخول|登录
signOut|Çıkış yap|Вийти|تسجيل الخروج|退出登录
haveAcc|Zaten hesabım var|У мене вже є акаунт|لديّ حساب بالفعل|我已有账户
noAcc|Yeni hesap istiyorum|Хочу новий акаунт|أريد حسابًا جديدًا|我要新账户
password|Şifre|Пароль|كلمة المرور|密码
passRule|En az 8 karakter|Щонайменше 8 символів|8 أحرف على الأقل|至少 8 个字符
forgot|Şifremi unuttum|Не пам'ятаю пароль|نسيت كلمة المرور|忘记密码
forgotSend|Bana bağlantı gönder|Надіслати посилання|أرسلوا لي رابطًا|给我发送链接
forgotSent|Bu e-postayla bir hesap varsa bağlantı gönderdik. Bu telefonda aç.|Якщо акаунт із цією адресою існує, ми надіслали посилання. Відкрий його на цьому телефоні.|إذا كان هناك حساب بهذا البريد، فقد أرسلنا رابطًا. افتحه على هذا الهاتف.|如果该邮箱有账户，我们已发送链接。请在这部手机上打开。
checkMail|Sana e-posta gönderdik. Hesabını tamamlamak için bağlantıyı bu telefonda aç.|Ми надіслали листа. Відкрий посилання на цьому телефоні, щоб завершити створення акаунта.|أرسلنا إليك بريدًا. افتح الرابط على هذا الهاتف لإكمال حسابك.|我们已发送邮件。请在这部手机上打开链接完成注册。
newPass|Yeni şifre|Новий пароль|كلمة مرور جديدة|新密码
newPassSave|Şifreyi kaydet|Зберегти пароль|حفظ كلمة المرور|保存密码
orMail|ya da e-postayla|або через email|أو بالبريد الإلكتروني|或使用邮箱
with_google|Google ile devam et|Продовжити з Google|المتابعة مع Google|使用 Google 继续
with_apple|Apple ile devam et|Продовжити з Apple|المتابعة مع Apple|使用 Apple 继续
delAcc|Hesabı sil|Видалити акаунт|حذف الحساب|删除账户
delAccAsk|Hesap ve tüm geçmişi silinsin mi? Geri alınamaz.|Видалити акаунт і всю його історію? Це не можна скасувати.|حذف الحساب وكل سجله؟ لا يمكن التراجع عن ذلك.|删除账户及全部记录？此操作无法撤销。
e_wrong|E-posta ya da şifre yanlış|Неправильний email або пароль|البريد أو كلمة المرور غير صحيحة|邮箱或密码错误
e_exists|Bu e-postayla zaten bir hesap var. "Zaten hesabım var"a dokun.|Акаунт із цією адресою вже є. Натисни «У мене вже є акаунт».|يوجد حساب بهذا البريد. اضغط «لديّ حساب بالفعل».|该邮箱已有账户。请点“我已有账户”。
e_weak|Daha güçlü bir şifre seç|Вибери надійніший пароль|اختر كلمة مرور أقوى|请设置更强的密码
e_same|Bu eski şifren. Yeni bir tane yaz.|Це твій старий пароль. Введи новий.|هذه كلمة مرورك القديمة. اكتب كلمة جديدة.|这是旧密码，请输入新密码。
e_mail|E-posta adresini kontrol et, bir hata var|Перевір адресу email, щось не так|تحقق من البريد الإلكتروني، هناك خطأ ما|请检查邮箱地址，似乎有误
e_later|Çok fazla deneme. Biraz sonra tekrar dene.|Забагато спроб. Спробуй трохи згодом.|محاولات كثيرة. حاول بعد قليل.|尝试次数过多，请稍后再试。
e_net|Şu an bağlantı yok. Hiçbir şey değişmedi, tekrar dene.|Зараз немає з'єднання. Нічого не змінилося, спробуй ще раз.|لا يوجد اتصال الآن. لم يتغير شيء، حاول مرة أخرى.|当前无网络连接。没有任何更改，请重试。
e_closed|E-postayla yeni hesap henüz açılamıyor. Geçmişin bu telefonda duruyor.|Нові акаунти через email поки недоступні. Твоя історія зберігається на цьому телефоні.|الحسابات الجديدة بالبريد غير متاحة بعد. سجلك محفوظ على هذا الهاتف.|暂未开放邮箱注册。你的记录保存在这部手机上。
e_other|Hesap işlemi olmadı. Tekrar dene.|Дія з акаунтом не вдалася. Спробуй ще раз.|لم تنجح العملية. حاول مرة أخرى.|账户操作失败，请重试。
wipe|Verilerimi sil|Видалити мої дані|حذف بياناتي|删除我的数据
wipeAsk|Geçmiş, kaydedilenler ve eklediğin ürünler silinsin mi? Geri alınamaz.|Видалити історію, збережене й додані тобою продукти? Це не можна скасувати.|حذف السجل والمحفوظات والمنتجات التي أضفتها؟ لا يمكن التراجع عن ذلك.|删除记录、收藏和你添加的产品？此操作无法撤销。
back|Geri|Назад|رجوع|返回
country|Ülke|Країна|البلد|国家
products|ürün|продуктів|منتج|件产品
updated|Veri kopyası: {d}|Копія даних: {d}|نسخة البيانات: {d}|数据版本：{d}
c_plantmilk|Bitkisel içecekler|Рослинні напої|مشروبات نباتية|植物奶
c_water|Su|Вода|الماء|水
c_energydrinks|Enerji içecekleri|Енергетичні напої|مشروبات الطاقة|能量饮料
c_juice|Meyve suları|Соки|العصائر|果汁
c_icetea|Soğuk çay|Холодний чай|الشاي المثلج|冰茶
c_soda|Gazlı içecekler|Солодкі напої|المشروبات الغازية|汽水
c_pizza|Pizza|Піца|البيتزا|披萨
c_soup|Çorbalar|Супи|الشوربات|汤
c_noodles|Erişte|Локшина|النودلز|方便面
c_pasta|Makarna|Макарони|المعكرونة|意大利面
c_desserts|Tatlılar|Десерти|الحلويات|甜点
c_icecream|Dondurma|Морозиво|الآيس كريم|冰淇淋
b_shampoo|Saç|Волосся|الشعر|头发
b_shower|Duş jelleri|Гелі для душу|جل الاستحمام|沐浴露
b_soap|Sabunlar|Мило|الصابون|香皂
b_face|Yüz|Обличчя|الوجه|面部
b_body|Vücut ve kremler|Тіло та креми|الجسم والكريمات|身体护理
b_sun|Güneş bakımı|Захист від сонця|العناية من الشمس|防晒
b_deodorant|Deodorantlar|Дезодоранти|مزيلات العرق|止汗除味
b_toothpaste|Diş ve ağız|Зуби та рот|الأسنان والفم|口腔护理
b_lipstick|Rujlar|Помади|أحمر الشفاه|口红
b_mascara|Maskara|Туш|الماسكارا|睫毛膏
b_nails|Tırnak|Нігті|الأظافر|美甲
b_perfume|Parfümler|Парфуми|العطور|香水
b_hands|Eller|Руки|اليدان|手部
b_makeup|Makyaj|Макіяж|المكياج|彩妆
c_yogurt|Yoğurt|Йогурт|الزبادي|酸奶
c_cheese|Peynir|Сир|الجبن|奶酪
c_milk|Süt|Молоко|الحليب|牛奶
c_butter|Tereyağı|Масло|الزبدة|黄油
c_chocospread|Çikolatalı kremalar|Шоколадні пасти|كريمة الشوكولاتة|巧克力酱
c_nutbutter|Kuruyemiş ezmeleri|Горіхові пасти|زبدة المكسرات|坚果酱
c_jam|Reçel ve bal|Джем і мед|المربى والعسل|果酱和蜂蜜
c_cerealbar|Barlar|Батончики|ألواح الحبوب|谷物棒
c_cereals|Kahvaltılık gevrekler|Пластівці|حبوب الإفطار|麦片
c_biscuits|Bisküviler|Печиво|البسكويت|饼干
c_cakes|Kekler|Кекси й торти|الكيك|蛋糕
c_chocolate|Çikolata|Шоколад|الشوكولاتة|巧克力
c_candy|Şekerlemeler|Цукерки|السكاكر|糖果
c_crisps|Cips ve atıştırmalıklar|Чипси та снеки|الشيبس والتسالي|薯片零食
c_nuts|Kuruyemiş|Горіхи|المكسرات|坚果
c_rice|Pirinç ve tahıllar|Рис і крупи|الأرز والحبوب|米和谷物
c_bread|Ekmek|Хліб|الخبز|面包
c_meatalt|Et alternatifleri|Замінники м'яса|بدائل اللحوم|植物肉
c_ham|Şarküteri|М'ясна нарізка|اللحوم الباردة|熟食冷切
c_meat|Et|М'ясо|اللحوم|肉类
c_fish|Balık|Риба|الأسماك|鱼类
c_hummus|Mezeler ve sürmelikler|Намазки й дипи|الحمص والمقبلات|蘸酱和抹酱
c_oil|Yağlar|Олії|الزيوت|食用油
c_ketchup|Ketçap ve mayonez|Кетчуп і майонез|الكاتشب والمايونيز|番茄酱和蛋黄酱
c_sauce|Soslar|Соуси|الصلصات|酱料
c_legumes|Bakliyat|Бобові|البقوليات|豆类
c_vegetables|Sebzeler|Овочі|الخضروات|蔬菜
c_fruits|Meyve|Фрукти|الفواكه|水果
c_meals|Hazır yemekler|Готові страви|الوجبات الجاهزة|即食餐
`;

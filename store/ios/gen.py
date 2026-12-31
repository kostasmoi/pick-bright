"""App Store texts: name, subtitle, keywords here; the description is the Google Play one. Run from the repository root."""
import pathlib
S = {
 'el': ('el-GR', 'Σκάναρε και δες βαθμό 0-100', 'barcode,σκανάρισμα,τρόφιμα,καλλυντικά,συστατικά,πρόσθετα,ζάχαρη,αλάτι,διατροφή,υγεία'),
 'en-GB': ('en-GB', 'Barcode score out of 100', 'scanner,ingredients,additives,sugar,salt,nutrition,healthy,grocery,skincare,inci,label,shopping'),
 'nl-NL': ('nl-NL', 'Scan en zie de score tot 100', 'barcode,scanner,ingredienten,e-nummers,suiker,zout,voeding,gezond,boodschappen,huidverzorging'),
 'fr-FR': ('fr-FR', 'Scanne et vois la note sur 100', 'code-barres,scanner,ingrédients,additifs,sucre,sel,nutrition,santé,courses,soin,inci'),
 'de-DE': ('de-DE', 'Barcode scannen, Note bis 100', 'scanner,inhaltsstoffe,zusatzstoffe,zucker,salz,ernährung,gesund,einkaufen,hautpflege,inci'),
 'pl': ('pl-PL', 'Skanuj i zobacz ocenę 0-100', 'kod kreskowy,skaner,składniki,dodatki,cukier,sól,odżywianie,zdrowie,zakupy,kosmetyki,inci'),
 'ro': ('ro', 'Scanează și vezi nota din 100', 'cod de bare,scaner,ingrediente,aditivi,zahăr,sare,nutriție,sănătate,cumpărături,inci'),
 'tr': ('tr-TR', 'Barkodu tara, puanı gör', 'barkod,tarayıcı,içindekiler,katkı maddesi,şeker,tuz,beslenme,sağlık,alışveriş,cilt bakımı'),
 'uk': ('uk', 'Скануй і дивись оцінку 0-100', 'штрихкод,сканер,склад,добавки,цукор,сіль,харчування,здоров\'я,покупки,догляд'),
 'ar-SA': ('ar', 'امسح الباركود وشاهد الدرجة', 'باركود,ماسح,مكونات,إضافات,سكر,ملح,تغذية,صحة,تسوق,عناية بالبشرة'),
 'zh-Hans': ('zh-CN', '扫条形码，看百分制评分', '条形码,扫描,成分,添加剂,糖,盐,营养,健康,购物,护肤'),
}
for loc, (src, sub, keys) in S.items():
    r = lambda f: pathlib.Path('store/listing', src, f).read_text().strip()
    name, short, full = r('title.txt'), r('short.txt'), r('full.txt')
    for what, text, top in (('name', name, 30), ('subtitle', sub, 30), ('keywords', keys, 100), ('promo', short, 170), ('description', full, 4000)):
        if len(text) > top: raise SystemExit(f'{loc} {what}: {len(text)} > {top}')
        if 'android' in text.lower() or 'google' in text.lower(): raise SystemExit(f'{loc} {what}: names another store')
    pathlib.Path('store/ios', loc + '.txt').write_text(f'NAME\n{name}\n\nSUBTITLE\n{sub}\n\nKEYWORDS\n{keys}\n\nPROMOTIONAL TEXT\n{short}\n\nDESCRIPTION\n{full}\n')
print(len(S), 'languages ok')

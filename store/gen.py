import os,json
D='/home/user/pick-bright/store/listing/'
L={
'el-GR':('PickBright: τροφές, καλλυντικά','Σκάναρε τρόφιμα και καλλυντικά και δες τι έχουν μέσα, με βαθμό 0-100.','''Σκάναρε το barcode και δες αμέσως τι αγοράζεις.

Το PickBright δίνει σε τρόφιμα και καλλυντικά έναν βαθμό από 0 έως 100 και σου δείχνει γιατί: ζάχαρη, αλάτι, λιπαρά, φυτικές ίνες, πρόσθετα και συστατικά, με απλά λόγια και χρώματα.

ΤΙ ΚΑΝΕΙΣ
• Σκανάρεις με την κάμερα ή γράφεις τον αριθμό
• Βλέπεις τι ανεβάζει και τι ρίχνει τον βαθμό
• Βρίσκεις παρόμοια προϊόντα με καλύτερο βαθμό
• Διαβάζεις τι κάνει κάθε συστατικό ενός καλλυντικού
• Κρατάς ιστορικό, αποθηκευμένα, το ράφι και τη ρουτίνα σου
• Προσθέτεις προϊόν που λείπει, με φωτογραφία της ετικέτας

ΧΩΡΕΣ ΚΑΙ ΓΛΩΣΣΕΣ
Ελλάδα, Ολλανδία, Βέλγιο, Γερμανία, Πολωνία, Ρουμανία και Ηνωμένο Βασίλειο. 7 γλώσσες.

ΤΙΜΙΑ ΣΤΟΙΧΕΙΑ
Πάνω από 900.000 τρόφιμα και 60.000 καλλυντικά από τις ανοιχτές βάσεις Open Food Facts και Open Beauty Facts. Όταν τα στοιχεία δεν φτάνουν, δεν μαντεύουμε: σου λέμε ότι δεν υπάρχει βαθμός.

ΧΩΡΙΣ ΔΙΑΦΗΜΙΣΕΙΣ
Λειτουργεί χωρίς λογαριασμό. Οι φωτογραφίες ετικέτας διαβάζονται μέσα στο κινητό σου.

Ο βαθμός είναι δική μας εκτίμηση και όχι ιατρική ή διατροφική συμβουλή. Για αλλεργίες διάβαζε πάντα τη συσκευασία.'''),
'en-GB':('PickBright: food & cosmetics','Scan food and cosmetics and see what is inside, with a score from 0 to 100.','''Scan the barcode and see at once what you are buying.

PickBright gives food and cosmetics a score from 0 to 100 and shows you why: sugar, salt, fat, fibre, additives and ingredients, in plain words and colours.

WHAT YOU CAN DO
• Scan with the camera or type the number
• See what raises and what lowers the score
• Find similar products with a better score
• Read what each cosmetic ingredient does
• Keep your history, saved items, shelf and routine
• Add a missing product with a photo of its label

COUNTRIES AND LANGUAGES
Greece, the Netherlands, Belgium, Germany, Poland, Romania and the United Kingdom. 7 languages.

HONEST DATA
Over 900,000 foods and 60,000 cosmetics from the open databases Open Food Facts and Open Beauty Facts. When there is not enough data we do not guess: we tell you there is no score.

NO ADS
Works without an account. Label photos are read on your phone.

The score is our own estimate and not medical or dietary advice. For allergies, always read the package.'''),
'nl-NL':('PickBright: eten & cosmetica','Scan voeding en cosmetica en zie wat erin zit, met een score van 0 tot 100.','''Scan de barcode en zie meteen wat je koopt.

PickBright geeft voeding en cosmetica een score van 0 tot 100 en laat zien waarom: suiker, zout, vet, vezels, additieven en ingrediënten, in gewone woorden en kleuren.

WAT JE KUNT DOEN
• Scan met de camera of typ het nummer
• Zie wat de score verhoogt en verlaagt
• Vind vergelijkbare producten met een betere score
• Lees wat elk ingrediënt in cosmetica doet
• Bewaar je geschiedenis, favorieten, plank en routine
• Voeg een ontbrekend product toe met een foto van het etiket

LANDEN EN TALEN
Nederland, België, Duitsland, Griekenland, Polen, Roemenië en het Verenigd Koninkrijk. 7 talen.

EERLIJKE GEGEVENS
Meer dan 900.000 voedingsproducten en 60.000 cosmeticaproducten uit de open databanken Open Food Facts en Open Beauty Facts. Zijn er te weinig gegevens, dan gokken we niet: we zeggen dat er geen score is.

ZONDER RECLAME
Werkt zonder account. Foto's van etiketten worden op je telefoon gelezen.

De score is onze eigen inschatting en geen medisch of voedingsadvies. Lees bij allergieën altijd de verpakking.'''),
'de-DE':('PickBright: Essen & Kosmetik','Scanne Lebensmittel und Kosmetik und sieh, was drin ist: 0 bis 100 Punkte.','''Scanne den Barcode und sieh sofort, was du kaufst.

PickBright gibt Lebensmitteln und Kosmetik 0 bis 100 Punkte und zeigt dir, warum: Zucker, Salz, Fett, Ballaststoffe, Zusatzstoffe und Inhaltsstoffe, in einfachen Worten und Farben.

DAS KANNST DU TUN
• Mit der Kamera scannen oder die Nummer eingeben
• Sehen, was Punkte bringt und was Punkte kostet
• Ähnliche Produkte mit mehr Punkten finden
• Lesen, was jeder Inhaltsstoff in Kosmetik tut
• Verlauf, Gemerktes, Regal und Routine behalten
• Fehlende Produkte mit einem Foto vom Etikett ergänzen

LÄNDER UND SPRACHEN
Deutschland, Niederlande, Belgien, Griechenland, Polen, Rumänien und Vereinigtes Königreich. 7 Sprachen.

EHRLICHE DATEN
Über 900.000 Lebensmittel und 60.000 Kosmetikprodukte aus den offenen Datenbanken Open Food Facts und Open Beauty Facts. Reichen die Daten nicht, raten wir nicht: Wir sagen dir, dass es keine Punkte gibt.

OHNE WERBUNG
Funktioniert ohne Konto. Fotos von Etiketten werden auf deinem Handy gelesen.

Die Punkte sind unsere eigene Einschätzung, keine medizinische Beratung und keine Ernährungsberatung. Lies bei Allergien immer die Packung.'''),
'fr-FR':('PickBright : aliments, beauté','Scanne aliments et cosmétiques et vois ce qu’ils contiennent, noté sur 100.','''Scanne le code-barres et vois tout de suite ce que tu achètes.

PickBright donne aux aliments et aux cosmétiques une note de 0 à 100 et t’explique pourquoi : sucre, sel, graisses, fibres, additifs et ingrédients, avec des mots simples et des couleurs.

CE QUE TU PEUX FAIRE
• Scanner avec la caméra ou taper le numéro
• Voir ce qui monte et ce qui baisse la note
• Trouver des produits similaires mieux notés
• Lire à quoi sert chaque ingrédient d’un cosmétique
• Garder ton historique, tes favoris, ton étagère et ta routine
• Ajouter un produit manquant avec une photo de l’étiquette

PAYS ET LANGUES
Belgique, Pays-Bas, Allemagne, Grèce, Pologne, Roumanie et Royaume-Uni. 7 langues.

DES DONNÉES HONNÊTES
Plus de 900 000 aliments et 60 000 cosmétiques issus des bases ouvertes Open Food Facts et Open Beauty Facts. Quand les données manquent, nous ne devinons pas : nous te disons qu’il n’y a pas de note.

SANS PUBLICITÉ
Fonctionne sans compte. Les photos d’étiquettes sont lues sur ton téléphone.

La note est notre propre estimation et non un conseil médical ou nutritionnel. En cas d’allergie, lis toujours l’emballage.'''),
'pl-PL':('PickBright: żywność, kosmetyki','Skanuj żywność i kosmetyki i sprawdź, co zawierają. Ocena od 0 do 100.','''Zeskanuj kod kreskowy i od razu zobacz, co kupujesz.

PickBright ocenia żywność i kosmetyki od 0 do 100 i pokazuje dlaczego: cukier, sól, tłuszcz, błonnik, dodatki i składniki, prostymi słowami i kolorami.

CO MOŻESZ ZROBIĆ
• Skanować aparatem lub wpisać numer
• Zobaczyć, co podnosi, a co obniża ocenę
• Znaleźć podobne produkty z lepszą oceną
• Przeczytać, do czego służy każdy składnik kosmetyku
• Zachować historię, zapisane produkty, półkę i rutynę
• Dodać brakujący produkt ze zdjęciem etykiety

KRAJE I JĘZYKI
Polska, Niemcy, Holandia, Belgia, Grecja, Rumunia i Wielka Brytania. 7 języków.

UCZCIWE DANE
Ponad 900 000 produktów spożywczych i 60 000 kosmetyków z otwartych baz Open Food Facts i Open Beauty Facts. Gdy danych jest za mało, nie zgadujemy: mówimy, że nie ma oceny.

BEZ REKLAM
Działa bez konta. Zdjęcia etykiet są odczytywane w telefonie.

Ocena to nasze własne oszacowanie, a nie porada medyczna ani dietetyczna. Przy alergii zawsze czytaj opakowanie.'''),
'ro':('PickBright: hrană, cosmetice','Scanează alimente și cosmetice și vezi ce conțin, cu punctaj de la 0 la 100.','''Scanează codul de bare și vezi imediat ce cumperi.

PickBright dă alimentelor și cosmeticelor un punctaj de la 0 la 100 și îți arată de ce: zahăr, sare, grăsimi, fibre, aditivi și ingrediente, în cuvinte simple și culori.

CE POȚI FACE
• Scanezi cu camera sau scrii numărul
• Vezi ce crește și ce scade punctajul
• Găsești produse similare cu punctaj mai bun
• Citești la ce folosește fiecare ingredient cosmetic
• Păstrezi istoricul, salvatele, raftul și rutina ta
• Adaugi un produs lipsă cu o fotografie a etichetei

ȚĂRI ȘI LIMBI
România, Grecia, Germania, Țările de Jos, Belgia, Polonia și Regatul Unit. 7 limbi.

DATE ONESTE
Peste 900.000 de alimente și 60.000 de cosmetice din bazele deschise Open Food Facts și Open Beauty Facts. Când datele nu ajung, nu ghicim: îți spunem că nu există punctaj.

FĂRĂ RECLAME
Funcționează fără cont. Fotografiile etichetelor sunt citite pe telefonul tău.

Punctajul este estimarea noastră și nu un sfat medical sau nutrițional. Pentru alergii, citește mereu ambalajul.''')}
for k,(a,b,c) in L.items():
    assert len(a)<=30,(k,len(a),a); assert len(b)<=80,(k,len(b)); assert len(c)<=4000
    os.makedirs(D+k,exist_ok=True)
    for n,x in (('title',a),('short',b),('full',c)): open(f'{D}{k}/{n}.txt','w').write(x+'\n')
print('texts ok',len(L))

export const LANGS = { el: 'Ελληνικά', en: 'English', nl: 'Nederlands', fr: 'Français', de: 'Deutsch', pl: 'Polski', ro: 'Română' };
const O = Object.keys(LANGS);
export const COUNTRIES = [['GR', ['el', 'en'], 0], ['NL', ['nl', 'en'], 0], ['BE', ['nl', 'fr', 'de', 'en'], 1], ['DE', ['de', 'en'], 1], ['PL', ['pl', 'en'], 1], ['RO', ['ro', 'en'], 1], ['UK', ['en'], 1]];
// Order of every row: el | en | nl | fr | de | pl | ro
const T = `
GR|Ελλάδα|Greece|Griekenland|Grèce|Griechenland|Grecja|Grecia
NL|Ολλανδία|Netherlands|Nederland|Pays-Bas|Niederlande|Holandia|Țările de Jos
BE|Βέλγιο|Belgium|België|Belgique|Belgien|Belgia|Belgia
DE|Γερμανία|Germany|Duitsland|Allemagne|Deutschland|Niemcy|Germania
PL|Πολωνία|Poland|Polen|Pologne|Polen|Polska|Polonia
RO|Ρουμανία|Romania|Roemenië|Roumanie|Rumänien|Rumunia|România
UK|Ηνωμένο Βασίλειο|United Kingdom|Verenigd Koninkrijk|Royaume-Uni|Vereinigtes Königreich|Wielka Brytania|Regatul Unit
trial|δοκιμαστικά|trial|proefversie|version test|Testphase|wersja próbna|versiune de test
pickCountry|Σε ποια χώρα ψωνίζεις;|Where do you shop?|Waar doe je boodschappen?|Où fais-tu tes courses ?|Wo kaufst du ein?|Gdzie robisz zakupy?|Unde faci cumpărăturile?
pickLang|Γλώσσα|Language|Taal|Langue|Sprache|Język|Limba
start|Ξεκίνα|Start|Begin|Commencer|Starten|Zacznij|Începe
startNote|Οι βαθμοί είναι πληροφορία, όχι ιατρική συμβουλή. Για αλλεργίες διάβαζε πάντα τη συσκευασία.|Scores are information, not medical advice. For allergies, always read the package.|Scores zijn informatie, geen medisch advies. Lees bij allergieën altijd de verpakking.|Les notes informent, elles ne remplacent pas un avis médical. En cas d'allergie, lis toujours l'emballage.|Die Punkte sind Information, kein ärztlicher Rat. Bei Allergien immer die Packung lesen.|Oceny to informacja, nie porada medyczna. Przy alergiach zawsze czytaj opakowanie.|Punctajele sunt informative, nu sfat medical. Pentru alergii citește mereu ambalajul.
food|Φαγητό|Food|Eten|Aliments|Essen|Jedzenie|Mâncare
beauty|Ομορφιά|Beauty|Verzorging|Beauté|Kosmetik|Kosmetyki|Cosmetice
scan|Σάρωση|Scan|Scan|Scanner|Scannen|Skanuj|Scanează
search|Αναζήτηση|Search|Zoeken|Chercher|Suche|Szukaj|Caută
profile|Προφίλ|Profile|Profiel|Profil|Profil|Profil|Profil
excellent|Εξαιρετικό|Excellent|Uitstekend|Excellent|Ausgezeichnet|Znakomity|Excelent
good|Καλό|Good|Goed|Bon|Gut|Dobry|Bun
fair|Μέτριο|Fair|Matig|Moyen|Mittel|Średni|Mediu
poor|Κακό|Poor|Slecht|Mauvais|Schlecht|Słaby|Slab
bad|Πολύ κακό|Very poor|Zeer slecht|Très mauvais|Sehr schlecht|Bardzo słaby|Foarte slab
noScore|Χωρίς βαθμό|No score|Geen score|Pas de note|Keine Punkte|Bez oceny|Fără punctaj
why_missing|Δεν υπάρχουν αρκετά στοιχεία για βαθμό. Δεν μαντεύουμε.|There is not enough data for a score. We do not guess.|Er zijn te weinig gegevens voor een score. We gokken niet.|Il n'y a pas assez de données pour une note. Nous ne devinons pas.|Für eine Bewertung fehlen Angaben. Wir raten nicht.|Za mało danych, aby wystawić ocenę. Nie zgadujemy.|Nu sunt destule date pentru un punctaj. Nu ghicim.
why_implausible|Οι τιμές που υπάρχουν δεν βγάζουν νόημα, οπότε δεν δίνουμε βαθμό. Έλεγξε τη συσκευασία.|The stored values do not add up, so we give no score. Check the package.|De opgeslagen waarden kloppen niet, dus we geven geen score. Kijk op de verpakking.|Les valeurs enregistrées sont incohérentes, donc pas de note. Vérifie l'emballage.|Die gespeicherten Werte passen nicht zusammen, daher keine Punkte. Prüfe die Packung.|Zapisane wartości są niespójne, więc nie ma oceny. Sprawdź opakowanie.|Valorile salvate nu se potrivesc, deci nu dăm punctaj. Verifică ambalajul.
why_alcohol|Δεν βαθμολογούμε αλκοόλ.|We do not score alcohol.|Alcohol krijgt geen score.|Nous ne notons pas l'alcool.|Alkohol bewerten wir nicht.|Nie oceniamy alkoholu.|Nu punctăm alcoolul.
why_baby|Οι βρεφικές τροφές έχουν δικούς τους κανόνες και δεν βαθμολογούνται εδώ.|Baby food follows its own rules and is not scored here.|Babyvoeding heeft eigen regels en krijgt hier geen score.|Les aliments pour bébé ont leurs propres règles et ne sont pas notés ici.|Für Babynahrung gelten eigene Regeln, sie wird hier nicht bewertet.|Żywność dla niemowląt ma własne zasady i nie jest tu oceniana.|Hrana pentru bebeluși are reguli proprii și nu este punctată aici.
why_supplement|Δεν βαθμολογούμε συμπληρώματα διατροφής.|We do not score supplements.|Supplementen krijgen geen score.|Nous ne notons pas les compléments.|Nahrungsergänzung bewerten wir nicht.|Nie oceniamy suplementów.|Nu punctăm suplimentele.
why_prepare|Ετοιμάζεται στο σπίτι, οπότε ο βαθμός εξαρτάται από το πώς το φτιάχνεις.|You prepare this at home, so a score depends on how you make it.|Je maakt dit thuis klaar, dus een score hangt af van de bereiding.|Il se prépare à la maison : la note dépend de ta recette.|Das bereitest du selbst zu, die Punkte hängen von der Zubereitung ab.|Przygotowujesz to w domu, więc ocena zależy od sposobu przyrządzenia.|Se prepară acasă, deci punctajul depinde de preparare.
why_unreadable|Δεν αναγνωρίσαμε αρκετά συστατικά για να δώσουμε βαθμό.|We did not recognise enough ingredients to give a score.|We herkenden te weinig ingrediënten voor een score.|Trop peu d'ingrédients reconnus pour donner une note.|Zu wenige Inhaltsstoffe erkannt, daher keine Punkte.|Rozpoznaliśmy za mało składników, aby wystawić ocenę.|Am recunoscut prea puține ingrediente pentru un punctaj.
whyScore|Γιατί αυτός ο βαθμός|Why this score|Waarom deze score|Pourquoi cette note|Warum diese Punkte|Skąd ta ocena|De ce acest punctaj
startsAt|Ξεκινάμε από 100|We start at 100|We beginnen bij 100|On part de 100|Start bei 100|Zaczynamy od 100|Pornim de la 100
per100g|ανά 100 g|per 100 g|per 100 g|pour 100 g|pro 100 g|na 100 g|la 100 g
per100ml|ανά 100 ml|per 100 ml|per 100 ml|pour 100 ml|pro 100 ml|na 100 ml|la 100 ml
sugars|Σάκχαρα|Sugars|Suikers|Sucres|Zucker|Cukry|Zaharuri
satfat|Κορεσμένα λιπαρά|Saturated fat|Verzadigd vet|Graisses saturées|Gesättigte Fettsäuren|Tłuszcze nasycone|Grăsimi saturate
salt|Αλάτι|Salt|Zout|Sel|Salz|Sól|Sare
energy|Θερμίδες|Calories|Calorieën|Calories|Kalorien|Kalorie|Calorii
fibre|Φυτικές ίνες|Fibre|Vezels|Fibres|Ballaststoffe|Błonnik|Fibre
protein|Πρωτεΐνες|Protein|Eiwitten|Protéines|Eiweiß|Białko|Proteine
fat|Λιπαρά|Fat|Vetten|Matières grasses|Fett|Tłuszcz|Grăsimi
additives|Πρόσθετα με προειδοποίηση|Additives with a warning|Additieven met waarschuwing|Additifs signalés|Zusatzstoffe mit Hinweis|Dodatki z ostrzeżeniem|Aditivi cu avertisment
sweeteners|Γλυκαντικά|Sweeteners|Zoetstoffen|Édulcorants|Süßstoffe|Słodziki|Îndulcitori
allergens|Αλλεργιογόνα αρώματος|Fragrance allergens|Parfumallergenen|Allergènes de parfum|Duftstoff-Allergene|Alergeny zapachowe|Alergeni de parfum
perfume|Άρωμα|Perfume|Parfum|Parfum|Parfüm|Kompozycja zapachowa|Parfum
restricted|Συστατικά με περιορισμό|Restricted ingredients|Beperkte ingrediënten|Ingrédients réglementés|Beschränkte Stoffe|Składniki z ograniczeniami|Ingrediente restricționate
prohibited|Απαγορευμένα στην ΕΕ|Banned in the EU|Verboden in de EU|Interdits dans l'UE|In der EU verboten|Zakazane w UE|Interzise în UE
low|χαμηλά|low|laag|faible|niedrig|mało|scăzut
mid|μέτρια|medium|gemiddeld|moyen|mittel|średnio|mediu
high|υψηλά|high|hoog|élevé|hoch|dużo|ridicat
partial|Λείπει η λίστα συστατικών, οπότε δεν ξέρουμε για πρόσθετα. Ο βαθμός είναι προσωρινός και δεν ξεπερνά το 79.|The ingredient list is missing, so additives are unknown. The score is provisional and capped at 79.|De ingrediëntenlijst ontbreekt, dus additieven zijn onbekend. De score is voorlopig en maximaal 79.|La liste d'ingrédients manque, les additifs sont inconnus. Note provisoire, plafonnée à 79.|Die Zutatenliste fehlt, Zusatzstoffe sind unbekannt. Vorläufige Punkte, höchstens 79.|Brak listy składników, więc dodatki są nieznane. Ocena wstępna, najwyżej 79.|Lipsește lista de ingrediente, deci aditivii sunt necunoscuți. Punctaj provizoriu, maximum 79.
bannedNote|Στη λίστα υπάρχει συστατικό που απαγορεύεται πλέον στην ΕΕ. Μπορεί να είναι παλιά εγγραφή: σύγκρινε με τη συσκευασία.|The list contains an ingredient now banned in the EU. It may be an old record: compare with the package.|De lijst bevat een ingrediënt dat nu verboden is in de EU. Mogelijk is het een oude vermelding: vergelijk met de verpakking.|La liste contient un ingrédient désormais interdit dans l'UE. La fiche est peut-être ancienne : compare avec l'emballage.|Die Liste enthält einen Stoff, der in der EU inzwischen verboten ist. Der Eintrag kann alt sein: vergleiche mit der Packung.|Na liście jest składnik obecnie zakazany w UE. Wpis może być stary: porównaj z opakowaniem.|Lista conține un ingredient interzis acum în UE. Înregistrarea poate fi veche: compară cu ambalajul.
doseNote|Η ετικέτα δεν γράφει ποσότητες. «Με περιορισμό» σημαίνει ότι ο νόμος βάζει όριο, όχι ότι το προϊόν το ξεπερνά.|Labels do not show amounts. "Restricted" means the law sets a limit, not that this product exceeds it.|Etiketten tonen geen hoeveelheden. 'Beperkt' betekent dat de wet een grens stelt, niet dat dit product die overschrijdt.|L'étiquette n'indique pas les quantités. « Réglementé » signifie que la loi fixe une limite, pas que ce produit la dépasse.|Etiketten nennen keine Mengen. „Beschränkt“ heißt, dass es ein gesetzliches Limit gibt, nicht dass es überschritten wird.|Etykiety nie podają ilości. „Z ograniczeniami” oznacza limit prawny, a nie jego przekroczenie.|Etichetele nu arată cantitățile. „Restricționat” înseamnă că legea pune o limită, nu că produsul o depășește.
ingredients|Συστατικά|Ingredients|Ingrediënten|Ingrédients|Zutaten|Składniki|Ingrediente
allAdditives|Πρόσθετα|Additives|Additieven|Additifs|Zusatzstoffe|Dodatki|Aditivi
risk_h|Η EFSA βρήκε ότι πολλοί μπορεί να ξεπερνούν το ασφαλές όριο|EFSA found many people may exceed the safe intake|EFSA: veel mensen kunnen de veilige inname overschrijden|L'EFSA estime que beaucoup peuvent dépasser la dose sûre|EFSA: viele können die sichere Menge überschreiten|EFSA: wiele osób może przekraczać bezpieczne spożycie|EFSA: mulți pot depăși doza sigură
risk_m|Η EFSA βρήκε ότι κάποιοι μπορεί να ξεπερνούν το ασφαλές όριο|EFSA found some people may exceed the safe intake|EFSA: sommigen kunnen de veilige inname overschrijden|L'EFSA estime que certains peuvent dépasser la dose sûre|EFSA: manche können die sichere Menge überschreiten|EFSA: część osób może przekraczać bezpieczne spożycie|EFSA: unii pot depăși doza sigură
risk_n|Καμία ανησυχία στην αξιολόγηση της EFSA|No concern in the EFSA evaluation|Geen zorg in de EFSA-beoordeling|Pas d'inquiétude dans l'évaluation de l'EFSA|Keine Bedenken in der EFSA-Bewertung|Brak obaw w ocenie EFSA|Nicio îngrijorare în evaluarea EFSA
risk_x|Δεν επιτρέπεται πλέον σε τρόφιμα στην ΕΕ|No longer allowed in food in the EU|Niet meer toegestaan in voedsel in de EU|N'est plus autorisé dans les aliments dans l'UE|In der EU in Lebensmitteln nicht mehr erlaubt|Niedozwolony już w żywności w UE|Nu mai este permis în alimente în UE
risk_none|Δεν έχουμε ένδειξη κινδύνου, οπότε δεν μετράει στον βαθμό|We have no risk rating, so it does not count|Geen risico-oordeel bekend, telt niet mee|Pas d'avis de risque disponible, non compté|Keine Risikoangabe vorhanden, zählt nicht|Brak oceny ryzyka, nie wpływa na wynik|Nu avem o evaluare a riscului, nu contează
source|Πηγή|Source|Bron|Source|Quelle|Źródło|Sursă
better|Καλύτερες επιλογές στην ίδια κατηγορία|Better picks in the same category|Betere keuzes in dezelfde categorie|Mieux dans la même catégorie|Bessere Wahl in derselben Kategorie|Lepszy wybór w tej kategorii|Alegeri mai bune din aceeași categorie
betterNote|Βρέθηκαν στα δεδομένα για: {c}. Δεν ξέρουμε αν τα έχει το δικό σου κατάστημα.|Listed in data for {c}. We cannot tell if your shop has them.|Bekend in de gegevens voor {c}. We weten niet of jouw winkel ze heeft.|Présents dans les données pour : {c}. Nous ignorons si ton magasin les a.|In den Daten für {c}. Ob dein Laden sie hat, wissen wir nicht.|Występują w danych dla: {c}. Nie wiemy, czy są w twoim sklepie.|Apar în datele pentru {c}. Nu știm dacă magazinul tău le are.
save|Αποθήκευση|Save|Bewaren|Enregistrer|Merken|Zapisz|Salvează
saved|Αποθηκεύτηκε|Saved|Bewaard|Enregistré|Gemerkt|Zapisano|Salvat
fix|Διόρθωση στοιχείων|Correct the details|Gegevens verbeteren|Corriger les données|Angaben korrigieren|Popraw dane|Corectează datele
dataFrom|Στοιχεία από {s}, τελευταία αλλαγή {y}.|Data from {s}, last changed {y}.|Gegevens van {s}, laatst gewijzigd {y}.|Données de {s}, dernière modification {y}.|Daten von {s}, zuletzt geändert {y}.|Dane z {s}, ostatnia zmiana {y}.|Date din {s}, ultima modificare {y}.
yours|Το πρόσθεσες εσύ. Μένει μόνο σε αυτό το κινητό.|You added this. It stays on this phone only.|Door jou toegevoegd. Blijft alleen op deze telefoon.|Ajouté par toi. Reste uniquement sur ce téléphone.|Von dir hinzugefügt. Bleibt nur auf diesem Handy.|Dodane przez ciebie. Zostaje tylko w tym telefonie.|Adăugat de tine. Rămâne doar pe acest telefon.
scanHint|Κράτα το barcode μέσα στο πλαίσιο|Hold the barcode inside the frame|Houd de barcode in het kader|Place le code-barres dans le cadre|Halte den Barcode in den Rahmen|Trzymaj kod kreskowy w ramce|Ține codul de bare în cadru
typeCode|Ή γράψε τον αριθμό|Or type the number|Of typ het nummer|Ou tape le numéro|Oder Nummer eingeben|Lub wpisz numer|Sau scrie numărul
find|Βρες το|Find it|Zoek op|Trouver|Finden|Znajdź|Găsește
fromPhoto|Διάβασε από φωτογραφία|Read from a photo|Lees van een foto|Lire depuis une photo|Aus Foto lesen|Odczytaj ze zdjęcia|Citește dintr-o fotografie
light|Φως|Light|Licht|Lumière|Licht|Światło|Lumină
badCode|Αυτός ο αριθμός δεν είναι σωστό barcode. Έλεγξε τα ψηφία.|That is not a valid barcode. Check the digits.|Dit is geen geldige barcode. Controleer de cijfers.|Ce code-barres n'est pas valide. Vérifie les chiffres.|Das ist kein gültiger Barcode. Prüfe die Ziffern.|To nie jest poprawny kod. Sprawdź cyfry.|Codul nu este valid. Verifică cifrele.
noCodePhoto|Δεν βρέθηκε barcode στη φωτογραφία. Πλησίασε και δοκίμασε ξανά.|No barcode found in the photo. Move closer and try again.|Geen barcode gevonden op de foto. Ga dichterbij en probeer opnieuw.|Aucun code-barres sur la photo. Approche-toi et réessaie.|Kein Barcode im Foto gefunden. Geh näher ran und versuch es erneut.|Nie znaleziono kodu na zdjęciu. Podejdź bliżej i spróbuj ponownie.|Nu am găsit un cod în fotografie. Apropie-te și încearcă din nou.
camDenied|Η κάμερα είναι κλειστή για αυτή τη σελίδα. Άνοιξέ την από τις ρυθμίσεις του browser ή γράψε τον αριθμό.|The camera is off for this page. Allow it in your browser settings or type the number.|De camera staat uit voor deze pagina. Sta hem toe in je browser of typ het nummer.|La caméra est bloquée pour cette page. Autorise-la dans le navigateur ou tape le numéro.|Die Kamera ist für diese Seite gesperrt. Erlaube sie im Browser oder gib die Nummer ein.|Aparat jest zablokowany dla tej strony. Zezwól w przeglądarce lub wpisz numer.|Camera este blocată pentru această pagină. Permite-o în browser sau scrie numărul.
camNone|Δεν άνοιξε κάμερα σε αυτή τη συσκευή. Γράψε τον αριθμό ή διάλεξε φωτογραφία.|No camera could be opened. Type the number or choose a photo.|Er kon geen camera worden geopend. Typ het nummer of kies een foto.|Impossible d'ouvrir une caméra. Tape le numéro ou choisis une photo.|Keine Kamera verfügbar. Gib die Nummer ein oder wähle ein Foto.|Nie udało się otworzyć aparatu. Wpisz numer lub wybierz zdjęcie.|Nu s-a putut deschide camera. Scrie numărul sau alege o fotografie.
looking|Ψάχνω το προϊόν|Looking up the product|Product zoeken|Recherche du produit|Produkt wird gesucht|Szukam produktu|Caut produsul
offline|Δεν έχουμε σύνδεση με τα δεδομένα, οπότε δεν ξέρουμε αν υπάρχει το προϊόν.|We cannot reach the data, so we do not know if the product exists.|We kunnen de gegevens niet bereiken, dus we weten niet of het product bestaat.|Données inaccessibles : impossible de savoir si le produit existe.|Die Daten sind nicht erreichbar, daher wissen wir nicht, ob es das Produkt gibt.|Brak połączenia z danymi, nie wiemy, czy produkt istnieje.|Nu putem accesa datele, deci nu știm dacă produsul există.
retry|Δοκίμασε ξανά|Try again|Probeer opnieuw|Réessayer|Erneut versuchen|Spróbuj ponownie|Încearcă din nou
notFound|Δεν το έχουμε ακόμα|We do not have this one yet|Deze hebben we nog niet|Nous ne l'avons pas encore|Das haben wir noch nicht|Tego jeszcze nie mamy|Nu îl avem încă
notFoundText|Φωτογράφισε την ετικέτα και θα πάρεις βαθμό αμέσως.|Photograph the label and get a score right away.|Fotografeer het etiket en krijg direct een score.|Photographie l'étiquette et obtiens une note tout de suite.|Fotografiere das Etikett und erhalte sofort Punkte.|Zrób zdjęcie etykiety i od razu otrzymaj ocenę.|Fotografiază eticheta și primești imediat un punctaj.
add|Πρόσθεσέ το|Add it|Voeg toe|L'ajouter|Hinzufügen|Dodaj|Adaugă-l
addTitle|Νέο προϊόν|New product|Nieuw product|Nouveau produit|Neues Produkt|Nowy produkt|Produs nou
kind|Τι είναι;|What is it?|Wat is het?|Qu'est-ce que c'est ?|Was ist es?|Co to jest?|Ce este?
drink|Ποτό|Drink|Drank|Boisson|Getränk|Napój|Băutură
name|Όνομα προϊόντος|Product name|Productnaam|Nom du produit|Produktname|Nazwa produktu|Numele produsului
brand|Μάρκα|Brand|Merk|Marque|Marke|Marka|Marcă
photoIngr|Φωτογράφισε τα συστατικά|Photograph the ingredients|Fotografeer de ingrediënten|Photographier les ingrédients|Zutaten fotografieren|Sfotografuj składniki|Fotografiază ingredientele
photoNutr|Φωτογράφισε τον πίνακα διατροφής|Photograph the nutrition table|Fotografeer de voedingstabel|Photographier le tableau nutritionnel|Nährwerttabelle fotografieren|Sfotografuj tabelę wartości|Fotografiază tabelul nutrițional
reading|Διαβάζω την ετικέτα|Reading the label|Etiket lezen|Lecture de l'étiquette|Etikett wird gelesen|Czytam etykietę|Citesc eticheta
checkText|Έλεγξε τα νούμερα με τη συσκευασία. Η ανάγνωση κάνει λάθη.|Check the numbers against the package. Reading makes mistakes.|Controleer de cijfers met de verpakking. Het lezen maakt fouten.|Compare les chiffres avec l'emballage. La lecture fait des erreurs.|Vergleiche die Zahlen mit der Packung. Beim Lesen passieren Fehler.|Porównaj liczby z opakowaniem. Odczyt bywa błędny.|Verifică cifrele cu ambalajul. Citirea poate greși.
readFail|Δεν διαβάστηκε. Βγάλε πιο κοντινή φωτογραφία με καλό φως ή γράψ' το με το χέρι.|Could not read it. Take a closer photo in good light or type it in.|Niet gelukt. Maak een foto van dichterbij met goed licht of typ het in.|Lecture impossible. Reprends de plus près avec une bonne lumière ou saisis-le.|Nicht lesbar. Mach ein näheres Foto bei gutem Licht oder tippe es ein.|Nie udało się odczytać. Zrób zdjęcie z bliska w dobrym świetle lub wpisz ręcznie.|Nu s-a putut citi. Fă o poză mai de aproape, cu lumină bună, sau scrie manual.
saveProduct|Αποθήκευση και βαθμός|Save and score|Bewaar en geef score|Enregistrer et noter|Speichern und bewerten|Zapisz i oceń|Salvează și punctează
saveFail|Δεν αποθηκεύτηκε. Ο χώρος του κινητού ίσως είναι γεμάτος.|Not saved. The phone storage may be full.|Niet bewaard. De opslag is misschien vol.|Non enregistré. Le stockage est peut-être plein.|Nicht gespeichert. Der Speicher ist vielleicht voll.|Nie zapisano. Pamięć może być pełna.|Nu s-a salvat. Memoria poate fi plină.
needName|Γράψε το όνομα του προϊόντος.|Enter the product name.|Vul de productnaam in.|Indique le nom du produit.|Gib den Produktnamen ein.|Wpisz nazwę produktu.|Scrie numele produsului.
searchFood|Γάλα, μπισκότα, μάρκα|Milk, biscuits, a brand|Melk, koekjes, een merk|Lait, biscuits, une marque|Milch, Kekse, eine Marke|Mleko, ciastka, marka|Lapte, biscuiți, o marcă
searchBeauty|Σαμπουάν, κρέμα, μάρκα|Shampoo, cream, a brand|Shampoo, crème, een merk|Shampooing, crème, une marque|Shampoo, Creme, eine Marke|Szampon, krem, marka|Șampon, cremă, o marcă
noResults|Δεν βρέθηκε τίποτα για «{q}». Δοκίμασε μία μόνο λέξη ή σάρωσε το barcode.|Nothing found for "{q}". Try a single word or scan the barcode.|Niets gevonden voor '{q}'. Probeer één woord of scan de barcode.|Rien pour « {q} ». Essaie un seul mot ou scanne le code-barres.|Nichts zu „{q}“ gefunden. Versuch ein einzelnes Wort oder scanne den Barcode.|Brak wyników dla „{q}”. Spróbuj jednego słowa lub zeskanuj kod.|Nimic pentru „{q}”. Încearcă un singur cuvânt sau scanează codul.
shelves|Ράφια|Shelves|Schappen|Rayons|Regale|Półki|Rafturi
shelfNote|Από τα προϊόντα με τα πληρέστερα στοιχεία: {c}|From the best documented products: {c}|Uit de best gedocumenteerde producten: {c}|Parmi les produits les mieux documentés : {c}|Aus den am besten dokumentierten Produkten: {c}|Z najlepiej opisanych produktów: {c}|Dintre produsele cel mai bine documentate: {c}
recent|Πρόσφατα|Recent|Recent|Récents|Zuletzt|Ostatnie|Recente
noRecent|Σάρωσε το πρώτο σου προϊόν και θα το βρίσκεις εδώ.|Scan your first product and it will show up here.|Scan je eerste product, dan vind je het hier terug.|Scanne ton premier produit, il apparaîtra ici.|Scanne dein erstes Produkt, dann erscheint es hier.|Zeskanuj pierwszy produkt, a pojawi się tutaj.|Scanează primul produs și îl vei găsi aici.
beautyText|Σάρωσε καλλυντικό για να δεις αλλεργιογόνα αρώματος, συστατικά με περιορισμό και απαγορευμένα στην ΕΕ.|Scan a cosmetic to see fragrance allergens, restricted ingredients and EU bans.|Scan een cosmeticaproduct voor parfumallergenen, beperkte en in de EU verboden stoffen.|Scanne un cosmétique pour voir allergènes de parfum, ingrédients réglementés et interdits dans l'UE.|Scanne Kosmetik und sieh Duftstoff-Allergene, beschränkte und in der EU verbotene Stoffe.|Zeskanuj kosmetyk, aby zobaczyć alergeny zapachowe, składniki z ograniczeniami i zakazane w UE.|Scanează un cosmetic ca să vezi alergeni de parfum, ingrediente restricționate și interzise în UE.
beautyThin|Τα δεδομένα καλλυντικών είναι ακόμα λίγα ({n} για {c}). Αν λείπει κάτι, φωτογράφισε τα συστατικά.|Cosmetics data is still thin ({n} for {c}). If something is missing, photograph the ingredients.|Er zijn nog weinig cosmeticagegevens ({n} voor {c}). Ontbreekt iets, fotografeer dan de ingrediënten.|Peu de données cosmétiques pour l'instant ({n} pour {c}). S'il manque un produit, photographie les ingrédients.|Noch wenige Kosmetikdaten ({n} für {c}). Fehlt etwas, fotografiere die Inhaltsstoffe.|Danych o kosmetykach jest jeszcze mało ({n}, {c}). Jeśli czegoś brakuje, sfotografuj składniki.|Datele despre cosmetice sunt încă puține ({n} pentru {c}). Dacă lipsește ceva, fotografiază ingredientele.
favourites|Αποθηκευμένα|Saved|Bewaard|Enregistrés|Gemerkt|Zapisane|Salvate
noFavs|Πάτησε «Αποθήκευση» σε ένα προϊόν για να το κρατήσεις.|Tap "Save" on a product to keep it.|Tik op 'Bewaren' bij een product.|Touche « Enregistrer » sur un produit pour le garder.|Tippe bei einem Produkt auf „Merken“.|Dotknij „Zapisz” przy produkcie.|Apasă „Salvează” la un produs.
history|Ιστορικό σαρώσεων|Scan history|Scangeschiedenis|Historique|Scanverlauf|Historia skanów|Istoric scanări
shopTest|Τεστ καταστήματος|Shop test|Winkeltest|Test en magasin|Ladentest|Test w sklepie|Test în magazin
shopTestText|Σάρωσε ό,τι βρίσκεις στο ράφι και δες πόσα έχουμε.|Scan whatever is on the shelf and see how many we have.|Scan wat er op het schap staat en zie hoeveel we hebben.|Scanne ce qui est en rayon et vois combien nous en avons.|Scanne, was im Regal steht, und sieh, wie viele wir haben.|Skanuj to, co na półce, i sprawdź, ile mamy.|Scanează ce e pe raft și vezi câte avem.
scanned|Σαρώθηκαν|Scanned|Gescand|Scannés|Gescannt|Zeskanowane|Scanate
found|Βρέθηκαν|Found|Gevonden|Trouvés|Gefunden|Znalezione|Găsite
scored|Με βαθμό|With a score|Met score|Avec note|Mit Punkten|Z oceną|Cu punctaj
export|Κατέβασε τη λίστα|Download the list|Lijst downloaden|Télécharger la liste|Liste herunterladen|Pobierz listę|Descarcă lista
method|Πώς βγαίνει ο βαθμός|How the score works|Hoe de score werkt|Comment la note est calculée|So entsteht die Bewertung|Jak powstaje ocena|Cum se calculează punctajul
methodFood|Ξεκινάμε από 100 και αφαιρούμε βαθμούς για σάκχαρα, κορεσμένα λιπαρά, αλάτι και θερμίδες ανά 100 g ή ml. Μέτρο είναι τα βρετανικά όρια «χαμηλό» και «υψηλό», με αυστηρότερα όρια στα ποτά. Οι ίνες και οι πρωτεΐνες δίνουν λίγους βαθμούς πίσω. Στα λάδια μετράει το ποσοστό των κορεσμένων. Τα δικά του σάκχαρα στο γάλα (περίπου 5 g) δεν μετράνε.|We start at 100 and take off points for sugars, saturated fat, salt and calories per 100 g or ml. The yardstick is the UK "low" and "high" limits, with stricter ones for drinks. Fibre and protein give a few points back. For oils we look at the share of saturated fat. Milk's own sugar (about 5 g) does not count.|We beginnen bij 100 en trekken punten af voor suikers, verzadigd vet, zout en calorieën per 100 g of ml. Maatstaf zijn de Britse grenzen 'laag' en 'hoog', strenger voor dranken. Vezels en eiwitten geven enkele punten terug. Bij olie telt het aandeel verzadigd vet. De eigen suiker van melk (ongeveer 5 g) telt niet mee.|On part de 100 et on retire des points pour sucres, graisses saturées, sel et calories pour 100 g ou ml. La référence : les seuils britanniques « faible » et « élevé », plus stricts pour les boissons. Fibres et protéines rendent quelques points. Pour les huiles, c'est la part de graisses saturées qui compte. Le sucre naturel du lait (environ 5 g) n'est pas compté.|Start ist 100, Abzüge gibt es für Zucker, gesättigte Fettsäuren, Salz und Kalorien pro 100 g oder ml. Maßstab sind die britischen Grenzen „niedrig“ und „hoch“, strenger bei Getränken. Ballaststoffe und Eiweiß geben einige Punkte zurück. Bei Ölen zählt der Anteil gesättigter Fettsäuren. Milchzucker (etwa 5 g) zählt nicht.|Zaczynamy od 100 i odejmujemy punkty za cukry, tłuszcze nasycone, sól i kalorie na 100 g lub ml. Miarą są brytyjskie progi „nisko” i „wysoko”, ostrzejsze dla napojów. Błonnik i białko oddają kilka punktów. W olejach liczy się udział tłuszczów nasyconych. Naturalny cukier mleka (około 5 g) nie jest liczony.|Pornim de la 100 și scădem puncte pentru zaharuri, grăsimi saturate, sare și calorii la 100 g sau ml. Reperul sunt pragurile britanice „scăzut” și „ridicat”, mai stricte la băuturi. Fibrele și proteinele aduc câteva puncte înapoi. La uleiuri contează ponderea grăsimilor saturate. Zahărul natural din lapte (circa 5 g) nu se pune.
methodAdd|Πρόσθετα: έως 25 βαθμοί λιγότεροι, μόνο όταν η EFSA βρήκε ότι μπορεί να ξεπεραστεί το ασφαλές όριο ή όταν το πρόσθετο δεν επιτρέπεται πια. Γλυκαντικά: 12 βαθμοί λιγότεροι, γιατί ο ΠΟΥ (2023) δεν τα συνιστά για έλεγχο βάρους.|Additives: up to 25 points off, only where EFSA found the safe intake may be exceeded or the additive is no longer allowed. Sweeteners: 12 points off, because WHO (2023) advises against them for weight control.|Additieven: tot 25 punten eraf, alleen als EFSA vond dat de veilige inname kan worden overschreden of het additief niet meer mag. Zoetstoffen: 12 punten eraf, omdat de WHO (2023) ze afraadt voor gewichtsbeheersing.|Additifs : jusqu'à 25 points en moins, seulement si l'EFSA estime que la dose sûre peut être dépassée ou si l'additif n'est plus autorisé. Édulcorants : 12 points en moins, car l'OMS (2023) les déconseille pour le contrôle du poids.|Zusatzstoffe: bis 25 Punkte Abzug, nur wenn laut EFSA die sichere Menge überschritten werden kann oder der Stoff nicht mehr erlaubt ist. Süßstoffe: 12 Punkte Abzug, weil die WHO (2023) sie zur Gewichtskontrolle nicht empfiehlt.|Dodatki: do 25 punktów mniej, tylko gdy EFSA uznała, że można przekroczyć bezpieczne spożycie, lub gdy dodatek jest już niedozwolony. Słodziki: 12 punktów mniej, bo WHO (2023) odradza je do kontroli wagi.|Aditivi: până la 25 de puncte mai puțin, doar dacă EFSA a găsit că doza sigură poate fi depășită sau aditivul nu mai este permis. Îndulcitori: 12 puncte mai puțin, fiindcă OMS (2023) nu îi recomandă pentru controlul greutății.
methodBeauty|Καλλυντικά: αφαιρούμε 6 βαθμούς για κάθε αλλεργιογόνο αρώματος, για άρωμα και για κάθε συστατικό που ο ευρωπαϊκός κανονισμός 1223/2009 επιτρέπει μόνο με όριο. Απαγορευμένο συστατικό: το πολύ 10. Δεν εξετάζουμε ακόμα ορμονικούς διαταράκτες. Στη Βρετανία ισχύουν λίγο διαφορετικοί κανόνες.|Cosmetics: 6 points off for each fragrance allergen, for perfume and for each ingredient that EU Regulation 1223/2009 allows only within a limit. A banned ingredient caps the score at 10. We do not cover endocrine disruptors yet. Great Britain has slightly different rules.|Cosmetica: 6 punten eraf per parfumallergeen, voor parfum en per ingrediënt dat EU-verordening 1223/2009 alleen met een grens toestaat. Verboden ingrediënt: maximaal 10. Hormoonverstoorders beoordelen we nog niet. In Groot-Brittannië gelden iets andere regels.|Cosmétiques : 6 points en moins par allergène de parfum, pour le parfum et par ingrédient que le règlement UE 1223/2009 n'autorise qu'avec une limite. Ingrédient interdit : 10 au maximum. Les perturbateurs endocriniens ne sont pas encore couverts. Les règles britanniques diffèrent un peu.|Kosmetik: 6 Punkte Abzug je Duftstoff-Allergen, für Parfüm und je Stoff, den die EU-Verordnung 1223/2009 nur mit Grenze erlaubt. Verbotener Stoff: höchstens 10. Hormonell wirksame Stoffe prüfen wir noch nicht. In Großbritannien gelten leicht andere Regeln.|Kosmetyki: 6 punktów mniej za każdy alergen zapachowy, za kompozycję zapachową i za każdy składnik, który rozporządzenie UE 1223/2009 dopuszcza tylko z limitem. Składnik zakazany: najwyżej 10. Nie sprawdzamy jeszcze substancji hormonalnych. W Wielkiej Brytanii zasady są nieco inne.|Cosmetice: 6 puncte mai puțin pentru fiecare alergen de parfum, pentru parfum și pentru fiecare ingredient permis de Regulamentul UE 1223/2009 doar cu limită. Ingredient interzis: maximum 10. Nu acoperim încă perturbatorii endocrini. În Marea Britanie regulile diferă puțin.
sources|Πηγές και άδειες|Sources and licences|Bronnen en licenties|Sources et licences|Quellen und Lizenzen|Źródła i licencje|Surse și licențe
sourcesText|Προϊόντα: Open Food Facts και Open Beauty Facts, άδεια ODbL. Φωτογραφίες: άδεια CC BY-SA. Τα γράφουν εθελοντές, οπότε υπάρχουν λάθη.|Products: Open Food Facts and Open Beauty Facts, ODbL licence. Photos: CC BY-SA. Volunteers enter them, so there are mistakes.|Producten: Open Food Facts en Open Beauty Facts, ODbL-licentie. Foto's: CC BY-SA. Vrijwilligers voeren ze in, dus er zitten fouten in.|Produits : Open Food Facts et Open Beauty Facts, licence ODbL. Photos : CC BY-SA. Saisis par des bénévoles, il y a donc des erreurs.|Produkte: Open Food Facts und Open Beauty Facts, Lizenz ODbL. Fotos: CC BY-SA. Von Freiwilligen erfasst, daher gibt es Fehler.|Produkty: Open Food Facts i Open Beauty Facts, licencja ODbL. Zdjęcia: CC BY-SA. Wpisują je wolontariusze, więc zdarzają się błędy.|Produse: Open Food Facts și Open Beauty Facts, licență ODbL. Fotografii: CC BY-SA. Introduse de voluntari, deci există greșeli.
privacyGeo|Την πρώτη φορά η χώρα βρίσκεται από τη σύνδεσή σου (διεύθυνση IP). Στο κινητό μένει μόνο η χώρα.|The first time, your country is found from your connection (IP address). Only the country is kept on your phone.|De eerste keer bepalen we je land via je verbinding (IP-adres). Op je telefoon blijft alleen het land staan.|La première fois, ton pays est trouvé grâce à ta connexion (adresse IP). Seul le pays reste sur ton téléphone.|Beim ersten Mal wird dein Land über deine Verbindung (IP-Adresse) erkannt. Auf dem Handy bleibt nur das Land.|Za pierwszym razem kraj ustalamy na podstawie połączenia (adres IP). W telefonie zostaje tylko kraj.|Prima dată, țara este aflată din conexiunea ta (adresa IP). Pe telefon rămâne doar țara.
geoNote|Χώρα: {c}. Τη βρήκαμε από τη σύνδεσή σου.|Country: {c}. We found it from your connection.|Land: {c}. Gevonden via je verbinding.|Pays : {c}. Trouvé grâce à ta connexion.|Land: {c}. Über deine Verbindung erkannt.|Kraj: {c}. Ustalony na podstawie połączenia.|Țara: {c}. Aflată din conexiunea ta.
change|Αλλαγή|Change|Wijzigen|Changer|Ändern|Zmień|Schimbă
ok|Εντάξει|OK|Oké|OK|OK|OK|OK
pointsDown|Τι ρίχνει τον βαθμό|What lowers the score|Wat de score verlaagt|Ce qui fait baisser la note|Was Punkte kostet|Co obniża ocenę|Ce scade punctajul
pointsOk|Τι είναι εντάξει|What is fine|Wat in orde is|Ce qui va bien|Was in Ordnung ist|Co jest w porządku|Ce este în regulă
privacy|Δεν έχει λογαριασμό. Ιστορικό, αποθηκευμένα και φωτογραφίες μένουν στο κινητό σου. Όταν ένα προϊόν λείπει, στέλνουμε μόνο το barcode στο Open Food Facts και στο Open Beauty Facts.|There is no account. History, saved items and photos stay on your phone. When a product is missing, only its barcode is sent to Open Food Facts and Open Beauty Facts.|Er is geen account. Geschiedenis, bewaarde producten en foto's blijven op je telefoon. Ontbreekt een product, dan gaat alleen de barcode naar Open Food Facts en Open Beauty Facts.|Pas de compte. Historique, enregistrements et photos restent sur ton téléphone. S'il manque un produit, seul son code-barres est envoyé à Open Food Facts et Open Beauty Facts.|Kein Konto. Verlauf, Gemerktes und Fotos bleiben auf deinem Handy. Fehlt ein Produkt, geht nur der Barcode an Open Food Facts und Open Beauty Facts.|Bez konta. Historia, zapisane i zdjęcia zostają w telefonie. Gdy produktu brakuje, do Open Food Facts i Open Beauty Facts wysyłany jest tylko kod.|Fără cont. Istoricul, salvatele și fotografiile rămân pe telefon. Când lipsește un produs, trimitem doar codul de bare la Open Food Facts și Open Beauty Facts.
wipe|Σβήσε τα δεδομένα μου|Delete my data|Wis mijn gegevens|Supprimer mes données|Meine Daten löschen|Usuń moje dane|Șterge datele mele
wipeAsk|Να σβηστούν ιστορικό, αποθηκευμένα και προϊόντα που πρόσθεσες; Δεν γυρίζουν πίσω.|Delete history, saved items and products you added? This cannot be undone.|Geschiedenis, bewaarde en toegevoegde producten wissen? Dit kan niet ongedaan worden gemaakt.|Supprimer historique, enregistrements et produits ajoutés ? C'est définitif.|Verlauf, Gemerktes und eigene Produkte löschen? Das lässt sich nicht rückgängig machen.|Usunąć historię, zapisane i dodane produkty? Tego nie można cofnąć.|Ștergi istoricul, salvatele și produsele adăugate? Nu se poate anula.
back|Πίσω|Back|Terug|Retour|Zurück|Wstecz|Înapoi
country|Χώρα|Country|Land|Pays|Land|Kraj|Țara
products|προϊόντα|products|producten|produits|Produkte|produktów|produse
updated|Αντίγραφο δεδομένων: {d}|Data copy: {d}|Kopie van gegevens: {d}|Copie des données : {d}|Datenstand: {d}|Kopia danych: {d}|Copia datelor: {d}
c_plantmilk|Φυτικά ροφήματα|Plant drinks|Plantaardige dranken|Boissons végétales|Pflanzendrinks|Napoje roślinne|Băuturi vegetale
c_water|Νερό|Water|Water|Eaux|Wasser|Woda|Apă
c_energydrinks|Ενεργειακά ποτά|Energy drinks|Energiedrankjes|Boissons énergisantes|Energydrinks|Napoje energetyczne|Energizante
c_juice|Χυμοί|Juices|Sappen|Jus|Säfte|Soki|Sucuri
c_icetea|Κρύο τσάι|Iced tea|IJsthee|Thés glacés|Eistee|Mrożona herbata|Ceai rece
c_soda|Αναψυκτικά|Soft drinks|Frisdrank|Sodas|Limonaden|Napoje gazowane|Răcoritoare
c_pizza|Πίτσες|Pizza|Pizza|Pizzas|Pizza|Pizza|Pizza
c_soup|Σούπες|Soups|Soepen|Soupes|Suppen|Zupy|Supe
c_noodles|Νουντλς|Noodles|Noedels|Nouilles|Nudelgerichte|Makaron azjatycki|Tăiței
c_pasta|Ζυμαρικά|Pasta|Pasta|Pâtes|Pasta|Makarony|Paste
c_desserts|Επιδόρπια|Desserts|Toetjes|Desserts|Desserts|Desery|Deserturi
c_icecream|Παγωτά|Ice cream|IJs|Glaces|Eis|Lody|Înghețată
b_shampoo|Μαλλιά|Hair|Haar|Cheveux|Haare|Włosy|Păr
b_shower|Αφρόλουτρα|Shower gels|Douchegels|Gels douche|Duschgels|Żele pod prysznic|Geluri de duș
b_soap|Σαπούνια|Soaps|Zepen|Savons|Seifen|Mydła|Săpunuri
b_face|Πρόσωπο|Face|Gezicht|Visage|Gesicht|Twarz|Față
b_body|Σώμα και κρέμες|Body and creams|Lichaam en crèmes|Corps et crèmes|Körper und Cremes|Ciało i kremy|Corp și creme
b_sun|Αντηλιακά|Sun care|Zonnebrand|Solaires|Sonnenschutz|Ochrona przeciwsłoneczna|Protecție solară
b_deodorant|Αποσμητικά|Deodorants|Deodorants|Déodorants|Deos|Dezodoranty|Deodorante
b_toothpaste|Δόντια και στόμα|Teeth and mouth|Tanden en mond|Dents et bouche|Zähne und Mund|Zęby i jama ustna|Dinți și gură
b_lipstick|Κραγιόν|Lipsticks|Lippenstift|Rouges à lèvres|Lippenstifte|Szminki|Rujuri
b_mascara|Μάσκαρα|Mascara|Mascara|Mascaras|Mascara|Tusze do rzęs|Rimeluri
b_nails|Νύχια|Nails|Nagels|Ongles|Nägel|Paznokcie|Unghii
b_perfume|Αρώματα|Perfumes|Parfums|Parfums|Parfüms|Perfumy|Parfumuri
b_hands|Χέρια|Hands|Handen|Mains|Hände|Dłonie|Mâini
b_makeup|Μακιγιάζ|Make-up|Make-up|Maquillage|Make-up|Makijaż|Machiaj
c_yogurt|Γιαούρτια|Yogurt|Yoghurt|Yaourts|Joghurt|Jogurty|Iaurturi
c_cheese|Τυριά|Cheese|Kaas|Fromages|Käse|Sery|Brânzeturi
c_milk|Γάλα|Milk|Melk|Laits|Milch|Mleko|Lapte
c_butter|Βούτυρα|Butter|Boter|Beurres|Butter|Masło|Unt
c_chocospread|Κρέμες σοκολάτας|Chocolate spreads|Chocopasta|Pâtes à tartiner|Schokoaufstriche|Kremy czekoladowe|Creme de ciocolată
c_nutbutter|Φυστικοβούτυρα|Nut butters|Notenpasta|Purées de noix|Nussmus|Masła orzechowe|Unt de arahide
c_jam|Μαρμελάδες και μέλι|Jam and honey|Jam en honing|Confitures et miels|Marmelade und Honig|Dżemy i miody|Gemuri și miere
c_cerealbar|Μπάρες|Bars|Repen|Barres|Riegel|Batony|Batoane
c_cereals|Δημητριακά|Cereals|Ontbijtgranen|Céréales|Müsli und Flocken|Płatki|Cereale
c_biscuits|Μπισκότα|Biscuits|Koekjes|Biscuits|Kekse|Ciastka|Biscuiți
c_cakes|Κέικ|Cakes|Cake en gebak|Gâteaux|Kuchen|Ciasta|Prăjituri
c_chocolate|Σοκολάτες|Chocolate|Chocolade|Chocolats|Schokolade|Czekolady|Ciocolată
c_candy|Καραμέλες|Sweets|Snoep|Bonbons|Süßigkeiten|Cukierki|Bomboane
c_crisps|Πατατάκια και σνακ|Crisps and snacks|Chips en snacks|Chips et apéritifs|Chips und Snacks|Chipsy i przekąski|Chipsuri și gustări
c_nuts|Ξηροί καρποί|Nuts|Noten|Fruits à coque|Nüsse|Orzechy|Nuci
c_rice|Ρύζι και σπόροι|Rice and grains|Rijst en granen|Riz et céréales|Reis und Körner|Ryż i kasze|Orez și cereale
c_bread|Ψωμί|Bread|Brood|Pains|Brot|Pieczywo|Pâine
c_meatalt|Φυτικά αντί για κρέας|Meat alternatives|Vleesvervangers|Alternatives à la viande|Fleischersatz|Zamienniki mięsa|Alternative la carne
c_ham|Αλλαντικά|Cold cuts|Vleeswaren|Charcuterie|Wurst und Schinken|Wędliny|Mezeluri
c_meat|Κρέας|Meat|Vlees|Viandes|Fleisch|Mięso|Carne
c_fish|Ψάρια|Fish|Vis|Poissons|Fisch|Ryby|Pește
c_hummus|Αλείμματα|Dips and spreads|Dips en spreads|Tartinables|Aufstriche und Dips|Pasty i dipy|Paste tartinabile
c_oil|Λάδια|Oils|Olie|Huiles|Öle|Oleje|Uleiuri
c_ketchup|Κέτσαπ και μαγιονέζα|Ketchup and mayo|Ketchup en mayo|Ketchup et mayo|Ketchup und Mayo|Ketchup i majonez|Ketchup și maioneză
c_sauce|Σάλτσες|Sauces|Sauzen|Sauces|Soßen|Sosy|Sosuri
c_legumes|Όσπρια|Pulses|Peulvruchten|Légumineuses|Hülsenfrüchte|Strączkowe|Leguminoase
c_vegetables|Λαχανικά|Vegetables|Groenten|Légumes|Gemüse|Warzywa|Legume
c_fruits|Φρούτα|Fruit|Fruit|Fruits|Obst|Owoce|Fructe
c_meals|Έτοιμα γεύματα|Ready meals|Kant-en-klaar|Plats préparés|Fertiggerichte|Dania gotowe|Mâncare gata
`.trim().split('\n').map((l) => l.split('|'));
export const M = Object.fromEntries(T.map(([k, ...v]) => [k, v]));
export const problems = T.filter((r) => r.length !== O.length + 1).map((r) => r[0] + ':' + r.length);
export const translator = (lang) => { const i = Math.max(0, O.indexOf(lang)); return (k, o) => { let s = M[k]?.[i] ?? M[k]?.[1] ?? k; if (o) for (const [a, b] of Object.entries(o)) s = s.replace(`{${a}}`, b); return s; }; };

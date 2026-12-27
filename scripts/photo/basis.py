"""Is the table of a photo per 100 g/ml of the product as sold? If the text gives any doubt, the photo is not used."""
import re
HUNDRED=re.compile(r'(?<!\d)[1Il][0Oo]{2}\s*(?:g|m|gr|ml|г|γ|9|cl)?\b',re.I)
OTHER=re.compile(r'färdig|tilberedt|tillagad|valmis|(?<!un)(?<!küchenfertig )(?<!nicht )zubereitet|fertiges? (?:getränk|produkt)|as prepared|when prepared|prepared according|made up|préparé|preparad[oa]|preparat[oa]\b|bereid product|bereide|klaargemaakt|przygotowan|po przyrządzeniu|preparat conform|παρασκευασμέν|έτοιμο ρόφημα'
 r'|tagesdosis|tagesportion|daily dose|dagdosering|dagelijkse dosering|dose journali|porcj[ai] dzienn|doza zilnic|ημερήσια δόση|pro (?:kapsel|tablette)|per (?:capsule|tablet)\b',re.I)
def as_sold(text):return bool(HUNDRED.search(text)) and not OTHER.search(text)

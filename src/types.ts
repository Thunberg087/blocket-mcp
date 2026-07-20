/** Enums and types from BlocketAPI OpenAPI: https://blocket-api.se/swagger/openapi.json */

export const LOCATIONS = [
  'BLEKINGE',
  'DALARNA',
  'GOTLAND',
  'GAVLEBORG',
  'HALLAND',
  'JAMTLAND',
  'JONKOPING',
  'KALMAR',
  'KRONOBERG',
  'NORRBOTTEN',
  'SKANE',
  'STOCKHOLM',
  'SODERMANLAND',
  'UPPSALA',
  'VARMLAND',
  'VASTERBOTTEN',
  'VASTERNORRLAND',
  'VASTMANLAND',
  'VASTRA_GOTALAND',
  'OREBRO',
  'OSTERGOTLAND',
] as const;
export type Location = (typeof LOCATIONS)[number];

export const CATEGORIES = [
  'AFFARSVERKSAMHET',
  'DJUR_OCH_TILLBEHOR',
  'ELEKTRONIK_OCH_VITVAROR',
  'FORDONSTILLBEHOR',
  'FRITID_HOBBY_OCH_UNDERHALLNING',
  'FORALDRAR_OCH_BARN',
  'KLADER_KOSMETIKA_OCH_ACCESSOARER',
  'KONST_OCH_ANTIKT',
  'MOBLER_OCH_INREDNING',
  'SPORT_OCH_FRITID',
  'TRADGARD_OCH_RENOVERING',
] as const;
export type Category = (typeof CATEGORIES)[number];

export const SUB_CATEGORIES = [
  'BUTIK_OCH_DETALJHANDEL',
  'CONTAINRAR_OCH_BARACKER',
  'DOMANER_OCH_SAJTER',
  'HALSA_OCH_FORSTA_HJALPEN',
  'JORDBRUK',
  'KONTORSUTRUSTNING_OCH_INREDNING',
  'LAST_OCH_TRANSPORT',
  'MASKINUTRUSTNING_OCH_RESERVDELAR',
  'SCEN',
  'STORKOK_OCH_RESTAURANG',
  'VERKSTAD_BYGG_OCH_KONSTRUKTION',
  'BILDELAR_OCH_TILLBEHOR',
  'HUSVAGNS_OCH_HUSBILSDELAR',
  'SLAP_OCH_TRAILER',
  'BATDELAR_OCH_TILLBEHOR',
  'AKVARIUM',
  'BURAR',
  'FISKAR',
  'FODER_DJURVARD_KENNLAR_OCH_STALL',
  'FAGLAR',
  'GNAGARE_OCH_KANINER',
  'HUNDAR',
  'HUNDTILLBEHOR',
  'HAST_OCH_RIDUTRUSTNING',
  'HASTAR',
  'KATTER',
  'KATTILLBEHOR',
  'LANTBRUKSDJUR',
  'REPTILER',
  'SPINDLAR_OCH_INSEKTER',
  'OVRIGA_DJUR',
  'OVRIGA_DJURTILLBEHOR',
  'DATORER',
  'FOTO_OCH_VIDEO',
  'HUSHALLSAPPARATER',
  'LJUD_OCH_BILD',
  'PERSONVARD',
  'TELEFONER_OCH_TILLBEHOR',
  'TV_SPEL_OCH_SPELKONSOLER',
  'VITVAROR',
  'ATV_RESERVDELAR',
  'MC_UTRUSTNING_OCH_RESERVDELAR',
  'BILJETTER_OCH_RESOR',
  'BOCKER_OCH_TIDNINGAR',
  'HANTVERK',
  'MAT_OCH_DRYCK',
  'MODELLER_OCH_BYGGSATSER',
  'MUSIK_OCH_FILM',
  'MUSIKINSTRUMENT',
  'RADIOSTYRDA_ENHETER',
  'SAMLAROBJEKT',
  'SALLSKAPS_OCH_BRADSPEL',
  'BARNBOCKER',
  'BARNKLADER',
  'BARNMOBLER',
  'BARNSKOR',
  'BARNTILLBEHOR_OCH_SAKERHET',
  'BARNVAGNAR',
  'BILBARNSTOLAR_OCH_BABYSKYDD',
  'GRAVIDKLADER',
  'INREDNING_TILL_BARNRUM',
  'LEKSAKER',
  'ACCESSOARER',
  'DAMKLADER',
  'GLASOGON_OCH_SOLGLASOGON',
  'HERRKLADER',
  'HUD_HAR_OCH_KROPPSVARD',
  'KLOCKOR_OCH_ARMBANDSUR',
  'KOSMETIK',
  'MASKERADKLADER',
  'SKOR',
  'SMYCKEN_OCH_SMYCKESFORVARING',
  'VASKOR_OCH_PLANBOCKER',
  'ANTIKA_MOBLER',
  'KERAMIK_PORSLIN_OCH_GLAS',
  'KONST',
  'SILVERFOREMAL_OCH_SILVERBESTICK',
  'OVRIGA_ANTIKVITETER',
  'BORD_OCH_STOLAR',
  'DEKORATION_OCH_PRYDNADER',
  'GARDEROBER_OCH_FORVARING',
  'HYLLOR_OCH_BYRAER',
  'KOKSUTRUSTNING_OCH_PORSLIN',
  'LAMPOR',
  'MATTOR_OCH_TEXTILIER',
  'PYNT_TILL_HOGTIDER_OCH_FEST',
  'SOFFOR_OCH_FATOLJER',
  'SANGAR_OCH_MADRASSER',
  'OVRIGA_MOBLER_OCH_INREDNING',
  'BOLLSPORTER',
  'CYKEL',
  'EXTREMSPORT',
  'GOLF',
  'JAKT_FISKE_OCH_CAMPING',
  'KOSTTILLSKOTT',
  'RULLSKRIDSKOR_ISHOCKEY_OCH_KONSTAKNING',
  'SKYTTE',
  'SUPPORTERPRODUKTER',
  'TRANINGSKLOCKOR_OCH_AKTIVITETSARMBAND',
  'TRANINGSKLADER_OCH_SKOR',
  'TRANINGSUTRUSTNING',
  'VATTENSPORT',
  'VINTERSPORT',
  'OVRIGA_SPORTER',
  'BADRUM_OCH_BASTU',
  'BYGGMATERIAL_OCH_RENOVERING',
  'GARAGEDELAR_OCH_TILLBEHOR',
  'KOKSINREDNING_OCH_KOKSSTOMMAR',
  'LARM_OCH_SAKERHET',
  'TRADGARD_OCH_UTEMILJO',
  'UTRUSTNING_FOR_FRITIDSHUS',
  'VERKTYG',
  'VARME_OCH_VENTILATION',
  'OVRIGT',
] as const;
export type SubCategory = (typeof SUB_CATEGORIES)[number];

export const SORT_ORDERS = [
  'RELEVANCE',
  'PRICE_DESC',
  'PRICE_ASC',
  'PUBLISHED_DESC',
  'PUBLISHED_ASC',
] as const;
export type SortOrder = (typeof SORT_ORDERS)[number];

export const CAR_SORT_ORDERS = [
  'RELEVANCE',
  'PRICE_DESC',
  'PRICE_ASC',
  'PUBLISHED_DESC',
  'PUBLISHED_ASC',
  'MILEAGE_DESC',
  'MILEAGE_ASC',
  'MODEL',
  'YEAR_DESC',
  'YEAR_ASC',
] as const;
export type CarSortOrder = (typeof CAR_SORT_ORDERS)[number];

export const BOAT_SORT_ORDERS = [
  'RELEVANCE',
  'PRICE_DESC',
  'PRICE_ASC',
  'PUBLISHED_DESC',
  'PUBLISHED_ASC',
  'LENGTH_DESC',
  'LENGTH_ASC',
  'SPEED_DESC',
  'SPEED_ASC',
  'YEAR_DESC',
  'YEAR_ASC',
] as const;
export type BoatSortOrder = (typeof BOAT_SORT_ORDERS)[number];

export const MC_SORT_ORDERS = [
  'RELEVANCE',
  'PRICE_DESC',
  'PRICE_ASC',
  'PUBLISHED_DESC',
  'PUBLISHED_ASC',
  'MILAGE_DESC',
  'MILAGE_ASC',
  'MODEL',
  'YEAR_DESC',
  'YEAR_ASC',
] as const;
export type McSortOrder = (typeof MC_SORT_ORDERS)[number];

export const CAR_MODELS = [
  'ABARTH',
  'AC',
  'ACURA',
  'AIWAYS',
  'ALFA_ROMEO',
  'ALPINA',
  'AMC',
  'ARIEL',
  'ARMSTRONG_SIDDELEY',
  'ASTON_MARTIN',
  'AUDI',
  'AUSTIN',
  'AUSTIN_HEALEY',
  'AUTO_UNION',
  'AUTOBIANCHI',
  'BEDFORD',
  'BENTLEY',
  'BMW',
  'BUGATTI',
  'BUICK',
  'BYD',
  'CADILLAC',
  'CATERHAM',
  'CHEVROLET',
  'CHRYSLER',
  'CITROEN',
  'CUPRA',
  'DACIA',
  'DAEWOO',
  'DAF',
  'DAIHATSU',
  'DAIMLER',
  'DATSUN',
  'DE_TOMASO',
  'DELOREAN',
  'DESOTO',
  'DFSK',
  'DKW',
  'DODGE',
  'DS',
  'EDSEL',
  'ERSKINE',
  'EXCALIBUR',
  'FERRARI',
  'FIAT',
  'FISKER',
  'FORD',
  'FORDSON',
  'GAZ',
  'GINETTA',
  'GMC',
  'HEINKEL',
  'HILLMAN',
  'HOLDEN',
  'HONDA',
  'HONGQI',
  'HUDSON',
  'HUMBER',
  'HUMMER',
  'HYUNDAI',
  'INEOS',
  'INFINITI',
  'INTERNATIONAL',
  'ISUZU',
  'IVECO',
  'JAC',
  'JAGUAR',
  'JEEP',
  'JENSEN',
  'KAISER_JEEP',
  'KGM',
  'KIA',
  'KTM',
  'LADA',
  'LAMBORGHINI',
  'LANCIA',
  'LAND_ROVER',
  'LEVC',
  'LEXUS',
  'LEYLAND',
  'LINCOLN',
  'LOTUS',
  'LYNK_CO',
  'MAN',
  'MASERATI',
  'MAXUS',
  'MAZDA',
  'MCLAREN',
  'MERCEDES_BENZ',
  'MERCURY',
  'MESSERSCHMITT',
  'MG',
  'MINI',
  'MINI_MARCOS',
  'MITSUBISHI',
  'MORGAN',
  'MORRIS',
  'NIO',
  'NISSAN',
  'OLDSMOBILE',
  'OPEL',
  'PACKARD',
  'PEUGEOT',
  'PLYMOUTH',
  'POLESTAR',
  'PONTIAC',
  'PORSCHE',
  'PRO_SPORT',
  'RADICAL',
  'RAM',
  'RENAULT',
  'ROLLS_ROYCE',
  'ROVER',
  'SAAB',
  'SCION',
  'SEAT',
  'SERES',
  'SHELBY',
  'SIMCA',
  'SKODA',
  'SMART',
  'SSANGYONG',
  'STANDARD',
  'STUDEBAKER',
  'SUBARU',
  'SUZUKI',
  'TESLA',
  'TOYOTA',
  'TRABANT',
  'TRIUMPH',
  'TVR',
  'VAUXHALL',
  'VOLKSWAGEN',
  'VOLVO',
  'WILLYS',
  'XPENG',
  'ZEEKR',
  'ZIMMER',
  'OVRIGA',
] as const;
export type CarModel = (typeof CAR_MODELS)[number];

export const CAR_COLORS = [
  'BEIGE',
  'BLA',
  'BRONS',
  'BRUN',
  'GRA',
  'GRON',
  'GUL',
  'GULD',
  'VIT',
  'LILA',
  'ORANGE',
  'ROSA',
  'ROD',
  'SILVER',
  'SVART',
  'TURKOS',
] as const;
export type CarColor = (typeof CAR_COLORS)[number];

export const CAR_TRANSMISSIONS = ['AUTOMATIC', 'MANUAL'] as const;
export type CarTransmission = (typeof CAR_TRANSMISSIONS)[number];

export const CAR_WHEEL_DRIVES = ['FWD', 'RWD', 'FOUR', 'TWO'] as const;
export type CarWheelDrive = (typeof CAR_WHEEL_DRIVES)[number];

export const BOAT_TYPES = [
  'BOWRIDER',
  'DAYCRUISER',
  'FISKEBAT_ARBETSBAT',
  'HYTTBAT',
  'KABINBAT',
  'POWERBOAT',
  'RIB',
  'SEGELBAT_MOTORSEGLARE',
  'SMABAT_GUMMIBAT',
  'SNIPA',
  'STYRPULPETBAT',
  'VATTENSKOTER',
  'YACHT',
  'ANNAT',
] as const;
export type BoatType = (typeof BOAT_TYPES)[number];

export const MC_MODELS = [
  'ADLY',
  'AGIRRA',
  'AIXAM',
  'AJP',
  'AJS',
  'AMERICAN_IRON_HORSE',
  'APRILIA',
  'BAJAJ',
  'BAOTIAN',
  'BAROSSA',
  'BENDA',
  'BENGHE',
  'BETA',
  'BIG_DOG',
  'BIMOTA',
  'BMW',
  'BOSS_HOSS',
  'BSA',
  'BUELL',
  'BULTACO',
  'CAGIVA',
  'CAKE',
  'CAN_AM',
  'CFMOTO',
  'COBRA',
  'DUCATI',
  'ENDURO',
  'ENERGICA',
  'EUROSCOOTER',
  'FANTIC',
  'GASGAS',
  'GILERA',
  'GOES',
  'HARLEY_DAVIDSON',
  'HERO',
  'HONDA',
  'HUSABERG',
  'HUSQVARNA',
  'HYOSUNG',
  'INDIAN',
  'ITALJET',
  'JAWA_CZ',
  'KAWASAKI',
  'KTM',
  'KYMCO',
  'LAMBRETTA',
  'LIFAN',
  'LIGIER',
  'LYNX',
  'MOTO_GUZZI',
  'MV_AGUSTA',
  'MZ',
  'NIU',
  'NORTON',
  'OSET',
  'PEUGEOT',
  'PIAGGIO',
  'POLARIS',
  'QINGQI',
  'QUADRO',
  'REGAL_RAPTOR',
  'RENAULT',
  'RIEJU',
  'ROMET',
  'ROYAL_ENFIELD',
  'SEGWAY',
  'SHERCO',
  'SILENCE',
  'SKI_DOO',
  'SMC',
  'STARK',
  'SUPER_SOCO',
  'SUR_RON',
  'SUZUKI',
  'SWM',
  'SYM',
  'TALARIA',
  'TEN7',
  'TGB',
  'THUNDER_BY_CITY_WHEELS',
  'TM',
  'TOMOS',
  'TRIUMPH',
  'URAL',
  'V8_CHOPPERS',
  'VERTIGO',
  'VESPA',
  'VIARELLI',
  'VICTORY',
  'VOGE',
  'X_PRO',
  'YADEA',
  'YAMAHA',
  'ZERO',
  'ZONTES',
  'ZUNDAPP',
  'OVRIGA',
] as const;
export type McModel = (typeof MC_MODELS)[number];

export const MC_TYPES = [
  'ADVENTURE',
  'CHOPPER',
  'CROSS_ENDURO_TRIAL',
  'CRUISER',
  'CUSTOM',
  'KLASSISK_NAKEN',
  'LATT_MC',
  'MC_SCOOTER',
  'OFFROAD_MOTARD',
  'SPORT',
  'SUPERMOTO',
  'TOURING',
  'TREHJULIG',
  'TRIKE',
  'VETERAN',
  'ANNAT',
] as const;
export type McType = (typeof MC_TYPES)[number];

export const AD_TYPES = ['recommerce', 'car', 'boat', 'mc'] as const;
export type AdType = (typeof AD_TYPES)[number];

export interface SearchParams {
  query: string;
  page?: number;
  sort_order?: SortOrder;
  locations?: Location[];
  category?: Category;
  sub_category?: SubCategory;
}

export interface CarSearchParams {
  query?: string;
  page?: number;
  sort_order?: CarSortOrder;
  locations?: Location[];
  models?: CarModel[];
  price_from?: number;
  price_to?: number;
  year_from?: number;
  year_to?: number;
  milage_from?: number;
  milage_to?: number;
  colors?: CarColor[];
  transmissions?: CarTransmission[];
  wheel_drive?: CarWheelDrive[];
  horsepower_from?: number;
  horsepower_to?: number;
  org_id?: number;
}

export interface BoatSearchParams {
  query?: string;
  page?: number;
  sort_order?: BoatSortOrder;
  types?: BoatType[];
  locations?: Location[];
  price_from?: number;
  price_to?: number;
  length_from?: number;
  length_to?: number;
  org_id?: number;
}

export interface McSearchParams {
  query?: string;
  page?: number;
  sort_order?: McSortOrder;
  models?: McModel[];
  types?: McType[];
  locations?: Location[];
  price_from?: number;
  price_to?: number;
  engine_volume_from?: number;
  engine_volume_to?: number;
  org_id?: number;
}

export interface GetAdParams {
  type: AdType;
  id: number;
}

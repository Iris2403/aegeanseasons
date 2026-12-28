// The four apartments. Facts (size, floor, view, beds, prices, booking codes)
// come from the previous website; descriptions are edited from its texts.

const sharedAmenities = {
  living: ['sofaBed', 'sittingArea', 'livingRoom', 'diningTable', 'desk', 'tv', 'closet'],
  kitchen: ['kitchen', 'fridge', 'oven', 'coffee', 'kettle', 'toaster'],
  bath: ['shower', 'hairdryer', 'toiletries', 'hotWater'],
  comfort: ['ac', 'wifi', 'soundproof', 'locks', 'parking', 'veranda'],
};

export const apartments = [
  {
    id: 'd1',
    code: 'D1',
    size: 55,
    floor: 'ground',
    view: 'garden',
    outdoor: 'terrace',
    accessible: true,
    washer: false,
    beds: 'twinToKing',
    cover: 'apartments/d1-04',
    card: 'apartments/d1-01',
    gallery: [
      ['apartments/d1-04', { en: 'Living and dining area of D1 with blue-framed French doors', el: 'Καθιστικό και τραπεζαρία του Δ1 με μπλε μπαλκονόπορτες' }],
      ['apartments/d1-01', { en: 'Private terrace of D1 with dining table and blue shutters', el: 'Ιδιωτική βεράντα του Δ1 με τραπέζι και μπλε παντζούρια' }],
      ['apartments/d1-03', { en: 'Open-plan living room with timber-beamed ceiling', el: 'Ενιαίο σαλόνι με ξύλινη οροφή' }],
      ['apartments/d1-05', { en: 'Bedroom with anatomical beds and linen curtains', el: 'Υπνοδωμάτιο με ανατομικά κρεβάτια και λινές κουρτίνες' }],
      ['apartments/d1-02', { en: 'Fully equipped kitchen with accessible counter', el: 'Πλήρως εξοπλισμένη κουζίνα με προσβάσιμο πάγκο' }],
      ['apartments/d1-06', { en: 'Accessible bathroom with walk-in shower and grab rails', el: 'Προσβάσιμο μπάνιο με ντουζιέρα δαπέδου και χειρολαβές' }],
      ['apartments/d1-07', { en: 'Outdoor dining beside the natural stone wall', el: 'Υπαίθριο τραπέζι δίπλα στον πέτρινο τοίχο' }],
    ],
    // One-line summary for the apartment cards
    teaser: {
      en: 'At 55 square metres, D1 is our most generous apartment, designed around calm, comfort and ease.',
      el: 'Με 55 τετραγωνικά μέτρα, το Δ1 είναι το πιο ευρύχωρο διαμέρισμά μας, σχεδιασμένο για άνεση, ηρεμία και λειτουργικότητα.',
    },
    text: {
      en: [
        'At 55 square metres, D1 is our most generous apartment, designed around calm, comfort and ease. It is fully accessible: the kitchen counter and the bathroom are designed for guests with disabilities, so everyone can enjoy their stay without limits.',
        'Two single anatomical beds can be joined into a king-size bed, and the spacious three-seat sofa converts easily into a comfortable extra bed. A heating and cooling system adapts the space to every season.',
        'The kitchen, with cooking counter, dining table, refrigerator, oven and hob, is ready for your own island feasts, with filter and espresso coffee makers, toaster and kettle for every moment of the day.',
        'Outside, a table and chairs wait on your private terrace for the first coffee of the morning. Inside, a 43-inch TV monitor streams YouTube and ERTFLIX, and a fully equipped workspace with fast Wi-Fi keeps you connected.',
      ],
      el: [
        'Με 55 τετραγωνικά μέτρα, το Δ1 είναι το πιο ευρύχωρο διαμέρισμά μας, σχεδιασμένο για να συνδυάζει άνεση, ηρεμία και λειτουργικότητα. Είναι πλήρως προσβάσιμο σε ΑμεΑ: ο πάγκος της κουζίνας και το μπάνιο είναι σχεδιασμένα ώστε κάθε επισκέπτης να απολαμβάνει τη διαμονή του χωρίς περιορισμούς.',
        'Τα δύο μονά ανατομικά κρεβάτια ενώνονται σε ένα king-size, ενώ ο ευρύχωρος τριθέσιος καναπές μετατρέπεται εύκολα σε άνετο επιπλέον κρεβάτι. Το σύστημα ψύξης-θέρμανσης προσαρμόζεται στις ανάγκες σας κάθε εποχή του χρόνου.',
        'Η κουζίνα, με πάγκο μαγειρικής, τραπέζι, ψυγείο, φούρνο και εστίες, είναι έτοιμη να φιλοξενήσει τις γαστρονομικές σας δημιουργίες, με καφετιέρα φίλτρου και espresso, τοστιέρα και βραστήρα για κάθε στιγμή της ημέρας.',
        'Στην ιδιωτική σας βεράντα, τραπέζι και καρέκλες σας περιμένουν για τον πρωινό καφέ. Μέσα, μια TV-monitor 43 ιντσών για YouTube και ERTFLIX και ένας πλήρως εξοπλισμένος χώρος εργασίας με γρήγορο Wi-Fi.',
      ],
    },
  },
  {
    id: 'd2',
    code: 'D2',
    size: 49,
    floor: 'ground',
    view: 'garden',
    outdoor: 'terrace',
    accessible: false,
    washer: false,
    beds: 'double',
    cover: 'apartments/d2-01',
    card: 'apartments/d2-01',
    gallery: [
      ['apartments/d2-01', { en: 'Bright living room of D2 with dining table and workspace', el: 'Φωτεινό σαλόνι του Δ2 με τραπεζαρία και χώρο εργασίας' }],
      ['apartments/d2-06', { en: 'Bedroom with double anatomical bed and built-in wardrobe', el: 'Υπνοδωμάτιο με διπλό ανατομικό κρεβάτι και ντουλάπα' }],
      ['apartments/d2-03', { en: 'View from the bedroom towards the living area', el: 'Θέα από το υπνοδωμάτιο προς το καθιστικό' }],
      ['apartments/d2-02', { en: 'Modern kitchen in soft grey tones', el: 'Μοντέρνα κουζίνα σε απαλούς γκρι τόνους' }],
      ['apartments/d2-05', { en: 'Calm bedroom under the timber ceiling', el: 'Ήρεμο υπνοδωμάτιο κάτω από την ξύλινη οροφή' }],
      ['apartments/d2-04', { en: 'Kitchen with oven, hob and refrigerator', el: 'Κουζίνα με φούρνο, εστίες και ψυγείο' }],
      ['apartments/d2-07', { en: 'Vessel basin in the stone-toned bathroom', el: 'Νιπτήρας στο μπάνιο σε τόνους πέτρας' }],
      ['apartments/d2-08', { en: 'Bathroom with backlit round mirror', el: 'Μπάνιο με φωτιζόμενο στρογγυλό καθρέφτη' }],
    ],
    // One-line summary for the apartment cards
    teaser: {
      en: 'A 49 m² ground-floor apartment, designed to combine comfort, calm and functionality.',
      el: 'Διαμέρισμα 49 τ.μ. στο ισόγειο, σχεδιασμένο για να συνδυάζει άνεση, ηρεμία και λειτουργικότητα.',
    },
    text: {
      en: [
        'D2 is a 49-square-metre ground-floor apartment, designed to combine comfort, calm and functionality, with every modern amenity you need for a holiday or a working stay.',
        'A double anatomical bed promises deep, restful sleep, while the spacious three-seat sofa converts easily into a comfortable bed for two more guests. Heating and cooling adapt the space to every season.',
        'The kitchen, with cooking counter, dining table, refrigerator, oven and hob, is ready for your own creations, with filter and espresso coffee makers, toaster and kettle at hand.',
        'Step outside to your own terrace with table and chairs, ideal for slow breakfasts. Inside, a 43-inch TV monitor, a fully equipped workspace and Wi-Fi for a fast, reliable connection.',
      ],
      el: [
        'Το Δ2 είναι ένα διαμέρισμα 49 τ.μ. στο ισόγειο, σχεδιασμένο για να συνδυάζει άνεση, ηρεμία και λειτουργικότητα, με όλες τις σύγχρονες ανέσεις για διακοπές ή εργασία.',
        'Το διπλό ανατομικό κρεβάτι εξασφαλίζει ήρεμο και ξεκούραστο ύπνο, ενώ ο ευρύχωρος τριθέσιος καναπές μετατρέπεται εύκολα σε άνετο κρεβάτι για δύο ακόμη επισκέπτες. Η ψύξη-θέρμανση προσαρμόζεται σε κάθε εποχή.',
        'Η κουζίνα, με πάγκο μαγειρικής, τραπέζι, ψυγείο, φούρνο και εστίες, είναι έτοιμη για τις δικές σας δημιουργίες, με καφετιέρα φίλτρου και espresso, τοστιέρα και βραστήρα.',
        'Έξω σας περιμένει η δική σας βεράντα με τραπέζι και καρέκλες, ιδανική για χαλαρά πρωινά. Μέσα, TV-monitor 43 ιντσών, πλήρως εξοπλισμένος χώρος εργασίας και Wi-Fi για γρήγορη και αξιόπιστη σύνδεση.',
      ],
    },
  },
  {
    id: 'd3',
    code: 'D3',
    size: 47,
    floor: 'first',
    view: 'sea',
    outdoor: 'balcony',
    accessible: false,
    washer: false,
    beds: 'double',
    cover: 'apartments/d3-11',
    card: 'apartments/d3-14',
    gallery: [
      ['apartments/d3-11', { en: 'Bedroom opening onto the sea-view balcony', el: 'Υπνοδωμάτιο που ανοίγει στο μπαλκόνι με θέα θάλασσα' }],
      ['apartments/d3-14', { en: 'Balcony of D3 with dining table and view over the Aegean', el: 'Το μπαλκόνι του Δ3 με τραπέζι και θέα στο Αιγαίο' }],
      ['apartments/d3-05', { en: 'Living room with sofa bed and balcony doors', el: 'Σαλόνι με καναπέ-κρεβάτι και μπαλκονόπορτες' }],
      ['apartments/d3-06', { en: 'Dining table and sitting area', el: 'Τραπεζαρία και καθιστικό' }],
      ['apartments/d3-02', { en: 'Kitchen under the timber-beamed ceiling', el: 'Κουζίνα κάτω από την ξύλινη οροφή' }],
      ['apartments/d3-03', { en: 'Open-plan living space with workspace', el: 'Ενιαίος χώρος με γωνιά εργασίας' }],
      ['apartments/d3-09', { en: 'Double bedroom with blue window frame', el: 'Δίκλινο υπνοδωμάτιο με μπλε κούφωμα' }],
      ['apartments/d3-10', { en: 'Fresh towels embroidered with the Aegean Seasons name', el: 'Φρέσκες πετσέτες με κεντημένο το όνομα Aegean Seasons' }],
      ['apartments/d3-12', { en: 'Bathroom with vessel basin and walk-in shower', el: 'Μπάνιο με νιπτήρα και ντουζιέρα δαπέδου' }],
      ['apartments/d3-04', { en: 'Writing desk for working holidays', el: 'Γραφείο για εργασία στις διακοπές' }],
      ['apartments/d3-01', { en: 'Natural stone and white walls of the building', el: 'Φυσική πέτρα και λευκοί τοίχοι του κτιρίου' }],
      ['apartments/d3-07', { en: 'Dining corner with wooden chairs', el: 'Γωνιά φαγητού με ξύλινες καρέκλες' }],
      ['apartments/d3-08', { en: 'Kitchenette with built-in oven', el: 'Κουζίνα με εντοιχισμένο φούρνο' }],
      ['apartments/d3-13', { en: 'Bathroom detail with round mirror', el: 'Λεπτομέρεια μπάνιου με στρογγυλό καθρέφτη' }],
    ],
    // One-line summary for the apartment cards
    teaser: {
      en: 'Set on the first floor, D3 opens onto a spacious private balcony with an endless view of the Aegean.',
      el: 'Στον 1ο όροφο, το Δ3 ανοίγει σε ένα ευρύχωρο ιδιωτικό μπαλκόνι με απέραντη θέα στο Αιγαίο.',
    },
    text: {
      en: [
        'Set on the first floor, D3 opens onto a spacious private balcony with an endless view of the Aegean. Its 47 square metres are designed to combine comfort, calm and functionality.',
        'A double anatomical bed ensures peaceful, restful sleep; the three-seat sofa converts easily into a comfortable bed. Heating and cooling adapt the space to every season.',
        'The kitchen, with cooking counter, dining table, refrigerator, oven and hob, is ready for your culinary creations, with filter and espresso coffee makers, toaster and kettle.',
        'On the balcony, a table and chairs are made for coffee with a view of the sea. Inside, a 43-inch TV monitor, a fully equipped workspace and fast Wi-Fi.',
      ],
      el: [
        'Στον 1ο όροφο, το Δ3 ανοίγει σε ένα ευρύχωρο ιδιωτικό μπαλκόνι με απέραντη θέα στο Αιγαίο. Τα 47 τετραγωνικά του μέτρα είναι σχεδιασμένα για να συνδυάζουν άνεση, ηρεμία και λειτουργικότητα.',
        'Το διπλό ανατομικό κρεβάτι εξασφαλίζει ήρεμο και ξεκούραστο ύπνο και ο τριθέσιος καναπές μετατρέπεται εύκολα σε άνετο κρεβάτι. Η ψύξη-θέρμανση προσαρμόζεται σε κάθε εποχή.',
        'Η κουζίνα, με πάγκο μαγειρικής, τραπέζι, ψυγείο, φούρνο και εστίες, είναι έτοιμη για τις γαστρονομικές σας δημιουργίες, με καφετιέρα φίλτρου και espresso, τοστιέρα και βραστήρα.',
        'Στο μπαλκόνι, τραπέζι και καρέκλες για καφέ με θέα τη θάλασσα. Μέσα, TV-monitor 43 ιντσών, πλήρως εξοπλισμένος χώρος εργασίας και γρήγορο Wi-Fi.',
      ],
    },
  },
  {
    id: 'd4',
    code: 'D4',
    size: 47,
    floor: 'first',
    view: 'sea',
    outdoor: 'balcony',
    accessible: false,
    washer: true,
    beds: 'double',
    cover: 'apartments/d4-08',
    card: 'apartments/d4-08',
    gallery: [
      ['apartments/d4-08', { en: 'Living room of D4 opening onto the sea-view balcony', el: 'Το σαλόνι του Δ4 ανοίγει στο μπαλκόνι με θέα θάλασσα' }],
      ['apartments/d4-14', { en: 'Balcony table framed by blue shutters and the Aegean', el: 'Τραπέζι στο μπαλκόνι ανάμεσα σε μπλε παντζούρια και Αιγαίο' }],
      ['apartments/d4-10', { en: 'Double bedroom with timber ceiling and pendant light', el: 'Δίκλινο υπνοδωμάτιο με ξύλινη οροφή' }],
      ['apartments/d4-02', { en: 'Living area with TV and kitchen beyond', el: 'Καθιστικό με τηλεόραση και κουζίνα' }],
      ['apartments/d4-06', { en: 'Kitchen and living room in one bright space', el: 'Κουζίνα και σαλόνι σε έναν φωτεινό χώρο' }],
      ['apartments/d4-13', { en: 'Bathroom with washing machine', el: 'Μπάνιο με πλυντήριο ρούχων' }],
      ['apartments/d4-01', { en: 'White façade with blue balcony railing', el: 'Λευκή πρόσοψη με μπλε κάγκελο μπαλκονιού' }],
      ['apartments/d4-07', { en: 'Wooden writing desk by the window', el: 'Ξύλινο γραφείο δίπλα στο παράθυρο' }],
      ['apartments/d4-03', { en: 'Kitchen with full-height refrigerator', el: 'Κουζίνα με ψυγείο' }],
      ['apartments/d4-05', { en: 'Coffee corner by the kitchen sink', el: 'Γωνιά καφέ δίπλα στον νεροχύτη' }],
      ['apartments/d4-04', { en: 'Under-cabinet lighting in the kitchen', el: 'Φωτισμός πάγκου στην κουζίνα' }],
      ['apartments/d4-09', { en: 'Hallway with a green plant', el: 'Διάδρομος με φυτό' }],
      ['apartments/d4-11', { en: 'Shower room in warm stone tones', el: 'Μπάνιο σε ζεστούς τόνους πέτρας' }],
      ['apartments/d4-12', { en: 'Vessel basin and wooden vanity', el: 'Νιπτήρας σε ξύλινο έπιπλο' }],
    ],
    // One-line summary for the apartment cards
    teaser: {
      en: 'D4 sits on the first floor with a spacious private balcony and an endless view of the Aegean.',
      el: 'Το Δ4 βρίσκεται στον 1ο όροφο, με ευρύχωρο ιδιωτικό μπαλκόνι και απέραντη θέα στο Αιγαίο.',
    },
    text: {
      en: [
        'D4 sits on the first floor with a spacious private balcony and an endless view of the Aegean. Its 47 square metres are designed to combine comfort, calm and functionality, and it is the apartment with its own washing machine, ideal for longer stays.',
        'A double anatomical bed ensures peaceful, restful sleep; the three-seat sofa converts easily into a comfortable extra bed. Heating and cooling adapt the space to every season.',
        'The kitchen, with cooking counter, dining table, refrigerator, oven and hob, is ready for your culinary creations, with filter and espresso coffee makers, toaster and kettle.',
        'On the balcony, a table and chairs are made for coffee with a view of the sea. Inside, a 43-inch TV monitor, a fully equipped workspace and fast Wi-Fi.',
      ],
      el: [
        'Το Δ4 βρίσκεται στον 1ο όροφο, με ευρύχωρο ιδιωτικό μπαλκόνι και απέραντη θέα στο Αιγαίο. Τα 47 τετραγωνικά του μέτρα συνδυάζουν άνεση, ηρεμία και λειτουργικότητα, και είναι το διαμέρισμα με δικό του πλυντήριο ρούχων, ιδανικό για μεγαλύτερες διαμονές.',
        'Το διπλό ανατομικό κρεβάτι εξασφαλίζει ήρεμο και ξεκούραστο ύπνο και ο τριθέσιος καναπές μετατρέπεται εύκολα σε άνετο επιπλέον κρεβάτι. Η ψύξη-θέρμανση προσαρμόζεται σε κάθε εποχή.',
        'Η κουζίνα, με πάγκο μαγειρικής, τραπέζι, ψυγείο, φούρνο και εστίες, είναι έτοιμη για τις γαστρονομικές σας δημιουργίες, με καφετιέρα φίλτρου και espresso, τοστιέρα και βραστήρα.',
        'Στο μπαλκόνι, τραπέζι και καρέκλες για καφέ με θέα τη θάλασσα. Μέσα, TV-monitor 43 ιντσών, πλήρως εξοπλισμένος χώρος εργασίας και γρήγορο Wi-Fi.',
      ],
    },
  },
].map((a) => ({
  ...a,
  guests: 4,
  amenities: {
    ...sharedAmenities,
    bath: a.washer ? [...sharedAmenities.bath, 'washer'] : sharedAmenities.bath,
    access: a.accessible ? ['accessibleKitchen', 'accessibleBath', 'cardAccess'] : ['cardAccess'],
  },
}));

export const apartmentById = Object.fromEntries(apartments.map((a) => [a.id, a]));

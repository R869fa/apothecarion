// name, x, y, function, risk or flaw
const I = [
  [
    'Secondary Heart',
    470,
    285,
    'Boosts circulation and takes over if the primary heart stops.',
    'One of the most stable implants. The main danger is the surgery itself.',
  ],
  [
    'Ossmodula',
    438,
    128,
    'Makes bones grow and harden, fusing the ribcage into a solid plate.',
    'Uncontrolled growth can deform the skeleton.',
  ],
  [
    'Biscopea',
    392,
    330,
    'Increases muscle strength and mass.',
    'Hormonal imbalance affects growth.',
  ],
  [
    'Haemastamen',
    455,
    258,
    'Alters the blood to carry more oxygen and regulate the other implants.',
    'If it fails, the development of the whole set is compromised.',
  ],
  [
    "Larraman's Organ",
    378,
    272,
    'Seals wounds almost instantly with fast-scarring cells.',
    'Excessive clotting can be dangerous.',
  ],
  [
    'Catalepsean Node',
    458,
    102,
    'Lets parts of the brain rest without sleeping.',
    'It does not replace sleep forever.',
  ],
  [
    'Preomnor',
    402,
    418,
    'An extra stomach that neutralizes poisons before digestion.',
    'Very strong toxins can still get through.',
  ],
  [
    'Omophagea',
    432,
    232,
    'Absorbs memories from what the warrior eats.',
    'In some chapters it causes an abnormal craving for flesh or blood.',
  ],
  [
    'Multi-lung',
    352,
    325,
    'A third lung for breathing toxic air or underwater.',
    'Depends on the body accepting the graft in the chest.',
  ],
  [
    'Occulobe',
    410,
    132,
    'Sharpens vision, including in the dark.',
    'Needs conditioning to work well.',
  ],
  [
    "Lyman's Ear",
    482,
    138,
    'Improves hearing and prevents dizziness and motion sickness.',
    'Replaces the original ear, with no way back.',
  ],
  [
    'Sus-an Membrane',
    408,
    98,
    'Induces a state of suspended animation.',
    'Lost by the Imperial Fists. Waking up requires an Apothecary.',
  ],
  [
    'Melanochrome',
    505,
    392,
    'Darkens the skin to protect against radiation.',
    'Faults can change skin colour drastically.',
  ],
  [
    'Oolitic Kidney',
    480,
    475,
    'Filters the blood and purges poisons quickly.',
    'The warrior may pass out while it filters.',
  ],
  [
    'Neuroglottis',
    432,
    205,
    'Identifies substances by taste.',
    'Oversensitivity is more hindrance than help.',
  ],
  [
    'Mucranoid',
    448,
    512,
    'Sweats a layer that protects against heat, cold and vacuum.',
    'Needs chemical treatment to activate.',
  ],
  [
    "Betcher's Gland",
    432,
    170,
    'Allows the warrior to spit acidic venom.',
    'Lost by the Imperial Fists and the Raven Guard.',
  ],
  [
    'Progenoids',
    385,
    208,
    'Store the gene-seed used to create new warriors.',
    "If lost, that warrior's line is lost.",
  ],
  [
    'Black Carapace',
    515,
    338,
    'A membrane under the skin that links the body to the armour.',
    'Final step: without it, the armour never becomes part of the body.',
  ],
  [
    'Sinew Coils',
    338,
    725,
    'Reinforce the tendons with extremely tough fibres.',
    'Built-up tension is the concern.',
  ],
  [
    'Magnificat',
    432,
    75,
    'Increases growth and enhances the other implants.',
    'Long-term effects are poorly understood.',
  ],
  [
    'Belisarian Furnace',
    428,
    352,
    'In critical moments, floods the body with stimulants and regenerates it.',
    'Recharges slowly after use.',
  ],
];
const ART = [
  '<path d="M50 34C36 16 12 30 20 52C26 68 44 80 52 90C62 78 82 66 82 46C82 24 60 22 50 34Z" fill="#7dffa0" fill-opacity="0.3" stroke="#7dffa0" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M44 30V10M56 28Q58 12 72 10M38 30Q30 16 20 16" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M30 46Q48 56 52 82M62 40Q54 54 56 66" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>',
  '<path d="M30 14c-10 0-12 14-2 16l8 6L36 64l-8 6c-10 2-8 16 2 16c4 8 16 6 16-4c0 10 16 10 16 0c10 2 12-14 2-16l-6-4V36l6-4c10-4 6-18-4-16c-2-10-16-8-16 2c0-10-12-12-14-4z" fill="#7dffa0" fill-opacity="0.12" stroke="#7dffa0" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="70" cy="50" r="13" fill="#7dffa0" fill-opacity="0.4" stroke="#7dffa0" stroke-width="1.5"/><path d="M58 50H46M70 37q6-14 18-14" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>',
  '<path d="M26 50C26 30 74 30 74 50S26 70 26 50Z" fill="#7dffa0" fill-opacity="0.35" stroke="#7dffa0" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M10 22Q50 8 90 22" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M10 32Q50 18 90 32" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M10 68Q50 82 90 68" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M10 78Q50 92 90 78" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="50" cy="50" r="6" fill="#7dffa0" fill-opacity="0.8" stroke="#7dffa0" stroke-width="1.5"/>',
  '<path d="M24 30Q50 8 76 30V70Q50 92 24 70Z" fill="#7dffa0" fill-opacity="0.12" stroke="#7dffa0" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="40" cy="36" r="8" fill="#7dffa0" fill-opacity="0.4" stroke="#7dffa0" stroke-width="1.5"/><circle cx="60" cy="46" r="9" fill="#7dffa0" fill-opacity="0.4" stroke="#7dffa0" stroke-width="1.5"/><circle cx="42" cy="62" r="7" fill="#7dffa0" fill-opacity="0.4" stroke="#7dffa0" stroke-width="1.5"/><circle cx="62" cy="70" r="6" fill="#7dffa0" fill-opacity="0.4" stroke="#7dffa0" stroke-width="1.5"/><path d="M50 8V0M50 92v8" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>',
  '<path d="M18 44C26 22 66 18 82 36C90 52 72 74 48 72C28 74 12 62 18 44Z" fill="#7dffa0" fill-opacity="0.25" stroke="#7dffa0" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="36" cy="44" r="4" fill="#7dffa0" fill-opacity="0.7" stroke="#7dffa0" stroke-width="1.5"/><circle cx="52" cy="36" r="4" fill="#7dffa0" fill-opacity="0.7" stroke="#7dffa0" stroke-width="1.5"/><circle cx="64" cy="50" r="4" fill="#7dffa0" fill-opacity="0.7" stroke="#7dffa0" stroke-width="1.5"/><circle cx="46" cy="58" r="4" fill="#7dffa0" fill-opacity="0.7" stroke="#7dffa0" stroke-width="1.5"/><circle cx="30" cy="56" r="4" fill="#7dffa0" fill-opacity="0.7" stroke="#7dffa0" stroke-width="1.5"/><path d="M82 36q10-4 14-14M48 72q0 14-10 22" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>',
  '<path d="M22 52C14 36 28 18 46 20C62 12 86 26 82 46C92 58 78 72 64 68C56 76 40 74 36 66C26 68 18 62 22 52Z" fill="#7dffa0" fill-opacity="0.18" stroke="#7dffa0" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M34 34q10 6 4 16M52 26q-2 14 12 16M70 40q-10 6 -4 18M44 54q8 0 10 10" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="52" cy="60" r="8" fill="#7dffa0" fill-opacity="0.9" stroke="#7dffa0" stroke-width="1.5"/><path d="M52 68Q52 82 46 92" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>',
  '<path d="M38 10V28C18 34 16 70 40 82C64 94 90 74 80 56C72 44 56 58 50 46V10Z" fill="#7dffa0" fill-opacity="0.25" stroke="#7dffa0" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M30 52q10 16 28 16M34 42q4 4 8 4" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>',
  '<path d="M30 20C12 28 14 60 34 66C52 70 58 52 48 46C40 40 52 20 30 20Z" fill="#7dffa0" fill-opacity="0.2" stroke="#7dffa0" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M46 52C62 58 56 78 74 78M50 46C66 46 66 26 84 22M52 58C58 70 48 82 54 94" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="74" cy="78" r="5" fill="#7dffa0" fill-opacity="0.4" stroke="#7dffa0" stroke-width="1.5"/><circle cx="84" cy="22" r="5" fill="#7dffa0" fill-opacity="0.4" stroke="#7dffa0" stroke-width="1.5"/><circle cx="54" cy="94" r="4" fill="#7dffa0" fill-opacity="0.4" stroke="#7dffa0" stroke-width="1.5"/>',
  '<path d="M46 26C28 24 14 48 14 72Q14 86 30 82L46 72Z" fill="#7dffa0" fill-opacity="0.18" stroke="#7dffa0" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M54 26C72 24 86 48 86 72Q86 86 70 82L54 72Z" fill="#7dffa0" fill-opacity="0.18" stroke="#7dffa0" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M50 6V32M50 32L34 50M50 32L66 50" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><path d="M42 68Q50 56 58 68Q62 88 50 92Q38 88 42 68Z" fill="#7dffa0" fill-opacity="0.6" stroke="#7dffa0" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>',
  '<path d="M8 46Q36 16 64 46Q36 76 8 46Z" fill="#7dffa0" fill-opacity="0.12" stroke="#7dffa0" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="36" cy="46" r="13" fill="#7dffa0" fill-opacity="0.3" stroke="#7dffa0" stroke-width="1.5"/><circle cx="36" cy="46" r="5" fill="#7dffa0" fill-opacity="1" stroke="#7dffa0" stroke-width="1.5"/><path d="M64 46Q78 46 92 62" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="72" cy="32" r="9" fill="#7dffa0" fill-opacity="0.6" stroke="#7dffa0" stroke-width="1.5"/>',
  '<path d="M62 78C30 92 10 60 24 34C38 8 82 18 78 50C76 72 42 74 40 52C38 36 62 34 62 50C62 58 54 58 52 52" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M62 78Q78 74 90 84" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>',
  '<path d="M22 52C14 36 28 18 46 20C62 12 86 26 82 46C92 58 78 72 64 68C56 76 40 74 36 66C26 68 18 62 22 52Z" fill="#7dffa0" fill-opacity="0.18" stroke="#7dffa0" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M34 34q10 6 4 16M52 26q-2 14 12 16M70 40q-10 6 -4 18M44 54q8 0 10 10" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M12 52C6 22 36 6 60 8C90 10 98 36 92 58C86 82 56 86 36 80C22 76 14 68 12 52Z" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>',
  '<path d="M12 62H88V84H12Z" fill="#7dffa0" fill-opacity="0.12" stroke="#7dffa0" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M12 70q10-6 19 0t19 0t19 0t19 0" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M36 14C62 8 72 40 52 46C36 52 46 30 34 30C22 28 24 16 36 14Z" fill="#7dffa0" fill-opacity="0.45" stroke="#7dffa0" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="30" cy="56" r="3" fill="#7dffa0" fill-opacity="0.9" stroke="#7dffa0" stroke-width="1.5"/><circle cx="46" cy="58" r="3" fill="#7dffa0" fill-opacity="0.9" stroke="#7dffa0" stroke-width="1.5"/><circle cx="62" cy="54" r="3" fill="#7dffa0" fill-opacity="0.9" stroke="#7dffa0" stroke-width="1.5"/><circle cx="72" cy="66" r="3" fill="#7dffa0" fill-opacity="0.9" stroke="#7dffa0" stroke-width="1.5"/><circle cx="40" cy="76" r="3" fill="#7dffa0" fill-opacity="0.9" stroke="#7dffa0" stroke-width="1.5"/>',
  '<path d="M34 14C66 6 86 36 70 66C60 86 34 90 28 74C22 60 46 56 44 44C40 34 14 36 20 24Q24 16 34 14Z" fill="#7dffa0" fill-opacity="0.3" stroke="#7dffa0" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M44 46Q30 62 40 96M46 40Q62 40 66 30" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>',
  '<path d="M34 14H66C76 44 72 78 50 92C28 78 24 44 34 14Z" fill="#7dffa0" fill-opacity="0.2" stroke="#7dffa0" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M50 20V84" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="40" cy="32" r="3" fill="#7dffa0" fill-opacity="0.4" stroke="#7dffa0" stroke-width="1.5"/><circle cx="60" cy="32" r="3" fill="#7dffa0" fill-opacity="0.4" stroke="#7dffa0" stroke-width="1.5"/><circle cx="38" cy="48" r="3" fill="#7dffa0" fill-opacity="0.4" stroke="#7dffa0" stroke-width="1.5"/><circle cx="62" cy="48" r="3" fill="#7dffa0" fill-opacity="0.4" stroke="#7dffa0" stroke-width="1.5"/><circle cx="42" cy="64" r="3" fill="#7dffa0" fill-opacity="0.4" stroke="#7dffa0" stroke-width="1.5"/><circle cx="58" cy="64" r="3" fill="#7dffa0" fill-opacity="0.4" stroke="#7dffa0" stroke-width="1.5"/><circle cx="50" cy="76" r="3" fill="#7dffa0" fill-opacity="0.4" stroke="#7dffa0" stroke-width="1.5"/>',
  '<path d="M8 54H92V86H8Z" fill="#7dffa0" fill-opacity="0.15" stroke="#7dffa0" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M8 62H92" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="24" cy="70" r="4" fill="#7dffa0" fill-opacity="0.1" stroke="#7dffa0" stroke-width="1.5"/><path d="M24 66V54" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="50" cy="70" r="4" fill="#7dffa0" fill-opacity="0.1" stroke="#7dffa0" stroke-width="1.5"/><path d="M50 66V54" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="76" cy="70" r="4" fill="#7dffa0" fill-opacity="0.1" stroke="#7dffa0" stroke-width="1.5"/><path d="M76 66V54" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M24 20q10 14 0 18q-10-4 0-18Z" fill="#7dffa0" fill-opacity="0.6" stroke="#7dffa0" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M50 10q10 14 0 18q-10-4 0-18Z" fill="#7dffa0" fill-opacity="0.6" stroke="#7dffa0" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M76 24q10 14 0 18q-10-4 0-18Z" fill="#7dffa0" fill-opacity="0.6" stroke="#7dffa0" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>',
  '<path d="M14 28Q50 62 86 28" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M24 36l5 12l5-12z" fill="#7dffa0" fill-opacity="0.6" stroke="#7dffa0" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M36 43l5 12l5-12z" fill="#7dffa0" fill-opacity="0.6" stroke="#7dffa0" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M54 43l5 12l5-12z" fill="#7dffa0" fill-opacity="0.6" stroke="#7dffa0" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M66 36l5 12l5-12z" fill="#7dffa0" fill-opacity="0.6" stroke="#7dffa0" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M22 58q16-10 22 6q-4 18-18 14q-12-6-4-20Z" fill="#7dffa0" fill-opacity="0.4" stroke="#7dffa0" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M78 58q-16-10-22 6q4 18 18 14q12-6 4-20Z" fill="#7dffa0" fill-opacity="0.4" stroke="#7dffa0" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>',
  '<circle cx="34" cy="34" r="13" fill="#7dffa0" fill-opacity="0.35" stroke="#7dffa0" stroke-width="1.5"/><circle cx="52" cy="28" r="11" fill="#7dffa0" fill-opacity="0.35" stroke="#7dffa0" stroke-width="1.5"/><circle cx="46" cy="48" r="12" fill="#7dffa0" fill-opacity="0.35" stroke="#7dffa0" stroke-width="1.5"/><circle cx="62" cy="66" r="13" fill="#7dffa0" fill-opacity="0.35" stroke="#7dffa0" stroke-width="1.5"/><circle cx="48" cy="74" r="10" fill="#7dffa0" fill-opacity="0.35" stroke="#7dffa0" stroke-width="1.5"/><circle cx="66" cy="50" r="10" fill="#7dffa0" fill-opacity="0.35" stroke="#7dffa0" stroke-width="1.5"/><path d="M40 56L56 62M30 22Q24 8 10 8M70 76Q80 90 92 90" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>',
  '<path d="M18 18L50 8L82 18L88 52L68 90L50 80L32 90L12 52Z" fill="#7dffa0" fill-opacity="0.3" stroke="#7dffa0" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M50 8V80M16 40L50 52L84 40" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="32" cy="28" r="5" fill="#7dffa0" fill-opacity="0.9" stroke="#7dffa0" stroke-width="1.5"/><circle cx="68" cy="28" r="5" fill="#7dffa0" fill-opacity="0.9" stroke="#7dffa0" stroke-width="1.5"/><circle cx="34" cy="64" r="5" fill="#7dffa0" fill-opacity="0.9" stroke="#7dffa0" stroke-width="1.5"/><circle cx="66" cy="64" r="5" fill="#7dffa0" fill-opacity="0.9" stroke="#7dffa0" stroke-width="1.5"/>',
  '<path d="M36 6H64L60 94H40Z" fill="#7dffa0" fill-opacity="0.12" stroke="#7dffa0" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M32 14Q70 22 68 30Q30 38 32 46Q70 54 68 62Q30 70 32 78Q70 86 66 92" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>',
  '<path d="M22 52C14 36 28 18 46 20C62 12 86 26 82 46C92 58 78 72 64 68C56 76 40 74 36 66C26 68 18 62 22 52Z" fill="#7dffa0" fill-opacity="0.18" stroke="#7dffa0" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M34 34q10 6 4 16M52 26q-2 14 12 16M70 40q-10 6 -4 18M44 54q8 0 10 10" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M46 68q14-4 16 8q-2 14-14 10q-10-8-2-18Z" fill="#7dffa0" fill-opacity="0.8" stroke="#7dffa0" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M54 86v12M46 90l-8 8M64 86l8 8" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>',
  '<path d="M32 40C32 22 68 22 72 42C80 68 60 86 46 82C26 78 26 58 32 40Z" fill="#7dffa0" fill-opacity="0.25" stroke="#7dffa0" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M50 74C34 66 46 52 48 40C54 52 68 58 60 70Q56 76 50 74Z" fill="#7dffa0" fill-opacity="0.8" stroke="#7dffa0" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M50 14V4" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M22 26L12 18" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M78 26L88 18" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M18 58H6" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M82 60h12" fill="#7dffa0" fill-opacity="0" stroke="#7dffa0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>',
];
const HEART = (c) =>
  '<g fill="__C__" stroke="none"><path d="M40 40C36 16 52 10 62 15C72 19 72 30 70 40L58 40C60 30 58 25 53 25C49 26 50 32 51 40Z"/><path d="M43 18L40 3L47 2L50 15ZM52 14L52 0L59 0L59 13ZM61 15L67 3L73 6L68 20Z"/><path d="M25 8L35 7L37 45L26 48Z"/><path d="M50 46C56 34 66 30 86 24L91 35C78 39 70 44 66 52Z"/><path d="M31 38C16 38 9 54 15 68C19 72 28 70 34 62C40 52 42 40 31 38Z"/><path d="M36 44C50 38 58 46 66 46C84 46 92 62 86 78C80 92 66 102 54 108C38 104 22 90 18 74C28 74 40 62 36 44Z"/></g><g fill="none" stroke="#050e08" stroke-linecap="round"><path stroke-width="2.4" d="M36 44C41 57 31 70 17 73M66 47C73 50 74 62 87 63"/><path stroke-width="1.8" d="M51 49C55 63 49 73 55 86C58 93 55 98 54 102M52 64L42 74L40 84M42 74L33 77M51 76L62 83L65 92M62 83L73 81M54 58L65 65L76 70"/></g>'.replace(
    '__C__',
    c,
  );
ART[0] = `<g transform="translate(5 1) scale(.9)">${HEART('#7dffa0')}</g>`;
const $ = (id) => document.getElementById(id);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let showO = true,
  view = 'f',
  cur = 0,
  timer = null,
  beat = null,
  ctx;
const half =
  'M200 40C176 40 170 58 172 80C173 98 176 106 179 112L176 130C156 150 124 152 100 164C72 176 56 204 60 240C54 264 54 300 62 326C44 346 34 372 40 400L48 438C36 452 34 484 46 496C62 508 78 498 78 478L76 442C90 412 102 372 100 336C110 312 118 290 120 266C130 300 148 330 152 362C150 380 142 390 140 402C114 434 106 482 122 532L134 566C112 590 106 628 118 662L132 718C128 740 108 750 104 764C110 778 160 778 170 766L166 718C176 686 182 644 172 600L176 566C192 524 196 484 200 446';
function body(primaris) {
  const organs =
    '<path d="M188 180q-44 8 -40 100q22 14 40 -12zM212 180q44 8 40 100q-22 14 -40 -12z" fill="#7dffa0" fill-opacity=".14"/>' +
    `<g transform="translate(182 194) scale(.44)"><g class="heart">${HEART('#ff4d5e')}</g></g><g transform="translate(211 192) scale(.28)"><g class="heart h2">${HEART('#ff8a3d')}</g></g>` +
    '<path d="M160 290q50 -16 66 8q-10 30 -40 24q-30 2 -26 -32z" fill="#7dffa0" fill-opacity=".2"/><path d="M168 332q36 -14 66 4q8 26 -24 34q-36 8 -42 -38" fill="none"/>';
  const marks = I.map((x, i) =>
    i > 18 && !primaris
      ? ''
      : `<g class="m ${i > 18 ? 'p' : ''}" data-i="${i}" role="button" tabindex="0" aria-label="${x[0]}" transform="translate(${x[1]} ${x[2]})"><g class="in"><circle r="15"/><text y="6">${i + 1}</text></g></g>`,
  ).join('');
  const k = primaris ? 1 : 0.9;
  return `<svg viewBox="0 0 864 1182" role="group" aria-label="${primaris ? 'Primaris' : 'Firstborn'} body"><g transform="translate(${432 * (1 - k)} ${1152 * (1 - k)}) scale(${k})"><image href="corpo.png" width="864" height="1152"/>${showO ? `<g class="org" transform="translate(432 305) scale(1.7) translate(-200 -240)" stroke="#7dffa0" stroke-opacity=".8">${organs}</g>` : ''}${marks}<g class="here"></g></g><text class="lbl" x="432" y="1174" fill="#7dffa0" text-anchor="middle" font-size="32">${primaris ? 'PRIMARIS' : 'FIRSTBORN'}</text></svg>`;
}
let zoomed = false,
  gen = 0;
const H = 1152;
function focusOn() {
  const run = ++gen;
  const x = I[cur],
    svgs = [...$('stage').querySelectorAll('svg')];
  svgs.forEach((s) => {
    const pr = s.getAttribute('aria-label').includes('Primaris'),
      k = pr ? 1 : 0.9;
    const can = zoomed && (cur < 19 || pr);
    s.classList.toggle('z', can);
    s.querySelector('.here').innerHTML = can
      ? `<g class="zov" transform="translate(${x[1] - 32} ${x[2] - 32}) scale(.64)"><circle cx="50" cy="50" r="62" fill="#050e08" fill-opacity=".8" stroke="#e8ff6a" stroke-width="2" class="t"/>${ART[cur]}</g>`
      : '';
    const to = can
      ? [432 * (1 - k) + k * x[1] - 130, H * (1 - k) + k * x[2] - 173, 260, 346]
      : [0, 0, 864, H + 30];
    const from = s.getAttribute('viewBox').split(' ').map(Number);
    const t0 = performance.now();
    const step = (t) => {
      const q = Math.min(1, Math.max(0, (t - t0) / 1800)),
        e = q < 0.5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2;
      s.setAttribute('viewBox', from.map((v, i) => v + (to[i] - v) * e).join(' '));
      if (q < 1 && s.isConnected && run === gen) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}
function render() {
  $('stage').innerHTML = view === 'c' ? body(false) + body(true) : body(view === 'p');
  document.querySelectorAll('.m').forEach((m) => {
    const go = () => {
      stop();
      pick(+m.dataset.i);
    };
    m.onclick = go;
    m.onkeydown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        go();
      }
    };
  });
  $('list').textContent = '';
  I.slice(0, view === 'f' ? 19 : 22).forEach((x, i) => {
    const b = document.createElement('button');
    b.textContent = i + 1;
    if (i > 18) b.className = 'p';
    b.title = x[0] + (i > 18 ? ' (Primaris only)' : '');
    b.setAttribute('aria-label', b.title);
    b.onclick = () => {
      stop();
      pick(i);
    };
    $('list').appendChild(b);
  });
  pick(view === 'f' && cur > 18 ? 0 : cur, false);
}
function pick(i, z = true) {
  cur = i;
  zoomed = z;
  const x = I[i];
  $('card').classList.toggle('pr', i > 18);
  $('card').innerHTML =
    `${i > 18 ? '<div class="prim">PRIMARIS ONLY</div>' : ''}<h2>${i + 1}. ${x[0]}</h2><div id="fig"><svg viewBox="-4 -4 108 108" role="img" aria-label="Schematic drawing: ${x[0].replace(/"/g, '')}">${ART[i]}</svg><small>Schematic drawing.<br>The zoom shows where it sits.</small></div><p>${x[3]}</p><p><b>Risk or flaw:</b> ${x[4]}</p>${i > 18 ? '' : '<p><small>Firstborn and Primaris</small></p>'}`;
  document.querySelectorAll('.m').forEach((m) => m.classList.toggle('on', +m.dataset.i === i));
  [...$('list').children].forEach((b, j) => b.setAttribute('aria-pressed', j === i));
  focusOn();
}
function stop() {
  clearInterval(timer);
  timer = null;
  $('seq').textContent = '▶ Sequence';
}
$('org').onclick = () => {
  showO = !showO;
  $('org').setAttribute('aria-pressed', showO);
  render();
};
$('full').onclick = () => {
  stop();
  zoomed = false;
  focusOn();
};
$('seq').onclick = () => {
  if (timer) return stop();
  $('seq').textContent = '■ Stop';
  let i = 0;
  pick(0);
  timer = setInterval(() => {
    if (++i >= (view === 'f' ? 19 : 22)) return stop();
    pick(i);
  }, 3600);
};
document.querySelectorAll('.v').forEach(
  (b) =>
    (b.onclick = () => {
      stop();
      view = b.dataset.v;
      document.querySelectorAll('.v').forEach((y) => y.setAttribute('aria-pressed', y === b));
      render();
    }),
);
/* ---------- phases, ages, chapters ---------- */
const AGE = [
  [10, 14],
  [10, 12],
  [10, 12],
  [12, 14],
  [12, 14],
  [14, 17],
  [14, 16],
  [14, 16],
  [14, 16],
  [14, 16],
  [14, 16],
  [14, 16],
  [14, 16],
  [15, 16],
  [15, 16],
  [16, 18],
  [16, 18],
  [16, 18],
  [16, 18],
  [12, 13],
  [12, 13],
  [16, 18],
];
const PHASE = (i) =>
  i < 19
    ? 'Phase ' + (i + 1)
    : i < 21
      ? 'Primaris stage, between phases 3 and 4'
      : 'Primaris stage (timing estimated)';
const ORDER = [0, 1, 2, 19, 20, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 21];
const CH = {
  Standard: { note: 'Textbook gene-seed: every implant works as designed.', f: {} },
  Ultramarines: { note: 'Regarded as the most stable gene-seed.', f: {} },
  'Dark Angels': { note: 'No listed organ loss.', f: {} },
  'White Scars': { note: 'No listed organ loss.', f: {} },
  'Iron Hands': { note: 'No listed organ loss.', f: {} },
  'Imperial Fists': {
    note: 'Two organs lost, also in successor Chapters.',
    p: 'Primaris note: restoration is unconfirmed.',
    f: {
      11: ['lost', 'Sus-an Membrane is lost (inherited trait): no suspended animation.'],
      16: ['lost', "Betcher's Gland is lost (inherited trait): no acid spit."],
    },
  },
  'Raven Guard': {
    note: 'Damaged gene-seed: two organs lost and one altered.',
    p: 'Primaris note: restoration is unconfirmed.',
    f: {
      15: ['lost', 'Mucranoid is missing.'],
      16: ['lost', "Betcher's Gland is missing."],
      12: ['alt', 'Melanochrome fault: very pale skin and dark eyes.'],
    },
  },
  Salamanders: {
    note: 'One organ behaves differently.',
    f: {
      12: [
        'alt',
        "Melanochrome fault reacting to Nocturne's radiation: jet black skin and bright red eyes.",
      ],
    },
  },
  'Blood Angels': {
    note: 'Red Thirst and Black Rage affect the whole gene-seed.',
    p: 'Primaris note: Primaris Blood Angels are more resistant, but the Red Thirst remains.',
    f: { 7: ['note', 'Works. Its link to the Red Thirst is debated.'] },
  },
  'Space Wolves': {
    note: 'The Canis Helix brings the risk of the Wulfen curse. It is not one of the standard organs.',
    age: 'Fenrisian aspirants are often taken older than the usual 10–12, and drink of the Canis Helix before implantation begins.',
    p: 'Primaris note: the Canis Helix and the Curse of the Wulfen remain in Primaris Space Wolves.',
    f: {},
  },
};
let chapter = 'Ultramarines',
  journey = null,
  mode = null,
  implanted = null;
const box = document.createElement('div');
box.innerHTML =
  '<label for="ch">Legion / Chapter </label><select id="ch">' +
  Object.keys(CH)
    .map((n) => '<option' + (n === chapter ? ' selected' : '') + '>' + n + '</option>')
    .join('') +
  '</select><div id="chn" aria-live="polite"></div>';
box.id = 'chbox';
document.querySelector('aside').prepend(box);
// armour colours: [background, text, accent]
const COLORS = {
  Standard: ['#050e08', '#c9ffd9', '#2f7a48'],
  Ultramarines: ['#1b4aa0', '#ffffff', '#4f86e8'],
  'Dark Angels': ['#0f3d24', '#e8dfc0', '#2f7d4f'],
  'White Scars': ['#f2f2ee', '#a3121a', '#f2f2ee'],
  'Iron Hands': ['#3a3f45', '#e6ebf0', '#aab4be'],
  'Imperial Fists': ['#f2c21a', '#111111', '#f2c21a'],
  'Raven Guard': ['#0b0b0d', '#ffffff', '#d9d9de'],
  Salamanders: ['#1f8a3b', '#06130a', '#ff8a1f'],
  'Blood Angels': ['#9e0b14', '#ffffff', '#e3262f'],
  'Space Wolves': ['#6f8fa8', '#08131c', '#9fc0da'],
};
function paint(el, name) {
  el.style.backgroundColor = COLORS[name][0];
  el.style.color = COLORS[name][1];
}
box.querySelectorAll('option').forEach((o) => paint(o, o.textContent));
box.style.padding = '8px 10px';
/* own menu: native option lists can't be styled consistently (Firefox) */
const sel = $('ch');
sel.style.display = 'none';
const dd = document.createElement('span');
dd.style.cssText = 'position:relative;display:inline-block';
dd.innerHTML =
  '<button type="button" id="chb" aria-haspopup="true" aria-expanded="false"></button><div id="chm" role="group" aria-label="Legion / Chapter" hidden style="position:absolute;right:0;top:calc(100% + 4px);z-index:5;display:flex;flex-direction:column;gap:3px;min-width:200px;padding:6px;background:#050e08;border:1px solid #2f7a48;box-shadow:0 8px 24px #000"></div>';
sel.after(dd);
const chb = dd.firstChild,
  chm = dd.lastChild;
function openMenu(o) {
  chm.hidden = !o;
  chm.style.display = o ? 'flex' : 'none';
  chb.setAttribute('aria-expanded', o);
  if (o) chm.querySelector('[aria-current=true]')?.focus();
}
[...sel.options].forEach((o) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.dataset.n = o.textContent;
  b.textContent = o.textContent;
  b.style.textAlign = 'left';
  paint(b, o.textContent);
  b.onclick = () => {
    sel.value = b.dataset.n;
    sel.onchange();
    openMenu(false);
    chb.focus();
  };
  chm.append(b);
});
chb.onclick = () => openMenu(chm.hidden);
dd.onkeydown = (e) => {
  if (e.key === 'Escape') {
    openMenu(false);
    chb.focus();
  }
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    if (chm.hidden) return openMenu(true);
    const l = [...chm.children],
      i = l.indexOf(document.activeElement);
    l[(i + (e.key === 'ArrowDown' ? 1 : l.length - 1)) % l.length].focus();
  }
};
document.addEventListener('click', (e) => {
  if (!dd.contains(e.target)) openMenu(false);
});
openMenu(false);
function showChapter(name) {
  chb.textContent = name + ' ▾';
  paint(chb, name);
  chb.style.borderColor = COLORS[name][2];
  [...chm.children].forEach((b) => {
    const on = b.dataset.n === name;
    b.setAttribute('aria-current', on);
    b.textContent = (on ? '▸ ' : '') + b.dataset.n;
    b.style.borderColor = on ? '#e8ff6a' : 'transparent';
  });
}
const left = document.createElement('div');
left.id = 'left';
$('stage').before(left);
left.append($('stage'));
left.insertAdjacentHTML(
  'beforeend',
  `<div id="jr" hidden><div class="hud"><b id="age"></b><span id="rej"></span></div><label for="ageS">Aspirant age</label><input id="ageS" type="range" min="10" max="18" step="0.1" value="10"><small>Implantation ages follow commonly cited lore ranges. The rejection rate is a fictional simulation, not canon.</small></div>
<div id="tm" hidden><div class="hud"><button class="st" data-s="rest">Rest</button><button class="st" data-s="combat">Combat</button><button class="st" data-s="crit">Critical damage</button></div><canvas id="ecg" width="300" height="72" role="img" aria-label="Two heart traces"></canvas><div class="hud" id="vit" aria-live="polite"></div><small>Vital signs are simulated.</small></div>`,
);
function decorate() {
  const c = CH[chapter];
  $('chn').textContent = c.note;
  if (c.age) {
    const em = document.createElement('strong');
    em.className = 'agenote';
    em.textContent = c.age;
    $('chn').append(em);
  }
  if (view === 'p' && c.p) $('chn').append((c.age ? '' : '\n') + c.p);
  $('chn').style.whiteSpace = 'pre-line';
  showChapter(chapter);
  $('chbox').style.borderLeft = '6px solid ' + COLORS[chapter][2];
  document.querySelectorAll('.m').forEach((m) => {
    const i = +m.dataset.i,
      f = c.f[i];
    m.classList.toggle('lost', !!f && f[0] === 'lost');
    m.classList.toggle('alt', !!f && f[0] === 'alt');
    m.classList.toggle('wait', !!implanted && !implanted.has(i));
    m.classList.toggle('stim', mode === 'combat' && [2, 3, 21].includes(i));
  });
  [...$('list').children].forEach((b, i) => {
    const f = c.f[i];
    b.classList.toggle('lost', !!f && f[0] === 'lost');
    b.classList.toggle('alt', !!f && f[0] === 'alt');
  });
  const f = c.f[cur],
    h = $('card').querySelector('h2');
  $('card').querySelector('.stat')?.remove();
  h.insertAdjacentHTML(
    'afterend',
    `<div class="stat ${f && f[0] !== 'note' ? f[0] : 'ok'}">${f ? { lost: 'LOST', alt: 'ALTERED', note: 'FUNCTIONAL' }[f[0]] + ': ' + f[1] : 'FUNCTIONAL'}<br>${PHASE(cur)} · age ${AGE[cur][0]} to ${AGE[cur][1]}</div>`,
  );
}
const bp = pick;
pick = (i, z) => {
  bp(i, z);
  decorate();
};
const br = render;
render = () => {
  br();
  document.querySelectorAll('#stage svg').forEach((s) => {
    s.querySelector('image').insertAdjacentHTML(
      'afterend',
      '<g class="fused" fill="#7dffa0" fill-opacity=".08" stroke="#e8ff6a" stroke-width="1.5" stroke-opacity=".35"><path d="M424 238C380 236 336 262 326 318C320 372 342 420 366 432C384 400 406 384 424 378Z"/><path d="M440 238C484 236 528 262 538 318C544 372 522 420 498 432C480 400 458 384 440 378Z"/></g>',
    );
  });
  decorate();
};
$('ch').onchange = () => {
  chapter = $('ch').value;
  decorate();
};
/* ---------- surgical journey ---------- */
function setAge(a, zoom) {
  const list = ORDER.filter((i) => view !== 'f' || i < 19);
  // spread organs that share an age range across it, keeping surgical order
  let prev = 10;
  const when = list.map((i) => {
    const k = AGE[i][0],
      peers = list.filter((j) => AGE[j][0] === k),
      t = Math.max(prev, k + ((AGE[i][1] - k) * peers.indexOf(i)) / peers.length);
    return (prev = t);
  });
  const n = when.filter((t) => t <= a + 1e-6).length,
    done = list.slice(0, n);
  const changed = !implanted || implanted.size !== n;
  implanted = new Set(done);
  $('age').textContent = 'Age ' + a.toFixed(1);
  const rej = 1 - done.reduce((p, i) => p * (1 - (i < 6 ? 0.035 : i < 16 ? 0.025 : 0.05)), 1);
  $('rej').textContent =
    n + '/' + list.length + ' implants · cumulative rejection ' + (rej * 100).toFixed(0) + '%';
  if (changed && n) pick(done[n - 1], zoom);
  else decorate();
}
function endJourney() {
  cancelAnimationFrame(journey);
  journey = null;
  $('seq').textContent = '▶ Sequence';
}
stop = () => {
  endJourney();
  implanted = null;
  $('jr').hidden = true;
  decorate();
};
$('seq').onclick = () => {
  if (journey) {
    endJourney();
    return;
  }
  $('jr').hidden = false;
  let a = +$('ageS').value;
  if (a >= 18) a = 10;
  implanted = null;
  $('seq').textContent = '■ Pause';
  let last = performance.now();
  const run = (t) => {
    a = Math.min(18, a + Math.min(100, t - last) / 9000);
    last = t;
    $('ageS').value = a;
    setAge(a, true);
    if (a < 18) journey = requestAnimationFrame(run);
    else endJourney();
  };
  setAge(a, true);
  journey = requestAnimationFrame(run);
};
$('ageS').oninput = () => {
  endJourney();
  setAge(+$('ageS').value, true);
};
/* ---------- twin hearts ---------- */
const MODES = {
  rest: { a: 46, b: 46, bp: '112/72', t: 'Rest: both hearts slow and heavy, beating out of step.' },
  combat: {
    a: 142,
    b: 142,
    bp: '178/104',
    t: 'Combat: both hearts racing out of step, pressure climbing. Stimulant and support organs highlighted.',
  },
  crit: {
    a: 0,
    b: 196,
    bp: '96/58',
    t: 'PRIMARY HEART FAILURE. Secondary Heart takes over alone at maximum rate.',
  },
};
let phA = 0,
  phB = 0,
  lt = 0,
  x = 0,
  ya = 26,
  yb = 60,
  tl;
const wave = (p) =>
  p < 0.08
    ? Math.sin((p / 0.08) * Math.PI) * 0.15
    : p < 0.12
      ? 0
      : p < 0.15
        ? -0.2
        : p < 0.19
          ? 1
          : p < 0.23
            ? -0.4
            : p < 0.45
              ? 0
              : p < 0.6
                ? Math.sin(((p - 0.45) / 0.15) * Math.PI) * 0.25
                : 0;
function thump(f, v) {
  if (!ctx) return;
  const t = ctx.currentTime;
  const env = (node, vol, len) => {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.001, t + len);
    node.connect(g).connect(ctx.destination);
    node.start(t);
    node.stop(t + len + 0.02);
  };
  // low body plus a short harmonic, so small speakers can play it
  [
    [f, v, 0.2],
    [f * 2, v * 0.3, 0.09],
  ].forEach(([hz, vol, len]) => {
    const o = ctx.createOscillator();
    o.frequency.setValueAtTime(hz, t);
    o.frequency.exponentialRampToValueAtTime(hz * 0.45, t + len);
    env(o, vol, len);
  });
  // muffled impact of the beat
  const b = ctx.createBuffer(1, Math.round(ctx.sampleRate * 0.1), ctx.sampleRate),
    d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const n = ctx.createBufferSource(),
    lp = ctx.createBiquadFilter();
  n.buffer = b;
  lp.type = 'lowpass';
  lp.frequency.value = 280;
  n.connect(lp);
  const g = ctx.createGain();
  g.gain.setValueAtTime(v * 1.2, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
  lp.connect(g).connect(ctx.destination);
  n.start(t);
}
/* ---------- twin heart sound (stethoscope) ---------- */
const Heart = (() => {
  // one voice per heart: the secondary is slightly higher and quieter
  const VOICES = [
    { wave: 'sine', pitch: 1, level: 1 },
    { wave: 'triangle', pitch: 1.16, level: 0.85 },
  ];
  const S1 = { from: 70, to: 40, level: 0.9, len: 0.15 },
    S2 = { from: 95, to: 55, level: 0.55, len: 0.12 };
  let bus = null;
  // single output, muffled by a low-pass filter
  const output = () => {
    if (!bus) {
      bus = ctx.createBiquadFilter();
      bus.type = 'lowpass';
      bus.frequency.value = 150;
      bus.connect(ctx.destination);
    }
    return bus;
  };
  function pulse(voice, s, t, gain) {
    const o = ctx.createOscillator(),
      g = ctx.createGain();
    o.type = voice.wave;
    o.frequency.setValueAtTime(s.from * voice.pitch, t);
    o.frequency.exponentialRampToValueAtTime(s.to * voice.pitch, t + s.len * 0.7);
    g.gain.setValueAtTime(0.001, t);
    g.gain.exponentialRampToValueAtTime(s.level * voice.level * gain, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, t + s.len);
    o.connect(g).connect(output());
    o.start(t);
    o.stop(t + s.len + 0.02);
  }
  // one "lub-dub"; at very fast rates the "dub" comes a little earlier
  function beat(i, bpm) {
    if (!ctx) return;
    const t = ctx.currentTime,
      gain = 1 + (Math.random() - 0.5) * 0.1;
    pulse(VOICES[i], S1, t, gain);
    pulse(VOICES[i], S2, t + Math.min(0.15, 24 / bpm), gain);
  }
  return { beat };
})();
let jit = 0; // cycle jitter in seconds (±20 ms)
function ecg(t) {
  const m = MODES[mode],
    c = $('ecg').getContext('2d'),
    dt = Math.min(0.05, (t - lt) / 1000);
  lt = t;
  for (let s = 0; s < 2; s++) {
    x = (x + 1) % 300;
    const a0 = phA,
      b0 = phB;
    phA = (phA + ((dt / 2) * m.a) / (60 + jit * m.a)) % 1;
    phB = (phB + ((dt / 2) * m.b) / (60 + jit * m.b)) % 1;
    if (m.a ? phA < a0 : phB < b0) jit = (Math.random() - 0.5) * 0.04;
    if (a0 < 0.15 && phA >= 0.15) Heart.beat(0, m.a);
    if (b0 < 0.15 && phB >= 0.15) Heart.beat(1, m.b);
    c.clearRect(x, 0, 10, 72);
    const na = 26 - (m.a ? wave(phA) : 0) * 20,
      nb = 60 - wave(phB) * 20,
      px = x ? x - 1 : 0;
    c.lineWidth = 1.5;
    c.strokeStyle = m.a ? '#7dffa0' : '#ff4d5e';
    c.beginPath();
    c.moveTo(px, x ? ya : na);
    c.lineTo(x, na);
    c.stroke();
    c.strokeStyle = '#e8ff6a';
    c.beginPath();
    c.moveTo(px, x ? yb : nb);
    c.lineTo(x, nb);
    c.stroke();
    ya = na;
    yb = nb;
  }
  beat = requestAnimationFrame(ecg);
}
function setMode(s) {
  mode = s;
  const m = MODES[s];
  phA = 0;
  phB = 0.5;
  $('vit').textContent =
    'Primary ' + (m.a || '--') + ' bpm · Secondary ' + m.b + ' bpm · BP ' + m.bp + '. ' + m.t;
  document
    .querySelectorAll('.st')
    .forEach((b) => b.setAttribute('aria-pressed', b.dataset.s === s));
  document.body.classList.toggle('crit', s === 'crit');
  decorate();
  if (s === 'combat' && !journey) pick(view === 'f' ? 3 : 21, false);
  if (s === 'crit' && !journey) pick(0, true);
}
document.querySelectorAll('.st').forEach((b) => (b.onclick = () => setMode(b.dataset.s)));
$('snd').onclick = () => {
  const open = $('tm').hidden;
  $('tm').hidden = !open;
  $('snd').setAttribute('aria-pressed', open);
  if (open) {
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      ctx.resume();
    } catch (e) {}
    setMode('rest');
    lt = performance.now();
    beat = requestAnimationFrame(ecg);
  } else {
    cancelAnimationFrame(beat);
    mode = null;
    document.body.classList.remove('crit');
    decorate();
  }
};
/* ---------- emblem, boot ---------- */

const LOGO =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="#2ecc71" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="2.5" d="M27.03 7.50L28.11 2.25L35.89 2.25L36.97 7.50A25 25 0 0 1 45.81 11.16L50.28 8.22L55.78 13.72L52.84 18.19A25 25 0 0 1 56.50 27.03L61.75 28.11L61.75 35.89L56.50 36.97A25 25 0 0 1 52.84 45.81L55.78 50.28L50.28 55.78L45.81 52.84A25 25 0 0 1 36.97 56.50L35.89 61.75L28.11 61.75L27.03 56.50A25 25 0 0 1 18.19 52.84L13.72 55.78L8.22 50.28L11.16 45.81A25 25 0 0 1 7.50 36.97L2.25 35.89L2.25 28.11L7.50 27.03A25 25 0 0 1 11.16 18.19L8.22 13.72L13.72 8.22L18.19 11.16A25 25 0 0 1 27.03 7.50Z"/><path stroke-width="2" d="M39.5 17L39.1 18L38.1 19L36.4 20L34.3 21L32.0 22L29.7 23L27.6 24L25.9 25L24.9 26L24.5 27L24.9 28L25.9 29L27.6 30L29.7 31L32.0 32L34.3 33L36.4 34L38.1 35L39.1 36L39.5 37L39.1 38L38.1 39L36.4 40L34.3 41L32.0 42L29.7 43L27.6 44L25.9 45L24.9 46L24.5 47M24.5 17L24.9 18L25.9 19L27.6 20L29.7 21L32.0 22L34.3 23L36.4 24L38.1 25L39.1 26L39.5 27L39.1 28L38.1 29L36.4 30L34.3 31L32.0 32L29.7 33L27.6 34L25.9 35L24.9 36L24.5 37L24.9 38L25.9 39L27.6 40L29.7 41L32.0 42L34.3 43L36.4 44L38.1 45L39.1 46L39.5 47M27 17H37M27 27H37M27 37H37M27 47H37"/><circle cx="32" cy="32" r="3" fill="#a3e4d7" stroke="none"/></svg>';
document
  .querySelector('h1')
  .insertAdjacentHTML('beforebegin', LOGO.replace('<svg ', '<svg class="em" aria-hidden="true" '));
document.body.insertAdjacentHTML(
  'beforeend',
  '<div id="boot" role="dialog" aria-label="Boot screen">' +
    LOGO.replace('<svg ', '<svg class="be" aria-hidden="true" ') +
    '<h2>APOTHECARION</h2><p id="bl">COGITATOR IDLE</p><button id="go">INITIATE</button><button id="skip">SKIP</button><small>Unofficial fan project</small></div>',
);
$('go').onclick = () => {
  $('go').hidden = true;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    ctx.resume();
  } catch (e) {}
  const L = [
    'WAKING THE MACHINE SPIRIT',
    'READING GENE-SEED ARCHIVE',
    'COGITATING.......',
    'ACCESS GRANTED',
  ];
  let k = 0;
  const n = () => {
    if (!$('boot')) return;
    if (k < L.length) {
      $('bl').textContent = L[k++];
      thump(200 + k * 60, 0.12);
      setTimeout(n, 650);
    } else endBoot();
  };
  n();
};
// boot runs once per tab: reloading skips it, closing the page brings it back
function endBoot() {
  try {
    sessionStorage.setItem('booted', '1');
  } catch (e) {}
  $('boot')?.remove();
}
$('skip').onclick = endBoot;
try {
  if (sessionStorage.getItem('booted')) $('boot').remove();
} catch (e) {}
render();

/* ---------- DNA sequencing background ---------- */
(() => {
  const cv = document.createElement('canvas');
  cv.id = 'dna';
  cv.setAttribute('aria-hidden', 'true');
  document.body.prepend(cv);
  const g = cv.getContext('2d'),
    GREEN = '#2ecc71',
    AMBER = '#e67e22',
    RED = '#e74c3c';
  const STEP = 18,
    TURN = 440,
    PAIRS = ['A-T', 'C-G', 'T-A', 'G-C'];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.35 : 1;
  let W = 0,
    H = 0,
    pulses = [],
    scan = null,
    nextScan = 1.5,
    seq = [],
    last = performance.now(),
    time = 0;
  const rnd = (i) => {
    const v = Math.sin(i * 127.1 + 11.7) * 43758.5453;
    return v - Math.floor(v);
  };
  const damage = () => {
    const f = Object.values(CH[chapter].f);
    if (f.some((x) => x[0] === 'lost')) return { share: 0.28, color: RED };
    if (f.length || chapter === 'Space Wolves') return { share: 0.18, color: AMBER };
    return null;
  };
  function size() {
    const d = Math.min(2, devicePixelRatio || 1);
    W = innerWidth;
    H = innerHeight;
    cv.width = W * d;
    cv.height = H * d;
    g.setTransform(d, 0, 0, d, 0, 0);
  }
  addEventListener('resize', size);
  size();
  const line = (x1, y1, x2, y2) => {
    g.beginPath();
    g.moveTo(x1, y1);
    g.lineTo(x2, y2);
    g.stroke();
  };
  const dot = (x, y, r) => {
    g.beginPath();
    g.arc(x, y, r, 0, 7);
    g.fill();
  };
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    time += dt;
    g.clearRect(0, 0, W, H);
    const box = $('stage').getBoundingClientRect(),
      cx = box.left + box.width / 2,
      R = Math.max(70, Math.min(150, box.width * 0.3));
    const bad = damage(),
      spin = time * 0.7 * calm;
    nextScan -= dt;
    if (!scan && nextScan <= 0) {
      const y = 80 + Math.random() * Math.max(100, H - 280);
      scan = { y0: y, y1: y + 140, t: 0 };
    }
    if (scan) {
      scan.t += dt / 2.4;
      if (scan.t >= 1) {
        /* commit the rewritten pairs */
        for (let i = 0; i * STEP < H + STEP; i++) {
          const y = i * STEP;
          if (y >= scan.y0 && y <= scan.y1) seq[i] = ((seq[i] || 0) + 1) % 4;
        }
        scan = null;
        nextScan = 3 + Math.random() * 3;
      }
    }
    const scanY = scan ? scan.y0 + (scan.y1 - scan.y0) * scan.t : -999;
    pulses = pulses.filter((p) => (p.y += dt * H * 1.6) < H + 80);
    let prev = null;
    for (let i = -1; i * STEP < H + STEP; i++) {
      const y = i * STEP,
        a = (y / TURN) * Math.PI * 2 + spin;
      const corrupt = bad && rnd(Math.floor(i / 4)) < bad.share;
      const rewriting = scan && y >= scan.y0 && y <= scanY;
      const jit = corrupt && Math.random() < 0.12 ? (Math.random() - 0.5) * 9 : 0;
      const x1 = cx + Math.sin(a) * R + jit,
        x2 = cx - Math.sin(a) * R + jit,
        z = Math.cos(a);
      let glow = 0;
      for (const p of pulses) glow = Math.max(glow, 1 - Math.abs(y - p.y) / 70);
      const col = corrupt ? bad.color : rewriting ? AMBER : GREEN;
      /* backbones */
      if (prev) {
        [
          [prev.x1, x1, z, prev.col],
          [prev.x2, x2, -z, prev.col],
        ].forEach(([from, to, depth]) => {
          g.strokeStyle = col;
          g.globalAlpha = Math.min(
            1,
            (0.45 + (0.35 * (depth + 1)) / 2) * (corrupt ? 1 : 0.65) + glow * 0.3,
          );
          g.lineWidth = 1 + (0.5 * (depth + 1)) / 2 + glow;
          line(from, prev.y, to, y);
        });
      }
      /* base pair */
      g.strokeStyle = col;
      g.lineWidth = 1 + glow * 0.5;
      g.globalAlpha = Math.min(1, (corrupt ? 0.75 : 0.35) + glow * 0.6);
      const near = Math.abs(y - scanY) < 30 && scan;
      if (near) {
        /* broken bond: the two halves pull apart before the new bar locks in */
        const k = 1 - Math.abs(y - scanY) / 30,
          m = (x2 - x1) * (0.5 - 0.3 * k);
        line(x1, y, x1 + m, y - 5 * k);
        line(x2, y, x2 - m, y + 5 * k);
      } else if (corrupt) {
        if (rnd(i + 3) > 0.35) {
          g.setLineDash([4, 5]);
          line(x1, y, x2, y);
          g.setLineDash([]);
        }
      } else line(x1, y, x2, y);
      /* nodes: nearer is bigger and brighter */
      [
        [x1, z],
        [x2, -z],
      ].forEach(([x, depth]) => {
        const n = (depth + 1) / 2,
          blink = corrupt ? 0.5 + 0.5 * Math.sin(time * 9 + i) : 1;
        g.fillStyle = col;
        g.globalAlpha = Math.min(1, (0.35 + 0.65 * n) * blink * (corrupt ? 1 : 0.65) + glow);
        g.shadowColor = col;
        g.shadowBlur = 4 + 8 * n + glow * 14;
        dot(x, y, 1.6 + 2.6 * n + glow * 2);
      });
      g.shadowBlur = 0;
      /* gene codes */
      if (((i % 5) + 5) % 5 === 2) {
        g.fillStyle = col;
        g.globalAlpha = corrupt ? 1 : 0.7;
        g.font = '11px ui-monospace,Menlo,Consolas,monospace';
        g.fillText(
          corrupt ? 'SEQ_ERR' : PAIRS[(Math.floor(rnd(i) * 4) + (seq[i] || 0)) % 4],
          cx + R + 18,
          y + 4,
        );
      }
      prev = { x1, x2, y, col };
    }
    /* quieter strands in the side margins of wide screens */
    const margin =
      (W - document.querySelector('h1').closest('.w').getBoundingClientRect().width) / 2;
    if (margin > 70)
      for (const [sx, dir] of [
        [margin / 2, 1],
        [W - margin / 2, -1],
      ]) {
        const r = Math.min(46, margin * 0.3);
        for (let y = 0; y < H + STEP; y += STEP) {
          const a = (y / 260) * Math.PI * 2 + spin * dir,
            x = Math.sin(a) * r,
            n = (Math.cos(a) + 1) / 2;
          g.strokeStyle = g.fillStyle = GREEN;
          g.lineWidth = 1;
          g.globalAlpha = 0.25;
          line(sx + x, y, sx - x, y);
          g.globalAlpha = 0.3 + 0.4 * n;
          dot(sx + x, y, 1 + 2 * n);
          g.globalAlpha = 0.7 - 0.4 * n;
          dot(sx - x, y, 3 - 2 * n);
        }
      }
    g.globalAlpha = 0.9;
    if (scan) {
      g.strokeStyle = '#b9ffd4';
      g.lineWidth = 1.5;
      g.shadowColor = GREEN;
      g.shadowBlur = 12;
      line(cx - R - 40, scanY, cx + R + 40, scanY);
      g.shadowBlur = 0;
    }
    for (const p of pulses) {
      g.strokeStyle = GREEN;
      g.lineWidth = 1.5;
      line(cx - R - 10, p.y, cx + R + 10, p.y);
    }
    g.globalAlpha = 1;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  /* a pulse whenever an organ is selected or the sequence implants one */
  const fire = () => {
    if (pulses.length < 3 && !pulses.some((p) => p.y < 60)) pulses.push({ y: -60 });
  };
  const earlier = pick;
  pick = (i, z) => {
    earlier(i, z);
    if (z !== false) fire();
  };
  $('seq').addEventListener('click', fire);
})();

/* ---------- basic accessibility and image fallback ---------- */
(() => {
  const ALT =
    'Body illustration: front X-ray view of a Space Marine, showing the skeleton inside a broad, muscular outline.';
  const note = document.createElement('p');
  note.id = 'imgalt';
  note.hidden = true;
  note.textContent =
    'Image could not be loaded. ' + ALT + ' The numbered markers and the organ list still work.';
  $('left').prepend(note);
  const probe = new Image();
  probe.onerror = () => {
    note.hidden = false;
    document.body.classList.add('noimg');
  };
  probe.src = 'corpo.png';
  function describe() {
    document.querySelectorAll('#stage image').forEach((i) => {
      if (!i.firstChild) {
        const t = document.createElementNS('http://www.w3.org/2000/svg', 'title');
        t.textContent = ALT;
        i.append(t);
      }
      i.setAttribute('role', 'img');
      i.setAttribute('aria-label', ALT);
    });
    // status in words, so it does not depend on colour
    const say = (el, i) => {
      const f = CH[chapter].f[i],
        s = f && f[0] !== 'note' ? (f[0] === 'lost' ? ', lost' : ', altered') : '';
      const n = I[i][0] + (i > 18 ? ' (Primaris only)' : '') + s;
      el.setAttribute('aria-label', n);
      if (el.tagName === 'BUTTON') el.title = n;
    };
    [...$('list').children].forEach(say);
    document.querySelectorAll('.m').forEach((m) => say(m, +m.dataset.i));
  }
  const before = decorate;
  decorate = () => {
    before();
    describe();
  };
  describe();
  // while the boot screen is open, keep keyboard focus on it
  const page = document.querySelector('.w');
  if ($('boot')) {
    page.inert = true;
    $('go').focus();
    new MutationObserver((_, o) => {
      if (!$('boot')) {
        page.inert = false;
        o.disconnect();
      }
    }).observe(document.body, { childList: true });
  }
})();

/* ---------- light and dark mode ---------- */
(() => {
  const root = document.documentElement;
  const buttons = [];
  const set = (light) => {
    root.classList.toggle('light', light);
    buttons.forEach((b) => (b.textContent = light ? 'Dark mode' : 'Light mode'));
    try {
      localStorage.setItem('theme', light ? 'light' : 'dark');
    } catch (e) {}
  };
  const add = (parent, before) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.onclick = () => set(!root.classList.contains('light'));
    parent.insertBefore(b, before);
    buttons.push(b);
  };
  add(document.querySelector('header'), document.querySelector('header .gh'));
  // also on the boot screen, so nobody has to sit through the dark one first
  if ($('boot')) add($('boot'), null);
  let saved = null;
  try {
    saved = localStorage.getItem('theme');
  } catch (e) {}
  set(saved === 'light');
})();

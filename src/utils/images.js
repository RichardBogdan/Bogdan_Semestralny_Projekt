export function getImage(name) {
  return import.meta.env.BASE_URL + 'images/' + name
}

export const availableImages = [
  { file: 'baby_sleeping.jpg', label: 'Usmiate bábätko' },
  { file: 'baby_sleep.jpg', label: 'Spiace bábätko (zblízka)' },
  { file: 'baby_sleeping2.jpg', label: 'Spiace bábätko' },
  { file: 'baby_mad.jpg', label: 'Plačúce bábätko' },
  { file: 'bebe_eating.jpg', label: 'Dieťa jedáva ovocie' },
  { file: 'bebe_eating2.jpg', label: 'Bábätko v stoličke' },
  { file: 'making_mess.jpg', label: 'Dieťa pri hre' },
  { file: 'happy_kid.jpg', label: 'Rodič a dieťa pri západe slnka' },
  { file: 'sad_kid.jpg', label: 'Mama objíma dieťa' },
  { file: 'family1.jpg', label: 'Rodina doma' },
  { file: 'family2.jpg', label: 'Rodina na prechádzke' },
  { file: 'family3.jpg', label: 'Rodičia s bábätkom' },
  { file: 'star_holding_hands.jpg', label: 'Spolupatričnosť' },
  { file: 'teen_happy.jpg', label: 'Usmiata tínedžerka' },
  { file: 'teen_talk.jpg', label: 'Rozhovor s tínedžerom' },
  { file: 'teen_phone.jpg', label: 'Tínedžerka s telefónom' },
  { file: 'teen_stress_school.jpg', label: 'Stres v škole' },
  { file: 'young_adult_happy.jpg', label: 'Šťastný mladý človek' },
  { file: 'young_adult_money.jpg', label: 'Prázdna peňaženka' },
  { file: 'young_adult_moving.jpg', label: 'Sťahovanie' },
]
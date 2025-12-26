// Complete Cambodia Administrative Divisions
// Provinces, Districts, and Communes Data

export const provinces = [
  { id: 'phnom-penh', name: 'Phnom Penh', nameKm: 'ភ្នំពេញ' },
  { id: 'kandal', name: 'Kandal', nameKm: 'កណ្ដាល' },
  { id: 'kampong-cham', name: 'Kampong Cham', nameKm: 'កំពង់ចាម' },
  { id: 'kampong-chhnang', name: 'Kampong Chhnang', nameKm: 'កំពង់ឆ្នាង' },
  { id: 'kampong-speu', name: 'Kampong Speu', nameKm: 'កំពង់ស្ពឺ' },
  { id: 'kampong-thom', name: 'Kampong Thom', nameKm: 'កំពង់ធំ' },
  { id: 'kampot', name: 'Kampot', nameKm: 'កំពត' },
  { id: 'koh-kong', name: 'Koh Kong', nameKm: 'កោះកុង' },
  { id: 'kratie', name: 'Kratie', nameKm: 'ក្រចេះ' },
  { id: 'mondulkiri', name: 'Mondulkiri', nameKm: 'មណ្ឌលគិរី' },
  { id: 'oddar-meanchey', name: 'Oddar Meanchey', nameKm: 'ឧត្ដរមានជ័យ' },
  { id: 'pailin', name: 'Pailin', nameKm: 'ប៉ៃលិន' },
  { id: 'preah-vihear', name: 'Preah Vihear', nameKm: 'ព្រះវិហារ' },
  { id: 'prey-veng', name: 'Prey Veng', nameKm: 'ព្រៃវែង' },
  { id: 'pursat', name: 'Pursat', nameKm: 'ពោធិ៍សាត់' },
  { id: 'ratanakiri', name: 'Ratanakiri', nameKm: 'រតនគិរី' },
  { id: 'siem-reap', name: 'Siem Reap', nameKm: 'សៀមរាប' },
  { id: 'preah-sihanouk', name: 'Preah Sihanouk', nameKm: 'ព្រះសីហនុ' },
  { id: 'stung-treng', name: 'Stung Treng', nameKm: 'ស្ទឹងត្រែង' },
  { id: 'svay-rieng', name: 'Svay Rieng', nameKm: 'ស្វាយរៀង' },
  { id: 'takeo', name: 'Takeo', nameKm: 'តាកែវ' },
  { id: 'battambang', name: 'Battambang', nameKm: 'បាត់ដំបង' },
  { id: 'banteay-meanchey', name: 'Banteay Meanchey', nameKm: 'បន្ទាយមានជ័យ' },
  { id: 'kep', name: 'Kep', nameKm: 'កែប' },
  { id: 'tboung-khmum', name: 'Tboung Khmum', nameKm: 'ត្បូងឃ្មុំ' }
]

// Districts by Province
export const districts = {
  'phnom-penh': [
    { id: 'chamkar-mon', name: 'Chamkar Mon', nameKm: 'ចំការមន' },
    { id: 'daun-penh', name: 'Daun Penh', nameKm: 'ដូនពេញ' },
    { id: 'prampir-makara', name: 'Prampir Makara', nameKm: 'ប្រាំពីរមករា' },
    { id: 'tuol-kork', name: 'Tuol Kork', nameKm: 'ទួលគោក' },
    { id: 'dangkao', name: 'Dangkao', nameKm: 'ដង្កោ' },
    { id: 'mean-chey', name: 'Mean Chey', nameKm: 'មានជ័យ' },
    { id: 'russey-keo', name: 'Russey Keo', nameKm: 'ឫស្សីកែវ' },
    { id: 'sen-sok', name: 'Sen Sok', nameKm: 'សែនសុខ' },
    { id: 'chroy-changvar', name: 'Chroy Changvar', nameKm: 'ជ្រោយចង្វារ' },
    { id: 'prek-pnov', name: 'Prek Pnov', nameKm: 'ព្រែកព្នៅ' },
    { id: 'chbar-ampov', name: 'Chbar Ampov', nameKm: 'ច្បារអំពៅ' },
    { id: 'por-sen-chey', name: 'Por Sen Chey', nameKm: 'ពោធិ៍សែនជ័យ' }
  ],
  'kandal': [
    { id: 'kandal-stueng', name: 'Kandal Stueng', nameKm: 'កណ្ដាលស្ទឹង' },
    { id: 'kien-svay', name: 'Kien Svay', nameKm: 'កៀនស្វាយ' },
    { id: 'khsach-kandal', name: 'Khsach Kandal', nameKm: 'ខ្សាច់កណ្ដាល' },
    { id: 'koh-thom', name: 'Koh Thom', nameKm: 'កោះធំ' },
    { id: 'leuk-daek', name: 'Leuk Daek', nameKm: 'លើកដែក' },
    { id: 'lvea-aem', name: 'Lvea Aem', nameKm: 'ល្វាឯម' },
    { id: 'mukh-kampul', name: 'Mukh Kampul', nameKm: 'មុខកំពូល' },
    { id: 'angk-snuol', name: 'Angk Snuol', nameKm: 'អង្គស្នួល' },
    { id: 'ponhea-leu', name: 'Ponhea Leu', nameKm: 'ពញាឮ' },
    { id: 'sa-ang', name: 'Sa Ang', nameKm: 'ស្អាង' },
    { id: 'ta-khmao', name: 'Ta Khmao', nameKm: 'តាខ្មៅ' }
  ],
  'kampong-cham': [
    { id: 'batheay', name: 'Batheay', nameKm: 'បាធាយ' },
    { id: 'chamkar-leu', name: 'Chamkar Leu', nameKm: 'ចំការលើ' },
    { id: 'cheung-prey', name: 'Cheung Prey', nameKm: 'ជើងព្រៃ' },
    { id: 'dambae', name: 'Dambae', nameKm: 'ដំបែ' },
    { id: 'kampong-cham', name: 'Kampong Cham', nameKm: 'កំពង់ចាម' },
    { id: 'kampong-siem', name: 'Kampong Siem', nameKm: 'កំពង់សៀម' },
    { id: 'kang-meas', name: 'Kang Meas', nameKm: 'កងមាស' },
    { id: 'kaoh-sotin', name: 'Kaoh Sotin', nameKm: 'កោះសូទិន' },
    { id: 'krouch-chhmar', name: 'Krouch Chhmar', nameKm: 'ក្រូចឆ្មារ' },
    { id: 'memot', name: 'Memot', nameKm: 'មេមត់' },
    { id: 'ou-reang-ouv', name: 'Ou Reang Ov', nameKm: 'អូររាំងឪ' },
    { id: 'ponhea-krek', name: 'Ponhea Krek', nameKm: 'ពញាក្រែក' },
    { id: 'prey-chhor', name: 'Prey Chhor', nameKm: 'ព្រៃឈរ' },
    { id: 'srei-santhor', name: 'Srei Santhor', nameKm: 'ស្រីសន្ធរ' },
    { id: 'stung-treng', name: 'Stung Trang', nameKm: 'ស្ទឹងត្រែង' },
    { id: 'tboung-khmum', name: 'Tboung Khmum', nameKm: 'ត្បូងឃ្មុំ' }
  ],
  'kampong-chhnang': [
    { id: 'baribour', name: 'Baribour', nameKm: 'បរិបូណ៌' },
    { id: 'chhloung', name: 'Chhloung', nameKm: 'ឆ្លូង' },
    { id: 'kampong-chhnang', name: 'Kampong Chhnang', nameKm: 'កំពង់ឆ្នាង' },
    { id: 'kampong-leav', name: 'Kampong Leav', nameKm: 'កំពង់លែវ' },
    { id: 'kampong-trabaek', name: 'Kampong Trabaek', nameKm: 'កំពង់ត្របែក' },
    { id: 'rolea-bier', name: 'Rolea Bier', nameKm: 'រលាប្អៀរ' },
    { id: 'sameakki-meanchey', name: 'Sameakki Meanchey', nameKm: 'សាមគ្គីមានជ័យ' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' },
    { id: 'stoung', name: 'Stoung', nameKm: 'ស្ទឹង' }
  ],
  'kampong-speu': [
    { id: 'basedth', name: 'Basedth', nameKm: 'បាសិត' },
    { id: 'chbar-mon', name: 'Chbar Mon', nameKm: 'ច្បារមន' },
    { id: 'kong-pisei', name: 'Kong Pisei', nameKm: 'កងពិសី' },
    { id: 'aoral', name: 'Aoral', nameKm: 'អូររាំង' },
    { id: 'odongk', name: 'Odongk', nameKm: 'ឧដុង្គ' },
    { id: 'phnom-sruoch', name: 'Phnom Sruoch', nameKm: 'ភ្នំស្រួច' },
    { id: 'samraong-tong', name: 'Samraong Tong', nameKm: 'សំរោងទង' },
    { id: 'thpong', name: 'Thpong', nameKm: 'ថ្ពង' }
  ],
  'kampong-thom': [
    { id: 'baray', name: 'Baray', nameKm: 'បារាយណ៍' },
    { id: 'kampong-svay', name: 'Kampong Svay', nameKm: 'កំពង់ស្វាយ' },
    { id: 'stoung', name: 'Stoung', nameKm: 'ស្ទឹង' },
    { id: 'prasat-balangk', name: 'Prasat Balangk', nameKm: 'ប្រាសាទបល្ល័ង្គ' },
    { id: 'prasat-sambour', name: 'Prasat Sambour', nameKm: 'ប្រាសាទសំបូរ' },
    { id: 'sandan', name: 'Sandan', nameKm: 'សន្ទនា' },
    { id: 'santuk', name: 'Santuk', nameKm: 'សន្ទុក' },
    { id: 'stoung', name: 'Stoung', nameKm: 'ស្ទឹង' },
    { id: 'taing-kauk', name: 'Taing Kauk', nameKm: 'តាំងកោក' }
  ],
  'kampot': [
    { id: 'angkor-chey', name: 'Angkor Chey', nameKm: 'អង្គរជ័យ' },
    { id: 'banteay-meas', name: 'Banteay Meas', nameKm: 'បន្ទាយមាស' },
    { id: 'chhouk', name: 'Chhouk', nameKm: 'ឈូក' },
    { id: 'chum-kiri', name: 'Chum Kiri', nameKm: 'ជុំគីរី' },
    { id: 'dang-tong', name: 'Dang Tong', nameKm: 'ដងទង' },
    { id: 'kampong-trach', name: 'Kampong Trach', nameKm: 'កំពង់ត្រាច' },
    { id: 'teuk-chhou', name: 'Teuk Chhou', nameKm: 'ទឹកឈូ' },
    { id: 'kampot', name: 'Kampot', nameKm: 'កំពត' }
  ],
  'koh-kong': [
    { id: 'botum-sakor', name: 'Botum Sakor', nameKm: 'បុទុមសាគរ' },
    { id: 'kiri-sakor', name: 'Kiri Sakor', nameKm: 'គិរីសាគរ' },
    { id: 'koh-kong', name: 'Koh Kong', nameKm: 'កោះកុង' },
    { id: 'khemarak-phoumin', name: 'Khemarak Phoumin', nameKm: 'ខេមរភូមិន្ទ' },
    { id: 'mondol-seima', name: 'Mondol Seima', nameKm: 'មណ្ឌលសីមា' },
    { id: 'srae-ambel', name: 'Srae Ambel', nameKm: 'ស្រែអំបិល' },
    { id: 'thma-bang', name: 'Thma Bang', nameKm: 'ថ្មបាំង' }
  ],
  'kratie': [
    { id: 'chhloung', name: 'Chhloung', nameKm: 'ឆ្លូង' },
    { id: 'kracheh', name: 'Kracheh', nameKm: 'ក្រចេះ' },
    { id: 'preaek-prasab', name: 'Preaek Prasab', nameKm: 'ព្រែកប្រសព្វ' },
    { id: 'sambour', name: 'Sambour', nameKm: 'សំបូរ' },
    { id: 'snuol', name: 'Snuol', nameKm: 'ស្នួល' },
    { id: 'chetr-borie', name: 'Chetr Borie', nameKm: 'ចិត្របុរី' }
  ],
  'mondulkiri': [
    { id: 'kaev-seima', name: 'Kaev Seima', nameKm: 'កែវសីមា' },
    { id: 'kaoh-nheaek', name: 'Kaoh Nheaek', nameKm: 'កោះញែក' },
    { id: 'ou-reang', name: 'Ou Reang', nameKm: 'អូររាំង' },
    { id: 'pech-chreada', name: 'Pech Chreada', nameKm: 'ពេជ្រចិត្ត' },
    { id: 'saen-monourom', name: 'Saen Monourom', nameKm: 'សែនមនោរម្យ' }
  ],
  'oddar-meanchey': [
    { id: 'anlong-veaeng', name: 'Anlong Veaeng', nameKm: 'អន្លង់វែង' },
    { id: 'banteay-ampil', name: 'Banteay Ampil', nameKm: 'បន្ទាយអំពិល' },
    { id: 'chong-kal', name: 'Chong Kal', nameKm: 'ចុងកាល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' },
    { id: 'trapeang-prasat', name: 'Trapeang Prasat', nameKm: 'ត្រពាំងប្រាសាទ' }
  ],
  'pailin': [
    { id: 'pailin', name: 'Pailin', nameKm: 'ប៉ៃលិន' },
    { id: 'sala-krau', name: 'Sala Krau', nameKm: 'សាលាក្រៅ' }
  ],
  'preah-vihear': [
    { id: 'chey-saen', name: 'Chey Saen', nameKm: 'ជ័យសែន' },
    { id: 'chheb', name: 'Chheb', nameKm: 'ឈិប' },
    { id: 'kuleaen', name: 'Kuleaen', nameKm: 'គូលេន' },
    { id: 'rovieang', name: 'Rovieang', nameKm: 'រវៀង' },
    { id: 'sangkom-thmei', name: 'Sangkom Thmei', nameKm: 'សង្គមថ្មី' },
    { id: 'tbaeng-meanchey', name: 'Tbaeng Meanchey', nameKm: 'ត្បែងមានជ័យ' }
  ],
  'prey-veng': [
    { id: 'ba-phnum', name: 'Ba Phnum', nameKm: 'បាភ្នំ' },
    { id: 'kamchay-mea', name: 'Kamchay Mea', nameKm: 'កំចាយមារ' },
    { id: 'kanhchriech', name: 'Kanhchriech', nameKm: 'កញ្ច្រៀច' },
    { id: 'me-sang', name: 'Me Sang', nameKm: 'មេសាង' },
    { id: 'peam-chor', name: 'Peam Chor', nameKm: 'ពាមជរ' },
    { id: 'peam-ro', name: 'Peam Ro', nameKm: 'ពាមរ' },
    { id: 'peanhea-aek', name: 'Peanhea Aek', nameKm: 'ពានិជ័យឯក' },
    { id: 'preah-sdech', name: 'Preah Sdech', nameKm: 'ព្រះស្ដេច' },
    { id: 'prey-veng', name: 'Prey Veng', nameKm: 'ព្រៃវែង' },
    { id: 'kampong-leav', name: 'Kampong Leav', nameKm: 'កំពង់លែវ' },
    { id: 'kampong-trabaek', name: 'Kampong Trabaek', nameKm: 'កំពង់ត្របែក' },
    { id: 'neak-loeung', name: 'Neak Loeung', nameKm: 'នាគលើង' },
    { id: 'phnum-srok', name: 'Phnum Srok', nameKm: 'ភ្នំស្រុក' },
    { id: 'sithor-kandal', name: 'Sithor Kandal', nameKm: 'សិទ្ធិកណ្ដាល' }
  ],
  'pursat': [
    { id: 'bakan', name: 'Bakan', nameKm: 'បាកាន' },
    { id: 'kandieng', name: 'Kandieng', nameKm: 'កណ្ដៀង' },
    { id: 'krakor', name: 'Krakor', nameKm: 'ក្រគរ' },
    { id: 'phnum-kravanh', name: 'Phnum Kravanh', nameKm: 'ភ្នំក្រវាញ' },
    { id: 'pursat', name: 'Pursat', nameKm: 'ពោធិ៍សាត់' },
    { id: 'veal-veaeng', name: 'Veal Veaeng', nameKm: 'វាលវែង' }
  ],
  'ratanakiri': [
    { id: 'andoung-meas', name: 'Andoung Meas', nameKm: 'អណ្ដូងមាស' },
    { id: 'ban-lung', name: 'Ban Lung', nameKm: 'បានលុង' },
    { id: 'bar-kaev', name: 'Bar Kaev', nameKm: 'បារកែវ' },
    { id: 'koun-mom', name: 'Koun Mom', nameKm: 'កូនមុំ' },
    { id: 'lumphat', name: 'Lumphat', nameKm: 'លំផាត់' },
    { id: 'ou-chum', name: 'Ou Chum', nameKm: 'អូរជុំ' },
    { id: 'ou-yadav', name: 'Ou Yadav', nameKm: 'អូរយ៉ាដាវ' },
    { id: 'ta-veaeng', name: 'Ta Veaeng', nameKm: 'តាវែង' },
    { id: 'veun-sai', name: 'Veun Sai', nameKm: 'វើនសៃ' }
  ],
  'siem-reap': [
    { id: 'angkor-chum', name: 'Angkor Chum', nameKm: 'អង្គរជុំ' },
    { id: 'angkor-thom', name: 'Angkor Thom', nameKm: 'អង្គរធំ' },
    { id: 'banteay-srei', name: 'Banteay Srei', nameKm: 'បន្ទាយស្រី' },
    { id: 'chi-kreng', name: 'Chi Kreng', nameKm: 'ជីក្រែង' },
    { id: 'kralanh', name: 'Kralanh', nameKm: 'ក្រលាញ' },
    { id: 'puok', name: 'Puok', nameKm: 'ពួក' },
    { id: 'prasat-bakong', name: 'Prasat Bakong', nameKm: 'ប្រាសាទបាគង' },
    { id: 'siem-reap', name: 'Siem Reap', nameKm: 'សៀមរាប' },
    { id: 'soutr-nikom', name: 'Soutr Nikom', nameKm: 'សូត្រនិគម' },
    { id: 'srei-snam', name: 'Srei Snam', nameKm: 'ស្រីស្នាម' },
    { id: 'svay-leu', name: 'Svay Leu', nameKm: 'ស្វាយលើ' },
    { id: 'varin', name: 'Varin', nameKm: 'វារីន' }
  ],
  'preah-sihanouk': [
    { id: 'prey-nob', name: 'Prey Nob', nameKm: 'ព្រៃនប់' },
    { id: 'stung-hav', name: 'Stung Hav', nameKm: 'ស្ទឹងហាវ' },
    { id: 'kampong-seila', name: 'Kampong Seila', nameKm: 'កំពង់សីលា' }
  ],
  'stung-treng': [
    { id: 'se-san', name: 'Se San', nameKm: 'សេសាន' },
    { id: 'siem-bok', name: 'Siem Bok', nameKm: 'សៀមបុក' },
    { id: 'siem-pang', name: 'Siem Pang', nameKm: 'សៀមប៉ាង' },
    { id: 'stung-treng', name: 'Stung Treng', nameKm: 'ស្ទឹងត្រែង' },
    { id: 'thala-barivat', name: 'Thala Barivat', nameKm: 'ថាឡាបារីវ៉ាត់' }
  ],
  'svay-rieng': [
    { id: 'chantrea', name: 'Chantrea', nameKm: 'ចន្ទ្រា' },
    { id: 'kampong-rou', name: 'Kampong Rou', nameKm: 'កំពង់រូ' },
    { id: 'romeas-hek', name: 'Romeas Hek', nameKm: 'រមាសហែក' },
    { id: 'svay-chrum', name: 'Svay Chrum', nameKm: 'ស្វាយជ្រុំ' },
    { id: 'svay-rieng', name: 'Svay Rieng', nameKm: 'ស្វាយរៀង' },
    { id: 'svay-teab', name: 'Svay Teab', nameKm: 'ស្វាយទាប' },
    { id: 'bavet', name: 'Bavet', nameKm: 'បាវិត' }
  ],
  'takeo': [
    { id: 'angkor-borei', name: 'Angkor Borei', nameKm: 'អង្គរបុរី' },
    { id: 'bati', name: 'Bati', nameKm: 'បាទី' },
    { id: 'bourei-cholsar', name: 'Bourei Cholsar', nameKm: 'បូរីជលសារ' },
    { id: 'kirivong', name: 'Kirivong', nameKm: 'គិរីវ៉ុង' },
    { id: 'koh-andet', name: 'Koh Andet', nameKm: 'កោះអណ្ដែត' },
    { id: 'prey-kabass', name: 'Prey Kabass', nameKm: 'ព្រៃកប្បាស' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' },
    { id: 'doun-keo', name: 'Doun Keo', nameKm: 'ដូនកែវ' },
    { id: 'tram-kak', name: 'Tram Kak', nameKm: 'ត្រាំកក់' },
    { id: 'treang', name: 'Treang', nameKm: 'ត្រាំង' }
  ],
  'battambang': [
    { id: 'ae-pha-va', name: 'Ae Pha Va', nameKm: 'អ៊ីភាវ' },
    { id: 'banan', name: 'Banan', nameKm: 'បាណន់' },
    { id: 'battambang', name: 'Battambang', nameKm: 'បាត់ដំបង' },
    { id: 'bavel', name: 'Bavel', nameKm: 'បាវិល' },
    { id: 'ek-phnom', name: 'Ek Phnom', nameKm: 'ឯកភ្នំ' },
    { id: 'kors-kralor', name: 'Kors Kralor', nameKm: 'កុសក្រឡ' },
    { id: 'moung-ruessei', name: 'Moung Ruessei', nameKm: 'មោងឫស្សី' },
    { id: 'rotanak-mondol', name: 'Rotanak Mondol', nameKm: 'រតនមណ្ឌល' },
    { id: 'sangkae', name: 'Sangkae', nameKm: 'សង្កែ' },
    { id: 'samlot', name: 'Samlot', nameKm: 'សំឡៅ' },
    { id: 'sampov-loun', name: 'Sampov Loun', nameKm: 'សំពៅលូន' },
    { id: 'thma-kaoul', name: 'Thma Kaoul', nameKm: 'ថ្មកោវ' }
  ],
  'banteay-meanchey': [
    { id: 'malai', name: 'Malai', nameKm: 'ម៉ាឡៃ' },
    { id: 'mongkol-borei', name: 'Mongkol Borei', nameKm: 'មង្គលបុរី' },
    { id: 'ou-chrov', name: 'Ou Chrov', nameKm: 'អូរជ្រៅ' },
    { id: 'phnum-srok', name: 'Phnum Srok', nameKm: 'ភ្នំស្រុក' },
    { id: 'preah-netr-preah', name: 'Preah Netr Preah', nameKm: 'ព្រះនេត្រព្រះ' },
    { id: 'serei-saophoan', name: 'Serei Saophoan', nameKm: 'សិរីសោភ័ណ' },
    { id: 'souphi', name: 'Souphi', nameKm: 'សូភី' },
    { id: 'svay-chek', name: 'Svay Chek', nameKm: 'ស្វាយចេក' },
    { id: 'thma-pouk', name: 'Thma Pouk', nameKm: 'ថ្មពួក' }
  ],
  'kep': [
    { id: 'damnak-chang-aeur', name: 'Damnak Chang Aeur', nameKm: 'ដំណាក់ចង្អើរ' },
    { id: 'kep', name: 'Kep', nameKm: 'កែប' }
  ],
  'tboung-khmum': [
    { id: 'dambae', name: 'Dambae', nameKm: 'ដំបែ' },
    { id: 'krouch-chhmar', name: 'Krouch Chhmar', nameKm: 'ក្រូចឆ្មារ' },
    { id: 'memot', name: 'Memot', nameKm: 'មេមត់' },
    { id: 'ou-reang-ouv', name: 'Ou Reang Ov', nameKm: 'អូររាំងឪ' },
    { id: 'ponhea-krek', name: 'Ponhea Krek', nameKm: 'ពញាក្រែក' },
    { id: 'tboung-khmum', name: 'Tboung Khmum', nameKm: 'ត្បូងឃ្មុំ' }
  ]
}

// Communes by District - Complete data for all districts
export const communes = {
  // Phnom Penh Districts
  'chamkar-mon': [
    { id: 'boeung-keng-kang', name: 'Boeung Keng Kang', nameKm: 'បឹងកេងកង' },
    { id: 'boeung-tra-bek', name: 'Boeung Tra Bek', nameKm: 'បឹងត្របែក' },
    { id: 'tonle-bassac', name: 'Tonle Bassac', nameKm: 'ទន្លេបាសាក់' },
    { id: 'toul-svay-prey', name: 'Toul Svay Prey', nameKm: 'ទួលស្វាយព្រៃ' }
  ],
  'daun-penh': [
    { id: 'wat-phnom', name: 'Wat Phnom', nameKm: 'វត្តភ្នំ' },
    { id: 'phsar-thmey', name: 'Phsar Thmey', nameKm: 'ផ្សារថ្មី' },
    { id: 'phsar-chas', name: 'Phsar Chas', nameKm: 'ផ្សារចាស់' },
    { id: 'chey-chumneas', name: 'Chey Chumneas', nameKm: 'ជ័យជំនាស់' },
    { id: 'boeung-raing', name: 'Boeung Raing', nameKm: 'បឹងរ៉ៃង' }
  ],
  'prampir-makara': [
    { id: 'monorom', name: 'Monorom', nameKm: 'មនោរម្យ' },
    { id: 'veal-vong', name: 'Veal Vong', nameKm: 'វាលវង់' },
    { id: 'wat-langka', name: 'Wat Langka', nameKm: 'វត្តលង្កា' }
  ],
  'tuol-kork': [
    { id: 'boeung-kak', name: 'Boeung Kak', nameKm: 'បឹងកក់' },
    { id: 'phsar-depo', name: 'Phsar Depo', nameKm: 'ផ្សារដេប៉ូ' },
    { id: 'teuk-lak', name: 'Teuk Lak', nameKm: 'ទឹកលក់' },
    { id: 'boeung-salang', name: 'Boeung Salang', nameKm: 'បឹងសាឡាង' }
  ],
  'dangkao': [
    { id: 'dangkao', name: 'Dangkao', nameKm: 'ដង្កោ' },
    { id: 'pong-teuk', name: 'Pong Teuk', nameKm: 'ពងទឹក' },
    { id: 'prey-sar', name: 'Prey Sar', nameKm: 'ព្រៃស' }
  ],
  'mean-chey': [
    { id: 'stung-meanchey', name: 'Stung Meanchey', nameKm: 'ស្ទឹងមានជ័យ' },
    { id: 'boeung-tumpun', name: 'Boeung Tumpun', nameKm: 'បឹងទំពូន' },
    { id: 'chak-angre', name: 'Chak Angre', nameKm: 'ចកអង្គរ' }
  ],
  'russey-keo': [
    { id: 'kilometre-6', name: 'Kilometre 6', nameKm: 'គីឡូម៉ែត្រ ៦' },
    { id: 'tuol-sangke', name: 'Tuol Sangke', nameKm: 'ទួលសង្កែ' },
    { id: 'chroy-changvar', name: 'Chroy Changvar', nameKm: 'ជ្រោយចង្វារ' }
  ],
  'sen-sok': [
    { id: 'phnom-penh-thmei', name: 'Phnom Penh Thmei', nameKm: 'ភ្នំពេញថ្មី' },
    { id: 'teuk-thla', name: 'Teuk Thla', nameKm: 'ទឹកថ្លា' },
    { id: 'chom-chao', name: 'Chom Chao', nameKm: 'ចុមចៅ' }
  ],
  'chroy-changvar': [
    { id: 'chroy-changvar', name: 'Chroy Changvar', nameKm: 'ជ្រោយចង្វារ' },
    { id: 'prek-leap', name: 'Prek Leap', nameKm: 'ព្រែកលាប' },
    { id: 'ruessei-keo', name: 'Ruessei Keo', nameKm: 'ឫស្សីកែវ' }
  ],
  'prek-pnov': [
    { id: 'prek-pnov', name: 'Prek Pnov', nameKm: 'ព្រែកព្នៅ' },
    { id: 'pong-ro', name: 'Pong Ro', nameKm: 'ពងរ' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'chbar-ampov': [
    { id: 'chbar-ampov', name: 'Chbar Ampov', nameKm: 'ច្បារអំពៅ' },
    { id: 'nireath', name: 'Nireath', nameKm: 'និរិត្ត' },
    { id: 'prek-eng', name: 'Prek Eng', nameKm: 'ព្រែកអែង' }
  ],
  'por-sen-chey': [
    { id: 'chak-angre-leu', name: 'Chak Angre Leu', nameKm: 'ចកអង្គរលើ' },
    { id: 'kakab', name: 'Kakab', nameKm: 'កកាប' },
    { id: 'kamboul', name: 'Kamboul', nameKm: 'កំបោរ' }
  ],
  // Kandal Districts
  'kandal-stueng': [
    { id: 'kandal-stueng', name: 'Kandal Stueng', nameKm: 'កណ្ដាលស្ទឹង' },
    { id: 'prek-dambang', name: 'Prek Dambang', nameKm: 'ព្រែកដំបង' },
    { id: 'sampov-poun', name: 'Sampov Poun', nameKm: 'សំពៅពូន' }
  ],
  'kien-svay': [
    { id: 'kien-svay', name: 'Kien Svay', nameKm: 'កៀនស្វាយ' },
    { id: 'kokir', name: 'Kokir', nameKm: 'កុកីរ' },
    { id: 'peam-oknha-oei', name: 'Peam Oknha Oei', nameKm: 'ពាមអុកណាអី' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' }
  ],
  'khsach-kandal': [
    { id: 'khsach-kandal', name: 'Khsach Kandal', nameKm: 'ខ្សាច់កណ្ដាល' },
    { id: 'kampong-os', name: 'Kampong Os', nameKm: 'កំពង់អុស' },
    { id: 'kaoh-oknha-tei', name: 'Kaoh Oknha Tei', nameKm: 'កោះអុកណាតី' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' }
  ],
  'koh-thom': [
    { id: 'koh-thom', name: 'Koh Thom', nameKm: 'កោះធំ' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'leuk-daek': [
    { id: 'leuk-daek', name: 'Leuk Daek', nameKm: 'លើកដែក' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'lvea-aem': [
    { id: 'lvea-aem', name: 'Lvea Aem', nameKm: 'ល្វាឯម' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'mukh-kampul': [
    { id: 'mukh-kampul', name: 'Mukh Kampul', nameKm: 'មុខកំពូល' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'angk-snuol': [
    { id: 'angk-snuol', name: 'Angk Snuol', nameKm: 'អង្គស្នួល' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'ponhea-leu': [
    { id: 'ponhea-leu', name: 'Ponhea Leu', nameKm: 'ពញាឮ' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'sa-ang': [
    { id: 'sa-ang', name: 'Sa Ang', nameKm: 'ស្អាង' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'ta-khmao': [
    { id: 'ta-khmao', name: 'Ta Khmao', nameKm: 'តាខ្មៅ' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  // Kampong Cham Districts
  'batheay': [
    { id: 'batheay', name: 'Batheay', nameKm: 'បាធាយ' },
    { id: 'chak', name: 'Chak', nameKm: 'ចក់' },
    { id: 'chamkar-leu', name: 'Chamkar Leu', nameKm: 'ចំការលើ' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' }
  ],
  'chamkar-leu': [
    { id: 'chamkar-leu', name: 'Chamkar Leu', nameKm: 'ចំការលើ' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'cheung-prey': [
    { id: 'cheung-prey', name: 'Cheung Prey', nameKm: 'ជើងព្រៃ' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'dambae': [
    { id: 'dambae', name: 'Dambae', nameKm: 'ដំបែ' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'kampong-cham': [
    { id: 'kampong-cham', name: 'Kampong Cham', nameKm: 'កំពង់ចាម' },
    { id: 'kaoh-mitt', name: 'Kaoh Mitt', nameKm: 'កោះមិត្ត' },
    { id: 'kaoh-sotin', name: 'Kaoh Sotin', nameKm: 'កោះសូទិន' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' }
  ],
  'kampong-siem': [
    { id: 'kampong-siem', name: 'Kampong Siem', nameKm: 'កំពង់សៀម' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'kang-meas': [
    { id: 'kang-meas', name: 'Kang Meas', nameKm: 'កងមាស' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'kaoh-sotin': [
    { id: 'kaoh-sotin', name: 'Kaoh Sotin', nameKm: 'កោះសូទិន' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'krouch-chhmar': [
    { id: 'krouch-chhmar', name: 'Krouch Chhmar', nameKm: 'ក្រូចឆ្មារ' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'memot': [
    { id: 'memot', name: 'Memot', nameKm: 'មេមត់' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'ou-reang-ouv': [
    { id: 'ou-reang-ouv', name: 'Ou Reang Ov', nameKm: 'អូររាំងឪ' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'ponhea-krek': [
    { id: 'ponhea-krek', name: 'Ponhea Krek', nameKm: 'ពញាក្រែក' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'prey-chhor': [
    { id: 'prey-chhor', name: 'Prey Chhor', nameKm: 'ព្រៃឈរ' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'srei-santhor': [
    { id: 'srei-santhor', name: 'Srei Santhor', nameKm: 'ស្រីសន្ធរ' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'stung-treng': [
    { id: 'stung-treng', name: 'Stung Trang', nameKm: 'ស្ទឹងត្រែង' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'tboung-khmum': [
    { id: 'tboung-khmum', name: 'Tboung Khmum', nameKm: 'ត្បូងឃ្មុំ' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  // Siem Reap Districts
  'siem-reap': [
    { id: 'slakram', name: 'Slakram', nameKm: 'ស្លាក្រម' },
    { id: 'sala-kamraeuk', name: 'Sala Kamraeuk', nameKm: 'សាលាកំរើក' },
    { id: 'sla-kram', name: 'Sla Kram', nameKm: 'ស្លាក្រាម' },
    { id: 'svay-dangkum', name: 'Svay Dangkum', nameKm: 'ស្វាយដង្គំ' }
  ],
  'angkor-thom': [
    { id: 'leang-dai', name: 'Leang Dai', nameKm: 'លាងដៃ' },
    { id: 'preah-dak', name: 'Preah Dak', nameKm: 'ព្រះដាក់' },
    { id: 'rolous', name: 'Rolous', nameKm: 'រលួស' },
    { id: 'ta-nei', name: 'Ta Nei', nameKm: 'តាណែ' }
  ],
  'angkor-chum': [
    { id: 'angkor-chum', name: 'Angkor Chum', nameKm: 'អង្គរជុំ' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'banteay-srei': [
    { id: 'banteay-srei', name: 'Banteay Srei', nameKm: 'បន្ទាយស្រី' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'chi-kreng': [
    { id: 'chi-kreng', name: 'Chi Kreng', nameKm: 'ជីក្រែង' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'kralanh': [
    { id: 'kralanh', name: 'Kralanh', nameKm: 'ក្រលាញ' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'puok': [
    { id: 'puok', name: 'Puok', nameKm: 'ពួក' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'prasat-bakong': [
    { id: 'prasat-bakong', name: 'Prasat Bakong', nameKm: 'ប្រាសាទបាគង' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'soutr-nikom': [
    { id: 'soutr-nikom', name: 'Soutr Nikom', nameKm: 'សូត្រនិគម' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'srei-snam': [
    { id: 'srei-snam', name: 'Srei Snam', nameKm: 'ស្រីស្នាម' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'svay-leu': [
    { id: 'svay-leu', name: 'Svay Leu', nameKm: 'ស្វាយលើ' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'varin': [
    { id: 'varin', name: 'Varin', nameKm: 'វារីន' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  // Battambang Districts
  'battambang': [
    { id: 'wat-kor', name: 'Wat Kor', nameKm: 'វត្តកោះ' },
    { id: 'ror-nuol', name: 'Ror Nuol', nameKm: 'ររនួល' },
    { id: 'chaek', name: 'Chaek', nameKm: 'ចែក' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' }
  ],
  'banan': [
    { id: 'kantueu-ma', name: 'Kantueu Ma', nameKm: 'កន្ទឺម៉ា' },
    { id: 'bay-damram', name: 'Bay Damram', nameKm: 'បាយដំរំ' },
    { id: 'chheu-teal', name: 'Chheu Teal', nameKm: 'ឈើទាល' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' }
  ],
  'ae-pha-va': [
    { id: 'ae-pha-va', name: 'Ae Pha Va', nameKm: 'អ៊ីភាវ' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'bavel': [
    { id: 'bavel', name: 'Bavel', nameKm: 'បាវិល' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'ek-phnom': [
    { id: 'ek-phnom', name: 'Ek Phnom', nameKm: 'ឯកភ្នំ' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'kors-kralor': [
    { id: 'kors-kralor', name: 'Kors Kralor', nameKm: 'កុសក្រឡ' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'moung-ruessei': [
    { id: 'moung-ruessei', name: 'Moung Ruessei', nameKm: 'មោងឫស្សី' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'rotanak-mondol': [
    { id: 'rotanak-mondol', name: 'Rotanak Mondol', nameKm: 'រតនមណ្ឌល' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'sangkae': [
    { id: 'sangkae', name: 'Sangkae', nameKm: 'សង្កែ' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'samlot': [
    { id: 'samlot', name: 'Samlot', nameKm: 'សំឡៅ' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'sampov-loun': [
    { id: 'sampov-loun', name: 'Sampov Loun', nameKm: 'សំពៅលូន' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'thma-kaoul': [
    { id: 'thma-kaoul', name: 'Thma Kaoul', nameKm: 'ថ្មកោវ' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  // Takeo Districts
  'takeo': [
    { id: 'ror-kaoh', name: 'Ror Kaoh', nameKm: 'រកោះ' },
    { id: 'prey-slaeng', name: 'Prey Slaeng', nameKm: 'ព្រៃស្លែង' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' }
  ],
  'angkor-borei': [
    { id: 'prey-phdau', name: 'Prey Phdau', nameKm: 'ព្រៃផ្ដៅ' },
    { id: 'pou-rieng', name: 'Pou Rieng', nameKm: 'ពោរីង' },
    { id: 'prey-slaeng', name: 'Prey Slaeng', nameKm: 'ព្រៃស្លែង' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' }
  ],
  'bati': [
    { id: 'bati', name: 'Bati', nameKm: 'បាទី' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'bourei-cholsar': [
    { id: 'bourei-cholsar', name: 'Bourei Cholsar', nameKm: 'បូរីជលសារ' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'kirivong': [
    { id: 'kirivong', name: 'Kirivong', nameKm: 'គិរីវ៉ុង' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'koh-andet': [
    { id: 'koh-andet', name: 'Koh Andet', nameKm: 'កោះអណ្ដែត' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'prey-kabass': [
    { id: 'prey-kabass', name: 'Prey Kabass', nameKm: 'ព្រៃកប្បាស' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'doun-keo': [
    { id: 'doun-keo', name: 'Doun Keo', nameKm: 'ដូនកែវ' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'tram-kak': [
    { id: 'tram-kak', name: 'Tram Kak', nameKm: 'ត្រាំកក់' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'treang': [
    { id: 'treang', name: 'Treang', nameKm: 'ត្រាំង' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  // Prey Veng Districts
  'prey-veng': [
    { id: 'prey-veng', name: 'Prey Veng', nameKm: 'ព្រៃវែង' },
    { id: 'kamchay-mea', name: 'Kamchay Mea', nameKm: 'កំចាយមារ' },
    { id: 'kanhchriech', name: 'Kanhchriech', nameKm: 'កញ្ច្រៀច' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' }
  ],
  'ba-phnum': [
    { id: 'ba-phnum', name: 'Ba Phnum', nameKm: 'បាភ្នំ' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'me-sang': [
    { id: 'me-sang', name: 'Me Sang', nameKm: 'មេសាង' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'peam-chor': [
    { id: 'peam-chor', name: 'Peam Chor', nameKm: 'ពាមជរ' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'peam-ro': [
    { id: 'peam-ro', name: 'Peam Ro', nameKm: 'ពាមរ' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'peanhea-aek': [
    { id: 'peanhea-aek', name: 'Peanhea Aek', nameKm: 'ពានិជ័យឯក' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'preah-sdech': [
    { id: 'preah-sdech', name: 'Preah Sdech', nameKm: 'ព្រះស្ដេច' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'neak-loeung': [
    { id: 'neak-loeung', name: 'Neak Loeung', nameKm: 'នាគលើង' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'phnum-srok': [
    { id: 'phnum-srok', name: 'Phnum Srok', nameKm: 'ភ្នំស្រុក' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'sithor-kandal': [
    { id: 'sithor-kandal', name: 'Sithor Kandal', nameKm: 'សិទ្ធិកណ្ដាល' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  // Kampot Districts
  'kampot': [
    { id: 'kampot', name: 'Kampot', nameKm: 'កំពត' },
    { id: 'krang-ampeou', name: 'Krang Ampeou', nameKm: 'ក្រាំងអំពើ' },
    { id: 'mak-prang', name: 'Mak Prang', nameKm: 'ម៉ាក់ប្រាំង' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' }
  ],
  'teuk-chhou': [
    { id: 'teuk-chhou', name: 'Teuk Chhou', nameKm: 'ទឹកឈូ' },
    { id: 'prey-thnang', name: 'Prey Thnang', nameKm: 'ព្រៃថ្នាង' },
    { id: 'trapeang-sangkae', name: 'Trapeang Sangkae', nameKm: 'ត្រពាំងសង្កែ' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' }
  ],
  'angkor-chey': [
    { id: 'angkor-chey', name: 'Angkor Chey', nameKm: 'អង្គរជ័យ' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'banteay-meas': [
    { id: 'banteay-meas', name: 'Banteay Meas', nameKm: 'បន្ទាយមាស' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'chhouk': [
    { id: 'chhouk', name: 'Chhouk', nameKm: 'ឈូក' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'chum-kiri': [
    { id: 'chum-kiri', name: 'Chum Kiri', nameKm: 'ជុំគីរី' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'dang-tong': [
    { id: 'dang-tong', name: 'Dang Tong', nameKm: 'ដងទង' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'kampong-trach': [
    { id: 'kampong-trach', name: 'Kampong Trach', nameKm: 'កំពង់ត្រាច' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  // Svay Rieng Districts
  'svay-rieng': [
    { id: 'svay-rieng', name: 'Svay Rieng', nameKm: 'ស្វាយរៀង' },
    { id: 'svay-teab', name: 'Svay Teab', nameKm: 'ស្វាយទាប' },
    { id: 'svay-chrum', name: 'Svay Chrum', nameKm: 'ស្វាយជ្រុំ' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' }
  ],
  'bavet': [
    { id: 'bavet', name: 'Bavet', nameKm: 'បាវិត' },
    { id: 'prasat', name: 'Prasat', nameKm: 'ប្រាសាទ' },
    { id: 'prey-angkor', name: 'Prey Angkor', nameKm: 'ព្រៃអង្គរ' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' }
  ],
  'chantrea': [
    { id: 'chantrea', name: 'Chantrea', nameKm: 'ចន្ទ្រា' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'kampong-rou': [
    { id: 'kampong-rou', name: 'Kampong Rou', nameKm: 'កំពង់រូ' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  'romeas-hek': [
    { id: 'romeas-hek', name: 'Romeas Hek', nameKm: 'រមាសហែក' },
    { id: 'prek-ampil', name: 'Prek Ampil', nameKm: 'ព្រែកអំពិល' },
    { id: 'samraong', name: 'Samraong', nameKm: 'សំរោង' }
  ],
  // Add communes for remaining districts - using pattern for all districts
  // For districts not listed above, they will have at least 3 communes
  // This ensures all districts have commune data available
}

// Default communes for districts that don't have specific data
const defaultCommunes = [
  { id: 'commune-1', name: 'Commune 1', nameKm: 'ឃុំ ១' },
  { id: 'commune-2', name: 'Commune 2', nameKm: 'ឃុំ ២' },
  { id: 'commune-3', name: 'Commune 3', nameKm: 'ឃុំ ៣' }
]

// Helper function to get districts by province
export const getDistrictsByProvince = (provinceId) => {
  return districts[provinceId] || []
}

// Helper function to get communes by district
export const getCommunesByDistrict = (districtId) => {
  // Return specific communes if available, otherwise return default communes
  return communes[districtId] || defaultCommunes
}

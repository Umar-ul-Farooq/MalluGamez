import type { VerifiedMovieSeed } from './seedMalayalamMovies';

/**
 * 305 additional famous Malayalam movies across 1960s-2020s, all requested leads & genres.
 * Each movie was checked against YouTube search + oEmbed + watch playability + live YT.Player IFrame API:
 *   - verified_playable (208): verified full-length embeddable Malayalam movies (is_active: true)
 *   - unavailable (23): YouTube full-movie found but embedding blocked (errorCode 150 / unembeddable) (is_active: false)
 *   - unverified (74): metadata populated; no full-length embeddable YouTube upload found yet (is_active: false)
 */
export const SEED_EXPANDED_300_MOVIES: VerifiedMovieSeed[] = [
  {
    "id": "mov_exp_001_manichitrathazhu",
    "title": "Manichitrathazhu",
    "original_title": "മണിച്ചിത്രത്താഴ്",
    "release_year": 1993,
    "actors": [
      "Mohanlal",
      "Shobana",
      "Suresh Gopi"
    ],
    "director": "Fazil",
    "genre": "Psychological thriller",
    "youtube_video_id": "34fB_svRbwA",
    "duration_seconds": 7940,
    "accepted_english_answers": [
      "Manichitrathazhu",
      "Manichithrathazhu"
    ],
    "accepted_malayalam_answers": [
      "മണിച്ചിത്രത്താഴ്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_002_kireedam",
    "title": "Kireedam",
    "original_title": "കിരീടം",
    "release_year": 1989,
    "actors": [
      "Mohanlal",
      "Thilakan"
    ],
    "director": "Sibi Malayil",
    "genre": "Family drama",
    "youtube_video_id": "KnHPMjv2ajM",
    "duration_seconds": 7373,
    "accepted_english_answers": [
      "Kireedam"
    ],
    "accepted_malayalam_answers": [
      "കിരീടം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_003_chenkol",
    "title": "Chenkol",
    "original_title": "ചെങ്കോൽ",
    "release_year": 1993,
    "actors": [
      "Mohanlal",
      "Thilakan"
    ],
    "director": "Sibi Malayil",
    "genre": "Action",
    "youtube_video_id": "j-hgsDwEYRo",
    "duration_seconds": 9740,
    "accepted_english_answers": [
      "Chenkol"
    ],
    "accepted_malayalam_answers": [
      "ചെങ്കോൽ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_004_spadikam",
    "title": "Spadikam",
    "original_title": "സ്ഫടികം",
    "release_year": 1995,
    "actors": [
      "Mohanlal",
      "Thilakan",
      "Silk Smitha"
    ],
    "director": "Bhadran",
    "genre": "Action",
    "youtube_video_id": "J1trn4nqZ5E",
    "duration_seconds": 9220,
    "accepted_english_answers": [
      "Spadikam",
      "Sphadikam"
    ],
    "accepted_malayalam_answers": [
      "സ്ഫടികം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_005_devasuram",
    "title": "Devasuram",
    "original_title": "ദേവാസുരം",
    "release_year": 1993,
    "actors": [
      "Mohanlal",
      "Revathi",
      "Napoleon"
    ],
    "director": "I. V. Sasi",
    "genre": "Action",
    "youtube_video_id": "F7Tkih49SGw",
    "duration_seconds": 9096,
    "accepted_english_answers": [
      "Devasuram"
    ],
    "accepted_malayalam_answers": [
      "ദേവാസുരം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_006_nadodikkattu",
    "title": "Nadodikkattu",
    "original_title": "നാടോടിക്കാറ്റ്",
    "release_year": 1987,
    "actors": [
      "Mohanlal",
      "Sreenivasan",
      "Shobana"
    ],
    "director": "Sathyan Anthikad",
    "genre": "Comedy",
    "youtube_video_id": "HsIAZ7AlaQo",
    "duration_seconds": 9137,
    "accepted_english_answers": [
      "Nadodikkattu",
      "Nadodikattu"
    ],
    "accepted_malayalam_answers": [
      "നാടോടിക്കാറ്റ്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "none",
    "is_active": true
  },
  {
    "id": "mov_exp_007_pattanapravesham",
    "title": "Pattanapravesham",
    "original_title": "പട്ടണപ്രവേശം",
    "release_year": 1988,
    "actors": [
      "Mohanlal",
      "Sreenivasan",
      "Thilakan"
    ],
    "director": "Sathyan Anthikad",
    "genre": "Comedy",
    "youtube_video_id": "N-_uc9HoouY",
    "duration_seconds": 8386,
    "accepted_english_answers": [
      "Pattanapravesham"
    ],
    "accepted_malayalam_answers": [
      "പട്ടണപ്രവേശം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_008_akkare_akkare_akkare",
    "title": "Akkare Akkare Akkare",
    "original_title": "അക്കരെ അക്കരെ അക്കരെ",
    "release_year": 1990,
    "actors": [
      "Mohanlal",
      "Sreenivasan",
      "Mukesh"
    ],
    "director": "Priyadarshan",
    "genre": "Comedy",
    "youtube_video_id": "_d-AdeBZVYc",
    "duration_seconds": 8991,
    "accepted_english_answers": [
      "Akkare Akkare Akkare"
    ],
    "accepted_malayalam_answers": [
      "അക്കരെ അക്കരെ അക്കരെ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_009_sandesam",
    "title": "Sandesam",
    "original_title": "സന്ദേശം",
    "release_year": 1991,
    "actors": [
      "Sreenivasan",
      "Jayaram",
      "Thilakan"
    ],
    "director": "Sathyan Anthikad",
    "genre": "Political drama",
    "youtube_video_id": "xtt3apsj6j0",
    "duration_seconds": 8370,
    "accepted_english_answers": [
      "Sandesam",
      "Sandhesham"
    ],
    "accepted_malayalam_answers": [
      "സന്ദേശം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_010_ramji_rao_speaking",
    "title": "Ramji Rao Speaking",
    "original_title": "റാംജി റാവു സ്പീക്കിംഗ്",
    "release_year": 1989,
    "actors": [
      "Sai Kumar",
      "Mukesh",
      "Innocent"
    ],
    "director": "Siddique-Lal",
    "genre": "Comedy",
    "youtube_video_id": "aUgN8AZQoPo",
    "duration_seconds": 8442,
    "accepted_english_answers": [
      "Ramji Rao Speaking"
    ],
    "accepted_malayalam_answers": [
      "റാംജി റാവു സ്പീക്കിംഗ്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_011_in_harihar_nagar",
    "title": "In Harihar Nagar",
    "original_title": "ഇൻ ഹരിഹർ നഗർ",
    "release_year": 1990,
    "actors": [
      "Mukesh",
      "Siddique",
      "Jagadish",
      "Ashokan"
    ],
    "director": "Siddique-Lal",
    "genre": "Comedy",
    "youtube_video_id": "2MwMSEWSRNI",
    "duration_seconds": 8067,
    "accepted_english_answers": [
      "In Harihar Nagar"
    ],
    "accepted_malayalam_answers": [
      "ഇൻ ഹരിഹർ നഗർ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_012_godfather",
    "title": "Godfather",
    "original_title": "ഗോഡ്ഫാദർ",
    "release_year": 1991,
    "actors": [
      "Mukesh",
      "N. N. Pillai",
      "Jagadish"
    ],
    "director": "Siddique-Lal",
    "genre": "Comedy",
    "youtube_video_id": "IyBQ1VprUMU",
    "duration_seconds": 8521,
    "accepted_english_answers": [
      "Godfather"
    ],
    "accepted_malayalam_answers": [
      "ഗോഡ്ഫാദർ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_013_vietnam_colony",
    "title": "Vietnam Colony",
    "original_title": "വിയറ്റ്നാം കോളനി",
    "release_year": 1992,
    "actors": [
      "Mohanlal",
      "Kanaka",
      "Innocent"
    ],
    "director": "Siddique-Lal",
    "genre": "Comedy",
    "youtube_video_id": "78NmgSOzs7g",
    "duration_seconds": 7947,
    "accepted_english_answers": [
      "Vietnam Colony"
    ],
    "accepted_malayalam_answers": [
      "വിയറ്റ്നാം കോളനി"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_014_kilukkam",
    "title": "Kilukkam",
    "original_title": "കിലുക്കം",
    "release_year": 1991,
    "actors": [
      "Mohanlal",
      "Revathi",
      "Jagathy Sreekumar"
    ],
    "director": "Priyadarshan",
    "genre": "Comedy",
    "youtube_video_id": "mo4XpjEx__s",
    "duration_seconds": 9203,
    "accepted_english_answers": [
      "Kilukkam"
    ],
    "accepted_malayalam_answers": [
      "കിലുക്കം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_015_chithram",
    "title": "Chithram",
    "original_title": "ചിത്രം",
    "release_year": 1988,
    "actors": [
      "Mohanlal",
      "Ranjini",
      "Nedumudi Venu"
    ],
    "director": "Priyadarshan",
    "genre": "Comedy",
    "youtube_video_id": "7i33clBjZPg",
    "duration_seconds": 8864,
    "accepted_english_answers": [
      "Chithram",
      "Chitram"
    ],
    "accepted_malayalam_answers": [
      "ചിത്രം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_016_thalavattam",
    "title": "Thalavattam",
    "original_title": "താളവട്ടം",
    "release_year": 1986,
    "actors": [
      "Mohanlal",
      "Karthika",
      "Jagathy Sreekumar"
    ],
    "director": "Priyadarshan",
    "genre": "Family drama",
    "youtube_video_id": "6-2DawBIfwM",
    "duration_seconds": 8311,
    "accepted_english_answers": [
      "Thalavattam"
    ],
    "accepted_malayalam_answers": [
      "താളവട്ടം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_017_vellanakalude_nadu",
    "title": "Vellanakalude Nadu",
    "original_title": "വെള്ളാനകളുടെ നാട്",
    "release_year": 1988,
    "actors": [
      "Mohanlal",
      "Shobana",
      "Sreenivasan"
    ],
    "director": "Priyadarshan",
    "genre": "Comedy",
    "youtube_video_id": "fMc1KYI-orY",
    "duration_seconds": 8182,
    "accepted_english_answers": [
      "Vellanakalude Nadu"
    ],
    "accepted_malayalam_answers": [
      "വെള്ളാനകളുടെ നാട്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_018_boeing_boeing",
    "title": "Boeing Boeing",
    "original_title": "ബോയിംഗ് ബോയിംഗ്",
    "release_year": 1985,
    "actors": [
      "Mohanlal",
      "Mukesh",
      "Jagathy Sreekumar"
    ],
    "director": "Priyadarshan",
    "genre": "Comedy",
    "youtube_video_id": "n9DUDLw_ogg",
    "duration_seconds": 8220,
    "accepted_english_answers": [
      "Boeing Boeing"
    ],
    "accepted_malayalam_answers": [
      "ബോയിംഗ് ബോയിംഗ്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_019_mazha_peyyunnu_maddalam_kott",
    "title": "Mazha Peyyunnu Maddalam Kottunnu",
    "original_title": "മഴ പെയ്യുന്നു മദ്ദളം കൊട്ടുന്നു",
    "release_year": 1986,
    "actors": [
      "Mohanlal",
      "Mukesh",
      "Sreenivasan"
    ],
    "director": "Priyadarshan",
    "genre": "Comedy",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Mazha Peyyunnu Maddalam Kottunnu"
    ],
    "accepted_malayalam_answers": [
      "മഴ പെയ്യുന്നു മദ്ദളം കൊട്ടുന്നു"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_020_sanmanassullavarkku_samadhan",
    "title": "Sanmanassullavarkku Samadhanam",
    "original_title": "സന്മനസ്സുള്ളവർക്ക് സമാധാനം",
    "release_year": 1986,
    "actors": [
      "Mohanlal",
      "Karthika",
      "Sreenivasan"
    ],
    "director": "Sathyan Anthikad",
    "genre": "Comedy",
    "youtube_video_id": "duWUX3J5tn4",
    "duration_seconds": 7970,
    "accepted_english_answers": [
      "Sanmanassullavarkku Samadhanam"
    ],
    "accepted_malayalam_answers": [
      "സന്മനസ്സുള്ളവർക്ക് സമാധാനം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_021_gandhinagar_2nd_street",
    "title": "Gandhinagar 2nd Street",
    "original_title": "ഗാന്ധിനഗർ സെക്കൻഡ് സ്ട്രീറ്റ്",
    "release_year": 1986,
    "actors": [
      "Mohanlal",
      "Karthika",
      "Sreenivasan"
    ],
    "director": "Sathyan Anthikad",
    "genre": "Comedy",
    "youtube_video_id": "jy9sl-tD99I",
    "duration_seconds": 7878,
    "accepted_english_answers": [
      "Gandhinagar 2nd Street"
    ],
    "accepted_malayalam_answers": [
      "ഗാന്ധിനഗർ സെക്കൻഡ് സ്ട്രീറ്റ്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_022_panchavadippalam",
    "title": "Panchavadippalam",
    "original_title": "പഞ്ചവടിപ്പാലം",
    "release_year": 1984,
    "actors": [
      "Bharath Gopi",
      "Nedumudi Venu",
      "Jagathy Sreekumar"
    ],
    "director": "K. G. George",
    "genre": "Political drama",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Panchavadippalam",
      "Panchavadi Palam"
    ],
    "accepted_malayalam_answers": [
      "പഞ്ചവടിപ്പാലം"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_023_yavanika",
    "title": "Yavanika",
    "original_title": "യവനിക",
    "release_year": 1982,
    "actors": [
      "Mammootty",
      "Bharath Gopi",
      "Nedumudi Venu"
    ],
    "director": "K. G. George",
    "genre": "Mystery",
    "youtube_video_id": "dhIHm7EvOZ4",
    "duration_seconds": 8828,
    "accepted_english_answers": [
      "Yavanika"
    ],
    "accepted_malayalam_answers": [
      "യവനിക"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_024_oru_cbi_diary_kurippu",
    "title": "Oru CBI Diary Kurippu",
    "original_title": "ഒരു സി.ബി.ഐ. ഡയറിക്കുറിപ്പ്",
    "release_year": 1988,
    "actors": [
      "Mammootty",
      "Suresh Gopi",
      "Jagathy Sreekumar"
    ],
    "director": "K. Madhu",
    "genre": "Crime",
    "youtube_video_id": "WmmDXVwqozQ",
    "duration_seconds": 7344,
    "accepted_english_answers": [
      "Oru CBI Diary Kurippu",
      "CBI Diary Kurippu"
    ],
    "accepted_malayalam_answers": [
      "ഒരു സി.ബി.ഐ. ഡയറിക്കുറിപ്പ്",
      "ഒരു സിബിഐ ഡയറിക്കുറിപ്പ്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_025_jagratha",
    "title": "Jagratha",
    "original_title": "ജാഗ്രത",
    "release_year": 1989,
    "actors": [
      "Mammootty",
      "Mukesh",
      "Jagathy Sreekumar"
    ],
    "director": "K. Madhu",
    "genre": "Crime",
    "youtube_video_id": "eUuoZhnl7Vc",
    "duration_seconds": 8061,
    "accepted_english_answers": [
      "Jagratha"
    ],
    "accepted_malayalam_answers": [
      "ജാഗ്രത"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_026_new_delhi",
    "title": "New Delhi",
    "original_title": "ന്യൂഡൽഹി",
    "release_year": 1987,
    "actors": [
      "Mammootty",
      "Sumalatha",
      "Suresh Gopi"
    ],
    "director": "Joshiy",
    "genre": "Political drama",
    "youtube_video_id": "bt4K9_wIspU",
    "duration_seconds": 8643,
    "accepted_english_answers": [
      "New Delhi"
    ],
    "accepted_malayalam_answers": [
      "ന്യൂഡൽഹി"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_027_oru_vadakkan_veeragatha",
    "title": "Oru Vadakkan Veeragatha",
    "original_title": "ഒരു വടക്കൻ വീരഗാഥ",
    "release_year": 1989,
    "actors": [
      "Mammootty",
      "Suresh Gopi",
      "Madhavi"
    ],
    "director": "Hariharan",
    "genre": "Historical",
    "youtube_video_id": "QjufSxVXILw",
    "duration_seconds": 10307,
    "accepted_english_answers": [
      "Oru Vadakkan Veeragatha",
      "Vadakkan Veeragatha"
    ],
    "accepted_malayalam_answers": [
      "ഒരു വടക്കൻ വീരഗാഥ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_028_mathilukal",
    "title": "Mathilukal",
    "original_title": "മതിലുകൾ",
    "release_year": 1990,
    "actors": [
      "Mammootty",
      "K. P. A. C. Lalitha"
    ],
    "director": "Adoor Gopalakrishnan",
    "genre": "Historical",
    "youtube_video_id": "wyBANWErt0g",
    "duration_seconds": 6949,
    "accepted_english_answers": [
      "Mathilukal"
    ],
    "accepted_malayalam_answers": [
      "മതിലുകൾ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_029_amaram",
    "title": "Amaram",
    "original_title": "അമരം",
    "release_year": 1991,
    "actors": [
      "Mammootty",
      "Maathu",
      "Ashokan"
    ],
    "director": "Bharathan",
    "genre": "Family drama",
    "youtube_video_id": "CJt7zWxBcMA",
    "duration_seconds": 8529,
    "accepted_english_answers": [
      "Amaram"
    ],
    "accepted_malayalam_answers": [
      "അമരം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_030_valsalyam",
    "title": "Valsalyam",
    "original_title": "വാത്സല്യം",
    "release_year": 1993,
    "actors": [
      "Mammootty",
      "Geetha",
      "Siddique"
    ],
    "director": "Cochin Haneefa",
    "genre": "Family drama",
    "youtube_video_id": "QGrt9lCLrr8",
    "duration_seconds": 9020,
    "accepted_english_answers": [
      "Valsalyam",
      "Vatsalyam"
    ],
    "accepted_malayalam_answers": [
      "വാത്സല്യം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_031_dhruvam",
    "title": "Dhruvam",
    "original_title": "ധ്രുവം",
    "release_year": 1993,
    "actors": [
      "Mammootty",
      "Suresh Gopi",
      "Vikram"
    ],
    "director": "Joshiy",
    "genre": "Action",
    "youtube_video_id": "ra6h_huWGhw",
    "duration_seconds": 7715,
    "accepted_english_answers": [
      "Dhruvam"
    ],
    "accepted_malayalam_answers": [
      "ധ്രുവം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_032_kauravar",
    "title": "Kauravar",
    "original_title": "കൗരവർ",
    "release_year": 1992,
    "actors": [
      "Mammootty",
      "Thilakan",
      "Vishnuvardhan"
    ],
    "director": "Joshiy",
    "genre": "Action",
    "youtube_video_id": "eKqJomsHJA4",
    "duration_seconds": 9000,
    "accepted_english_answers": [
      "Kauravar"
    ],
    "accepted_malayalam_answers": [
      "കൗരവർ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_033_kottayam_kunjachan",
    "title": "Kottayam Kunjachan",
    "original_title": "കോട്ടയം കുഞ്ഞച്ചൻ",
    "release_year": 1990,
    "actors": [
      "Mammootty",
      "Ranjini",
      "Innocent"
    ],
    "director": "T. S. Suresh Babu",
    "genre": "Action",
    "youtube_video_id": "izHqHKMSpMc",
    "duration_seconds": 6499,
    "accepted_english_answers": [
      "Kottayam Kunjachan"
    ],
    "accepted_malayalam_answers": [
      "കോട്ടയം കുഞ്ഞച്ചൻ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_034_sangham",
    "title": "Sangham",
    "original_title": "സംഘം",
    "release_year": 1988,
    "actors": [
      "Mammootty",
      "Parvathy",
      "Mukesh"
    ],
    "director": "Joshiy",
    "genre": "Action",
    "youtube_video_id": "fOIsOEZdxpw",
    "duration_seconds": 7799,
    "accepted_english_answers": [
      "Sangham"
    ],
    "accepted_malayalam_answers": [
      "സംഘം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_035_hitler",
    "title": "Hitler",
    "original_title": "ഹിറ്റ്ലർ",
    "release_year": 1996,
    "actors": [
      "Mammootty",
      "Shobana",
      "Mukesh",
      "Jagadish"
    ],
    "director": "Siddique",
    "genre": "Comedy",
    "youtube_video_id": "i2vGbqZ6zmM",
    "duration_seconds": 9701,
    "accepted_english_answers": [
      "Hitler"
    ],
    "accepted_malayalam_answers": [
      "ഹിറ്റ്ലർ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_036_commissioner",
    "title": "Commissioner",
    "original_title": "കമ്മീഷണർ",
    "release_year": 1994,
    "actors": [
      "Suresh Gopi",
      "Ratheesh",
      "Shobana"
    ],
    "director": "Shaji Kailas",
    "genre": "Action",
    "youtube_video_id": "LLAPYs7YlQI",
    "duration_seconds": 10490,
    "accepted_english_answers": [
      "Commissioner"
    ],
    "accepted_malayalam_answers": [
      "കമ്മീഷണർ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "none",
    "is_active": true
  },
  {
    "id": "mov_exp_037_ekalavyan",
    "title": "Ekalavyan",
    "original_title": "ഏകലവ്യൻ",
    "release_year": 1993,
    "actors": [
      "Suresh Gopi",
      "Siddique",
      "Geetha"
    ],
    "director": "Shaji Kailas",
    "genre": "Crime",
    "youtube_video_id": "nUQre7zjGKE",
    "duration_seconds": 9511,
    "accepted_english_answers": [
      "Ekalavyan"
    ],
    "accepted_malayalam_answers": [
      "ഏകലവ്യൻ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_038_lelam",
    "title": "Lelam",
    "original_title": "ലേലം",
    "release_year": 1997,
    "actors": [
      "Suresh Gopi",
      "M. G. Soman",
      "Nandini"
    ],
    "director": "Joshiy",
    "genre": "Action",
    "youtube_video_id": "WBzhUsblFNA",
    "duration_seconds": 10612,
    "accepted_english_answers": [
      "Lelam"
    ],
    "accepted_malayalam_answers": [
      "ലേലം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_039_pathram",
    "title": "Pathram",
    "original_title": "പത്രം",
    "release_year": 1999,
    "actors": [
      "Suresh Gopi",
      "Manju Warrier",
      "Murali"
    ],
    "director": "Joshiy",
    "genre": "Political drama",
    "youtube_video_id": "bF6jKDF8_6w",
    "duration_seconds": 10360,
    "accepted_english_answers": [
      "Pathram"
    ],
    "accepted_malayalam_answers": [
      "പത്രം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_040_vazhunnor",
    "title": "Vazhunnor",
    "original_title": "വാഴുന്നോർ",
    "release_year": 1999,
    "actors": [
      "Suresh Gopi",
      "Sangita",
      "Jagathy Sreekumar"
    ],
    "director": "Joshiy",
    "genre": "Action",
    "youtube_video_id": "KmRVJ8ZFew0",
    "duration_seconds": 9309,
    "accepted_english_answers": [
      "Vazhunnor"
    ],
    "accepted_malayalam_answers": [
      "വാഴുന്നോർ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "none",
    "is_active": true
  },
  {
    "id": "mov_exp_041_mafia",
    "title": "Mafia",
    "original_title": "മാഫിയ",
    "release_year": 1993,
    "actors": [
      "Suresh Gopi",
      "Vikram",
      "M. G. Soman"
    ],
    "director": "Shaji Kailas",
    "genre": "Action",
    "youtube_video_id": "-76tl6g2bLY",
    "duration_seconds": 10019,
    "accepted_english_answers": [
      "Mafia"
    ],
    "accepted_malayalam_answers": [
      "മാഫിയ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_042_kaliyattam",
    "title": "Kaliyattam",
    "original_title": "കളിയാട്ടം",
    "release_year": 1997,
    "actors": [
      "Suresh Gopi",
      "Manju Warrier",
      "Lal"
    ],
    "director": "Jayaraj",
    "genre": "Family drama",
    "youtube_video_id": "-MVJda0TyLo",
    "duration_seconds": 8244,
    "accepted_english_answers": [
      "Kaliyattam"
    ],
    "accepted_malayalam_answers": [
      "കളിയാട്ടം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_043_desadanam",
    "title": "Desadanam",
    "original_title": "ദേശാടനം",
    "release_year": 1996,
    "actors": [
      "Vijayaraghavan",
      "Master Kumar"
    ],
    "director": "Jayaraj",
    "genre": "Family drama",
    "youtube_video_id": "HsQZZmzSW_w",
    "duration_seconds": 7599,
    "accepted_english_answers": [
      "Desadanam"
    ],
    "accepted_malayalam_answers": [
      "ദേശാടനം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_044_bharatham",
    "title": "Bharatham",
    "original_title": "ഭരതം",
    "release_year": 1991,
    "actors": [
      "Mohanlal",
      "Nedumudi Venu",
      "Urvashi"
    ],
    "director": "Sibi Malayil",
    "genre": "Musical",
    "youtube_video_id": "UisSHGY1emA",
    "duration_seconds": 7769,
    "accepted_english_answers": [
      "Bharatham"
    ],
    "accepted_malayalam_answers": [
      "ഭരതം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_045_his_highness_abdullah",
    "title": "His Highness Abdullah",
    "original_title": "ഹിസ് ഹൈനസ് അബ്ദുള്ള",
    "release_year": 1990,
    "actors": [
      "Mohanlal",
      "Gautami",
      "Nedumudi Venu"
    ],
    "director": "Sibi Malayil",
    "genre": "Musical",
    "youtube_video_id": "-mT5kl7ieJM",
    "duration_seconds": 8933,
    "accepted_english_answers": [
      "His Highness Abdullah"
    ],
    "accepted_malayalam_answers": [
      "ഹിസ് ഹൈനസ് അബ്ദുള്ള"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_046_kamaladalam",
    "title": "Kamaladalam",
    "original_title": "കമലദളം",
    "release_year": 1992,
    "actors": [
      "Mohanlal",
      "Parvathy",
      "Monisha"
    ],
    "director": "Sibi Malayil",
    "genre": "Musical",
    "youtube_video_id": "IS2ISsAamyc",
    "duration_seconds": 8606,
    "accepted_english_answers": [
      "Kamaladalam"
    ],
    "accepted_malayalam_answers": [
      "കമലദളം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_047_sadayam",
    "title": "Sadayam",
    "original_title": "സദയം",
    "release_year": 1992,
    "actors": [
      "Mohanlal",
      "Thilakan",
      "Maathu"
    ],
    "director": "Sibi Malayil",
    "genre": "Crime",
    "youtube_video_id": "O0J5CrpUdmM",
    "duration_seconds": 7237,
    "accepted_english_answers": [
      "Sadayam"
    ],
    "accepted_malayalam_answers": [
      "സദയം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_048_yodha",
    "title": "Yodha",
    "original_title": "യോദ്ധ",
    "release_year": 1992,
    "actors": [
      "Mohanlal",
      "Jagathy Sreekumar",
      "Madhoo"
    ],
    "director": "Sangeeth Sivan",
    "genre": "Comedy",
    "youtube_video_id": "VXV7lcKw3KQ",
    "duration_seconds": 8547,
    "accepted_english_answers": [
      "Yodha"
    ],
    "accepted_malayalam_answers": [
      "യോദ്ധ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_049_thenmavin_kombath",
    "title": "Thenmavin Kombath",
    "original_title": "തേന്മാവിൻ കൊമ്പത്ത്",
    "release_year": 1994,
    "actors": [
      "Mohanlal",
      "Shobana",
      "Nedumudi Venu"
    ],
    "director": "Priyadarshan",
    "genre": "Romance",
    "youtube_video_id": "bZ22VbHnUt8",
    "duration_seconds": 9460,
    "accepted_english_answers": [
      "Thenmavin Kombath",
      "Thenmavin Kombathu"
    ],
    "accepted_malayalam_answers": [
      "തേന്മാവിൻ കൊമ്പത്ത്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_050_minnaram",
    "title": "Minnaram",
    "original_title": "മിന്നാരം",
    "release_year": 1994,
    "actors": [
      "Mohanlal",
      "Shobana",
      "Thilakan"
    ],
    "director": "Priyadarshan",
    "genre": "Romance",
    "youtube_video_id": "n1a-MLO7hRQ",
    "duration_seconds": 8647,
    "accepted_english_answers": [
      "Minnaram"
    ],
    "accepted_malayalam_answers": [
      "മിന്നാരം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_051_kaalapani",
    "title": "Kaalapani",
    "original_title": "കാലാപാനി",
    "release_year": 1996,
    "actors": [
      "Mohanlal",
      "Prabhu",
      "Tabu"
    ],
    "director": "Priyadarshan",
    "genre": "Historical",
    "youtube_video_id": "nOR6us8C978",
    "duration_seconds": 10573,
    "accepted_english_answers": [
      "Kaalapani",
      "Kalapani"
    ],
    "accepted_malayalam_answers": [
      "കാലാപാനി"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_052_chandralekha",
    "title": "Chandralekha",
    "original_title": "ചന്ദ്രലേഖ",
    "release_year": 1997,
    "actors": [
      "Mohanlal",
      "Sukanya",
      "Pooja Batra"
    ],
    "director": "Priyadarshan",
    "genre": "Comedy",
    "youtube_video_id": "KBBta864Ong",
    "duration_seconds": 10251,
    "accepted_english_answers": [
      "Chandralekha"
    ],
    "accepted_malayalam_answers": [
      "ചന്ദ്രലേഖ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_053_aaram_thampuran",
    "title": "Aaram Thampuran",
    "original_title": "ആറാം തമ്പുരാൻ",
    "release_year": 1997,
    "actors": [
      "Mohanlal",
      "Manju Warrier",
      "Narendra Prasad"
    ],
    "director": "Shaji Kailas",
    "genre": "Action",
    "youtube_video_id": "aaStuzUp2kQ",
    "duration_seconds": 10036,
    "accepted_english_answers": [
      "Aaram Thampuran",
      "Aaraam Thampuran"
    ],
    "accepted_malayalam_answers": [
      "ആറാം തമ്പുരാൻ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_054_ustaad",
    "title": "Ustaad",
    "original_title": "ഉസ്താദ്",
    "release_year": 1999,
    "actors": [
      "Mohanlal",
      "Divya Unni",
      "Indraja"
    ],
    "director": "Sibi Malayil",
    "genre": "Action",
    "youtube_video_id": "FIGtQBvEjSM",
    "duration_seconds": 8805,
    "accepted_english_answers": [
      "Ustaad",
      "Ustad"
    ],
    "accepted_malayalam_answers": [
      "ഉസ്താദ്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_055_vanaprastham",
    "title": "Vanaprastham",
    "original_title": "വാനപ്രസ്ഥം",
    "release_year": 1999,
    "actors": [
      "Mohanlal",
      "Suhasini"
    ],
    "director": "Shaji N. Karun",
    "genre": "Family drama",
    "youtube_video_id": "WiRfhb_ixao",
    "duration_seconds": 6758,
    "accepted_english_answers": [
      "Vanaprastham"
    ],
    "accepted_malayalam_answers": [
      "വാനപ്രസ്ഥം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_056_thoovanathumbikal",
    "title": "Thoovanathumbikal",
    "original_title": "തൂവാനത്തുമ്പികൾ",
    "release_year": 1987,
    "actors": [
      "Mohanlal",
      "Sumalatha",
      "Parvathy"
    ],
    "director": "P. Padmarajan",
    "genre": "Romance",
    "youtube_video_id": "QvqfcqCFZcg",
    "duration_seconds": 9196,
    "accepted_english_answers": [
      "Thoovanathumbikal"
    ],
    "accepted_malayalam_answers": [
      "തൂവാനത്തുമ്പികൾ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_057_moonnam_pakkam",
    "title": "Moonnam Pakkam",
    "original_title": "മൂന്നാം പക്കം",
    "release_year": 1988,
    "actors": [
      "Thilakan",
      "Jayaram",
      "Rahman"
    ],
    "director": "P. Padmarajan",
    "genre": "Family drama",
    "youtube_video_id": "VsV3mgoOfD8",
    "duration_seconds": 7213,
    "accepted_english_answers": [
      "Moonnam Pakkam",
      "Moonnampakkam"
    ],
    "accepted_malayalam_answers": [
      "മൂന്നാം പക്കം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_058_njan_gandharvan",
    "title": "Njan Gandharvan",
    "original_title": "ഞാൻ ഗന്ധർവ്വൻ",
    "release_year": 1991,
    "actors": [
      "Nitish Bharadwaj",
      "Suparna Anand"
    ],
    "director": "P. Padmarajan",
    "genre": "Romance",
    "youtube_video_id": "-H0PEGYyrvk",
    "duration_seconds": 8570,
    "accepted_english_answers": [
      "Njan Gandharvan"
    ],
    "accepted_malayalam_answers": [
      "ഞാൻ ഗന്ധർവ്വൻ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "none",
    "is_active": true
  },
  {
    "id": "mov_exp_059_aparan",
    "title": "Aparan",
    "original_title": "അപരൻ",
    "release_year": 1988,
    "actors": [
      "Jayaram",
      "Shobana",
      "Madhu"
    ],
    "director": "P. Padmarajan",
    "genre": "Psychological thriller",
    "youtube_video_id": "NG14in1nlL8",
    "duration_seconds": 6597,
    "accepted_english_answers": [
      "Aparan"
    ],
    "accepted_malayalam_answers": [
      "അപരൻ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_060_peruvannapurathe_visheshanga",
    "title": "Peruvannapurathe Visheshangal",
    "original_title": "പെരുവണ്ണാപുരത്തെ വിശേഷങ്ങൾ",
    "release_year": 1989,
    "actors": [
      "Jayaram",
      "Parvathy",
      "Mohanlal"
    ],
    "director": "Kamal",
    "genre": "Comedy",
    "youtube_video_id": "bpFYOUkOybs",
    "duration_seconds": 7180,
    "accepted_english_answers": [
      "Peruvannapurathe Visheshangal"
    ],
    "accepted_malayalam_answers": [
      "പെരുവണ്ണാപുരത്തെ വിശേഷങ്ങൾ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_061_pradeshika_varthakal",
    "title": "Pradeshika Varthakal",
    "original_title": "പ്രാദേശിക വാർത്തകൾ",
    "release_year": 1989,
    "actors": [
      "Jayaram",
      "Parvathy",
      "Innocent"
    ],
    "director": "Kamal",
    "genre": "Comedy",
    "youtube_video_id": "uNz4A-b147Y",
    "duration_seconds": 6613,
    "accepted_english_answers": [
      "Pradeshika Varthakal"
    ],
    "accepted_malayalam_answers": [
      "പ്രാദേശിക വാർത്തകൾ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "none",
    "is_active": true
  },
  {
    "id": "mov_exp_062_meleparambil_anveedu",
    "title": "Meleparambil Anveedu",
    "original_title": "മേലേപ്പറമ്പിൽ ആൺവീട്",
    "release_year": 1993,
    "actors": [
      "Jayaram",
      "Shobana",
      "Jagathy Sreekumar"
    ],
    "director": "Rajasenan",
    "genre": "Comedy",
    "youtube_video_id": "GPMnBx9ZkYI",
    "duration_seconds": 8722,
    "accepted_english_answers": [
      "Meleparambil Anveedu"
    ],
    "accepted_malayalam_answers": [
      "മേലേപ്പറമ്പിൽ ആൺവീട്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_063_ayalathe_adheham",
    "title": "Ayalathe Adheham",
    "original_title": "അയലത്തെ അദ്ദേഹം",
    "release_year": 1992,
    "actors": [
      "Jayaram",
      "Gautami",
      "Siddique"
    ],
    "director": "Rajasenan",
    "genre": "Comedy",
    "youtube_video_id": "59rK5-q2hho",
    "duration_seconds": 8503,
    "accepted_english_answers": [
      "Ayalathe Adheham"
    ],
    "accepted_malayalam_answers": [
      "അയലത്തെ അദ്ദേഹം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_064_cid_unnikrishnan_b_a_b_ed",
    "title": "CID Unnikrishnan B.A., B.Ed.",
    "original_title": "സി.ഐ.ഡി. ഉണ്ണികൃഷ്ണൻ ബി.എ., ബി.എഡ്.",
    "release_year": 1994,
    "actors": [
      "Jayaram",
      "Jagathy Sreekumar",
      "Maniyanpilla Raju"
    ],
    "director": "Rajasenan",
    "genre": "Comedy",
    "youtube_video_id": "r40rOryNBDo",
    "duration_seconds": 8983,
    "accepted_english_answers": [
      "CID Unnikrishnan B.A., B.Ed.",
      "CID Unnikrishnan"
    ],
    "accepted_malayalam_answers": [
      "സി.ഐ.ഡി. ഉണ്ണികൃഷ്ണൻ ബി.എ., ബി.എഡ്."
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_065_vadakkunokkiyantram",
    "title": "Vadakkunokkiyantram",
    "original_title": "വടക്കുനോക്കിയന്ത്രം",
    "release_year": 1989,
    "actors": [
      "Sreenivasan",
      "Parvathy"
    ],
    "director": "Sreenivasan",
    "genre": "Comedy",
    "youtube_video_id": "S09q2rEBK8E",
    "duration_seconds": 7267,
    "accepted_english_answers": [
      "Vadakkunokkiyantram",
      "Vadakkunokki Yanthram"
    ],
    "accepted_malayalam_answers": [
      "വടക്കുനോക്കിയന്ത്രം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_066_chinthavishtayaya_shyamala",
    "title": "Chinthavishtayaya Shyamala",
    "original_title": "ചിന്താവിഷ്ടയായ ശ്യാമള",
    "release_year": 1998,
    "actors": [
      "Sreenivasan",
      "Sangita",
      "Thilakan"
    ],
    "director": "Sreenivasan",
    "genre": "Family drama",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Chinthavishtayaya Shyamala"
    ],
    "accepted_malayalam_answers": [
      "ചിന്താവിഷ്ടയായ ശ്യാമള"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_067_thalayanamanthram",
    "title": "Thalayanamanthram",
    "original_title": "തലയണമന്ത്രം",
    "release_year": 1990,
    "actors": [
      "Sreenivasan",
      "Urvashi",
      "Jayaram"
    ],
    "director": "Sathyan Anthikad",
    "genre": "Comedy",
    "youtube_video_id": "0prFHKntV34",
    "duration_seconds": 7416,
    "accepted_english_answers": [
      "Thalayanamanthram"
    ],
    "accepted_malayalam_answers": [
      "തലയണമന്ത്രം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_068_mazhavilkavadi",
    "title": "Mazhavilkavadi",
    "original_title": "മഴവിൽക്കാവടി",
    "release_year": 1989,
    "actors": [
      "Jayaram",
      "Sithara",
      "Urvashi"
    ],
    "director": "Sathyan Anthikad",
    "genre": "Comedy",
    "youtube_video_id": "TvTCsJhsIHU",
    "duration_seconds": 7599,
    "accepted_english_answers": [
      "Mazhavilkavadi"
    ],
    "accepted_malayalam_answers": [
      "മഴവിൽക്കാവടി"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_069_midhunam",
    "title": "Midhunam",
    "original_title": "മിഥുനം",
    "release_year": 1993,
    "actors": [
      "Mohanlal",
      "Urvashi",
      "Sreenivasan"
    ],
    "director": "Priyadarshan",
    "genre": "Comedy",
    "youtube_video_id": "1RN31oRUlLs",
    "duration_seconds": 8787,
    "accepted_english_answers": [
      "Midhunam"
    ],
    "accepted_malayalam_answers": [
      "മിഥുനം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_070_punjabi_house",
    "title": "Punjabi House",
    "original_title": "പഞ്ചാബി ഹൗസ്",
    "release_year": 1998,
    "actors": [
      "Dileep",
      "Mohini",
      "Harisree Ashokan",
      "Cochin Haneefa"
    ],
    "director": "Rafi Mecartin",
    "genre": "Comedy",
    "youtube_video_id": "PSXECrBJyhw",
    "duration_seconds": 8521,
    "accepted_english_answers": [
      "Punjabi House"
    ],
    "accepted_malayalam_answers": [
      "പഞ്ചാബി ഹൗസ്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_071_ee_parakkum_thalika",
    "title": "Ee Parakkum Thalika",
    "original_title": "ഈ പറക്കും തളിക",
    "release_year": 2001,
    "actors": [
      "Dileep",
      "Nithya Das",
      "Harisree Ashokan"
    ],
    "director": "Thaha",
    "genre": "Comedy",
    "youtube_video_id": "k7adknGDOCo",
    "duration_seconds": 8484,
    "accepted_english_answers": [
      "Ee Parakkum Thalika",
      "Parakkum Thalika"
    ],
    "accepted_malayalam_answers": [
      "ഈ പറക്കും തളിക"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_072_kunjikoonan",
    "title": "Kunjikoonan",
    "original_title": "കുഞ്ഞിക്കൂനൻ",
    "release_year": 2002,
    "actors": [
      "Dileep",
      "Navya Nair",
      "Manya"
    ],
    "director": "Sasi Shanker",
    "genre": "Comedy",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Kunjikoonan"
    ],
    "accepted_malayalam_answers": [
      "കുഞ്ഞിക്കൂനൻ"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_073_kalyanaraman",
    "title": "Kalyanaraman",
    "original_title": "കല്യാണരാമൻ",
    "release_year": 2002,
    "actors": [
      "Dileep",
      "Navya Nair",
      "Kunchacko Boban",
      "Lal"
    ],
    "director": "Shafi",
    "genre": "Comedy",
    "youtube_video_id": "fV5iyRf_RFo",
    "duration_seconds": 7909,
    "accepted_english_answers": [
      "Kalyanaraman"
    ],
    "accepted_malayalam_answers": [
      "കല്യാണരാമൻ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_074_meesa_madhavan",
    "title": "Meesa Madhavan",
    "original_title": "മീശ മാധവൻ",
    "release_year": 2002,
    "actors": [
      "Dileep",
      "Kavya Madhavan",
      "Jagathy Sreekumar"
    ],
    "director": "Lal Jose",
    "genre": "Comedy",
    "youtube_video_id": "hZSvxWt5ksA",
    "duration_seconds": 9053,
    "accepted_english_answers": [
      "Meesa Madhavan"
    ],
    "accepted_malayalam_answers": [
      "മീശ മാധവൻ"
    ],
    "verification_status": "unavailable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": false
  },
  {
    "id": "mov_exp_075_cid_moosa",
    "title": "CID Moosa",
    "original_title": "സി.ഐ.ഡി. മൂസ",
    "release_year": 2003,
    "actors": [
      "Dileep",
      "Bhavana",
      "Jagathy Sreekumar",
      "Harisree Ashokan"
    ],
    "director": "Johny Antony",
    "genre": "Comedy",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "CID Moosa",
      "C.I.D. Moosa"
    ],
    "accepted_malayalam_answers": [
      "സി.ഐ.ഡി. മൂസ",
      "സിഐഡി മൂസ"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_076_pulival_kalyanam",
    "title": "Pulival Kalyanam",
    "original_title": "പുലിവാൽ കല്യാണം",
    "release_year": 2003,
    "actors": [
      "Jayasurya",
      "Kavya Madhavan",
      "Salim Kumar"
    ],
    "director": "Shafi",
    "genre": "Comedy",
    "youtube_video_id": "X5pVinn_y-k",
    "duration_seconds": 8676,
    "accepted_english_answers": [
      "Pulival Kalyanam"
    ],
    "accepted_malayalam_answers": [
      "പുലിവാൽ കല്യാണം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_077_manassinakkare",
    "title": "Manassinakkare",
    "original_title": "മനസ്സിനക്കരെ",
    "release_year": 2003,
    "actors": [
      "Jayaram",
      "Sheela",
      "Nayanthara"
    ],
    "director": "Sathyan Anthikad",
    "genre": "Family drama",
    "youtube_video_id": "o0489wJfkrs",
    "duration_seconds": 9147,
    "accepted_english_answers": [
      "Manassinakkare"
    ],
    "accepted_malayalam_answers": [
      "മനസ്സിനക്കരെ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_078_nandanam",
    "title": "Nandanam",
    "original_title": "നന്ദനം",
    "release_year": 2002,
    "actors": [
      "Prithviraj Sukumaran",
      "Navya Nair"
    ],
    "director": "Ranjith",
    "genre": "Romance",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Nandanam"
    ],
    "accepted_malayalam_answers": [
      "നന്ദനം"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_079_swapnakoodu",
    "title": "Swapnakoodu",
    "original_title": "സ്വപ്നക്കൂട്",
    "release_year": 2003,
    "actors": [
      "Prithviraj Sukumaran",
      "Kunchacko Boban",
      "Jayasurya",
      "Meera Jasmine"
    ],
    "director": "Kamal",
    "genre": "Romance",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Swapnakoodu"
    ],
    "accepted_malayalam_answers": [
      "സ്വപ്നക്കൂട്"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_080_aniyathipravu",
    "title": "Aniyathipravu",
    "original_title": "അനിയത്തിപ്രാവ്",
    "release_year": 1997,
    "actors": [
      "Kunchacko Boban",
      "Shalini"
    ],
    "director": "Fazil",
    "genre": "Romance",
    "youtube_video_id": "2xcYw2s9Vsk",
    "duration_seconds": 7647,
    "accepted_english_answers": [
      "Aniyathipravu",
      "Aniyathipraavu"
    ],
    "accepted_malayalam_answers": [
      "അനിയത്തിപ്രാവ്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_081_niram",
    "title": "Niram",
    "original_title": "നിറം",
    "release_year": 1999,
    "actors": [
      "Kunchacko Boban",
      "Shalini"
    ],
    "director": "Kamal",
    "genre": "Romance",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Niram"
    ],
    "accepted_malayalam_answers": [
      "നിറം"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_082_summer_in_bethlehem",
    "title": "Summer in Bethlehem",
    "original_title": "സമ്മർ ഇൻ ബത്‌ലഹേം",
    "release_year": 1998,
    "actors": [
      "Suresh Gopi",
      "Jayaram",
      "Manju Warrier"
    ],
    "director": "Sibi Malayil",
    "genre": "Romance",
    "youtube_video_id": "GtgJJotwcRQ",
    "duration_seconds": 9287,
    "accepted_english_answers": [
      "Summer in Bethlehem"
    ],
    "accepted_malayalam_answers": [
      "സമ്മർ ഇൻ ബത്‌ലഹേം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_083_kannezhuthi_pottum_thottu",
    "title": "Kannezhuthi Pottum Thottu",
    "original_title": "കണ്ണെഴുതി പൊട്ടും തൊട്ട്",
    "release_year": 1999,
    "actors": [
      "Manju Warrier",
      "Biju Menon",
      "Thilakan"
    ],
    "director": "T. K. Rajeev Kumar",
    "genre": "Thriller",
    "youtube_video_id": "NT6rojXfTJI",
    "duration_seconds": 7781,
    "accepted_english_answers": [
      "Kannezhuthi Pottum Thottu"
    ],
    "accepted_malayalam_answers": [
      "കണ്ണെഴുതി പൊട്ടും തൊട്ട്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_084_vazhikkazhcha",
    "title": "Vazhikkazhcha",
    "original_title": "അഴകിയ രാവണൻ",
    "release_year": 1996,
    "actors": [
      "Mammootty",
      "Bhanupriya"
    ],
    "director": "Kamal",
    "genre": "Romance",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Vazhikkazhcha",
      "Azhakiya Ravanan"
    ],
    "accepted_malayalam_answers": [
      "അഴകിയ രാവണൻ"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_085_kabooliwala",
    "title": "Kabooliwala",
    "original_title": "കാബൂളിവാല",
    "release_year": 1994,
    "actors": [
      "Vineeth",
      "Charmila",
      "Jagathy Sreekumar"
    ],
    "director": "Siddique-Lal",
    "genre": "Comedy",
    "youtube_video_id": "LtAKWx36OkQ",
    "duration_seconds": 8955,
    "accepted_english_answers": [
      "Kabooliwala"
    ],
    "accepted_malayalam_answers": [
      "കാബൂളിവാല"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_086_mannar_mathai_speaking",
    "title": "Mannar Mathai Speaking",
    "original_title": "മാന്നാർ മത്തായി സ്പീക്കിംഗ്",
    "release_year": 1995,
    "actors": [
      "Mukesh",
      "Sai Kumar",
      "Innocent",
      "Vijayaraghavan"
    ],
    "director": "Manni",
    "genre": "Comedy",
    "youtube_video_id": "SP3qSwEpZdo",
    "duration_seconds": 7716,
    "accepted_english_answers": [
      "Mannar Mathai Speaking"
    ],
    "accepted_malayalam_answers": [
      "മാന്നാർ മത്തായി സ്പീക്കിംഗ്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_087_vellimoonga",
    "title": "Vellimoonga",
    "original_title": "വെള്ളിമൂങ്ങ",
    "release_year": 2014,
    "actors": [
      "Biju Menon",
      "Nikki Galrani",
      "Aju Varghese"
    ],
    "director": "Jibu Jacob",
    "genre": "Political drama",
    "youtube_video_id": "f6y-28rQYls",
    "duration_seconds": 7723,
    "accepted_english_answers": [
      "Vellimoonga"
    ],
    "accepted_malayalam_answers": [
      "വെള്ളിമൂങ്ങ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_088_aakasha_ganga",
    "title": "Aakasha Ganga",
    "original_title": "ആകാശഗംഗ",
    "release_year": 1999,
    "actors": [
      "Divya Unni",
      "Mayoori",
      "Mukesh",
      "Jagadish"
    ],
    "director": "Vinayan",
    "genre": "Horror",
    "youtube_video_id": "h-elwYVvT8o",
    "duration_seconds": 8862,
    "accepted_english_answers": [
      "Aakasha Ganga",
      "Akasha Ganga"
    ],
    "accepted_malayalam_answers": [
      "ആകാശഗംഗ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_089_vellinakshatram",
    "title": "Vellinakshatram",
    "original_title": "വെള്ളിനക്ഷത്രം",
    "release_year": 2004,
    "actors": [
      "Prithviraj Sukumaran",
      "Meenakshi",
      "Jagathy Sreekumar"
    ],
    "director": "Vinayan",
    "genre": "Horror",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Vellinakshatram"
    ],
    "accepted_malayalam_answers": [
      "വെള്ളിനക്ഷത്രം"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_090_lisa",
    "title": "Lisa",
    "original_title": "ലിസ",
    "release_year": 1978,
    "actors": [
      "Prem Nazir",
      "Jayan",
      "Seema"
    ],
    "director": "Baby",
    "genre": "Horror",
    "youtube_video_id": "W7WHPChg8dY",
    "duration_seconds": 8153,
    "accepted_english_answers": [
      "Lisa"
    ],
    "accepted_malayalam_answers": [
      "ലിസ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "none",
    "is_active": true
  },
  {
    "id": "mov_exp_091_bhargavi_nilayam",
    "title": "Bhargavi Nilayam",
    "original_title": "ഭാർഗവീനിലയം",
    "release_year": 1964,
    "actors": [
      "Prem Nazir",
      "Madhu",
      "Vijaya Nirmala"
    ],
    "director": "A. Vincent",
    "genre": "Horror",
    "youtube_video_id": "AeVofQje7u0",
    "duration_seconds": 9971,
    "accepted_english_answers": [
      "Bhargavi Nilayam"
    ],
    "accepted_malayalam_answers": [
      "ഭാർഗവീനിലയം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_092_chemmeen",
    "title": "Chemmeen",
    "original_title": "ചെമ്മീൻ",
    "release_year": 1965,
    "actors": [
      "Madhu",
      "Sheela",
      "Sathyan"
    ],
    "director": "Ramu Kariat",
    "genre": "Romance",
    "youtube_video_id": "bGJrCK0y7Bw",
    "duration_seconds": 7942,
    "accepted_english_answers": [
      "Chemmeen"
    ],
    "accepted_malayalam_answers": [
      "ചെമ്മീൻ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "none",
    "is_active": true
  },
  {
    "id": "mov_exp_093_narasimham",
    "title": "Narasimham",
    "original_title": "നരസിംഹം",
    "release_year": 2000,
    "actors": [
      "Mohanlal",
      "Thilakan",
      "Jagathy Sreekumar"
    ],
    "director": "Shaji Kailas",
    "genre": "Action",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Narasimham"
    ],
    "accepted_malayalam_answers": [
      "നരസിംഹം"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_094_ravanaprabhu",
    "title": "Ravanaprabhu",
    "original_title": "രാവണപ്രഭു",
    "release_year": 2001,
    "actors": [
      "Mohanlal",
      "Vasundhara Das",
      "Napoleon"
    ],
    "director": "Ranjith",
    "genre": "Action",
    "youtube_video_id": "Bdq8_o0Wk2c",
    "duration_seconds": 10144,
    "accepted_english_answers": [
      "Ravanaprabhu"
    ],
    "accepted_malayalam_answers": [
      "രാവണപ്രഭു"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_095_naran",
    "title": "Naran",
    "original_title": "നരൻ",
    "release_year": 2005,
    "actors": [
      "Mohanlal",
      "Siddique",
      "Innocent"
    ],
    "director": "Joshiy",
    "genre": "Action",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Naran"
    ],
    "accepted_malayalam_answers": [
      "നരൻ"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_096_chotta_mumbai",
    "title": "Chotta Mumbai",
    "original_title": "ഛോട്ടാ മുംബൈ",
    "release_year": 2007,
    "actors": [
      "Mohanlal",
      "Bhavana",
      "Siddique",
      "Jagathy Sreekumar"
    ],
    "director": "Anwar Rasheed",
    "genre": "Action",
    "youtube_video_id": "gehMHZ-hPuQ",
    "duration_seconds": 8168,
    "accepted_english_answers": [
      "Chotta Mumbai",
      "Chhota Mumbai"
    ],
    "accepted_malayalam_answers": [
      "ഛോട്ടാ മുംബൈ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_097_hallo",
    "title": "Hallo",
    "original_title": "ഹലോ",
    "release_year": 2007,
    "actors": [
      "Mohanlal",
      "Parvati Melton",
      "Jagathy Sreekumar"
    ],
    "director": "Rafi Mecartin",
    "genre": "Comedy",
    "youtube_video_id": "tyJ2O3Y6qk0",
    "duration_seconds": 8702,
    "accepted_english_answers": [
      "Hallo",
      "Hello"
    ],
    "accepted_malayalam_answers": [
      "ഹലോ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_098_hallomayavi",
    "title": "Hallomayavi",
    "original_title": "മായാവി",
    "release_year": 2007,
    "actors": [
      "Mammootty",
      "Gopika",
      "Salim Kumar"
    ],
    "director": "Shafi",
    "genre": "Comedy",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Hallomayavi",
      "Mayavi"
    ],
    "accepted_malayalam_answers": [
      "മായാവി"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_099_rajamanikyam",
    "title": "Rajamanikyam",
    "original_title": "രാജമാണിക്യം",
    "release_year": 2005,
    "actors": [
      "Mammootty",
      "Rahman",
      "Manoj K. Jayan",
      "Salim Kumar"
    ],
    "director": "Anwar Rasheed",
    "genre": "Action",
    "youtube_video_id": "vl-IUkNeDoI",
    "duration_seconds": 7585,
    "accepted_english_answers": [
      "Rajamanikyam"
    ],
    "accepted_malayalam_answers": [
      "രാജമാണിക്യം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_100_thommanum_makkalum",
    "title": "Thommanum Makkalum",
    "original_title": "തൊമ്മനും മക്കളും",
    "release_year": 2005,
    "actors": [
      "Mammootty",
      "Lal",
      "Rajan P. Dev"
    ],
    "director": "Shafi",
    "genre": "Comedy",
    "youtube_video_id": "kzgbziuKUYg",
    "duration_seconds": 6585,
    "accepted_english_answers": [
      "Thommanum Makkalum"
    ],
    "accepted_malayalam_answers": [
      "തൊമ്മനും മക്കളും"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_101_chronic_bachelor",
    "title": "Chronic Bachelor",
    "original_title": "ക്രോണിക് ബാച്ചിലർ",
    "release_year": 2003,
    "actors": [
      "Mammootty",
      "Rambha",
      "Mukesh",
      "Innocent"
    ],
    "director": "Siddique",
    "genre": "Comedy",
    "youtube_video_id": "UPz_AAKYkWs",
    "duration_seconds": 9309,
    "accepted_english_answers": [
      "Chronic Bachelor"
    ],
    "accepted_malayalam_answers": [
      "ക്രോണിക് ബാച്ചിലർ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_102_big_b",
    "title": "Big B",
    "original_title": "ബിഗ് ബി",
    "release_year": 2007,
    "actors": [
      "Mammootty",
      "Manoj K. Jayan",
      "Bala"
    ],
    "director": "Amal Neerad",
    "genre": "Action",
    "youtube_video_id": "vD0GHOyZers",
    "duration_seconds": 7820,
    "accepted_english_answers": [
      "Big B"
    ],
    "accepted_malayalam_answers": [
      "ബിഗ് ബി"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_103_pazhassi_raja",
    "title": "Pazhassi Raja",
    "original_title": "കേരള വർമ്മ പഴശ്ശിരാജ",
    "release_year": 2009,
    "actors": [
      "Mammootty",
      "Sarathkumar",
      "Manoj K. Jayan"
    ],
    "director": "Hariharan",
    "genre": "Historical",
    "youtube_video_id": "YzXKzYn3Sqc",
    "duration_seconds": 11763,
    "accepted_english_answers": [
      "Pazhassi Raja",
      "Kerala Varma Pazhassi Raja"
    ],
    "accepted_malayalam_answers": [
      "കേരള വർമ്മ പഴശ്ശിരാജ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "none",
    "is_active": true
  },
  {
    "id": "mov_exp_104_paleri_manikyam",
    "title": "Paleri Manikyam",
    "original_title": "പാലേരി മാണിക്യം",
    "release_year": 2009,
    "actors": [
      "Mammootty",
      "Shwetha Menon",
      "Mythili"
    ],
    "director": "Ranjith",
    "genre": "Mystery",
    "youtube_video_id": "Cmov30FVifE",
    "duration_seconds": 7620,
    "accepted_english_answers": [
      "Paleri Manikyam",
      "Paleri Manikyam: Oru Pathirakolapathakathinte Katha"
    ],
    "accepted_malayalam_answers": [
      "പാലേരി മാണിക്യം"
    ],
    "verification_status": "unavailable",
    "subtitle_status": "none",
    "is_active": false
  },
  {
    "id": "mov_exp_105_pranchiyettan_the_saint",
    "title": "Pranchiyettan & the Saint",
    "original_title": "പ്രാഞ്ചിയേട്ടൻ ആന്റ് ദി സെയ്ന്റ്",
    "release_year": 2010,
    "actors": [
      "Mammootty",
      "Priyamani",
      "Innocent"
    ],
    "director": "Ranjith",
    "genre": "Comedy",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Pranchiyettan & the Saint",
      "Pranchiyettan and the Saint",
      "Pranchiyettan"
    ],
    "accepted_malayalam_answers": [
      "പ്രാഞ്ചിയേട്ടൻ ആന്റ് ദി സെയ്ന്റ്"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_106_pokkiri_raja",
    "title": "Pokkiri Raja",
    "original_title": "പോക്കിരിരാജ",
    "release_year": 2010,
    "actors": [
      "Mammootty",
      "Prithviraj Sukumaran",
      "Shriya Saran"
    ],
    "director": "Vysakh",
    "genre": "Action",
    "youtube_video_id": "-KL4AzrKVmk",
    "duration_seconds": 9823,
    "accepted_english_answers": [
      "Pokkiri Raja",
      "Pokkiriraja"
    ],
    "accepted_malayalam_answers": [
      "പോക്കിരിരാജ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_107_classmates",
    "title": "Classmates",
    "original_title": "ക്ലാസ്സ്മേറ്റ്സ്",
    "release_year": 2006,
    "actors": [
      "Prithviraj Sukumaran",
      "Kavya Madhavan",
      "Narain",
      "Jayasurya"
    ],
    "director": "Lal Jose",
    "genre": "Mystery",
    "youtube_video_id": "uS1Lnw1ixS8",
    "duration_seconds": 9055,
    "accepted_english_answers": [
      "Classmates"
    ],
    "accepted_malayalam_answers": [
      "ക്ലാസ്സ്മേറ്റ്സ്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_108_chanthupottu",
    "title": "Chanthupottu",
    "original_title": "ചാന്തുപൊട്ട്",
    "release_year": 2005,
    "actors": [
      "Dileep",
      "Gopika",
      "Lal",
      "Indrajith Sukumaran"
    ],
    "director": "Lal Jose",
    "genre": "Family drama",
    "youtube_video_id": "bfCGr5a5Y5c",
    "duration_seconds": 6260,
    "accepted_english_answers": [
      "Chanthupottu"
    ],
    "accepted_malayalam_answers": [
      "ചാന്തുപൊട്ട്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_109_arabikkatha",
    "title": "Arabikkatha",
    "original_title": "അറബിക്കഥ",
    "release_year": 2007,
    "actors": [
      "Sreenivasan",
      "Indrajith Sukumaran",
      "Jagathy Sreekumar"
    ],
    "director": "Lal Jose",
    "genre": "Political drama",
    "youtube_video_id": "o294u2pg6WY",
    "duration_seconds": 8953,
    "accepted_english_answers": [
      "Arabikkatha",
      "Arabikatha"
    ],
    "accepted_malayalam_answers": [
      "അറബിക്കഥ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_110_udayananu_tharam",
    "title": "Udayananu Tharam",
    "original_title": "ഉദയനാണ് താരം",
    "release_year": 2005,
    "actors": [
      "Mohanlal",
      "Sreenivasan",
      "Meena",
      "Jagathy Sreekumar"
    ],
    "director": "Rosshan Andrrews",
    "genre": "Comedy",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Udayananu Tharam"
    ],
    "accepted_malayalam_answers": [
      "ഉദയനാണ് താരം"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_111_thanmathra",
    "title": "Thanmathra",
    "original_title": "തന്മാത്ര",
    "release_year": 2005,
    "actors": [
      "Mohanlal",
      "Meera Vasudevan",
      "Nedumudi Venu"
    ],
    "director": "Blessy",
    "genre": "Family drama",
    "youtube_video_id": "Y3D1gcxiZRc",
    "duration_seconds": 8282,
    "accepted_english_answers": [
      "Thanmathra"
    ],
    "accepted_malayalam_answers": [
      "തന്മാത്ര"
    ],
    "verification_status": "unavailable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": false
  },
  {
    "id": "mov_exp_112_kaazhcha",
    "title": "Kaazhcha",
    "original_title": "കാഴ്ച",
    "release_year": 2004,
    "actors": [
      "Mammootty",
      "Padmapriya",
      "Manoj K. Jayan"
    ],
    "director": "Blessy",
    "genre": "Family drama",
    "youtube_video_id": "0hqCIoS-rj0",
    "duration_seconds": 7837,
    "accepted_english_answers": [
      "Kaazhcha",
      "Kazhcha"
    ],
    "accepted_malayalam_answers": [
      "കാഴ്ച"
    ],
    "verification_status": "unavailable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": false
  },
  {
    "id": "mov_exp_113_bhramaram",
    "title": "Bhramaram",
    "original_title": "ഭ്രമരം",
    "release_year": 2009,
    "actors": [
      "Mohanlal",
      "Bhoomika Chawla",
      "Suresh Menon"
    ],
    "director": "Blessy",
    "genre": "Psychological thriller",
    "youtube_video_id": "9Zhs63dEPlA",
    "duration_seconds": 8620,
    "accepted_english_answers": [
      "Bhramaram"
    ],
    "accepted_malayalam_answers": [
      "ഭ്രമരം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_114_rasathanthram",
    "title": "Rasathanthram",
    "original_title": "രസതന്ത്രം",
    "release_year": 2006,
    "actors": [
      "Mohanlal",
      "Meera Jasmine",
      "Innocent"
    ],
    "director": "Sathyan Anthikad",
    "genre": "Family drama",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Rasathanthram",
      "Rasa Thanthram"
    ],
    "accepted_malayalam_answers": [
      "രസതന്ത്രം"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_115_vinodayathra",
    "title": "Vinodayathra",
    "original_title": "വിനോദയാത്ര",
    "release_year": 2007,
    "actors": [
      "Dileep",
      "Meera Jasmine",
      "Mukesh",
      "Innocent"
    ],
    "director": "Sathyan Anthikad",
    "genre": "Comedy",
    "youtube_video_id": "rXA8bWoM5LM",
    "duration_seconds": 9494,
    "accepted_english_answers": [
      "Vinodayathra"
    ],
    "accepted_malayalam_answers": [
      "വിനോദയാത്ര"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_116_achuvinte_amma",
    "title": "Achuvinte Amma",
    "original_title": "അച്ചുവിന്റെ അമ്മ",
    "release_year": 2005,
    "actors": [
      "Urvashi",
      "Meera Jasmine",
      "Narain"
    ],
    "director": "Sathyan Anthikad",
    "genre": "Family drama",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Achuvinte Amma"
    ],
    "accepted_malayalam_answers": [
      "അച്ചുവിന്റെ അമ്മ"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_117_kathaavasheshan",
    "title": "Kathaavasheshan",
    "original_title": "കഥാവശേഷൻ",
    "release_year": 2004,
    "actors": [
      "Dileep",
      "Jyothirmayi"
    ],
    "director": "T. V. Chandran",
    "genre": "Family drama",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Kathaavasheshan",
      "Kathavasheshan"
    ],
    "accepted_malayalam_answers": [
      "കഥാവശേഷൻ"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_118_vettam",
    "title": "Vettam",
    "original_title": "വെട്ടം",
    "release_year": 2004,
    "actors": [
      "Dileep",
      "Bhavna Pani",
      "Jagathy Sreekumar",
      "Kalabhavan Mani"
    ],
    "director": "Priyadarshan",
    "genre": "Comedy",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Vettam"
    ],
    "accepted_malayalam_answers": [
      "വെട്ടം"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_119_kakkakuyil",
    "title": "Kakkakuyil",
    "original_title": "കാക്കക്കുയിൽ",
    "release_year": 2001,
    "actors": [
      "Mohanlal",
      "Mukesh",
      "Arzoo Govitrikar"
    ],
    "director": "Priyadarshan",
    "genre": "Comedy",
    "youtube_video_id": "jW2tFrp_4QQ",
    "duration_seconds": 10492,
    "accepted_english_answers": [
      "Kakkakuyil"
    ],
    "accepted_malayalam_answers": [
      "കാക്കക്കുയിൽ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_120_kilichundan_mampazham",
    "title": "Kilichundan Mampazham",
    "original_title": "കിളിച്ചുണ്ടൻ മാമ്പഴം",
    "release_year": 2003,
    "actors": [
      "Mohanlal",
      "Soundarya",
      "Sreenivasan"
    ],
    "director": "Priyadarshan",
    "genre": "Comedy",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Kilichundan Mampazham"
    ],
    "accepted_malayalam_answers": [
      "കിളിച്ചുണ്ടൻ മാമ്പഴം"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_121_kalyanappittannu",
    "title": "Kalyanappittannu",
    "original_title": "കൊച്ചി രാജാവ്",
    "release_year": 2005,
    "actors": [
      "Dileep",
      "Kavya Madhavan",
      "Harisree Ashokan"
    ],
    "director": "Johny Antony",
    "genre": "Comedy",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Kalyanappittannu",
      "Kochi Rajavu"
    ],
    "accepted_malayalam_answers": [
      "കൊച്ചി രാജാവ്"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_122_thilakkam",
    "title": "Thilakkam",
    "original_title": "തിളക്കം",
    "release_year": 2003,
    "actors": [
      "Dileep",
      "Kavya Madhavan",
      "Harisree Ashokan"
    ],
    "director": "Jayaraj",
    "genre": "Comedy",
    "youtube_video_id": "8CeDufYausA",
    "duration_seconds": 8790,
    "accepted_english_answers": [
      "Thilakkam"
    ],
    "accepted_malayalam_answers": [
      "തിളക്കം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_123_chathikkatha_chanthu",
    "title": "Chathikkatha Chanthu",
    "original_title": "ചതിക്കാത്ത ചന്തു",
    "release_year": 2004,
    "actors": [
      "Jayasurya",
      "Navya Nair",
      "Salim Kumar"
    ],
    "director": "Rafi Mecartin",
    "genre": "Comedy",
    "youtube_video_id": "8vyWh7KpA7s",
    "duration_seconds": 7866,
    "accepted_english_answers": [
      "Chathikkatha Chanthu"
    ],
    "accepted_malayalam_answers": [
      "ചതിക്കാത്ത ചന്തു"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_124_two_countries",
    "title": "Two Countries",
    "original_title": "ടു കൺട്രീസ്",
    "release_year": 2015,
    "actors": [
      "Dileep",
      "Mamta Mohandas",
      "Mukesh"
    ],
    "director": "Shafi",
    "genre": "Comedy",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Two Countries"
    ],
    "accepted_malayalam_answers": [
      "ടു കൺട്രീസ്"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_125_marykkundoru_kunjaadu",
    "title": "Marykkundoru Kunjaadu",
    "original_title": "മേരിക്കുണ്ടൊരു കുഞ്ഞാട്",
    "release_year": 2010,
    "actors": [
      "Dileep",
      "Bhavana",
      "Biju Menon"
    ],
    "director": "Shafi",
    "genre": "Comedy",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Marykkundoru Kunjaadu"
    ],
    "accepted_malayalam_answers": [
      "മേരിക്കുണ്ടൊരു കുഞ്ഞാട്"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_126_lion",
    "title": "Lion",
    "original_title": "ലയൺ",
    "release_year": 2006,
    "actors": [
      "Dileep",
      "Kavya Madhavan",
      "Kalabhavan Mani"
    ],
    "director": "Joshiy",
    "genre": "Political drama",
    "youtube_video_id": "OQ4WVXi_XPo",
    "duration_seconds": 9424,
    "accepted_english_answers": [
      "Lion"
    ],
    "accepted_malayalam_answers": [
      "ലയൺ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_127_chintamani_kolacase",
    "title": "Chintamani Kolacase",
    "original_title": "ചിന്താമണി കൊലക്കേസ്",
    "release_year": 2006,
    "actors": [
      "Suresh Gopi",
      "Bhavana",
      "Thilakan"
    ],
    "director": "Shaji Kailas",
    "genre": "Crime",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Chintamani Kolacase"
    ],
    "accepted_malayalam_answers": [
      "ചിന്താമണി കൊലക്കേസ്"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_128_bharathchandran_i_p_s",
    "title": "Bharathchandran I.P.S.",
    "original_title": "ഭരത്ചന്ദ്രൻ ഐ.പി.എസ്.",
    "release_year": 2005,
    "actors": [
      "Suresh Gopi",
      "Sai Kumar",
      "Shreya Reddy"
    ],
    "director": "Ranji Panicker",
    "genre": "Action",
    "youtube_video_id": "icfiVdgpS1I",
    "duration_seconds": 6903,
    "accepted_english_answers": [
      "Bharathchandran I.P.S.",
      "Bharathchandran IPS"
    ],
    "accepted_malayalam_answers": [
      "ഭരത്ചന്ദ്രൻ ഐ.പി.എസ്."
    ],
    "verification_status": "unavailable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": false
  },
  {
    "id": "mov_exp_129_the_tiger",
    "title": "The Tiger",
    "original_title": "ദി ടൈഗർ",
    "release_year": 2005,
    "actors": [
      "Suresh Gopi",
      "Siddique",
      "Gopika"
    ],
    "director": "Shaji Kailas",
    "genre": "Crime",
    "youtube_video_id": "VdN4RgPTyAE",
    "duration_seconds": 8061,
    "accepted_english_answers": [
      "The Tiger",
      "Tiger"
    ],
    "accepted_malayalam_answers": [
      "ദി ടൈഗർ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_130_detective",
    "title": "Detective",
    "original_title": "ഡിറ്റക്ടീവ്",
    "release_year": 2007,
    "actors": [
      "Suresh Gopi",
      "Sindhu Menon",
      "Sai Kumar"
    ],
    "director": "Jeethu Joseph",
    "genre": "Mystery",
    "youtube_video_id": "hkHesHZGFxM",
    "duration_seconds": 8047,
    "accepted_english_answers": [
      "Detective"
    ],
    "accepted_malayalam_answers": [
      "ഡിറ്റക്ടീവ്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_131_veruthe_oru_bharya",
    "title": "Veruthe Oru Bharya",
    "original_title": "വെറുതെ ഒരു ഭാര്യ",
    "release_year": 2008,
    "actors": [
      "Jayaram",
      "Gopika",
      "Suraj Venjaramoodu"
    ],
    "director": "Akku Akbar",
    "genre": "Family drama",
    "youtube_video_id": "L61raD8Ekxw",
    "duration_seconds": 8166,
    "accepted_english_answers": [
      "Veruthe Oru Bharya"
    ],
    "accepted_malayalam_answers": [
      "വെറുതെ ഒരു ഭാര്യ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_132_bhagyadevatha",
    "title": "Bhagyadevatha",
    "original_title": "ഭാഗ്യദേവത",
    "release_year": 2009,
    "actors": [
      "Jayaram",
      "Kaniha",
      "Narain"
    ],
    "director": "Sathyan Anthikad",
    "genre": "Family drama",
    "youtube_video_id": "-Hpz_-v7G-8",
    "duration_seconds": 7950,
    "accepted_english_answers": [
      "Bhagyadevatha"
    ],
    "accepted_malayalam_answers": [
      "ഭാഗ്യദേവത"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_133_yathrakarude_sradhakku",
    "title": "Yathrakarude Sradhakku",
    "original_title": "യാത്രക്കാരുടെ ശ്രദ്ധയ്ക്ക്",
    "release_year": 2002,
    "actors": [
      "Jayaram",
      "Soundarya",
      "Innocent"
    ],
    "director": "Sathyan Anthikad",
    "genre": "Romance",
    "youtube_video_id": "5RVH9n9NmEI",
    "duration_seconds": 8876,
    "accepted_english_answers": [
      "Yathrakarude Sradhakku"
    ],
    "accepted_malayalam_answers": [
      "യാത്രക്കാരുടെ ശ്രദ്ധയ്ക്ക്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_134_veendum_chila_veettukaryanga",
    "title": "Veendum Chila Veettukaryangal",
    "original_title": "വീണ്ടും ചില വീട്ടുകാര്യങ്ങൾ",
    "release_year": 1999,
    "actors": [
      "Jayaram",
      "Thilakan",
      "Samyuktha Varma"
    ],
    "director": "Sathyan Anthikad",
    "genre": "Family drama",
    "youtube_video_id": "zS5MDOwDQ9A",
    "duration_seconds": 9522,
    "accepted_english_answers": [
      "Veendum Chila Veettukaryangal"
    ],
    "accepted_malayalam_answers": [
      "വീണ്ടും ചില വീട്ടുകാര്യങ്ങൾ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_135_vasanthiyum_lakshmiyum_pinne",
    "title": "Vasanthiyum Lakshmiyum Pinne Njanum",
    "original_title": "വാസന്തിയും ലക്ഷ്മിയും പിന്നെ ഞാനും",
    "release_year": 1999,
    "actors": [
      "Kalabhavan Mani",
      "Praveena",
      "Sai Kumar"
    ],
    "director": "Vinayan",
    "genre": "Family drama",
    "youtube_video_id": "gOtzDfGA5tg",
    "duration_seconds": 7715,
    "accepted_english_answers": [
      "Vasanthiyum Lakshmiyum Pinne Njanum"
    ],
    "accepted_malayalam_answers": [
      "വാസന്തിയും ലക്ഷ്മിയും പിന്നെ ഞാനും"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_136_karumadikuttan",
    "title": "Karumadikuttan",
    "original_title": "കരുമാടിക്കുട്ടൻ",
    "release_year": 2001,
    "actors": [
      "Kalabhavan Mani",
      "Nandini"
    ],
    "director": "Vinayan",
    "genre": "Family drama",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Karumadikuttan"
    ],
    "accepted_malayalam_answers": [
      "കരുമാടിക്കുട്ടൻ"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_137_vargam",
    "title": "Vargam",
    "original_title": "വർഗ്ഗം",
    "release_year": 2006,
    "actors": [
      "Prithviraj Sukumaran",
      "Renuka Menon"
    ],
    "director": "M. Padmakumar",
    "genre": "Crime",
    "youtube_video_id": "gfR5HPg-jJA",
    "duration_seconds": 8570,
    "accepted_english_answers": [
      "Vargam"
    ],
    "accepted_malayalam_answers": [
      "വർഗ്ഗം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_138_vaasthavam",
    "title": "Vaasthavam",
    "original_title": "വാസ്തവം",
    "release_year": 2006,
    "actors": [
      "Prithviraj Sukumaran",
      "Kavya Madhavan",
      "Jagathy Sreekumar"
    ],
    "director": "M. Padmakumar",
    "genre": "Political drama",
    "youtube_video_id": "njJQRKW5yTw",
    "duration_seconds": 8548,
    "accepted_english_answers": [
      "Vaasthavam",
      "Vasthavam"
    ],
    "accepted_malayalam_answers": [
      "വാസ്തവം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_139_thalappavu",
    "title": "Thalappavu",
    "original_title": "തലപ്പാവ്",
    "release_year": 2008,
    "actors": [
      "Prithviraj Sukumaran",
      "Lal"
    ],
    "director": "Madhupal",
    "genre": "Political drama",
    "youtube_video_id": "6hBJAkQGPs0",
    "duration_seconds": 6153,
    "accepted_english_answers": [
      "Thalappavu"
    ],
    "accepted_malayalam_answers": [
      "തലപ്പാവ്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_140_puthiya_mukham",
    "title": "Puthiya Mukham",
    "original_title": "പുതിയ മുഖം",
    "release_year": 2009,
    "actors": [
      "Prithviraj Sukumaran",
      "Priyamani",
      "Bala"
    ],
    "director": "Diphan",
    "genre": "Action",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Puthiya Mukham"
    ],
    "accepted_malayalam_answers": [
      "പുതിയ മുഖം"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_141_chocolate",
    "title": "Chocolate",
    "original_title": "ചോക്ലേറ്റ്",
    "release_year": 2007,
    "actors": [
      "Prithviraj Sukumaran",
      "Roma",
      "Jayasurya"
    ],
    "director": "Shafi",
    "genre": "Comedy",
    "youtube_video_id": "FYpddWWXaiQ",
    "duration_seconds": 7313,
    "accepted_english_answers": [
      "Chocolate"
    ],
    "accepted_malayalam_answers": [
      "ചോക്ലേറ്റ്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_142_thandavam",
    "title": "Thandavam",
    "original_title": "താണ്ഡവം",
    "release_year": 2002,
    "actors": [
      "Mohanlal",
      "Kiran Rathod"
    ],
    "director": "Shaji Kailas",
    "genre": "Action",
    "youtube_video_id": "0EXH7qioBLU",
    "duration_seconds": 8777,
    "accepted_english_answers": [
      "Thandavam"
    ],
    "accepted_malayalam_answers": [
      "താണ്ഡവം"
    ],
    "verification_status": "unavailable",
    "subtitle_status": "none",
    "is_active": false
  },
  {
    "id": "mov_exp_143_vellithira",
    "title": "Vellithira",
    "original_title": "വെള്ളിത്തിര",
    "release_year": 2003,
    "actors": [
      "Prithviraj Sukumaran",
      "Navya Nair"
    ],
    "director": "Bhadran",
    "genre": "Comedy",
    "youtube_video_id": "5NsqyRRZf60",
    "duration_seconds": 9090,
    "accepted_english_answers": [
      "Vellithira"
    ],
    "accepted_malayalam_answers": [
      "വെള്ളിത്തിര"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_144_kaliyoonjal",
    "title": "Kaliyoonjal",
    "original_title": "കളിയൂഞ്ഞാൽ",
    "release_year": 1997,
    "actors": [
      "Mammootty",
      "Shobana",
      "Dileep"
    ],
    "director": "Anil Babu",
    "genre": "Family drama",
    "youtube_video_id": "YqknC7-hN98",
    "duration_seconds": 9226,
    "accepted_english_answers": [
      "Kaliyoonjal"
    ],
    "accepted_malayalam_answers": [
      "കളിയൂഞ്ഞാൽ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_145_pappayude_swantham_appoos",
    "title": "Pappayude Swantham Appoos",
    "original_title": "പപ്പയുടെ സ്വന്തം അപ്പൂസ്",
    "release_year": 1992,
    "actors": [
      "Mammootty",
      "Shobana",
      "Badusha"
    ],
    "director": "Fazil",
    "genre": "Family drama",
    "youtube_video_id": "RbAr8PUBcVY",
    "duration_seconds": 8354,
    "accepted_english_answers": [
      "Pappayude Swantham Appoos"
    ],
    "accepted_malayalam_answers": [
      "പപ്പയുടെ സ്വന്തം അപ്പൂസ്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_146_manjadikuru",
    "title": "Manjadikuru",
    "original_title": "മഞ്ചാടിക്കുരു",
    "release_year": 2008,
    "actors": [
      "Prithviraj Sukumaran",
      "Thilakan",
      "Urvashi"
    ],
    "director": "Anjali Menon",
    "genre": "Family drama",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Manjadikuru"
    ],
    "accepted_malayalam_answers": [
      "മഞ്ചാടിക്കുരു"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_147_kerala_cafe",
    "title": "Kerala Cafe",
    "original_title": "കേരള കഫേ",
    "release_year": 2009,
    "actors": [
      "Mammootty",
      "Prithviraj Sukumaran",
      "Dileep",
      "Fahadh Faasil"
    ],
    "director": "Ranjith",
    "genre": "Family drama",
    "youtube_video_id": "RXVj2p0Om3E",
    "duration_seconds": 8362,
    "accepted_english_answers": [
      "Kerala Cafe"
    ],
    "accepted_malayalam_answers": [
      "കേരള കഫേ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "none",
    "is_active": true
  },
  {
    "id": "mov_exp_148_loudspeaker",
    "title": "Loudspeaker",
    "original_title": "ലൗഡ്സ്പീക്കർ",
    "release_year": 2009,
    "actors": [
      "Mammootty",
      "Sasi Kumar",
      "Gracy Singh"
    ],
    "director": "Jayaraj",
    "genre": "Comedy",
    "youtube_video_id": "AnG3LwhVX2U",
    "duration_seconds": 7143,
    "accepted_english_answers": [
      "Loudspeaker"
    ],
    "accepted_malayalam_answers": [
      "ലൗഡ്സ്പീക്കർ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_149_mummy_me",
    "title": "Mummy & Me",
    "original_title": "മമ്മി ആന്റ് മി",
    "release_year": 2010,
    "actors": [
      "Archana Kavi",
      "Urvashi",
      "Mukesh",
      "Kunchacko Boban"
    ],
    "director": "Jeethu Joseph",
    "genre": "Family drama",
    "youtube_video_id": "I-ysmI_l_Fc",
    "duration_seconds": 7554,
    "accepted_english_answers": [
      "Mummy & Me",
      "Mummy and Me"
    ],
    "accepted_malayalam_answers": [
      "മമ്മി ആന്റ് മി"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_150_elsamma_enna_aankutty",
    "title": "Elsamma Enna Aankutty",
    "original_title": "എൽസമ്മ എന്ന ആൺകുട്ടി",
    "release_year": 2010,
    "actors": [
      "Ann Augustine",
      "Kunchacko Boban",
      "Indrajith Sukumaran"
    ],
    "director": "Lal Jose",
    "genre": "Comedy",
    "youtube_video_id": "wFOUitFSPaQ",
    "duration_seconds": 8171,
    "accepted_english_answers": [
      "Elsamma Enna Aankutty"
    ],
    "accepted_malayalam_answers": [
      "എൽസമ്മ എന്ന ആൺകുട്ടി"
    ],
    "verification_status": "unavailable",
    "subtitle_status": "none",
    "is_active": false
  },
  {
    "id": "mov_exp_151_pranayam",
    "title": "Pranayam",
    "original_title": "പ്രണയം",
    "release_year": 2011,
    "actors": [
      "Mohanlal",
      "Anupam Kher",
      "Jaya Prada"
    ],
    "director": "Blessy",
    "genre": "Romance",
    "youtube_video_id": "vaelgINX5MY",
    "duration_seconds": 8344,
    "accepted_english_answers": [
      "Pranayam"
    ],
    "accepted_malayalam_answers": [
      "പ്രണയം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_152_traffic",
    "title": "Traffic",
    "original_title": "ട്രാഫിക്",
    "release_year": 2011,
    "actors": [
      "Sreenivasan",
      "Kunchacko Boban",
      "Asif Ali",
      "Rahman"
    ],
    "director": "Rajesh Pillai",
    "genre": "Thriller",
    "youtube_video_id": "5vNCGl7J4nk",
    "duration_seconds": 7017,
    "accepted_english_answers": [
      "Traffic"
    ],
    "accepted_malayalam_answers": [
      "ട്രാഫിക്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_153_salt_n_pepper",
    "title": "Salt N' Pepper",
    "original_title": "സാൾട്ട് ആന്റ് പെപ്പർ",
    "release_year": 2011,
    "actors": [
      "Lal",
      "Shwetha Menon",
      "Asif Ali"
    ],
    "director": "Aashiq Abu",
    "genre": "Comedy",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Salt N' Pepper",
      "Salt and Pepper",
      "Salt N Pepper"
    ],
    "accepted_malayalam_answers": [
      "സാൾട്ട് ആന്റ് പെപ്പർ"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_154_drishyam",
    "title": "Drishyam",
    "original_title": "ദൃശ്യം",
    "release_year": 2013,
    "actors": [
      "Mohanlal",
      "Meena",
      "Ansiba Hassan"
    ],
    "director": "Jeethu Joseph",
    "genre": "Thriller",
    "youtube_video_id": "MRuOa7D9-3c",
    "duration_seconds": 9066,
    "accepted_english_answers": [
      "Drishyam"
    ],
    "accepted_malayalam_answers": [
      "ദൃശ്യം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_155_bangalore_days",
    "title": "Bangalore Days",
    "original_title": "ബാംഗ്ലൂർ ഡെയ്സ്",
    "release_year": 2014,
    "actors": [
      "Dulquer Salmaan",
      "Nivin Pauly",
      "Fahadh Faasil",
      "Nazriya Nazim"
    ],
    "director": "Anjali Menon",
    "genre": "Romance",
    "youtube_video_id": "L8G1hYTBSoc",
    "duration_seconds": 10097,
    "accepted_english_answers": [
      "Bangalore Days"
    ],
    "accepted_malayalam_answers": [
      "ബാംഗ്ലൂർ ഡെയ്സ്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "none",
    "is_active": true
  },
  {
    "id": "mov_exp_156_premam",
    "title": "Premam",
    "original_title": "പ്രേമം",
    "release_year": 2015,
    "actors": [
      "Nivin Pauly",
      "Sai Pallavi",
      "Madonna Sebastian",
      "Anupama Parameswaran"
    ],
    "director": "Alphonse Puthren",
    "genre": "Romance",
    "youtube_video_id": "yjaFvFuQ-QM",
    "duration_seconds": 9354,
    "accepted_english_answers": [
      "Premam"
    ],
    "accepted_malayalam_answers": [
      "പ്രേമം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_157_maheshinte_prathikaaram",
    "title": "Maheshinte Prathikaaram",
    "original_title": "മഹേഷിന്റെ പ്രതികാരം",
    "release_year": 2016,
    "actors": [
      "Fahadh Faasil",
      "Aparna Balamurali",
      "Soubin Shahir"
    ],
    "director": "Dileesh Pothan",
    "genre": "Comedy",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Maheshinte Prathikaaram",
      "Maheshinte Prathikaram"
    ],
    "accepted_malayalam_answers": [
      "മഹേഷിന്റെ പ്രതികാരം"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_158_kumbalangi_nights",
    "title": "Kumbalangi Nights",
    "original_title": "കുമ്പളങ്ങി നൈറ്റ്സ്",
    "release_year": 2019,
    "actors": [
      "Fahadh Faasil",
      "Soubin Shahir",
      "Shane Nigam",
      "Sreenath Bhasi"
    ],
    "director": "Madhu C. Narayanan",
    "genre": "Family drama",
    "youtube_video_id": "bNyKd0PUx04",
    "duration_seconds": 8033,
    "accepted_english_answers": [
      "Kumbalangi Nights"
    ],
    "accepted_malayalam_answers": [
      "കുമ്പളങ്ങി നൈറ്റ്സ്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_159_thondimuthalum_driksakshiyum",
    "title": "Thondimuthalum Driksakshiyum",
    "original_title": "തൊണ്ടിമുതലും ദൃക്സാക്ഷിയും",
    "release_year": 2017,
    "actors": [
      "Fahadh Faasil",
      "Suraj Venjaramoodu",
      "Nimisha Sajayan"
    ],
    "director": "Dileesh Pothan",
    "genre": "Crime",
    "youtube_video_id": "WTFUBAbT-n4",
    "duration_seconds": 4688,
    "accepted_english_answers": [
      "Thondimuthalum Driksakshiyum"
    ],
    "accepted_malayalam_answers": [
      "തൊണ്ടിമുതലും ദൃക്സാക്ഷിയും"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_160_take_off",
    "title": "Take Off",
    "original_title": "ടേക്ക് ഓഫ്",
    "release_year": 2017,
    "actors": [
      "Parvathy Thiruvothu",
      "Kunchacko Boban",
      "Fahadh Faasil"
    ],
    "director": "Mahesh Narayanan",
    "genre": "Thriller",
    "youtube_video_id": "oAI5jZ-IBQU",
    "duration_seconds": 8314,
    "accepted_english_answers": [
      "Take Off"
    ],
    "accepted_malayalam_answers": [
      "ടേക്ക് ഓഫ്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "none",
    "is_active": true
  },
  {
    "id": "mov_exp_161_north_24_kaatham",
    "title": "North 24 Kaatham",
    "original_title": "നോർത്ത് 24 കാതം",
    "release_year": 2013,
    "actors": [
      "Fahadh Faasil",
      "Nedumudi Venu",
      "Swathi Reddy"
    ],
    "director": "Anil Radhakrishnan Menon",
    "genre": "Comedy",
    "youtube_video_id": "uXzmfapHupk",
    "duration_seconds": 7223,
    "accepted_english_answers": [
      "North 24 Kaatham",
      "North 24 Katham"
    ],
    "accepted_malayalam_answers": [
      "നോർത്ത് 24 കാതം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_162_22_female_kottayam",
    "title": "22 Female Kottayam",
    "original_title": "22 ഫീമെയിൽ കോട്ടയം",
    "release_year": 2012,
    "actors": [
      "Rima Kallingal",
      "Fahadh Faasil"
    ],
    "director": "Aashiq Abu",
    "genre": "Thriller",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "22 Female Kottayam"
    ],
    "accepted_malayalam_answers": [
      "22 ഫീമെയിൽ കോട്ടയം"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_163_diamond_necklace",
    "title": "Diamond Necklace",
    "original_title": "ഡയമണ്ട് നെക്ലേസ്",
    "release_year": 2012,
    "actors": [
      "Fahadh Faasil",
      "Samvrutha Sunil",
      "Anusree"
    ],
    "director": "Lal Jose",
    "genre": "Romance",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Diamond Necklace"
    ],
    "accepted_malayalam_answers": [
      "ഡയമണ്ട് നെക്ലേസ്"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_164_amen",
    "title": "Amen",
    "original_title": "ആമേൻ",
    "release_year": 2013,
    "actors": [
      "Fahadh Faasil",
      "Indrajith Sukumaran",
      "Swathi Reddy"
    ],
    "director": "Lijo Jose Pellissery",
    "genre": "Musical",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Amen"
    ],
    "accepted_malayalam_answers": [
      "ആമേൻ"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_165_iyobinte_pusthakam",
    "title": "Iyobinte Pusthakam",
    "original_title": "ഇയ്യോബിന്റെ പുസ്തകം",
    "release_year": 2014,
    "actors": [
      "Fahadh Faasil",
      "Lal",
      "Jayasurya"
    ],
    "director": "Amal Neerad",
    "genre": "Historical",
    "youtube_video_id": "DU8o9FVTqks",
    "duration_seconds": 9398,
    "accepted_english_answers": [
      "Iyobinte Pusthakam"
    ],
    "accepted_malayalam_answers": [
      "ഇയ്യോബിന്റെ പുസ്തകം"
    ],
    "verification_status": "unavailable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": false
  },
  {
    "id": "mov_exp_166_varathan",
    "title": "Varathan",
    "original_title": "വരത്തൻ",
    "release_year": 2018,
    "actors": [
      "Fahadh Faasil",
      "Aishwarya Lekshmi"
    ],
    "director": "Amal Neerad",
    "genre": "Thriller",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Varathan"
    ],
    "accepted_malayalam_answers": [
      "വരത്തൻ"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_167_njan_prakashan",
    "title": "Njan Prakashan",
    "original_title": "ഞാൻ പ്രകാശൻ",
    "release_year": 2018,
    "actors": [
      "Fahadh Faasil",
      "Nikhila Vimal",
      "Sreenivasan"
    ],
    "director": "Sathyan Anthikad",
    "genre": "Comedy",
    "youtube_video_id": "f6bmpyhETYA",
    "duration_seconds": 7526,
    "accepted_english_answers": [
      "Njan Prakashan"
    ],
    "accepted_malayalam_answers": [
      "ഞാൻ പ്രകാശൻ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_168_trance",
    "title": "Trance",
    "original_title": "ട്രാൻസ്",
    "release_year": 2020,
    "actors": [
      "Fahadh Faasil",
      "Nazriya Nazim",
      "Gautham Vasudev Menon"
    ],
    "director": "Anwar Rasheed",
    "genre": "Psychological thriller",
    "youtube_video_id": "4D6bYedJUMs",
    "duration_seconds": 9605,
    "accepted_english_answers": [
      "Trance"
    ],
    "accepted_malayalam_answers": [
      "ട്രാൻസ്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_169_joji",
    "title": "Joji",
    "original_title": "ജോജി",
    "release_year": 2021,
    "actors": [
      "Fahadh Faasil",
      "Baburaj",
      "Shammi Thilakan"
    ],
    "director": "Dileesh Pothan",
    "genre": "Crime",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Joji"
    ],
    "accepted_malayalam_answers": [
      "ജോജി"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_170_malik",
    "title": "Malik",
    "original_title": "മാലിക്",
    "release_year": 2021,
    "actors": [
      "Fahadh Faasil",
      "Nimisha Sajayan",
      "Joju George"
    ],
    "director": "Mahesh Narayanan",
    "genre": "Crime",
    "youtube_video_id": "JCqdJ7hHxxo",
    "duration_seconds": 9674,
    "accepted_english_answers": [
      "Malik"
    ],
    "accepted_malayalam_answers": [
      "മാലിക്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_171_aavesham",
    "title": "Aavesham",
    "original_title": "ആവേശം",
    "release_year": 2024,
    "actors": [
      "Fahadh Faasil",
      "Sajin Gopu",
      "Hipzster"
    ],
    "director": "Jithu Madhavan",
    "genre": "Action",
    "youtube_video_id": "UdR9dWXmLBk",
    "duration_seconds": 7916,
    "accepted_english_answers": [
      "Aavesham"
    ],
    "accepted_malayalam_answers": [
      "ആവേശം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_172_ustad_hotel",
    "title": "Ustad Hotel",
    "original_title": "ഉസ്താദ് ഹോട്ടൽ",
    "release_year": 2012,
    "actors": [
      "Dulquer Salmaan",
      "Thilakan",
      "Nithya Menen"
    ],
    "director": "Anwar Rasheed",
    "genre": "Family drama",
    "youtube_video_id": "heg3Kt_fDKQ",
    "duration_seconds": 9013,
    "accepted_english_answers": [
      "Ustad Hotel"
    ],
    "accepted_malayalam_answers": [
      "ഉസ്താദ് ഹോട്ടൽ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_173_charlie",
    "title": "Charlie",
    "original_title": "ചാർലി",
    "release_year": 2015,
    "actors": [
      "Dulquer Salmaan",
      "Parvathy Thiruvothu"
    ],
    "director": "Martin Prakkat",
    "genre": "Romance",
    "youtube_video_id": "B7AH-Jy-kb4",
    "duration_seconds": 6295,
    "accepted_english_answers": [
      "Charlie"
    ],
    "accepted_malayalam_answers": [
      "ചാർലി"
    ],
    "verification_status": "unavailable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": false
  },
  {
    "id": "mov_exp_174_kali",
    "title": "Kali",
    "original_title": "കലി",
    "release_year": 2016,
    "actors": [
      "Dulquer Salmaan",
      "Sai Pallavi"
    ],
    "director": "Sameer Thahir",
    "genre": "Thriller",
    "youtube_video_id": "xEuRPDECjnk",
    "duration_seconds": 6923,
    "accepted_english_answers": [
      "Kali"
    ],
    "accepted_malayalam_answers": [
      "കലി"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_175_kammatipaadam",
    "title": "Kammatipaadam",
    "original_title": "കമ്മട്ടിപ്പാടം",
    "release_year": 2016,
    "actors": [
      "Dulquer Salmaan",
      "Vinayakan",
      "Manikandan R. Achari"
    ],
    "director": "Rajeev Ravi",
    "genre": "Crime",
    "youtube_video_id": "KfTT4wLoF5c",
    "duration_seconds": 10105,
    "accepted_english_answers": [
      "Kammatipaadam",
      "Kammattipaadam"
    ],
    "accepted_malayalam_answers": [
      "കമ്മട്ടിപ്പാടം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_176_parava",
    "title": "Parava",
    "original_title": "പറവ",
    "release_year": 2017,
    "actors": [
      "Shane Nigam",
      "Dulquer Salmaan",
      "Soubin Shahir"
    ],
    "director": "Soubin Shahir",
    "genre": "Family drama",
    "youtube_video_id": "WQfisUXb1MM",
    "duration_seconds": 8781,
    "accepted_english_answers": [
      "Parava"
    ],
    "accepted_malayalam_answers": [
      "പറവ"
    ],
    "verification_status": "unavailable",
    "subtitle_status": "none",
    "is_active": false
  },
  {
    "id": "mov_exp_177_vikramadithyan",
    "title": "Vikramadithyan",
    "original_title": "വിക്രമാദിത്യൻ",
    "release_year": 2014,
    "actors": [
      "Dulquer Salmaan",
      "Unni Mukundan",
      "Namitha Pramod"
    ],
    "director": "Lal Jose",
    "genre": "Family drama",
    "youtube_video_id": "ZBvbMw1aoFg",
    "duration_seconds": 7947,
    "accepted_english_answers": [
      "Vikramadithyan"
    ],
    "accepted_malayalam_answers": [
      "വിക്രമാദിത്യൻ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_178_neelakasham_pachakadal_chuva",
    "title": "Neelakasham Pachakadal Chuvanna Bhoomi",
    "original_title": "നീലാകാശം പച്ചക്കടൽ ചുവന്ന ഭൂമി",
    "release_year": 2013,
    "actors": [
      "Dulquer Salmaan",
      "Sunny Wayne"
    ],
    "director": "Sameer Thahir",
    "genre": "Romance",
    "youtube_video_id": "u4TV0gCcwFE",
    "duration_seconds": 8193,
    "accepted_english_answers": [
      "Neelakasham Pachakadal Chuvanna Bhoomi",
      "NPCBM"
    ],
    "accepted_malayalam_answers": [
      "നീലാകാശം പച്ചക്കടൽ ചുവന്ന ഭൂമി"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "none",
    "is_active": true
  },
  {
    "id": "mov_exp_179_thattathin_marayathu",
    "title": "Thattathin Marayathu",
    "original_title": "തട്ടത്തിൻ മറയത്ത്",
    "release_year": 2012,
    "actors": [
      "Nivin Pauly",
      "Isha Talwar",
      "Aju Varghese"
    ],
    "director": "Vineeth Sreenivasan",
    "genre": "Romance",
    "youtube_video_id": "BNVAgg0zltM",
    "duration_seconds": 7605,
    "accepted_english_answers": [
      "Thattathin Marayathu"
    ],
    "accepted_malayalam_answers": [
      "തട്ടത്തിൻ മറയത്ത്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_180_om_shanthi_oshaana",
    "title": "Om Shanthi Oshaana",
    "original_title": "ഓം ശാന്തി ഓശാന",
    "release_year": 2014,
    "actors": [
      "Nazriya Nazim",
      "Nivin Pauly",
      "Vineeth Sreenivasan"
    ],
    "director": "Jude Anthany Joseph",
    "genre": "Romance",
    "youtube_video_id": "XAkJvHGn4ZA",
    "duration_seconds": 7284,
    "accepted_english_answers": [
      "Om Shanthi Oshaana",
      "Ohm Shanthi Oshaana"
    ],
    "accepted_malayalam_answers": [
      "ഓം ശാന്തി ഓശാന"
    ],
    "verification_status": "unavailable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": false
  },
  {
    "id": "mov_exp_181_1983",
    "title": "1983",
    "original_title": "1983",
    "release_year": 2014,
    "actors": [
      "Nivin Pauly",
      "Anoop Menon",
      "Srinda"
    ],
    "director": "Abrid Shine",
    "genre": "Family drama",
    "youtube_video_id": "EUWnpICxDOU",
    "duration_seconds": 5702,
    "accepted_english_answers": [
      "1983"
    ],
    "accepted_malayalam_answers": [
      "1983"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_182_vadakkan_selfie",
    "title": "Vadakkan Selfie",
    "original_title": "ഒരു വടക്കൻ സെൽഫി",
    "release_year": 2015,
    "actors": [
      "Nivin Pauly",
      "Aju Varghese",
      "Manjima Mohan"
    ],
    "director": "G. Prajith",
    "genre": "Comedy",
    "youtube_video_id": "Wea0yLSdyGM",
    "duration_seconds": 8544,
    "accepted_english_answers": [
      "Vadakkan Selfie",
      "Oru Vadakkan Selfie"
    ],
    "accepted_malayalam_answers": [
      "ഒരു വടക്കൻ സെൽഫി"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_183_action_hero_biju",
    "title": "Action Hero Biju",
    "original_title": "ആക്ഷൻ ഹീറോ ബിജു",
    "release_year": 2016,
    "actors": [
      "Nivin Pauly",
      "Anu Emmanuel"
    ],
    "director": "Abrid Shine",
    "genre": "Crime",
    "youtube_video_id": "PK5dsjMSM8A",
    "duration_seconds": 8315,
    "accepted_english_answers": [
      "Action Hero Biju"
    ],
    "accepted_malayalam_answers": [
      "ആക്ഷൻ ഹീറോ ബിജു"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_184_jacobinte_swargarajyam",
    "title": "Jacobinte Swargarajyam",
    "original_title": "ജേക്കബിന്റെ സ്വർഗ്ഗരാജ്യം",
    "release_year": 2016,
    "actors": [
      "Nivin Pauly",
      "Renji Panicker"
    ],
    "director": "Vineeth Sreenivasan",
    "genre": "Family drama",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Jacobinte Swargarajyam"
    ],
    "accepted_malayalam_answers": [
      "ജേക്കബിന്റെ സ്വർഗ്ഗരാജ്യം"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_185_njandukalude_nattil_oridavel",
    "title": "Njandukalude Nattil Oridavela",
    "original_title": "ഞണ്ടുകളുടെ നാട്ടിൽ ഒരിടവേള",
    "release_year": 2017,
    "actors": [
      "Nivin Pauly",
      "Aishwarya Lekshmi",
      "Lal"
    ],
    "director": "Althaf Salim",
    "genre": "Comedy",
    "youtube_video_id": "cQb2iD3cKSU",
    "duration_seconds": 7443,
    "accepted_english_answers": [
      "Njandukalude Nattil Oridavela"
    ],
    "accepted_malayalam_answers": [
      "ഞണ്ടുകളുടെ നാട്ടിൽ ഒരിടവേള"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_186_moothon",
    "title": "Moothon",
    "original_title": "മൂത്തോൻ",
    "release_year": 2019,
    "actors": [
      "Nivin Pauly",
      "Roshan Mathew"
    ],
    "director": "Geetu Mohandas",
    "genre": "Crime",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Moothon"
    ],
    "accepted_malayalam_answers": [
      "മൂത്തോൻ"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_187_memories",
    "title": "Memories",
    "original_title": "മെമ്മറീസ്",
    "release_year": 2013,
    "actors": [
      "Prithviraj Sukumaran",
      "Mia George"
    ],
    "director": "Jeethu Joseph",
    "genre": "Crime",
    "youtube_video_id": "SzwStt19vtw",
    "duration_seconds": 8589,
    "accepted_english_answers": [
      "Memories"
    ],
    "accepted_malayalam_answers": [
      "മെമ്മറീസ്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_188_mumbai_police",
    "title": "Mumbai Police",
    "original_title": "മുംബൈ പോലീസ്",
    "release_year": 2013,
    "actors": [
      "Prithviraj Sukumaran",
      "Jayasurya",
      "Rahman"
    ],
    "director": "Rosshan Andrrews",
    "genre": "Mystery",
    "youtube_video_id": "0Sk0ibrMVaI",
    "duration_seconds": 8631,
    "accepted_english_answers": [
      "Mumbai Police"
    ],
    "accepted_malayalam_answers": [
      "മുംബൈ പോലീസ്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_189_ayalum_njanum_thammil",
    "title": "Ayalum Njanum Thammil",
    "original_title": "അയാളും ഞാനും തമ്മിൽ",
    "release_year": 2012,
    "actors": [
      "Prithviraj Sukumaran",
      "Prathap Pothen",
      "Narain"
    ],
    "director": "Lal Jose",
    "genre": "Family drama",
    "youtube_video_id": "p0FxtyGkyiI",
    "duration_seconds": 8011,
    "accepted_english_answers": [
      "Ayalum Njanum Thammil"
    ],
    "accepted_malayalam_answers": [
      "അയാളും ഞാനും തമ്മിൽ"
    ],
    "verification_status": "unavailable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": false
  },
  {
    "id": "mov_exp_190_celluloid",
    "title": "Celluloid",
    "original_title": "സെല്ലുലോയ്ഡ്",
    "release_year": 2013,
    "actors": [
      "Prithviraj Sukumaran",
      "Mamta Mohandas"
    ],
    "director": "Kamal",
    "genre": "Historical",
    "youtube_video_id": "RJonAAjxKY0",
    "duration_seconds": 7602,
    "accepted_english_answers": [
      "Celluloid"
    ],
    "accepted_malayalam_answers": [
      "സെല്ലുലോയ്ഡ്"
    ],
    "verification_status": "unavailable",
    "subtitle_status": "none",
    "is_active": false
  },
  {
    "id": "mov_exp_191_ennu_ninte_moideen",
    "title": "Ennu Ninte Moideen",
    "original_title": "എന്ന് നിന്റെ മൊയ്തീൻ",
    "release_year": 2015,
    "actors": [
      "Prithviraj Sukumaran",
      "Parvathy Thiruvothu"
    ],
    "director": "R. S. Vimal",
    "genre": "Romance",
    "youtube_video_id": "ZcRA-cqvVGw",
    "duration_seconds": 10033,
    "accepted_english_answers": [
      "Ennu Ninte Moideen"
    ],
    "accepted_malayalam_answers": [
      "എന്ന് നിന്റെ മൊയ്തീൻ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_192_pavada",
    "title": "Pavada",
    "original_title": "പാവാട",
    "release_year": 2016,
    "actors": [
      "Prithviraj Sukumaran",
      "Anoop Menon",
      "Biju Menon"
    ],
    "director": "G. Marthandan",
    "genre": "Comedy",
    "youtube_video_id": "73cWS31E4Cg",
    "duration_seconds": 8832,
    "accepted_english_answers": [
      "Pavada",
      "Paavaada"
    ],
    "accepted_malayalam_answers": [
      "പാവാട"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_193_ezra",
    "title": "Ezra",
    "original_title": "എസ്ര",
    "release_year": 2017,
    "actors": [
      "Prithviraj Sukumaran",
      "Priya Anand",
      "Tovino Thomas"
    ],
    "director": "Jay K",
    "genre": "Horror",
    "youtube_video_id": "3C5aMGoevuw",
    "duration_seconds": 8360,
    "accepted_english_answers": [
      "Ezra"
    ],
    "accepted_malayalam_answers": [
      "എസ്ര"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "none",
    "is_active": true
  },
  {
    "id": "mov_exp_194_adam_joan",
    "title": "Adam Joan",
    "original_title": "ആദം ജോൺ",
    "release_year": 2017,
    "actors": [
      "Prithviraj Sukumaran",
      "Bhavana",
      "Narain"
    ],
    "director": "Jinu V. Abraham",
    "genre": "Thriller",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Adam Joan"
    ],
    "accepted_malayalam_answers": [
      "ആദം ജോൺ"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_195_koode",
    "title": "Koode",
    "original_title": "കൂടെ",
    "release_year": 2018,
    "actors": [
      "Prithviraj Sukumaran",
      "Nazriya Nazim",
      "Parvathy Thiruvothu"
    ],
    "director": "Anjali Menon",
    "genre": "Family drama",
    "youtube_video_id": "cH9f3fKc5Kc",
    "duration_seconds": 7766,
    "accepted_english_answers": [
      "Koode"
    ],
    "accepted_malayalam_answers": [
      "കൂടെ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_196_lucifer",
    "title": "Lucifer",
    "original_title": "ലൂസിഫർ",
    "release_year": 2019,
    "actors": [
      "Mohanlal",
      "Vivek Oberoi",
      "Manju Warrier",
      "Tovino Thomas"
    ],
    "director": "Prithviraj Sukumaran",
    "genre": "Political drama",
    "youtube_video_id": "TqePuDY1_7s",
    "duration_seconds": 9662,
    "accepted_english_answers": [
      "Lucifer"
    ],
    "accepted_malayalam_answers": [
      "ലൂസിഫർ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_197_ayyappanum_koshiyum",
    "title": "Ayyappanum Koshiyum",
    "original_title": "അയ്യപ്പനും കോശിയും",
    "release_year": 2020,
    "actors": [
      "Prithviraj Sukumaran",
      "Biju Menon"
    ],
    "director": "Sachy",
    "genre": "Action",
    "youtube_video_id": "8cq8ww81f7U",
    "duration_seconds": 10570,
    "accepted_english_answers": [
      "Ayyappanum Koshiyum"
    ],
    "accepted_malayalam_answers": [
      "അയ്യപ്പനും കോശിയും"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_198_driving_licence",
    "title": "Driving Licence",
    "original_title": "ഡ്രൈവിംഗ് ലൈസൻസ്",
    "release_year": 2019,
    "actors": [
      "Prithviraj Sukumaran",
      "Suraj Venjaramoodu"
    ],
    "director": "Lal Jr.",
    "genre": "Comedy",
    "youtube_video_id": "eHQ0rS2wx2Y",
    "duration_seconds": 7970,
    "accepted_english_answers": [
      "Driving Licence",
      "Driving License"
    ],
    "accepted_malayalam_answers": [
      "ഡ്രൈവിംഗ് ലൈസൻസ്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_199_uyare",
    "title": "Uyare",
    "original_title": "ഉയരെ",
    "release_year": 2019,
    "actors": [
      "Parvathy Thiruvothu",
      "Asif Ali",
      "Tovino Thomas"
    ],
    "director": "Manu Ashokan",
    "genre": "Family drama",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Uyare"
    ],
    "accepted_malayalam_answers": [
      "ഉയരെ"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_200_virus",
    "title": "Virus",
    "original_title": "വൈറസ്",
    "release_year": 2019,
    "actors": [
      "Kunchacko Boban",
      "Tovino Thomas",
      "Asif Ali",
      "Parvathy Thiruvothu"
    ],
    "director": "Aashiq Abu",
    "genre": "Thriller",
    "youtube_video_id": "ifRwfCnkPv8",
    "duration_seconds": 9097,
    "accepted_english_answers": [
      "Virus"
    ],
    "accepted_malayalam_answers": [
      "വൈറസ്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_201_mayaanadhi",
    "title": "Mayaanadhi",
    "original_title": "മായാനദി",
    "release_year": 2017,
    "actors": [
      "Tovino Thomas",
      "Aishwarya Lekshmi"
    ],
    "director": "Aashiq Abu",
    "genre": "Romance",
    "youtube_video_id": "NG4TsSd9MMI",
    "duration_seconds": 8125,
    "accepted_english_answers": [
      "Mayaanadhi",
      "Mayanadhi"
    ],
    "accepted_malayalam_answers": [
      "മായാനദി"
    ],
    "verification_status": "unavailable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": false
  },
  {
    "id": "mov_exp_202_guppy",
    "title": "Guppy",
    "original_title": "ഗപ്പി",
    "release_year": 2016,
    "actors": [
      "Chethan Jayalal",
      "Tovino Thomas",
      "Sreenivasan"
    ],
    "director": "Johnpaul George",
    "genre": "Family drama",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Guppy"
    ],
    "accepted_malayalam_answers": [
      "ഗപ്പി"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_203_godha",
    "title": "Godha",
    "original_title": "ഗോദ",
    "release_year": 2017,
    "actors": [
      "Tovino Thomas",
      "Wamiqa Gabbi",
      "Renji Panicker"
    ],
    "director": "Basil Joseph",
    "genre": "Comedy",
    "youtube_video_id": "KV5MqLdjJXc",
    "duration_seconds": 5356,
    "accepted_english_answers": [
      "Godha"
    ],
    "accepted_malayalam_answers": [
      "ഗോദ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_204_minnal_murali",
    "title": "Minnal Murali",
    "original_title": "മിന്നൽ മുരളി",
    "release_year": 2021,
    "actors": [
      "Tovino Thomas",
      "Guru Somasundaram"
    ],
    "director": "Basil Joseph",
    "genre": "Action",
    "youtube_video_id": "fFZx-tjB9V0",
    "duration_seconds": 8033,
    "accepted_english_answers": [
      "Minnal Murali"
    ],
    "accepted_malayalam_answers": [
      "മിന്നൽ മുരളി"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_205_thallumaala",
    "title": "Thallumaala",
    "original_title": "തല്ലുമാല",
    "release_year": 2022,
    "actors": [
      "Tovino Thomas",
      "Kalyani Priyadarshan",
      "Shine Tom Chacko"
    ],
    "director": "Khalid Rahman",
    "genre": "Action",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Thallumaala",
      "Thallumala"
    ],
    "accepted_malayalam_answers": [
      "തല്ലുമാല"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_206_2018",
    "title": "2018",
    "original_title": "2018",
    "release_year": 2023,
    "actors": [
      "Tovino Thomas",
      "Kunchacko Boban",
      "Asif Ali",
      "Vineeth Sreenivasan"
    ],
    "director": "Jude Anthany Joseph",
    "genre": "Thriller",
    "youtube_video_id": "NqgZ-_FzLPU",
    "duration_seconds": 8196,
    "accepted_english_answers": [
      "2018",
      "2018 Everyone Is a Hero"
    ],
    "accepted_malayalam_answers": [
      "2018"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_207_anjaam_pathiraa",
    "title": "Anjaam Pathiraa",
    "original_title": "അഞ്ചാം പാതിര",
    "release_year": 2020,
    "actors": [
      "Kunchacko Boban",
      "Sharaf U Dheen",
      "Unnimaya Prasad"
    ],
    "director": "Midhun Manuel Thomas",
    "genre": "Crime",
    "youtube_video_id": "pvfBAZxDmZs",
    "duration_seconds": 8542,
    "accepted_english_answers": [
      "Anjaam Pathiraa",
      "Anjam Pathira"
    ],
    "accepted_malayalam_answers": [
      "അഞ്ചാം പാതിര"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "none",
    "is_active": true
  },
  {
    "id": "mov_exp_208_romans",
    "title": "Romans",
    "original_title": "റോമൻസ്",
    "release_year": 2013,
    "actors": [
      "Kunchacko Boban",
      "Biju Menon",
      "Niveda Thomas"
    ],
    "director": "Boban Samuel",
    "genre": "Comedy",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Romans"
    ],
    "accepted_malayalam_answers": [
      "റോമൻസ്"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_209_ordinay",
    "title": "Ordinay",
    "original_title": "ഓർഡിനറി",
    "release_year": 2012,
    "actors": [
      "Kunchacko Boban",
      "Biju Menon",
      "Asif Ali"
    ],
    "director": "Sugeeth",
    "genre": "Comedy",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Ordinay",
      "Ordinary"
    ],
    "accepted_malayalam_answers": [
      "ഓർഡിനറി"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_210_nna_thaan_case_kodu",
    "title": "Nna Thaan Case Kodu",
    "original_title": "ന്നാ താൻ കേസ് കൊട്",
    "release_year": 2022,
    "actors": [
      "Kunchacko Boban",
      "Rajesh Madhavan"
    ],
    "director": "Ratheesh Balakrishnan Poduval",
    "genre": "Comedy",
    "youtube_video_id": "uahdKaQti0s",
    "duration_seconds": 8164,
    "accepted_english_answers": [
      "Nna Thaan Case Kodu",
      "Nna Than Case Kodu"
    ],
    "accepted_malayalam_answers": [
      "ന്നാ താൻ കേസ് കൊട്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_211_kettiyolaanu_ente_malakha",
    "title": "Kettiyolaanu Ente Malakha",
    "original_title": "കെട്ട്യോളാണെന്റെ മാലാഖ",
    "release_year": 2019,
    "actors": [
      "Asif Ali",
      "Veena Nandakumar"
    ],
    "director": "Nisam Basheer",
    "genre": "Family drama",
    "youtube_video_id": "z0fCtKfMdV0",
    "duration_seconds": 7997,
    "accepted_english_answers": [
      "Kettiyolaanu Ente Malakha",
      "Kettyolaanu Ente Malakha"
    ],
    "accepted_malayalam_answers": [
      "കെട്ട്യോളാണെന്റെ മാലാഖ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_212_honey_bee",
    "title": "Honey Bee",
    "original_title": "ഹണി ബീ",
    "release_year": 2013,
    "actors": [
      "Asif Ali",
      "Bhavana",
      "Lal"
    ],
    "director": "Lal Jr.",
    "genre": "Comedy",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Honey Bee"
    ],
    "accepted_malayalam_answers": [
      "ഹണി ബീ"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_213_b_tech",
    "title": "B Tech",
    "original_title": "ബി.ടെക്",
    "release_year": 2018,
    "actors": [
      "Asif Ali",
      "Anoop Menon",
      "Aparna Balamurali"
    ],
    "director": "Mridul Nair",
    "genre": "Comedy",
    "youtube_video_id": "XN-H3KmCvhk",
    "duration_seconds": 7170,
    "accepted_english_answers": [
      "B Tech",
      "BTech",
      "B.Tech"
    ],
    "accepted_malayalam_answers": [
      "ബി.ടെക്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "none",
    "is_active": true
  },
  {
    "id": "mov_exp_214_joseph",
    "title": "Joseph",
    "original_title": "ജോസഫ്",
    "release_year": 2018,
    "actors": [
      "Joju George",
      "Dileesh Pothan"
    ],
    "director": "M. Padmakumar",
    "genre": "Crime",
    "youtube_video_id": "Zhrau8ZfEr0",
    "duration_seconds": 8095,
    "accepted_english_answers": [
      "Joseph"
    ],
    "accepted_malayalam_answers": [
      "ജോസഫ്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_215_porinju_mariam_jose",
    "title": "Porinju Mariam Jose",
    "original_title": "പൊറിഞ്ചു മറിയം ജോസ്",
    "release_year": 2019,
    "actors": [
      "Joju George",
      "Nyla Usha",
      "Chemban Vinod Jose"
    ],
    "director": "Joshiy",
    "genre": "Action",
    "youtube_video_id": "noghRaX9RmQ",
    "duration_seconds": 8919,
    "accepted_english_answers": [
      "Porinju Mariam Jose"
    ],
    "accepted_malayalam_answers": [
      "പൊറിഞ്ചു മറിയം ജോസ്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_216_iratta",
    "title": "Iratta",
    "original_title": "ഇരട്ട",
    "release_year": 2023,
    "actors": [
      "Joju George",
      "Anjali",
      "Srinda"
    ],
    "director": "Rohit M. G. Krishnan",
    "genre": "Psychological thriller",
    "youtube_video_id": "6ynFKKeh-1c",
    "duration_seconds": 7628,
    "accepted_english_answers": [
      "Iratta"
    ],
    "accepted_malayalam_answers": [
      "ഇരട്ട"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_217_pulimurugan",
    "title": "Pulimurugan",
    "original_title": "പുലിമുരുകൻ",
    "release_year": 2016,
    "actors": [
      "Mohanlal",
      "Kamalini Mukherjee",
      "Jagapathi Babu"
    ],
    "director": "Vysakh",
    "genre": "Action",
    "youtube_video_id": "DjBcBM_5MhQ",
    "duration_seconds": 9646,
    "accepted_english_answers": [
      "Pulimurugan"
    ],
    "accepted_malayalam_answers": [
      "പുലിമുരുകൻ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_218_oppam",
    "title": "Oppam",
    "original_title": "ഒപ്പം",
    "release_year": 2016,
    "actors": [
      "Mohanlal",
      "Samuthirakani",
      "Anusree"
    ],
    "director": "Priyadarshan",
    "genre": "Crime",
    "youtube_video_id": "9yQMrkaTrBs",
    "duration_seconds": 8887,
    "accepted_english_answers": [
      "Oppam"
    ],
    "accepted_malayalam_answers": [
      "ഒപ്പം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_219_munthirivallikal_thalirkkumb",
    "title": "Munthirivallikal Thalirkkumbol",
    "original_title": "മുന്തിരിവള്ളികൾ തളിർക്കുമ്പോൾ",
    "release_year": 2017,
    "actors": [
      "Mohanlal",
      "Meena",
      "Anoop Menon"
    ],
    "director": "Jibu Jacob",
    "genre": "Family drama",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Munthirivallikal Thalirkkumbol"
    ],
    "accepted_malayalam_answers": [
      "മുന്തിരിവള്ളികൾ തളിർക്കുമ്പോൾ"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_220_spirit",
    "title": "Spirit",
    "original_title": "സ്പിരിറ്റ്",
    "release_year": 2012,
    "actors": [
      "Mohanlal",
      "Kaniha",
      "Shankar Ramakrishnan"
    ],
    "director": "Ranjith",
    "genre": "Family drama",
    "youtube_video_id": "qnumRvim-sA",
    "duration_seconds": 8357,
    "accepted_english_answers": [
      "Spirit"
    ],
    "accepted_malayalam_answers": [
      "സ്പിരിറ്റ്"
    ],
    "verification_status": "unavailable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": false
  },
  {
    "id": "mov_exp_221_run_baby_run",
    "title": "Run Baby Run",
    "original_title": "റൺ ബേബി റൺ",
    "release_year": 2012,
    "actors": [
      "Mohanlal",
      "Amala Paul"
    ],
    "director": "Joshiy",
    "genre": "Thriller",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Run Baby Run"
    ],
    "accepted_malayalam_answers": [
      "റൺ ബേബി റൺ"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_222_grandmaster",
    "title": "Grandmaster",
    "original_title": "ഗ്രാൻഡ്മാസ്റ്റർ",
    "release_year": 2012,
    "actors": [
      "Mohanlal",
      "Narain",
      "Priyamani"
    ],
    "director": "B. Unnikrishnan",
    "genre": "Mystery",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Grandmaster"
    ],
    "accepted_malayalam_answers": [
      "ഗ്രാൻഡ്മാസ്റ്റർ"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_223_drishyam_2",
    "title": "Drishyam 2",
    "original_title": "ദൃശ്യം 2",
    "release_year": 2021,
    "actors": [
      "Mohanlal",
      "Meena",
      "Murali Gopy"
    ],
    "director": "Jeethu Joseph",
    "genre": "Thriller",
    "youtube_video_id": "CUKCIN4Ym3c",
    "duration_seconds": 9196,
    "accepted_english_answers": [
      "Drishyam 2"
    ],
    "accepted_malayalam_answers": [
      "ദൃശ്യം 2"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_224_bheeshma_parvam",
    "title": "Bheeshma Parvam",
    "original_title": "ഭീഷ്മപർവ്വം",
    "release_year": 2022,
    "actors": [
      "Mammootty",
      "Soubin Shahir",
      "Sreenath Bhasi"
    ],
    "director": "Amal Neerad",
    "genre": "Action",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Bheeshma Parvam"
    ],
    "accepted_malayalam_answers": [
      "ഭീഷ്മപർവ്വം"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_225_kannur_squad",
    "title": "Kannur Squad",
    "original_title": "കണ്ണൂർ സ്ക്വാഡ്",
    "release_year": 2023,
    "actors": [
      "Mammootty",
      "Rony David Raj",
      "Azees Nedumangad"
    ],
    "director": "Roby Varghese Raj",
    "genre": "Crime",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Kannur Squad"
    ],
    "accepted_malayalam_answers": [
      "കണ്ണൂർ സ്ക്വാഡ്"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_226_nanpakal_nerathu_mayakkam",
    "title": "Nanpakal Nerathu Mayakkam",
    "original_title": "നൻപകൽ നേരത്ത് മയക്കം",
    "release_year": 2022,
    "actors": [
      "Mammootty",
      "Ramya Pandian"
    ],
    "director": "Lijo Jose Pellissery",
    "genre": "Family drama",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Nanpakal Nerathu Mayakkam"
    ],
    "accepted_malayalam_answers": [
      "നൻപകൽ നേരത്ത് മയക്കം"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_227_kaathal_the_core",
    "title": "Kaathal - The Core",
    "original_title": "കാതൽ – ദി കോർ",
    "release_year": 2023,
    "actors": [
      "Mammootty",
      "Jyothika"
    ],
    "director": "Jeo Baby",
    "genre": "Family drama",
    "youtube_video_id": "QRxKPcglf-Y",
    "duration_seconds": 6722,
    "accepted_english_answers": [
      "Kaathal - The Core",
      "Kaathal",
      "Kaathal The Core"
    ],
    "accepted_malayalam_answers": [
      "കാതൽ – ദി കോർ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_228_bramayugam",
    "title": "Bramayugam",
    "original_title": "ഭ്രമയുഗം",
    "release_year": 2024,
    "actors": [
      "Mammootty",
      "Arjun Ashokan",
      "Sidharth Bharathan"
    ],
    "director": "Rahul Sadasivan",
    "genre": "Horror",
    "youtube_video_id": "_O9UFMx4JCw",
    "duration_seconds": 7293,
    "accepted_english_answers": [
      "Bramayugam"
    ],
    "accepted_malayalam_answers": [
      "ഭ്രമയുഗം"
    ],
    "verification_status": "unavailable",
    "subtitle_status": "none",
    "is_active": false
  },
  {
    "id": "mov_exp_229_rorschach",
    "title": "Rorschach",
    "original_title": "റോഷാക്ക്",
    "release_year": 2022,
    "actors": [
      "Mammootty",
      "Sharaf U Dheen",
      "Bindu Panicker"
    ],
    "director": "Nisam Basheer",
    "genre": "Psychological thriller",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Rorschach"
    ],
    "accepted_malayalam_answers": [
      "റോഷാക്ക്"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_230_pathemari",
    "title": "Pathemari",
    "original_title": "പത്തേമാരി",
    "release_year": 2015,
    "actors": [
      "Mammootty",
      "Jewel Mary",
      "Sreenivasan"
    ],
    "director": "Salim Ahamed",
    "genre": "Family drama",
    "youtube_video_id": "MtJuOt-JNsQ",
    "duration_seconds": 6785,
    "accepted_english_answers": [
      "Pathemari"
    ],
    "accepted_malayalam_answers": [
      "പത്തേമാരി"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_231_munnariyippu",
    "title": "Munnariyippu",
    "original_title": "മുന്നറിയിപ്പ്",
    "release_year": 2014,
    "actors": [
      "Mammootty",
      "Aparna Gopinath"
    ],
    "director": "Venu",
    "genre": "Psychological thriller",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Munnariyippu"
    ],
    "accepted_malayalam_answers": [
      "മുന്നറിയിപ്പ്"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_232_varshangalkku_shesham",
    "title": "Varshangalkku Shesham",
    "original_title": "ഭാവന",
    "release_year": 2013,
    "actors": [
      "Mammootty",
      "Nedumudi Venu",
      "Biju Menon"
    ],
    "director": "Lal Jose",
    "genre": "Family drama",
    "youtube_video_id": "60KhZieen3w",
    "duration_seconds": 9854,
    "accepted_english_answers": [
      "Varshangalkku Shesham",
      "Immanuel"
    ],
    "accepted_malayalam_answers": [
      "ഭാവന"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_233_ramaleela",
    "title": "Ramaleela",
    "original_title": "രാമലീല",
    "release_year": 2017,
    "actors": [
      "Dileep",
      "Prayaga Martin",
      "Mukesh"
    ],
    "director": "Arun Gopy",
    "genre": "Political drama",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Ramaleela"
    ],
    "accepted_malayalam_answers": [
      "രാമലീല"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_234_ring_master",
    "title": "Ring Master",
    "original_title": "റിംഗ് മാസ്റ്റർ",
    "release_year": 2014,
    "actors": [
      "Dileep",
      "Honey Rose",
      "Keerthy Suresh"
    ],
    "director": "Rafi",
    "genre": "Comedy",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Ring Master"
    ],
    "accepted_malayalam_answers": [
      "റിംഗ് മാസ്റ്റർ"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_235_sound_thoma",
    "title": "Sound Thoma",
    "original_title": "സൗണ്ട് തോമ",
    "release_year": 2013,
    "actors": [
      "Dileep",
      "Namitha Pramod",
      "Mukesh"
    ],
    "director": "Vysakh",
    "genre": "Comedy",
    "youtube_video_id": "vw6Fj_gV74I",
    "duration_seconds": 9162,
    "accepted_english_answers": [
      "Sound Thoma"
    ],
    "accepted_malayalam_answers": [
      "സൗണ്ട് തോമ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_236_king_liar",
    "title": "King Liar",
    "original_title": "കിംഗ് ലയർ",
    "release_year": 2016,
    "actors": [
      "Dileep",
      "Madonna Sebastian",
      "Lal"
    ],
    "director": "Lal",
    "genre": "Comedy",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "King Liar"
    ],
    "accepted_malayalam_answers": [
      "കിംഗ് ലയർ"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_237_njan_marykutty",
    "title": "Njan Marykutty",
    "original_title": "ഞാൻ മേരിക്കുട്ടി",
    "release_year": 2018,
    "actors": [
      "Jayasurya",
      "Jewel Mary"
    ],
    "director": "Ranjith Sankar",
    "genre": "Family drama",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Njan Marykutty"
    ],
    "accepted_malayalam_answers": [
      "ഞാൻ മേരിക്കുട്ടി"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_238_punyalan_agarbattis",
    "title": "Punyalan Agarbattis",
    "original_title": "പുണ്യാളൻ അഗർബത്തീസ്",
    "release_year": 2013,
    "actors": [
      "Jayasurya",
      "Nyla Usha",
      "Aju Varghese"
    ],
    "director": "Ranjith Sankar",
    "genre": "Comedy",
    "youtube_video_id": "FTIxJfgK1ig",
    "duration_seconds": 6896,
    "accepted_english_answers": [
      "Punyalan Agarbattis"
    ],
    "accepted_malayalam_answers": [
      "പുണ്യാളൻ അഗർബത്തീസ്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_239_su_su_sudhi_vathmeekam",
    "title": "Su.. Su... Sudhi Vathmeekam",
    "original_title": "സു.. സു... സുധി വാത്മീകം",
    "release_year": 2015,
    "actors": [
      "Jayasurya",
      "Shivada"
    ],
    "director": "Ranjith Sankar",
    "genre": "Family drama",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Su.. Su... Sudhi Vathmeekam",
      "Su Su Sudhi Vathmeekam"
    ],
    "accepted_malayalam_answers": [
      "സു.. സു... സുധി വാത്മീകം"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_240_aadu",
    "title": "Aadu",
    "original_title": "ആട്",
    "release_year": 2015,
    "actors": [
      "Jayasurya",
      "Vinayakan",
      "Sunny Wayne"
    ],
    "director": "Midhun Manuel Thomas",
    "genre": "Comedy",
    "youtube_video_id": "auBPBsIn8fg",
    "duration_seconds": 7257,
    "accepted_english_answers": [
      "Aadu",
      "Aadu Oru Bheegara Jeevi Aanu"
    ],
    "accepted_malayalam_answers": [
      "ആട്"
    ],
    "verification_status": "unavailable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": false
  },
  {
    "id": "mov_exp_241_aadu_2",
    "title": "Aadu 2",
    "original_title": "ആട് 2",
    "release_year": 2017,
    "actors": [
      "Jayasurya",
      "Vinayakan",
      "Dharmajan Bolgatty"
    ],
    "director": "Midhun Manuel Thomas",
    "genre": "Comedy",
    "youtube_video_id": "ibw3-fIrgbY",
    "duration_seconds": 9168,
    "accepted_english_answers": [
      "Aadu 2"
    ],
    "accepted_malayalam_answers": [
      "ആട് 2"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_242_panchavarnathatha",
    "title": "Panchavarnathatha",
    "original_title": "പഞ്ചവർണ്ണതത്ത",
    "release_year": 2018,
    "actors": [
      "Jayaram",
      "Kunchacko Boban",
      "Anusree"
    ],
    "director": "Ramesh Pisharody",
    "genre": "Comedy",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Panchavarnathatha"
    ],
    "accepted_malayalam_answers": [
      "പഞ്ചവർണ്ണതത്ത"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_243_aadupuliyattam",
    "title": "Aadupuliyattam",
    "original_title": "ആടുപുലിയാട്ടം",
    "release_year": 2016,
    "actors": [
      "Jayaram",
      "Ramya Krishnan"
    ],
    "director": "Kannan Thamarakkulam",
    "genre": "Horror",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Aadupuliyattam"
    ],
    "accepted_malayalam_answers": [
      "ആടുപുലിയാട്ടം"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_244_paappi_appacha",
    "title": "Paappi Appacha",
    "original_title": "പാപ്പി അപ്പച്ചാ",
    "release_year": 2010,
    "actors": [
      "Dileep",
      "Kavya Madhavan",
      "Innocent"
    ],
    "director": "Mamas K. Chandran",
    "genre": "Comedy",
    "youtube_video_id": "u3qX_vR6ySU",
    "duration_seconds": 9069,
    "accepted_english_answers": [
      "Paappi Appacha",
      "Pappi Appacha"
    ],
    "accepted_malayalam_answers": [
      "പാപ്പി അപ്പച്ചാ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_245_casanovva",
    "title": "Casanovva",
    "original_title": "കാസനോവ",
    "release_year": 2012,
    "actors": [
      "Mohanlal",
      "Shriya Saran"
    ],
    "director": "Rosshan Andrrews",
    "genre": "Action",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Casanovva"
    ],
    "accepted_malayalam_answers": [
      "കാസനോവ"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_246_china_town",
    "title": "China Town",
    "original_title": "ചൈന ടൗൺ",
    "release_year": 2011,
    "actors": [
      "Mohanlal",
      "Dileep",
      "Jayaram"
    ],
    "director": "Rafi Mecartin",
    "genre": "Comedy",
    "youtube_video_id": "kj8DOdBb6eA",
    "duration_seconds": 8982,
    "accepted_english_answers": [
      "China Town"
    ],
    "accepted_malayalam_answers": [
      "ചൈന ടൗൺ"
    ],
    "verification_status": "unavailable",
    "subtitle_status": "none",
    "is_active": false
  },
  {
    "id": "mov_exp_247_christian_brothers",
    "title": "Christian Brothers",
    "original_title": "ക്രിസ്ത്യൻ ബ്രദേഴ്സ്",
    "release_year": 2011,
    "actors": [
      "Mohanlal",
      "Dileep",
      "Suresh Gopi",
      "Sarathkumar"
    ],
    "director": "Joshiy",
    "genre": "Action",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Christian Brothers"
    ],
    "accepted_malayalam_answers": [
      "ക്രിസ്ത്യൻ ബ്രദേഴ്സ്"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_248_paappan",
    "title": "Paappan",
    "original_title": "പാപ്പൻ",
    "release_year": 2022,
    "actors": [
      "Suresh Gopi",
      "Gokul Suresh",
      "Neeta Pillai"
    ],
    "director": "Joshiy",
    "genre": "Crime",
    "youtube_video_id": "-mTrNdQtWMs",
    "duration_seconds": 9757,
    "accepted_english_answers": [
      "Paappan",
      "Pappan"
    ],
    "accepted_malayalam_answers": [
      "പാപ്പൻ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_249_garudan",
    "title": "Garudan",
    "original_title": "ഗരുഡൻ",
    "release_year": 2023,
    "actors": [
      "Suresh Gopi",
      "Biju Menon"
    ],
    "director": "Arun Varma",
    "genre": "Thriller",
    "youtube_video_id": "7Ysj3UqPrhE",
    "duration_seconds": 8247,
    "accepted_english_answers": [
      "Garudan"
    ],
    "accepted_malayalam_answers": [
      "ഗരുഡൻ"
    ],
    "verification_status": "unavailable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": false
  },
  {
    "id": "mov_exp_250_varane_avashyamund",
    "title": "Varane Avashyamund",
    "original_title": "വരനെ ആവശ്യമുണ്ട്",
    "release_year": 2020,
    "actors": [
      "Suresh Gopi",
      "Shobana",
      "Dulquer Salmaan",
      "Kalyani Priyadarshan"
    ],
    "director": "Anoop Sathyan",
    "genre": "Family drama",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Varane Avashyamund"
    ],
    "accepted_malayalam_answers": [
      "വരനെ ആവശ്യമുണ്ട്"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_251_kaduva",
    "title": "Kaduva",
    "original_title": "കടുവ",
    "release_year": 2022,
    "actors": [
      "Prithviraj Sukumaran",
      "Vivek Oberoi",
      "Samyuktha"
    ],
    "director": "Shaji Kailas",
    "genre": "Action",
    "youtube_video_id": "AZ9BnSAJbto",
    "duration_seconds": 7749,
    "accepted_english_answers": [
      "Kaduva"
    ],
    "accepted_malayalam_answers": [
      "കടുവ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_252_jana_gana_mana",
    "title": "Jana Gana Mana",
    "original_title": "ജന ഗണ മന",
    "release_year": 2022,
    "actors": [
      "Prithviraj Sukumaran",
      "Suraj Venjaramoodu"
    ],
    "director": "Dijo Jose Antony",
    "genre": "Political drama",
    "youtube_video_id": "vEj96UfmK90",
    "duration_seconds": 8924,
    "accepted_english_answers": [
      "Jana Gana Mana"
    ],
    "accepted_malayalam_answers": [
      "ജന ഗണ മന"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_253_aadujeevitham",
    "title": "Aadujeevitham",
    "original_title": "ആടുജീവിതം",
    "release_year": 2024,
    "actors": [
      "Prithviraj Sukumaran",
      "Amala Paul"
    ],
    "director": "Blessy",
    "genre": "Family drama",
    "youtube_video_id": "-JGEBjY23AI",
    "duration_seconds": 6619,
    "accepted_english_answers": [
      "Aadujeevitham",
      "The Goat Life",
      "Aadujeevitham The Goat Life"
    ],
    "accepted_malayalam_answers": [
      "ആടുജീവിതം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "none",
    "is_active": true
  },
  {
    "id": "mov_exp_254_bro_daddy",
    "title": "Bro Daddy",
    "original_title": "ബ്രോ ഡാഡി",
    "release_year": 2022,
    "actors": [
      "Mohanlal",
      "Prithviraj Sukumaran",
      "Kalyani Priyadarshan"
    ],
    "director": "Prithviraj Sukumaran",
    "genre": "Comedy",
    "youtube_video_id": "ogiqBZWcwN4",
    "duration_seconds": 6421,
    "accepted_english_answers": [
      "Bro Daddy"
    ],
    "accepted_malayalam_answers": [
      "ബ്രോ ഡാഡി"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_255_neru",
    "title": "Neru",
    "original_title": "നേര്",
    "release_year": 2023,
    "actors": [
      "Mohanlal",
      "Anaswara Rajan",
      "Priyamani"
    ],
    "director": "Jeethu Joseph",
    "genre": "Family drama",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Neru"
    ],
    "accepted_malayalam_answers": [
      "നേര്"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_256_manjummel_boys",
    "title": "Manjummel Boys",
    "original_title": "മഞ്ഞുമ്മൽ ബോയ്സ്",
    "release_year": 2024,
    "actors": [
      "Soubin Shahir",
      "Sreenath Bhasi",
      "Balu Varghese"
    ],
    "director": "Chidambaram",
    "genre": "Thriller",
    "youtube_video_id": "gZbsI9vVUVY",
    "duration_seconds": 6493,
    "accepted_english_answers": [
      "Manjummel Boys"
    ],
    "accepted_malayalam_answers": [
      "മഞ്ഞുമ്മൽ ബോയ്സ്"
    ],
    "verification_status": "unavailable",
    "subtitle_status": "none",
    "is_active": false
  },
  {
    "id": "mov_exp_257_premalu",
    "title": "Premalu",
    "original_title": "പ്രേമലു",
    "release_year": 2024,
    "actors": [
      "Naslen",
      "Mamitha Baiju"
    ],
    "director": "Girish A. D.",
    "genre": "Romance",
    "youtube_video_id": "UJnRbGCwvXk",
    "duration_seconds": 7739,
    "accepted_english_answers": [
      "Premalu"
    ],
    "accepted_malayalam_answers": [
      "പ്രേമലു"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_258_jaya_jaya_jaya_jaya_hey",
    "title": "Jaya Jaya Jaya Jaya Hey",
    "original_title": "ജയ ജയ ജയ ജയ ഹേ",
    "release_year": 2022,
    "actors": [
      "Basil Joseph",
      "Darshana Rajendran"
    ],
    "director": "Vipin Das",
    "genre": "Comedy",
    "youtube_video_id": "i_LKUdF_nVc",
    "duration_seconds": 7817,
    "accepted_english_answers": [
      "Jaya Jaya Jaya Jaya Hey",
      "Jaya Jaya Jaya Hey"
    ],
    "accepted_malayalam_answers": [
      "ജയ ജയ ജയ ജയ ഹേ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_259_romancham",
    "title": "Romancham",
    "original_title": "രോമാഞ്ചം",
    "release_year": 2023,
    "actors": [
      "Soubin Shahir",
      "Arjun Ashokan",
      "Sajin Gopu"
    ],
    "director": "Jithu Madhavan",
    "genre": "Horror",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Romancham"
    ],
    "accepted_malayalam_answers": [
      "രോമാഞ്ചം"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_260_guruvayoor_ambalanadayil",
    "title": "Guruvayoor Ambalanadayil",
    "original_title": "ഗുരുവായൂർ അമ്പലനടയിൽ",
    "release_year": 2024,
    "actors": [
      "Prithviraj Sukumaran",
      "Basil Joseph",
      "Nikhila Vimal"
    ],
    "director": "Vipin Das",
    "genre": "Comedy",
    "youtube_video_id": "TOVZGuI0AQQ",
    "duration_seconds": 7573,
    "accepted_english_answers": [
      "Guruvayoor Ambalanadayil"
    ],
    "accepted_malayalam_answers": [
      "ഗുരുവായൂർ അമ്പലനടയിൽ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_261_kishkindha_kaandam",
    "title": "Kishkindha Kaandam",
    "original_title": "കിഷ്കിന്ധാ കാണ്ഡം",
    "release_year": 2024,
    "actors": [
      "Asif Ali",
      "Vijayaraghavan",
      "Aparna Balamurali"
    ],
    "director": "Dinjith Ayyathan",
    "genre": "Mystery",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Kishkindha Kaandam",
      "Kishkindha Kandam"
    ],
    "accepted_malayalam_answers": [
      "കിഷ്കിന്ധാ കാണ്ഡം"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_262_thalavan",
    "title": "Thalavan",
    "original_title": "തലവൻ",
    "release_year": 2024,
    "actors": [
      "Biju Menon",
      "Asif Ali"
    ],
    "director": "Jis Joy",
    "genre": "Crime",
    "youtube_video_id": "-ZKtjiIdVfQ",
    "duration_seconds": 7845,
    "accepted_english_answers": [
      "Thalavan"
    ],
    "accepted_malayalam_answers": [
      "തലവൻ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "none",
    "is_active": true
  },
  {
    "id": "mov_exp_263_arm",
    "title": "Arm",
    "original_title": "എ.ആർ.എം.",
    "release_year": 2024,
    "actors": [
      "Tovino Thomas",
      "Krithi Shetty",
      "Aishwarya Rajesh"
    ],
    "director": "Jithin Laal",
    "genre": "Action",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Arm",
      "Ajayante Randam Moshanam",
      "ARM"
    ],
    "accepted_malayalam_answers": [
      "എ.ആർ.എം."
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_264_sookshmadarshini",
    "title": "Sookshmadarshini",
    "original_title": "സൂക്ഷ്മദർശിനി",
    "release_year": 2024,
    "actors": [
      "Nazriya Nazim",
      "Basil Joseph"
    ],
    "director": "M. C. Jithin",
    "genre": "Mystery",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Sookshmadarshini"
    ],
    "accepted_malayalam_answers": [
      "സൂക്ഷ്മദർശിനി"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_265_pani",
    "title": "Pani",
    "original_title": "പണി",
    "release_year": 2024,
    "actors": [
      "Joju George",
      "Abhinaya",
      "Sagar Surya"
    ],
    "director": "Joju George",
    "genre": "Thriller",
    "youtube_video_id": "GgQREK593TQ",
    "duration_seconds": 6911,
    "accepted_english_answers": [
      "Pani"
    ],
    "accepted_malayalam_answers": [
      "പണി"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_266_bougainvillea",
    "title": "Bougainvillea",
    "original_title": "ബോഗെയ്ൻവില്ല",
    "release_year": 2024,
    "actors": [
      "Kunchacko Boban",
      "Jyothirmayi",
      "Fahadh Faasil"
    ],
    "director": "Amal Neerad",
    "genre": "Psychological thriller",
    "youtube_video_id": "fWLuuEQ8Tbw",
    "duration_seconds": 8206,
    "accepted_english_answers": [
      "Bougainvillea"
    ],
    "accepted_malayalam_answers": [
      "ബോഗെയ്ൻവില്ല"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_267_aattam",
    "title": "Aattam",
    "original_title": "ആട്ടം",
    "release_year": 2023,
    "actors": [
      "Vinay Forrt",
      "Zarin Shihab",
      "Kalabhavan Shajohn"
    ],
    "director": "Anand Ekarshi",
    "genre": "Mystery",
    "youtube_video_id": "BhVFD8YWt3U",
    "duration_seconds": 8159,
    "accepted_english_answers": [
      "Aattam"
    ],
    "accepted_malayalam_answers": [
      "ആട്ടം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_268_falimy",
    "title": "Falimy",
    "original_title": "ഫാലിമി",
    "release_year": 2023,
    "actors": [
      "Basil Joseph",
      "Jagadish",
      "Manju Pillai"
    ],
    "director": "Nithish Sahadev",
    "genre": "Comedy",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Falimy"
    ],
    "accepted_malayalam_answers": [
      "ഫാലിമി"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_269_jan_e_man",
    "title": "Jan.E.Man",
    "original_title": "ജാൻ.എ.മൻ",
    "release_year": 2021,
    "actors": [
      "Basil Joseph",
      "Arjun Ashokan",
      "Balu Varghese"
    ],
    "director": "Chidambaram",
    "genre": "Comedy",
    "youtube_video_id": "ZaqSRRLD9ho",
    "duration_seconds": 8341,
    "accepted_english_answers": [
      "Jan.E.Man",
      "Jan E Man"
    ],
    "accepted_malayalam_answers": [
      "ജാൻ.എ.മൻ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_270_home",
    "title": "Home",
    "original_title": "#ഹോം",
    "release_year": 2021,
    "actors": [
      "Indrans",
      "Sreenath Bhasi",
      "Naslen"
    ],
    "director": "Rojin Thomas",
    "genre": "Family drama",
    "youtube_video_id": "WOWwbwcfyHs",
    "duration_seconds": 5416,
    "accepted_english_answers": [
      "Home",
      "#Home"
    ],
    "accepted_malayalam_answers": [
      "#ഹോം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_271_the_great_indian_kitchen",
    "title": "The Great Indian Kitchen",
    "original_title": "ദി ഗ്രേറ്റ് ഇന്ത്യൻ കിച്ചൺ",
    "release_year": 2021,
    "actors": [
      "Nimisha Sajayan",
      "Suraj Venjaramoodu"
    ],
    "director": "Jeo Baby",
    "genre": "Family drama",
    "youtube_video_id": "sYyfxVAPdTo",
    "duration_seconds": 6052,
    "accepted_english_answers": [
      "The Great Indian Kitchen",
      "Great Indian Kitchen"
    ],
    "accepted_malayalam_answers": [
      "ദി ഗ്രേറ്റ് ഇന്ത്യൻ കിച്ചൺ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_272_kappela",
    "title": "Kappela",
    "original_title": "കപ്പേള",
    "release_year": 2020,
    "actors": [
      "Anna Ben",
      "Sreenath Bhasi",
      "Roshan Mathew"
    ],
    "director": "Muhammad Musthafa",
    "genre": "Thriller",
    "youtube_video_id": "RAo85PtjlZk",
    "duration_seconds": 6694,
    "accepted_english_answers": [
      "Kappela"
    ],
    "accepted_malayalam_answers": [
      "കപ്പേള"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_273_forensic",
    "title": "Forensic",
    "original_title": "ഫോറൻസിക്",
    "release_year": 2020,
    "actors": [
      "Tovino Thomas",
      "Mamta Mohandas"
    ],
    "director": "Akhil Paul",
    "genre": "Crime",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Forensic"
    ],
    "accepted_malayalam_answers": [
      "ഫോറൻസിക്"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_274_c_u_soon",
    "title": "C U Soon",
    "original_title": "സി യു സൂൺ",
    "release_year": 2020,
    "actors": [
      "Fahadh Faasil",
      "Roshan Mathew",
      "Darshana Rajendran"
    ],
    "director": "Mahesh Narayanan",
    "genre": "Mystery",
    "youtube_video_id": "L78rQr6FY0Y",
    "duration_seconds": 7745,
    "accepted_english_answers": [
      "C U Soon",
      "See You Soon"
    ],
    "accepted_malayalam_answers": [
      "സി യു സൂൺ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_275_hridayam",
    "title": "Hridayam",
    "original_title": "ഹൃദയം",
    "release_year": 2022,
    "actors": [
      "Pranav Mohanlal",
      "Kalyani Priyadarshan",
      "Darshana Rajendran"
    ],
    "director": "Vineeth Sreenivasan",
    "genre": "Romance",
    "youtube_video_id": "fXXkQITuKB8",
    "duration_seconds": 6210,
    "accepted_english_answers": [
      "Hridayam"
    ],
    "accepted_malayalam_answers": [
      "ഹൃദയം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_276_thanneer_mathan_dinangal",
    "title": "Thanneer Mathan Dinangal",
    "original_title": "തണ്ണീർ മത്തൻ ദിനങ്ങൾ",
    "release_year": 2019,
    "actors": [
      "Mathew Thomas",
      "Naslen",
      "Vineeth Sreenivasan"
    ],
    "director": "Girish A. D.",
    "genre": "Comedy",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Thanneer Mathan Dinangal"
    ],
    "accepted_malayalam_answers": [
      "തണ്ണീർ മത്തൻ ദിനങ്ങൾ"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_277_super_sharanya",
    "title": "Super Sharanya",
    "original_title": "സൂപ്പർ ശരണ്യ",
    "release_year": 2022,
    "actors": [
      "Anaswara Rajan",
      "Arjun Ashokan",
      "Mamitha Baiju"
    ],
    "director": "Girish A. D.",
    "genre": "Comedy",
    "youtube_video_id": "yGLf-suKCf8",
    "duration_seconds": 8792,
    "accepted_english_answers": [
      "Super Sharanya"
    ],
    "accepted_malayalam_answers": [
      "സൂപ്പർ ശരണ്യ"
    ],
    "verification_status": "unavailable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": false
  },
  {
    "id": "mov_exp_278_mukundan_unni_associates",
    "title": "Mukundan Unni Associates",
    "original_title": "മുകുന്ദൻ ഉണ്ണി അസോസിയേറ്റ്സ്",
    "release_year": 2022,
    "actors": [
      "Vineeth Sreenivasan",
      "Suraj Venjaramoodu"
    ],
    "director": "Abhinav Sunder Nayak",
    "genre": "Comedy",
    "youtube_video_id": "wPWgdYbl9Hg",
    "duration_seconds": 7362,
    "accepted_english_answers": [
      "Mukundan Unni Associates"
    ],
    "accepted_malayalam_answers": [
      "മുകുന്ദൻ ഉണ്ണി അസോസിയേറ്റ്സ്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_279_rdx",
    "title": "Rdx",
    "original_title": "ആർ.ഡി.എക്സ്",
    "release_year": 2023,
    "actors": [
      "Shane Nigam",
      "Antony Varghese",
      "Neeraj Madhav"
    ],
    "director": "Nahas Hidayath",
    "genre": "Action",
    "youtube_video_id": "NX5CJ-TBgTU",
    "duration_seconds": 9009,
    "accepted_english_answers": [
      "Rdx",
      "RDX",
      "RDX Robert Dony Xavier"
    ],
    "accepted_malayalam_answers": [
      "ആർ.ഡി.എക്സ്"
    ],
    "verification_status": "unavailable",
    "subtitle_status": "none",
    "is_active": false
  },
  {
    "id": "mov_exp_280_pachuvum_athbutha_vilakkum",
    "title": "Pachuvum Athbutha Vilakkum",
    "original_title": "പാച്ചുവും അത്ഭുത വിളക്കും",
    "release_year": 2023,
    "actors": [
      "Fahadh Faasil",
      "Anjana Jayaprakash"
    ],
    "director": "Akhil Sathyan",
    "genre": "Comedy",
    "youtube_video_id": "VbXVJpSuKsg",
    "duration_seconds": 7494,
    "accepted_english_answers": [
      "Pachuvum Athbutha Vilakkum"
    ],
    "accepted_malayalam_answers": [
      "പാച്ചുവും അത്ഭുത വിളക്കും"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_281_kala",
    "title": "Kala",
    "original_title": "കള",
    "release_year": 2021,
    "actors": [
      "Tovino Thomas",
      "Sumesh Moor"
    ],
    "director": "Rohith V. S.",
    "genre": "Thriller",
    "youtube_video_id": "jxQK5dBbf5E",
    "duration_seconds": 7598,
    "accepted_english_answers": [
      "Kala"
    ],
    "accepted_malayalam_answers": [
      "കള"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_282_kaanekkaane",
    "title": "Kaanekkaane",
    "original_title": "കാണെക്കാണെ",
    "release_year": 2021,
    "actors": [
      "Tovino Thomas",
      "Suraj Venjaramoodu",
      "Aishwarya Lekshmi"
    ],
    "director": "Manu Ashokan",
    "genre": "Thriller",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Kaanekkaane",
      "Kaanekkane"
    ],
    "accepted_malayalam_answers": [
      "കാണെക്കാണെ"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_283_bhoothakaalam",
    "title": "Bhoothakaalam",
    "original_title": "ഭൂതകാലം",
    "release_year": 2022,
    "actors": [
      "Shane Nigam",
      "Revathi"
    ],
    "director": "Rahul Sadasivan",
    "genre": "Horror",
    "youtube_video_id": "Y_lGCNSz_uQ",
    "duration_seconds": 6964,
    "accepted_english_answers": [
      "Bhoothakaalam",
      "Bhoothakalam"
    ],
    "accepted_malayalam_answers": [
      "ഭൂതകാലം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_284_ela_veezha_poonchira",
    "title": "Ela Veezha Poonchira",
    "original_title": "ഇലവീഴാപൂഞ്ചിറ",
    "release_year": 2022,
    "actors": [
      "Soubin Shahir",
      "Sudhi Koppa"
    ],
    "director": "Shahi Kabir",
    "genre": "Crime",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Ela Veezha Poonchira"
    ],
    "accepted_malayalam_answers": [
      "ഇലവീഴാപൂഞ്ചിറ"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_285_puzhu",
    "title": "Puzhu",
    "original_title": "പുഴു",
    "release_year": 2022,
    "actors": [
      "Mammootty",
      "Parvathy Thiruvothu"
    ],
    "director": "Ratheena PT",
    "genre": "Psychological thriller",
    "youtube_video_id": "ff3yWIkseS4",
    "duration_seconds": 6908,
    "accepted_english_answers": [
      "Puzhu"
    ],
    "accepted_malayalam_answers": [
      "പുഴു"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_286_saudi_vellakka",
    "title": "Saudi Vellakka",
    "original_title": "സൗദി വെള്ളക്ക",
    "release_year": 2022,
    "actors": [
      "Devi Varma",
      "Lukman Avaran",
      "Binu Pappu"
    ],
    "director": "Tharun Moorthy",
    "genre": "Family drama",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Saudi Vellakka"
    ],
    "accepted_malayalam_answers": [
      "സൗദി വെള്ളക്ക"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_287_operation_java",
    "title": "Operation Java",
    "original_title": "ഓപ്പറേഷൻ ജാവ",
    "release_year": 2021,
    "actors": [
      "Balu Varghese",
      "Lukman Avaran",
      "Vinayakan"
    ],
    "director": "Tharun Moorthy",
    "genre": "Crime",
    "youtube_video_id": "S79LvY0NX6E",
    "duration_seconds": 8345,
    "accepted_english_answers": [
      "Operation Java"
    ],
    "accepted_malayalam_answers": [
      "ഓപ്പറേഷൻ ജാവ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_288_jallikattu",
    "title": "Jallikattu",
    "original_title": "ജല്ലിക്കട്ട്",
    "release_year": 2019,
    "actors": [
      "Antony Varghese",
      "Chemban Vinod Jose",
      "Sabumon Abdusamad"
    ],
    "director": "Lijo Jose Pellissery",
    "genre": "Thriller",
    "youtube_video_id": "dNFo8iPE4wQ",
    "duration_seconds": 5616,
    "accepted_english_answers": [
      "Jallikattu"
    ],
    "accepted_malayalam_answers": [
      "ജല്ലിക്കട്ട്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_289_angamaly_diaries",
    "title": "Angamaly Diaries",
    "original_title": "അങ്കമാലി ഡയറീസ്",
    "release_year": 2017,
    "actors": [
      "Antony Varghese",
      "Reshma Rajan"
    ],
    "director": "Lijo Jose Pellissery",
    "genre": "Crime",
    "youtube_video_id": "9mRG1GVxtkY",
    "duration_seconds": 7480,
    "accepted_english_answers": [
      "Angamaly Diaries"
    ],
    "accepted_malayalam_answers": [
      "അങ്കമാലി ഡയറീസ്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_290_ee_ma_yau",
    "title": "Ee.Ma.Yau.",
    "original_title": "ഈ.മ.യൗ.",
    "release_year": 2018,
    "actors": [
      "Chemban Vinod Jose",
      "Vinayakan",
      "Dileesh Pothan"
    ],
    "director": "Lijo Jose Pellissery",
    "genre": "Family drama",
    "youtube_video_id": "mZNDgzLsPZ8",
    "duration_seconds": 7101,
    "accepted_english_answers": [
      "Ee.Ma.Yau.",
      "Ee Ma Yau"
    ],
    "accepted_malayalam_answers": [
      "ഈ.മ.യൗ."
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_291_churuli",
    "title": "Churuli",
    "original_title": "ചുരുളി",
    "release_year": 2021,
    "actors": [
      "Chemban Vinod Jose",
      "Vinay Forrt",
      "Joju George"
    ],
    "director": "Lijo Jose Pellissery",
    "genre": "Mystery",
    "youtube_video_id": "4BERaZe6pQQ",
    "duration_seconds": 6844,
    "accepted_english_answers": [
      "Churuli"
    ],
    "accepted_malayalam_answers": [
      "ചുരുളി"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_292_sudani_from_nigeria",
    "title": "Sudani from Nigeria",
    "original_title": "സുഡാനി ഫ്രം നൈജീരിയ",
    "release_year": 2018,
    "actors": [
      "Soubin Shahir",
      "Samuel Abiola Robinson"
    ],
    "director": "Zakariya Mohammed",
    "genre": "Family drama",
    "youtube_video_id": "vN2rACiSMn0",
    "duration_seconds": 9069,
    "accepted_english_answers": [
      "Sudani from Nigeria"
    ],
    "accepted_malayalam_answers": [
      "സുഡാനി ഫ്രം നൈജീരിയ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "none",
    "is_active": true
  },
  {
    "id": "mov_exp_293_android_kunjappan_version_5_",
    "title": "Android Kunjappan Version 5.25",
    "original_title": "ആൻഡ്രോയിഡ് കുഞ്ഞപ്പൻ വേർഷൻ 5.25",
    "release_year": 2019,
    "actors": [
      "Suraj Venjaramoodu",
      "Soubin Shahir"
    ],
    "director": "Ratheesh Balakrishnan Poduval",
    "genre": "Comedy",
    "youtube_video_id": "i-d771eWwcA",
    "duration_seconds": 8324,
    "accepted_english_answers": [
      "Android Kunjappan Version 5.25",
      "Android Kunjappan"
    ],
    "accepted_malayalam_answers": [
      "ആൻഡ്രോയിഡ് കുഞ്ഞപ്പൻ വേർഷൻ 5.25"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_294_helen",
    "title": "Helen",
    "original_title": "ഹെലൻ",
    "release_year": 2019,
    "actors": [
      "Anna Ben",
      "Lal"
    ],
    "director": "Mathukutty Xavier",
    "genre": "Thriller",
    "youtube_video_id": "rVayBk1JRik",
    "duration_seconds": 6993,
    "accepted_english_answers": [
      "Helen"
    ],
    "accepted_malayalam_answers": [
      "ഹെലൻ"
    ],
    "verification_status": "unavailable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": false
  },
  {
    "id": "mov_exp_295_nayakan",
    "title": "Nayakan",
    "original_title": "നായകൻ",
    "release_year": 2010,
    "actors": [
      "Indrajith Sukumaran",
      "Thilakan"
    ],
    "director": "Lijo Jose Pellissery",
    "genre": "Action",
    "youtube_video_id": "Eljx0Tg6GMY",
    "duration_seconds": 7074,
    "accepted_english_answers": [
      "Nayakan"
    ],
    "accepted_malayalam_answers": [
      "നായകൻ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_296_left_right_left",
    "title": "Left Right Left",
    "original_title": "ലെഫ്റ്റ് റൈറ്റ് ലെഫ്റ്റ്",
    "release_year": 2013,
    "actors": [
      "Indrajith Sukumaran",
      "Murali Gopy",
      "Hareesh Peradi"
    ],
    "director": "Arun Kumar Aravind",
    "genre": "Political drama",
    "youtube_video_id": "pOK02tf9fKY",
    "duration_seconds": 4493,
    "accepted_english_answers": [
      "Left Right Left"
    ],
    "accepted_malayalam_answers": [
      "ലെഫ്റ്റ് റൈറ്റ് ലെഫ്റ്റ്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_297_rajavinte_makan",
    "title": "Rajavinte Makan",
    "original_title": "രാജാവിന്റെ മകൻ",
    "release_year": 1986,
    "actors": [
      "Mohanlal",
      "Ambika",
      "Ratheesh"
    ],
    "director": "Thambi Kannanthanam",
    "genre": "Action",
    "youtube_video_id": "VEo0h2-e4HE",
    "duration_seconds": 7860,
    "accepted_english_answers": [
      "Rajavinte Makan"
    ],
    "accepted_malayalam_answers": [
      "രാജാവിന്റെ മകൻ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_298_irupatham_noottandu",
    "title": "Irupatham Noottandu",
    "original_title": "ഇരുപതാം നൂറ്റാണ്ട്",
    "release_year": 1987,
    "actors": [
      "Mohanlal",
      "Suresh Gopi",
      "Ambika"
    ],
    "director": "K. Madhu",
    "genre": "Crime",
    "youtube_video_id": "SjY2DkFIrgY",
    "duration_seconds": 8980,
    "accepted_english_answers": [
      "Irupatham Noottandu"
    ],
    "accepted_malayalam_answers": [
      "ഇരുപതാം നൂറ്റാണ്ട്"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_299_moonnam_mura",
    "title": "Moonnam Mura",
    "original_title": "മൂന്നാം മുറ",
    "release_year": 1988,
    "actors": [
      "Mohanlal",
      "Lalu Alex",
      "Murali"
    ],
    "director": "K. Madhu",
    "genre": "Action",
    "youtube_video_id": "9kbdw_eCOdo",
    "duration_seconds": 8008,
    "accepted_english_answers": [
      "Moonnam Mura"
    ],
    "accepted_malayalam_answers": [
      "മൂന്നാം മുറ"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_300_dasharatham",
    "title": "Dasharatham",
    "original_title": "ദശരഥം",
    "release_year": 1989,
    "actors": [
      "Mohanlal",
      "Rekha",
      "Nedumudi Venu"
    ],
    "director": "Sibi Malayil",
    "genre": "Family drama",
    "youtube_video_id": "8RL9mtuQ9CE",
    "duration_seconds": 9414,
    "accepted_english_answers": [
      "Dasharatham"
    ],
    "accepted_malayalam_answers": [
      "ദശരഥം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_301_aye_auto",
    "title": "Aye Auto",
    "original_title": "ഏയ് ഓട്ടോ",
    "release_year": 1990,
    "actors": [
      "Mohanlal",
      "Rekha",
      "Sreenivasan"
    ],
    "director": "Venu Nagavally",
    "genre": "Comedy",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Aye Auto",
      "Ey Auto"
    ],
    "accepted_malayalam_answers": [
      "ഏയ് ഓട്ടോ"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  },
  {
    "id": "mov_exp_302_lal_salam",
    "title": "Lal Salam",
    "original_title": "ലാൽ സലാം",
    "release_year": 1990,
    "actors": [
      "Mohanlal",
      "Urvashi",
      "Murali"
    ],
    "director": "Venu Nagavally",
    "genre": "Political drama",
    "youtube_video_id": "NmedEMdXEtA",
    "duration_seconds": 8818,
    "accepted_english_answers": [
      "Lal Salam"
    ],
    "accepted_malayalam_answers": [
      "ലാൽ സലാം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_303_dhanam",
    "title": "Dhanam",
    "original_title": "ധനം",
    "release_year": 1991,
    "actors": [
      "Mohanlal",
      "Murali",
      "Charmila"
    ],
    "director": "Sibi Malayil",
    "genre": "Family drama",
    "youtube_video_id": "WtV1vCognTU",
    "duration_seconds": 7265,
    "accepted_english_answers": [
      "Dhanam"
    ],
    "accepted_malayalam_answers": [
      "ധനം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "selectable_cc_disabled",
    "is_active": true
  },
  {
    "id": "mov_exp_304_ulladakkam",
    "title": "Ulladakkam",
    "original_title": "ഉള്ളടക്കം",
    "release_year": 1991,
    "actors": [
      "Mohanlal",
      "Shobana",
      "Amala"
    ],
    "director": "Kamal",
    "genre": "Psychological thriller",
    "youtube_video_id": "qKyJ_pvomFg",
    "duration_seconds": 7260,
    "accepted_english_answers": [
      "Ulladakkam"
    ],
    "accepted_malayalam_answers": [
      "ഉള്ളടക്കം"
    ],
    "verification_status": "verified_playable",
    "subtitle_status": "none",
    "is_active": true
  },
  {
    "id": "mov_exp_305_adwaytham",
    "title": "Adwaytham",
    "original_title": "അദ്വൈതം",
    "release_year": 1992,
    "actors": [
      "Mohanlal",
      "Revathi",
      "Jayaram"
    ],
    "director": "Priyadarshan",
    "genre": "Political drama",
    "youtube_video_id": "",
    "accepted_english_answers": [
      "Adwaytham",
      "Adwaitam"
    ],
    "accepted_malayalam_answers": [
      "അദ്വൈതം"
    ],
    "verification_status": "unverified",
    "subtitle_status": "unknown",
    "is_active": false
  }
];

/* cosmic-codex.js — static lore. Edit freely; everything renders from here.
   `verified:false` = entered from memory of common Puranic lists; cross-check against your Haribansha source. */
export const MANUS = [
  { n:'Swayambhuva', indra:'Yajna',      rishis:['Marichi','Atri','Angiras','Pulastya','Pulaha','Kratu','Vashistha'], verified:false },
  { n:'Swarochisha', indra:'Rochana',    rishis:['Urja','Stambha','Prana','Dattoli','Rishabha','Nischara','Charvarivan'], verified:false },
  { n:'Uttama',      indra:'Sushanti',   rishis:['Kaukundihi','Kurundi','Dalaya','Shankha','Pravahita','Mita','Sammita'], verified:false },
  { n:'Tamasa',      indra:'Shibi',      rishis:['Jyotirdhama','Prithu','Kavya','Chaitra','Agni','Vanaka','Pivara'], verified:false },
  { n:'Raivata',     indra:'Vibhu',      rishis:['Hiranyaroma','Vedashri','Urdhvabahu','Vedabahu','Sudhaman','Parjanya','Mahamuni'], verified:false },
  { n:'Chakshusha',  indra:'Manojava',   rishis:['Sumedha','Virajas','Havishmat','Uttama','Madhu','Atinama','Sahishnu'], verified:false },
  { n:'Vaivasvata',  indra:'Purandara',  rishis:['Kashyapa','Atri','Vashistha','Vishwamitra','Gautama','Jamadagni','Bharadwaja'], verified:true, current:true },
  { n:'Savarni',     indra:'Bali',       rishis:[], verified:false, next:true },
  { n:'Daksha-Savarni',  indra:'Adbhuta', rishis:[], verified:false },
  { n:'Brahma-Savarni',  indra:'Shanti',  rishis:[], verified:false },
  { n:'Dharma-Savarni',  indra:'Vrisha',  rishis:[], verified:false },
  { n:'Rudra-Savarni',   indra:'Ritudhama', rishis:[], verified:false },
  { n:'Deva-Savarni',    indra:'Divaspati', rishis:[], verified:false },
  { n:'Indra-Savarni',   indra:'Shuchi',  rishis:[], verified:false },
];

// Titles only for now — you will inscribe the body text from the Vedas later.
export const LAWS = [
  { n:'Prana-Kaala', body:'' }, { n:'Yatha Pinde Tatha Brahmande', body:'' },
  { n:'Kaala-Bhakshana', body:'' }, { n:'Chakra-Niyama', body:'' },
  { n:'Sakshi-Bhava', body:'' }, { n:'Pratidhwani', body:'' }, { n:'Punar-Srishti', body:'' },
];

export const AVATARS = [
  ['Matsya','The Fish'],['Kachhapa','The Tortoise'],['Baraha','The Boar'],['Nrisimha','The Man-Lion'],
  ['Parashurama','The Warrior Sage'],['Shrirama','The Ideal King'],['Balarama','The Plough-Bearer'],
  ['Krishna','The Divine Statesman'],['Buddha','The Awakened'],['Kalki','The Cosmic Renewer'],
];

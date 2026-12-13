// IL PIANO DEL VIAGGIO
// Questo file è la versione "ufficiale" del piano, decisa insieme nella chat con Claude.
// Quando il piano cambia, Claude aggiorna questo file con una pull request e alza "version".
// Dopo l'unione, l'app mostra "Piano aggiornato" e chi tocca "Aggiorna" porta le novità nel viaggio del gruppo,
// senza toccare quello che il gruppo ha aggiunto o modificato a mano (prenotazioni, spese, proposte, voti, note).
//
// Regole per chi modifica:
// - ogni attività e ogni cosa da fare ha un id fisso che inizia con "p-": non riusarlo per cose diverse;
// - per togliere qualcosa basta cancellarla da qui: all'aggiornamento sparisce anche dall'app (se nessuno l'ha modificata);
// - le scelte aperte diventano proposte da votare in Gruppo → Proposte; una scelta già creata non viene mai sovrascritta;
// - mai chiavi, password o dati personali in questo file: è pubblico.

export const PLAN = {
  version: 1,
  updated: "2026-12-13",
  source: "Bozza dell'itinerario del 7–8 dicembre 2026, prezzi ricontrollati l'8 dicembre",
  changes: [
    "Arrivo a Tokyo il 17 nel tardo pomeriggio (partenza dall'Italia il 16)",
    "Tokyo 4 notti, Hakone 1, Kyoto 3, Hiroshima 1, Osaka 1, Okinawa 1, Osaka 1",
    "Kansai-Hiroshima Area Pass dal 24 al 28 agosto, niente JR Pass nazionale",
    "Budget a testa e opzione con case intere su Airbnb",
    "Scelte aperte da votare: Okinawa, teamLab o Ghibli, alloggi e altre"
  ],

  trip: { name: "Giappone 2027", start: "2027-08-16", end: "2027-08-29" },

  // Un giorno per data: città, titolo, dove si dorme, spostamento, cose da sapere.
  days: [
    { date: "2027-08-16", city: "Volo", title: "Partenza dall'Italia", sleep: "In aereo", move: "Volo multi-tratta: andata su Tokyo, ritorno da Osaka Kansai", note: "Molti voli che partono il 16 arrivano in Giappone il 17 nel tardo pomeriggio. Il 16 è l'ultimo giorno dell'Obon: aeroporti pieni. Attivate la Suica sul telefono prima di partire." },
    { date: "2027-08-17", city: "Tokyo", title: "Arrivo a Tokyo", sleep: "Tokyo, Shinjuku (4 notti)", move: "Narita Express Narita → Shinjuku, circa 3.330 ¥", note: "Serata tranquilla: check-in e cena vicino a dove si dorme." },
    { date: "2027-08-18", city: "Tokyo", title: "Asakusa, Ueno e Akihabara", sleep: "Tokyo", move: "", note: "Senso-ji presto la mattina, quando è quasi vuoto e ancora fresco. Akihabara nelle ore calde, al chiuso." },
    { date: "2027-08-19", city: "Tokyo", title: "Meiji Jingu, Harajuku e Shibuya", sleep: "Tokyo", move: "", note: "Shibuya Sky al tramonto va prenotato online: dopo le 15 costa 3.400 ¥." },
    { date: "2027-08-20", city: "Tokyo", title: "Tsukiji, teamLab e Odaiba", sleep: "Tokyo", move: "", note: "In alternativa il Museo Ghibli: è una delle scelte da votare. Stasera si può spedire la valigia a Kyoto con il takkyubin, così a Hakone basta uno zaino." },
    { date: "2027-08-21", city: "Hakone", title: "Hakone: vulcano, lago e onsen", sleep: "Ryokan con onsen a Hakone", move: "Romancecar Shinjuku → Hakone-Yumoto (supplemento 1.200 ¥)", note: "Hakone Freepass da 2 giorni (7.100 ¥) per treno, funivia, battello e bus. Il Fuji si vede meglio la mattina presto." },
    { date: "2027-08-22", city: "Kyoto", title: "Verso Kyoto, sera a Gion", sleep: "Kyoto (3 notti)", move: "Shinkansen Odawara → Kyoto, circa 2 ore e 12.100 ¥", note: "Il 22 l'Obon è finito da qualche giorno: i treni sono meno pieni, ma conviene riservare il posto." },
    { date: "2027-08-23", city: "Kyoto", title: "Fushimi Inari, Kiyomizu e Higashiyama", sleep: "Kyoto", move: "", note: "Fushimi Inari all'alba è un altro posto. Nelle ore più calde una pausa al fresco." },
    { date: "2027-08-24", city: "Kyoto", title: "Arashiyama e Padiglione d'oro", sleep: "Kyoto", move: "", note: "Oggi si attiva il Kansai-Hiroshima Area Pass (5 giorni, 17.000 ¥): copre i treni fino al 28. Bambù alle 7, dopo le 9 c'è la coda." },
    { date: "2027-08-25", city: "Hiroshima", title: "Hiroshima e il Parco della Pace", sleep: "Hiroshima (1 notte)", move: "Shinkansen Kyoto → Hiroshima, circa 1 ora e 40 (nel pass)", note: "Per il museo calcolate almeno 2 ore. La sera okonomiyaki in stile Hiroshima." },
    { date: "2027-08-26", city: "Osaka", title: "Miyajima, poi Osaka", sleep: "Osaka (1 notte)", move: "Shinkansen Hiroshima → Shin-Osaka, circa 1 ora e 30 (nel pass)", note: "Il traghetto JR per Miyajima è nel pass; sull'isola si paga una tassa d'ingresso di 100 ¥. Controllate la marea per vedere il torii nell'acqua." },
    { date: "2027-08-27", city: "Okinawa (Naha)", title: "Naha: castello di Shuri e Kokusai-dori", sleep: "Naha (1 notte)", move: "Haruka per l'aeroporto Kansai (nel pass), volo per Naha circa 2 ore e 30", note: "Okinawa è la scelta più delicata: a fine agosto i tifoni chiudono spesso l'aeroporto di Naha. Al castello di Shuri dal 23 novembre 2026 si visita di nuovo il padiglione principale (1.000 ¥, fascia oraria da prenotare gratis)." },
    { date: "2027-08-28", city: "Osaka", title: "Rientro a Osaka", sleep: "Osaka (1 notte)", move: "Volo Naha → Osaka", note: "Il volo per l'Italia è domani: se un tifone ferma i voli da Naha non c'è margine." },
    { date: "2027-08-29", city: "Osaka", title: "Sayonara", sleep: "", move: "Haruka Shin-Osaka → aeroporto Kansai, 1.900 ¥", note: "Rimborso tax free alla dogana prima del check-in." }
  ],

  // Attività: id fisso, data, ora, cosa, luogo per Maps, nota, coordinate.
  items: [
    { id: "p-0817-a", date: "2027-08-17", time: "17:00", title: "Arrivo a Narita e Narita Express per Shinjuku", place: "Narita International Airport", note: "Circa 80 minuti, 3.330 ¥ a testa.", lat: 35.772, lon: 140.3929 },
    { id: "p-0817-b", date: "2027-08-17", time: "19:30", title: "Check-in e cena vicino a dove si dorme", place: "Shinjuku Station, Tokyo", note: "", lat: 35.6896, lon: 139.7006 },

    { id: "p-0818-a", date: "2027-08-18", time: "07:30", title: "Tempio Senso-ji ad Asakusa", place: "Senso-ji, Asakusa", note: "Prima delle 9 è quasi vuoto. La via Nakamise apre verso le 10.", lat: 35.7148, lon: 139.7967 },
    { id: "p-0818-b", date: "2027-08-18", time: "10:00", title: "Ameyoko e parco di Ueno", place: "Ameyoko, Ueno", note: "Mercato e street food sotto la ferrovia.", lat: 35.7101, lon: 139.7745 },
    { id: "p-0818-c", date: "2027-08-18", time: "13:00", title: "Akihabara al fresco nelle ore calde", place: "Akihabara Electric Town", note: "Sale giochi, retrogame, Yodobashi Camera.", lat: 35.6984, lon: 139.7731 },
    { id: "p-0818-d", date: "2027-08-18", time: "18:00", title: "Vista gratis dal palazzo del governo metropolitano", place: "Tokyo Metropolitan Government Building", note: "Osservatorio gratuito al 45° piano.", lat: 35.6896, lon: 139.6921 },
    { id: "p-0818-e", date: "2027-08-18", time: "19:30", title: "Yakitori a Omoide Yokocho", place: "Omoide Yokocho, Shinjuku", note: "Locali da 6-8 posti: in sei conviene dividersi.", lat: 35.693, lon: 139.6995 },

    { id: "p-0819-a", date: "2027-08-19", time: "08:00", title: "Santuario Meiji Jingu", place: "Meiji Jingu", note: "Bosco fresco nel centro di Tokyo.", lat: 35.6764, lon: 139.6993 },
    { id: "p-0819-b", date: "2027-08-19", time: "10:00", title: "Harajuku: Takeshita-dori e Cat Street", place: "Takeshita Street, Harajuku", note: "", lat: 35.6716, lon: 139.7031 },
    { id: "p-0819-c", date: "2027-08-19", time: "12:30", title: "Pranzo e pausa a Omotesando", place: "Omotesando Hills", note: "", lat: 35.6673, lon: 139.7087 },
    { id: "p-0819-d", date: "2027-08-19", time: "17:00", title: "Incrocio di Shibuya e Shibuya Sky al tramonto", place: "Shibuya Sky", note: "Biglietto online: 3.400 ¥ dopo le 15.", lat: 35.6585, lon: 139.7022 },

    { id: "p-0820-a", date: "2027-08-20", time: "08:00", title: "Colazione al mercato esterno di Tsukiji", place: "Tsukiji Outer Market", note: "Molti banchi chiudono nel primo pomeriggio.", lat: 35.6654, lon: 139.7707 },
    { id: "p-0820-b", date: "2027-08-20", time: "11:00", title: "teamLab Borderless (o Museo Ghibli)", place: "teamLab Borderless, Azabudai Hills", note: "Biglietto con orario: 3.400–5.800 ¥ a seconda della data. Si decide con il voto in Proposte.", lat: 35.6606, lon: 139.7406 },
    { id: "p-0820-c", date: "2027-08-20", time: "16:00", title: "Odaiba: Gundam gigante e lungomare", place: "Unicorn Gundam Statue, DiverCity Tokyo Plaza", note: "", lat: 35.6252, lon: 139.7756 },

    { id: "p-0821-a", date: "2027-08-21", time: "08:30", title: "Romancecar da Shinjuku a Hakone-Yumoto", place: "Shinjuku Station Odakyu Line", note: "Posti da prenotare. Con l'Hakone Freepass si paga solo il supplemento.", lat: 35.6905, lon: 139.6995 },
    { id: "p-0821-b", date: "2027-08-21", time: "10:30", title: "Trenino di montagna, funicolare e funivia", place: "Hakone Ropeway Sounzan", note: "", lat: 35.2474, lon: 139.0496 },
    { id: "p-0821-c", date: "2027-08-21", time: "12:00", title: "Owakudani: fumarole e uova nere", place: "Owakudani", note: "Se è sereno, da qui si vede il Fuji.", lat: 35.244, lon: 139.0193 },
    { id: "p-0821-d", date: "2027-08-21", time: "14:00", title: "Battello sul lago Ashi", place: "Lake Ashi Togendai Port", note: "", lat: 35.2297, lon: 139.001 },
    { id: "p-0821-e", date: "2027-08-21", time: "18:00", title: "Onsen e cena al ryokan", place: "", note: "Con tatuaggi chiedete se c'è un bagno privato (kashikiri).", lat: null, lon: null },

    { id: "p-0822-a", date: "2027-08-22", time: "10:30", title: "Shinkansen da Odawara a Kyoto", place: "Odawara Station", note: "Circa 2 ore, posto riservato.", lat: 35.2562, lon: 139.1553 },
    { id: "p-0822-b", date: "2027-08-22", time: "17:30", title: "Gion e Hanamikoji al tramonto", place: "Hanamikoji Street, Gion", note: "Niente foto ravvicinate alle maiko.", lat: 35.0027, lon: 135.7752 },
    { id: "p-0822-c", date: "2027-08-22", time: "19:30", title: "Cena a Pontocho", place: "Pontocho, Kyoto", note: "D'estate molti locali aprono le terrazze sul fiume Kamo.", lat: 35.005, lon: 135.7708 },

    { id: "p-0823-a", date: "2027-08-23", time: "06:30", title: "Fushimi Inari all'alba", place: "Fushimi Inari Taisha", note: "Salite fino a Yotsutsuji (circa 45 minuti): vista su Kyoto e meno gente.", lat: 34.9671, lon: 135.7727 },
    { id: "p-0823-b", date: "2027-08-23", time: "10:30", title: "Kiyomizu-dera", place: "Kiyomizu-dera", note: "", lat: 34.9949, lon: 135.785 },
    { id: "p-0823-c", date: "2027-08-23", time: "12:00", title: "Sannenzaka e Ninenzaka", place: "Ninenzaka, Kyoto", note: "Stradine con negozi e tè.", lat: 34.9982, lon: 135.7807 },

    { id: "p-0824-a", date: "2027-08-24", time: "07:00", title: "Foresta di bambù di Arashiyama", place: "Arashiyama Bamboo Grove", note: "Primo giorno del pass regionale.", lat: 35.017, lon: 135.6713 },
    { id: "p-0824-b", date: "2027-08-24", time: "08:30", title: "Tempio Tenryu-ji e giardino", place: "Tenryu-ji", note: "Apre alle 8:30.", lat: 35.0157, lon: 135.6738 },
    { id: "p-0824-c", date: "2027-08-24", time: "15:30", title: "Kinkaku-ji, il Padiglione d'oro", place: "Kinkaku-ji", note: "Ingresso 400 ¥.", lat: 35.0394, lon: 135.7292 },

    { id: "p-0825-a", date: "2027-08-25", time: "09:00", title: "Shinkansen da Kyoto a Hiroshima", place: "Kyoto Station", note: "Nel pass regionale.", lat: 34.9858, lon: 135.7588 },
    { id: "p-0825-b", date: "2027-08-25", time: "12:00", title: "Parco e Museo della Pace", place: "Hiroshima Peace Memorial Museum", note: "Ingresso 200 ¥, almeno 2 ore.", lat: 34.3915, lon: 132.452 },
    { id: "p-0825-c", date: "2027-08-25", time: "19:00", title: "Okonomiyaki di Hiroshima", place: "Okonomimura, Hiroshima", note: "", lat: 34.3925, lon: 132.4615 },

    { id: "p-0826-a", date: "2027-08-26", time: "08:30", title: "Traghetto per Miyajima e santuario di Itsukushima", place: "Itsukushima Shrine, Miyajima", note: "Traghetto JR nel pass, tassa d'ingresso 100 ¥.", lat: 34.2959, lon: 132.3199 },
    { id: "p-0826-b", date: "2027-08-26", time: "14:00", title: "Shinkansen da Hiroshima a Shin-Osaka", place: "Hiroshima Station", note: "Nel pass regionale.", lat: 34.3976, lon: 132.4753 },
    { id: "p-0826-c", date: "2027-08-26", time: "19:00", title: "Dotonbori: takoyaki e insegne al neon", place: "Dotonbori, Osaka", note: "", lat: 34.6687, lon: 135.5013 },

    { id: "p-0827-a", date: "2027-08-27", time: "09:00", title: "Haruka per l'aeroporto Kansai", place: "Kansai International Airport", note: "Nel pass regionale.", lat: 34.432, lon: 135.2304 },
    { id: "p-0827-b", date: "2027-08-27", time: "11:30", title: "Volo per Naha", place: "Naha Airport", note: "Circa 2 ore e 30. Le tariffe di agosto 2027 non sono ancora in vendita.", lat: 26.1958, lon: 127.6459 },
    { id: "p-0827-c", date: "2027-08-27", time: "15:30", title: "Castello di Shuri", place: "Shuri Castle, Naha", note: "1.000 ¥, fascia oraria per il padiglione da prenotare gratis.", lat: 26.217, lon: 127.7195 },
    { id: "p-0827-d", date: "2027-08-27", time: "19:00", title: "Sera su Kokusai-dori", place: "Kokusai-dori, Naha", note: "", lat: 26.2146, lon: 127.6863 },

    { id: "p-0828-a", date: "2027-08-28", time: "09:00", title: "Mattina libera a Naha", place: "Naha, Okinawa", note: "", lat: 26.2124, lon: 127.6809 },
    { id: "p-0828-b", date: "2027-08-28", time: "12:00", title: "Volo per Osaka", place: "Naha Airport", note: "", lat: 26.1958, lon: 127.6459 },
    { id: "p-0828-c", date: "2027-08-28", time: "16:00", title: "Castello di Osaka o mercato Kuromon", place: "Osaka Castle", note: "", lat: 34.6873, lon: 135.5262 },
    { id: "p-0828-d", date: "2027-08-28", time: "20:00", title: "Ultima cena di gruppo a Namba", place: "Namba, Osaka", note: "", lat: 34.666, lon: 135.501 },

    { id: "p-0829-a", date: "2027-08-29", time: "09:00", title: "Haruka per l'aeroporto Kansai", place: "Kansai International Airport", note: "1.900 ¥, fuori dal pass. Rimborso tax free prima del check-in.", lat: 34.432, lon: 135.2304 }
  ],

  // Cose da fare. "due" è l'ora italiana del promemoria (vuoto = senza scadenza).
  check: [
    { id: "p-c-gruppo", cat: "Da prenotare", text: "Confermare chi viene (circa 6 persone)", when: "Serve per voli e alloggi", due: "2027-01-15T20:00" },
    { id: "p-c-okinawa", cat: "Da prenotare", text: "Decidere se tenere Okinawa", when: "Si vota in Proposte, prima di cercare i voli", due: "2027-01-31T20:00" },
    { id: "p-c-voli", cat: "Da prenotare", text: "Volo multi-tratta: andata su Tokyo, ritorno da Osaka Kansai", when: "Il 7 dicembre 2026 partiva da circa 1.043 € a testa da Milano", due: "2027-02-15T20:00" },
    { id: "p-c-ryokan", cat: "Da prenotare", text: "Ryokan con onsen a Hakone (21 agosto)", when: "Ad agosto si riempiono presto", due: "2027-02-28T20:00" },
    { id: "p-c-alloggi", cat: "Da prenotare", text: "Alloggi: Tokyo 4 notti, Kyoto 3, Hiroshima 1, Osaka 1+1, Naha 1", when: "Le case Airbnb hanno quasi tutte cancellazione gratuita: si possono bloccare presto", due: "2027-03-15T20:00" },
    { id: "p-c-naha", cat: "Da prenotare", text: "Voli interni Osaka ↔ Naha (27 e 28 agosto)", when: "Appena escono le tariffe di agosto", due: "2027-04-15T20:00" },
    { id: "p-c-teamlab", cat: "Da prenotare", text: "teamLab Borderless (20 agosto), se vince sul Ghibli", when: "Prima che finiscano gli orari migliori", due: "2027-06-15T20:00" },
    { id: "p-c-ghibli", cat: "Da prenotare", text: "Biglietti Museo Ghibli (20 agosto), se vince sul teamLab", when: "Vendita il 10 luglio alle 10 giapponesi: le 3 di notte in Italia", due: "2027-07-10T02:45" },
    { id: "p-c-treni", cat: "Da prenotare", text: "Romancecar (21) e Shinkansen Odawara–Kyoto (22) con posti per i bagagli", when: "Si prenotano da circa un mese prima", due: "2027-07-21T20:00" },
    { id: "p-c-shibuya", cat: "Da prenotare", text: "Shibuya Sky al tramonto (19 agosto)", when: "Circa 4 settimane prima", due: "2027-07-22T20:00" },
    { id: "p-c-pass", cat: "Da prenotare", text: "Kansai-Hiroshima Area Pass 5 giorni (24–28 agosto)", when: "17.000 ¥: ricontrollare il prezzo prima di comprarlo", due: "2027-08-01T20:00" },
    { id: "p-c-shuri", cat: "Da prenotare", text: "Fascia oraria per il castello di Shuri (27 agosto)", when: "Gratis, si prenota online", due: "2027-08-01T20:00" },
    { id: "p-c-passaporto", cat: "Prima di partire", text: "Passaporto valido per tutto il viaggio", when: "", due: "" },
    { id: "p-c-assicurazione", cat: "Prima di partire", text: "Assicurazione sanitaria di viaggio", when: "", due: "" },
    { id: "p-c-vjw", cat: "Prima di partire", text: "Visit Japan Web compilato (QR per l'ingresso)", when: "", due: "" },
    { id: "p-c-esim", cat: "Prima di partire", text: "eSIM giapponese", when: "", due: "" },
    { id: "p-c-suica", cat: "Prima di partire", text: "Suica nel Wallet del telefono", when: "", due: "" },
    { id: "p-c-prese", cat: "Prima di partire", text: "Adattatore prese tipo A", when: "", due: "" }
  ],

  // Dove si dorme: hotel o case intere su Airbnb (prezzi letti l'8 dicembre 2026, per 6 persone).
  stays: [
    { city: "Tokyo", from: "2027-08-17", to: "2027-08-21", nights: 4, hotel: "Business hotel a Shinjuku: in media 16.722 ¥ a notte per due (agosto 2026)", airbnb: "Casa a Sumida vicino alla stazione di Hikifune: 365 € in tutto, 61 € a testa. 3 camere, 6 posti letto, 1 bagno" },
    { city: "Hakone", from: "2027-08-21", to: "2027-08-22", nights: 1, hotel: "Ryokan con onsen, cena e colazione: circa 25.000 ¥ a testa (stima)", airbnb: "Si resta in ryokan anche con l'opzione Airbnb" },
    { city: "Kyoto", from: "2027-08-22", to: "2027-08-25", nights: 3, hotel: "Business hotel: 10.500–15.000 ¥ a notte per due", airbnb: "Case da 3 camere tra 455 e 521 €, circa 78 € a testa" },
    { city: "Hiroshima", from: "2027-08-25", to: "2027-08-26", nights: 1, hotel: "Stima come Osaka", airbnb: "Da 138 a 213 €, anche vicino al Parco della Pace" },
    { city: "Osaka", from: "2027-08-26", to: "2027-08-27", nights: 1, hotel: "Business hotel: 7.000–11.000 ¥ a notte per due", airbnb: "Appartamenti a Namba e Tennoji tra 90 e 110 €" },
    { city: "Naha", from: "2027-08-27", to: "2027-08-28", nights: 1, hotel: "Stima come Osaka", airbnb: "Da 125 a 155 €, case più grandi 270–380 €" },
    { city: "Osaka", from: "2027-08-28", to: "2027-08-29", nights: 1, hotel: "Business hotel: 7.000–11.000 ¥ a notte per due", airbnb: "Tra 127 e 145 € (è sabato)" }
  ],
  staysNote: "Molte case hanno un solo bagno per sei, e alcuni letti sono futon o divani letto. Una casa in regola mostra il numero di registrazione nell'annuncio. La tassa di soggiorno di Kyoto (400 ¥ a persona a notte) può essere a parte.",

  // Budget a testa, 12 notti in camera doppia, cambio 174 ¥ per euro (BCE, 4 dicembre 2026). Volo dall'Italia escluso.
  budget: {
    columns: ["Business hotel", "Fascia media", "Case Airbnb"],
    rows: [
      ["Treni, metro e aeroporti", 280, 280, 280],
      ["Voli Osaka–Naha", 200, 200, 200],
      ["Dormire, 12 notti", 560, 1035, 385],
      ["Mangiare, 13 giorni", 390, 390, 390],
      ["Ingressi", 70, 70, 70]
    ],
    totals: [1500, 2000, 1300],
    flight: "Volo multi-tratta dall'Italia: da circa 1.043 € a testa (Milano, 7 dicembre 2026). Claude controlla i prezzi ogni settimana.",
    excluded: "Non inclusi: volo dall'Italia, eSIM, souvenir, shopping e Universal Studios."
  },

  // Scelte aperte: diventano proposte da votare (una sola risposta a testa).
  choices: [
    { id: "p-q-okinawa", title: "Teniamo Okinawa?", note: "Una notte sola a Naha e due voli interni, con il rischio tifoni il giorno prima del rientro. Senza Okinawa si guadagna un giorno e mezzo e il viaggio è tutto in treno.", date: "2027-08-27", options: ["Sì, teniamo Okinawa", "No: un giorno e mezzo in più tra Nara, Kyoto e Osaka"] },
    { id: "p-q-alloggi", title: "Dove dormiamo?", note: "Budget a terra a testa, volo escluso.", options: ["Case intere su Airbnb, circa 1.300 €", "Business hotel, circa 1.500 €", "Hotel di fascia media, circa 2.000 €"] },
    { id: "p-q-venerdi", title: "Venerdì 20 a Tokyo: teamLab o Ghibli?", note: "C'è posto per uno dei due. I biglietti Ghibli escono il 10 luglio alle 3 di notte italiane e finiscono in fretta.", date: "2027-08-20", options: ["teamLab Borderless", "Museo Ghibli"] },
    { id: "p-q-voli", title: "Volo multi-tratta: arrivo a Tokyo e ritorno da Osaka?", note: "Serve per cercare i voli nel modo giusto.", options: ["Sì", "No, andata e ritorno dalla stessa città"] },
    { id: "p-q-hakone", title: "Il 21 agosto: Hakone o il Fuji?", note: "", date: "2027-08-21", options: ["Ryokan con onsen a Hakone", "Kawaguchiko per la vista sul Fuji", "Salita al Fuji per chi vuole"] },
    { id: "p-q-martedi", title: "Martedì 24 a Kyoto: Arashiyama o Nara?", note: "", date: "2027-08-24", options: ["Arashiyama e Kinkaku-ji", "Nara e i cervi"] },
    { id: "p-q-usj", title: "Un giorno a Universal Studios Japan?", note: "Non è nel budget e serve un giorno intero a Osaka.", options: ["Sì", "No"] }
  ]
};

// Paste the Web app URL of your Apps Script deployment here (it ends in /exec).
window.ROOMS_API = 'https://script.google.com/macros/s/AKfycbymbNgwQeFvfPV1w-1K699racMp-lvTUdxQn2UD28Jw6gvequwlqjoY-ZUM0CxpowYb/exec';

// Days the building is closed: public holidays and compulsory closure days (LACDR / Science).
// Source: medewerkers.universiteitleiden.nl > Feestdagen en verplichte sluitingsdagen (checked 24 Dec 2026).
// Add the next year here when it is published, and bump the version (see service-worker.js).
window.ROOMS_CLOSED = {
  // 2026
  "2026-01-01": "New Year's Day",
  "2026-01-02": "Compulsory closure day",
  "2026-04-03": "Good Friday",
  "2026-04-05": "Easter Sunday",
  "2026-04-06": "Easter Monday",
  "2026-04-27": "King's Day",
  "2026-05-05": "Liberation Day",
  "2026-05-14": "Ascension Day",
  "2026-05-15": "Compulsory closure day",
  "2026-05-24": "Whit Sunday",
  "2026-05-25": "Whit Monday",
  "2026-10-03": "Relief of Leiden",
  "2026-12-24": "Compulsory closure day",
  "2026-12-25": "Christmas Day",
  "2026-12-26": "Boxing Day",
  "2026-12-28": "Compulsory closure day",
  "2026-12-29": "Compulsory closure day",
  "2026-12-30": "Compulsory closure day",
  "2026-12-31": "Compulsory closure day",
  // 2027
  "2027-01-01": "New Year's Day",
  "2027-03-26": "Good Friday",
  "2027-03-28": "Easter Sunday",
  "2027-03-29": "Easter Monday",
  "2027-04-27": "King's Day",
  "2027-05-05": "Liberation Day",
  "2027-05-06": "Ascension Day",
  "2027-05-07": "Compulsory closure day",
  "2027-05-16": "Whit Sunday",
  "2027-05-17": "Whit Monday",
  "2027-10-04": "Relief of Leiden",
  "2027-12-24": "Compulsory closure day",
  "2027-12-25": "Christmas Day",
  "2027-12-26": "Boxing Day",
  "2027-12-27": "Compulsory closure day",
  "2027-12-28": "Compulsory closure day",
  "2027-12-29": "Compulsory closure day",
  "2027-12-30": "Compulsory closure day",
  "2027-12-31": "Compulsory closure day",
};

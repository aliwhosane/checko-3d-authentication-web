// About page content. Source: the "PAGE 02 · ABOUT CHECKO" sheet, with the accepted wording changes applied.

export type Milestone = { when: string; text: string };

// TODO (Moksh to collate, Lipsa to oversee): the sheet says the story should not be only patents.
// Add the journey from the Checko team here, one line each, for example the changes in tag technology,
// the first clay-tag tests, features launched, the first customer, the first international customer,
// and the 100 million mark. Nothing below is invented; these are only the milestones already on the sheet.
export const story: Milestone[] = [
  { when: 'Origin', text: 'Research begins at IIT Kanpur' },
  { when: '2016', text: 'First Indian patent filed' },
  { when: '2017', text: 'Recognised by IESA' },
  { when: '2018', text: 'US patent' },
  { when: '2019', text: 'Second patent family (India & US)' },
  { when: '2020', text: 'Third patent family (India)' },
  { when: 'Today', text: '400M+ products protected across 10+ industries' },
];

export const principles: { title: string; text: string }[] = [
  { title: 'Science first', text: 'Every claim is backed by research and patents.' },
  { title: 'Simple for everyone', text: 'Verification should take seconds, on an everyday phone.' },
  { title: 'Built for real supply chains', text: 'Designed for real devices, real networks and real markets.' },
];

// no years here, on purpose (the sheet asks for them to be left out)
export const backers = ['IIT Kanpur', 'IESA', 'BIRAC BIG grant', 'IUSSTF'];

export type Leader = { name: string; role: string; bio: string; photo?: string; linkedin?: string };

// TODO: four leaders. Fill in name, role, one-line bio, a real photo (put it in /public/assets/team/) and the LinkedIn URL.
// Until a field is filled, the card shows a clearly marked placeholder.
export const team: Leader[] = [
  { name: '', role: '', bio: '' },
  { name: '', role: '', bio: '' },
  { name: '', role: '', bio: '' },
  { name: '', role: '', bio: '' },
];

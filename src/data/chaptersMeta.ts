export interface ChapterDef {
  id: string;
  number: string;
  shortTitle: string;
  fullTitle: string;
}

export const CHAPTERS: ChapterDef[] = [
  { id: 'top', number: '00', shortTitle: 'The Game', fullTitle: '00 / Experiment 001 Game' },
  { id: 'ch-about', number: '01', shortTitle: 'About Me', fullTitle: '01 / Who Asked The Question' },
  { id: 'ch-experiments', number: '02', shortTitle: 'Experiment Room', fullTitle: '02 / The Experiment Room' },
  { id: 'ch-social', number: '03', shortTitle: 'Robot Social Club', fullTitle: '03 / The Robot Social Club' },
  { id: 'ch-invite', number: '04', shortTitle: "Who I'd Invite", fullTitle: "04 / The People I'd Invite" },
  { id: 'ch-content', number: '05', shortTitle: 'Content Studio', fullTitle: '05 / The Content Studio' },
  { id: 'ch-community', number: '06', shortTitle: 'The Community', fullTitle: '06 / The Community' },
  { id: 'ch-commercial', number: '07', shortTitle: 'Commercial Side', fullTitle: '07 / All This Fun Doing Something' },
  { id: 'ch-30days', number: '08', shortTitle: 'First 30 Days', fullTitle: '08 / My First 30 Days' },
];

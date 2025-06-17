import { joinPathImage } from '@/utils/join-image';

export const imagePath = {
  countryVN: joinPathImage('country', 'VN.svg'),
  countryGB: joinPathImage('country', 'GB.svg'),
  logo: joinPathImage('logo', 'logo.png'),
  top1: joinPathImage('rank', 'top-1.png'),
  top1Small: joinPathImage('rank', 'top1-small.png'),
  top2Small: joinPathImage('rank', 'top2-small.png'),
  top3Small: joinPathImage('rank', 'top3-small.png'),

  fb: joinPathImage('platform', 'fb.png'),
  yt: joinPathImage('platform', 'yt.png'),
  tk: joinPathImage('platform', 'tk.png'),
  zl: joinPathImage('platform', 'zl.png'),

  reloadIcon: joinPathImage('icon', 'reload-icon.svg'),
  whitewave: joinPathImage('sign-in', 'whitewave.svg'),
  signinBg: joinPathImage('sign-in', 'background.png'),

  airtable: joinPathImage('integrations', 'airtable-logo.png'),
  cal: joinPathImage('integrations', 'cal-logo.png'),
  github: joinPathImage('integrations', 'github-logo.png'),
  mailchimp: joinPathImage('integrations', 'mailchimp-logo.png'),
  postgresql: joinPathImage('integrations', 'postgresql-logo.png'),
  slack: joinPathImage('integrations', 'slack-logo.png'),
  stripe: joinPathImage('integrations', 'stripe-logo.png'),
  tally: joinPathImage('integrations', 'tally-logo.png'),
  twenty: joinPathImage('integrations', 'twenty-logo.svg'),
  windmill: joinPathImage('integrations', 'windmill-logo.png'),
  oneToMany: joinPathImage('integrations', 'OneToMany.svg'),
  OneToOne: joinPathImage('integrations', 'OneToOne.svg'),
};

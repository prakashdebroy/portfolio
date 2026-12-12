export interface SiteConfig {
  name: string;
  wordmark: string;
  role: {
    bold: string;
    light: string;
  };
  email: string;
  location: string;
  url: string;
  socials: {
    github: string;
    linkedin: string;
    instagram: string;
    x: string;
  };
}

export const site: SiteConfig = {
  name: 'Prakash Debroy',
  wordmark: 'PRAKASH',
  role: {
    bold: 'Cybersecurity Student',
    light: '3rd Year',
  },
  email: 'prakashdebroy9@gmail.com',
  location: 'Agartala, Tripura',
  url: 'https://prakashdebroy.github.io/',
  socials: {
    github: 'https://github.com/prakashdebroy/',
    linkedin: 'https://www.linkedin.com/in/prakashdroy/',
    instagram: 'https://www.instagram.com/prakashdroy/',
    x: 'https://x.com/prakashdroy',
  },
};

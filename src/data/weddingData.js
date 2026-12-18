import heroImage from '../images/main.jpg';
import galleryImage1 from '../images/1.JPG';
import galleryImage2 from '../images/2.JPG';
import galleryImage3 from '../images/3.JPG';
import galleryImage4 from '../images/4.JPG';

const weddingData = {
  brideName: 'Denize',
  groomName: 'Pat',
  seoTitle: 'Denize & Pat | February 19, 2027',
  seoDescription: 'Join Denize and Pat on February 19, 2027 in Baguio City, Philippines.',
  tagline: 'A day of love, good food, and dancing.',
  weddingDate: '2027-02-19T00:00:00+08:00',
  venue: 'St. Aloysius Gonzaga Parish',
  address: 'St. Aloysius Gonzaga Parish, Saint Louis University, Bonifacio Street, Baguio City',
  heroImage,
  heroImageAlt: 'A couple holding hands as one partner wears an engagement ring',
  googleMapEmbedUrl:
    'https://maps.google.com/maps?q=St.%20Aloysius%20Gonzaga%20Parish%2C%20Saint%20Louis%20University%2C%20Bonifacio%20Street%2C%20Baguio%20City&z=16&output=embed',
  directionsUrl: 'https://maps.google.com/?q=St.+Aloysius+Gonzaga+Parish,+Saint+Louis+University,+Bonifacio+Street,+Baguio+City',
  rsvpEmailEndpoint: 'https://formsubmit.co/ajax/lpatvincent21@gmail.com',
  rsvpCcEmail: 'ddenize25@gmail.com',
  navigation: [
    { label: 'The day', href: '#details' },
    { label: 'Dress code', href: '#dress-code' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Reminders', href: '#reminders' },
    { label: 'Find us', href: '#location' },
  ],
  dressCode: {
    attire: 'Formal / Semi-formal Attire',
    note: {
      before: 'We invite our guests to wear formal or semi-formal attire in any shade of ',
      emphasis: 'BROWN',
      after: '.',
    },
    colors: [
      { hex: '#D3BBA0' },
      { hex: '#B98255' },
      { hex: '#835438' },
      { hex: '#4D382A' },
    ],
  },
  events: [
    {
      name: 'Ceremony',
      time: '9:30 AM',
      date: 'Friday, February 19, 2027',
      detail: 'Saint Louis University, Bonifacio Street, Baguio City',
      location: 'St. Aloysius Gonzaga Parish',
    },
    {
      name: 'Reception',
      time: 'After the ceremony',
      date: 'Friday, February 19, 2027',
      detail: 'Outlook Drive, Baguio City',
      location: "Valencia's Restaurant",
    },
  ],
  gallery: [
    {
      src: galleryImage1,
      alt: 'Denize and Pat sharing a quiet moment together outdoors.',
    },
    {
      src: galleryImage2,
      alt: 'Denize and Pat standing together beneath the trees.',
    },
    {
      src: galleryImage3,
      alt: 'Denize and Pat embracing outdoors.',
    },
    {
      src: galleryImage4,
      alt: 'Denize and Pat together beneath a tree in the woods.',
    },
  ],
  reminders: [
    {
      title: 'Gift Guide',
      text: 'Your presence and prayers are all that we request, but if you desire to give nonetheless, a monetary gift is one we suggest.',
    },
    {
      title: 'Note on Plus Ones',
      text: "Our wedding will be a small and intimate celebration. We carefully planned our day around a specific number of guests. As much as we'd like to open our wedding to extended family and friends, we're not in a position to do so.",
    },
    {
      title: 'A Note on Children',
      text: 'While we love your little ones, we have decided to keep our wedding adults only event and hope that parents can enjoy the day off.',
    },
  ],
  copy: {
    brand: 'WedPage',
    skipToContent: 'Skip to content',
    invitation: 'Together with our families',
    heroDateLabel: 'Please join us',
    heroCta: 'Join us in celebrating',
    countdownEyebrow: 'Until the wedding day',
    countdownHeading: 'February 19 is getting closer',
    countdownUnits: ['Days', 'Hours', 'Minutes', 'Seconds'],
    countdownComplete: 'Today is the day. We cannot wait to celebrate with you.',
    storyEyebrow: 'How it began',
    storyHeading: 'A story still unfolding',
    detailsEyebrow: 'Save the date',
    detailsHeading: 'A day to remember',
    dressCodeEyebrow: 'What to wear',
    dressCodeHeading: 'A little guidance for the day',
    dressCodePaletteLabel: 'Suggested colors',
    galleryEyebrow: 'A few favorite moments',
    galleryHeading: 'Life, lately',
    galleryPrevious: 'Previous photo',
    galleryNext: 'Next photo',
    galleryGoToSlide: 'Go to photo',
    gallerySlideNavigation: 'Choose a gallery photo',
    gallerySlideOf: 'of',
    remindersHeading: 'Gentle Reminders',
    locationEyebrow: 'We saved you a seat',
    locationHeading: 'Meet us in Baguio City',
    directions: 'Get directions',
    locationNote: 'More travel details will be shared with your invitation.',
    rsvpEyebrow: 'We hope you can make it',
    rsvpHeading: 'Be part of our day',
    rsvpDescription: 'Kindly let us know if you can join us.',
    rsvpNavCta: 'Kindly reply',
    rsvpNameLabel: 'Full name',
    rsvpAttendanceLabel: 'Will you be joining us?',
    rsvpYes: 'Yes, I’ll be there',
    rsvpNo: 'Sorry, I can’t make it',
    rsvpCta: 'Submit RSVP',
    rsvpSubmitting: 'Sending RSVP…',
    rsvpNameRequired: 'Please enter your full name.',
    rsvpSubmitError: 'We could not send your RSVP. Please try again.',
    rsvpActivationNotice:
      'The RSVP email service is awaiting activation. Please check the recipient inbox for its verification email, activate the form, then submit your RSVP again.',
    rsvpDialogHeading: 'RSVP submitted',
    rsvpDialogSuccess: (name, attendance) =>
      `Thank you, ${name}. Your RSVP was submitted: ${attendance}.`,
    rsvpDialogClose: 'Close',
    newTab: 'Opens in a new tab',
    footerNote: 'Made with love, for the people we love.',
    backToTop: 'Back to top',
    mapTitle: 'Map of St. Aloysius Gonzaga Parish in Baguio City',
    dateTimeLocale: 'en-US',
  },
};

export default weddingData;
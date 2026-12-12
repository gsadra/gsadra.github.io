/**
 * Donation routes. Add an entry here when another one exists — the donation page
 * renders whatever is listed and stops calling out the missing international
 * option as soon as one is present.
 *
 * Only details that have been checked belong in `detail`.
 */
export interface DonationOption {
  /** Name of the payment route, e.g. "Daramet". */
  platform: string;
  /** Where the route works. Used to detect whether an international option exists. */
  region: 'Iran' | 'International';
  href: string;
  /** One short line shown under the button. */
  detail: string;
}

export const donationOptions: DonationOption[] = [
  {
    platform: 'Daramet',
    region: 'Iran',
    href: 'https://daramet.com/gsadra',
    detail: 'For donors in Iran.',
  },
];

/** True once an international route exists, so the page can drop its notice. */
export const hasInternationalOption = donationOptions.some(
  (option) => option.region === 'International',
);

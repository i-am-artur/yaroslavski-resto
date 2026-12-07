import { languageSelect } from '../../instances/languages/components/languageSelect/en';
import { CommonT } from './ua';

export const commonT = {
  ...languageSelect,
  logoAlt: 'Yaroslavskiy restaurant logo',
  aria: {
    languageSelect: 'Language selection',
    categorySelect: 'Category selection',
  },
  modeSwitch: {
    label: 'Ordering method',
    eatIn: 'Eat-in',
    delivery: 'Delivery',
  },
  tableSession: {
    expired: 'Your table session has expired. Please scan the QR code again',
  },
  callService: {
    callWaiter: 'Call a waiter',
  },
  showBasket: {
    order: 'My order',
  },
  product: {
    addToOrder: 'Add to order',
    addedToOrder: 'Added to order',
    loading: 'Loading…',
  },
  basket: {
    item: 'Item',
    quantity: 'Quantity',
    total: 'Total',
    placeOrder: 'Place order',
    thankYou: 'Thank you for your order!',
    backToMenu: 'Back to menu',
    orderError: 'Something went wrong. Please try again',
  },
  contacts: {
    name: 'Name',
    address: 'Address',
    phone: 'Phone',
    email: 'Email',
    comment: 'Comment',
    fieldRequired: 'This field is required',
    required: 'Required',
    cashOnDelivery: 'Payment in cash on delivery.',
    deliveryPrice:
      'The delivery fee depends on the city district and will be announced once your order is confirmed.',
    personalData:
      'Your personal data will be used to process your order, support your experience on this website, and for other purposes described in our',
    privacyPolicyLink: 'privacy policy',
    acceptTerms: 'I have read and agree to the website terms',
  },
  announcement: {
    greeting: 'Dear food lovers!',
    congrats: 'Merry Christmas and Happy New Year!',
    wish: 'May your Olivier salad always be fresh and your tangerines juicy!',
    closedIntro: 'With a heavy heart and a glass of champagne in hand, we announce:',
    closedDates: 'Our restaurant is closed on January 1 and 2!',
    why: 'Why? Because even chefs deserve Olivier salad and a TV series under a blanket. We are truly sorry to leave you hungry — a tragedy on the scale of “forgot to buy tangerines”!',
    reopen:
      'But don’t be sad! From January 3 we will be happy to welcome you again with open arms (and full plates).',
    offer:
      'Come by — we’ll treat you to our signature “Post-Holiday Detox” salad, with a discount for believing we would be back!',
    signOff: 'With love and appetite,',
    signature: 'Your Yaroslavskiy restaurant',
  },
} satisfies CommonT;

export default commonT;

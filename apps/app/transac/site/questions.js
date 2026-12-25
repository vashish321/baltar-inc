/* Used by the help page, and a few by the home page. Plain text only: search engines read them too. */
export const SHOPPERS = [
  ['Do I need an app?', 'No. There’ll be an app, but you’ll also be able to sign in on the web and see the same receipts. A copy goes to your phone’s wallet too.'],
  ['How does the receipt find me?', 'You set up a profile once and choose the cards you pay with. When you tap one of them, the same tap tells our system whose receipt it is, and it appears on your profile.'],
  ['Do I have to sign up?', 'Only if you want receipts to arrive by themselves. Without a profile, you can take one from a code on the till or ask for paper, and nobody will ask for your name or email address.'],
  ['Can I still get paper?', 'Yes. Paper stays available if you ask for it. We don’t think anyone should be forced onto a phone.'],
  ['What if my phone is dead?', 'If you tapped a card that’s on your profile, the receipt will be there when your phone is charged. Otherwise, ask for paper.'],
  ['Can I return something with a digital receipt?', 'That’s the aim. It carries the same details as the paper one: the shop, the date, the items, the tax and how you paid. Each shop still sets its own return policy.'],
  ['Does Transac pay for things?', 'No. You pay the way you do now, on the shop’s own terminal. Transac only handles the receipt.'],
];
export const SHOPS = [
  ['Do I have to change my till?', 'That’s what we’re trying to avoid. We’re starting with Clover, and planning for Square and Lightspeed. For older tills, the plan is an adapter that sits before the printer.'],
  ['Which tills work today?', 'None in a real shop yet. We’ve run sample sales through a Clover test account and a Stripe test reader.'],
  ['What will it cost?', 'We haven’t set a price. Asking for early access is free and doesn’t commit you to anything.'],
  ['What happens when the internet goes down?', 'Your printer keeps working. Transac is being designed so a sale never waits for it.'],
  ['Will my accountant accept it?', 'The Canada Revenue Agency accepts electronic records if they’re readable and kept long enough, generally six years from the end of the tax year. Check your own case with your accountant.'],
];
export const PRIVACY = [
  ['Will you sell what I buy?', 'No. What you buy isn’t for sale, to advertisers or anyone else.'],
  ['Can Transac see my card number?', 'No. The payment company handles the card, and we’re designing around a stand-in for its number. At most, a receipt shows the card type and its last digits, as paper does.'],
  ['Can the shop see my other receipts?', 'No. A shop sees its own sales and nothing from anywhere else.'],
];

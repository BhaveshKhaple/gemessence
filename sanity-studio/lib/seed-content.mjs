// The current published site's FAQ and pairings, shared with the static renderer.
export const COUPLES = [
  ['chrysocolla', 'rainbow-moonstone', 'Calm communication with connection and balance.'],
  ['green-aventurine', 'moonstone', 'Growth and opportunity with new beginnings.'],
  ['sodalite', 'turquoise', 'Honest communication with trust and harmony.'],
  ['rhodonite', 'carnelian', 'Compassion and care with creativity and drive.'],
  ['clear-quartz', 'black-agate', 'Clarity and positivity with grounding and strength.'],
  ['rose-quartz', 'tigers-eye', 'Love and affection with courage and confidence.'],
  ['amethyst', 'howlite', 'Calm and intuition with patience and peace.'],
]

export function siteFaq(config) {
  return [
    ['Are Gem Essence bracelets made of natural stones?', `Yes. Every bracelet uses natural stone beads, hand-strung in ${config.city}.`],
    ['How do I order?', `Tap Order on WhatsApp on any bracelet, or DM us on Instagram ${config.instagramHandle}. We confirm availability, the free size and delivery in the chat.`],
    ['Do you deliver outside the city?', 'Yes. We deliver across India. Message us on WhatsApp and we will share availability and delivery details. UPI is accepted.'],
    ['Do you accept UPI?', 'Yes. UPI is accepted. We deliver across India and confirm the details in the WhatsApp chat.'],
    ['Which bracelet should I choose?', 'Take the 60-second Find Your Crystal quiz, or tell us your intention on WhatsApp and we will suggest one.'],
    ['What size will fit me?', `Every bracelet is a ${config.braceletSize.toLowerCase()}. There is no size selector. The 7 Chakra bracelet has a 2.5-inch inner span. Message us on WhatsApp if you want help with the fit.`],
    ['How do I cleanse and recharge my bracelet?', 'See our free Crystal Care Guide. Moonlight, incense smoke, sound or a selenite plate all work. Selenite and pyrite should never go in water.'],
    ['Can I gift a bracelet?', `Yes. Tell us it is a gift on WhatsApp. ${config.firstOrderPerk} — mention ${config.firstOrderCode} with your first bracelet from us.`],
    ['Is there anything for a later order?', 'Crystal Circle: on your 3rd bracelet we add a complimentary gift.'],
    ['Do crystal bracelets have medical benefits?', 'No. Crystal meanings reflect traditional symbolism and personal intentions. They are not a substitute for medical advice or treatment.'],
    ['Do you offer couple sets?', 'Yes. The benefits guide lists seven couple sets, including Amethyst with Howlite and Rose Quartz with Tiger Eye. Send an enquiry on WhatsApp and we confirm both stones.'],
    ['Can I order a message or rashi bracelet?', 'Yes. Message bracelets and rashi bracelets are made to your idea. Share your preferred stone, wrist size and design idea on WhatsApp.'],
  ]
}

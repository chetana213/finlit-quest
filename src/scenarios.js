// src/scenarios.js
export const MONTHLY_SCENARIOS = [
  {
    month: 1,
    title: "The Tech Dilemma",
    description: "Your laptop screen starts flickering violently right before mid-exams. A repair costs ₹5,000 immediately, but a premium upgraded laptop is available for ₹30,000 on a 'No-Cost' EMI plan.",
    options: [
      {
        text: "Repair it & hold onto your liquid cash.",
        effect: { savings: -5000, investments: 0, expenses: 500 }
      },
      {
        text: "Buy the premium laptop on EMI (Upgrade your workflow).",
        effect: { savings: -3000, investments: 0, expenses: 2500 }
      }
    ]
  },
  {
    month: 2,
    title: "The Crypto FOMO",
    description: "A popular new cryptocurrency is surging, and everyone in your hostel group chat is making quick profits. They tell you to dump at least ₹8,000 into it immediately.",
    options: [
      {
        text: "Invest ₹8,000 (High risk, high reward!).",
        effect: { savings: -8000, investments: 8000, expenses: 0 }
      },
      {
        text: "Skip the hype. Put ₹3,000 into a safe Index Fund instead.",
        effect: { savings: -3000, investments: 3000, expenses: 0 }
      }
    ]
  },
  {
    month: 3,
    title: "The Birthday Bash",
    description: "It's your birthday month! Your close group expects a treat at a premium café. It will cost you around ₹6,000, or you can host a simple hostel-room maggi party for ₹1,000.",
    options: [
      {
        text: "Throw the premium café party (Memories over money!).",
        effect: { savings: -6000, investments: 0, expenses: 1000 }
      },
      {
        text: "Host the cozy hostel room party instead.",
        effect: { savings: -1000, investments: 0, expenses: 0 }
      }
    ]
  },
  {
    month: 4,
    title: "The Upskilling Opportunity",
    description: "An elite, industry-recognized Advanced Data Analytics & AI certification workshop is announced. The student pass costs ₹4,500, but it promises a major edge for upcoming placement season.",
    options: [
      {
        text: "Buy the certification course (Invest in yourself).",
        effect: { savings: -4500, investments: 2000, expenses: 0 }
      },
      {
        text: "Skip it and rely on free YouTube tutorials.",
        effect: { savings: 0, investments: 0, expenses: 0 }
      }
    ]
  },
  {
    month: 5,
    title: "Medical Emergency",
    description: "You suddenly catch a severe seasonal flu and need doctor consultations, medical tests, and prescriptions costing ₹4,000. You opted out of the student health cover pool last semester.",
    options: [
      {
        text: "Pay out of pocket from your emergency fund.",
        effect: { savings: -4000, investments: 0, expenses: 1000 }
      },
      {
        text: "Borrow money from a friend (Creates a liability for next month).",
        effect: { savings: 0, investments: 0, expenses: 5000 }
      }
    ]
  },
  {
    month: 6,
    title: "The Grand Concert",
    description: "Your favorite international artist or band announces a show in your city. Standard tickets are ₹7,000. It's a once-in-a-lifetime experience.",
    options: [
      {
        text: "Buy the ticket and go celebrate!",
        effect: { savings: -7000, investments: 0, expenses: 1500 }
      },
      {
        text: "Stay back, save the cash, and listen on Spotify.",
        effect: { savings: 0, investments: 0, expenses: 0 }
      }
    ]
  },
  {
    month: 7,
    title: "The Gym Membership Resolution",
    description: "An upscale fitness center opens nearby offering a massive 50% discount if you pay for a full annual membership upfront (₹10,000).",
    options: [
      {
        text: "Pay the ₹10,000 upfront for a healthy lifestyle.",
        effect: { savings: -10000, investments: 1000, expenses: 0 }
      },
      {
        text: "Pay a simple monthly fee of ₹1,500 as you go.",
        effect: { savings: -1500, investments: 0, expenses: 1500 }
      }
    ]
  },
  {
    month: 8,
    title: "Festival Splurge",
    description: "It's festival season! E-commerce stores are running massive 70% off sales on clothes and accessories. Your cart is filled with items worth ₹6,000.",
    options: [
      {
        text: "Empty the cart (New clothes, new vibes!).",
        effect: { savings: -6000, investments: 0, expenses: 500 }
      },
      {
        text: "Close the app. Only buy one single necessary item for ₹1,500.",
        effect: { savings: -1500, investments: 0, expenses: 0 }
      }
    ]
  },
  {
    month: 9,
    title: "Side-Hustle Revenue",
    description: "A freelance web development gig you took up on the side pays out an unexpected bonus of ₹15,000! How will you allocate it?",
    options: [
      {
        text: "Put the full amount directly into your Savings Wallet.",
        effect: { savings: 15000, investments: 0, expenses: 0 }
      },
      {
        text: "Invest 70% into blue-chip stocks and keep 30% to celebrate.",
        effect: { savings: 4500, investments: 10500, expenses: 0 }
      }
    ]
  },
  {
    month: 10,
    title: "Subscription Overload",
    description: "You realize you are subscribed to 4 different streaming and gaming platforms costing ₹2,000 every month altogether, though you barely use two of them.",
    options: [
      {
        text: "Keep them all (Convenience is king).",
        effect: { savings: 0, investments: 0, expenses: 2000 }
      },
      {
        text: "Cancel 3 unnecessary streams right now (Save ₹1,500/month).",
        effect: { savings: 1500, investments: 0, expenses: -1500 }
      }
    ]
  },
  {
    month: 11,
    title: "The Minor Accident",
    description: "You dent a rental scooter or car while traveling with friends. The company charges a penalty fee of ₹5,000 for damages.",
    options: [
      {
        text: "Pay the penalty instantly to clear your record.",
        effect: { savings: -5000, investments: 0, expenses: 0 }
      },
      {
        text: "Dispute it and drag it out (Saves money now, but risks legal penalty fees).",
        effect: { savings: 0, investments: 0, expenses: 7000 }
      }
    ]
  },
  {
    month: 12,
    title: "The Final Placement Suit",
    description: "Corporate placement drives are starting next week. You need a formal blazer suit. A custom-tailored suit costs ₹8,000, while a decent ready-made rental costs ₹2,000.",
    options: [
      {
        text: "Invest in buying a custom premium suit (First impressions matter).",
        effect: { savings: -8000, investments: 1000, expenses: 0 }
      },
      {
        text: "Rent the suit for ₹2,000 and save your remaining balance.",
        effect: { savings: -2000, investments: 0, expenses: 0 }
      }
    ]
  }
];
import { photos } from "./photos";
import type { CallExample, Photo, QA } from "./types";

export type FeatureKey =
  | "call-answering"
  | "booking"
  | "caller-details"
  | "transfers"
  | "business-knowledge"
  | "summaries";

export type Trade = {
  slug: string;
  name: string;
  singular: string;
  seo: { title: string; description: string };
  hero: { headline: string; intro: string; photo: Photo };
  /** One-line problem used on the homepage and solutions index. */
  indexLine: string;
  /** A short, typical request used as an example on index pages. */
  indexExample: string;
  pains: { title: string; body: string }[];
  call: CallExample;
  features: { key: FeatureKey; title: string; body: string }[];
  benefits: string[];
  setup: string[];
  faqs: QA[];
  close: { heading: string; body: string };
};

export const trades: Trade[] = [
  {
    slug: "plumbers",
    name: "Plumbers",
    singular: "plumber",
    seo: {
      title: "AI Phone Answering for Plumbers",
      description:
        "Answervio answers your calls while you're on a job, asks what's leaking, takes the postcode and books the visit into your calendar. Urgent leaks go straight to you.",
    },
    hero: {
      headline: "Fix the leak. Don't lose the next call.",
      intro:
        "When you're under a sink with the water off, Answervio picks up, finds out what's wrong, takes the address and books the visit into your calendar. A leak that won't stop goes straight through to you.",
      photo: photos.plumberPipework,
    },
    indexLine: "Burst pipes, blocked drains and bathroom quotes, all arriving while your hands are wet.",
    indexExample: "“There's water dripping under my kitchen sink. Can someone come tomorrow?”",
    pains: [
      {
        title: "Calls arrive mid-job",
        body: "You can't answer with a grip in one hand and the stopcock off. By the time you ring back, they've found someone else.",
      },
      {
        title: "Every leak sounds urgent",
        body: "Some are. Plenty can wait until Thursday. Sorting one from the other over the phone eats into your day.",
      },
      {
        title: "Quotes need details first",
        body: "A bathroom refit or a new installation needs an address, a description and a visit before you can put a price on it.",
      },
      {
        title: "The same questions, all day",
        body: "Do you cover my area? Do you work weekends? Is there a call-out charge? Answering them by hand adds up.",
      },
    ],
    call: {
      lines: [
        { who: "caller", text: "Hi, there's water dripping from under my kitchen sink. It's not pouring, but it's getting worse." },
        { who: "answervio", text: "Sorry to hear that. Is it a steady drip, or is water spreading across the floor?" },
        { who: "caller", text: "Just a drip into the cupboard. I've put a bowl under it." },
        { who: "answervio", text: "Thanks. I can book a plumber to take a look. Could I take your name and postcode?" },
        { who: "caller", text: "Dan Okafor, BS3 4QT." },
        { who: "answervio", text: "Thank you, Dan. There's a slot tomorrow between 8 and 10 am. Would that suit?" },
        { who: "caller", text: "Yes, that's fine." },
        { who: "answervio", text: "You're booked in for tomorrow, 8 to 10 am. I'll text you a confirmation now." },
      ],
      sheet: {
        title: "Job sheet",
        reference: "Example",
        rows: [
          { label: "Job", value: "Leak under kitchen sink" },
          { label: "Customer", value: "Dan Okafor" },
          { label: "Postcode", value: "BS3 4QT" },
          { label: "Urgency", value: "Slow drip, contained" },
          { label: "Visit", value: "Tomorrow, 8–10 am" },
        ],
        status: "Booked",
        statusNote: "Confirmation text sent",
      },
      aside: "If the caller had said water was spreading, your urgent rule would apply instead and the call would come through to you.",
    },
    features: [
      { key: "booking", title: "Visits go into your calendar", body: "Routine jobs are booked into free slots in Google Calendar, Cal.com or Calendly, with a text confirmation to the customer." },
      { key: "transfers", title: "Real emergencies reach you", body: "Write a rule for leaks that won't stop and Answervio puts those calls through to your mobile, or takes an urgent message." },
      { key: "business-knowledge", title: "It knows your patch", body: "Postcodes you cover, call-out charges, working hours: callers get your answers, not a guess." },
    ],
    benefits: [
      "Fewer missed calls to chase at the end of the day",
      "Leaks sorted by your own urgency rules",
      "Quote requests arrive with the details you need",
      "Customers get a confirmation without you lifting the phone",
    ],
    setup: [
      "List the postcodes or towns you cover.",
      "Explain your call-out charge, or tell it not to discuss prices.",
      "Write an urgent rule, such as: “If water is spreading or can't be turned off, put the call through to my mobile.”",
      "Decide which jobs it books and which become quote requests, such as bathroom refits.",
    ],
    faqs: [
      {
        q: "Can it tell an emergency from a routine job?",
        a: "It follows the rules you write. Describe the situations you treat as urgent, such as water spreading or no water at all, and say what should happen: put through to you, or an urgent message. It doesn't decide to send anyone out.",
      },
      {
        q: "Will it give callers DIY advice?",
        a: "It only says what you tell it to. We'd suggest keeping it to booking visits and passing on your information, rather than repair instructions.",
      },
      {
        q: "Can it take details for bathroom quotes?",
        a: "Yes. Ask it to collect what you need, such as the address, what they want doing and when, and it all appears in the call summary for you to follow up.",
      },
    ],
    close: {
      heading: "Keep your hands on the job.",
      body: "Answervio takes the call, the details and the booking. You get the summary.",
    },
  },
  {
    slug: "electricians",
    name: "Electricians",
    singular: "electrician",
    seo: {
      title: "AI Receptionist for Electricians",
      description:
        "Answervio answers while you're testing circuits or up in a loft. It books EICRs and estimates, takes the details you need and puts safety concerns straight through to you.",
    },
    hero: {
      headline: "Stay focused on the wiring. We'll handle the ringing.",
      intro:
        "Answervio answers while you're testing a circuit or crawling through a loft. It books EICRs and estimates, collects the details you need and puts anything that sounds unsafe straight through to you.",
      photo: photos.electrician,
    },
    indexLine: "Faults, EICRs and EV charger enquiries, without breaking off mid-circuit.",
    indexExample: "“I need an EICR for a rental flat. When's your next slot?”",
    pains: [
      {
        title: "You can't stop mid-test",
        body: "Answering the phone with the board open and the power off isn't an option, and a missed call rarely rings twice.",
      },
      {
        title: "Safety calls need you",
        body: "A burning smell or a scorched socket needs a person, now. A quote for outside lights can wait until this evening.",
      },
      {
        title: "Enquiries need qualifying",
        body: "EV chargers, rewires and consumer unit upgrades all need the right questions answered before you can price them.",
      },
      {
        title: "Landlord work means admin",
        body: "EICRs for landlords and agents come with addresses, access arrangements and deadlines to keep track of.",
      },
    ],
    call: {
      lines: [
        { who: "caller", text: "Hello, I'm a landlord and I need an electrical safety certificate for a rental flat." },
        { who: "answervio", text: "I can help with that. Is it an EICR you need, and how many bedrooms does the flat have?" },
        { who: "caller", text: "Yes, an EICR. It's a two-bed." },
        { who: "answervio", text: "Thank you. Could I take your name, the property's postcode and how we'd get access?" },
        { who: "caller", text: "Priya Shah. It's LS6 2AB, and the tenant will be in." },
        { who: "answervio", text: "Thanks, Priya. I have Wednesday at 9 am available. Shall I book that?" },
        { who: "caller", text: "Wednesday's good." },
        { who: "answervio", text: "Booked for Wednesday at 9 am. I'll text you a confirmation now." },
      ],
      sheet: {
        title: "Job sheet",
        reference: "Example",
        rows: [
          { label: "Job", value: "EICR, two-bed rental flat" },
          { label: "Customer", value: "Priya Shah (landlord)" },
          { label: "Postcode", value: "LS6 2AB" },
          { label: "Access", value: "Tenant at home" },
          { label: "Visit", value: "Wednesday, 9:00 am" },
        ],
        status: "Booked",
        statusNote: "Confirmation text sent",
      },
      aside: "A caller mentioning a burning smell or sparks would follow your safety rule and be put straight through to you.",
    },
    features: [
      { key: "transfers", title: "Safety concerns come straight to you", body: "Tell it which words matter, such as burning, sparking or shocks, and those calls are put through to the number you choose." },
      { key: "caller-details", title: "The right questions, every time", body: "Property type, access, what's tripping, whether there's off-street parking for a charger: whatever you need to know first." },
      { key: "booking", title: "Certificates and estimates, booked", body: "EICRs, surveys and estimates go into free slots in your calendar, with a confirmation text to the customer." },
    ],
    benefits: [
      "No more breaking off mid-job to answer the phone",
      "Safety calls reach you, routine work gets booked",
      "EV and rewire enquiries arrive already qualified",
      "Landlord bookings come with access details",
    ],
    setup: [
      "Write a safety rule: anything mentioning burning smells, sparks, scorching or shocks is put through to you.",
      "Say which jobs you only price after a survey, such as rewires and consumer units.",
      "Add the questions you ask about EV chargers, like parking and the age of the consumer unit.",
      "Give it your EICR price or a starting price, if you're happy to share one.",
    ],
    faqs: [
      {
        q: "Will it give electrical safety advice?",
        a: "No. It's not a substitute for an electrician and shouldn't tell anyone how to fix something. You can give it a safe instruction to pass on, such as advising callers in danger to contact the emergency services, and have the call put through to you.",
      },
      {
        q: "Can it qualify EV charger enquiries?",
        a: "Yes. Give it the questions you'd ask, and the answers appear in the call summary so you can price the job or book a survey.",
      },
      {
        q: "Can it book EICRs for letting agents?",
        a: "Yes. It can take the property address, the agent's or landlord's details and access arrangements, then book an available slot.",
      },
    ],
    close: {
      heading: "Stay on the tools.",
      body: "Answervio books the routine work and passes the urgent calls to you.",
    },
  },
  {
    slug: "heating-engineers",
    name: "Heating engineers",
    singular: "heating engineer",
    seo: {
      title: "AI Receptionist for Heating Engineers",
      description:
        "Breakdowns, annual boiler services and new installation enquiries, answered while you work. Answervio books services and puts no-heat priorities through to you.",
    },
    hero: {
      headline: "The first cold morning shouldn't bury your phone.",
      intro:
        "Breakdowns, annual services and new boiler enquiries all arrive at once when the weather turns. Answervio answers them, books what can be booked and puts the priority calls through to you.",
      photo: photos.heatingPlantRoom,
    },
    indexLine: "Breakdowns, annual services and seasonal rushes, handled while you're on the tools.",
    indexExample: "“I'd like to book my annual boiler service, please.”",
    pains: [
      {
        title: "Seasonal spikes",
        body: "The first frost brings a week's worth of calls in a single morning, while you're already booked solid.",
      },
      {
        title: "Services mean phone tag",
        body: "Annual services are steady work, but agreeing a time can take three calls and a voicemail.",
      },
      {
        title: "Breakdowns need sorting",
        body: "No heating with a newborn in the house isn't the same as a radiator that's slow to warm up.",
      },
      {
        title: "Installs need a survey",
        body: "New boilers and heat pumps need a home visit before anyone can give a sensible price.",
      },
    ],
    call: {
      lines: [
        { who: "caller", text: "Hi, I'd like to book my annual boiler service." },
        { who: "answervio", text: "Of course. Is it a combi boiler, and roughly how old is it?" },
        { who: "caller", text: "It's a combi, about six years old." },
        { who: "answervio", text: "Thanks. Could I take your name and postcode?" },
        { who: "caller", text: "Helen Price, EX4 1PL." },
        { who: "answervio", text: "Thank you, Helen. I can offer Monday at 11 am or Thursday at 2 pm. Which suits you?" },
        { who: "caller", text: "Thursday at two, please." },
        { who: "answervio", text: "Done. You're booked for Thursday at 2 pm, and I'll text you a confirmation." },
      ],
      sheet: {
        title: "Job sheet",
        reference: "Example",
        rows: [
          { label: "Job", value: "Annual boiler service" },
          { label: "Boiler", value: "Combi, about 6 years old" },
          { label: "Customer", value: "Helen Price" },
          { label: "Postcode", value: "EX4 1PL" },
          { label: "Visit", value: "Thursday, 2:00 pm" },
        ],
        status: "Booked",
        statusNote: "Confirmation text sent",
      },
      aside: "Callers reporting no heating or hot water follow the priority rule you set, for example being put through to you.",
    },
    features: [
      { key: "booking", title: "Services booked without the back-and-forth", body: "It offers your free slots and books the visit, then texts the customer a confirmation." },
      { key: "transfers", title: "Priorities by your rules", body: "No heat with a vulnerable person at home? Have those calls put through to you, or flagged as an urgent message." },
      { key: "caller-details", title: "Useful details before you arrive", body: "Boiler type, age, the fault the customer describes and any error code they can read out." },
    ],
    benefits: [
      "Busy mornings don't turn into lost work",
      "Annual services booked without phone tag",
      "Breakdowns prioritised the way you'd do it",
      "Install enquiries become survey visits",
    ],
    setup: [
      "Add your service price, or a starting price, if you want it shared.",
      "Write a priority rule for no heating or hot water, especially where someone vulnerable is at home.",
      "Ask it to book a survey for new boiler and heat pump enquiries rather than quote.",
      "Include the instruction you want callers who smell gas to hear, such as contacting the gas emergency line straight away.",
    ],
    faqs: [
      {
        q: "Can it book annual services?",
        a: "Yes. It checks your calendar, offers free times, books the service and texts the customer a confirmation. It can handle reschedules too.",
      },
      {
        q: "What if someone reports a gas smell?",
        a: "Answervio isn't an emergency service and won't try to diagnose anything. Include the instruction you want given, normally to contact the gas emergency line straight away, and a rule to alert you.",
      },
      {
        q: "Can it prioritise vulnerable customers?",
        a: "You can write a rule for it. For example: if the caller has no heating and mentions an elderly person, a baby or a medical condition, put the call through to me.",
      },
    ],
    close: {
      heading: "Ready for the first cold snap?",
      body: "Set Answervio up now and the rush gets answered while you work through it.",
    },
  },
  {
    slug: "roofers",
    name: "Roofers",
    singular: "roofer",
    seo: {
      title: "AI Answering Service for Roofers",
      description:
        "Answervio takes leak reports, storm damage calls and quote enquiries while you're up on a roof, and books inspection visits into your calendar.",
    },
    hero: {
      headline: "You're up on a roof. Your customers still get an answer.",
      intro:
        "Ladders, scaffolding and harnesses don't mix with answering calls. Answervio takes leak reports, inspection requests and quote enquiries, and books survey visits while you finish the job.",
      photo: photos.roofer,
    },
    indexLine: "Leaks, storm damage and inspection requests, taken while you're up a ladder.",
    indexExample: "“We lost some tiles in the wind and there's a damp patch on the ceiling.”",
    pains: [
      {
        title: "Weather brings a wave",
        body: "After a storm, everyone with a slipped tile rings on the same morning, and the phone doesn't stop.",
      },
      {
        title: "You can't climb down for every call",
        body: "Coming off the roof to answer the phone costs time and isn't the safest habit.",
      },
      {
        title: "Every quote needs a look",
        body: "Roof work nearly always needs an inspection, so the call is really about booking the visit.",
      },
      {
        title: "Small jobs fill the gaps",
        body: "Gutter clears and minor repairs keep the diary full, if someone takes the details.",
      },
    ],
    call: {
      lines: [
        { who: "caller", text: "Hi, we lost a few tiles in the wind last night and there's a damp patch on the bedroom ceiling." },
        { who: "answervio", text: "Sorry to hear that. Is water coming through now, or is it just a damp patch?" },
        { who: "caller", text: "Just a damp patch at the moment." },
        { who: "answervio", text: "Thanks. I can arrange for someone to inspect the roof. Could I take your name and postcode?" },
        { who: "caller", text: "Tom Reed, CF14 3NR." },
        { who: "answervio", text: "Thank you, Tom. The earliest inspection is Friday at 10 am. Would that work?" },
        { who: "caller", text: "Friday's fine." },
        { who: "answervio", text: "You're booked for an inspection on Friday at 10 am. I'll text you a confirmation now." },
      ],
      sheet: {
        title: "Job sheet",
        reference: "Example",
        rows: [
          { label: "Job", value: "Storm damage, missing tiles" },
          { label: "Customer", value: "Tom Reed" },
          { label: "Postcode", value: "CF14 3NR" },
          { label: "Condition", value: "Damp patch, not actively leaking" },
          { label: "Visit", value: "Friday, 10:00 am inspection" },
        ],
        status: "Visit booked",
        statusNote: "Confirmation text sent",
      },
      aside: "If water were coming through, your active-leak rule would apply: put through to you, or flagged as urgent.",
    },
    features: [
      { key: "booking", title: "Inspections, booked", body: "It books survey and inspection visits into your free slots, so the next step is already in the diary." },
      { key: "caller-details", title: "The condition, in their words", body: "What's happened, where, whether water is coming in, and how to reach them." },
      { key: "call-answering", title: "Weather spikes, answered", body: "When the phone rings all morning after a storm, callers get a helpful answer instead of voicemail." },
    ],
    benefits: [
      "Stay on the roof until the job's done",
      "Storm calls get an answer, not voicemail",
      "Inspections booked straight into your diary",
      "Active leaks flagged by your rules",
    ],
    setup: [
      "Tell it to book inspections rather than give prices for roof work.",
      "Write a rule for active leaks: put through to you, or take an urgent message.",
      "Add the areas you cover, so out-of-area callers know straight away.",
      "List what you do and don't take on: tiles, flat roofs, guttering, fascias, chimneys.",
    ],
    faqs: [
      {
        q: "Can it quote for roof work?",
        a: "It can share whatever price guidance you give it, such as a starting price for a gutter clear. Most roofers ask it to book an inspection for anything bigger.",
      },
      {
        q: "What happens with active leaks?",
        a: "You decide. A common rule is to put calls about water coming through the ceiling straight through to you, and book everything else.",
      },
      {
        q: "Can it ask callers for photos?",
        a: "Answervio takes details by phone. If you'd like photos before a visit, add an instruction telling callers where to send them, such as your email address.",
      },
    ],
    close: {
      heading: "Finish the ridge. We'll take the call.",
      body: "Answervio books the inspection and leaves you a summary for when you're back on the ground.",
    },
  },
  {
    slug: "builders",
    name: "Builders",
    singular: "builder",
    seo: {
      title: "AI Call Answering for Builders & Contractors",
      description:
        "New project enquiries, site visits and quote requests, answered while you're on site. Answervio books visits and gives you a summary to price from, day or night.",
    },
    hero: {
      headline: "Keep the site moving. Let the enquiries come to you.",
      intro:
        "Extension enquiries and quote requests don't wait for a tea break. Answervio answers, finds out what the customer is planning, books the site visit and leaves you a tidy summary to price from.",
      photo: photos.builder,
    },
    indexLine: "Extensions, renovations and quote requests, captured while you're on site.",
    indexExample: "“We're planning a rear extension and want to get a quote.”",
    pains: [
      {
        title: "Big jobs start with a call",
        body: "An extension enquiry can be months of work, but it arrives while you're laying blocks with mortar on your hands.",
      },
      {
        title: "Site visits take arranging",
        body: "Agreeing a time to look at a job can take a week of missed calls and evening texts.",
      },
      {
        title: "Not every enquiry fits",
        body: "Jobs outside your area or the kind of work you don't do still take time to turn down politely.",
      },
      {
        title: "Everyone uses one phone",
        body: "New enquiries, existing clients and suppliers all ring the same number, usually at once.",
      },
    ],
    call: {
      lines: [
        { who: "caller", text: "Hi, we're thinking about a single-storey rear extension and wanted to get a quote." },
        { who: "answervio", text: "Thanks for calling. Do you have plans drawn up yet, or are you at the ideas stage?" },
        { who: "caller", text: "We've got drawings from an architect." },
        { who: "answervio", text: "That's helpful. The next step is a site visit. Could I take your name and the property's postcode?" },
        { who: "caller", text: "Sam Hughes, OX4 2JY." },
        { who: "answervio", text: "Thank you, Sam. I can book a site visit on Tuesday at 5 pm. Does that suit?" },
        { who: "caller", text: "Yes, Tuesday at five works." },
        { who: "answervio", text: "Booked for Tuesday at 5 pm. I'll text you a confirmation now." },
      ],
      sheet: {
        title: "Job sheet",
        reference: "Example",
        rows: [
          { label: "Job", value: "Single-storey rear extension" },
          { label: "Customer", value: "Sam Hughes" },
          { label: "Postcode", value: "OX4 2JY" },
          { label: "Notes", value: "Architect's drawings ready" },
          { label: "Visit", value: "Tuesday, 5:00 pm site visit" },
        ],
        status: "Visit booked",
        statusNote: "Confirmation text sent",
      },
      aside: "An existing client asking for you by name could be put through during working hours, or have a message taken.",
    },
    features: [
      { key: "caller-details", title: "Project details up front", body: "Plans, rough budget, timescale and access, gathered before you set foot on site." },
      { key: "booking", title: "Site visits, booked", body: "It offers your free slots for surveys and site visits and texts the customer a confirmation." },
      { key: "transfers", title: "Existing clients still reach you", body: "Put known clients or suppliers through during working hours, or take a message for later." },
    ],
    benefits: [
      "Enquiries captured without leaving the site",
      "Site visits booked without phone tag",
      "Summaries you can price from",
      "Polite answers for jobs you don't take",
    ],
    setup: [
      "List the work you take on, and the work you don't.",
      "Set the areas you'll travel to.",
      "Ask it to collect project details: plans, rough budget, timescale.",
      "Write a rule for existing clients and suppliers: put through in working hours, otherwise take a message.",
    ],
    faqs: [
      {
        q: "Can it turn away jobs I don't do?",
        a: "Yes. Tell it what you don't take on, and it will explain politely. You can also ask it to take the caller's details anyway in case you change your mind.",
      },
      {
        q: "Will it promise start dates or prices?",
        a: "No. It only says what you've told it. It books visits into free slots in your calendar and leaves the pricing to you.",
      },
      {
        q: "Can existing clients still get hold of me?",
        a: "Yes. Write a rule for them, such as putting their calls through during working hours, or taking a message to pass on.",
      },
    ],
    close: {
      heading: "Keep building. We'll book the next job in.",
      body: "Answervio handles the first call so the next project is already in your diary.",
    },
  },
  {
    slug: "property-maintenance",
    name: "Property maintenance",
    singular: "property maintenance team",
    seo: {
      title: "AI Call Handling for Property Maintenance",
      description:
        "Answervio logs tenant repair requests in a consistent way, books routine visits and passes urgent problems to whoever's on call. For maintenance teams, landlords and agents.",
    },
    hero: {
      headline: "Every repair request, logged properly the first time.",
      intro:
        "Tenants, landlords and agents all ring about different things. Answervio takes the same structured details for every request, books routine visits and passes urgent problems to the person on call.",
      photo: photos.maintenance,
    },
    indexLine: "Tenant repair requests, inspections and urgent problems, logged the same way every time.",
    indexExample: "“We've had no hot water since this morning.”",
    pains: [
      {
        title: "Requests arrive vague",
        body: "“The boiler's playing up” doesn't tell you the address, the access arrangements or whether there's any hot water.",
      },
      {
        title: "Urgency varies wildly",
        body: "A dripping tap and water through a ceiling arrive on the same line, often within minutes of each other.",
      },
      {
        title: "Lots of people, lots of properties",
        body: "Tenants, landlords, letting agents and contractors all need something different from the same phone number.",
      },
      {
        title: "Calls after the office shuts",
        body: "Tenants report problems in the evening, when nobody's at the desk to take the details.",
      },
    ],
    call: {
      lines: [
        { who: "caller", text: "Hi, I rent a flat on Albert Road. We've had no hot water since this morning." },
        { who: "answervio", text: "I'm sorry about that. Can I take your name, the address and a contact number?" },
        { who: "caller", text: "Ellie Martin, Flat 3, Albert Road, M14. This number's fine." },
        { who: "answervio", text: "Thank you, Ellie. Is the heating working, and is anyone at the property elderly or vulnerable?" },
        { who: "caller", text: "Heating's on, it's just the hot water. And no, it's just me." },
        { who: "answervio", text: "Thanks. I can book an engineer for tomorrow between 12 and 2 pm. Does that work?" },
        { who: "caller", text: "Yes, I'll be in." },
        { who: "answervio", text: "Booked for tomorrow, 12 to 2 pm. I'll text you a confirmation now." },
      ],
      sheet: {
        title: "Repair request",
        reference: "Example",
        rows: [
          { label: "Issue", value: "No hot water, heating working" },
          { label: "Tenant", value: "Ellie Martin" },
          { label: "Property", value: "Flat 3, Albert Road, M14" },
          { label: "Vulnerable occupant", value: "No" },
          { label: "Visit", value: "Tomorrow, 12–2 pm" },
        ],
        status: "Booked",
        statusNote: "Confirmation text sent",
      },
      aside: "Water coming through a ceiling, or no heating with a vulnerable tenant, would follow your urgent rule and go to the on-call number.",
    },
    features: [
      { key: "caller-details", title: "Structured intake", body: "The same questions for every request: property, contact, issue, access and urgency, so nothing comes back half-written." },
      { key: "transfers", title: "Urgent problems escalated", body: "Your rules decide what counts as urgent, and those calls are put through to the number you choose." },
      { key: "summaries", title: "A record of every call", body: "Summaries, transcripts and caller details sit together in one dashboard, ready to pass on." },
    ],
    benefits: [
      "Consistent details for every repair request",
      "Evening calls logged, not lost",
      "Urgent issues reach whoever's on call",
      "A clear record of what was reported, and when",
    ],
    setup: [
      "Write the questions every request needs: address, contact number, description, access.",
      "Define urgent, such as water through a ceiling, no heating in winter or a security problem.",
      "Point the transfer number at your on-call phone.",
      "Decide which visits tenants can book directly and which need approval first.",
    ],
    faqs: [
      {
        q: "Can it take tenant calls out of hours?",
        a: "Yes. Set it to answer in the evenings and at weekends, and every request is logged with a summary for the morning, unless it meets your urgent rule.",
      },
      {
        q: "Can urgent calls go to whoever's on call?",
        a: "It puts urgent calls through to the number you choose. If the on-call phone changes hands through the week, use a shared on-call number and point Answervio at that.",
      },
      {
        q: "Will it promise tenants a repair time?",
        a: "No. It only offers slots that are free in your calendar, or logs the request for your team to schedule.",
      },
    ],
    close: {
      heading: "Every request in, logged the same way.",
      body: "Answervio takes the details so your team can get on with the repairs.",
    },
  },
];

export const tradeBySlug = (slug: string) => trades.find((t) => t.slug === slug);

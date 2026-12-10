// Services grouped the way the site is: the three doors, then the open options.
export const serviceGroups = [
  {
    label: "Love Your Closet",
    options: [
      { value: "closet-studio", label: "Studio Apt Closet — $495 (up to 24 sq ft)" },
      { value: "closet-townhouse", label: "TownHouse Apt Closet — $1,295 (25–36 sq ft)" },
      { value: "closet-penthouse", label: "Penthouse Suite Closet — $1,995 (37–64 sq ft)" },
      { value: "closet-organization", label: "Closet Organization — not sure of the size / larger than 64 sq ft" },
    ],
  },
  {
    label: "Love Your Style",
    options: [
      { value: "style-debut", label: "New You — Style Debut — $299 (3 hours)" },
      { value: "denim-fit", label: "Perfect Denim District Fit — $20 booking fee" },
      { value: "style-session", label: "Style Session — $99/hr studio · $109/hr home (incl. $49 clothing credit)" },
      { value: "style-party", label: "Style Party — $99 minimum booking fee" },
    ],
  },
  {
    label: "Love Yourself",
    options: [
      { value: "hair-session", label: "Egalle Healthy Hair Session — $20 booking fee" },
      { value: "hair-party", label: "Egalle Hair Care Party — $99 booking fee" },
      { value: "metabolic-review", label: "Trilivy 1-on-1 Metabolic Review — $20 booking fee" },
      { value: "wellness-party", label: "Trilivy Wellness Party — $99 booking fee" },
    ],
  },
  {
    label: "Not Sure / Consultation",
    options: [
      { value: "not-sure", label: "Not sure yet — help me choose" },
      { value: "consultation", label: "Set up a consultation" },
    ],
  },
];

export const serviceOptions = serviceGroups.flatMap((group) => group.options);

export const isClosetService = (value) => typeof value === "string" && value.startsWith("closet-");

export const closetScopeOptions = [
  "Small non-walk-in (up to 24 sq ft)",
  "Small walk-in (25–36 sq ft)",
  "Large walk-in (37–64 sq ft)",
  "Larger than 64 sq ft — I'd like a photo / FaceTime estimate",
  "Not sure yet",
];

export const formatOptions = [
  { value: "in-home", label: "In my home" },
  { value: "virtual", label: "Virtually" },
  { value: "studio", label: "In a studio space" },
  { value: "unsure", label: "Not sure yet — please advise" },
];

export const emptyInquiry = {
  full_name: "",
  email: "",
  phone: "",
  service: "",
  occasion_type: "",
  season: "",
  closet_scope: "",
  preferred_date: "",
  availability: "",
  session_format: "",
  goals: "",
  notes: "",
  privacy_consent: false,
  marketing_consent: false,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

export function validateInquiry(values, mode) {
  const errors = {};

  if (!values.full_name.trim() || values.full_name.trim().length < 2) {
    errors.full_name = "Please enter your name so we know who we're speaking with.";
  }

  if (!values.email.trim()) {
    errors.email = "Please enter an email address so we can reply.";
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "That email address doesn't look quite right — please check it.";
  }

  if (mode !== "contact") {
    if (!values.service) {
      errors.service = "Please choose the service you're interested in.";
    }
    if (!values.goals.trim() || values.goals.trim().length < 10) {
      errors.goals = "A sentence or two about what you'd like help with is all we need.";
    }
  } else if (!values.goals.trim() || values.goals.trim().length < 10) {
    errors.goals = "Please tell us a little about what you'd like to ask.";
  }

  if (!values.privacy_consent) {
    errors.privacy_consent = "Please confirm you've read the privacy policy.";
  }

  return errors;
}

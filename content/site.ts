// All site copy, locked to the approved single-page design. Edit here,
// not in components.

export const site = {
  name: "TACEDGE",
  url: "https://tacedge.co.nz",
  email: "info@tacedge.co.nz",
  title: "TACEDGE · Shared Clarity",
  description:
    "Field capture, quality assurance and reporting for ground engineering. In production on anchoring and drilling across New Zealand, Australia and Samoa.",
};

export const hero = {
  headlineLines: ["Shared", "Clarity."],
  subhead:
    "Field capture, quality assurance and reporting for ground engineering.",
};

export const cta = {
  label: "Arrange a demonstration",
  href: `mailto:${site.email}?subject=${encodeURIComponent(
    "TAC-EDGE demonstration request",
  )}`,
};

export const footer = {
  stages: ["Configure.", "Capture.", "Confirm."],
  production:
    "In production on anchoring and drilling · New Zealand, Australia and Samoa",
};

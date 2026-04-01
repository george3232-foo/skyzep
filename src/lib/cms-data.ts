import { getCollection, getPageContent } from "./cms";

// These functions are for use in Server Components only.
// They read from CMS JSON files with fallbacks.

export function getSiteSettings() {
  return getCollection("site-settings");
}

export function getNavLinks() {
  return getCollection("nav");
}

export function getFooterContent() {
  return getCollection("footer");
}

export function getServices() {
  return getCollection("services");
}

export function getAdditionalServices() {
  return getCollection("additional-services");
}

export function getTestimonials() {
  return getCollection("testimonials");
}

export function getDestinations() {
  return getCollection("destinations");
}

export function getValues() {
  return getCollection("values");
}

export function getStats() {
  return getCollection("stats");
}

export function getTrustBar() {
  return getCollection("trust-bar");
}

export function getProcessSteps() {
  return getCollection("process-steps");
}

export function getContactForm() {
  return getCollection("contact-form");
}

export function getNotFoundContent() {
  return getCollection("404");
}

export function getHomePage() {
  return getPageContent("home");
}

export function getServicesPage() {
  return getPageContent("services");
}

export function getAboutPage() {
  return getPageContent("about");
}

export function getContactPage() {
  return getPageContent("contact");
}

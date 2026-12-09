import LegalDocument from './LegalDocument';
import LegalBlocks from './LegalBlocks';
import privacyPolicyContent from '../legal/privacyPolicyContent';

// The text comes from "Suwela (PVT) Ltd — Privacy Policy.docx" via
// scripts/docx-to-legal.py. Change the Word document, regenerate, and bump
// LEGAL_VERSION in ../legal — never hand-edit the generated content.
const PrivacyPolicy = () => (
  <LegalDocument
    title="Privacy Policy"
    subtitle="How Suwela collects, uses, shares and protects your personal data and health information, and the rights you have over it."
  >
    <LegalBlocks blocks={privacyPolicyContent} />
  </LegalDocument>
);

export default PrivacyPolicy;

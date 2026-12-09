import LegalDocument from './LegalDocument';
import LegalBlocks from './LegalBlocks';
import termsContent from '../legal/termsContent';

// The text comes from "Suwela (PVT) Ltd — Terms of Service.docx" via
// scripts/docx-to-legal.py. Change the Word document, regenerate, and bump
// LEGAL_VERSION in ../legal — never hand-edit the generated content.
const Terms = () => (
  <LegalDocument
    title="Terms of Service"
    subtitle="The terms that govern Suwela Medical Hub for patients, healthcare providers and visitors."
  >
    <LegalBlocks blocks={termsContent} />
  </LegalDocument>
);

export default Terms;

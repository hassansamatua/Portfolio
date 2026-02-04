-- Fix the section key from "Hokme" to "hero" so the website can find it
UPDATE portfolio_sections 
SET 
    section_key = 'hero'
WHERE section_key = 'Hokme';

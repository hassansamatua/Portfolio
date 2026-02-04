-- Fix the section key from "Hokme" to "hero" and update title
UPDATE portfolio_sections 
SET 
    section_key = 'hero',
    title = 'Your Name'
WHERE section_key = 'Hokme';

-- Fix the hero section with your actual content
UPDATE portfolio_sections 
SET 
    title = 'Your Name',
    content = 'Passionate about creating beautiful, functional, and user-centered digital experiences. With expertise in modern web technologies and a keen eye for design, I bring ideas to life.'
WHERE section_key = 'hero' OR section_key = 'Hokme';

-- Also update about section with proper content
UPDATE portfolio_sections 
SET 
    title = 'About Me',
    content = 'I am a passionate web developer and graphic designer with a keen eye for detail and a love for creating beautiful, functional digital experiences.'
WHERE section_key = 'about';

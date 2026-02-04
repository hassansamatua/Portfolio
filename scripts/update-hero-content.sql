-- Update hero section with the exact content you want
UPDATE portfolio_sections 
SET 
    title = 'Your Name',
    content = 'Passionate about creating beautiful, functional, and user-centered digital experiences. With expertise in modern web technologies and a keen eye for design, I bring ideas to life.'
WHERE section_key = 'hero';

-- If no hero section exists, insert it
INSERT IGNORE INTO portfolio_sections (section_key, title, content, order_index, is_active) 
VALUES ('hero', 'Your Name', 'Passionate about creating beautiful, functional, and user-centered digital experiences. With expertise in modern web technologies and a keen eye for design, I bring ideas to life.', 1, 1);

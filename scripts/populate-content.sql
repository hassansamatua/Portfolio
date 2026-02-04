-- Clear existing sections
DELETE FROM portfolio_sections;

-- Insert actual content from home page components
INSERT INTO portfolio_sections (section_key, title, content, order_index, is_active) VALUES 
('hero', 'Your Name', 'Passionate about creating beautiful, functional, and user-centered digital experiences. With expertise in modern web technologies and a keen eye for design, I bring ideas to life.', 1, 1),
('about', 'About Me', 'I am a passionate web developer and graphic designer with a keen eye for detail and a love for creating beautiful, functional digital experiences.', 2, 1),
('services', 'Services', 'I offer comprehensive web development and graphic design services to help your business grow and succeed in the digital world.', 3, 1);

-- Clear existing projects
DELETE FROM projects;

-- Insert sample projects from the components
INSERT INTO projects (title, description, technologies, project_url, github_url, image_url, featured, order_index, is_active) VALUES 
('Featured E-Commerce Platform', 'A full-stack e-commerce solution with payment integration and admin dashboard.', '["React", "Node.js", "MongoDB", "Stripe"]', 'https://example.com/ecommerce', 'https://github.com/example/ecommerce', '', 1, 0, 1),
('Task Management App', 'A collaborative task management application with real-time updates and team features.', '["Next.js", "TypeScript", "PostgreSQL", "Socket.io"]', 'https://example.com/tasks', 'https://github.com/example/tasks', '', 1, 1, 1),
('Brand Identity Design', 'Complete brand identity package including logo, colors, and marketing materials.', '["Illustrator", "Photoshop", "Figma"]', 'https://example.com/brand', '', '', 0, 2, 1),
('Mobile Banking App', 'Modern mobile banking application with biometric authentication and secure transactions.', '["React Native", "TypeScript", "Node.js"]', 'https://example.com/banking', 'https://github.com/example/banking', '', 0, 3, 1);

-- Clear existing skills
DELETE FROM skills;

-- Insert skills from the SkillsSection component
INSERT INTO skills (name, category, proficiency, icon, order_index, is_active) VALUES 
('React', 'Frontend Development', 90, 'code', 0, 1),
('Next.js', 'Frontend Development', 85, 'code', 1, 1),
('TypeScript', 'Frontend Development', 80, 'code', 2, 1),
('Tailwind CSS', 'Frontend Development', 95, 'code', 3, 1),
('HTML/CSS', 'Frontend Development', 95, 'code', 4, 1),
('Node.js', 'Backend Development', 85, 'server', 5, 1),
('Express.js', 'Backend Development', 80, 'server', 6, 1),
('Python', 'Backend Development', 75, 'server', 7, 1),
('MySQL', 'Backend Development', 80, 'database', 8, 1),
('MongoDB', 'Backend Development', 70, 'database', 9, 1),
('Figma', 'Design Tools', 90, 'palette', 10, 1),
('Adobe Photoshop', 'Design Tools', 85, 'palette', 11, 1),
('Adobe Illustrator', 'Design Tools', 80, 'palette', 12, 1),
('Sketch', 'Design Tools', 75, 'palette', 13, 1),
('Canva', 'Design Tools', 95, 'palette', 14, 1),
('Git/GitHub', 'Other Skills', 90, 'git-branch', 15, 1),
('Docker', 'Other Skills', 70, 'package', 16, 1),
('AWS', 'Other Skills', 65, 'cloud', 17, 1),
('REST APIs', 'Other Skills', 85, 'api', 18, 1),
('GraphQL', 'Other Skills', 75, 'api', 19, 1);

-- Clear existing experience
DELETE FROM experience;

-- Insert experience data
INSERT INTO experience (company, position, start_date, end_date, description, is_current, order_index, is_active) VALUES 
('Tech Solutions Inc.', 'Senior Full Stack Developer', '2022-01-01', NULL, 'Lead development of enterprise web applications, mentor junior developers, and architect scalable solutions.\n• Increased application performance by 40%\n• Led team of 5 developers\n• Implemented CI/CD pipeline', 1, 0, 1),
('Digital Creative Agency', 'Web Developer & UI/UX Designer', '2020-06-01', '2021-12-31', 'Designed and developed responsive websites for various clients, focusing on user experience and modern design principles.\n• Designed 20+ client websites\n• Improved user engagement by 60%\n• Won 3 design awards', 0, 1, 1),
('StartupHub', 'Junior Web Developer', '2019-03-01', '2020-05-31', 'Assisted in developing and maintaining web applications for startup clients, gained experience in agile development.\n• Contributed to 10+ projects\n• Learned modern web technologies\n• Participated in code reviews', 0, 2, 1);

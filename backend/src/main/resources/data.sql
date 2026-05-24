-- Sample seed data for TaskFlow
-- Run this after the tables are created by Hibernate (spring.jpa.hibernate.ddl-auto=update)

-- Users
INSERT INTO users (name, email, password, role, created_at)
VALUES
  ('Alice Johnson', 'alice@taskflow.com', 'pass123', 'Manager', NOW()),
  ('Bob Smith',     'bob@taskflow.com',   'pass123', 'Developer', NOW()),
  ('Carol White',   'carol@taskflow.com', 'pass123', 'Designer',  NOW())
ON CONFLICT (email) DO NOTHING;

-- Projects
INSERT INTO projects (project_name, description, start_date, end_date, created_by, created_at)
VALUES
  ('Website Redesign', 'Full redesign of company website', '2025-01-01', '2025-06-30',
   (SELECT user_id FROM users WHERE email = 'alice@taskflow.com'), NOW()),
  ('Mobile App MVP', 'Build the first version of the mobile app', '2025-02-01', '2025-08-31',
   (SELECT user_id FROM users WHERE email = 'alice@taskflow.com'), NOW())
ON CONFLICT DO NOTHING;

-- Tasks
INSERT INTO tasks (title, description, status, priority, due_date, project_id, assigned_to, created_at, updated_at)
VALUES
  ('Design homepage mockup', 'Create Figma mockup for homepage', 'TODO', 'HIGH',
   '2025-03-15',
   (SELECT project_id FROM projects WHERE project_name = 'Website Redesign'),
   (SELECT user_id FROM users WHERE email = 'carol@taskflow.com'),
   NOW(), NOW()),
  ('Set up React project', 'Initialize CRA with MUI and Router', 'IN_PROGRESS', 'MEDIUM',
   '2025-03-10',
   (SELECT project_id FROM projects WHERE project_name = 'Website Redesign'),
   (SELECT user_id FROM users WHERE email = 'bob@taskflow.com'),
   NOW(), NOW()),
  ('Configure CI/CD pipeline', 'Set up GitHub Actions', 'DONE', 'LOW',
   '2025-02-28',
   (SELECT project_id FROM projects WHERE project_name = 'Mobile App MVP'),
   (SELECT user_id FROM users WHERE email = 'bob@taskflow.com'),
   NOW(), NOW())
ON CONFLICT DO NOTHING;

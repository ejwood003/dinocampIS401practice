
INSERT INTO users (username, first_name, last_name, email, role)
VALUES
  ('alex_saurus', 'Alex', 'Saurus', 'alex.saurus@example.com', 'camper'),
  ('riley_raptor', 'Riley', 'Raptor', 'riley.raptor@example.com', 'camper'),
  ('casey_trike', 'Casey', 'Trike', 'casey.trike@example.com', 'counselor'),
  ('jordan_rex', 'Jordan', 'Rex', 'jordan.rex@example.com', 'admin')
ON CONFLICT (email) DO NOTHING;


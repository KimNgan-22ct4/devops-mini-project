CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50),
    email VARCHAR(50)
);

INSERT INTO users(name,email) VALUES
('TRUONG THI KIM NGAN','ngan_2251220164@dau.edu.vn'),
('Nguyen Van B','b@gmail.com'),
('Nguyen Van C','c@gmail.com');
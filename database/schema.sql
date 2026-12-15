CREATE DATABASE IF NOT EXISTS kingsyre_fashions
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

-- Change this password before running this script.
CREATE USER IF NOT EXISTS 'kingsyre_app'@'localhost'
  IDENTIFIED BY 'CHANGE_THIS_LOCAL_PASSWORD';

GRANT ALL PRIVILEGES ON kingsyre_fashions.*
  TO 'kingsyre_app'@'localhost';

FLUSH PRIVILEGES;

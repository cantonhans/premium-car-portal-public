-- Initial data seeding: Spring Boot executes these statements automatically on startup
INSERT INTO cars (brand, model, price, image_url) VALUES ('Tesla', 'Model Y', 45990, 'https://images.unsplash.com/photo-1696448415543-e65da83c6b6e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fFRlc2xhJTIwTW9kZWwlMjBZfGVufDB8fDB8fHww');
INSERT INTO cars (brand, model, price, image_url) VALUES ('Hyundai', 'Elantra', 15000, 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=800&q=80');
INSERT INTO cars (brand, model, price, image_url) VALUES ('BMW', 'M4', 78600, 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=800&q=80');
INSERT INTO cars (brand, model, price, image_url) VALUES ('Mercedes', 'GT-R', 114500, 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=80');
INSERT INTO cars (brand, model, price, image_url) VALUES ('Audi', 'RS e-tron', 147100, 'https://images.unsplash.com/photo-1655126275641-21e114342284?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8QXVkaSUyMFJTJTIwZS10cm9ufGVufDB8fDB8fHww');
INSERT INTO cars (brand, model, price, image_url) VALUES ('Porsche', '911 Carrera', 115000, 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=800&q=80');
INSERT INTO cars (brand, model, price, image_url) VALUES ('Porsche', 'Cayenne', 114400, 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80');
INSERT INTO cars (brand, model, price, image_url) VALUES ('Toyota', 'RAV4 Hybrid', 31225, 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=800&q=80');
INSERT INTO cars (brand, model, price, image_url) VALUES ('Honda', 'Civic Type R', 44795, 'https://images.unsplash.com/photo-1686074449582-6374eaebacf3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aG9uZGElMjBjaXZpYyUyMHR5cGUlMjByfGVufDB8fDB8fHww');
INSERT INTO cars (brand, model, price, image_url) VALUES ('Ford', 'Mustang', 42995, 'https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?auto=format&fit=crop&w=800&q=80');
INSERT INTO cars (brand, model, price, image_url) VALUES ('BYD', 'Seal', 48000, 'https://evdb.nz/_next/image?url=https%3A%2F%2Fvpfrqdeeinfqhkyrkwqk.supabase.co%2Fstorage%2Fv1%2Fobject%2Fpublic%2Fvdb-image%2F0f3c0e2e-ed7c-41b0-b29f-1bc018c02825%2F1754512491325-bxmmgbb4frk.jpg&w=1080&q=75');
INSERT INTO cars (brand, model, price, image_url) VALUES ('NIO', 'ET7', 69000, 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/NIO_ET7_1X7A6679_%28cropped%29.jpg/330px-NIO_ET7_1X7A6679_%28cropped%29.jpg');
INSERT INTO cars (brand, model, price, image_url) VALUES ('Ferrari', '296 GTB', 322986, 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=800&q=80');
INSERT INTO cars (brand, model, price, image_url) VALUES ('Lamborghini', 'Urus', 233997, 'https://upload.wikimedia.org/wikipedia/commons/f/f1/Lamborghini_Urus_SE_DSC_8524.jpg');
INSERT INTO cars (brand, model, price, image_url) VALUES ('JMEV', 'Sc01', 233997, 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/JMEV_01_001.jpg/330px-JMEV_01_001.jpg');

-- Test User: Standard customer access
INSERT INTO users (username, password, role) VALUES ('alice', 'al123456ice', 'USER');
-- Test Admin: Full system management access
INSERT INTO users (username, password, role) VALUES ('admin', 'admin123ad', 'ADMIN');
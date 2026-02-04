const bcrypt = require('bcryptjs');

async function createAdminUser() {
  const password = 'admin123';
  const hashedPassword = await bcrypt.hash(password, 10);
  
  console.log('Username: admin');
  console.log('Password: admin123');
  console.log('Hashed Password:', hashedPassword);
  
  // SQL to update existing user
  console.log('\nSQL to update admin user:');
  console.log(`UPDATE admin_users SET password = '${hashedPassword}' WHERE username = 'admin';`);
  
  // SQL to insert new user
  console.log('\nSQL to insert new admin user:');
  console.log(`INSERT INTO admin_users (username, password) VALUES ('admin', '${hashedPassword}');`);
}

createAdminUser().catch(console.error);

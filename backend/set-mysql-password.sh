#!/bin/bash
# Run this ONCE: enter your current MySQL password when prompted.
# It will set root password to 'mypass123' so backend/.env works.

echo "You will be asked for your CURRENT MySQL root password."
echo "Then we'll set it to: mypass123 (to match backend/.env)"
echo ""
mysql -u root -p -e "ALTER USER 'root'@'localhost' IDENTIFIED BY 'mypass123'; FLUSH PRIVILEGES;"
if [ $? -eq 0 ]; then
  echo ""
  echo "Done. Restart your backend: cd backend && npm run dev"
else
  echo "Failed. If you don't know the password, see backend/FIX_MYSQL_PASSWORD.md"
fi

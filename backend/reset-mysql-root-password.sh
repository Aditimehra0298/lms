#!/bin/bash
# Resets MySQL root password to mypass123. Enter your Mac password when sudo asks.

echo "=== Resetting MySQL root password to mypass123 ==="
echo ""

MYSQL_SAFE="/opt/homebrew/opt/mysql/bin/mysqld_safe"
MYSQL_CLIENT="/opt/homebrew/opt/mysql/bin/mysql"
SOCKET="/tmp/mysql.sock"
ORACLE_PLIST="/Library/LaunchDaemons/com.oracle.oss.mysql.mysqld.plist"
DATADIR="/opt/homebrew/var/mysql"
SAFE_PID="$DATADIR/mysql-safe.pid"
SAFE_LOG="/tmp/mysql-reset-safe.log"

# 1. Stop Homebrew MySQL
echo "1. Stopping Homebrew MySQL..."
brew services stop mysql 2>/dev/null || true
sleep 2

# 2. STOP THE OTHER MYSQL FIRST (Oracle's) - unload so it won't respawn when we kill it
echo "2. Stopping the other MySQL service (enter Mac password if asked)..."
if [ -f "$ORACLE_PLIST" ]; then
  sudo launchctl unload "$ORACLE_PLIST" 2>/dev/null || true
  echo "   Unloaded Oracle MySQL daemon."
fi
sleep 2

# 3. Force kill ALL MySQL processes
echo "3. Killing all MySQL processes..."
sudo killall -9 mysqld_safe mysqld 2>/dev/null || true
sleep 2

# 4. Free ports 3306 and 33060 (kill whatever is still holding them)
echo "4. Making sure ports 3306 and 33060 are free..."
for port in 3306 33060; do
  pids=$(lsof -ti :$port 2>/dev/null)
  if [ -n "$pids" ]; then
    echo "   Killing process(es) on port $port: $pids"
    echo "$pids" | xargs sudo kill -9 2>/dev/null || true
  fi
done
sleep 3

# 4b. Remove stale socket and PID files so safe-mode mysqld can create them
echo "   Removing stale socket and PID files..."
sudo rm -f /tmp/mysql.sock /tmp/mysqlx.sock /tmp/mysqlx.sock.lock 2>/dev/null || true
sudo rm -f "$DATADIR"/*.pid 2>/dev/null || true
sudo rm -f "$SAFE_PID" 2>/dev/null || true
rm -f "$SAFE_LOG" 2>/dev/null || true
sleep 1

# 5. Start Homebrew MySQL in safe mode (--skip-networking = no port bind, socket only)
echo "5. Starting MySQL in safe mode..."
# Start as the current user (Homebrew services run as your user on macOS).
# Running mysqld_safe under sudo can cause it to try to switch to a 'mysql' user and exit.
"$MYSQL_SAFE" \
  --skip-grant-tables \
  --skip-networking \
  --datadir="$DATADIR" \
  --socket="$SOCKET" \
  --pid-file="$SAFE_PID" \
  >"$SAFE_LOG" 2>&1 &
# Wait for socket to appear (mysqld can take a few seconds to init)
echo "   Waiting for MySQL socket..."
for i in $(seq 1 30); do
  if [ -S "$SOCKET" ]; then
    echo "   Socket ready."
    break
  fi
  if [ $i -eq 30 ]; then
    echo "   Socket did not appear after 30s. MySQL may have exited (see error log below)."
    ERRLOG="/opt/homebrew/var/mysql/Aditis-MacBook-Air-2.local.err"
    if [ -f "$ERRLOG" ]; then
      echo ""
      echo "Last 30 lines of $ERRLOG:"
      tail -30 "$ERRLOG"
    fi
    if [ -f "$SAFE_LOG" ]; then
      echo ""
      echo "Last 80 lines of $SAFE_LOG:"
      tail -80 "$SAFE_LOG"
    fi
    sudo killall mysqld_safe mysqld 2>/dev/null || true
    brew services start mysql 2>/dev/null || true
    [ -f "$ORACLE_PLIST" ] && echo "Reload Oracle: sudo launchctl load $ORACLE_PLIST"
    exit 1
  fi
  sleep 1
done
sleep 2

# 6. Set password
echo "6. Setting password to mypass123..."
$MYSQL_CLIENT -u root -S "$SOCKET" << 'SQL'
FLUSH PRIVILEGES;
ALTER USER 'root'@'localhost' IDENTIFIED BY 'mypass123';
FLUSH PRIVILEGES;
SQL

if [ $? -ne 0 ]; then
  echo "Failed to set password."
  ERRLOG="/opt/homebrew/var/mysql/Aditis-MacBook-Air-2.local.err"
  if [ -f "$ERRLOG" ]; then
    echo ""
    echo "Last 25 lines of MySQL error log ($ERRLOG):"
    tail -25 "$ERRLOG"
  fi
  sudo killall mysqld_safe mysqld 2>/dev/null || true
  sleep 2
  brew services start mysql 2>/dev/null || true
  if [ -f "$ORACLE_PLIST" ]; then
    echo "Reloading Oracle MySQL: sudo launchctl load $ORACLE_PLIST"
  fi
  exit 1
fi

# 7. Stop safe mode
echo "7. Stopping safe mode..."
killall mysqld_safe mysqld 2>/dev/null || true
sudo killall mysqld_safe mysqld 2>/dev/null || true
sleep 3

# 8. Start Homebrew MySQL normally
echo "8. Starting MySQL normally..."
brew services start mysql
sleep 4

# 9. Test
echo ""
if $MYSQL_CLIENT -u root -pmypass123 -e "SELECT 1 AS ok;" 2>/dev/null; then
  echo "=== Done. Password is now: mypass123 ==="
  echo "Restart backend:  cd backend && npm run dev"
else
  echo "Test:  mysql -u root -pmypass123 -e \"SELECT 1;\""
fi

echo ""
echo "Note: The other MySQL (Oracle) is stopped. To start it again: sudo launchctl load $ORACLE_PLIST"

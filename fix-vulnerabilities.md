# Fix Security Vulnerabilities

Run these commands to fix the security vulnerabilities:

## Quick Fix

```bash
# Install updated dependencies
npm run install-all

# Fix vulnerabilities in each directory
cd client
npm audit fix
npm update

cd ../server
npm audit fix
npm update
```

## If vulnerabilities persist:

```bash
# Force update (may cause breaking changes - test after)
cd client
npm audit fix --force

cd ../server
npm audit fix --force
```

## Manual Update (Most Secure)

Update package.json files to latest versions, then:

```bash
cd client
rm -rf node_modules package-lock.json
npm install

cd ../server
rm -rf node_modules package-lock.json
npm install
```

## Verify Fix

```bash
# Check remaining vulnerabilities
cd client
npm audit

cd ../server
npm audit
```

## Note

Some vulnerabilities in `react-scripts` are common and usually safe if they're in dev dependencies. The app will still work fine.

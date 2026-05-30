# Pre-Commit Checklist ✅

Before pushing to Git, make sure:

## Code Quality
- [ ] Code runs without errors (`npm run dev`)
- [ ] No console errors in browser
- [ ] All features work as expected
- [ ] Code is properly formatted
- [ ] No unused imports or variables

## Files to Commit
- [ ] `src/` - All source code
- [ ] `public/` - Static assets
- [ ] `package.json` - Dependencies
- [ ] `package-lock.json` - Lock file
- [ ] `vite.config.js` - Build configuration
- [ ] `index.html` - Entry HTML
- [ ] `README.md` - Documentation
- [ ] `.gitignore` - Ignore rules
- [ ] `.gitattributes` - Git attributes
- [ ] `CONTRIBUTING.md` - Contribution guide
- [ ] `eslint.config.js` - Linting rules

## Files NOT to Commit (already in .gitignore)
- [ ] `node_modules/` - Dependencies folder
- [ ] `dist/` - Build output
- [ ] `.env*` - Environment files
- [ ] `*.log` - Log files
- [ ] `.DS_Store` - Mac OS files

## Documentation
- [ ] README.md is up to date
- [ ] Installation steps are clear
- [ ] Features are documented
- [ ] Known issues are listed

## Git Setup
- [ ] Git is installed
- [ ] User name configured: `git config user.name`
- [ ] User email configured: `git config user.email`
- [ ] Remote repository created (GitHub/GitLab/etc.)

## Ready to Commit!

```bash
# 1. Check status
git status

# 2. Stage all files
git add .

# 3. Commit with message
git commit -m "feat: initial commit - iProcess Agentic Builder"

# 4. Add remote (first time only)
git remote add origin <your-repo-url>

# 5. Push to remote
git push -u origin main
```

## After Push
- [ ] Verify files on GitHub/GitLab
- [ ] Check README renders correctly
- [ ] Test clone on another machine (optional)
- [ ] Share repository link with team

---

**All set! 🚀**

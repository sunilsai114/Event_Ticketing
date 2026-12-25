# Event Ticketing

Node.js and Express backend with PostgreSQL through Sequelize. Entry point is
`index.js`; routes are in `routes/`, models in `models/`, the database setup in
`db/`. It is an academic project and is not deployed anywhere.

## Commands you may run

- `npm ci` to install dependencies from the lock file
- `npm audit` to check dependencies
- `node --check <file>` to check a file parses
- `git status`, `git diff` and `git log`

The allowed and blocked commands are also set in `.claude/settings.json`.

## Rules

- Work on a branch and open a pull request. Never push to `main`, never force push.
- Never read, print or edit `.env`. Configuration comes from environment
  variables listed in `.env.example`; add new ones there with an empty value.
- Never put a password, key or token in the code, a commit or a prompt.
- Ask before adding a dependency, and name the exact npm package. Check it is
  the well-known package, not a look-alike name.
- Don't delete files outside the change you were asked to make, and don't
  deploy or publish anything.
- Keep `npm audit --audit-level=moderate` passing, since CI runs it on every pull request
  together with a smoke test that registers and logs in against Postgres.

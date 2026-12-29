# Node.js project

[繁體中文](README.zh-TW.md)

A small [Node.js](https://nodejs.org/) API to start from, with [Fastify](https://fastify.dev/) and TypeScript. It has an
example endpoint, a health check, tests and a Dockerfile. It runs as it is: there is nothing to fill in first.

## Run it

You need [Node.js](https://nodejs.org/) 24.12 or newer; the CI job and the container use 26.

```bash
npm install
npm run dev
```

- <http://localhost:8080/hello?name=Amy>: the example API endpoint
- <http://localhost:8080/health>: the health check

`npm run dev` starts again on every change. Set the environment variable `PORT` to use another port.

## Develop

| To | Do |
|---|---|
| Add an endpoint | Edit `src/app.ts`; `/hello` is only an example. Its `schema` checks the parameters |
| Run the tests | `npm test`. They are in `tests/` |
| Check the types | `npm run check` |
| Add a package | `npm install <package>`, and commit `package-lock.json` too |

There is no build step: Node.js runs the `.ts` files itself and
[only removes the types](https://nodejs.org/api/typescript.html#type-stripping). It does not check them, so run
`npm run check`, as the CI job does. Imports need the file extension, such as `./app.ts`, and `enum` does not work.

## Run it in a container

```bash
docker build -t nodejs-app .
docker run --rm -p 8080:8080 nodejs-app
```

The container does not run as root. Its health check calls `/health`, so change the `Dockerfile` if you move that
endpoint.

## CI/CD on III DevOps

This template needs III DevOps 0.5.0 or newer. On an older one the pipeline cannot start: remove the line with
`plugin-ci` from `.gitlab-ci.yml`.

| File | What it is for |
|---|---|
| `.jobs/test.gitlab-ci.yml` | Checks the types and runs the tests on every push. Add your own jobs in `.jobs/` too |
| `.gitlab-ci.yml` | Brings in the jobs of the platform and its scans. **Reset GitLab CI** puts it back to the platform's version |
| `iiidevops/` | Belongs to the platform; leave it in place |

Scans such as SonarQube and Semgrep are switched on under **Pipeline Settings** on the platform, not in these
files.

The tests start together with the scans, and your build and deploy jobs come after them. **When a test fails, nothing is
built or deployed.** From III DevOps 0.6.0 on, a scan that goes wrong is only a warning. In earlier versions some of
them stop the pipeline, and nothing is built or deployed.

The SonarQube scan is the exception: it waits for the tests and reads their coverage, so it does not run when a test
fails. It finds them by the job's name, so keep `sonarqube::coverage`. The job also runs without that scan. Before III
DevOps 0.6.0, the scan does not wait and shows 0% coverage.

## License

The template is under the [MIT License](LICENSE); how to license the code you add is up to you.

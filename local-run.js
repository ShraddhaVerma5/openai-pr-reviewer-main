// local-run.js

process.env.GITHUB_ACTION = "local-test";
process.env.GITHUB_RUN_ID = "12345";
process.env.GITHUB_REPOSITORY = "local/test-repo";
process.env.GITHUB_SHA = "local-sha";
process.env.GITHUB_ACTOR = "local-user";

console.log("Running GitHub Action locally...");

import("./dist/index.js").catch(err => {
    console.error(err);
    process.exit(1);
});

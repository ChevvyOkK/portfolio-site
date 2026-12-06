module.exports = {
  ci: {
    collect: {
      startServerCommand: "npm run start",
      startServerReadyPattern: "Ready",
      startServerReadyTimeout: 60000,
      url: [
        "http://localhost:3000/en",
        "http://localhost:3000/en?static",
        "http://localhost:3000/en/projects",
        "http://localhost:3000/en/projects/ragemp-rp-server",
      ],
      numberOfRuns: 3,
      settings: {
        preset: "desktop",
        chromeFlags:
          "--no-sandbox --use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader",
      },
    },
    assert: {
      assertions: {
        "categories:performance": ["warn", { minScore: 0.8 }],
        "categories:accessibility": ["warn", { minScore: 0.95 }],
        "categories:best-practices": ["warn", { minScore: 0.9 }],
        "categories:seo": ["warn", { minScore: 0.9 }],
      },
    },
    upload: { target: "temporary-public-storage" },
  },
};

import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const eslintConfig = [
  ...nextVitals,
  ...nextTypescript,
  // Temporary: these files belong to the old design and will be replaced.
  // Remove both exceptions by the clean-up phase of the redesign.
  {
    files: [
      "src/app/page.tsx",
      "src/components/sections/Certifications.tsx",
      "src/components/sections/Projects.tsx",
    ],
    rules: { "react-hooks/set-state-in-effect": "warn" },
  },
  {
    files: ["src/components/layout/LinuxTopBar.tsx"],
    rules: { "react-hooks/immutability": "warn" },
  },
  { ignores: [".next/**", "out/**", "build/**", "next-env.d.ts"] },
];

export default eslintConfig;

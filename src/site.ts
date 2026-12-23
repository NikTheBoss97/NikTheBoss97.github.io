// Everything about you that appears on more than one page lives here.
export const site = {
  url: 'https://niktheboss97.github.io',
  name: 'Nicola Antonello',
  description:
    'Nicola Antonello, ex-data scientist at Amazon and software developer by passion. Projects and notes on what I learn building them.',
  github: 'https://github.com/NikTheBoss97',
  linkedin: 'https://www.linkedin.com/in/nicolaantonello/',
  discord: 'https://discord.com/users/140799504742875136',
};

export const projects = [
  {
    name: 'payments-core',
    text: 'is a payment backend where money is never lost, duplicated or created, even through crashes and retries.',
    built: 'Rust, PostgreSQL. In progress.',
  },
  {
    name: 'regulator-graded-rag',
    text: "answers hazardous-materials questions with quotes that code verifies, graded against the regulator's own letters.",
    built: 'Python, PostgreSQL with pgvector. In progress.',
  },
  {
    name: 'attack-proven-supply-chain',
    text: 'is a security platform that attacks itself, so each control is proven by the attack it stops.',
    built: 'Python, Kubernetes. In progress.',
  },
  {
    name: 'QCforSCO',
    text: 'applies quantum algorithms to supply chain optimisation.',
    built: 'Jupyter, Julia. 2025.',
  },
];

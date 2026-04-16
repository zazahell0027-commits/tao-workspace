async function getSubnets() {
  return {
    ok: true,
    data: [
      {
        netuid: 19,
        name: "Nineteen",
        category: "inference",
        description: "AI inference / API access",
      },
      {
        netuid: 22,
        name: "Desearch",
        category: "search",
        description: "Search and data access",
      },
      {
        netuid: 62,
        name: "Ridges",
        category: "agents/dev",
        description: "Developer and agent-oriented subnet",
      },
      {
        netuid: 64,
        name: "Chutes",
        category: "compute",
        description: "General compute / execution oriented subnet",
      },
    ],
  };
}

module.exports = {
  getSubnets,
};
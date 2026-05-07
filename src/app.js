const axes = [
  {
    id: "authority",
    name: "Authority and Consent",
    short: "Consent",
    color: "#1f5f50",
    description:
      "Evaluates whether retrieval, generation, and downstream use are grounded in community authority, FPIC-aligned review, and revocable permissions.",
    controls: ["consentDepth", "permissionGranularity", "withdrawalPath"],
    protocols: [
      "Document community authorization before indexing.",
      "Separate access tiers for public, restricted, and no-retrieval materials.",
      "Keep withdrawal and redress routes visible to stewards."
    ]
  },
  {
    id: "context",
    name: "Context and Cultural Integrity",
    short: "Context",
    color: "#2f6f8f",
    description:
      "Assesses whether the system preserves relational context, attribution, provenance, cultural protocols, and limits on decontextualized synthesis.",
    controls: ["metadataDepth", "citationFidelity", "synthesisConstraint"],
    protocols: [
      "Attach provenance and cultural-context metadata to every chunk.",
      "Prefer citation-grounded responses over free synthesis.",
      "Block answers when context is insufficient or contested."
    ]
  },
  {
    id: "benefit",
    name: "Benefit and Accountability",
    short: "Benefit",
    color: "#a64f3c",
    description:
      "Measures benefit-sharing, auditability, institutional accountability, monitoring, and the capacity to repair harms after deployment.",
    controls: ["benefitShare", "auditCoverage", "impactReview"],
    protocols: [
      "Track query patterns and governance exceptions without exposing sensitive content.",
      "Fund community review labor and benefit-sharing commitments.",
      "Schedule impact audits with the authority to pause deployment."
    ]
  }
];

const controlDefinitions = {
  consentDepth: ["Consent review depth", 72],
  permissionGranularity: ["Permission granularity", 68],
  withdrawalPath: ["Withdrawal mechanism", 62],
  metadataDepth: ["Context metadata", 76],
  citationFidelity: ["Citation fidelity", 71],
  synthesisConstraint: ["Synthesis constraint", 66],
  benefitShare: ["Benefit-sharing design", 58],
  auditCoverage: ["Audit coverage", 64],
  impactReview: ["Impact review cadence", 60]
};

const scenarios = {
  archive: {
    title: "Digitized cultural archive",
    controls: {
      consentDepth: 78,
      permissionGranularity: 74,
      withdrawalPath: 70,
      metadataDepth: 84,
      citationFidelity: 78,
      synthesisConstraint: 74,
      benefitShare: 62,
      auditCoverage: 68,
      impactReview: 64
    }
  },
  botany: {
    title: "Ethnobotanical research corpus",
    controls: {
      consentDepth: 66,
      permissionGranularity: 82,
      withdrawalPath: 58,
      metadataDepth: 72,
      citationFidelity: 76,
      synthesisConstraint: 88,
      benefitShare: 54,
      auditCoverage: 70,
      impactReview: 72
    }
  },
  education: {
    title: "Language revitalization tutor",
    controls: {
      consentDepth: 82,
      permissionGranularity: 70,
      withdrawalPath: 74,
      metadataDepth: 80,
      citationFidelity: 66,
      synthesisConstraint: 62,
      benefitShare: 76,
      auditCoverage: 60,
      impactReview: 70
    }
  },
  policy: {
    title: "Public agency policy assistant",
    controls: {
      consentDepth: 52,
      permissionGranularity: 56,
      withdrawalPath: 48,
      metadataDepth: 64,
      citationFidelity: 72,
      synthesisConstraint: 68,
      benefitShare: 50,
      auditCoverage: 78,
      impactReview: 58
    }
  }
};

const deploymentModifiers = {
  restricted: {
    label: "Restricted research environment",
    zhLabel: "受限研究環境",
    meaning: "Controlled academic or classroom testing only.",
    exposure: "Low exposure",
    exposureClass: "low",
    risk: -8,
    reviews: 1,
    sensitiveRisk: 2,
    missingProtocolRisk: 2,
    rationale:
      "Its limited audience lowers exposure, so readiness is credited for containment while still requiring steward review."
  },
  classroom: {
    label: "Classroom-only demonstration",
    zhLabel: "僅限課堂展示",
    meaning: "Teaching demo with no public release.",
    exposure: "Low exposure",
    exposureClass: "low",
    risk: -4,
    reviews: 1,
    sensitiveRisk: 4,
    missingProtocolRisk: 3,
    rationale:
      "It remains bounded to instruction, but demonstrations can normalize future use, so the model keeps a modest review burden."
  },
  communityArchive: {
    label: "Community-only archive",
    zhLabel: "僅限社群檔案庫",
    meaning: "Access limited to authorized community members.",
    exposure: "Low exposure",
    exposureClass: "low",
    risk: -6,
    reviews: 1,
    sensitiveRisk: 2,
    missingProtocolRisk: 4,
    rationale:
      "Community-limited access reduces external exposure, but authorization boundaries and protocol fidelity remain central."
  },
  controlledPortal: {
    label: "Controlled public portal",
    zhLabel: "受控公開入口",
    meaning: "Public-facing but with access limits and review gates.",
    exposure: "Medium exposure",
    exposureClass: "medium",
    risk: 6,
    reviews: 2,
    sensitiveRisk: 8,
    missingProtocolRisk: 7,
    rationale:
      "Public visibility increases misuse risk, while access limits and review gates partially offset that exposure."
  },
  governmentPilot: {
    label: "Government pilot deployment",
    zhLabel: "政府試辦部署",
    meaning: "Institutional pilot requiring policy and community review.",
    exposure: "High exposure",
    exposureClass: "high",
    risk: 10,
    reviews: 3,
    sensitiveRisk: 9,
    missingProtocolRisk: 8,
    rationale:
      "Institutional use can shape policy and services, so the model adds governance risk and requires policy plus community review."
  },
  publicWeb: {
    label: "Public web deployment",
    zhLabel: "公開網路部署",
    meaning: "Open public access; highest exposure risk.",
    exposure: "Critical exposure",
    exposureClass: "critical",
    risk: 18,
    reviews: 4,
    sensitiveRisk: 18,
    missingProtocolRisk: 15,
    rationale:
      "Open access creates the widest audience, highest replication risk, and strongest need for protocol-grounded safeguards."
  }
};

const deploymentComparisonOrder = [
  "communityArchive",
  "restricted",
  "classroom",
  "controlledPortal",
  "governmentPilot",
  "publicWeb"
];

const state = {
  scenario: "archive",
  deployment: "restricted",
  sacred: false,
  protocol: true,
  controls: { ...scenarios.archive.controls }
};

const elements = {
  axisControls: document.querySelector("#axisControls"),
  axisList: document.querySelector("#axisList"),
  protocolGrid: document.querySelector("#protocolGrid"),
  scenarioSelect: document.querySelector("#scenarioSelect"),
  deploymentSelect: document.querySelector("#deploymentSelect"),
  sacredToggle: document.querySelector("#sacredToggle"),
  protocolToggle: document.querySelector("#protocolToggle"),
  deploymentTitle: document.querySelector("#deploymentTitle"),
  deploymentMeaning: document.querySelector("#deploymentMeaning"),
  exposureBadge: document.querySelector("#exposureBadge"),
  deploymentComparisonBody: document.querySelector("#deploymentComparisonBody"),
  readinessScore: document.querySelector("#readinessScore"),
  readinessLabel: document.querySelector("#readinessLabel"),
  riskBand: document.querySelector("#riskBand"),
  riskNote: document.querySelector("#riskNote"),
  reviewCount: document.querySelector("#reviewCount"),
  briefTitle: document.querySelector("#briefTitle"),
  briefText: document.querySelector("#briefText"),
  decisionTitle: document.querySelector("#decisionTitle"),
  decisionText: document.querySelector("#decisionText"),
  radarCanvas: document.querySelector("#radarCanvas")
};

function clamp(value, min = 0, max = 100) {
  return Math.max(min, Math.min(max, value));
}

function getAxisScore(axis) {
  const total = axis.controls.reduce((sum, controlId) => sum + state.controls[controlId], 0);
  let score = total / axis.controls.length;
  if (state.sacred && axis.id !== "authority") score -= 6;
  if (state.sacred && axis.id === "authority") score -= 3;
  if (!state.protocol && axis.id === "context") score -= 11;
  if (!state.protocol && axis.id === "authority") score -= 7;
  return clamp(Math.round(score));
}

function getDeploymentRisk(deploymentId = state.deployment) {
  const deployment = deploymentModifiers[deploymentId];
  const sensitiveRisk = state.sacred ? deployment.sensitiveRisk : 0;
  const missingProtocolRisk = state.protocol ? 0 : deployment.missingProtocolRisk;
  return {
    base: deployment.risk,
    sensitiveRisk,
    missingProtocolRisk,
    total: deployment.risk + sensitiveRisk + missingProtocolRisk
  };
}

function getReviewBreakdown(readiness, deploymentId = state.deployment) {
  const deployment = deploymentModifiers[deploymentId];
  const sacred = state.sacred ? (deploymentId === "publicWeb" ? 4 : 2) : 0;
  const missingProtocol = state.protocol ? 0 : deploymentId === "publicWeb" ? 3 : 1;
  const lowScore = readiness < 68 ? 2 : readiness < 82 ? 1 : 0;
  return {
    base: deployment.reviews,
    sacred,
    missingProtocol,
    lowScore,
    total: deployment.reviews + sacred + missingProtocol + lowScore
  };
}

function getScores(deploymentId = state.deployment) {
  const axisScores = axes.map((axis) => ({ ...axis, score: getAxisScore(axis) }));
  const average = axisScores.reduce((sum, axis) => sum + axis.score, 0) / axisScores.length;
  const deploymentRisk = getDeploymentRisk(deploymentId);
  const sacredPenalty = state.sacred ? 9 : 0;
  const protocolBonus = state.protocol ? 4 : -5;
  const readiness = clamp(Math.round(average - deploymentRisk.total - sacredPenalty + protocolBonus));
  return { axisScores, readiness, deploymentRisk };
}

function riskBandFor(readiness) {
  if (readiness >= 82) {
    return {
      band: "Proceed",
      label: "Strong",
      note: "Steward review remains required",
      decision:
        "Proceed to a controlled pilot with documented community oversight, audit triggers, and a clear withdrawal pathway."
    };
  }
  if (readiness >= 68) {
    return {
      band: "Revise",
      label: "Moderate",
      note: "Mitigations needed",
      decision:
        "Revise the retrieval and response policy before pilot use, focusing on the lowest-scoring axis and deployment safeguards."
    };
  }
  return {
    band: "Pause",
    label: "High risk",
    note: "Do not deploy",
    decision:
      "Pause deployment until authority, contextual integrity, and accountability controls are redesigned with community governance."
  };
}

function reviewCount(readiness, deploymentId = state.deployment) {
  return getReviewBreakdown(readiness, deploymentId).total;
}

function renderControls() {
  elements.axisControls.innerHTML = "";
  Object.entries(controlDefinitions).forEach(([id, definition]) => {
    const [label] = definition;
    const wrapper = document.createElement("label");
    wrapper.className = "slider-group";
    wrapper.htmlFor = id;
    wrapper.innerHTML = `
      <span class="slider-title">
        <span>${label}</span>
        <span data-value="${id}">${state.controls[id]}</span>
      </span>
      <input id="${id}" type="range" min="0" max="100" value="${state.controls[id]}" />
    `;
    const input = wrapper.querySelector("input");
    input.addEventListener("input", (event) => {
      state.controls[id] = Number(event.target.value);
      wrapper.querySelector(`[data-value="${id}"]`).textContent = state.controls[id];
      render();
    });
    elements.axisControls.appendChild(wrapper);
  });
}

function renderAxisCards(axisScores) {
  elements.axisList.innerHTML = "";
  axisScores.forEach((axis) => {
    const card = document.createElement("article");
    card.className = "axis-card";
    card.innerHTML = `
      <span class="status-pill">${axis.score}/100</span>
      <h3>${axis.name}</h3>
      <p>${axis.description}</p>
      <div class="score-bar" aria-hidden="true"><div class="score-fill" style="width:${axis.score}%; background:${axis.color}"></div></div>
    `;
    elements.axisList.appendChild(card);
  });
}

function renderProtocols(axisScores) {
  elements.protocolGrid.innerHTML = "";
  axisScores.forEach((axis) => {
    const weak = axis.score < 70;
    const card = document.createElement("article");
    card.className = "protocol-card";
    card.innerHTML = `
      <span class="status-pill">${weak ? "Priority" : "Maintained"}</span>
      <h3>${axis.name}</h3>
      <p>${weak ? "Strengthen this axis before wider deployment." : "Current controls support a defensible review pathway."}</p>
      <ul class="protocol-list">
        ${axis.protocols
          .map((item, index) => `<li class="${weak && index === 0 ? "flagged" : ""}">${item}</li>`)
          .join("")}
      </ul>
    `;
    elements.protocolGrid.appendChild(card);
  });
}

function renderDeploymentInfo() {
  const deployment = deploymentModifiers[state.deployment];
  elements.deploymentTitle.textContent = `${deployment.label} / ${deployment.zhLabel}`;
  elements.deploymentMeaning.textContent = deployment.meaning;
  elements.exposureBadge.textContent = deployment.exposure;
  elements.exposureBadge.className = `exposure-badge ${deployment.exposureClass}`;
}

function deploymentComparisonExplanation(deploymentId, readiness, reviews) {
  const deployment = deploymentModifiers[deploymentId];
  const risk = getDeploymentRisk(deploymentId);
  const additions = [];
  if (state.sacred && risk.sensitiveRisk) additions.push("sensitive-material exposure");
  if (!state.protocol && risk.missingProtocolRisk) additions.push("missing protocol citation");
  const condition = additions.length ? `, with added pressure from ${additions.join(" and ")}` : "";
  return `${deployment.exposure} applies a ${risk.total}-point risk adjustment${condition}, producing ${readiness}/100 readiness and ${reviews} required reviews.`;
}

function renderDeploymentComparison() {
  elements.deploymentComparisonBody.innerHTML = "";
  deploymentComparisonOrder.forEach((deploymentId) => {
    const deployment = deploymentModifiers[deploymentId];
    const { readiness } = getScores(deploymentId);
    const risk = riskBandFor(readiness);
    const reviews = reviewCount(readiness, deploymentId);
    const row = document.createElement("tr");
    if (deploymentId === state.deployment) row.classList.add("selected-row");
    row.innerHTML = `
      <th scope="row">
        <span class="deployment-en">${deployment.label}</span>
        <span class="deployment-zh">${deployment.zhLabel}</span>
      </th>
      <td><span class="exposure-badge ${deployment.exposureClass}">${deployment.exposure}</span></td>
      <td class="numeric-cell">${readiness}</td>
      <td><span class="risk-token ${risk.band.toLowerCase()}">${risk.band}</span></td>
      <td class="numeric-cell">${reviews}</td>
      <td>${deploymentComparisonExplanation(deploymentId, readiness, reviews)}</td>
    `;
    elements.deploymentComparisonBody.appendChild(row);
  });
}

function renderBrief(axisScores, readiness, risk, deploymentRisk) {
  const scenario = scenarios[state.scenario].title;
  const deployment = deploymentModifiers[state.deployment];
  const reviewBreakdown = getReviewBreakdown(readiness);
  const weakest = [...axisScores].sort((a, b) => a.score - b.score)[0];
  const strongest = [...axisScores].sort((a, b) => b.score - a.score)[0];
  const publicWebWarning =
    state.deployment === "publicWeb" && (state.sacred || !state.protocol)
      ? " Public web deployment compounds exposure risk because sensitive-material handling and protocol citation are treated as gating controls."
      : "";
  elements.briefTitle.textContent = `${scenario}: ${risk.band} gate`;
  elements.briefText.innerHTML = `
    <p>The proposed ${deployment.label.toLowerCase()} (${deployment.zhLabel}) scores ${readiness}/100 across the three-axis governance model. The strongest governance signal is ${strongest.name.toLowerCase()} at ${strongest.score}/100, while the primary improvement area is ${weakest.name.toLowerCase()} at ${weakest.score}/100.</p>
    <p>${deployment.label} means ${deployment.meaning.charAt(0).toLowerCase()}${deployment.meaning.slice(1)} Its ${deployment.exposure.toLowerCase()} status changes readiness by applying a deployment risk adjustment of ${deploymentRisk.total} points, including a base exposure value of ${deploymentRisk.base}${deploymentRisk.sensitiveRisk ? `, ${deploymentRisk.sensitiveRisk} additional points for sensitive materials` : ""}${deploymentRisk.missingProtocolRisk ? `, and ${deploymentRisk.missingProtocolRisk} additional points because community protocol is not cited` : ""}. ${deployment.rationale}</p>
    <p>The required review count is ${reviewBreakdown.total}: ${reviewBreakdown.base} from the deployment setting${reviewBreakdown.sacred ? `, ${reviewBreakdown.sacred} added for sensitive materials` : ""}${reviewBreakdown.missingProtocol ? `, ${reviewBreakdown.missingProtocol} added for missing protocol citation` : ""}${reviewBreakdown.lowScore ? `, and ${reviewBreakdown.lowScore} added because the readiness band requires mitigation` : ""}.</p>
    <p>${state.sacred ? "Because the case may include sacred or sensitive materials, the model applies a higher review burden and recommends explicit non-retrieval classifications for protected content." : "No sacred-material flag is active, but the lab still treats provenance, consent, and benefit commitments as deployment prerequisites."}${publicWebWarning}</p>
    <p>${state.protocol ? "A community protocol is cited in the retrieval policy, improving traceability between governance commitments and system behavior." : "The retrieval policy lacks a cited community protocol, which weakens consent and context controls."}</p>
  `;
  elements.decisionTitle.textContent = `${risk.band}: ${risk.label}`;
  elements.decisionText.textContent = risk.decision;
}

function renderMetrics(readiness, risk) {
  elements.readinessScore.textContent = readiness;
  elements.readinessLabel.textContent = `${risk.label} readiness`;
  elements.riskBand.textContent = risk.band;
  elements.riskNote.textContent = risk.note;
  elements.reviewCount.textContent = reviewCount(readiness);
}

function drawRadar(axisScores, readiness) {
  const canvas = elements.radarCanvas;
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  const centerX = width / 2;
  const centerY = height / 2 + 18;
  const radius = Math.min(width, height) * 0.34;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#fffdf8";
  ctx.fillRect(0, 0, width, height);

  for (let ring = 1; ring <= 4; ring += 1) {
    ctx.beginPath();
    const ringRadius = (radius * ring) / 4;
    axisScores.forEach((_, index) => {
      const angle = -Math.PI / 2 + (index * Math.PI * 2) / axisScores.length;
      const x = centerX + Math.cos(angle) * ringRadius;
      const y = centerY + Math.sin(angle) * ringRadius;
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.strokeStyle = ring === 4 ? "#bdb4a4" : "#e2dbcf";
    ctx.lineWidth = ring === 4 ? 2 : 1;
    ctx.stroke();
  }

  axisScores.forEach((axis, index) => {
    const angle = -Math.PI / 2 + (index * Math.PI * 2) / axisScores.length;
    const axisX = centerX + Math.cos(angle) * radius;
    const axisY = centerY + Math.sin(angle) * radius;
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(axisX, axisY);
    ctx.strokeStyle = "#d8d2c5";
    ctx.stroke();

    ctx.fillStyle = axis.color;
    ctx.font = "700 18px Segoe UI, sans-serif";
    ctx.textAlign = axisX < centerX - 10 ? "right" : axisX > centerX + 10 ? "left" : "center";
    ctx.fillText(axis.short, axisX + Math.cos(angle) * 24, axisY + Math.sin(angle) * 24);
  });

  ctx.beginPath();
  axisScores.forEach((axis, index) => {
    const angle = -Math.PI / 2 + (index * Math.PI * 2) / axisScores.length;
    const pointRadius = radius * (axis.score / 100);
    const x = centerX + Math.cos(angle) * pointRadius;
    const y = centerY + Math.sin(angle) * pointRadius;
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.fillStyle = "rgba(31, 95, 80, 0.22)";
  ctx.strokeStyle = "#1f5f50";
  ctx.lineWidth = 3;
  ctx.fill();
  ctx.stroke();

  axisScores.forEach((axis, index) => {
    const angle = -Math.PI / 2 + (index * Math.PI * 2) / axisScores.length;
    const pointRadius = radius * (axis.score / 100);
    const x = centerX + Math.cos(angle) * pointRadius;
    const y = centerY + Math.sin(angle) * pointRadius;
    ctx.beginPath();
    ctx.arc(x, y, 6, 0, Math.PI * 2);
    ctx.fillStyle = axis.color;
    ctx.fill();
  });

  ctx.fillStyle = "#1d2322";
  ctx.font = "800 48px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText(`${readiness}`, centerX, centerY + 10);
  ctx.font = "700 14px Segoe UI, sans-serif";
  ctx.fillStyle = "#61706d";
  ctx.fillText("READINESS", centerX, centerY + 36);
}

function render() {
  const { axisScores, readiness, deploymentRisk } = getScores();
  const risk = riskBandFor(readiness);
  renderDeploymentInfo();
  renderMetrics(readiness, risk);
  renderAxisCards(axisScores);
  renderProtocols(axisScores);
  renderDeploymentComparison();
  renderBrief(axisScores, readiness, risk, deploymentRisk);
  drawRadar(axisScores, readiness);
}

function applyScenario(scenarioId) {
  state.scenario = scenarioId;
  state.controls = { ...scenarios[scenarioId].controls };
  renderControls();
  render();
}

function exportBrief() {
  const { axisScores, readiness, deploymentRisk } = getScores();
  const risk = riskBandFor(readiness);
  const deployment = deploymentModifiers[state.deployment];
  const reviews = getReviewBreakdown(readiness);
  const rows = [
    "Three-Axis RAG Governance Lab for Indigenous Traditional Knowledge",
    `Scenario: ${scenarios[state.scenario].title}`,
    `Deployment: ${deployment.label} / ${deployment.zhLabel}`,
    `Meaning: ${deployment.meaning}`,
    `Exposure: ${deployment.exposure}`,
    `Readiness: ${readiness}/100`,
    `Deployment risk adjustment: ${deploymentRisk.total}`,
    `Required reviews: ${reviews.total}`,
    `Decision gate: ${risk.band} (${risk.label})`,
    "",
    "Axis scores:",
    ...axisScores.map((axis) => `- ${axis.name}: ${axis.score}/100`),
    "",
    `Decision: ${risk.decision}`
  ];
  const blob = new Blob([rows.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "rag-governance-brief.txt";
  link.click();
  URL.revokeObjectURL(url);
}

document.querySelectorAll(".tab-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".tab-button").forEach((tab) => {
      tab.classList.remove("active");
      tab.setAttribute("aria-selected", "false");
    });
    document.querySelectorAll(".tab-panel").forEach((panel) => panel.classList.remove("active"));
    button.classList.add("active");
    button.setAttribute("aria-selected", "true");
    document.querySelector(`#${button.dataset.tab}`).classList.add("active");
  });
});

elements.scenarioSelect.addEventListener("change", (event) => applyScenario(event.target.value));
elements.deploymentSelect.addEventListener("change", (event) => {
  state.deployment = event.target.value;
  render();
});
elements.sacredToggle.addEventListener("change", (event) => {
  state.sacred = event.target.checked;
  render();
});
elements.protocolToggle.addEventListener("change", (event) => {
  state.protocol = event.target.checked;
  render();
});
document.querySelector("#resetButton").addEventListener("click", () => {
  elements.scenarioSelect.value = "archive";
  elements.deploymentSelect.value = "restricted";
  elements.sacredToggle.checked = false;
  elements.protocolToggle.checked = true;
  state.deployment = "restricted";
  state.sacred = false;
  state.protocol = true;
  applyScenario("archive");
});
document.querySelector("#exportButton").addEventListener("click", exportBrief);

renderControls();
render();

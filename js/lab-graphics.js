/* ==========================================
   INTERACTIVE LABORATORY SPECIMEN & SOP GUIDE
   ========================================== */

export const specimenTubesData = [
  {
    id: "lavender",
    name: "Lavender Top (EDTA)",
    additive: "K2 / K3 EDTA",
    colorCap: "#7C3AED",
    fluidColor: "rgba(124, 58, 237, 0.8)",
    usage: "Hematology & Complete Blood Count (CBC)",
    description: "Contains EDTA anticoagulant which binds calcium. Used for CBC, ESR, HbA1c, and peripheral blood smear examination without clot formation."
  },
  {
    id: "red",
    name: "Red Top (Plain / Clot)",
    additive: "Silica Clot Activator / Plain",
    colorCap: "#DC2626",
    fluidColor: "rgba(185, 28, 28, 0.9)",
    usage: "Biochemistry & Serology",
    description: "Allows natural blood clotting to yield clean serum. Ideal for blood chemistry, lipid profiles, liver function tests, and serological assays."
  },
  {
    id: "blue",
    name: "Light Blue Top",
    additive: "3.2% Sodium Citrate",
    colorCap: "#0284C7",
    fluidColor: "rgba(2, 132, 199, 0.8)",
    usage: "Coagulation Studies",
    description: "Contains buffered sodium citrate (1:9 ratio with blood). Used for PT/INR, APTT, D-Dimer, and fibrinogen evaluation in clotting disorders."
  },
  {
    id: "green",
    name: "Green Top (Heparin)",
    additive: "Lithium / Sodium Heparin",
    colorCap: "#059669",
    fluidColor: "rgba(5, 150, 105, 0.85)",
    usage: "STAT Chemistry & Electrolytes",
    description: "Inhibits thrombin formation. Essential for rapid plasma biochemistry, arterial blood gases (ABG), and STAT electrolyte measurements."
  },
  {
    id: "yellow",
    name: "Yellow / SST Top",
    additive: "Gel Separator & Clot Activator",
    colorCap: "#D97706",
    fluidColor: "rgba(217, 119, 6, 0.85)",
    usage: "Immunology & Special Chemistry",
    description: "Contains inert polymer gel that forms a physical barrier between serum and blood cells during centrifugation, protecting specimen integrity."
  }
];

export function initTubeExplorer() {
  const rackContainer = document.getElementById('tubesRackGrid');
  const detailBox = document.getElementById('tubeDetailModalBox');
  
  if (!rackContainer || !detailBox) return;

  rackContainer.innerHTML = specimenTubesData.map((tube, idx) => `
    <div class="tube-interactive-item ${idx === 0 ? 'active' : ''}" data-id="${tube.id}">
      <div class="tube-graphic-wrapper">
        <div>
          <div class="tube-cap" style="background-color: ${tube.colorCap}"></div>
          <div class="tube-body">
            <div class="tube-fluid" style="background: ${tube.fluidColor}"></div>
          </div>
        </div>
      </div>
      <div class="tube-name">${tube.name}</div>
      <div class="tube-additive">${tube.additive}</div>
    </div>
  `).join('');

  renderTubeDetail(specimenTubesData[0]);

  rackContainer.querySelectorAll('.tube-interactive-item').forEach(item => {
    item.addEventListener('click', () => {
      rackContainer.querySelectorAll('.tube-interactive-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      const tubeId = item.getAttribute('data-id');
      const found = specimenTubesData.find(t => t.id === tubeId);
      if (found) {
        renderTubeDetail(found);
      }
    });
  });
}

export function renderTubeDetail(tube) {
  const detailBox = document.getElementById('tubeDetailModalBox');
  if (!detailBox) return;

  detailBox.innerHTML = `
    <div class="tube-detail-text">
      <h5 style="color: ${tube.colorCap}; display: flex; align-items: center; gap: 0.5rem; font-weight: 800;">
        <i class="ph-flask-bold"></i> ${tube.name} — ${tube.usage}
      </h5>
      <p style="margin-top: 0.25rem;"><strong>Additive:</strong> ${tube.additive} | <strong>Clinical SOP:</strong> ${tube.description}</p>
    </div>
    <div style="background: white; padding: 0.45rem 0.9rem; border-radius: 8px; border: 1px solid var(--border-light); font-weight: 800; font-size: 0.825rem; color: ${tube.colorCap}; white-space: nowrap;">
      DMLT Specimen Protocol
    </div>
  `;
}

/* SOP Tab Switcher */
export function initSOPTabSwitcher() {
  const tabBtns = document.querySelectorAll('.sop-tab-btn');
  const panes = document.querySelectorAll('.sop-content-pane');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      
      tabBtns.forEach(b => b.classList.remove('active'));
      panes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetPane = document.getElementById(targetId);
      if (targetPane) {
        targetPane.classList.add('active');
      }
    });
  });
}

if (typeof window !== 'undefined') {
  window.specimenTubesData = specimenTubesData;
  window.initTubeExplorer = initTubeExplorer;
  window.renderTubeDetail = renderTubeDetail;
  window.initSOPTabSwitcher = initSOPTabSwitcher;
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    initTubeExplorer();
    initSOPTabSwitcher();
  });
} else {
  initTubeExplorer();
  initSOPTabSwitcher();
}
